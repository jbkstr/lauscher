/**
 * Lauscher • Pull-to-Refresh (Touch + Mausrad/Trackpad) für alle übergreifenden Ansichten.
 * - Verbindet die Geste mit dem freiwilligen Geräte-Abgleich (js/device-sync.js) und einer
 *   Versionsprüfung: Web/PWA installiert neue Service-Worker-Fassungen direkt, die Android-App
 *   prüft gegen lauscher.app/android/apk.json und bietet bei neuerer Version den Download-Link an.
 * - Ruhige, flüssige, gedämpfte Animation im Glas-Kapsel-Stil (css/exercise-fit-touch.css),
 *   mit Momentum-Schutz für Trackpads/Mausräder, prefers-reduced-motion und Screenreader-Ansagen.
 */
"use strict";

const PULL_TO_REFRESH_ENABLED = true;

// Nur übergreifende Navigations- und Übersichts-Ansichten (nie in Übungen, Werkzeugen, Prüfungs-Setup/Ergebnis oder Artikeln)
const PULL_REFRESH_VIEWS = new Set([
  "home",
  "category",
  "paths",
  "path-detail",
  "tools",
  "knowledge",
  "space"
]);

const PTR_MAX_PULL_PX = 92;
const PTR_RESISTANCE_K = 148;
const PTR_TRIGGER_PX = 58;
const PTR_HOLD_PX = 64;
const PTR_TOUCH_DEADZONE_PX = 10;
const PTR_WHEEL_TOP_SETTLE_MS = 380;
const PTR_WHEEL_SCALE = 0.56;
const PTR_WHEEL_STEP_CAP = 46;
const PTR_WHEEL_IDLE_MS = 210;
const PTR_WHEEL_AUTO_TRIGGER_RATIO = 1.24;
const PTR_MIN_REFRESH_MS = 900;
const PTR_MIN_REDUCED_REFRESH_MS = 350;
const PTR_RESULT_HOLD_MS = 950;
const PTR_OFFLINE_HOLD_MS = 1250;
const PTR_SETTLE_MS = 520;
const PTR_UPDATE_PAUSE_MS = 320;
const PTR_APK_TIMEOUT_MS = 12000;
const PTR_SW_TIMEOUT_MS = 15000;
const PTR_ARC_CIRCUMFERENCE = 2 * Math.PI * 10.5;
const PTR_APK_FILENAME_RE = /^lauscher-([0-9A-Za-z.-]+)-build(\d+)-release\.apk$/;

const _ptrState = {
  phase: "idle", // "idle" | "pulling" | "refreshing" | "updating" | "complete" | "offline" | "settling"
  mode: null,    // "touch" | "wheel" | null
  viewEl: null,
  armed: false,
  pullPx: 0,
  rawWheelPull: 0,
  wheelIdleTimer: null,
  settleTimer: null,
  resultTimer: null,
  runId: 0,
  lastScrolledByView: new WeakMap(),
  touch: null,
  listenersBound: false
};

// ---------- Reine Helfer (auch für Unit-Tests) ----------

function isPullToRefreshView(view) {
  return PULL_REFRESH_VIEWS.has(view);
}

/** Weicher, asymptotischer Gummiband-Widerstand (0 → PTR_MAX_PULL_PX). */
function computePullRefreshOffset(rawPx) {
  const raw = Number(rawPx);
  if (!Number.isFinite(raw) || raw <= 0) return 0;
  return PTR_MAX_PULL_PX * (1 - Math.exp(-raw / PTR_RESISTANCE_K));
}

function normalizeWheelDeltaY(event) {
  const raw = Number(event?.deltaY || 0);
  if (!Number.isFinite(raw) || raw === 0) return 0;
  if (event.deltaMode === 1) return raw * 24;
  if (event.deltaMode === 2) return raw * 240;
  return raw;
}

/** Liest Version & Build aus apk.json (mit Rückfall über den Dateinamen für ältere apk.json-Stände). */
function parseAndroidApkReleaseInfo(data) {
  if (!data || typeof data !== "object") return null;
  let version = typeof data.version === "string" ? data.version.trim() : "";
  let build = Number(data.build);
  const fileMatch = typeof data.file === "string" ? data.file.match(PTR_APK_FILENAME_RE) : null;
  if (fileMatch) {
    if (!version) version = fileMatch[1];
    if (!Number.isFinite(build) || build <= 0) build = Number(fileMatch[2]);
  }
  if (!Number.isFinite(build) || build <= 0) return null;
  return { version, build: Math.floor(build) };
}

