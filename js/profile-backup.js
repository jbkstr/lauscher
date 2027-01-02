/**
 * Lauscher • Profil-Sicherung (Export/Import), Rettung & Multi-Tab-Schutz
 *
 * Enthält JSON-Sicherung, Teilen/Speichern (Web & Capacitor), Import-Prüfung
 * samt Bestätigungsdialog, Rettung beschädigter Profile sowie storage-Sync
 * zwischen Tabs. Wird direkt nach js/profile.js geladen.
 */

"use strict";

// Format-Version der Sicherungsdatei (lauscher-profil-JJJJ-MM-TT.json)
const PROFILE_BACKUP_FORMAT_VERSION = 2;

function exportUserProfileJSON() {
  const cleanProf = sanitizeUserProfile(state.profile);
  cleanProf.customThemes = cleanProf.customThemes.map(t => t ? {
    id: t.id,
    slotIndex: t.slotIndex,
    name: t.name,
    colors: t.colors,
    updatedAt: t.updatedAt
  } : null);
  // Übungsstand immer frisch aus den aktuellen Einstellungen (auch wenn seit dem Start nichts geübt wurde)
  if (typeof snapshotPracticeSettings === "function" && !state.exam?.active) {
    cleanProf.practice = snapshotPracticeSettings();
  }
  // Woher die Übungsstatistik stammt, damit beim Zusammenführen nichts doppelt zählt (js/profile-merge.js)
  cleanProf.practiceShares = buildPracticeSharesForExport(state.profile);
  // Version 2: komplette Sicherung für den Gerätewechsel. profile enthält Profil, Übungsstand (practice),
  // Prüfungsverlauf (examHistory), Hörvergleiche und Meilensteine (achievements); display die Darstellung;
  // reminders die lokalen Übe-Erinnerungen (Tage, Uhrzeit, Aktiv-Status).
  // Bewusst nicht enthalten: gerätespezifische Werte wie die Tap-Latenz.
  const reminderPrefs = typeof getReminderPrefs === "function" && typeof sanitizeReminderPrefs === "function"
    ? sanitizeReminderPrefs(getReminderPrefs())
    : null;
  const payload = {
    app: "Lauschebaer",
    version: PROFILE_BACKUP_FORMAT_VERSION,
    exportedAt: new Date().toISOString(),
    appVersion: typeof LAUSCHER_VERSION === "object" ? `${LAUSCHER_VERSION.name} (${LAUSCHER_VERSION.build})` : "",
    progressStored: true,
    display: {
      appearance: state.settings.appearance,
      theme: state.settings.theme,
      language: state.settings.language,
      autoNextAfterCorrect: state.settings.autoNextAfterCorrect !== false,
      playCorrectAnswerAudio: state.settings.playCorrectAnswerAudio !== false,
      playWrongAnswerCompare: shouldPlayWrongAnswerCompare(),
      explorerMode: Boolean(state.settings.explorerMode)
    },
    ...(reminderPrefs ? { reminders: reminderPrefs } : {}),
    profile: cleanProf
  };
  return JSON.stringify(payload, null, 2);
}

/** Berechnet die aus einer Sicherung übernehmbaren Darstellungs-Einstellungen (ohne Nebenwirkungen). */
function resolveImportedDisplayPrefs(display) {
  const s = state.settings;
  const nextAutoNext = typeof display?.autoNextAfterCorrect === "boolean"
    ? display.autoNextAfterCorrect
    : (s.autoNextAfterCorrect !== false);
  const nextAnswerAudio = typeof display?.playCorrectAnswerAudio === "boolean"
    ? display.playCorrectAnswerAudio
    : (s.playCorrectAnswerAudio !== false);
  const nextWrongCompare = typeof display?.playWrongAnswerCompare === "boolean"
    ? display.playWrongAnswerCompare
    : (s.playWrongAnswerCompare !== false);
  const nextAppearance = VALID_APPEARANCES.includes(display?.appearance)
    ? display.appearance
    : s.appearance;
  let nextExplorerMode = Boolean(s.explorerMode);
  if (typeof display?.explorerMode === "boolean") {
    const pinLocked = typeof isExplorerPinLockActive === "function" && isExplorerPinLockActive();
    if (!pinLocked) {
      nextExplorerMode = display.explorerMode;
    }
  }
  // Theme nur, wenn es mit dem geladenen Profil verfügbar ist (Bonus-Theme freigeschaltet, eigenes Theme vorhanden, im Entdecker-Modus erlaubt)
  const theme = display?.theme;
  const bonusInfo = typeof getBonusThemeLockInfo === "function" ? getBonusThemeLockInfo(theme) : { isBonus: false };
  const allowedInExplorer = !nextExplorerMode
    || typeof isThemeAllowedInExplorer !== "function"
    || isThemeAllowedInExplorer(theme, true);
  const themeOk = ALL_VALID_THEMES.includes(theme)
    && allowedInExplorer
    && !(bonusInfo.isBonus && !bonusInfo.unlocked)
    && (!CUSTOM_THEME_SLOT_IDS.includes(theme) || Boolean(getCustomThemeEntry(theme)));
  let nextTheme = s.theme;
  if (themeOk) {
    nextTheme = theme;
  } else if (nextExplorerMode && typeof isThemeAllowedInExplorer === "function" && !isThemeAllowedInExplorer(s.theme, true)) {
    nextTheme = "waldlichtung";
  }
  const normalizedLang = typeof normalizeAppLanguage === "function" ? normalizeAppLanguage(display?.language) : null;
  const nextLanguage = normalizedLang || s.language;
  return {
    appearance: nextAppearance,
    theme: nextTheme,
    language: nextLanguage,
    autoNextAfterCorrect: nextAutoNext,
    playCorrectAnswerAudio: nextAnswerAudio,
    playWrongAnswerCompare: nextWrongCompare,
    explorerMode: nextExplorerMode
  };
}

