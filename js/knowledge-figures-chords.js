// Lauscher – Grafiken im Wissen „Akkorde“: Terzen stapeln, Lexikon, Umkehrungen, Stufenakkorde und Stimmführung.
// Bausteine und Rahmen: js/knowledge-figures.js. Texte: knowledge/copy/chords.js und knowledge/chords.js.
"use strict";

const CHORD_FIGURE_TRIADS = Object.freeze({
  maj: { offsets: [0, 4, 7], degrees: ["1", "3", "5"] },
  min: { offsets: [0, 3, 7], degrees: ["1", "♭3", "5"] },
  dim: { offsets: [0, 3, 6], degrees: ["1", "♭3", "♭5"] },
  aug: { offsets: [0, 4, 8], degrees: ["1", "3", "♯5"] }
});

// Akkordsymbole der Lexikon-Kacheln. Sie gelten in allen Sprachen.
const CHORD_LEXICON_SYMBOLS = Object.freeze({
  maj: "C", min: "Cm", dim: "C°", aug: "C+", sus4: "Csus4", sus2: "Csus2", 5: "C5", 6: "C6", m6: "Cm6", add9: "Cadd9",
  7: "C7", maj7: "Cmaj7", m7: "Cm7", m7b5: "Cm7♭5", dim7: "C°7", mMaj7: "Cm(maj7)", maj9: "Cmaj9", "7b9": "C7♭9", "7s9": "C7♯9"
});

// Letter = Stammton (0 = C … 6 = H). Der wandernde Ton behält seine id, damit man ihn springen sieht.
const CHORD_FIGURE_INVERSIONS = Object.freeze([
  { tones: [[60, 0, "1"], [64, 2, "3"], [67, 4, "5"]], moves: [], sound: "48:60,64,67" },
  { tones: [[64, 2, "3"], [67, 4, "5"], [72, 0, "1"]], moves: [{ from: 60, to: 72, ghost: true }], sound: "52:64,67,72" },
  { tones: [[67, 4, "5"], [72, 0, "1"], [76, 2, "3"]], moves: [{ from: 64, to: 76, ghost: true }], sound: "55:67,72,76" },
  { tones: [[65, 3, "♭7"], [67, 4, "1"], [71, 6, "3"], [74, 1, "5"]], moves: [{ from: 65, to: 64 }], sound: "53:65,67,71,74|52:64,67,72" }
]);

const CHORD_FIGURE_WALKDOWN = Object.freeze({
  sound: "48:60,64,67|47:59,62,67|45:60,64,69|43:60,64,67|41:60,65,69",
  bass: [[48, 0], [47, 6], [45, 5], [43, 4], [41, 3]]
});

const CHORD_FIGURE_VOICE_LEADING = Object.freeze({
  jumpy: "48:60,64,67|45:57,60,64|41:53,57,60|43:55,59,62|48:60,64,67",
  smooth: "48:60,64,67|45:60,64,69|41:60,65,69|43:59,62,67|48:60,64,67"
});

function getChordFigureDegrees(key) {
  const copy = getLocalizedChordsReferenceCopy();
  return key === "minor" ? copy.sec4MinorDegrees : copy.sec4MajorDegrees;
}

function formatFigureSlash(chordLabel, bassMidi, bassLetter) {
  return `${chordLabel}/${formatFigureToneName(bassMidi, bassLetter)}`;
}

// ---------- 1. Terzen stapeln ----------

registerKnowledgeFigure("chord-build", {
  initial: () => ({ quality: "maj" }),
  controls: () => [{
    key: "quality",
    label: tr("Dreiklang", "Triad"),
    options: [
      { value: "maj", label: tr("Dur", "Major") },
      { value: "min", label: tr("Moll", "Minor") },
      { value: "dim", label: tr("Vermindert", "Diminished") },
      { value: "aug", label: tr("Übermäßig", "Augmented") }
    ]
  }],
  stage: ({ quality }) => {
    const tones = buildFigureChordTones({ rootMidi: 60, ...CHORD_FIGURE_TRIADS[quality] });
    const midis = tones.map(tone => tone.midi);
    return {
      html: buildFigureKeyboardSVG({
        low: 60, high: 72, tones, rows: 2,
        brackets: [...buildFigureStackBrackets(midis), { from: midis[0], to: midis[2], label: formatFigureSemitones(midis[2] - midis[0]), level: 1 }]
      }),
      label: describeFigureKeyboard(tones)
    };
  },
  caption: ({ quality }) => getLocalizedChordsReferenceCopy().sec1Captions[quality],
  actions: () => {
    const copy = getLocalizedChordsReferenceCopy();
    return [{ id: "build", label: copy.sec1BtnBuild }, { id: "compare", label: copy.sec1BtnCompare }];
  },
  play: ({ quality }, id, mark) => {
    if (id === "compare") playKnowledgeChordSequence("48:60,64,67|48:60,63,67|48:60,64,67", 1050);
    else playKnowledgeChord({ offsets: CHORD_FIGURE_TRIADS[quality].offsets, mode: id || "block", onStep: id ? mark : null });
  }
});

