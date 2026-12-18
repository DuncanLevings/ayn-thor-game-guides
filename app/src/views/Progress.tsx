// Completion dashboard: attention queue, task filters and grouped collection goals.
import { useState } from 'preact/hooks';
import type { CoverageItem, StepMeta } from '../content-types';
import { GamePage, type GameViewProps } from '../components/GamePage';
import { Icon } from '../components/Icon';
import { ProgressBar } from '../components/ProgressBar';
import { gameStats, coverageStats, phaseOpen, coverageSteps, coverageStatus, progressTasks, filterProgressTasks, type ProgressFilter } from '../lib/content';
import { changeStepStatus, stepPath } from '../lib/actions';

const PAGE_SIZE = 10;

export function ProgressView({ m, prog }: GameViewProps) {
  const stats = gameStats(m, prog);
  const cov = coverageStats(m, prog);
  const tasks = progressTasks(m, prog);
  const [filter, setFilter] = useState<ProgressFilter>('attention');
  const [limit, setLimit] = useState(PAGE_SIZE);
  const filtered = filterProgressTasks(tasks, prog, filter);
  const choose = (next: ProgressFilter) => { setFilter(next); setLimit(PAGE_SIZE); };
  const missables = tasks.filter((s) => s.missable && prog.steps[s.id]?.status !== 'done').length;
  const later = tasks.filter((s) => prog.steps[s.id]?.status === 'later').length;
  const skipped = tasks.filter((s) => prog.steps[s.id]?.status === 'skipped').length;
  const goals = cov.achievements.total + cov.collectibles.total;
  const earned = cov.achievements.got + cov.collectibles.got;
  const groups = new Map<string, CoverageItem[]>();
  for (const item of cov.collectibles.items) {
    const group = item.group ?? 'Other collectibles';
    groups.set(group, [...(groups.get(group) ?? []), item]);
  }

  return (
    <GamePage m={m} prog={prog} title="Progress">
      <section class="progress-overview" aria-label="Completion overview">
        <h2 class="section-title">Completion overview</h2>
        <p><strong>{stats.done}/{stats.total}</strong> steps completed · {stats.pct}%</p>
        <ProgressBar pct={stats.pct} />
        <p class="muted small">Route handled: {stats.done + stats.skipped}/{stats.total} · {stats.skipped} skipped</p>
        <p><strong>{earned}/{goals}</strong> collection goals completed</p>
        {m.characters && cov.account.total > 0 && (
          <p class="muted small">Account-wide: {cov.account.got}/{cov.account.total} · This character: {cov.character.got}/{cov.character.total}</p>
        )}
        <details class="progress-explanation">
          <summary>How totals work</summary>
          <p class="muted small">Skipped and saved-for-later tasks do not earn collection goals. Totals follow your active mods.</p>
          {m.characters && cov.account.total > 0 && <p class="muted small">Account-wide goals, such as achievements, count once for the game: any character can earn them, and they stay earned if that character is removed. The other goals count for the character you're playing as.</p>}
          {m.status !== 'complete' && <p class="muted small">Guide in progress: step totals will grow as more of the route is written.</p>}
        </details>
      </section>

      <section aria-labelledby="attention-title">
        <h2 id="attention-title" class="section-title">Needs attention</h2>
        <div class="progress-attention">
          <button class="btn" onClick={() => choose('missables')} aria-pressed={filter === 'missables'}><Icon name="warn" size={16} /> Open missables <strong>{missables}</strong></button>
          <button class="btn" onClick={() => choose('later')} aria-pressed={filter === 'later'}><Icon name="clock" size={16} /> Saved for later <strong>{later}</strong></button>
          <button class="btn" onClick={() => choose('skipped')} aria-pressed={filter === 'skipped'}>Skipped <strong>{skipped}</strong></button>
        </div>
      </section>

      <section aria-labelledby="progress-tasks-title">
        <h2 id="progress-tasks-title" class="section-title">Review tasks</h2>
        <label class="progress-filter">Show tasks
          <select value={filter} onChange={(e) => choose(e.currentTarget.value as ProgressFilter)}>
            <option value="attention">Needs attention</option>
            <option value="missables">Open missables</option>
            <option value="later">Saved for later</option>
            <option value="skipped">Skipped</option>
            <option value="unfinished">Unfinished</option>
            <option value="completed">Completed</option>
          </select>
        </label>
        <p class="muted small" role="status">{filtered.length} tasks · reached phases and the next phase only</p>
        {!filtered.length ? <p class="muted">{filter === 'attention' ? 'No open missables or deferred tasks here. Follow Route to continue.' : 'No tasks in this view.'}</p> : (
          <ul class="link-list">
            {filtered.slice(0, limit).map((s) => <TaskRow key={s.id} s={s} m={m} prog={prog} />)}
          </ul>
        )}
        {filtered.length > limit && <button class="btn block" onClick={() => setLimit(limit + PAGE_SIZE)}>Show more tasks ({filtered.length - limit} remaining)</button>}
      </section>

      <section aria-labelledby="collection-title">
        <h2 id="collection-title" class="section-title">Collection goals</h2>
        <p class="muted small">Inferred from steps you mark done, not synced with the game. Open a category to review what remains.</p>
        <CoverageGroup title="Achievements" items={cov.achievements.items} m={m} prog={prog} />
        {[...groups].map(([title, items]) => <CoverageGroup key={title} title={title} items={items} m={m} prog={prog} />)}
      </section>
    </GamePage>
  );
}

function TaskRow({ s, m, prog }: GameViewProps & { s: StepMeta }) {
  const status = prog.steps[s.id]?.status;
  return (
    <li class="row-with-action">
      <a href={`#${stepPath(m, s)}`}>
        <span class="ll-title">{s.title}</span>
        <span class="ll-sub">{m.phases.find((p) => p.id === s.phase)?.title} · {status === 'later' ? 'Saved for later' : status === 'skipped' ? 'Skipped' : status === 'done' ? 'Completed' : 'Unfinished'}</span>
        {s.missable && status !== 'done' && <span class="ll-sub warn-text">Missable: {s.missable}</span>}
        {status === 'skipped' && s.ifSkipped && <span class="ll-sub">{s.ifSkipped}</span>}
      </a>
      {(status === 'skipped' || status === 'later') && <button class="btn small" aria-label={`${status === 'skipped' ? 'Unskip' : 'Resume'}: ${s.title}`} onClick={() => changeStepStatus(m, s, null)}>{status === 'skipped' ? 'Unskip' : 'Resume'}</button>}
    </li>
  );
}

type GoalFilter = 'unfinished' | 'deferred' | 'completed' | 'all';

function CoverageGroup({ title, items, m, prog }: GameViewProps & { title: string; items: CoverageItem[] }) {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState<GoalFilter>('unfinished');
  const [limit, setLimit] = useState(PAGE_SIZE);
  if (!items.length) return null;
  const completed = items.filter((i) => coverageStatus(m, prog, i) === 'done').length;
  const total = items.filter((i) => !i.excluded).length;
  const excluded = items.length - total;
  const filtered = items.filter((i) => {
    const status = coverageStatus(m, prog, i);
    return filter === 'all' || (filter === 'completed' ? status === 'done' : filter === 'deferred' ? status === 'later' || status === 'skipped' : status !== 'done' && status !== 'excluded');
  });
  // An account-wide goal another character earned stays listed even if its steps aren't on this character's route.
  const available = filtered.filter((i) => coverageSteps(m, prog, i).length || i.excluded || coverageStatus(m, prog, i) === 'done');
  const unwritten = filtered.length - available.length;
  return (
    <details class="coverage" onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary><span>{title}</span><span class="muted">{completed}/{total}{excluded ? ` · ${excluded} excluded` : ''}</span></summary>
      {open && <div class="progress-goals">
        <label class="progress-filter">Show {title.toLowerCase()}
          <select value={filter} onChange={(e) => { setFilter(e.currentTarget.value as GoalFilter); setLimit(PAGE_SIZE); }}>
            <option value="unfinished">Unfinished</option><option value="deferred">Deferred</option><option value="completed">Completed</option><option value="all">All</option>
          </select>
        </label>
        {!filtered.length && <p class="muted small">No goals in this view.</p>}
        <ul class="cov-list">
          {available.slice(0, limit).map((item) => {
            const status = coverageStatus(m, prog, item);
            const steps = coverageSteps(m, prog, item);
            const target = steps.find((s) => prog.steps[s.id]?.status !== 'done') ?? steps[0];
            const locked = steps.some((s) => !phaseOpen(m, prog, s.phase));
            return <li key={item.id} class={item.excluded ? 'excluded' : status === 'done' ? 'got' : ''}>
              <span class="cov-mark" aria-hidden="true">{item.excluded ? '–' : status === 'done' ? <Icon name="check" size={16} /> : '○'}</span>
              <span class="cov-text">
                {locked ? <span class="muted">Hidden until later</span> : target ? <a href={`#${stepPath(m, target)}`}>{item.name}</a> : item.name}
                <span class="ll-sub">{item.excluded ? `Excluded: ${item.excluded}` : status === 'done' ? 'Completed' : status === 'later' ? 'Saved for later' : status === 'skipped' ? 'Skipped task — goal still unfinished' : 'Unfinished'}{m.characters && item.scope === 'account' && !item.excluded ? ' · account-wide' : ''}</span>
              </span>
            </li>;
          })}
        </ul>
        {unwritten > 0 && <p class="muted small">{unwritten} goals await written route steps. Details will appear as the guide is completed.</p>}
        {available.length > limit && <button class="btn block" onClick={() => setLimit(limit + PAGE_SIZE)}>Show more {title.toLowerCase()} ({available.length - limit} remaining)</button>}
      </div>}
    </details>
  );
}
