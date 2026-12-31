// =====================================================
// AKKORDE IM TAB (tab-chords): einen Griff als Tab sehen und den Akkord wählen
// Griffe der Stufen 1 bis 3 aus FB_CANONICAL_STANDARD_SHAPES (js/fretboard.js), Stufe 4 aus verschiebbaren Formen. Wo es
// einen Barrégriff auch in der Bibliothek gibt, sind beide gleich (geprüft in der Suite tab-chords).
// Tab-Bild und Klang in js/tablature.js. Die Aufgabe beginnt still, der Griff klingt auf Tipp und nach der Antwort.
// =====================================================
"use strict";

const TAB_CHORDS = "tab-chords";
const TAB_CHORDS_CHOICES = 8;
const TAB_CHORDS_NEXT_SILENT_MS = 1400;  // Akkordname und Töne sollen lesbar sein
const TAB_CHORDS_NEXT_TAIL_MS = 250;
const TAB_CHORDS_SKIPPED_MS = 2000;
const TAB_CHORDS_TAP_GUARD_MS = 250;     // Doppeltipp auf die richtige Antwort überspringt nichts
const TAB_CHORDS_BPM = 84;
const TAB_CHORDS_MAX_BARRE_FRET = 8;

/** Akkorde als „Grundton:Typ“ (Typ-IDs aus FB_CHORD_QUALITIES), Reihenfolge wie auf den Kacheln */
const TAB_CHORD_OPEN = Object.freeze(["0:maj", "2:maj", "4:maj", "7:maj", "9:maj", "9:min", "2:min", "4:min"]);
const TAB_CHORD_SEVENTHS = Object.freeze(["9:7", "11:7", "0:7", "2:7", "4:7", "7:7", "9:m7", "4:m7"]);
const TAB_CHORD_BARRE_ROOTS = Object.freeze([0, 2, 4, 5, 6, 7, 9, 10, 11]);
const TAB_CHORD_POWER = Object.freeze([0, 2, 4, 5, 7, 9, 10, 11].map(root => `${root}:5`));

/** Sonst gilt der erste Griff der Bibliothek. Em7 als 020000: ein Fingerbreit neben E7 und in jedem Zupfmuster vollständig. */
const TAB_CHORD_SHAPE_INDEX = Object.freeze({ "4:m7": 1 });

/** Zupfmuster in Achteln: „b“ = Basssaite des Griffs, Zahlen = Saiten (0 = tiefste). Benutzt wird nur, was alle Töne enthält. */
const TAB_CHORD_PICKS = Object.freeze([
  ["b", 3, 4, 5, 4, 3], ["b", 2, 3, 4, 5, 4], ["b", 4, 3, 5, 3, 4],
  ["b", 2, 4, 3, 5, 3], ["b", 2, 3, 4, 3, 2], ["b", 3, 2, 4, 3, 5]
]);

let tabChordsKeysBound = false;

function tabChordsLevelLabel(level) {
  return {
    1: tr("Offene Griffe", "Open chords"),
    2: tr("Septakkorde", "Seventh chords"),
    3: tr("Zerlegt", "Broken chords"),
    4: tr("Barré und Powerchords", "Barre and power chords")
  }[level] || "";
}

function tabChordsLevelDesc(level) {
  return {
    1: tr("Acht Griffe, zusammen und nacheinander", "Eight chords, together and one note at a time"),
    2: tr("Acht offene Griffe mit Septime", "Eight open chords with a seventh"),
    3: tr("Griffe aus Stufe 1 und 2 als Zupfmuster", "Chords from levels 1 and 2 as picking patterns"),
    4: tr("Verschiebbare Formen bis zum 8. Bund", "Movable shapes up to fret 8")
  }[level] || "";
}

// ---------- Akkorde und Griffe ----------

function parseTabChord(key) {
  const [root, quality] = key.split(":");
  return { root: Number(root), quality };
}

function getTabChordTones(key) {
  const { root, quality } = parseTabChord(key);
  return getFretboardQualityDef(quality).intervals.map(interval => (root + interval) % 12);
}

function getTabChordGripPcs(frets) {
  return [...new Set(frets.flatMap((f, s) => (f < 0 ? [] : [(TAB_INSTRUMENTS.guitar.strings[s] + f) % 12])))];
}

function getTabChordBassString(frets) {
  return frets.findIndex(f => f >= 0);
}

function getTabChordLibraryShapes(key) {
  const { root, quality } = parseTabChord(key);
  return FB_CANONICAL_STANDARD_SHAPES[`${root}:${quality}:${root}`] || [];
}