function isNewerAndroidApkBuild(remoteBuild, localBuild) {
  const remote = Number(remoteBuild);
  const local = Number(localBuild);
  return Number.isFinite(remote) && remote > 0 && Number.isFinite(local) && remote > local;
}

function isAndroidNativeApp() {
  if (typeof isRunningInNativeApp !== "function" || !isRunningInNativeApp()) return false;
  try {
    const platform = window.Capacitor?.getPlatform?.();
    if (platform) return platform === "android";
  } catch (_) {}
  return !(typeof isIOSLikeDevice === "function" && isIOSLikeDevice());
}

function getAndroidApkInfoUrl() {
  const origin = typeof WEB_MOVE_NEW_ORIGIN === "string" && WEB_MOVE_NEW_ORIGIN
    ? WEB_MOVE_NEW_ORIGIN
    : "https://lauscher.app";
  return `${origin}/android/apk.json`;
}

function openAndroidDownloadPage() {
  const lang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
  const path = lang === "de" ? "android" : "en/android";
  if (typeof openLauscherSitePage === "function") {
    openLauscherSitePage(path);
    return;
  }
  const base = typeof LAUSCHER_WEB_URL === "string" && LAUSCHER_WEB_URL ? LAUSCHER_WEB_URL : "https://lauscher.app/";
  const a = document.createElement("a");
  a.href = `${base}${path}`;
  a.target = "_blank";
  a.rel = "noopener";
  document.body?.appendChild?.(a);
  a.click?.();
  a.remove?.();
}

/** Prüft in der Android-App gegen lauscher.app/android/apk.json, ob eine neuere APK vorliegt. */
async function checkAndroidApkUpdate() {
  if (!isAndroidNativeApp()) return { kind: "apk", status: "unsupported" };
  if (typeof fetch !== "function") return { kind: "apk", status: "unsupported" };
  const abort = typeof AbortController === "function" ? new AbortController() : null;
  const timer = abort ? setTimeout(() => abort.abort(), PTR_APK_TIMEOUT_MS) : null;
  try {
    const response = await fetch(getAndroidApkInfoUrl(), {
      method: "GET",
      cache: "no-store",
      credentials: "omit",
      referrerPolicy: "no-referrer",
      ...(abort ? { signal: abort.signal } : {})
    });
    if (!response || !response.ok) return { kind: "apk", status: "offline" };
    const data = await response.json();
    const info = parseAndroidApkReleaseInfo(data);
    if (!info) return { kind: "apk", status: "current" };
    const localBuild = typeof LAUSCHER_VERSION !== "undefined" ? Number(LAUSCHER_VERSION?.build || 0) : 0;
    if (isNewerAndroidApkBuild(info.build, localBuild)) {
      return { kind: "apk", status: "available", version: info.version, build: info.build };
    }
    return { kind: "apk", status: "current", version: info.version, build: info.build };
  } catch (_) {
    return { kind: "apk", status: "offline" };
  } finally {
    if (timer) clearTimeout(timer);
  }
}

function getPullRefreshLabels() {
  const syncOn = typeof isDeviceSyncOn === "function" && isDeviceSyncOn();
  const canCheckUpdate = typeof isRunningInNativeApp === "function" && isRunningInNativeApp()
    ? isAndroidNativeApp()
    : (typeof navigator !== "undefined" && "serviceWorker" in navigator);
  return {
    pull: tr("Zum Aktualisieren ziehen", "Pull to refresh"),
    release: tr("Loslassen zum Aktualisieren", "Release to refresh"),
    working: syncOn && canCheckUpdate
      ? tr("Gleicht ab & prüft Version …", "Syncing & checking updates …")
      : syncOn
        ? tr("Gleicht ab …", "Syncing …")
        : canCheckUpdate
          ? tr("Prüft auf neue Version …", "Checking for updates …")
          : tr("Aktualisiert …", "Refreshing …"),
    downloading: tr("Neue Version wird geladen …", "Downloading new version …"),
    updating: tr("Neue Version wird installiert …", "Installing new version …")
  };
}

