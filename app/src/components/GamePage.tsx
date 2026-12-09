// Standard in-game page frame: top bar, scrollable content, game nav (bottom bar, or left rail in wide
// landscape), optional Next button.
import type { ComponentChildren } from 'preact';
import type { GameManifest } from '../content-types';
import type { GameProgress } from '../lib/store';
import { TopBar, GameTopActions, BottomNav, NextFab } from './Chrome';

interface Props {
  m: GameManifest;
  prog: GameProgress;
  title: string;
  back?: string;
  fab?: boolean;
  /** Compact status shown beside the title in the top bar (wide layout only). */
  meta?: ComponentChildren;
  /** Two-pane page (list + detail): no reading-width cap; each pane scrolls on its own. */
  split?: boolean;
  children: ComponentChildren;
}

export function GamePage({ m, prog, title, back, fab, meta, split, children }: Props) {
  return (
    <div class="screen game-screen">
      <TopBar title={title} back={back ?? '/'} meta={meta} actions={<GameTopActions m={m} prog={prog} />} />
      <main class={split ? 'page page-split' : 'page'}>{children}</main>
      {fab && <NextFab m={m} prog={prog} />}
      <BottomNav gameId={m.id} />
    </div>
  );
}

export interface GameViewProps {
  m: GameManifest;
  prog: GameProgress;
}

/** List beside detail, for the wide layout. */
export function TwoPane({ list, detail, label }: { list: ComponentChildren; detail: ComponentChildren; label: string }) {
  return (
    <div class="two-pane">
      <nav class="pane pane-list" aria-label={label}>{list}</nav>
      <section class="pane pane-detail">{detail}</section>
    </div>
  );
}
