/* CK My Apps — scoped installable web app. */
'use strict';
const SCOPE = new URL(self.registration.scope);
const CACHE_PREFIX = "ckmyapps-pwa-london-blitz-" + SCOPE.pathname + ':';
const CACHE = CACHE_PREFIX + "v3-aircraft-settings-20261230";
const SHELL = new URL('index.html', SCOPE).href;
const STATIC = new Set(["index.html","manifest.webmanifest","icons/icon-32.png","icons/icon-16.png","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","style.css","core.js","scene.js","app.js","art/ckmyapps-logo.png","art/london.png","art/blitz.png","art/flight-medal.png","art/blitz.jpg","art/city.png","art/cloud0.png","art/cloud1.png","art/cloud2.png","art/icon.png","art/plane.png","art/iron-cross.webp"].map(p => new URL(p, SCOPE).href));
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE)
    .then(cache => cache.addAll([...STATIC].map(url => new Request(url, {cache: 'reload'}))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.headers.has('Authorization') || request.headers.has('Range')) return;
  const url = new URL(request.url);
  if (url.origin !== SCOPE.origin || !url.pathname.startsWith(SCOPE.pathname)) return;
  const navigation = request.mode === 'navigate' &&
    (url.pathname === SCOPE.pathname || url.pathname === SCOPE.pathname + 'index.html');
  if (!navigation && !STATIC.has(url.href)) return;
  const key = navigation ? SHELL : url.href;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE).catch(() => null);
    try {
      const response = await fetch(request, {cache: 'no-cache'});
      // Query-bearing launch links (for example online invites) are never persisted.
      if (cache && !url.search && response.ok && !response.redirected && response.type !== 'opaque' &&
          !/no-store|private/i.test(response.headers.get('Cache-Control') || '')) {
        try { await cache.put(key, response.clone()); } catch (_) {}
      }
      return response;
    } catch (_) {
      return (cache && await cache.match(key)) || Response.error();
    }
  })());
});
