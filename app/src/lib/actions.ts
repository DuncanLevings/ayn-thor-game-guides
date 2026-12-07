// User actions that combine a state change with feedback (haptics + undo toast).
import type { GameManifest, StepMeta } from '../content-types';
import { setStepStatus, getProgress, type StepState } from './store';
import { haptic, showToast } from './ui';

const LABEL = { done: 'Marked done', skipped: 'Skipped', later: 'Saved for later' } as const;

export function changeStepStatus(m: GameManifest, s: StepMeta, status: StepState['status'] | null) {
  const prev = getProgress(m.id).steps[s.id]?.status ?? null;
  if (prev === status) return;
  setStepStatus(m.id, s.id, status, s.phase);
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
