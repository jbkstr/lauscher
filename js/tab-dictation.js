// =====================================================
// TAB-DIKTAT (tab-dictation): Phrase hören und Ton für Ton selbst als Tab aufschreiben (Gitarre und Bass)
// Gegeben sind immer die Zahl der Töne, in Stufe 1 bis 3 der erste Ton, bei Riffs der Rhythmus. Gewertet wird über „Prüfen“.
// Griffbrett in js/tab-input.js, Phrasen in js/tab-phrases.js, Tab-Bild und Klang in js/tablature.js,
// Knopfzeile und Querformat wie „Griffe setzen“ (.tab-place-foot, .tab-place-grid), Anhalten und Weitergehen in js/tab-chords.js.
// =====================================================
"use strict";

const TAB_DICTATION = "tab-dictation";
const TAB_DICTATION_COUNT_IN = 4;            // vier leise Viertel vor einem Riff, wie in „Tab nach Gehör“
const TAB_DICTATION_NEXT_SILENT_MS = 1900;
const TAB_DICTATION_NEXT_TAIL_MS = 250;
const TAB_DICTATION_SKIPPED_MS = 2600;
const TAB_DICTATION_LOOP_PAUSE_MS = 700;
const TAB_DICTATION_TAP_BPM = 60;
const TAB_DICTATION_NAME_PX = 15;            // Spalte der Saitennamen, wie --tab-dict-name in css/tablature.css
const TAB_DICTATION_MAX_WIDTH_PX = 330;
const TAB_DICTATION_MIN_GAP_PX = 6;
const TAB_DICTATION_DELETE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-6-7z"/><path d="M12 9.5l5 5m0-5l-5 5"/></svg>';

let tabDictationObserver = null;

function tabDictationTitle() {
  return tr("Tab-Diktat", "Tab dictation");
}

function tabDictationLevelLabel(level) {
  return {
    1: tr("Kurze Phrase", "Short phrase"),
    2: tr("Fünf Töne", "Five notes"),
    3: tr("Riffs", "Riffs"),
    4: tr("Ohne Startton", "No first note")
  }[level] || "";
}

function tabDictationLevelDesc(level) {
  return {
    1: tr("Drei oder vier Töne, der erste steht da", "Three or four notes, the first one is given"),
    2: tr("Kleine Melodien, der erste Ton steht da", "Short melodies, the first note is given"),
    3: tr("Ein Takt, der Rhythmus steht da", "One bar, the rhythm is given"),
    4: tr("Auch den ersten Ton findest du selbst", "You find the first note yourself too")
  }[level] || "";
}

// ---------- Aufgaben ----------

/** Phrasen aus „Tab nach Gehör“. Stufe 4 nimmt Melodien und Riffs, nur ohne ersten Ton. */
function getTabDictationPhrases(level, instrument) {
  return (level === 4 ? [2, 3] : [level]).flatMap(source => getTabPhrasesForLevel(source, instrument));
}

/** Erster Bund des Ausschnitts. Jede Phrase passt in die fünf Spalten ab 0 oder ab ihrem tiefsten Bund (geprüft in der Suite). */
function getTabDictationWindow(beats) {
  const frets = beats.map(beat => beat.notes[0].f);
  return Math.max(...frets) < TAB_INPUT_COLUMNS ? 0 : Math.min(...frets);
}

function buildTabDictationExercise(level, phrase) {
  const { id, beats, instrument } = phrase;
  const givenCount = level === 4 ? 0 : 1;
  const ex = {
    type: TAB_DICTATION, level, instrument, bars: [], phraseId: id, beats, from: getTabDictationWindow(beats),
    hasRhythm: phrase.level === 3, givenCount,
    reviewScope: getTabReviewScope(TAB_DICTATION, instrument), reviewKey: id, targetItem: { key: id },
    places: beats.map((beat, i) => (i < givenCount ? beat.notes[0] : null)),
    wrongKeys: beats.map(() => ""),    // zuletzt als falsch geprüfte Stelle je Platz
    checked: [],                       // Plätze, die bei „Prüfen“ gestimmt haben
    order: [],                         // Plätze in der Reihenfolge, in der sie gesetzt wurden, für die Löschtaste
    checkedState: "", cursor: givenCount, shown: givenCount ? 0 : null, playing: null,
    isSolved: false, isSkipped: false
  };
  refreshTabDictationLabels(ex);
  return ex;
}

function refreshTabDictationLabels(ex) {
  Object.assign(ex.targetItem, { short: tabDictationTitle(), label: tabDictationTitle() });
}

function generateTabDictationExercise() {
  const level = Number(getExerciseModeCurrentLevel(TAB_DICTATION)) || 1;
  const instrument = getTabInstrument();
  const prev = state.currentExercise;
  const lastId = prev?.type === TAB_DICTATION ? prev.phraseId : null;
  const ids = getTabDictationPhrases(level, instrument).map(phrase => phrase.id).filter(id => id !== lastId);
  prefetchTabInstrumentStem(instrument);
  return buildTabDictationExercise(level, getTabPhrase(pickTargetKeyWithSessionReview(getTabReviewScope(TAB_DICTATION, instrument), ids, lastId)));
}

