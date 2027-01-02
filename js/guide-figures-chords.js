// Lauscher – Anleitung zu Akkorden: Probe-Aufgabe, Akkordtypen je Stufe und Umkehrungen als Stapel.
// Aufbau und Bausteine: js/guide-figures.js. Texte: knowledge/guides/03-chords.js. Auswahl je Stufe aus js/notation.js.
"use strict";

const GUIDE_CHORD_ROOT = 60;
// seq: Reihenfolge der Töne, null = alle zugleich
const GUIDE_CHORD_TASKS = Object.freeze({
  up: { right: "min", seq: "up" },
  down: { right: "maj", seq: "down" },
  together: { right: "dim", seq: null },
  inversion: { right: "inv1", seq: null }
});

/** Töne von unten nach oben: { midi, degree, name, role }. answer = Akkordtyp oder Stellung */
function getGuideChordTones(task, answer) {
  const { midis, degrees } = task === "inversion"
    ? getGuideInversion("maj", answer, "triad")
    : { midis: getChordQualityVoicing(answer).offsets.map(offset => GUIDE_CHORD_ROOT + offset), degrees: getChordToneDegrees(answer) };
  return midis.map((midi, i) => ({ midi, degree: String(degrees[i]), name: formatFigureToneName(midi, (degrees[i] - 1) % 7), role: getFigureToneRole(degrees[i]) }));
}

function getGuideInversion(chordKey, inversion, spacing) {
  return buildChordVoicingForSpacing(GUIDE_CHORD_ROOT, chordKey, getLocalizedChordInversionDef(inversion).stepIndex, spacing, "C");
}

