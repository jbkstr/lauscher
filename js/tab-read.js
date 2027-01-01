// =====================================================
// TABS LESEN (tab-read): Zahl im Tab sehen, Saite (Stufe 1) oder Ton (ab Stufe 2) nennen
// Tab-Bild, Vorlesetext und Klang kommen aus js/tablature.js. Saiten: Index 0 = tiefste.
// Instrument der Aufgabe: ex.instrument („guitar“ oder „bass“, Auswahl getTabInstrument in js/tablature.js).
// Jede Zahl ist eine eigene Aufgabe. Die Reihe (ex.tabQueue) wandert von Aufgabe zu Aufgabe mit.
// =====================================================
"use strict";

const TAB_READ = "tab-read";
const TAB_READ_QUEUE_SIZE = 6;
const TAB_READ_QUEUE_SIZE_FLAT = 4; // flaches Querformat (css/exercise-fit-touch.css)
// Zeit bis zur nächsten Zahl: Der Ton soll klingen und die Bühne lesbar sein. Ein Tipp geht sofort weiter.
const TAB_READ_NEXT_MS = 1000;
const TAB_READ_NEXT_SILENT_MS = 750;
const TAB_READ_SKIPPED_MS = 1800;
const TAB_READ_TAP_GUARD_MS = 250;  // Doppeltipp auf die richtige Antwort überspringt nichts

const TAB_READ_LEVELS = Object.freeze({
  // Nur leere Saiten: So heißt der Ton wie die Saite, und wer den Ton nennt, liegt nicht daneben
  1: Object.freeze({ frets: Object.freeze([0, 0]), asks: "string" }),
  2: Object.freeze({ frets: Object.freeze([0, 3]), asks: "note", naturals: true }),
  3: Object.freeze({ frets: Object.freeze([0, 4]), asks: "note", naturals: false }),
  4: Object.freeze({ frets: Object.freeze([5, 12]), asks: "note", naturals: true })
});

let tabReadKeysBound = false;

function getTabReadConfig(level) {
  return TAB_READ_LEVELS[level] || TAB_READ_LEVELS[1];
}

function tabReadLevelLabel(level) {
  return {
    1: tr("Linie und Saite", "Lines and strings"),
    2: tr("Töne bis zum 3. Bund", "Notes up to fret 3"),
    3: tr("Erste Lage mit ♯ und ♭", "First position with ♯ and ♭"),
    4: tr("Bünde 5 bis 12", "Frets 5 to 12")
  }[level] || "";
}

function tabReadLevelDesc(level) {
  return {
    1: tr("Welche Linie gehört zu welcher Saite?", "Which line stands for which string?"),
    2: tr("Bund 0–3, nur Stammtöne", "Frets 0–3, natural notes only"),
    3: tr("Bund 0–4, alle Töne", "Frets 0–4, all notes"),
    4: tr("Nur Stammtöne", "Natural notes only")
  }[level] || "";
}

// ---------- Aufgaben ----------

function getTabReadMidi({ s, f }, instrument = "guitar") {
  return TAB_INSTRUMENTS[instrument].strings[s] + f;
}

/** Alle Griffstellen einer Stufe: [{ s, f }] */
function getTabReadPlaces(level, instrument = "guitar") {
  const { frets: [from, to], naturals } = getTabReadConfig(level);
  const places = [];
  TAB_INSTRUMENTS[instrument].strings.forEach((_, s) => {
    for (let f = from; f <= to; f++) {
      if (!naturals || isWhiteMidi(getTabReadMidi({ s, f }, instrument))) places.push({ s, f });
    }
  });
  return places;
}

/** Was wiederholt wird: in Stufe 1 die Saite, sonst die Griffstelle */
function getTabReadReviewKey(place, level) {
  return getTabReadConfig(level).asks === "string" ? String(place.s) : `${place.s}-${place.f}`;
}