// ---------- Eingabe ----------

function getTabDictationMidi(place) {
  return getTabBeatMidi({ notes: [place] });
}

/** Richtig ist, was gleich klingt: gleiche Tonhöhe samt Oktave, auf welcher Saite auch immer */
function isTabDictationRight(ex, i) {
  return Boolean(ex.places[i]) && getTabDictationMidi(ex.places[i]) === getTabBeatMidi(ex.beats[i]);
}

/** Beim letzten „Prüfen“ falsch und seitdem nicht geändert */
function isTabDictationWrong(ex, i) {
  return Boolean(ex.places[i]) && ex.wrongKeys[i] === getTabInputKey(ex.places[i]);
}

/** Vorgegeben oder schon bestätigt */
function isTabDictationFixed(ex, i) {
  return i < ex.givenCount || ex.checked.includes(i);
}

function isTabDictationOpen(ex, i) {
  return !ex.places[i] || isTabDictationWrong(ex, i);
}

/** Nächster Platz, der noch leer oder falsch ist. Gibt es keinen, bleibt die Markierung stehen. */
function findNextTabDictationPlace(ex, i) {
  const count = ex.places.length;
  for (let step = 1; step < count; step++) {
    const next = (i + step) % count;
    if (isTabDictationOpen(ex, next)) return next;
  }
  return i;
}

function getTabDictationState(ex) {
  return ex.places.map(place => (place ? getTabInputKey(place) : "")).join(" ");
}

/** Alle Plätze voll und seit dem letzten „Prüfen“ etwas geändert */
function canCheckTabDictation(ex) {
  return !ex.isSolved && ex.places.every(Boolean) && getTabDictationState(ex) !== ex.checkedState;
}

/** Was die Löschtaste wegnimmt: den eigenen Ton am markierten Platz, sonst den zuletzt gesetzten */
function getTabDictationDeleteIndex(ex) {
  if (ex.isSolved) return -1;
  const canDelete = i => Boolean(ex.places[i]) && !isTabDictationFixed(ex, i);
  return canDelete(ex.cursor) ? ex.cursor : ex.order.filter(canDelete).pop() ?? -1;
}

/** Andere Stellen im Ausschnitt, die genauso klingen wie die gesetzten Töne */
function listTabDictationTwins(ex) {
  const used = ex.places.map(getTabInputKey);
  const twins = new Map();
  ex.places.forEach(place => {
    TAB_INSTRUMENTS[ex.instrument].strings.forEach((_, s) => getTabInputFrets(ex.from).forEach(f => {
      const key = getTabInputKey({ s, f });
      if (!used.includes(key) && getTabDictationMidi({ s, f }) === getTabDictationMidi(place)) twins.set(key, { s, f });
    }));
  });
  return [...twins.values()];
}

// ---------- Texte ----------

/** [groß, darunter] im Ruhezustand */
function getTabDictationQuestion(ex) {
  const { places, givenCount, cursor } = ex;
  if (places.every((place, i) => !place || i < givenCount)) {
    return givenCount
      ? [tr("Schreibe die Phrase", "Write down the phrase"), tr("Der erste Ton steht schon da.", "The first note is already there.")]
      : [tr("Suche den ersten Ton", "Find the first note"), tr("Diesmal steht er nicht da.", "It isn’t given this time.")];
  }
  if (places.some((_, i) => isTabDictationOpen(ex, i))) {
    return [
      tf("Ton {n} von {total}", "Note {n} of {total}", { n: cursor + 1, total: places.length }),
      ex.hasRhythm ? tr("Der Rhythmus steht schon da.", "The rhythm is already there.") : tr("Tippe, was du hörst.", "Tap what you hear.")
    ];
  }
  return [tr("Alles gesetzt", "All set"), tr("Hör noch einmal hin und prüfe dann.", "Listen once more, then check.")];
}

/** Nach einem Fehler nur Platz und Richtung, nie Saite, Bund, Tonname oder Abstand */
function explainTabDictationMistake(ex) {
  const wrong = ex.places.flatMap((_, i) => (isTabDictationWrong(ex, i) ? [i] : []));
  const [first, ...others] = wrong;
  const isTooHigh = getTabDictationMidi(ex.places[first]) > getTabBeatMidi(ex.beats[first]);
  const params = { n: first + 1 };
  return [
    isTooHigh ? tf("Ton {n} ist zu hoch", "Note {n} is too high", params) : tf("Ton {n} ist zu tief", "Note {n} is too low", params),
    others.length ? tf("Auch noch falsch: Ton {list}", "Also wrong: note {list}", { list: others.map(i => i + 1).join(", ") }) : {
      2: tr("Die anderen zwei stimmen.", "The other two are right."),
      3: tr("Die anderen drei stimmen.", "The other three are right."),
      4: tr("Die anderen vier stimmen.", "The other four are right."),
      5: tr("Die anderen fünf stimmen.", "The other five are right.")
    }[ex.places.length - 1]
  ];
}

