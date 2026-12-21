/* =====================================================================
   Santipur Public School — Real Live Internet Time Engine (src/live-time.js)
   Created by Sarkar Industries | Strictly IST (Asia/Kolkata)

   Derives the true current date, weekday, and time from network sources
   so a wrong PC/phone clock or timezone never selects the wrong school day.

   Priority:
     1. Same-origin HTTP Date header (web http:/https:, instant on GitHub Pages)
     2. timeapi.io  (CORS-enabled public JSON API, works on APK/EXE/file://)
     3. worldtimeapi.org (CORS-enabled fallback JSON API)
     4. Firebase .info/serverTimeOffset (when Firebase sync is configured)
     5. Offline device clock formatted in Asia/Kolkata (graceful fallback)
   ===================================================================== */

(function () {
  "use strict";

  const TZ = "Asia/Kolkata";
  const TIMEOUT_MS = 4000;
  const WEEKDAY_MAP = {
    Mon: "Mon", Tue: "Tue", Wed: "Wed",
    Thu: "Thu", Fri: "Fri", Sat: "Sat", Sun: "Sun"
  };

  let _offsetMs = 0;         // networkEpochMs - local Date.now()
  let _source = "offline";   // "header" | "timeapi" | "worldtimeapi" | "firebase" | "offline"
  let _verified = false;
  let _listeners = [];
  let _syncPromise = null;

  function notify() {
    const info = getInfo();
    _listeners.forEach((fn) => {
      try { fn(info); } catch (e) {}
    });
  }

  function fetchWithTimeout(url, options) {
    const hasAbort = typeof AbortController !== "undefined";
    const ctrl = hasAbort ? new AbortController() : null;
    const timer = hasAbort ? setTimeout(() => ctrl.abort(), TIMEOUT_MS) : null;
    const opts = Object.assign({}, options || {});
    if (ctrl) opts.signal = ctrl.signal;
    return fetch(url, opts).finally(() => {
      if (timer) clearTimeout(timer);
    });
  }

  async function trySameOriginHeader() {
    if (location.protocol !== "http:" && location.protocol !== "https:") return null;
    const url = "./index.html?_t=" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    const res = await fetchWithTimeout(url, { method: "HEAD", cache: "no-store" });
    if (!res || !res.ok) return null;
    const dateHdr = res.headers.get("date");
    if (!dateHdr) return null;
    const epoch = Date.parse(dateHdr);
    if (!isFinite(epoch)) return null;
    return { epoch, source: "header" };
  }

  async function tryCloudflareTrace() {
    const res = await fetchWithTimeout(
      "https://www.cloudflare.com/cdn-cgi/trace?_t=" + Date.now(),
      { method: "GET", cache: "no-store" }
    );
    if (!res || !res.ok) return null;
    const txt = await res.text();
    const m = txt.match(/(?:^|\n)ts=([0-9.]+)/);
    if (!m) return null;
    const sec = parseFloat(m[1]);
    if (!isFinite(sec) || sec <= 0) return null;
    return { epoch: Math.round(sec * 1000), source: "cloudflare" };
  }

  async function tryTimeApiIo() {
    const res = await fetchWithTimeout(
      "https://timeapi.io/api/time/current/zone?timeZone=Asia%2FKolkata&_t=" + Date.now(),
      { method: "GET", cache: "no-store" }
    );
    if (!res || !res.ok) return null;
    const data = await res.json();
    // Prefer RFC/ISO string with explicit offset, else construct IST (+05:30)
    if (data && data.dateTime) {
      const hasOffset = /[zZ]|[+-]\d{2}:\d{2}$/.test(data.dateTime);
      const parsed = Date.parse(hasOffset ? data.dateTime : data.dateTime + "+05:30");
      if (isFinite(parsed)) return { epoch: parsed, source: "timeapi" };
    }
    return null;
  }

  async function tryWorldTimeApi() {
    const res = await fetchWithTimeout(
      "https://worldtimeapi.org/api/timezone/Asia/Kolkata?_t=" + Date.now(),
      { method: "GET", cache: "no-store" }
    );
    if (!res || !res.ok) return null;
    const data = await res.json();
    if (data && typeof data.unixtime === "number" && isFinite(data.unixtime)) {
      return { epoch: data.unixtime * 1000, source: "worldtimeapi" };
    }
    if (data && data.datetime) {
      const parsed = Date.parse(data.datetime);
      if (isFinite(parsed)) return { epoch: parsed, source: "worldtimeapi" };
    }
    return null;
  }

  async function sync() {
    if (_syncPromise) return _syncPromise;
    _syncPromise = (async () => {
      // Only overwrite offset if Firebase server offset hasn't already locked it
      const strategies = [trySameOriginHeader, tryCloudflareTrace, tryTimeApiIo, tryWorldTimeApi];
      for (const fn of strategies) {
        try {
          const hit = await fn();
          if (hit && isFinite(hit.epoch)) {
            _offsetMs = hit.epoch - Date.now();
            _source = hit.source;
            _verified = true;
            notify();
            return getInfo();
          }
        } catch (e) {
          // Try next time source cleanly
        }
      }
      if (!_verified) {
        _offsetMs = 0;
        _source = "offline";
      }
      notify();
      return getInfo();
    })().finally(() => {
      _syncPromise = null;
    });
    return _syncPromise;
  }

  function applyServerOffset(offsetMs) {
    if (typeof offsetMs !== "number" || !isFinite(offsetMs)) return;
    _offsetMs = offsetMs;
    _source = "firebase";
    _verified = true;
    notify();
  }

  function now() {
    return new Date(Date.now() + _offsetMs);
  }

  function getInfo() {
    const d = now();
    let dayRaw = "Mon", dayNum = "", monthShort = "", hour = 0, minute = 0;
    try {
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: TZ,
        weekday: "short",
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).formatToParts(d);
      parts.forEach((p) => {
        if (p.type === "weekday") dayRaw = p.value;
        else if (p.type === "day") dayNum = p.value;
        else if (p.type === "month") monthShort = p.value;
        else if (p.type === "hour") hour = parseInt(p.value, 10) % 24;
        else if (p.type === "minute") minute = parseInt(p.value, 10);
      });
    } catch (e) {
      // Fallback manual IST shift (+05:30) for very old WebViews
      const ist = new Date(d.getTime() + 330 * 60000);
      const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
      dayRaw = names[ist.getUTCDay()];
      dayNum = String(ist.getUTCDate());
      monthShort = months[ist.getUTCMonth()];
      hour = ist.getUTCHours();
      minute = ist.getUTCMinutes();
    }

    const dayShort = WEEKDAY_MAP[dayRaw] || "Mon";
    const isSunday = dayShort === "Sun";
    const schoolDay = isSunday ? "Mon" : dayShort;
    const hh = String(hour).padStart(2, "0");
    const mm = String(minute).padStart(2, "0");

    return {
      iso: d.toISOString(),
      dayShort,        // "Sun" | "Mon" .. "Sat"
      dayKey: schoolDay, // Always "Mon" .. "Sat" (Sunday maps to "Mon")
      isSunday,
      dateLabel: `${dayShort}, ${dayNum} ${monthShort}`,
      hhmm: `${hh}:${mm}`,
      minutesOfDay: hour * 60 + minute,
      source: _source,
      verified: _verified,
      offsetMs: _offsetMs
    };
  }

  function init(onUpdate) {
    if (typeof onUpdate === "function" && !_listeners.includes(onUpdate)) {
      _listeners.push(onUpdate);
    }
    window.addEventListener("online", () => {
      sync();
    });
    // Trigger immediate background network check
    sync();
    return getInfo();
  }

  window.SPSLiveTime = {
    init,
    sync,
    now,
    getInfo,
    applyServerOffset
  };
})();
