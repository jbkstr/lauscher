/**
 * Lauscher • Bildschirm anlassen: Wer nur zuhört, tippt minutenlang nicht. Ohne Sperre schaltet das Handy den Bildschirm ab,
 * und damit endet auch der Klang. keepScreenAwake(wer, true) hält ihn an, solange mindestens einer ihn braucht
 * („Nur hören“ in den Übungen, „Heute nur hören“).
 */
"use strict";

const SCREEN_WAKE_MAX_MS = 60 * 60 * 1000;   // „Nur hören“ endet außer beim Nachhören nie von selbst: Nach einer Stunde darf der Bildschirm wieder ausgehen

const screenWakeOwners = new Map();          // wer den Bildschirm braucht → Timer für die Höchstdauer
let screenWakeLock = null;
let screenWakePending = false;

function keepScreenAwake(owner, needed) {
  clearTimeout(screenWakeOwners.get(owner));
  screenWakeOwners.delete(owner);
  if (needed) screenWakeOwners.set(owner, setTimeout(() => keepScreenAwake(owner, false), SCREEN_WAKE_MAX_MS));
  void syncScreenWakeLock();
}

async function syncScreenWakeLock() {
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
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && screenWakeOwners.size) void syncScreenWakeLock();
  });
}
