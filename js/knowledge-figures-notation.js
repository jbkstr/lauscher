// Lauscher – Grafiken im Wissen „Notation & Schlüssel“: Linien und Schlüssel, Oktaven, Hilfslinien, Vorzeichen.
// Bausteine und Rahmen: js/knowledge-figures.js. Texte: knowledge/copy/notation.js.
"use strict";

const NOTATION_FIGURE_LINES = Object.freeze([0, 2, 4, 6, 8]);
const NOTATION_FIGURE_SPACES = Object.freeze([1, 3, 5, 7]);
const NOTATION_FIGURE_LEDGER = Object.freeze({ steps: [-6, -4, -2, 4, 10, 12, 14], buoys: [-4, -2, 10, 12] });
const NOTATION_FIGURE_DISTANCES = Object.freeze({ line: [2, 4, 6], space: [3, 5, 7], step: [2, 3, 4] });
// Je Tonart zuerst die veränderten Töne, am Ende einer davon mit Auflösungszeichen
const NOTATION_FIGURE_KEYS = Object.freeze({
  D: { steps: [1, 5, 8, 1], accidental: 1 },
  Eb: { steps: [4, 7, 3, 3], accidental: -1 }
});
const NOTATION_FIGURE_ACCIDENTALS = Object.freeze({
  sharp: [{ step: 1, accidental: 0 }, { step: 1, accidental: 1 }],
  flat: [{ step: 2, accidental: 0 }, { step: 2, accidental: -1 }],
  both: [{ step: 1, accidental: 1 }, { step: 2, accidental: -1 }]
});
const NOTATION_FIGURE_PIANO = Object.freeze({ low: 21, high: 108 });

// ---------- Baustein: Notenzeile ----------

/**
 * Notenzeile mit beschrifteten Noten im Maß der übrigen Notensysteme (js/notation.js).
 *   clef:        "treble", "bass", "alto", "tenor" oder null für Linien ohne Schlüssel
 *   notes:       [{ step, accidental, label, role, id, stack }] – stack = Plätze eines Akkords statt einer Note,
 *                 role färbt den Hof um die Note, id lässt sie beim Wechsel wandern
 *   low/high:    tiefster und höchster Platz, damit Bilder beim Wechsel gleich hoch bleiben
 *   lineNumbers: nummeriert die Linien am rechten Rand, markedStep hebt eine Linie hervor
 */
function buildFigureNotationStaffSVG({ clef, keySignatureId = "none", notes, low = -2, high = 10, lineNumbers = false, markedStep = null }) {
  const right = KFIG_WIDTH - (lineNumbers ? 18 : 4);
  const signature = clef ? getNotationKeySignatureSteps(clef, keySignatureId) : [];
  const first = clef ? 78 + signature.length * 11 : 44;
  const gap = Math.min(62, (right - 22 - first) / Math.max(1, notes.length - 1));
  const top = Math.min(40, notationStepToY(high) - 14);
  const labelY = Math.max(134, notationStepToY(low) + 20) + 8;
  const lines = NOTATION_FIGURE_LINES.map((step, i) => {
    const y = notationStepToY(step);
    return `<path class="kf-staff-line${step === markedStep ? " is-marked" : ""}" d="M4 ${y}H${right}"/>` +
      (lineNumbers ? `<text class="kf-line-text" x="${right + 10}" y="${y + 4}">${i + 1}</text>` : "");
  }).join("");
  const keys = signature.map((item, i) => getNotationAccidentalGlyphSVG(item.accidental, 54 + i * 11, notationStepToY(item.staffStep), 0.92)).join("");
  const marks = notes.map((note, i) => {
    const x = Number((first + i * gap).toFixed(1));
    const y = notationStepToY(note.step);
    const toItem = step => getNotationNoteFromStaffStep(clef || "treble", step, note.accidental || 0, keySignatureId);
    const item = note.stack ? { isChord: true, chordTones: note.stack.map(toItem) } : toItem(note.step);
    return `<g data-kf-step="${i}"><g data-kf-tone="${note.id ?? i}" data-x="${x}" data-y="${y}"><g>` +
      `<circle class="kf-staff-halo${note.role ? ` is-${note.role}` : ""}" cx="${x}" cy="${y}" r="11"/>${buildNotationNoteGlyph(item, x).html}</g></g>` +
      (note.label ? `<text class="kf-staff-label" x="${x}" y="${labelY}">${escapeHtml(note.label)}</text>` : "") + "</g>";
  }).join("");
  return `<svg class="kf-svg kf-notation-staff" viewBox="0 ${top} ${KFIG_WIDTH} ${labelY + 6 - top}" aria-hidden="true" focusable="false">` +
    `${lines}${clef ? getNotationClefGlyphSVG(clef, 20, 1, 1) : ""}${keys}${marks}</svg>`;
}

