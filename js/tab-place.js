// =====================================================
// GRIFFE SETZEN (tab-place): Ton oder Akkord lesen und selbst auf dem Griffbrett setzen
// Stufe 1 und 2 fragen Töne (Gitarre und Bass, sofort gewertet), Stufe 3 bis 5 Akkorde (nur Gitarre, gewertet über „Prüfen“).
// Eingabe und Saitenanimation in js/tab-input.js, Akkorde und Namen in js/tab-chords.js, Klang in js/tablature.js.
// Akkorde: erster Tipp setzt, zweiter macht ein X (Saite nicht gespielt), dritter leert. Fürs Werten ist ein X dasselbe wie eine unberührte Saite.
// Bei Akkorden zählt jeder spielbare Griff (checkTabPlaceGrip), nicht nur der aus der Bibliothek.
// =====================================================
"use strict";

const TAB_PLACE = "tab-place";
const TAB_PLACE_NOTE_NEXT_MS = 1900;    // Ringe zeigen, wo der Ton noch liegt
const TAB_PLACE_CHORD_NEXT_MS = 1900;
const TAB_PLACE_SKIPPED_MS = 2600;
const TAB_PLACE_NOTE_BPM = 60;
const TAB_PLACE_LOOP_GAP_MS = 650;

/** windows: erste Bünde der möglichen Ausschnitte, immer fünf Spalten breit */
const TAB_PLACE_LEVELS = Object.freeze({
  1: Object.freeze({ windows: Object.freeze([0]), naturals: true }),
  2: Object.freeze({ windows: Object.freeze([0, 5, 8]), isEvery: true }),
  3: Object.freeze({ windows: Object.freeze([0]), chords: TAB_CHORD_OPEN }),
  4: Object.freeze({ windows: Object.freeze([0]), chords: TAB_CHORD_SEVENTHS }),
  5: Object.freeze({ windows: Object.freeze([1, 3, 5]), chords: Object.freeze(getTabChordKeys(4)) })
});

function getTabPlaceConfig(level) {
  return TAB_PLACE_LEVELS[level] || TAB_PLACE_LEVELS[1];
}

function tabPlaceLevelLabel(level) {
  return {
    1: tr("Ein Ton", "One note"),
    2: tr("Alle Stellen", "Every spot"),
    3: tr("Offene Griffe", "Open chords"),
    4: tr("Septakkorde", "Seventh chords"),
    5: tr("Barré und Powerchords", "Barre and power chords")
  }[level] || "";
}

function tabPlaceLevelDesc(level) {
  return {
    1: tr("Stammtöne bis zum 4. Bund, eine Stelle genügt", "Natural notes up to fret 4, one spot is enough"),
    2: tr("Alle zwölf Töne, bis zum 12. Bund", "All twelve notes, up to fret 12"),
    3: tr("Acht Akkorde, jeder spielbare Griff zählt", "Eight chords, any playable shape counts"),
    4: tr("Acht offene Griffe mit Septime", "Eight open chords with a seventh"),
    5: tr("Verschiebbare Formen bis zum 9. Bund", "Movable shapes up to fret 9")
  }[level] || "";
}

// ---------- Töne ----------

function getTabPlaceNoteKeys(level) {
  const pcs = Array.from({ length: 12 }, (_, pc) => pc);
  return (getTabPlaceConfig(level).naturals ? pcs.filter(isWhiteMidi) : pcs).map(String);
}

/** Alle Stellen eines Tons im Ausschnitt: [{ s, f }] */
function getTabPlaceSpots(pc, from, instrument) {
  return TAB_INSTRUMENTS[instrument].strings.flatMap((open, s) => getTabInputFrets(from).filter(f => (open + f) % 12 === pc).map(f => ({ s, f })));
}

/** Kurzer Name auf einem Punkt. Töne ohne Zusammenhang heißen so, wie man sie auf der Gitarre meist nennt. */
function getTabPlacePcShortName(pc) {
  return formatFreeplayPitchClass(pc, [3, 8, 10].includes(pc));
}

// ---------- Akkorde ----------

/** Übliche Griffe eines Akkords samt Ausschnitt, in dem sie ganz zu sehen sind */
function listTabPlaceGrips(key, level) {
  const { windows } = getTabPlaceConfig(level);
  return getTabChordGrips(key, level === 5 ? 4 : 1).flatMap(frets => {
    const used = frets.filter(f => f >= 0);
    return windows.filter(from => used.every(f => f >= from && f < from + TAB_INPUT_COLUMNS)).map(from => ({ frets, from }));
  });
}

/**
 * Zählt der Griff? { kind: "ok" } oder das erste Problem:
 *   foreign = Töne, die nicht zum Akkord gehören (strings), missing = es fehlen Töne (intervals; bei Septakkorden darf die Quinte fehlen),
 *   bass = der tiefste Ton ist nicht der Grundton, fingers = mit vier Fingern nicht zu greifen
 */
function checkTabPlaceGrip(key, frets) {
  const { root, quality } = parseTabChord(key);
  const { intervals } = getFretboardQualityDef(quality);
  const intervalOf = s => (TAB_INSTRUMENTS.guitar.strings[s] + frets[s] - root) % 12;
  const played = getTabChordNotes(frets).map(({ s }) => s);
  const strings = played.filter(s => !intervals.includes((intervalOf(s) + 12) % 12));
  if (strings.length) return { kind: "foreign", strings };
  const sounding = played.map(s => (intervalOf(s) + 12) % 12);
  const missing = intervals.filter(interval => !(intervals.length > 3 && interval === 7) && !sounding.includes(interval));
  if (missing.length) return { kind: "missing", intervals: missing, strings: [] };
  if (sounding[0] !== 0) return { kind: "bass", strings: [] };
  return { kind: computeGuitarFingering(frets).playable ? "ok" : "fingers", strings: [] };
}

