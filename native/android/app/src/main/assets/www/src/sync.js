/* =====================================================================
   Santipur Public School — Live Cloud Sync (src/sync.js)
   Firebase Realtime Database REST sync (no SDK needed) with automatic
   offline-first localStorage fallback (spstt_state_v1).

   HOW IT WORKS:
   - Every change is saved locally first (localStorage) and then pushed to
     <databaseURL>/<path>.json in Firebase Realtime Database.
   - Each device polls the same URL every 2.5 s. When another device writes
     newer data, the app applies it and shows "Timetable synced from another
     device".
   - Offline edits stay queued and are pushed as soon as the device is online.
   - No URL set -> local-only mode (same as before).

   HOW TO ENABLE:
   - Unlock the app, click the "Local Only" chip in the top bar, paste the
     Realtime Database URL (and keep the same sync key on all devices).
   - Or paste a URL into FIREBASE_CONFIG.databaseURL below and rebuild.
   ===================================================================== */

(function () {
  "use strict";

  const LS_CONFIG_KEY = "spstt_sync_config_v1";
  const DEFAULT_PATH = "santipur_public_school/state_v1";
  const POLL_MS = 2500;
  const PUSH_DEBOUNCE_MS = 350;
  const REQUEST_TIMEOUT_MS = 9000;

  // Live Firebase Realtime Database URL (pre-configured for all devices).
  // Individual devices can still override or disconnect via the Cloud Sync panel.
  const FIREBASE_CONFIG = {
    databaseURL: "https://santipur-timetable-default-rtdb.asia-southeast1.firebasedatabase.app"
  };

  const CLIENT_ID = "cli_" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

  let _config = { databaseURL: "", path: DEFAULT_PATH };
  let _status = "local"; // "local" | "connecting" | "synced" | "offline"
  let _onRemoteState = null;
  let _onStatus = null;
  let _getLocalState = null;

  let _pendingState = null;
  let _pendingSince = 0;
  let _dirty = false;
  let _pushing = false;
  let _pushTimer = null;
  let _pollTimer = null;
  let _polling = false;
  let _lastRemoteStamp = 0;
  let _lastRemoteClient = "";
  let _seeded = false;
  let _listenersAttached = false;
  let _initStarted = false;

  function normalizeConfig(raw) {
    if (!raw || typeof raw !== "object") return null;
    const url = String(raw.databaseURL || "").trim().replace(/\/+$/, "");
    if (!url) return null;
    const isLocal = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(url);
    if (!/^https:\/\/[a-z0-9.-]+(:\d+)?$/i.test(url) && !isLocal) return null;
    let path = String(raw.path || DEFAULT_PATH).trim().replace(/^\/+|\/+$/g, "");
    if (!path) path = DEFAULT_PATH;
    if (!/^[A-Za-z0-9_-]+(\/[A-Za-z0-9_-]+)*$/.test(path)) return null;
    return { databaseURL: url, path: path };
  }

  function loadConfig() {
    try {
      const stored = localStorage.getItem(LS_CONFIG_KEY);
      if (stored) {
        const parsed = normalizeConfig(JSON.parse(stored));
        if (parsed) return parsed;
      }
    } catch (e) {}
    if (FIREBASE_CONFIG.databaseURL) {
      const fallback = normalizeConfig({ databaseURL: FIREBASE_CONFIG.databaseURL, path: DEFAULT_PATH });
      if (fallback) return fallback;
    }
    return { databaseURL: "", path: DEFAULT_PATH };
  }

  function isConfigured() {
    return Boolean(_config.databaseURL);
  }

  function endpoint() {
    return _config.databaseURL + "/" + _config.path + ".json";
  }

  function emitStatus() {
    if (typeof _onStatus === "function") {
      try { _onStatus(_status); } catch (e) {}
    }
  }

  function setStatus(status) {
    if (_status === status) return;
    _status = status;
    emitStatus();
  }

  function nowMs() {
    try {
      if (window.SPSLiveTime && typeof window.SPSLiveTime.now === "function") {
        const d = window.SPSLiveTime.now();
        if (d && isFinite(d.getTime())) return d.getTime();
      }
    } catch (e) {}
    return Date.now();
  }

  function feedServerTime(res) {
    try {
      if (!res || !res.headers || !window.SPSLiveTime || typeof window.SPSLiveTime.applyServerOffset !== "function") return;
      const dateHdr = res.headers.get("date");
      if (!dateHdr) return;
      const epoch = Date.parse(dateHdr);
      if (!isFinite(epoch)) return;
      const newOffset = epoch - Date.now();
      const info = typeof window.SPSLiveTime.getInfo === "function" ? window.SPSLiveTime.getInfo() : null;
      if (!info || !info.verified || info.source === "offline" || Math.abs(newOffset - info.offsetMs) > 60000) {
        window.SPSLiveTime.applyServerOffset(newOffset);
      }
    } catch (e) {}
  }

  async function request(url, options) {
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(function () { ctrl.abort(); }, REQUEST_TIMEOUT_MS) : null;
    try {
      const opts = Object.assign({ cache: "no-store" }, options || {});
      if (ctrl) opts.signal = ctrl.signal;
      const res = await fetch(url, opts);
      feedServerTime(res);
      return res;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  function schedulePush(delay) {
    clearTimeout(_pushTimer);
    _pushTimer = setTimeout(function () { flushPush(); }, typeof delay === "number" ? delay : PUSH_DEBOUNCE_MS);
  }

  async function flushPush() {
    if (!isConfigured() || !_pendingState || _pushing) return;
    if (!navigator.onLine) { setStatus("offline"); return; }
    _pushing = true;
    const state = _pendingState;
    const stamp = _pendingSince;
    _pendingState = null; // take it; newer edits refill it
    try {
      const res = await request(endpoint(), {
        method: "PUT",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ clientId: CLIENT_ID, updatedAt: stamp, state: state })
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      _lastRemoteStamp = stamp;
      _lastRemoteClient = CLIENT_ID;
      if (!_pendingState) _dirty = false;
      setStatus("synced");
    } catch (e) {
      // Keep the unsent state. The next poll / online event retries it.
      if (!_pendingState) { _pendingState = state; _pendingSince = stamp; }
      _dirty = true;
      setStatus("offline");
    } finally {
      _pushing = false;
      if (_pendingState && navigator.onLine) schedulePush(60);
    }
  }

  async function handleRemote(data, force) {
    const valid = data && typeof data === "object" && data.state && typeof data.state === "object";
    if (valid) {
      const remoteStamp = Number(data.updatedAt) || 0;
      const remoteClient = String(data.clientId || "");
      _seeded = true;
      if (remoteClient !== CLIENT_ID) {
        if (_dirty) {
          // Local edits have not reached the server yet: keep local and push it.
          await flushPush();
          return;
        }
        const isNew = force || remoteStamp > _lastRemoteStamp ||
          (remoteStamp === _lastRemoteStamp && remoteClient !== _lastRemoteClient);
        if (isNew) {
          _lastRemoteStamp = remoteStamp;
          _lastRemoteClient = remoteClient;
          if (typeof _onRemoteState === "function") {
            try { _onRemoteState(data.state, remoteStamp || null); } catch (e) {}
          }
        }
      } else {
        // Server already holds this device's latest state.
        _lastRemoteStamp = remoteStamp;
        _lastRemoteClient = remoteClient;
      }
      if (!_dirty) setStatus("synced");
      return;
    }

    // Server has no data at this key yet.
    if (_dirty) { await flushPush(); return; }
    if (!_seeded && typeof _getLocalState === "function") {
      // Seed the cloud with this device's current state.
      _seeded = true;
      const local = _getLocalState();
      if (local) {
        _pendingState = local;
        _pendingSince = nowMs();
        _dirty = true;
        await flushPush();
        return;
      }
    }
    setStatus("synced");
  }

  async function poll(force) {
    if (!isConfigured() || _polling) return;
    if (!navigator.onLine) { setStatus("offline"); return; }
    _polling = true;
    try {
      const res = await request(endpoint(), { method: "GET", headers: { Accept: "application/json" } });
      let data = null;
      if (res.status !== 404) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        data = await res.json();
      }
      await handleRemote(data, force);
    } catch (e) {
      setStatus("offline");
    } finally {
      _polling = false;
    }
  }

  function pushState(stateObj) {
    if (!isConfigured()) return;
    if (!stateObj || typeof stateObj !== "object") return;
    _pendingState = stateObj;
    _pendingSince = nowMs();
    _dirty = true;
    schedulePush();
  }

  function stopTimers() {
    clearTimeout(_pushTimer); _pushTimer = null;
    clearInterval(_pollTimer); _pollTimer = null;
    _polling = false;
  }

  function attachListeners() {
    if (_listenersAttached) return;
    _listenersAttached = true;
    window.addEventListener("online", function () {
      if (!isConfigured()) return;
      setStatus("connecting");
      poll(true);
      if (_dirty) schedulePush(50);
    });
    window.addEventListener("offline", function () {
      if (isConfigured()) setStatus("offline");
    });
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden && isConfigured() && _initStarted) poll(false);
    });
  }

  function startSync() {
    stopTimers();
    _seeded = false;
    _lastRemoteStamp = 0;
    _lastRemoteClient = "";
    _polling = false;
    if (!isConfigured()) {
      _status = "local";
      emitStatus();
      return _status;
    }
    if (!navigator.onLine) {
      setStatus("offline");
      return _status;
    }
    setStatus("connecting");
    poll(true);
    _pollTimer = setInterval(function () { poll(false); }, POLL_MS);
    return _status;
  }

  function init(onRemoteState, options) {
    if (typeof onRemoteState === "function") _onRemoteState = onRemoteState;
    if (options && typeof options === "object") {
      if (typeof options.onStatus === "function") _onStatus = options.onStatus;
      if (typeof options.getState === "function") _getLocalState = options.getState;
    }
    _initStarted = true;
    _config = loadConfig();
    attachListeners();
    return startSync();
  }

  function configure(cfg) {
    const normalized = normalizeConfig(cfg);
    if (!normalized) return false;
    try { localStorage.setItem(LS_CONFIG_KEY, JSON.stringify(normalized)); } catch (e) {}
    _config = normalized;
    _dirty = false;
    _pendingState = null;
    _pendingSince = 0;
    clearTimeout(_pushTimer);
    if (_initStarted) startSync();
    return true;
  }

  function disconnect() {
    try { localStorage.removeItem(LS_CONFIG_KEY); } catch (e) {}
    _config = { databaseURL: "", path: DEFAULT_PATH };
    _dirty = false;
    _pendingState = null;
    _pendingSince = 0;
    _seeded = false;
    _lastRemoteStamp = 0;
    _lastRemoteClient = "";
    stopTimers();
    _status = "local";
    emitStatus();
    return _status;
  }

  async function syncNow() {
    if (!isConfigured()) return "local";
    if (_dirty) await flushPush();
    await poll(true);
    return _status;
  }

  function getConfig() {
    return { databaseURL: _config.databaseURL, path: _config.path, configured: isConfigured() };
  }

  function getStatus() {
    return _status;
  }

  function validateConfig(cfg) {
    return Boolean(normalizeConfig(cfg));
  }

  window.SPSSync = {
    init: init,
    pushState: pushState,
    getStatus: getStatus,
    isConfigured: isConfigured,
    getConfig: getConfig,
    configure: configure,
    disconnect: disconnect,
    syncNow: syncNow,
    validateConfig: validateConfig
  };
})();
