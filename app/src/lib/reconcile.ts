import {
  activeCharacter, emptyProgress, FIRST_CHARACTER, newCharacter,
  type CharacterProgress, type GameSave, type ReadingPlace, type StepState,
} from './store';

export type Position = Omit<ReadingPlace, 'y'>;
export interface Save {
  epoch: string;
  game: GameSave;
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

type Choose = (kind: Conflict) => boolean;

// A side's change wins over an unchanged side; both changed: completion beats skip beats later,
// and a cleared versus changed record needs a decision.
function mergeSteps(base: Record<string, StepState>, local: Record<string, StepState>, remote: Record<string, StepState>, choose: Choose) {
  const steps: Record<string, StepState> = {};
  const rank = { done: 3, skipped: 2, later: 1 };
  for (const key of new Set([...Object.keys(local), ...Object.keys(remote)])) {
    const old = base[key], left = local[key], right = remote[key];
    let result;
    if (equal(left, old)) result = right;
    else if (equal(right, old)) result = left;
    else if (left && right) result = rank[left.status] > rank[right.status] ? left : right;
    else result = choose('steps') ? left : right;
    if (result) steps[key] = result;
  }
  return steps;
}

/** For small per-character fields: the changed side wins, this device on a tie. */
const changedSide = <T>(base: T, local: T, remote: T) => (equal(local, base) ? remote : local);

function mergeCharacter(b: CharacterProgress | undefined, l: CharacterProgress, r: CharacterProgress, choose: Choose): CharacterProgress {
  const base = b ?? newCharacter(l.id, '', '');
  return {
    ...r,
    name: changedSide(base.name, l.name, r.name),
    state: changedSide(base.state, l.state, r.state),
    build: changedSide(base.build, l.build, r.build),
    options: members(base.options, l.options, r.options),
    picks: changedSide(base.picks, l.picks, r.picks),
    steps: mergeSteps(base.steps, l.steps, r.steps, choose),
    goals: mergeSteps(base.goals, l.goals, r.goals, choose),
    reachedPhases: members(base.reachedPhases, l.reachedPhases, r.reachedPhases),
    lastRoute: changedSide(base.lastRoute, l.lastRoute, r.lastRoute),
  };
}

/** Same progress apart from where each character was reading. */
export function sameProgress(a: GameSave, b: GameSave) {
  const strip = (g: GameSave) => ({
    ...g, characters: Object.fromEntries(Object.entries(g.characters).map(([id, c]) => [id, { ...c, lastRoute: '' }])),
  });
  return equal(strip(a), strip(b));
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

  // Characters deleted on either device stay deleted; the rest merge one by one.
  const removedCharacters = [...new Set([...l.removedCharacters, ...r.removedCharacters])];
  const characters: Record<string, CharacterProgress> = {};
  for (const id of new Set([...Object.keys(l.characters), ...Object.keys(r.characters)])) {
    if (removedCharacters.includes(id)) continue;
    const left = l.characters[id], right = r.characters[id];
    characters[id] = left && right ? mergeCharacter(b.characters[id], left, right, choose) : left ?? right;
  }

  let notes = r.notes;
  if (l.notes !== b.notes && l.notes !== r.notes) {
    notes = r.notes === b.notes ? l.notes :
      [r.notes, l.notes].filter(Boolean).join('\n\n--- concurrent edit ---\n');
  }
  const mods = (p: GameSave) => ({ modsChosen: p.modsChosen, activeMods: p.activeMods });
  // The resume position is the active character and where it was reading.
  const position = (s: Save) => ({ character: s.game.activeCharacter, path: activeCharacter(s.game).lastRoute, place: s.place });
  const resume = pick(position(base), position(local), position(remote), 'position');
  const active = characters[resume.character] ? resume.character : Object.keys(characters)[0] ?? FIRST_CHARACTER;
  if (!characters[active]) characters[active] = newCharacter(active, 'Character 1', '');
  characters[active] = { ...characters[active], lastRoute: resume.path };

  const game: GameSave = {
    ...r, notes, ...pick(mods(b), mods(l), mods(r), 'mods'),
    characters, activeCharacter: active, removedCharacters,
    account: { steps: mergeSteps(b.account.steps, l.account.steps, r.account.steps, choose) },
    revealedSpoilers: members(b.revealedSpoilers, l.revealedSpoilers, r.revealedSpoilers),
    pinned: members(b.pinned, l.pinned, r.pinned),
    helpLevel: l.helpLevel === b.helpLevel ? r.helpLevel : l.helpLevel,
  };
  return { save: { epoch: local.epoch, game, place: resume.place }, conflicts };
}
