// game.json → characters, and build files (builds/<id>.md): parsing and validation (content-schema.md → Characters, passes and builds).
import fs from 'node:fs';
import path from 'node:path';
import type { BuildMeta, ChoiceDef, CompiledBuild, OptionDef, PassDef, PhaseBlock, PhaseMeta, StepMeta } from '../../app/src/content-types.ts';
import { buildPhases } from '../../app/src/lib/build-route.ts';
import { parseMarkdown } from './markdown.ts';

const ID_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export interface CharactersInput {
  passes: PassDef[];
  options: OptionDef[];
  choices: ChoiceDef[];
  /** Build ids from game.json; each must have a file in builds/. */
  builds: string[];
}

const isObj = (v: unknown): v is Record<string, any> => !!v && typeof v === 'object' && !Array.isArray(v);

/** Reads and checks game.json → characters. Keys of later rollout parts are rejected. */
export function readCharacters(raw: unknown, where: string, errors: string[]): CharactersInput {
  const out: CharactersInput = { passes: [], options: [], choices: [], builds: [] };
  if (raw === undefined) return out;
  if (!isObj(raw)) { errors.push(`${where}: characters must be an object, like {}`); return out; }
  const labelled = (v: unknown, what: string, into: { id: string; label: string }[]) => {
    if (!Array.isArray(v) || !v.length) { errors.push(`${where}: characters.${what} must be a non-empty list of { id, label }`); return; }
    for (const x of v) {
      if (!x?.id || !ID_RE.test(x.id)) errors.push(`${where}: ${what} id "${x?.id}" must be kebab-case`);
      else if (into.some((y) => y.id === x.id)) errors.push(`${where}: duplicate ${what} id "${x.id}"`);
      else if (!x.label || typeof x.label !== 'string') errors.push(`${where}: ${what} "${x.id}" needs a label`);
      else into.push({ id: x.id, label: x.label });
    }
  };
  for (const [k, v] of Object.entries(raw)) {
    if (k === 'passes') labelled(v, 'passes', out.passes);
    else if (k === 'options') labelled(v, 'options', out.options);
    else if (k === 'builds') {
      if (!Array.isArray(v) || v.some((b) => typeof b !== 'string' || !ID_RE.test(b))) errors.push(`${where}: characters.builds must be a list of kebab-case build ids`);
      else out.builds = [...new Set(v as string[])];
    } else if (k === 'choices') {
      if (!Array.isArray(v)) { errors.push(`${where}: characters.choices must be a list`); continue; }
      const optionIds = new Set<string>();
      for (const c of v) {
        const cw = `${where}: choice "${c?.id}"`;
        if (!c?.id || !ID_RE.test(c.id)) { errors.push(`${cw}: id must be kebab-case`); continue; }
        if (out.choices.some((x) => x.id === c.id)) errors.push(`${cw}: duplicate`);
        if (!c.label) errors.push(`${cw}: needs a label`);
        if (c.per !== 'pass' && c.per !== 'character') errors.push(`${cw}: per must be "pass" or "character"`);
        if (c.per === 'pass' && !raw.passes) errors.push(`${cw}: per "pass" needs characters.passes`);
        const options: OptionDef[] = [];
        labelled(c.options, `choice ${c.id} options`, options);
        if (options.length < 2) errors.push(`${cw}: needs at least two options`);
        for (const o of options) {
          if (optionIds.has(o.id)) errors.push(`${cw}: option id "${o.id}" is used by another choice; option ids are unique across the pack`);
          optionIds.add(o.id);
        }
        out.choices.push({ id: c.id, label: String(c.label ?? c.id), per: c.per, options });
      }
    } else errors.push(`${where}: characters.${k} is not supported yet (see app-architecture.md → Characters and builds rollout)`);
  }
  return out;
}

export interface BuildsInput {
  dir: string;
  P: (file: string) => string;
  errors: string[];
  chars: CharactersInput;
  phases: PhaseMeta[];
  steps: Record<string, StepMeta>;
  read: (file: string) => { fm: Record<string, unknown>; body: string };
  /** Compiles one :::step node that lands in phaseId; returns its block. */
  compileStep: (node: any, id: string, phaseId: string, sw: string) => PhaseBlock;
}