/** Fasst Sync- und Update-Ergebnis für Indikator, Ansage und optionalen Toast zusammen. */
function summarizePullRefreshOutcome(syncRes, updateRes) {
  const synced = Boolean(syncRes?.synced);
  const syncResult = syncRes?.result || "off";
  const updateStatus = updateRes?.status || "unsupported";
  const updateKind = updateRes?.kind || "pwa";

  // 1. Web/PWA: neue Version bereit zur sofortigen Installation
  if (updateKind === "pwa" && updateStatus === "ready") {
    return {
      phase: "updating",
      label: tr("Neue Version wird installiert …", "Installing new version …"),
      announce: tr("Neue Version wird installiert.", "Installing new version."),
      applyPwaWorker: updateRes.worker || null,
      apkAvailable: null,
      syncProblem: synced && syncResult !== "ok" ? syncResult : ""
    };
  }

  // 2. Android-App: neuere APK auf lauscher.app/android verfügbar
  if (updateKind === "apk" && updateStatus === "available") {
    const ver = updateRes.version || "";
    const label = ver
      ? tf("Version {ver} verfügbar", "Version {ver} available", { ver })
      : tr("Neue Version verfügbar", "New version available");
    return {
      phase: "complete",
      label,
      announce: "", // Der folgende Action-Toast übernimmt die Ansage
      applyPwaWorker: null,
      apkAvailable: { version: ver, build: updateRes.build || 0 },
      syncProblem: synced && syncResult !== "ok" ? syncResult : ""
    };
  }

  // 3. Offline oder Sync-Problem
  if (synced && syncResult !== "ok") {
    if (syncResult === "offline") {
      return {
        phase: "offline",
        label: tr("Keine Verbindung", "No connection"),
        announce: tr("Keine Verbindung zum Server.", "No connection to the server."),
        applyPwaWorker: null,
        apkAvailable: null,
        syncProblem: "offline"
      };
    }
    if (syncResult === "busy") {
      return {
        phase: "offline",
        label: tr("Abgleich wartet", "Sync waiting"),
        announce: tr("Der Abgleich wartet einen Moment.", "Sync is waiting a moment."),
        applyPwaWorker: null,
        apkAvailable: null,
        syncProblem: "busy"
      };
    }
    return {
      phase: "offline",
      label: tr("Abgleich fehlgeschlagen", "Sync failed"),
      announce: tr("Abgleich fehlgeschlagen.", "Sync failed."),
      applyPwaWorker: null,
      apkAvailable: null,
      syncProblem: syncResult
    };
  }

  if (!synced && (updateStatus === "offline" || updateStatus === "timeout")) {
    return {
      phase: "offline",
      label: tr("Keine Verbindung", "No connection"),
      announce: tr("Keine Verbindung zum Prüfen auf Updates.", "No connection to check for updates."),
      applyPwaWorker: null,
      apkAvailable: null,
      syncProblem: ""
    };
  }

  // 4. Erfolg & aktuell
  if (synced && syncResult === "ok") {
    const withVersionCheck = updateStatus === "current";
    const label = withVersionCheck
      ? tr("Abgeglichen · Aktuell", "Synced · Up to date")
      : tr("Abgeglichen", "Synced");
    return {
      phase: "complete",
      label,
      announce: withVersionCheck
        ? tr("Geräte abgeglichen. Lauscher ist auf dem neuesten Stand.", "Devices synced. Lauscher is up to date.")
        : tr("Geräte abgeglichen.", "Devices synced."),
      applyPwaWorker: null,
      apkAvailable: null,
      syncProblem: ""
    };
  }

  const label = tr("Auf dem neuesten Stand", "Up to date");
  return {
    phase: "complete",
    label,
    announce: tr("Lauscher ist auf dem neuesten Stand.", "Lauscher is up to date."),
    applyPwaWorker: null,
    apkAvailable: null,
    syncProblem: ""
  };
}

// ---------- UI & Animationssteuerung ----------

function getPullRefreshIndicatorEl() {
  return typeof document !== "undefined" ? document.getElementById("pullRefreshIndicator") : null;
}

function getActivePullRefreshViewEl() {
  if (typeof document === "undefined" || typeof state === "undefined" || !state) return null;
  if (!isPullToRefreshView(state.currentView)) return null;
  const stage = document.querySelector(".views-stage");
  if (!stage) return null;
  const el = stage.querySelector("main.view-container:not(.hidden):not(.view-leaving)");
  return el || null;
}

function setPullRefreshLabel(text) {
  const el = typeof document !== "undefined" ? document.getElementById("pullRefreshLabel") : null;
  if (el && el.textContent !== text) el.textContent = text;
}

function clearPullRefreshTimers() {
  clearTimeout(_ptrState.wheelIdleTimer);
  clearTimeout(_ptrState.settleTimer);
  clearTimeout(_ptrState.resultTimer);
  _ptrState.wheelIdleTimer = null;
  _ptrState.settleTimer = null;
  _ptrState.resultTimer = null;
}

