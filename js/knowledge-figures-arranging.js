// Lauscher – Grafiken im Wissen „Arrangieren“: ein Lied in vier Arrangements, Spannungsbogen, vier Schichten, Register, Drop-2,
// Dialog und Reharmonisation. Bild und Klang entstehen aus denselben Spuren (js/knowledge-figures-timeline.js).
// Texte: knowledge/copy/arranging.js.
"use strict";

// Dieselbe Melodie über C – G – Am – F – C, zwei Schläge je Akkord
const ARRANGING_MELODY = Object.freeze([
  ["E5", 0, 1.5], ["D5", 1.5, 0.5], ["D5", 2, 1.5], ["B4", 3.5, 0.5], ["C5", 4, 1.5], ["E5", 5.5, 0.5], ["A4", 6, 1.5], ["B4", 7.5, 0.5], ["C5", 8, 2]
]);

const ARRANGING_STYLES = Object.freeze({
  ballad: {
    bpm: 76,
    tracks: [
      { id: "voice", stem: "voice", tone: "lead", gain: 1, notes: ARRANGING_MELODY },
      {
        id: "piano", stem: "piano", tone: "pad", gain: 0.8, vel: 0.6,
        notes: [...["C3 G3 E4 G3", "G2 D3 B3 D3", "A2 E3 C4 E3", "F2 C3 A3 C3"].flatMap((group, i) =>
          group.split(" ").map((note, k) => [note, i * 2 + k / 2, 0.5])), ["C3 G3 E4", 8, 2]]
      }
    ]
  },
  funk: {
    bpm: 108,
    tracks: [
      { id: "voice", stem: "voice", tone: "lead", gain: 1, notes: ARRANGING_MELODY },
      { id: "brass", stem: "brass", tone: "fill", gain: 0.75, pan: 0.3, notes: [["G4 B4 D5", 3.5, 0.3], ["F4 A4 C5", 7.5, 0.3], ["G4 C5 E5", 8, 0.35]] },
      {
        id: "guitar", stem: "guitar", tone: "pad", gain: 0.75, pan: -0.35, vel: 0.6,
        notes: ["G3 C4 E4", "G3 B3 D4", "A3 C4 E4", "A3 C4 F4"].flatMap((chord, i) => [0.5, 1.25, 1.75].map(at => [chord, i * 2 + at, 0.2]))
      },
      {
        id: "bass", stem: "bass", tone: "ground", gain: 0.95,
        notes: [...[["C2", "C3"], ["G2", "G3"], ["A2", "A3"], ["F2", "F3"]].flatMap(([low, high], i) => [[low, i * 2, 0.5], [low, i * 2 + 0.75, 0.25], [high, i * 2 + 1.5, 0.3]]), ["C2", 8, 0.6]]
      },
      { id: "drums", stem: "percussion", tone: "ground", gain: 0.85, drums: { kick: [0, 0.75, 2, 2.75, 4, 4.75, 6, 6.75, 8], snare: [1, 3, 5, 7], hat: [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5] } }
    ]
  },
  choir: {
    bpm: 84,
    tracks: [
      { id: "soprano", stem: "voice", tone: "lead", gain: 0.95, notes: ARRANGING_MELODY },
      { id: "alto", stem: "voice", tone: "pad", gain: 0.72, pan: 0.2, notes: [["G4", 0, 2], ["G4", 2, 2], ["E4", 4, 2], ["F4", 6, 2], ["E4", 8, 2]] },
      { id: "tenor", stem: "voice", tone: "pad", gain: 0.72, pan: -0.2, notes: [["C4", 0, 2], ["B3", 2, 1.5], ["D4", 3.5, 0.5], ["C4", 4, 2], ["C4", 6, 2], ["G3", 8, 2]] },
      { id: "choirBass", stem: "voice", tone: "ground", gain: 0.85, notes: [["C3", 0, 2], ["G2", 2, 2], ["A2", 4, 2], ["F2", 6, 2], ["C3", 8, 2]] }
    ]
  },
  orchestra: {
    bpm: 72,
    tracks: [
      { id: "violins", stem: "strings", tone: "lead", gain: 1, pan: -0.25, notes: ARRANGING_MELODY },
      { id: "brass", stem: "brass", tone: "pad", gain: 0.55, pan: 0.2, vel: 0.6, notes: [["G3 C4 E4", 0, 2], ["G3 B3 D4", 2, 2], ["A3 C4 E4", 4, 2], ["A3 C4 F4", 6, 2], ["G3 C4 E4", 8, 2]] },
      { id: "lowStrings", stem: "strings", tone: "ground", gain: 0.9, pan: 0.25, notes: [["C2 C3", 0, 2], ["G2", 2, 2], ["A2", 4, 2], ["F2", 6, 2], ["C2 C3", 8, 2]] },
      { id: "timpani", stem: "percussion", tone: "ground", gain: 0.8, drums: { timpani: [0, 7, 7.25, 7.5, 7.75, 8] } }
    ]
  }
});

