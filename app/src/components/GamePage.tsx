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
  children: ComponentChildren;
}

export function GamePage({ m, prog, title, back, fab, meta, children }: Props) {
  return (
    <div class="screen game-screen">
      <TopBar title={title} back={back ?? '/'} meta={meta} actions={<GameTopActions m={m} prog={prog} />} />
      <main class="page">{children}</main>
      {fab && <NextFab m={m} prog={prog} />}
      <BottomNav gameId={m.id} />
    </div>
  );
}

export interface GameViewProps {
  m: GameManifest;
  prog: GameProgress;
}
