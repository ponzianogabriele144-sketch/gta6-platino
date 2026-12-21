const CACHE_NAME = 'gta6-platino-v5';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/style.css?v=5',
  './js/trophies-data.js?v=5',
  './js/cards-data.js?v=5',
  './js/app.js?v=5',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/apple-touch-icon.png',
  './assets/leonida-map.jpg'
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

// Network-first (no-store per codice): mostra sempre la versione aggiornata online, usa cache solo offline!
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const isAssetImg = /\.(png|jpg|jpeg|webp)$/i.test(new URL(e.request.url).pathname);
  const fetchReq = isAssetImg ? e.request : new Request(e.request, { cache: 'no-cache' });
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
