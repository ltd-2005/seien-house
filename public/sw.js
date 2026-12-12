/* Photo cache for hosts that send short max-age (GitHub Pages: 10 min).
   Photos are served from this cache at once and refreshed in the background when older than a day.
   HTML, JS and CSS are never touched, so a deploy shows immediately.
   If a photo is replaced under the same name, rename it or bump CACHE. */
const CACHE = 'seien-photos-v1';
const DAY = 864e5;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || !/\/photos\/[^/]+$/.test(url.pathname) || req.headers.has('range')) return;
  e.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const hit = await cache.match(req, { ignoreVary: true });
      const refresh = () =>
        fetch(req).then((res) => {
          if (res.ok && res.status === 200) cache.put(req, res.clone());
          return res;
        });
      if (!hit) return refresh();
      if (!(Date.now() - Date.parse(hit.headers.get('date') || '') < DAY)) e.waitUntil(refresh().catch(() => {}));
      return hit;
    })
  );
});
