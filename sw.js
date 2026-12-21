const CACHE_NAME = 'gta6-platino-v6';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/style.css?v=6',
  './js/trophies-data.js?v=6',
  './js/cards-data.js?v=6',
  './js/app.js?v=6',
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

// Network-first solo per file same-origin (NON interferisce mai con iframe gta6map.io!)
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const reqUrl = new URL(e.request.url);
  if (reqUrl.origin !== self.location.origin) return;
  const isAssetImg = /\.(png|jpg|jpeg|webp)$/i.test(reqUrl.pathname);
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