const LATER = ['stages', 'goals', 'gear'];
const KNOWN = new Set(['id', 'title', 'summary', 'masteries', 'sources', 'online', 'order', 'picks', 'skip', ...LATER]);

/** Compiles every build listed in game.json. Build steps go into `steps`; their HTML into the returned blocks. */
export function compileBuilds(input: BuildsInput): { metas: BuildMeta[]; compiled: CompiledBuild[] } {
  const { dir, P, errors, chars, phases, steps } = input;
  const metas: BuildMeta[] = [];
  const compiled: CompiledBuild[] = [];
  const folder = path.join(dir, 'builds');
  const files = fs.existsSync(folder) ? fs.readdirSync(folder).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3)) : [];
  for (const f of files) if (!chars.builds.includes(f)) errors.push(`${P(`builds/${f}.md`)}: not listed in game.json characters.builds`);
  const phaseIds = new Set(phases.map((p) => p.id));

  for (const id of chars.builds) {
    const where = P(`builds/${id}.md`);
    if (!files.includes(id)) { errors.push(`${where}: missing (listed in game.json characters.builds)`); continue; }
    const { fm, body } = input.read(path.join(folder, `${id}.md`));
    if (fm.id !== id) errors.push(`${where}: frontmatter id "${fm.id}" must equal "${id}"`);
    if (!fm.title) errors.push(`${where}: title required`);
    for (const k of Object.keys(fm)) {
      if (LATER.includes(k)) errors.push(`${where}: ${k} is not supported yet (see app-architecture.md → Characters and builds rollout)`);
      else if (!KNOWN.has(k)) errors.push(`${where}: unknown frontmatter key "${k}"`);
    }
    const sources = Array.isArray(fm.sources) ? fm.sources as BuildMeta['sources'] : [];
    if (!sources.length) errors.push(`${where}: sources must list the build guide(s) it comes from`);
    for (const s of sources) if (!s?.title || !/^https:\/\//.test(String(s?.url))) errors.push(`${where}: each source needs a title and an https url`);

    const order = Array.isArray(fm.order) ? (fm.order as unknown[]).map(String) : [];
    if (fm.order !== undefined && !Array.isArray(fm.order)) errors.push(`${where}: order must be a list of phase ids`);
    for (const p of order) if (!phaseIds.has(p)) errors.push(`${where}: order names unknown phase "${p}" (repeated phases take a pass suffix)`);
    if (new Set(order).size !== order.length) errors.push(`${where}: order lists a phase twice`);

    const meta: BuildMeta = {
      id, title: String(fm.title ?? id),
      summary: fm.summary ? String(fm.summary) : undefined,
      masteries: Array.isArray(fm.masteries) ? fm.masteries.map(String) : undefined,
      sources, online: fm.online ? String(fm.online) : undefined,
      order, picks: readPicks(fm.picks, where, errors, chars), skip: [], steps: [],
    };
    for (const x of Array.isArray(fm.skip) ? fm.skip as any[] : []) {
      if (!x?.step || !steps[x.step] || steps[x.step].build) errors.push(`${where}: skip names unknown shared step "${x?.step}"`);
      else if (!x.why) errors.push(`${where}: skip "${x.step}" needs a why`);
      else meta.skip.push({ step: x.step, why: String(x.why) });
    }
    if (fm.skip !== undefined && !Array.isArray(fm.skip)) errors.push(`${where}: skip must be a list of { step, why }`);

    // Body: inserted steps only, for now.
    const blocks: PhaseBlock[] = [];
    for (const node of parseMarkdown(body).children as any[]) {
      if (node.type === 'containerDirective' && node.name === 'bracket') { errors.push(`${where}: brackets are not supported yet (see app-architecture.md → Characters and builds rollout)`); continue; }
      if (node.type !== 'containerDirective' || node.name !== 'step') { errors.push(`${where}: a build file's body holds only :::step blocks for now`); continue; }
      const a: Record<string, string> = node.attributes ?? {};
      const sid = a.id;
      const sw = `${where} step "${sid ?? '?'}"`;
      if (!sid || !sid.startsWith(`${id}-`) || !ID_RE.test(sid)) { errors.push(`${sw}: id must be "<build-id>-<kebab-slug>"`); continue; }
      if (steps[sid]) { errors.push(`${sw}: duplicate step id`); continue; }
      if (!a.after && !a.before) { errors.push(`${sw}: needs after= and/or before= (a step or phase id)`); continue; }
      const anchor = (x?: string) => x && !steps[x] && !phaseIds.has(x) ? errors.push(`${sw}: anchor "${x}" is not a step or phase (repeated phases take a pass suffix)`) : 0;
      anchor(a.after); anchor(a.before);
      const home = a.after ? (steps[a.after]?.phase ?? a.after) : (steps[a.before]?.phase ?? a.before);
      if (!phaseIds.has(home)) continue;
      blocks.push(input.compileStep(node, sid, home, sw));
      Object.assign(steps[sid], { build: id }, a.after ? { after: a.after } : {}, a.before ? { before: a.before } : {});
      meta.steps.push(sid);
    }
    checkRoute(meta, phases, steps, where, errors);
    metas.push(meta);
    compiled.push({ id, blocks });
  }
  return { metas, compiled };
}