function getTabDictationSolvedText(ex) {
  const [twin] = listTabDictationTwins(ex);
  if (twin) {
    const params = { name: getTabReadStringName(twin.s, ex.instrument), n: twin.f };
    return twin.f === 0
      ? tf("Die leere {name}-Saite klingt genauso.", "The open {name} string sounds the same.", params)
      : tf("Die {name}-Saite im {n}. Bund klingt genauso.", "The {name} string at fret {n} sounds the same.", params);
  }
  return {
    3: tr("Drei von drei Tönen sitzen.", "Three out of three notes are right."),
    4: tr("Vier von vier Tönen sitzen.", "Four out of four notes are right."),
    5: tr("Fünf von fünf Tönen sitzen.", "Five out of five notes are right."),
    6: tr("Sechs von sechs Tönen sitzen.", "Six out of six notes are right.")
  }[ex.places.length];
}

function getTabDictationHint(ex) {
  return ex.givenCount
    ? tr("Summe mit: Geht der nächste Ton auf oder ab?", "Hum along: does the next note go up or down?")
    : tr("Summe den ersten Ton und suche ihn auf dem Griffbrett.", "Hum the first note and look for it on the fretboard.");
}

/** Vorlesetext eines Platzes: was dort steht, nie was dort hingehört */
function getTabDictationSlotLabel(ex, i) {
  const place = ex.places[i];
  const parts = [tf("Ton {n} von {total}", "Note {n} of {total}", { n: i + 1, total: ex.places.length }),
    place ? describeTab([{ notes: [place] }], getTabStringNames(ex.instrument)) : tr("noch leer", "still empty")];
  if (ex.hasRhythm) parts.push(getTabDurationName(ex.beats[i].dur));
  const label = parts.join(", ");
  if (isTabDictationWrong(ex, i)) return formatEntryStatusLabel(label, "wrong");
  if (ex.checked.includes(i)) return formatEntryStatusLabel(label, "correct");
  return i < ex.givenCount ? tf("{label}, vorgegeben", "{label}, given", { label }) : label;
}

// ---------- Anzeige ----------

/** Tab in der Bühne: ein Knopf je Ton, darüber das Bild. Die Knöpfe bleiben stehen, neu gezeichnet wird nur das Bild. */
function buildTabDictationSheet(ex) {
  const stage = document.getElementById("stageTabSheet");
  if (!stage) return;
  stage.innerHTML = `<div class="tab-dict-sheet" role="group" aria-label="${escapeHtml(tr("Dein Tab", "Your tab"))}">
    <div class="tab-dict-slots">${ex.places.map((_, i) => `<button type="button" class="tab-dict-slot" data-tab-slot="${i}"></button>`).join("")}</div>
    <div class="tab-dict-picture" aria-hidden="true"></div>
  </div>`;
  stage.querySelectorAll("[data-tab-slot]").forEach(slot => {
    slot.addEventListener("click", () => selectTabDictationPlace(ex, Number(slot.dataset.tabSlot)));
    slot.addEventListener("keydown", event => {
      if (event.key !== "Delete" && event.key !== "Backspace") return;
      event.preventDefault();
      deleteTabDictationNote(ex);
    });
  });
  // Die Höhe der Bühne hängt an Text, Gerät und Drehung. Das Bild richtet sich danach, nie umgekehrt (css/tablature.css).
  if (typeof ResizeObserver === "function") {
    tabDictationObserver ||= new ResizeObserver(() => {
      if (state.currentExercise?.type === TAB_DICTATION) drawTabDictationPicture(state.currentExercise);
    });
    tabDictationObserver.observe(stage);
  }
  syncTabDictationSheet(ex);
}

/** Größtes Tab-Bild, das in die Bühne passt. Alle Plätze sind gleich breit, damit sie unter den Knöpfen liegen. */
function drawTabDictationPicture(ex) {
  const stage = document.getElementById("stageTabSheet");
  const picture = stage?.querySelector(".tab-dict-picture");
  if (!picture || !stage.clientWidth) return;
  const width = Math.min(stage.clientWidth, TAB_DICTATION_MAX_WIDTH_PX);
  const slot = (width - TAB_DICTATION_NAME_PX) / ex.places.length;
  const { strings, names } = getTabPictureStrings(ex.instrument);
  const beats = ex.beats.map(({ dur }, i) => ({
    dur, space: 1, notes: ex.places[i] ? [ex.places[i]] : [],
    state: isTabDictationWrong(ex, i) ? "err" : ex.checked.includes(i) ? "ok" : undefined, check: ex.checked.includes(i)
  }));
  const optionsFor = gap => ({
    strings, names, nameWidth: TAB_DICTATION_NAME_PX, width, gap, digit: Math.max(12, Math.min(16.5, gap * 1.3)),
    clef: false, bar: false, lead: slot / 2, tail: slot - 12, rhythm: ex.hasRhythm, numbers: !ex.hasRhythm
  });
  let gap = strings === 4 ? 24 : 18;
  while (gap > TAB_DICTATION_MIN_GAP_PX && getTabPictureMetrics(beats, optionsFor(gap)).height > stage.clientHeight) gap -= 0.25;
  stage.querySelector(".tab-dict-sheet").style.width = `${width}px`;
  picture.innerHTML = buildTabSVG(beats, optionsFor(gap));
}

