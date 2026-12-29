/**
 * Lauscher • Letzten Akkord heraushören (js/ending-quiz.js)
 *
 * Freiwillige Frage in der Zugabe zu Dur und Moll: „Klingt der letzte Akkord in Dur oder in Moll?“
 * Sie steht erst bereit, wenn die gleichzeitig gespielten Dreiklänge auf Stufe 1 erledigt sind (isEndingQuizUnlocked).
 * Bereich #endingQuizPane im Fenster der Tagesrunde, Wiedergabe über playEncoreEvents (js/musical-encore.js).
 * Keine Wertung und nichts im Profil. Alles steht in state.ending* und gilt bis zum nächsten App-Start.
 */
"use strict";

/**
 * Eigens komponierte Phrasen. Alle Töne in Halbtönen zum Grundton des letzten Akkords, Zeiten in Schlägen.
 * Vor dem Schluss erklingt weder dessen große noch dessen kleine Terz (auch nicht in anderer Oktave). So passen beide
 * Schlüsse gleich gut, und nichts davor verrät die Antwort. Der Schluss ist mal Grundakkord der Tonart, mal nicht.
 * Jede Phrase hat einen anderen Grundton. Änderungen am Klang nur mit neuer Hörprobe.
 */
const ENDING_PHRASES = Object.freeze([
  // Walzer, der Schluss ist das Ziel der Tonart
  { id: "waltz", beat: .44, root: 62, end: 9, close: [-12, 0, 7, 12],
    chords: [[0, .95, [-19]], [1, .8, [-7, -3, 0]], [2, .8, [-7, -3, 0]], [3, .95, [-10]], [4, .8, [-7, -3, 2]], [5, .8, [-7, -3, 2]],
      [6, .95, [-17]], [7, .8, [-5, -1, 2]], [8, .8, [-5, -1, 2]]],
    melody: [[0, 1.9, 12], [2, .9, 14], [3, 1.9, 17], [5, .9, 14], [6, .9, 14], [7, .9, 12], [8, .9, 11]] },
  // Langsam und dunkel, mit Mollsubdominante
  { id: "ballad", beat: .62, root: 57, end: 8, close: [-12, 0, 7, 12],
    chords: [[0, 3.8, [-7, -4, 0, 5]], [4, 1.9, [-10, -4, 0, 5]], [6, 1.9, [-17, -1, 2, 5]]],
    melody: [[0, 1.4, 12], [1.5, .45, 14], [2, 1.9, 17], [4, 1.4, 20], [5.5, .45, 19], [6, .95, 17], [7, .95, 14]] },
  // Rockig über der siebten und vierten Stufe
  { id: "rock", beat: .5, root: 64, end: 8, close: [-12, 0, 7, 12],
    chords: [[0, 1.4, [-12, -5, 0]], [1.5, .45, [-12, -5, 0]], [2, 1.4, [-14, -7, -2, 2]], [3.5, .45, [-14, -7, -2, 2]],
      [4, 1.4, [-19, -7, -3, 0]], [5.5, .45, [-19, -7, -3, 0]], [6, 1.4, [-14, -7, -2, 2]], [7.5, .45, [-14, -7, -2, 2]]],
    melody: [[0, .9, 12], [1, .45, 14], [1.5, .45, 12], [2, .9, 14], [3, .45, 17], [3.5, .45, 14], [4, 1.4, 12], [5.5, .45, 9],
      [6, .9, 10], [7, .45, 10], [7.5, .45, 14]] },
  // Wiegenlied in Dur, das auf der vierten Stufe stehen bleibt
  { id: "lullaby", beat: .27, root: 65, end: 18, close: [-12, 0, 7, 19],
    chords: [[0, 5.8, [-17]], [1, 1.9, [-5]], [2, 1.9, [-1]], [3, 1.9, [2]], [4, 1.9, [-1]], [5, .9, [-5]],
      [6, 5.8, [-10]], [7, 1.9, [-3]], [8, 1.9, [2]], [9, 1.9, [6]], [10, 1.9, [2]], [11, .9, [-3]],
      [12, 5.8, [-17]], [13, 1.9, [-7]], [14, 1.9, [-1]], [15, 1.9, [2]], [16, 1.9, [-1]], [17, .9, [-7]]],
    melody: [[0, 1.9, 11], [2, .9, 14], [3, 2.8, 19], [6, 1.9, 18], [8, .9, 14], [9, 2.8, 9], [12, .9, 11], [13, .9, 12], [14, .9, 14],
      [15, 2.8, 19]] },
  // Heiterer Gang mit fallendem Bass, Schluss auf der zweiten Stufe
  { id: "walk", beat: .48, root: 59, end: 8, close: [-12, 0, 7, 12],
    chords: [[0, 1.8, [-14]], [1, .9, [-2, 2, 5]], [2, 1.8, [-15]], [3, .9, [-3, 0, 5]], [4, 1.8, [-17]], [5, .9, [-5, -2, 2]],
      [6, 1.8, [-19]], [7, .9, [-5, -2, 2]]],
    melody: [[0, .9, 14], [1, .9, 17], [2, 1.4, 12], [3.5, .45, 14], [4, .9, 10], [5, .9, 14], [6, .9, 19], [7, .9, 14]] },
  // Spanisch gefärbt in Moll, Schluss auf der fünften Stufe
  { id: "habanera", beat: .5, root: 60, end: 9, close: [-12, 0, 7, 12],
    chords: [[0, 1.4, [-19, -4, 0, 5]], [1.5, .45, [-4, 0, 5]], [2, .9, [-4, 0, 5]], [3, 1.4, [-14, -2, 1, 5]], [4.5, .45, [-2, 1, 5]],
      [5, .9, [-2, 1, 5]], [6, 1.4, [-11, -4, 1, 5]], [7.5, .45, [-4, 1, 5]], [8, .9, [-4, 1, 5]]],
    melody: [[0, 1.4, 17], [1.5, .45, 19], [2, .9, 20], [3, 1.9, 17], [5, .9, 13], [6, .9, 17], [7, .9, 13], [8, .9, 10]] },
  // Schneller Tanz über leeren Quinten, von Anfang an offen zwischen Dur und Moll
  { id: "jig", beat: .2, root: 55, end: 24, close: [-12, 0, 7, 12],
    chords: [[0, 2.7, [-12, -5, 0]], [3, 2.7, [-12, -5, 0]], [6, 2.7, [-7, -3, 0]], [9, 2.7, [-7, -3, 0]],
      [12, 2.7, [-5, -2, 2]], [15, 2.7, [-5, -2, 2]], [18, 2.7, [-7, -3, 0]], [21, 2.7, [-7, -3, 0]]],
    melody: [[0, .9, 12], [1, .9, 14], [2, .9, 12], [3, 1.9, 7], [5, .9, 9], [6, .9, 12], [7, .9, 14], [8, .9, 12], [9, 1.9, 17],
      [11, .9, 14], [12, .9, 19], [13, .9, 17], [14, .9, 14], [15, 1.9, 10], [17, .9, 14], [18, 1.9, 12], [20, .9, 9], [21, 1.9, 9],
      [23, .9, 10]] },
  // Getragen in Moll, der Bass sinkt in Halbtönen, Schluss auf der vierten Stufe
  { id: "lament", beat: .64, root: 61, end: 8, close: [-12, 0, 7, 12],
    chords: [[0, 1.9, [-17, -5, -2, 2]], [2, 1.9, [-18, -3, 2, 6]], [4, 1.9, [-19, -2, 2, 5]], [6, 1.9, [-19, -3, 0, 5]]],
    melody: [[0, .9, 10], [1, .9, 14], [2, 1.4, 9], [3.5, .45, 12], [4, .9, 14], [5, .9, 17], [6, 1.4, 12], [7.5, .45, 14]] }
].map(Object.freeze));
const ENDING_THIRDS = Object.freeze({ major: 4, minor: 3 });
const ENDING_CLOSE_SEC = 2.4;
const ENDING_CLOSE_LEVEL = 1.4;   // Der gefragte Akkord klingt so laut wie die Phrase davor

