// Loads, compiles and validates one game content pack.
// Validation rules mirror the MUSTs in docs/agents/content-schema.md.
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import type { RootContent, Heading } from 'mdast';
import {
  STEP_KINDS, PRIORITIES, COMPAT, DEATH_RISK,
  type GameManifest, type MatchupChart, type StepMeta, type PhaseMeta, type HandbookMeta, type CompiledPhase,
  type CompiledHandbook, type CompiledDb, type DbEntry, type SearchDoc, type CoverageItem, type PhaseBlock, type CompiledBuild,
} from '../../app/src/content-types.ts';
import { parseWhen, modsInWhen, passesInWhen, termsInWhen, specializePass, whenToString } from '../../app/src/lib/when.ts';
import { readCharacters, compileBuilds } from './builds.ts';
import { modMentionChecker } from './mod-mentions.ts';
import { parseMarkdown, renderNodes, renderInline, slugify, toString, HELP_TIERS, type RenderContext } from './markdown.ts';

export const ROOT = path.resolve(import.meta.dirname, '../..');
export const GAMES_DIR = path.join(ROOT, 'games');
export const THEMES_DIR = path.join(ROOT, 'app/src/themes/families');

const ID_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const EST_RE = /^(\d+h)?(\d+m)?$/;
const COVER_WARN = 40 * 1024, MEDIA_WARN = 120 * 1024, MEDIA_MAX = 250 * 1024, PACK_WARN = 3 * 1024 * 1024, PACK_MAX = 5 * 1024 * 1024;

export interface CompiledPack {
  dir: string;
  manifest: GameManifest;
  phases: CompiledPhase[];
  builds: CompiledBuild[];
  handbook: CompiledHandbook[];
  dbs: CompiledDb[];
  search: SearchDoc[];
  errors: string[];
  warnings: string[];
  publishedStepIds: string[];
}

export function findPacks(): string[] {
  const out: string[] = [];
  if (!fs.existsSync(GAMES_DIR)) return out;
  for (const platform of fs.readdirSync(GAMES_DIR)) {
    const pdir = path.join(GAMES_DIR, platform);
    if (!fs.statSync(pdir).isDirectory()) continue;
    for (const slug of fs.readdirSync(pdir)) {
      const dir = path.join(pdir, slug);
      if (fs.existsSync(path.join(dir, 'game.json'))) out.push(dir);
    }
  }
  return out;
}

function readJson<T>(file: string, errors: string[]): T | null {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8')) as T;
  } catch (e) {
    errors.push(`${rel(file)}: ${(e as Error).message}`);
    return null;
  }
}

function rel(p: string): string {
  return path.relative(ROOT, p).replaceAll('\\', '/');
}

function splitFrontmatter(src: string): { fm: Record<string, unknown>; body: string } {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(src);
  if (!m) return { fm: {}, body: src };
  return { fm: (YAML.parse(m[1]) ?? {}) as Record<string, unknown>, body: m[2] };
}

const list = (v: string | undefined) => (v ? v.split(',').map((s) => s.trim()).filter(Boolean) : undefined);

function newCtx(gameId: string, file: string, prefix: string, errors: string[], inStep = false): RenderContext {
  return { gameId, file, spoilerPrefix: prefix, errors, links: [], skipnotes: [], whens: [], images: [], videos: [], callouts: [], matchups: [], tiers: [], inStep, spoilerCount: 0 };
}