/** Ergänzt Namen, Höhe und Ereignisse der Spuren */
function buildArrangingTracks(tracks, labels, stageH = 118) {
  const height = Math.max(12, Math.round((stageH + (5 - tracks.length) * (FIGURE_LANE_LABEL_H + FIGURE_LANE_GAP)) / tracks.length));
  return tracks.map(({ notes, drums, vel, ...track }) => ({
    height, label: labels[track.id], ...track, events: drums ? figureDrumEvents(drums) : figureNoteEvents(notes, vel ?? 0.8)
  }));
}

function getArrangingStyle(style) {
  const { bpm, tracks } = ARRANGING_STYLES[style];
  return { bpm, beats: 10, tracks: buildArrangingTracks(tracks, getLocalizedArrangingReferenceCopy().parts) };
}

// ---------- 1. Ein Lied, vier Arrangements ----------

registerKnowledgeFigure("arr-styles", {
  initial: () => ({ style: "ballad" }),
  controls: () => {
    const copy = getLocalizedArrangingReferenceCopy();
    return [{ key: "style", variant: "pairs", label: copy.styleAria, options: Object.entries(copy.styleOptions).map(([value, label]) => ({ value, label })) }];
  },
  stage: ({ style }) => {
    const song = getArrangingStyle(style);
    return {
      html: buildFigureTimelineSVG({ beats: 10, bar: 2, counts: null, heads: ["C", "G", "Am", "F", "C"].map((text, i) => ({ text, at: i * 2, len: 2 })), lanes: buildFigureArrangementLanes(song) }),
      label: fillFigureText(getLocalizedArrangingReferenceCopy().styleStage, { parts: song.tracks.map(track => track.label).join(", ") })
    };
  },
  caption: ({ style }) => getLocalizedArrangingReferenceCopy().styleCaptions[style],
  play: ({ style }, id, mark) => playFigureArrangement(getArrangingStyle(style), mark)
});

// ---------- 2. Spannungsbogen ----------

// Eine Spalte je Abschnitt: Intro, Strophe, Refrain, Strophe, Refrain, Bridge, Refrain
const ARRANGING_FORM_ROWS = Object.freeze([
  { id: "voice", stem: "voice", tone: "lead", gain: 1, on: "0111111" },
  { id: "strings", stem: "strings", tone: "pad", gain: 0.6, on: "0010111" },
  { id: "brass", stem: "brass", tone: "fill", gain: 0.5, on: "0000101" },
  { id: "guitar", stem: "guitar", tone: "pad", gain: 0.7, on: "1110101" },
  { id: "bass", stem: "bass", tone: "ground", gain: 0.9, on: "0111101" },
  { id: "drums", stem: "percussion", tone: "ground", gain: 0.75, on: "0011101" }
]);
const ARRANGING_FORM_CHORDS = Object.freeze({
  C: { root: "C2", triad: "G3 C4 E4" }, G: { root: "G2", triad: "G3 B3 D4" }, Am: { root: "A2", triad: "A3 C4 E4" },
  F: { root: "F2", triad: "A3 C4 F4" }, Dm: { root: "D2", triad: "A3 D4 F4" }
});
const ARRANGING_FORM_SECTIONS = Object.freeze([
  { chords: ["C", "G"], tune: ["E5", "D5"] },
  { chords: ["Am", "F"], tune: ["C5", "A4"] },
  { chords: ["C", "G"], tune: ["E5 G5", "D5 B4"] },
  { chords: ["Am", "F"], tune: ["C5", "A4"] },
  { chords: ["C", "G"], tune: ["E5 G5", "D5 B4"] },
  { chords: ["Dm", "G"], tune: ["A4 D5", "B4"] },
  { chords: ["F", "C"], tune: ["F5 A5", "G5"] }
]);