/** Welcher andere Akkord der Übung wurde gegriffen? Er kommt später zum Vergleich mit. */
function findTabPlaceOtherChord(ex) {
  const keys = ex.level === 5 ? getTabPlaceConfig(5).chords : [...TAB_CHORD_OPEN, ...TAB_CHORD_SEVENTHS];
  return keys.find(key => key !== ex.targetItem.key && checkTabPlaceGrip(key, ex.frets).kind === "ok") || null;
}

// ---------- Aufgaben ----------

/** Töne je Instrument, offene Griffe und verschiebbare Formen haben je ein eigenes Fehlergedächtnis */
function getTabPlaceReviewScope(level, instrument) {
  if (level < 3) return getTabReviewScope(TAB_PLACE, instrument);
  return level === 5 ? "tab-place:movable" : "tab-place:chord";
}

function buildTabPlaceExercise(level, key, { instrument = "guitar", from = 0, grip = null } = {}) {
  const isChord = level > 2;
  const ex = {
    type: TAB_PLACE, level, instrument, from, isChord, bars: [], targetItem: { key },
    reviewScope: getTabPlaceReviewScope(level, instrument), reviewKey: key,
    isSolved: false, isSkipped: false, hasMissed: false
  };
  if (isChord) Object.assign(ex, { grip, frets: grip.map(() => -1), mutes: grip.map(() => -1), wrongStrings: [] });
  else Object.assign(ex, { spots: getTabPlaceSpots(Number(key), from, instrument), found: [], wrongSpots: [] });
  refreshTabPlaceLabels(ex);
  return ex;
}

function refreshTabPlaceLabels(ex) {
  const { key } = ex.targetItem;
  Object.assign(ex.targetItem, ex.isChord
    ? { short: getTabChordSymbol(key), label: getTabChordSpokenName(key) }
    : { short: getTabReadPcName(Number(key)), label: getTabReadPcName(Number(key)) });
}

function generateTabPlaceExercise() {
  const level = Number(getExerciseModeCurrentLevel(TAB_PLACE)) || 1;
  const instrument = hasTabInstrumentChoice(TAB_PLACE, level) ? getTabInstrument() : "guitar";
  prefetchTabInstrumentStem(instrument);
  const scope = getTabPlaceReviewScope(level, instrument);
  const { chords, windows } = getTabPlaceConfig(level);
  const prev = state.currentExercise;
  const lastKey = prev?.type === TAB_PLACE && prev.reviewScope === scope ? prev.reviewKey : null;
  const keys = (chords || getTabPlaceNoteKeys(level)).filter(key => key !== lastKey);
  const key = pickTargetKeyWithSessionReview(scope, keys, lastKey);
  if (!chords) return buildTabPlaceExercise(level, key, { instrument, from: pickRandomTabChordItem(windows) });
  const { frets, from } = pickRandomTabChordItem(listTabPlaceGrips(key, level));
  return buildTabPlaceExercise(level, key, { from, grip: frets });
}

// ---------- Texte ----------

/** Ton im Griff: Akkordtöne buchstabengenau, fremde wie auf der Gitarre üblich */
function getTabPlaceToneName(ex, { s, f }) {
  const pc = (TAB_INSTRUMENTS[ex.instrument].strings[s] + f) % 12;
  if (!ex.isChord) return getTabPlacePcShortName(pc);
  const { root, quality } = parseTabChord(ex.targetItem.key);
  const interval = (pc - root + 12) % 12;
  return getFretboardQualityDef(quality).intervals.includes(interval) ? spellTabChordTone(ex.targetItem.key, interval) : getTabPlacePcShortName(pc);
}

function getTabPlaceWindowText(from) {
  return from === 0 ? tr("Leersaite bis Bund 4", "Open to fret 4") : tf("Bund {from}–{to}", "Frets {from}–{to}", { from, to: from + TAB_INPUT_COLUMNS - 1 });
}

/** Stufe 2 fragt nach allen Stellen. Auf dem Bass hat ein Ausschnitt für manche Töne nur eine, dann passt die Mehrzahl nicht. */
function hasTabPlaceSeveralSpots(ex) {
  return Boolean(getTabPlaceConfig(ex.level).isEvery) && ex.spots.length > 1;
}

function getTabPlaceQuestion(ex) {
  const { short } = ex.targetItem;
  if (ex.isChord) return [tf("Setze den Akkord {chord}", "Place the chord {chord}", { chord: short }), getTabPlaceHint(ex)];
  return hasTabPlaceSeveralSpots(ex)
    ? [tf("Setze alle {note}", "Find every {note}", { note: short }), getTabPlaceFoundText(ex)]
    : [tf("Setze ein {note}", "Find {note}", { note: short }), getTabPlaceHint(ex)];
}

function getTabPlaceFoundText(ex) {
  return tf("Gefunden: {n} von {total}", "Found: {n} of {total}", { n: ex.found.length, total: ex.spots.length });
}

/** Nennt nie eine Stelle */
function getTabPlaceHint(ex) {
  if (ex.isChord) return tr("Der tiefste Ton ist der Grundton.", "The lowest note is the root note.");
  if (!getTabPlaceConfig(ex.level).isEvery) return tr("Jede passende Stelle zählt.", "Any matching spot counts.");
  return hasTabPlaceSeveralSpots(ex)
    ? tr("Derselbe Ton liegt auf mehreren Saiten.", "The same note sits on several strings.")
    : tr("In diesem Ausschnitt gibt es nur eine Stelle.", "There is only one spot in this section.");
}

