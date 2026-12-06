// Route tab: game overview + list of phases with progress, locked phases showing only their spoiler title.
import type { PhaseMeta } from '../content-types';
import { GamePage, type GameViewProps } from '../components/GamePage';
import { Icon } from '../components/Icon';
import { phaseOpen, phaseStats, phaseVisible, gameStats, nextStep, parseEst, fmtMinutes } from '../lib/content';
import { markPhaseReached } from '../lib/store';
import { navigate } from '../lib/router';
import { openSheet } from '../lib/ui';
import { stepPath } from '../lib/actions';
import { ornament } from '../lib/theme';

export function RouteIndex({ m, prog }: GameViewProps) {
  const stats = gameStats(m, prog);
  const next = nextStep(m, prog);
  const phases = m.phases.filter((p) => phaseVisible(p, prog.activeMods));
  const orn = ornament(m.theme);

  return (
    <GamePage m={m} prog={prog} title={m.title} fab>
      <section class="hero">
        {orn && <span class="ornament" dangerouslySetInnerHTML={{ __html: orn }} />}
        <h2>{m.title}</h2>
        <p class="muted">{m.edition}</p>
        <div class="progress-bar" role="progressbar" aria-valuenow={stats.pct} aria-valuemin={0} aria-valuemax={100}>
          <span style={{ width: `${stats.pct}%` }} />
        </div>
        <p class="muted small">{stats.done} done · {stats.skipped} skipped · {stats.total} steps · {stats.pct}%</p>
        {next && (
          <button class="btn primary block" onClick={() => navigate(stepPath(m, next))}>
            <Icon name="next" size={18} /> Continue: {next.title}
          </button>
        )}
      </section>

      <ol class="phase-list">
        {phases.map((p) => <PhaseRow key={p.id} p={p} m={m} prog={prog} />)}
      </ol>
    </GamePage>
  );
}

function PhaseRow({ m, prog, p }: GameViewProps & { p: PhaseMeta }) {
  const open = phaseOpen(m, prog, p.id);
  const st = phaseStats(m, prog, p);

  if (!open) {
    const reveal = () => openSheet({
      kind: 'confirm', title: `Reveal ${p.spoilerTitle}?`,
      body: 'This phase is ahead of your progress. Revealing it may show spoilers.',
      confirmLabel: 'Reveal', onConfirm: () => { markPhaseReached(m.id, p.id); navigate(`/g/${m.id}/p/${p.id}`); },
    });
    return (
      <li>
        <button class="phase-row locked" onClick={reveal}>
          <Icon name="lock" size={18} />
          <span class="phase-title">{p.spoilerTitle}</span>
        </button>
      </li>
    );
  }

  const pct = st.total ? Math.round(((st.done + st.skipped) / st.total) * 100) : 0;
  return (
    <li>
      <a class={`phase-row ${st.complete ? 'complete' : ''}`} href={`#/g/${m.id}/p/${p.id}`}>
        <span class="phase-main">
          <span class="phase-title">{p.title}</span>
          {p.summary && <span class="phase-summary">{p.summary}</span>}
          <span class="phase-meta">
            {p.est && <span>{fmtMinutes(parseEst(p.est))}</span>}
            {st.openMissables > 0 && <span class="warn-text"><Icon name="warn" size={13} /> {st.openMissables} missable</span>}
            {p.deathRisk && <span class={`risk-${p.deathRisk}`}><Icon name="skull" size={13} /> {p.deathRisk}</span>}
          </span>
        </span>
        <span class="phase-count" aria-label={`${st.done + st.skipped} of ${st.total} steps`}>
          {st.complete ? <Icon name="check" /> : `${st.done + st.skipped}/${st.total}`}
          <span class="mini-bar"><span style={{ width: `${pct}%` }} /></span>
        </span>
      </a>
    </li>
  );
}
