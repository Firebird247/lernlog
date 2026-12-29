const VERSION = 'lernlog-v6';
const FILES = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // Netz zuerst und am Browser-Cache vorbei (GitHub Pages erlaubt 10 Min. Caching), damit Updates sofort ankommen.
  // Offline, bei Serverfehlern oder nach 4 Sekunden ohne Antwort aus dem Speicher. Fehlerseiten werden nie gespeichert.
  const net = fetch(e.request, {cache: 'no-store'}).then(async r => { if (r.ok) { const c = r.clone(); await (await caches.open(VERSION)).put(e.request, c).catch(() => {}); } return r; });
  e.waitUntil(net.catch(() => {}));
  const saved = () => caches.match(e.request, {ignoreSearch: true}).then(r => r || (e.request.mode === 'navigate' ? caches.match('./index.html') : undefined));
  const slow = new Promise((_, no) => setTimeout(no, 4000));
  e.respondWith(Promise.race([net.then(r => r.ok ? r : Promise.reject()), slow]).catch(() => saved().then(r => r || net)));
});
