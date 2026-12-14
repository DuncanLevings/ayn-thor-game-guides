// Offline checks and short, in-memory lifecycle measurements. Never transmit device data.
import { signal } from '@preact/signals';

export const offlineFiles = signal(import.meta.env.DEV ? 'Preview build · offline cache disabled' : 'Waiting for installation');
export const lifecycle = signal<string[]>([]);
export const returns = signal<number[]>([]);
let checkId = 0;

export function checkOfflineFiles() {
  if (import.meta.env.DEV) return;
  const id = ++checkId;
  const worker = navigator.serviceWorker?.controller;
  if (!worker) {
    offlineFiles.value = 'No active worker controlling this page. Reopen online after installation.';
    return;
  }
  offlineFiles.value = 'Checking downloaded files…';
  const { port1, port2 } = new MessageChannel();
  const timer = setTimeout(() => finish('Check timed out. Check for an update and reopen.'), 10000);
  function finish(message: string) {
    clearTimeout(timer);
    port1.close();
    if (id === checkId) offlineFiles.value = message;
  }
  port1.onmessage = ({ data }) => {
    if (!data?.total) finish('Could not read offline files.');
    else if (data.missing) finish(data.missing + ' of ' + data.total + ' files missing. Reconnect and check for updates.');
    else finish('Ready offline · ' + data.total + ' files checked, including maps');
  };
  try { worker.postMessage({ type: 'CHECK_FILES' }, [port2]); }
  catch { finish('Worker unavailable. Reopen the guide online.'); }
}

export function registrationFailed() {
  offlineFiles.value = 'Offline installation failed. Reopen online and check free space.';
}

export function watchInstallation(_url: string, registration?: ServiceWorkerRegistration) {
  if (!registration) return registrationFailed();
  if (navigator.serviceWorker.controller) checkOfflineFiles();
  const worker = registration.installing;
  worker?.addEventListener('statechange', () => {
    if (worker.state === 'redundant' && !registration.active) registrationFailed();
  });
  watchForUpdates(registration);
}

// Hash routing never reloads the page, so the browser alone would only look for a new
// deploy when the guide is reopened. Check on return to the guide, at most every 10 minutes.
const UPDATE_GAP_MS = 10 * 60 * 1000;
function watchForUpdates(registration: ServiceWorkerRegistration) {
  let lastCheck = Date.now();
  const check = () => {
    if (document.hidden || !navigator.onLine || registration.installing) return;
    if (Date.now() - lastCheck < UPDATE_GAP_MS) return;
    lastCheck = Date.now();
    registration.update().catch(() => {});
  };
  document.addEventListener('visibilitychange', check);
  window.addEventListener('focus', check);
  setInterval(check, UPDATE_GAP_MS);
}

navigator.serviceWorker?.addEventListener('controllerchange', checkOfflineFiles);

function record(event: string) {
  lifecycle.value = [new Date().toLocaleTimeString() + ' · ' + event, ...lifecycle.peek()].slice(0, 8);
}

let away = false;
function leave(event: string) {
  away = true;
  record(event);
}
function resume(event: string) {
  record(event);
  if (!away || document.hidden) return;
  away = false;
  const start = performance.now();
  requestAnimationFrame(() => {
    if (away || document.hidden) return;
    returns.value = [Math.round(performance.now() - start), ...returns.peek()].slice(0, 20);
  });
}

record('Opened');
window.addEventListener('blur', () => leave('Lost focus'));
window.addEventListener('focus', () => resume('Focused'));
document.addEventListener('visibilitychange', () => document.hidden ? leave('Hidden') : resume('Visible'));
window.addEventListener('pageshow', event => { if (event.persisted) resume('History restored'); });
window.addEventListener('pagehide', () => leave('Page hidden'));
