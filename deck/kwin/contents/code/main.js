// Plasma 6. Never start a second window or pick an arbitrary browser tab.
let previous = null;

function isGuide(window) {
  return window.normalWindow && !window.deleted &&
    /^Game Guides(?: [-–—] (?:Google Chrome|Chromium))?$/.test(window.caption);
}

function toggleGuide() {
  const windows = workspace.windowList();
  const matches = windows.filter(isGuide);
  if (matches.length !== 1) {
    print('Game Guides needs exactly one guide window. Found ' + matches.length);
    return;
  }
  const guide = matches[0];
  if (workspace.activeWindow === guide) {
    guide.minimized = true;
    if (previous && windows.includes(previous) && !previous.minimized) workspace.activeWindow = previous;
    previous = null;
  } else {
    previous = workspace.activeWindow;
    guide.minimized = false;
    workspace.activeWindow = guide;
  }
}

registerShortcut('GameGuidesToggle', 'Game Guides: Show or hide', '', toggleGuide);