/** [groß, darunter]: was am gesetzten Griff nicht passt. Welche Stelle fehlt, bleibt offen. */
function explainTabPlaceGrip(ex, { kind, strings, intervals }) {
  const chord = ex.targetItem.short;
  const nameAt = s => isolateTabChordText(getTabPlaceToneName(ex, { s, f: ex.frets[s] }));
  if (kind === "foreign") {
    const hasRest = getTabChordNotes(ex.frets).length > strings.length;
    if (strings.length === 1) {
      return [tf("{note} gehört nicht zu {chord}", "{note} is not in {chord}", { note: nameAt(strings[0]), chord }),
        hasRest ? tr("Die anderen Töne passen.", "The other notes fit.") : getTabPlaceToneCountText(ex)];
    }
    return [tf("Das passt nicht zu {chord}", "That does not fit {chord}", { chord }),
      hasRest ? tr("Die markierten Töne gehören nicht dazu, die anderen schon.", "The marked notes don’t belong, the others do.") : getTabPlaceToneCountText(ex)];
  }
  if (kind === "missing") {
    const notes = isolateTabChordText(intervals.map(interval => spellTabChordTone(ex.targetItem.key, interval)).join(", "));
    return [tf("Es fehlt noch: {notes}", "Still missing: {notes}", { notes }), tr("Was schon sitzt, passt.", "What you have so far fits.")];
  }
  if (kind === "bass") {
    return [tf("Unten klingt {note}", "The lowest note is {note}", { note: nameAt(getTabChordBassString(ex.frets)) }),
      tr("Die Töne stimmen. Gesucht ist der Grundton als tiefster Ton.", "The notes are right. The root note should be the lowest.")];
  }
  return [tr("Kaum zu greifen", "Hard to play"), tr("Die Töne stimmen, aber vier Finger reichen dafür nicht.", "The notes are right, but four fingers are not enough.")];
}

function getTabPlaceToneCountText(ex) {
  return {
    2: tr("Ein Powerchord hat nur zwei verschiedene Töne.", "A power chord has only two different notes."),
    3: tr("Der Akkord hat drei verschiedene Töne.", "The chord has three different notes."),
    4: tr("Der Akkord hat vier verschiedene Töne.", "The chord has four different notes.")
  }[getTabChordTones(ex.targetItem.key).length];
}

function getTabPlaceSolvedText(ex) {
  if (ex.isChord) {
    const text = getTabChordSolvedText(ex.isSkipped ? { ...ex, frets: ex.grip } : ex);
    return listTabPlaceExtraNotes(ex).length ? `${text}. ${tr("Die Ringe passen auch dazu.", "The rings fit too.")}` : text;
  }
  if (ex.spots.length === 1) return tr("Hier ist das die einzige Stelle.", "It is the only spot here.");
  if (hasTabPlaceSeveralSpots(ex)) {
    return ex.isSkipped ? tr("Hier liegt der Ton überall.", "These are all the spots.") : tr("Alle Stellen gefunden.", "Every spot found.");
  }
  if (ex.isSkipped) return tr("Jede dieser Stellen wäre richtig.", "Any of these spots would be right.");
  return ex.spots.length === 2
    ? tr("Der Ring zeigt, wo der Ton noch liegt.", "The ring shows where else the note is.")
    : tr("Die Ringe zeigen, wo der Ton noch liegt.", "The rings show where else the note is.");
}

/** Saiten mit X und das Feld, auf dem es steht: [{ s, f }] */
function listTabPlaceMutes(ex) {
  return ex.isChord ? ex.mutes.flatMap((f, s) => (f < 0 ? [] : [{ s, f }])) : [];
}

/** Vorlesetext des Griffbretts: Ausschnitt, gesetzte Bünde und Saiten mit X, nie ein Tonname */
function describeTabPlaceBoard(ex) {
  const notes = ex.isChord && !ex.isSolved ? getTabChordNotes(ex.frets) : [];
  const names = getTabStringNames(ex.instrument);
  const mutes = ex.isSolved ? [] : listTabPlaceMutes(ex);
  return [
    `${tr("Griffbrett", "Fretboard")}, ${getTabPlaceWindowText(ex.from)}`,
    notes.length && tf("Gesetzt: {notes}", "Placed: {notes}", { notes: describeTab([{ notes }], names) }),
    mutes.length && tf("Nicht gespielt: {strings}", "Not played: {strings}", { strings: mutes.map(({ s }) => names[s]).join(", ") })
  ].filter(Boolean).join(". ");
}

// ---------- Anzeige ----------

/** Übrige Saiten des üblichen Griffs, wenn der eigene ein Teil davon ist */
function listTabPlaceExtraNotes(ex) {
  if (!ex.isSolved || ex.isSkipped || !ex.frets.every((f, s) => f < 0 || f === ex.grip[s])) return [];
  return getTabChordNotes(ex.grip).filter(({ s }) => ex.frets[s] < 0);
}

/** Vor der Wertung nur Bundzahlen, Tonnamen erst danach */
function getTabPlaceMarks(ex) {
  const marks = {};
  const add = (places, kind) => places.forEach(place => { marks[getTabInputKey(place)] = { kind, text: getTabPlaceToneName(ex, place) }; });
  if (ex.isSkipped) {
    add(ex.isChord ? getTabChordNotes(ex.grip) : ex.spots, "show");
  } else if (ex.isChord) {
    const placed = getTabChordNotes(ex.frets);
    add(placed.filter(({ s }) => !ex.wrongStrings.includes(s)), ex.isSolved ? "ok" : "set");
    add(placed.filter(({ s }) => ex.wrongStrings.includes(s)), "err");
    const extra = listTabPlaceExtraNotes(ex);
    // Wo nach der Lösung ein Ring liegt, macht das X Platz
    add(listTabPlaceMutes(ex).filter(({ s }) => !extra.some(note => note.s === s)), "mute");
    add(extra, "more");
  } else {
    if (ex.isSolved) add(ex.spots, "more");
    add(ex.wrongSpots.map(parseTabInputKey), "err");
    add(ex.found.map(parseTabInputKey), "ok");
  }
  return marks;
}

