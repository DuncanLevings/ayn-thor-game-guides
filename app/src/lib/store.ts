// Persistent state: global settings + per-game progress, in IndexedDB (idb-keyval).
import { signal } from '@preact/signals';
import { entries, setMany } from 'idb-keyval';
import type { Save, Version } from './reconcile';

/** v2 stores progress per character (docs/agents/app-architecture.md → Characters). v1 records migrate on read. */
export const PROGRESS_SCHEMA = 2;

/** How much of a tough fight's help ladder shows by default: prep only, + threats, or everything (+ full plan). */
export type HelpLevel = 'prep' | 'threats' | 'all';

export interface Settings {
  fontSize: number; // px, root font size
  helpLevel: HelpLevel;
  variant: 'normal' | 'dim';
  haptics: boolean;
  showDemo: boolean;
  showDrafts: boolean;
  cardSize: CardSize;
  seenIntro: boolean;
  lastGame?: string;
}

/** done and skipped are settled. later is parked: the route moves past it, but it still counts as unfinished. */
export interface StepState { status: 'done' | 'skipped' | 'later'; at: string }

/** Fields shared by every character of a game. */
interface SharedProgress {
  progressSchemaVersion: number;
  gameId: string;
  activeMods: string[];
  modsChosen: boolean;
  /** Revealed spoiler spans and opened help tiers ("<step>#threats"), remembered. */
  revealedSpoilers: string[];
  /** Per-game override of settings.helpLevel; undefined = use the app setting. */
  helpLevel?: HelpLevel;
  pinned: string[];
  notes: string;
}

/** One playthrough. Games without `characters` in game.json have exactly one, shown nowhere. */
export interface CharacterProgress {
  id: string;
  name: string;
  build?: string;
  options: string[];
  /** Choice picks: "<choice>@<pass>" or "<choice>" → option id. */
  picks: Record<string, string>;
  steps: Record<string, StepState>;
  goals: Record<string, StepState>;
  reachedPhases: string[];
  lastRoute: string;
  state: 'active' | 'retired';
  createdAt: string;
}

/** What IndexedDB, backups and cloud sync hold for one game. */
export interface GameSave extends SharedProgress {
  /** Completions behind account-scope coverage. */
  account: { steps: Record<string, StepState> };
  characters: Record<string, CharacterProgress>;
  activeCharacter: string;
  /** Deleted character ids, so a sync from another device can't bring them back. */
  removedCharacters: string[];
}

/** What views and content logic read: shared fields plus the active character's progress.
 *  reachedPhases is the union over all characters, so progressive reveal is per game. */
export interface GameProgress extends SharedProgress {
  steps: Record<string, StepState>;
  reachedPhases: string[];
  lastRoute: string;
  /** The active character's build, options and player picks (read-only here; set with the character functions). */
  build?: string;
  options: string[];
  picks: Record<string, string>;
  /** The active character's build goals. */
  goals: Record<string, StepState>;
  /** Done steps of every character, plus those kept from removed ones: what account-scope coverage counts. */
  accountSteps: Record<string, StepState>;
  /** Active when-terms: mods, then "build:x", "opt:x", "pick:x[@pass]". route.ts adds the build's default picks. */
  terms: string[];
}

/** When-terms for a character, from its own state (the build's default picks come from route.ts). */
export function characterTerms(mods: readonly string[], c: Pick<CharacterProgress, 'build' | 'options' | 'picks'>, picks = c.picks): string[] {
  return [
    ...mods,
    ...(c.build ? [`build:${c.build}`] : []),
    ...c.options.map((o) => `opt:${o}`),
    ...Object.entries(picks).map(([key, option]) => `pick:${option}${key.includes('@') ? key.slice(key.indexOf('@')) : ''}`),
  ];
}

/** Device-local layout snapshot, separate from portable progress. */
export interface ReadingPlace {
  path: string;
  y: number;
  anchor?: string;
  paragraph?: number;
  fraction?: number;
  expanded?: string[];
  areas?: [string, boolean][];
}
export const places = new Map<string, ReadingPlace>();

/** Root font sizes offered in Settings (px). Larger steps suit the 7" screen at arm's length. */
export const FONT_SIZES = [14, 15, 16, 17, 18, 19, 20, 21, 22, 24, 26, 28];
export const DEFAULT_FONT_SIZE = 17;

