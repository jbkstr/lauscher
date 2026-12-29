/**
 * Lauscher • In der Zugabe selbst heraushören (js/ending-quiz.js)
 *
 * Freiwillige Frage zu einer unbekannten Phrase, je Thema der Zugabe ein Eintrag in ENCORE_QUIZZES:
 * - majorMinor: „Klingt der letzte Akkord in Dur oder in Moll?“, nach den gleichzeitigen Dreiklängen auf Stufe 1
 * - minorMajorThird: „Beginnt die Melodie mit einer kleinen oder großen Terz?“, nach „Intervalle bis zur Quinte“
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

/**
 * Eigens komponierte Melodieanfänge. Alle Töne in Halbtönen zum ersten Melodieton, Zeiten in Schlägen.
 * first/third: Einsatz und Länge der beiden gefragten Töne, darunter liegt eine leere Quinte. Sonst kommt weder die große
 * noch die kleine Terz über dem ersten Ton vor (auch nicht in anderer Oktave). So passt die Fortsetzung zu beiden Fassungen.
 * Der erste Ton ist je nach Phrase eine andere Stufe der Tonart, jede beginnt auf einem anderen Ton.
 * Änderungen am Klang nur mit neuer Hörprobe.
 */
const OPENING_PHRASES = Object.freeze([
  // Tanz über liegenden Quinten, offen zwischen Dur und Moll
  { id: "bourdon", beat: .27, root: 62, first: [0, 1.9], third: [2, 1.9],
    chords: [[0, 3.8, [-12, -5]], [4, 3.8, [-12, -5]], [8, 3.8, [-14, -7]], [12, 3.8, [-19, -7]], [16, 3.6, [-12, -5]]],
    melody: [[4, .9, 7], [5, .9, 10], [6, 1.9, 7], [8, .9, 5], [9, .9, 7], [10, 1.9, 2], [12, .9, 5], [13, .9, 2], [14, .9, 0],
      [15, .9, -2], [16, 3.6, 0]] },
  // Walzer in Dur, beginnt auf der zweiten Stufe
  { id: "waltz-opening", beat: .4, root: 64, first: [0, .95], third: [1, 1.9],
    chords: [[0, 2.7, [-12, -5]], [3, .9, [-19]], [4, 1.7, [-7, -3, 0]], [6, .9, [-14]], [7, 1.7, [-7, -2, 2]],
      [9, .9, [-19]], [10, 1.7, [-7, -3, 0]], [12, 2.8, [-14, -7, -2, 2]]],
    melody: [[3, 1.9, 5], [5, .9, 9], [6, 1.4, 10], [7.5, .45, 9], [8, .9, 5], [9, .9, 7], [10, .9, 5], [11, .9, 9], [12, 2.8, 10]] },
  // Getragen in Moll, beginnt auf der zweiten Stufe
  { id: "nocturne", beat: .55, root: 61, first: [0, 1.4], third: [1.5, 1.4],
    chords: [[0, 2.9, [-12, -5]], [3, .9, [-7, -3]], [4, .9, [-14, -7, 1]], [5, .9, [-18, -2, 1]], [6, 1.8, [-19, -7, -3, 0]],
      [8, 2.5, [-14, -7, -2, 1]]],
    melody: [[3, .9, 5], [4, 1.9, 10], [6, .9, 9], [7, .9, 5], [8, 2.5, 10]] },
  // Tango in Moll, beginnt auf der fünften Stufe
  { id: "tango", beat: .5, root: 67, first: [0, .95], third: [1, .95],
    chords: [[0, 1.8, [-24, -17, -12]], [2, 1.8, [-19, -12, -7, -4]], [4, 1.8, [-23, -11, -7, -4]], [6, 1.8, [-26, -14, -11, -7]],
      [8, .9, [-24, -12, -7, -4]], [9, .9, [-24, -17, -12, -5]], [10, 2.4, [-19, -12, -7, -4]]],
    melody: [[2, 1.4, 5], [3.5, .45, 7], [4, 1.4, 8], [5.5, .45, 7], [6, .9, 5], [7, .9, 10], [8, .9, 8], [9, .9, 7], [10, 2.4, 5]] },
  // Marsch in Dur, beginnt auf der fünften Stufe
  { id: "march", beat: .44, root: 60, first: [0, .95], third: [1, .95],
    chords: [[0, 1.8, [-12, -5]], [2, 1.8, [-19, -7, -3]], [4, 1.8, [-14, -7, -2]], [6, 1.8, [-17, -10, -2]], [8, .9, [-12, -7, -3]],
      [9, .9, [-12, -5]], [10, 2, [-19, -7, -3, 0]]],
    melody: [[2, .9, 5], [3, .9, 9], [4, 1.4, 10], [5.5, .45, 9], [6, .9, 7], [7, .9, 2], [8, .9, 9], [9, .9, 7], [10, 2, 5]] },
  // Romanze in Dur, beginnt auf der vierten Stufe
  { id: "romance", beat: .6, root: 65, first: [0, .95], third: [1, .95],
    chords: [[0, 1.9, [-24, -12, -5]], [2, 1.9, [-17, -10, -5]], [4, 1.9, [-22, -15, -10, -6]], [6, 1.9, [-22, -12, -6]],
      [8, 2.5, [-17, -10, -5, -1]]],
    melody: [[2, .95, 2], [3, .95, -1], [4, 1.4, 6], [5.5, .45, 7], [6, .95, 9], [7, .95, 6], [8, 2.5, 7]] },
  // Wiegenlied in Dur, beginnt auf der dritten Stufe
  { id: "cradle", beat: .25, root: 69, first: [0, 2.8], third: [3, 2.8],
    chords: [[0, 5.8, [-24]], [1, 1.9, [-12]], [2, 1.9, [-5]], [4, 1.9, [-12]], [5, .9, [-5]],
      [6, 5.8, [-19]], [7, 1.9, [-12]], [8, 1.9, [-7]], [10, 1.9, [-4]], [11, .9, [-7]],
      [12, 2.8, [-23]], [13, 1.9, [-11]], [14, .9, [-7]], [15, 2.8, [-26]], [16, 1.9, [-11]], [17, .9, [-7]], [18, 4, [-28, -16, -12]]],
    melody: [[6, 1.9, 5], [8, .9, 7], [9, 2.8, 8], [12, 1.9, 5], [14, .9, 1], [15, 2.8, -2], [18, 4, -4]] },
  // Habanera in Moll, beginnt auf der vierten Stufe
  { id: "habanera-opening", beat: .46, root: 63, first: [0, .95], third: [1, .95],
    chords: [[0, 1.8, [-12, -5]], [2, .9, [-22, -10, -6]], [3, 1.4, [-17]], [4.5, .45, [-10, -5, -2]], [5, .9, [-10, -5, -2]],
      [6, 1.4, [-14, -10, -7]], [7.5, 1.4, [-22, -10, -6, -3]], [9, 2.6, [-17, -10, -5, -2]]],
    melody: [[2, .9, 2], [3, 1.4, 7], [4.5, .45, 6], [5, .9, 7], [6, 1.4, 10], [7.5, .45, 9], [8, .9, 6], [9, 2.6, 7]] }
].map(Object.freeze));
const ENDING_THIRDS = Object.freeze({ major: 4, minor: 3 });
const ENDING_CLOSE_SEC = 2.4;
const ENDING_CLOSE_LEVEL = 1.4;   // Der gefragte Akkord klingt so laut wie die Phrase davor

