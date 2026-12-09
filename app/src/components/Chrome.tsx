// App chrome: top bar, game navigation (bottom bar, or left rail in wide landscape via CSS),
// "Next" button (floating, or at the foot of the rail), toast and update bar.
import type { ComponentChildren } from 'preact';
import type { GameManifest } from '../content-types';
import type { GameProgress } from '../lib/store';
import { goBack, navigate, route } from '../lib/router';
import { nextStep } from '../lib/content';
import { stepPath } from '../lib/actions';
import { useEffect } from 'preact/hooks';
import { toast, dismissToast } from '../lib/ui';
import { Icon } from './Icon';

interface TopBarProps {
  title: string;
  back?: string; // fallback route when there's no in-app history
  actions?: ComponentChildren;
  meta?: ComponentChildren; // compact status beside the title; shown only in the wide layout
}

export function TopBar({ title, back, actions, meta }: TopBarProps) {
  return (
    <header class="topbar">
      {back !== undefined ? (
        <button class="icon-btn" aria-label="Back" onClick={() => goBack(back)}><Icon name="back" /></button>
      ) : <span class="topbar-spacer" />}
      <div class="topbar-heading">
        <h1 class="topbar-title">{title}</h1>
        {meta && <div class="topbar-meta">{meta}</div>}
      </div>
      <div class="topbar-actions">{actions}</div>
    </header>
  );
}

export function GameTopActions({ m, prog }: { m: GameManifest; prog: GameProgress }) {
  return (
    <>
      {prog.activeMods.length > 0 && (
        <button class="mods-chip" onClick={() => navigate(`/g/${m.id}/settings`)} aria-label="Active mods">
          <Icon name="mod" size={15} /> {prog.activeMods.length}
        </button>
      )}
      <button class="icon-btn" aria-label="Search" onClick={() => navigate(`/g/${m.id}/search`)}><Icon name="search" /></button>
    </>
  );
}

const TABS = [
  { key: 'route', label: 'Route', icon: 'route', match: ['route', 'phase', 'game'] },
  { key: 'hb', label: 'Handbook', icon: 'book', match: ['hbIndex', 'hbTopic'] },
  { key: 'db', label: 'Data', icon: 'data', match: ['dbIndex', 'dbList', 'dbEntry'] },
  { key: 'progress', label: 'Progress', icon: 'chart', match: ['progress'] },
  { key: 'more', label: 'More', icon: 'more', match: ['more', 'notes', 'gameSettings', 'search'] },
];

export function BottomNav({ gameId }: { gameId: string }) {
  const current = route.value.name;
  return (
    <nav class="bottomnav" aria-label="Game sections">
      {TABS.map((t) => {
        const active = t.match.includes(current);
        return (
          <a key={t.key} href={`#/g/${gameId}/${t.key}`} class={active ? 'active' : ''} aria-current={active ? 'page' : undefined}>
            <Icon name={t.icon} />
            <span>{t.label}</span>
          </a>
        );
      })}
    </nav>
  );
}

export function NextFab({ m, prog }: { m: GameManifest; prog: GameProgress }) {
  const s = nextStep(m, prog);
  if (!s) return null;
  return (
    <button class="fab" aria-label={`Next step: ${s.title}`} onClick={() => navigate(stepPath(m, s))}>
      <Icon name="next" /> Next
    </button>
  );
}

// Small pill above the nav. Taps pass through it (only its button is clickable), and any tap
// elsewhere dismisses it, so it never blocks the next action.
export function ToastHost() {
  const t = toast.value;
  useEffect(() => {
    if (!t) return;
    const onDown = (e: PointerEvent) => { if (!(e.target as Element).closest('.toast')) dismissToast(); };
    document.addEventListener('pointerdown', onDown, true);
    return () => document.removeEventListener('pointerdown', onDown, true);
  }, [t]);
  if (!t) return null;
  return (
    <div class="toast" role="status" key={t.id}>
      <span>{t.msg}</span>
      {t.actionLabel && (
        <button onClick={() => { t.action?.(); dismissToast(); }}>{t.actionLabel}</button>
      )}
    </div>
  );
}

export function Loading() {
  return <div class="loading" aria-busy="true">Loading…</div>;
}

export function ErrorView({ error }: { error: Error }) {
  return (
    <div class="page">
      <div class="callout callout-warn">
        <strong>Couldn't load this.</strong> {error.message}
      </div>
      <a class="btn" href="#/">Back to library</a>
    </div>
  );
}
