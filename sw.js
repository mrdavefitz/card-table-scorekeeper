/*
  Card Table Scorekeeper service worker: keeps the app working offline.

  How it works
    - On install, it saves every file the app needs into a cache named after APP_VERSION.
    - The page itself (index.html) is fetched from the network first, so a new version
      shows up the next time the app is opened online. If the network fails, the saved
      copy is used.
    - Fonts and icons never change between versions, so they come from the cache first.
    - When APP_VERSION changes, the old cache is deleted.
    - The word list for "Check a word" (dictionary/word-list.txt, about 2 MB) is not saved at
      install. It is saved the first time it is used, in its own cache that survives app updates,
      so it is downloaded only once. Raise WORD_LIST_CACHE_NAME when the list itself changes.

  To release an update: change the app files, then raise APP_VERSION below.
*/
const APP_VERSION = "2026-12-06-hr-sync-191-194";
const CACHE_NAME = "card-table-scorekeeper-" + APP_VERSION;
/* Named without the "card-table-scorekeeper-" start, so the clean-up below never deletes it. */
const WORD_LIST_CACHE_NAME = "cts-word-list-v1";
const WORD_LIST_PATH = "/dictionary/word-list.txt";

const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./fx.js",
  "./season.js",
  "./game-art.js",
  "./saucer-shootout.js",
  "./arcade-games.js",
  "./maze-hunters.js",
  "./maze-chase.js",
  "./solo-puzzles.js",
  "./mini-games.js",
  "./grid-games.js",
  "./bingo-caller.js",
  "./table-tools.js",
  "./first-pick.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./icons/favicon-32-dark.png",
  "./fonts/fredoka-latin.woff2",
  "./fonts/inter-latin-300-normal.woff2",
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
          .filter(function (cacheName) {
            const isOldAppCache = cacheName.startsWith("card-table-scorekeeper-") && cacheName !== CACHE_NAME;
            const isOldWordList = cacheName.startsWith("cts-word-list-") && cacheName !== WORD_LIST_CACHE_NAME;
            return isOldAppCache || isOldWordList;
          })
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

  /* The word list: saved copy first; the first time, download it and keep it in its own cache. */
  if (new URL(request.url).pathname.endsWith(WORD_LIST_PATH)) {
    fetchEvent.respondWith(
      caches.open(WORD_LIST_CACHE_NAME).then(function (wordListCache) {
        return wordListCache.match(request).then(function (cachedResponse) {
          if (cachedResponse) return cachedResponse;
          return fetch(request).then(function (networkResponse) {
            if (networkResponse.ok) wordListCache.put(request, networkResponse.clone());
            return networkResponse;
          });
        });
      })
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
