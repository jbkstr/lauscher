// Lauscher – Anleitungen zu Intervallen und Kadenzen: Probe-Aufgaben, Stufen und Kürzel als Bild.
// Aufbau und Probe-Aufgaben: js/guide-figures.js. Texte: knowledge/guides/01-cadence.js und 02-interval.js.
// Auswahl je Stufe aus js/generators.js, damit Bild und Übung nicht auseinanderlaufen.
"use strict";

const GUIDE_ROUND = value => Number(value.toFixed(1));

// ---------- Intervalle: Probe-Aufgabe ----------

const GUIDE_INTERVAL_CHOICES = Object.freeze(["P1", "M3", "P5", "P8"]); // wie in Stufe 1
// start: Ausgangston als MIDI-Nummer, dir: −1 misst nach unten
const GUIDE_INTERVAL_TASKS = Object.freeze({
  up: { right: "P5", start: 60, dir: 1 },
  down: { right: "M3", start: 72, dir: -1 },
  together: { right: "P8", start: 60, dir: 1 },
  pad: { right: "M3", start: 60, dir: 1 }
});

function getGuideIntervalNames(task) {
  const { right, start, dir } = GUIDE_INTERVAL_TASKS[task];
  const midi = start + dir * HARMONIC_DATA.intervals[right].semitones;
  const letters = dir * (Number(right.slice(1)) - 1);
  return { midi, startName: formatFigureToneName(start, 0), targetName: formatFigureToneName(midi, ((letters % 7) + 7) % 7) };
}

/** Zwei Töne nach Zeit (rechts = später) und Höhe. Das Fragezeichen steht auf halber Höhe, damit der Abstand nichts verrät. */
function buildGuideIntervalSVG(task, solved) {
  const { right, dir } = GUIDE_INTERVAL_TASKS[task];
  const { startName, targetName } = getGuideIntervalNames(task);
  const semitones = solved ? HARMONIC_DATA.intervals[right].semitones : 6;
  const height = 132;
  const startY = dir > 0 ? height - 22 : 22;
  // Über der Fläche etwas mehr Abstand, damit der Ton nicht auf dem Band sitzt
  const targetY = startY - dir * (task === "pad" ? 32 + semitones * 4 : semitones * 7.2);
  const x1 = { together: 165, pad: 165 }[task] ?? 84;
  const x2 = { together: 165, pad: 200 }[task] ?? 246;
  const pill = (id, step, x, y, text, role) => `<g data-kf-tone="${id}" data-x="${x}" data-y="${GUIDE_ROUND(y)}" data-kf-step="${step}"><g>` +
    `<rect class="kf-mark is-${role}" x="${x - 26}" y="${GUIDE_ROUND(y - 17)}" width="52" height="34" rx="17"/>` +
    `<text class="kf-mark-text is-${role} is-big" x="${x}" y="${GUIDE_ROUND(y + 5.5)}">${escapeHtml(text)}</text></g></g>`;
  const isStacked = x1 === x2;
  const line = isStacked || task === "pad"
    ? `<path class="kf-ghost" d="M${x2} ${startY - dir * 19}V${GUIDE_ROUND(targetY + dir * 19)}"/>`
    : `<path class="kf-ghost" d="M${x1 + 30} ${startY}L${x2 - 30} ${GUIDE_ROUND(targetY)}"/>`;
  const midY = GUIDE_ROUND((startY + targetY) / 2);
  const label = solved ? escapeHtml(formatFigureSemitoneText(semitones)) : "";
  const labelSvg = isStacked || task === "pad"
    ? `<text class="kf-degree is-start" x="${x2 + 34}" y="${isStacked ? midY + 4 : GUIDE_ROUND(targetY + 4)}">${label}</text>`
    : `<text class="kf-degree" x="165" y="${GUIDE_ROUND(midY - dir * 27 + 4)}">${label}</text>`;
  const pad = task === "pad" ? `<rect class="kf-band is-root" x="8" y="${startY - 17}" width="${KFIG_WIDTH - 16}" height="34" rx="17"/>` : "";
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} ${height}" aria-hidden="true" focusable="false">${pad}${line}${labelSvg}` +
    pill("start", 0, task === "pad" ? 44 : x1, startY, startName, "root") +
    pill("target", 1, x2, targetY, solved ? targetName : "?", solved ? getFigureToneRole(right.slice(1)) : "ask") + "</svg>";
}

