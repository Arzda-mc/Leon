/* LEON Smart Cache v4
   Fast repeat visits, offline fallback, and no automatic caching of large media/API data. */
const VERSION = 'leon-smart-v4';
const PAGE_CACHE = `${VERSION}-pages`;
const ASSET_CACHE = `${VERSION}-assets`;
const OFFLINE_URL = './offline.html';
const CORE_URLS = ['./', './index.html', './manifest.webmanifest', OFFLINE_URL];
const ASSET_EXTENSIONS = /\.(?:css|js|mjs|png|jpe?g|webp|gif|svg|ico|woff2?|ttf|otf)$/i;
const EXCLUDED_EXTENSIONS = /\.(?:mp3|mp4|webm|mov|pdf|zip)$/i;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(PAGE_CACHE);
    await Promise.all(CORE_URLS.map(async path => {
      try {
        const response = await fetch(path, {cache: 'reload'});
        if (response.ok) await cache.put(path, response);
      } catch (_) { /* A missing optional page must not block installation. */ }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('leon-') && ![PAGE_CACHE, ASSET_CACHE].includes(key)).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

async function networkFirst(request) {
  const cache = await caches.open(PAGE_CACHE);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3800);
  try {
    const response = await fetch(request, {signal: controller.signal});
    if (response && response.ok) await cache.put('./index.html', response.clone());
    return response;
  } catch (_) {
    return (await cache.match(request)) || (await cache.match('./index.html')) || (await cache.match(OFFLINE_URL)) || Response.error();
  } finally { clearTimeout(timer); }
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(ASSET_CACHE);
  const cached = await cache.match(request);
  const update = fetch(request).then(response => {
    if (response && response.ok && response.type !== 'opaque') cache.put(request, response.clone());
    return response;
  }).catch(() => null);
  if (cached) { update.catch(() => {}); return cached; }
  return (await update) || Response.error();
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request));
    return;
  }
  // Never cache music/video or dynamic API/data endpoints automatically.
  if (EXCLUDED_EXTENSIONS.test(url.pathname) || /\/(?:api|auth|login|register|logout|chat|messages)(?:\/|$)/i.test(url.pathname)) return;
  if (ASSET_EXTENSIONS.test(url.pathname)) event.respondWith(staleWhileRevalidate(request));
});
