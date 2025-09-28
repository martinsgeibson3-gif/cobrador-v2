
const CACHE_NAME = "cobrador-cache-v1";
const urlsToCache = ["/","/index.html","/jspdf.umd.min.js","/icon-192.png","/icon-512.png","/manifest.json"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache)));
});

self.addEventListener("fetch", e => {
  e.respondWith(caches.match(e.request).then(resp => resp || fetch(e.request)));
});