function playGuideInterval({ task, answer }, mark) {
  const { start, dir } = GUIDE_INTERVAL_TASKS[task];
  const { semitones } = HARMONIC_DATA.intervals[answer];
  if (task === "pad") {
    const { currentId, baseAt } = startKnowledgePlayback();
    audioEngine.playDroneIntervalCue([midiToNote(start - 12), midiToNote(start)], [midiToNote(start + semitones)],
      { delayMs: 900, padDurSec: 2.8, pianoDurSec: 1.4 });
    followKnowledgeSteps(mark, currentId, baseAt, [0, 900], 2800);
    return;
  }
  // playKnowledgeInterval zählt vom tieferen Ton, hier ist 0 immer der Ausgangston
  playKnowledgeInterval(semitones, { up: "asc", down: "desc", together: "harm" }[task], {
    lowMidi: dir > 0 ? start : start - semitones,
    onStep: step => mark(step < 0 || dir > 0 ? step : 1 - step)
  });
}

registerGuideQuiz("guide-interval-quiz", {
  tasks: () => {
    const copy = getLocalizedCategoryHelpGuide("interval").quiz;
    return Object.entries(GUIDE_INTERVAL_TASKS).map(([value, { right }]) => ({ value, label: copy[value].name, right }));
  },
  answers: () => GUIDE_INTERVAL_CHOICES.map(key => {
    const def = getLocalizedIntervalDef(key);
    return { value: key, label: def.symbol, sub: def.short, name: def.label };
  }),
  copy: () => getLocalizedCategoryHelpGuide("interval").quiz,
  stage: ({ task, solved }) => {
    const { startName, targetName } = getGuideIntervalNames(task);
    return { html: buildGuideIntervalSVG(task, solved), label: `${getLocalizedCategoryHelpGuide("interval").quiz[task].name}: ${startName}, ${solved ? targetName : "?"}` };
  },
  play: playGuideInterval
});

// ---------- Intervalle: Stufen auf der Klaviatur ----------

// Stufennummern aus getIntervalPoolForLevel
const GUIDE_INTERVAL_LEVELS = Object.freeze({
  major: { triad: 1, lower: 2, upper: 3, full: 4 },
  minor: { triad: 6, lower: 7, upper: 8, full: 9 },
  range: { fifth: 11, octave: 12, tritone: 13 },
  chromatic: { all: 5 }
});

function getGuideIntervalTones({ kind, scope }) {
  return getIntervalPoolForLevel(GUIDE_INTERVAL_LEVELS[kind][scope]).map(key => {
    const semitones = HARMONIC_DATA.intervals[key].semitones;
    const number = key === "TT" ? 4 : Number(key.slice(1));
    return {
      midi: 60 + semitones, id: key, degree: formatIntervalSymbol(key), role: key === "TT" ? "color" : getFigureToneRole(number),
      name: formatFigureToneName(60 + semitones, (number - 1) % 7)
    };
  });
}

registerKnowledgeFigure("guide-interval-levels", {
  initial: () => ({ kind: "major", scope: "triad" }),
  select: (figState, key) => {
    const scopes = Object.keys(GUIDE_INTERVAL_LEVELS[figState.kind]);
    if (key === "kind" && !scopes.includes(figState.scope)) figState.scope = scopes[0];
  },
  controls: ({ kind }) => {
    const copy = getLocalizedCategoryHelpGuide("interval").levels;
    const group = (key, label, values) => ({ key, label, variant: "words", options: values.map(value => ({ value, label: copy[value].name || copy[value] })) });
    const scopes = Object.keys(GUIDE_INTERVAL_LEVELS[kind]);
    return [group("kind", copy.kind, Object.keys(GUIDE_INTERVAL_LEVELS)), ...(scopes.length > 1 ? [group("scope", copy.scope, scopes)] : [])];
  },
  stage: figState => {
    const tones = getGuideIntervalTones(figState);
    return { html: buildFigureKeyboardSVG({ low: 60, high: 74, tones, rows: 0 }), label: describeFigureKeyboard(tones) };
  },
  caption: ({ scope }) => getLocalizedCategoryHelpGuide("interval").levels[scope].text,
  actions: () => [{ id: "play", label: tr("▶ Anhören", "▶ Listen") }],
  play: (figState, action, mark) => playKnowledgeScale(getGuideIntervalTones(figState).map(tone => midiToNote(tone.midi)), { bassNote: null, onStep: mark })
});