/** Library card sizes: each scales the cover art, title and grid columns together (styles.css → library). */
export const CARD_SIZES = [
  { id: 's', label: 'Small' },
  { id: 'm', label: 'Medium' },
  { id: 'l', label: 'Large' },
  { id: 'xl', label: 'Extra large' },
] as const;
export type CardSize = (typeof CARD_SIZES)[number]['id'];
export const DEFAULT_CARD_SIZE: CardSize = 'l';

const defaultSettings: Settings = { fontSize: DEFAULT_FONT_SIZE, helpLevel: 'prep', variant: 'normal', haptics: true, showDemo: true, showDrafts: true, cardSize: DEFAULT_CARD_SIZE, seenIntro: false };

export const settings = signal<Settings>({ ...defaultSettings });
/** Map of gameId → saved progress. Replaced immutably on every change so signals fire. */
export const progress = signal<Record<string, GameSave>>({});
export const storageReady = signal(false);
export const loadFailed = signal(false);
export const saveFailed = signal(false);
export const saving = signal(false);
export const storagePersisted = signal<boolean | null>(null);

/** The character every game starts with (and every v1 record migrates into). Deterministic, so saves compare equal. */
export const FIRST_CHARACTER = 'main';

export function newCharacter(id: string, name: string, createdAt: string): CharacterProgress {
  return { id, name, options: [], picks: {}, steps: {}, goals: {}, reachedPhases: [], lastRoute: '', state: 'active', createdAt };
}

export function emptyProgress(gameId: string): GameSave {
  return {
    progressSchemaVersion: PROGRESS_SCHEMA, gameId, activeMods: [], modsChosen: false,
    revealedSpoilers: [], pinned: [], notes: '', account: { steps: {} },
    characters: { [FIRST_CHARACTER]: newCharacter(FIRST_CHARACTER, 'Character 1', '') },
    activeCharacter: FIRST_CHARACTER, removedCharacters: [],
  };
}

/** Reads a stored, imported or synced record of any schema version as v2. */
export function migrate(raw: GameSave | (Partial<GameProgress> & { gameId: string })): GameSave {
  const empty = emptyProgress(raw.gameId);
  if ((raw.progressSchemaVersion ?? 1) >= 2) return { ...empty, ...(raw as GameSave) };
  const { steps = {}, reachedPhases = [], lastRoute = '', ...shared } = raw as Partial<GameProgress>;
  const first = { ...empty.characters[FIRST_CHARACTER], steps, reachedPhases, lastRoute };
  return { ...empty, ...shared, progressSchemaVersion: PROGRESS_SCHEMA, characters: { [FIRST_CHARACTER]: first } };
}

export function migrateSave(save: Save): Save {
  return { ...save, game: migrate(save.game) };
}

export function activeCharacter(game: GameSave): CharacterProgress {
  return game.characters[game.activeCharacter] ?? Object.values(game.characters)[0] ?? newCharacter(FIRST_CHARACTER, 'Character 1', '');
}

/** Step records across every character, for summaries. */
export function stepCount(game: GameSave): number {
  return Object.values(game.characters).reduce((n, c) => n + Object.keys(c.steps).length, 0);
}

/** Done steps across every character and the account record (earliest completion kept). */
export function accountDone(game: GameSave): Record<string, StepState> {
  const out: Record<string, StepState> = {};
  for (const steps of [game.account.steps, ...Object.values(game.characters).map((c) => c.steps)]) {
    for (const [id, st] of Object.entries(steps)) if (st.status === 'done' && (!out[id] || st.at < out[id].at)) out[id] = st;
  }
  return out;
}

// Views are cached per saved object, so an unchanged game keeps the same identity between renders.
const views = new WeakMap<GameSave, GameProgress>();
export function viewOf(game: GameSave): GameProgress {
  let v = views.get(game);
  if (v) return v;
  const { account, characters, activeCharacter: _, removedCharacters, ...shared } = game;
  const c = activeCharacter(game);
  const reached = new Set(Object.values(characters).flatMap((x) => x.reachedPhases));
  v = {
    ...shared, steps: c.steps, lastRoute: c.lastRoute, reachedPhases: [...reached],
    build: c.build, options: c.options, picks: c.picks, goals: c.goals, accountSteps: accountDone(game), terms: characterTerms(shared.activeMods, c),
  };
  views.set(game, v);
  return v;
}

