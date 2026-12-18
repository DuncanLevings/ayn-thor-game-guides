// Regression checks for completion accounting, mod visibility and spoiler-safe task review.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { GameManifest, StepMeta } from '../app/src/content-types.ts';
import type { GameProgress } from '../app/src/lib/store.ts';
import { coverageStatus, coverageStats, gameStats, progressTasks, filterProgressTasks, phaseOpen } from '../app/src/lib/content.ts';
import { evalWhen, parseWhen, specializePass, whenToString } from '../app/src/lib/when.ts';
import { buildPhases, orderPhases } from '../app/src/lib/build-route.ts';
import { accountDone, characterTerms, emptyProgress, newCharacter } from '../app/src/lib/store.ts';
import { routeFor } from '../app/src/lib/route.ts';
import { catchUp, currentBracket, goalOverdue } from '../app/src/lib/build-plan.ts';
import type { BuildMeta } from '../app/src/content-types.ts';

const emptyBuild: BuildMeta = { id: 'b', title: 'B', sources: [], order: [], picks: {}, skip: [], steps: [], stages: [], brackets: [], goals: [], gear: [] };
const done = { status: 'done' as const, at: '' };

function fixture() {
  const steps: StepMeta[] = [
    { id: 'start', phase: 'p0', title: 'Start', kind: 'story', priority: 'required', missable: 'Before leaving' },
    { id: 'mod', phase: 'p0', title: 'Mod', kind: 'unlock', priority: 'optional', when: 'mod:extra' },
    { id: 'old', phase: 'p0', title: 'Old', kind: 'info', priority: 'optional', deprecated: 'Replaced' },
    { id: 'next', phase: 'p1', title: 'Next', kind: 'story', priority: 'required' },
    { id: 'future', phase: 'p2', title: 'Future secret', kind: 'boss', priority: 'required' },
    { id: 'hidden', phase: 'p3', title: 'Hidden phase', kind: 'unlock', priority: 'optional' },
  ];
  const m: GameManifest = {
    schemaVersion: 1, id: 'test', title: 'Test', series: 'test', platform: 'pc', edition: 'test', status: 'in-progress', writtenThrough: 'p3', goal: 'full-100', theme: { family: 'default' }, mods: [], glossary: {}, databases: [], handbook: [], media: [], builtAt: '',
    phases: ['p0', 'p1', 'p2', 'p3'].map((id) => ({ id, title: id, spoilerTitle: id, steps: steps.filter((s) => s.phase === id).map((s) => s.id), ...(id === 'p3' ? { when: 'mod:extra' } : {}) })),
    steps: Object.fromEntries(steps.map((s) => [s.id, s])),
    coverage: { achievements: [{ id: 'goal', name: 'Goal', steps: ['start', 'mod', 'old'] }], collectibles: [] },
  };
  const prog: GameProgress = { progressSchemaVersion: 1, gameId: 'test', activeMods: [], modsChosen: true, steps: {}, revealedSpoilers: [], reachedPhases: [], pinned: [], lastRoute: '', notes: '', options: [], picks: {}, goals: {}, accountSteps: {}, terms: [] };
  return { m, prog, item: m.coverage.achievements[0] };
}

test('skipping handles the route but never earns completion or a goal', () => {
  const { m, prog, item } = fixture();
  prog.steps.start = { status: 'skipped', at: '' };
  assert.equal(coverageStatus(m, prog, item), 'skipped');
  assert.equal(coverageStats(m, prog).achievements.got, 0);
  assert.equal(gameStats(m, prog).done, 0);
  assert.equal(gameStats(m, prog).skipped, 1);
});

test('saved-for-later goals stay deferred and unfinished', () => {
  const { m, prog, item } = fixture();
  prog.steps.start = { status: 'later', at: '' };
  assert.equal(coverageStatus(m, prog, item), 'later');
  assert.equal(filterProgressTasks(progressTasks(m, prog), prog, 'unfinished').some((s) => s.id === 'start'), true);
});

test('completion considers applicable tasks and changes with active mods', () => {
  const { m, prog, item } = fixture();
  prog.steps.start = { status: 'done', at: '' };
  assert.equal(coverageStatus(m, prog, item), 'done');
  assert.equal(coverageStats(m, prog).achievements.got, 1);
  prog.activeMods = prog.terms = ['extra'];
  assert.equal(coverageStatus(m, prog, item), 'unfinished');
  prog.steps.mod = { status: 'done', at: '' };
  assert.equal(coverageStatus(m, prog, item), 'done');
});