function isArrangingRowOn(row, form, section) {
  return form === "flat" || row.on[section] === "1";
}

function buildArrangingForm(form) {
  const events = {
    voice: (chord, tune, at) => tune.split(" ").map((note, k, all) => [note, at + k * 2 / all.length, 2 / all.length - 0.05]),
    strings: ({ triad }, tune, at) => [[triad, at, 1.95]],
    brass: ({ triad }, tune, at) => [[triad, at, 0.4], [triad, at + 1.5, 0.35]],
    guitar: ({ triad }, tune, at) => [0, 0.5, 1, 1.5].map(k => [triad, at + k, 0.4]),
    bass: ({ root }, tune, at) => [[root, at, 0.95], [root, at + 1, 0.9]]
  };
  const tracks = ARRANGING_FORM_ROWS.map(row => ({
    ...row,
    events: ARRANGING_FORM_SECTIONS.flatMap(({ chords, tune }, section) => !isArrangingRowOn(row, form, section) ? [] :
      row.id === "drums"
        ? figureDrumEvents({ kick: [0, 2], snare: [1, 3], hat: [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5] }).map(event => ({ ...event, beat: event.beat + section * 4 }))
        : figureNoteEvents(chords.flatMap((chord, i) => events[row.id](ARRANGING_FORM_CHORDS[chord], tune[i], section * 4 + i * 2)), row.id === "voice" ? 0.8 : 0.6))
  }));
  return { bpm: 126, beats: 28, tracks };
}

registerKnowledgeFigure("arr-form", {
  initial: () => ({ form: "arc" }),
  controls: () => {
    const copy = getLocalizedArrangingReferenceCopy();
    return [{ key: "form", label: copy.formAria, options: [{ value: "flat", label: copy.formFlat }, { value: "arc", label: copy.formArc }] }];
  },
  stage: ({ form }) => {
    const copy = getLocalizedArrangingReferenceCopy();
    const sections = copy.formSections;
    return {
      html: buildFigureTimelineSVG({
        beats: 28, step: 4, counts: null, heads: sections.map((text, i) => ({ text, at: i * 4, len: 4 })),
        lanes: ARRANGING_FORM_ROWS.map(row => ({
          label: copy.parts[row.id], height: 12,
          events: sections.flatMap((_, i) => isArrangingRowOn(row, form, i) ? [{ at: i * 4, len: 4, h: 12, tone: row.tone }] : [])
        }))
      }),
      label: fillFigureText(copy.formStage, {
        counts: sections.map((name, i) => `${name} ${ARRANGING_FORM_ROWS.filter(row => isArrangingRowOn(row, form, i)).length}`).join(", ")
      })
    };
  },
  caption: ({ form }) => getLocalizedArrangingReferenceCopy()[form === "flat" ? "formCaptionFlat" : "formCaptionArc"],
  play: ({ form }, id, mark) => playFigureArrangement(buildArrangingForm(form), mark, { step: 4 })
});

// ---------- 3. Vier Schichten ----------

