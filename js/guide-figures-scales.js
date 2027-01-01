// Lauscher – Anleitungen zu Solfège und Modi: Probe-Aufgaben und Stufen als Treppe, Klaviatur und Kacheln.
// Aufbau und Bausteine: js/guide-figures.js, Treppe und Modusnamen: js/knowledge-figures-scales.js.
// Texte: knowledge/guides/05-solfege.js und 08-modes.js. Auswahl je Stufe aus js/state.js und js/notation.js.
"use strict";

// ---------- Solfège: Probe-Aufgabe ----------

const GUIDE_SOLFEGE_TASKS = Object.freeze({
  lower: { right: "Mi", tonality: "major", choices: ["Do", "Re", "Mi", "Fa"] },
  upper: { right: "Ti", tonality: "major", choices: ["Sol", "La", "Ti", "Do_high"] },
  minor: { right: "Me", tonality: "minor", choices: ["Do", "Re", "Me", "Fa"] }
});

/** {Mi} im Text wird zur Silbe der gewählten Sprache */
function getGuideSyllables(tonality) {
  return Object.fromEntries(["Do", "Re", "Mi", "Me", "Fa", "Sol", "La", "Le", "Ti", "Te"].map(key => [key, `<strong><bdi>${getSolfegeSyllableName(key, tonality)}</bdi></strong>`]));
}

function getGuideSolfegeStep(task) {
  const { right, tonality } = GUIDE_SOLFEGE_TASKS[task];
  return getSolfegeFigureEntries(tonality).find(entry => entry.syllable === right);
}

registerGuideQuiz("guide-solfege-quiz", {
  tasks: () => {
    const copy = getLocalizedCategoryHelpGuide("solfege").quiz;
    return Object.entries(GUIDE_SOLFEGE_TASKS).map(([value, { right }]) => ({ value, label: copy[value].name, right }));
  },
  answers: task => GUIDE_SOLFEGE_TASKS[task].choices.map(value => ({ value, label: getSolfegeSyllableName(value.replace("_high", ""), GUIDE_SOLFEGE_TASKS[task].tonality) })),
  copy: () => {
    const { quiz } = getLocalizedCategoryHelpGuide("solfege");
    // Silben je Aufgabe, denn in Moll heißen sie in manchen Sprachen anders
    return Object.fromEntries(Object.entries(quiz).map(([task, { ask, solved }]) => {
      const values = getGuideSyllables(GUIDE_SOLFEGE_TASKS[task].tonality);
      return [task, { ask: fillGuideText(ask, values), solved: fillGuideText(solved, values) }];
    }));
  },
  wrong: () => getLocalizedCategoryHelpGuide("solfege").wrong,
  stage: ({ task, solved }) => {
    const { tonality, choices } = GUIDE_SOLFEGE_TASKS[task];
    const all = getSolfegeFigureSteps(tonality);
    const isUpper = choices.includes("Do_high");
    // Nur die gefragte Hälfte ist farbig, wie die aktiven Tasten der Übung
    const steps = all.map((step, i) => ({ ...step, role: (i > 3) === isUpper ? step.role === "color" ? "voice" : step.role : "off" }));
    const path = solved ? getGuideSolfegeStep(task).resolvePath.map(semitones => steps.findIndex(step => step.semitones === semitones)) : [];
    return {
      html: buildFigureScaleStairsSVG({ steps, path }),
      label: path.length ? path.map(i => steps[i].name).join(" – ") : steps.map(step => step.name).join(", ")
    };
  },
  // Vor der Antwort endet die Aufgabe mit dem gesuchten Ton, danach klingt auch der Weg zum Do
  play: ({ task, isWrong, solved }, mark) => {
    if (isWrong) return;
    const { semitones, resolvePath } = getGuideSolfegeStep(task);
    playKnowledgeSolfegeStep({ semitones, resolvePath: solved ? resolvePath : [], isMinor: GUIDE_SOLFEGE_TASKS[task].tonality === "minor", onStep: mark });
  }
});

