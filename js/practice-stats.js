/**
 * Lauscher • Freiwillige Übungsstatistik
 * - Entscheidung je Gerät (`lauschebaer_practice_stats_v1`: "on" / "off", ohne Eintrag gilt aus).
 *   Sie steht bewusst nicht im Profil: Weder eine Sicherung noch eine Wiederherstellung schaltet sie ein.
 * - Nur mit Zustimmung geschrieben: PRACTICE_STATS_FIELDS in profile.achievements.stats.
 *   Die Sperre sitzt in den schreibenden Funktionen (js/achievements.js), nicht bei den Aufrufern.
 * - Für den Lernfortschritt nötige Zähler enden bei ihrem Ziel (countUpToGoal, LEVEL_STATS_COUNT_GOAL),
 *   damit aus ihnen keine Nutzungsstatistik wird.
 * - Bedienung: Willkommens-Assistent, Einstellungen, einmaliger Hinweis auf der Startseite, Löschen mit „Rückgängig“.
 */
"use strict";

const PRACTICE_STATS_STORAGE_KEY = "lauschebaer_practice_stats_v1";

const PRACTICE_STATS_FIELDS = Object.freeze([
  "practiceDays",
  "practiceDayCounts",
  "practiceDayLog",
  "practiceDaySeconds",
  "bestPracticeDaySeconds",
  "solvedCount",
  "dailyRoundsCompleted"
]);

// Zähler einzelner Könnens-Meilensteine: Mehr als das höchste Ziel wird nie gebraucht (Logik-Test gegen den Katalog)
const SKILL_COUNTER_GOALS = Object.freeze({
  maxSessionStreak: 20,
  cleanMelodiesSolved: 10,
  reviewComebacksSolved: 5,
  blindGroovesPassed: 1,
  singSessionsCompleted: 1
});

// ---------- Entscheidung ----------
function getPracticeStatsChoice() {
  try {
    const raw = typeof localStorage !== "undefined" ? localStorage.getItem(PRACTICE_STATS_STORAGE_KEY) : null;
    return raw === "on" || raw === "off" ? raw : null;
  } catch (_err) {
    return null;
  }
}

/** Immer frisch gelesen: Ohne Eintrag, bei gesperrtem Speicher und nach dem Ausschalten in einem anderen Tab gilt aus. */
function isPracticeStatsEnabled() {
  return getPracticeStatsChoice() === "on";
}

/** Speichert die Entscheidung. Rückgabe false: Einschalten ging nicht, weil der Speicher gesperrt oder voll ist. */
function storePracticeStatsChoice(enabled) {
  let ok = true;
  try {
    // Zuerst entfernen: Scheitert danach das Schreiben, bleibt die Statistik aus
    localStorage.removeItem(PRACTICE_STATS_STORAGE_KEY);
    localStorage.setItem(PRACTICE_STATS_STORAGE_KEY, enabled ? "on" : "off");
  } catch (_err) {
    ok = !enabled;
  }
  // Begonnene, noch nicht gespeicherte Übezeit gehört zu keiner der beiden Seiten
  discardPendingPracticeTime();
  if (typeof syncNativeStorageMirror === "function") syncNativeStorageMirror(true);
  return ok && isPracticeStatsEnabled() === Boolean(enabled);
}

/** App-Reset: Der Assistent fragt danach neu. */
function forgetPracticeStatsChoice() {
  try {
    localStorage.removeItem(PRACTICE_STATS_STORAGE_KEY);
  } catch (_err) {}
  discardPendingPracticeTime();
}

function setPracticeStatsEnabled(enabled) {
  const want = Boolean(enabled);
  const stored = storePracticeStatsChoice(want);
  if (want && !stored) {
    showAppToast(tr("Einschalten ging nicht: Auf diesem Gerät lässt sich gerade nichts speichern.", "Could not turn it on: nothing can be saved on this device right now."), "error");
  }
  refreshPracticeStatsViews();
  scheduleDeviceSync();
  return isPracticeStatsEnabled();
}

