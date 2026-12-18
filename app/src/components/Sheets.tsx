// Bottom sheets: handbook topic, database entry, step actions, image viewer, confirm dialog.
// Sheets keep context (no page change) and are dismissed by the close button, backdrop or swipe down.
import { useEffect, useRef } from 'preact/hooks';
import type { ComponentChildren } from 'preact';
import { openSheet, sheet, closeSheet, type Sheet } from '../lib/ui';
import { checkpoint, setStepStatus, getProgress, updateProgress } from '../lib/store';
import { visibleSteps, stepVisible, loadManifest, loadHandbook, loadDb, useAsync } from '../lib/content';
import { changeStepStatus, copyLink, stepPath } from '../lib/actions';
import { navigate } from '../lib/router';
import { Html } from './Html';
import { EntryCard } from './EntryCard';
import { Icon } from './Icon';
import { Loading } from './Chrome';
import { routeFor } from '../lib/route';

export function SheetHost() {
  const s = sheet.value;
  useEffect(() => {
    if (!s) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeSheet();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [s]);
  if (!s) return null;
  if (s.kind === 'image') return <ImageViewer src={s.src} alt={s.alt} />;
  return (
    <div class="sheet-backdrop" onClick={(e) => e.target === e.currentTarget && closeSheet()}>
      <SheetPanel>{renderSheet(s)}</SheetPanel>
    </div>
  );
}

function renderSheet(s: Exclude<Sheet, { kind: 'image' }>) {
  switch (s.kind) {
    case 'hb': return <HandbookSheet game={s.game} topic={s.topic} anchor={s.anchor} />;
    case 'db': return <DbSheet game={s.game} db={s.db} entry={s.entry} />;
    case 'step': return <StepActionsSheet game={s.game} step={s.step} />;
    case 'confirm': return (
      <div class="sheet-pad">
        <h2>{s.title}</h2>
        <p>{s.body}</p>
        <div class="row-buttons">
          <button class="btn" onClick={closeSheet}>Cancel</button>
          <button class={`btn ${s.danger ? 'danger' : 'primary'}`} onClick={() => { closeSheet(); s.onConfirm(); }}>{s.confirmLabel}</button>
        </div>
      </div>
    );
  }
}

/** Panel with a drag handle: dragging the handle down past a threshold closes the sheet. */
function SheetPanel({ children }: { children: ComponentChildren }) {
  const panel = useRef<HTMLDivElement>(null);
  const start = useRef<number | null>(null);

  const onDown = (e: PointerEvent) => {
    start.current = e.clientY;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: PointerEvent) => {
    if (start.current === null || !panel.current) return;
    panel.current.style.transform = `translateY(${Math.max(0, e.clientY - start.current)}px)`;
  };
  const onUp = (e: PointerEvent) => {
    if (start.current === null || !panel.current) return;
    const dy = e.clientY - start.current;
    start.current = null;
    panel.current.style.transform = '';
    if (dy > 80) closeSheet();
  };

  return (
    <div class="sheet" ref={panel} role="dialog" aria-modal="true">
      <div class="sheet-handle" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
        <span />
        <button class="icon-btn" aria-label="Close" onClick={closeSheet}><Icon name="close" /></button>
      </div>
      <div class="sheet-body">{children}</div>
    </div>
  );
}

function HandbookSheet({ game, topic, anchor }: { game: string; topic: string; anchor?: string }) {
  const res = useAsync(() => Promise.all([loadManifest(game), loadHandbook(game, topic)]), [game, topic]);
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (anchor && res.data) body.current?.querySelector(`#${CSS.escape(anchor)}`)?.scrollIntoView({ block: 'start' });
  }, [res.data, anchor]);
  if (!res.data) return <Loading />;
  const [shared, hb] = res.data;
  const { m, prog } = routeFor(shared, getProgress(game));
  const meta = m.handbook.find((h) => h.id === topic);
  return (
    <div class="sheet-pad" ref={body}>
      <p class="eyebrow">Handbook</p>
      <h2>{meta?.title ?? topic}</h2>
      <Html html={hb.html} m={m} prog={prog} />
      <button class="btn" onClick={() => { closeSheet(); navigate(`/g/${game}/hb/${topic}${anchor ? `/${anchor}` : ''}`); }}>Open full topic</button>
    </div>
  );
}

