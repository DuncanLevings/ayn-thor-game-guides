// The active character's build: catch-up, goals, stages with their brackets, the gear plan and sources.
import type { BuildGoal, BuildMeta, GameManifest } from '../content-types';
import { GamePage, type GameViewProps } from '../components/GamePage';
import { PlanRow } from '../components/PlanRow';
import { Html } from '../components/Html';
import { Icon } from '../components/Icon';
import { Loading } from '../components/Chrome';
import type { GameProgress } from '../lib/store';
import { loadBuild, useAsync } from '../lib/content';
import { buildOf } from '../lib/route';
import { catchUp, currentStage, goalOverdue, stageStarted } from '../lib/build-plan';
import { stepPath, togglePlanItem } from '../lib/actions';

const GOAL_KIND: Record<BuildGoal['kind'], string> = { rep: 'Reputation', item: 'Item', currency: 'Currency', other: 'Goal' };

export function BuildView({ m, prog }: GameViewProps) {
  const build = buildOf(m, prog.build);
  if (!build) {
    return (
      <GamePage m={m} prog={prog} title="Build" back={`/g/${m.id}/more`}>
        <p>This character doesn't follow a build. Pick one under <a href={`#/g/${m.id}/characters`}>Characters</a>.</p>
      </GamePage>
    );
  }
  const behind = catchUp(m, prog, build);
  const stage = currentStage(build, prog);

  return (
    <GamePage m={m} prog={prog} title={build.title} back={`/g/${m.id}/more`}>
      {build.summary && <p>{build.summary}</p>}
      {build.masteries?.length ? <p class="muted small">{build.masteries.join(' · ')}</p> : null}

      {behind.length > 0 && (
        <section>
          <h2 class="section-title">Catch-up</h2>
          <p class="muted small">Steps this build adds behind where you are. Do them, or skip them in the route.</p>
          <ul class="link-list">
            {behind.map((s) => (
              <li key={s.id}><a href={`#${stepPath(m, s)}`}><span class="ll-title">{s.title}</span><span class="ll-sub">{m.phases.find((p) => p.id === s.phase)?.title}</span></a></li>
            ))}
          </ul>
        </section>
      )}

      {build.goals.length > 0 && (
        <section>
          <h2 class="section-title">Goals</h2>
          {build.goals.map((g) => <GoalRow key={g.id} m={m} prog={prog} g={g} />)}
        </section>
      )}

      {build.stages.length > 0 && <Stages m={m} prog={prog} build={build} current={stage} />}

      {build.gear.length > 0 && (
        <section>
          <h2 class="section-title">Gear plan</h2>
          {build.gear.map((slot) => (
            <div key={slot.slot} class="gear-card">
              <h3>{slot.slot}</h3>
              {slot.tiers.map((t, i) => (
                <div key={i} class={`gear-tier ${t.stage === stage ? 'is-current' : ''}`}>
                  <p class="eyebrow">{build.stages.find((s) => s.id === t.stage)?.title ?? t.stage}</p>
                  <p><Html inline html={t.item} m={m} prog={prog} /></p>
                  {t.via && <p class="small">From: <Html inline html={t.via} m={m} prog={prog} /></p>}
                  {t.fallback && <p class="small muted">Fallback: <Html inline html={t.fallback} m={m} prog={prog} /></p>}
                </div>
              ))}
            </div>
          ))}
        </section>
      )}

      <section>
        <h2 class="section-title">Sources</h2>
        <ul class="link-list">
          {build.sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer"><span class="ll-title">{s.title}</span>{s.patch && <span class="ll-sub">Patch {s.patch}</span>}</a></li>
          ))}
        </ul>
        {build.online && <p class="muted small">Online at: {build.online}</p>}
      </section>
    </GamePage>
  );
}

function GoalRow({ m, prog, g }: { m: GameManifest; prog: GameProgress; g: BuildGoal }) {
  const by = g.by && (m.steps[g.by]?.title ?? m.phases.find((p) => p.id === g.by)?.title);
  const overdue = goalOverdue(m, prog, g);
  return (
    <PlanRow
      done={prog.goals[g.id]?.status === 'done'} label={g.target.replace(/<[^>]+>/g, '')} warn={overdue}
      title={<Html inline html={g.target} m={m} prog={prog} />}
      sub={[GOAL_KIND[g.kind], by && `${overdue ? 'Overdue: by' : 'By'} ${by}`].filter(Boolean).join(' · ')}
      onToggle={() => togglePlanItem(m.id, 'goal', g.id)}
    >
      {(g.unlocks || g.steps?.length) && (
        <>
          {g.unlocks && <p>Unlocks: <Html inline html={g.unlocks} m={m} prog={prog} /></p>}
          {g.steps?.map((id) => m.steps[id] && <p key={id}><a href={`#${stepPath(m, m.steps[id])}`}>{m.steps[id].title}</a></p>)}
        </>
      )}
    </PlanRow>
  );
}

function Stages({ m, prog, build, current }: { m: GameManifest; prog: GameProgress; build: BuildMeta; current?: string }) {
  const res = useAsync(() => loadBuild(m.id, build.id), [m.id, build.id]);
  return (
    <section>
      <h2 class="section-title">Stages</h2>
      {build.stages.map((st) => {
        const brackets = build.brackets.filter((b) => b.stage === st.id);
        const done = brackets.filter((b) => prog.steps[b.id]?.status === 'done').length;
        return (
          <details key={st.id} class="stage" open={st.id === current}>
            <summary>
              <span class="ll-title">{st.title}</span>
              <span class="ll-sub">From {st.from.replace(/^goal:(.+)$/, (_, id) => build.goals.find((g) => g.id === id)?.target.replace(/<[^>]+>/g, '') ?? id)}
                {brackets.length > 0 && ` · ${done}/${brackets.length} brackets`}
                {!stageStarted(build, prog, st.id) && ' · not started'}</span>
            </summary>
            {brackets.map((b) => (
              <BracketRow key={b.id} m={m} prog={prog} b={b} html={res.data?.brackets.find((x) => x.id === b.id)?.html} />
            ))}
          </details>
        );
      })}
    </section>
  );
}

export function BracketRow({ m, prog, b, html, sub, open }: { m: GameManifest; prog: GameProgress; b: BuildMeta['brackets'][number]; html?: string; sub?: string; open?: boolean }) {
  return (
    <PlanRow
      done={prog.steps[b.id]?.status === 'done'} label={`Levels ${b.levels}`} title={`Levels ${b.levels}`} sub={sub} open={open}
      onToggle={() => togglePlanItem(m.id, 'bracket', b.id)}
    >
      {html === undefined ? <Loading /> : <Html html={html} m={m} prog={prog} />}
    </PlanRow>
  );
}