/** Offener Griff der Stufen 1 bis 3 */
function getTabChordOpenGrip(key) {
  return getTabChordLibraryShapes(key)[TAB_CHORD_SHAPE_INDEX[key] || 0];
}

/** Verschiebbarer Griff mit dem Grundton auf Saite 0 (E-Form) oder 1 (A-Form) */
function buildTabChordMovableGrip(key, rootString) {
  const { root, quality } = parseTabChord(key);
  const fret = ((root - TAB_INSTRUMENTS.guitar.strings[rootString] % 12 + 12) % 12) || 12;
  const forms = {
    maj: [[0, 2, 2, 1, 0, 0], [-1, 0, 2, 2, 2, 0]],
    min: [[0, 2, 2, 0, 0, 0], [-1, 0, 2, 2, 1, 0]],
    5: [[0, 2, 2, -1, -1, -1], [-1, 0, 2, 2, -1, -1]]
  };
  return forms[quality][rootString].map(offset => (offset < 0 ? -1 : fret + offset));
}

/** Alle Griffe eines Akkords in einer Stufe, in Stufe 4 je einer mit Grundton auf der E- und der A-Saite */
function getTabChordGrips(key, level) {
  if (level < 4) return [getTabChordOpenGrip(key)];
  return [0, 1].map(s => buildTabChordMovableGrip(key, s)).filter(frets => Math.min(...frets.filter(f => f >= 0)) <= TAB_CHORDS_MAX_BARRE_FRET);
}

function getTabChordKeys(level) {
  if (level === 1) return [...TAB_CHORD_OPEN];
  if (level === 2) return [...TAB_CHORD_SEVENTHS];
  if (level === 3) return [...TAB_CHORD_OPEN, ...TAB_CHORD_SEVENTHS];
  return [...["maj", "min"].flatMap(quality => TAB_CHORD_BARRE_ROOTS.map(root => `${root}:${quality}`)), ...TAB_CHORD_POWER];
}

/** Zupfmuster eines Griffs: jede Saite klingt, der Bass nur am Anfang, und kein Ton des Griffs fehlt */
function listTabChordPicks(frets) {
  const bass = getTabChordBassString(frets);
  const pcs = getTabChordGripPcs(frets);
  return TAB_CHORD_PICKS.map(pick => pick.map(s => (s === "b" ? bass : s))).filter(strings =>
    strings.every((s, i) => frets[s] >= 0 && (i === 0 || s !== bass))
    && getTabChordGripPcs(frets.map((f, s) => (strings.includes(s) ? f : -1))).length === pcs.length);
}

// ---------- Aufgaben ----------

/** Nie zusammen zur Wahl: Stecken alle Töne des einen im anderen, wären beide Antworten vertretbar (Am und Am7, C und Am7) */
function isTabChordConflict(a, b) {
  const isInside = (x, y) => getTabChordTones(x).every(pc => getTabChordTones(y).includes(pc));
  return isInside(a, b) || isInside(b, a);
}

/** Wie leicht man zwei Griffe verwechselt: gleiche Zahlen, auch auf Nachbarsaiten */
function getTabChordSimilarity(a, b) {
  return Math.max(...[-2, -1, 0, 1, 2].map(shift => a.reduce((sum, f, s) => {
    const other = b[s + shift] ?? -1;
    if (f >= 0 && f === other) return sum + (f > 0 ? 1 : 0.5);
    return f > 0 || other > 0 ? sum - 0.5 : sum;
  }, 0)));
}

function pickTabChordBrokenChoices(target) {
  const grip = getTabChordOpenGrip(target);
  const all = getTabChordKeys(3);
  const others = shuffleNotationArray(all.filter(key => key !== target));
  const alike = [...others].sort((a, b) => getTabChordSimilarity(grip, getTabChordOpenGrip(b)) - getTabChordSimilarity(grip, getTabChordOpenGrip(a))).slice(0, 4);
  const picked = [target];
  [...alike, ...others].forEach(key => {
    if (picked.length < TAB_CHORDS_CHOICES && !picked.includes(key) && !picked.some(other => isTabChordConflict(key, other))) picked.push(key);
  });
  return all.filter(key => picked.includes(key));
}

/** Vier Grundtöne in Dur und Moll: derselbe Bund auf der anderen Saite, dazu Nachbarbünde */
function pickTabChordBarreChoices(target, frets) {
  const { root } = parseTabChord(target);
  const rootString = getTabChordBassString(frets);
  const base = TAB_INSTRUMENTS.guitar.strings;
  const twin = (base[1 - rootString] + frets[rootString]) % 12;
  const distance = pc => Math.min((pc - root + 12) % 12, (root - pc + 12) % 12);
  const others = shuffleNotationArray(TAB_CHORD_BARRE_ROOTS.filter(pc => pc !== root && pc !== twin)).sort((a, b) => distance(a) - distance(b));
  const near = shuffleNotationArray(others.slice(0, 4));
  const roots = [root, ...(TAB_CHORD_BARRE_ROOTS.includes(twin) ? [twin] : []), ...near].slice(0, TAB_CHORDS_CHOICES / 2);
  return getTabChordKeys(4).filter(key => parseTabChord(key).quality !== "5" && roots.includes(parseTabChord(key).root));
}