/** Darstellung aus einer Sicherung übernehmen (Theme, Hell/Dunkel, Sprache, Automatisch weiter, Notenton). */
function applyImportedDisplayPrefs(display) {
  if (!display || typeof display !== "object") return;
  const resolved = resolveImportedDisplayPrefs(display);
  if (resolved.autoNextAfterCorrect !== (state.settings.autoNextAfterCorrect !== false)) {
    setAutoNextPreference(resolved.autoNextAfterCorrect);
  }
  if (resolved.playCorrectAnswerAudio !== (state.settings.playCorrectAnswerAudio !== false)) {
    setPlayCorrectAnswerAudioPreference(resolved.playCorrectAnswerAudio);
  }
  if (resolved.playWrongAnswerCompare !== shouldPlayWrongAnswerCompare()) {
    setWrongAnswerComparePreference(resolved.playWrongAnswerCompare);
  }
  state.settings.appearance = resolved.appearance;
  state.settings.explorerMode = resolved.explorerMode;
  state.settings.theme = resolved.theme;
  saveVisualPrefs(state.settings.appearance, state.settings.theme, state.settings.language);
  if (typeof syncExplorerModeUI === "function") syncExplorerModeUI();
  if (resolved.language && resolved.language !== state.settings.language) {
    setLanguagePreference(resolved.language);
  }
}

// ---------- Profil-Sicherung (Export) ----------
// iOS-App: „Profil sichern“ (und beschädigte Profilkopien) öffnen direkt das System-Teilen-Menü
// (z. B. „In Dateien sichern“), ohne in den privaten App-Ordner (DOCUMENTS) zu schreiben.
// Android-App & mobile Browser mit Web Share: Auswahl zwischen lokalem Speichern
// (Android: Dokumente/Lauscher/…, Browser: Download) und System-Teilen-Menü.
// Desktop: direkter lokaler Download mit In-App-Bestätigung.
function getCapacitorNativePlugin(name) {
  if (typeof window === "undefined") return null;
  const cap = window.Capacitor;
  if (!cap || typeof cap.isNativePlatform !== "function" || !cap.isNativePlatform()) return null;
  return cap.Plugins?.[name] || null;
}

function isNativeIOSProfileApp() {
  if (typeof window === "undefined") return false;
  const cap = window.Capacitor;
  if (!cap || typeof cap.isNativePlatform !== "function" || !cap.isNativePlatform()) return false;
  return typeof cap.getPlatform === "function" && cap.getPlatform() === "ios";
}

// ---------- Speicher-Persistenz (Safari/iOS) ----------
// Safari löscht script-beschreibbaren Speicher (localStorage) von Seiten, die 7 Tage lang nicht
// geöffnet wurden. Home-Bildschirm-Web-Apps und die native App sind davon ausgenommen.
function isStandaloneWebApp() {
  try {
    if (typeof navigator !== "undefined" && navigator.standalone === true) return true;
    return Boolean(window.matchMedia?.("(display-mode: standalone)")?.matches);
  } catch (_) {
    return false;
  }
}

async function initStoragePersistence() {
  const isNative = Boolean(window.Capacitor?.isNativePlatform?.());
  let persisted = false;
  try {
    const storage = typeof navigator !== "undefined" ? navigator.storage : null;
    if (!isNative && storage && typeof storage.persist === "function") {
      persisted = typeof storage.persisted === "function" ? await storage.persisted() : false;
      // Firefox (Desktop/Android) fragt hier per Dialog nach – dort nicht ungefragt anstoßen
      const ua = String(navigator.userAgent || "");
      const isGeckoFirefox = /Firefox\//.test(ua) && !/FxiOS/.test(ua);
      if (!persisted && !isGeckoFirefox) {
        persisted = await storage.persist();
      }
    }
  } catch (_) {}
  const showSafariHint = !isNative && !persisted && !isStandaloneWebApp()
    && typeof isIOSLikeDevice === "function" && isIOSLikeDevice();
  document.getElementById("spaceStorageHint")?.classList.toggle("hidden", !showSafariHint);
}

function getProfileBackupFileName(prefix = "") {
  const d = new Date();
  const pad = n => String(n).padStart(2, "0");
  return `lauscher-profil-${prefix}${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}.json`;
}

// Beim Teilen liegt die Sicherung als Datei im App-Cache. Die Ziel-App (Mail, Messenger, Cloud) liest sie
// teils erst nach dem Schließen des Teilen-Menüs, deshalb wird sie nicht sofort, sondern beim nächsten
// Start bzw. Zurückkehren nach dieser Frist gelöscht. Der App-Reset löscht sofort (all: true).
const SHARED_BACKUP_KEEP_MS = 60 * 60 * 1000;

async function cleanupSharedProfileBackups({ all = false } = {}) {
  const fs = getCapacitorNativePlugin("Filesystem");
  if (typeof fs?.readdir !== "function" || typeof fs.deleteFile !== "function") return;
  try {
    const { files } = await fs.readdir({ path: "", directory: "CACHE" });
    for (const file of files || []) {
      if (!/^lauscher-profil-.*\.json$/.test(file?.name || "")) continue;
      if (!all && Date.now() - Number(file.mtime) < SHARED_BACKUP_KEEP_MS) continue;
      await fs.deleteFile({ path: file.name, directory: "CACHE" }).catch(() => {});
    }
  } catch (_) {}
}

function isShareCancelError(err) {
  const msg = String(err?.message || err || "").toLowerCase();
  return err?.name === "AbortError" || msg.includes("cancel") || msg.includes("abort");
}

function downloadProfileBackupFile(json, fileName) {
  if (typeof Blob === "undefined" || typeof URL === "undefined" || typeof URL.createObjectURL !== "function") return false;
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body?.appendChild?.(a);
  a.click?.();
  a.remove?.();
  // Safari (iOS) fragt erst „Laden?“ – die Blob-URL muss so lange gültig bleiben
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  return true;
}

function canShareProfileBackup() {
  const fsPlugin = getCapacitorNativePlugin("Filesystem");
  const sharePlugin = getCapacitorNativePlugin("Share");
  if (fsPlugin && sharePlugin) return true;
  const isTouch = typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)")?.matches;
  if (!isTouch || typeof File === "undefined" || typeof navigator === "undefined" || typeof navigator.share !== "function") {
    return false;
  }
  try {
    if (typeof navigator.canShare === "function") {
      const probe = new File(["{}"], "probe.json", { type: "application/json" });
      return navigator.canShare({ files: [probe] });
    }
    return true;
  } catch (_e) {
    return false;
  }
}

/**
 * Erzeugt die Sicherung und prüft sie sofort wie beim Laden – so landet nie eine Datei auf dem Gerät,
 * die sich später nicht wieder laden ließe. null, wenn etwas schiefgeht.
 */
function buildVerifiedProfileBackupJSON() {
  try {
    const json = exportUserProfileJSON();
    return prepareProfileImport(json).ok ? json : null;
  } catch (_err) {
    return null;
  }
}

