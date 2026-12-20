/* =====================================================================
   Santipur Public School — Live Cloud Sync (src/sync.js)
   Firebase Realtime Database v10 (dynamic ES module import) with
   automatic offline-first localStorage fallback (spstt_state_v1).

   HOW TO ENABLE LIVE MULTI-DEVICE SYNC:
   1. Create a free Firebase project at https://console.firebase.google.com/
   2. Enable Realtime Database (start in test mode or with auth rules).
   3. Paste your web app's config values into FIREBASE_CONFIG below.
   4. Leave databaseURL empty ("") to stay 100% offline/localStorage only.
   ===================================================================== */

(function () {
  "use strict";

  const FIREBASE_CONFIG = {
    apiKey: "",
    authDomain: "",
    databaseURL: "", // ← Paste your Firebase RTDB URL here to turn on live sync
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: ""
  };

  const RTDB_PATH = "santipur_public_school/state_v1";
  const CLIENT_ID = "cli_" + Math.random().toString(36).slice(2, 10);

  let _db = null;
  let _set = null;
  let _ref = null;
  let _status = "local"; // "local" | "connecting" | "synced" | "offline"
  let _pushTimer = null;
  let _onRemoteState = null;

  function isConfigured() {
    return Boolean(FIREBASE_CONFIG.databaseURL && FIREBASE_CONFIG.databaseURL.startsWith("https://"));
  }

  async function init(onRemoteState) {
    _onRemoteState = typeof onRemoteState === "function" ? onRemoteState : null;

    if (!isConfigured()) {
      _status = "local";
      return _status;
    }

    if (!navigator.onLine) {
      _status = "offline";
      return _status;
    }

    _status = "connecting";
    try {
      const [{ initializeApp }, rtdb] = await Promise.all([
        import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js"),
        import("https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js")
      ]);

      const app = initializeApp(FIREBASE_CONFIG);
      _db = rtdb.getDatabase(app);
      _ref = rtdb.ref;
      _set = rtdb.set;

      const stateRef = _ref(_db, RTDB_PATH);
      // Lock live IST time engine to Firebase server clock when connected
      try {
        rtdb.onValue(_ref(_db, ".info/serverTimeOffset"), (snap) => {
          const off = snap.val();
          if (typeof off === "number" && window.SPSLiveTime && typeof window.SPSLiveTime.applyServerOffset === "function") {
            window.SPSLiveTime.applyServerOffset(off);
          }
        });
      } catch (e) {}

      rtdb.onValue(
        stateRef,
        (snapshot) => {
          _status = "synced";
          const val = snapshot.val();
          if (!val || !val.state || val.clientId === CLIENT_ID) return;
          if (_onRemoteState) _onRemoteState(val.state, val.updatedAt || null);
        },
        () => {
          _status = "offline";
        }
      );

      window.addEventListener("online", () => {
        if (_db) _status = "synced";
      });
      window.addEventListener("offline", () => {
        _status = "offline";
      });

      return _status;
    } catch (err) {
      _status = "offline";
      return _status;
    }
  }

  function pushState(stateObj) {
    if (!_db || !_set || !_ref || !isConfigured()) return;
    clearTimeout(_pushTimer);
    _pushTimer = setTimeout(() => {
      try {
        _set(_ref(_db, RTDB_PATH), {
          clientId: CLIENT_ID,
          updatedAt: Date.now(),
          state: stateObj
        }).catch(() => {
          _status = "offline";
        });
      } catch (e) {
        _status = "offline";
      }
    }, 350);
  }

  function getStatus() {
    return _status;
  }

  window.SPSSync = { init, pushState, getStatus, isConfigured };
})();