export async function initStore() {
  loadFailed.value = false;
  try {
    const all: Record<string, GameSave> = {};
    for (const [k, value] of await entries()) {
      if (typeof k !== 'string') continue;
      if (k === 'recovery') history.value = (value as Snapshot[]).map((s) => ({ ...s, save: migrateSave(s.save) }));
      if (k === 'lastCloudGame') lastCloudGame = value;
      if (k.startsWith('epoch:')) epochs.set(k.slice(6), value);
      if (k.startsWith('base:') && value) bases.set(k.slice(5), { ...value, save: migrateSave(value.save) });
      if (k === 'settings') settings.value = { ...defaultSettings, ...value };
      if (k.startsWith('reading:') && value) places.set(k.slice(8), value);
      if (k.startsWith('progress:') && value) all[value.gameId] = migrate(value);
    }
    progress.value = all;
  } catch (e) {
    console.warn('Could not read guide progress', e);
    loadFailed.value = true;
    return;
  }
  storageReady.value = true;
  try {
    if (navigator.storage?.persist) storagePersisted.value = (await navigator.storage.persisted()) || (await navigator.storage.persist());
  } catch { /* ignore */ }
}

// Coalesce synchronous changes from one action. Start writing before the next
// event, since closing the guide can interrupt a timer or a write begun on hide.
type RecordValue = Settings | GameSave | ReadingPlace | Version | Snapshot[] | string | null;
export const changed = signal(0);
export const bases = new Map<string, Version>();
export let lastCloudGame = '';
const epochs = new Map<string, string>();
interface Snapshot { id: string; reason: string; at: string; save: Save }
export const history = signal<Snapshot[]>([]);

export function localSave(id: string): Save {
  const game = getSave(id);
  const reading = places.get(id);
  const save: Save = { epoch: epochs.get(id) ?? '', game };
  if (reading && reading.path === activeCharacter(game).lastRoute) {
    const { y, ...place } = reading;
    save.place = place;
  }
  return save;
}

export function checkpoint(id: string, reason: string, save = localSave(id)) {
  const item = { id, reason, at: new Date().toISOString(), save };
  const next = [item, ...history.value].slice(0, 20);
  while (next.length > 1 && JSON.stringify(next).length > 2000000) next.pop();
  history.value = next;
  schedule('recovery', next);
}

export function acceptLastGame(id: string) {
  lastCloudGame = id;
  schedule('lastCloudGame', id);
  if (id && settings.peek().lastGame !== id) updateSettings({ lastGame: id });
}

/** Progress views that arrived from sync or a restore, so step cards don't treat them as the player's own action. */
export const received = new WeakSet<GameProgress>();
export function applySave(id: string, save: Save) {
  received.add(viewOf(save.game));
  epochs.set(id, save.epoch);
  schedule('epoch:' + id, save.epoch);
  if (save.place) rememberPlace(id, { ...save.place, y: -1 });
  else {
    places.delete(id);
    schedule('reading:' + id, null);
  }
  setSave(id, save.game);
}

export function acknowledge(id: string, version: Version) {
  bases.set(id, version);
  schedule('base:' + id, version);
}

export function restore(item: Snapshot) {
  checkpoint(item.id, 'Before restore');
  applySave(item.id, { ...item.save, epoch: crypto.randomUUID() });
}

export async function persistChanges() {
  return flushPending();
}
const pending = new Map<string, RecordValue>();
const failed = new Map<string, RecordValue>();
let writes = 0;
async function flushPending() {
  if (!pending.size) return true;
  const batch = [...pending];
  pending.clear();
  writes++;
  saving.value = true;
  try {
    await setMany(batch);
    for (const [key] of batch) failed.delete(key);
    return true;
  } catch (error) {
    console.warn('Guide save failed', error);
    for (const [key, value] of batch) failed.set(key, value);
    return false;
  } finally {
    saving.value = --writes > 0;
    saveFailed.value = failed.size > 0;
  }
}

function schedule(key: string, value: RecordValue) {
  if (!pending.size) queueMicrotask(flushPending);
  pending.set(key, value);
  if (key === 'settings' || key.startsWith('progress:') || key.startsWith('reading:')) changed.value++;
}

export function rememberPlace(gameId: string, place: ReadingPlace) {
  places.set(gameId, place);
  schedule('reading:' + gameId, place);
}

export function retrySave() {
  for (const [key, value] of failed) if (!pending.has(key)) schedule(key, value);
}

export function updateSettings(patch: Partial<Settings>) {
  settings.value = { ...settings.value, ...patch };
  schedule('settings', settings.value);
}

export function getSave(gameId: string): GameSave {
  return progress.value[gameId] ?? emptyProgress(gameId);
}

