// Area bands: one per map/town/dungeon in a phase. A rail groups the area's steps, the header lists what's
// still open before the area ends, and finished or upcoming areas fold to one line.
import type { ComponentChildren } from 'preact';
import type { StepMeta } from '../content-types';
import type { AreaGroup } from '../lib/content';
import { Icon } from './Icon';

const STATE_LABEL: Record<AreaGroup['state'], string> = { done: 'Finished', current: 'You are here', ahead: 'Coming up' };

interface Props {
  g: AreaGroup;
  open: boolean;
  onToggle: () => void;
  onJump: (s: StepMeta) => void;
  children: ComponentChildren;
}

export function AreaBand({ g, open, onToggle, onJump, children }: Props) {
  const area = g.area!;
  const before = area.ends ? `Before ${area.ends}` : 'Before you leave';
  return (
    <section id={`area-${area.id}`} class={`area area-${g.state} ${open ? 'is-open' : ''}`} aria-label={area.title}>
      <button class="area-head" aria-expanded={open} onClick={onToggle}>
        <span class="area-title">
          {g.state === 'done' && <Icon name="check" size={16} />}
          {area.title}
        </span>
        <span class="area-count">
          {g.openMissable && <span class="warn-text" aria-label="Open missable"><Icon name="warn" size={14} /></span>}
          {g.settled} of {g.steps.length} done
          <span class="visually-hidden">, {STATE_LABEL[g.state]}</span>
        </span>
      </button>
      {g.open.length > 0 && (open
        ? (
          <div class="area-before">
            <span class="area-before-label">{before}:</span>
            {g.open.map((s) => (
              <button key={s.id} class={`chip ${s.missable ? 'chip-warn' : ''}`} onClick={() => onJump(s)}>
                {s.missable && <Icon name="warn" size={14} />} {s.title}
              </button>
            ))}
          </div>
        )
        : g.state !== 'done' && <p class="area-before-line">{before}: {g.open.map((s) => s.title).join(' · ')}</p>
      )}
      {/* Folded steps stay mounted (just hidden) so finishing an area's last step still opens the next one. */}
      <div class="area-steps" hidden={!open}>{children}</div>
    </section>
  );
}

/** One segment per area, sized by its time estimate: finished, current, ahead. Only for phases with 2+ areas. */
export function AreaStrip({ groups }: { groups: AreaGroup[] }) {
  const areas = groups.filter((g) => g.area);
  if (areas.length < 2) return null;
  const label = areas.map((g) => `${g.area!.title}: ${STATE_LABEL[g.state].toLowerCase()}`).join('; ');
  return (
    <div class="area-strip" role="img" aria-label={label}>
      {areas.map((g) => <span key={g.area!.id} class={`seg seg-${g.state}`} style={{ flexGrow: Math.max(g.minutes, 10) }} />)}
    </div>
  );
}
