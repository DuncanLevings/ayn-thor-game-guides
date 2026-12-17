// Persistent state: global settings + per-game progress, in IndexedDB (idb-keyval).
import { signal } from '@preact/signals';
import { entries, setMany } from 'idb-keyval';
import type { Save, Version } from './reconcile';

export const PROGRESS_SCHEMA = 1;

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

export interface GameProgress {
  progressSchemaVersion: number;
  gameId: string;
  activeMods: string[];
  modsChosen: boolean;
  steps: Record<string, StepState>;
  /** Revealed spoiler spans and opened help tiers ("<step>#threats"), remembered. */
  revealedSpoilers: string[];
  /** Per-game override of settings.helpLevel; undefined = use the app setting. */
  helpLevel?: HelpLevel;
  reachedPhases: string[];
  pinned: string[];
  lastRoute: string;
  notes: string;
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
/** Map of gameId → progress. Replaced immutably on every change so signals fire. */
export const progress = signal<Record<string, GameProgress>>({});
export const storageReady = signal(false);
export const loadFailed = signal(false);
export const saveFailed = signal(false);
export const saving = signal(false);
export const storagePersisted = signal<boolean | null>(null);

export function emptyProgress(gameId: string): GameProgress {
  return {
    progressSchemaVersion: PROGRESS_SCHEMA, gameId, activeMods: [], modsChosen: false, steps: {},
    revealedSpoilers: [], reachedPhases: [], pinned: [], lastRoute: '', notes: '',
  };
}

export async function initStore() {
  loadFailed.value = false;
  try {
    const all: Record<string, GameProgress> = {};
    for (const [k, value] of await entries()) {
      if (typeof k !== 'string') continue;
      if (k === 'recovery') history.value = value;
      if (k === 'lastCloudGame') lastCloudGame = value;
      if (k.startsWith('epoch:')) epochs.set(k.slice(6), value);
      if (k.startsWith('base:')) bases.set(k.slice(5), value);
      if (k === 'settings') settings.value = { ...defaultSettings, ...value };
      if (k.startsWith('reading:') && value) places.set(k.slice(8), value);
      if (k.startsWith('progress:')) {
        const p = value as GameProgress;
        if (p) all[p.gameId] = { ...emptyProgress(p.gameId), ...p };
      }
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
type RecordValue = Settings | GameProgress | ReadingPlace | Version | Snapshot[] | string | null;
export const changed = signal(0);
export const bases = new Map<string, Version>();
export let lastCloudGame = '';
const epochs = new Map<string, string>();
interface Snapshot { id: string; reason: string; at: string; save: Save }
export const history = signal<Snapshot[]>([]);

export function localSave(id: string): Save {
  const game = getProgress(id);
  const reading = places.get(id);
  const save: Save = { epoch: epochs.get(id) ?? '', game };
  if (reading && reading.path === game.lastRoute) {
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

export const received = new WeakSet<GameProgress>();
export function applySave(id: string, save: Save) {
  received.add(save.game);
  epochs.set(id, save.epoch);
  schedule('epoch:' + id, save.epoch);
  if (save.place) rememberPlace(id, { ...save.place, y: -1 });
  else {
    places.delete(id);
    schedule('reading:' + id, null);
  }
  updateProgress(id, () => save.game);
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

export function getProgress(gameId: string): GameProgress {
  return progress.value[gameId] ?? emptyProgress(gameId);
}

export function updateProgress(gameId: string, fn: (p: GameProgress) => GameProgress) {
  const next = fn(getProgress(gameId));
  progress.value = { ...progress.value, [gameId]: next };
  schedule(`progress:${gameId}`, next);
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
  games: Record<string, GameProgress>;
}

export function makeBackup(): Backup {
  return {
    app: 'thor-game-guides', progressSchemaVersion: PROGRESS_SCHEMA, exportedAt: new Date().toISOString(),
    settings: settings.value, games: progress.value,
  };
}

export function parseBackup(text: string): Backup {
  const b = JSON.parse(text) as Backup;
  if (b.app !== 'thor-game-guides') throw new Error('Not a Game Guides backup file.');
  if (b.progressSchemaVersion > PROGRESS_SCHEMA) throw new Error('Backup is from a newer app version. Update the app first.');
  if (!b.games || typeof b.games !== 'object') throw new Error('Backup has no game data.');
  return b;
}

/** Merges a backup into current progress. Newest status per step wins; differing notes are appended. */
export async function mergeBackup(b: Backup) {
  const games = { ...progress.value };
  for (const [id, raw] of Object.entries(b.games)) {
    const incoming = { ...emptyProgress(id), ...raw };
    const cur = games[id];
    if (!cur) { games[id] = incoming; continue; }
    checkpoint(id, 'Before import');
    const steps = { ...cur.steps };
    for (const [sid, st] of Object.entries(incoming.steps)) if (!steps[sid] || steps[sid].at < st.at) steps[sid] = st;
    const union = (a: string[], b: string[]) => [...new Set([...a, ...b])];
    games[id] = {
      ...cur, steps,
      activeMods: cur.modsChosen ? cur.activeMods : incoming.activeMods,
      modsChosen: cur.modsChosen || incoming.modsChosen,
      reachedPhases: union(cur.reachedPhases, incoming.reachedPhases),
      revealedSpoilers: union(cur.revealedSpoilers, incoming.revealedSpoilers),
      pinned: union(cur.pinned, incoming.pinned),
      notes: !incoming.notes || cur.notes === incoming.notes ? cur.notes : `${cur.notes}\n\n--- imported ---\n${incoming.notes}`,
    };
  }
  progress.value = games;
  for (const [id, g] of Object.entries(games)) schedule('progress:' + id, g);
  return flushPending();
}
