// Pre-fetches a game's images so the service worker's media cache has them for offline use.
import type { GameManifest } from '../content-types';
import { getProgress, updateProgress } from './store';
import { showToast, online } from './ui';

export async function cacheGameMedia(m: GameManifest, quiet = false) {
  if (!m.media.length || !online.value) return;
  try {
    await Promise.all(m.media.map((f) => fetch(`content/${m.id}/media/${f}`).then((r) => { if (!r.ok) throw new Error(f); })));
    updateProgress(m.id, (p) => ({ ...p, mediaCachedFor: m.builtAt }));
    if (!quiet) showToast('Images saved for offline use');
  } catch {
    if (!quiet) showToast('Some images failed to download');
  }
}

/** Called when a game opens: caches media once per content build. */
export function autoCacheMedia(m: GameManifest) {
  if (getProgress(m.id).mediaCachedFor !== m.builtAt) void cacheGameMedia(m, true);
}