// Doppeltipp-Schutz: Ein laufendes Teilen-Menü bzw. Speichern wird nicht ein zweites Mal gestartet
let _profileBackupBusy = false;

async function runProfileBackupOnce(task) {
  if (_profileBackupBusy) return;
  _profileBackupBusy = true;
  try {
    await task();
  } catch (_err) {
    setSpaceBackupStatus(tr("Sicherung fehlgeschlagen – bitte erneut versuchen.", "Backup failed – please try again."), true);
  } finally {
    _profileBackupBusy = false;
  }
}

function hideProfileExportChooser() {
  const chooser = document.getElementById("spaceBackupExportChooser");
  chooser?.classList.add("hidden");
  document.getElementById("exportProfileBtn")?.setAttribute("aria-expanded", "false");
}

function saveProfileBackupLocally() {
  return runProfileBackupOnce(() => saveProfileBackupLocallyNow());
}

async function saveProfileBackupLocallyNow(json = buildVerifiedProfileBackupJSON(), fileName = getProfileBackupFileName()) {
  if (isNativeIOSProfileApp()) {
    return shareProfileBackupNow(json, fileName);
  }
  hideProfileExportChooser();
  const failMsg = tr("Sicherung fehlgeschlagen – bitte erneut versuchen.", "Backup failed – please try again.");
  if (!json) {
    setSpaceBackupStatus(failMsg, true);
    return;
  }
  const toastOk = `✓ ${tr("Profil lokal gespeichert", "Profile saved locally")}`;

  const fsPlugin = getCapacitorNativePlugin("Filesystem");
  if (fsPlugin) {
    try {
      if (typeof fsPlugin.requestPermissions === "function") {
        try { await fsPlugin.requestPermissions(); } catch (_permErr) {}
      }
      await fsPlugin.writeFile({
        path: `Lauscher/${fileName}`,
        data: json,
        directory: "DOCUMENTS",
        encoding: "utf8",
        recursive: true
      });
      setSpaceBackupStatus(
        `✓ ${tf("Profil gespeichert unter Dokumente/Lauscher/{file}", "Profile saved to Documents/Lauscher/{file}", { file: fileName })}`,
        false,
        { toastText: toastOk }
      );
      return;
    } catch (_docErr) {
      try {
        await fsPlugin.writeFile({
          path: `Lauscher/${fileName}`,
          data: json,
          directory: "EXTERNAL",
          encoding: "utf8",
          recursive: true
        });
        setSpaceBackupStatus(
          `✓ ${tf("Profil lokal gespeichert ({file})", "Profile saved locally ({file})", { file: fileName })}`,
          false,
          { toastText: toastOk }
        );
        return;
      } catch (_extErr) {
        setSpaceBackupStatus(failMsg, true);
        return;
      }
    }
  }

  // iOS-Home-Bildschirm-App: Downloads sind dort unzuverlässig → Teilen-Menü („In Dateien sichern“)
  if (typeof isIOSLikeDevice === "function" && isIOSLikeDevice() && isStandaloneWebApp()
    && typeof File !== "undefined" && typeof navigator.share === "function") {
    try {
      const file = new File([json], fileName, { type: "application/json" });
      if (!navigator.canShare || navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file] });
        setSpaceBackupStatus(
          `✓ ${tf("Profil-Sicherung geteilt ({file})", "Profile backup shared ({file})", { file: fileName })}`,
          false,
          { toastText: `✓ ${tr("Profil-Sicherung geteilt", "Profile backup shared")}` }
        );
        return;
      }
    } catch (err) {
      if (isShareCancelError(err)) {
        setSpaceBackupStatus(tr("Sicherung abgebrochen – es wurde nichts gespeichert.", "Backup canceled – nothing was saved."), true, { toast: false });
        return;
      }
    }
  }

  if (downloadProfileBackupFile(json, fileName)) {
    // Ob der Download wirklich gespeichert wurde, kann der Browser nicht melden
    setSpaceBackupStatus(
      `✓ ${tf("Download gestartet ({file})", "Download started ({file})", { file: fileName })}`,
      false,
      { toastText: `✓ ${tr("Download gestartet", "Download started")}` }
    );
  } else {
    setSpaceBackupStatus(failMsg, true);
  }
}

function shareProfileBackup() {
  return runProfileBackupOnce(() => shareProfileBackupNow());
}

async function shareProfileBackupNow(json = buildVerifiedProfileBackupJSON(), fileName = getProfileBackupFileName()) {
  hideProfileExportChooser();
  const failMsg = tr("Sicherung fehlgeschlagen – bitte erneut versuchen.", "Backup failed – please try again.");
  if (!json) {
    setSpaceBackupStatus(failMsg, true);
    return;
  }
  const shareTitle = tr("Lauscher-Profil sichern", "Back up Lauscher profile");
  const sharedMsg = `✓ ${tf("Profil-Sicherung geteilt ({file})", "Profile backup shared ({file})", { file: fileName })}`;
  const sharedToast = `✓ ${tr("Profil-Sicherung geteilt", "Profile backup shared")}`;
  const cancelMsg = tr("Sicherung abgebrochen – es wurde nichts gespeichert.", "Backup canceled – nothing was saved.");

  const fsPlugin = getCapacitorNativePlugin("Filesystem");
  const sharePlugin = getCapacitorNativePlugin("Share");
  if (fsPlugin && sharePlugin) {
    try {
      const written = await fsPlugin.writeFile({ path: fileName, data: json, directory: "CACHE", encoding: "utf8" });
      await sharePlugin.share({ title: shareTitle, dialogTitle: shareTitle, files: [written.uri] });
      setSpaceBackupStatus(sharedMsg, false, { toastText: sharedToast });
    } catch (err) {
      if (isShareCancelError(err)) {
        setSpaceBackupStatus(cancelMsg, true, { toast: false });
      } else {
        setSpaceBackupStatus(failMsg, true);
      }
    }
    return;
  }

  if (isNativeIOSProfileApp()) {
    setSpaceBackupStatus(failMsg, true);
    return;
  }

  if (typeof File !== "undefined" && typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      const file = new File([json], fileName, { type: "application/json" });
      if (!navigator.canShare || navigator.canShare({ files: [file] })) {
        await navigator.share({ title: shareTitle, files: [file] });
        setSpaceBackupStatus(sharedMsg, false, { toastText: sharedToast });
        return;
      }
    } catch (err) {
      if (isShareCancelError(err)) {
        setSpaceBackupStatus(cancelMsg, true, { toast: false });
        return;
      }
    }
  }

  // Teilen nicht möglich: lokal speichern (läuft noch im selben Doppeltipp-Schutz)
  await saveProfileBackupLocallyNow(json, fileName);
}

