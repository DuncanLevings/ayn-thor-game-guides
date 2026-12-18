// Simulate focus decisions without Steam or a compositor. Timing still requires hardware.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { nextTarget, switchTargets } from '../deck/decky/src/windows.ts';

function desktop() {
  const game = { caption: 'Game', normalWindow: true };
  const guide = { caption: 'Game Guides – Google Chrome', normalWindow: true, minimized: true };
  const windows = [game, guide];
  const workspace = { activeWindow: game, windowList: () => windows };
  let toggle;
  runInNewContext(readFileSync('deck/kwin/contents/code/main.js', 'utf8'), {
    workspace, print() {}, registerShortcut(_id, _label, _binding, handler) { toggle = handler; },
  });
  return { workspace, windows, game, guide, toggle };
}

test('Plasma restores and minimizes the same window and returns focus', () => {
  const { workspace, game, guide, toggle } = desktop();
  for (let i = 0; i < 20; i++) {
    toggle();
    assert.equal(workspace.activeWindow, guide);
    assert.equal(guide.minimized, false);
    toggle();
    assert.equal(workspace.activeWindow, game);
    assert.equal(guide.minimized, true);
  }
});

test('Plasma ignores absent or ambiguous guides and never raises a closed game', () => {
  const { workspace, windows, game, guide, toggle } = desktop();
  windows.push({ caption: 'Game Guides', normalWindow: true });
  toggle();
  assert.equal(workspace.activeWindow, game);
  windows.pop();
  guide.caption = 'Unrelated tab';
  toggle();
  assert.equal(workspace.activeWindow, game);
  guide.caption = 'Game Guides';
  toggle();
  windows.shift();
  toggle();
  assert.notEqual(workspace.activeWindow, game);
});

test('Quick Access filters unknown IDs, deduplicates windows and detects duplicate shortcuts', () => {
  const lookup = id => id === 3 ? null : { appid: id, display_name: id === 1 ? 'Game' : 'Game Guides' };
  const targets = switchTargets([0, 1, 2, 2, 3], lookup);
  assert.deepEqual(targets.games.map(app => app.appid), [1]);
  assert.deepEqual(targets.guides.map(app => app.appid), [2]);
  assert.equal(switchTargets([2, 4], lookup).guides.length, 2);
  assert.equal(switchTargets([], lookup).guides.length, 0);
});

test('R4 shows the guide from a game and returns to that game', () => {
  const app = (appid, display_name) => ({ appid, display_name });
  const targets = { guides: [app(9, 'Game Guides')], games: [app(1, 'One'), app(2, 'Two')] };
  assert.deepEqual(nextTarget(targets, 2, 0), { target: 9, remember: true });
  assert.deepEqual(nextTarget(targets, 9, 2), { target: 2, remember: false });
  assert.equal(typeof nextTarget(targets, 9, 0), 'string');
  assert.deepEqual(nextTarget({ ...targets, games: [app(1, 'One')] }, 9, 0), { target: 1, remember: false });
  assert.equal(typeof nextTarget({ guides: [], games: targets.games }, 1, 0), 'string');
  assert.equal(typeof nextTarget({ guides: [app(9, 'Game Guides'), app(8, 'Game Guides')], games: [] }, 1, 0), 'string');
});