const OPENING_START_SEC = 1.1;     // So lange klingt der zweite Ton mindestens, wenn nur der Anfang zu hören ist

/**
 * unlock: Dieser Übungsschritt muss erledigt sein. build/buildAsked: ganze Phrase und allein die gefragte Stelle,
 * das gefragte Ereignis trägt isAsked.
 */
const ENCORE_QUIZZES = Object.freeze({
  majorMinor: Object.freeze({
    phrases: ENDING_PHRASES,
    unlock: Object.freeze({ kind: "practice", mode: "interval-chords", level: 1 }),
    build: (phrase, quality) => buildEndingPhrase(phrase, quality),
    buildAsked: (phrase, quality) => [buildEndingClose(phrase, quality)],
    heading: () => tr("Dur oder Moll?", "Major or minor?"),
    question: () => tr("Klingt der letzte Akkord in Dur oder in Moll?", "Does the last chord sound major or minor?"),
    solutionLabel: () => tr("Dieser Akkord", "This chord"),
    playLabels: () => [tr("▶ Dur", "▶ Major"), tr("▶ Moll", "▶ Minor")]
  }),
  minorMajorThird: Object.freeze({
    phrases: OPENING_PHRASES,
    unlock: Object.freeze({ kind: "practice", mode: "interval-melodic", level: 11 }),
    build: (phrase, quality) => buildOpeningPhrase(phrase, quality),
    buildAsked: (phrase, quality) => buildOpeningStart(phrase, quality),
    heading: () => tr("Kleine oder große Terz?", "Minor or major third?"),
    question: () => tr("Beginnt die Melodie mit einer kleinen oder großen Terz?", "Does the melody start with a minor or major third?"),
    solutionLabel: () => tr("Dieses Intervall", "This interval"),
    playLabels: () => [tr("▶ Große Terz", "▶ Major 3rd"), tr("▶ Kleine Terz", "▶ Minor 3rd")]
  })
});