async function exportUserProfileBackup() {
  if (isNativeIOSProfileApp()) {
    hideProfileExportChooser();
    await shareProfileBackup();
    return;
  }
  if (canShareProfileBackup()) {
    const chooser = document.getElementById("spaceBackupExportChooser");
    const btn = document.getElementById("exportProfileBtn");
    if (chooser) {
      const willOpen = chooser.classList.contains("hidden");
      chooser.classList.toggle("hidden", !willOpen);
      btn?.setAttribute("aria-expanded", String(willOpen));
      if (willOpen) {
        chooser.scrollIntoView?.({ behavior: getScrollBehavior(), block: "nearest" });
      }
      return;
    }
  }
  await saveProfileBackupLocally();
}

/**
 * Liefert das Profil-Objekt einer Lauscher-Sicherung oder null, wenn die Datei keine ist.
 * Akzeptiert das Sicherungsformat ({ app: "Lauschebaer", profile }) und ältere Dateien,
 * die direkt ein Profil-Objekt enthalten (mindestens zwei bekannte Profil-Schlüssel).
 */
function getProfileBackupCandidate(parsed) {
  const isPlainObject = (v) => Boolean(v) && typeof v === "object" && !Array.isArray(v);
  if (!isPlainObject(parsed)) return null;
  if (parsed.app === "Lauschebaer") {
    return isPlainObject(parsed.profile) ? parsed.profile : null;
  }
  if (parsed.app !== undefined) return null;
  const knownKeys = Object.keys(createDefaultProfile());
  const hits = knownKeys.filter(k => Object.prototype.hasOwnProperty.call(parsed, k)).length;
  return hits >= 2 ? parsed : null;
}

// ---------- Profil laden (Import) ----------
// Ablauf: Datei lesen (loadProfileBackupFromFile) → komplett prüfen & aufbereiten (prepareProfileImport,
// ändert noch nichts) → Bestätigung im App-Fenster #profileImportBackdrop → atomar übernehmen
// (commitProfileImport). Klappt das Speichern nicht, bleibt der bisherige Stand vollständig erhalten.
const PROFILE_IMPORT_MAX_CHARS = 5 * 1024 * 1024;
let _pendingProfileImport = null;
let _profileImportReading = false;

/**
 * Prüft eine Sicherung vollständig, ohne etwas zu ändern.
 * Ergebnis: { ok: true, profile, display, meta } oder { ok: false, error: "empty" | "too-large" | "invalid" }.
 */
function prepareProfileImport(rawText) {
  const text = String(rawText ?? "").replace(/^﻿/, "").trim();
  if (!text) return { ok: false, error: "empty" };
  if (text.length > PROFILE_IMPORT_MAX_CHARS) return { ok: false, error: "too-large" };
  let parsed = null;
  try {
    parsed = JSON.parse(text);
  } catch (_parseErr) {
    return { ok: false, error: "invalid" };
  }
  const candidate = getProfileBackupCandidate(parsed);
  if (!candidate) return { ok: false, error: "invalid" };
  let profile = null;
  try {
    // Sicherungen älterer Versionen schrittweise umbauen (ohne Themes dieses Geräts: der Import ersetzt alles)
    profile = sanitizeUserProfile(migrateUserProfileSchema(candidate));
  } catch (_sanitizeErr) {
    return { ok: false, error: "invalid" };
  }
  // Sicherungen ohne Schwächen-Gewichte, Verwechslungen oder Stand pro Stufe (älter als diese Felder):
  // die aktuellen Werte behalten
  const current = state.profile || {};
  const isMissingMap = (v) => !v || typeof v !== "object" || Array.isArray(v);
  if (isMissingMap(candidate.reviewWeights)) {
    profile.reviewWeights = sanitizeReviewWeights(current.reviewWeights || {});
  }
  if (isMissingMap(candidate.reviewConfusions)) {
    profile.reviewConfusions = sanitizeReviewConfusions(current.reviewConfusions || {});
  }
  if (isMissingMap(candidate.levelStats)) {
    profile.levelStats = sanitizeLevelStats(current.levelStats || {});
  }
  if (isMissingMap(candidate.pathChecks)) {
    profile.pathChecks = sanitizePathChecks(current.pathChecks);
  }
  const isBackupFile = parsed.app === "Lauschebaer";
  const display = isBackupFile && parsed.display && typeof parsed.display === "object" && !Array.isArray(parsed.display)
    ? parsed.display
    : null;
  const reminders = isBackupFile && parsed.reminders && typeof parsed.reminders === "object" && !Array.isArray(parsed.reminders)
    ? (typeof sanitizeReminderPrefs === "function" ? sanitizeReminderPrefs(parsed.reminders) : null)
    : null;
  const exportedAt = isBackupFile && typeof parsed.exportedAt === "string" ? Date.parse(parsed.exportedAt) : NaN;
  const comparisonMap = candidate.hearingComparisons && typeof candidate.hearingComparisons === "object"
    ? candidate.hearingComparisons : {};
  const newerComparison = Object.values(comparisonMap).some(series =>
    [series?.baseline, series?.followUp]
      .some(run => Number.isInteger(run?.planVersion) && run.planVersion > HEARING_COMPARISON_PLAN_VERSION)
  );
  const meta = {
    name: profile.name,
    exportedAt: Number.isFinite(exportedAt) ? exportedAt : null,
    appVersion: isBackupFile && typeof parsed.appVersion === "string" ? parsed.appVersion.trim().slice(0, 40) : "",
    examCount: Array.isArray(profile.examHistory) ? profile.examHistory.length : 0,
    milestoneCount: Object.keys(profile.achievements?.unlocked || {}).length,
    // Sicherung aus einer neueren App-Version: Unbekanntes fällt beim Prüfen weg
    isNewer: (isBackupFile && Number(parsed.version) > PROFILE_BACKUP_FORMAT_VERSION)
      || Number(candidate.schemaVersion) > PROFILE_SCHEMA_VERSION || newerComparison
  };
  return { ok: true, profile, display, reminders, meta };
}

