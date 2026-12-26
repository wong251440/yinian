// 離線可玩：頁面走網路優先，其餘走快取優先。版本號在建置時蓋上。
const V = 'yinian-0c7a3038b9', SHELL = ['./', './icon.svg', './manifest.webmanifest', './assets/index-BzNzuHIF.css', './assets/index-D7DwSH4I.js', './assets/song-Xyx3P4um.woff2', './assets/wenkai-Nyf7OMId.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('yinian-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin || r.headers.has('range')) return;
  const put = res => { if (res.ok && res.status === 200) { const c = res.clone(); caches.open(V).then(q => q.put(r, c)); } return res; };
  if (r.mode === 'navigate') { e.respondWith(fetch(r).then(put).catch(() => caches.match(r).then(m => m || caches.match('./')))); return; }
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(put)));
});
