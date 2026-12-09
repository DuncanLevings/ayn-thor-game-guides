// Global UI state: toasts, bottom sheets, haptics.
import { signal } from '@preact/signals';
import { settings } from './store';

export interface Toast { id: number; msg: string; actionLabel?: string; action?: () => void }
export const toast = signal<Toast | null>(null);
let toastTimer: ReturnType<typeof setTimeout> | undefined;
let toastId = 0;

export function showToast(msg: string, actionLabel?: string, action?: () => void, ms = 4000) {
  clearTimeout(toastTimer);
  toast.value = { id: ++toastId, msg, actionLabel, action };
  toastTimer = setTimeout(dismissToast, ms);
}

export function dismissToast() {
  clearTimeout(toastTimer);
  toast.value = null;
}

export type Sheet =
  | { kind: 'hb'; game: string; topic: string; anchor?: string }
  | { kind: 'db'; game: string; db: string; entry: string }
  | { kind: 'step'; game: string; step: string; phase: string }
  | { kind: 'image'; src: string; alt: string }
  | { kind: 'confirm'; title: string; body: string; confirmLabel: string; danger?: boolean; onConfirm: () => void };

export const sheet = signal<Sheet | null>(null);
export const openSheet = (s: Sheet) => (sheet.value = s);
export const closeSheet = () => (sheet.value = null);

export function haptic(ms: number | number[] = 12) {
  if (!settings.value.haptics) return;
  try { navigator.vibrate?.(ms); } catch { /* unsupported */ }
}

/** Guide-complete celebration, shown once when the last open step is settled. */
export const celebration = signal<{ game: string; title: string; done: number; skipped: number } | null>(null);

export const online = signal(navigator.onLine);
window.addEventListener('online', () => (online.value = true));
window.addEventListener('offline', () => (online.value = false));