function getTabPlaceBoardView(ex) {
  const wanted = ex.isChord ? getTabChordNotes(ex.grip || []) : ex.hintSpots || ex.spots;
  const isGuided = ex.isTutorialDemo && !ex.isSolved;
  return {
    instrument: ex.instrument, from: ex.from, marks: getTabPlaceMarks(ex), label: describeTabPlaceBoard(ex),
    hints: isGuided ? wanted.map(getTabInputKey).filter(key => !isTabPlacePlaced(ex, parseTabInputKey(key))) : []
  };
}

function isTabPlacePlaced(ex, { s, f }) {
  return ex.isChord ? ex.frets[s] === f : ex.found.includes(getTabInputKey({ s, f }));
}

function renderTabPlaceAnswer({ ex, btnGrid }) {
  resetExerciseButtonsGridClasses(btnGrid);
  btnGrid.classList.add("tab-place-grid");
  const restoreFocus = rememberControlFocus(btnGrid, { fallback: ['[data-tab-cell][tabindex="0"]'] });
  const button = (name, className, label) => `<button type="button" class="${className}" data-tab-place="${name}">${escapeHtml(label)}</button>`;
  btnGrid.innerHTML = buildTabInputHTML(getTabPlaceBoardView(ex)) + (ex.isChord ? `<div class="tab-place-foot">
    ${button("clear", "btn-tool", tr("Leeren", "Clear"))}
    ${button("target", "btn-tool", tr("▶ Gesucht", "▶ Target"))}
    <button type="button" class="btn-primary-action" data-entry-check="1"></button>
  </div>` : "");
  connectTabInput(btnGrid.querySelector(".tab-input"), {
    onTap: (place, cell, event) => handleAnswer(getTabInputKey(place), cell, { inputEvent: event }),
    onClear: s => clearTabPlaceStrings(ex, [s])
  });
  btnGrid.querySelector('[data-tab-place="clear"]')?.addEventListener("click", () => clearTabPlaceStrings(ex));
  btnGrid.querySelector('[data-tab-place="target"]')?.addEventListener("click", () => playTabPlaceTarget(ex));
  const checkBtn = btnGrid.querySelector("[data-entry-check]");
  checkBtn?.addEventListener("click", event => handleAnswer("check", event.currentTarget, { inputEvent: event }));
  // Aus „Prüfen“ wird „Weiter“: Gehaltenes Enter spränge sonst gleich zur nächsten Aufgabe
  checkBtn?.addEventListener("keydown", event => { if (event.repeat && event.key === "Enter") event.preventDefault(); });
  syncTabPlaceFoot(ex);
  restoreFocus();
}

/** Knöpfe unter dem Griffbrett. Sie bleiben stehen, damit der Fokus nach „Prüfen“ nicht verloren geht. */
function syncTabPlaceFoot(ex) {
  const grid = document.getElementById("degreeButtonsGrid");
  const check = grid?.querySelector("[data-entry-check]");
  if (!ex.isChord || !check) return;
  const restoreFocus = rememberControlFocus(grid, { fallback: ['[data-tab-cell][tabindex="0"]'] });
  const isEmpty = ex.frets.every(f => f < 0);
  const clear = grid.querySelector('[data-tab-place="clear"]');
  clear.hidden = ex.isSolved;
  clear.disabled = isEmpty && !listTabPlaceMutes(ex).length;
  grid.querySelector('[data-tab-place="target"]').hidden = ex.isSolved || !ex.hasMissed;
  check.textContent = ex.isSolved ? tr("Weiter", "Next") : tr("Prüfen", "Check");
  check.disabled = ex.isTutorialDemo ? ex.isSolved || isEmpty : isEmpty && !ex.isSolved;
  restoreFocus();
}

/** Nach jedem Tipp: Markierungen und Knöpfe, ohne das Griffbrett neu aufzubauen */
function refreshTabPlaceView(ex) {
  syncTabInput(document.querySelector("#degreeButtonsGrid .tab-input"), getTabPlaceBoardView(ex));
  syncTabPlaceFoot(ex);
  queueFitExerciseLayout(false);
}

function setTabPlaceStage(ex, stage) {
  ex.stage = stage;
  if (ex.isTutorialDemo || !document.getElementById("centralStageCard")) return;
  resetCentralStage();
}

/** Bühne im Ruhezustand oder mit der letzten Rückmeldung (aus resetCentralStage). Ein Stopp löscht die Erklärung nicht. */
function renderTabPlaceStage(ex) {
  const { mode, mascot, texts } = ex.stage || {};
  if (mode) {
    setCentralStageMode(mode);
    updateStageMascot(mascot);
  }
  const [sub, main, desc] = texts ? texts() : [tr("TABULATUR", "TABLATURE"), ...getTabPlaceQuestion(ex)];
  document.getElementById("stageSubtext").textContent = sub;
  document.getElementById("stageMainText").textContent = main;
  document.getElementById("stageFunctionText").textContent = desc;
  renderStageStreakUI();
  if (!mode) syncExerciseTutorialStageUI(ex);
}

function renderTabPlaceExercise({ ex }) {
  document.getElementById("moduleTitleText").textContent = tr("Griffe setzen", "Find the frets");
  document.getElementById("targetBarBadge").textContent = tf("Stufe {lvl} • {lbl}", "Level {lvl} • {lbl}", { lvl: ex.level, lbl: getTabPlaceWindowText(ex.from) });
  document.getElementById("inputPromptText").textContent = tr("Saite und Bund antippen:", "Tap a string and fret:");
  document.getElementById("barsGrid").innerHTML = "";
  document.getElementById("tonicRefRow")?.classList.add("hidden");
  prefetchTabInstrumentStem(ex.instrument);
}

// ---------- Klang ----------

function silenceTabPlace() {
  if (state.isPlaying) stopPlayback({ preserveStage: true });
}

/** Ein Tipp klingt wie am Instrument */
function soundTabPlaceTap(ex, place) {
  silenceTabPlace();
  pluckTabInput(place);
  playTab([{ notes: [place] }], { instrument: ex.instrument, bpm: TAB_PLACE_NOTE_BPM });
}

