import { test } from 'node:test';
import assert from 'node:assert/strict';
import { initial, reconcile, sameProgress, type Save } from '../app/src/lib/reconcile';
import { activeCharacter, migrate, newCharacter, viewOf, type GameProgress } from '../app/src/lib/store';

const char = (s: Save) => activeCharacter(s.game);
function done(s: Save, id: string) {
  char(s).steps[id] = { status: 'done', at: '2026-12-14' };
}
function addCharacter(s: Save, id: string) {
  s.game.characters[id] = newCharacter(id, id, '2026-12-18');
}

test('Deck offline edits merge with PC and keep the new PC position when Deck position is unchanged', () => {
  const base = initial('demo');
  done(base, '20');
  const deck = structuredClone(base), pc = structuredClone(base);
  done(deck, '40');
  done(pc, '60');
  deck.game.notes = 'boss';
  pc.game.notes = 'loot';
  char(pc).lastRoute = '/g/demo/p/60';
  pc.place = { path: char(pc).lastRoute, anchor: 'step-60', paragraph: 1 };
  const { save, conflicts } = reconcile(base, deck, pc);
  assert.deepEqual(conflicts, []);
  assert.deepEqual(Object.keys(char(save).steps), ['20','40','60']);
  assert.equal(save.place?.anchor, 'step-60');
  assert.match(save.game.notes, /loot.*boss/s);
  assert.deepEqual(reconcile(pc, save, save).save, save);
});
test('known deletions propagate while independent additions survive', () => {
  const base = initial('demo');
  base.game.pinned = ['a'];
  done(base, 'old');
  const deck = structuredClone(base), pc = structuredClone(base);
  delete char(deck).steps.old;
  deck.game.pinned = [];
  pc.game.pinned.push('b');
  done(pc, 'new');
  const result = reconcile(base, deck, pc);
  assert.deepEqual(result.save.game.pinned, ['b']);
  assert.deepEqual(Object.keys(char(result.save).steps), ['new']);
});
test('completion beats a simultaneous skip, ambiguous uncheck needs a decision', () => {
  const base = initial('demo'), deck = initial('demo'), pc = initial('demo');
  done(deck, 'a');
  char(pc).steps.a = { status: 'skipped', at: 'later' };
  assert.equal(char(reconcile(base, deck, pc).save).steps.a.status, 'done');
  assert.deepEqual(reconcile(deck, base, pc).conflicts, ['steps']);
});
test('divergent mod and reading choices require a decision', () => {
  const base = initial('demo'), deck = initial('demo'), pc = initial('demo');
  deck.game.activeMods = ['one'];
  pc.game.activeMods = ['two'];
  char(deck).lastRoute = 'deck';
  char(pc).lastRoute = 'pc';
  assert.equal(reconcile(base, deck, pc).conflicts.length, 2);
  const selected = reconcile(base, deck, pc, { position: 'cloud', mods: 'device' });
  assert.equal(char(selected.save).lastRoute, 'pc');
  assert.deepEqual(selected.save.game.activeMods, ['one']);
});
test('reset blocks stale edits, concurrent offline reset requires confirmation', () => {
  const base = initial('demo'), deck = initial('demo'), pc = initial('demo');
  done(deck, 'a');
  pc.epoch = 'reset';
  assert.deepEqual(reconcile(base, deck, pc).save, pc);
  assert.deepEqual(reconcile(base, pc, deck).conflicts, ['reset']);
});

test('v1 records migrate into one character without losing progress', () => {
  const v1 = {
    progressSchemaVersion: 1, gameId: 'demo', activeMods: ['x'], modsChosen: true, steps: { a: { status: 'done', at: '1' } },
    revealedSpoilers: ['s'], reachedPhases: ['p1'], pinned: [], lastRoute: '/g/demo/p/p1', notes: 'hi',
  } as const;
  const game = migrate(structuredClone(v1) as unknown as GameProgress);
  assert.equal(game.progressSchemaVersion, 2);
  assert.deepEqual(Object.keys(game.characters), ['main']);
  const view = viewOf(game);
  for (const k of ['activeMods', 'steps', 'revealedSpoilers', 'reachedPhases', 'lastRoute', 'notes'] as const) {
    assert.deepEqual(view[k], v1[k]);
  }
  assert.deepEqual(migrate(game), game);
  assert.deepEqual(migrate(structuredClone(v1) as unknown as GameProgress), game);
});
test('characters made on different devices both survive, each with its own steps', () => {
  const base = initial('demo');
  const deck = structuredClone(base), pc = structuredClone(base);
  addCharacter(deck, 'deck-alt');
  deck.game.characters['deck-alt'].steps.a = { status: 'done', at: '1' };
  addCharacter(pc, 'pc-alt');
  done(pc, 'b');
  const { save, conflicts } = reconcile(base, deck, pc);
  assert.deepEqual(conflicts, []);
  assert.deepEqual(Object.keys(save.game.characters).sort(), ['deck-alt', 'main', 'pc-alt']);
  assert.deepEqual(Object.keys(save.game.characters['deck-alt'].steps), ['a']);
  assert.deepEqual(Object.keys(save.game.characters.main.steps), ['b']);
});
test('a removed character stays removed after a merge with an older copy', () => {
  const base = initial('demo');
  addCharacter(base, 'alt');
  const deck = structuredClone(base), pc = structuredClone(base);
  delete deck.game.characters.alt;
  deck.game.removedCharacters = ['alt'];
  pc.game.characters.alt.steps.a = { status: 'done', at: '1' };
  const { save } = reconcile(base, deck, pc);
  assert.equal(save.game.characters.alt, undefined);
  assert.equal(reconcile(base, pc, deck).save.game.characters.alt, undefined);
});
test('switching character is part of the resume position', () => {
  const base = initial('demo');
  addCharacter(base, 'alt');
  const deck = structuredClone(base), pc = structuredClone(base);
  pc.game.activeCharacter = 'alt';
  pc.game.characters.alt.lastRoute = '/g/demo/p/p2';
  const { save, conflicts } = reconcile(base, deck, pc);
  assert.deepEqual(conflicts, []);
  assert.equal(save.game.activeCharacter, 'alt');
  assert.equal(char(save).lastRoute, '/g/demo/p/p2');
});
test('only reading positions changed counts as the same progress', () => {
  const a = initial('demo'), b = initial('demo');
  char(b).lastRoute = '/g/demo/p/p1';
  assert.equal(sameProgress(a.game, b.game), true);
  done(b, 'x');
  assert.equal(sameProgress(a.game, b.game), false);
});
test('progressive reveal covers phases reached by any character', () => {
  const s = initial('demo');
  addCharacter(s, 'alt');
  s.game.characters.alt.reachedPhases = ['p3'];
  char(s).reachedPhases = ['p1'];
  assert.deepEqual(viewOf(s.game).reachedPhases.sort(), ['p1', 'p3']);
});