function getTabReadReviewScope(level, instrument = "guitar") {
  const scope = getTabReviewScope(TAB_READ, instrument);
  return getTabReadConfig(level).asks === "string" ? `${scope}:string` : scope;
}

function getTabReadPlaceForKey(key, level, instrument) {
  const matches = getTabReadPlaces(level, instrument).filter(place => getTabReadReviewKey(place, level) === key);
  return matches[Math.floor(Math.random() * matches.length)] || null;
}

/** Ergänzt die Reihe bis zur vollen Länge. Zwei gleiche Antwortstellen stehen nie direkt nebeneinander. */
function fillTabReadQueue(queue, level, instrument = "guitar") {
  const scope = getTabReadReviewScope(level, instrument);
  const keys = [...new Set(getTabReadPlaces(level, instrument).map(place => getTabReadReviewKey(place, level)))];
  while (queue.length < TAB_READ_QUEUE_SIZE) {
    const last = queue.length ? getTabReadReviewKey(queue[queue.length - 1], level) : null;
    const isFree = key => key !== last;
    const pool = state.listenOnly?.active
      ? keys.filter(isFree)
      : filterCoolingSessionReviewKeys(scope, keys.filter(isFree), last);
    queue.push(getTabReadPlaceForKey(pickWeightedReviewItem(scope, pool), level, instrument));
  }
  return queue;
}

/** Ein fälliger Fehler kommt an Platz 3 bis 5 der Reihe wieder, wie beim Notenlesen */
function injectTabReadReview(queue, level, instrument) {
  if (state.listenOnly?.active) return;
  const scope = getTabReadReviewScope(level, instrument);
  const keys = queue.map(place => getTabReadReviewKey(place, level));
  tickSessionReview(scope, entry => keys.includes(entry.key));
  const slotsFor = key => [2, 3, 4].filter(i => i < keys.length && keys[i - 1] !== key && keys[i + 1] !== key);
  const entry = pickDueSessionReviewEntry(scope, e => !keys.includes(e.key) && slotsFor(e.key).length && getTabReadPlaceForKey(e.key, level, instrument));
  if (!entry) return;
  const slots = slotsFor(entry.key);
  queue[slots[Math.floor(Math.random() * slots.length)]] = getTabReadPlaceForKey(entry.key, level, instrument);
  entry.pending = true;
}

function refreshTabReadLabels(ex) {
  const place = ex.tabQueue[0];
  const { instrument } = ex;
  const label = getTabReadPlaceName(place, instrument);
  const pc = getTabReadPc(place, instrument);
  ex.targetItem = getTabReadConfig(ex.level).asks === "string"
    ? { key: String(place.s), short: getTabReadStringButtonText(place.s, instrument), label }
    : { key: String(pc), pc, short: getTabReadPcName(pc), label };
}

function buildTabReadExercise(level, queue, instrument = "guitar") {
  const isStringTask = getTabReadConfig(level).asks === "string";
  const ex = {
    type: TAB_READ, level, instrument, bars: [], tabQueue: queue, tabMark: "main",
    isTabKeyboard: !isStringTask, allowAccidentals: !isStringTask && !getTabReadConfig(level).naturals,
    choices: isStringTask ? TAB_INSTRUMENTS[instrument].strings.map((_, s) => String(s)).reverse() : [],
    reviewScope: getTabReadReviewScope(level, instrument), reviewKey: getTabReadReviewKey(queue[0], level),
    isSolved: false
  };
  refreshTabReadLabels(ex);
  return ex;
}

function generateTabReadExercise() {
  const level = Number(getExerciseModeCurrentLevel(TAB_READ)) || 1;
  const instrument = getTabInstrument();
  const prev = state.currentExercise;
  const continues = prev?.type === TAB_READ && prev.level === level && prev.instrument === instrument && !prev.isTutorialDemo;
  const queue = fillTabReadQueue(continues ? prev.tabQueue.slice(1) : [], level, instrument);
  injectTabReadReview(queue, level, instrument);
  prefetchTabInstrumentStem(instrument);
  return buildTabReadExercise(level, queue, instrument);
}