/** isShown: Die Saiten schwingen mit. Beim gesuchten Klang nicht, das verriete die Stellen. Rückgabe: Dauer in ms */
function playTabPlaceBeats(ex, beats, { isShown = false, canLoop = false } = {}) {
  state.isPlaying = true;
  updatePlayButtonUI(true);
  const durationMs = playTab(beats, {
    instrument: ex.instrument, bpm: TAB_CHORDS_BPM, letRing: true,
    onBeat: index => { if (isShown) beats[index]?.notes.forEach(place => pluckTabInput(place)); }
  });
  const playbackId = audioEngine.playbackId;
  const isLooping = () => canLoop && state.settings.loop && !ex.isSolved && !isExerciseTutorialActive() && state.currentExercise === ex;
  const end = () => {
    if (audioEngine.playbackId !== playbackId) return;
    state.isPlaying = false;
    updatePlayButtonUI(false);
  };
  audioEngine.registerTimer(() => {
    if (!isLooping()) end();
    else audioEngine.registerTimer(() => { if (isLooping()) playSequence(); else end(); }, TAB_PLACE_LOOP_GAP_MS);
  }, durationMs);
  return durationMs;
}

/** Der genannte Ton, immer in derselben Oktave (c bis h, Bass eine tiefer). So verrät die Höhe keine Stelle. */
function buildTabPlaceToneBeats(ex) {
  const s = 1;
  const open = TAB_INSTRUMENTS[ex.instrument].strings[s];
  return [{ notes: [{ s, f: 3 + (Number(ex.targetItem.key) - (open + 3) % 12 + 12) % 12 }], dur: 18 }];
}

function getTabPlaceMainLabel(ex) {
  return ex.isChord ? tr("▶ Griff anhören", "▶ Hear shape") : tr("▶ Ton anhören", "▶ Hear Note");
}

/** Hauptknopf: der genannte Ton oder der eigene Griff, nie der gesuchte. Nach der Lösung bleibt die Aufgabe dann stehen. */
function playTabPlaceExercise({ ex }) {
  if (ex.isSolved) holdTabExercise(ex);
  if (!ex.isChord) {
    playTabPlaceBeats(ex, buildTabPlaceToneBeats(ex), { canLoop: true });
    return;
  }
  const frets = ex.isSkipped ? ex.grip : ex.frets;
  if (frets.some(f => f >= 0)) {
    playTabPlaceBeats(ex, buildTabChordStrum(frets), { isShown: true, canLoop: true });
    return;
  }
  state.isPlaying = false;
  updatePlayButtonUI(false);
  const hint = () => tr("Tippe zuerst auf Saiten und Bünde.", "Tap strings and frets first.");
  setTabPlaceStage(ex, { texts: () => [tr("TABULATUR", "TABLATURE"), getTabPlaceQuestion(ex)[0], hint()] });
  announceForScreenReader(hint());
}

/** „Gesucht“ nach einem Fehler: nur der Klang */
function playTabPlaceTarget(ex) {
  if (ex.hasMissed && !ex.isSolved) playTabPlaceBeats(ex, buildTabChordStrum(ex.grip));
}

// ---------- Antwort ----------

function solveTabPlace(ex, stage) {
  ex.isSolved = true;
  ex.solvedAt = Date.now();
  state.exerciseSolved = true;
  refreshTabPlaceView(ex);
  setTabPlaceStage(ex, stage);
}

function completeTabPlaceDemo(ex) {
  ex.isSolved = true;
  refreshTabPlaceView(ex);
  completeGuidedTileAct(ex, getTutorialRecipe(getTutorialGroupId(ex)), null);
}

/** Richtig gelöst: zählen, feiern, bei Akkorden den eigenen Griff einmal spielen und weiter */
function finishTabPlace(ex, { inputPoint } = {}, btn = null) {
  noteSessionReviewAnswer(ex, true);
  solveTabPlace(ex, { mode: "stage-playing", mascot: "happy", texts: () => [tr("RICHTIG!", "CORRECT!"), ex.targetItem.short, getTabPlaceSolvedText(ex)] });
  const streak = recordExerciseStreakSuccess(ex);
  renderStageStreakUI();
  announceStageFeedback();
  triggerCelebrationFeedback(btn, { isMilestone: streak.isMilestone, inputPoint });
  onExerciseSolvedForScaffold(ex, true);
  // Wird die Stufe gerade sicher, klingt deren Musik statt des Griffs
  const music = prepareSuccessEcho(ex, streak.count);
  let waitMs = ex.isChord ? TAB_PLACE_CHORD_NEXT_MS : TAB_PLACE_NOTE_NEXT_MS;
  if (music) waitMs = Math.max(waitMs, playSuccessEcho(ex, music, () => advanceTabExercise(ex)));
  else if (ex.isChord) waitMs = Math.max(waitMs, replayTabPlaceGrip(ex, ex.frets));
  scheduleTabExerciseAdvance(ex, waitMs);
}

function replayTabPlaceGrip(ex, frets) {
  const isAudible = shouldPlayCorrectAnswerAudio() && !state.master.muted && state.master.volume > 0;
  return isAudible ? playTabPlaceBeats(ex, buildTabChordStrum(frets), { isShown: true }) + TAB_CHORDS_NEXT_TAIL_MS : 0;
}

function missTabPlace(ex, chosenKey, texts) {
  ex.hasMissed = true;
  if (!ex.isTutorialDemo) {
    noteSessionReviewAnswer(ex, false, chosenKey);
    recordExerciseWrongAnswer(ex);
  }
  refreshTabPlaceView(ex);
  setTabPlaceStage(ex, { mode: "stage-wrong", mascot: "thinking", texts: () => [tr("NOCH NICHT GANZ", "NOT QUITE"), ...texts()] });
  if (ex.isTutorialDemo) announceForScreenReader(texts().join(". "));
  else announceStageFeedback();
}

