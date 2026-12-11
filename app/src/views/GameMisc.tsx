// Smaller game views: Notes, More menu, Game settings (mods, boss help, offline media, reset).
import { GamePage, type GameViewProps } from '../components/GamePage';
import { Icon } from '../components/Icon';
import { HelpLevelPicker } from '../components/HelpLevelPicker';
import { FontSizePicker } from '../components/FontSizePicker';
import { updateProgress, resetGame, settings } from '../lib/store';
import { navigate, route } from '../lib/router';
import { openSheet, showToast, online } from '../lib/ui';
import { cacheGameMedia } from '../lib/media';

export function NotesView({ m, prog }: GameViewProps) {
  return (
    <GamePage m={m} prog={prog} title="Notes" back={`/g/${m.id}/more`}>
      <textarea
        class="notes" aria-label="Personal notes" placeholder="Team plans, grinding goals, reminders…"
        value={prog.notes} onInput={(e) => updateProgress(m.id, (p) => ({ ...p, notes: (e.target as HTMLTextAreaElement).value }))}
      />
      <p class="muted small">Saved automatically on this device. Included in backups.</p>
    </GamePage>
  );
}

export function MoreView({ m, prog }: GameViewProps) {
  const items = [
    { href: `#/g/${m.id}/notes`, icon: 'note', label: 'Notes', sub: 'Your personal notes for this game' },
    { href: `#/g/${m.id}/search`, icon: 'search', label: 'Search', sub: 'Steps, handbook and data' },
    { href: `#/g/${m.id}/settings`, icon: 'mod', label: 'Game settings', sub: m.mods.length ? 'Font size, mods, boss help, offline media, reset' : 'Font size, boss help, offline media, reset' },
    { href: '#/help', icon: 'help', label: 'How to use', sub: 'Gestures, badges and features' },
    { href: '#/settings', icon: 'gear', label: 'App settings', sub: 'Text size, theme, backup' },
    { href: '#/', icon: 'home', label: 'Library', sub: 'All games' },
  ];
  return (
    <GamePage m={m} prog={prog} title="More">
      <ul class="link-list">
        {items.map((i) => (
          <li key={i.href}><a href={i.href}><span class="ll-title"><Icon name={i.icon} size={18} /> {i.label}</span><span class="ll-sub">{i.sub}</span></a></li>
        ))}
      </ul>
    </GamePage>
  );
}

const COMPAT_LABEL: Record<string, string> = {
  unknown: 'Unknown', great: 'Great', good: 'Good', playable: 'Playable', poor: 'Poor', broken: 'Broken',
};

