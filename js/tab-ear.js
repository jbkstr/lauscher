// =====================================================
// TAB NACH GEHÖR (tab-ear): Phrase hören, den passenden Tab wählen (Stufe 1 bis 3) oder den falschen Ton finden (Stufe 4)
// Instrument der Aufgabe: ex.instrument („guitar“ oder „bass“), kommt aus der Phrase.
// Phrasen und Regeln für falsche Antworten in js/tab-phrases.js, Tab-Bild und Klang in js/tablature.js.
// =====================================================
"use strict";

const TAB_EAR = "tab-ear";
const TAB_EAR_COUNT_IN = 4;            // Stufe 3: vier leise Viertel vor dem Riff
const TAB_EAR_NEXT_SILENT_MS = 1050;
const TAB_EAR_NEXT_TAIL_MS = 250;      // Luft nach der wiederholten Phrase
const TAB_EAR_SKIPPED_MS = 1800;
const TAB_EAR_TAP_GUARD_MS = 250;      // Doppeltipp auf die richtige Antwort überspringt nichts
const TAB_EAR_LOOP_PAUSE_MS = 700;
const TAB_EAR_LETTERS = Object.freeze(["A", "B", "C"]);

let tabEarKeysBound = false;

function tabEarLevelLabel(level) {
  return {
    1: tr("Auf oder ab", "Up or down"),
    2: tr("Auf den Bund genau", "Exactly the right fret"),
    3: tr("Riffs mit Rhythmus", "Riffs with rhythm"),
    4: tr("Fehler finden", "Find the mistake")
  }[level] || "";
}

function tabEarLevelDesc(level) {
  return {
    1: tr("Welcher Tab geht wie die Melodie?", "Which tab moves like the melody?"),
    2: tr("Fünf Töne, die Tabs sind fast gleich", "Five notes, the tabs are almost the same"),
    3: tr("Ein Takt mit Hälsen und Balken", "One bar with stems and beams"),
    4: tr("Welcher Ton passt nicht zum Tab?", "Which note doesn’t match the tab?")
  }[level] || "";
}

function isTabEarErrorTask(ex) {
  return ex.level === 4;
}

// ---------- Aufgaben ----------

function getTabEarReviewScope(level, instrument = "guitar") {
  const scope = getTabReviewScope(TAB_EAR, instrument);
  return level === 4 ? `${scope}:error` : scope;
}

/** Stufe 4: Zuerst wird die Stelle gewählt, damit der Fehler auf jedem Ton gleich oft liegt */
function pickTabEarMistake(phrase) {
  const mistakes = listTabMistakes(phrase);
  const index = 1 + Math.floor(Math.random() * (phrase.beats.length - 1));
  const here = mistakes.filter(({ errors: [{ marks }] }) => marks[0] === index);
  return here[Math.floor(Math.random() * here.length)];
}

function buildTabEarExercise(level, phrase) {
  const ex = {
    type: TAB_EAR, level, instrument: phrase.instrument, bars: [], phraseId: phrase.id, beats: phrase.beats,
    reviewScope: getTabEarReviewScope(level, phrase.instrument), reviewKey: phrase.id,
    wrongKeys: [], lastWrongKey: null, isSolved: false
  };
  if (level === 4) {
    const mistake = pickTabEarMistake(phrase);
    ex.shownBeats = mistake.beats;
    ex.mistake = mistake.errors[0];
    ex.choices = phrase.beats.slice(1).map((_, i) => String(i + 2));
    ex.targetItem = { key: String(ex.mistake.marks[0] + 1) };
  } else {
    const set = shuffleNotationArray(pickTabOptionSet(phrase));
    ex.options = set.map(({ beats, errors }, i) => ({ key: TAB_EAR_LETTERS[i], beats, errors }));
    ex.choices = ex.options.map(option => option.key);
    ex.targetItem = { key: ex.options.find(option => !option.errors.length).key };
  }
  refreshTabEarLabels(ex);
  return ex;
}

function getTabEarAnswerName(ex, key) {
  return isTabEarErrorTask(ex) ? tf("Ton {n}", "Note {n}", { n: key }) : tf("Tab {x}", "Tab {x}", { x: key });
}

