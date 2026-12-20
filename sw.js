// Cache para funcionar offline (no mercado sem sinal)
const CACHE = "compras-v4";
const FILES = ["./", "index.html", "manifest.webmanifest", "favicon.svg", "favicon-32.png", "icon-192.png", "icon-512.png",
  "icon-maskable-192.png", "icon-maskable-512.png", "apple-touch-icon.png", "fonts/bricolage.woff2", "fonts/instrument-sans.woff2"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  // Rede primeiro (pega atualizações); se falhar, usa o cache
  e.respondWith(
    fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match("index.html")))
  );
});
