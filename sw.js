const CACHE_NAME = 'myradio-cache-v16';
const ASSETS = ['./', './index.html', './manifest.json', './stations.js'];
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', (e) => {
  const u = e.request.url;
  if (/\.(mp3|aac|m3u8|ts)(\?|$)/.test(u) || u.includes('stream') ||
      u.includes('revma.com') || u.includes('mettaswara.com') ||
      u.includes('zeno.fm') || u.includes('klikhost.com')) return;
  e.respondWith(fetch(e.request).then((r) => {
    if (r && r.status === 200 && r.type === 'basic') {
      const c = r.clone(); caches.open(CACHE_NAME).then((cache) => cache.put(e.request, c));
    }
    return r;
  }).catch(() => caches.match(e.request)));
});