// ---------- Intervalle: Kürzel ----------

const GUIDE_SYMBOL_KEYS = Object.freeze(["P5", "M3", "m3", "TT"]);

/** Kürzel in Buchstabe und Zahl zerlegt, darunter zwölf Halbtöne, davon so viele gefüllt, wie das Intervall groß ist */
function buildGuideSymbolSVG(key) {
  const copy = getLocalizedCategoryHelpGuide("interval").symbols;
  const { semitones } = HARMONIC_DATA.intervals[key];
  const parts = key === "TT"
    ? [["TT", getLocalizedIntervalDef(key).label]]
    : formatIntervalSymbol(key).match(/\d+[ªº]?|[^\dªº]+/g).map(part =>
      [part, /\d/.test(part) ? getIntervalsReferenceCopy().numberNames[key.slice(1)] : copy.qualities[key[0]]]);
  const cellW = KFIG_WIDTH / 12;
  const tiles = parts.map(([part, label], i) => {
    const x = KFIG_WIDTH / 2 + (i - (parts.length - 1) / 2) * 104;
    return `<rect class="kf-block" x="${x - 30}" y="2" width="60" height="50" rx="12"/><text class="kf-symbol" x="${x}" y="37">${escapeHtml(part)}</text>` +
      `<text class="kf-degree" x="${x}" y="72">${escapeHtml(label)}</text>`;
  }).join("");
  const cells = Array.from({ length: 12 }, (_, i) =>
    `<rect class="kf-block${i < semitones ? " is-on" : ""}" x="${GUIDE_ROUND(i * cellW + 2)}" y="88" width="${GUIDE_ROUND(cellW - 4)}" height="18" rx="5"/>`).join("");
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} 126" aria-hidden="true" focusable="false">${tiles}${cells}` +
    `<text class="kf-line-text" x="${GUIDE_ROUND(semitones * cellW / 2)}" y="122">${escapeHtml(formatFigureSemitoneText(semitones))}</text></svg>`;
}

registerKnowledgeFigure("guide-interval-symbols", {
  initial: () => ({ symbol: "M3" }),
  controls: () => [{
    key: "symbol", label: getLocalizedCategoryHelpGuide("interval").symbols.group,
    options: GUIDE_SYMBOL_KEYS.map(key => ({ value: key, label: formatIntervalSymbol(key), name: nameWithVisibleText(formatIntervalSymbol(key), getLocalizedIntervalDef(key).label) }))
  }],
  stage: ({ symbol }) => ({
    html: buildGuideSymbolSVG(symbol),
    label: `${formatIntervalSymbol(symbol)}: ${getLocalizedIntervalDef(symbol).label}, ${formatFigureSemitoneText(HARMONIC_DATA.intervals[symbol].semitones)}`
  }),
  caption: ({ symbol }) => getLocalizedCategoryHelpGuide("interval").symbols[symbol],
  play: ({ symbol }) => playKnowledgeInterval(HARMONIC_DATA.intervals[symbol].semitones)
});