function refreshTabEarLabels(ex) {
  const name = getTabEarAnswerName(ex, ex.targetItem.key);
  Object.assign(ex.targetItem, { short: name, label: name });
}

function generateTabEarExercise() {
  const level = Number(getExerciseModeCurrentLevel(TAB_EAR)) || 1;
  const instrument = getTabInstrument();
  const prev = state.currentExercise;
  const lastId = prev?.type === TAB_EAR ? prev.phraseId : null;
  const ids = getTabPhrasesForLevel(level, instrument).map(phrase => phrase.id).filter(id => id !== lastId);
  prefetchTabInstrumentStem(instrument);
  return buildTabEarExercise(level, getTabPhrase(pickTargetKeyWithSessionReview(getTabEarReviewScope(level, instrument), ids, lastId)));
}

// ---------- Texte ----------

function getTabEarOption(ex, key) {
  return ex.options?.find(option => option.key === key) || null;
}

/** Was in einem falschen Tab anders ist: abweichende Zahlen (Index) und ob der Rhythmus abweicht */
function getTabEarDifference({ errors }) {
  return {
    notes: [...new Set(errors.filter(error => error.notes).flatMap(error => error.marks))].sort((a, b) => a - b),
    rhythm: errors.find(error => error.durations)?.marks || [],
    isSwap: errors.length === 1 && errors[0].kind === "swap"
  };
}

/** [groß, darunter]: wohin man hören soll, ohne die richtige Zahl zu nennen */
function explainTabEarChoice(ex, option) {
  const { notes, rhythm, isSwap } = getTabEarDifference(option);
  const x = option.key;
  if (rhythm.length) {
    return [
      notes.length ? tf("Achte auf Rhythmus und Ton {n}", "Check the rhythm and note {n}", { n: notes[0] + 1 }) : tr("Achte auf den Rhythmus", "Check the rhythm"),
      tf("In Tab {x} stehen die Achtel an anderer Stelle.", "In tab {x} the eighth notes are in a different place.", { x })
    ];
  }
  if (notes.length === 1) {
    const [i] = notes;
    const isHigher = getTabBeatMidi(ex.beats[i]) > getTabBeatMidi(option.beats[i]);
    return [
      tf("Vergleiche Ton {n}", "Compare note {n}", { n: i + 1 }),
      isHigher ? tf("Er klingt höher, als er in Tab {x} steht.", "It sounds higher than written in tab {x}.", { x })
        : tf("Er klingt tiefer, als er in Tab {x} steht.", "It sounds lower than written in tab {x}.", { x })
    ];
  }
  return [
    notes.length === 2 ? tf("Vergleiche Ton {a} und {b}", "Compare notes {a} and {b}", { a: notes[0] + 1, b: notes[1] + 1 })
      : tr("Vergleiche die umrahmten Töne", "Compare the framed notes"),
    isSwap ? tf("In Tab {x} sind zwei Töne vertauscht.", "In tab {x} two notes are swapped.", { x })
      : tf("In Tab {x} weichen mehrere Töne ab.", "In tab {x} several notes are different.", { x })
  ];
}

/** Auflösung der Stufe 4: was im Tab stand und was zu hören war */
function explainTabEarMistake(ex) {
  const i = ex.mistake.marks[0];
  const shown = ex.shownBeats[i].notes[0];
  const played = ex.beats[i].notes[0];
  return shown.s === played.s
    ? tf("Im Tab stand Bund {a}, gespielt wurde Bund {b}.", "The tab said fret {a}, but fret {b} was played.", { a: shown.f, b: played.f })
    : tf("Im Tab stand die {a}-Saite, gespielt wurde die {b}-Saite.", "The tab said the {a} string, but the {b} string was played.", {
      a: getTabReadStringName(shown.s, ex.instrument), b: getTabReadStringName(played.s, ex.instrument)
    });
}

function getTabEarContourText(ex) {
  return getTabSteps(ex.beats).map(step => (step > 0 ? tr("auf", "up") : tr("ab", "down"))).join(" – ");
}

function getTabEarSolvedText(ex) {
  return {
    1: () => getTabEarContourText(ex),
    2: () => tr("Jeder Bund stimmt.", "Every fret is right."),
    3: () => tr("Töne und Rhythmus stimmen.", "Notes and rhythm are right."),
    4: () => explainTabEarMistake(ex)
  }[ex.level]();
}