/** Stufe 1 und 2: jeder Tipp zählt sofort */
function answerTabPlaceNote(ex, place, btn, options) {
  const spot = getTabInputKey(place);
  const pc = (TAB_INSTRUMENTS[ex.instrument].strings[place.s] + place.f) % 12;
  const isRight = String(pc) === ex.targetItem.key;
  const isKnown = isTabPlacePlaced(ex, place) || ex.wrongSpots.includes(spot);
  if (!isKnown) (isRight ? ex.found : ex.wrongSpots).push(spot);
  // Erst der Punkt, dann der Klang, sonst federt er nicht mit
  refreshTabPlaceView(ex);
  soundTabPlaceTap(ex, place);
  if (isKnown) return;
  if (!isRight) {
    missTabPlace(ex, getTabPlaceNoteKeys(ex.level).includes(String(pc)) ? String(pc) : null, () => [
      tf("Das ist {note}", "That is {note}", { note: getTabReadPcName(pc) }),
      tf("Gesucht ist {note}. Jeder Bund ist ein Halbton.", "Look for {note}. Each fret is a semitone.", { note: ex.targetItem.short })
    ]);
  } else if (getTabPlaceConfig(ex.level).isEvery && ex.found.length < ex.spots.length) {
    setTabPlaceStage(ex, null);
    announceForScreenReader(getTabPlaceFoundText(ex));
  } else if (ex.isTutorialDemo) {
    completeTabPlaceDemo(ex);
  } else {
    finishTabPlace(ex, options, btn);
  }
}

/** Der Griff ist geändert: Was noch markiert ist, bleibt falsch. Ohne Markierung steht wieder die Frage da. */
function updateTabPlaceGrip(ex) {
  ex.wrongStrings = ex.wrongStrings.filter(s => ex.frets[s] >= 0 && ex.wrongFrets[s] === ex.frets[s]);
  refreshTabPlaceView(ex);
  if (ex.stage && !ex.wrongStrings.length) setTabPlaceStage(ex, null);
}

/** Stufe 3 bis 5: Ton, X, leer. Ein anderer Bund auf derselben Saite setzt dort neu. */
function cycleTabPlaceNote(ex, place) {
  const { s, f } = place;
  const isMuting = ex.frets[s] === f;
  const isClearing = ex.mutes[s] === f;
  ex.frets[s] = isMuting || isClearing ? -1 : f;
  ex.mutes[s] = isMuting ? f : -1;
  updateTabPlaceGrip(ex);
  if (isClearing) return;
  if (!isMuting) {
    soundTabPlaceTap(ex, place);
    return;
  }
  silenceTabPlace();
  dampTabInput();
  // Ein X klingt nicht, ohne Ansage bliebe es ohne Bild unbemerkt
  announceForScreenReader(getTabInputCellLabel(place, ex.instrument, { kind: "mute" }));
}

/** „Leeren“ und Entf */
function clearTabPlaceStrings(ex, strings = null) {
  if (state.currentExercise !== ex || !ex.isChord || ex.isSolved || isExerciseTutorialRunning()) return;
  silenceTabPlace();
  const clear = values => values.map((f, s) => (!strings || strings.includes(s) ? -1 : f));
  ex.frets = clear(ex.frets);
  ex.mutes = clear(ex.mutes);
  updateTabPlaceGrip(ex);
}

function checkTabPlaceChord(ex, btn, options) {
  if (ex.frets.every(f => f < 0)) return;
  silenceTabPlace();
  const result = checkTabPlaceGrip(ex.targetItem.key, ex.frets);
  ex.wrongStrings = result.strings;
  if (result.kind !== "ok") {
    ex.wrongFrets = [...ex.frets];
    const texts = explainTabPlaceGrip(ex, result);
    missTabPlace(ex, findTabPlaceOtherChord(ex), () => texts);
  } else if (ex.isTutorialDemo) {
    completeTabPlaceDemo(ex);
  } else {
    finishTabPlace(ex, options, btn);
  }
}

/** key: „Saite-Bund“ vom Griffbrett oder „check“ vom Knopf */
function evaluateTabPlaceAnswer(ex, key, btn, options = {}) {
  if (isExerciseTutorialRunning()) return;
  if (key === "check") {
    if (!ex.isSolved) checkTabPlaceChord(ex, btn, options);
    else if (!ex.isTutorialDemo && Date.now() - ex.solvedAt > TAB_CHORDS_TAP_GUARD_MS && !skipSuccessEcho()) advanceTabExercise(ex);
    return;
  }
  const place = parseTabInputKey(key);
  if (ex.isSolved) {
    // Nach der Lösung darf man die Ringe ausprobieren, die Aufgabe bleibt dann stehen
    if (!ex.isTutorialDemo) holdTabExercise(ex);
    soundTabPlaceTap(ex, place);
    return;
  }
  if (ex.isChord) cycleTabPlaceNote(ex, place);
  else answerTabPlaceNote(ex, place, btn, options);
}

/** „Weiter“: Eine offene Aufgabe wird erst aufgelöst, der zweite Tipp geht sofort weiter. */
function skipTabPlace() {
  const ex = state.currentExercise;
  if (!ex || ex.type !== TAB_PLACE) return;
  if (ex.isSolved) {
    advanceTabExercise(ex);
    return;
  }
  stopPlayback({ preserveStage: true });
  notePracticeMixSkipped(ex);
  noteSessionReviewAnswer(ex, false);
  resetExerciseStreakOnAttempt(ex);
  ex.isSkipped = true;
  solveTabPlace(ex, {
    mode: "stage-target", mascot: "idle",
    texts: () => [tr("ÜBERSPRUNGEN • DAS WAR:", "SKIPPED • THAT WAS:"), ex.targetItem.short, getTabPlaceSolvedText(ex)]
  });
  announceStageFeedback();
  scheduleTabExerciseAdvance(ex, Math.max(TAB_PLACE_SKIPPED_MS, ex.isChord ? replayTabPlaceGrip(ex, ex.grip) : 0));
}

