// Library: all games grouped by platform, themed tiles, "continue" card for the last-played game.
import type { LibraryEntry } from '../content-types';
import { TopBar, Loading, ErrorView } from '../components/Chrome';
import { Icon } from '../components/Icon';
import { ProgressBar } from '../components/ProgressBar';
import { loadLibrary, loadManifest, gameStats, useAsync } from '../lib/content';
import { progress, settings, getProgress } from '../lib/store';
import { navigate } from '../lib/router';
import { tileStyle } from '../lib/theme';
import { platformInfo } from '../lib/platforms';

/** The guide's writing status (not the player's progress), so it's labelled as such. Complete guides show nothing. */
const GUIDE_STATUS: Record<LibraryEntry['status'], string> = { draft: 'Guide draft', 'in-progress': 'Guide in progress', complete: '' };

export function Library() {
  const res = useAsync(loadLibrary, []);
  // Progress bars use the same stats as the game screens (mod-aware), so manifests are loaded
  // for started games only. They're small and precached, so this is cheap.
  const startedIds = (res.data?.games ?? []).filter((g) => progress.value[g.id]).map((g) => g.id);
  const manifests = useAsync(
    () => Promise.all(startedIds.map(loadManifest)).then((ms) => new Map(ms.map((m) => [m.id, m]))),
    [startedIds.join()],
  );
  const pctFor = (g: LibraryEntry) => {
    const m = manifests.data?.get(g.id);
    return m ? gameStats(m, getProgress(g.id)).pct : 0;
  };
  const actions = (
    <>
      <button class="icon-btn" aria-label="How to use" onClick={() => navigate('/help')}><Icon name="help" /></button>
      <button class="icon-btn" aria-label="Settings" onClick={() => navigate('/settings')}><Icon name="gear" /></button>
    </>
  );

  const games = (res.data?.games ?? []).filter((g) => settings.value.showDemo || !g.demo);
  const last = games.find((g) => g.id === settings.value.lastGame);
  // One section per platform, alphabetical, with the demo last. Within a platform, games keep the library order.
  const groups = new Map<string, LibraryEntry[]>();
  for (const g of games) {
    const key = g.demo ? 'demo' : g.platform;
    groups.set(key, [...(groups.get(key) ?? []), g]);
  }
  const sections = [...groups].sort(([a], [b]) =>
    a === 'demo' ? 1 : b === 'demo' ? -1 : platformInfo(a).label.localeCompare(platformInfo(b).label));

  return (
    <div class="screen">
      <TopBar title="Game Guides" actions={actions} />
      <main class="page">
        {res.error && <ErrorView error={res.error} />}
        {!res.data && !res.error && <Loading />}
        {last && (
          <button class="continue-card" style={{ background: tileStyle(last.theme) }} onClick={() => navigate(`/g/${last.id}`)}>
            <span class="eyebrow">Continue</span>
            <span class="tile-title">{last.title}</span>
          </button>
        )}
        {res.data && games.length === 0 && <p class="muted">No guides yet.</p>}
        {sections.map(([platform, list]) => (
          <section key={platform}>
            <h2 class="section-title platform-title"><Icon name={platformInfo(platform).icon} size={18} /> {platformInfo(platform).label}</h2>
            <div class="tiles">
              {list.map((g) => {
                const pct = pctFor(g);
                const meta = GUIDE_STATUS[g.status];
                return (
                  <a key={g.id} class="tile" href={`#/g/${g.id}`} style={{ background: tileStyle(g.theme) }}>
                    <span class="tile-title">{g.title}</span>
                    {meta && <span class="tile-meta">{meta}</span>}
                    {progress.value[g.id] && (
                      <span class="tile-progress">
                        <ProgressBar mini pct={pct} />
                        <span>{pct === 100 ? <><Icon name="check" size={14} /> 100%</> : `${pct}%`}</span>
                      </span>
                    )}
                  </a>
                );
              })}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}
