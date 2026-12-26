/*
  Card Table Scorekeeper service worker: keeps the app working offline.

  How it works
    - On install, it saves every file the app needs into a cache named after APP_VERSION.
    - The page (index.html) and its scripts are fetched from the network first, so a new
      version shows up the next time the app is opened online, and the page never runs with
      scripts from an older version. If the network fails, or has not answered in 3 seconds
      (Wi-Fi with no internet), the saved copy is used.
    - A reply is only saved when it is really the app's own file: a hotel or airport sign-in
      page, or an error page, is never saved over the app.
    - Fonts and icons never change between versions, so they come from the cache first.
    - When APP_VERSION changes, the old cache is deleted.
    - The word list for "Check a word" (dictionary/word-list.txt, about 2 MB) is not saved at
      install. It is saved the first time it is used, in its own cache that survives app updates,
      so it is downloaded only once. Raise WORD_LIST_CACHE_NAME when the list itself changes.
    - The card pictures (card-art/) work the same way: each is saved the first time it is shown, and a game's
      own pictures are saved when it is opened. Raise CARD_ART_CACHE_NAME when any picture is redrawn.

  To release an update: change the app files, then raise APP_VERSION below.
*/
const APP_VERSION = "2026-12-26-card-art";
const CACHE_NAME = "card-table-scorekeeper-" + APP_VERSION;
/* Named without the "card-table-scorekeeper-" start, so the clean-up below never deletes it. */
const WORD_LIST_CACHE_NAME = "cts-word-list-v1";
const CARD_ART_CACHE_NAME = "cts-card-art-v1";
const WORD_LIST_PATH = "/dictionary/word-list.txt";

const APP_FILES = [
  "./",
  "./index.html",
  "./places.css",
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
  "./fleet-fx.js",
  "./grid-games.js",
  "./bingo-caller.js",
  "./table-tools.js",
  "./table-looks.js",
  "./first-pick.js",
  "./hype.js",
  "./one-primary.js",
  "./voice-type.js",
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
      /* "reload" skips the browser's own 10-minute copy, so a new version never saves old files under its name. */
      .then(function (cache) { return cache.addAll(APP_FILES.map(function (file) { return new Request(file, { cache: "reload" }); })); })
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
            const isOldCardArt = cacheName.startsWith("cts-card-art-") && cacheName !== CARD_ART_CACHE_NAME;
            return isOldAppCache || isOldWordList || isOldCardArt;
          })
          .map(function (cacheName) { return caches.delete(cacheName); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (fetchEvent) {
  const request = fetchEvent.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;

  /* The page and its scripts: network first (so updates arrive together), saved copy when offline or slow. */
  const path = new URL(request.url).pathname;
  if (request.mode === "navigate") { fetchEvent.respondWith(freshFirst(fetchEvent, request, "./index.html", "text/html")); return; }
  if (path.endsWith(".js") && !path.endsWith("/sw.js")) { fetchEvent.respondWith(freshFirst(fetchEvent, request, request, "javascript")); return; }

  /* The word list and the card pictures: saved copy first; the first time, download it and keep it in its own cache. */
  if (path.endsWith(WORD_LIST_PATH)) { fetchEvent.respondWith(savedFirst(request, WORD_LIST_CACHE_NAME, "")); return; }
  if (path.includes("/card-art/")) { fetchEvent.respondWith(savedFirst(request, CARD_ART_CACHE_NAME, "image/")); return; }
  /* Everything else (fonts, icons, manifest): saved copy first, network if missing. */
  fetchEvent.respondWith(
    caches.match(request).then(function (cachedResponse) {
      return cachedResponse || fetch(request);
    })
  );
});

/* Saved copy first. A download is only saved when it is the right kind of file, never a sign-in page. */
function savedFirst(request, cacheName, contentType) {
  return caches.open(cacheName).then(function (cache) {
    return cache.match(request).then(function (savedCopy) {
      if (savedCopy) return savedCopy;
      return fetch(request).then(function (networkResponse) {
        if (networkResponse.ok && (networkResponse.headers.get("content-type") || "").indexOf(contentType) === 0) cache.put(request, networkResponse.clone());
        return networkResponse;
      });
    });
  });
}

/*
  Network first, with the saved copy as the fallback when the network fails, answers with something that is not
  the app's own file (a sign-in page, an error), or has not answered within 3 seconds.
*/
function freshFirst(fetchEvent, request, cacheKey, contentType) {
  const saved = function () { return caches.match(cacheKey, { ignoreSearch: true }); };
  /* A page reply that followed a redirect (the address without its last slash) cannot answer a page load as it is. */
  const plain = function (response) {
    if (!response.redirected) return Promise.resolve(response);
    return response.blob().then(function (body) { return new Response(body, { status: response.status, statusText: response.statusText, headers: response.headers }); });
  };
  /* Resolves to { response, ours } or null when the network failed. */
  const fromNetwork = fetch(request.url, { cache: "no-cache" }).then(function (networkResponse) {
    const ours = networkResponse.ok && networkResponse.type === "basic" &&
      (networkResponse.headers.get("content-type") || "").indexOf(contentType) !== -1;
    return plain(networkResponse).then(function (response) {
      if (ours) {
        const copy = response.clone();
        fetchEvent.waitUntil(caches.open(CACHE_NAME).then(function (cache) { return cache.put(cacheKey, copy); }));
      }
      return { response: response, ours: ours };
    });
  }).catch(function () { return null; });
  const slow = new Promise(function (resolve) { setTimeout(resolve, 3000, null); });
  return Promise.race([fromNetwork, slow]).then(function (first) {
    if (first && first.ours) return first.response;
    return saved().then(function (savedCopy) {
      if (savedCopy) return savedCopy;
      /* Nothing saved yet (a first visit): whatever the network says, even late, is the answer. */
      return fromNetwork.then(function (late) { return late ? late.response : Response.error(); });
    });
  });
}
