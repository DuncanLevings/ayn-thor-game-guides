// Workbox owns the versioned cache. Verify its exact revision keys without fetching over the network.
import { cacheNames, clientsClaim } from 'workbox-core';
import { addPlugins, cleanupOutdatedCaches, createHandlerBoundToURL, getCacheKeyForURL, precacheAndRoute } from 'workbox-precaching';
import { NavigationRoute, registerRoute } from 'workbox-routing';

// GitHub Pages sometimes answers a burst of requests with 429 or 503. One failed file fails the whole
// install, so retry those answers a few times with a growing pause.
const RETRY_DELAYS_MS = [500, 1500, 4000];
addPlugins([{
  async fetchDidSucceed({ request, response }) {
    for (const delay of RETRY_DELAYS_MS) {
      if (response.status !== 429 && response.status < 500) break;
      await new Promise(resolve => setTimeout(resolve, delay));
      response = await fetch(request);
    }
    return response;
  },
}]);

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
