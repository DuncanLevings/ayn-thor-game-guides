// Library: a grid of platforms ("continue" card for the last-played game on top); a platform opens its game tiles.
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

/** The demo gets its own platform tile, shown last. */
const platformOf = (g: LibraryEntry) => (g.demo ? 'demo' : g.platform);

export function Library({ platform }: { platform?: string }) {
  const res = useAsync(loadLibrary, []);
  const actions = (
    <>
      <button class="icon-btn" aria-label="How to use" onClick={() => navigate('/help')}><Icon name="help" /></button>
      <button class="icon-btn" aria-label="Settings" onClick={() => navigate('/settings')}><Icon name="gear" /></button>
    </>
  );
  const games = (res.data?.games ?? []).filter((g) => settings.value.showDemo || !g.demo);
  const title = platform ? platformInfo(platform).label : 'Game Guides';

  return (
    <div class="screen">
      <TopBar title={title} back={platform ? '/' : undefined} actions={actions} />
      <main class="page">
        {res.error && <ErrorView error={res.error} />}
        {!res.data && !res.error && <Loading />}
        {res.data && (platform
          ? <GameTiles games={games.filter((g) => platformOf(g) === platform)} />
          : <PlatformGrid games={games} />)}
      </main>
    </div>
  );
}

function PlatformGrid({ games }: { games: LibraryEntry[] }) {
  const last = games.find((g) => g.id === settings.value.lastGame);
  const counts = new Map<string, number>();
  for (const g of games) counts.set(platformOf(g), (counts.get(platformOf(g)) ?? 0) + 1);
  const platforms = [...counts.keys()].sort((a, b) =>
    a === 'demo' ? 1 : b === 'demo' ? -1 : platformInfo(a).label.localeCompare(platformInfo(b).label));

  return (
    <>
      {last && (
        <button class="continue-card" style={{ background: tileStyle(last.theme) }} onClick={() => navigate(`/g/${last.id}`)}>
          <span class="eyebrow">Continue</span>
          <span class="tile-title">{last.title}</span>
        </button>
      )}
      {games.length === 0 && <p class="muted">No guides yet.</p>}
      <div class="tiles platform-tiles">
        {platforms.map((p) => {
          const { label, icon } = platformInfo(p);
          const n = counts.get(p) ?? 0;
          return (
            <a key={p} class="tile platform-tile" href={`#/platform/${p}`}>
              <Icon name={icon} size={36} />
              <span class="tile-title">{label}</span>
              <span class="tile-meta">{n} {n === 1 ? 'guide' : 'guides'}</span>
            </a>
          );
        })}
      </div>
    </>
  );
}

function GameTiles({ games }: { games: LibraryEntry[] }) {
  // Progress bars use the same stats as the game screens (mod-aware), so manifests are loaded
  // for started games only. They're small and precached, so this is cheap.
  const startedIds = games.filter((g) => progress.value[g.id]).map((g) => g.id);
  const manifests = useAsync(
    () => Promise.all(startedIds.map(loadManifest)).then((ms) => new Map(ms.map((m) => [m.id, m]))),
    [startedIds.join()],
  );
  const pctFor = (g: LibraryEntry) => {
    const m = manifests.data?.get(g.id);
    return m ? gameStats(m, getProgress(g.id)).pct : 0;
  };
  if (!games.length) return <p class="muted">No guides for this platform.</p>;

  return (
    <div class="tiles">
      {games.map((g) => {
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
  );
}