/** Einschalten bei aktiver Eltern-PIN im Entdecker-Modus absichern; Ausschalten bleibt jederzeit ohne PIN möglich. */
function requestPracticeStatsEnabled(enabled, options = {}) {
  const want = Boolean(enabled);
  const apply = () => {
    const isOn = setPracticeStatsEnabled(want);
    if (typeof options.onAfterChange === "function") options.onAfterChange(isOn);
    return isOn;
  };
  if (want && !isPracticeStatsEnabled()
    && typeof isExplorerPinLockActive === "function" && isExplorerPinLockActive()
    && typeof requestExplorerPinProtectedAction === "function") {
    requestExplorerPinProtectedAction(apply, {
      description: tr(
        "Gib die Eltern-PIN ein, um die Übungsstatistik einzuschalten.",
        "Enter the parent PIN to turn on practice statistics."
      ),
      returnModal: options.returnModal !== undefined ? options.returnModal : null
    });
    return isPracticeStatsEnabled();
  }
  return apply();
}

// ---------- Daten ----------
/** Zähler um eins erhöhen, höchstens bis zum Ziel. Ältere, höhere Stände bleiben stehen. */
function countUpToGoal(value, goal) {
  const current = Number(value) || 0;
  return current >= goal ? current : current + 1;
}

function hasStoredPracticeStats(profile = state?.profile) {
  const stats = profile?.achievements?.stats;
  if (!stats) return false;
  return PRACTICE_STATS_FIELDS.some(field => {
    const value = stats[field];
    return value && typeof value === "object" ? Object.keys(value).length > 0 : Number(value) > 0;
  });
}

/** Entfernt die Statistik aus einem Profil und kürzt Zähler auf das, was der Lernfortschritt braucht. */
function stripPracticeStats(profile) {
  const stats = profile?.achievements?.stats;
  if (stats) {
    const empty = createDefaultAchievementsData().stats;
    PRACTICE_STATS_FIELDS.forEach(field => { stats[field] = empty[field]; });
    for (const [field, goal] of Object.entries(SKILL_COUNTER_GOALS)) {
      stats[field] = Math.min(goal, Number(stats[field]) || 0);
    }
  }
  if (profile) profile.practiceShares = createEmptyPracticeShares();
  for (const rec of Object.values(profile?.levelStats || {})) {
    if (!Array.isArray(rec)) continue;
    rec[0] = Math.min(LEVEL_STATS_COUNT_GOAL, rec[0]);
    if (Number.isInteger(rec[3])) rec[3] = Math.min(NODE_MASTERED_MIN_DAYS, rec[3]);
  }
  return profile;
}

/** Auch die Kopie eines beschädigten Profils enthält die Statistik. Unlesbare Kopien bleiben, sie haben einen eigenen Lösch-Knopf. */
function stripPracticeStatsFromRescueCopy() {
  const copy = getProfileRescueCopy();
  if (!copy) return "";
  try {
    localStorage.setItem(PROFILE_RESCUE_STORAGE_KEY, JSON.stringify(stripPracticeStats(JSON.parse(copy))));
    return copy;
  } catch (_err) {
    return "";
  }
}

function deletePracticeStats() {
  const profile = state?.profile;
  if (!hasStoredPracticeStats(profile)) return false;
  const before = JSON.parse(JSON.stringify({ stats: profile.achievements.stats, levelStats: profile.levelStats || {}, practiceShares: profile.practiceShares }));
  stripPracticeStats(profile);
  const rescueCopy = stripPracticeStatsFromRescueCopy();
  discardPendingPracticeTime();
  savePracticeStatsChange();
  const message = noteDeviceSyncStatsReset()
    ? tr("Übungsstatistik gelöscht, beim nächsten Abgleich auch auf deinen anderen Geräten.", "Practice statistics deleted, at the next sync also on your other devices.")
    : tr("Übungsstatistik gelöscht.", "Practice statistics deleted.");
  showUndoToast(message, () => {
    // Inzwischen anderes Profil geladen oder zurückgesetzt: nichts hineinmischen
    if (state.profile !== profile) return;
    restorePracticeStats(profile, before);
    noteDeviceSyncStatsReset();
    if (rescueCopy) {
      try { localStorage.setItem(PROFILE_RESCUE_STORAGE_KEY, rescueCopy); } catch (_err) {}
    }
    savePracticeStatsChange();
  }, { returnFocus: "#practiceStatsSwitch" });
  return true;
}

