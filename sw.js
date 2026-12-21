/* =====================================================================
   Santipur Public School — Offline Service Worker (sw.js)
   Uses relative ./ paths so it works cleanly on GitHub Pages subpaths
   (/santipur-school-timetable/) and standalone local servers.
   NEVER caches time checks or cloud sync JSON (HEAD, ?_t=, *.json, timeapi.io, worldtimeapi.org).
   ===================================================================== */

const CACHE_NAME = "sps-timetable-v7";
const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./src/styles.css",
  "./src/live-time.js",
  "./src/sync.js",
  "./src/app.js",
  "./assets/collab-logo-wide.png",
  "./assets/favicon.png",
  "./assets/school-emblem.png",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/sarkar-industries.png",
  "./assets/wallpaper.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  const reqUrl = new URL(req.url);

  // Network-only bypass for all live time checks and JSON sync endpoints
  if (
    req.method !== "GET" ||
    reqUrl.searchParams.has("_t") ||
    reqUrl.pathname.endsWith(".json") ||
    reqUrl.hostname.includes("timeapi.io") ||
    reqUrl.hostname.includes("worldtimeapi.org")
  ) {
    event.respondWith(fetch(req, { cache: "no-store" }));
    return;
  }

  // Only cache same-origin GET assets
  if (reqUrl.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) {
        fetch(req)
          .then((res) => {
            if (res && res.ok) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((c) => c.put(req, copy));
            }
          })
          .catch(() => {});
        return cached;
      }
      return fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        }
        return res;
      });
    })
  );
});
