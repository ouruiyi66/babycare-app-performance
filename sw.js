importScripts('./startup-media.js');
const {items,name: startupStore} = startupMedia(new URL(self.registration.scope));
const startupKeys = new Map(items.map(item => [item.url,item.key]));
const store = 'babycare-mobile-v1';
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  await self.clients.claim();
  const cache = await caches.open(startupStore);
  const current = new Set(startupKeys.values());
  for (const key of await cache.keys()) if (!current.has(key.url)) await cache.delete(key);
})().catch(() => {})));

self.addEventListener('fetch', event => {
  const request = event.request;
  const base = self.registration.scope;
  if (request.method !== 'GET' || !request.url.startsWith(base) || request.headers.has('range') ||
      request.headers.has('X-Babycare-Preload')) return;
  const key = startupKeys.get(request.url);
  const immutable = /^(assets\/fast\/[a-f0-9]{14}\.(?:webp|svg)|release\/[\w-]+-[a-f0-9]{14}\.js)$/.test(request.url.slice(base.length));
  if (!key && !immutable) return;
  event.respondWith((async () => {
    if (key) {
      const hit = await caches.open(startupStore).then(cache => cache.match(key)).catch(() => null);
      if (hit) return hit;
    }
    if (!immutable) return fetch(request);
    const cache = await caches.open(store).catch(() => null);
    if (!cache) return fetch(request);
    const hit = await cache.match(request).catch(() => null);
    if (hit) return hit;
    const response = await fetch(request);
    if (response.ok) {
      const copy = response.clone();
      event.waitUntil(cache.put(request,copy).then(async () => {
        const keys = await cache.keys();
        if (keys.length > 190) await Promise.all(keys.slice(0,keys.length-160).map(key => cache.delete(key)));
      }).catch(() => {}));
    }
    return response;
  })());
});