/** Note auf einem Platz samt oktavgenauem Namen in der Schreibweise der App */
function getFigureStaffNote(clef, step, more = {}, keySignatureId = "none") {
  const item = getNotationNoteFromStaffStep(clef, step, more.accidental || 0, keySignatureId);
  return { step, ...more, label: item.octaveName, midi: item.midi };
}

function describeFigureStaff(clefName, notes) {
  return tf("{clef}: {notes}", "{clef}: {notes}", { clef: clefName, notes: notes.map(note => note.label).join(", ") });
}

function getFigureClefName(clef) {
  return {
    treble: tr("Violinschlüssel", "Treble Clef"), bass: tr("Bassschlüssel", "Bass Clef"),
    alto: tr("Altschlüssel", "Alto Clef"), tenor: tr("Tenorschlüssel", "Tenor Clef")
  }[clef];
}

function getFigureClefOptions(clefs) {
  // „Bass“, „Alt“, „Tenor“ sind sonst Stimmlagen: wo der Schlüssel anders heißt, steht hier sein Name
  const names = {
    treble: tr("Violin", "Treble"),
    bass: tr("Bass", "Bass", {
      fr: "Fa", es: "Fa", pt: "Fá", da: "F", no: "F", fi: "F", pl: "Basowy", cs: "Basový", tr: "Fa", uk: "Басовий", el: "Φα", ar: "فا", ja: "ヘ音", ko: "낮은"
    }),
    alto: tr("Alt", "Alto", {
      fr: "Ut 3", es: "Do 3.ª", pt: "Dó 3ª", pl: "Altowy", cs: "Altový", uk: "Альтовий"
    }),
    tenor: tr("Tenor", "Tenor", {
      fr: "Ut 4", es: "Do 4.ª", pt: "Dó 4ª", pl: "Tenorowy", cs: "Tenorový", uk: "Теноровий"
    })
  };
  return clefs.map(clef => ({ value: clef, label: names[clef] }));
}

function playFigureNotes(notes, mark, stepMs = 620) {
  playKnowledgeChordSequence(notes.map(note => note.midi).join("|"), stepMs, mark);
}

// ---------- 1. Linien, Räume und warum es Schlüssel gibt ----------

function getNotationWhyClefNotes(clef) {
  return Array.from({ length: 9 }, (_, step) => clef === "none"
    ? { step }
    : getFigureStaffNote(clef, step, { role: step === NOTATION_CLEFS[clef].anchorStep ? "root" : "" }));
}

registerKnowledgeFigure("notation-why-clef", {
  initial: () => ({ clef: "none" }),
  controls: () => [{
    key: "clef",
    label: tr("Notenschlüssel", "Clef"),
    options: [{ value: "none", label: tr("Ohne Schlüssel", "No clef") }, ...getFigureClefOptions(["treble", "bass"])]
  }],
  stage: ({ clef }) => {
    const notes = getNotationWhyClefNotes(clef);
    const isOpen = clef === "none";
    return {
      html: buildFigureNotationStaffSVG({
        clef: isOpen ? null : clef, notes, low: 0, high: 8, lineNumbers: true, markedStep: isOpen ? null : NOTATION_CLEFS[clef].anchorStep
      }),
      label: isOpen
        ? tr("Fünf Linien mit neun Noten aufwärts, abwechselnd auf Linie und Zwischenraum, ohne Namen", "Five lines with nine rising notes, alternating between line and space, without names")
        : describeFigureStaff(getFigureClefName(clef), notes)
    };
  },
  caption: ({ clef }) => {
    const copy = getLocalizedNotationReferenceCopy();
    if (clef === "none") return copy.sec1Captions.none;
    const { anchorStep } = NOTATION_CLEFS[clef];
    return copy.sec1Captions.clef.replace("{anchor}", `<strong>${getFigureStaffNote(clef, anchorStep).label}</strong>`).replace("{line}", anchorStep / 2 + 1);
  },
  actions: ({ clef }) => clef === "none" ? [] : getFigureListenAction(),
  play: ({ clef }, id, mark) => {
    if (clef === "none") audioEngine.stopPlayback();
    else playFigureNotes(getNotationWhyClefNotes(clef), mark, 380);
  }
});

