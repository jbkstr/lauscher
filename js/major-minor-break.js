/**
 * Lauscher • Dur und Moll zurückstellen (js/major-minor-break.js)
 *
 * Vielen fällt es schwer, Dur und Moll zu unterscheiden. Wer im Einstieg „Dur oder Moll“ nach 20 Aufgaben noch kaum über
 * dem Raten liegt, bekommt einmal den Rat, zuerst Melodien oder Rhythmus zu üben (Fenster #majorMinorBreakBackdrop).
 * Der Rat ändert weder Wertung noch Lernpfad. Gemerkt wird nur profile.majorMinorBreakSeen, damit er nicht wiederkommt.
 */
"use strict";

const MAJOR_MINOR_BREAK_ENABLED = true;
const MAJOR_MINOR_BREAK_TASKS = 20;
// Mit zwei Antworten schafft bloßes Raten 15 von 20 nur in 2 von 100 Fällen, 12 von 20 dagegen in jedem vierten
const MAJOR_MINOR_BREAK_MIN_FIRST_TRY = 15;

function shouldOfferMajorMinorBreak(ex) {
  if (!MAJOR_MINOR_BREAK_ENABLED || state.profile?.majorMinorBreakSeen !== false) return false;
  if (!isChordRootAutoMode(ex?.type) || getExerciseModeCurrentLevel(ex.type) !== CHORD_ENTRY_LEVEL) return false;
  if (state.currentView !== "exercise" || !isProgressHintsEnabled() || state.exam?.active || state.dailyRound?.active
    || state.practiceMix?.active || state.listenOnly?.active || state.focusDrill) return false;
  // Nach der Hörhilfe zuerst zeigen lassen, ob sie geholfen hat
  if (state.listeningAidShown.majorMinor && (state.listeningAidLog.majorMinor || []).length < LISTENING_AID_WINDOW) return false;
  const stats = getPracticeNodeStats(getPracticeNodeKeyFromSettings());
  return Boolean(stats) && !stats.mastered && stats.recentTotal >= MAJOR_MINOR_BREAK_TASKS
    && stats.recentFirstTry < MAJOR_MINOR_BREAK_MIN_FIRST_TRY;
}

/** Nach dem Antwortklang, wie offerListeningAid. advance: der abgebrochene Aufgabenwechsel, er läuft nach der letzten Meldung noch einmal. */
function offerMajorMinorBreak(ex, advance) {
  if (state.majorMinorBreak) return true;
  if (!shouldOfferMajorMinorBreak(ex) || getOpenModalName() || document.hidden) return false;
  if (isExerciseNoticeVisible()) {
    audioEngine.registerTimer(advance, 200);
    return true;
  }
  state.profile.majorMinorBreakSeen = true;
  saveUserProfile(state.profile);
  state.majorMinorBreak = { ex, resume: false };
  renderMajorMinorBreak();
  setModalVisibility("majorMinorBreak");
  pushAppHistory("majorMinorBreak");
  return true;
}

function renderMajorMinorBreak() {
  rotateMascotSlot("majorMinorBreakMascot", "happy", { slot: "break", animate: false });
  const setText = (name, text) => { document.getElementById("majorMinorBreak" + name).textContent = text; };
  setText("Title", tr("Noch knifflig? Das ist normal.", "Still tricky? That’s normal."));
  setText("Body", tr(
    "Dur und Moll zu unterscheiden, fällt vielen am Anfang schwer. Übe ruhig erst Melodien oder Rhythmus und versuch es später noch einmal.",
    "Many people find it hard to tell major from minor at first. Feel free to practice melodies or rhythm first and come back to this later."
  ));
  setText("Melody", tr("Melodien üben", "Practice melodies"));
  setText("Rhythm", tr("Rhythmus üben", "Practice rhythm"));
  setText("Continue", tr("Weiterüben", "Keep practicing"));
}

/** category: "melody" oder "rhythm" startet deren Einstiegsübung, null bleibt bei Dur und Moll */
function chooseMajorMinorBreak(category) {
  if (!state.majorMinorBreak) return;
  if (!category) {
    if (state.settings.autoNextAfterCorrect || state.settings.loop) prepareAudioNonBlocking();
    state.majorMinorBreak.resume = true;
    closeActiveModal();
    return;
  }
  prepareAudioNonBlocking();
  state.majorMinorBreak = null;
  setModalVisibility(null);
  launchAutoQuickMixItem(AUTO_QUICK_MIX_STARTERS.find(item => item.category === category), state.exerciseReturnView, { skipHistoryPush: true });
  replaceAppHistory(null);
}

/** Aufruf aus setModalVisibility, egal wie das Fenster geschlossen wurde. Escape und „Zurück“ bleiben ohne Ton. */
function leaveMajorMinorBreak() {
  const pending = state.majorMinorBreak;
  state.majorMinorBreak = null;
  if (pending) resumeExerciseAfterDialog(pending);
}

function initMajorMinorBreak() {
  const bind = (name, category) => document.getElementById("majorMinorBreak" + name)?.addEventListener("click", () => chooseMajorMinorBreak(category));
  bind("Melody", "melody");
  bind("Rhythm", "rhythm");
  bind("Continue", null);
}
