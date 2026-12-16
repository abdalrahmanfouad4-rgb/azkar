const CACHE_NAME = "azkar-cache-v1";
const urlsToCache = [
  "/azkar/",
  "/azkar/index.html",
  "https://cdn.jsdelivr.net/npm/adhan@4.4.3/dist/adhan.min.js"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});