export function GameSettingsView({ m, prog }: GameViewProps) {
  const firstSetup = route.value.query.get('setup') === '1';

  const toggleMod = (id: string) => updateProgress(m.id, (p) => ({
    ...p, modsChosen: true,
    activeMods: p.activeMods.includes(id) ? p.activeMods.filter((x) => x !== id) : [...p.activeMods, id],
  }));
  const conflicts = m.mods.filter((mod) => prog.activeMods.includes(mod.id) && mod.conflictsWith?.some((c) => prog.activeMods.includes(c)));
  const missingReqs = m.mods.filter((mod) => prog.activeMods.includes(mod.id) && mod.requires?.some((r) => !prog.activeMods.includes(r)));

  const confirmReset = () => openSheet({
    kind: 'confirm', title: `Reset ${m.title}?`, danger: true, confirmLabel: 'Reset progress',
    body: 'Clears all steps, notes, pins and revealed spoilers for this game on this device. Export a backup first if unsure.',
    onConfirm: async () => { await resetGame(m.id); showToast('Progress reset'); navigate(`/g/${m.id}/route`, { replace: true }); },
  });

  return (
    <GamePage m={m} prog={prog} title="Game settings" back={`/g/${m.id}/more`}>
      {!firstSetup && <FontSizePicker />}
      {m.mods.length > 0 && (
        <section>
          <h2 class="section-title">Mods</h2>
          {firstSetup && <div class="callout callout-tip">This game supports mods. Pick the ones you're using (none = vanilla). You can change this any time; progress is kept.</div>}
          <ul class="toggle-list">
            {m.mods.map((mod) => (
              <li key={mod.id}>
                <label class="toggle-row">
                  <input type="checkbox" checked={prog.activeMods.includes(mod.id)} onChange={() => toggleMod(mod.id)} />
                  <span>
                    <span class="ll-title">{mod.name}{mod.version && <span class="muted"> v{mod.version}</span>}</span>
                    {mod.summary && <span class="ll-sub">{mod.summary}</span>}
                    <span class="ll-sub">Odin 3 Portal: {COMPAT_LABEL[mod.deviceCompat ?? 'unknown']}{mod.thorCompat ? ` · Thor: ${COMPAT_LABEL[mod.thorCompat]}` : ''}{mod.achievements ? ` · Achievements: ${mod.achievements}` : ''}</span>
                  </span>
                </label>
              </li>
            ))}
          </ul>
          {conflicts.length > 0 && <div class="callout callout-warn">Conflicting mods active: {conflicts.map((c) => c.name).join(', ')}.</div>}
          {missingReqs.length > 0 && <div class="callout callout-warn">Missing required mods for: {missingReqs.map((c) => c.name).join(', ')}.</div>}
          {firstSetup && (
            <button class="btn primary block" onClick={() => { updateProgress(m.id, (p) => ({ ...p, modsChosen: true })); navigate(`/g/${m.id}`, { replace: true }); }}>
              {prog.activeMods.length ? 'Continue with these mods' : 'Continue (vanilla)'}
            </button>
          )}
        </section>
      )}

      {!firstSetup && (
        <section>
          <h2 class="section-title">Boss help</h2>
          <HelpLevelPicker
            value={prog.helpLevel} inherited={settings.value.helpLevel}
            onChange={(v) => updateProgress(m.id, (p) => ({ ...p, helpLevel: v }))}
          />
        </section>
      )}

      <section>
        <h2 class="section-title">About this guide</h2>
        <dl class="fields">
          <div class="field"><dt>Edition</dt><dd>{m.edition}</dd></div>
          {m.difficulty?.setting && <div class="field"><dt>Difficulty</dt><dd>{m.difficulty.setting}</dd></div>}
          {m.device && <div class="field"><dt>On Odin 3 Portal</dt><dd>{COMPAT_LABEL[m.device.compat ?? 'unknown']}{m.device.runsVia ? ` · ${m.device.runsVia}` : ''}{m.device.verified ? '' : ' (unverified)'}</dd></div>}
          {m.thor && <div class="field"><dt>On Ayn Thor</dt><dd>{COMPAT_LABEL[m.thor.compat ?? 'unknown']}{m.thor.runsVia ? ` · ${m.thor.runsVia}` : ''}{m.thor.verified ? '' : ' (unverified)'}</dd></div>}
          {m.permadeath?.enabled && <div class="field"><dt>Permadeath</dt><dd>Policy: {m.permadeath.policy ?? 'zero-loss'}{m.permadeath.rewind ? ` · Rewind: ${m.permadeath.rewind}` : ''}</dd></div>}
          <div class="field"><dt>Status</dt><dd>{m.status}{m.writtenThrough ? ` · written through ${m.phases.find((p) => p.id === m.writtenThrough)?.spoilerTitle}` : ''}</dd></div>
        </dl>
      </section>

      {m.media.length > 0 && (
        <section>
          <h2 class="section-title">Offline images</h2>
          <p class="muted small">{prog.mediaCachedFor === m.builtAt ? 'All images are saved for offline use.' : 'Images are saved automatically when you open this game online.'}</p>
          <button class="btn" disabled={!online.value} onClick={() => cacheGameMedia(m)}><Icon name="download" size={16} /> Save images now</button>
        </section>
      )}

      <section>
        <h2 class="section-title">Danger zone</h2>
        <button class="btn danger" onClick={confirmReset}><Icon name="reset" size={16} /> Reset progress for this game</button>
      </section>
    </GamePage>
  );
}
