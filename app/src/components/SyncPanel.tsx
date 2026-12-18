import { useEffect, useState } from 'preact/hooks';
import { activeCharacter, history, restore, stepCount } from '../lib/store';
import { openSheet, showToast } from '../lib/ui';
import { busy, conflicts, device, devices, enabled, label, lastSync, pause, pendingCount, prepareAuth,
  problem, ready, renameDevice, resolve, schedule, signIn, signOut, start, status, uid, type Result } from '../lib/sync';
import type { Choices, Conflict, Save } from '../lib/reconcile';

function describe(kind: Conflict, save: Save) {
  if (kind === 'mods') return save.game.activeMods.join(', ') || 'Vanilla';
  if (kind === 'position') return [Object.keys(save.game.characters).length > 1 ? activeCharacter(save.game).name : '', activeCharacter(save.game).lastRoute, save.place?.anchor].filter(Boolean).join(' · ') || 'Start';
  return stepCount(save.game) + ' recorded steps';
}

function Decision({ entry }: { entry: Result['games'][number] }) {
  const [choices, set] = useState<Choices>({});
  const names = { mods: 'Mod selection', position: 'Resume position', reset: 'Reset vs newer save', steps: 'Cleared vs changed steps' };
  return <section class="impact">
    <strong>{entry.id}</strong>
    {entry.conflicts.map(kind => <div key={kind}>
      <p>{names[kind]}</p>
      <div class="row-buttons">
        {(['cloud', 'device'] as const).map(side =>
          <button class={'btn ' + (choices[kind] === side ? 'primary' : '')} aria-pressed={choices[kind] === side}
            onClick={() => set({ ...choices, [kind]: side })} key={side}>
            {side === 'cloud' ? 'Cloud' : 'This device'} · {describe(kind, side === 'cloud' ? entry.remote : entry.local)}
          </button>)}
      </div>
    </div>)}
    <button class="btn" disabled={busy.value || !entry.conflicts.every(k => choices[k])}
      onClick={() => resolve(entry, choices)}>Apply choices</button>
  </section>;
}

export function SyncPanel() {
  useEffect(() => {
    void prepareAuth();
    if (location.hash.includes('?sync=1')) document.querySelector('.sync-panel')?.scrollIntoView({ block: 'center' });
  }, []);
  return <section class="sync-panel">
    <h2 class="section-title">Cloud sync</h2>
    {!uid.value ? <>
      <p class="muted small">Optional. Sign in on both devices with the same Google account. Progress stays available offline.</p>
      <button class="btn" disabled={!ready.value} onClick={signIn}>Sign in with Google</button>
      {!ready.value && problem.value && <button class="btn" onClick={prepareAuth}>Retry</button>}
    </> : <>
      <p class="small">Firebase UID <code>{uid.value}</code></p>
      <button class="btn" onClick={async () => {
        try { await navigator.clipboard.writeText(uid.value); showToast('UID copied'); }
        catch { showToast('Select the UID above to copy it'); }
      }}>Copy UID</button>
      {enabled.value ? <>
        <p role="status">{status.value} · {pendingCount.value} pending games</p>
        <p class="small muted">Last cloud check {lastSync.value ? new Date(lastSync.value).toLocaleString() : 'pending'}</p>
        {conflicts.value.map(e => <Decision key={e.id + e.revision + e.conflicts.join()} entry={e} />)}
        <details><summary>Devices</summary>
          <label>This device <input maxLength={32} value={label.value} onChange={e => renameDevice(e.currentTarget.value)} /></label>
          {Object.entries(devices.value).map(([key, d]) =>
            <p class="small" key={key}>{d.label}{key === device && ' (here)'} · last write #{d.revision}</p>)}
        </details>
      </> : <p class="muted small">After setting owner-only Firestore rules, enable sync to merge local progress and notes with your account. Only use a trusted browser profile.</p>}
      <div class="row-buttons">
        {enabled.value ? <>
          <button class="btn" disabled={busy.value} onClick={() => schedule(0)}>Sync now</button>
          <button class="btn" onClick={pause}>Pause sync</button>
        </> : <button class="btn primary" onClick={start}>Enable sync</button>}
        <button class="btn" onClick={signOut}>Sign out</button>
      </div>
      <p class="small muted">Signing out leaves local progress and recovery history on this device.</p>
    </>}
    {problem.value && <p role="alert" class="warn-text">{problem.value}</p>}
    <details><summary>Recovery history ({history.value.length})</summary>
      <p class="small">Snapshots are local. Restoring replaces that game on all synced devices.</p>
      {history.value.map(item => <div key={item.id + item.at + item.reason}>
        <p>{item.id} · {item.reason} · {new Date(item.at).toLocaleString()} · {stepCount(item.save.game)} steps</p>
        <button class="btn" onClick={() => openSheet({ kind: 'confirm', danger: true, title: 'Restore ' + item.id + '?',
          body: 'Replace current progress with this snapshot, including notes and mods. This change will sync.',
          confirmLabel: 'Restore', onConfirm: () => { restore(item); showToast('Snapshot restored'); } })}>Restore</button>
      </div>)}
    </details>
  </section>;
}