// ---------- Solfège: Stufen ----------

// Beispiel für wechselnde Tonarten: [MIDI-Nummer, Stammton, Schlüssel der Tonart]
const GUIDE_SOLFEGE_KEYS = Object.freeze({ fixed: [60, 0, "C"], session: [62, 1, "D"], random: [65, 3, "F"] });

function getGuideSolfegeLevel({ tonality, level }) {
  const isMajor = tonality === "major";
  const config = getSolfegeLevelConfig(tonality === "harmonic" ? 18 : Number(level) + (isMajor ? 0 : 8));
  const [root, letter, key] = GUIDE_SOLFEGE_KEYS[config.keyMode];
  const mode = isMajor ? "major" : "minor";
  const steps = getSolfegeScaleSteps(mode, config.scale);
  const active = { "do-fa": [0, 4], "sol-do": [4, 8] }[config.range] || [0, 8];
  const tones = steps.map((step, i) => ({
    midi: root + step.semitones, id: i, name: getSolfegeSyllableName(step.syllable, mode), role: getFigureToneRole(i + 1),
    degree: i % 7 ? "" : formatFigureToneName(root + step.semitones, letter + i)
  })).slice(...active);
  return { tones, root, key: getKeyDisplayName(key, mode) };
}

registerKnowledgeFigure("guide-solfege-levels", {
  initial: () => ({ tonality: "major", level: "1" }),
  controls: ({ tonality }) => {
    const copy = getLocalizedCategoryHelpGuide("solfege").levels;
    return [{
      key: "tonality", label: copy.tonality, variant: "words",
      options: [{ value: "major", label: tr("Dur", "Major") }, { value: "minor", label: tr("Moll", "Minor") }, { value: "harmonic", label: copy.harmonic }]
    }, ...(tonality === "harmonic" ? [] : [{
      key: "level", label: copy.group, variant: "levels", options: copy.texts.map((_, i) => ({ value: String(i + 1), label: String(i + 1) }))
    }])];
  },
  stage: figState => {
    const { tones } = getGuideSolfegeLevel(figState);
    return { html: buildFigureKeyboardSVG({ low: 60, high: 77, tones, rows: 0 }), label: describeFigureKeyboard(tones) };
  },
  caption: figState => {
    const copy = getLocalizedCategoryHelpGuide("solfege").levels;
    const isHarmonic = figState.tonality === "harmonic";
    return fillGuideText(isHarmonic ? copy.harmonicText : copy.texts[figState.level - 1], {
      ...getGuideSyllables(figState.tonality === "major" ? "major" : "minor"), key: escapeHtml(getGuideSolfegeLevel(figState).key)
    });
  },
  actions: () => [{ id: "play", label: tr("▶ Anhören", "▶ Listen") }],
  play: (figState, action, mark) => {
    const { tones, root } = getGuideSolfegeLevel(figState);
    playKnowledgeScale(tones.map(tone => midiToNote(tone.midi)), { bassNote: midiToNote(root - 12), onStep: mark });
  }
});

registerGuideLayout("solfege", () => {
  const { more, quizNote } = getLocalizedCategoryHelpGuide("solfege");
  const item = (section, name) => ({ category: "solfege", section, name, text: more[section] });
  return [
    { heading: "try", figure: "guide-solfege-quiz", note: quizNote },
    { heading: "levels", figure: "guide-solfege-levels" },
    { heading: "more", list: [item("custom", tr("Eigene Tonart (Dur & Moll)", "Custom Key (Major & Minor)")), item("sing-degree", tr("Stufen treffen", "Sing Degrees"))] },
    { heading: "buttons", buttons: ["keyChord", "tonicDo", "replayTone", "singAlong", "loop", "listenOnly"] }
  ];
});

// ---------- Modi: Probe-Aufgabe ----------

