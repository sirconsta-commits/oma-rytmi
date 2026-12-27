// Tallentaa sovelluksen puhelimeen, jotta se toimii myös ilman nettiä.
// vite.config.js täyttää version ja tiedostolistan käännöksen yhteydessä.
// Poistaa vain omat varastonsa: samassa osoitteessa on muitakin sovelluksia.
const VERSION = 'oma-rytmi-fdfdf8f676';
const FILES = ["assets/albert-sans-latin-500-normal-DgLkPPoI.woff2","assets/albert-sans-latin-600-normal-oXQCKTgr.woff2","assets/albert-sans-latin-700-normal-DgOEoPJK.woff2","assets/albert-sans-latin-ext-500-normal-Dt4uTlBJ.woff2","assets/albert-sans-latin-ext-600-normal-BceVUb7B.woff2","assets/albert-sans-latin-ext-700-normal-DbCorJcG.woff2","assets/arima-extra-700-normal-BUowdb_e.woff2","assets/arima-latin-700-normal-9SPrN6Rw.woff2","assets/arima-latin-ext-700-normal-nXxgbwOq.woff2","assets/index-CGtJMcrJ.js","assets/index-DSzW5p-z.css","assets/vesi-J_IrvIEG.jpg","./","kuvake-180.png","kuvake-192.png","kuvake-512.png","kuvake-reuna.png","manifest.webmanifest"];

self.addEventListener('install', (e) =>
  e.waitUntil(
    (async () => {
      const cache = await caches.open(VERSION);
      await cache.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })));
      await self.skipWaiting();
    })(),
  ),
);

self.addEventListener('activate', (e) =>
  e.waitUntil(
    (async () => {
      for (const key of await caches.keys()) {
        if (key.startsWith('oma-rytmi-') && key !== VERSION) await caches.delete(key);
      }
      await self.clients.claim();
    })(),
  ),
);

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    (async () => {
      const cache = await caches.open(VERSION);
      const wanted = e.request.mode === 'navigate' ? './' : e.request;
      return (await cache.match(wanted, { ignoreSearch: true })) ?? fetch(e.request);
    })(),
  );
});
