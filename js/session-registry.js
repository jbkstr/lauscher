/**
 * Lauscher • Zentrale Audio- & Sitzungs-Registry
 *
 * Jede Klang-, Timer- oder Mikrofon-Sitzung registriert sich einmalig direkt in ihrem Modul via
 * `registerAudioSession(id, { stop, isActive, blocksPwaUpdate, stopOnInterrupt, order })`.
 * Dadurch speist dieselbe Quelle automatisch:
 *   1. den Hintergrund- und Unterbrechungs-Stopp (`stopAllAudioSessionsForBackground` in js/navigation.js),
 *   2. die PWA-Update-Sperre (`canApplyPwaUpdateNow` in app.js),
 * ohne dass zentrale Knotenfunktionen manuelle `typeof`-Listen pflegen müssen.
 */
"use strict";

const _registeredAudioSessions = new Map();
let _audioSessionSeq = 0;

function registerAudioSession(id, config) {
  const key = typeof id === "string" ? id.trim() : "";
  if (!key) {
    throw new Error("registerAudioSession: id muss ein nicht-leerer String sein.");
  }
  if (!config || typeof config !== "object") {
    throw new Error(`registerAudioSession("${key}"): Konfiguration muss ein Objekt sein.`);
  }
  if (typeof config.stop !== "function") {
    throw new Error(`registerAudioSession("${key}"): stop muss eine Funktion sein.`);
  }
  if (config.isActive !== undefined && config.isActive !== null && typeof config.isActive !== "function") {
    throw new Error(`registerAudioSession("${key}"): isActive muss eine Funktion sein.`);
  }
  if (config.order !== undefined && (typeof config.order !== "number" || !Number.isFinite(config.order))) {
    throw new Error(`registerAudioSession("${key}"): order muss eine endliche Zahl sein.`);
  }

  const prev = _registeredAudioSessions.get(key);
  const entry = {
    id: key,
    stop: config.stop,
    isActive: typeof config.isActive === "function" ? config.isActive : null,
    blocksPwaUpdate: config.blocksPwaUpdate !== undefined ? Boolean(config.blocksPwaUpdate) : true,
    stopOnInterrupt: config.stopOnInterrupt !== undefined ? Boolean(config.stopOnInterrupt) : true,
    order: config.order !== undefined ? config.order : 0,
    _seq: prev ? prev._seq : ++_audioSessionSeq
  };
  _registeredAudioSessions.set(key, entry);
  return {
    id: entry.id,
    stop: entry.stop,
    isActive: entry.isActive,
    blocksPwaUpdate: entry.blocksPwaUpdate,
    stopOnInterrupt: entry.stopOnInterrupt,
    order: entry.order
  };
}

function unregisterAudioSession(id) {
  const key = typeof id === "string" ? id.trim() : "";
  if (!key) return false;
  return _registeredAudioSessions.delete(key);
}

function getRegisteredAudioSessions() {
  return Array.from(_registeredAudioSessions.values())
    .sort((a, b) => (a.order - b.order) || (a._seq - b._seq))
    .map((entry) => ({
      id: entry.id,
      stop: entry.stop,
      isActive: entry.isActive,
      blocksPwaUpdate: entry.blocksPwaUpdate,
      stopOnInterrupt: entry.stopOnInterrupt,
      order: entry.order
    }));
}

function stopRegisteredAudioSessions(options = {}) {
  const isInterrupted = options?.reason === "interrupted";
  const entries = getRegisteredAudioSessions();
  for (const entry of entries) {
    if (isInterrupted && !entry.stopOnInterrupt) continue;
    try {
      entry.stop(options);
    } catch (_) {
      // Ein Fehler in einer Sitzung darf nachfolgende Sitzungen nie am Stoppen hindern
    }
  }
}

function hasActiveRegisteredSession(options = {}) {
  const forPwaUpdate = Boolean(options?.forPwaUpdate);
  for (const entry of _registeredAudioSessions.values()) {
    if (forPwaUpdate && !entry.blocksPwaUpdate) continue;
    if (typeof entry.isActive !== "function") continue;
    try {
      if (entry.isActive()) return true;
    } catch (_) {
      // Defekte Statusprüfung einer einzelnen Sitzung soll andere nicht blockieren
    }
  }
  return false;
}
