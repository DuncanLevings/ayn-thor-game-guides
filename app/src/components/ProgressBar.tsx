// Progress bar: theme accent while in progress, the global "done" green once complete.
export function ProgressBar({ pct, mini, complete = pct >= 100 }: { pct: number; mini?: boolean; complete?: boolean }) {
  return (
    <span
      class={`${mini ? 'mini-bar' : 'progress-bar'}${complete ? ' is-complete' : ''}`}
      role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}
    >
      <span style={{ width: `${pct}%` }} />
    </span>
  );
}