/** Erst nach „Dreiklänge gleichzeitig, Stufe 1“ aus „Songs nach Gehör“, auch über eine höhere Stufe oder den Kurztest */
function isEndingQuizUnlocked() {
  return MUSICAL_ENCORE_ENABLED && getLearningPathStepStatus({ kind: "practice", mode: "interval-chords", level: 1 }) === "done";
}

// ---------- Klang ----------

/** Nur der letzte Akkord. Dur und Moll unterscheiden sich allein in der Terz. */
function buildEndingClose(phrase, quality, at = 0) {
  const notes = [...phrase.close, ENDING_THIRDS[quality]].sort((a, b) => a - b);
  return { at, dur: ENDING_CLOSE_SEC, notes: notes.map(note => phrase.root + note), velocity: .9, level: ENDING_CLOSE_LEVEL, isClose: true };
}

function buildEndingPhrase(phrase, quality) {
  const { beat, root } = phrase;
  const toEvent = ([pos, length, notes], velocity) => ({
    at: pos * beat, dur: length * beat, notes: [].concat(notes).map(note => root + note), velocity
  });
  return [
    // Einzelne Begleittöne klingen sonst lauter als ganze Akkorde
    ...phrase.chords.map(chord => toEvent(chord, chord[2].length === 1 ? .46 : .66)),
    ...phrase.melody.map(note => toEvent(note, .66))
  ].sort((a, b) => a.at - b.at).concat(buildEndingClose(phrase, quality, phrase.end * beat));
}

