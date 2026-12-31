/* Offline support: newest files when online, saved copies when not. */
const CACHE = "gaffer27-7";
const FILES = ["./"].concat(["barlow-condensed-latin-500-normal.woff2", "barlow-condensed-latin-600-normal.woff2", "barlow-condensed-latin-700-normal.woff2", "barlow-condensed-latin-ext-500-normal.woff2", "barlow-condensed-latin-ext-600-normal.woff2", "barlow-condensed-latin-ext-700-normal.woff2", "barlow-latin-400-normal.woff2", "barlow-latin-500-normal.woff2", "barlow-latin-600-normal.woff2", "barlow-latin-700-normal.woff2", "barlow-latin-ext-400-normal.woff2", "barlow-latin-ext-500-normal.woff2", "barlow-latin-ext-600-normal.woff2", "barlow-latin-ext-700-normal.woff2", "data.js", "engine.js", "fonts.css", "human.js", "icon-180.png", "icon-192.png", "icon-512.png", "index.html", "manifest.json", "play.js", "sim.js", "three.min.js", "ui.js", "view3d.js"]);
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("gaffer27-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("./"))));
});
