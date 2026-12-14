// Workbox owns the versioned cache. Verify its exact revision keys without fetching over the network.
import { cacheNames, clientsClaim } from 'workbox-core';
import { cleanupOutdatedCaches, createHandlerBoundToURL, getCacheKeyForURL, precacheAndRoute } from 'workbox-precaching';
import { NavigationRoute, registerRoute } from 'workbox-routing';

const files = self.__WB_MANIFEST;
precacheAndRoute(files);
cleanupOutdatedCaches();
clientsClaim();
registerRoute(new NavigationRoute(createHandlerBoundToURL('index.html')));

async function checkFiles() {
  const cache = await caches.open(cacheNames.precache);
  const keys = new Set((await cache.keys()).map(request => request.url));
  const missing = files.filter(file => !keys.has(getCacheKeyForURL(file.url)));
  return { total: files.length, missing: missing.length };
}

self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING') event.waitUntil(self.skipWaiting());
  if (event.data?.type === 'CHECK_FILES' && event.ports[0]) {
    const port = event.ports[0];
    event.waitUntil(checkFiles().then(result => port.postMessage(result), () => port.postMessage(null)));
  }
});