/** Erst wenn der passende Übungsschritt erledigt ist, auch über eine höhere Stufe oder den Kurztest */
function isEndingQuizUnlocked(topic) {
  return MUSICAL_ENCORE_ENABLED && getLearningPathStepStatus(ENCORE_QUIZZES[topic].unlock) === "done";
}

// ---------- Klang ----------

/** Nur der letzte Akkord. Dur und Moll unterscheiden sich allein in der Terz. */
function buildEndingClose(phrase, quality, at = 0) {
  const notes = [...phrase.close, ENDING_THIRDS[quality]].sort((a, b) => a - b);
  return { at, dur: ENDING_CLOSE_SEC, notes: notes.map(note => phrase.root + note), velocity: .9, level: ENDING_CLOSE_LEVEL, isAsked: true };
}

/** Begleitung und Melodie einer Phrase in Sekunden. single: Anschlag einzelner Begleittöne, sie klingen sonst lauter als Akkorde. */
function buildQuizPhraseEvents({ beat, root, chords, melody }, { chord, single, tune }) {
  const toEvent = ([pos, length, notes], velocity) => ({
    at: pos * beat, dur: length * beat, notes: [].concat(notes).map(note => root + note), velocity
  });
  return [
    ...chords.map(entry => toEvent(entry, entry[2].length === 1 ? single : chord)),
    ...melody.map(note => toEvent(note, tune))
  ].sort((a, b) => a.at - b.at);
}

function buildEndingPhrase(phrase, quality) {
  return buildQuizPhraseEvents(phrase, { chord: .66, single: .46, tune: .66 })
    .concat(buildEndingClose(phrase, quality, phrase.end * phrase.beat));
}

/** Beide Fassungen unterscheiden sich allein im zweiten Melodieton. */
function buildOpeningPhrase(phrase, quality) {
  const { beat, root, first, third } = phrase;
  return [
    ...buildQuizPhraseEvents(phrase, { chord: .56, single: .44, tune: .7 }),
    { at: first[0] * beat, dur: first[1] * beat, notes: [root], velocity: .76 },
    { at: third[0] * beat, dur: third[1] * beat, notes: [root + ENDING_THIRDS[quality]], velocity: .88, isAsked: true }
  ].sort((a, b) => a.at - b.at);
}

/** Nur der Anfang: beide Töne mit ihrer Begleitung */
function buildOpeningStart(phrase, quality) {
  const at = phrase.third[0] * phrase.beat;
  const next = (phrase.third[0] + phrase.third[1]) * phrase.beat;
  const end = Math.max(next, at + OPENING_START_SEC);
  return buildOpeningPhrase(phrase, quality).filter(event => event.at < next)
    .map(event => ({ ...event, dur: event.isAsked ? end - event.at : Math.min(event.dur, end - event.at) }));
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
    // Antworten erst, wenn die gefragte Stelle zu hören war
    onEvent: event => {
      if (quiz !== state.endingQuiz || !event.isAsked || quiz.heard) return;
      quiz.heard = true;
      renderEndingQuiz();
    }
  });
  renderEndingQuiz();
}

