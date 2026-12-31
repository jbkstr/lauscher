/**
 * Lauscher • Hörlektion für die ersten vier Abstände (js/interval-lesson.js)
 *
 * Ersetzt in „Melodisch (Aufwärts)“ mit Prime, großer Terz, Quinte und Oktave (Stufe 1) die drei Karten und die geführte
 * Probe der Einführung. Alle anderen Intervall-Einführungen bleiben beim Rezept in js/tutorial-recipes.js.
 * Läuft in der Einführungskarte (#exerciseTutorialCard) als Phase "lesson" von js/tutorial.js, je Schritt aus INTERVAL_LESSON_STEPS:
 * - "compare": die Klänge des Schritts vom selben Ausgangston anhören
 * - "task": einen davon verdeckt hören und selbst wählen. Der Ausgangston bleibt am Anfang bei C und wechselt erst,
 *   wenn er es auch in der Übung tut (getMelodicRootStage, js/root-choice.js). Dann ab der zweiten Aufgabe zu Terz und Quinte.
 * - "answered": Lösung, nach einem Fehler beide Klänge zum Vergleichen
 * Danach folgen wie bisher zwei normale Aufgaben mit Tipps. Die Lektion rührt state.currentExercise nicht an, deshalb zählt
 * hier nichts mit: weder Übungsstand noch Serie, Schwächen-Gewichte, Tagesrunde oder Lernpfad.
 * Wird zusammen mit js/tutorial-recipes.js nachgeladen.
 */
"use strict";

const INTERVAL_LESSON_ENABLED = true;
const INTERVAL_LESSON_KEYS = Object.freeze(["P1", "M3", "P5", "P8"]);
const INTERVAL_LESSON_START_ROOT = 60;
const INTERVAL_LESSON_TONES = Object.freeze({ P1: "sage", M3: "peach", P5: "lilac", P8: "sage" });

const INTERVAL_LESSON_STEPS = Object.freeze([
  Object.freeze({
    keys: Object.freeze(["P1", "P8"]), tasks: 1,
    title: () => tr("Bleibt der Ton gleich oder springt er nach oben?", "Does the note stay the same or leap up?")
  }),
  Object.freeze({
    keys: Object.freeze(["M3", "P5"]), tasks: 2,
    title: () => tr("Wie weit springt der 2. Ton nach oben?", "How far does the 2nd note jump up?")
  }),
  Object.freeze({
    keys: INTERVAL_LESSON_KEYS, tasks: 3,
    title: () => tr("Jetzt alle vier Abstände", "Now all four distances")
  })
]);

let _intervalLesson = null;

function isIntervalLessonExercise(ex) {
  return INTERVAL_LESSON_ENABLED && ex?.type === "interval-melodic" && !ex.playHarmonicAfter
    && ex.choices?.length === INTERVAL_LESSON_KEYS.length && INTERVAL_LESSON_KEYS.every(key => ex.choices.includes(key));
}

function getIntervalLessonHint(key) {
  switch (key) {
    case "P1": return tr("Zweimal derselbe Ton.", "The same note twice.");
    case "M3": return tr("Ein kleinerer Sprung. Der zweite Ton bleibt näher am ersten.", "A smaller leap. The second note stays closer to the first.");
    case "P5": return tr("Ein größerer Sprung als bei der Terz.", "A bigger leap than the third.");
    default: return tr("Ein weiter Sprung. Der zweite Ton klingt wie der erste, nur viel höher.", "A wide leap. The second note sounds like the first, just much higher.");
  }
}

// ---------- Aufgaben ----------

function pickIntervalLessonItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

/** Lösungen eines Schritts. Mit vier Antworten kommen Terz und Quinte je einmal vor, dazu Prime oder Oktave. */
function pickIntervalLessonTargets({ keys, tasks }) {
  if (keys.length === 2) return Array.from({ length: tasks }, () => pickIntervalLessonItem(keys));
  return shuffleNotationArray(["M3", "P5", pickIntervalLessonItem(["P1", "P8"])]);
}

function pickIntervalLessonRoot(prevMidi) {
  const others = getMelodicRootMidis(false, getMelodicRootStage()).filter(midi => midi !== prevMidi);
  return others.length ? pickIntervalLessonItem(others) : prevMidi;
}

/** Aufruf aus openExerciseTutorialLens (js/tutorial.js), dort ist die Karte schon vorbereitet */
function startIntervalLesson({ autoOffered = false } = {}) {
  _intervalLesson = { autoOffered, rootMidi: INTERVAL_LESSON_START_ROOT };
  openIntervalLessonStep(0);
}

function openIntervalLessonStep(step) {
  Object.assign(_intervalLesson, {
    step, phase: "compare", index: 0, targets: pickIntervalLessonTargets(INTERVAL_LESSON_STEPS[step]),
    target: null, answer: null, isExtra: false, isNewRoot: false, canAnswer: false, heard: new Set(), activeKey: null, sound: null, problem: ""
  });
  renderIntervalLesson();
}