// ---------- Einführung ----------

/** Kleines Griffbrett als Bild. dots: [{ s, f, text, tone }], Bund 0 bis 4, hohe Saite oben */
function buildTabPlaceDemoSVG(dots, instrument = getTabInstrument()) {
  const names = getTabStringNames(instrument);
  const gap = names.length === 4 ? 20 : 17;
  const [left, top, column] = [44, 14, 46];
  const width = left + 5 * column + 8;
  const height = top + (names.length - 1) * gap + 34;
  const y = s => top + (names.length - 1 - s) * gap;
  const x = f => left + (f + 0.5) * column;
  const wires = names.map((name, s) => `<line x1="${left}" y1="${y(s)}" x2="${width - 6}" y2="${y(s)}" stroke="var(--raccoon-mid)" stroke-width="${getTabInputStringConfig(instrument, s).width * 0.7}"/>
    <text x="${left - 14}" y="${y(s) + 4}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text-muted)">${escapeHtml(name)}</text>`).join("");
  const frets = [1, 2, 3, 4, 5].map(f => `<line x1="${left + f * column}" y1="${top - 8}" x2="${left + f * column}" y2="${y(0) + 8}" stroke="var(--raccoon-mid)" stroke-width="${f === 1 ? 4.5 : 1.6}"/>`).join("");
  const numbers = getTabInputFrets(0).map(f => `<text x="${x(f)}" y="${height - 5}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-muted)">${f}</text>`).join("");
  const marks = dots.map(({ s, f, text, tone = "sage" }) => `<circle cx="${x(f)}" cy="${y(s)}" r="10.5" fill="var(--${tone}-soft)" stroke="var(--${tone}-strong)" stroke-width="2"/>
    <text x="${x(f)}" y="${y(s) + 4.3}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--raccoon-dark)">${escapeHtml(String(text ?? f))}</text>`).join("");
  return `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" direction="ltr" aria-hidden="true" style="max-width:100%;height:auto">${wires}${frets}${marks}${numbers}</svg>`;
}

const TAB_PLACE_NOTE_DEMO = Object.freeze({ low: Object.freeze({ s: 0, f: 3 }), open: Object.freeze({ s: 3, f: 0 }) });
const TAB_PLACE_CHORD_DEMO = Object.freeze({ root: Object.freeze([-1, 3, 2, 0, 1, 0]), low: Object.freeze([0, 3, 2, 0, 1, 0]) });

const TAB_PLACE_GUIDED = {
  mode: "entry",
  skipListenAudio: true,
  listenTitle: ex => getTabPlaceQuestion(ex)[0],
  listenText: ex => (ex.isChord
    ? tr("Du setzt den ganzen Griff und tippst dann auf „Prüfen“. Vorher wird nichts gewertet.", "You place the whole shape and then tap “Check”. Nothing counts before that.")
    : tr("Jeder Tipp klingt und zählt sofort.", "Every tap sounds and counts right away.")),
  actTitle: ex => getTabPlaceQuestion(ex)[0],
  actText: (_, ex) => (ex.isChord
    ? tr("Tippe auf alle markierten Felder und dann auf „Prüfen“.", "Tap all the marked spots, then “Check”.")
    : tr("Tippe auf jedes markierte Feld.", "Tap each marked spot.")),
  doneTitle: () => tr("Richtig gesetzt", "Placed correctly"),
  doneText: ex => getTabPlaceSolvedText(ex),
  playConfirmation(ex) {
    if (ex.isChord) playTabPlaceBeats(ex, buildTabChordStrum(ex.frets), { isShown: true });
  }
};

const TAB_PLACE_SCAFFOLD = {
  anchorText: ex => getTabPlaceHint(ex),
  tipText: ex => (ex.isChord
    ? tr("Suche zuerst den Grundton auf einer tiefen Saite.", "Find the root note on a low string first.")
    : tr("Starte bei der leeren Saite und zähle in Halbtönen.", "Start from the open string and count in semitones.")),
  ahaText: ex => `${ex.targetItem.short} · ${getTabPlaceSolvedText(ex)}`
};

