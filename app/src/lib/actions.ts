// User actions that combine a state change with feedback (haptics + undo toast).
import type { GameManifest, StepMeta } from '../content-types';
import { setStepStatus, setPick, getProgress, type StepState } from './store';
import { haptic, showToast, celebration } from './ui';
import { gameComplete, gameStats } from './content';
import { routeFor, pickKey } from './route';

const LABEL = { done: 'Marked done', skipped: 'Skipped', later: 'Saved for later' } as const;

export function changeStepStatus(m: GameManifest, s: StepMeta, status: StepState['status'] | null) {
  const before = routeFor(m, getProgress(m.id)).prog;
  const prev = before.steps[s.id]?.status ?? null;
  if (prev === status) return;
  const wasComplete = gameComplete(m, before);
  // A choice step that isn't done has no pick: clearing it brings the build's pick (or no branch) back.
  const key = status !== 'done' ? pickKey(m, s) : undefined;
  const prevPick = key ? getProgress(m.id).picks[key] ?? null : null;
  if (key) setPick(m.id, key, null, s, status);
  else setStepStatus(m.id, s.id, status, s.phase);
  const after = routeFor(m, getProgress(m.id)).prog;
  if (!wasComplete && gameComplete(m, after)) {
    const g = gameStats(m, after);
    haptic([40, 60, 40, 60, 120]);
    celebration.value = { game: m.id, title: m.title, done: g.done, skipped: g.skipped };
    return;
  }
  haptic(status ? 18 : 10);
  showToast(status ? LABEL[status] : 'Reset', 'Undo', () => (key ? setPick(m.id, key, prevPick, s, prev) : setStepStatus(m.id, s.id, prev, s.phase)));
}

/** Picks an option at a choice step: records it, marks the step done, and offers undo. */
export function pickOption(m: GameManifest, s: StepMeta, option: string) {
  const key = pickKey(m, s);
  if (!key) return;
  const before = getProgress(m.id);
  const prevPick = before.picks[key] ?? null, prevStatus = before.steps[s.id]?.status ?? null;
  if (prevPick === option && prevStatus === 'done') return;
  setPick(m.id, key, option, s, 'done');
  haptic(18);
  showToast('Picked', 'Undo', () => setPick(m.id, key, prevPick, s, prevStatus));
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