registerGuideLayout("interval", () => {
  const { more, quizNote, symbols } = getLocalizedCategoryHelpGuide("interval");
  const item = (section, name) => ({ category: "interval", section, name, text: more[section] });
  return [
    { heading: "try", figure: "guide-interval-quiz", note: quizNote },
    { heading: "levels", figure: "guide-interval-levels" },
    { heading: "symbols", figure: "guide-interval-symbols", note: symbols.note },
    {
      heading: "more",
      list: [
        item("intonation", tr("Intonation", "Intonation")),
        item("inner-hearing", tr("Stell dir die Quinte vor", "Imagine the fifth")),
        item("notation-intervals", tr("Intervalle lesen", "Reading intervals")),
        item("interval-custom", tr("Freie Tonart & Modi", "Custom Key & Modes")),
        item("sing-interval", tr("Intervalle treffen", "Sing Intervals")),
        item("midi-interval", tr("Intervalle spielen", "Play Intervals"))
      ]
    },
    { heading: "buttons", buttons: ["start", "singAlong", "compare", "loop", "listenOnly"] }
  ];
});

// ---------- Kadenzen: Probe-Aufgabe ----------

const GUIDE_CADENCE_CHOICES = Object.freeze(["I", "IV", "V", "vi"]); // wie in Stufe 1
const GUIDE_CADENCE_ENDINGS = Object.freeze({ authentic: ["V", "I"], half: ["ii", "V"], deceptive: ["V", "vi"], plagal: ["IV", "I"] });
// Zieltonart: Grundton, Folge dort, Name aus getKeyDisplayName
const GUIDE_CADENCE_KEYS = Object.freeze({
  G: { root: 55, tonality: "major", code: "G", bars: ["ii", "IV", "V", "I"] },
  F: { root: 53, tonality: "major", code: "F", bars: ["ii", "IV", "V", "I"] },
  Am: { root: 57, tonality: "minor", code: "A", bars: ["VI", "iv", "V", "i"] }
});
const GUIDE_CADENCE_TASKS = Object.freeze({
  last: { right: "V", hidden: [3], bars: answer => ["I", "vi", "IV", answer] },
  random: { right: "vi", hidden: [1], bars: answer => ["I", answer, "IV", "V"] },
  ending: { right: "half", hidden: [2, 3], bars: answer => ["I", "vi", ...GUIDE_CADENCE_ENDINGS[answer]] },
  key: { right: "G", hidden: [4, 5, 6, 7], bars: answer => ["I", "IV", "V", "I", ...GUIDE_CADENCE_KEYS[answer].bars] }
});

/** Akkorde einer Aufgabe mit Tönen und Anzeige, answer = eingesetzte Antwort */
function getGuideCadenceBars(task, answer) {
  return GUIDE_CADENCE_TASKS[task].bars(answer).map((degree, i) => {
    const def = getLocalizedDegreeDef(degree);
    return { degree, symbol: def.roman, ...buildChordNotes(task === "key" && i > 3 ? GUIDE_CADENCE_KEYS[answer].root : 60, def) };
  });
}

/** Stufen als {V} oder {♭II7} im Text, angezeigt in der gewählten Schreibweise */
function getGuideDegreeValues() {
  return Object.fromEntries(Object.keys(HARMONIC_DATA.degrees).map(key =>
    [key.replace(/b/g, "♭"), `<strong><bdi>${getLocalizedDegreeDef(key).roman}</bdi></strong>`]));
}

function getGuideKeyName(id) {
  return getKeyDisplayName(GUIDE_CADENCE_KEYS[id].code, GUIDE_CADENCE_KEYS[id].tonality);
}

/** Takte als Felder wie in der Übung, verdeckte tragen ein Fragezeichen */
function buildGuideBarsSVG({ symbols, hidden, solved, rowLabels = [] }) {
  const boxW = KFIG_WIDTH / 4;
  const labelH = rowLabels.length ? 20 : 0;
  const rowH = 54 + labelH;
  const rows = Math.ceil(symbols.length / 4);
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} ${rows * rowH + (rows - 1) * 6}" aria-hidden="true" focusable="false">` +
    rowLabels.map((label, row) => `<text class="kf-degree is-start" x="4" y="${row * (rowH + 6) + 13}">${escapeHtml(label)}</text>`).join("") +
    symbols.map((symbol, i) => {
      const x = GUIDE_ROUND((i % 4) * boxW + 3);
      const y = Math.floor(i / 4) * (rowH + 6) + labelH;
      const cls = !hidden.includes(i) ? "" : solved ? " is-on" : " is-ask";
      return `<g data-kf-step="${i}"><rect class="kf-block${cls}" x="${x}" y="${y + 1}" width="${GUIDE_ROUND(boxW - 6)}" height="52" rx="12"/>` +
        `<text class="kf-symbol is-bar${cls}" x="${GUIDE_ROUND(x + boxW / 2 - 3)}" y="${y + 34}">${escapeHtml(symbol)}</text></g>`;
    }).join("") + "</svg>";
}

