// User actions that combine a state change with feedback (haptics + undo toast).
import type { GameManifest, StepMeta } from '../content-types';
import { setStepStatus, setPick, setGoal, getProgress, type StepState } from './store';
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

/** Ticks or unticks a build bracket (kept with the character's steps) or goal, with undo. */
export function togglePlanItem(gameId: string, kind: 'bracket' | 'goal', id: string) {
  const p = getProgress(gameId);
  const prev = (kind === 'goal' ? p.goals : p.steps)[id]?.status ?? null;
  const set = (status: StepState['status'] | null) => (kind === 'goal' ? setGoal(gameId, id, status) : setStepStatus(gameId, id, status));
  set(prev === 'done' ? null : 'done');
  haptic(prev ? 10 : 18);
  showToast(prev ? 'Reset' : LABEL.done, 'Undo', () => set(prev));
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
