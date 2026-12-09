// User actions that combine a state change with feedback (haptics + undo toast).
import type { GameManifest, StepMeta } from '../content-types';
import { setStepStatus, getProgress, type StepState } from './store';
import { haptic, showToast, celebration } from './ui';
import { gameComplete, gameStats } from './content';

const LABEL = { done: 'Marked done', skipped: 'Skipped', later: 'Saved for later' } as const;

export function changeStepStatus(m: GameManifest, s: StepMeta, status: StepState['status'] | null) {
  const before = getProgress(m.id);
  const prev = before.steps[s.id]?.status ?? null;
  if (prev === status) return;
  const wasComplete = gameComplete(m, before);
  setStepStatus(m.id, s.id, status, s.phase);
  const after = getProgress(m.id);
  if (!wasComplete && gameComplete(m, after)) {
    const g = gameStats(m, after);
    haptic([40, 60, 40, 60, 120]);
    celebration.value = { game: m.id, title: m.title, done: g.done, skipped: g.skipped };
    return;
  }
  haptic(status ? 18 : 10);
  showToast(status ? LABEL[status] : 'Reset', 'Undo', () => setStepStatus(m.id, s.id, prev, s.phase));
}

export const stepPath = (m: GameManifest, s: StepMeta) => `/g/${m.id}/p/${s.phase}/s/${s.id}`;

export async function copyLink(path: string) {
  const url = `${location.origin}${location.pathname}#${path}`;
  try {
    await navigator.clipboard.writeText(url);
    showToast('Link copied');
  } catch {
    showToast('Could not copy link');
  }
}
