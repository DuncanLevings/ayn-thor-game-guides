// Full database entry card (used by the entry page and the bottom sheet).
import type { DbDef, DbEntry, GameManifest } from '../content-types';
import type { GameProgress } from '../lib/store';
import { resolveEntry } from '../lib/content';
import { evalWhen } from '../lib/when';
import { Html } from './Html';
import { modLabel } from './Badges';

export function fieldText(e: DbEntry, key: string): string {
  const v = e[key];
  if (v === undefined || v === null) return '';
  if (Array.isArray(v)) return v.join(', ');
  if (typeof v === 'boolean') return v ? 'Yes' : 'No';
  return String(v);
}

export function EntryCard({ m, prog, def, entry }: { m: GameManifest; prog: GameProgress; def: DbDef; entry: DbEntry }) {
  const e = resolveEntry(entry, prog.activeMods);
  // A variant that only moves firstSeen changes nothing on the card, so it isn't an adjustment.
  const varied = Object.entries(entry.variants ?? {})
    .find(([when, patch]) => evalWhen(when, prog.activeMods) && Object.keys(patch).some((k) => k !== 'firstSeen'))?.[0];
  return (
    <div class="entry-card">
      <h2 class="entry-name">{e.name}</h2>
      {varied && <p class="entry-variant">Adjusted for {modLabel(m, varied, prog.activeMods) ?? 'vanilla'}</p>}
      {e.tags?.length ? <div class="tags">{e.tags.map((t) => <span key={t} class="tag">{t}</span>)}</div> : null}
      <dl class="fields">
        {def.fields.map((f) => {
          if (e[f.key] === undefined || e[f.key] === '') return null;
          return (
            <div class="field" key={f.key}>
              <dt>{f.label}</dt>
              <dd>
                {f.kind === 'text' ? <Html inline html={String(e[f.key])} m={m} prog={prog} /> :
                  f.kind === 'ref' ? <RefLinks m={m} db={f.ref!} ids={([] as string[]).concat(e[f.key] as string)} /> :
                  fieldText(e, f.key)}
              </dd>
            </div>
          );
        })}
      </dl>
      {e.notes && <div class="entry-notes"><Html html={String(e.notes)} m={m} prog={prog} /></div>}
    </div>
  );
}

function RefLinks({ m, db, ids }: { m: GameManifest; db: string; ids: string[] }) {
  return (
    <>
      {ids.map((id, i) => (
        <span key={id}>{i > 0 && ', '}<a href={`#/g/${m.id}/db/${db}/${id}`}>{id}</a></span>
      ))}
    </>
  );
}
