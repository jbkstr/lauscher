/**
 * Lauscher • Hörhilfe für zwei verwechselte Klänge (js/listening-aid.js)
 *
 * Freiwilliger Hörvergleich nach wiederholten Verwechslungen, je Paar ein Eintrag in LISTENING_AIDS:
 * - majorMinor: Dur und Moll im Einstieg von „Songs nach Gehör“ und „Erstes Instrumentenjahr“
 * - fourthFifth: Quarte und Quinte aufwärts in „Musiklehre & Gehör · Grundstufe“, Stufe „bis zur Quinte“
 * Angeboten wird sie nach der Antwort im laufenden Pfadschritt (offerListeningAid) und hinter „Gerade knifflig“ für
 * dasselbe Paar (openTrickySpot, js/practice-insights.js). Ablauf im Fenster #listeningAidBackdrop:
 * - "compare": beide Klänge vom selben Ausgangston hören, dazu das Merkmal, das sie unterscheidet
 * - "task": LISTENING_AID_TASKS Aufgaben, in denen sich allein der Ausgangston ändert
 * - "answered": Lösung und derselbe Vergleich auf diesem Ausgangston
 * Die Hilfsaufgaben berühren weder levelStats noch Serie, Schwächen-Gewichte, Meilensteine oder Einstellungen.
 * Alles steht nur in state.listeningAid* und gilt bis zum nächsten App-Start.
 */
"use strict";

const LISTENING_AID_ENABLED = true;
const LISTENING_AID_TASKS = 3;
// Angebot, wenn in LISTENING_AID_MISSES der letzten LISTENING_AID_WINDOW Aufgaben zu diesem Paar der andere Klang gewählt wurde
const LISTENING_AID_WINDOW = 6;
const LISTENING_AID_MISSES = 3;
const LISTENING_AID_ROOT_SPAN = 5;     // Halbtöne um den ersten Ausgangston, damit die Lage gleich bleibt
const LISTENING_AID_GAP_MS = 250;      // Stille zwischen zwei Beispielen
const LISTENING_AID_THIRDS = Object.freeze({ maj: 4, min: 3 });

/**
 * scope/keys: Übung und Paar wie in „Gerade knifflig“. steps: Pfadschritte mit Angebot. spotLevel: nur auf dieser Stufe
 * (null = jede). roots/defaultRoot: mögliche Ausgangstöne wie in der Übung. play/playDifference liefern die Klangdauer in ms.
 */