function playEndingQuiz(events, text = "") {
  const quiz = state.endingQuiz;
  if (!quiz) return;
  playEncoreEvents(events, {
    text,
    setStatus: status => {
      if (quiz !== state.endingQuiz) return;
      quiz.status = status;
      renderEndingQuiz();
    },
    // Antworten erst, wenn der gefragte Akkord zu hören war
    onEvent: event => {
      if (quiz !== state.endingQuiz || !event.isClose || quiz.heard) return;
      quiz.heard = true;
      renderEndingQuiz();
    }
  });
  renderEndingQuiz();
}

function playEndingPhrase() {
  if (state.endingQuiz) playEndingQuiz(buildEndingPhrase(state.endingQuiz.phrase, state.endingQuiz.quality));
}

// ---------- Ablauf ----------

/** Keine Phrase kommt wieder, solange eine noch nicht dran war, und nie zweimal dieselbe hintereinander. */
function pickEndingPhrase() {
  let open = ENDING_PHRASES.filter(phrase => !state.endingPhrasesHeard.includes(phrase.id));
  if (!open.length) {
    state.endingPhrasesHeard = state.endingPhrasesHeard.slice(-1);
    open = ENDING_PHRASES.filter(phrase => !state.endingPhrasesHeard.includes(phrase.id));
  }
  const phrase = open[Math.floor(Math.random() * open.length)];
  state.endingPhrasesHeard.push(phrase.id);
  return phrase;
}

function startEndingQuestion() {
  state.endingQuiz = {
    phrase: pickEndingPhrase(), quality: Math.random() < 0.5 ? "major" : "minor", answer: null, heard: false, status: ""
  };
  playEndingPhrase();
}

function openEndingQuiz() {
  if (state.exam?.active || !isEndingQuizUnlocked()) return;
  showDailyRoundPane("ending");
  startEndingQuestion();
}

function answerEndingQuiz(answer) {
  if (!state.endingQuiz?.heard || state.endingQuiz.answer) return;
  state.endingQuiz.answer = answer;
  stopMusicalEncore();
  renderEndingQuiz();
}

/** Zurück zum Ausgangspunkt: Lernpfad oder Rückblick der Tagesrunde */
function leaveEndingQuiz() {
  state.endingQuiz = null;
  if (encoreFromPath) {
    setModalVisibility(null);
    return;
  }
  returnFromEncoreToSummary();
}