/**
 * Übernimmt eine mit prepareProfileImport geprüfte Sicherung atomar über alle drei localStorage-Schlüssel
 * (Profil, Custom-Themes-Cache, Darstellungs-Einstellungen). Schlägt einer der Schreibvorgänge fehl,
 * werden alle vorherigen Schlüssel und der In-Memory-Zustand vollständig wiederhergestellt.
 * prepared.merge: mit dem Profil dieses Geräts zusammenführen (js/profile-merge.js) statt es zu ersetzen.
 * Darstellung, Sprache und Erinnerungen bleiben dann, wie sie sind.
 * prepared.ready: profile ist schon das fertige Ergebnis (js/device-sync.js).
 */
function commitProfileImport(prepared) {
  if (!prepared?.ok || !prepared.profile) return { ok: false, error: "invalid" };
  const prevProfile = state.profile;
  const prevSettingsSnapshot = {
    appearance: state.settings.appearance,
    theme: state.settings.theme,
    language: state.settings.language,
    autoNextAfterCorrect: state.settings.autoNextAfterCorrect,
    singMatchAutoNext: state.settings.singMatchAutoNext,
    playCorrectAnswerAudio: state.settings.playCorrectAnswerAudio,
    playWrongAnswerCompare: state.settings.playWrongAnswerCompare,
    explorerMode: state.settings.explorerMode
  };
  const storageKeys = [PERSONAL_PROFILE_STORAGE_KEY, CUSTOM_THEMES_STORAGE_KEY, VISUAL_PREFS_STORAGE_KEY];
  if (typeof REMINDER_PREFS_STORAGE_KEY === "string") {
    storageKeys.push(REMINDER_PREFS_STORAGE_KEY);
  }
  const prevStorage = {};
  if (typeof localStorage !== "undefined") {
    for (const key of storageKeys) {
      try {
        prevStorage[key] = localStorage.getItem(key);
      } catch (_) {
        prevStorage[key] = null;
      }
    }
  }

  const rollbackImport = () => {
    state.profile = prevProfile;
    Object.assign(state.settings, prevSettingsSnapshot);
    if (typeof localStorage !== "undefined") {
      // Erst zuvor nicht vorhandene Schlüssel entfernen (schafft Platz bei knapper Quota), dann Altwerte wiederherstellen
      for (const key of storageKeys) {
        if (prevStorage[key] === null || prevStorage[key] === undefined) {
          try { localStorage.removeItem(key); } catch (_) {}
        }
      }
      for (const key of storageKeys) {
        if (prevStorage[key] !== null && prevStorage[key] !== undefined) {
          try { localStorage.setItem(key, prevStorage[key]); } catch (_) {}
        }
      }
    }
    try {
      if (typeof reloadReminderPrefsFromStorage === "function") reloadReminderPrefsFromStorage();
    } catch (_) {}
    try { applyThemeAndAppearance(); } catch (_) {}
  };

  let next = prepared.profile;
  let skipped = 0;
  const display = prepared.merge ? null : prepared.display;
  const reminders = prepared.merge ? null : prepared.reminders;
  // Die Übungsstatistik einer Sicherung kommt nur mit, wenn sie hier eingeschaltet ist oder ausdrücklich gewählt wurde.
  // An der Entscheidung dieses Geräts ändert ein Import nie etwas
  if (!isPracticeStatsEnabled() && !prepared.includeStats && !prepared.ready) stripPracticeStats(next);
  if (prepared.ready) {
    // Abgleich zwischen Geräten: mergeSharedState hat das eigene Profil schon eingerechnet
  } else if (prepared.merge) {
    // Auch die gerade eingestellten Stufen dieses Geräts bleiben
    const own = prevProfile?.hasPracticed && !state.exam?.active
      ? { ...prevProfile, practice: snapshotPracticeSettings() }
      : prevProfile;
    ({ profile: next, skipped } = mergeProfiles(own, next));
  } else {
    adoptPracticeShares(next);
  }
  let hasPractice = false;
  try {
    if (typeof localStorage === "undefined") {
      throw new Error("storage-unavailable");
    }
    state.profile = next;
    if (typeof invalidateExerciseProgressResetUndo === "function") invalidateExerciseProgressResetUndo();
    if (typeof syncRetroactiveAchievements === "function") {
      syncRetroactiveAchievements({ save: false });
    }
    // Ältere Sicherungen (Version 1) enthalten keinen Übungsstand: dann den aktuellen behalten
    hasPractice = Object.keys(next.practice || {}).length > 0;
    if (!hasPractice && typeof snapshotPracticeSettings === "function") {
      next.practice = snapshotPracticeSettings();
    }

    const builtProfile = buildPersistedUserProfile(next);
    const { renderCache } = buildCustomThemesRenderCache(builtProfile.sanitized.customThemes);
    const writes = [
      [PERSONAL_PROFILE_STORAGE_KEY, JSON.stringify(builtProfile.persisted)],
      [CUSTOM_THEMES_STORAGE_KEY, JSON.stringify(renderCache)]
    ];
    if (display) {
      const resolvedDisplay = resolveImportedDisplayPrefs(display);
      const visualPayload = buildVisualPrefsPayload(
        resolvedDisplay.appearance,
        resolvedDisplay.theme,
        resolvedDisplay.language,
        resolvedDisplay.autoNextAfterCorrect,
        resolvedDisplay.playCorrectAnswerAudio,
        state.settings.onboardingDone,
        resolvedDisplay.explorerMode,
        state.settings.explorerPinHash || "",
        resolvedDisplay.playWrongAnswerCompare
      );
      writes.push([VISUAL_PREFS_STORAGE_KEY, JSON.stringify(visualPayload)]);
    }
    if (reminders && typeof REMINDER_PREFS_STORAGE_KEY === "string") {
      writes.push([REMINDER_PREFS_STORAGE_KEY, JSON.stringify(reminders)]);
    }

    for (const [key, serialized] of writes) {
      localStorage.setItem(key, serialized);
    }
    if (typeof notePersistedProfileRaw === "function") {
      notePersistedProfileRaw(writes[0][1]);
    }
    // Ein beschädigter alter Stand ist damit bewusst ersetzt, es steht keine Kopie mehr aus
    _profileRescuePending = false;
  } catch (_saveErr) {
    rollbackImport();
    return { ok: false, error: "storage" };
  }

  // Ab hier sind alle Schlüssel sicher gespeichert; Fehler beim Neuzeichnen dürfen sie nicht mehr zurückdrehen
  if (typeof isHearingComparisonActive === "function" && isHearingComparisonActive()) setModalVisibility(null);
  try {
    if (typeof clearSessionReviewMemory === "function") clearSessionReviewMemory();
    if (hasPractice) applyPracticeProgressToSettings(next.practice);
    if (display) applyImportedDisplayPrefs(display);
    if (state.customThemeEditor) state.customThemeEditor.open = false;
    applyThemeAndAppearance();
    applyProfileDisplayChanges();
    renderProfileAccountView();
    renderHomeProfileGreeting();
    if (typeof sanitizeMetronomeMix === "function" && state.metronome) {
      state.metronome.mix = sanitizeMetronomeMix(state.profile.metronomeMix);
    }
    if (typeof normalizeMetronomeSoundProfile === "function" && state.metronome) {
      state.metronome.sound = normalizeMetronomeSoundProfile(state.profile.metronomeSound);
    }
    if (typeof syncMetronomeVolumeUI === "function") syncMetronomeVolumeUI();
    if (typeof syncMetronomeSoundUI === "function") syncMetronomeSoundUI();
    syncPianoSoundControls();
    syncDroneMixControls();
    applyInstrumentMixFromProfile();
    resetBreakReminderTimer();
    syncBreakReminderControls();
    if (reminders && typeof applyImportedReminderPrefs === "function") {
      applyImportedReminderPrefs(reminders);
    } else if (typeof refreshLocalRemindersContentIfEnabled === "function") {
      refreshLocalRemindersContentIfEnabled();
    }
    if (typeof renderMetronomeProfiles === "function") renderMetronomeProfiles();
  } catch (renderErr) {
    if (typeof console !== "undefined") console.warn("Profil geladen, Ansicht nicht vollständig aktualisiert:", renderErr);
  }
  // Android: Spiegel-Datei sofort schreiben, damit ein frisch geladenes Profil nicht verloren geht
  if (typeof syncNativeStorageMirror === "function") syncNativeStorageMirror(true);
  return { ok: true, skipped };
}