// layer: ab dieser Auswahl klingt die Spur mit
const ARRANGING_LAYERS = Object.freeze([
  { id: "fill", layer: 3, stem: "piano", tone: "fill", gain: 0.8, pan: 0.3, notes: [["G4", 6, 0.5], ["C5", 6.5, 0.5], ["E5", 7, 0.5], ["D5", 7.5, 0.45]] },
  { id: "lead", layer: 0, stem: "voice", tone: "lead", gain: 1, notes: [["E5", 0, 1], ["G5", 1, 1], ["A5", 2, 2], ["G5", 4, 2]] },
  { id: "pad", layer: 2, stem: "strings", tone: "pad", gain: 0.6, vel: 0.6, notes: [["G3 C4 E4", 0, 2], ["A3 C4 F4", 2, 2], ["G3 B3 D4", 4, 2], ["G3 C4 E4", 6, 2]] },
  { id: "bass", layer: 1, stem: "bass", tone: "ground", gain: 0.95, notes: [["C2", 0, 1.9], ["F2", 2, 1.9], ["G2", 4, 1.9], ["C2", 6, 1.9]] },
  { id: "drums", layer: 1, stem: "percussion", tone: "ground", gain: 0.75, drums: { kick: [0, 2, 4, 6], snare: [1, 3, 5, 7], hat: [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5] } }
]);

function getArrangingLayers(count) {
  const tracks = ARRANGING_LAYERS.map(({ layer, ...track }) => ({ ...track, dim: layer > count }));
  return { bpm: 96, beats: 8, tracks: buildArrangingTracks(tracks, getLocalizedArrangingReferenceCopy().layerLanes) };
}

registerKnowledgeFigure("arr-layers", {
  initial: () => ({ layer: 0 }),
  controls: () => {
    const copy = getLocalizedArrangingReferenceCopy();
    return [{ key: "layer", variant: "pairs", label: copy.layerAria, options: copy.layerOptions.map((label, value) => ({ value, label })) }];
  },
  stage: ({ layer }) => {
    const song = getArrangingLayers(Number(layer));
    return {
      html: buildFigureTimelineSVG({ beats: 8, lanes: buildFigureArrangementLanes(song) }),
      label: fillFigureText(getLocalizedArrangingReferenceCopy().layerStage, { parts: song.tracks.filter(track => !track.dim).map(track => track.label).join(", ") })
    };
  },
  caption: ({ layer }) => getLocalizedArrangingReferenceCopy().layerCaptions[layer],
  play: ({ layer }, id, mark) => playFigureArrangement(getArrangingLayers(Number(layer)), mark)
});

// ---------- 4. Register und Voicings ----------

// [MIDI, Stammton]
const ARRANGING_REGISTERS = Object.freeze({
  muddy: [[36, 0], [40, 2], [43, 4], [47, 6], [48, 0]],
  open: [[36, 0], [55, 4], [64, 2], [71, 6], [74, 1], [79, 4]]
});

/** Breite der Frequenzgruppe um eine Frequenz in Hz (ERB nach Glasberg und Moore 1990) */
function getFigureCriticalBand(hz) {
  return 24.7 * (4.37 * hz / 1000 + 1);
}

/** Nachbarpaare, die näher beieinander liegen als eine Frequenzgruppe */
function getFigureClashes(midis) {
  const hz = midis.map(midi => 440 * 2 ** ((midi - 69) / 12));
  return hz.slice(1).map((high, i) => high - hz[i] < getFigureCriticalBand((high + hz[i]) / 2) * 0.98);
}

registerKnowledgeFigure("arr-register", {
  initial: () => ({ voicing: "muddy" }),
  controls: () => {
    const copy = getLocalizedArrangingReferenceCopy();
    return [{ key: "voicing", label: copy.registerAria, options: [{ value: "muddy", label: copy.registerMuddy }, { value: "open", label: copy.registerOpen }] }];
  },
  stage: ({ voicing }) => {
    const copy = getLocalizedArrangingReferenceCopy();
    const tones = ARRANGING_REGISTERS[voicing].map(([midi, letter]) => ({ midi, name: formatFigureToneName(midi, letter) }));
    return {
      html: buildArrangingRegisterSVG(tones, copy),
      label: fillFigureText(copy.registerStage, { notes: tones.map(tone => tone.name).join(" "), n: getFigureClashes(tones.map(tone => tone.midi)).filter(Boolean).length })
    };
  },
  caption: ({ voicing }) => fillFigureText(getLocalizedArrangingReferenceCopy()[voicing === "muddy" ? "registerCaptionMuddy" : "registerCaptionOpen"], { c: getArrangingLimitName() }),
  play: ({ voicing }) => {
    const [bass, ...upper] = ARRANGING_REGISTERS[voicing].map(([midi]) => midi);
    playKnowledgeChordSequence(`${bass}:${upper.join(",")}`, 1800);
  }
});

