/*
  Card Table Scorekeeper service worker: keeps the app working offline.

  How it works
    - On install, it saves every file the app needs into a cache named after APP_VERSION.
    - The page itself (index.html) is fetched from the network first, so a new version
      shows up the next time the app is opened online. If the network fails, the saved
      copy is used.
    - Fonts and icons never change between versions, so they come from the cache first.
    - When APP_VERSION changes, the old cache is deleted.

  To release an update: change the app files, then raise APP_VERSION below.
*/
const APP_VERSION = "2026-11-28-5";
const CACHE_NAME = "card-table-scorekeeper-" + APP_VERSION;

const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./icons/favicon-32-dark.png",
  "./fonts/inter-latin-400-normal.woff2",
  "./fonts/inter-latin-500-normal.woff2",
  "./fonts/inter-latin-600-normal.woff2",
  "./fonts/inter-latin-700-normal.woff2",
  "./fonts/inter-latin-800-normal.woff2",
  "./fonts/space-grotesk-latin-500-normal.woff2",
  "./fonts/space-grotesk-latin-700-normal.woff2"
];

/* Save the app files, then take over right away instead of waiting for old tabs to close. */
self.addEventListener("install", function (installEvent) {
  installEvent.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) { return cache.addAll(APP_FILES); })
      .then(function () { return self.skipWaiting(); })
  );
});

/* Remove caches from older versions. */
self.addEventListener("activate", function (activateEvent) {
  activateEvent.waitUntil(
    caches.keys()
      .then(function (cacheNames) {
        return Promise.all(cacheNames
          .filter(function (cacheName) { return cacheName.startsWith("card-table-scorekeeper-") && cacheName !== CACHE_NAME; })
          .map(function (cacheName) { return caches.delete(cacheName); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (fetchEvent) {
  const request = fetchEvent.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;

  /* The page: network first (so updates arrive), saved copy when offline. */
  if (request.mode === "navigate") {
    fetchEvent.respondWith(
      fetch(request)
        .then(function (networkResponse) {
          const copy = networkResponse.clone();
          caches.open(CACHE_NAME).then(function (cache) { cache.put("./index.html", copy); });
          return networkResponse;
        })
        .catch(function () { return caches.match("./index.html"); })
    );
    return;
  }

  /* Everything else (fonts, icons, manifest): saved copy first, network if missing. */
  fetchEvent.respondWith(
    caches.match(request).then(function (cachedResponse) {
      return cachedResponse || fetch(request);
    })
  );
});
