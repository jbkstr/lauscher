// Lauscher – Anleitung zu Notation: Probe-Aufgabe, neue Noten je Stufe und Übungsliste.
// Aufbau und Bausteine: js/guide-figures.js, Notenzeile: js/knowledge-figures-notation.js. Texte: knowledge/guides/10-notation.js.
"use strict";

// notes: Plätze im Violinschlüssel, 0 = unterste Linie. choices: je nach Aufgabe Platz, Intervall oder Akkordtyp
const GUIDE_NOTATION_TASKS = Object.freeze({
  note: { right: "5", choices: ["3", "4", "5", "6"] },
  key: { right: "sharp", choices: ["natural", "sharp", "flat"], keySignatureId: "D", step: 1 },
  interval: { right: "P5", choices: ["M3", "P4", "P5", "M6"], steps: [2, 6] },
  chord: { right: "min", choices: ["maj", "min", "7", "sus4"], stack: [0, 2, 4], root: "E" }
});
const GUIDE_NOTATION_PATH = Object.freeze([2, 3, 4, 5]); // vom G auf der zweiten Linie hinauf
const GUIDE_NOTATION_ACCIDENTALS = Object.freeze({ natural: 0, sharp: 1, flat: -1 });
const GUIDE_NOTATION_STEP = 1; // f' im Violinschlüssel

/** Note mit kurzem Namen ohne Oktave, wie auf der Klaviatur der Übung */
function getGuideStaffNote(step, more = {}, keySignatureId = "none") {
  const note = getFigureStaffNote("treble", step, more, keySignatureId);
  const item = getNotationNoteFromStaffStep("treble", step, more.accidental || 0, keySignatureId);
  return { ...note, label: formatSpelledNotationNote(item.letter, item.accidental, 4, false) };
}

/** Noten einer Aufgabe. Ungelöst ohne Namen, nur das Gesuchte trägt ein Fragezeichen. */
function getGuideNotationNotes(task, solved) {
  const { steps, stack, step, keySignatureId } = GUIDE_NOTATION_TASKS[task];
  if (task === "note") {
    return solved ? GUIDE_NOTATION_PATH.map((at, i) => getGuideStaffNote(at, { role: !i ? "root" : i === 3 ? "third" : "" }))
      : [{ ...getGuideStaffNote(5), label: "?" }];
  }
  if (task === "key") {
    const note = getGuideStaffNote(step, { accidental: 1, role: solved ? "third" : "" }, keySignatureId);
    return [solved ? note : { ...note, label: "?" }, ...(solved ? [getGuideStaffNote(step + 7, { accidental: 1, role: "third" }, keySignatureId)] : [])];
  }
  if (task === "interval") {
    return !solved ? steps.map(at => ({ ...getGuideStaffNote(at), label: "?" }))
      : Array.from({ length: steps[1] - steps[0] + 1 }, (_, i) => ({ ...getGuideStaffNote(steps[0] + i, { role: i % (steps[1] - steps[0]) ? "" : "third" }), label: String(i + 1) }));
  }
  const tones = stack.map(at => getGuideStaffNote(at));
  return [{ step: stack[0], stack, midis: tones.map(tone => tone.midi), label: solved ? "" : "?" }, ...(solved ? tones.map((tone, i) => ({ ...tone, role: ["root", "third", "fifth"][i] })) : [])];
}

function getGuideNotationChordSymbol(quality) {
  return formatNotationChordSymbol(GUIDE_NOTATION_TASKS.chord.root, 0, quality);
}

registerGuideQuiz("guide-notation-quiz", {
  tasks: () => {
    const { quiz } = getLocalizedCategoryHelpGuide("notation");
    return Object.entries(GUIDE_NOTATION_TASKS).map(([value, { right }]) => ({ value, label: quiz[value].name, right }));
  },
  answers: task => GUIDE_NOTATION_TASKS[task].choices.map(value => {
    if (task === "interval") {
      const def = getLocalizedIntervalDef(value);
      return { value, label: def.symbol, sub: def.short, name: def.label };
    }
    if (task === "chord") return { value, label: getGuideNotationChordSymbol(value), name: getNotationChordChoiceItem(makeNotationChordChoiceKey("E", 0, value)).label };
    return { value, label: getGuideStaffNote(task === "note" ? Number(value) : GUIDE_NOTATION_STEP, { accidental: task === "key" ? GUIDE_NOTATION_ACCIDENTALS[value] : 0 }).label };
  }),
  copy: () => getLocalizedCategoryHelpGuide("notation").quiz,
  wrong: ({ task }) => getLocalizedCategoryHelpGuide("notation").quiz[task].wrong,
  values: () => {
    const names = [...GUIDE_NOTATION_PATH, 6].map(step => escapeHtml(getGuideStaffNote(step).label));
    return {
      path: `<bdi dir="ltr">${names.slice(0, 4).join(" – ")}</bdi>`, count: `<bdi dir="ltr">${names.join(", ")}</bdi>`,
      g: names[0], f: escapeHtml(getGuideStaffNote(GUIDE_NOTATION_STEP).label), fis: escapeHtml(getGuideStaffNote(GUIDE_NOTATION_STEP, { accidental: 1 }).label),
      em: `<strong><bdi>${escapeHtml(getGuideNotationChordSymbol("min"))}</bdi></strong>`, e: escapeHtml(getGuideStaffNote(0).label)
    };
  },
  stage: ({ task, solved }) => {
    const { keySignatureId = "none" } = GUIDE_NOTATION_TASKS[task];
    const notes = getGuideNotationNotes(task, solved);
    return {
      html: buildFigureNotationStaffSVG({ clef: "treble", keySignatureId, notes, low: 0, high: 9 }),
      label: describeFigureStaff(getFigureClefName("treble"), notes.filter(note => note.label))
    };
  },
  play: ({ task, answer, isWrong, solved }, mark) => {
    if (task === "chord") {
      const offsets = getChordQualityVoicing(answer).offsets;
      playGuideSteps([{ ms: 0, midis: offsets.map(offset => 64 + offset), dur: 1.4, kind: "cadence", step: isWrong ? -1 : 0 }], 1700, mark);
      return;
    }
    if (task === "interval") {
      const notes = GUIDE_NOTATION_TASKS.interval.steps.map(step => getGuideStaffNote(step));
      const midis = [notes[0].midi, isWrong ? notes[0].midi + getLocalizedIntervalDef(answer).semitones : notes[1].midi];
      playGuideSteps(midis.map((midi, i) => ({ ms: i * 650, midis: [midi], dur: 0.7, step: isWrong ? -1 : solved && i ? 4 : i })), 1700, mark);
      return;
    }
    const step = task === "note" ? Number(answer) : GUIDE_NOTATION_STEP;
    const { midi } = getGuideStaffNote(step, { accidental: task === "key" ? GUIDE_NOTATION_ACCIDENTALS[answer] : 0 });
    playGuideSteps([{ ms: 0, midis: [midi], dur: 1, step: isWrong ? -1 : solved && task === "note" ? 3 : 0 }], 1200, mark);
  }
});

