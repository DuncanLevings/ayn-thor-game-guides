// Steam Deck controller (Gamepad API, standard mapping) and arrow keys for the route.
// D-pad or left stick moves between steps, reading through long open steps first.
// A ticks the selected step, X opens or closes it, L1/R1 page, B closes a sheet.
// Keyboard equivalents: arrows, Enter, Space, Page Up/Down (native), Escape (Sheets).
import { closeSheet, sheet } from './ui';

type Action = 'prev' | 'next' | 'tick' | 'open' | 'pageUp' | 'pageDown' | 'back';

// Standard-mapping button indexes.
const BUTTONS: [number, Action][] = [[0, 'tick'], [1, 'back'], [2, 'open'], [4, 'pageUp'], [5, 'pageDown'], [12, 'prev'], [13, 'next']];
const REPEATS = new Set<Action>(['prev', 'next', 'pageUp', 'pageDown']);
const STICK = 0.6;
const REPEAT_DELAY = 350;
const REPEAT_EVERY = 120;
// A data attribute, because Preact rewrites the class list when a step re-renders.
const SELECTED = 'data-selected';
// Shown once the phase is complete; the selection moves to it after the last step.
const NEXT_PHASE = '.next-phase';

let selected: HTMLElement | null = null;

function steps() {
  // Steps in a collapsed area stay in the page but take no space.
  return [...document.querySelectorAll<HTMLElement>('.step')].filter(el => el.getClientRects().length);
}

const nextPhase = () => document.querySelector<HTMLElement>(NEXT_PHASE);
const isNextPhase = (el: HTMLElement | null) => !!el?.matches(NEXT_PHASE);

function select(el: HTMLElement) {
  selected?.removeAttribute(SELECTED);
  selected = el;
  el.setAttribute(SELECTED, '');
  (isNextPhase(el) ? el : el.querySelector<HTMLElement>('.step-title-area'))?.focus({ preventScroll: true });
  el.scrollIntoView({ block: 'nearest' });
}

function clearSelection() {
  selected?.removeAttribute(SELECTED);
  selected = null;
}

/** The selected step if it is still on screen, else the first step in view. */
function current(list: HTMLElement[]) {
  if (selected && list.includes(selected)) return selected;
  return list.find(el => el.getBoundingClientRect().bottom > innerHeight * 0.2) ?? list[0];
}

function page(dir: 1 | -1) {
  scrollBy({ top: dir * innerHeight * 0.8 });
}

function move(dir: 1 | -1) {
  const list = steps();
  if (!list.length) return scrollBy({ top: dir * innerHeight * 0.3 });
  // From the next-phase button, Up goes back to the last step.
  if (isNextPhase(selected) && selected!.isConnected) return dir < 0 ? select(list[list.length - 1]) : undefined;
  const at = current(list);
  if (at !== selected) return select(at);
  // Read through a long open step before jumping past it.
  const rect = at.getBoundingClientRect();
  const top = parseFloat(getComputedStyle(at).scrollMarginTop) || 0; // clears the sticky bars
  if (dir > 0 ? rect.bottom > innerHeight - 8 : rect.top < top - 8) return scrollBy({ top: dir * innerHeight * 0.4 });
  const next = list[list.indexOf(at) + dir] ?? (dir > 0 ? nextPhase() : null);
  if (next) select(next);
  else scrollBy({ top: dir * innerHeight * 0.4 }); // reach the page's header or footer
}

function run(action: Action) {
  if (sheet.value) {
    if (action === 'back') closeSheet();
    return;
  }
  if (action === 'pageUp' || action === 'pageDown') return page(action === 'pageUp' ? -1 : 1);
  if (action === 'prev' || action === 'next') return move(action === 'prev' ? -1 : 1);
  if (action === 'back') return;
  if (isNextPhase(selected) && selected!.isConnected) {
    if (action === 'tick') selected!.click();
    return;
  }
  const list = steps();
  if (!list.length) return;
  const at = current(list);
  if (at !== selected) select(at);
  if (action === 'tick') tick(at);
  // The title area opens on Enter, the same path as a keyboard user.
  else at.querySelector('.step-title-area')?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
}