/** The active character's progress plus the game's shared fields. */
export function getProgress(gameId: string): GameProgress {
  return viewOf(getSave(gameId));
}

function setSave(gameId: string, next: GameSave) {
  progress.value = { ...progress.value, [gameId]: next };
  schedule(`progress:${gameId}`, next);
}

const union = (a: string[], b: string[]) => [...new Set([...a, ...b])];

/** Edits through the view: shared fields go to the game, steps, last route and newly reached phases to the active character. */
export function updateProgress(gameId: string, fn: (p: GameProgress) => GameProgress) {
  const save = getSave(gameId);
  const before = viewOf(save);
  const after = fn(before);
  if (after === before) return;
  const c = activeCharacter(save);
  const reached = after.reachedPhases.filter((x) => !before.reachedPhases.includes(x));
  const character = {
    ...c, steps: after.steps, lastRoute: after.lastRoute,
    reachedPhases: reached.length ? union(c.reachedPhases, reached) : c.reachedPhases,
  };
  setSave(gameId, {
    ...save,
    activeMods: after.activeMods, modsChosen: after.modsChosen, revealedSpoilers: after.revealedSpoilers,
    helpLevel: after.helpLevel, pinned: after.pinned, notes: after.notes,
    characters: { ...save.characters, [c.id]: character },
  });
}

// ---- characters (games with `characters` in game.json; others keep the first one, unseen)
function updateCharacters(gameId: string, fn: (game: GameSave) => GameSave) {
  setSave(gameId, fn(getSave(gameId)));
}

/** Creates a character, makes it active and returns its id. */
export function createCharacter(gameId: string, name: string): string {
  const id = crypto.randomUUID();
  updateCharacters(gameId, (g) => ({
    ...g, activeCharacter: id,
    characters: { ...g.characters, [id]: newCharacter(id, name, new Date().toISOString()) },
  }));
  return id;
}

export function switchCharacter(gameId: string, id: string) {
  updateCharacters(gameId, (g) => (g.characters[id] ? { ...g, activeCharacter: id } : g));
}

export function editCharacter(gameId: string, id: string, patch: Partial<Pick<CharacterProgress, 'name' | 'state' | 'build' | 'options'>>) {
  updateCharacters(gameId, (g) => (g.characters[id] ? { ...g, characters: { ...g.characters, [id]: { ...g.characters[id], ...patch } } } : g));
}

/** Removes a character for good (a recovery snapshot is kept). The last character can't be removed. */
export function removeCharacter(gameId: string, id: string) {
  const game = getSave(gameId);
  const rest = Object.keys(game.characters).filter((x) => x !== id);
  if (!game.characters[id] || !rest.length) return;
  checkpoint(gameId, 'Before removing a character');
  const { [id]: _, ...characters } = game.characters;
  // Its completions still count for account-scope coverage (achievements stay earned in the game).
  const account = { steps: accountDone({ ...game, characters: { [id]: game.characters[id] } }) };
  setSave(gameId, {
    ...game, characters, account, removedCharacters: union(game.removedCharacters, [id]),
    activeCharacter: game.activeCharacter === id ? rest[0] : game.activeCharacter,
  });
}

export function setStepStatus(gameId: string, stepId: string, status: StepState['status'] | null, phaseId?: string) {
  updateProgress(gameId, (p) => {
    const steps = { ...p.steps };
    if (status) steps[stepId] = { status, at: new Date().toISOString() };
    else delete steps[stepId];
    const reachedPhases = phaseId && status && !p.reachedPhases.includes(phaseId) ? [...p.reachedPhases, phaseId] : p.reachedPhases;
    return { ...p, steps, reachedPhases };
  });
}

/** Records the player's pick at a choice step (null clears it) and settles the step with it. */
export function setPick(gameId: string, key: string, option: string | null, step: { id: string; phase: string }, status: StepState['status'] | null) {
  setStepStatus(gameId, step.id, status, step.phase);
  updateCharacters(gameId, (g) => {
    const c = activeCharacter(g);
    const picks = { ...c.picks };
    if (option) picks[key] = option;
    else delete picks[key];
    return { ...g, characters: { ...g.characters, [c.id]: { ...c, picks } } };
  });
}

/** Ticks (or clears) a build goal for the active character. */
export function setGoal(gameId: string, goalId: string, status: StepState['status'] | null) {
  updateCharacters(gameId, (g) => {
    const c = activeCharacter(g);
    const goals = { ...c.goals };
    if (status) goals[goalId] = { status, at: new Date().toISOString() };
    else delete goals[goalId];
    return { ...g, characters: { ...g.characters, [c.id]: { ...c, goals } } };
  });
}