/** extra: freiwilliges weiteres Beispiel nach einem Fehler, ohne den Schritt voranzubringen */
function startIntervalLessonTask({ extra = false } = {}) {
  const lesson = _intervalLesson;
  if (!lesson) return;
  // Nur die allererste Aufgabe behält den Ausgangston aus dem Vergleich, ebenso die erste zu Terz und Quinte
  const prevRootMidi = lesson.rootMidi;
  if (extra || lesson.index > 0 || INTERVAL_LESSON_STEPS[lesson.step].keys.length > 2) lesson.rootMidi = pickIntervalLessonRoot(prevRootMidi);
  const isNewRoot = lesson.rootMidi !== prevRootMidi;
  lesson.target = extra ? pickIntervalLessonItem(INTERVAL_LESSON_STEPS[lesson.step].keys) : lesson.targets[lesson.index++];
  Object.assign(lesson, { phase: "task", answer: null, isExtra: extra, isNewRoot, canAnswer: false, activeKey: null });
  playIntervalLesson(lesson.target);
}

function answerIntervalLesson(key) {
  const lesson = _intervalLesson;
  if (lesson?.phase !== "task" || !lesson.canAnswer) return;
  stopIntervalLessonPlayback();
  Object.assign(lesson, { phase: "answered", answer: key, activeKey: null });
  renderIntervalLesson();
}

function continueIntervalLesson() {
  const lesson = _intervalLesson;
  if (!lesson) return;
  if (lesson.index < INTERVAL_LESSON_STEPS[lesson.step].tasks) startIntervalLessonTask();
  else if (lesson.step < INTERVAL_LESSON_STEPS.length - 1) {
    stopIntervalLessonPlayback();
    openIntervalLessonStep(lesson.step + 1);
  } else {
    finishGuidedTutorialIntoScaffold("interval");
  }
}

// ---------- Klang ----------

function stopIntervalLessonPlayback() {
  if (!_intervalLesson?.sound) return;
  _intervalLesson.sound = null;
  audioEngine.stopPlayback();
}

/** Ein Beispiel mit Instrument, Tempo und Anschlag der Übung. Antworten geht, sobald es begonnen hat. */
async function playIntervalLesson(key) {
  const lesson = _intervalLesson;
  if (!lesson) return;
  prepareAudioNonBlocking(); // iPhone: direkt beim Tipp
  audioEngine.stopPlayback();
  const sound = lesson.sound = {};
  const isCurrent = () => _intervalLesson === lesson && lesson.sound === sound;
  const fail = text => {
    lesson.sound = null;
    lesson.problem = text;
    renderIntervalLesson();
  };
  lesson.problem = "";
  renderIntervalLesson();
  try {
    if (!(await ensureAudioReadyFor({ trackGen: false, guard: isCurrent }))) return;
    if (state.master.muted || !(state.master.volume > 0) || !audioEngine.getActiveChordStems().length) {
      fail(tr("Bitte schalte den Ton und ein Akkordinstrument im Mixer ein.", "Please turn on sound and a chord instrument in the mixer."));
      return;
    }
    const durationMs = playMelodicIntervalPair(midiToNote(lesson.rootMidi), midiToNote(lesson.rootMidi + HARMONIC_DATA.intervals[key].semitones));
    audioEngine.registerTimer(() => { if (isCurrent()) lesson.sound = null; }, durationMs);
    if (lesson.phase === "compare") lesson.heard.add(key);
    if (lesson.phase === "task") lesson.canAnswer = true;
    renderIntervalLesson();
  } catch (_) {
    if (isCurrent()) fail(tr("Bitte starte die Wiedergabe erneut.", "Please try playing again."));
  }
}

function playIntervalLessonExample(key) {
  const lesson = _intervalLesson;
  if (!lesson || lesson.phase === "task") return;
  lesson.activeKey = key;
  playIntervalLesson(key);
}

// ---------- Karte ----------

/** attr: data-lesson-play (anhören) oder data-lesson-answer (antworten) */
function buildIntervalLessonGrid(keys, { attr, caption = null }) {
  const lesson = _intervalLesson;
  const isAnswer = attr === "data-lesson-answer";
  return `<div class="ex-lens-contrast-grid is-lesson">${keys.map(key => {
    const def = getLocalizedIntervalDef(key);
    const isActive = lesson.activeKey === key;
    const isHeard = lesson.phase === "compare" && lesson.heard.has(key);
    return `
      <button type="button" class="ex-lens-contrast-btn is-${INTERVAL_LESSON_TONES[key]}${isActive ? " is-active" : ""}" ${attr}="${key}"${isAnswer && !lesson.canAnswer ? " disabled" : ""}>
        ${isAnswer ? "" : `<span class="ex-lens-contrast-top">
          <span class="ex-lens-play-pill">▶ ${escapeHtml(tr("Hören", "Listen"))}</span>
          ${isHeard ? `<span class="ex-lens-heard-mark" aria-hidden="true">✓</span>` : ""}
        </span>`}
        <strong class="ex-lens-contrast-title">${escapeHtml(def.label)}</strong>
        <span class="ex-lens-contrast-sub">${escapeHtml(caption ? caption(key) : def.symbol)}</span>
      </button>`;
  }).join("")}</div>`;
}