// ---------- Texte ----------

function getTabReadPc(place, instrument) {
  return getTabReadMidi(place, instrument) % 12;
}

/** Wie auf der Taste, bei schwarzen Tasten mit beiden Namen („Dis / Es“) */
function getTabReadPcName(pc) {
  if (isWhiteMidi(pc)) return getWhiteNoteLabel(pc);
  const useIntl = state?.profile?.notation === "intl";
  const pair = (useIntl ? NOTATION_BLACK_LABELS_INTL : NOTATION_BLACK_LABELS_DE)[pc].replace("\n", " / ");
  // Links nach rechts isolieren, sonst rutscht das ♭ in Urdu und Arabisch vor den Buchstaben
  return ["ur", "ar"].includes(getAppLanguage()) ? `\u2066${pair}\u2069` : pair;
}

function getTabReadNoteName(place, instrument) {
  return getTabReadPcName(getTabReadPc(place, instrument));
}

function getTabReadStringName(s, instrument) {
  return getTabStringNames(instrument)[s];
}

/** „4 · D“: Saiten zählt man von der höchsten aus */
function getTabReadStringButtonText(s, instrument = "guitar") {
  return `${TAB_INSTRUMENTS[instrument].strings.length - s} · ${getTabReadStringName(s, instrument)}`;
}

function getTabReadPlaceName({ s, f }, instrument) {
  const name = getTabReadStringName(s, instrument);
  return f === 0
    ? tf("Leere {name}-Saite", "Open {name} string", { name })
    : tf("{name}-Saite, {n}. Bund", "{name} string, fret {n}", { name, n: f });
}

/** 1 bis 4 Bünde als ganze Texte: Arabisch braucht für zwei eine eigene Form ohne Ziffer */
function formatTabReadDistance(n) {
  return {
    1: tr("1 Bund", "1 fret"),
    2: tr("2 Bünde", "2 frets"),
    3: tr("3 Bünde", "3 frets"),
    4: tr("4 Bünde", "4 frets")
  }[n];
}

/** Zählhilfe vor der Antwort, ohne den Ton zu nennen. Gezählt wird in Bünden, geantwortet auf der Klaviatur. */
function getTabReadHint({ level, instrument, tabQueue: [place] }) {
  const { s, f } = place;
  if (getTabReadConfig(level).asks === "string") return tr("Oben liegt die höchste Saite.", "The highest string is at the top.");
  if (f === 0) return tr("Eine leere Saite klingt so, wie sie heißt.", "An open string sounds the note it is named after.");
  if (level < 4) {
    return tf("Zähle ab {note} für jeden Bund eine Taste, auch die schwarzen.", "From {note}, count one key per fret, black keys included.", {
      note: getTabReadNoteName({ s, f: 0 }, instrument)
    });
  }
  const { strings } = TAB_INSTRUMENTS[instrument];
  if (s === strings.length - 1) return tr("Im 12. Bund beginnt der Name der Saite von vorn.", "At fret 12 the string’s own name comes round again.");
  // Meist im 5. Bund, auf der G-Saite der Gitarre schon im 4.
  return tf("Der {n}. Bund klingt wie die leere {name}-Saite.", "Fret {n} sounds like the open {name} string.", {
    n: strings[s + 1] - strings[s], name: getTabReadStringName(s + 1, instrument)
  });
}