const TAB_PLACE_TUTORIAL = {
  groupId: TAB_PLACE,
  title: () => tr("Griffe setzen", "Find the frets"),
  lens: {
    ideaTitle: () => tr("Ein Griffbrett wie der Tab", "A fretboard that matches the tab"),
    ideaText: () => tr("Die hohe Saite liegt oben, die tiefe unten, genau wie im Tab. Links stehen die leeren Saiten, darunter die Nummern der Bünde.",
      "The high string is at the top and the low one at the bottom, just like in a tab. Open strings are on the left, fret numbers along the bottom."),
    ideaMascotNote: () => tr("Eine Zahl im Punkt ist der Bund, wie im Tab.", "The number in a dot is the fret, as in a tab."),
    ideaSvg: () => buildTabPlaceDemoSVG(Object.values(TAB_PLACE_NOTE_DEMO)),
    contrastTitle: () => tr("Gleicher Ton, andere Stelle", "Same note, different spot"),
    contrastHint: () => tr("Tippe beide an und vergleiche.", "Tap both and compare."),
    contrastDoneHint: () => tr("Beide heißen G. Der zweite klingt eine Oktave höher.", "Both are called G. The second one sounds an octave higher."),
    contrastSvg: activeId => buildTabPlaceDemoSVG(Object.entries(TAB_PLACE_NOTE_DEMO).map(([id, place]) => ({ ...place, text: "G", tone: id === activeId ? "peach" : "sage" }))),
    contrastOptions: () => Object.entries(TAB_PLACE_NOTE_DEMO).map(([id, place]) => ({
      id, tone: id === "low" ? "sage" : "peach", title: "G", sub: getTabReadPlaceName(place, getTabInstrument()),
      play: () => playTab([{ notes: [place] }], { instrument: getTabInstrument(), bpm: TAB_PLACE_NOTE_BPM })
    })),
    trickTitle: () => tr("So findest du Töne schneller", "How to find notes faster"),
    tricks: () => [
      tr("Eine leere Saite klingt so, wie sie heißt.", "An open string sounds the note it is named after."),
      tr("Jeder Bund ist ein Halbton. Zwischen E und F sowie H und C liegt nur einer.", "Each fret is a semitone. There is only one between E and F, and between B and C."),
      tr("Merke dir auf jeder Saite einen Ton und zähle von dort.", "Remember one note on each string and count from there.")
    ],
    startCta: () => tr("▶ 1× gemeinsam üben", "▶ Practice 1× together")
  },
  buildCuratedExample(baseEx) {
    const level = baseEx?.level === 2 ? 2 : 1;
    const instrument = baseEx?.instrument || getTabInstrument();
    const ex = buildTabPlaceExercise(level, level === 2 ? "9" : "7", { instrument });
    // In Stufe 1 genügt eine Stelle, also leuchtet nur eine. Die übrigen zählen und erscheinen danach als Ringe
    return { ...ex, isTutorialDemo: true, hintSpots: level === 1 ? [TAB_PLACE_NOTE_DEMO.low] : ex.spots };
  },
  guided: TAB_PLACE_GUIDED,
  scaffold: TAB_PLACE_SCAFFOLD
};

const TAB_PLACE_CHORDS_TUTORIAL = {
  groupId: "tab-place-chords",
  title: () => tr("Griffe setzen", "Find the frets"),
  lens: {
    ideaTitle: () => tr("Dein Griff zählt", "Your shape counts"),
    ideaText: () => tr("Setze die Töne des Akkords, wo du magst. Es muss nicht der bekannteste Griff sein, nur spielbar mit vier Fingern.",
      "Place the notes of the chord wherever you like. It doesn’t have to be the best-known shape, just playable with four fingers."),
    ideaMascotNote: () => tr("Saiten, die du nicht antippst, bleiben stumm.", "Strings you don’t tap stay silent."),
    ideaSvg: () => buildTabPlaceDemoSVG(getTabChordNotes(TAB_PLACE_CHORD_DEMO.root), "guitar"),
    contrastTitle: () => tr("Der tiefste Ton zählt mit", "The lowest note matters"),
    contrastHint: () => tr("Tippe beide an und höre auf den tiefsten Ton.", "Tap both and listen to the lowest note."),
    contrastDoneHint: () => tr("Beide haben die Töne von C. Hier zählt der Griff mit C ganz unten.", "Both have the notes of C. Here, the shape with C at the bottom counts."),
    contrastSvg: activeId => buildTabPlaceDemoSVG(getTabChordNotes(TAB_PLACE_CHORD_DEMO[activeId] || TAB_PLACE_CHORD_DEMO.root)
      .map((note, i) => ({ ...note, tone: i === 0 ? "peach" : "sage" })), "guitar"),
    contrastOptions: () => Object.entries(TAB_PLACE_CHORD_DEMO).map(([id, frets]) => ({
      id, tone: id === "root" ? "sage" : "peach",
      title: id === "root" ? tr("C ganz unten", "C at the bottom") : tr("E ganz unten", "E at the bottom"),
      sub: getTabReadPlaceName(getTabChordNotes(frets)[0]),
      play: () => playTab(buildTabChordStrum(frets), { bpm: TAB_CHORDS_BPM, letRing: true })
    })),
    trickTitle: () => tr("So baust du den Griff auf", "How to build the shape"),
    tricks: () => [
      tr("Setze zuerst den Grundton auf eine tiefe Saite.", "Place the root note on a low string first."),
      tr("Drei Saiten genügen oft schon.", "Three strings are often enough."),
      tr("Zweiter Tipp: X, die Saite bleibt stumm. Dritter Tipp: wieder leer. Ein anderer Bund verschiebt den Finger.",
        "Second tap: X, the string stays silent. Third tap: empty again. Another fret moves the finger.")
    ],
    startCta: () => tr("▶ 1× gemeinsam üben", "▶ Practice 1× together")
  },
  buildCuratedExample(baseEx) {
    const level = Math.max(3, baseEx?.level || 3);
    const [key, from] = { 3: ["4:min", 0], 4: ["9:7", 0], 5: ["9:5", 5] }[level];
    const { frets } = listTabPlaceGrips(key, level).find(grip => grip.from === from);
    // Vier Saiten reichen zum Zeigen
    return { ...buildTabPlaceExercise(level, key, { from, grip: frets.map((f, s) => (s < getTabChordBassString(frets) + 4 ? f : -1)) }), isTutorialDemo: true };
  },
  guided: TAB_PLACE_GUIDED,
  scaffold: TAB_PLACE_SCAFFOLD
};

registerExerciseMode(TAB_PLACE, {
  generate: generateTabPlaceExercise,
  play: playTabPlaceExercise,
  syncHeader: syncNotationExerciseHeader,
  render: renderTabPlaceExercise,
  renderAnswer: renderTabPlaceAnswer,
  evaluate: evaluateTabPlaceAnswer,
  levelLabel: tabPlaceLevelLabel,
  streakScope: (mode, settings) => `${mode}:${getExerciseModeCurrentLevel(mode, settings)}`,
  tutorialGroup: ex => (ex.isChord ? TAB_PLACE_CHORDS_TUTORIAL.groupId : TAB_PLACE),
  tutorialRecipe: [TAB_PLACE_TUTORIAL, TAB_PLACE_CHORDS_TUTORIAL],
  refreshLabels: refreshTabPlaceLabels
});