function getProfileImportErrorText(code) {
  switch (code) {
    case "empty":
      return tr("Die Datei ist leer.", "The file is empty.");
    case "too-large":
      return tr("Die Datei ist zu groß für eine Profil-Sicherung.", "The file is too large for a profile backup.");
    case "read":
      return tr("Die Datei konnte nicht gelesen werden – bitte erneut versuchen.", "The file could not be read – please try again.");
    case "storage":
      return tr(
        "Speichern fehlgeschlagen (Speicher voll oder blockiert) – dein bisheriges Profil bleibt unverändert.",
        "Saving failed (storage full or blocked) – your current profile stays unchanged."
      );
    default:
      return tr(
        "Diese Datei ist keine Lauscher-Sicherung. Wähle eine Datei „lauscher-profil-….json“.",
        "This file is not a Lauscher backup. Choose a “lauscher-profil-….json” file."
      );
  }
}

function reportProfileImportError(code) {
  if (typeof setWelcomeRestoreStatus === "function") setWelcomeRestoreStatus(getProfileImportErrorText(code));
  setSpaceBackupStatus(getProfileImportErrorText(code), true, {
    toastText: tr("Profil nicht geladen", "Profile not loaded")
  });
}

function finishProfileImport(prepared) {
  const result = commitProfileImport(prepared);
  if (result.ok) {
    // „Ersetzen“ heißt: Nur die Sicherung zählt. Der Abgleich würde den alten Stand gleich wieder dazumischen
    const wasSynced = !prepared.merge && leaveDeviceSync();
    if (prepared.fromRescueCopy) {
      clearProfileRescueCopy();
      renderProfileRescueHint();
    }
    // Kurz & kompakt wie alle Bestätigungen; die Statuszeile darunter wird geleert statt doppelt zu melden
    setSpaceBackupStatus("", false, { toast: false });
    if (result.skipped) {
      showAppToast(tr(
        "Zusammengeführt. Einige Mixe, Übungen oder eigene Themes hatten keinen Platz mehr.",
        "Merged. There was no room left for some mixes, exercises or custom themes."
      ), "success", 7000);
    } else if (wasSynced) {
      showAppToast(tr("Profil geladen. Dieses Gerät ist jetzt vom Abgleich getrennt.", "Profile loaded. This device is now disconnected from sync."), "success", 6000);
    } else {
      showAppToast(`✓ ${prepared.merge ? tr("Profile zusammengeführt", "Profiles merged") : tr("Profil geladen", "Profile loaded")}`, "success");
    }
    // Sicherung im Willkommens-Assistenten geladen (z. B. nach Neuinstallation): Einrichtung ist damit erledigt
    if (typeof finishWelcomeOnboardingAfterRestore === "function") finishWelcomeOnboardingAfterRestore();
    if (prepared.fromWebMove) confirmWebMoveDone(); // js/web-move.js
  } else {
    reportProfileImportError(result.error);
  }
  return result;
}

/**
 * Lädt eine Sicherung aus Text. options.confirmOverwrite: erst im Bestätigungsfenster nachfragen
 * (Ergebnis dann { ok: false, pending: true }); ohne die Option wird direkt übernommen (Logik-Tests).
 */
function importUserProfileJSON(rawText, options = {}) {
  const prepared = prepareProfileImport(rawText);
  if (!prepared.ok) {
    reportProfileImportError(prepared.error);
    return prepared;
  }
  if (options.confirmOverwrite) {
    if (openProfileImportConfirm(prepared)) return { ok: false, pending: true };
  }
  return finishProfileImport(prepared);
}

function formatProfileBackupDate(ts) {
  if (!Number.isFinite(ts)) return "";
  try {
    const lang = state.settings?.language || "de";
    const date = new Date(ts).toLocaleDateString(lang === "de" ? "de-DE" : lang, {
      day: "numeric",
      month: "short",
      // Finnisch kürzt den Monat nicht ab: 27.12.26 statt 27.12.2026, sonst bricht das Datum auf dem Handy um
      year: lang === "fi" ? "2-digit" : "numeric"
    });
    // Portugiesisch in der kurzen Form „27 dez. 2026“ statt „27 de dez. de 2026“
    return lang === "pt" ? date.replace(/ de /g, " ") : date;
  } catch (_err) {
    return "";
  }
}

