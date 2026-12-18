import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { doc, getFirestore, onSnapshot, runTransaction, serverTimestamp } from 'firebase/firestore';
import { equal, initial, reconcile, type Choices, type Save } from './reconcile';
import { activeCharacter, migrateSave, PROGRESS_SCHEMA } from './store';
import type { Input, Result, Head } from './sync';

const app = initializeApp({
  apiKey: 'AIzaSyBhcBumUmFReFGrarNCoja7i4CFqFF0hDY',
  authDomain: 'steam-deck-game-guides.firebaseapp.com',
  projectId: 'steam-deck-game-guides',
  storageBucket: 'steam-deck-game-guides.firebasestorage.app',
  messagingSenderId: '864124704391',
  appId: '1:864124704391:web:b401a8c53670c7b0b14a22',
});
const auth = getAuth(app);
export const login = () => signInWithPopup(auth, new GoogleAuthProvider());
export const logout = () => signOut(auth);
export const observe = (fn: (id: string) => void) => onAuthStateChanged(auth, u => fn(u?.uid ?? ''));
const headRef = (uid: string) => doc(getFirestore(app), 'users', uid);
export function listen(uid: string, changed: (revision: number) => void, error: (e: Error) => void) {
  return onSnapshot(headRef(uid), snap => {
    if (!snap.metadata.fromCache && !snap.metadata.hasPendingWrites) changed(snap.data()?.revision ?? 0);
  }, error);
}

// The head serializes commits across devices. Only changed games need an extra read.
// Keep the SDK's persistent write queue disabled. Our IndexedDB baseline survives
// a failed transaction, and every retry must first read the current server head.
export async function exchange(uid: string, input: Input): Promise<Result> {
  const db = getFirestore(app);
  return runTransaction(db, async tx => {
    if (auth.currentUser?.uid !== uid) throw Error('Account changed');
    const ref = headRef(uid);
    const root = await tx.get(ref);
    const head: Head = root.exists() ? JSON.parse(root.get('payload')) :
      { revision: 0, games: {}, lastGame: '', devices: {} };
    if (head.schema && head.schema !== 1) throw Error('Update the app before syncing');
    const revision = head.revision + 1;
    const results: Result['games'] = [];
    const liveCursors = new Set<string>();
    const ids = new Set([...Object.keys(head.games), ...input.local.keys()]);
    for (const id of ids) {
      if (!/^[a-z0-9-]+$/.test(id)) throw Error('Invalid game identifier');
      const base = input.bases.get(id) ?? { revision: 0, save: initial(id) };
      const local = input.local.get(id) ?? initial(id);
      const rev = head.games[id] ?? 0;
      if (rev < base.revision) throw Error('Cloud history changed. Check backups.');
      if (rev === base.revision && equal(local, base.save)) continue;
      let remote = base.save;
      let livePosition = false;
      if (rev !== base.revision) {
        const snap = await tx.get(doc(ref, 'games', id));
        if (snap.get('revision') !== rev) throw Error('Missing cloud revision');
        livePosition = snap.get('livePosition') === true;
        if (livePosition) liveCursors.add(id);
        const raw = JSON.parse(snap.get('payload')) as Save;
        const version = raw.game.progressSchemaVersion ?? 1;
        if (raw.game.gameId !== id || version > PROGRESS_SCHEMA) throw Error('Incompatible cloud save. Update the app.');
        remote = migrateSave(raw);
      }
      const decision = input.decisions.get(id);
      const choices: Choices = decision?.revision === rev && equal(decision.local, local) ? decision.choices : {};
      // A server-confirmed live reading session may supersede the suspended
      // device's cursor. Never use a step number or local clock as the winner.
      const handoff = input.returning && livePosition && base.revision > 0;
      const { save, conflicts } = reconcile(base.save, local, remote,
        handoff ? { position: 'cloud', ...choices } : choices);
      const write = !conflicts.length && !equal(remote, save);
      results.push({ id, remote, local, conflicts, save, revision: write ? revision : rev, write });
    }
    // Firestore transactions require all reads before the first write.
    let dirty = false;
    for (const result of results) {
      if (!result.write) continue;
      const payload = JSON.stringify(result.save);
      if (new TextEncoder().encode(payload).length > 1000000) throw Error('Game too large to sync. Export a backup.');
      const moved = !equal(result.remote.place, result.save.place) ||
        activeCharacter(result.remote.game).lastRoute !== activeCharacter(result.save.game).lastRoute ||
        result.remote.game.activeCharacter !== result.save.game.activeCharacter;
      const livePosition = moved ? input.active : liveCursors.has(result.id);
      tx.set(doc(ref, 'games', result.id), { revision, payload, livePosition });
      head.games[result.id] = revision;
      dirty = true;
    }
    if (input.lastGame && input.lastGame !== input.lastBase && head.lastGame === input.lastBase) {
      head.lastGame = input.lastGame;
      dirty = true;
    }
    if (dirty || head.devices[input.device]?.label !== input.label) {
      head.devices[input.device] = { label: input.label, revision };
      head.revision = revision;
      head.schema = 1;
      tx.set(ref, { payload: JSON.stringify(head), revision, updated: serverTimestamp() });
    }
    return { head, games: results };
  });
}