function renderEndingQuiz() {
  const quiz = state.endingQuiz;
  if (!quiz) return;
  const el = name => document.getElementById("endingQuiz" + name);
  const { quality, answer, heard } = quiz;
  const isWrong = Boolean(answer) && answer !== quality;
  const isPlaying = isMusicalEncorePlaying();

  // Während des Klangs keine Ansage dazwischen. Sie folgt, sobald er verklungen ist.
  if (isPlaying) el("Status").setAttribute("aria-busy", "true");
  el("Heading").textContent = !answer
    ? tr("Klingt der letzte Akkord in Dur oder in Moll?", "Does the last chord sound major or minor?")
    : isWrong ? wrongAnswerText(formatHearingComparisonQuality(answer))
    : tf("Richtig: {answer}", "Correct: {answer}", { answer: formatHearingComparisonQuality(quality) });
  el("Reveal").classList.toggle("hidden", !isWrong);
  el("RevealLabel").textContent = isWrong ? tr("Dieser Akkord", "This chord") : "";
  el("RevealValue").textContent = isWrong ? formatHearingComparisonQuality(quality) : "";

  el("Choices").classList.toggle("hidden", Boolean(answer));
  el("Major").textContent = formatHearingComparisonQuality("major");
  el("Minor").textContent = formatHearingComparisonQuality("minor");
  el("Major").disabled = el("Minor").disabled = !heard;
  el("Compare").classList.toggle("hidden", !answer);
  el("PlayMajor").textContent = tr("▶ Dur", "▶ Major");
  el("PlayMinor").textContent = tr("▶ Moll", "▶ Minor");
  el("Difference").textContent = tr("Nur den Unterschied hören", "Hear just the difference");
  el("Again").textContent = tr("Noch einmal hören", "Listen again");
  el("Sound").textContent = quiz.status;
  el("Next").textContent = answer ? tr("Weiter", "Next") : tr("Überspringen", "Skip");
  el("Next").classList.toggle("btn-primary-action", Boolean(answer));
  el("Next").classList.toggle("btn-secondary-action", !answer);
  el("Back").textContent = encoreFromPath
    ? tr("Zurück zum Lernpfad", "Back to learning path") : tr("Zurück zum Rückblick", "Back to recap");
  if (!isPlaying) el("Status").setAttribute("aria-busy", "false");

  // Der gedrückte Knopf kann verschwunden sein: Fokus auf die neue Überschrift
  const active = document.activeElement;
  if (!active || active === document.body || active.closest?.(".hidden")) el("Status").focus({ preventScroll: true });
}

function initEndingQuiz() {
  const pane = document.getElementById("endingQuizPane");
  if (!pane) return;
  // Gehaltenes Enter darf keine Phrase überspringen
  pane.addEventListener("keydown", event => {
    if (event.repeat && (event.key === "Enter" || event.key === " ")) event.preventDefault();
  });
  const bind = (id, handler) => document.getElementById(id)?.addEventListener("click", handler);
  const playClose = quality => playEndingQuiz([buildEndingClose(state.endingQuiz.phrase, quality)], getEncoreStatusText(quality));
  bind("encoreQuizBtn", () => openEndingQuiz());
  bind("endingQuizMajor", () => answerEndingQuiz("major"));
  bind("endingQuizMinor", () => answerEndingQuiz("minor"));
  bind("endingQuizPlayMajor", () => playClose("major"));
  bind("endingQuizPlayMinor", () => playClose("minor"));
  bind("endingQuizDifference", () => playEndingQuiz(buildEncoreEvents(state.endingQuiz.phrase, "thirds"), getEncoreStatusText("thirds")));
  bind("endingQuizAgain", () => playEndingPhrase());
  bind("endingQuizNext", () => {
    startEndingQuestion();
    // Aus „Weiter“ ist „Überspringen“ geworden: Ein zweites Enter soll nicht gleich die nächste Phrase abbrechen
    document.getElementById("endingQuizStatus").focus({ preventScroll: true });
  });
  bind("endingQuizBack", () => leaveEndingQuiz());
}
