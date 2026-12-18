// A phase: sticky header with progress, intro, then step cards grouped into area bands.
// Opens on the target step or the first incomplete one.
import { useEffect, useRef, useState } from 'preact/hooks';
import { GamePage, type GameViewProps } from '../components/GamePage';
import { StepCard } from '../components/StepCard';
import { AreaBand, AreaStrip } from '../components/AreaBand';
import { Html } from '../components/Html';
import { Icon } from '../components/Icon';
import { Loading, ErrorView } from '../components/Chrome';
import { useAsync, phaseOpen, phaseStats, visibleSteps, phaseVisible, parseEst, fmtMinutes, groupAreas, nextStep, type AreaGroup } from '../lib/content';
import type { PhaseBlock, StepMeta } from '../content-types';
import { markPhaseReached, revealSpoilers } from '../lib/store';
import { navigate } from '../lib/router';
import { savedPlace, useReadingPlace } from '../lib/reading';
import { loadRoutedPhase } from '../lib/route';

export function PhaseView({ m, prog, phaseId, stepId }: GameViewProps & { phaseId: string; stepId?: string }) {
  const phase = m.phases.find((p) => p.id === phaseId);
  // Keyed on the step list too: a build change inserts or removes steps here.
  const res = useAsync(() => loadRoutedPhase(m, phaseId), [m.id, phaseId, phase?.steps.join()]);
  const [expanded, setExpanded] = useState(() => new Set(savedPlace(m.id)?.expanded));
  // Areas the player opened or closed by hand; cleared when the route moves into another area.
  const [areaOverride, setAreaOverride] = useState(() => new Map(savedPlace(m.id)?.areas));

  const visible = phase ? visibleSteps(m, phase, prog.terms) : [];
  const currentId = visible.find((s) => !prog.steps[s.id])?.id;
  const focusId = stepId ?? currentId;
  const groups = res.data ? groupAreas(m, prog, res.data.blocks, visible, currentId) : [];
  const currentArea = groups.find((g) => g.state === 'current')?.area?.id;
  const restored = useReadingPlace(m.id, !!res.data && !!phase && phaseOpen(m, prog, phaseId), expanded, areaOverride);
  const previousArea = useRef<string | undefined | null>(null);
  useEffect(() => {
    if (!res.data) return;
    if (previousArea.current !== null && previousArea.current !== currentArea) setAreaOverride(new Map());
    previousArea.current = currentArea;
  }, [res.data, currentArea]);

  // Next is hidden on the phase that holds the current step: you're already there.
  const nextHere = nextStep(m, prog)?.phase === phaseId;

  // The step you're now on has nothing left to spoil: reveal every spoiler in its title and body.
  const revealStep = (id: string) => {
    const b = res.data?.blocks.find((x) => x.type === 'step' && x.id === id);
    if (b?.type !== 'step') return;
    const keys = [...(b.titleHtml + b.html).matchAll(/data-sp="([^"]+)"/g)].map((x) => x[1]);
    if (keys.length) revealSpoilers(m.id, keys);
  };

  // Expand + scroll to the focused step whenever the target changes (not on every progress change).
  // Only the current step gets its spoilers revealed, not a future step opened from a link or search.
  useEffect(() => {
    if (!res.data || !focusId || restored) return;
    setExpanded((prev) => new Set(prev).add(focusId));
    if (focusId === currentId) revealStep(focusId);
    // Starting a phase (its first step, nothing in it settled yet) stays at the top, so the intro is read first.
    const atStart = focusId === visible[0]?.id && !visible.some((s) => prog.steps[s.id]);
    if (stepId && !atStart) requestAnimationFrame(() => document.getElementById(`step-${focusId}`)?.scrollIntoView({ block: 'start' }));
  }, [res.data, phaseId, stepId]);

  if (!phase || !phaseVisible(phase, prog.terms)) {
    return <GamePage m={m} prog={prog} title="Not found" back={`/g/${m.id}/route`}><p>This phase isn't part of your current mod setup.</p></GamePage>;
  }

  if (!phaseOpen(m, prog, phaseId)) {
    return (
      <GamePage m={m} prog={prog} title={phase.spoilerTitle} back={`/g/${m.id}/route`}>
        <div class="locked-phase">
          <Icon name="lock" size={40} />
          <h2>{phase.spoilerTitle}</h2>
          <p>This phase is ahead of your progress. Revealing it may show spoilers.</p>
          <button class="btn primary" onClick={() => markPhaseReached(m.id, phaseId)}>Reveal this phase</button>
        </div>
      </GamePage>
    );
  }

  const st = phaseStats(m, prog, phase);
  const toggle = (id: string) => setExpanded((prev) => {
    const next = new Set(prev);
    if (!next.delete(id)) next.add(id);
    return next;
  });
  // Finishing a step collapses it and opens the next unfinished step in this phase (spoilers revealed),
  // scrolling to it if it's out of view.
  const advanceFrom = (id: string) => {
    const next = visible.slice(visible.findIndex((s) => s.id === id) + 1).find((s) => !prog.steps[s.id]);
    setExpanded((prev) => {
      const set = new Set(prev);
      set.delete(id);
      if (next) set.add(next.id);
      return set;
    });
    if (!next) return;
    revealStep(next.id);
    requestAnimationFrame(() => {
      const el = document.getElementById(`step-${next.id}`);
      const top = el?.getBoundingClientRect().top ?? 0;
      // The phase header row is hidden in the wide layout, so take whichever sticky bar reaches lower.
      const headerBottom = Math.max(...['.topbar', '.phase-header'].map((q) => document.querySelector(q)?.getBoundingClientRect().bottom ?? 0));
      if (el && (top < headerBottom || top > innerHeight / 2)) el.scrollIntoView({ block: 'start' });
    });
  };
  const visibleIds = new Set(visible.map((s) => s.id));
  // The current area is open, and so is one holding a step opened from a link or search.
  const areaOpen = (g: AreaGroup) => areaOverride.get(g.area!.id) ?? (g.state === 'current' || g.steps.some((s) => s.id === stepId));
  const toggleArea = (g: AreaGroup) => setAreaOverride((prev) => new Map(prev).set(g.area!.id, !areaOpen(g)));
  const jumpTo = (s: StepMeta) => {
    setExpanded((prev) => new Set(prev).add(s.id));
    requestAnimationFrame(() => document.getElementById(`step-${s.id}`)?.scrollIntoView({ block: 'start' }));
  };
  const renderBlock = (b: PhaseBlock, i: number, endsArea?: { id: string; title: string }) => {
    if (b.type === 'html') return <Html key={i} html={b.html} m={m} prog={prog} />;
    if (b.type === 'area' || !visibleIds.has(b.id)) return null;
    return (
      <StepCard
        key={b.id} m={m} prog={prog} s={m.steps[b.id]} titleHtml={b.titleHtml} html={b.html}
        expanded={expanded.has(b.id)} onToggle={() => toggle(b.id)} onFinished={() => advanceFrom(b.id)}
        highlight={b.id === stepId} current={b.id === currentId}
        endsArea={endsArea?.id === b.id ? endsArea.title : undefined}
      />
    );
  };
  const idx = m.phases.indexOf(phase);
  const nextPhase = m.phases.slice(idx + 1).find((p) => phaseVisible(p, prog.terms));
  // A finished phase shows its own "Continue" button, so the floating Next would be redundant.
  const showContinue = st.complete && !!nextPhase;

  // Phase status: a sticky row under the top bar, or beside the title in the wide layout (saves a row).
  const stats = (
    <>
      <strong>{st.done + st.skipped}/{st.total}</strong>
      {phase.est && <span>{fmtMinutes(parseEst(phase.est))}</span>}
      {phase.recommendedLevel && <span>Lv {phase.recommendedLevel}</span>}
      {st.openMissables > 0 && <span class="warn-text" aria-label={`${st.openMissables} open missable`}><Icon name="warn" size={14} /> {st.openMissables}</span>}
      {phase.deathRisk && <span class={`risk-${phase.deathRisk}`} aria-label={`${phase.deathRisk} death risk`}><Icon name="skull" size={14} /> {phase.deathRisk}</span>}
    </>
  );

  return (
    <GamePage m={m} prog={prog} title={phase.title} back={`/g/${m.id}/route`} fab={!showContinue && !nextHere} meta={stats}>
      <div class="phase-header">
        <div class="phase-header-row">{stats}</div>
      </div>

      {res.error && <ErrorView error={res.error} />}
      {!res.data ? <Loading /> : (
        <>
          <AreaStrip groups={groups} />
          {/* The summary is the route list's one-liner; on the phase page the intro says the same, so show it only when there's no intro. */}
          {phase.summary && !res.data.introHtml && <p class="phase-intro-summary">{phase.summary}</p>}
          {res.data.introHtml && <Html html={res.data.introHtml} m={m} prog={prog} />}
          {groups.map((g, gi) => (g.area
            ? (
              <AreaBand key={g.area.id} g={g} open={areaOpen(g)} currentId={currentId} onToggle={() => toggleArea(g)} onJump={jumpTo}>
                {g.blocks.map((b, i) => renderBlock(b, i, g.steps.length ? { id: g.steps[g.steps.length - 1].id, title: g.area!.title } : undefined))}
              </AreaBand>
            )
            : <div key={`loose-${gi}`}>{g.blocks.map((b, i) => renderBlock(b, i))}</div>
          ))}
          {showContinue && nextPhase && (
            <button class="btn primary block next-phase" onClick={() => { markPhaseReached(m.id, nextPhase.id); navigate(`/g/${m.id}/p/${nextPhase.id}`); }}>
              Phase complete. Continue to {phaseOpen(m, prog, nextPhase.id) ? nextPhase.title : nextPhase.spoilerTitle} <Icon name="next" size={18} />
            </button>
          )}
        </>
      )}
    </GamePage>
  );
}