function syncTabDictationSheet(ex) {
  document.querySelectorAll("#stageTabSheet [data-tab-slot]").forEach((slot, i) => {
    const isCurrent = !ex.isSolved && i === ex.cursor;
    slot.classList.toggle("is-current", isCurrent);
    slot.setAttribute("aria-current", String(isCurrent));
    slot.setAttribute("aria-label", getTabDictationSlotLabel(ex, i));
  });
  drawTabDictationPicture(ex);
}

/** Auf dem Griffbrett liegt nur ein Ton: der gerade klingende, sonst der zuletzt gesetzte oder gewählte. Nach der Lösung dazu Ringe. */
function getTabDictationMarks(ex) {
  const marks = {};
  if (ex.isSolved) listTabDictationTwins(ex).forEach(place => { marks[getTabInputKey(place)] = { kind: "more" }; });
  const i = ex.playing ?? ex.shown;
  const place = ex.places[i];
  if (place) {
    const kind = ex.isSkipped ? "show" : isTabDictationWrong(ex, i) ? "err" : ex.checked.includes(i) ? "ok" : "set";
    marks[getTabInputKey(place)] = { kind };
  }
  return marks;
}

function getTabDictationBoardView(ex) {
  const isGuided = ex.isTutorialDemo && !ex.isSolved && isTabDictationOpen(ex, ex.cursor);
  return {
    instrument: ex.instrument, from: ex.from, marks: getTabDictationMarks(ex),
    label: `${tr("Griffbrett", "Fretboard")}, ${getTabPlaceWindowText(ex.from)}`,
    hints: isGuided ? [getTabInputKey(ex.beats[ex.cursor].notes[0])] : []
  };
}

function renderTabDictationAnswer({ ex, btnGrid }) {
  resetExerciseButtonsGridClasses(btnGrid);
  btnGrid.classList.add("tab-place-grid", "tab-dict-grid");
  const restoreFocus = rememberControlFocus(btnGrid, { fallback: ['[data-tab-cell][tabindex="0"]'] });
  btnGrid.innerHTML = `${buildTabInputHTML(getTabDictationBoardView(ex))}<div class="tab-place-foot">
    <button type="button" class="btn-tool tab-dict-delete" data-tab-dict="delete">${TAB_DICTATION_DELETE_ICON}</button>
    <button type="button" class="btn-tool" data-tab-dict="own">${escapeHtml(tr("▶ Mein Tab", "▶ My tab"))}</button>
    <button type="button" class="btn-primary-action" data-entry-check="1"></button>
  </div>`;
  connectTabInput(btnGrid.querySelector(".tab-input"), {
    onTap: (place, cell, event) => handleAnswer(getTabInputKey(place), cell, { inputEvent: event }),
    onClear: () => deleteTabDictationNote(ex)
  });
  btnGrid.querySelector('[data-tab-dict="delete"]')?.addEventListener("click", () => deleteTabDictationNote(ex));
  btnGrid.querySelector('[data-tab-dict="own"]')?.addEventListener("click", () => playTabDictationOwn(ex));
  const checkBtn = btnGrid.querySelector("[data-entry-check]");
  checkBtn?.addEventListener("click", event => handleAnswer("check", event.currentTarget, { inputEvent: event }));
  // Aus „Prüfen“ wird „Weiter“: Gehaltenes Enter spränge sonst gleich zur nächsten Aufgabe
  checkBtn?.addEventListener("keydown", event => { if (event.repeat && event.key === "Enter") event.preventDefault(); });
  syncTabDictationFoot(ex);
  restoreFocus();
  buildTabDictationSheet(ex);
}