const GUIDE_MODE_TASKS = Object.freeze({
  scale: { right: "mixolydian", levels: () => MODE_SCALE_LEVELS },
  char: { right: "lydian", levels: () => MODE_CHAR_LEVELS },
  vamp: { right: "dorian", levels: () => MODE_CADENCE_LEVELS }
});
const GUIDE_MODE_ANCHOR_MS = 1500; // Zeit für Grundton und Quinte vor der Aufgabe

/** „Ionisch (1)“ steht so auf der Kachel der Übung, hier genügt der Name */
function getGuideModeName(mode) {
  return getLocalizedModeDef(mode).roman.replace(/\s*[(（]\d[)）]$/, "");
}

/** Acht Töne ab C mit Stammtönen, der Charakterton dunkel */
function getGuideModeTones(mode) {
  const degrees = [...getModeFigureDegrees(mode), "8"];
  return MODES_TRAINING_DATA[mode].intervals.map((semitones, i) => ({
    midi: 60 + semitones, degree: degrees[i], name: formatFigureToneName(60 + semitones, i % 7),
    role: i % 7 ? MODE_FIGURE_COLOR_DEGREES[mode].includes(degrees[i]) ? "seventh" : "color" : "root"
  }));
}

/** Stufen des Akkordpendels: „i – IV (Cm – F)“ → ["i", "IV"] */
function getGuideModeVampSymbols(mode) {
  return getModeFigureEntry(mode).vamp.replace(/\s*[(（].*$/, "").split(/\s*–\s*/);
}

/** Spielt eine Aufgabe über C. kind: scale, char oder vamp */
function getGuideModeSteps(kind, mode, startMs = 0) {
  const { intervals, charTurn, vampOffsets } = MODES_TRAINING_DATA[mode];
  if (kind === "vamp") {
    return vampOffsets.map((chord, i) => ({ ms: startMs + i * 920, midis: chord.map(semitones => 60 + semitones), dur: 0.98, bass: 48 + chord[0], kind: "cadence", step: i }));
  }
  const line = kind === "char" ? charTurn : intervals;
  const stepMs = kind === "char" ? 420 : 320;
  return line.map((semitones, i) => ({
    ms: startMs + i * stepMs, midis: [60 + semitones], dur: i === line.length - 1 ? 1 : stepMs / 950, bass: i ? null : 48, step: intervals.indexOf(semitones)
  }));
}

registerGuideQuiz("guide-mode-quiz", {
  hasLongAnswers: () => true,
  tasks: () => {
    const copy = getLocalizedCategoryHelpGuide("modes").quiz;
    return Object.entries(GUIDE_MODE_TASKS).map(([value, { right }]) => ({ value, label: copy[value].name, right }));
  },
  answers: task => GUIDE_MODE_TASKS[task].levels()[1].choices.map(value => {
    return { value, label: getGuideModeName(value), sub: getLocalizedModeDef(value).short };
  }),
  copy: () => getLocalizedCategoryHelpGuide("modes").quiz,
  stage: ({ task, solved }) => {
    const { right } = GUIDE_MODE_TASKS[task];
    if (task === "vamp") {
      const symbols = [`${formatFigureToneName(60, 0)}5`, ...(solved ? getGuideModeVampSymbols(right) : ["?"])];
      return { html: buildGuideBarsSVG({ symbols, hidden: symbols.map((_, i) => i).slice(1), solved }), label: symbols.join(" – ") };
    }
    const tones = solved ? getGuideModeTones(right) : [
      { midi: 60, degree: "1", name: formatFigureToneName(60, 0), role: "root", step: false }, { midi: 67, degree: "5", name: formatFigureToneName(67, 4), role: "fifth", step: false }
    ];
    return { html: buildFigureKeyboardSVG({ low: 60, high: 72, tones, rows: 0 }), label: describeFigureKeyboard(tones) };
  },
  play: ({ task, answer }, mark) => {
    const steps = getGuideModeSteps(task, answer, GUIDE_MODE_ANCHOR_MS);
    const anchor = { ms: 0, midis: [60, 67], dur: 0.95, bass: 48, kind: "cadence", step: task === "vamp" ? 0 : -1 };
    playGuideSteps([anchor, ...steps.map(item => task === "vamp" ? { ...item, step: item.step + 1 } : item)], steps[steps.length - 1].ms + 1200, mark);
  }
});

// ---------- Modi: Stufen ----------

// Was den Modus von Dur oder Moll unterscheidet, steht unter seinem Namen
const GUIDE_MODE_SIGNS = Object.freeze({ dorian: "♮6", phrygian: "♭2", lydian: "♯4", mixolydian: "♭7", locrian: "♭5", harm_minor: "♮7" });

function getGuideModeLevel(kind, level) {
  const pools = Object.values(GUIDE_MODE_TASKS[kind].levels()).map(({ choices }) => choices);
  return markGuideNewKeys(pools, level - 1).map(({ key, isNew }) => ({
    key, isNew, symbol: getGuideModeName(key), sub: GUIDE_MODE_SIGNS[key] || (key === "ionian" ? tr("Dur", "Major") : tr("Moll", "Minor"))
  }));
}

registerKnowledgeFigure("guide-mode-levels", {
  initial: () => ({ kind: "scale", level: "1" }),
  select: figState => { figState.level = String(Math.min(figState.level, Object.keys(GUIDE_MODE_TASKS[figState.kind].levels()).length)); },
  controls: ({ kind }) => {
    const { quiz, levels } = getLocalizedCategoryHelpGuide("modes");
    return [
      { key: "kind", label: levels.kind, variant: "words", options: Object.keys(GUIDE_MODE_TASKS).map(value => ({ value, label: quiz[value].name })) },
      { key: "level", label: levels.group, showLabel: true, variant: "levels", options: Object.keys(GUIDE_MODE_TASKS[kind].levels()).map(value => ({ value, label: value })) }
    ];
  },
  stage: ({ kind, level }) => {
    const tiles = getGuideModeLevel(kind, level);
    return { html: buildGuideTilesSVG(tiles, 3), label: tiles.map(({ symbol, sub }) => `${symbol} (${sub})`).join(", ") };
  },
  caption: ({ kind, level }) => {
    const { texts, marked } = getLocalizedCategoryHelpGuide("modes").levels;
    return `${texts[kind][level - 1]}${level > 1 && getGuideModeLevel(kind, level).some(tile => tile.isNew) ? ` ${marked}` : ""}`;
  },
  actions: ({ kind, level }) => getGuideModeLevel(kind, level).some(tile => tile.isNew) ? [{ id: "play", label: getLocalizedCategoryHelpGuide("modes").levels.play }] : [],
  // Jeder neue Modus mit seiner kurzen Wendung, beim Akkordpendel mit seinen Akkorden
  play: ({ kind, level }, action, mark) => {
    let ms = 0;
    const steps = getGuideModeLevel(kind, level).flatMap(({ key, isNew }, i) => {
      if (!isNew) return [];
      const part = getGuideModeSteps(kind === "vamp" ? "vamp" : "char", key, ms).map(item => ({ ...item, step: i }));
      ms = part[part.length - 1].ms + 1200;
      return part;
    });
    if (steps.length) playGuideSteps(steps, ms, mark);
  }
});

registerGuideLayout("modes", () => {
  const { more, quizNote } = getLocalizedCategoryHelpGuide("modes");
  return [
    { heading: "try", figure: "guide-mode-quiz", note: quizNote },
    { heading: "levels", figure: "guide-mode-levels" },
    { heading: "more", list: [{ category: "modes", section: "midi-scale", name: tr("Tonleitern & Modi spielen", "Play Scales & Modes"), text: more["midi-scale"] }] },
    { heading: "buttons", buttons: ["anchorFifth", "rootPad", "compare", "loop", "listenOnly"] }
  ];
});