// ---------- 2. Oktaven ----------

/** Weiße Tasten einer Oktave, soweit das Klavier sie hat: [{ midi, letter }] */
function getNotationOctaveKeys(octave) {
  return [["C", 0], ["D", 2], ["E", 4], ["F", 5], ["G", 7], ["A", 9], ["B", 11]]
    .map(([letter, pc]) => ({ letter, midi: (Number(octave) + 1) * 12 + pc }))
    .filter(({ midi }) => midi >= NOTATION_FIGURE_PIANO.low);
}

/** Ganze Klaviatur mit markierter Oktave, darunter dieselbe Oktave groß mit Namen */
function buildNotationOctaveSVG(octave) {
  const n = value => Number(value.toFixed(1));
  const { low, high } = NOTATION_FIGURE_PIANO;
  const midis = Array.from({ length: high - low + 1 }, (_, i) => low + i);
  const whites = midis.filter(m => !isFigureBlackKey(m));
  const keyW = KFIG_WIDTH / whites.length;
  const isInside = m => Math.floor(m / 12) - 1 === Number(octave);
  const small = whites.map((m, i) => `<rect class="kf-key kf-white${isInside(m) ? " is-root" : ""}" x="${n(i * keyW)}" y="2" width="${n(keyW)}" height="34"/>`).join("") +
    midis.filter(isFigureBlackKey).map(m => `<rect class="kf-key kf-black" x="${n((whites.indexOf(m - 1) + 1) * keyW - 1.9)}" y="2" width="3.8" height="21"/>`).join("");

  const keys = getNotationOctaveKeys(octave);
  const bigW = 38;
  const bigLeft = (KFIG_WIDTH - keys.length * bigW) / 2;
  const top = 62;
  const from = whites.indexOf(keys[0].midi) * keyW;
  const to = from + keys.length * keyW;
  const zoom = `<path class="kf-line" d="M${n(from)} 38L${n(bigLeft)} ${top - 2}M${n(to)} 38L${n(bigLeft + keys.length * bigW)} ${top - 2}"/>`;
  const big = keys.map(({ letter, midi }, i) => {
    const x = bigLeft + i * bigW;
    return `<rect class="kf-key kf-white${letter === "C" ? " is-root" : ""}" x="${n(x + 0.75)}" y="${top}" width="${bigW - 1.5}" height="74" rx="3"/>` +
      `<text class="kf-key-name" x="${n(x + bigW / 2)}" y="${top + 62}">${escapeHtml(formatNotationOctaveName(letter, 0, Number(octave)))}</text>`;
  }).join("") + keys.slice(1).map(({ midi }, i) => isFigureBlackKey(midi - 1)
    ? `<rect class="kf-key kf-black" x="${n(bigLeft + (i + 1) * bigW - 11)}" y="${top}" width="22" height="42" rx="3"/>` : "").join("");
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} ${top + 76}" aria-hidden="true" focusable="false">${small}${zoom}${big}</svg>`;
}

/** „c' – h'“ und dasselbe in der jeweils anderen Schreibweise */
function getNotationOctaveRange(octave) {
  const keys = getNotationOctaveKeys(octave);
  const ends = [keys[0].letter, keys[keys.length - 1].letter];
  const range = ends.map(letter => formatNotationOctaveName(letter, 0, Number(octave))).join(" – ");
  const scientific = ends.map(letter => `${letter}${octave}`).join(" – ");
  return range === scientific ? range : `${range} (${scientific})`;
}

registerKnowledgeFigure("notation-octaves", {
  stageFirst: true,
  initial: () => ({ octave: 4 }),
  controls: () => [{
    key: "octave",
    label: tr("Oktave", "Octave"),
    variant: "quad",
    options: [0, 1, 2, 3, 4, 5, 6, 7].map(octave => ({ value: octave, label: formatNotationOctaveName("C", 0, octave), ltr: true }))
  }],
  stage: ({ octave }) => ({
    html: buildNotationOctaveSVG(octave),
    label: tf("Klaviatur mit markierter Oktave {range}", "Keyboard with the octave {range} marked", { range: getNotationOctaveRange(octave) })
  }),
  caption: ({ octave }) => {
    const { name, text } = getLocalizedNotationReferenceCopy().sec2Octaves[octave];
    return `<span class="k-figure-heading">${name}</span><span class="k-figure-meta" dir="ltr">${getNotationOctaveRange(octave)}</span><p>${text}</p>`;
  },
  play: ({ octave }) => playKnowledgeChordSequence(String(getNotationOctaveKeys(octave)[0].midi))
});