/** Zählweise nach einem Fehler: vom nächsten bekannten Punkt aus. In hohen Lagen sind das der 5. und der 12. Bund. */
function explainTabReadPlace({ level, instrument, tabQueue: [place] }) {
  const { s, f } = place;
  if (getTabReadConfig(level).asks === "string") {
    return tf("Zähle die Linien von oben: {names}.", "Count the lines from the top: {names}.", {
      names: getTabStringNames(instrument).reverse().join(" ")
    });
  }
  const name = getTabReadStringName(s, instrument);
  const note = getTabReadNoteName(place, instrument);
  if (f === 0) return tf("Leere {name}-Saite: {note}.", "Open {name} string: {note}.", { name, note });
  const from = level < 4 ? 0 : (f - 5 <= 12 - f ? 5 : 12);
  const dist = formatTabReadDistance(Math.abs(f - from));
  const start = getTabReadNoteName({ s, f: from }, instrument);
  if (from === 0) {
    return tf("{name}-Saite leer ist {start}, {dist} höher liegt {note}.", "The open {name} string is {start}, {dist} higher is {note}.", { name, start, dist, note });
  }
  if (f === from) return tf("Im {n}. Bund der {name}-Saite liegt {note}.", "Fret {n} on the {name} string is {note}.", { n: f, name, note });
  return f > from
    ? tf("Im {n}. Bund liegt {start}, {dist} höher {note}.", "Fret {n} is {start}, {dist} higher is {note}.", { n: from, start, dist, note })
    : tf("Im {n}. Bund liegt {start}, {dist} tiefer {note}.", "Fret {n} is {start}, {dist} lower is {note}.", { n: from, start, dist, note });
}

/** Vorlesetext der gefragten Zahl. In Stufe 1 nennt er nur die Linie, die Saite ist ja gefragt. */
function describeTabReadPlace(ex) {
  const { s, f } = ex.tabQueue[0];
  return getTabReadConfig(ex.level).asks === "string"
    ? tf("Linie {n} von oben, Zahl {f}", "Line {n} from the top, number {f}", { n: TAB_INSTRUMENTS[ex.instrument].strings.length - s, f })
    : describeTab([{ notes: [{ s, f }] }], getTabStringNames(ex.instrument));
}

// ---------- Anzeige ----------

function renderTabReadPanel(ex) {
  const grid = document.getElementById("barsGrid");
  if (!grid) return;
  const isStringTask = getTabReadConfig(ex.level).asks === "string";
  const beats = ex.tabQueue.map((place, i) => ({ notes: [place], state: i ? "dim" : ex.tabMark }));
  const strings = TAB_INSTRUMENTS[ex.instrument].strings.length;
  const names = isStringTask ? null : getTabStringNames(ex.instrument);
  const shared = { strings, names, bar: false, label: describeTabReadPlace(ex), markString: isStringTask ? ex.tabQueue[0].s : null };
  const mark = { ok: " is-correct", err: " is-wrong" }[ex.tabMark] || "";
  grid.className = "bars-grid is-notation";
  // Beide Fassungen liegen bereit, CSS zeigt eine davon. So passt das Bild auch nach dem Drehen des Geräts.
  grid.innerHTML = `<div id="notationStaffPanel" class="notation-staff-panel tab-read-panel${mark}">
    <div class="tab-read-wide">${buildTabSVG(beats, { ...shared, width: 320, gap: strings === 4 ? 21 : 17, digit: 17, lead: 28, tail: 32 })}</div>
    <div class="tab-read-flat">${buildTabSVG(beats.slice(0, TAB_READ_QUEUE_SIZE_FLAT), { ...shared, clef: false, width: 210, gap: strings === 4 ? 18 : 14, digit: 16, lead: 24, tail: 36 })}</div>
  </div>`;
}

function setTabReadStage(mode, mascot, [sub, main, desc]) {
  if (!document.getElementById("centralStageCard")) return;
  setCentralStageMode(mode);
  updateStageMascot(mascot);
  document.getElementById("stageSubtext").textContent = sub;
  document.getElementById("stageMainText").textContent = main;
  document.getElementById("stageFunctionText").textContent = desc;
}