const LISTENING_AIDS = Object.freeze({
  majorMinor: Object.freeze({
    scope: "chord-arp-up", keys: Object.freeze(["maj", "min"]), spotLevel: CHORD_ENTRY_LEVEL,
    steps: Object.freeze({ "songs-by-ear": [`chord-arp-up:${CHORD_ENTRY_LEVEL}`], "first-year": [`chord-arp-up:${CHORD_ENTRY_LEVEL}`] }),
    roots: () => getChordAidRootKeys().map(key => HARMONIC_DATA.roots[key].midi),
    defaultRoot: () => HARMONIC_DATA.roots[resolveChordRootKey()].midi,
    label: key => formatHearingComparisonQuality(key === "maj" ? "major" : "minor"),
    title: () => tr("Dur und Moll vergleichen", "Compare major and minor"),
    question: () => tr("Dur oder Moll?", "Major or minor?"),
    anchor: () => tr(
      "Achte auf den Schritt vom ersten zum mittleren Ton. Bei Moll ist er kleiner.",
      "Focus on the step from the first to the middle note. It’s smaller in minor."
    ),
    solutionLabel: () => tr("Dieser Akkord", "This chord"),
    playLabel: key => key === "maj" ? tr("▶ Dur", "▶ Major") : tr("▶ Moll", "▶ Minor"),
    playStatus: key => key === "maj" ? tr("Dur klingt …", "Playing major…") : tr("Moll klingt …", "Playing minor…"),
    differenceLabel: () => tr("Nur den Unterschied hören", "Hear just the difference"),
    differenceStatus: () => tr("Zuerst Dur, dann Moll.", "First major, then minor."),
    play: (rootMidi, key) => playChordArpeggioNotes([0, LISTENING_AID_THIRDS[key], 7].map(step => midiToNote(rootMidi + step))),
    playDifference: (rootMidi, key) => playChordArpeggioNotes([0, LISTENING_AID_THIRDS[key]].map(step => midiToNote(rootMidi + step)))
  }),
  fourthFifth: Object.freeze({
    scope: "interval-melodic", keys: Object.freeze(["P4", "P5"]), spotLevel: null,
    steps: Object.freeze({ "theory-ear-1": ["interval-melodic:11"] }),
    roots: () => Array.from({ length: 12 }, (_, i) => 53 + i), // wie pickMelodicRootMidi aufwärts
    defaultRoot: () => 60,
    label: key => key === "P4" ? tr("Quarte", "Fourth") : tr("Quinte", "Fifth"),
    title: () => tf("Vergleich: {pair}", "Comparison: {pair}", { pair: `${tr("Quarte", "Fourth")} ↔ ${tr("Quinte", "Fifth")}` }),
    question: () => tr("Welches Intervall?", "Which interval?"),
    // Merkhilfe für den Klang ohne Zusammenhang, in einem Stück kann es anders sein. Deshalb „meist“.
    anchor: () => tr(
      "Bei der Quinte ruht meist der untere Ton, bei der Quarte der obere.",
      "In a fifth, the lower note usually feels at rest. In a fourth, it’s the upper one."
    ),
    solutionLabel: () => tr("Dieses Intervall", "This interval"),
    playLabel: key => `▶\u00A0${key === "P4" ? tr("Quarte", "Fourth") : tr("Quinte", "Fifth")}`,
    playStatus: key => key === "P4" ? tr("Quarte", "Fourth") : tr("Quinte", "Fifth"),
    differenceLabel: () => tr("Hören, welcher Ton ruht", "Hear which note is at rest"),
    differenceStatus: () => `${tr("Quarte", "Fourth")} · ${tr("Quinte", "Fifth")}`,
    play: (rootMidi, key) => playMelodicIntervalPair(midiToNote(rootMidi), midiToNote(rootMidi + HARMONIC_DATA.intervals[key].semitones),
      { playHarmonicAfter: Boolean(state.settings.intervalMelodicThenHarmonic) }),
    playDifference: (rootMidi, key) => playIntervalRestingNote(rootMidi, key)
  })
});

// ---------- Anlass ----------

/** Hörhilfe zum laufenden Pfadschritt, sonst null */
function getListeningAidForRun(ex) {
  if (!LISTENING_AID_ENABLED) return null;
  return Object.keys(LISTENING_AIDS).find(id =>
    LISTENING_AIDS[id].scope === ex?.reviewScope && isLearningPathStepRun(LISTENING_AIDS[id].steps)) || null;
}

/** Aufruf aus handleDefaultWrongAnswer (js/playback.js): Wurde statt des einen Klangs der andere aus dem Paar gewählt? */
function noteListeningAidMiss(ex, chosenKey) {
  const keys = LISTENING_AIDS[getListeningAidForRun(ex)]?.keys;
  if (keys?.includes(ex.reviewKey) && keys.includes(chosenKey) && chosenKey !== ex.reviewKey) ex.listeningAidMiss = true;
}

/** Aufruf aus recordExerciseStreakSuccess (js/exercise-stage.js): einmal je gelöster Aufgabe, die einen Klang des Paars fragt */
function noteListeningAidSolved(ex) {
  const kind = getListeningAidForRun(ex);
  if (!kind || !LISTENING_AIDS[kind].keys.includes(ex.reviewKey)) return;
  state.listeningAidLog[kind] = [...(state.listeningAidLog[kind] || []), Boolean(ex.listeningAidMiss)].slice(-LISTENING_AID_WINDOW);
}