/** Alle C von C2 bis C5 in der Oktavschreibweise der Sprache: „c“ oder „C3“ */
function getArrangingOctaveNames() {
  return getRangeScaleMarks(getAppLanguage())[1] === "c¹" ? ["C", "c", "c¹", "c²"] : ["C2", "C3", "C4", "C5"];
}

function getArrangingLimitName() {
  return `<code>${getArrangingOctaveNames()[1]}</code>`;
}

function buildArrangingRegisterSVG(tones, copy) {
  const n = value => Number(value.toFixed(1));
  const x = midi => n((midi - 29) / 56 * KFIG_WIDTH);
  const rowH = 24;
  const clashes = getFigureClashes(tones.map(tone => tone.midi));
  const rows = tones.map((tone, i) => {
    const hz = 440 * 2 ** ((tone.midi - 69) / 12);
    const half = getFigureCriticalBand(hz) / 2;
    const toMidi = value => 69 + 12 * Math.log2(value / 440);
    const y = (tones.length - 1 - i) * rowH + 22;
    const isClose = clashes[i] || clashes[i - 1];
    const left = x(toMidi(hz - half));
    return `<rect class="kf-area is-${isClose ? "peach" : "sage"}" x="${left}" y="${y}" width="${n(x(toMidi(hz + half)) - left)}" height="20" rx="6"/>` +
      `<path class="kf-curve" d="M${x(tone.midi)} ${y + 1}V${y + 19}"/>` +
      `<text class="kf-label is-start" x="${n(x(toMidi(hz + half)) + 5)}" y="${y + 14}" style="font-size:12.5px">${escapeHtml(tone.name)}</text>`;
  }).join("");
  const bottom = 6 * rowH + 24;
  const octaves = [36, 48, 60, 72].map((midi, i) => `<path class="kf-grid is-bar" d="M${x(midi)} 16V${bottom}"/>` +
    `<text class="kf-note" x="${x(midi)}" y="${bottom + 14}">${getArrangingOctaveNames()[i]}</text>`).join("");
  const shift = (6 - tones.length) * rowH;
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} ${bottom + 20}" aria-hidden="true" focusable="false">${octaves}<g transform="translate(0 ${shift})">${rows}</g>` +
    `<text class="kf-note is-start" x="2" y="11">${escapeHtml(copy.registerLow)}</text><text class="kf-note is-end" x="${KFIG_WIDTH - 2}" y="11">${escapeHtml(copy.registerHigh)}</text></svg>`;
}

registerKnowledgeFigure("arr-drop2", {
  initial: () => ({ lay: "close" }),
  controls: () => {
    const copy = getLocalizedArrangingReferenceCopy();
    return [{ key: "lay", label: copy.dropAria, options: [{ value: "close", label: copy.dropClose }, { value: "open", label: copy.dropOpen }] }];
  },
  stage: ({ lay }) => {
    const tone = ([midi, letter, degree]) => ({ midi, degree, role: getFigureToneRole(degree), name: formatFigureToneName(midi, letter), id: degree });
    const tones = [[60, 0, "1"], [64, 2, "3"], [lay === "open" ? 55 : 67, 4, "5"], [71, 6, "7"]].map(tone).sort((a, b) => a.midi - b.midi);
    return {
      html: buildFigureKeyboardSVG({ low: 53, high: 72, tones, moves: lay === "open" ? [{ from: 67, to: 55, ghost: true }] : [] }),
      label: describeFigureKeyboard(tones)
    };
  },
  caption: ({ lay }) => getLocalizedArrangingReferenceCopy()[lay === "open" ? "dropCaptionOpen" : "dropCaptionClose"],
  play: ({ lay }) => playKnowledgeChordSequence(lay === "open" ? "55,60,64,71" : "60,64,67,71", 1600)
});