function getTabEarHint(level) {
  return {
    1: tr("Summe mit: Geht der nächste Ton auf oder ab?", "Hum along: does the next note go up or down?"),
    2: tr("Vergleiche zuerst die Stelle, an der sich die Tabs unterscheiden.", "First compare the spot where the tabs differ."),
    3: tr("Klopfe mit: Auf welchem Schlag kommen zwei schnelle Töne?", "Tap along: on which beat do two quick notes come?"),
    4: tr("Lies beim Hören Zahl für Zahl mit. Der erste Ton stimmt immer.", "Follow the numbers as you listen. The first note is always right.")
  }[level] || "";
}

// ---------- Anzeige ----------

/** Tab-Bild in zwei Fassungen, CSS zeigt eine davon. So passt es auch nach dem Drehen des Geräts. */
function buildTabEarPicture(beats, wide, flat, options = {}) {
  return `<span class="tab-ear-wide">${buildTabSVG(beats, { ...options, ...wide })}</span>
    <span class="tab-ear-flat">${buildTabSVG(beats, { ...options, clef: false, ...flat })}</span>`;
}

function getTabEarMarkedBeats(option, isWrong) {
  if (!isWrong) return option.beats;
  const { notes, rhythm } = getTabEarDifference(option);
  return option.beats.map((beat, i) => ({ ...beat, state: notes.includes(i) ? "err" : undefined, rhythmError: rhythm.includes(i) }));
}

function renderTabEarCards(ex, btnGrid) {
  btnGrid.classList.add("tab-ear-grid");
  const rhythm = ex.level === 3;
  const { strings, names } = getTabPictureStrings(ex.instrument);
  // Vier Linien lassen mehr Luft zwischen den Zahlen, die Karten bleiben gleich hoch
  const [wideGap, flatGap] = strings === 4 ? (rhythm ? [10, 12.5] : [11.5, 15]) : (rhythm ? [6.4, 8] : [7.6, 10]);
  btnGrid.innerHTML = ex.options.map(option => {
    const isWrong = ex.wrongKeys.includes(option.key);
    const isRight = ex.isSolved && option.key === ex.targetItem.key;
    const label = `${getTabEarAnswerName(ex, option.key)}: ${describeTab(option.beats, names, { rhythm })}`;
    const status = isWrong ? "wrong" : isRight ? "correct" : "";
    return `<button type="button" class="vl-choice-btn tab-ear-card${status ? ` btn-${status}` : ""}${getEntryStatusClass(status)}" data-choice="${option.key}"${isWrong && !ex.isSolved ? ' aria-disabled="true"' : ""}
      aria-label="${escapeHtml(formatEntryStatusLabel(label, status))}">
      <span class="vl-choice-badge" aria-hidden="true">${option.key}</span>
      ${buildTabEarPicture(getTabEarMarkedBeats(option, isWrong),
        { width: 272, gap: wideGap, digit: 12.6 },
        { width: 104, gap: flatGap, digit: 13, lead: 8, tail: 9, bar: false }, { strings, rhythm })}
    </button>`;
  }).join("");
}

function renderTabEarNoteButtons(ex, btnGrid) {
  btnGrid.classList.add("tab-ear-note-grid");
  btnGrid.innerHTML = ex.choices.map(key => {
    const isWrong = ex.wrongKeys.includes(key);
    const status = isWrong ? "wrong" : ex.isSolved && key === ex.targetItem.key ? "correct" : "";
    const label = getTabEarAnswerName(ex, key);
    return `<button type="button" class="degree-btn tab-ear-note-btn${status ? ` btn-${status}` : ""}${getEntryStatusClass(status)}" data-choice="${key}"${isWrong && !ex.isSolved ? ' aria-disabled="true"' : ""}
      aria-label="${escapeHtml(formatEntryStatusLabel(label, status))}">${escapeHtml(label)}</button>`;
  }).join("");
}