test('unmapped or entirely hidden goals cannot be earned vacuously', () => {
  const { m, prog } = fixture();
  assert.equal(coverageStatus(m, prog, { id: 'unmapped', name: 'Unmapped' }), 'unfinished');
  assert.equal(coverageStatus(m, prog, { id: 'hidden', name: 'Hidden', steps: ['mod', 'old'] }), 'unfinished');
});

test('task review hides future phases, deprecated steps and inactive mods', () => {
  const { m, prog } = fixture();
  assert.deepEqual(progressTasks(m, prog).map((s) => s.id), ['start', 'next']);
  prog.reachedPhases = ['p2'];
  assert.deepEqual(progressTasks(m, prog).map((s) => s.id), ['start', 'next', 'future']);
});

test('skipped missables remain actionable, completed missables leave attention', () => {
  const { m, prog } = fixture();
  prog.steps.start = { status: 'skipped', at: '' };
  assert.deepEqual(filterProgressTasks(progressTasks(m, prog), prog, 'missables').map((s) => s.id), ['start']);
  prog.steps.start = { status: 'done', at: '' };
  assert.equal(filterProgressTasks(progressTasks(m, prog), prog, 'attention').length, 0);
  assert.deepEqual(filterProgressTasks(progressTasks(m, prog), prog, 'completed').map((s) => s.id), ['start']);
});

test('opensAfter opens a later phase early once its step is settled', () => {
  const { m, prog } = fixture();
  m.phases[3] = { ...m.phases[3], opensAfter: 'start' };
  assert.equal(phaseOpen(m, prog, 'p2'), false);
  assert.equal(phaseOpen(m, prog, 'p3'), false);
  prog.steps.start = { status: 'done', at: '' };
  assert.equal(phaseOpen(m, prog, 'p2'), false, 'ordinary phases still wait their turn');
  assert.equal(phaseOpen(m, prog, 'p3'), true);
});

test('pass: terms resolve per pass and leave the mod part', () => {
  const spec = (w: string, pass: string) => { const r = specializePass(parseWhen(w), pass); return typeof r === 'boolean' ? r : whenToString(r); };
  assert.equal(spec('pass:hard', 'hard'), true);
  assert.equal(spec('pass:hard', 'normal'), false);
  assert.equal(spec('!pass:hard', 'normal'), true);
  assert.equal(spec('pass:hard & mod:x', 'hard'), 'mod:x');
  assert.equal(spec('pass:hard & mod:x', 'normal'), false);
  assert.equal(spec('pass:hard | mod:x', 'normal'), 'mod:x');
  assert.equal(spec('!(pass:hard & vanilla)', 'hard'), '!vanilla');
});

test('per-pass picks get the pass; character terms evaluate', () => {
  const spec = (w: string) => { const r = specializePass(parseWhen(w), 'hard', new Set(['left'])); return typeof r === 'boolean' ? r : whenToString(r); };
  assert.equal(spec('pick:left'), 'pick:left@hard');
  assert.equal(spec('pick:smith'), 'pick:smith');
  const terms = characterTerms(['extra'], { build: 'b', options: ['fast'], picks: { 'path@hard': 'left', patron: 'smith' } });
  assert.deepEqual(terms, ['extra', 'build:b', 'opt:fast', 'pick:left@hard', 'pick:smith']);
  assert.equal(evalWhen('mod:extra & build:b & opt:fast', terms), true);
  assert.equal(evalWhen('pick:left@hard & pick:smith', terms), true);
  assert.equal(evalWhen('pick:left@normal', terms), false);
  assert.equal(evalWhen('vanilla', terms), false);
  assert.equal(evalWhen('vanilla', ['build:b']), true, 'character terms are not mods');
});

test('a build moves phases as one run and inserts its steps at their anchors', () => {
  const { m } = fixture();
  assert.deepEqual(orderPhases(m.phases, ['p0', 'p2', 'p1']).map((p) => p.id), ['p0', 'p2', 'p1', 'p3']);
  assert.deepEqual(orderPhases(m.phases, ['p3', 'p1']).map((p) => p.id), ['p0', 'p3', 'p1', 'p2']);
  const add = (id: string, at: { after?: string; before?: string }, phase: string) => { m.steps[id] = { id, phase, title: id, kind: 'grind', priority: 'optional', build: 'b', ...at }; };
  add('b-1', { after: 'start' }, 'p0');
  add('b-2', { after: 'start' }, 'p0');
  add('b-3', { before: 'next' }, 'p1');
  add('b-4', { before: 'p2' }, 'p2');
  add('b-5', { after: 'p2' }, 'p2');
  const build: BuildMeta = { ...emptyBuild, steps: ['b-1', 'b-2', 'b-3', 'b-4', 'b-5'] };
  const routed = buildPhases(m.phases, m.steps, build);
  assert.deepEqual(routed[0].steps, ['start', 'b-1', 'b-2', 'mod', 'old'], 'several steps on one anchor keep file order');
  assert.deepEqual(routed[1].steps, ['b-3', 'next']);
  assert.deepEqual(routed[2].steps, ['b-4', 'future', 'b-5']);
  assert.equal(m.phases[0].steps.length, 3, 'the shared manifest is untouched');
});

