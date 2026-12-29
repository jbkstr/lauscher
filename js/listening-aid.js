/**
 * Lauscher • Hörhilfe für Dur und Moll (js/listening-aid.js)
 *
 * Freiwilliger Hörvergleich nach wiederholten Verwechslungen. Pilot nur im Einstieg „Dur oder Moll“ des Pfads
 * „Songs nach Gehör“ (offerListeningAid nach der Antwort) und hinter „Gerade knifflig“ für dasselbe Paar
 * (openTrickySpot, js/practice-insights.js). Ablauf im Fenster #listeningAidBackdrop:
 * - "compare": beide Akkorde vom selben Grundton gebrochen hören, dazu nur die ersten zwei Töne
 * - "task": LISTENING_AID_TASKS Aufgaben, in denen sich allein der Grundton ändert
 * - "answered": Lösung und derselbe Vergleich auf diesem Grundton
 * Die Hilfsaufgaben berühren weder levelStats noch Serie, Schwächen-Gewichte, Meilensteine oder Einstellungen.
 * Alles steht nur in state.listeningAid* und gilt bis zum nächsten App-Start.
 */
"use strict";

const LISTENING_AID_ENABLED = true;
const LISTENING_AID_TASKS = 3;
// Angebot, wenn in LISTENING_AID_MISSES der letzten LISTENING_AID_WINDOW Aufgaben die falsche Farbe gewählt wurde
const LISTENING_AID_WINDOW = 6;
const LISTENING_AID_MISSES = 3;
const LISTENING_AID_ROOT_SPAN = 5;     // Halbtöne um den ersten Grundton, damit die Lage gleich bleibt
const LISTENING_AID_GAP_MS = 250;      // Stille zwischen zwei Beispielen
const LISTENING_AID_MODE = "chord-arp-up";
const LISTENING_AID_THIRDS = Object.freeze({ major: 4, minor: 3 });

// ---------- Anlass ----------

/** Aufruf aus recordExerciseStreakSuccess (js/exercise-stage.js): einmal je gelöster Aufgabe */
function noteListeningAidSolved(ex) {
  if (!LISTENING_AID_ENABLED || !isSongsByEarEntryRun() || ex?.reviewScope !== LISTENING_AID_MODE) return;
  state.listeningAidLog = [...state.listeningAidLog, Boolean(ex.hadWrongAttempt)].slice(-LISTENING_AID_WINDOW);
}

function shouldOfferListeningAid(ex) {
  return LISTENING_AID_ENABLED && !state.listeningAidShown && Boolean(ex?.hadWrongAttempt) && isSongsByEarEntryRun()
    && state.listeningAidLog.filter(Boolean).length >= LISTENING_AID_MISSES;
}

/**
 * Nach dem Antwortklang, vor dem Hinweis auf den zweiten Übungstag: Lob passt nicht direkt hinter mehrere Fehler.
 * advance: der abgebrochene Aufgabenwechsel. Er läuft noch einmal, sobald die letzte Meldung verschwunden ist.
 */
function offerListeningAid(ex, advance) {
  if (state.listeningAid) return true;
  if (!shouldOfferListeningAid(ex) || getOpenModalName() || document.hidden) return false;
  if (isExerciseNoticeVisible()) {
    audioEngine.registerTimer(advance, 200);
    return true;
  }
  return openListeningAid({ ex, rootMidi: ex.targetItem.rootMidi });
}

/** „Gerade knifflig“ mit Dur und Moll auf der Einstiegsstufe: zuerst die Hörhilfe, danach wie bisher der Vergleichs-Drill */
function isListeningAidSpot(spot) {
  return LISTENING_AID_ENABLED && spot?.scope === LISTENING_AID_MODE
    && ["maj", "min"].every(key => spot.keys.includes(key))
    && getFocusDrillLevel(spot.scope, spot.keys) === CHORD_ENTRY_LEVEL;
}

function openListeningAid({ ex = null, spot = null, rootMidi = HARMONIC_DATA.roots[resolveChordRootKey()].midi }) {
  if (state.exam?.active || getOpenModalName()) return false;
  audioEngine.stopPlayback();
  state.listeningAidShown = true;
  state.listeningAidLog = [];
  state.listeningAid = {
    ex, spot, baseMidi: rootMidi, rootMidi, phase: "compare", index: 0, quality: null, answer: null,
    sound: null, status: "", resume: false
  };
  renderListeningAid(state.listeningAid);
  setModalVisibility("listeningAid");
  pushAppHistory("listeningAid");
  return true;
}

// ---------- Aufgaben ----------