export function compilePack(dir: string): CompiledPack {
  const errors: string[] = [];
  const warnings: string[] = [];
  const platform = path.basename(path.dirname(dir));
  const slug = path.basename(dir);
  const g = readJson<Record<string, any>>(path.join(dir, 'game.json'), errors) ?? {};
  const gameId: string = g.id ?? slug;
  const P = (f: string) => `games/${platform}/${slug}/${f}`;

  // ---- manifest basics
  for (const k of ['id', 'title', 'series', 'platform', 'edition', 'status', 'goal']) if (!g[k]) errors.push(`${P('game.json')}: missing "${k}"`);
  if (g.id && g.id !== slug) errors.push(`${P('game.json')}: id "${g.id}" must equal folder name "${slug}"`);
  if (g.platform && g.platform !== platform) errors.push(`${P('game.json')}: platform "${g.platform}" must equal folder "${platform}"`);
  for (const k of ['device', 'odin', 'thor']) if (g[k]?.compat && !COMPAT.includes(g[k].compat)) errors.push(`${P('game.json')}: ${k}.compat invalid`);
  if (g.variant !== undefined) {
    const v = g.variant;
    if (!v || typeof v !== 'object') errors.push(`${P('game.json')}: variant must be an object`);
    else {
      if (!v.of || !ID_RE.test(v.of)) errors.push(`${P('game.json')}: variant.of "${v.of}" must be a kebab-case id`);
      for (const k of ['ofTitle', 'label']) if (!v[k] || typeof v[k] !== 'string') errors.push(`${P('game.json')}: variant.${k} required`);
      if (v.summary !== undefined && typeof v.summary !== 'string') errors.push(`${P('game.json')}: variant.summary must be text`);
      if (v.order !== undefined && typeof v.order !== 'number') errors.push(`${P('game.json')}: variant.order must be a number`);
    }
  }
  // Characters (content-schema.md → Characters, passes and builds). Built so far: passes, options, choices
  // and builds without stages, brackets, goals or gear (later rollout parts, app-architecture.md).
  const chars = readCharacters(g.characters, P('game.json'), errors);
  const { passes, options, choices } = chars;
  const choiceOf = new Map(choices.flatMap((c) => c.options.map((o) => [o.id, c] as const)));
  const perPassPicks = new Set(choices.filter((c) => c.per === 'pass').flatMap((c) => c.options.map((o) => o.id)));
  // kind=choice needs choice=, and a per-pass choice only makes sense in a repeated phase.
  const checkChoiceStep = (a: Record<string, string>, sw: string, pass?: string) => {
    if ((a.kind === 'choice') !== !!a.choice) errors.push(`${sw}: kind=choice and choice= go together`);
    if (!a.choice) return;
    const c = choices.find((x) => x.id === a.choice);
    if (!c) errors.push(`${sw}: choice "${a.choice}" is not in game.json characters.choices`);
    else if (c.per === 'pass' && !pass) errors.push(`${sw}: choice "${a.choice}" is per pass, so its step must be in a phase with repeat`);
  };
  if (!g.theme?.family) errors.push(`${P('game.json')}: theme.family required`);
  else if (!fs.existsSync(path.join(THEMES_DIR, `${g.theme.family}.json`))) errors.push(`${P('game.json')}: theme family "${g.theme.family}" not found in app/src/themes/families/`);
  else {
    const accentErr = checkAccentOverride(g.theme.accent, g.theme.family);
    if (accentErr) errors.push(`${P('game.json')}: ${accentErr}`);
  }
  for (const f of ['intake.md', 'sources.md', 'coverage.json']) if (!fs.existsSync(path.join(dir, f))) errors.push(`${P(f)}: missing`);

  const mods: any[] = g.mods ?? [];
  const modIds = new Set<string>();
  for (const m of mods) {
    if (!m.id || !ID_RE.test(m.id)) errors.push(`${P('game.json')}: mod id "${m.id}" invalid`);
    if (modIds.has(m.id)) errors.push(`${P('game.json')}: duplicate mod "${m.id}"`);
    modIds.add(m.id);
    for (const k of ['deviceCompat', 'odinCompat', 'thorCompat']) if (m[k] && !COMPAT.includes(m[k])) errors.push(`${P('game.json')}: mod ${m.id} ${k} invalid`);
  }
  const modMentions = modMentionChecker(mods, errors);
  const allWhens: { when: string; where: string }[] = [];
  const checkWhen = (when: unknown, where: string) => {
    if (when === undefined || when === null || when === '') return undefined;
    allWhens.push({ when: String(when), where });
    return String(when);
  };

  // ---- phases
  const phaseIds: string[] = g.phases ?? [];
  const phaseFiles = listMd(path.join(dir, 'phases'));
  syncList(phaseIds, phaseFiles, P('phases/'), 'phases', errors);
  const steps: Record<string, StepMeta> = {};
  const phases: PhaseMeta[] = [];
  const compiledPhases: CompiledPhase[] = [];
  const allRefs: { ctx: RenderContext; file: string }[] = [];
  const doneWhenMissing: string[] = [];
  const searchHtml: Record<string, string> = {}; // step id → body HTML without hidden help tiers

  // Repeated phases (content-schema.md → Passes): a phase with `repeat` compiles once per listed pass, with
  // "@<pass>" on its id and every step id. Consecutive repeated phases form a block played once per pass.
  const sources = new Map<string, { fm: Record<string, unknown>; body: string }>();
  for (const pid of phaseIds) {
    const file = path.join(dir, 'phases', `${pid}.md`);
    if (fs.existsSync(file)) sources.set(pid, splitFrontmatter(fs.readFileSync(file, 'utf8')));
  }
  const repeats = new Map<string, string[]>();
  for (const [pid, { fm }] of sources) {
    if (fm.repeat === undefined) continue;
    const list = ([] as unknown[]).concat(fm.repeat).map(String);
    const where = P(`phases/${pid}.md`);
    if (!passes.length) errors.push(`${where}: repeat= needs characters.passes in game.json`);
    for (const x of list) if (!passes.some((ps) => ps.id === x)) errors.push(`${where}: repeat names unknown pass "${x}"`);
    if (!list.length) errors.push(`${where}: repeat must list at least one pass`);
    repeats.set(pid, list);
  }
  // Bare step ids in repeated phases, so links can resolve to the right copy.
  const repeatedSteps = new Map<string, string[]>();
  for (const [pid, list] of repeats) for (const m of sources.get(pid)!.body.matchAll(/^:{3,}step\{#([a-z0-9-]+)/gm)) repeatedSteps.set(m[1], list);
  const copies: { pid: string; pass?: string }[] = [];
  let block: string[] = [];
  const flushBlock = () => {
    for (const ps of passes) for (const pid of block) if (repeats.get(pid)!.includes(ps.id)) copies.push({ pid, pass: ps.id });
    block = [];
  };
  for (const pid of phaseIds) {
    if (!sources.has(pid)) continue;
    if (repeats.has(pid)) block.push(pid);
    else { flushBlock(); copies.push({ pid }); }
  }
  flushBlock();
  const copyId = (id: string, pass?: string) => (pass ? `${id}@${pass}` : id);
  const resolveStepIn = (pass?: string) => (id: string) => (pass && !id.includes('@') && repeatedSteps.get(id)?.includes(pass) ? copyId(id, pass) : id);
  /** A copy left out of its pass by a pass: condition, e.g. "x@normal" for a step with when="pass:hard". */
  const droppedCopy = (t: string) => {
    const [b, ps] = t.split('@');
    return !!ps && !steps[t] && !!repeatedSteps.get(b)?.includes(ps);
  };
  const unknownStep = (t: string) => repeatedSteps.has(t)
    ? `"${t}" is in a repeated phase; name one copy, like "${t}@${repeatedSteps.get(t)![0]}"`
    : droppedCopy(t) ? `"${t}" doesn't exist on that pass (its when= leaves it out)` : `unknown step "${t}"`;
  /** A when= in one copy: undefined = always, false = never, else the expression without pass: terms. */
  const whenFor = (src: unknown, pass: string | undefined, where: string): string | false | undefined => {
    if (src === undefined || src === null || src === '') return undefined;
    if (!pass) return checkWhen(src, where);
    let ast;
    try { ast = parseWhen(String(src)); } catch (e) { errors.push(`${where}: ${(e as Error).message}`); return undefined; }
    for (const x of passesInWhen(ast)) if (!passes.some((ps) => ps.id === x)) errors.push(`${where}: when="${src}" names unknown pass "${x}"`);
    const r = specializePass(ast, pass, perPassPicks);
    if (r === true) return undefined;
    return r === false ? false : checkWhen(whenToString(r), where);
  };

  // One step: meta into steps, search text into searchHtml, and the block to render. Shared by phases and builds.
  interface StepOpts {
    id: string; phaseId: string; sw: string; ctx: RenderContext; quiet: RenderContext;
    when: string | undefined; verifyWhen: string | false | undefined; resolveStep: (id: string) => string; pass?: string;
  }
  const compileStep = (n: any, { id, phaseId, sw, ctx: stepCtx, quiet, when, verifyWhen, resolveStep, pass }: StepOpts) => {
    const a: Record<string, string> = n.attributes ?? {};
    allRefs.push({ ctx: stepCtx, file: sw });
    if (!STEP_KINDS.includes(a.kind as never)) errors.push(`${sw}: kind "${a.kind}" invalid`);
    if (!PRIORITIES.includes(a.priority as never)) errors.push(`${sw}: priority "${a.priority}" invalid`);
    if (a.est && !EST_RE.test(a.est)) errors.push(`${sw}: est "${a.est}" invalid`);
    checkChoiceStep(a, sw, pass);

    const children: RootContent[] = n.children ?? [];
    const hIdx = children.findIndex((c) => c.type === 'heading' && (c as Heading).depth === 3);
    if (hIdx !== 0) errors.push(`${sw}: body must start with a ### title`);
    const bodyNodes = children.filter((_, i) => i !== hIdx);
    const bodyText = bodyNodes.map((c) => toString(c)).join('\n');
    const titleHtml = hIdx >= 0
      ? renderNodes([{ type: 'paragraph', children: (children[hIdx] as Heading).children } as RootContent], stepCtx).replace(/^<p>([\s\S]*)<\/p>$/, '$1')
      : id;
    // Spoiler-safe plain title for lists/banners/search.
    const title = stripHtml(titleHtml);
    const html = renderNodes(bodyNodes, stepCtx);

    const s: StepMeta = {
      id, phase: phaseId, title, choice: a.choice,
      kind: a.kind as StepMeta['kind'], priority: a.priority as StepMeta['priority'],
      est: a.est, missable: a.missable, grants: a.grants, ifSkipped: a.ifSkipped,
      affects: list(a.affects)?.map(resolveStep), requires: list(a.requires)?.map(resolveStep), learn: list(a.learn),
      achievement: list(a.achievement), collects: list(a.collects),
      verify: verifyWhen === false ? undefined : a.verify, verifyWhen: verifyWhen || undefined, when, risk: a.risk, deprecated: a.deprecated,
      at: a.at,
    };
    if (s.kind === 'grind') {
      if (!s.est) errors.push(`${sw}: grind needs est=`);
      if (!/^\s*Done when:/m.test(bodyText)) doneWhenMissing.push(sw);
      if (s.priority !== 'required' && !s.grants) errors.push(`${sw}: optional/recommended grind needs grants=`);
    }
    if (s.affects?.length && s.priority !== 'required' && !s.ifSkipped) errors.push(`${sw}: affects= requires ifSkipped=`);
    if (s.risk && !g.permadeath?.enabled) warnings.push(`${sw}: risk= set but game has no permadeath`);
    // The app already renders missable= as a callout at the top of the step; a second one just repeats it.
    if (s.missable && stepCtx.callouts.includes('missable')) errors.push(`${sw}: missable= is shown automatically; remove the ::callout{type=missable} (put all the missable detail in missable=)`);
    // Help ladder: prep = body, then at most one :::threats and one :::plan, in that order. Bosses need both.
    const tiers = stepCtx.tiers;
    if (tiers.join() !== [...new Set(tiers)].join() || (tiers.includes('plan') && tiers.indexOf('plan') < tiers.indexOf('threats'))) {
      errors.push(`${sw}: use at most one :::threats then one :::plan, in that order`);
    }
    if (s.kind === 'boss' && !(tiers.includes('threats') && tiers.includes('plan'))) errors.push(`${sw}: boss steps need a :::threats and a :::plan section (the body is the prep)`);
    // Search must not leak hidden help: index the body without the tiers.
    const isTier = (c: RootContent) => c.type === 'containerDirective' && HELP_TIERS.includes((c as { name: string }).name as never);
    searchHtml[id] = tiers.length ? renderNodes(bodyNodes.filter((c) => !isTier(c)), quiet) : html;
    for (const l of s.learn ?? []) stepCtx.links.push({ kind: 'hb', target: l.replace(/^hb:/, '') });
    if (s.learn?.some((l) => !l.startsWith('hb:'))) errors.push(`${sw}: learn= entries must start with hb:`);

    // drop undefined keys to keep the manifest small
    steps[id] = Object.fromEntries(Object.entries(s).filter(([, v]) => v !== undefined)) as unknown as StepMeta;
    return { type: 'step' as const, id, titleHtml, html };
  };

  for (const { pid, pass } of copies) {
    const { fm, body } = sources.get(pid)!;
    const phaseId = copyId(pid, pass);
    const passLabel = passes.find((ps) => ps.id === pass)?.label;
    const resolveStep = resolveStepIn(pass);
    const where = P(`phases/${pid}.md`);
    if (fm.id !== pid) errors.push(`${where}: frontmatter id "${fm.id}" must equal "${pid}"`);
    if (!fm.title) errors.push(`${where}: frontmatter title required`);
    if (fm.est && !EST_RE.test(String(fm.est))) errors.push(`${where}: est "${fm.est}" invalid (use 45m, 1h30m)`);
    if (fm.deathRisk && !DEATH_RISK.includes(fm.deathRisk as never)) errors.push(`${where}: deathRisk invalid`);
    if (g.permadeath?.enabled && !fm.deathRisk) errors.push(`${where}: permadeath game — deathRisk required`);

    const tree = parseMarkdown(body);
    const fmWhen = fm.when ? [String(fm.when)] : [];
    for (const k of ['title', 'spoilerTitle', 'summary', 'recommendedLevel']) modMentions.text(fm[k] as string | undefined, fmWhen, `${where} ${k}`);
    modMentions.tree(tree, fmWhen, where);
    strayFences(tree, where, errors);
    const withPass = (c: RenderContext) => pass ? Object.assign(c, { resolveStep, resolveWhen: (w: string) => whenFor(w, pass, where) ?? true }) : c;
    const ctx = withPass(newCtx(gameId, where, phaseId, errors));
    allRefs.push({ ctx, file: where });
    const intro: RootContent[] = [];
    const blocks: PhaseBlock[] = [];
    let pending: RootContent[] = [];
    const label = (t: string) => (passLabel ? `${t} · ${passLabel}` : t);
    const meta: PhaseMeta = {
      id: phaseId,
      title: label(String(fm.title ?? pid)),
      spoilerTitle: label(String(fm.spoilerTitle ?? fm.title ?? pid)),
      summary: fm.summary ? String(fm.summary) : undefined,
      est: fm.est ? String(fm.est) : undefined,
      recommendedLevel: fm.recommendedLevel ? String(fm.recommendedLevel) : undefined,
      deathRisk: fm.deathRisk as PhaseMeta['deathRisk'],
      when: checkWhen(fm.when, where),
      pass, base: pass ? pid : undefined,
      opensAfter: fm.opensAfter ? resolveStep(String(fm.opensAfter)) : undefined,
      steps: [],
    };
    const flush = () => {
      if (!pending.length) return;
      if (!blocks.length) intro.push(...pending);
      else blocks.push({ type: 'html', html: renderNodes(pending, ctx) });
      pending = [];
    };

    const areaIds = new Set<string>();
    let areaSteps = -1; // steps since the last ::area in this copy; -1 = no area yet
    let areaSource = 0; // the same, before pass-only steps were dropped
    const closeArea = () => {
      const last = [...blocks].reverse().find((b) => b.type === 'area');
      if (areaSteps !== 0 || last?.type !== 'area') return;
      if (!areaSource) errors.push(`${where}: ::area "${last.title}" has no steps after it`);
      else blocks.splice(blocks.indexOf(last), 1); // every step in it belongs to other passes
    };
    for (const node of tree.children) {
      const n = node as any;
      if (n.type === 'leafDirective' && n.name === 'area') {
        flush();
        closeArea();
        const title = toString(n).trim();
        const aid = slugify(title);
        if (!title) errors.push(`${where}: ::area needs a title, e.g. ::area[On the map: Chapter 7]`);
        else if (areaIds.has(aid)) errors.push(`${where}: duplicate ::area "${title}"`);
        areaIds.add(aid);
        const ends = n.attributes?.ends ? String(n.attributes.ends) : undefined;
        for (const k of Object.keys(n.attributes ?? {})) if (k !== 'ends') errors.push(`${where}: ::area "${title}" has unknown attribute ${k}= (only ends= is allowed)`);
        modMentions.text(title, fmWhen, `${where} area`);
        blocks.push({ type: 'area', id: aid, title, ends });
        areaSteps = 0;
        areaSource = 0;
        continue;
      }
      if (n.type !== 'containerDirective' || n.name !== 'step') {
        pending.push(node);
        continue;
      }
      flush();
      const a: Record<string, string> = n.attributes ?? {};
      const bare = a.id;
      const sw = `${where} step "${bare ?? '?'}"`;
      if (!bare) { errors.push(`${where}: step without #id`); continue; }
      if (!bare.startsWith(`${pid}-`) || !ID_RE.test(bare)) errors.push(`${sw}: id must be "<phase-id>-<kebab-slug>"`);
      const id = copyId(bare, pass);
      if (steps[id]) errors.push(`${sw}: duplicate step id`);
      areaSource++;
      const stepWhen = whenFor(a.when, pass, sw);
      if (stepWhen === false) continue; // a step for other passes only
      const verifyWhen = whenFor(a.verifyWhen, pass, sw);
      const step = compileStep(n, { id, phaseId, sw, ctx: withPass(newCtx(gameId, sw, id, errors, true)), quiet: withPass(newCtx(gameId, sw, id, [], true)), when: stepWhen, verifyWhen, resolveStep, pass });
      if (areaSteps >= 0) areaSteps++;
      meta.steps.push(id);
      blocks.push(step);
    }
    flush();
    closeArea();
    checkIntro(intro, where, errors);
    phases.push(meta);
    compiledPhases.push({ id: phaseId, introHtml: intro.length ? renderNodes(intro, ctx) : '', blocks });
  }

  // ---- handbook
  const hbIds: string[] = g.handbook ?? [];
  syncList(hbIds, listMd(path.join(dir, 'handbook')), P('handbook/'), 'handbook', errors);
  if (!hbIds.length) errors.push(`${P('game.json')}: handbook must list at least one topic`);
  const handbook: HandbookMeta[] = [];
  const compiledHb: CompiledHandbook[] = [];
  for (const hid of hbIds) {
    const file = path.join(dir, 'handbook', `${hid}.md`);
    if (!fs.existsSync(file)) continue;
    const where = P(`handbook/${hid}.md`);
    const { fm, body } = splitFrontmatter(fs.readFileSync(file, 'utf8'));
    if (fm.id !== hid) errors.push(`${where}: frontmatter id "${fm.id}" must equal "${hid}"`);
    if (!fm.title) errors.push(`${where}: frontmatter title required`);
    const tree = parseMarkdown(body);
    const hbWhen = fm.when ? [String(fm.when)] : [];
    for (const k of ['title', 'summary']) modMentions.text(fm[k] as string | undefined, hbWhen, `${where} ${k}`);
    modMentions.tree(tree, hbWhen, where);
    strayFences(tree, where, errors);
    const ctx = newCtx(gameId, where, `hb-${hid}`, errors);
    allRefs.push({ ctx, file: where });
    const headings = tree.children
      .filter((c): c is Heading => c.type === 'heading' && (c as Heading).depth === 2)
      .map((h) => ({ id: slugify(toString(h)), text: toString(h) }));
    // A section with nothing under it (a leftover Stage 3 stub) shows the player an empty page.
    tree.children.forEach((c, i) => {
      if (c.type !== 'heading' || (c as Heading).depth !== 2) return;
      const next = tree.children.slice(i + 1).find((n) => n.type !== 'html');
      if (!next || (next.type === 'heading' && (next as Heading).depth <= 2)) warnings.push(`${where}: section "${toString(c)}" is empty`);
    });
    handbook.push({
      id: hid, title: String(fm.title ?? hid), summary: fm.summary ? String(fm.summary) : undefined,
      firstSeen: fm.firstSeen ? String(fm.firstSeen) : undefined, when: checkWhen(fm.when, where),
    });
    compiledHb.push({ id: hid, html: renderNodes(tree.children, ctx), headings });
  }

  // ---- databases
  const dbs: CompiledDb[] = [];
  for (const def of g.databases ?? []) {
    const where = P(def.file ?? `data/${def.id}.json`);
    const raw = readJson<{ id: string; entries: DbEntry[] }>(path.join(dir, def.file ?? ''), errors);
    if (!raw) continue;
    if (raw.id !== def.id) errors.push(`${where}: id "${raw.id}" must equal "${def.id}"`);
    const textKeys = new Set<string>(def.fields.filter((f: any) => f.kind === 'text').map((f: any) => f.key).concat('notes'));
    const seen = new Set<string>();
    for (const e of raw.entries ?? []) {
      const ew = `${where} entry "${e.id}"`;
      if (!e.id || !ID_RE.test(e.id)) errors.push(`${ew}: invalid id`);
      if (seen.has(e.id)) errors.push(`${ew}: duplicate id`);
      seen.add(e.id);
      if (!e.name) errors.push(`${ew}: name required`);
      checkWhen(e.when, ew);
      for (const k of Object.keys(e.variants ?? {})) checkWhen(k, `${ew} variants`);
      const ctx = newCtx(gameId, ew, `db-${def.id}-${e.id}`, errors);
      allRefs.push({ ctx, file: ew });
      for (const k of textKeys) if (typeof e[k] === 'string') e[k] = renderInline(e[k] as string, ctx);
      for (const v of Object.values(e.variants ?? {})) for (const k of textKeys) if (typeof v[k] === 'string') v[k] = renderInline(v[k] as string, ctx);
    }
    dbs.push({ id: def.id, entries: raw.entries ?? [] });
  }
  // ref fields
  for (const def of g.databases ?? []) {
    const db = dbs.find((d) => d.id === def.id);
    for (const f of def.fields ?? []) {
      if (f.kind !== 'ref') continue;
      const target = dbs.find((d) => d.id === f.ref);
      if (!target) { errors.push(`${P('game.json')}: database ${def.id} field ${f.key} refs unknown db "${f.ref}"`); continue; }
      for (const e of db?.entries ?? []) {
        const vals = ([] as unknown[]).concat(e[f.key] ?? []);
        for (const v of vals) if (!target.entries.some((t) => t.id === v)) errors.push(`${P(def.file)} entry "${e.id}": ${f.key} → unknown ${f.ref}/${v}`);
      }
    }
  }

  // A bare reference's display name, for build gear plans: db entry name, step title or handbook topic title.
  const refLabel = (ref: string): string | undefined => {
    const [, kind, target] = /^(db|step|hb):(.+)$/.exec(ref) ?? [];
    if (kind === 'step') return steps[target]?.title;
    if (kind === 'hb') return handbook.find((h) => h.id === target.split('#')[0])?.title;
    if (kind === 'db') { const [d, e] = target.split('/'); return dbs.find((x) => x.id === d)?.entries.find((x) => x.id === e)?.name; }
    return undefined;
  };
  // ---- builds (after the phases and databases, so anchors, order and refs can be checked)
  const { metas: builds, compiled: compiledBuilds } = compileBuilds({
    dir, P, errors, chars, phases, steps, refLabel, read: (f) => splitFrontmatter(fs.readFileSync(f, 'utf8')),
    compileStep: (node, id, phaseId, sw) => {
      const a: Record<string, string> = node.attributes ?? {};
      return compileStep(node, {
        id, phaseId, sw, ctx: newCtx(gameId, sw, id, errors, true), quiet: newCtx(gameId, sw, id, [], true),
        when: checkWhen(a.when, sw), verifyWhen: checkWhen(a.verifyWhen, sw), resolveStep: (x) => x,
      });
    },
    render: (md, where, prefix) => {
      const ctx = newCtx(gameId, where, prefix, errors);
      allRefs.push({ ctx, file: where });
      return renderInline(md, ctx);
    },
    renderBody: (nodes, where, prefix) => {
      const ctx = newCtx(gameId, where, prefix, errors);
      allRefs.push({ ctx, file: where });
      return renderNodes(nodes, ctx);
    },
  });
  for (const w of doneWhenMissing) errors.push(`${w}: grind must contain a "Done when:" line`);

  // ---- coverage
  const cov = readJson<{ achievements?: CoverageItem[]; collectibles?: CoverageItem[] }>(path.join(dir, 'coverage.json'), errors) ?? {};
  const coverage = { achievements: cov.achievements ?? [], collectibles: cov.collectibles ?? [] };
  const covIds = { achievement: new Set(coverage.achievements.map((c) => c.id)), collects: new Set(coverage.collectibles.map((c) => c.id)) };
  for (const s of Object.values(steps)) {
    // reverse mapping, so authors can map coverage from the step side only
    for (const a of s.achievement ?? []) addStep(coverage.achievements, a, s.id);
    for (const c of s.collects ?? []) addStep(coverage.collectibles, c, s.id);
  }
  for (const item of [...coverage.achievements, ...coverage.collectibles]) {
    const cw = `${P('coverage.json')} "${item.id}"`;
    checkWhen(item.when, cw);
    if (item.scope !== undefined && item.scope !== 'account' && item.scope !== 'character') errors.push(`${cw}: scope must be "account" or "character"`);
    if (item.scope && !g.characters) errors.push(`${cw}: scope only applies in games with characters`);
    if (item.scope === 'character') delete item.scope; // the default; keep the manifest small
    if (!item.steps?.length && !item.excluded) {
      (g.status === 'complete' ? errors : warnings).push(`${cw}: not mapped to any step and not excluded`);
    }
    for (const s of item.steps ?? []) if (!steps[s]) errors.push(`${cw}: ${unknownStep(s)}`);
  }
  for (const s of Object.values(steps)) {
    for (const a of s.achievement ?? []) if (!covIds.achievement.has(a)) errors.push(`step "${s.id}": achievement "${a}" not in coverage.json`);
    for (const c of s.collects ?? []) if (!covIds.collects.has(c)) errors.push(`step "${s.id}": collectible "${c}" not in coverage.json`);
  }

  // ---- cross-references
  const hbHeadings = new Map(compiledHb.map((h) => [h.id, new Set(h.headings.map((x) => x.id))]));
  for (const { ctx, file } of allRefs) {
    for (const l of ctx.links) {
      if (l.kind === 'step' && !steps[l.target]) errors.push(`${file}: step link: ${unknownStep(l.target)}`);
      if (l.kind === 'db') {
        const [db, entry] = l.target.split('/');
        const d = dbs.find((x) => x.id === db);
        if (!d) errors.push(`${file}: link to unknown database "${db}"`);
        else if (entry && !d.entries.some((e) => e.id === entry)) errors.push(`${file}: link to unknown entry "${l.target}"`);
      }
      if (l.kind === 'hb') {
        const [topic, anchor] = l.target.split('#');
        const hs = hbHeadings.get(topic);
        if (!hs) errors.push(`${file}: link to unknown handbook topic "${topic}"`);
        else if (anchor && !hs.has(anchor)) errors.push(`${file}: handbook "${topic}" has no section "#${anchor}"`);
      }
    }
    for (const of of ctx.skipnotes) if (!steps[of]) errors.push(`${file}: skipnote of: ${unknownStep(of)}`);
    for (const w of ctx.whens) checkWhen(w, file);
  }
  for (const s of Object.values(steps)) {
    // Skip warnings and prerequisites only apply where both steps exist.
    for (const k of ['affects', 'requires'] as const) {
      const kept = s[k]?.filter((t) => !droppedCopy(t));
      if (kept?.length) s[k] = kept; else delete s[k];
    }
    for (const t of [...(s.affects ?? []), ...(s.requires ?? [])]) if (!steps[t]) errors.push(`step "${s.id}": affects/requires: ${unknownStep(t)}`);
  }
  for (const [i, ph] of phases.entries()) {
    if (!ph.opensAfter) continue;
    const target = steps[ph.opensAfter];
    if (!target) errors.push(`phase "${ph.id}": opensAfter: ${unknownStep(ph.opensAfter)}`);
    else if (phases.findIndex((x) => x.id === target.phase) >= i) errors.push(`phase "${ph.id}": opensAfter "${ph.opensAfter}" must be a step in an earlier phase`);
  }
  // firstSeen may name a phase file (its first copy) or one copy ("02-act-1@elite").
  const phaseRef = (id: string) => phases.find((x) => x.id === id || x.base === id)?.id;
  for (const h of handbook) {
    if (!h.firstSeen) continue;
    const ref = phaseRef(h.firstSeen);
    if (!ref) errors.push(`handbook "${h.id}": firstSeen "${h.firstSeen}" is not a phase`);
    else h.firstSeen = ref;
  }
  for (const d of dbs) for (const e of d.entries) {
    if (e.firstSeen) {
      const ref = phaseRef(e.firstSeen);
      if (!ref) errors.push(`db ${d.id}/${e.id}: firstSeen "${e.firstSeen}" is not a phase`);
      else e.firstSeen = ref;
    }
    for (const [when, v] of Object.entries(e.variants ?? {})) {
      const fs = v.firstSeen;
      if (fs === undefined) continue;
      const ref = typeof fs === 'string' ? phaseRef(fs) : undefined;
      if (!ref) errors.push(`db ${d.id}/${e.id}: variant "${when}" firstSeen "${fs}" is not a phase`);
      else v.firstSeen = ref;
    }
  }
  for (const { when, where } of allWhens) {
    try {
      const ast = parseWhen(when);
      for (const m of modsInWhen(ast)) if (!modIds.has(m)) errors.push(`${where}: when="${when}" references undeclared mod "${m}"`);
      if (passesInWhen(ast).length) errors.push(`${where}: when="${when}": pass: terms only work inside phases with repeat`);
      for (const b of termsInWhen(ast, 'build')) if (!chars.builds.includes(b)) errors.push(`${where}: when="${when}" names unknown build "${b}"`);
      for (const o of termsInWhen(ast, 'opt')) if (!options.some((x) => x.id === o)) errors.push(`${where}: when="${when}" names unknown option "${o}"`);
      for (const t of termsInWhen(ast, 'pick')) {
        const [opt, ps] = t.split('@');
        const c = choiceOf.get(opt);
        if (!c) errors.push(`${where}: when="${when}" names unknown choice option "${opt}"`);
        else if (c.per === 'pass' && !ps) errors.push(`${where}: when="${when}": "${opt}" is picked per pass; outside a repeated phase write pick:${opt}@<pass>`);
        else if (c.per === 'character' && ps) errors.push(`${where}: when="${when}": "${opt}" is picked once per character, so it takes no @pass`);
        else if (ps && !passes.some((x) => x.id === ps)) errors.push(`${where}: when="${when}" names unknown pass "${ps}"`);
      }
    } catch (e) {
      errors.push(`${where}: ${(e as Error).message}`);
    }
  }
  if (g.writtenThrough && !phaseIds.includes(g.writtenThrough)) errors.push(`${P('game.json')}: writtenThrough "${g.writtenThrough}" is not a phase`);

  // ---- matchup charts (game.json matchups, used by ::matchup)
  const matchups = validateMatchups(g.matchups, errors, P('game.json'));
  for (const r of allRefs) for (const id of r.ctx.matchups) if (!matchups.some((c) => c.id === id)) errors.push(`${r.file}: ::matchup id "${id}" is not in game.json matchups`);

  // ---- media
  const mediaDir = path.join(dir, 'media');
  const media = fs.existsSync(mediaDir) ? fs.readdirSync(mediaDir).filter((f) => !f.startsWith('.')) : [];
  let total = 0;
  for (const f of media) {
    const size = fs.statSync(path.join(mediaDir, f)).size;
    total += size;
    if (!/\.(svg|webp|avif|png|jpe?g)$/i.test(f)) errors.push(`${P(`media/${f}`)}: unsupported type`);
    if (!/\.svg$/i.test(f) && size > MEDIA_MAX) errors.push(`${P(`media/${f}`)}: ${(size / 1024) | 0} KB exceeds 250 KB cap`);
    else if (!/\.svg$/i.test(f) && size > MEDIA_WARN) warnings.push(`${P(`media/${f}`)}: ${(size / 1024) | 0} KB exceeds 120 KB target`);
  }
  if (total > PACK_MAX) errors.push(`${P('media/')}: ${(total / 1048576).toFixed(1)} MB exceeds 5 MB pack budget`);
  else if (total > PACK_WARN) warnings.push(`${P('media/')}: ${(total / 1048576).toFixed(1)} MB exceeds 3 MB pack target`);
  const referenced = new Set(allRefs.flatMap((r) => r.ctx.images));
  let cover: string | undefined;
  if (g.cover !== undefined) {
    const file = typeof g.cover === 'string' && g.cover.startsWith('media/') ? g.cover.slice('media/'.length) : '';
    if (!file || file.includes('/')) errors.push(`${P('game.json')}: cover must be a file in media/, like "media/cover.webp"`);
    else if (!media.includes(file)) errors.push(`${P('game.json')}: cover ${g.cover} is missing`);
    else {
      referenced.add(file);
      cover = `content/${gameId}/media/${file}`;
      const size = fs.statSync(path.join(mediaDir, file)).size;
      if (!/\.svg$/i.test(file) && size > COVER_WARN) warnings.push(`${P(g.cover)}: ${(size / 1024) | 0} KB; covers show small, so aim for 300 px tall and ≤ 40 KB`);
    }
  }
  for (const r of referenced) if (!media.includes(r)) errors.push(`image media/${r} referenced but missing`);
  for (const m of media) if (!referenced.has(m)) warnings.push(`${P(`media/${m}`)}: not referenced anywhere`);

  // ---- ID lock (permanence)
  // Every copy of a written phase file is published.
  const writtenIdx = g.writtenThrough ? phaseIds.indexOf(g.writtenThrough) : -1;
  const publishedStepIds = [...phases.filter((p) => phaseIds.indexOf(p.base ?? p.id) <= writtenIdx).flatMap((p) => p.steps), ...builds.flatMap((b) => [...b.steps, ...b.brackets.map((x) => x.id), ...b.goals.map((x) => x.id)])];
  const lockFile = path.join(dir, 'ids.lock.json');
  if (fs.existsSync(lockFile)) {
    const locked: string[] = JSON.parse(fs.readFileSync(lockFile, 'utf8')).steps ?? [];
    // Build brackets and goals are permanent too: progress is keyed on them.
    const buildIds = new Set(builds.flatMap((b) => [...b.brackets.map((x) => x.id), ...b.goals.map((x) => x.id)]));
    for (const id of locked) if (!steps[id] && !buildIds.has(id)) errors.push(`${P('ids.lock.json')}: published step "${id}" was removed or renamed — restore it and use deprecated= instead`);
  }

  // ---- search docs
  const search: SearchDoc[] = [];
  for (const p of phases) {
    const cp = compiledPhases.find((c) => c.id === p.id)!;
    for (const b of cp.blocks) {
      if (b.type !== 'step') continue;
      const s = steps[b.id];
      if (s.deprecated) continue;
      search.push({ type: 'step', id: s.id, title: s.title, text: stripHtml(searchHtml[b.id]), context: p.title, gate: p.id, when: s.when ?? p.when });
    }
  }
  for (const b of builds) for (const id of b.steps) {
    const s = steps[id];
    const p = phases.find((x) => x.id === s.phase);
    const when = [`build:${b.id}`, s.when, p?.when].filter(Boolean).map((w) => `(${w})`).join(' & ');
    if (!s.deprecated) search.push({ type: 'step', id, title: s.title, text: stripHtml(searchHtml[id]), context: p?.title ?? b.title, gate: s.phase, when });
  }
  for (const h of handbook) {
    const ch = compiledHb.find((c) => c.id === h.id)!;
    search.push({ type: 'hb', id: h.id, title: h.title, text: stripHtml(ch.html), context: 'Handbook', gate: h.firstSeen, when: h.when });
  }
  for (const def of g.databases ?? []) {
    const d = dbs.find((x) => x.id === def.id);
    for (const e of d?.entries ?? []) {
      const fields: string[] = def.searchFields ?? ['name'];
      search.push({
        type: 'db', id: `${def.id}/${e.id}`, title: e.name,
        text: fields.map((f) => stripHtml(String(e[f] ?? ''))).join(' · '),
        context: def.title, gate: e.firstSeen, when: e.when, gateWhen: variantGates(e),
      });
    }
  }

  // The app shows the last copy of the written-through phase file.
  const writtenThroughCopy = [...phases].reverse().find((p) => (p.base ?? p.id) === g.writtenThrough)?.id ?? g.writtenThrough ?? null;
  const manifest: GameManifest = {
    schemaVersion: 1,
    id: gameId, title: g.title, series: g.series, platform, edition: g.edition,
    status: g.status, demo: g.demo || undefined, writtenThrough: writtenThroughCopy, goal: g.goal,
    device: g.device, difficulty: g.difficulty, permadeath: g.permadeath,
    theme: g.theme ?? { family: 'default' }, variant: g.variant, cover,
    characters: g.characters ? Object.fromEntries(Object.entries({ passes, options, choices, builds }).filter(([, v]) => v.length)) : undefined,
    // odin/thor fields are deprecated research records: validated above, never shipped to the app.
    mods: mods.map(({ odinCompat, thorCompat, ...m }) => m), glossary: g.glossary ?? {},
    databases: g.databases ?? [], matchups: matchups.length ? matchups : undefined, phases, handbook, steps, coverage, media,
    builtAt: new Date().toISOString(),
  };
  // Repeated phases report the same problem once per copy.
  return { dir, manifest, phases: compiledPhases, builds: compiledBuilds, handbook: compiledHb, dbs, search, errors: [...new Set(errors)], warnings: [...new Set(warnings)], publishedStepIds };
}

/** Checks game.json matchups: each chart lists its types and only multipliers between them. */
function validateMatchups(raw: unknown, errors: string[], where: string): MatchupChart[] {
  if (raw === undefined) return [];
  if (!Array.isArray(raw)) { errors.push(`${where}: matchups must be a list`); return []; }
  for (const c of raw as MatchupChart[]) {
    const w = `${where}: matchup "${c?.id}"`;
    if (!c?.id || !ID_RE.test(c.id)) errors.push(`${w}: id must be kebab-case`);
    if (!c?.title) errors.push(`${w}: title required`);
    if (!Array.isArray(c?.types) || c.types.length < 2) { errors.push(`${w}: types must list at least two entries`); continue; }
    const ids = new Set(c.types.map((t) => t.id));
    for (const t of c.types) {
      if (!t.id || !t.name) errors.push(`${w}: every type needs id and name`);
      if (t.color && !/^#[0-9a-f]{6}$/i.test(t.color)) errors.push(`${w}: type ${t.id} color must be #rrggbb`);
    }
    if (c.maxDefenders !== undefined && !(Number.isInteger(c.maxDefenders) && c.maxDefenders >= 1)) errors.push(`${w}: maxDefenders must be a whole number of 1 or more`);
    for (const [a, row] of Object.entries(c.chart ?? {})) {
      if (!ids.has(a)) errors.push(`${w}: chart attacker "${a}" is not a listed type`);
      for (const [d, v] of Object.entries(row)) {
        if (!ids.has(d)) errors.push(`${w}: chart defender "${d}" is not a listed type`);
        if (typeof v !== 'number' || v < 0 || v === 1) errors.push(`${w}: ${a}>${d} must be a number other than 1 (leave neutral pairs out)`);
      }
    }
  }
  return raw as MatchupChart[];
}

function addStep(items: CoverageItem[], id: string, step: string) {
  const it = items.find((c) => c.id === id);
  if (it && !it.steps?.includes(step)) it.steps = [...(it.steps ?? []), step];
}

const SPOILER_RE = /<span class="spoiler"[^>]*>[\s\S]*?<\/span>/g;

/** Plain text from HTML. Spoiler contents are replaced so they never leak into titles or the search index. */
/**
 * A phase intro is 1–3 sentences (content-schema.md → Phases). Map layouts, threats and
 * objective details belong in steps: the player lands on the current step, not the intro.
 */
const INTRO_MAX_SENTENCES = 3;
const INTRO_MAX_WORDS = 80;
function checkIntro(nodes: RootContent[], where: string, out: string[]): void {
  // HTML comments (authoring notes) never reach the player.
  const intro = nodes.filter((n) => n.type !== 'html');
  if (!intro.length) return;
  if (intro.some((n) => n.type === 'list' || n.type === 'table' || n.type === 'heading')) {
    out.push(`${where}: phase intro must be 1–3 sentences with no lists, tables or headings; move details into steps`);
    return;
  }
  const text = intro.map((n) => toString(n)).join(' ').replace(/\s+/g, ' ').trim();
  const words = text ? text.split(' ').length : 0;
  const sentences = text.split(/[.!?](?:\s|$)/).filter((s) => s.trim()).length;
  if (sentences > INTRO_MAX_SENTENCES || words > INTRO_MAX_WORDS) {
    out.push(`${where}: phase intro is ${sentences} sentences / ${words} words (max ${INTRO_MAX_SENTENCES} / ${INTRO_MAX_WORDS}); move details into steps`);
  }
}

/** A `:::` line that reaches the page as text means a directive closed early (e.g. a 3-colon step holding a `:::variant`). */
function strayFences(node: any, where: string, errors: string[]): void {
  if (node.type === 'text' && /^:{3,}\s*$/m.test(node.value)) {
    errors.push(`${where}: a "${node.value.match(/^:{3,}/m)[0]}" fence shows as text; a step holding a :::variant/:::threats/:::plan needs a 4-colon fence`);
  }
  for (const c of node.children ?? []) strayFences(c, where, errors);
}

/** Per-mod firstSeen overrides from an entry's variants, for search gating. */
function variantGates(e: DbEntry): Record<string, string | undefined> | undefined {
  const out = Object.fromEntries(Object.entries(e.variants ?? {}).filter(([, v]) => 'firstSeen' in v).map(([w, v]) => [w, v.firstSeen as string | undefined]));
  return Object.keys(out).length ? out : undefined;
}

function stripHtml(html: string): string {
  return html.replace(SPOILER_RE, ' ••• ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
}

function listMd(dir: string): string[] {
  return fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3)) : [];
}

function syncList(listed: string[], files: string[], where: string, key: string, errors: string[]) {
  for (const id of listed) if (!files.includes(id)) errors.push(`${where}${id}.md: listed in game.json ${key} but file missing`);
  for (const f of files) if (!listed.includes(f)) errors.push(`${where}${f}.md: file exists but not listed in game.json ${key}`);
  if (new Set(listed).size !== listed.length) errors.push(`game.json ${key}: duplicate entries`);
}

// ---- theme validation (contrast)
export function validateThemes(): { errors: string[]; families: string[] } {
  const errors: string[] = [];
  const families: string[] = [];
  if (!fs.existsSync(THEMES_DIR)) return { errors: ['app/src/themes/families/ missing'], families };
  const TEXT = '#e8e6e3', TEXT_DIM = '#a9a7a4';
  for (const f of fs.readdirSync(THEMES_DIR).filter((x) => x.endsWith('.json'))) {
    const id = f.slice(0, -5);
    families.push(id);
    const t = JSON.parse(fs.readFileSync(path.join(THEMES_DIR, f), 'utf8'));
    const w = `app/src/themes/families/${f}`;
    for (const k of ['name', 'accent', 'accentAlt', 'surface', 'surfaceAlt']) if (!t[k]) errors.push(`${w}: missing ${k}`);
    if (t.ornament && t.ornament.length > 4096) errors.push(`${w}: ornament exceeds 4 KB`);
    for (const surf of ['surface', 'surfaceAlt']) {
      if (!t[surf]) continue;
      if (contrast(TEXT, t[surf]) < 4.5) errors.push(`${w}: text on ${surf} contrast < 4.5`);
      if (contrast(TEXT_DIM, t[surf]) < 4.5) errors.push(`${w}: dim text on ${surf} contrast < 4.5`);
      if (t.accent && contrast(t.accent, t[surf]) < 4.5) errors.push(`${w}: accent on ${surf} contrast ${contrast(t.accent, t[surf]).toFixed(2)} < 4.5`);
    }
  }
  return { errors, families };
}

export function contrast(a: string, b: string): number {
  const L = (hex: string) => {
    const n = hex.replace('#', '');
    const rgb = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  };
  const [x, y] = [L(a), L(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

export function checkAccentOverride(accent: string | undefined, family: string): string | null {
  if (!accent) return null;
  const t = JSON.parse(fs.readFileSync(path.join(THEMES_DIR, `${family}.json`), 'utf8'));
  for (const surf of [t.surface, t.surfaceAlt]) if (contrast(accent, surf) < 4.5) return `theme.accent ${accent} contrast on ${surf} < 4.5`;
  return null;
}
