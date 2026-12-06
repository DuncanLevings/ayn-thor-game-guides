// Standard in-game page frame: top bar, scrollable content, bottom nav, optional Next button.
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
  children: ComponentChildren;
}

export function GamePage({ m, prog, title, back, fab, children }: Props) {
  return (
    <div class="screen">
      <TopBar title={title} back={back ?? '/'} actions={<GameTopActions m={m} prog={prog} />} />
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
