// Simulate focus decisions without Steam or a compositor. Timing still requires hardware.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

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

