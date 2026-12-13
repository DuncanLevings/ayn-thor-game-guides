// Interactive matchup lookup for a ::matchup block: pick an attacking type to see what it hits hard,
// or up to maxDefenders defending types to see what hurts them. Data comes from game.json matchups.
import { useState } from 'preact/hooks';
import type { MatchupChart } from '../content-types';
import { haptic } from '../lib/ui';
import './Matchup.css';

type Mode = 'attack' | 'defend';
type Type = MatchupChart['types'][number];

const ATTACK_GROUPS = [
  { test: (x: number) => x > 1, label: 'Super effective against' },
  { test: (x: number) => x > 0 && x < 1, label: 'Not very effective against' },
  { test: (x: number) => x === 0, label: 'No effect on' },
];

const DEFEND_GROUPS = [
  { test: (x: number) => x >= 4, label: 'Takes 4× from' },
  { test: (x: number) => x > 1 && x < 4, label: 'Takes 2× from' },
  { test: (x: number) => x > 0.25 && x < 1, label: 'Takes ½ from' },
  { test: (x: number) => x > 0 && x <= 0.25, label: 'Takes ¼ from' },
  { test: (x: number) => x === 0, label: 'Immune to' },
];

function mult(c: MatchupChart, attacker: string, defenders: string[]): number {
  return defenders.reduce((m, d) => m * (c.chart[attacker]?.[d] ?? 1), 1);
}

function Chip({ t, on, onClick }: { t: Type; on?: boolean; onClick?: () => void }) {
  const style = t.color ? { '--chip': t.color } : undefined;
  if (!onClick) return <span class="mu-chip mu-small" style={style}>{t.name}</span>;
  return (
    <button type="button" class={`mu-chip${on ? ' is-on' : ''}`} style={style} aria-pressed={on} onClick={onClick}>
      {t.name}
    </button>
  );
}

export function Matchup({ chart }: { chart: MatchupChart }) {
  const max = chart.maxDefenders ?? 1;
  const [mode, setMode] = useState<Mode>('attack');
  const [picked, setPicked] = useState<string[]>([]);

  function switchMode(next: Mode) {
    haptic();
    setMode(next);
    setPicked((p) => p.slice(0, next === 'attack' ? 1 : max));
  }

  function toggle(id: string) {
    haptic();
    setPicked((p) => {
      if (p.includes(id)) return p.filter((x) => x !== id);
      if (mode === 'attack') return [id];
      return [...p, id].slice(-max);
    });
  }

  const groups = mode === 'attack' ? ATTACK_GROUPS : DEFEND_GROUPS;
  const values = picked.length
    ? chart.types.map((t) => ({ t, x: mode === 'attack' ? mult(chart, picked[0], [t.id]) : mult(chart, t.id, picked) }))
    : [];
  const name = (id: string) => chart.types.find((t) => t.id === id)?.name ?? id;
  const subject = picked.map(name).join(' / ');

  return (
    <div class="mu" role="group" aria-label={chart.title}>
      <div class="mu-modes" role="tablist">
        <button type="button" role="tab" aria-selected={mode === 'attack'} class={mode === 'attack' ? 'is-on' : ''} onClick={() => switchMode('attack')}>
          My move's type
        </button>
        <button type="button" role="tab" aria-selected={mode === 'defend'} class={mode === 'defend' ? 'is-on' : ''} onClick={() => switchMode('defend')}>
          {max > 1 ? `Their Pokémon's types` : `Their type`}
        </button>
      </div>
      <p class="mu-hint">
        {mode === 'attack' ? 'Tap the type of the move you want to use.' : max > 1 ? `Tap up to ${max} types for the Pokémon you're facing.` : `Tap the type you're facing.`}
      </p>
      <div class="mu-grid">
        {chart.types.map((t) => <Chip key={t.id} t={t} on={picked.includes(t.id)} onClick={() => toggle(t.id)} />)}
      </div>
      {picked.length > 0 && (
        <div class="mu-results" aria-live="polite">
          <p class="mu-subject">{mode === 'attack' ? `${subject} moves:` : `${subject} Pokémon:`}</p>
          {groups.map((g) => {
            const hits = values.filter((v) => g.test(v.x));
            return hits.length ? (
              <div class="mu-row" key={g.label}>
                <span class="mu-label">{g.label}</span>
                <span class="mu-list">{hits.map((v) => <Chip key={v.t.id} t={v.t} />)}</span>
              </div>
            ) : null;
          })}
          <p class="mu-note">Everything else: normal damage.</p>
        </div>
      )}
    </div>
  );
}
