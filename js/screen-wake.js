/**
 * Lauscher • Bildschirm anlassen: Wer nur zuhört, tippt minutenlang nicht. Ohne Sperre schaltet das Handy den Bildschirm ab,
 * und damit endet auch der Klang. keepScreenAwake(wer, true) hält ihn an, solange mindestens einer ihn braucht
 * („Nur hören“, „Heute nur hören“, Prüfungsdiktat, Metronom, Rhythmus-Rad, Bordun, Einsingen und Stimmgerät).
 * In den Apps schaltet das native Plugin „LauscherScreen“ (scripts/android/ScreenWakePlugin.java, scripts/ios/ScreenWakePlugin.swift),
 * weil die Sperre des Browsers in der WebView nicht überall greift. Im Browser gilt navigator.wakeLock.
 */
"use strict";

const SCREEN_WAKE_MAX_MS = 60 * 60 * 1000;   // „Nur hören“ endet außer beim Nachhören nie von selbst: Nach einer Stunde darf der Bildschirm wieder ausgehen

const screenWakeOwners = new Map();          // wer den Bildschirm braucht → Timer für die Höchstdauer
let screenWakeLock = null;
let screenWakePending = false;
let screenWakeNativeOn = null;               // zuletzt an die App gemeldeter Stand, null: noch nichts gemeldet

function keepScreenAwake(owner, needed) {
  clearTimeout(screenWakeOwners.get(owner));
  screenWakeOwners.delete(owner);
  if (needed) screenWakeOwners.set(owner, setTimeout(() => keepScreenAwake(owner, false), SCREEN_WAKE_MAX_MS));
  void syncScreenWakeLock();
}

/** true, wenn die App den Bildschirm selbst anhält. Ältere Apps ohne das Plugin nehmen den Weg des Browsers. */
function syncNativeScreenWake() {
  const plugin = getCapacitorNativePlugin("LauscherScreen");
  if (typeof plugin?.setKeepAwake !== "function") return false;
  const enabled = screenWakeOwners.size > 0;
  if (enabled !== screenWakeNativeOn) {
    screenWakeNativeOn = enabled;
    Promise.resolve(plugin.setKeepAwake({ enabled })).catch(() => { screenWakeNativeOn = null; });
  }
  return true;
}

async function syncScreenWakeLock() {
  if (syncNativeScreenWake()) return;
  if (!screenWakeOwners.size) {
    const lock = screenWakeLock;
    screenWakeLock = null;
    try { await lock?.release(); } catch (_) {}
    return;
  }
  // Im Hintergrund gibt der Browser die Sperre selbst frei, bei der Rückkehr wird sie neu geholt
  if (screenWakePending || (screenWakeLock && !screenWakeLock.released) || document.visibilityState === "hidden") return;
  screenWakePending = true;
  try {
    screenWakeLock = await navigator.wakeLock?.request?.("screen") || null;
  } catch (_) {
    screenWakeLock = null;                   // etwa im Energiesparmodus: Es geht auch ohne
  }
  screenWakePending = false;
  // Inzwischen beendet: gleich wieder freigeben, sonst bleibt der Bildschirm an
  if (!screenWakeOwners.size && screenWakeLock) await syncScreenWakeLock();
}

function initScreenWake() {
  syncNativeScreenWake();                    // nach einem Neuladen der WebView steht die App sonst noch auf „an“
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && screenWakeOwners.size) void syncScreenWakeLock();
  });
}