// ---------- Stufen ----------

const GUIDE_NOTATION_LEVEL_STEPS = Object.freeze([1, 3, 4, 6, 8, 9]);

/** Plätze, die in einer Stufe dazukommen, aus NOTATION_LEVELS. Stufe 4 bringt Vorzeichen statt neuer Plätze. */
function getGuideNotationLevelNotes(clef, level) {
  const { minStep, maxStep, allowAccidentals } = NOTATION_LEVELS[level];
  if (allowAccidentals) {
    // Abwechselnd Kreuz und Be, aber nur, wo die Übung das Zeichen auch benutzt (kein Ces, kein His)
    return GUIDE_NOTATION_LEVEL_STEPS.map((step, i) => {
      const { letter } = getNotationNoteFromStaffStep(clef, step);
      const isSharp = i % 2 ? !NOTATION_FLAT_ELIGIBLE.has(letter) : NOTATION_SHARP_ELIGIBLE.has(letter);
      return getFigureStaffNote(clef, step, { accidental: isSharp ? 1 : -1 });
    });
  }
  const known = level > 1 ? NOTATION_LEVELS[level - 1] : null;
  return Array.from({ length: maxStep - minStep + 1 }, (_, i) => minStep + i)
    .filter(step => !known || step < known.minStep || step > known.maxStep).map(step => getFigureStaffNote(clef, step));
}

registerKnowledgeFigure("guide-notation-levels", {
  initial: () => ({ clef: "treble", level: "1" }),
  controls: () => [
    { key: "clef", label: tr("Notenschlüssel", "Clef"), options: getFigureClefOptions(["treble", "bass", "alto", "tenor"]) },
    { key: "level", label: getLocalizedGuideCopy().level, showLabel: true, variant: "levels", options: Object.keys(NOTATION_LEVELS).map(value => ({ value, label: value })) }
  ],
  stage: ({ clef, level }) => {
    const notes = getGuideNotationLevelNotes(clef, Number(level));
    const steps = notes.map(note => note.step);
    return {
      html: buildFigureNotationStaffSVG({ clef, notes, low: Math.min(-1, ...steps), high: Math.max(9, ...steps) }),
      label: describeFigureStaff(getFigureClefName(clef), notes)
    };
  },
  caption: ({ level }) => getLocalizedCategoryHelpGuide("notation").levels[level - 1],
  actions: getFigureListenAction,
  play: ({ clef, level }, action, mark) => playFigureNotes(getGuideNotationLevelNotes(clef, Number(level)), mark, 420)
});

/** Gruppen und Namen wie auf der Auswahlseite (NOTATION_MENU_GROUPS). Einzelne Schlüssel stehen schon bei den Stufen. */
function getGuideNotationLists() {
  const { more } = getLocalizedCategoryHelpGuide("notation");
  const names = {
    "notation-mixed": tr("Alle Schlüssel gemischt", "Mixed Clefs"), "notation-grand": tr("Doppelsystem", "Grand Staff"),
    "sing-sight": getSingMatchModeTitle("sing-sight"), "notation-build": notationBuildTitle(), "notation-chord-build": chordEntryTitle(),
    "notation-scale-build": scaleEntryTitle(), "notation-melody-entry": melodyEntryTitle(), "notation-rhythm-entry": rhythmEntryTitle(),
    "notation-melody-dictation": melodyDictationTitle(), "notation-two-voice": twoVoiceDictationTitle(),
    ...Object.fromEntries(NOTATION_THEORY_MODES.map(mode => [mode, notationTheoryTitle(mode)])),
    "notation-symbols": tr("Symbole & Spielanweisungen", "Symbols & Markings"), "tab-read": tr("Tabulatur", "Tablature")
  };
  return NOTATION_MENU_GROUPS.map(group => ({
    label: group.label(),
    list: group.items.filter(section => names[section]).map(section => ({ category: "notation", section, name: names[section], text: more[section] }))
  }));
}

registerGuideLayout("notation", () => [
  { heading: "try", figure: "guide-notation-quiz" },
  { heading: "levels", figure: "guide-notation-levels" },
  ...getGuideNotationLists().map((block, i) => ({ heading: i ? "" : "more", ...block })),
  { heading: "buttons", buttons: ["keySignature", "hearNote", "noteSound", "listenOnly", "skip"] }
]);
