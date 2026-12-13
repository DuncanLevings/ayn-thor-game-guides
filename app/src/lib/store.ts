// Persistent state: global settings + per-game progress, in IndexedDB (idb-keyval).
import { signal } from '@preact/signals';
import { get, set, keys, del } from 'idb-keyval';

export const PROGRESS_SCHEMA = 1;

/** How much of a tough fight's help ladder shows by default: prep only, + threats, or everything (+ full plan). */
export type HelpLevel = 'prep' | 'threats' | 'all';

export interface Settings {
  fontSize: number; // px, root font size
  helpLevel: HelpLevel;
  variant: 'normal' | 'dim';
  haptics: boolean;
  showDemo: boolean;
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
  mediaCachedFor?: string; // build time media was last pre-fetched for
}

/** Root font sizes offered in Settings (px). Larger steps suit the 7" screen at arm's length. */
export const FONT_SIZES = [14, 15, 16, 17, 18, 19, 20, 21, 22, 24, 26, 28];
export const DEFAULT_FONT_SIZE = 17;

const defaultSettings: Settings = { fontSize: DEFAULT_FONT_SIZE, helpLevel: 'prep', variant: 'normal', haptics: true, showDemo: true, seenIntro: false };

export const settings = signal<Settings>({ ...defaultSettings });
/** Map of gameId → progress. Replaced immutably on every change so signals fire. */
export const progress = signal<Record<string, GameProgress>>({});
export const storageReady = signal(false);
export const storagePersisted = signal<boolean | null>(null);

export function emptyProgress(gameId: string): GameProgress {
  return {
    progressSchemaVersion: PROGRESS_SCHEMA, gameId, activeMods: [], modsChosen: false, steps: {},
    revealedSpoilers: [], reachedPhases: [], pinned: [], lastRoute: '', notes: '',
  };
}

export async function initStore() {
  try {
    const s = await get<Settings>('settings');
    if (s) settings.value = { ...defaultSettings, ...s };
    const all: Record<string, GameProgress> = {};
    for (const k of await keys()) {
      if (typeof k === 'string' && k.startsWith('progress:')) {
        const p = await get<GameProgress>(k);
        if (p) all[p.gameId] = { ...emptyProgress(p.gameId), ...p };
      }
    }
    progress.value = all;
  } catch (e) {
    console.warn('Storage unavailable, progress will not persist', e);
  }
  storageReady.value = true;
  try {
    if (navigator.storage?.persist) storagePersisted.value = (await navigator.storage.persisted()) || (await navigator.storage.persist());
  } catch { /* ignore */ }
}

// ---- debounced write-through
const pending = new Map<string, ReturnType<typeof setTimeout>>();
function schedule(key: string, value: () => unknown) {
  clearTimeout(pending.get(key));
  pending.set(key, setTimeout(() => {
    pending.delete(key);
    set(key, value()).catch((e) => console.warn('save failed', e));
  }, 300));
}
// Flush on hide so nothing is lost if the app is killed.
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'hidden') return;
  for (const [key, t] of pending) {
    clearTimeout(t);
    pending.delete(key);
    if (key === 'settings') set(key, settings.value);
    else set(key, progress.value[key.slice('progress:'.length)]);
  }
});

export function updateSettings(patch: Partial<Settings>) {
  settings.value = { ...settings.value, ...patch };
  schedule('settings', () => settings.value);
}

export function getProgress(gameId: string): GameProgress {
  return progress.value[gameId] ?? emptyProgress(gameId);
}

export function updateProgress(gameId: string, fn: (p: GameProgress) => GameProgress) {
  const next = fn(getProgress(gameId));
  progress.value = { ...progress.value, [gameId]: next };
  schedule(`progress:${gameId}`, () => progress.value[gameId]);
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
  const { [gameId]: _, ...rest } = progress.value;
  progress.value = rest;
  clearTimeout(pending.get(`progress:${gameId}`));
  await del(`progress:${gameId}`);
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
  for (const [id, g] of Object.entries(games)) await set(`progress:${id}`, g);
}