/** Zeigt das Bestätigungsfenster; false, wenn es fehlt (dann ohne Rückfrage nicht übernehmen). */
function openProfileImportConfirm(prepared) {
  const backdrop = typeof document !== "undefined" ? document.getElementById("profileImportBackdrop") : null;
  if (!backdrop || typeof setModalVisibility !== "function") return false;
  const meta = prepared.meta || {};
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  setText("profileImportName", meta.name || tr("Lauscher-Sicherung", "Lauscher backup"));
  const versionEl = document.getElementById("profileImportVersion");
  if (versionEl) {
    versionEl.textContent = meta.appVersion ? `Lauscher ${meta.appVersion}` : "";
    versionEl.classList.toggle("hidden", !meta.appVersion);
  }
  setText("profileImportDate", formatProfileBackupDate(meta.exportedAt) || "–");
  setText("profileImportExams", String(meta.examCount || 0));
  setText("profileImportMilestones", String(meta.milestoneCount || 0));
  document.getElementById("profileImportNewerHint")?.classList.toggle("hidden", !meta.isNewer);
  document.getElementById("profileImportStatsRow")?.classList
    .toggle("hidden", isPracticeStatsEnabled() || !hasStoredPracticeStats(prepared.profile));
  document.getElementById("profileImportStatsSwitch")?.setAttribute("aria-checked", "false");
  // Im Willkommens-Assistenten gibt es noch kein Profil zum Ersetzen: passender Text & Knopf
  const fromWelcome = typeof isWelcomeOnboardingOpen === "function" && isWelcomeOnboardingOpen();
  backdrop.classList.toggle("is-welcome", fromWelcome);
  backdrop.setAttribute("aria-describedby", fromWelcome ? "profileImportIntroWelcome" : "profileImportIntro");
  // Ohne eigenen Stand gibt es nichts zusammenzuführen, und die Kopie eines beschädigten Profils soll dessen Stand zurückholen
  setProfileImportMode(!fromWelcome && !prepared.fromRescueCopy && hasProfileDataToMerge());
  _pendingProfileImport = prepared;
  setModalVisibility("profileImport");
  return true;
}

/** „Zusammenführen“ oder „Ersetzen“ im Lade-Fenster wählen */
function setProfileImportMode(merge) {
  const mergeInput = document.getElementById("profileImportModeMerge");
  const replaceInput = document.getElementById("profileImportModeReplace");
  if (mergeInput) mergeInput.checked = merge;
  if (replaceInput) replaceInput.checked = !merge;
  document.getElementById("profileImportBackdrop")?.classList.toggle("is-merge", merge);
}

/** Wird von setModalVisibility aufgerufen, sobald das Fenster auf irgendeinem Weg schließt. */
function discardPendingProfileImport() {
  _pendingProfileImport = null;
}

function confirmPendingProfileImport() {
  const prepared = _pendingProfileImport;
  _pendingProfileImport = null;
  if (typeof getOpenModalName === "function" && getOpenModalName() === "profileImport") {
    setModalVisibility(null);
  }
  // Doppeltipp: der zweite Tipp findet nichts mehr vor
  if (!prepared) return;
  prepared.includeStats = document.getElementById("profileImportStatsSwitch")?.getAttribute("aria-checked") === "true";
  prepared.merge = Boolean(document.getElementById("profileImportModeMerge")?.checked);
  finishProfileImport(prepared);
}

function cancelPendingProfileImport() {
  _pendingProfileImport = null;
  if (typeof getOpenModalName === "function" && getOpenModalName() === "profileImport") {
    setModalVisibility(null);
  }
}

/** Öffnet die Dateiauswahl für eine Profil-Sicherung (Konto & Willkommens-Assistent). */
function openProfileBackupFilePicker() {
  const input = typeof document !== "undefined" ? document.getElementById("importProfileFile") : null;
  if (!input) return;
  // Android-Dateiauswahl graut .json aus Drive/Downloads oft aus (falscher MIME-Typ) –
  // in der App deshalb ohne Filter; ungültige Dateien fängt importUserProfileJSON ab.
  if (getCapacitorNativePlugin("Filesystem")) input.removeAttribute?.("accept");
  input.click?.();
}

/** Liest die gewählte Datei; abgebrochene Auswahl (kein file) und Doppelauslösung tun nichts. */
function loadProfileBackupFromFile(file) {
  if (!file || _profileImportReading || _pendingProfileImport) return;
  if (Number(file.size) > PROFILE_IMPORT_MAX_CHARS * 2) {
    reportProfileImportError("too-large");
    return;
  }
  if (typeof FileReader === "undefined") {
    reportProfileImportError("read");
    return;
  }
  _profileImportReading = true;
  const reader = new FileReader();
  const fail = () => {
    _profileImportReading = false;
    reportProfileImportError("read");
  };
  reader.onload = () => {
    _profileImportReading = false;
    importUserProfileJSON(reader.result, { confirmOverwrite: true });
  };
  reader.onerror = fail;
  reader.onabort = fail;
  try {
    reader.readAsText(file);
  } catch (_readErr) {
    fail();
  }
}

function initProfileImportModal() {
  const backdrop = document.getElementById("profileImportBackdrop");
  if (!backdrop) return;
  document.getElementById("profileImportConfirmBtn")?.addEventListener("click", confirmPendingProfileImport);
  document.getElementById("profileImportModes")?.addEventListener("change", (e) => setProfileImportMode(e.target.value === "merge"));
  document.getElementById("profileImportCancelBtn")?.addEventListener("click", cancelPendingProfileImport);
  document.getElementById("closeProfileImportBtn")?.addEventListener("click", cancelPendingProfileImport);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) cancelPendingProfileImport();
  });
}

// ---------- Kopie eines beschädigten Profils ----------
// Angelegt beim Laden (js/profile-schema.js, „Beschädigtes Profil“). Der Hinweis unter „Lokal & Privat“ bietet an, sie als
// Datei zu sichern. Lässt sie sich wieder vollständig lesen (etwa nach einem App-Update), bietet er stattdessen an,
// sie wie eine Sicherung zu laden.
const PROFILE_RESCUE_NOTICE_DELAY_MS = 1700; // nach dem Startbild