// ---------- 5. Dialog ----------

function buildArrangingDialog(kind) {
  const copy = getLocalizedArrangingReferenceCopy();
  const { parts, dialogLanes: lanes, dialogHeads: heads } = copy;
  const song = (bpm, beats, tracks, labels) => ({ bpm, beats, tracks: buildArrangingTracks(tracks, labels, 62) });
  if (kind === "call") {
    return song(96, 8, [
      { id: "voice", stem: "voice", tone: "lead", gain: 1, notes: [["E5", 0, 0.5], ["G5", 0.5, 0.5], ["A5", 1, 1], ["G5", 4, 0.5], ["E5", 4.5, 0.5], ["D5", 5, 1]] },
      { id: "answer", stem: "guitar", tone: "fill", gain: 0.9, notes: [["C4 E4", 2, 0.5], ["D4 F4", 2.5, 0.5], ["E4 G4", 3, 0.9], ["E4 G4", 6, 0.5], ["D4 F4", 6.5, 0.5], ["C4 E4", 7, 0.95]] },
      { id: "bass", stem: "bass", tone: "ground", gain: 0.8, notes: [["C2", 0, 1.9], ["C2", 2, 1.9], ["G2", 4, 1.9], ["C2", 6, 1.9]] }
    ], { ...parts, ...lanes });
  }
  if (kind === "counter") {
    return song(96, 8, [
      { id: "main", stem: "voice", tone: "lead", gain: 1, notes: [["C5", 0, 2], ["D5", 2, 2], ["E5", 4, 2], ["G5", 6, 2]] },
      { id: "counter", stem: "strings", tone: "fill", gain: 0.9, notes: [["E4", 0, 2], ["D4", 2, 2], ["C4", 4, 2], ["B3", 6, 2]] },
      { id: "bass", stem: "bass", tone: "ground", gain: 0.75, notes: [["C3", 0, 1.9], ["B2", 2, 1.9], ["A2", 4, 1.9], ["G2", 6, 1.9]] }
    ], { ...parts, ...lanes });
  }
  if (kind === "drop") {
    const inBand = list => list.filter(([, at]) => at < 4 || at >= 8);
    return {
      ...song(104, 12, [
        { id: "voice", stem: "voice", tone: "lead", gain: 1, notes: [["E5", 0, 1.5], ["D5", 1.5, 0.5], ["C5", 2, 2], ["C5", 4, 1.5], ["D5", 5.5, 0.5], ["B4", 6, 2], ["E5", 8, 1.5], ["G5", 9.5, 0.5], ["G5", 10, 2]] },
        { id: "strings", stem: "strings", tone: "pad", gain: 0.6, notes: inBand([["G3 C4 E4", 0, 2], ["A3 C4 F4", 2, 2], ["A3 C4 F4", 8, 2], ["G3 C4 E4", 10, 2]]) },
        { id: "bass", stem: "bass", tone: "ground", gain: 0.95, notes: [["C2", 0, 1.9], ["F2", 2, 1.9], ["A2", 4, 1.9], ["G2", 6, 1.9], ["F2", 8, 1.9], ["C2", 10, 1.9]] },
        { id: "drums", stem: "percussion", tone: "ground", gain: 0.8, drums: { kick: [0, 2, 8, 10], snare: [1, 3, 9, 11], hat: [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5] } }
      ], parts),
      heads: [{ at: 0, len: 4, text: heads.band }, { at: 4, len: 4, text: heads.drop }, { at: 8, len: 4, text: heads.band }]
    };
  }
  const tracks = [
    { id: "octave", stem: "strings", tone: "fill", gain: 0.6, notes: [["E6", 4, 2], ["D6", 6, 2]] },
    { id: "voice", stem: "voice", tone: "lead", gain: 1, notes: [["E5", 0, 2], ["D5", 2, 2], ["E5", 4, 2], ["D5", 6, 2]] },
    { id: "strings", stem: "piano", tone: "pad", gain: 0.7, notes: [["G3 C4 E4", 0, 1.9], ["G3 B3 D4", 2, 1.9], ["G3 C4 E4", 4, 1.9], ["G3 B3 D4", 6, 1.9]] },
    { id: "bass", stem: "bass", tone: "ground", gain: 1, notes: [["C3", 0, 1.9], ["G3", 2, 1.9], ["C2", 4, 1.9], ["G2", 6, 1.9]] },
    { id: "drums", stem: "percussion", tone: "ground", gain: 0.6, drums: { hat: [0, 1, 2, 3, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5], kick: [4, 6], snare: [5, 7] } }
  ];
  const block = (at, text, tone, level) => ({ at, len: 4, text, tone, level });
  return {
    ...song(96, 8, tracks, { ...parts, ...lanes }),
    heads: [{ at: 0, len: 4, text: heads.verse }, { at: 4, len: 4, text: heads.chorus }],
    lanes: [{
      label: lanes.span, height: 104, events: [
        block(0, parts.voice, "lead", 0.72), block(0, parts.piano, "pad", 0.5), block(0, parts.bass, "ground", 0.28),
        block(4, lanes.octave, "fill", 1), block(4, parts.voice, "lead", 0.72), block(4, parts.piano, "pad", 0.5), block(4, parts.bass, "ground", 0)
      ]
    }]
  };
}