// ---------- 2. Lexikon ----------

function getChordLexiconEntry(id) {
  return getLocalizedChordsEncyclopedia().find(entry => entry.id === id);
}

registerKnowledgeFigure("chord-lexicon", {
  stageFirst: true,
  initial: () => ({ chord: "maj" }),
  controls: () => {
    const copy = getLocalizedChordsReferenceCopy();
    const all = getLocalizedChordsEncyclopedia();
    return [["triad", copy.filterTriad], ["sus", copy.filterSus], ["seventh", copy.filterSeventh], ["extended", copy.filterExtended]]
      .map(([family, label]) => ({
        key: "chord",
        label,
        showLabel: true,
        variant: "tiles",
        options: all.filter(entry => entry.family === family)
          .map(entry => ({ value: entry.id, label: CHORD_LEXICON_SYMBOLS[entry.id], ltr: true }))
      }));
  },
  stage: ({ chord }) => {
    const { offsets, formula } = getChordLexiconEntry(chord);
    const tones = buildFigureChordTones({ rootMidi: 60, offsets, degrees: formula.match(/[♭♯]*\d+/g) });
    return {
      html: buildFigureKeyboardSVG({ low: 60, high: 76, tones, brackets: buildFigureStackBrackets(tones.map(tone => tone.midi)) }),
      label: describeFigureKeyboard(tones)
    };
  },
  caption: ({ chord }) => renderChordLexiconTextHTML(getChordLexiconEntry(chord)),
  actions: () => {
    const copy = getLocalizedChordsReferenceCopy();
    return [{ id: "block", label: copy.btnBlock }, { id: "arp-up", label: copy.btnArpUp }, { id: "arp-down", label: copy.btnArpDown }];
  },
  play: ({ chord }, id, mark) => {
    const { offsets, bassMidi } = getChordLexiconEntry(chord);
    const isArp = Boolean(id) && id !== "block";
    playKnowledgeChord({ offsets, bassMidi: isArp ? null : bassMidi, mode: id || "block", onStep: isArp ? mark : null });
  }
});

// ---------- 3. Umkehrungen ----------

registerKnowledgeFigure("chord-inversions", {
  initial: () => ({ inversion: 0 }),
  controls: () => [{
    key: "inversion",
    label: tr("Stellung", "Position"),
    options: [
      { value: 0, label: tr("Grundstellung", "Root position"), sub: "C" },
      { value: 1, label: tr("1. Umkehrung", "1st inversion"), sub: formatFigureSlash("C", 64, 2) },
      { value: 2, label: tr("2. Umkehrung", "2nd inversion"), sub: formatFigureSlash("C", 67, 4) },
      { value: 3, label: tr("3. Umkehrung", "3rd inversion"), sub: formatFigureSlash("G7", 65, 3) }
    ]
  }],
  stage: ({ inversion }) => {
    const { tones: raw, moves } = CHORD_FIGURE_INVERSIONS[inversion];
    const tones = raw.map(([midi, letter, degree]) => ({
      midi, degree, role: getFigureToneRole(degree), name: formatFigureToneName(midi, letter), id: degree.replace("♭", "")
    }));
    return {
      html: buildFigureKeyboardSVG({ low: 60, high: 77, tones, moves }),
      label: `${describeFigureKeyboard(tones)}. ${tf("Tiefster Ton: {note}", "Lowest note: {note}", { note: tones[0].name })}`
    };
  },
  caption: ({ inversion }) => getLocalizedChordsReferenceCopy().sec3Captions[inversion],
  play: ({ inversion }) => playKnowledgeChordSequence(CHORD_FIGURE_INVERSIONS[inversion].sound, 1050)
});

registerKnowledgeFigure("chord-walkdown", {
  stage: () => {
    const [, h, , g] = CHORD_FIGURE_WALKDOWN.bass;
    const labels = ["C", formatFigureSlash("G", ...h), "Am", formatFigureSlash("C", ...g), "F"];
    const columns = CHORD_FIGURE_WALKDOWN.bass.map(([midi, letter], i) => ({
      label: labels[i], tones: [{ midi, name: formatFigureToneName(midi, letter) }]
    }));
    return {
      html: buildFigureVoiceLinesSVG({ columns, low: 41, high: 48, stepH: 9 }),
      label: tf("Basslinie abwärts: {steps}", "Descending bass line: {steps}", {
        steps: columns.map(col => `${col.label} (${col.tones[0].name})`).join(", ")
      })
    };
  },
  actions: () => [{ id: "play", label: getLocalizedChordsReferenceCopy().sec3BtnWalkdown }],
  play: (_, id, mark) => playKnowledgeChordSequence(CHORD_FIGURE_WALKDOWN.sound, 860, mark)
});

// ---------- 4. Stufenakkorde ----------