/** Paar, für das die Hörhilfe direkt nach dieser Aufgabe passt, sonst null. Höchstens einmal je Paar und App-Start. */
function getListeningAidOffer(ex) {
  const kind = ex?.listeningAidMiss ? getListeningAidForRun(ex) : null;
  if (!kind || state.listeningAidShown[kind]) return null;
  return (state.listeningAidLog[kind] || []).filter(Boolean).length >= LISTENING_AID_MISSES ? kind : null;
}

/**
 * Nach dem Antwortklang, vor dem Hinweis auf den zweiten Übungstag: Lob passt nicht direkt hinter mehrere Fehler.
 * advance: der abgebrochene Aufgabenwechsel. Er läuft noch einmal, sobald die letzte Meldung verschwunden ist.
 */
function offerListeningAid(ex, advance) {
  if (state.listeningAid) return true;
  const kind = getListeningAidOffer(ex);
  if (!kind || getOpenModalName() || document.hidden) return false;
  if (isExerciseNoticeVisible()) {
    audioEngine.registerTimer(advance, 200);
    return true;
  }
  return openListeningAid({ kind, ex, rootMidi: ex.targetItem.rootMidi });
}

/** „Gerade knifflig“ mit einem Paar, zu dem es eine Hörhilfe gibt: zuerst sie, danach wie bisher der Vergleichs-Drill */
function getListeningAidForSpot(spot) {
  if (!LISTENING_AID_ENABLED || !spot) return null;
  return Object.keys(LISTENING_AIDS).find(id => {
    const { scope, keys, spotLevel } = LISTENING_AIDS[id];
    return spot.scope === scope && keys.every(key => spot.keys.includes(key))
      && (spotLevel === null || getFocusDrillLevel(spot.scope, spot.keys) === spotLevel);
  }) || null;
}

function openListeningAid({ kind, ex = null, spot = null, rootMidi = LISTENING_AIDS[kind].defaultRoot() }) {
  if (state.exam?.active || getOpenModalName()) return false;
  audioEngine.stopPlayback();
  state.listeningAidShown[kind] = true;
  state.listeningAidLog[kind] = [];
  state.listeningAid = {
    kind, ex, spot, baseMidi: rootMidi, rootMidi, phase: "compare", index: 0, target: null, answer: null,
    sound: null, status: "", resume: false
  };
  renderListeningAid(state.listeningAid);
  setModalVisibility("listeningAid");
  pushAppHistory("listeningAid");
  return true;
}

// ---------- Aufgaben ----------

/** Nur der Ausgangston wechselt. Die Lösung fällt jedes Mal neu, auch zweimal hintereinander. */
function pickListeningAidTask(aid) {
  const { keys, roots: getRoots } = LISTENING_AIDS[aid.kind];
  const roots = getRoots().filter(midi => midi !== aid.rootMidi && Math.abs(midi - aid.baseMidi) <= LISTENING_AID_ROOT_SPAN);
  return {
    rootMidi: roots[Math.floor(Math.random() * roots.length)],
    target: keys[Math.random() < 0.5 ? 0 : 1]
  };
}

