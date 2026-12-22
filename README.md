# Santipur Public School — Digital Timetable & Substitution Desk

**CBSE Aff. No. 2430407 • Session 2026–27**  
**Created by Sarkar Industries**

Online live-sync web app, installable PWA, **Android `.apk`**, and **Windows `.exe`** for viewing, editing, printing, and managing daily teacher substitutions across Classes I (Maitree) through Class X.

---

## Project Layout

```text
School timetable - WIP 2026-12-21/
├── index.html                        ← Main web app (needs internet for live sync)
├── manifest.json                     ← PWA install manifest (relative ./ paths)
├── sw.js                             ← Cleanup worker: deletes old offline caches and unregisters itself
├── .nojekyll                         ← Keeps GitHub Pages from ignoring assets
├── .gitignore                        ← Ignores OS junk and native build caches
├── deploy-to-github.bat              ← 1-click commit & push to GitHub Pages
├── rebuild-installers.bat            ← 1-click rebuild of .apk & .exe into installers/
├── README.md                         ← This guide
├── src/
│   ├── styles.css                    ← Palette 1 & 2, frosted glass UI, responsive PC/phone, print CSS
│   ├── live-time.js                  ← Real live IST (Asia/Kolkata) network time engine
│   ├── sync.js                       ← Firebase RTDB REST live sync (online-only, no offline mode)
│   └── app.js                        ← Complete RAW data, Edit Mode, Absent Desk, SHA-256 admin lock
├── assets/
│   ├── school-emblem.png             ← Circular Santipur Public School emblem (cleaned)
│   ├── icon-192.png                  ← 192×192 PWA icon
│   ├── icon-512.png                  ← 512×512 PWA icon
│   ├── sarkar-industries.png         ← Cropped Sarkar Industries logo (sparkle removed)
│   └── wallpaper.jpg                 ← Background wallpaper (< 100 KB for fast mobile loads)
├── backups/
│   └── raw-timetable-data.json       ← Clean JSON backup of all 2026–27 routines
├── installers/
│   ├── Santipur-Timetable-Android.apk ← Ready-to-install Android app (minSdk 23, targetSdk 35)
│   └── Santipur-Timetable-Windows.exe ← Standalone portable Windows app (emblem icon embedded)
└── native/
    ├── android/                      ← Minimal WebView project (Kotlin/Gradle + offline assets)
    └── windows/                      ← Tauri v2 scaffold + standalone C# WinForms launcher
```

---

## 1. Quick Start (Office PC / Phone / Tablet)

- **Web:** Double-click **`index.html`** inside this folder (keep internet on).
- **Windows App:** Double-click **`installers\Santipur-Timetable-Windows.exe`** — it works standalone even if copied solo to a USB drive and opens in a dedicated app window with the school emblem icon.
- **Android App:** Copy **`installers\Santipur-Timetable-Android.apk`** to any Android phone/tablet (Android 6.0+) and tap to install (enable *Install unknown apps* if prompted). The app needs internet for live data; clicking **Print / PDF** opens Android's native Print / Save-as-PDF sheet.

All changes are saved straight to the Firebase live database. The old local storage key **`spstt_state_v1`** is cleared when the app starts.

---

## 2. Everyday Controls