function DbSheet({ game, db, entry }: { game: string; db: string; entry: string }) {
  const res = useAsync(() => Promise.all([loadManifest(game), loadDb(game, db)]), [game, db]);
  if (!res.data) return <Loading />;
  const [shared, data] = res.data;
  const { m, prog } = routeFor(shared, getProgress(game));
  const def = m.databases.find((d) => d.id === db);
  const e = data.entries.find((x) => x.id === entry);
  if (!def || !e) return <p class="sheet-pad">Entry not found.</p>;
  return (
    <div class="sheet-pad">
      <p class="eyebrow">{def.title}</p>
      <EntryCard m={m} prog={prog} def={def} entry={e} />
      <button class="btn" onClick={() => { closeSheet(); navigate(`/g/${game}/db/${db}/${entry}`); }}>Open in Data</button>
    </div>
  );
}

function StepActionsSheet({ game, step }: { game: string; step: string }) {
  const res = useAsync(() => loadManifest(game), [game]);
  if (!res.data) return <Loading />;
  const { m, prog } = routeFor(res.data, getProgress(game));
  const s = m.steps[step];
  const status = prog.steps[step]?.status;
  const previous = m.phases.flatMap(phase => visibleSteps(m, phase, prog.terms));
  const eligible = previous.slice(0, Math.max(0, previous.findIndex(item => item.id === step)))
    .filter(item => item.priority === 'required' && !item.missable && !getProgress(game).steps[item.id]);
  function catchUp() {
    openSheet({ kind: 'confirm', title: 'Mark previous steps complete?',
      body: 'Mark ' + eligible.length + ' untouched required steps done. Check your game save first. Skips, deferred tasks, missables and optional or recommended steps stay unchanged.',
      confirmLabel: 'Mark ' + eligible.length + ' done',
      onConfirm: () => {
        checkpoint(game, 'Before catch-up');
        const current = routeFor(m, getProgress(game)).prog;
        for (const item of eligible) {
          if (!current.steps[item.id] && stepVisible(m, item, current.terms)) setStepStatus(game, item.id, 'done', item.phase);
        }
      },
    });
  }
  const act = (fn: () => void) => () => { closeSheet(); fn(); };
  return (
    <div class="sheet-pad">
      <p class="eyebrow">Step</p>
      <h2>{s.title}</h2>
      <div class="action-list">
        {eligible.length > 0 && <button class="action" onClick={catchUp}>Mark previous steps complete</button>}
        {status !== 'done' && <button class="action" onClick={act(() => changeStepStatus(m, s, 'done'))}><Icon name="check" /> Mark done</button>}
        {status !== 'skipped' && <button class="action" onClick={act(() => changeStepStatus(m, s, 'skipped'))}><Icon name="skip" /> Skip</button>}
        {!status && <button class="action" onClick={act(() => changeStepStatus(m, s, 'later'))}><Icon name="clock" /> Save for later</button>}
        {status && <button class="action" onClick={act(() => changeStepStatus(m, s, null))}><Icon name="reset" /> {status === 'later' ? 'Resume' : 'Reset'}</button>}
        <button class="action" onClick={act(() => {
          updateProgress(game, (p) => ({ ...p, notes: `${p.notes}${p.notes ? '\n' : ''}[${s.title}] ` }));
          navigate(`/g/${game}/notes`);
        })}><Icon name="note" /> Add note</button>
        <button class="action" onClick={act(() => copyLink(stepPath(m, s)))}><Icon name="pin" /> Copy link</button>
      </div>
    </div>
  );
}

function ImageViewer({ src, alt }: { src: string; alt: string }) {
  return (
    <div class="image-viewer" role="dialog" aria-modal="true" aria-label={alt}>
      <button class="icon-btn viewer-close" aria-label="Close image" onClick={closeSheet}><Icon name="close" /></button>
      <div class="viewer-scroll"><img src={src} alt={alt} /></div>
      <p class="viewer-caption">{alt}</p>
    </div>
  );
}