export function markPhaseReached(gameId: string, phaseId: string) {
  updateProgress(gameId, (p) => (p.reachedPhases.includes(phaseId) ? p : { ...p, reachedPhases: [...p.reachedPhases, phaseId] }));
}

export function revealSpoilers(gameId: string, keys: string[]) {
  updateProgress(gameId, (p) => {
    const add = keys.filter((k) => !p.revealedSpoilers.includes(k));
    return add.length ? { ...p, revealedSpoilers: [...p.revealedSpoilers, ...add] } : p;
  });
}

export async function resetGame(gameId: string) {
  checkpoint(gameId, 'Before reset');
  applySave(gameId, { epoch: crypto.randomUUID(), game: emptyProgress(gameId) });
  if (!await flushPending()) throw new Error('Reset could not be saved');
}

// ---- export / import
export interface Backup {
  /** Legacy app id, kept so older backups still import. */
  app: 'thor-game-guides';
  progressSchemaVersion: number;
  exportedAt: string;
  settings: Settings;
  games: Record<string, GameSave>;
}

export function makeBackup(): Backup {
  return {
    app: 'thor-game-guides', progressSchemaVersion: PROGRESS_SCHEMA, exportedAt: new Date().toISOString(),
    settings: settings.value, games: progress.value,
  };
}

/** Reads a backup of any schema version up to this app's, migrating its games to v2. */
export function parseBackup(text: string): Backup {
  const b = JSON.parse(text) as Backup;
  if (b.app !== 'thor-game-guides') throw new Error('Not a Game Guides backup file.');
  if (b.progressSchemaVersion > PROGRESS_SCHEMA) throw new Error('Backup is from a newer app version. Update the app first.');
  if (!b.games || typeof b.games !== 'object') throw new Error('Backup has no game data.');
  const games = Object.fromEntries(Object.entries(b.games).map(([id, g]) => [id, migrate({ ...g, gameId: id })]));
  return { ...b, games };
}

/** Newest status per step wins. */
function newest(cur: Record<string, StepState>, incoming: Record<string, StepState>) {
  const steps = { ...cur };
  for (const [id, st] of Object.entries(incoming)) if (!steps[id] || steps[id].at < st.at) steps[id] = st;
  return steps;
}

function mergeCharacter(cur: CharacterProgress, incoming: CharacterProgress): CharacterProgress {
  return {
    ...cur,
    steps: newest(cur.steps, incoming.steps),
    goals: newest(cur.goals, incoming.goals),
    reachedPhases: union(cur.reachedPhases, incoming.reachedPhases),
    lastRoute: cur.lastRoute || incoming.lastRoute,
  };
}

/** Merges a backup into current progress, character by character. Differing notes are appended; current settings stay. */
export async function mergeBackup(b: Backup) {
  const games = { ...progress.value };
  for (const [id, incoming] of Object.entries(b.games)) {
    const cur = games[id];
    if (!cur) { games[id] = incoming; continue; }
    checkpoint(id, 'Before import');
    const removedCharacters = union(cur.removedCharacters, incoming.removedCharacters);
    const characters: Record<string, CharacterProgress> = {};
    for (const c of [...Object.values(cur.characters), ...Object.values(incoming.characters)]) {
      if (removedCharacters.includes(c.id)) continue;
      characters[c.id] = characters[c.id] ? mergeCharacter(characters[c.id], c) : c;
    }
    if (!Object.keys(characters).length) characters[cur.activeCharacter] = activeCharacter(cur);
    games[id] = {
      ...cur, characters, removedCharacters,
      activeCharacter: characters[cur.activeCharacter] ? cur.activeCharacter : Object.keys(characters)[0],
      account: { steps: newest(cur.account.steps, incoming.account.steps) },
      activeMods: cur.modsChosen ? cur.activeMods : incoming.activeMods,
      modsChosen: cur.modsChosen || incoming.modsChosen,
      revealedSpoilers: union(cur.revealedSpoilers, incoming.revealedSpoilers),
      pinned: union(cur.pinned, incoming.pinned),
      notes: !incoming.notes || cur.notes === incoming.notes ? cur.notes : `${cur.notes}\n\n--- imported ---\n${incoming.notes}`,
    };
  }
  progress.value = games;
  for (const [id, g] of Object.entries(games)) schedule('progress:' + id, g);
  return flushPending();
}