- **Timetable:** Full single-screen horizontal **Days × Periods** register (`Assembly` → `Zero Period: Meditation Everyone` → `1`–`3` → `RECESS` → `4`–`7` → `CTP`, plus Saturday's short schedule). Fits cleanly with the 4-tab pill dock with zero scrolling on PC/laptop/projector screens (`1280×720`, `1366×768`, `1440×900+`).
- **Edit Grid (or `Edit Mode` switch):** Click any period cell to change **Subject**, swap **Teacher** (free teachers listed first), or mark **Blank / Free**.
- **Absent Desk (2 Clicks):**
  1. Pick the day (`Mon`–`Sat`), choose **Full Day** or **Part of Day**, and tap absent teacher cards.
  2. Click **`⚡ Auto-Assign Cover`**.
  - Tap the **pencil icon** on any affected cell to change the substitute in 1 click.
- **Teachers:** View any teacher's Mon–Sat schedule, weekly periods, covers today, and crisp green **FREE** slots.
- **Palette 1 | Palette 2:** Toggle between **Sage & Vermilion** (`#9DBDB8 / #F0E7D6 / #EA2E00`) and **Lavender & Indigo** (`#EAF0FE / #9787F4 / #2D274B`).
- **Print / PDF:** Ink-friendly white A4 landscape sheet with black borders and daily substitution summary.
- **Sarkar Industries Credit:** Click **`Created by Sarkar Industries`** in the bottom-right corner to enlarge the logo; click anywhere (or press `Esc`) to minimize.

---

## 3. Safe Editing in Notepad

Every source file is plain UTF-8 text with clean indentation (no minification):

- **Edit teacher names or default routines:** Open `src/app.js` in Notepad and edit `const RAW = { ... };`.
  - `RAW` is the starting data for an empty database. When cloud data already exists in Firebase, it overrides `RAW`; update the cloud data too (or clear `santipur_public_school/state_v1` in Firebase) to see new defaults on all devices.
- **Admin Password Lock (Active by Default — SHA-256):** Open `src/app.js` in Notepad and find `ADMIN_PASSWORD_HASH`.
  - **Public (no password):** `Timetable` and `Teachers` views.
  - **Protected:** `Edit Grid`, `Edit Mode`, `Absent Desk`, `Auto-Assign Cover`, `Clear Absent`, `Quick Reset`, and inline edit/reassign pencils.
  - Password is verified via SHA-256 (with a pure-JS fallback so it works offline over `file://` too) and never stored in plaintext in the UI or code.
  - Unlock state is stored in `sessionStorage` (`sps_admin_unlocked_v1`) and clears immediately when you click **`Admin • Lock`** in the top bar or close the browser/app.
- **Edit colors, font sizes, or spacing:** Open `src/styles.css` in Notepad.
- **After making edits:** Double-click **`rebuild-installers.bat`** to refresh `installers\Santipur-Timetable-Android.apk` and `installers\Santipur-Timetable-Windows.exe`.

---

## 4. Live Cloud Sync (Online-Only — Offline Mode Disabled)

Offline caching, service-worker storage, and `localStorage` fallback are **completely turned off**. Every device always reads and writes live to Santipur Public School's Firebase Realtime Database (`santipur_public_school/state_v1`).

- With internet: displays the green **`Live Sync`** dot in the top bar and syncs changes across all devices within ~2.5 seconds.
- Without internet: shows an **Internet Connection Required** overlay with a **Retry Connection** button instead of loading stale offline data.
- Legacy service workers and caches are automatically removed on page load (`sw.js` self-unregisters).
- In Firebase **Realtime Database → Rules**, keep this rule published:
  ```json
  {
    "rules": {
      "santipur_public_school": {
        ".read": true,
        ".write": true
      }
    }
  }
  ```

### How Sync Behaves
- The Firebase database URL is set in `src/sync.js` (`FIREBASE_CONFIG.databaseURL`), so fresh installs sync with no setup.
- On startup the app pulls the live cloud state. It does not push until that first pull finishes, so a new tab never overwrites good cloud data with defaults.
- Grid edits, absence marks, auto-assigned covers and palette changes all push to Firebase after a ~`120 ms` delay. The app polls every `2.5 s`, so edits and absence marks appear on all connected phones and PCs within seconds.
- Each write gets a live IST timestamp (`SPSLiveTime`). A new write is always newer than this device's last write and the last cloud write it saw, so another device never skips an edit because of small clock differences.
- No internet: the chip shows **`Connecting…`**, then **`No Internet`**. After 5 seconds the **Internet Connection Required** overlay covers the app and blocks editing. **Retry Connection** checks again; the overlay also closes by itself when the internet returns.
- If a push fails, the unsaved edit stays pending and the app retries it (every ~`1.8 s`) until Firebase accepts it. A newer edit replaces the pending one.

---

## 5. Deploying to GitHub Pages (`santipur-school-timetable`)

1. Install [Git for Windows](https://git-scm.com/download/win) if not already installed.
2. Create a new repository on GitHub named **`santipur-school-timetable`**.
3. Double-click **`deploy-to-github.bat`** inside this folder and paste your repository URL when prompted.
4. On GitHub, go to **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `/ (root)` → Save**.
5. Because `.nojekyll` is already included and all paths in `index.html`, `manifest.json`, and `sw.js` use relative `./` references, your PWA goes live at:
   `https://<your-username>.github.io/santipur-school-timetable/`

---

## 6. Data Backup

Keep a copy of **`backups/raw-timetable-data.json`** on a USB drive or school Google Drive. It contains the clean baseline of all 14 classes, 31 salutation-free teacher records, period timings, and alias mappings for Session 2026–27.
