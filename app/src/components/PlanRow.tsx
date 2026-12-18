// A checkable build-plan row (bracket or goal): check circle, one-line title, and details that open in place.
import { useState } from 'preact/hooks';
import type { ComponentChildren } from 'preact';
import { Icon } from './Icon';

interface Props {
  done: boolean;
  /** Accessible name of the item, e.g. "Levels 1–10". */
  label: string;
  title: ComponentChildren;
  sub?: ComponentChildren;
  onToggle: () => void;
  /** Rendered only while open, so bodies load lazily. */
  children?: ComponentChildren;
  open?: boolean;
  warn?: boolean;
}

export function PlanRow({ done, label, title, sub, onToggle, children, open: initiallyOpen = false, warn }: Props) {
  const [open, setOpen] = useState(initiallyOpen);
  return (
    <div class={`plan-row ${done ? 'is-done' : ''} ${warn ? 'is-warn' : ''}`}>
      <div class="plan-head">
        <button class="check" aria-pressed={done} aria-label={done ? `Undo done: ${label}` : `Mark done: ${label}`} onClick={onToggle}>
          {done && <Icon name="check" />}
        </button>
        <button class="plan-title" aria-expanded={children ? open : undefined} onClick={() => setOpen(!open)} disabled={!children}>
          <span class="ll-title">{warn && <Icon name="warn" size={15} />}{title}</span>
          {sub && <span class="ll-sub">{sub}</span>}
        </button>
      </div>
      {open && children && <div class="plan-body">{children}</div>}
    </div>
  );
}