function applyPullRefreshViewTransform(viewEl, px, { settling = false, wheel = false } = {}) {
  if (!viewEl) return;
  const reduced = typeof prefersReducedMotion === "function" && prefersReducedMotion();
  const offset = reduced ? 0 : Math.max(0, Math.min(PTR_MAX_PULL_PX, Number(px) || 0));
  viewEl.classList.toggle("is-ptr-settling", !reduced && settling);
  viewEl.classList.toggle("is-ptr-wheel", !reduced && wheel && !settling);
  if (offset > 0.25) {
    viewEl.classList.add("is-ptr-pulled");
    viewEl.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
  } else {
    viewEl.style.transform = "";
    if (!settling) {
      viewEl.classList.remove("is-ptr-pulled", "is-ptr-settling", "is-ptr-wheel");
    }
  }
}

function setPullRefreshIndicatorState(phase, { progress = 0, pullPx = 0, label = null } = {}) {
  const el = getPullRefreshIndicatorEl();
  if (!el) return;
  const clamped = Math.max(0, Math.min(1, Number(progress) || 0));
  const reduced = typeof prefersReducedMotion === "function" && prefersReducedMotion();

  el.classList.toggle("is-pulling", phase === "pulling");
  el.classList.toggle("is-wheel", phase === "pulling" && _ptrState.mode === "wheel");
  el.classList.toggle("is-armed", phase === "pulling" && clamped >= 1);
  el.classList.toggle("is-refreshing", phase === "refreshing");
  el.classList.toggle("is-updating", phase === "updating");
  el.classList.toggle("is-complete", phase === "complete");
  el.classList.toggle("is-offline", phase === "offline");
  el.classList.toggle("is-settling", phase === "settling");

  const arc = el.querySelector(".ptr-arc");
  if (arc) {
    if (phase === "pulling") {
      // Bogen füllt sich langsam proportional zum Zug (von 0 % auf 92 %)
      const dashOffset = PTR_ARC_CIRCUMFERENCE * (1 - clamped * 0.92);
      arc.style.strokeDasharray = String(PTR_ARC_CIRCUMFERENCE.toFixed(2));
      arc.style.strokeDashoffset = String(dashOffset.toFixed(2));
    } else if (phase === "complete" || phase === "offline") {
      arc.style.strokeDasharray = String(PTR_ARC_CIRCUMFERENCE.toFixed(2));
      arc.style.strokeDashoffset = "0";
    } else {
      arc.style.strokeDasharray = "";
      arc.style.strokeDashoffset = "";
    }
  }

  if (phase === "pulling" && !reduced) {
    const travel = Math.min(18, Math.max(0, (pullPx - 24) * 0.34));
    const scale = 0.92 + 0.08 * clamped;
    el.style.setProperty("--ptr-y", `${travel.toFixed(1)}px`);
    el.style.setProperty("--ptr-scale", scale.toFixed(3));
  } else {
    el.style.removeProperty("--ptr-y");
    el.style.removeProperty("--ptr-scale");
  }

  if (label !== null) setPullRefreshLabel(label);
}

/** Bricht jede laufende Zug- oder Rücklaufbewegung sofort ab (z. B. beim Ansichtswechsel). */
function resetPullToRefresh() {
  clearPullRefreshTimers();
  _ptrState.runId += 1;
  _ptrState.touch = null;
  _ptrState.rawWheelPull = 0;
  _ptrState.armed = false;
  _ptrState.pullPx = 0;
  _ptrState.mode = null;
  _ptrState.phase = "idle";
  if (_ptrState.viewEl) {
    _ptrState.viewEl.style.transform = "";
    _ptrState.viewEl.classList.remove("is-ptr-pulled", "is-ptr-settling", "is-ptr-wheel");
    _ptrState.viewEl = null;
  }
  setPullRefreshIndicatorState("idle");
}

function settlePullToRefreshToIdle() {
  clearPullRefreshTimers();
  const viewEl = _ptrState.viewEl;
  const reduced = typeof prefersReducedMotion === "function" && prefersReducedMotion();
  _ptrState.touch = null;
  _ptrState.rawWheelPull = 0;
  _ptrState.armed = false;
  _ptrState.pullPx = 0;
  _ptrState.mode = null;

  if (!viewEl || reduced) {
    _ptrState.phase = "idle";
    if (viewEl) {
      viewEl.style.transform = "";
      viewEl.classList.remove("is-ptr-pulled", "is-ptr-settling", "is-ptr-wheel");
    }
    _ptrState.viewEl = null;
    setPullRefreshIndicatorState("idle");
    return;
  }

  _ptrState.phase = "settling";
  setPullRefreshIndicatorState("settling");
  applyPullRefreshViewTransform(viewEl, 0, { settling: true });
  _ptrState.settleTimer = setTimeout(() => {
    _ptrState.settleTimer = null;
    if (_ptrState.phase !== "settling") return;
    _ptrState.phase = "idle";
    viewEl.style.transform = "";
    viewEl.classList.remove("is-ptr-pulled", "is-ptr-settling", "is-ptr-wheel");
    _ptrState.viewEl = null;
    setPullRefreshIndicatorState("idle");
  }, PTR_SETTLE_MS);
}

