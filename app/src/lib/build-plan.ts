// A build's plan against the character's progress: current stage and bracket, goals that are due, and catch-up.
import type { BuildGoal, BuildMeta, GameManifest, StepMeta } from '../content-types';
import type { GameProgress } from './store';
import { isSettled, visibleSteps } from './content';

type Bracket = BuildMeta['brackets'][number];

/** A stage that starts at a goal waits for it; one that starts at a level is the player's call, so it counts as started. */
export function stageStarted(build: BuildMeta, prog: GameProgress, stageId: string): boolean {
  const goal = /^goal:(.+)$/.exec(build.stages.find((s) => s.id === stageId)?.from ?? '')?.[1];
  return !goal || prog.goals[goal]?.status === 'done';
}

/** The first unticked bracket of a started stage. */
export function currentBracket(build: BuildMeta, prog: GameProgress): Bracket | undefined {
  return build.brackets.find((b) => !prog.steps[b.id] && stageStarted(build, prog, b.stage));
}

/** The stage of the current bracket; with every bracket ticked, the last started stage. */
export function currentStage(build: BuildMeta, prog: GameProgress): string | undefined {
  return currentBracket(build, prog)?.stage ?? [...build.stages].reverse().find((s) => stageStarted(build, prog, s.id))?.id;
}

/** The route in order, and how far the player has got: the index of the furthest settled step. */
function position(m: GameManifest, prog: GameProgress) {
  const order = m.phases.flatMap((p) => visibleSteps(m, p, prog.terms));
  let at = -1;
  order.forEach((s, i) => { if (isSettled(prog, s.id)) at = i; });
  return { order, at };
}

/** True once the route has moved past a step or phase: the step is settled, or a later step is. */
export function passed(m: GameManifest, prog: GameProgress, id: string): boolean {
  if (m.steps[id] && isSettled(prog, id)) return true;
  const { order, at } = position(m, prog);
  const target = m.steps[id] ? order.findIndex((s) => s.id === id) : order.map((s) => s.phase).lastIndexOf(id);
  return target >= 0 && target < at;
}

export function goalOverdue(m: GameManifest, prog: GameProgress, g: BuildGoal): boolean {
  return !prog.goals[g.id] && !!g.by && passed(m, prog, g.by);
}

/** Open goals and how many of them are overdue, for the goals badge. */
export function goalCounts(m: GameManifest, prog: GameProgress, build: BuildMeta) {
  const open = build.goals.filter((g) => !prog.goals[g.id]);
  return { open: open.length, overdue: open.filter((g) => goalOverdue(m, prog, g)).length };
}

/** Build steps behind the furthest settled step that aren't settled: what a build change left behind. */
export function catchUp(m: GameManifest, prog: GameProgress, build: BuildMeta): StepMeta[] {
  const { order, at } = position(m, prog);
  return order.slice(0, Math.max(at, 0)).filter((s) => s.build === build.id && !isSettled(prog, s.id));
}