/** Knöpfe unter dem Griffbrett. Sie bleiben stehen, damit der Fokus nach „Prüfen“ nicht verloren geht. */
function syncTabDictationFoot(ex) {
  const grid = document.getElementById("degreeButtonsGrid");
  const check = grid?.querySelector("[data-entry-check]");
  if (!check) return;
  const restoreFocus = rememberControlFocus(grid, { fallback: ['[data-tab-cell][tabindex="0"]'] });
  const remove = grid.querySelector('[data-tab-dict="delete"]');
  const own = grid.querySelector('[data-tab-dict="own"]');
  const index = getTabDictationDeleteIndex(ex);
  const label = index < 0 ? tr("Ton löschen", "Delete note") : tf("Ton {n} löschen", "Delete note {n}", { n: index + 1 });
  remove.setAttribute("aria-label", label);
  remove.title = label;
  remove.disabled = index < 0;
  own.disabled = !ex.places.some(Boolean);
  remove.hidden = own.hidden = ex.isSolved;
  check.textContent = ex.isSolved ? tr("Weiter", "Next") : tr("Prüfen", "Check");
  check.disabled = ex.isSolved ? Boolean(ex.isTutorialDemo) : !canCheckTabDictation(ex);
  restoreFocus();
}

/** Nach jedem Tipp: Markierungen, Tab und Knöpfe, ohne Griffbrett und Plätze neu aufzubauen */
function refreshTabDictationView(ex) {
  syncTabInput(document.querySelector("#degreeButtonsGrid .tab-input"), getTabDictationBoardView(ex));
  syncTabDictationSheet(ex);
  syncTabDictationFoot(ex);
  queueFitExerciseLayout(false);
}

/** stage = null: wieder die Frage. Steht sie schon da, wechselt nur der Text, der Waschbär bleibt ruhig sitzen. */
function setTabDictationStage(ex, stage) {
  const isQuiet = !stage && !ex.stage;
  ex.stage = stage;
  if (ex.isTutorialDemo || !document.getElementById("centralStageCard")) return;
  if (isQuiet) renderTabDictationStage(ex);
  else resetCentralStage();
}

/** Bühne im Ruhezustand oder mit der letzten Rückmeldung (aus resetCentralStage). Ein Stopp löscht die Erklärung nicht. */
function renderTabDictationStage(ex) {
  const { mode, mascot, texts } = ex.stage || {};
  if (mode) {
    setCentralStageMode(mode);
    updateStageMascot(mascot);
  }
  const [sub, main, desc] = texts ? texts() : [tr("TABULATUR", "TABLATURE"), ...getTabDictationQuestion(ex)];
  document.getElementById("stageSubtext").textContent = sub;
  document.getElementById("stageMainText").textContent = main;
  document.getElementById("stageFunctionText").textContent = desc;
  renderStageStreakUI();
  if (!mode) syncExerciseTutorialStageUI(ex);
}

function renderTabDictationExercise({ ex }) {
  document.getElementById("moduleTitleText").textContent = tabDictationTitle();
  // Die Stufe steht schon in der oberen Leiste. Mit ihr ragte das Tempo auf schmalen Handys aus der Karte.
  document.getElementById("targetBarBadge").textContent = getTabPlaceWindowText(ex.from);
  document.getElementById("inputPromptText").textContent = tr("Saite und Bund antippen:", "Tap a string and fret:");
  document.getElementById("barsGrid").innerHTML = "";
  document.getElementById("tonicRefRow")?.classList.add("hidden");
  prefetchTabInstrumentStem(ex.instrument);
}

// ---------- Klang ----------

function silenceTabDictation() {
  if (state.isPlaying) stopPlayback({ preserveStage: true });
}

function soundTabDictationTap(ex, place) {
  silenceTabDictation();
  pluckTabInput(place);
  playTab([{ notes: [place] }], { instrument: ex.instrument, bpm: TAB_DICTATION_TAP_BPM });
}

/**
 * Die Markierung läuft im Tab mit, auch über leere Plätze.
 * isShown: Griffbrett und Saiten zeigen mit. Bei der gesuchten Phrase erst nach der Lösung, das verriete sie. Rückgabe: Dauer in ms
 */