// ---------- Guard-Prüfungen ----------

function isInteractivePullBlockTarget(target) {
  let node = target;
  while (node && node !== document.body && node !== document.documentElement) {
    if (node.dataset?.noPullRefresh === "true") return true;
    const tag = (node.tagName || "").toUpperCase();
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || node.isContentEditable) return true;
    node = node.parentElement || node.parentNode || null;
  }
  return false;
}

function hasScrolledVerticalAncestor(target, viewEl) {
  let node = target;
  while (node && node !== viewEl && node !== document.body && node !== document.documentElement) {
    if (node.nodeType === 1 && typeof window !== "undefined" && typeof window.getComputedStyle === "function") {
      const style = window.getComputedStyle(node);
      if (style && (style.overflowY === "auto" || style.overflowY === "scroll")) {
        if (node.scrollHeight > node.clientHeight + 2 && node.scrollTop > 1) return true;
      }
    }
    node = node.parentElement || node.parentNode || null;
  }
  return false;
}

function canStartPullToRefresh(target) {
  if (!PULL_TO_REFRESH_ENABLED) return null;
  if (_ptrState.phase !== "idle") return null;
  if (typeof state === "undefined" || !state || !isPullToRefreshView(state.currentView)) return null;
  if (state.exam?.active || state.dailyRound?.active || state.practiceMix?.active || state.customThemeEditor?.open) return null;
  if (typeof getOpenModalName === "function" && getOpenModalName() !== null) return null;
  if (typeof hasOpenTransientPopover === "function" && hasOpenTransientPopover()) return null;
  if (typeof isPagePinchZoomed === "function" && isPagePinchZoomed()) return null;

  const splash = document.getElementById("startupSplash");
  if (splash && !splash.classList.contains("splash-hidden")) return null;
  const welcome = document.getElementById("welcomeOnboarding");
  if (welcome && !welcome.classList.contains("hidden")) return null;

  const viewEl = getActivePullRefreshViewEl();
  if (!viewEl) return null;
  if (target && !viewEl.contains(target)) return null;
  if (viewEl.scrollTop > 1) return null;
  if (target && (isInteractivePullBlockTarget(target) || hasScrolledVerticalAncestor(target, viewEl))) return null;
  return viewEl;
}

// ---------- Ausführen: Geräte-Abgleich + Versionsprüfung ----------

function getPullRefreshReturnTarget() {
  if (typeof state === "undefined" || !state) return null;
  const view = state.currentView;
  if (!isPullToRefreshView(view)) return null;
  const payload = { view };
  if (view === "category" && state.activeCategory) {
    payload.category = state.activeCategory;
    if (state.activeCategorySection) payload.sectionId = state.activeCategorySection;
  }
  if (view === "path-detail" && state.learningPathViewId) {
    payload.pathId = state.learningPathViewId;
  }
  return payload;
}

function showAndroidApkUpdateToast(version) {
  if (typeof showAppToast !== "function") return;
  const msg = version
    ? tf("Neue Android-Version {ver} verfügbar.", "New Android version {ver} available.", { ver: version })
    : tr("Eine neue Android-Version ist verfügbar.", "A new Android version is available.");
  showAppToast(msg, "success", 12000, {
    actionLabel: tr("Herunterladen", "Download"),
    onAction: openAndroidDownloadPage
  });
}