/** Ruhezustand der Bühne: die Frage (aus resetCentralStage) */
function renderTabReadStage(ex) {
  const isStringTask = getTabReadConfig(ex.level).asks === "string";
  document.getElementById("stageSubtext").textContent = tr("TABULATUR", "TABLATURE");
  document.getElementById("stageMainText").textContent = isStringTask ? tr("Welche Saite?", "Which string?") : getTabReadPlaceName(ex.tabQueue[0], ex.instrument);
  document.getElementById("stageFunctionText").textContent = getTabReadHint(ex);
  renderStageStreakUI();
  syncExerciseTutorialStageUI(ex);
}

function renderTabReadExercise({ ex }) {
  const { frets: [from, to], asks } = getTabReadConfig(ex.level);
  const isStringTask = asks === "string";
  document.getElementById("moduleTitleText").textContent = tr("Tabs lesen", "Reading tabs");
  document.getElementById("targetBarBadge").textContent = isStringTask
    ? tf("Stufe {lvl} • {lbl}", "Level {lvl} • {lbl}", { lvl: ex.level, lbl: tr("Leere Saiten", "Open strings") })
    : tf("Stufe {lvl} • Bund {from}–{to}", "Level {lvl} • Frets {from}–{to}", { lvl: ex.level, from, to });
  document.getElementById("inputPromptText").textContent = isStringTask
    ? FIRST_STEP_TEXTS.tab.prompt()
    : tr("Ton der ersten Zahl:", "Note of the first number:");
  renderTabReadPanel(ex);
  bindTabReadKeys();
  prefetchTabInstrumentStem(ex.instrument);
}

function renderTabReadAnswer({ ex, btnGrid }) {
  if (ex.isTabKeyboard) {
    const wrap = document.getElementById("solfegeKeyboardWrap");
    const restoreFocus = rememberControlFocus(wrap);
    renderNotationKeyboard(wrap, ex, ({ pc }, btn, { inputEvent }) => handleAnswer(String(pc), btn, { inputEvent }));
    wrap.classList.remove("hidden");
    restoreFocus();
    return;
  }
  const restoreFocus = rememberControlFocus(btnGrid);
  resetExerciseButtonsGridClasses(btnGrid);
  btnGrid.classList.add("tab-string-grid");
  btnGrid.innerHTML = ex.choices.map(key => {
    const n = ex.choices.length - Number(key);
    const name = getTabReadStringName(Number(key), ex.instrument);
    const label = tf("Saite {n} ({name})", "String {n} ({name})", { n, name });
    return `<button type="button" class="degree-btn tab-string-btn" data-choice="${key}" aria-label="${escapeHtml(label)}">
      <span class="tab-string-num">${n}</span><span class="tab-string-letter">${escapeHtml(name)}</span></button>`;
  }).join("");
  btnGrid.querySelectorAll(".tab-string-btn").forEach(btn => {
    btn.addEventListener("click", event => handleAnswer(btn.dataset.choice, btn, { inputEvent: event }));
  });
  restoreFocus();
}

/** Tasten 1 bis 6 (Bass 1 bis 4) für die Saiten, nur mit eingeschalteten Tastaturkürzeln */
function bindTabReadKeys() {
  if (tabReadKeysBound) return;
  tabReadKeysBound = true;
  document.addEventListener("keydown", e => {
    if (e.defaultPrevented || !areKeyShortcutsEnabled() || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    const ex = state.currentExercise;
    if (state.currentView !== "exercise" || ex?.type !== TAB_READ || ex.isTabKeyboard) return;
    if (getOpenModalName() || isExerciseTutorialActive() || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName)) return;
    const btn = /^[1-9]$/.test(e.key) && document.querySelector(`#degreeButtonsGrid [data-choice="${ex.choices.length - Number(e.key)}"]`);
    if (!btn) return;
    e.preventDefault();
    handleAnswer(btn.dataset.choice, btn);
  });
}

// ---------- Klang ----------

function playTabReadNote(ex) {
  playTab([{ notes: [ex.tabQueue[0]] }], { instrument: ex.instrument, bpm: 60 });
}