function renderProfileRescueHint() {
  const wrap = document.getElementById("spaceProfileRescue");
  if (!wrap) return;
  const copy = getProfileRescueCopy();
  wrap.classList.toggle("hidden", !copy);
  if (!copy) return;
  const restorable = prepareProfileImport(copy).ok;
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  setText("spaceProfileRescueText", restorable
    ? tr(
      "Dein früheres Profil war beschädigt. Die aufgehobene Kopie lässt sich jetzt wieder vollständig lesen.",
      "Your earlier profile was damaged. The copy that was kept can now be read completely again."
    )
    : tr(
      "Dein gespeichertes Profil war beschädigt. Alles noch Lesbare ist übernommen, der alte Stand liegt als Kopie auf diesem Gerät.",
      "Your saved profile was damaged. Everything still readable has been kept, and the old state is stored as a copy on this device."
    ));
  setText("profileRescueMainBtn", restorable ? tr("Wiederherstellen", "Restore") : tr("Kopie sichern", "Save Copy"));
  setText("profileRescueDeleteBtn", tr("Kopie löschen", "Delete Copy"));
}

/** Kopie laden (mit derselben Rückfrage wie „Profil laden“) oder, solange sie nicht lesbar ist, als Datei sichern. */
function useProfileRescueCopy() {
  const copy = getProfileRescueCopy();
  if (!copy) return undefined;
  const prepared = prepareProfileImport(copy);
  if (prepared.ok) return openProfileImportConfirm({ ...prepared, fromRescueCopy: true });
  return runProfileBackupOnce(() => saveProfileBackupLocallyNow(copy, getProfileBackupFileName("kopie-")));
}

function deleteProfileRescueCopy() {
  const copy = getProfileRescueCopy();
  if (!copy) return;
  clearProfileRescueCopy();
  // Übernommenen Stand gleich speichern, sonst fiele das beschädigte Profil beim nächsten Start erneut auf
  saveUserProfile(state.profile, { forceOverwrite: true });
  renderProfileRescueHint();
  showUndoToast(tr("Kopie gelöscht.", "Copy deleted."), () => {
    try { localStorage.setItem(PROFILE_RESCUE_STORAGE_KEY, copy); } catch (_err) {}
    renderProfileRescueHint();
  });
}

/** Kurz nach dem Start einmal melden, dass das Profil beschädigt war. */
function showProfileRescueNotice() {
  setTimeout(() => {
    if (!_profileDamageFound || !getProfileRescueCopy()) return;
    const msg = tr(
      "Dein Profil war beschädigt. Eine Kopie davon liegt unter „Konto“.",
      "Your profile was damaged. A copy of it is kept under “Account”."
    );
    // Eine wiederhergestellte Prüfung nicht durch den Wechsel ins Konto abbrechen
    showAppToast(msg, "error", 9000, state.exam?.active ? null : {
      actionLabel: tr("Ansehen", "View"),
      onAction: openProfileRescueHint
    });
  }, PROFILE_RESCUE_NOTICE_DELAY_MS);
}

function openProfileRescueHint() {
  if (state.exam?.active) return;
  switchView("space");
  setTimeout(() => {
    document.getElementById("spaceProfileRescue")?.scrollIntoView?.({ behavior: getScrollBehavior(), block: "center" });
  }, 60);
}

// ---------- MULTI-TAB-SCHUTZ (storage-Event, B-19) ----------
let _crossTabSyncBound = false;
let _lastCrossTabToastAt = 0;

/**
 * Verarbeitet Profil-Änderungen aus einem anderen Browser-Tab, damit paralleles Üben
 * in mehreren Tabs keinen Fortschritt still überschreibt.
 */
function handleExternalProfileStorageChange(rawValue) {
  if (typeof rawValue !== "string" || !rawValue) return false;
  if (typeof getLastPersistedProfileRaw === "function" && rawValue === getLastPersistedProfileRaw()) {
    return false;
  }
  let incoming = null;
  try {
    incoming = readStoredUserProfile(JSON.parse(rawValue));
  } catch (_err) {
    return false;
  }
  const now = Date.now();
  const canToast = now - _lastCrossTabToastAt > 4000;
  const busyInSession = Boolean(state?.exam?.active || state?.customThemeEditor?.open);
  if (busyInSession) {
    // Laufende Prüfung oder Theme-Bearbeitung nicht unterbrechen: _lastPersistedProfileJson bleibt bewusst
    // auf dem eigenen Stand, sodass saveUserProfile() beim nächsten Speichern beide Stände zusammenführt.
    if (canToast && typeof showAppToast === "function") {
      _lastCrossTabToastAt = now;
      showAppToast(tr(
        "Anderer Tab hat dein Profil geändert – Fortschritt wird beim Speichern zusammengeführt.",
        "Another tab updated your profile — progress will be merged when saving."
      ));
    }
    return false;
  }
  state.profile = incoming;
  if (typeof notePersistedProfileRaw === "function") notePersistedProfileRaw(rawValue);
  if (typeof invalidateExerciseProgressResetUndo === "function") invalidateExerciseProgressResetUndo();
  try {
    if (typeof renderHomeProfileGreeting === "function") renderHomeProfileGreeting();
    if (typeof renderHomeQuickMixBar === "function") renderHomeQuickMixBar();
    if (typeof renderHomeTrickyHint === "function") renderHomeTrickyHint();
    if (state.currentView === "space" && typeof renderProfileAccountView === "function") {
      renderProfileAccountView();
    }
    if (state.currentView === "category" && typeof markExerciseNodeProgress === "function") {
      const catContent = document.getElementById("categoryPageContent");
      if (catContent) markExerciseNodeProgress(catContent);
    }
  } catch (_syncErr) {}
  if (canToast && typeof showAppToast === "function") {
    _lastCrossTabToastAt = now;
    showAppToast(tr("Profil aus anderem Tab übernommen.", "Profile synced from another tab."));
  }
  return true;
}

/** Ein anderer Tab hat Lauscher ganz zurückgesetzt: hier nichts mehr speichern und frisch starten, sonst kämen die alten Daten zurück. */
function handleExternalAppReset() {
  suspendProfilePersistUntilReload();
  state.exam = null;
  window.location.reload();
}

function initCrossTabProfileSync() {
  if (_crossTabSyncBound || typeof window === "undefined" || typeof window.addEventListener !== "function") return;
  _crossTabSyncBound = true;
  window.addEventListener("storage", (event) => {
    if (!event || event.key !== PERSONAL_PROFILE_STORAGE_KEY) return;
    if (event.newValue === null) handleExternalAppReset();
    else handleExternalProfileStorageChange(event.newValue);
  });
}