function playEndingPhrase() {
  const quiz = state.endingQuiz;
  if (quiz) playEndingQuiz(ENCORE_QUIZZES[quiz.topic].build(quiz.phrase, quiz.quality));
}

// ---------- Ablauf ----------

/** Keine Phrase kommt wieder, solange eine noch nicht dran war, und nie zweimal dieselbe hintereinander. */
function pickEndingPhrase(topic) {
  const { phrases } = ENCORE_QUIZZES[topic];
  const getOpen = () => phrases.filter(phrase => !state.endingPhrasesHeard.includes(phrase.id));
  let open = getOpen();
  if (!open.length) {
    const last = state.endingPhrasesHeard.findLast(id => phrases.some(phrase => phrase.id === id));
    state.endingPhrasesHeard = state.endingPhrasesHeard.filter(id => id === last || !phrases.some(phrase => phrase.id === id));
    open = getOpen();
  }
  const phrase = open[Math.floor(Math.random() * open.length)];
  state.endingPhrasesHeard.push(phrase.id);
  return phrase;
}

function startEndingQuestion(topic) {
  state.endingQuiz = {
    topic, phrase: pickEndingPhrase(topic), quality: Math.random() < 0.5 ? "major" : "minor", answer: null, heard: false, status: ""
  };
  playEndingPhrase();
}

function openEndingQuiz() {
  if (state.exam?.active || !isEndingQuizUnlocked(encoreTopic)) return;
  showDailyRoundPane("ending");
  startEndingQuestion(encoreTopic);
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
  const { topic, quality, answer, heard } = quiz;
  const copy = ENCORE_QUIZZES[topic];
  const labelOf = value => formatHearingComparisonQuality(value, topic);
  const isWrong = Boolean(answer) && answer !== quality;
  const isPlaying = isMusicalEncorePlaying();

  // Während des Klangs keine Ansage dazwischen. Sie folgt, sobald er verklungen ist.
  if (isPlaying) el("Status").setAttribute("aria-busy", "true");
  el("Heading").textContent = !answer
    ? copy.question()
    : isWrong ? wrongAnswerText(labelOf(answer))
    : tf("Richtig: {answer}", "Correct: {answer}", { answer: labelOf(quality) });
  el("Reveal").classList.toggle("hidden", !isWrong);
  el("RevealLabel").textContent = isWrong ? copy.solutionLabel() : "";
  el("RevealValue").textContent = isWrong ? labelOf(quality) : "";

  el("Choices").classList.toggle("hidden", Boolean(answer));
  el("Major").textContent = labelOf("major");
  el("Minor").textContent = labelOf("minor");
  el("Major").disabled = el("Minor").disabled = !heard;
  el("Compare").classList.toggle("hidden", !answer);
  [el("PlayMajor").textContent, el("PlayMinor").textContent] = copy.playLabels();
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
  const playAsked = quality => {
    const { topic, phrase } = state.endingQuiz;
    playEndingQuiz(ENCORE_QUIZZES[topic].buildAsked(phrase, quality), getEncoreStatusText(quality, topic));
  };
  bind("encoreQuizBtn", () => openEndingQuiz());
  bind("endingQuizMajor", () => answerEndingQuiz("major"));
  bind("endingQuizMinor", () => answerEndingQuiz("minor"));
  bind("endingQuizPlayMajor", () => playAsked("major"));
  bind("endingQuizPlayMinor", () => playAsked("minor"));
  bind("endingQuizDifference", () => {
    const { topic, phrase } = state.endingQuiz;
    playEndingQuiz(buildEncoreEvents(phrase, "thirds", topic), getEncoreStatusText("thirds", topic));
  });
  bind("endingQuizAgain", () => playEndingPhrase());
  bind("endingQuizNext", () => {
    startEndingQuestion(state.endingQuiz.topic);
    // Aus „Weiter“ ist „Überspringen“ geworden: Ein zweites Enter soll nicht gleich die nächste Phrase abbrechen
    document.getElementById("endingQuizStatus").focus({ preventScroll: true });
  });
  bind("endingQuizBack", () => leaveEndingQuiz());
}