/** picks: { choice: option } for per-character choices, { choice: { pass: option } } for per-pass ones. Flattened to "choice@pass". */
function readPicks(raw: unknown, where: string, errors: string[], chars: CharactersInput): Record<string, string> {
  const out: Record<string, string> = {};
  if (raw === undefined) return out;
  if (!isObj(raw)) { errors.push(`${where}: picks must be a map of choice → option`); return out; }
  for (const [cid, v] of Object.entries(raw)) {
    const c = chars.choices.find((x) => x.id === cid);
    if (!c) { errors.push(`${where}: picks names unknown choice "${cid}"`); continue; }
    const option = (o: unknown, key: string) => {
      if (!c.options.some((x) => x.id === o)) errors.push(`${where}: picks ${key}: "${o}" is not an option of "${cid}"`);
      else out[key] = String(o);
    };
    if (c.per === 'character') {
      if (typeof v !== 'string') errors.push(`${where}: picks ${cid} is picked once per character; give one option`);
      else option(v, cid);
    } else if (!isObj(v)) errors.push(`${where}: picks ${cid} is picked per pass; give { <pass>: <option> }`);
    else for (const [ps, o] of Object.entries(v)) {
      if (!chars.passes.some((x) => x.id === ps)) errors.push(`${where}: picks ${cid} names unknown pass "${ps}"`);
      else option(o, `${cid}@${ps}`);
    }
  }
  return out;
}

/** The build's route must be playable: each phase after the step that opens it (or after its default predecessor),
 *  and each inserted step before its before= anchor. */
function checkRoute(build: BuildMeta, phases: PhaseMeta[], steps: Record<string, StepMeta>, where: string, errors: string[]) {
  const routed = buildPhases(phases, steps, build);
  const at = new Map(routed.map((p, i) => [p.id, i]));
  routed.forEach((p, i) => {
    const d = phases.findIndex((x) => x.id === p.id);
    if (p.opensAfter) {
      const opener = steps[p.opensAfter]?.phase;
      if (opener && (at.get(opener) ?? -1) >= i) errors.push(`${where}: order puts "${p.id}" before "${opener}", where the step that opens it is`);
    } else if (d > 0 && (at.get(phases[d - 1].id) ?? -1) > i) {
      errors.push(`${where}: order puts "${p.id}" before "${phases[d - 1].id}"; give "${p.id}" an opensAfter if it can really come earlier`);
    }
  });
  const flat = routed.flatMap((p) => [p.id, ...p.steps]);
  for (const id of build.steps) {
    const before = steps[id].before;
    if (before && steps[id].after && flat.indexOf(before) <= flat.indexOf(id)) errors.push(`${where} step "${id}": after= puts it later than before= "${before}"`);
  }
}
