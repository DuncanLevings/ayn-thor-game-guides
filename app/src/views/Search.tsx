// Search across steps, handbook and databases. Respects spoiler gating and active mods.
import { useMemo, useState } from 'preact/hooks';
import Fuse from 'fuse.js';
import type { SearchDoc } from '../content-types';
import { GamePage, type GameViewProps } from '../components/GamePage';
import { Loading } from '../components/Chrome';
import { loadSearch, useAsync, gateOpen, modGate } from '../lib/content';
import { evalWhen } from '../lib/when';
import { navigate, route } from '../lib/router';

const KEYS = [{ name: 'title', weight: 2 }, { name: 'text', weight: 1 }, { name: 'context', weight: 0.5 }];
const GROUPS: { type: SearchDoc['type']; label: string }[] = [
  { type: 'step', label: 'Steps' }, { type: 'hb', label: 'Handbook' }, { type: 'db', label: 'Data' },
];

export function SearchView({ m, prog }: GameViewProps) {
  const res = useAsync(() => loadSearch(m.id), [m.id]);
  const [q, setQ] = useState(route.value.query.get('q') ?? '');

  const fuse = useMemo(() => {
    if (!res.data) return null;
    const index = Fuse.parseIndex<SearchDoc>(res.data.index as never);
    return new Fuse(res.data.docs, { keys: KEYS, threshold: 0.35, ignoreLocation: true, minMatchCharLength: 2 }, index);
  }, [res.data]);

  const results = useMemo(() => {
    if (!fuse || q.trim().length < 2) return [];
    return fuse.search(q.trim(), { limit: 60 })
      .map((r) => r.item)
      .filter((d) => evalWhen(d.when, prog.activeMods) && gateOpen(m, prog, modGate(d.gate, d.gateWhen, prog.activeMods)));
  }, [fuse, q, prog]);

  const open = (d: SearchDoc) => {
    history.replaceState(null, '', `#/g/${m.id}/search?q=${encodeURIComponent(q)}`);
    if (d.type === 'step') navigate(`/g/${m.id}/p/${m.steps[d.id].phase}/s/${d.id}`);
    else if (d.type === 'hb') navigate(`/g/${m.id}/hb/${d.id}`);
    else navigate(`/g/${m.id}/db/${d.id}`);
  };

  return (
    <GamePage m={m} prog={prog} title="Search" back={`/g/${m.id}/route`}>
      <input
        class="filter" type="search" placeholder="Search steps, handbook, data…" autoFocus value={q}
        onInput={(e) => setQ((e.target as HTMLInputElement).value)}
      />
      {!res.data && <Loading />}
      {q.trim().length >= 2 && res.data && results.length === 0 && <p class="muted">No results.</p>}
      {GROUPS.map(({ type, label }) => {
        const items = results.filter((r) => r.type === type).slice(0, 20);
        if (!items.length) return null;
        return (
          <section key={type}>
            <h2 class="section-title">{label}</h2>
            <ul class="link-list">
              {items.map((d) => (
                <li key={d.type + d.id}>
                  <button class="ll-button" onClick={() => open(d)}>
                    <span class="ll-title">{d.title}</span>
                    <span class="ll-sub">{d.context}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </GamePage>
  );
}