function pickTabChordChoices(target, level, frets) {
  if (level < 3) return getTabChordKeys(level);
  if (level === 3) return pickTabChordBrokenChoices(target);
  return parseTabChord(target).quality === "5" ? [...TAB_CHORD_POWER] : pickTabChordBarreChoices(target, frets);
}

/** Stufe 4 hat eigene Griffe, ihre Fehler zählen getrennt */
function getTabChordsReviewScope(level) {
  return level === 4 ? "tab-chords:movable" : TAB_CHORDS;
}

function pickRandomTabChordItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function buildTabChordsExercise(level, key, frets = pickRandomTabChordItem(getTabChordGrips(key, level))) {
  const ex = {
    type: TAB_CHORDS, level, bars: [], frets,
    pick: level === 3 ? pickRandomTabChordItem(listTabChordPicks(frets)) : null,
    choices: pickTabChordChoices(key, level, frets), targetItem: { key },
    reviewScope: getTabChordsReviewScope(level), reviewKey: key,
    wrongKeys: [], lastWrongKey: null, isSolved: false
  };
  refreshTabChordsLabels(ex);
  return ex;
}

function refreshTabChordsLabels(ex) {
  Object.assign(ex.targetItem, { short: getTabChordSymbol(ex.targetItem.key), label: getTabChordSpokenName(ex.targetItem.key) });
}

function generateTabChordsExercise() {
  const level = Number(getExerciseModeCurrentLevel(TAB_CHORDS)) || 1;
  const prev = state.currentExercise;
  const lastKey = prev?.type === TAB_CHORDS ? prev.reviewKey : null;
  const keys = getTabChordKeys(level).filter(key => key !== lastKey);
  prefetchTabInstrumentStem("guitar");
  return buildTabChordsExercise(level, pickTargetKeyWithSessionReview(getTabChordsReviewScope(level), keys, lastKey));
}

/** Der gewählte Akkord zum Vergleich: in Stufe 4 in derselben Form wie der gesuchte, sonst sein offener Griff */
function getTabChordComparisonGrip(ex, key) {
  return ex.level === 4 ? buildTabChordMovableGrip(key, getTabChordBassString(ex.frets)) : getTabChordOpenGrip(key);
}

// ---------- Tab-Schläge ----------

function getTabChordNotes(frets) {
  return frets.flatMap((f, s) => (f < 0 ? [] : [{ s, f }]));
}

function buildTabChordStrum(frets) {
  return [{ notes: getTabChordNotes(frets), dur: 24, space: 1.5 }];
}

function buildTabChordPickBeats(frets, strings) {
  return strings.map(s => ({ notes: [{ s, f: frets[s] }], dur: 6 }));
}

/** Stufe 1 und 2: zusammen, dann nacheinander. Stufe 3: nur nacheinander. Stufe 4: nur zusammen. */
function getTabChordsBeats(ex) {
  if (ex.level === 3) return buildTabChordPickBeats(ex.frets, ex.pick);
  const strum = buildTabChordStrum(ex.frets);
  return ex.level === 4 ? strum : [...strum, ...getTabChordNotes(ex.frets).map(note => ({ notes: [note], dur: 6 }))];
}

/** Zum Vergleichen kurz: ein Anschlag, in Stufe 3 möglichst dasselbe Zupfmuster */
function getTabChordComparisonBeats(ex, key) {
  const isTarget = key === ex.targetItem.key;
  const frets = isTarget ? ex.frets : getTabChordComparisonGrip(ex, key);
  if (ex.level !== 3) return buildTabChordStrum(frets);
  const picks = listTabChordPicks(frets);
  const same = picks.find(strings => strings.slice(1).join() === ex.pick.slice(1).join());
  return buildTabChordPickBeats(frets, isTarget ? ex.pick : same || picks[0]);
}

// ---------- Texte ----------

/** In Urdu und Arabisch links nach rechts isolieren, sonst rutschen Ziffern und ♭ vor den Buchstaben */
function isolateTabChordText(text) {
  return ["ur", "ar"].includes(getAppLanguage()) ? `\u2066${text}\u2069` : text;
}

