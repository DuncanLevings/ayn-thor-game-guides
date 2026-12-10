// Area bands: one per map/town/dungeon in a phase. The open band has a neutral rail that fills down to the
// first unfinished step, and lists what's still open before the area ends. Finished and upcoming areas fold to one row.
// The theme accent is kept for the current step only, so these use neutral and status colours.
import type { ComponentChildren } from 'preact';
import { useLayoutEffect, useRef } from 'preact/hooks';
import type { StepMeta } from '../content-types';
import type { AreaGroup } from '../lib/content';
import { Icon } from './Icon';

const STATE_LABEL: Record<AreaGroup['state'], string> = { done: 'Finished', current: 'You are here', ahead: 'Coming up' };

interface Props {
  g: AreaGroup;
  open: boolean;
  /** The route's current step: left out of the "Before" list, since it's already open below. */
  currentId?: string;
  onToggle: () => void;
  onJump: (s: StepMeta) => void;
  children: ComponentChildren;
}

export function AreaBand({ g, open, currentId, onToggle, onJump, children }: Props) {
  const area = g.area!;
  const before = area.ends ? `Before ${area.ends}` : 'Before you leave';
  const pending = g.open.filter((s) => s.id !== currentId);
  const ref = useRef<HTMLElement>(null);
  // The rail fills down to the first unsettled step, so it always ends on a step boundary.
  // Re-measured when progress changes and whenever the band resizes (a step opens, the text size changes).
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !open) return;
    const measure = () => {
      const steps = [...el.querySelectorAll<HTMLElement>(':scope > .area-steps > .step')];
      const next = steps.find((x) => !x.classList.contains('is-done') && !x.classList.contains('is-skipped'));
      const px = !g.settled ? 0 : next ? next.offsetTop : el.offsetHeight;
      el.style.setProperty('--area-fill', `${px}px`);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [open, g.settled]);
  return (
    <section
      ref={ref} id={`area-${area.id}`} class={`area area-${g.state} ${open ? 'is-open' : ''}`} aria-label={area.title}
    >
      <button class="area-head" aria-expanded={open} onClick={onToggle}>
        <span class="area-title">
          {g.state === 'done' && <Icon name="check" size={16} />}
          {g.state === 'ahead' && !open && <Icon name="lock" size={15} />}
          {area.title}
        </span>
        <span class="area-count">
          {g.openMissable && <span class="warn-text" aria-label="Open missable"><Icon name="warn" size={14} /></span>}
          {g.settled} of {g.steps.length} done
          <span class="visually-hidden">, {STATE_LABEL[g.state]}</span>
        </span>
      </button>
      {pending.length > 0 && (open
        ? (
          <div class="area-before">
            <p class="area-before-label">{before}</p>
            <ul>
              {pending.map((s) => {
                const kind = s.missable ? 'missable' : s.priority === 'optional' ? 'optional' : 'recommended';
                return (
                  <li key={s.id}>
                    <button class={`before-item before-${kind}`} onClick={() => onJump(s)}>
                      <Icon name={s.missable ? 'warn' : 'next'} size={15} />
                      <span>{s.title}{s.missable && <span class="before-tag"> · missable</span>}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )
        : g.state === 'ahead' && <p class="area-before-line">{before}: {pending.map((s) => s.title).join(' · ')}</p>
      )}
      {/* Folded steps stay mounted (just hidden) so finishing an area's last step still opens the next one. */}
      <div class="area-steps" hidden={!open}>
        {children}
        <p class="area-end">End of {area.title}{area.ends && <> · {area.ends}</>}</p>
      </div>
    </section>
  );
}

/** One segment per area, sized by its time estimate, with the area names under it. Only for phases with 2+ areas. */
export function AreaStrip({ groups }: { groups: AreaGroup[] }) {
  const areas = groups.filter((g) => g.area);
  if (areas.length < 2) return null;
  const at = areas.findIndex((g) => g.state === 'current');
  const label = areas.map((g) => `${g.area!.title}: ${STATE_LABEL[g.state].toLowerCase()}`).join('; ');
  const grow = (g: AreaGroup) => ({ flexGrow: Math.max(g.minutes, 10) });
  return (
    <div class="area-strip" role="img" aria-label={label}>
      <p class="area-strip-where" aria-hidden="true">{at >= 0 ? `Area ${at + 1} of ${areas.length}` : `${areas.length} areas`}</p>
      <div class="area-strip-bar" aria-hidden="true">
        {areas.map((g) => (
          <span key={g.area!.id} class={`seg seg-${g.state}`} style={grow(g)}>
            {g.state === 'current' && <span class="seg-fill" style={{ width: `${g.steps.length ? (g.settled / g.steps.length) * 100 : 0}%` }} />}
          </span>
        ))}
      </div>
      <div class="area-strip-names" aria-hidden="true">
        {areas.map((g) => (
          <span key={g.area!.id} class={`seg-name seg-name-${g.state}`} style={grow(g)}>
            {g.state === 'done' && <Icon name="check" size={12} />}{g.area!.title}
          </span>
        ))}
      </div>
    </div>
  );
}