registerKnowledgeFigure("chord-degrees", {
  initial: () => ({ key: "major", degree: 0 }),
  select: (figState, changed) => { if (changed === "key") figState.degree = 0; },
  controls: ({ key }) => {
    const copy = getLocalizedChordsReferenceCopy();
    return [{
      key: "key",
      label: tr("Tonart", "Key"),
      options: [{ value: "major", label: copy.sec4KeyMajor }, { value: "minor", label: copy.sec4KeyMinor }]
    }, {
      key: "degree",
      label: tr("Stufe", "Degree"),
      variant: "degrees",
      options: getChordFigureDegrees(key).map((degree, i) => ({ value: i, label: degree.roman, sub: degree.name, cls: degree.cls, ltr: true }))
    }];
  },
  stage: ({ key, degree }) => {
    const item = getChordFigureDegrees(key)[degree];
    const midis = parseKnowledgeMidiList(item.seq.split(":")[1]);
    const rootLetter = (Number(degree) + (key === "minor" ? 5 : 0)) % 7;
    const quality = { "is-major": "maj", "is-minor": "min", "is-dim": "dim" }[item.cls];
    const tones = buildFigureChordTones({ rootMidi: midis[0], rootLetter, ...CHORD_FIGURE_TRIADS[quality] });
    return {
      html: buildFigureKeyboardSVG({
        low: key === "minor" ? 57 : 60, high: key === "minor" ? 74 : 77, tones, brackets: buildFigureStackBrackets(midis)
      }),
      label: describeFigureKeyboard(tones)
    };
  },
  caption: ({ key, degree }) => {
    const copy = getLocalizedChordsReferenceCopy();
    const item = getChordFigureDegrees(key)[degree];
    // „Em7 (oft E7)“: Den Hinweis in Klammern erklärt der Satz zur Tonart
    const seventh = item.sub.split(/ [•(]/)[0];
    return `<strong dir="ltr">${item.name}</strong>: ${copy.sec4Quality[item.cls.slice(3)]} ` +
      `${copy.sec4Seventh} <strong dir="ltr">${seventh}</strong><br>${key === "minor" ? copy.sec4MinorNote : copy.sec4MajorNote}`;
  },
  actions: ({ key }) => {
    const copy = getLocalizedChordsReferenceCopy();
    return [{ id: "all", label: key === "minor" ? copy.sec4BtnMinScale : copy.sec4BtnMajScale }];
  },
  play: ({ key, degree }, id, mark, show) => {
    const degrees = getChordFigureDegrees(key).map(item => item.seq);
    if (!id) return playKnowledgeChordSequence(degrees[degree]);
    return playKnowledgeChordSequence([...degrees, key === "minor" ? "57:69,72,76" : "60:72,76,79"].join("|"), 720,
      step => show(step < 0 ? null : { degree: step % 7 }));
  }
});

// ---------- 5. Stimmführung ----------

function getChordVoiceLeadingColumns(mode) {
  const chords = [["C", 0], ["Am", 5], ["F", 3], ["G", 4], ["C", 0]];
  return CHORD_FIGURE_VOICE_LEADING[mode].split("|").map((step, i) => ({
    label: chords[i][0],
    // Alle Töne liegen auf weißen Tasten, der Stammton folgt also aus der Tonhöhe
    tones: parseKnowledgeMidiList(step.split(":")[1]).map(midi => ({
      midi, name: formatFigureToneName(midi, [0, 2, 4, 5, 7, 9, 11].indexOf(normalizePitchClass(midi)))
    }))
  }));
}

registerKnowledgeFigure("chord-voice-leading", {
  initial: () => ({ mode: "jumpy" }),
  controls: () => {
    const copy = getLocalizedChordsReferenceCopy();
    return [{
      key: "mode",
      label: copy.sec5VoiceAria,
      options: [{ value: "jumpy", label: copy.sec5VoiceJumpy }, { value: "smooth", label: copy.sec5VoiceSmooth }]
    }];
  },
  stage: ({ mode }) => {
    const columns = getChordVoiceLeadingColumns(mode);
    return {
      html: buildFigureVoiceLinesSVG({ columns, low: 53, high: 69 }),
      label: tf("Drei Stimmen: {steps}", "Three voices: {steps}", {
        steps: columns.map(col => `${col.label} (${col.tones.map(tone => tone.name).join(" ")})`).join(", ")
      })
    };
  },
  caption: ({ mode }) => getLocalizedChordsReferenceCopy()[mode === "smooth" ? "sec5SmoothCaption" : "sec5JumpyCaption"]
    .replace("{n}", sumFigureVoiceSteps(getChordVoiceLeadingColumns(mode))),
  actions: () => [{ id: "play", label: tr("▶ Anhören", "▶ Listen") }],
  play: ({ mode }, id, mark) => playKnowledgeChordSequence(CHORD_FIGURE_VOICE_LEADING[mode], 820, mark)
});