function getTabChordSymbol(key) {
  const { root, quality } = parseTabChord(key);
  return isolateTabChordText(formatFreeplayPitchClass(root, getFreeplayPreferFlatForRoot(root, quality)) + getFretboardQualityDef(quality).suffix);
}

function getTabChordQualityName(key) {
  return {
    maj: tr("Dur", "Major", { ja: "メジャー", ko: "메이저", hu: "Dúr" }), min: tr("Moll", "Minor", { ja: "マイナー", ko: "마이너", hu: "Moll" }), 7: tr("Dominantseptakkord", "Dominant seventh"),
    m7: tr("Mollseptakkord", "Minor seventh"), 5: tr("Powerchord", "Power chord")
  }[parseTabChord(key).quality];
}

/** „Am“ allein klingt vorgelesen wie ein Wort */
function getTabChordSpokenName(key) {
  return `${getTabChordSymbol(key)}, ${getTabChordQualityName(key)}`;
}

/** Akkordton buchstabengenau: B in C7 ist die Septime, nicht Ais. In Fis-Dur ist es umgekehrt. */
function spellTabChordTone(key, interval) {
  const { root } = parseTabChord(key);
  const rootKey = ["C", "", "D", "", "E", "F", "F#", "G", "", "A", "Bb", "B"][root];
  const degree = { 0: 1, 3: 3, 4: 3, 7: 5, 10: 7 }[interval];
  return spellChordToneName(60 + root + interval, 60 + root, rootKey, degree, false).replace(/^([A-G])b$/, "$1♭").replace(/^([A-G])#$/, "$1♯");
}

/** Klingende Töne des Griffs vom Grundton aus */
function getTabChordToneNames(key, frets) {
  const { root, quality } = parseTabChord(key);
  const pcs = getTabChordGripPcs(frets);
  return isolateTabChordText(getFretboardQualityDef(quality).intervals
    .filter(interval => pcs.includes((root + interval) % 12)).map(interval => spellTabChordTone(key, interval)).join(" – "));
}

function getTabChordSolvedText({ targetItem: { key }, frets }) {
  return `${getTabChordQualityName(key)}: ${getTabChordToneNames(key, frets)}`;
}

function getTabChordsHint(level) {
  return level === 3 ? tr("Der erste Ton ist der Grundton.", "The first note is the root note.")
    : tr("Die unterste Zahl zeigt den Grundton.", "The bottom number shows the root note.");
}

/** Steht der gewählte Griff mit denselben Zahlen auf den Nachbarsaiten? 1 = eine Linie höher, -1 = eine tiefer */
function getTabChordLineShift(target, chosen) {
  return [1, -1].find(shift => {
    const pairs = target.map((f, s) => [f, chosen[s + shift]]).filter(([, other]) => other !== undefined);
    return pairs.every(([f, other]) => f === other);
  }) || 0;
}

/** Erste gespielte Saite, auf der sich die Griffe unterscheiden, möglichst eine, die in beiden klingt */
function getTabChordDifference(ex, chosen) {
  const strings = ex.frets.map((_, s) => s).filter(s => ex.frets[s] >= 0 && (!ex.pick || ex.pick.includes(s)) && ex.frets[s] !== chosen[s]);
  return strings.find(s => chosen[s] >= 0) ?? strings[0];
}

/** [groß, darunter]: woran man den gewählten Akkord erkennen würde. Der gesuchte wird nicht genannt. */
function explainTabChordChoice(ex, key) {
  const chord = getTabChordSymbol(key);
  const chosen = getTabChordComparisonGrip(ex, key);
  const shift = ex.level < 3 ? getTabChordLineShift(ex.frets, chosen) : 0;
  if (shift) {
    return [
      shift > 0 ? tf("{chord}: eine Linie höher", "{chord}: one line higher", { chord }) : tf("{chord}: eine Linie tiefer", "{chord}: one line lower", { chord }),
      tr("Die Zahlen sind gleich, die Saiten nicht.", "The numbers are the same, the strings are not.")
    ];
  }
  const s = getTabChordDifference(ex, chosen);
  const params = { chord, name: getTabStringNames("guitar")[s], n: chosen[s] };
  const main = chosen[s] < 0 ? tf("Bei {chord}: {name}-Saite stumm", "{chord}: {name} string silent", params)
    : chosen[s] === 0 ? tf("Bei {chord}: {name}-Saite leer", "{chord}: open {name} string", params)
      : tf("Bei {chord}: {name}-Saite, {n}. Bund", "{chord}: {name} string, fret {n}", params);
  return [main, tr("Vergleiche diese Stelle mit dem Tab.", "Compare this spot with the tab.")];
}

/** Nennt nur Saiten und Bünde */
function describeTabChord(ex) {
  const names = getTabStringNames("guitar");
  if (ex.level === 3) return describeTab(getTabChordsBeats(ex), names);
  const chord = describeTab(buildTabChordStrum(ex.frets), names);
  return ex.level === 4 ? chord : `${tr("Erst zusammen, dann einzeln", "First together, then one by one")}: ${chord}`;
}

// ---------- Anzeige ----------

function renderTabChordsPanel(ex) {
  const grid = document.getElementById("barsGrid");
  if (!grid) return;
  const beats = getTabChordsBeats(ex);
  const isStack = ex.level === 4;
  const shared = { names: getTabStringNames("guitar"), bar: false, label: describeTabChord(ex) };
  const mark = ex.isSolved ? " is-correct" : ex.wrongKeys.length ? " is-wrong" : "";
  grid.className = "bars-grid is-notation";
  // Zwei Fassungen wie bei „Tabs lesen“, CSS zeigt eine davon
  grid.innerHTML = `<div id="notationStaffPanel" class="notation-staff-panel tab-chords-panel${isStack ? " is-stack" : ""}${mark}">
    <div class="tab-chords-wide">${buildTabSVG(beats, { ...shared, width: isStack ? 200 : 312, gap: 15, digit: 15.5, lead: isStack ? 20 : 24, tail: isStack ? 40 : 34 })}</div>
    <div class="tab-chords-flat">${buildTabSVG(beats, { ...shared, clef: false, width: isStack ? 150 : 210, gap: 12.5, digit: 14, lead: 18, tail: 28 })}</div>
  </div>`;
}

function renderTabChordsAnswer({ ex, btnGrid }) {
  // Fällt der Fokus weg, hält ihn der Antwortbereich selbst, nie die nächste Kachel (gehaltenes Enter wäre eine Antwort)
  resetExerciseButtonsGridClasses(btnGrid, { focusable: true });
  btnGrid.classList.add("tab-chords-grid");
  const restoreFocus = rememberControlFocus(btnGrid, { fallback: ["#degreeButtonsGrid"] });
  btnGrid.innerHTML = ex.choices.map(key => {
    const isWrong = ex.wrongKeys.includes(key);
    const status = isWrong ? "wrong" : ex.isSolved && key === ex.targetItem.key ? "correct" : "";
    return `<button type="button" class="degree-btn tab-chord-btn${status ? ` btn-${status}` : ""}${getEntryStatusClass(status)}" data-choice="${key}"${isWrong && !ex.isSolved ? ' aria-disabled="true"' : ""}
      aria-label="${escapeHtml(formatEntryStatusLabel(getTabChordSpokenName(key), status))}">${escapeHtml(getTabChordSymbol(key))}</button>`;
  }).join("");
  btnGrid.querySelectorAll("[data-choice]").forEach(btn => {
    btn.addEventListener("click", event => handleAnswer(btn.dataset.choice, btn, { inputEvent: event }));
  });
  restoreFocus();
}

/** Nach einem Fehler das Hörpaar „Deine Wahl“ und „Gesucht“, vorher keine Zeile */
function syncTabChordsButtons(ex) {
  const row = document.getElementById("tonicRefRow");
  const first = document.getElementById("tonicRefBtn");
  const second = document.getElementById("repeatToneBtn");
  if (!row || !first || !second) return;
  const isPair = Boolean(ex.lastWrongKey);
  row.classList.toggle("hidden", !isPair);
  row.classList.toggle("is-hear-pair", isPair);
  first.classList.toggle("hidden", !isPair);
  second.classList.toggle("hidden", !isPair);
  if (!isPair) return;
  document.getElementById("tonicRefLabel").textContent = tr("Deine Wahl", "Your pick");
  first.title = tr("Den gewählten Akkord anhören", "Hear the chord you picked");
  second.querySelector("span").textContent = tr("Gesucht", "Target");
  second.title = tr("Den gesuchten Akkord anhören", "Hear the target chord");
}

function setTabChordsStage(ex, stage) {
  ex.stage = stage;
  if (!document.getElementById("centralStageCard")) return;
  resetCentralStage();
}

/** Bühne im Ruhezustand oder mit der letzten Rückmeldung (aus resetCentralStage). Ein Stopp löscht die Erklärung nicht. */
function renderTabChordsStage(ex) {
  const { mode, mascot, texts } = ex.stage || {};
  if (mode) {
    setCentralStageMode(mode);
    updateStageMascot(mascot);
  }
  const [sub, main, desc] = texts ? texts() : [tr("TABULATUR", "TABLATURE"), tr("Welcher Akkord?", "Which chord?"), getTabChordsHint(ex.level)];
  document.getElementById("stageSubtext").textContent = sub;
  document.getElementById("stageMainText").textContent = main;
  document.getElementById("stageFunctionText").textContent = desc;
  renderStageStreakUI();
  if (!texts) syncExerciseTutorialStageUI(ex);
}

function renderTabChordsExercise({ ex }) {
  document.getElementById("moduleTitleText").textContent = tr("Akkorde im Tab", "Chords in tabs");
  document.getElementById("targetBarBadge").textContent = tf("Stufe {lvl} • {lbl}", "Level {lvl} • {lbl}", { lvl: ex.level, lbl: tabChordsLevelLabel(ex.level) });
  document.getElementById("inputPromptText").textContent = tr("Passenden Akkord wählen:", "Pick the matching chord:");
  renderTabChordsPanel(ex);
  syncTabChordsButtons(ex);
  bindTabChordsKeys();
  prefetchTabInstrumentStem("guitar");
}

/** Nach einer Antwort: Kacheln, Tab und Knöpfe neu, ohne die Bühne anzufassen */
function refreshTabChordsView(ex) {
  renderTabChordsAnswer({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
  renderTabChordsPanel(ex);
  syncTabChordsButtons(ex);
  queueFitExerciseLayout(false);
}

/** 1 bis 8 wählt eine Kachel, nur mit eingeschalteten Tastaturkürzeln */
function bindTabChordsKeys() {
  if (tabChordsKeysBound) return;
  tabChordsKeysBound = true;
  document.addEventListener("keydown", e => {
    const ex = state.currentExercise;
    if (state.currentView !== "exercise" || ex?.type !== TAB_CHORDS) return;
    // Gehaltenes Enter auf einer Kachel beantwortet nicht gleich die nächste Aufgabe
    if (e.repeat && (e.key === "Enter" || e.key === " ") && e.target?.closest?.("#degreeButtonsGrid")) e.preventDefault();
    if (e.defaultPrevented || !areKeyShortcutsEnabled() || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    if (getOpenModalName() || isExerciseTutorialActive() || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName)) return;
    const choice = /^[1-8]$/.test(e.key) && ex.choices[Number(e.key) - 1];
    if (!choice) return;
    e.preventDefault();
    handleAnswer(choice, document.querySelector(`#degreeButtonsGrid [data-choice="${choice}"]`));
  });
}

// ---------- Klang ----------

/** follow: Die Markierung läuft im Tab mit. Rückgabe: Dauer in ms */
function playTabChordsBeats(beats, { follow = false, onEnd = null } = {}) {
  state.isPlaying = true;
  updatePlayButtonUI(true);
  const showBeat = index => {
    if (!follow) return;
    document.querySelectorAll("#barsGrid .tab-chords-panel .tab-beat").forEach(el => el.classList.toggle("is-playing", Number(el.dataset.tabBeat) === index));
  };
  const durationMs = playTab(beats, { bpm: TAB_CHORDS_BPM, letRing: true, onBeat: showBeat });
  const playbackId = audioEngine.playbackId;
  audioEngine.registerTimer(() => {
    if (audioEngine.playbackId !== playbackId) return;
    state.isPlaying = false;
    updatePlayButtonUI(false);
    onEnd?.();
  }, durationMs);
  return durationMs;
}

/** Hauptknopf „Akkord anhören“: der Tab, wie er dasteht. Nach der Lösung bleibt die Aufgabe dann stehen. */
function playTabChordsExercise({ ex }) {
  if (ex.isSolved) holdTabExercise(ex);
  playTabChordsBeats(getTabChordsBeats(ex), { follow: true, onEnd: () => onExerciseTutorialPlaybackEnded(ex) });
}

/** „Deine Wahl“ und „Gesucht“ */
function playTabChordsButton(ex, isSecond) {
  if (!ex.lastWrongKey) return;
  if (ex.isSolved) holdTabExercise(ex);
  playTabChordsBeats(getTabChordComparisonBeats(ex, isSecond ? ex.targetItem.key : ex.lastWrongKey), { follow: isSecond });
}

// ---------- Antwort ----------
// Anhalten, Weitergehen und Planen nutzen auch js/tab-place.js und js/tab-dictation.js

function holdTabExercise(ex) {
  clearTimeout(ex.advanceTimer);
  ex.advanceTimer = null;
  document.getElementById("skipBtn")?.classList.add("is-next-ready");
}

function advanceTabExercise(ex) {
  clearTimeout(ex.advanceTimer);
  ex.advanceTimer = null;
  if (state.currentExercise !== ex || state.currentView !== "exercise") return;
  stopPlayback({ preserveStage: true });
  generateExercise();
  if (state.currentExercise === ex) return; // Runde zu Ende, es kommt keine neue Aufgabe
  // Im Übe-Mix kann als Nächstes eine Übung kommen, die mit Klang beginnt
  if (!startsExerciseSilently(state.settings.mode)) playSequence();
}

function scheduleTabExerciseAdvance(ex, delayMs) {
  if (!state.settings.autoNextAfterCorrect) {
    holdTabExercise(ex);
    return;
  }
  const advance = () => advanceTabExercise(ex);
  ex.advanceTimer = setTimeout(advance, holdForStageMoment(delayMs, advance));
}

/** Der Griff klingt einmal, in Stufe 3 das Zupfmuster. Rückgabe: Wartezeit bis zur nächsten Aufgabe */
function replayTabChordsSolution(ex) {
  const isAudible = shouldPlayCorrectAnswerAudio() && !state.master.muted && state.master.volume > 0;
  return isAudible ? playTabChordsBeats(getTabChordComparisonBeats(ex, ex.targetItem.key), { follow: true }) + TAB_CHORDS_NEXT_TAIL_MS : 0;
}

function solveTabChords(ex, stage) {
  ex.isSolved = true;
  ex.solvedAt = Date.now();
  state.exerciseSolved = true;
  refreshTabChordsView(ex);
  setTabChordsStage(ex, stage);
}

function evaluateTabChordsAnswer(ex, key, btn, options = {}) {
  if (isExerciseTutorialRunning()) return;
  if (ex.isSolved) {
    if (Date.now() - ex.solvedAt > TAB_CHORDS_TAP_GUARD_MS && !skipSuccessEcho()) advanceTabExercise(ex);
    return;
  }
  if (ex.wrongKeys.includes(key) || !ex.choices.includes(key)) return;
  const isCorrect = key === ex.targetItem.key;
  noteSessionReviewAnswer(ex, isCorrect, isCorrect ? null : key);
  stopPlayback({ preserveStage: true });

  if (!isCorrect) {
    recordExerciseWrongAnswer(ex);
    ex.wrongKeys.push(key);
    ex.lastWrongKey = key;
    refreshTabChordsView(ex);
    setTabChordsStage(ex, { mode: "stage-wrong", mascot: "thinking", texts: () => [tr("NOCH NICHT GANZ", "NOT QUITE"), ...explainTabChordChoice(ex, key)] });
    announceStageFeedback();
    return;
  }

  solveTabChords(ex, { mode: "stage-playing", mascot: "happy", texts: () => [tr("RICHTIG!", "CORRECT!"), ex.targetItem.short, getTabChordSolvedText(ex)] });
  const streak = recordExerciseStreakSuccess(ex);
  renderStageStreakUI();
  announceStageFeedback();
  triggerCelebrationFeedback(document.querySelector(`#degreeButtonsGrid [data-choice="${key}"]`), { isMilestone: streak.isMilestone, inputPoint: options.inputPoint });
  onExerciseSolvedForScaffold(ex, true);
  // Wird die Stufe gerade sicher, klingt deren Musik statt des Griffs
  const music = prepareSuccessEcho(ex, streak.count);
  const waitMs = music ? playSuccessEcho(ex, music, () => advanceTabExercise(ex)) : replayTabChordsSolution(ex);
  scheduleTabExerciseAdvance(ex, Math.max(TAB_CHORDS_NEXT_SILENT_MS, waitMs));
}

/** „Weiter“: Eine offene Aufgabe wird erst aufgelöst, der zweite Tipp geht sofort weiter. */
function skipTabChords() {
  const ex = state.currentExercise;
  if (!ex || ex.type !== TAB_CHORDS) return;
  if (ex.isSolved) {
    advanceTabExercise(ex);
    return;
  }
  stopPlayback({ preserveStage: true });
  notePracticeMixSkipped(ex);
  noteSessionReviewAnswer(ex, false);
  resetExerciseStreakOnAttempt(ex);
  solveTabChords(ex, {
    mode: "stage-target", mascot: "idle",
    texts: () => [tr("ÜBERSPRUNGEN • DAS WAR:", "SKIPPED • THAT WAS:"), ex.targetItem.short, getTabChordSolvedText(ex)]
  });
  announceStageFeedback();
  scheduleTabExerciseAdvance(ex, Math.max(TAB_CHORDS_SKIPPED_MS, replayTabChordsSolution(ex)));
}

// ---------- Einführung ----------

function buildTabChordsDemoSVG(key = "4:maj") {
  const frets = getTabChordOpenGrip(key);
  const beats = [...buildTabChordStrum(frets), ...getTabChordNotes(frets).map(note => ({ notes: [note] }))];
  return buildTabSVG(beats, { names: getTabStringNames("guitar"), width: 280, gap: 13.5, digit: 14, lead: 24, tail: 30, bar: false });
}

const TAB_CHORDS_TUTORIAL = {
  groupId: TAB_CHORDS,
  title: () => tr("Akkorde im Tab", "Chords in tabs"),
  lens: {
    ideaTitle: () => tr("Übereinander heißt zusammen", "Stacked means together"),
    ideaText: () => tr("Stehen Zahlen übereinander, schlägst du alle Saiten zugleich an. Stehen sie nebeneinander, zupfst du sie nacheinander. Der Akkord bleibt derselbe.",
      "When numbers are stacked, you strum all the strings at once. When they are side by side, you pick them one after another. The chord stays the same."),
    ideaMascotNote: () => tr("Eine Linie ohne Zahl heißt: Diese Saite spielst du nicht.", "A line without a number means you don’t play that string."),
    ideaSvg: () => buildTabChordsDemoSVG(),
    contrastTitle: () => tr("Gleiche Zahlen, andere Saiten", "Same numbers, different strings"),
    contrastHint: () => tr("Tippe beide an und schau, wo die Zahlen stehen.", "Tap both and watch where the numbers sit."),
    contrastDoneHint: () => tr("Dieselben Zahlen liegen eine Linie höher. Schon ist es ein anderer Akkord.", "The same numbers sit one line higher, and it is a different chord."),
    contrastSvg: activeId => buildTabChordsDemoSVG(activeId || "4:maj"),
    contrastOptions: () => ["4:maj", "9:min"].map(key => ({
      id: key, tone: key === "4:maj" ? "sage" : "peach", title: getTabChordSymbol(key), sub: getTabChordQualityName(key),
      play: () => playTab(buildTabChordStrum(getTabChordOpenGrip(key)), { bpm: TAB_CHORDS_BPM, letRing: true })
    })),
    trickTitle: () => tr("So erkennst du Griffe schneller", "How to recognize chords faster"),
    tricks: () => [
      tr("Schau zuerst auf die unterste Zahl. Bei diesen Griffen ist sie der Grundton.", "Look at the bottom number first. In these chords it is the root note."),
      tr("Dur und Moll unterscheiden sich nur in einer Zahl, einen Bund auseinander.", "Major and minor differ in just one number, one fret apart."),
      tr("Präge dir das Bild als Ganzes ein, wie ein Wort.", "Remember the picture as a whole, like a word.")
    ],
    startCta: () => tr("▶ 1× gemeinsam üben", "▶ Practice 1× together")
  },
  buildCuratedExample(baseEx) {
    const level = baseEx?.level || 1;
    const [key, frets] = { 1: ["4:min"], 2: ["4:7"], 3: ["9:min"], 4: ["7:maj", [3, 5, 5, 4, 3, 3]] }[level];
    return { ...buildTabChordsExercise(level, key, frets), isTutorialDemo: true };
  },
  guided: {
    mode: "choice",
    listenTitle: () => tr("Hör und sieh dir den Griff an", "Listen to the chord and look at it"),
    listenText: ex => getTabChordsHint(ex.level),
    actTitle: () => tr("Welcher Akkord?", "Which chord?"),
    actText: (_, ex) => tf("Tippe unten auf {lbl}.", "Tap {lbl} below.", { lbl: ex.targetItem.short }),
    doneTitle: () => tr("Richtig gelesen", "Read correctly"),
    doneText: ex => getTabChordSolvedText(ex),
    playConfirmation(ex) {
      ex.isSolved = true;
      renderTabChordsPanel(ex);
      playTabChordsBeats(getTabChordComparisonBeats(ex, ex.targetItem.key), { follow: true });
    }
  },
  scaffold: {
    anchorText: ex => getTabChordsHint(ex.level),
    tipText: ex => getTabChordsHint(ex.level),
    ahaText: ex => `${ex.targetItem.short} · ${getTabChordSolvedText(ex)}`
  }
};

registerExerciseMode(TAB_CHORDS, {
  generate: generateTabChordsExercise,
  play: playTabChordsExercise,
  playReference: ex => playTabChordsButton(ex, false),
  syncHeader: syncNotationExerciseHeader,
  render: renderTabChordsExercise,
  renderAnswer: renderTabChordsAnswer,
  evaluate: evaluateTabChordsAnswer,
  levelLabel: tabChordsLevelLabel,
  streakScope: (mode, settings) => `${mode}:${getExerciseModeCurrentLevel(mode, settings)}`,
  tutorialGroup: TAB_CHORDS,
  tutorialRecipe: TAB_CHORDS_TUTORIAL,
  refreshLabels: refreshTabChordsLabels
});
