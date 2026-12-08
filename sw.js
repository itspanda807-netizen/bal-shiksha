const CACHE = "bal-shiksha-v11";
const FILES = ["./", "./index.html", "./privacy-policy.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./extra-topics.js", "./extra-topics2.js", "./cartoon.js", "./content.json", "./style.css", "./content-bhasha-ganit.js", "./cover.html", "./cover-art.png", "./emoji/1f338.svg", "./emoji/1f34a.svg", "./emoji/1f34e.svg", "./emoji/1f366.svg", "./emoji/1f379.svg", "./emoji/1f3a9.svg", "./emoji/1f3bb.svg", "./emoji/1f410.svg", "./emoji/1f41f.svg", "./emoji/1f42f.svg", "./emoji/1f430.svg", "./emoji/1f431.svg", "./emoji/1f436.svg", "./emoji/1f43b.svg", "./emoji/1f451.svg", "./emoji/1f58a.svg", "./emoji/1f690.svg", "./emoji/1f95a.svg", "./emoji/1f96d.svg", "./emoji/1f981.svg", "./emoji/1f993.svg", "./emoji/1fa80.svg", "./emoji/1fa81.svg", "./emoji/1faba.svg", "./emoji/231a.svg", "./emoji/2600.svg", "./emoji/2602.svg", "./emoji/2b50.svg"];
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
  if (e.request.url.endsWith("/content.json")) {
    e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
