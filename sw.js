const CACHE_NAME = 'gta6-platino-v7';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/style.css?v=7',
  './js/trophies-data.js?v=7',
  './js/hd-map.js?v=7',
  './js/app.js?v=7',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/apple-touch-icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then((c) => c.addAll(ASSETS).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then((clients) => {
        clients.forEach((client) => {
          try { client.navigate(client.url); } catch (err) {}
        });
      })
  );
});

// Network-first solo per file same-origin (tile HD e foto in-game da gta6map.io vanno dritti in rete!)
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const reqUrl = new URL(e.request.url);
  if (reqUrl.origin !== self.location.origin) return;
  const isStaticData = /\.(png|jpg|jpeg|webp|json)$/i.test(reqUrl.pathname);
  const fetchReq = isStaticData ? e.request : new Request(e.request, { cache: 'no-cache' });
  e.respondWith(
    fetch(fetchReq)
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(e.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
