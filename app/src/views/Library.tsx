// Library: all games grouped by series, themed tiles, "continue" card for the last-played game.
import type { LibraryEntry } from '../content-types';
import { TopBar, Loading, ErrorView } from '../components/Chrome';
import { Icon } from '../components/Icon';
import { loadLibrary, useAsync } from '../lib/content';
import { progress, settings } from '../lib/store';
import { navigate } from '../lib/router';
import { tileStyle } from '../lib/theme';

const STATUS: Record<LibraryEntry['status'], string> = { draft: 'Draft', 'in-progress': 'In progress', complete: 'Complete' };

/** Done + skipped steps. Approximate (ignores mod filtering) to avoid loading every manifest. */
function handledCount(g: LibraryEntry): number {
  return Object.keys(progress.value[g.id]?.steps ?? {}).length;
}

export function Library() {
  const res = useAsync(loadLibrary, []);
  const actions = (
    <>
      <button class="icon-btn" aria-label="How to use" onClick={() => navigate('/help')}><Icon name="help" /></button>
      <button class="icon-btn" aria-label="Settings" onClick={() => navigate('/settings')}><Icon name="gear" /></button>
    </>
  );

  const games = (res.data?.games ?? []).filter((g) => settings.value.showDemo || !g.demo);
  const last = games.find((g) => g.id === settings.value.lastGame);
  const groups = new Map<string, LibraryEntry[]>();
  for (const g of games) groups.set(g.demo ? 'Demo' : g.series, [...(groups.get(g.demo ? 'Demo' : g.series) ?? []), g]);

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
        {[...groups].map(([series, list]) => (
          <section key={series}>
            <h2 class="section-title">{series === 'Demo' ? 'Demo' : series.replace(/-/g, ' ')}</h2>
            <div class="tiles">
              {list.map((g) => {
                const pct = g.stepCount ? Math.min(100, Math.round((handledCount(g) / g.stepCount) * 100)) : 0;
                return (
                  <a key={g.id} class="tile" href={`#/g/${g.id}`} style={{ background: tileStyle(g.theme) }}>
                    <span class="tile-title">{g.title}</span>
                    <span class="tile-meta">{g.platform.toUpperCase()} · {STATUS[g.status]}</span>
                    <span class="mini-bar"><span style={{ width: `${pct}%` }} /></span>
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
