// A character's route (content-schema.md → How the app builds a character's route): the shared manifest with the
// build's phase order and inserted steps, and progress whose when-terms include the build's default picks.
// Views get both from App, so every route rule (order, visibility, next step, phase opening) applies unchanged.
import type { BuildMeta, CompiledPhase, GameManifest, StepMeta } from '../content-types';
import { characterTerms, received, type GameProgress } from './store';
import { buildPhases } from './build-route';
import { loadBuild, loadPhase } from './content';

/** Every routed manifest remembers the shared one, so routing twice never inserts twice. */
const shared = new WeakMap<GameManifest, GameManifest>();
const routes = new WeakMap<GameManifest, Map<string, GameManifest>>();
const views = new WeakMap<GameProgress, { m: GameManifest; prog: GameProgress }>();

export function buildOf(m: GameManifest, id: string | undefined): BuildMeta | undefined {
  return id ? m.characters?.builds?.find((b) => b.id === id) : undefined;
}

function routedManifest(base: GameManifest, build: BuildMeta | undefined): GameManifest {
  if (!build) return base;
  let byBuild = routes.get(base);
  if (!byBuild) routes.set(base, (byBuild = new Map()));
  let m = byBuild.get(build.id);
  if (!m) {
    m = { ...base, phases: buildPhases(base.phases, base.steps, build) };
    shared.set(m, base);
    byBuild.set(build.id, m);
  }
  return m;
}

/** The active character's route and progress. Safe to call with an already routed manifest. */
export function routeFor(m: GameManifest, prog: GameProgress): { m: GameManifest; prog: GameProgress } {
  const base = shared.get(m) ?? m;
  const cached = views.get(prog);
  if (cached && (shared.get(cached.m) ?? cached.m) === base) return cached;
  const build = buildOf(base, prog.build);
  const picks = build ? { ...build.picks, ...prog.picks } : prog.picks;
  const routed = { m: routedManifest(base, build), prog: build ? { ...prog, terms: characterTerms(prog.activeMods, prog, picks) } : prog };
  if (received.has(prog)) received.add(routed.prog); // a synced change, not the player's: StepCard doesn't advance
  views.set(prog, routed);
  return routed;
}

/** The pick key a choice step records: "<choice>@<pass>" for per-pass choices. */
export function pickKey(m: GameManifest, s: StepMeta): string | undefined {
  const c = m.characters?.choices?.find((x) => x.id === s.choice);
  if (!c) return undefined;
  const pass = m.phases.find((p) => p.id === s.phase)?.pass;
  return c.per === 'pass' && pass ? `${s.choice}@${pass}` : s.choice;
}

/** A phase's compiled content with the build's inserted steps spliced in, in route order. */
export async function loadRoutedPhase(m: GameManifest, phaseId: string): Promise<CompiledPhase> {
  const phase = m.phases.find((p) => p.id === phaseId);
  const compiled = await loadPhase(m.id, phaseId);
  const inserted = phase?.steps.filter((id) => m.steps[id]?.build) ?? [];
  if (!phase || !inserted.length) return compiled;
  const build = await loadBuild(m.id, m.steps[inserted[0]].build!);
  const blocks = [...compiled.blocks];
  for (const id of inserted) {
    const block = build.blocks.find((b) => b.type === 'step' && b.id === id);
    if (!block) continue;
    // Right after the step before it in the route; the phase's first step goes before the first step block.
    const prev = phase.steps[phase.steps.indexOf(id) - 1];
    const i = prev ? blocks.findIndex((b) => b.type === 'step' && b.id === prev) : blocks.findIndex((b) => b.type === 'step');
    blocks.splice(i < 0 ? blocks.length : prev ? i + 1 : i, 0, block);
  }
  return { ...compiled, blocks };
}