/** Akkordtöne nach Höhe, zerlegt auch nach Zeit. Ungelöst stehen die Fragezeichen in gleichem Abstand und verraten nichts. */
function buildGuideChordSVG(task, solved) {
  const { right, seq } = GUIDE_CHORD_TASKS[task];
  const tones = getGuideChordTones(task, right);
  const height = 130;
  const y = i => height - 17 - (solved ? (tones[i].midi - tones[0].midi) * 11.5 : i * 46);
  const x = i => !seq ? 165 : 62 + (seq === "up" ? i : tones.length - 1 - i) * 103;
  const gaps = tones.slice(1).map((tone, i) => {
    const line = seq
      ? `<path class="kf-ghost" d="M${x(i) + (seq === "up" ? 29 : -29)} ${GUIDE_ROUND(y(i) - 6)}L${x(i + 1) - (seq === "up" ? 29 : -29)} ${GUIDE_ROUND(y(i + 1) + 6)}"/>`
      : "";
    const label = solved ? formatFigureSemitones(tone.midi - tones[i].midi) : "";
    return line + `<text class="kf-degree${seq ? "" : " is-start"}" x="${seq ? GUIDE_ROUND((x(i) + x(i + 1)) / 2 + (seq === "up" ? -15 : 15)) : 206}" ` +
      `y="${GUIDE_ROUND((y(i) + y(i + 1)) / 2 + (seq ? -6 : 4))}">${escapeHtml(label)}</text>`;
  }).join("");
  const degrees = solved && !seq ? tones.map((tone, i) => `<text class="kf-degree" x="118" y="${GUIDE_ROUND(y(i) + 4)}">${escapeHtml(tone.degree)}</text>`).join("") : "";
  // Der Grundton steht in der Übung schon vorher da, bei Umkehrungen ist gerade er gefragt
  const isKnown = i => solved || (i === 0 && task !== "inversion");
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} ${height}" aria-hidden="true" focusable="false">${gaps}${degrees}${tones.map((tone, i) =>
    buildGuidePill({ id: i, step: seq ? i : undefined, x: x(i), y: y(i), h: 30, text: isKnown(i) ? tone.name : "?", role: isKnown(i) ? tone.role : "ask" })).join("")}</svg>`;
}

registerGuideQuiz("guide-chord-quiz", {
  tasks: () => {
    const copy = getLocalizedCategoryHelpGuide("chords").quiz;
    return Object.entries(GUIDE_CHORD_TASKS).map(([value, { right }]) => ({ value, label: copy[value].name, right }));
  },
  answers: task => (task === "inversion" ? CHORD_INVERSION_LEVELS[1].choices : CHORD_LEVEL_POOLS[1]).map(value => {
    const def = task === "inversion" ? getLocalizedChordInversionDef(value) : getLocalizedChordDef(value);
    return { value, label: def.symbol, sub: def.short, name: def.label };
  }),
  copy: () => getLocalizedCategoryHelpGuide("chords").quiz,
  stage: ({ task, solved }) => {
    const names = getGuideChordTones(task, GUIDE_CHORD_TASKS[task].right).map((tone, i) => solved || (i === 0 && task !== "inversion") ? tone.name : "?");
    return { html: buildGuideChordSVG(task, solved), label: `${getLocalizedCategoryHelpGuide("chords").quiz[task].name}: ${names.join(", ")}` };
  },
  play: ({ task, answer }, mark) => {
    const midis = getGuideChordTones(task, answer).map(tone => tone.midi);
    const { seq } = GUIDE_CHORD_TASKS[task];
    playKnowledgeChord({ offsets: midis.map(midi => midi - GUIDE_CHORD_ROOT), bassMidi: null, mode: seq ? `arp-${seq}` : "exact", onStep: seq ? mark : null });
  }
});

// ---------- Stufen ----------

// "entry" ist der Einstieg „Dur oder Moll“, er steht vor Stufe 1
const GUIDE_CHORD_TYPE_LEVELS = Object.freeze(["entry", "1", "2", "3", "4", "5"]);

function getGuideChordTypes(level) {
  const pools = GUIDE_CHORD_TYPE_LEVELS.map(value => CHORD_LEVEL_POOLS[value === "entry" ? CHORD_ENTRY_LEVEL : value]);
  return markGuideNewKeys(pools, GUIDE_CHORD_TYPE_LEVELS.indexOf(level)).map(({ key, isNew }) => ({ key, isNew, symbol: getLocalizedChordDef(key).symbol, sub: getLocalizedChordDef(key).short }));
}

/** Stellungen des zuletzt dazugekommenen Akkords dieser Stufe. Der tiefste Ton steigt von Stapel zu Stapel. */
function getGuideInversionColumns(level) {
  const { chordKeys, choices, voicing = "triad" } = CHORD_INVERSION_LEVELS[level];
  const chordKey = { 2: "min", 4: "dim" }[level] || chordKeys[0];
  return choices.map(key => {
    const { midis: raw, degrees } = getGuideInversion(chordKey, key, voicing);
    const shift = GUIDE_CHORD_ROOT + normalizePitchClass(raw[0]) - raw[0];
    const midis = raw.map(midi => midi + shift);
    return { label: getLocalizedChordInversionDef(key).symbol, tones: midis.map((midi, i) => ({ midi, name: formatFigureToneName(midi, (degrees[i] - 1) % 7), role: getFigureToneRole(degrees[i]) })) };
  });
}

/** Ein Stapel je Stellung, höhere Töne weiter oben. Der tiefste Ton steht auf der Linie mit dem Namen der Stellung. */
function buildGuideStacksSVG(columns) {
  const all = columns.flatMap(col => col.tones.map(tone => tone.midi));
  const low = Math.min(...all);
  const stepH = Math.min(6.4, 158 / (Math.max(...all) - low));
  const bottom = 22 + (Math.max(...all) - low) * stepH;
  const colW = KFIG_WIDTH / columns.length;
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} ${GUIDE_ROUND(bottom + 34)}" aria-hidden="true" focusable="false">${columns.map(({ label, tones }, col) => {
    const x = (col + 0.5) * colW;
    const y = tone => bottom - 8 - (tone.midi - low) * stepH;
    return `<g data-kf-step="${col}"><rect class="kf-block" x="${GUIDE_ROUND(x - colW / 2 + 4)}" y="2" width="${GUIDE_ROUND(colW - 8)}" height="${GUIDE_ROUND(bottom + 30)}" rx="12"/></g>` +
      `<path class="kf-ghost" d="M${x} ${GUIDE_ROUND(y(tones[0]))}V${GUIDE_ROUND(y(tones[tones.length - 1]))}"/>` +
      // Ein Ganzton Abstand wäre für zwei Pillen zu wenig, der obere Ton rückt dann zur Seite
      tones.map((tone, i) => buildGuidePill({ id: `${col}-${i}`, x: i && tone.midi - tones[i - 1].midi < 3 ? x + 20 : x, y: y(tone), w: 34, h: 17, text: tone.name, role: tone.role })).join("") +
      `<text class="kf-degree" x="${GUIDE_ROUND(x)}" y="${GUIDE_ROUND(bottom + 22)}">${escapeHtml(label)}</text>`;
  }).join("")}</svg>`;
}