function playGuideBars(bars, stepMs, mark) {
  playKnowledgeChordSequence(bars.map(({ bassNote, chordNotes }) => `${noteToMidi(bassNote)}:${chordNotes.map(noteToMidi).join(",")}`).join("|"), stepMs, mark);
}

registerGuideQuiz("guide-cadence-quiz", {
  hasLongAnswers: task => task === "ending",
  tasks: () => {
    const names = {
      last: tr("Letzter Akkord gesucht", "Find the Last Chord"), random: tr("Zufälliger Takt", "Random Bar"),
      ending: tr("Schlussarten", "Cadence Endings"), key: getLocalizedMixModeLabel("modulation")
    };
    return Object.entries(GUIDE_CADENCE_TASKS).map(([value, { right }]) => ({ value, label: names[value], right }));
  },
  answers: task => {
    if (task === "key") return Object.keys(GUIDE_CADENCE_KEYS).map(value => ({ value, label: getGuideKeyName(value) }));
    if (task === "ending") return Object.keys(GUIDE_CADENCE_ENDINGS).map(value => ({ value, label: getLocalizedCadenceEndingDef(value, "major").label }));
    return GUIDE_CADENCE_CHOICES.map(value => {
      const def = getLocalizedDegreeDef(value);
      return { value, label: def.roman, sub: def.short };
    });
  },
  copy: () => getLocalizedCategoryHelpGuide("cadence").quiz,
  values: getGuideDegreeValues,
  wrong: ({ task, answer }) => task === "ending" ? getLocalizedCategoryHelpGuide("cadence").quiz.endings[answer] : undefined,
  stage: ({ task, solved }) => {
    const { right, hidden } = GUIDE_CADENCE_TASKS[task];
    const symbols = getGuideCadenceBars(task, right).map((bar, i) => hidden.includes(i) && !solved ? "?" : bar.symbol);
    const rowLabels = task === "key" ? [getKeyDisplayName("C", "major"), solved ? getGuideKeyName(right) : "?"] : [];
    return { html: buildGuideBarsSVG({ symbols, hidden, solved, rowLabels }), label: [...rowLabels.slice(0, 1), symbols.join(" – "), ...rowLabels.slice(1)].join(": ") };
  },
  play: ({ task, answer }, mark) => playGuideBars(getGuideCadenceBars(task, answer), task === "key" ? 820 : 1000, mark)
});

// ---------- Kadenzen: Stufen ----------

/** Stammton eines Stufenakkords: 0 = Grundton der Tonart. V/V sitzt auf der zweiten Stufe. */
function getGuideDegreeLetter(degree) {
  if (degree === "V/V" || degree === "N6") return 1;
  const numeral = degree.replace(/^b/, "").match(/^[ivIV]+/)[0].toLowerCase();
  return ["i", "ii", "iii", "iv", "v", "vi", "vii"].indexOf(numeral);
}

/** Akkordname in C-Dur oder a-Moll, bei Umkehrungen mit Basston: „C/E“ */
function getGuideDegreeChordName(degree, isMinor) {
  const def = HARMONIC_DATA.degrees[degree];
  const root = (isMinor ? 57 : 60) + def.semitones;
  const letter = (isMinor ? 5 : 0) + getGuideDegreeLetter(degree);
  const suffix = { min: "m", dom7: "7", dim: "°", m7b5: "ø7", m7: "m7", maj7: "maj7" }[def.type] || "";
  const bass = (def.bassOffset - def.semitones + 12) % 12;
  const bassStep = { 3: 2, 4: 2, 6: 4, 7: 4, 10: 6 }[bass];
  return formatFigureToneName(root, letter % 7) + suffix + (bassStep ? `/${formatFigureToneName(root + bass, (letter + bassStep) % 7)}` : "");
}

