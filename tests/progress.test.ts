// Regression checks for completion accounting, mod visibility and spoiler-safe task review.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { GameManifest, StepMeta } from '../app/src/content-types.ts';
import type { GameProgress } from '../app/src/lib/store.ts';
import { coverageStatus, coverageStats, gameStats, progressTasks, filterProgressTasks, phaseOpen } from '../app/src/lib/content.ts';
import { parseWhen, specializePass, whenToString } from '../app/src/lib/when.ts';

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
  const prog: GameProgress = { progressSchemaVersion: 1, gameId: 'test', activeMods: [], modsChosen: true, steps: {}, revealedSpoilers: [], reachedPhases: [], pinned: [], lastRoute: '', notes: '' };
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
  prog.activeMods = ['extra'];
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
