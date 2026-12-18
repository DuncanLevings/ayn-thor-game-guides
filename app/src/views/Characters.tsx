// Character list for games with `characters`: add, switch, rename, retire and remove playthroughs.
import { GamePage, type GameViewProps } from '../components/GamePage';
import { Icon } from '../components/Icon';
import {
  createCharacter, editCharacter, getSave, removeCharacter, switchCharacter, viewOf, type CharacterProgress,
} from '../lib/store';
import { gameStats } from '../lib/content';
import { navigate } from '../lib/router';
import { openSheet, showToast } from '../lib/ui';

export function CharactersView({ m, prog }: GameViewProps) {
  const save = getSave(m.id);
  const all = Object.values(save.characters);
  // Active characters first, then retired ones; each group oldest first.
  const list = [...all].sort((a, b) => Number(a.state === 'retired') - Number(b.state === 'retired') || a.createdAt.localeCompare(b.createdAt));
  const current = save.characters[save.activeCharacter];

  const play = (c: CharacterProgress) => {
    switchCharacter(m.id, c.id);
    navigate(`/g/${m.id}`, { replace: true });
  };
  const add = () => {
    createCharacter(m.id, `Character ${all.length + 1}`);
    showToast('New character added and selected');
  };
  const remove = (c: CharacterProgress) => openSheet({
    kind: 'confirm', title: `Remove ${c.name}?`, danger: true, confirmLabel: 'Remove',
    body: 'Its progress is removed on every synced device. A copy stays in Settings → Recovery history.',
    onConfirm: () => { removeCharacter(m.id, c.id); showToast(`${c.name} removed`); },
  });

  return (
    <GamePage m={m} prog={prog} title="Characters" back={`/g/${m.id}/route`}>
      <p class="muted">Each character has its own route progress. Mods, notes, pins and revealed spoilers are shared by all of them.</p>

      {current && (
        <section>
          <h2 class="section-title">Playing as</h2>
          <label class="field-label" for="char-name">Name</label>
          <input
            id="char-name" class="text-input" maxLength={40} value={current.name}
            onChange={(e) => {
              const name = (e.target as HTMLInputElement).value.trim();
              if (name && name !== current.name) editCharacter(m.id, current.id, { name });
            }}
          />
          <div class="row-buttons">
            <button class="btn" onClick={() => editCharacter(m.id, current.id, { state: current.state === 'retired' ? 'active' : 'retired' })}>
              {current.state === 'retired' ? 'Mark as active' : 'Retire'}
            </button>
            {all.length > 1 && <button class="btn danger" onClick={() => remove(current)}>Remove</button>}
          </div>
        </section>
      )}

      <section>
        <h2 class="section-title">All characters</h2>
        <ul class="link-list">
          {list.map((c) => {
            const stats = gameStats(m, viewOf({ ...save, activeCharacter: c.id }));
            const isCurrent = c.id === save.activeCharacter;
            return (
              <li key={c.id}>
                <button class="ll-button" aria-current={isCurrent ? 'true' : undefined} onClick={() => (isCurrent ? navigate(`/g/${m.id}`) : play(c))}>
                  <span class="ll-title">
                    <Icon name={isCurrent ? 'check' : 'user'} size={18} /> {c.name}
                    {c.state === 'retired' && <span class="badge b-later">Retired</span>}
                  </span>
                  <span class="ll-sub">{stats.pct}% · {stats.done} done{isCurrent ? ' · playing now' : ' · tap to play'}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <button class="btn block" onClick={add}><Icon name="plus" size={16} /> Add character</button>
      </section>
    </GamePage>
  );
}
