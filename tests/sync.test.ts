import { test } from 'node:test';
import assert from 'node:assert/strict';
import { initial, reconcile, type Save } from '../app/src/lib/reconcile';

function done(s: Save, id: string) {
  s.game.steps[id] = { status: 'done', at: '2026-12-14' };
}
test('Deck offline edits merge with PC and keep the new PC position when Deck position is unchanged', () => {
  const base = initial('demo');
  done(base, '20');
  const deck = structuredClone(base), pc = structuredClone(base);
  done(deck, '40');
  done(pc, '60');
  deck.game.notes = 'boss';
  pc.game.notes = 'loot';
  pc.game.lastRoute = '/g/demo/p/60';
  pc.place = { path: pc.game.lastRoute, anchor: 'step-60', paragraph: 1 };
  const { save, conflicts } = reconcile(base, deck, pc);
  assert.deepEqual(conflicts, []);
  assert.deepEqual(Object.keys(save.game.steps), ['20','40','60']);
  assert.equal(save.place?.anchor, 'step-60');
  assert.match(save.game.notes, /loot.*boss/s);
  assert.deepEqual(reconcile(pc, save, save).save, save);
});
test('known deletions propagate while independent additions survive', () => {
  const base = initial('demo');
  base.game.pinned = ['a'];
  done(base, 'old');
  const deck = structuredClone(base), pc = structuredClone(base);
  delete deck.game.steps.old;
  deck.game.pinned = [];
  pc.game.pinned.push('b');
  done(pc, 'new');
  const result = reconcile(base, deck, pc);
  assert.deepEqual(result.save.game.pinned, ['b']);
  assert.deepEqual(Object.keys(result.save.game.steps), ['new']);
});
test('completion beats a simultaneous skip, ambiguous uncheck needs a decision', () => {
  const base = initial('demo'), deck = initial('demo'), pc = initial('demo');
  done(deck, 'a');
  pc.game.steps.a = { status: 'skipped', at: 'later' };
  assert.equal(reconcile(base, deck, pc).save.game.steps.a.status, 'done');
  assert.deepEqual(reconcile(deck, base, pc).conflicts, ['steps']);
});
test('divergent mod and reading choices require a decision', () => {
  const base = initial('demo'), deck = initial('demo'), pc = initial('demo');
  deck.game.activeMods = ['one'];
  pc.game.activeMods = ['two'];
  deck.game.lastRoute = 'deck';
  pc.game.lastRoute = 'pc';
  assert.equal(reconcile(base, deck, pc).conflicts.length, 2);
  const selected = reconcile(base, deck, pc, { position: 'cloud', mods: 'device' });
  assert.equal(selected.save.game.lastRoute, 'pc');
  assert.deepEqual(selected.save.game.activeMods, ['one']);
});
test('reset blocks stale edits, concurrent offline reset requires confirmation', () => {
  const base = initial('demo'), deck = initial('demo'), pc = initial('demo');
  done(deck, 'a');
  pc.epoch = 'reset';
  assert.deepEqual(reconcile(base, deck, pc).save, pc);
  assert.deepEqual(reconcile(base, pc, deck).conflicts, ['reset']);
});