/** Führt Abgleich und Versionsprüfung parallel aus und liefert das zusammengefasste Ergebnis. */
async function executePullRefreshCycle({ onPhaseLabel } = {}) {
  const syncOn = typeof isDeviceSyncOn === "function" && isDeviceSyncOn();
  const syncPromise = syncOn && typeof runDeviceSync === "function"
    ? runDeviceSync({ manual: true })
        .then(done => ({ synced: true, result: done?.result || "offline" }))
        .catch(() => ({ synced: true, result: "offline" }))
    : Promise.resolve({ synced: false, result: "off" });

  let updatePromise;
  if (typeof isRunningInNativeApp === "function" && isRunningInNativeApp()) {
    updatePromise = isAndroidNativeApp()
      ? checkAndroidApkUpdate()
      : Promise.resolve({ kind: "ios", status: "unsupported" });
  } else if (typeof checkForPwaUpdateNow === "function") {
    updatePromise = checkForPwaUpdateNow({
      timeoutMs: PTR_SW_TIMEOUT_MS,
      onStateChange: (phase) => {
        if (phase === "downloading" && typeof onPhaseLabel === "function") {
          onPhaseLabel(getPullRefreshLabels().downloading);
        }
      }
    }).then(res => ({ kind: "pwa", ...res }))
      .catch(() => ({ kind: "pwa", status: "offline" }));
  } else {
    updatePromise = Promise.resolve({ kind: "pwa", status: "unsupported" });
  }

  const [syncRes, updateRes] = await Promise.all([syncPromise, updatePromise]);
  return summarizePullRefreshOutcome(syncRes, updateRes);
}

async function triggerPullToRefresh() {
  clearPullRefreshTimers();
  const viewEl = _ptrState.viewEl || getActivePullRefreshViewEl();
  if (!viewEl) {
    resetPullToRefresh();
    return;
  }

  const runId = ++_ptrState.runId;
  const reduced = typeof prefersReducedMotion === "function" && prefersReducedMotion();
  const labels = getPullRefreshLabels();
  const returnTarget = getPullRefreshReturnTarget();

  _ptrState.viewEl = viewEl;
  _ptrState.phase = "refreshing";
  _ptrState.touch = null;
  _ptrState.rawWheelPull = 0;
  _ptrState.armed = false;
  _ptrState.pullPx = PTR_HOLD_PX;

  setPullRefreshIndicatorState("refreshing", { label: labels.working });
  applyPullRefreshViewTransform(viewEl, PTR_HOLD_PX, { settling: true });
  if (typeof announceForScreenReader === "function") {
    announceForScreenReader(labels.working, { regionId: "a11yToastAnnouncer" });
  }

  const startedAt = Date.now();
  const outcome = await executePullRefreshCycle({
    onPhaseLabel: (text) => {
      if (_ptrState.runId !== runId) return;
      setPullRefreshLabel(text);
    }
  });
  if (_ptrState.runId !== runId) return;

  // Mindestdauer einhalten, damit die Animation ruhig, flüssig und ohne Flackern abläuft
  const minMs = reduced ? PTR_MIN_REDUCED_REFRESH_MS : PTR_MIN_REFRESH_MS;
  const waitMs = Math.max(0, minMs - (Date.now() - startedAt));
  if (waitMs > 0) {
    await new Promise(resolve => setTimeout(resolve, waitMs));
  }
  if (_ptrState.runId !== runId) return;

  // Fall 1: Web/PWA-Update gefunden und fertig geladen → nach kurzem Atemzug installieren & neu laden
  if (outcome.phase === "updating" && typeof activateManualPwaUpdate === "function") {
    _ptrState.phase = "updating";
    setPullRefreshIndicatorState("updating", { label: outcome.label });
    if (outcome.announce && typeof announceForScreenReader === "function") {
      announceForScreenReader(outcome.announce, { regionId: "a11yToastAnnouncer" });
    }
    const pauseMs = reduced ? 80 : PTR_UPDATE_PAUSE_MS;
    await new Promise(resolve => setTimeout(resolve, pauseMs));
    if (_ptrState.runId !== runId) return;
    const activated = activateManualPwaUpdate(outcome.applyPwaWorker, { returnTarget });
    if (activated) return;
    // Falls ein anderer Schutz die sofortige Übernahme gebremst hat, ruhig abschließen
    outcome.phase = "complete";
    outcome.label = tr("Update beim nächsten Start bereit", "Update ready on next open");
    outcome.announce = outcome.label;
  }

  // Fall 2: Ergebnis in der Kapsel zeigen (Häkchen oder Offline-Zeichen), kurz ruhen lassen, dann weich zurückgleiten
  _ptrState.phase = outcome.phase === "offline" ? "offline" : "complete";
  setPullRefreshIndicatorState(_ptrState.phase, { label: outcome.label });
  if (outcome.announce && typeof announceForScreenReader === "function") {
    announceForScreenReader(outcome.announce, { regionId: "a11yToastAnnouncer" });
  }

  const holdMs = _ptrState.phase === "offline" ? PTR_OFFLINE_HOLD_MS : PTR_RESULT_HOLD_MS;
  _ptrState.resultTimer = setTimeout(() => {
    _ptrState.resultTimer = null;
    if (_ptrState.runId !== runId) return;
    settlePullToRefreshToIdle();
    if (outcome.apkAvailable) {
      showAndroidApkUpdateToast(outcome.apkAvailable.version);
    } else if (
      outcome.syncProblem &&
      !["offline", "busy", "ended"].includes(outcome.syncProblem) &&
      typeof getDeviceSyncProblemText === "function" &&
      typeof showAppToast === "function"
    ) {
      const detail = getDeviceSyncProblemText(outcome.syncProblem);
      if (detail) showAppToast(detail, "error", 6000);
    }
  }, reduced ? Math.min(holdMs, 650) : holdMs);
}

