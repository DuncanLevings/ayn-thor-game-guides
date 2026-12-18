// Character list for games with `characters`: add, switch, rename, retire and remove playthroughs; pick a build and options.
import { GamePage, type GameViewProps } from '../components/GamePage';
import { Icon } from '../components/Icon';
import {
  createCharacter, editCharacter, getSave, removeCharacter, switchCharacter, viewOf, type CharacterProgress,
} from '../lib/store';
import { gameStats } from '../lib/content';
import { routeFor } from '../lib/route';
import { navigate } from '../lib/router';
import { openSheet, showToast } from '../lib/ui';

export function CharactersView({ m, prog }: GameViewProps) {
  const save = getSave(m.id);
  const all = Object.values(save.characters);
  // Active characters first, then retired ones; each group oldest first.
  const list = [...all].sort((a, b) => Number(a.state === 'retired') - Number(b.state === 'retired') || a.createdAt.localeCompare(b.createdAt));
  const current = save.characters[save.activeCharacter];
  const builds = m.characters?.builds ?? [];
  const options = m.characters?.options ?? [];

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
          {builds.length > 0 && <BuildPicker {...{ m, current }} />}
          {options.length > 0 && (
            <>
              <h3 class="field-label">Options</h3>
              <ul class="toggle-list">
                {options.map((o) => (
                  <li key={o.id}>
                    <label class="toggle-row">
                      <input type="checkbox" checked={current.options.includes(o.id)} onChange={() => editCharacter(m.id, current.id, {
                        options: current.options.includes(o.id) ? current.options.filter((x) => x !== o.id) : [...current.options, o.id],
                      })} />
                      <span class="ll-title">{o.label}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      )}

      <section>
        <h2 class="section-title">All characters</h2>
        <ul class="link-list">
          {list.map((c) => {
            const route = routeFor(m, viewOf({ ...save, activeCharacter: c.id }));
            const stats = gameStats(route.m, route.prog);
            const build = builds.find((b) => b.id === c.build);
            const isCurrent = c.id === save.activeCharacter;
            return (
              <li key={c.id}>
                <button class="ll-button" aria-current={isCurrent ? 'true' : undefined} onClick={() => (isCurrent ? navigate(`/g/${m.id}`) : play(c))}>
                  <span class="ll-title">
                    <Icon name={isCurrent ? 'check' : 'user'} size={18} /> {c.name}
                    {c.state === 'retired' && <span class="badge b-later">Retired</span>}
                  </span>
                  <span class="ll-sub">{build ? `${build.title} · ` : ''}{stats.pct}% · {stats.done} done{isCurrent ? ' · playing now' : ' · tap to play'}</span>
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

/** The character's build: none, or one of the pack's builds. Changing it keeps every checkmark; steps of the old build are hidden. */
function BuildPicker({ m, current }: { m: GameViewProps['m']; current: CharacterProgress }) {
  const builds = m.characters?.builds ?? [];
  const choose = (build?: string) => {
    if (build === current.build) return;
    const before = current.build;
    editCharacter(m.id, current.id, { build });
    showToast(build ? 'Build chosen' : 'Build cleared', 'Undo', () => editCharacter(m.id, current.id, { build: before }));
  };
  return (
    <>
      <h3 class="field-label">Build</h3>
      <ul class="toggle-list" role="radiogroup" aria-label="Build">
        {[undefined, ...builds].map((b) => (
          <li key={b?.id ?? 'none'}>
            <label class="toggle-row">
              <input type="radio" name="build" checked={current.build === b?.id} onChange={() => choose(b?.id)} />
              <span>
                <span class="ll-title">{b?.title ?? 'No build'}</span>
                <span class="ll-sub">{b ? b.summary : 'The shared route only'}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
    </>
  );
}