function renderTabEarAnswer({ ex, btnGrid }) {
  // Fällt der Fokus weg, hält ihn der Antwortbereich selbst, nie die nächste Karte (gehaltenes Enter wäre eine Antwort)
  resetExerciseButtonsGridClasses(btnGrid, { focusable: true });
  const restoreFocus = rememberControlFocus(btnGrid, { fallback: ["#degreeButtonsGrid"] });
  if (isTabEarErrorTask(ex)) renderTabEarNoteButtons(ex, btnGrid);
  else renderTabEarCards(ex, btnGrid);
  btnGrid.querySelectorAll("[data-choice]").forEach(btn => {
    btn.addEventListener("click", event => handleAnswer(btn.dataset.choice, btn, { inputEvent: event }));
  });
  restoreFocus();
}

/** Stufe 4: der Tab über den Antworten. Nach der Lösung steht dort, was wirklich gespielt wurde. */
function renderTabEarPanel(ex) {
  const grid = document.getElementById("barsGrid");
  if (!grid) return;
  grid.className = "bars-grid is-notation";
  if (!isTabEarErrorTask(ex)) {
    grid.classList.add("hidden");
    grid.innerHTML = "";
    return;
  }
  const beats = ex.isSolved
    ? ex.beats.map((beat, i) => (i === ex.mistake.marks[0] ? { ...beat, state: "ok", check: true } : beat))
    : ex.shownBeats;
  const mark = ex.isSolved ? " is-correct" : ex.wrongKeys.length ? " is-wrong" : "";
  const { strings, names } = getTabPictureStrings(ex.instrument);
  const label = describeTab(beats, names);
  grid.innerHTML = `<div id="notationStaffPanel" class="notation-staff-panel tab-ear-panel${mark}">
    ${buildTabEarPicture(beats, { width: 300, gap: strings === 4 ? 21 : 17, digit: 17, lead: 30, tail: 34 }, { width: 210, gap: strings === 4 ? 16 : 12.5, digit: 15, lead: 26, tail: 30 },
      { strings, numbers: true, bar: false, label })}
  </div>`;
}

/** „Startton“ und „Phrase“, nach einem Fehler in derselben Zeile das Hörpaar */
function syncTabEarButtons(ex) {
  const row = document.getElementById("tonicRefRow");
  const first = document.getElementById("tonicRefBtn");
  const second = document.getElementById("repeatToneBtn");
  if (!row || !first || !second) return;
  const isPair = Boolean(ex.lastWrongKey);
  const isErrorTask = isTabEarErrorTask(ex);
  row.classList.remove("hidden");
  row.classList.toggle("is-hear-pair", isPair);
  first.classList.remove("hidden");
  second.classList.remove("hidden");
  const [firstText, firstTitle, secondText, secondTitle] = !isPair
    ? [tr("Startton", "Starting Note"), tr("Ersten Ton anhören", "Hear the first note"), tr("Phrase", "Phrase"), tr("Phrase anhören", "Hear the phrase")]
    : isErrorTask
      ? [tr("Wie im Tab", "As written"), tr("Anhören, was im Tab steht", "Hear what the tab says"), tr("Gespielt", "As played"), tr("Anhören, was gespielt wurde", "Hear what was played")]
      : [tr("Deine Wahl", "Your pick"), tr("Den gewählten Tab anhören", "Hear the tab you picked"), tr("Gesucht", "Target"), tr("Die gesuchte Phrase anhören", "Hear the target phrase")];
  document.getElementById("tonicRefLabel").textContent = firstText;
  first.title = firstTitle;
  second.querySelector("span").textContent = secondText;
  second.title = secondTitle;
}

function setTabEarStage(ex, stage) {
  ex.stage = stage;
  if (!document.getElementById("centralStageCard")) return;
  resetCentralStage();
}

/** Bühne im Ruhezustand oder mit der letzten Rückmeldung (aus resetCentralStage). Ein Stopp löscht die Erklärung nicht. */
function renderTabEarStage(ex) {
  const { mode, mascot, texts } = ex.stage || {};
  if (mode) {
    setCentralStageMode(mode);
    updateStageMascot(mascot);
  }
  const start = getTabReadPlaceName(ex.beats[0].notes[0], ex.instrument);
  const [sub, main, desc] = texts ? texts() : isTabEarErrorTask(ex)
    ? [tr("TABULATUR", "TABLATURE"), tr("Finde den Fehler", "Find the mistake"), tr("Eine Zahl passt nicht zu dem, was du hörst.", "One number doesn’t match what you hear.")]
    : [tr("TABULATUR", "TABLATURE"), tr("Welcher Tab?", "Which tab?"), tf("Alle drei beginnen gleich: {place}.", "All three start the same: {place}.", { place: start })];
  document.getElementById("stageSubtext").textContent = sub;
  document.getElementById("stageMainText").textContent = main;
  document.getElementById("stageFunctionText").textContent = desc;
  renderStageStreakUI();
  if (!texts) syncExerciseTutorialStageUI(ex);
}