// ---------- Fortschritt während Touch- & Wheel-Zug ----------

function dismissNonActionToastForPullRefresh() {
  if (typeof document === "undefined" || typeof hideAppToast !== "function") return;
  const toast = document.getElementById("appToast");
  if (toast && toast.classList.contains("is-visible") && !toast.classList.contains("has-action")) {
    hideAppToast();
  }
}

function updatePullRefreshProgress(viewEl, pullPx, mode) {
  dismissNonActionToastForPullRefresh();
  const progress = Math.max(0, Math.min(1, pullPx / PTR_TRIGGER_PX));
  const wasArmed = _ptrState.armed;
  const nowArmed = progress >= 1;
  const labels = getPullRefreshLabels();

  _ptrState.viewEl = viewEl;
  _ptrState.phase = "pulling";
  _ptrState.mode = mode;
  _ptrState.pullPx = pullPx;
  _ptrState.armed = nowArmed;

  applyPullRefreshViewTransform(viewEl, pullPx, { wheel: mode === "wheel" });
  setPullRefreshIndicatorState("pulling", {
    progress,
    pullPx,
    label: nowArmed ? labels.release : labels.pull
  });

  if (nowArmed && !wasArmed && typeof playLightImpact === "function") {
    playLightImpact();
  }
}

// ---------- Initialisierung: Touch + Mausrad/Trackpad ----------