// ---------- 3. Notenschlüssel ----------

function getNotationClefNotes(clef, view) {
  const { anchorStep, anchorDiatonicIndex } = NOTATION_CLEFS[clef];
  if (view === "middle") return [getFigureStaffNote(clef, anchorStep + 28 - anchorDiatonicIndex, { role: "third", id: "middle" })];
  return (view === "lines" ? NOTATION_FIGURE_LINES : NOTATION_FIGURE_SPACES)
    .map(step => getFigureStaffNote(clef, step, { role: step === anchorStep ? "root" : "" }));
}

registerKnowledgeFigure("notation-clefs", {
  initial: () => ({ clef: "treble", view: "lines" }),
  controls: () => [{
    key: "clef", label: tr("Notenschlüssel", "Clef"), options: getFigureClefOptions(["treble", "bass", "alto", "tenor"])
  }, {
    key: "view",
    label: tr("Ansicht", "View"),
    options: [
      { value: "lines", label: tr("Linien", "Lines") },
      { value: "spaces", label: tr("Zwischenräume", "Spaces") },
      { value: "middle", label: tr("Mittleres C", "Middle C") }
    ]
  }],
  stage: ({ clef, view }) => {
    const notes = getNotationClefNotes(clef, view);
    return {
      html: buildFigureNotationStaffSVG({ clef, notes, markedStep: NOTATION_CLEFS[clef].anchorStep }),
      label: describeFigureStaff(getFigureClefName(clef), notes)
    };
  },
  caption: ({ clef, view }) => {
    const copy = getLocalizedNotationReferenceCopy();
    const anchor = `<strong>${getFigureStaffNote(clef, NOTATION_CLEFS[clef].anchorStep).label}</strong>`;
    if (view === "middle") return copy.sec3Middle[clef].replace("{anchor}", getNotationClefNotes(clef, view)[0].label);
    const mnemonic = copy.sec3Mnemonics[`${clef}${view === "lines" ? "Lines" : "Spaces"}`];
    return copy.sec3Captions[clef].replace("{anchor}", anchor) + (mnemonic ? `<br>${mnemonic}` : "");
  },
  actions: getFigureListenAction,
  play: ({ clef, view }, id, mark) => playFigureNotes(getNotationClefNotes(clef, view), mark)
});

// ---------- 4. Hilfslinien ----------

function getNotationLedgerNotes(clef) {
  return NOTATION_FIGURE_LEDGER.steps.map(step => getFigureStaffNote(clef, step, { role: NOTATION_FIGURE_LEDGER.buoys.includes(step) ? "third" : "" }));
}

registerKnowledgeFigure("notation-ledger", {
  initial: () => ({ clef: "treble" }),
  controls: () => [{ key: "clef", label: tr("Notenschlüssel", "Clef"), options: getFigureClefOptions(["treble", "bass"]) }],
  stage: ({ clef }) => {
    const notes = getNotationLedgerNotes(clef);
    return { html: buildFigureNotationStaffSVG({ clef, notes, low: -6, high: 14 }), label: describeFigureStaff(getFigureClefName(clef), notes) };
  },
  caption: ({ clef }) => getLocalizedNotationReferenceCopy().sec4Caption
    .replace("{buoys}", getNotationLedgerNotes(clef).filter(note => note.role).map(note => `<strong>${note.label}</strong>`).join(", ")),
  actions: getFigureListenAction,
  play: ({ clef }, id, mark) => playFigureNotes(getNotationLedgerNotes(clef), mark, 520)
});