function renderTabEarExercise({ ex }) {
  document.getElementById("moduleTitleText").textContent = tr("Tab nach Gehör", "Tab by ear");
  document.getElementById("targetBarBadge").textContent = ex.level === 3
    ? tf("Stufe {lvl} • Mit Rhythmus", "Level {lvl} • With rhythm", { lvl: ex.level })
    : tf("Stufe {lvl} • Bund {from}–{to}", "Level {lvl} • Frets {from}–{to}", { lvl: ex.level, from: 0, to: 3 });
  document.getElementById("inputPromptText").textContent = isTabEarErrorTask(ex)
    ? tr("Welcher Ton klingt anders?", "Which note sounds different?")
    : tr("Passenden Tab wählen:", "Pick the matching tab:");
  renderTabEarPanel(ex);
  syncTabEarButtons(ex);
  bindTabEarKeys();
  prefetchTabInstrumentStem(ex.instrument);
}

/** Nach einer Antwort: Karten, Tab und Knöpfe neu, ohne die Bühne anzufassen */
function refreshTabEarView(ex) {
  renderTabEarAnswer({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
  renderTabEarPanel(ex);
  syncTabEarButtons(ex);
  queueFitExerciseLayout(false);
}

/** A bis C (oder 1 bis 3) wählt einen Tab, 2 bis 5 den falschen Ton. Nur mit eingeschalteten Tastaturkürzeln. */
function bindTabEarKeys() {
  if (tabEarKeysBound) return;
  tabEarKeysBound = true;
  document.addEventListener("keydown", e => {
    const ex = state.currentExercise;
    if (state.currentView !== "exercise" || ex?.type !== TAB_EAR) return;
    // Gehaltenes Enter auf einer Karte beantwortet nicht gleich die nächste Aufgabe
    if (e.repeat && (e.key === "Enter" || e.key === " ") && e.target?.closest?.("#degreeButtonsGrid")) e.preventDefault();
    if (e.defaultPrevented || !areKeyShortcutsEnabled() || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    if (getOpenModalName() || isExerciseTutorialActive() || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName)) return;
    const key = String(e.key).toUpperCase();
    const choice = isTabEarErrorTask(ex) ? key : TAB_EAR_LETTERS[Number(key) - 1] || key;
    if (!ex.choices.includes(choice)) return;
    e.preventDefault();
    handleAnswer(choice, document.querySelector(`#degreeButtonsGrid [data-choice="${choice}"]`));
  });
}

// ---------- Klang ----------

/** follow: CSS-Selektor des Tabs, in dem die Markierung mitläuft. Rückgabe: Dauer in ms */
function playTabEarBeats(ex, beats, { follow = "", countIn = ex.level === 3 ? TAB_EAR_COUNT_IN : 0, onEnd = null } = {}) {
  state.isPlaying = true;
  updatePlayButtonUI(true);
  const showBeat = index => {
    if (!follow) return;
    document.querySelectorAll(`${follow} .tab-beat`).forEach(el => el.classList.toggle("is-playing", Number(el.dataset.tabBeat) === index));
  };
  const durationMs = playTab(beats, { instrument: ex.instrument, bpm: state.activeBpm || 90, countIn, onBeat: showBeat });
  const playbackId = audioEngine.playbackId;
  audioEngine.registerTimer(() => {
    if (audioEngine.playbackId !== playbackId) return;
    state.isPlaying = false;
    updatePlayButtonUI(false);
    onEnd?.();
  }, durationMs);
  return durationMs;
}

const TAB_EAR_PANEL_SELECTOR = "#barsGrid .tab-ear-panel";

function getTabEarCardSelector(key) {
  return `#degreeButtonsGrid [data-choice="${key}"]`;
}

/** Wo die gesuchte Phrase mitläuft: vor der Lösung nirgends, das würde sie verraten. In Stufe 4 im einzigen Tab. */
function getTabEarFollowSelector(ex) {
  if (isTabEarErrorTask(ex)) return TAB_EAR_PANEL_SELECTOR;
  return ex.isSolved ? getTabEarCardSelector(ex.targetItem.key) : "";
}

function playTabEarPhrase(ex, options = {}) {
  return playTabEarBeats(ex, ex.beats, { follow: getTabEarFollowSelector(ex), ...options });
}

/** Hauptknopf „Abspielen“ */
function playTabEarExercise({ ex, keepPromptLooping }) {
  if (ex.isSolved && !ex.isTutorialDemo) {
    state.isPlaying = false;
    advanceTabEar(ex, { play: true });
    return;
  }
  const play = () => playTabEarPhrase(ex, {
    onEnd: () => {
      if (isExerciseTutorialRunning()) return onExerciseTutorialPlaybackEnded(ex);
      if (!keepPromptLooping?.() || ex.isSolved) return;
      const playbackId = audioEngine.playbackId;
      audioEngine.registerTimer(() => {
        if (audioEngine.playbackId === playbackId && state.currentExercise === ex && keepPromptLooping()) play();
      }, TAB_EAR_LOOP_PAUSE_MS);
    }
  });
  play();
}

/** Die zwei Knöpfe über den Antworten. Nach der Lösung bleibt die Aufgabe dann stehen, bis man weitergeht. */
function playTabEarButton(ex, isSecond) {
  if (ex.isSolved) holdTabEar(ex);
  if (!ex.lastWrongKey) {
    if (isSecond) playTabEarPhrase(ex);
    else playTabEarBeats(ex, [{ ...ex.beats[0], dur: 12 }], { countIn: 0 });
    return;
  }
  if (isSecond) playTabEarPhrase(ex);
  else if (isTabEarErrorTask(ex)) playTabEarBeats(ex, ex.shownBeats, { follow: ex.isSolved ? "" : TAB_EAR_PANEL_SELECTOR });
  else playTabEarBeats(ex, getTabEarOption(ex, ex.lastWrongKey).beats, { follow: getTabEarCardSelector(ex.lastWrongKey) });
}

// ---------- Antwort ----------

function clearTabEarTimer(ex) {
  clearTimeout(ex.advanceTimer);
  ex.advanceTimer = null;
}

function holdTabEar(ex) {
  if (!ex.advanceTimer) return;
  clearTabEarTimer(ex);
  document.getElementById("skipBtn")?.classList.add("is-next-ready");
}

function advanceTabEar(ex, { play = state.settings.autoNextAfterCorrect || state.settings.loop } = {}) {
  clearTabEarTimer(ex);
  if (state.currentExercise !== ex || state.currentView !== "exercise") return;
  stopPlayback({ preserveStage: true });
  generateExercise();
  if (state.currentExercise === ex) return; // Runde zu Ende, es kommt keine neue Aufgabe
  // Im Übe-Mix kann als Nächstes eine Übung kommen, die ohne Vorspielen beginnt
  if (play && !startsExerciseSilently(state.settings.mode)) playSequence();
}

function scheduleTabEarAdvance(ex, delayMs) {
  const advance = () => advanceTabEar(ex);
  ex.solvedAt = Date.now();
  ex.advanceTimer = setTimeout(advance, holdForStageMoment(delayMs, advance));
}

/** Die Phrase klingt noch einmal, die Markierung läuft im richtigen Tab mit. Rückgabe: Wartezeit bis zur nächsten Aufgabe */
function replayTabEarSolution(ex) {
  const isAudible = shouldPlayCorrectAnswerAudio() && !state.master.muted && state.master.volume > 0;
  return isAudible ? playTabEarPhrase(ex, { countIn: 0 }) + TAB_EAR_NEXT_TAIL_MS : 0;
}

function evaluateTabEarAnswer(ex, key, btn, options = {}) {
  if (isExerciseTutorialRunning()) return;
  if (ex.isSolved) {
    if (Date.now() - ex.solvedAt > TAB_EAR_TAP_GUARD_MS && !skipSuccessEcho()) advanceTabEar(ex);
    return;
  }
  if (ex.wrongKeys.includes(key) || !ex.choices.includes(key)) return;
  const isCorrect = key === ex.targetItem.key;
  noteSessionReviewAnswer(ex, isCorrect);

  if (!isCorrect) {
    recordExerciseWrongAnswer(ex);
    ex.wrongKeys.push(key);
    ex.lastWrongKey = key;
    refreshTabEarView(ex);
    setTabEarStage(ex, {
      mode: "stage-wrong", mascot: "thinking",
      texts: () => [
        tr("NOCH NICHT GANZ", "NOT QUITE"),
        ...(isTabEarErrorTask(ex)
          ? [tf("Ton {n} stimmt", "Note {n} is right", { n: key }), tr("Vergleiche „Wie im Tab“ und „Gespielt“.", "Compare “As written” and “As played”.")]
          : explainTabEarChoice(ex, getTabEarOption(ex, key)))
      ]
    });
    announceStageFeedback();
    return;
  }

  stopPlayback({ preserveStage: true });
  solveTabEar(ex, { mode: "stage-playing", mascot: "happy", texts: () => [tr("RICHTIG!", "CORRECT!"), ex.targetItem.short, getTabEarSolvedText(ex)] });
  const streak = recordExerciseStreakSuccess(ex);
  renderStageStreakUI();
  announceStageFeedback();
  triggerCelebrationFeedback(document.querySelector(getTabEarCardSelector(key)), { isMilestone: streak.isMilestone, inputPoint: options.inputPoint });
  onExerciseSolvedForScaffold(ex, true);
  // Wird die Stufe gerade sicher, klingt deren Musik statt der Phrase
  const music = prepareSuccessEcho(ex, streak.count);
  const waitMs = music ? playSuccessEcho(ex, music, () => advanceTabEar(ex)) : replayTabEarSolution(ex);
  scheduleTabEarAdvance(ex, Math.max(TAB_EAR_NEXT_SILENT_MS, waitMs));
}

function solveTabEar(ex, stage) {
  ex.isSolved = true;
  state.exerciseSolved = true;
  refreshTabEarView(ex);
  setTabEarStage(ex, stage);
}

/** „Weiter“: Eine offene Aufgabe wird erst aufgelöst, der zweite Tipp geht sofort weiter. */
function skipTabEar() {
  const ex = state.currentExercise;
  if (!ex || ex.type !== TAB_EAR) return;
  if (ex.isSolved) {
    advanceTabEar(ex);
    return;
  }
  stopPlayback({ preserveStage: true });
  notePracticeMixSkipped(ex);
  noteSessionReviewAnswer(ex, false);
  resetExerciseStreakOnAttempt(ex);
  solveTabEar(ex, {
    mode: "stage-target", mascot: "idle",
    texts: () => [tr("ÜBERSPRUNGEN • DAS WAR:", "SKIPPED • THAT WAS:"), ex.targetItem.short, getTabEarSolvedText(ex)]
  });
  announceStageFeedback();
  scheduleTabEarAdvance(ex, Math.max(TAB_EAR_SKIPPED_MS, replayTabEarSolution(ex)));
}

function initTabEar() {
  document.getElementById("centralStageCard")?.addEventListener("click", event => {
    const ex = state.currentExercise;
    if (ex?.type !== TAB_EAR || !ex.advanceTimer || event.target?.closest?.("button, a")) return;
    if (Date.now() - ex.solvedAt > TAB_EAR_TAP_GUARD_MS) advanceTabEar(ex);
  });
}

// ---------- Einführung ----------

const TAB_EAR_DEMO_BEATS = Object.freeze({
  up: Object.freeze([{ notes: [{ s: 2, f: 0 }] }, { notes: [{ s: 2, f: 2 }] }, { notes: [{ s: 3, f: 0 }] }]),
  down: Object.freeze([{ notes: [{ s: 2, f: 0 }] }, { notes: [{ s: 1, f: 2 }] }, { notes: [{ s: 1, f: 0 }] }])
});

function buildTabEarDemoSVG(id = "up") {
  const lines = getTabPictureStrings();
  return buildTabSVG(TAB_EAR_DEMO_BEATS[id] || TAB_EAR_DEMO_BEATS.up, {
    ...lines, width: 280, gap: lines.strings === 4 ? 18 : 14, digit: 15, lead: 40, tail: 52
  });
}

const TAB_EAR_TUTORIAL = {
  groupId: TAB_EAR,
  title: () => tr("Tab nach Gehör", "Tab by ear"),
  lens: {
    ideaTitle: () => tr("Hören, ob ein Tab stimmt", "Hear whether a tab is right"),
    ideaText: () => tr("Du hörst eine kurze Phrase. Ein Tab passt genau, die anderen weichen an wenigen Stellen ab.",
      "You hear a short phrase. One tab matches exactly, the others differ in just a few places."),
    ideaMascotNote: () => (getTabInstrument() === "bass"
      ? tr("Setz am besten Kopfhörer auf. Aus dem Handylautsprecher kommen tiefe Basstöne nur leise.", "Headphones are best here. Phone speakers play low bass notes only quietly.")
      : tr("So merkst du auch bei Tabs aus dem Internet, ob eine Zahl nicht stimmt.", "That is how you can tell when a number in a tab from the internet is wrong.")),
    ideaSvg: () => buildTabEarDemoSVG("up"),
    contrastTitle: () => tr("Auf oder ab", "Up or down"),
    contrastHint: () => tr("Tippe beide an und schau dabei auf die Zahlen.", "Tap both and watch the numbers."),
    contrastDoneHint: () => tr("Höherer Bund oder höhere Saite heißt höherer Ton.", "A higher fret or a higher string means a higher note."),
    contrastSvg: activeId => buildTabEarDemoSVG(activeId),
    contrastOptions: () => [
      { id: "up", tone: "sage", title: tr("Aufwärts", "Upwards"), sub: tr("Endet auf der G-Saite", "Ends on the G string"), play: () => playTab(TAB_EAR_DEMO_BEATS.up, { instrument: getTabInstrument() }) },
      { id: "down", tone: "peach", title: tr("Abwärts", "Downwards"), sub: tr("Endet auf der D-Saite", "Ends on the D string"), play: () => playTab(TAB_EAR_DEMO_BEATS.down, { instrument: getTabInstrument() }) }
    ],
    trickTitle: () => tr("So findest du den richtigen Tab", "How to find the right tab"),
    tricks: () => [getTabEarHint(1), getTabEarHint(2), getTabEarHint(3)],
    startCta: () => tr("▶ 1× gemeinsam üben", "▶ Practice 1× together")
  },
  buildCuratedExample(baseEx) {
    const level = baseEx?.level || 1;
    return { ...buildTabEarExercise(level, getTabPhrasesForLevel(level, baseEx?.instrument || getTabInstrument())[0]), isTutorialDemo: true };
  },
  guided: {
    mode: "choice",
    listenTitle: () => tr("Hör dir die Phrase an", "Listen to the phrase"),
    listenText: ex => getTabEarHint(ex.level),
    actTitle: ex => (isTabEarErrorTask(ex) ? tr("Welcher Ton klingt anders?", "Which note sounds different?") : tr("Welcher Tab passt?", "Which tab matches?")),
    actText: (_, ex) => tf("Tippe unten auf {lbl}.", "Tap {lbl} below.", { lbl: ex.targetItem.short }),
    doneTitle: () => tr("Richtig gehört", "Well heard"),
    doneText: ex => getTabEarSolvedText(ex),
    playConfirmation(ex) {
      ex.isSolved = true;
      renderTabEarPanel(ex);
      playTabEarPhrase(ex, { countIn: 0 });
    }
  },
  scaffold: {
    anchorText: ex => getTabEarHint(ex.level),
    tipText: ex => getTabEarHint(ex.level),
    ahaText: ex => `${ex.targetItem.short} · ${getTabEarSolvedText(ex)}`
  }
};

registerExerciseMode(TAB_EAR, {
  generate: generateTabEarExercise,
  play: playTabEarExercise,
  playReference: ex => playTabEarButton(ex, false),
  syncHeader: syncNotationExerciseHeader,
  render: renderTabEarExercise,
  renderAnswer: renderTabEarAnswer,
  evaluate: evaluateTabEarAnswer,
  levelLabel: tabEarLevelLabel,
  streakScope: (mode, settings) => `${mode}:${getExerciseModeCurrentLevel(mode, settings)}`,
  tutorialGroup: TAB_EAR,
  tutorialRecipe: TAB_EAR_TUTORIAL,
  refreshLabels: refreshTabEarLabels
});