registerKnowledgeFigure("arr-dialog", {
  initial: () => ({ kind: "call" }),
  controls: () => {
    const copy = getLocalizedArrangingReferenceCopy();
    return [{ key: "kind", variant: "pairs", label: copy.dialogAria, options: Object.entries(copy.dialogOptions).map(([value, label]) => ({ value, label })) }];
  },
  stage: ({ kind }) => {
    const song = buildArrangingDialog(kind);
    return {
      html: buildFigureTimelineSVG({
        beats: song.beats, counts: song.heads ? null : "beat", heads: song.heads, lanes: song.lanes || buildFigureArrangementLanes(song)
      }),
      label: getLocalizedArrangingReferenceCopy().dialogStage[kind]
    };
  },
  caption: ({ kind }) => getLocalizedArrangingReferenceCopy().dialogCaptions[kind],
  play: ({ kind }, id, mark) => playFigureArrangement(buildArrangingDialog(kind), mark)
});

// ---------- 6. Reharmonisation ----------

// Melodie E – D – C. notes: Akkordtöne [Halbtöne über dem Grundton, Stufe], root: [MIDI, Stammton]
const ARRANGING_REHARM_MELODY = Object.freeze([[76, 2], [74, 1], [72, 0]]);
const ARRANGING_REHARM = Object.freeze({
  plain: {
    sound: "48:55,60,76|43:55,59,74|48:52,55,72",
    chords: [
      { symbol: "", root: [48, 0], degrees: ["1", "3", "5"], melody: "3" },
      { symbol: "", root: [43, 4], degrees: ["1", "3", "5"], melody: "5" },
      { symbol: "", root: [48, 0], degrees: ["1", "3", "5"], melody: "1" }
    ]
  },
  rich: {
    sound: "41:57,60,64,76|41:56,60,62,74|45:55,59,64,72",
    chords: [
      { symbol: "maj7", root: [41, 3], degrees: ["1", "3", "5", "7"], melody: "7" },
      { symbol: "m6", root: [41, 3], degrees: ["1", "♭3", "5", "6"], melody: "6" },
      { symbol: "m9", root: [45, 5], degrees: ["1", "♭3", "5", "♭7", "9"], melody: "♭3" }
    ]
  }
});
const ARRANGING_DEGREE_OFFSETS = Object.freeze({ 1: 0, "♭3": 3, 3: 4, 5: 7, 6: 9, "♭7": 10, 7: 11, 9: 14 });

