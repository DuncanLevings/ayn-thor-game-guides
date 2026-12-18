// How a build reshapes the shared route: phase order and inserted steps. Pure, so the validator uses the same rules.
import type { BuildMeta, PhaseMeta, StepMeta } from '../content-types.ts';

/** The build's listed phases run back to back, starting where the first of them sits by default;
 *  every other phase keeps its default place around them. Unknown ids are ignored (the validator reports them). */
export function orderPhases(phases: PhaseMeta[], order: readonly string[]): PhaseMeta[] {
  const listed = order.map((id) => phases.find((p) => p.id === id)).filter((p): p is PhaseMeta => !!p);
  if (!listed.length) return phases;
  const moved = new Set(listed.map((p) => p.id));
  const at = phases.findIndex((p) => moved.has(p.id));
  const rest = phases.filter((p) => !moved.has(p.id));
  rest.splice(at, 0, ...listed);
  return rest;
}

/** Where a build step lands: the phase it joins and its index in that phase's step list.
 *  After a step: right after it. After a phase: at its end. Only before a step: right before it. Only before a phase: at its start.
 *  Several steps on one anchor keep file order. */
function insertAt(list: string[], s: StepMeta, steps: Record<string, StepMeta>): number {
  const sameAnchor = (id: string) => steps[id]?.build === s.build && steps[id].after === s.after && steps[id].before === s.before;
  let i: number;
  if (s.after) i = steps[s.after] ? list.indexOf(s.after) + 1 : list.length;
  else i = s.before && steps[s.before] ? list.indexOf(s.before) : 0;
  if (i < 0) return list.length;
  if (s.after || !s.before || !steps[s.before]) while (i < list.length && sameAnchor(list[i])) i++;
  return i;
}

/** The route for one build: phases in the build's order, with its steps inserted at their anchors. */
export function buildPhases(phases: PhaseMeta[], steps: Record<string, StepMeta>, build: BuildMeta): PhaseMeta[] {
  const lists = new Map<string, string[]>();
  for (const id of build.steps) {
    const s = steps[id];
    const phase = s && phases.find((p) => p.id === s.phase);
    if (!phase) continue;
    const list = lists.get(phase.id) ?? [...phase.steps];
    list.splice(insertAt(list, s, steps), 0, id);
    lists.set(phase.id, list);
  }
  return orderPhases(phases, build.order).map((p) => (lists.has(p.id) ? { ...p, steps: lists.get(p.id)! } : p));
}