/** Ticking opens the next unfinished step, so the selection follows it; after the phase's last
 * step it moves to the Continue button. An untick stays put. */
function tick(at: HTMLElement) {
  const wasDone = at.classList.contains('is-done');
  at.querySelector<HTMLElement>('.check')?.click();
  if (wasDone) return;
  // Wait for the re-render: the finished step closes, the next one opens, a finished area may fold.
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const following = steps().filter(el => at.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING);
    const next = following.find(el => el.classList.contains('is-open')) ?? following.find(el => !el.classList.contains('is-done'));
    if (next) select(next);
    else selectContinue(performance.now() + CONTINUE_WAIT);
  }));
}

// The phase is complete: Continue is the next thing to press. It renders a little after the tick.
const CONTINUE_WAIT = 600;
function selectContinue(until: number) {
  const button = nextPhase();
  if (button) select(button);
  else if (performance.now() < until && selected?.isConnected) requestAnimationFrame(() => selectContinue(until));
}

const held = new Map<Action, number>();

function poll(now: number) {
  const pad = navigator.getGamepads().find(p => p?.mapping === 'standard');
  if (!pad) return;
  const down = new Set<Action>();
  for (const [i, action] of BUTTONS) if (pad.buttons[i]?.pressed) down.add(action);
  const y = pad.axes[1] ?? 0;
  if (y < -STICK) down.add('prev');
  if (y > STICK) down.add('next');
  for (const action of held.keys()) if (!down.has(action)) held.delete(action);
  for (const action of down) {
    const due = held.get(action);
    if (due === undefined) {
      held.set(action, now + REPEAT_DELAY);
      run(action);
    } else if (REPEATS.has(action) && now >= due) {
      held.set(action, now + REPEAT_EVERY);
      run(action);
    }
  }
}

let polling = false;

function loop(now: number) {
  if (!navigator.getGamepads().some(Boolean)) {
    polling = false;
    held.clear();
    return;
  }
  // Only the window in front reads the pad, so input meant for the game is ignored.
  if (document.hasFocus()) poll(now);
  else held.clear();
  requestAnimationFrame(loop);
}

function startPolling() {
  if (polling) return;
  polling = true;
  requestAnimationFrame(loop);
}

function isTyping(target: EventTarget | null) {
  return target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
}

export function watchController() {
  if (!('getGamepads' in navigator)) return;
  addEventListener('gamepadconnected', startPolling);
  if (navigator.getGamepads().some(Boolean)) startPolling();
  addEventListener('pointerdown', clearSelection, { passive: true });
  // Keys for a Steam Input layout that sends keyboard presses, so nothing depends on Chrome
  // seeing the controller. Capture phase, so Enter ticks instead of the title area opening.
  addEventListener('keydown', (e) => {
    const action = KEYS[e.key];
    // Untrusted events include the Enter that run('open') sends to the title area.
    if (!action || !e.isTrusted || e.altKey || e.ctrlKey || e.metaKey) return;
    if (sheet.value || isTyping(e.target) || !steps().length) return;
    // Enter and Space act on a selection only while focus sits in it; otherwise they keep their usual meaning.
    if ((action === 'tick' || action === 'open') && !(selected?.isConnected && selected.contains(document.activeElement))) return;
    e.preventDefault();
    e.stopPropagation();
    run(action);
  }, true);
}

const KEYS: Record<string, Action> = { ArrowUp: 'prev', ArrowDown: 'next', Enter: 'tick', ' ': 'open' };

/** For Settings → Device info: the controllers Chrome can read, if any. */
export function gamepadNames() {
  if (!('getGamepads' in navigator)) return [];
  return navigator.getGamepads().filter(p => p !== null).map(p => `${p.id} (${p.mapping || 'no standard mapping'})`);
}