/** Nur der Grundton wechselt. Dur und Moll fallen jedes Mal neu, auch zweimal hintereinander. */
function pickListeningAidTask(aid) {
  const roots = Object.values(HARMONIC_DATA.roots).map(root => root.midi)
    .filter(midi => midi !== aid.rootMidi && Math.abs(midi - aid.baseMidi) <= LISTENING_AID_ROOT_SPAN);
  return {
    rootMidi: roots[Math.floor(Math.random() * roots.length)],
    quality: Math.random() < 0.5 ? "major" : "minor"
  };
}

function startListeningAidTask() {
  const aid = state.listeningAid;
  if (!aid || aid.index >= LISTENING_AID_TASKS) return;
  Object.assign(aid, pickListeningAidTask(aid), { phase: "task", index: aid.index + 1, answer: null });
  playListeningAid([aid.quality]);
}

function answerListeningAid(answer) {
  const aid = state.listeningAid;
  if (aid?.phase !== "task") return;
  stopListeningAidPlayback();
  aid.answer = answer;
  aid.phase = "answered";
  aid.status = "";
  renderListeningAid(aid);
}

// ---------- Klang ----------

function getListeningAidMidis(rootMidi, quality, firstTwo = false) {
  return [rootMidi, rootMidi + LISTENING_AID_THIRDS[quality], rootMidi + 7].slice(0, firstTwo ? 2 : 3);
}

function stopListeningAidPlayback() {
  const aid = state.listeningAid;
  if (!aid?.sound) return;
  aid.sound = null;
  aid.status = "";
  audioEngine.stopPlayback();
  renderListeningAid(aid);
}

/** Spielt die Beispiele nacheinander mit Instrument, Tempo und Anschlag der Übung. */
async function playListeningAid(qualities, { firstTwo = false, status = "" } = {}) {
  const aid = state.listeningAid;
  if (!aid) return;
  prepareAudioNonBlocking(); // iPhone: direkt beim Tipp
  audioEngine.stopPlayback();
  const sound = aid.sound = {};
  const isCurrent = () => state.listeningAid === aid && aid.sound === sound;
  const finish = text => {
    aid.sound = null;
    aid.status = text;
    renderListeningAid(aid);
  };
  aid.status = status;
  renderListeningAid(aid);
  try {
    if (!(await ensureAudioReadyFor({ trackGen: false, guard: isCurrent }))) return;
    if (state.master.muted || !(state.master.volume > 0) || !audioEngine.getActiveChordStems().length) {
      finish(tr("Bitte schalte den Ton und ein Akkordinstrument im Mixer ein.", "Please turn on sound and a chord instrument in the mixer."));
      return;
    }
    const playNext = idx => {
      if (!isCurrent()) return;
      if (idx >= qualities.length) {
        finish("");
        return;
      }
      const notes = getListeningAidMidis(aid.rootMidi, qualities[idx], firstTwo).map(midi => midiToNote(midi));
      const durationMs = playChordArpeggioNotes(notes);
      audioEngine.registerTimer(() => playNext(idx + 1), durationMs + LISTENING_AID_GAP_MS);
    };
    playNext(0);
  } catch (_) {
    if (isCurrent()) finish(tr("Der Akkord konnte nicht abgespielt werden. Versuche es erneut.", "The chord could not be played. Try again."));
  }
}

// ---------- Fenster ----------

