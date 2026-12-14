import { signal, computed } from '@preact/signals';
import { acceptLastGame, acknowledge, applySave, bases, changed, checkpoint, lastCloudGame,
  localSave, persistChanges, progress, saveFailed, saving, settings, storageReady } from './store';
import { equal, initial, reconcile, type Choices, type Conflict, type Save, type Version } from './reconcile';
import { online, showToast } from './ui';
import { navigate, route } from './router';

export interface Head {
  schema?: number;
  revision: number;
  games: Record<string, number>;
  lastGame: string;
  devices: Record<string, { label: string; revision: number }>;
}
interface Decision { revision: number; local: Save; choices: Choices }
export interface Input {
  bases: Map<string, Version>;
  local: Map<string, Save>;
  decisions: Map<string, Decision>;
  lastGame: string;
  lastBase: string;
  device: string;
  label: string;
  returning: boolean;
  active: boolean;
}
interface Entry extends Version {
  id: string; local: Save; remote: Save; conflicts: Conflict[]; write: boolean;
}
export interface Result { head: Head; games: Entry[] }

const key = 'guides.sync.';
function read(name: string) {
  try { return localStorage.getItem(key + name) ?? ''; } catch { return ''; }
}
function remember(name: string, value: string) {
  try { localStorage.setItem(key + name, value); } catch { /* local saves still work */ }
}
export const uid = signal('');
export const enabled = signal(false);
export const problem = signal('');
export const busy = signal(false);
export const ready = signal(false);
export const lastSync = signal(read('time'));
export const devices = signal<Head['devices']>(JSON.parse(read('devices') || '{}'));
export const device = read('device') || globalThis.crypto?.randomUUID?.() || '';
export const label = signal(read('label') || (/Windows/.test(navigator.userAgent) ? 'PC' : 'Steam Deck'));
export const conflicts = signal<Entry[]>([]);
export const viewRevision = signal(0);
const decisions = new Map<string, Decision>();
let sdk: typeof import('./firebase') | undefined;
let loading = false;
let unsubscribe: (() => void) | undefined;
let timer: ReturnType<typeof setTimeout>;
let generation = 0, revision = -1, requested = -1;
let attempts = 0;
let rerun = false;
// A returning window may contain queued edits from an earlier session. Never
// attribute a delayed upload to the session that just regained connectivity.
let returning = true;
let active = false;
const checked = signal(false);
const acknowledged = signal(0);
const ids = () => new Set([...bases.keys(), ...Object.keys(progress.value)]);
export const pendingCount = computed(() => {
  changed.value;
  acknowledged.value;
  return [...ids()].filter(id => !equal(localSave(id), bases.get(id)?.save ?? initial(id))).length;
});
export const status = computed(() => {
  if (saveFailed.value) return 'Save failed';
  if (!online.value) return 'Offline';
  if (problem.value) return 'Sync failed';
  if (conflicts.value.length) return 'Conflict';
  if (busy.value || !checked.value) return 'Syncing';
  if (pendingCount.value || settings.value.lastGame !== (lastCloudGame || undefined)) return 'Pending';
  return 'Synced';
});

export async function prepareAuth() {
  if (loading || sdk) return;
  loading = true;
  try {
    sdk = await import('./firebase');
    sdk.observe(id => {
      stop();
      uid.value = id;
      ready.value = true;
      if (id && id === read('enabled')) start();
    });
  } catch {
    problem.value = 'Could not load sign-in. Reopen online and retry.';
  } finally { loading = false; }
}

export async function signIn() {
  problem.value = '';
  remember('auth', 'yes');
  try { await sdk!.login(); }
  catch (e) { problem.value = 'Google sign-in failed. ' + message(e); }
}
export async function signOut() {
  pause();
  try { await sdk!.logout(); remember('auth', ''); }
  catch (e) { problem.value = message(e); }
}
function stop() {
  generation++;
  checked.value = false;
  active = false;
  clearTimeout(timer);
  unsubscribe?.();
  unsubscribe = undefined;
  enabled.value = false;
  conflicts.value = [];
  decisions.clear();
  revision = requested = -1;
  problem.value = '';
}
export function pause() {
  remember('enabled', '');
  stop();
}
export function start() {
  const id = uid.value;
  if (!id || enabled.value) return;
  if (read('owner') && read('owner') !== id) {
    problem.value = 'This profile belongs to another sync account. Sign in with the original account.';
    return;
  }
  if (!device) { problem.value = 'Open the secure HTTPS site to sync.'; return; }
  remember('enabled', id);
  remember('device', device);
  enabled.value = true;
  schedule(0);
}
export function renameDevice(value: string) {
  label.value = value.trim().slice(0, 32) || label.value;
  remember('label', label.value);
  schedule(0);
}
export function resolve(entry: Entry, choices: Choices) {
  decisions.set(entry.id, { revision: entry.revision, local: entry.local, choices });
  schedule(0);
}