/** „Ton anhören“ und „Nur Hören“ */
function playTabReadExercise({ ex }) {
  if (state.listenOnly?.active && ex.tabMark !== "main") {
    ex.tabMark = "main";
    renderTabReadPanel(ex);
    resetCentralStage();
  }
  playTabReadNote(ex);
  const playbackId = audioEngine.playbackId;
  audioEngine.registerTimer(() => {
    if (audioEngine.playbackId !== playbackId) return;
    state.isPlaying = false;
    updatePlayButtonUI(false);
    if (state.listenOnly?.active) handleListenOnlyPromptEnded(ex);
  }, 1000);
}

// ---------- Antwort ----------

function markTabReadAnswer(ex, btn, mark) {
  ex.tabMark = mark;
  btn?.classList.add(`${ex.isTabKeyboard ? "key" : "btn"}-${mark === "ok" ? "correct" : "wrong"}`);
  renderTabReadPanel(ex);
}

function advanceTabRead(ex) {
  clearTimeout(ex.advanceTimer);
  ex.advanceTimer = null;
  if (state.currentExercise !== ex || state.currentView !== "exercise") return;
  const cyclesOn = state.listenOnly?.active;
  generateExercise();
  if (cyclesOn) startListenOnlyCycle();
}

function scheduleTabReadAdvance(ex, delayMs) {
  const advance = () => advanceTabRead(ex);
  ex.solvedAt = Date.now();
  ex.advanceTimer = setTimeout(advance, holdForStageMoment(delayMs, advance));
}

function evaluateTabReadAnswer(ex, key, btn, options = {}) {
  if (isExerciseTutorialRunning()) return;
  if (ex.isSolved) {
    if (Date.now() - ex.solvedAt > TAB_READ_TAP_GUARD_MS && !skipSuccessEcho()) advanceTabRead(ex);
    return;
  }
  const isListenOnly = Boolean(options.fromListenOnly && state.listenOnly?.active);
  if (!isListenOnly && state.listenOnly?.active) setListenOnlyMode(false, { keepPlayback: true });
  const isStringTask = !ex.isTabKeyboard;
  const isCorrect = key === ex.targetItem.key;
  if (!isListenOnly) noteSessionReviewAnswer(ex, isCorrect, !isCorrect && isStringTask ? key : null);

  if (!isCorrect) {
    recordExerciseWrongAnswer(ex);
    markTabReadAnswer(ex, btn, "err");
    setTabReadStage("stage-wrong", "thinking", [
      tr("NOCH NICHT GANZ", "NOT QUITE"),
      wrongAnswerText(isStringTask ? getTabReadStringButtonText(Number(key), ex.instrument) : getTabReadPcName(Number(key))),
      explainTabReadPlace(ex)
    ]);
    announceStageFeedback();
    return;
  }

  ex.isSolved = true;
  state.exerciseSolved = true;
  stopPlayback({ preserveStage: true });
  markTabReadAnswer(ex, btn || findTabReadAnswerButton(ex), "ok");
  const streak = isListenOnly ? { count: 0, isMilestone: false } : recordExerciseStreakSuccess(ex);
  setTabReadStage("stage-playing", "happy", [tr("RICHTIG GELESEN!", "READ CORRECTLY!"), ex.targetItem.short, ex.targetItem.label]);
  announceStageFeedback();
  renderStageStreakUI();

  if (isListenOnly) {
    state.listenOnly.phase = "reveal";
    scheduleListenOnlyStep(() => advanceTabRead(ex), LISTEN_ONLY_POST_REVEAL_MS, state.listenOnly.token);
    return;
  }
  triggerCelebrationFeedback(btn, { isMilestone: streak.isMilestone, inputPoint: options.inputPoint });
  onExerciseSolvedForScaffold(ex, true);
  // Wird die Stufe gerade sicher, klingt deren Musik statt des Tons
  const music = prepareSuccessEcho(ex, streak.count);
  if (music) {
    scheduleTabReadAdvance(ex, Math.max(TAB_READ_NEXT_MS, playSuccessEcho(ex, music, () => advanceTabRead(ex))));
  } else if (shouldPlayCorrectAnswerAudio()) {
    playTabReadNote(ex);
    scheduleTabReadAdvance(ex, TAB_READ_NEXT_MS);
  } else {
    scheduleTabReadAdvance(ex, TAB_READ_NEXT_SILENT_MS);
  }
}