function renderListeningAid(aid) {
  const el = name => document.getElementById("listeningAid" + name);
  const { phase, index, quality, answer } = aid;
  const isTask = phase === "task";
  const isDone = phase === "answered" && index >= LISTENING_AID_TASKS;
  const isWrong = phase === "answered" && answer !== quality;
  const anchor = tr(
    "Achte auf den Schritt vom ersten zum mittleren Ton. Bei Moll ist er kleiner.",
    "Focus on the step from the first to the middle note. It’s smaller in minor."
  );
  const majorLabel = formatHearingComparisonQuality("major");
  const minorLabel = formatHearingComparisonQuality("minor");

  // Während des Klangs keine Ansage dazwischen. Sie folgt, sobald er verklungen ist.
  if (aid.sound) el("Status").setAttribute("aria-busy", "true");
  el("Title").textContent = tr("Dur und Moll vergleichen", "Compare major and minor");
  el("Heading").textContent = isTask
    ? tf("Aufgabe {n} von {total}", "Question {n} of {total}", { n: index, total: LISTENING_AID_TASKS })
    : phase === "compare" ? tr("Dur oder Moll?", "Major or minor?")
    : isWrong ? wrongAnswerText(formatHearingComparisonQuality(answer))
    : tf("Richtig: {answer}", "Correct: {answer}", { answer: formatHearingComparisonQuality(quality) });
  el("Message").textContent = isTask ? tr("Dur oder Moll?", "Major or minor?") : phase === "compare" || isWrong ? anchor : "";
  el("Message").classList.toggle("hidden", !el("Message").textContent);
  el("Reveal").classList.toggle("hidden", !isWrong);
  el("RevealLabel").textContent = tr("Dieser Akkord", "This chord");
  el("RevealValue").textContent = isWrong ? formatHearingComparisonQuality(quality) : "";

  el("Choices").classList.toggle("hidden", !isTask);
  el("Major").textContent = majorLabel;
  el("Minor").textContent = minorLabel;
  el("Compare").classList.toggle("hidden", isTask);
  el("PlayMajor").textContent = tr("▶ Dur", "▶ Major");
  el("PlayMinor").textContent = tr("▶ Moll", "▶ Minor");
  el("Difference").textContent = tr("Nur den Unterschied hören", "Hear just the difference");
  el("Again").textContent = tr("Noch einmal hören", "Listen again");
  el("Again").classList.toggle("hidden", !isTask);
  el("Sound").textContent = aid.status;

  // Nach der letzten Aufgabe bleibt nur der Weg zurück in die Übung
  el("Next").textContent = phase === "compare" ? tr("▶ Jetzt selbst probieren", "▶ Try it myself") : tr("Weiter", "Next");
  el("Next").classList.toggle("hidden", isTask || isDone);
  el("Practice").textContent = tr("Weiterüben", "Keep practicing");
  el("Practice").classList.toggle("btn-primary-action", isDone);
  el("Practice").classList.toggle("btn-secondary-action", !isDone);
  if (!aid.sound) el("Status").setAttribute("aria-busy", "false");

  // Der gedrückte Knopf kann verschwunden sein: Fokus auf die neue Überschrift
  const backdrop = el("Backdrop");
  const active = document.activeElement;
  const isFocusLost = !active || active === document.body
    || (backdrop.contains(active) && Boolean(active.closest?.(".hidden")));
  if (!backdrop.classList.contains("modal-hidden") && isFocusLost) el("Status").focus({ preventScroll: true });
}

/** „Weiterüben“: zurück zur unveränderten Übung mit einem neuen Beispiel, von der Startseite aus in den Vergleichs-Drill */
function continueFromListeningAid() {
  const aid = state.listeningAid;
  if (!aid) return;
  stopListeningAidPlayback();
  if (aid.ex) {
    if (state.settings.autoNextAfterCorrect || state.settings.loop) prepareAudioNonBlocking();
    aid.resume = true;
    closeActiveModal();
    return;
  }
  state.listeningAid = null;
  setModalVisibility(null);
  startFocusDrill(aid.spot, { skipHistoryPush: true });
  replaceAppHistory(null);
}

/** Aufruf aus setModalVisibility, egal wie das Fenster geschlossen wurde. ✕, Escape und „Zurück“ bleiben ohne Ton. */
function leaveListeningAid() {
  const aid = state.listeningAid;
  if (!aid) return;
  stopListeningAidPlayback();
  state.listeningAid = null;
  if (aid.ex) resumeExerciseAfterDialog(aid);
}

function initListeningAid() {
  const backdrop = document.getElementById("listeningAidBackdrop");
  if (!LISTENING_AID_ENABLED || !backdrop) return;
  // Gehaltenes Enter darf keine Antwort auf die nächste Aufgabe geben
  backdrop.addEventListener("keydown", event => {
    if (event.repeat && (event.key === "Enter" || event.key === " ")) event.preventDefault();
  });
  backdrop.addEventListener("click", event => {
    if (event.target === backdrop) closeActiveModal();
  });
  const bind = (name, handler) => document.getElementById("listeningAid" + name)?.addEventListener("click", handler);
  bind("Close", () => closeActiveModal());
  bind("PlayMajor", () => playListeningAid(["major"], { status: tr("Dur klingt …", "Playing major…") }));
  bind("PlayMinor", () => playListeningAid(["minor"], { status: tr("Moll klingt …", "Playing minor…") }));
  bind("Difference", () => playListeningAid(["major", "minor"], {
    firstTwo: true, status: tr("Zuerst Dur, dann Moll.", "First major, then minor.")
  }));
  bind("Major", () => answerListeningAid("major"));
  bind("Minor", () => answerListeningAid("minor"));
  bind("Again", () => playListeningAid([state.listeningAid?.quality]));
  bind("Next", () => startListeningAidTask());
  bind("Practice", () => continueFromListeningAid());
}

registerAudioSession("listening-aid", {
  order: 15,
  stop: () => stopListeningAidPlayback(),
  isActive: () => Boolean(state?.listeningAid)
});