function message(e: unknown) {
  const code = (e as { code?: string })?.code;
  if (code === 'permission-denied') return 'Access denied. Check your UID and Firestore rules (Step 5C).';
  return code || (e instanceof Error ? e.message : 'Connection failed');
}
export function schedule(delay = 1200) {
  if (!enabled.value) return;
  clearTimeout(timer);
  timer = setTimeout(sync, delay);
}
function retry(e: unknown) {
  problem.value = message(e);
  schedule(Math.min(120000, 3000 * 2 ** attempts++));
}

async function sync() {
  if (!enabled.value || !online.value || !sdk || saveFailed.value) return;
  if (busy.value) { rerun = true; return; }
  if (saving.value || !storageReady.value) { schedule(200); return; }
  const session = generation;
  const id = uid.value;
  busy.value = true;
  rerun = false;
  try {
    const input: Input = {
      local: new Map([...ids()].map(k => [k, localSave(k)])), bases: new Map(bases),
      lastGame: settings.value.lastGame || '', lastBase: lastCloudGame,
      device, label: label.value, decisions: new Map(decisions), returning, active,
    };
    const result = await sdk.exchange(id, input);
    if (session !== generation || saveFailed.value) return;
    remember('owner', id);
    checked.value = true;
    if (!document.hidden) { active = true; returning = false; }
    revision = result.head.revision;
    devices.value = result.head.devices;
    remember('devices', JSON.stringify(devices.value));
    const blocked: Entry[] = [];
    for (const entry of result.games) {
      if (entry.conflicts.length) { blocked.push(entry); continue; }
      const { id: game, save, local, remote } = entry;
      const current = localSave(game);
      // Preserve edits made while the transaction was in flight.
      const merged = equal(current, local) ? { save, conflicts: [] } : reconcile(local, current, save);
      if (merged.conflicts.length) { rerun = true; continue; }
      decisions.delete(game);
      if (!equal(current, merged.save)) {
        const previous = input.bases.get(game)?.save ?? initial(game);
        const count = Object.keys(current.game.steps).length;
        if (!equal(previous, current) || current.epoch !== save.epoch ||
            Math.abs(count - Object.keys(save.game.steps).length) >= 5 ||
            (current.game.notes && current.game.notes !== save.game.notes)) {
          checkpoint(game, 'Before cloud merge', current);
        }
        const move = !equal(current.place, merged.save.place) || current.game.lastRoute !== merged.save.game.lastRoute;
        applySave(game, merged.save);
        if (route.peek().params.game === game && move && ['phase', 'hbTopic','dbEntry'].includes(route.peek().name)) {
          viewRevision.value++;
          navigate(merged.save.game.lastRoute || '/g/' + game + '/route', { replace: true });
          showToast('Resumed from cloud');
        }
      }
      if (entry.write && !equal(remote, input.bases.get(game)?.save ?? initial(game))) {
        checkpoint(game, 'Cloud before reconciliation', remote);
      }
      acknowledge(game, { revision: entry.revision, save });
    }
    acknowledged.value++;
    conflicts.value = blocked;
    if ((settings.value.lastGame || '') === input.lastGame && result.head.lastGame !== lastCloudGame) {
      acceptLastGame(result.head.lastGame);
    }
    if (!await persistChanges()) throw Error('Local save failed');
    if (session !== generation) return;
    attempts = 0;
    problem.value = '';
    lastSync.value = new Date().toISOString();
    remember('time', lastSync.value);
    if (!unsubscribe) unsubscribe = sdk.listen(id, rev => {
      if (generation !== session) return;
      requested = rev;
      if (rev > revision) schedule(0);
    }, e => {
      if (generation !== session) return;
      unsubscribe = undefined;
      retry(e);
    });
    if (requested > revision) rerun = true;
  } catch (e) {
    if (session === generation) retry(e);
  } finally {
    busy.value = false;
    if (rerun || session !== generation) schedule(100);
  }
}

export function initSync() {
  if (read('auth')) void prepareAuth();
  changed.subscribe(() => schedule());
  saveFailed.subscribe(failed => { if (!failed) schedule(); });
  for (const event of ['online', 'focus', 'pageshow']) window.addEventListener(event, () => schedule(0));
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) { returning = true; active = false; checked.value = false; }
    schedule(0);
  });
  window.addEventListener('online', () => { returning = true; });
  window.addEventListener('offline', () => { active = false; checked.value = false; });
  for (const event of ['pointerdown', 'keydown', 'wheel']) {
    window.addEventListener(event, () => { returning = false; }, { passive: true });
  }
}