function playTabDictationBeats(ex, beats, { isShown = false, countIn = 0, onEnd = null } = {}) {
  state.isPlaying = true;
  updatePlayButtonUI(true);
  const showBeat = index => {
    if (state.currentExercise !== ex) return;
    document.querySelectorAll("#stageTabSheet [data-tab-slot]").forEach((slot, i) => slot.classList.toggle("is-playing", i === index));
    if (!isShown) return;
    ex.playing = index < 0 ? null : index;
    syncTabInput(document.querySelector("#degreeButtonsGrid .tab-input"), getTabDictationBoardView(ex));
    if (ex.places[index]) pluckTabInput(ex.places[index]);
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

function getTabDictationMainLabel() {
  return tr("▶ Phrase anhören", "▶ Hear phrase");
}

/** Hauptknopf: immer die gesuchte Phrase. Nach der Lösung bleibt die Aufgabe dann stehen. */
function playTabDictationExercise({ ex, keepPromptLooping }) {
  if (ex.isSolved && !ex.isTutorialDemo) holdTabExercise(ex);
  const play = () => playTabDictationBeats(ex, ex.beats, {
    isShown: ex.isSolved, countIn: ex.hasRhythm && !ex.isSolved ? TAB_DICTATION_COUNT_IN : 0,
    onEnd: () => {
      if (isExerciseTutorialRunning()) return onExerciseTutorialPlaybackEnded(ex);
      if (!keepPromptLooping?.() || ex.isSolved) return;
      const playbackId = audioEngine.playbackId;
      audioEngine.registerTimer(() => {
        if (audioEngine.playbackId === playbackId && state.currentExercise === ex && keepPromptLooping()) play();
      }, TAB_DICTATION_LOOP_PAUSE_MS);
    }
  });
  play();
}

/** Die eigene Eingabe im Takt der Phrase. Leere Plätze sind Pausen, hinter dem letzten Ton ist Schluss. */
function getTabDictationOwnBeats(ex) {
  const count = ex.places.reduce((last, place, i) => (place ? i + 1 : last), 0);
  return ex.beats.slice(0, count).map(({ dur }, i) => ({ dur, notes: ex.places[i] ? [ex.places[i]] : [] }));
}

/** „Mein Tab“ */
function playTabDictationOwn(ex) {
  const beats = getTabDictationOwnBeats(ex);
  if (state.currentExercise !== ex || !beats.length || isExerciseTutorialRunning()) return;
  playTabDictationBeats(ex, beats, { isShown: true });
}

// ---------- Antwort ----------

/** Nach jeder Änderung steht wieder da, welcher Ton dran ist */
function updateTabDictation(ex) {
  refreshTabDictationView(ex);
  setTabDictationStage(ex, null);
  if (!ex.isTutorialDemo) announceForScreenReader(getTabDictationQuestion(ex)[0], { delayMs: A11Y_PROGRESS_DELAY_MS });
}

/** Tipp aufs Griffbrett: schreibt an den markierten Platz und rückt weiter */
function writeTabDictationNote(ex, place) {
  const i = ex.cursor;
  ex.places[i] = place;
  ex.order = [...ex.order.filter(index => index !== i), i];
  ex.shown = i;
  ex.cursor = findNextTabDictationPlace(ex, i);
  // Erst der Punkt, dann der Klang, sonst federt er nicht mit
  updateTabDictation(ex);
  soundTabDictationTap(ex, place);
}

/** Löschtaste und Entf */
function deleteTabDictationNote(ex) {
  const i = getTabDictationDeleteIndex(ex);
  if (state.currentExercise !== ex || i < 0 || isExerciseTutorialRunning()) return;
  silenceTabDictation();
  ex.places[i] = null;
  ex.cursor = i;
  ex.shown = null;
  updateTabDictation(ex);
}

/** Tipp auf einen Platz im Tab: spielt ihn. Was noch zu ändern ist, wird zugleich markiert. */
function selectTabDictationPlace(ex, i) {
  if (state.currentExercise !== ex || isExerciseTutorialRunning()) return;
  const place = ex.places[i];
  silenceTabDictation();
  ex.shown = place ? i : null;
  if (ex.isSolved) {
    if (!ex.isTutorialDemo) holdTabExercise(ex);
  } else if (!isTabDictationFixed(ex, i)) {
    ex.cursor = i;
  }
  refreshTabDictationView(ex);
  if (!ex.stage) setTabDictationStage(ex, null);
  if (place) soundTabDictationTap(ex, place);
}

function solveTabDictation(ex, stage) {
  ex.isSolved = true;
  ex.solvedAt = Date.now();
  state.exerciseSolved = true;
  refreshTabDictationView(ex);
  setTabDictationStage(ex, stage);
}

/** Die Phrase klingt noch einmal, Tab und Griffbrett zeigen mit. Rückgabe: Wartezeit bis zur nächsten Aufgabe */
function replayTabDictationSolution(ex) {
  const isAudible = shouldPlayCorrectAnswerAudio() && !state.master.muted && state.master.volume > 0;
  return isAudible ? playTabDictationBeats(ex, ex.beats, { isShown: true }) + TAB_DICTATION_NEXT_TAIL_MS : 0;
}

function missTabDictation(ex) {
  const first = ex.places.findIndex((_, i) => isTabDictationWrong(ex, i));
  ex.cursor = first;
  ex.shown = first;
  if (!ex.isTutorialDemo) {
    noteSessionReviewAnswer(ex, false);
    recordExerciseWrongAnswer(ex);
  }
  // Mit der Tastatur geht es beim falschen Ton weiter, nicht beim zuletzt benutzten Feld
  const board = document.querySelector("#degreeButtonsGrid .tab-input");
  const wrongCell = board?.querySelector(`[data-tab-cell="${getTabInputKey(ex.places[first])}"]`);
  if (wrongCell) setTabInputCurrent(board, wrongCell);
  refreshTabDictationView(ex);
  const texts = explainTabDictationMistake(ex);
  setTabDictationStage(ex, { mode: "stage-wrong", mascot: "thinking", texts: () => [tr("NOCH NICHT GANZ", "NOT QUITE"), ...explainTabDictationMistake(ex)] });
  if (ex.isTutorialDemo) announceForScreenReader(texts.join(". "));
  else announceStageFeedback();
}

function finishTabDictation(ex, { inputPoint } = {}, btn = null) {
  noteSessionReviewAnswer(ex, true);
  solveTabDictation(ex, {
    mode: "stage-playing", mascot: "happy",
    texts: () => [tr("RICHTIG!", "CORRECT!"), tr("Stimmt genau", "Exactly right"), getTabDictationSolvedText(ex)]
  });
  const streak = recordExerciseStreakSuccess(ex);
  renderStageStreakUI();
  announceStageFeedback();
  triggerCelebrationFeedback(btn, { isMilestone: streak.isMilestone, inputPoint });
  onExerciseSolvedForScaffold(ex, true);
  // Wird die Stufe gerade sicher, klingt deren Musik statt der Phrase
  const music = prepareSuccessEcho(ex, streak.count);
  const waitMs = music ? playSuccessEcho(ex, music, () => advanceTabExercise(ex)) : replayTabDictationSolution(ex);
  scheduleTabExerciseAdvance(ex, Math.max(TAB_DICTATION_NEXT_SILENT_MS, waitMs));
}

/** „Prüfen“: Was stimmt, ist ab jetzt fest */
function checkTabDictation(ex, btn, options) {
  if (!canCheckTabDictation(ex)) return;
  silenceTabDictation();
  ex.checkedState = getTabDictationState(ex);
  ex.checked = ex.places.flatMap((_, i) => (isTabDictationRight(ex, i) ? [i] : []));
  ex.wrongKeys = ex.places.map((place, i) => (isTabDictationRight(ex, i) ? "" : getTabInputKey(place)));
  if (ex.checked.length < ex.places.length) {
    missTabDictation(ex);
  } else if (ex.isTutorialDemo) {
    ex.isSolved = true;
    refreshTabDictationView(ex);
    completeGuidedTileAct(ex, getTutorialRecipe(TAB_DICTATION), null);
  } else {
    finishTabDictation(ex, options, btn);
  }
}

/** key: „Saite-Bund“ vom Griffbrett oder „check“ vom Knopf */
function evaluateTabDictationAnswer(ex, key, btn, options = {}) {
  if (isExerciseTutorialRunning()) return;
  if (key === "check") {
    if (!ex.isSolved) checkTabDictation(ex, btn, options);
    else if (!ex.isTutorialDemo && Date.now() - ex.solvedAt > TAB_CHORDS_TAP_GUARD_MS && !skipSuccessEcho()) advanceTabExercise(ex);
    return;
  }
  const place = parseTabInputKey(key);
  if (!ex.isSolved) {
    writeTabDictationNote(ex, place);
    return;
  }
  // Nach der Lösung darf man Töne ausprobieren, die Aufgabe bleibt dann stehen
  if (!ex.isTutorialDemo) holdTabExercise(ex);
  soundTabDictationTap(ex, place);
}

/** „Weiter“: Eine offene Aufgabe wird erst aufgelöst, der zweite Tipp geht sofort weiter. */
function skipTabDictation() {
  const ex = state.currentExercise;
  if (!ex || ex.type !== TAB_DICTATION) return;
  if (ex.isSolved) {
    advanceTabExercise(ex);
    return;
  }
  stopPlayback({ preserveStage: true });
  notePracticeMixSkipped(ex);
  noteSessionReviewAnswer(ex, false);
  resetExerciseStreakOnAttempt(ex);
  ex.isSkipped = true;
  ex.places = ex.beats.map((beat, i) => (ex.checked.includes(i) ? ex.places[i] : beat.notes[0]));
  ex.shown = null;
  solveTabDictation(ex, {
    mode: "stage-target", mascot: "idle",
    texts: () => [tr("ÜBERSPRUNGEN • DAS WAR:", "SKIPPED • THAT WAS:"), tr("Die Phrase als Tab", "The phrase as a tab"),
      tr("Tippe auf eine Zahl, um sie zu hören.", "Tap a number to hear it.")]
  });
  announceStageFeedback();
  scheduleTabExerciseAdvance(ex, Math.max(TAB_DICTATION_SKIPPED_MS, replayTabDictationSolution(ex)));
}

// ---------- Einführung ----------

// Saite 2 und 3 heißen auf Gitarre und Bass D und G
const TAB_DICTATION_DEMO_BEATS = Object.freeze({
  step: Object.freeze([{ notes: [{ s: 2, f: 0 }] }, { notes: [{ s: 2, f: 2 }] }]),
  leap: Object.freeze([{ notes: [{ s: 2, f: 0 }] }, { notes: [{ s: 3, f: 2 }] }])
});

function buildTabDictationDemoSVG(beats) {
  const lines = getTabPictureStrings();
  return buildTabSVG(beats, { ...lines, width: 280, gap: lines.strings === 4 ? 18 : 14, digit: 15, lead: 40, tail: 52 });
}

const TAB_DICTATION_TUTORIAL = {
  groupId: TAB_DICTATION,
  title: () => tabDictationTitle(),
  lens: {
    ideaTitle: () => tr("Vom Ohr in den Tab", "From your ear to the tab"),
    ideaText: () => tr("Du hörst eine kurze Phrase und schreibst sie Ton für Ton auf. Jeder Tipp aufs Griffbrett klingt und setzt die nächste Zahl.",
      "You hear a short phrase and write it down note by note. Every tap on the fretboard sounds and adds the next number."),
    ideaMascotNote: () => (getTabInstrument() === "bass"
      ? tr("Setz am besten Kopfhörer auf. Aus dem Handylautsprecher kommen tiefe Basstöne nur leise.", "Headphones are best here. Phone speakers play low bass notes only quietly.")
      : tr("Hör die Phrase so oft, wie du magst. Gewertet wird erst mit „Prüfen“.", "Listen as often as you like. Nothing counts until you tap “Check”.")),
    ideaSvg: () => buildTabDictationDemoSVG([...TAB_DICTATION_DEMO_BEATS.step, { notes: [{ s: 3, f: "?" }], state: "main" }]),
    contrastTitle: () => tr("Schritt oder Sprung", "Step or leap"),
    contrastHint: () => tr("Tippe beide an und achte auf den Abstand.", "Tap both and notice the distance."),
    contrastDoneHint: () => tr("Kleine Schritte bleiben oft auf der Saite, große wechseln meist auf eine andere.", "Small steps often stay on the string, big ones usually move to another."),
    contrastSvg: activeId => buildTabDictationDemoSVG(TAB_DICTATION_DEMO_BEATS[activeId] || TAB_DICTATION_DEMO_BEATS.step),
    contrastOptions: () => [
      { id: "step", tone: "sage", title: tr("Kleiner Schritt", "Small step"), sub: tr("Bleibt auf der D-Saite", "Stays on the D string"), play: () => playTab(TAB_DICTATION_DEMO_BEATS.step, { instrument: getTabInstrument() }) },
      { id: "leap", tone: "peach", title: tr("Großer Sprung", "Big leap"), sub: tr("Wechselt auf die G-Saite", "Moves to the G string"), play: () => playTab(TAB_DICTATION_DEMO_BEATS.leap, { instrument: getTabInstrument() }) }
    ],
    trickTitle: () => tr("So schreibst du sicher mit", "How to write it down reliably"),
    tricks: () => [
      tr("Summe die Phrase einmal nach, bevor du tippst.", "Hum the phrase once before you start tapping."),
      tr("Höre bei jedem Ton: höher oder tiefer, nah oder weit?", "For each note, listen: higher or lower, near or far?"),
      tr("Mit „Mein Tab“ hörst du, was du geschrieben hast, und vergleichst.", "“My tab” plays what you have written, so you can compare.")
    ],
    startCta: () => tr("▶ 1× gemeinsam üben", "▶ Practice 1× together")
  },
  buildCuratedExample(baseEx) {
    const level = baseEx?.level || 1;
    return { ...buildTabDictationExercise(level, getTabDictationPhrases(level, baseEx?.instrument || getTabInstrument())[0]), isTutorialDemo: true };
  },
  guided: {
    mode: "entry",
    listenTitle: () => tr("Hör dir die Phrase an", "Listen to the phrase"),
    listenText: ex => getTabDictationHint(ex),
    actTitle: () => tr("Schreibe die Phrase", "Write down the phrase"),
    actText: () => tr("Tippe auf das markierte Feld, bis alles steht, und dann auf „Prüfen“.", "Tap the marked spot until every note is there, then “Check”."),
    doneTitle: () => tr("Richtig gehört", "Well heard"),
    doneText: ex => getTabDictationSolvedText(ex),
    playConfirmation(ex) {
      playTabDictationBeats(ex, ex.beats, { isShown: true });
    }
  },
  scaffold: {
    anchorText: ex => getTabDictationHint(ex),
    tipText: () => tr("Kleine Schritte bleiben oft auf der Saite, große wechseln meist auf eine andere.", "Small steps often stay on the string, big ones usually move to another."),
    ahaText: ex => getTabDictationSolvedText(ex)
  }
};

registerExerciseMode(TAB_DICTATION, {
  generate: generateTabDictationExercise,
  play: playTabDictationExercise,
  syncHeader: syncNotationExerciseHeader,
  render: renderTabDictationExercise,
  renderAnswer: renderTabDictationAnswer,
  evaluate: evaluateTabDictationAnswer,
  levelLabel: tabDictationLevelLabel,
  streakScope: (mode, settings) => `${mode}:${getExerciseModeCurrentLevel(mode, settings)}`,
  tutorialGroup: TAB_DICTATION,
  tutorialRecipe: TAB_DICTATION_TUTORIAL,
  refreshLabels: refreshTabDictationLabels
});