registerKnowledgeFigure("notation-distance", {
  initial: () => ({ kind: "line" }),
  controls: () => [{
    key: "kind",
    label: tr("Abstand", "Distance"),
    options: [
      { value: "line", label: tr("Linie zu Linie", "Line to line") },
      { value: "space", label: tr("Raum zu Raum", "Space to space") },
      { value: "step", label: tr("Linie zu Raum", "Line to space") }
    ]
  }],
  stage: ({ kind }) => {
    const notes = NOTATION_FIGURE_DISTANCES[kind].map(step => getFigureStaffNote("treble", step));
    return { html: buildFigureNotationStaffSVG({ clef: "treble", notes, low: 0, high: 8 }), label: describeFigureStaff(getFigureClefName("treble"), notes) };
  },
  caption: ({ kind }) => getLocalizedNotationReferenceCopy().sec4DistCaptions[kind],
  actions: getFigureListenAction,
  play: ({ kind }, id, mark) => playFigureNotes(NOTATION_FIGURE_DISTANCES[kind].map(step => getFigureStaffNote("treble", step)), mark)
});

// ---------- 5. Vorzeichen ----------

/** Zwei Noten der Vorzeichen-Grafik: Name ohne Oktave für die Taste, mit Oktave unter der Note */
function getNotationAccidentalNotes(kind) {
  return NOTATION_FIGURE_ACCIDENTALS[kind].map(({ step, accidental }, i) => {
    const note = getFigureStaffNote("treble", step, { accidental, id: `${i}`, role: accidental ? "third" : "" });
    return { ...note, name: formatFigureToneName(note.midi, step + 2) };
  });
}

registerKnowledgeFigure("notation-accidentals", {
  initial: () => ({ kind: "sharp" }),
  controls: () => [{
    key: "kind",
    label: tr("Vorzeichen", "Accidental"),
    options: [
      { value: "sharp", label: tr("Kreuz ♯", "Sharp ♯") },
      { value: "flat", label: tr("Be ♭", "Flat ♭") },
      { value: "both", label: tr("Gleiche Taste", "Same key") }
    ]
  }],
  stage: ({ kind }) => {
    const notes = getNotationAccidentalNotes(kind);
    const [from, to] = notes;
    const isSame = kind === "both";
    const name = isSame ? `${from.name} = ${to.name}` : to.name;
    return {
      html: buildFigureNotationStaffSVG({ clef: "treble", notes, low: 0, high: 8 }) + buildFigureKeyboardSVG({
        low: 60, high: 71, rows: 1,
        tones: [{ midi: to.midi, name, role: "third", id: "key", step: false }],
        moves: isSame ? [] : [{ from: from.midi, to: to.midi, ghost: true }]
      }),
      label: isSame
        ? tf("{from} und {to} im Notensystem auf verschiedenen Plätzen, auf der Klaviatur dieselbe schwarze Taste", "{from} and {to} on different places of the staff, but the same black key on the keyboard", { from: from.name, to: to.name })
        : tf("Aus {from} wird {to}, im Notensystem und auf der Klaviatur", "{from} becomes {to}, on the staff and on the keyboard", { from: from.name, to: to.name })
    };
  },
  caption: ({ kind }) => {
    const [from, to] = getNotationAccidentalNotes(kind);
    return getLocalizedNotationReferenceCopy().sec5Captions[kind]
      .replace("{from}", `<strong>${from.name}</strong>`).replace("{to}", `<strong>${to.name}</strong>`);
  },
  actions: getFigureListenAction,
  play: ({ kind }, id, mark) => playFigureNotes(getNotationAccidentalNotes(kind), mark, 900)
});

// ---------- 6. Generalvorzeichen ----------

function getNotationKeySignatureNotes(key) {
  const { steps, accidental } = NOTATION_FIGURE_KEYS[key];
  return steps.map((step, i) => {
    const isLast = i === steps.length - 1;
    return getFigureStaffNote("treble", step, { accidental: isLast ? 0 : accidental, role: isLast ? "" : "third" }, key);
  });
}

registerKnowledgeFigure("notation-key-signature", {
  initial: () => ({ key: "D" }),
  controls: () => [{
    key: "key", label: tr("Tonart", "Key"), options: [{ value: "D", label: tr("D-Dur", "D major") }, { value: "Eb", label: tr("Es-Dur", "E♭ major") }]
  }],
  stage: ({ key }) => {
    const notes = getNotationKeySignatureNotes(key);
    return {
      html: buildFigureNotationStaffSVG({ clef: "treble", keySignatureId: key, notes, low: 0, high: 8 }),
      label: describeFigureStaff(getFigureClefName("treble"), notes)
    };
  },
  caption: ({ key }) => getLocalizedNotationReferenceCopy().sec6Captions[key],
  actions: getFigureListenAction,
  play: ({ key }, id, mark) => playFigureNotes(getNotationKeySignatureNotes(key), mark)
});
