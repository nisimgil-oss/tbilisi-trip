/* טביליסי 2027 — service worker: offline app shell. Bump CACHE on each release. */
const CACHE = 'tbilisi2027-v20261214a';
const SHELL = [
  './', './index.html', './styles.css', './app.js', './data.js',
  './trip.he.js', './trip.es.js', './routes.he.js', './routes.es.js', './guide.he.js', './guide.es.js',
  './manifest.json', './icon.svg', './icon-192.png', './icon-512.png', './apple-touch-icon.png',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(SHELL.map((u) => c.add(u).catch(() => null)))));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // map tiles / weather: network-first, never bloat the cache
  if (/google\.com\/vt|open-meteo\.com/.test(url.href)) {
    e.respondWith(fetch(req).catch(() => caches.match(req)));
    return;
  }
  // app shell: cache-first (ignoring the ?v= cache-buster), then network, then cache the result
  e.respondWith(
    caches.match(req, { ignoreSearch: url.origin === location.origin }).then((hit) => hit || fetch(req).then((res) => {
      const copy = res.clone();
      if (res.ok && (url.origin === location.origin || /unpkg\.com|fonts\.(googleapis|gstatic)/.test(url.href))) {
        caches.open(CACHE).then((c) => c.put(req, copy));
      }
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