function findTabReadAnswerButton(ex) {
  return ex.isTabKeyboard
    ? document.querySelector(`#solfegeKeyboardWrap [data-pc="${ex.targetItem.key}"]`)
    : document.querySelector(`#degreeButtonsGrid [data-choice="${ex.targetItem.key}"]`);
}

/** „Weiter“: Eine offene Zahl wird erst aufgelöst, der zweite Tipp geht sofort weiter. */
function skipTabRead() {
  const ex = state.currentExercise;
  if (!ex || ex.type !== TAB_READ) return;
  if (ex.isSolved) {
    advanceTabRead(ex);
    return;
  }
  if (state.listenOnly?.active) setListenOnlyMode(false, { keepPlayback: true });
  stopPlayback({ preserveStage: true });
  notePracticeMixSkipped(ex);
  noteSessionReviewAnswer(ex, false);
  resetExerciseStreakOnAttempt(ex);
  ex.isSolved = true;
  state.exerciseSolved = true;
  findTabReadAnswerButton(ex)?.classList.add(ex.isTabKeyboard ? "key-correct" : "btn-correct");
  ex.tabMark = "main";
  renderTabReadPanel(ex);
  setTabReadStage("stage-target", "idle", [tr("ÜBERSPRUNGEN • DAS WAR:", "SKIPPED • THAT WAS:"), ex.targetItem.short, ex.targetItem.label]);
  setTimeout(announceStageFeedback); // nach dem Beobachter, der die aufgedeckte Kachel sonst als „Richtig“ ansagt
  if (shouldPlayCorrectAnswerAudio()) playTabReadNote(ex);
  scheduleTabReadAdvance(ex, TAB_READ_SKIPPED_MS);
}

// ---------- Einführung ----------

const TAB_READ_DEMO_PLACES = Object.freeze({ open: Object.freeze({ s: 2, f: 0 }), fretted: Object.freeze({ s: 2, f: 2 }) });

function buildTabReadDemoSVG(activeId = "") {
  const beats = Object.entries(TAB_READ_DEMO_PLACES).map(([id, place]) => ({ notes: [place], state: id === activeId ? "ok" : undefined }));
  const lines = getTabPictureStrings();
  return buildTabSVG(beats, { ...lines, width: 280, gap: lines.strings === 4 ? 18 : 14, digit: 15, lead: 44, tail: 60 });
}