/** Nur die gelöschten Werte zurückholen. Was seitdem gelernt wurde, bleibt. */
function restorePracticeStats(profile, before) {
  const stats = profile.achievements.stats;
  PRACTICE_STATS_FIELDS.forEach(field => { stats[field] = before.stats[field]; });
  profile.practiceShares = sanitizePracticeShares(before.practiceShares);
  for (const field of Object.keys(SKILL_COUNTER_GOALS)) {
    stats[field] = Math.max(Number(stats[field]) || 0, Number(before.stats[field]) || 0);
  }
  for (const [nodeKey, rec] of Object.entries(profile.levelStats || {})) {
    const old = before.levelStats[nodeKey];
    if (!Array.isArray(rec) || !Array.isArray(old)) continue;
    rec[0] = Math.max(rec[0], old[0]);
    if (Number.isInteger(old[3])) rec[3] = Math.max(rec[3], old[3]);
  }
}

function savePracticeStatsChange() {
  saveUserProfile(state.profile);
  if (typeof syncNativeStorageMirror === "function") syncNativeStorageMirror(true);
  refreshPracticeStatsViews();
}

// ---------- Ansichten ----------
function refreshPracticeStatsViews() {
  refreshHomeStaff();
  renderPracticeStatsSettings();
  renderWelcomeStatsStep();
  renderPracticeStatsNotice();
  if (!state?.profile) return;
  renderSpaceOverviewCard();
  renderSpaceAchievementsCard();
  renderHomeDailyRoundRow();
  renderDailyRoundWeekStrip();
  // Geplante Erinnerungen nennen das Wochenziel
  if (typeof refreshLocalRemindersContentIfEnabled === "function") refreshLocalRemindersContentIfEnabled();
  if (typeof scheduleAndroidWidgetSync === "function") scheduleAndroidWidgetSync({ immediate: true });
}

function getPracticeStatsStatusText() {
  if (isPracticeStatsEnabled()) {
    return tr("Lauscher merkt sich Übungstage, Übezeit und gelöste Aufgaben auf diesem Gerät. Auch Profil- und Geräte-Sicherungen können sie enthalten.",
      "Lauscher remembers practice days, practice time and solved tasks on this device. Profile and device backups may contain them too.");
  }
  const pinNote = typeof isExplorerPinLockActive === "function" && isExplorerPinLockActive()
    ? ` ${tr("Zum Einschalten ist die Eltern-PIN nötig.", "The parent PIN is required to turn it on.")}`
    : "";
  if (hasStoredPracticeStats()) {
    return tr("Ausgeschaltet. Neue Übungstage kommen nicht dazu, das Wochenziel pausiert. Deine bisherige Statistik ist noch da. Du kannst sie behalten oder löschen.",
      "Turned off. No new practice days are added and the weekly goal is paused. Your earlier statistics are still here. You can keep or delete them.") + pinNote;
  }
  return tr("Ausgeschaltet. Es fehlen nur Übe-Kalender, Wochenziel und die Meilensteine für Übungstage, Übezeit und Aufgabenzahl. Dein Lernfortschritt wird trotzdem gespeichert.",
    "Turned off. Only the practice calendar, the weekly goal and the milestones for practice days, practice time and number of tasks are missing. Your learning progress is still saved.") + pinNote;
}

function renderPracticeStatsSettings() {
  const enabled = isPracticeStatsEnabled();
  document.getElementById("practiceStatsSwitch")?.setAttribute("aria-checked", String(enabled));
  const hint = document.getElementById("practiceStatsHint");
  const text = getPracticeStatsStatusText();
  if (hint && hint.textContent !== text) hint.textContent = text;
  document.getElementById("practiceStatsDeleteBtn")?.classList.toggle("hidden", !hasStoredPracticeStats());
}

