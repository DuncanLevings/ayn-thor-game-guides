// Picker for the boss/tough-fight help ladder level. Used globally (Settings) and per game (Game settings).
import type { HelpLevel } from '../lib/store';

export const HELP_LEVELS: { id: HelpLevel; label: string; sub: string }[] = [
  { id: 'prep', label: 'Prep only', sub: 'Levels, team, items. Threats and the plan stay hidden until you tap.' },
  { id: 'threats', label: 'Prep + threats', sub: 'Also show what can wipe you. The plan stays hidden.' },
  { id: 'all', label: 'Everything', sub: 'Show the full plan too.' },
];

interface Props {
  value: HelpLevel | undefined;
  onChange: (v: HelpLevel | undefined) => void;
  /** When set, adds a "use app setting" option (per-game override). */
  inherited?: HelpLevel;
}

export function HelpLevelPicker({ value, onChange, inherited }: Props) {
  const options: { id: HelpLevel | undefined; label: string; sub: string }[] = inherited
    ? [{ id: undefined, label: 'Use app setting', sub: HELP_LEVELS.find((l) => l.id === inherited)!.label }, ...HELP_LEVELS]
    : HELP_LEVELS;
  return (
    <ul class="toggle-list" role="radiogroup">
      {options.map((o) => (
        <li key={o.id ?? 'inherit'}>
          <label class="toggle-row">
            <input type="radio" name={inherited ? 'help-level-game' : 'help-level'} checked={value === o.id} onChange={() => onChange(o.id)} />
            <span>
              <span class="ll-title">{o.label}</span>
              <span class="ll-sub">{o.sub}</span>
            </span>
          </label>
        </li>
      ))}
    </ul>
  );
}