function initPullToRefresh() {
  if (!PULL_TO_REFRESH_ENABLED || _ptrState.listenersBound || typeof document === "undefined") return;
  const stage = document.querySelector(".views-stage");
  if (!stage) return;
  _ptrState.listenersBound = true;

  // Scroll-Zeitpunkt je Ansicht merken → schützt Trackpad/Mausrad zuverlässig vor Momentum-Fehlauslösern
  stage.addEventListener("scroll", (e) => {
    const target = e.target;
    if (target && target.classList?.contains("view-container") && target.scrollTop > 2) {
      _ptrState.lastScrolledByView.set(target, Date.now());
      if (_ptrState.phase === "pulling" && _ptrState.viewEl === target) {
        settlePullToRefreshToIdle();
      }
    }
  }, { capture: true, passive: true });

  // ----- Touch (Handy, Tablet, Touch-Display) -----
  stage.addEventListener("touchstart", (e) => {
    if (!e.touches || e.touches.length !== 1) {
      _ptrState.touch = null;
      return;
    }
    const viewEl = canStartPullToRefresh(e.target);
    if (!viewEl) {
      _ptrState.touch = null;
      return;
    }
    const t = e.touches[0];
    _ptrState.touch = {
      startX: t.clientX,
      startY: t.clientY,
      viewEl,
      engaged: false,
      aborted: false
    };
  }, { passive: true });

  stage.addEventListener("touchmove", (e) => {
    const tracker = _ptrState.touch;
    if (!tracker || tracker.aborted) return;
    if (!e.touches || e.touches.length !== 1 || _ptrState.phase === "refreshing" || _ptrState.phase === "updating") {
      tracker.aborted = true;
      if (_ptrState.phase === "pulling") settlePullToRefreshToIdle();
      return;
    }
    const t = e.touches[0];
    const dx = t.clientX - tracker.startX;
    const dy = t.clientY - tracker.startY;

    if (!tracker.engaged) {
      // Hochscrollen oder waagerechtes Tab-Wischen bricht sofort ab
      if (dy < -4 || (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 0.9)) {
        tracker.aborted = true;
        return;
      }
      if (tracker.viewEl.scrollTop > 1) {
        tracker.aborted = true;
        return;
      }
      if (dy >= PTR_TOUCH_DEADZONE_PX && dy > Math.abs(dx) * 1.35) {
        tracker.engaged = true;
      } else {
        return;
      }
    }

    if (dy <= 0) {
      if (_ptrState.phase === "pulling") {
        updatePullRefreshProgress(tracker.viewEl, 0, "touch");
      }
      return;
    }

    if (e.cancelable) e.preventDefault();
    const pullPx = computePullRefreshOffset(dy - PTR_TOUCH_DEADZONE_PX);
    updatePullRefreshProgress(tracker.viewEl, pullPx, "touch");
  }, { passive: false });

  const endTouch = () => {
    const tracker = _ptrState.touch;
    _ptrState.touch = null;
    if (!tracker || !tracker.engaged || _ptrState.phase !== "pulling") return;
    if (_ptrState.armed) {
      triggerPullToRefresh();
    } else {
      settlePullToRefreshToIdle();
    }
  };
  stage.addEventListener("touchend", endTouch, { passive: true });
  stage.addEventListener("touchcancel", () => {
    _ptrState.touch = null;
    if (_ptrState.phase === "pulling") settlePullToRefreshToIdle();
  }, { passive: true });

  // ----- Mausrad & Trackpad (Desktop) -----
  stage.addEventListener("wheel", (e) => {
    // Trackpad-Pinch-Zoom (ctrlKey) oder überwiegend horizontales Scrollen nie abfangen
    if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

    const deltaY = normalizeWheelDeltaY(e);
    if (deltaY === 0) return;

    // Während eines laufenden Refreshs am oberen Anschlag kein Sprung
    if (_ptrState.phase === "refreshing" || _ptrState.phase === "updating") {
      if (deltaY < 0 && _ptrState.viewEl?.scrollTop <= 1 && e.cancelable) e.preventDefault();
      return;
    }

    // Schon im Wheel-Pull: nach unten scrollen zieht den Indikator wieder zurück
    if (_ptrState.phase === "pulling" && _ptrState.mode === "wheel") {
      if (deltaY > 0) {
        _ptrState.rawWheelPull = Math.max(0, _ptrState.rawWheelPull - Math.min(PTR_WHEEL_STEP_CAP, deltaY) * 1.1);
        if (_ptrState.rawWheelPull <= 2) {
          settlePullToRefreshToIdle();
          return;
        }
        if (e.cancelable) e.preventDefault();
        const pullPx = computePullRefreshOffset(_ptrState.rawWheelPull);
        updatePullRefreshProgress(_ptrState.viewEl, pullPx, "wheel");
        scheduleWheelIdleRelease();
        return;
      }

      if (e.cancelable) e.preventDefault();
      const step = Math.min(PTR_WHEEL_STEP_CAP, -deltaY) * PTR_WHEEL_SCALE;
      _ptrState.rawWheelPull += step;
      const pullPx = computePullRefreshOffset(_ptrState.rawWheelPull);
      updatePullRefreshProgress(_ptrState.viewEl, pullPx, "wheel");
      if (pullPx >= PTR_TRIGGER_PX * PTR_WHEEL_AUTO_TRIGGER_RATIO) {
        triggerPullToRefresh();
      } else {
        scheduleWheelIdleRelease();
      }
      return;
    }

    // Neu starten: nur bei negativem deltaY (weiter nach oben scrollen) am oberen Anschlag
    if (deltaY >= 0 || _ptrState.phase !== "idle") return;
    const viewEl = canStartPullToRefresh(e.target);
    if (!viewEl) return;

    // Momentum-Schutz: Wenn die Ansicht gerade erst nach oben gescrollt wurde, erst kurz ruhen lassen
    const lastScrolled = _ptrState.lastScrolledByView.get(viewEl) || 0;
    if (Date.now() - lastScrolled < PTR_WHEEL_TOP_SETTLE_MS) return;

    if (e.cancelable) e.preventDefault();
    _ptrState.rawWheelPull = Math.min(PTR_WHEEL_STEP_CAP, -deltaY) * PTR_WHEEL_SCALE;
    const pullPx = computePullRefreshOffset(_ptrState.rawWheelPull);
    updatePullRefreshProgress(viewEl, pullPx, "wheel");
    scheduleWheelIdleRelease();
  }, { passive: false });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden" && (_ptrState.phase === "pulling" || _ptrState.phase === "settling")) {
      resetPullToRefresh();
    }
  });
}

function scheduleWheelIdleRelease() {
  clearTimeout(_ptrState.wheelIdleTimer);
  _ptrState.wheelIdleTimer = setTimeout(() => {
    _ptrState.wheelIdleTimer = null;
    if (_ptrState.phase !== "pulling" || _ptrState.mode !== "wheel") return;
    if (_ptrState.armed) {
      triggerPullToRefresh();
    } else {
      settlePullToRefreshToIdle();
    }
  }, PTR_WHEEL_IDLE_MS);
}
