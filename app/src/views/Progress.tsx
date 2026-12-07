// Progress tab: overall %, per-phase progress, 100% coverage, open missables, saved-for-later and skipped steps.
import type { CoverageItem } from '../content-types';
import { GamePage, type GameViewProps } from '../components/GamePage';
import { Icon } from '../components/Icon';
import { ProgressBar } from '../components/ProgressBar';
import { gameStats, phaseStats, phaseOpen, phaseVisible, coverageStats, visibleSteps, isSettled } from '../lib/content';
import { changeStepStatus, stepPath } from '../lib/actions';

export function ProgressView({ m, prog }: GameViewProps) {
  const stats = gameStats(m, prog);
  const cov = coverageStats(m, prog);
  const phases = m.phases.filter((p) => phaseVisible(p, prog.activeMods));
  const all = phases.flatMap((p) => (phaseOpen(m, prog, p.id) ? visibleSteps(m, p, prog.activeMods) : []));
  const skipped = all.filter((s) => prog.steps[s.id]?.status === 'skipped');
  const later = all.filter((s) => prog.steps[s.id]?.status === 'later');
  const missables = all.filter((s) => s.missable && !isSettled(prog, s.id));

  return (
    <GamePage m={m} prog={prog} title="Progress" fab>
      <section class="hero">
        <div class="big-number">{stats.pct}%</div>
        <ProgressBar pct={stats.pct} />
        <p class="muted small">{stats.done} done · {stats.skipped} skipped · {stats.total - stats.done - stats.skipped} left{stats.later ? ` (${stats.later} for later)` : ''}</p>
      </section>

      {missables.length > 0 && (
        <section>
          <h2 class="section-title warn-text"><Icon name="warn" size={16} /> Open missables</h2>
          <ul class="link-list">
            {missables.map((s) => (
              <li key={s.id}><a href={`#${stepPath(m, s)}`}><span class="ll-title">{s.title}</span><span class="ll-sub">{s.missable}</span></a></li>
            ))}
          </ul>
        </section>
      )}

      {later.length > 0 && (
        <section>
          <h2 class="section-title"><Icon name="clock" size={16} /> Saved for later ({later.length})</h2>
          <ul class="link-list">
            {later.map((s) => (
              <li key={s.id} class="row-with-action">
                <a href={`#${stepPath(m, s)}`}><span class="ll-title">{s.title}</span><span class="ll-sub">{m.phases.find((p) => p.id === s.phase)?.title}</span></a>
                <button class="btn small" onClick={() => changeStepStatus(m, s, null)}>Resume</button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <h2 class="section-title">Phases</h2>
      <ul class="link-list">
        {phases.map((p) => {
          const st = phaseStats(m, prog, p);
          const open = phaseOpen(m, prog, p.id);
          return (
            <li key={p.id}>
              <a href={`#/g/${m.id}/p/${p.id}`}>
                <span class="ll-title">{open ? p.title : p.spoilerTitle}</span>
                <span class="ll-sub">{st.done + st.skipped}/{st.total}{st.complete ? ' · complete' : ''}</span>
              </a>
            </li>
          );
        })}
      </ul>

      <CoverageSection title="Achievements" data={cov.achievements} m={m} prog={prog} />
      <CoverageSection title="Collectibles" data={cov.collectibles} m={m} prog={prog} />

      {skipped.length > 0 && (
        <section>
          <h2 class="section-title">Skipped ({skipped.length})</h2>
          <ul class="link-list">
            {skipped.map((s) => (
              <li key={s.id} class="row-with-action">
                <a href={`#${stepPath(m, s)}`}><span class="ll-title">{s.title}</span>{s.ifSkipped && <span class="ll-sub">{s.ifSkipped}</span>}</a>
                <button class="btn small" onClick={() => changeStepStatus(m, s, null)}>Unskip</button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </GamePage>
  );
}

function CoverageSection({ title, data, m, prog }: GameViewProps & { title: string; data: { total: number; got: number; excluded: number; items: CoverageItem[] } }) {
  if (!data.items.length) return null;
  const done = (i: CoverageItem) => !!i.steps?.length && i.steps.every((s) => prog.steps[s]?.status === 'done');
  return (
    <details class="coverage">
      <summary>
        <span>{title}</span>
        <span class="muted">{data.got}/{data.total}{data.excluded ? ` · ${data.excluded} excluded` : ''}</span>
      </summary>
      <ul class="cov-list">
        {data.items.map((i) => {
          const first = i.steps?.[0] ? m.steps[i.steps[0]] : undefined;
          const locked = first && !phaseOpen(m, prog, first.phase);
          return (
            <li key={i.id} class={i.excluded ? 'excluded' : done(i) ? 'got' : ''}>
              <span class="cov-mark">{i.excluded ? '–' : done(i) ? <Icon name="check" size={16} /> : '○'}</span>
              <span class="cov-text">
                {locked ? <span class="muted">Hidden until later</span> : first ? <a href={`#${stepPath(m, first)}`}>{i.name}</a> : i.name}
                {i.excluded && <span class="ll-sub">Excluded: {i.excluded}</span>}
              </span>
            </li>
          );
        })}
      </ul>
    </details>
  );
}