function getGuideCadenceLevel({ tonality, level }) {
  const isMinor = tonality === "minor";
  const pool = getCadencePoolForLevel(Number(level), isMinor);
  const known = new Set(Array.from({ length: level - 1 }, (_, i) => getCadencePoolForLevel(i + 1, isMinor)).flat());
  return pool.map(degree => ({ degree, symbol: getLocalizedDegreeDef(degree).roman, chord: getGuideDegreeChordName(degree, isMinor), isNew: !known.has(degree) }));
}

registerKnowledgeFigure("guide-cadence-levels", {
  initial: () => ({ tonality: "major", level: "1" }),
  controls: () => [{
    key: "tonality", label: getLocalizedCategoryHelpGuide("cadence").levels.tonality,
    options: [{ value: "major", label: tr("Dur", "Major") }, { value: "minor", label: tr("Moll", "Minor") }]
  }, {
    key: "level", label: getLocalizedCategoryHelpGuide("cadence").levels.group, showLabel: true, variant: "levels",
    options: ["1", "2", "3", "4", "5"].map(value => ({ value, label: value }))
  }],
  stage: figState => {
    const chords = getGuideCadenceLevel(figState);
    const boxW = KFIG_WIDTH / 4;
    return {
      html: `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} ${Math.ceil(chords.length / 4) * 58}" aria-hidden="true" focusable="false">${chords.map((chord, i) => {
        const x = GUIDE_ROUND((i % 4) * boxW + 3);
        const y = Math.floor(i / 4) * 58 + 2;
        const mid = GUIDE_ROUND(x + boxW / 2 - 3);
        return `<g data-kf-step="${i}"><rect class="kf-block${chord.isNew ? " is-on" : ""}" x="${x}" y="${y}" width="${GUIDE_ROUND(boxW - 6)}" height="50" rx="12"/>` +
          `<text class="kf-symbol is-small${chord.isNew ? " is-on" : ""}" x="${mid}" y="${y + 24}">${escapeHtml(chord.symbol)}</text>` +
          `<text class="kf-line-text${chord.isNew ? " is-on" : ""}" x="${mid}" y="${y + 41}">${escapeHtml(chord.chord)}</text></g>`;
      }).join("")}</svg>`,
      label: chords.map(chord => `${chord.symbol} (${chord.chord})`).join(", ")
    };
  },
  caption: ({ tonality, level }) => {
    const copy = getLocalizedCategoryHelpGuide("cadence").levels;
    const values = getGuideDegreeValues();
    return fillGuideText(`${copy[tonality][level - 1]}${level === "1" ? "" : ` ${copy.marked}`}`, values);
  },
  actions: () => [{ id: "play", label: getLocalizedCategoryHelpGuide("cadence").levels.play }],
  // Nur die neuen Akkorde, nacheinander. Die Hervorhebung trifft ihren Platz im Bild.
  play: (figState, action, mark) => {
    const chords = getGuideCadenceLevel(figState);
    const added = chords.map((chord, i) => ({ ...chord, i })).filter(chord => chord.isNew);
    playGuideBars(added.map(({ degree }) => buildChordNotes(figState.tonality === "minor" ? 57 : 60, getLocalizedDegreeDef(degree))), 950,
      step => mark(step < 0 ? -1 : added[step]?.i ?? -1));
  }
});

registerGuideLayout("cadence", () => {
  const { more, labels } = getLocalizedCategoryHelpGuide("cadence");
  const item = (mode, section = mode) => ({ category: "cadence", section, name: getLocalizedMixModeLabel(mode), text: more[mode] });
  return [
    { heading: "try", figure: "guide-cadence-quiz" },
    { heading: "levels", figure: "guide-cadence-levels" },
    { heading: "more", list: [item("aural-cadence"), item("melody-chords"), item("jazz-progressions"), item("cadence-dictation")] },
    { heading: "buttons", buttons: ["tonic", "replayChord", "bassNote", "compare", "loop", "listenOnly"], note: labels }
  ];
});