function startListeningAidTask() {
  const aid = state.listeningAid;
  if (!aid || aid.index >= LISTENING_AID_TASKS) return;
  Object.assign(aid, pickListeningAidTask(aid), { phase: "task", index: aid.index + 1, answer: null });
  playListeningAid([aid.target]);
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

/**
 * Intervall aufwärts, danach noch einmal der Ton, der meist ruht, mit seiner tieferen Oktave: bei der Quarte der obere,
 * bei der Quinte der untere. Dieselbe Zuordnung wie in der klingenden Antwort (js/musical-moments.js).
 */
function playIntervalRestingNote(rootMidi, key) {
  const playbackId = audioEngine.playbackId;
  const timing = getMelodicIntervalTiming(state.activeBpm);
  const low = midiToNote(rootMidi);
  const high = midiToNote(rootMidi + HARMONIC_DATA.intervals[key].semitones);
  const rest = rootMidi + INTERVAL_ECHO_HOMES[key][0].tonic;
  const steps = [
    () => audioEngine.playStep([low], timing.note1DurSec, null, "cadence", intervalNoteOptions(low, high, 0)),
    () => audioEngine.playStep([high], timing.note1DurSec, null, "cadence", intervalNoteOptions(low, high, 1)),
    () => audioEngine.playStep([midiToNote(rest - 12), midiToNote(rest)], timing.note2DurSec, null, "cadence")
  ];
  steps.forEach((play, idx) => {
    if (idx === 0) {
      play();
      return;
    }
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId === playbackId) play();
    }, idx * timing.stepMs);
  });
  return 2 * timing.stepMs + Math.round(timing.note2DurSec * 1000) + 120;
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
async function playListeningAid(keys, { difference = false, status = "" } = {}) {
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
      if (idx >= keys.length) {
        finish("");
        return;
      }
      const { play, playDifference } = LISTENING_AIDS[aid.kind];
      const durationMs = (difference ? playDifference : play)(aid.rootMidi, keys[idx]);
      audioEngine.registerTimer(() => playNext(idx + 1), durationMs + LISTENING_AID_GAP_MS);
    };
    playNext(0);
  } catch (_) {
    if (isCurrent()) finish(tr("Bitte starte die Wiedergabe erneut.", "Please try playing again."));
  }
}

// ---------- Fenster ----------

function renderListeningAid(aid) {
  const el = name => document.getElementById("listeningAid" + name);
  const { phase, index, target, answer } = aid;
  const pair = LISTENING_AIDS[aid.kind];
  const [first, second] = pair.keys;
  const isTask = phase === "task";
  const isDone = phase === "answered" && index >= LISTENING_AID_TASKS;
  const isWrong = phase === "answered" && answer !== target;

  // Während des Klangs keine Ansage dazwischen. Sie folgt, sobald er verklungen ist.
  if (aid.sound) el("Status").setAttribute("aria-busy", "true");
  el("Title").textContent = pair.title();
  el("Heading").textContent = isTask
    ? tf("Aufgabe {n} von {total}", "Question {n} of {total}", { n: index, total: LISTENING_AID_TASKS })
    : phase === "compare" ? pair.question()
    : isWrong ? wrongAnswerText(pair.label(answer))
    : tf("Richtig: {answer}", "Correct: {answer}", { answer: pair.label(target) });
  el("Message").textContent = isTask ? pair.question() : phase === "compare" || isWrong ? pair.anchor() : "";
  el("Message").classList.toggle("hidden", !el("Message").textContent);
  el("Reveal").classList.toggle("hidden", !isWrong);
  el("RevealLabel").textContent = pair.solutionLabel();
  el("RevealValue").textContent = isWrong ? pair.label(target) : "";

  el("Choices").classList.toggle("hidden", !isTask);
  el("First").textContent = pair.label(first);
  el("Second").textContent = pair.label(second);
  el("Compare").classList.toggle("hidden", isTask);
  el("PlayFirst").textContent = pair.playLabel(first);
  el("PlaySecond").textContent = pair.playLabel(second);
  el("Difference").textContent = pair.differenceLabel();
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
  const getPair = () => LISTENING_AIDS[state.listeningAid.kind];
  bind("Close", () => closeActiveModal());
  // Erster und zweiter Klang des Paars, in der Reihenfolge von keys
  ["First", "Second"].forEach((name, idx) => {
    bind(name, () => answerListeningAid(getPair().keys[idx]));
    bind(`Play${name}`, () => playListeningAid([getPair().keys[idx]], { status: getPair().playStatus(getPair().keys[idx]) }));
  });
  bind("Difference", () => playListeningAid(getPair().keys, { difference: true, status: getPair().differenceStatus() }));
  bind("Again", () => playListeningAid([state.listeningAid?.target]));
  bind("Next", () => startListeningAidTask());
  bind("Practice", () => continueFromListeningAid());
}

registerAudioSession("listening-aid", {
  order: 15,
  stop: () => stopListeningAidPlayback(),
  isActive: () => Boolean(state?.listeningAid)
});
