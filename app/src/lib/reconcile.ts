import { emptyProgress, type GameProgress, type ReadingPlace, type StepState } from './store';

export type Position = Omit<ReadingPlace, 'y'>;
export interface Save {
  epoch: string;
  game: GameProgress;
  place?: Position;
}
export interface Version {
  revision: number;
  save: Save;
}
export type Choice = 'device' | 'cloud';
export type Conflict = 'mods' | 'position' | 'reset' | 'steps';
export type Choices = Partial<Record<Conflict, Choice>>;

export function initial(id: string): Save {
  return { epoch: '', game: emptyProgress(id) };
}

export function equal(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false;
  const left = a as Record<string, unknown>, right = b as Record<string, unknown>;
  return [...new Set([...Object.keys(left), ...Object.keys(right)])].every(k => equal(left[k], right[k]));
}

// Compare membership against the shared ancestor so removals propagate too.
function members(base: string[], local: string[], remote: string[]) {
  const before = new Set(base), left = new Set(local), right = new Set(remote);
  return [...new Set([...remote, ...local])].filter(k =>
    left.has(k) === before.has(k) ? right.has(k) : left.has(k));
}

export function reconcile(base: Save, local: Save, remote: Save, choices: Choices = {}) {
  const conflicts: Conflict[] = [];
  const choose = (kind: Conflict) => {
    if (!choices[kind] && !conflicts.includes(kind)) conflicts.push(kind);
    return choices[kind] === 'device';
  };
  if (local.epoch !== remote.epoch) {
    // A published reset supersedes any edits from an older generation.
    if (local.epoch === base.epoch) return { save: remote, conflicts };
    if (equal(base, remote) || choose('reset')) return { save: local, conflicts };
    return { save: remote, conflicts };
  }
  const b = base.game, l = local.game, r = remote.game;
  const pick = <T>(ancestor: T, left: T, right: T, kind: Conflict) =>
    equal(left, ancestor) || equal(left, right) ? right :
    equal(right, ancestor) || choose(kind) ? left : right;

  const steps: Record<string, StepState> = {};
  const rank = { done: 3, skipped: 2, later: 1 };
  for (const key of new Set([...Object.keys(l.steps), ...Object.keys(r.steps)])) {
    const old = b.steps[key], left = l.steps[key], right = r.steps[key];
    let result;
    if (equal(left, old)) result = right;
    else if (equal(right, old)) result = left;
    else if (left && right) result = rank[left.status] > rank[right.status] ? left : right;
    else result = choose('steps') ? left : right;
    if (result) steps[key] = result;
  }

  let notes = r.notes;
  if (l.notes !== b.notes && l.notes !== r.notes) {
    notes = r.notes === b.notes ? l.notes :
      [r.notes, l.notes].filter(Boolean).join('\n\n--- concurrent edit ---\n');
  }
  const mods = (p: GameProgress) => ({ modsChosen: p.modsChosen, activeMods: p.activeMods });
  const position = (s: Save) => ({ path: s.game.lastRoute, place: s.place });
  const resume = pick(position(base), position(local), position(remote), 'position');
  const game = {
    ...r, steps, notes, ...pick(mods(b), mods(l), mods(r), 'mods'),
    lastRoute: resume.path,
    reachedPhases: members(b.reachedPhases, l.reachedPhases, r.reachedPhases),
    revealedSpoilers: members(b.revealedSpoilers, l.revealedSpoilers, r.revealedSpoilers),
    pinned: members(b.pinned, l.pinned, r.pinned),
    helpLevel: l.helpLevel === b.helpLevel ? r.helpLevel : l.helpLevel,
  };
  return { save: { epoch: local.epoch, game, place: resume.place }, conflicts };
}
