// Global settings: text size, library card size, theme variant, haptics, demo visibility, boss help level, backup, storage and device info.
import { useEffect, useState } from 'preact/hooks';
import { SyncPanel } from '../components/SyncPanel';
import { TopBar } from '../components/Chrome';
import { Icon } from '../components/Icon';
import { HelpLevelPicker } from '../components/HelpLevelPicker';
import { FontSizePicker } from '../components/FontSizePicker';
import { CardSizePicker } from '../components/CardSizePicker';
import {
  settings, updateSettings, makeBackup, parseBackup, mergeBackup, storagePersisted, saveFailed, saving, type Backup,
} from '../lib/store';
import { online, openSheet, showToast } from '../lib/ui';
import { gamepadNames } from '../lib/controller';
import { checkForUpdates, checkOfflineFiles, lifecycle, offlineFiles, returns, updateStatus } from '../lib/device';

declare const __BUILD_TIME__: string;

export function SettingsView() {
  const s = settings.value;

  return (
    <div class="screen">
      <TopBar title="Settings" back="/" />
      <main class="page">
        <h2 class="section-title">Display</h2>
        <FontSizePicker />
        <CardSizePicker />
        <Toggle label="Dim mode (night)" checked={s.variant === 'dim'} onChange={(v) => updateSettings({ variant: v ? 'dim' : 'normal' })} />
        <Toggle label="Haptic feedback" checked={s.haptics} onChange={(v) => updateSettings({ haptics: v })} />
        <Toggle label="Show demo guide" checked={s.showDemo} onChange={(v) => updateSettings({ showDemo: v })} />
        <Toggle label="Show draft guides" checked={s.showDrafts} onChange={(v) => updateSettings({ showDrafts: v })} />
        <button class="btn" onClick={() => updateSettings({ seenIntro: false })}>Show intro cards again</button>

        <h2 class="section-title">Boss help</h2>
        <p class="muted">How much of a boss or tough fight's strategy shows by default. Each game can override this in its Game settings.</p>
        <HelpLevelPicker value={s.helpLevel} onChange={(v) => v && updateSettings({ helpLevel: v })} />

        <SyncPanel />
        <h2 class="section-title">Backup</h2>
        <p class="muted small">Progress is saved on this device. Export a backup now and then, especially before resetting the browser or device.</p>
        <div class="row-buttons">
          <button class="btn" onClick={exportBackup}><Icon name="download" size={16} /> Export</button>
          <label class="btn">
            <Icon name="upload" size={16} /> Import
            <input type="file" accept="application/json,.json" hidden onChange={(e) => importBackup(e.currentTarget as HTMLInputElement)} />
          </label>
        </div>
        <p class="muted small">
          Storage: {storagePersisted.value === null ? 'unknown' : storagePersisted.value ? 'persistent (won\'t be auto-cleared)' : 'best-effort (may be cleared under storage pressure — keep backups)'}
        </p>

        <h2 class="section-title">Offline files</h2>
        <p role="status">{offlineFiles.value}</p>
        <button class="btn" onClick={checkOfflineFiles}>Check offline files</button>
        <button class="btn" onClick={checkForUpdates}>Check for updates</button>
        {updateStatus.value && <p role="status">{updateStatus.value}</p>}
        <h2 class="section-title">Device info</h2>
        <DeviceInfo />
        <details>
          <summary>Switch diagnostics</summary>
          <p class="small muted">Time from the browser’s return event to its next animation frame. Time the Steam menu and game controls separately.</p>
          <p>Last {returns.value.length} returns (ms) · {returns.value.join(', ') || 'Switch away and back to start'}</p>
          <ol class="small">{lifecycle.value.map((event, i) => <li key={i}>{event}</li>)}</ol>
          <button class="btn" onClick={() => { returns.value = []; lifecycle.value = []; }}>Clear measurements</button>
        </details>

        <h2 class="section-title">Tools</h2>
        <a class="btn" href="?preview=deck">Device preview mode (desktop)</a>
        <p class="muted small">Build {new Date(__BUILD_TIME__).toLocaleString()}</p>
      </main>
    </div>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label class="setting-row">
      <span>{label}</span>
      <input type="checkbox" class="switch" checked={checked} onChange={(e) => onChange((e.target as HTMLInputElement).checked)} />
    </label>
  );
}

function DeviceInfo() {
  const read = () => ({
    w: window.innerWidth, h: window.innerHeight, dpr: window.devicePixelRatio,
    mode: ['fullscreen', 'standalone', 'minimal-ui'].find((m) => matchMedia(`(display-mode: ${m})`).matches) ?? 'browser tab',
    pads: gamepadNames(),
  });
  const [info, setInfo] = useState(read);
  useEffect(() => {
    const on = () => setInfo(read());
    const events = ['resize', 'gamepadconnected', 'gamepaddisconnected'];
    for (const e of events) window.addEventListener(e, on);
    return () => { for (const e of events) window.removeEventListener(e, on); };
  }, []);
  return (
    <dl class="fields">
      <div class="field"><dt>Viewport</dt><dd>{info.w} × {info.h} CSS px</dd></div>
      <div class="field"><dt>Pixel ratio</dt><dd>{info.dpr} ({Math.round(info.w * info.dpr)} × {Math.round(info.h * info.dpr)} px)</dd></div>
      <div class="field"><dt>Display mode</dt><dd>{info.mode}</dd></div>
      <div class="field"><dt>Controller</dt><dd>{info.pads.join(', ') || 'None seen. Press a button; if still none, Chrome cannot read the controller and only key presses work.'}</dd></div>
      <div class="field"><dt>Site</dt><dd>{location.origin}{location.pathname}</dd></div>
      <div class="field"><dt>Connection</dt><dd>{online.value ? 'Online' : 'Offline'}</dd></div>
      <div class="field"><dt>Service worker</dt><dd>{navigator.serviceWorker?.controller ? 'Controlling this page' : 'No controller'}</dd></div>
      <div class="field"><dt>Progress</dt><dd>{saveFailed.value ? 'Unsaved changes' : saving.value ? 'Saving…' : 'No pending writes'}</dd></div>
    </dl>
  );
}

export function exportBackup() {
  const blob = new Blob([JSON.stringify(makeBackup(), null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `game-guides-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

async function importBackup(input: HTMLInputElement) {
  const file = input.files?.[0];
  input.value = '';
  if (!file) return;
  let backup: Backup;
  try {
    backup = parseBackup(await file.text());
  } catch (e) {
    showToast((e as Error).message);
    return;
  }
  const games = Object.values(backup.games);
  const steps = games.reduce((n, g) => n + Object.keys(g.steps).length, 0);
  const summary = `${games.length} game(s), ${steps} step records, exported ${new Date(backup.exportedAt).toLocaleString()}.`;
  openSheet({
    kind: 'confirm', title: 'Import backup?', confirmLabel: 'Merge',
    body: `${summary} Merge keeps the newest status per step and keeps your current settings.`,
    onConfirm: () => mergeBackup(backup).then(ok => { if (ok) showToast('Backup merged'); }),
  });
}
