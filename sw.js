/* =====================================================================
   Santipur Public School — Service Worker Killer (sw.js)
   Offline mode is completely disabled. This worker removes all old
   caches and unregisters itself so browsers always load live data.
   ===================================================================== */

const CACHE_NAME = "sps-timetable-v10";

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.claim())
      .catch(() => {})
  );
});
