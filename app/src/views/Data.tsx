// Data tab: database index (with pinned items), filterable card list, and entry page.
import { useState } from 'preact/hooks';
import type { DbDef, DbEntry, GameManifest } from '../content-types';
import { GamePage, type GameViewProps } from '../components/GamePage';
import { EntryCard, fieldText } from '../components/EntryCard';
import { Icon } from '../components/Icon';
import { Loading, ErrorView } from '../components/Chrome';
import { loadDb, useAsync, gateOpen, resolveEntry, entryGate } from '../lib/content';
import { evalWhen } from '../lib/when';
import { updateProgress, type GameProgress } from '../lib/store';
import { useGestures } from '../lib/gestures';
import { navigate } from '../lib/router';
import { showToast } from '../lib/ui';

const PAGE_SIZE = 60;

function togglePin(gameId: string, key: string) {
  let pinned = false;
  updateProgress(gameId, (p) => {
    pinned = !p.pinned.includes(key);
    return { ...p, pinned: pinned ? [...p.pinned, key] : p.pinned.filter((k) => k !== key) };
  });
  showToast(pinned ? 'Pinned to Data' : 'Unpinned');
}

function visibleEntries(m: GameManifest, prog: GameProgress, entries: DbEntry[]) {
  return entries.filter((e) => evalWhen(e.when, prog.activeMods) && gateOpen(m, prog, entryGate(e, prog.activeMods)));
}

export function DbIndex({ m, prog }: GameViewProps) {
  return (
    <GamePage m={m} prog={prog} title="Data" fab>
      {prog.pinned.length > 0 && <PinnedList m={m} prog={prog} />}
      <h2 class="section-title">Databases</h2>
      {m.databases.length === 0 && <p class="muted">This guide has no databases.</p>}
      <ul class="link-list">
        {m.databases.map((d) => <li key={d.id}><a href={`#/g/${m.id}/db/${d.id}`}><span class="ll-title">{d.title}</span></a></li>)}
      </ul>
    </GamePage>
  );
}

function PinnedList({ m, prog }: GameViewProps) {
  const dbIds = [...new Set(prog.pinned.map((k) => k.split('/')[0]))].filter((id) => m.databases.some((d) => d.id === id));
  const res = useAsync(() => Promise.all(dbIds.map((id) => loadDb(m.id, id))), [m.id, dbIds.join()]);
  if (!res.data) return null;
  const items = prog.pinned.flatMap((key) => {
    const [db, id] = key.split('/');
    const e = res.data!.find((d) => d.id === db)?.entries.find((x) => x.id === id);
    return e ? [{ key, db, e }] : [];
  });
  return (
    <>
      <h2 class="section-title">Pinned</h2>
      <ul class="link-list">
        {items.map(({ key, db, e }) => (
          <li key={key}>
            <a href={`#/g/${m.id}/db/${key}`}>
              <span class="ll-title"><Icon name="pin" size={14} /> {e.name}</span>
              <span class="ll-sub">{m.databases.find((d) => d.id === db)?.title}</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

export function DbList({ m, prog, db }: GameViewProps & { db: string }) {
  const def = m.databases.find((d) => d.id === db);
  const res = useAsync(() => loadDb(m.id, db), [m.id, db]);
  const [q, setQ] = useState('');
  const [limit, setLimit] = useState(PAGE_SIZE);
  if (!def) return <GamePage m={m} prog={prog} title="Data" back={`/g/${m.id}/db`}><p>Unknown database.</p></GamePage>;

  const all = res.data ? res.data.entries.filter((e) => evalWhen(e.when, prog.activeMods)) : [];
  const shown = visibleEntries(m, prog, all);
  const hidden = all.length - shown.length;
  const needle = q.trim().toLowerCase();
  const fields = def.searchFields ?? ['name'];
  const filtered = needle ? shown.filter((e) => fields.some((f) => fieldText(e, f).toLowerCase().includes(needle))) : shown;

  return (
    <GamePage m={m} prog={prog} title={def.title} back={`/g/${m.id}/db`} fab>
      <input class="filter" type="search" placeholder={`Filter ${def.title.toLowerCase()}…`} value={q} onInput={(e) => setQ((e.target as HTMLInputElement).value)} />
      {res.error && <ErrorView error={res.error} />}
      {!res.data ? !res.error && <Loading /> : (
        <>
          <ul class="card-list">
            {filtered.slice(0, limit).map((e) => <EntryRow key={e.id} m={m} prog={prog} def={def} e={resolveEntry(e, prog.activeMods)} />)}
          </ul>
          {filtered.length > limit && <button class="btn block" onClick={() => setLimit(limit + PAGE_SIZE)}>Show more ({filtered.length - limit})</button>}
          {hidden > 0 && <p class="muted small"><Icon name="lock" size={13} /> {hidden} more unlock as you progress.</p>}
        </>
      )}
    </GamePage>
  );
}

function EntryRow({ m, prog, def, e }: GameViewProps & { def: DbDef; e: DbEntry }) {
  const key = `${def.id}/${e.id}`;
  const { handlers } = useGestures({
    onTap: () => navigate(`/g/${m.id}/db/${key}`),
    onLongPress: () => togglePin(m.id, key),
  });
  return (
    <li class="entry-row" role="link" tabIndex={0} {...handlers} onKeyDown={(ev) => ev.key === 'Enter' && navigate(`/g/${m.id}/db/${key}`)}>
      <span class="entry-row-name">{prog.pinned.includes(key) && <Icon name="pin" size={14} />} {e.name}</span>
      {(def.summaryFields ?? []).map((f) => {
        const text = fieldText(e, f).replace(/<[^>]+>/g, '');
        return text ? <span key={f} class="entry-row-field">{text}</span> : null;
      })}
    </li>
  );
}

export function DbEntryView({ m, prog, db, entry }: GameViewProps & { db: string; entry: string }) {
  const def = m.databases.find((d) => d.id === db);
  const res = useAsync(() => loadDb(m.id, db), [m.id, db]);
  const e = res.data?.entries.find((x) => x.id === entry);
  const key = `${db}/${entry}`;
  const locked = e && !gateOpen(m, prog, entryGate(e, prog.activeMods));

  return (
    <GamePage m={m} prog={prog} title={def?.title ?? 'Data'} back={`/g/${m.id}/db/${db}`} fab>
      {!res.data ? <Loading /> : !def || !e ? <p>Entry not found.</p> : locked ? <p><Icon name="lock" size={15} /> This entry unlocks later.</p> : (
        <>
          <EntryCard m={m} prog={prog} def={def} entry={e} />
          <button class="btn" onClick={() => togglePin(m.id, key)}>
            <Icon name="pin" size={16} /> {prog.pinned.includes(key) ? 'Unpin' : 'Pin'}
          </button>
        </>
      )}
    </GamePage>
  );
}