test('routeFor applies the build and lets the player override its picks', () => {
  const { m, prog } = fixture();
  m.steps['b-1'] = { id: 'b-1', phase: 'p1', title: 'B', kind: 'prep', priority: 'optional', build: 'b', before: 'next' };
  m.characters = { builds: [{ ...emptyBuild, order: ['p2', 'p1'], picks: { patron: 'smith' }, steps: ['b-1'] }] };
  const plain = routeFor(m, prog);
  assert.equal(plain.m, m, 'no build: the shared route');
  const withBuild = { ...prog, build: 'b', terms: ['build:b'] };
  const r = routeFor(m, withBuild);
  assert.deepEqual(r.m.phases.map((p) => p.id), ['p0', 'p2', 'p1', 'p3']);
  assert.deepEqual(r.m.phases[2].steps, ['b-1', 'next']);
  assert.ok(r.prog.terms.includes('pick:smith'), "the build's pick applies until the player picks");
  assert.equal(routeFor(r.m, withBuild).m, r.m, 'routing a routed manifest changes nothing');
  const own = routeFor(m, { ...withBuild, picks: { patron: 'mage' } });
  assert.ok(own.prog.terms.includes('pick:mage') && !own.prog.terms.includes('pick:smith'));
});

test('the current bracket waits for a stage that starts at a goal', () => {
  const { prog } = fixture();
  const build: BuildMeta = {
    ...emptyBuild,
    stages: [{ id: 'lv', title: 'Levelling', from: 'level 1' }, { id: 'end', title: 'Final', from: 'goal:g' }],
    brackets: [{ id: 'b-1', stage: 'lv', levels: '1–10' }, { id: 'b-2', stage: 'end', levels: '50+' }],
    goals: [{ id: 'g', kind: 'item', target: 'Sword' }],
  };
  assert.equal(currentBracket(build, prog)?.id, 'b-1');
  prog.steps['b-1'] = done;
  assert.equal(currentBracket(build, prog), undefined, 'the final stage has not started');
  prog.goals.g = done;
  assert.equal(currentBracket(build, prog)?.id, 'b-2');
});

test('a goal is overdue once the route passes its point; catch-up lists build steps left behind', () => {
  const { m, prog } = fixture();
  m.steps['b-1'] = { id: 'b-1', phase: 'p0', title: 'B', kind: 'prep', priority: 'optional', build: 'b', after: 'start' };
  m.phases[0] = { ...m.phases[0], steps: ['start', 'b-1', 'mod', 'old'] };
  const goal = { id: 'g', kind: 'rep' as const, target: 'Friendly', by: 'p0' };
  const build = { ...emptyBuild, steps: ['b-1'], goals: [goal] };
  assert.equal(goalOverdue(m, prog, goal), false);
  assert.deepEqual(catchUp(m, prog, build), []);
  prog.steps.next = done; // the player is past phase p0
  assert.equal(goalOverdue(m, prog, goal), true);
  assert.deepEqual(catchUp(m, prog, build).map((s) => s.id), ['b-1']);
  prog.goals.g = done;
  assert.equal(goalOverdue(m, prog, goal), false);
});

test('account-scope goals count any character, including removed ones; character goals count the active one', () => {
  const { m, prog } = fixture();
  const shared = { id: 'boss-all', name: 'Boss', scope: 'account' as const, steps: ['next'] };
  const own = { id: 'boss-me', name: 'Boss (me)', steps: ['next'] };
  m.characters = {};
  m.coverage.achievements = [shared, own];
  const game = emptyProgress('test');
  game.characters.alt = { ...newCharacter('alt', 'Alt', ''), steps: { next: { status: 'done', at: '2026-01-02' } } };
  game.account.steps = { future: { status: 'done', at: '2026-01-01' } };
  prog.accountSteps = accountDone(game);
  assert.deepEqual(Object.keys(prog.accountSteps).sort(), ['future', 'next']);
  assert.equal(coverageStatus(m, prog, shared), 'done', 'another character earned it');
  assert.equal(coverageStatus(m, prog, own), 'unfinished', 'per character');
  const stats = coverageStats(m, prog);
  assert.deepEqual([stats.account, stats.character], [{ total: 1, got: 1 }, { total: 1, got: 0 }]);
});