const TAB_READ_TUTORIAL = {
  groupId: TAB_READ,
  title: () => tr("Tabs lesen", "Reading tabs"),
  lens: {
    ideaTitle: () => (getTabInstrument() === "bass" ? tr("Vier Linien, vier Saiten", "Four lines, four strings") : tr("Sechs Linien, sechs Saiten", "Six lines, six strings")),
    ideaText: () => (getTabInstrument() === "bass"
      ? tr("Jede Linie ist eine Basssaite. Die höchste liegt oben, die tiefste unten. Die Zahl nennt den Bund.",
        "Each line is a bass string, with the highest at the top and the lowest at the bottom. The number tells you the fret.")
      : tr("Jede Linie ist eine Gitarrensaite. Die höchste liegt oben, die tiefste unten. Die Zahl nennt den Bund.",
        "Each line is a guitar string, with the highest at the top and the lowest at the bottom. The number tells you the fret.")),
    ideaMascotNote: () => tr("Ein Tab zeigt dir, wo du greifst. Den Ton findest du durch Abzählen.", "A tab shows you where to play. You find the note by counting."),
    ideaSvg: () => buildTabReadDemoSVG(),
    contrastTitle: () => tr("Leer oder gegriffen", "Open or fretted"),
    contrastHint: () => tr("Tippe beide Zahlen an und vergleiche.", "Tap both numbers and compare."),
    contrastDoneHint: () => tr("Jeder Bund ist ein Halbton. Zwei Bünde über D liegt E.", "Each fret is a semitone. Two frets above D is E."),
    contrastSvg: activeId => buildTabReadDemoSVG(activeId),
    contrastOptions: () => Object.entries(TAB_READ_DEMO_PLACES).map(([id, place]) => ({
      id,
      tone: id === "open" ? "sage" : "peach",
      title: `${place.f} → ${getTabReadNoteName(place)}`,
      sub: getTabReadPlaceName(place, getTabInstrument()),
      play: () => playTab([{ notes: [place] }], { instrument: getTabInstrument(), bpm: 60 })
    })),
    trickTitle: () => tr("So liest du schneller", "How to read faster"),
    tricks: () => [
      tr("Schau zuerst auf die Linie, dann auf die Zahl.", "Look at the line first, then at the number."),
      tr("0 heißt leere Saite. Sie klingt so, wie sie heißt.", "0 means open string. It sounds the note it is named after."),
      getTabInstrument() === "bass"
        ? tr("Von oben nach unten zählt man die Saiten 1 bis 4.", "From top to bottom, the strings are numbered 1 to 4.")
        : tr("Von oben nach unten zählt man die Saiten 1 bis 6.", "From top to bottom, the strings are numbered 1 to 6.")
    ],
    startCta: () => tr("▶ 1× gemeinsam üben", "▶ Practice 1× together")
  },
  buildCuratedExample(baseEx) {
    const level = baseEx?.level || 1;
    const instrument = baseEx?.instrument || getTabInstrument();
    return { ...buildTabReadExercise(level, fillTabReadQueue([{ s: 2, f: { 1: 0, 4: 7 }[level] ?? 2 }], level, instrument), instrument), isTutorialDemo: true };
  },
  guided: {
    get mode() { return state.currentExercise?.isTabKeyboard ? "keyboard" : "choice"; },
    skipListenAudio: true,
    listenTitle: () => tr("Schau auf die erste Zahl", "Look at the first number"),
    listenText: ex => `${tr("Gefragt ist immer die erste Zahl.", "It is always the first number that counts.")} ${getTabReadHint(ex)}`,
    actTitle: () => tr("Jetzt du", "Your turn"),
    actText: (_, ex) => tf("Tippe unten auf {lbl}.", "Tap {lbl} below.", { lbl: ex.targetItem.short }),
    doneTitle: () => tr("Richtig gelesen", "Read correctly"),
    doneText: () => tr("Nach jeder Antwort rückt die Reihe nach.", "After each answer the row moves on."),
    playConfirmation(ex) {
      ex.isSolved = true;
      ex.tabMark = "ok";
      renderTabReadPanel(ex);
      playTabReadNote(ex);
    }
  },
  scaffold: {
    anchorText: ex => getTabReadHint(ex),
    tipText: ex => explainTabReadPlace(ex),
    ahaText: ex => `${ex.targetItem.short} · ${ex.targetItem.label}`
  }
};

registerExerciseMode(TAB_READ, {
  generate: generateTabReadExercise,
  play: playTabReadExercise,
  syncHeader: syncNotationExerciseHeader,
  render: renderTabReadExercise,
  renderAnswer: renderTabReadAnswer,
  evaluate: evaluateTabReadAnswer,
  levelLabel: tabReadLevelLabel,
  streakScope: (mode, settings) => `${mode}:${getExerciseModeCurrentLevel(mode, settings)}`,
  tutorialGroup: TAB_READ,
  tutorialRecipe: TAB_READ_TUTORIAL,
  refreshLabels: refreshTabReadLabels
});