registerKnowledgeFigure("guide-chord-levels", {
  initial: () => ({ kind: "types", type: "entry", inversion: "1" }),
  controls: ({ kind }) => {
    const copy = getLocalizedCategoryHelpGuide("chords").levels;
    return [
      { key: "kind", label: copy.kind, options: ["types", "inversions"].map(value => ({ value, label: copy[value] })) },
      kind === "types"
        ? { key: "type", label: copy.group, variant: "levels", options: GUIDE_CHORD_TYPE_LEVELS.map(value => value === "entry" ? { value, label: copy.entry, cls: "is-wide" } : { value, label: value }) }
        : { key: "inversion", label: copy.group, showLabel: true, variant: "levels", options: Object.keys(CHORD_INVERSION_LEVELS).map(value => ({ value, label: value })) }
    ];
  },
  stage: ({ kind, type, inversion }) => {
    if (kind === "types") {
      const tiles = getGuideChordTypes(type);
      return { html: buildGuideTilesSVG(tiles), label: tiles.map(({ symbol, sub }) => `${symbol} (${sub})`).join(", ") };
    }
    const columns = getGuideInversionColumns(inversion);
    return { html: buildGuideStacksSVG(columns), label: columns.map(({ label, tones }) => `${label}: ${tones.map(tone => tone.name).join(" ")}`).join(", ") };
  },
  caption: ({ kind, type, inversion }) => {
    const { typeTexts, inversionTexts, marked } = getLocalizedCategoryHelpGuide("chords").levels;
    return kind === "types" ? `${typeTexts[type]}${type === "entry" ? "" : ` ${marked}`}` : inversionTexts[inversion - 1];
  },
  actions: () => [{ id: "play", label: tr("▶ Anhören", "▶ Listen") }],
  // Akkordtypen: nur die neuen. Umkehrungen: eine Stellung nach der anderen
  play: ({ kind, type, inversion }, action, mark) => {
    const items = kind === "types"
      ? getGuideChordTypes(type).map(({ key, isNew }, step) => ({ isNew, step, midis: getChordQualityVoicing(key, type).offsets.map(offset => GUIDE_CHORD_ROOT + offset) })).filter(item => item.isNew)
      : getGuideInversionColumns(inversion).map(({ tones }, step) => ({ step, midis: tones.map(tone => tone.midi) }));
    playGuideSteps(items.map(({ midis, step }, i) => ({ ms: i * 1150, midis, dur: 1.15, kind: "cadence", step })), items.length * 1150 + 300, mark);
  }
});

registerGuideLayout("chords", () => {
  const { more } = getLocalizedCategoryHelpGuide("chords");
  const item = (section, name) => ({ category: "chords", section, name, text: more[section] });
  return [
    { heading: "try", figure: "guide-chord-quiz" },
    { heading: "levels", figure: "guide-chord-levels" },
    {
      heading: "more",
      list: [
        item("jazz-voicings", getLocalizedMixModeLabel("jazz-voicings")),
        item("chord-type-inversion", tr("Akkordtyp + Stellung", "Chord Quality + Inversion")),
        item("midi-chord", tr("Akkorde greifen", "Play Chords"))
      ]
    },
    { heading: "buttons", buttons: ["root", "bassNote", "compare", "loop", "listenOnly"] }
  ];
});