/** Assistent: „Ohne Statistik“ ist der Ausgangszustand, erst ein Tipp auf „Mit Statistik“ schaltet ein. */
function renderWelcomeStatsStep() {
  const enabled = isPracticeStatsEnabled();
  document.querySelectorAll("[data-welcome-stats]").forEach(btn => {
    setToggleActive(btn, (btn.dataset.welcomeStats === "on") === enabled);
  });
}

/** Einmaliger Hinweis für alle, die Lauscher schon vor der Wahlmöglichkeit genutzt haben. Jede Antwort beendet ihn dauerhaft. */
function shouldShowPracticeStatsNotice() {
  if (!state?.profile || state.settings?.onboardingDone === false || isWelcomeOnboardingOpen()) return false;
  if (getPracticeStatsChoice()) return false;
  try {
    // Ohne lesbaren Speicher ließe sich die Antwort nicht merken
    return Boolean(localStorage.getItem(PERSONAL_PROFILE_STORAGE_KEY));
  } catch (_err) {
    return false;
  }
}

function renderPracticeStatsNotice() {
  const card = document.getElementById("homePracticeStatsNotice");
  if (!card) return;
  card.classList.toggle("hidden", !shouldShowPracticeStatsNotice());
  document.getElementById("homePracticeStatsNoticeKept")?.classList.toggle("hidden", !hasStoredPracticeStats());
}

function answerPracticeStatsNotice(enabled) {
  const want = Boolean(enabled);
  requestPracticeStatsEnabled(want, {
    returnModal: null,
    onAfterChange(isOn) {
      document.getElementById("homePracticeStatsNotice")?.classList.add("hidden");
      if (isOn !== want) return;
      showAppToast(isOn
        ? tr("Übungsstatistik eingeschaltet.", "Practice statistics turned on.")
        : tr("Übungsstatistik bleibt ausgeschaltet.", "Practice statistics stay turned off."), "success");
    }
  });
}

function openPracticeStatsSettings() {
  openSettingsModal();
  const btn = document.getElementById("practiceStatsSwitch");
  setTimeout(() => {
    btn?.scrollIntoView?.({ behavior: getScrollBehavior(), block: "center" });
    btn?.focus?.({ preventScroll: true });
  }, 60);
}

function initPracticeStats() {
  document.getElementById("practiceStatsSwitch")?.addEventListener("click", () => {
    requestPracticeStatsEnabled(!isPracticeStatsEnabled(), { returnModal: "settings" });
  });
  document.getElementById("practiceStatsDeleteBtn")?.addEventListener("click", () => {
    // Der Knopf verschwindet mit den Daten, der Fokus bleibt in der Nähe
    if (deletePracticeStats()) document.getElementById("practiceStatsSwitch")?.focus({ preventScroll: true });
  });
  document.querySelectorAll("[data-welcome-stats]").forEach(btn => {
    btn.addEventListener("click", () => {
      requestPracticeStatsEnabled(btn.dataset.welcomeStats === "on", { returnModal: null });
    });
  });
  document.querySelectorAll("[data-stats-notice]").forEach(btn => {
    btn.addEventListener("click", () => answerPracticeStatsNotice(btn.dataset.statsNotice === "on"));
  });
  document.getElementById("spacePracticeStatsBtn")?.addEventListener("click", openPracticeStatsSettings);
  document.getElementById("profileImportStatsSwitch")?.addEventListener("click", (e) => {
    const btn = e.currentTarget;
    btn.setAttribute("aria-checked", String(btn.getAttribute("aria-checked") !== "true"));
  });
  // In einem anderen Tab umgeschaltet
  window.addEventListener?.("storage", (e) => {
    if (e.key === PRACTICE_STATS_STORAGE_KEY) refreshPracticeStatsViews();
  });
  renderPracticeStatsSettings();
  renderWelcomeStatsStep();
  renderPracticeStatsNotice();
}