function getArrangingReharm(mode) {
  return ARRANGING_REHARM[mode].chords.map(({ symbol, root: [midi, letter], degrees, melody }, i) => ({
    chord: formatFigureToneName(midi, letter) + symbol,
    melody,
    note: formatFigureToneName(...ARRANGING_REHARM_MELODY[i]),
    tones: buildFigureChordTones({ rootMidi: midi, rootLetter: letter, offsets: degrees.map(degree => ARRANGING_DEGREE_OFFSETS[degree]), degrees })
  }));
}

registerKnowledgeFigure("arr-reharm", {
  initial: () => ({ mode: "plain" }),
  controls: () => {
    const copy = getLocalizedArrangingReferenceCopy();
    return [{ key: "mode", label: copy.reharmAria, options: [{ value: "plain", label: copy.reharmPlain }, { value: "rich", label: copy.reharmNew }] }];
  },
  stage: ({ mode }) => {
    const copy = getLocalizedArrangingReferenceCopy();
    const steps = getArrangingReharm(mode);
    const colW = KFIG_WIDTH / 3;
    const columns = steps.map(({ chord, melody, note, tones }, i) => {
      const cx = (i + 0.5) * colW;
      const role = getFigureToneRole(melody);
      return `<rect class="kf-column" data-kf-step="${i}" x="${i * colW + 2}" y="0" width="${colW - 4}" height="196" rx="8"/>` +
        `<rect class="kf-mark is-${role}" x="${cx - 20}" y="${30 + i * 7}" width="40" height="28" rx="14"/><text class="kf-mark-text is-${role}" x="${cx}" y="${49 + i * 7}" style="font-size:15px">${escapeHtml(note)}</text>` +
        `<path class="kf-line" d="M${cx} ${62 + i * 7}V92"/>` +
        `<text class="kf-degree" x="${cx + 16}" y="86">${melody}</text>` +
        `<rect class="kf-area" x="${i * colW + 8}" y="116" width="${colW - 16}" height="72" rx="10"/><text class="kf-label" x="${cx}" y="137" style="font-size:16px">${escapeHtml(chord)}</text>` +
        tones.map((tone, k) => {
          const slot = (colW - 22) / 5;
          const tx = cx + (k - (tones.length - 1) / 2) * slot;
          const isMelody = tone.degree === melody;
          return `<text class="kf-label" x="${tx.toFixed(1)}" y="160" style="font-size:11px">${escapeHtml(tone.name)}</text>` +
            `<text class="kf-note" x="${tx.toFixed(1)}" y="177">${tone.degree}</text>` +
            (isMelody ? `<rect class="kf-event is-ghost" x="${(tx - slot / 2).toFixed(1)}" y="147" width="${slot.toFixed(1)}" height="35" rx="5"/>` : "");
        }).join("");
    }).join("");
    return {
      html: `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} 196" aria-hidden="true" focusable="false">${columns}` +
        `<text class="kf-lane-label" x="4" y="14">${escapeHtml(copy.reharmMelody)}</text><text class="kf-lane-label" x="4" y="108">${escapeHtml(copy.reharmChords)}</text></svg>`,
      label: fillFigureText(copy.reharmStage, {
        steps: steps.map(({ note, melody, chord }) => fillFigureText(copy.reharmStep, { note, degree: melody, chord })).join(", ")
      })
    };
  },
  caption: ({ mode }) => {
    const copy = getLocalizedArrangingReferenceCopy();
    const [first, second, third] = ARRANGING_REHARM_MELODY.map(tone => formatFigureToneName(...tone));
    return mode === "plain" ? copy.reharmCaptionPlain : fillFigureText(copy.reharmCaptionNew, { first, second, third });
  },
  play: ({ mode }, id, mark) => playKnowledgeChordSequence(ARRANGING_REHARM[mode].sound, 1150, mark)
});
