/* =====================================================================
   Santipur Public School — Offline Service Worker (sw.js)
   Uses relative ./ paths so it works cleanly on GitHub Pages subpaths
   (/santipur-school-timetable/) and standalone local servers.
   ===================================================================== */

const CACHE_NAME = "sps-timetable-v5";
const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./src/styles.css",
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
  if (event.request.method !== "GET") return;
  const reqUrl = new URL(event.request.url);
  // Only cache same-origin requests (never cache Firebase live endpoints)
  if (reqUrl.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) {
        // Refresh cache in background when online
        fetch(event.request)
          .then((res) => {
            if (res && res.ok) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
            }
          })
          .catch(() => {});
        return cached;
      }
      return fetch(event.request).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
        }
        return res;
      });
    })
  );
});