function getIntervalLessonView(lesson) {
  const step = INTERVAL_LESSON_STEPS[lesson.step];
  const secondary = "ex-tutorial-btn is-secondary";
  const primary = "ex-tutorial-btn is-primary";
  const skip = { label: tr("Direkt starten", "Start right away"), cls: secondary, onClick: () => dismissExerciseTutorialByUser() };
  const isLast = lesson.step === INTERVAL_LESSON_STEPS.length - 1 && lesson.index >= step.tasks;

  if (lesson.phase === "compare") {
    const allHeard = step.keys.every(key => lesson.heard.has(key));
    const note = lesson.activeKey ? getIntervalLessonHint(lesson.activeKey)
      : step.keys.length === 2 ? tr("Tippe beide an & vergleiche!", "Tap both & compare!")
      : tr("Hör sie dir noch einmal an oder probiere es gleich selbst.", "Listen to them again or try it yourself right away.");
    return {
      title: step.title(), text: "", note, mood: allHeard ? "happy" : "listening",
      grid: buildIntervalLessonGrid(step.keys, { attr: "data-lesson-play" }),
      actions: [
        skip,
        { label: tr("▶ Jetzt selbst probieren", "▶ Try it myself"), cls: primary, onClick: () => startIntervalLessonTask() },
        lesson.autoOffered && lesson.step === 0 && {
          label: tr("Nicht mehr automatisch zeigen", "Don’t show automatically"), cls: "ex-tutorial-btn is-ghost", slot: "meta",
          onClick: () => {
            setExerciseTutorialsPreference(false);
            stopExerciseTutorial();
          }
        }
      ]
    };
  }

  if (lesson.phase === "task") {
    return {
      title: tr("Welches Intervall?", "Which interval?"), mood: "listening",
      text: lesson.isExtra || step.tasks < 2 ? "" : tf("Aufgabe {n} von {total}", "Question {n} of {total}", { n: lesson.index, total: step.tasks }),
      note: lesson.isNewRoot ? tr("Der Ausgangston ist neu. Achte nur auf den Abstand.", "The starting note is new. Just listen for the distance.") : "",
      grid: buildIntervalLessonGrid(step.keys, { attr: "data-lesson-answer" }),
      actions: [skip, { label: tr("Noch einmal hören", "Listen again"), cls: secondary, onClick: () => playIntervalLesson(lesson.target) }]
    };
  }

  const { target, answer } = lesson;
  const isRight = answer === target;
  const correct = tf("Richtig: {answer}", "Correct: {answer}", { answer: getLocalizedIntervalDef(target).label });
  return {
    title: isRight ? correct : wrongAnswerText(getLocalizedIntervalDef(answer).label),
    text: isRight ? "" : correct,
    note: getIntervalLessonHint(target), isDone: isRight, mood: isRight ? "happy" : "thinking",
    grid: buildIntervalLessonGrid(isRight ? [target] : [answer, target], {
      attr: "data-lesson-play",
      caption: key => key === target ? tr("Dieses Intervall", "This interval") : tr("Deine Wahl", "Your choice")
    }),
    actions: [
      isRight ? !isLast && skip : { label: tr("Noch ein Beispiel", "One more example"), cls: secondary, onClick: () => startIntervalLessonTask({ extra: true }) },
      { label: isLast ? tr("▶ Aufgabe 1 starten", "▶ Start task 1") : tr("Weiter →", "Next →"), cls: primary, onClick: () => continueIntervalLesson() }
    ]
  };
}

function renderIntervalLesson() {
  const lesson = _intervalLesson;
  if (!lesson || _exTutorial.phase !== "lesson") return;
  const view = getIntervalLessonView(lesson);
  const note = lesson.problem || view.note;
  updateTutorialCardUI({
    badge: `${tr("HÖRLEKTION", "LISTENING LESSON")} · ${lesson.step + 1} / ${INTERVAL_LESSON_STEPS.length}`,
    title: view.title, text: view.text, mood: view.mood, position: "center", lensMode: true,
    dots: { active: lesson.step, total: INTERVAL_LESSON_STEPS.length },
    richHtml: `<div class="ex-lens-lesson">${view.grid}<div class="ex-lens-note${view.isDone && !lesson.problem ? " is-done" : ""}${note ? "" : " is-empty"}" role="status">${escapeHtml(note)}</div></div>`,
    actions: view.actions
  });
  const body = document.getElementById("exTutorialRichBody");
  body?.querySelectorAll("[data-lesson-play]").forEach(btn => btn.addEventListener("click", () => playIntervalLessonExample(btn.dataset.lessonPlay)));
  body?.querySelectorAll("[data-lesson-answer]").forEach(btn => btn.addEventListener("click", () => answerIntervalLesson(btn.dataset.lessonAnswer)));
}

/** Aufruf aus stopExerciseTutorial, egal wie die Karte geschlossen wurde */
function endIntervalLesson() {
  stopIntervalLessonPlayback();
  _intervalLesson = null;
}
