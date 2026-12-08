const CACHE = "bal-shiksha-v7";
const FILES = ["./", "./index.html", "./privacy-policy.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./extra-topics.js", "./extra-topics2.js", "./content-bhasha-ganit.js", "./cover.html", "./cover-art.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
