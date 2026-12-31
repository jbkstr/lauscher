/**
 * Lauscher • Jazzphrasen (Phase 6a.3: jazz-phrases).
 *
 * Vier aufeinander aufbauende Stufen unter Melodie:
 * 1. Jazzmotive erkennen (1 Takt, Akkordtöne & Zielton, 3 rhythmisch identische Notenbilder)
 * 2. Jazzphrasen ergänzen (2 Takte, Synkopen & chromatische Annäherung, vorgegebener Rhythmus)
 * 3. Jazzdiktat über ii–V–I (2 Takte, gerade Achtel, Tonhöhen & Rhythmus im Noteneditor)
 * 4. Swing-Diktat (2 Takte, Swing-Achtel & kurze Begleitung, isolierte Melodie, identische Lösung)
 */
"use strict";

const JAZZ_PHRASES_MODE_ID = "jazz-phrases";
const JAZZ_PHRASES_MAX_LEVEL = 4;
const JAZZ_PHRASES_DEFAULT_BPM = 92;
const JAZZ_PHRASES_CHOICE_LETTERS = Object.freeze(["A", "B", "C"]);
const JAZZ_PHRASES_KEYS = Object.freeze(["C", "F", "Bb", "Eb", "G", "D"]);

const JAZZ_PHRASES_MAJOR_SCALE = Object.freeze([0, 2, 4, 5, 7, 9, 11]);

// Grundton-MIDI im Violinschlüssel je Tonart, damit jede Transposition bequem lesbar
// im Bereich [-3, 10] (höchstens 1–2 Hilfslinien) und ohne Doppelvorzeichen bleibt.
const JAZZ_PHRASES_MELODY_ROOTS = Object.freeze({
  C: 60,
  D: 62,
  Eb: 63,
  F: 65,
  G: 67,
  Bb: 58
});

const JAZZ_PHRASES_RHYTHM = Object.freeze({
  e:  Object.freeze({ kind: "note", base: "eighth",  dotted: false, ticks: 6 }),
  q:  Object.freeze({ kind: "note", base: "quarter", dotted: false, ticks: 12 }),
  dq: Object.freeze({ kind: "note", base: "quarter", dotted: true,  ticks: 18 }),
  h:  Object.freeze({ kind: "note", base: "half",    dotted: false, ticks: 24 }),
  re: Object.freeze({ kind: "rest", base: "eighth",  dotted: false, ticks: 6 }),
  rq: Object.freeze({ kind: "rest", base: "quarter", dotted: false, ticks: 12 }),
  rh: Object.freeze({ kind: "rest", base: "half",    dotted: false, ticks: 24 })
});

function jpNote(d, r = "q", opts = null) {
  return {
    kind: "note",
    d,
    r,
    alt: opts?.alt || 0,
    tie: Boolean(opts?.tie),
    art: opts?.art || "normal"
  };
}

function jpRest(r = "rq") {
  return { kind: "rest", r };
}

function jpChord(symbol, start, end, opts = null) {
  return {
    symbol,
    start,
    end,
    bar: Math.floor(start / 48),
    velocity: opts?.velocity ?? 0.62,
    gate: opts?.gate ?? 0.90
  };
}

// Eigenständig entworfene Jazzmotive und -phrasen (keine Übernahmen aus Aufnahmen oder Prüfungen).
const JAZZ_PHRASE_TEMPLATES = Object.freeze([
  // ── Stufe 1: Jazzmotive erkennen (1 Takt, Akkordtöne & charakteristischer Zielton) ────────
  {
    id: "jp1_maj7_climb",
    level: 1,
    tonality: "major",
    meterKey: "4/4",
    feel: "straight",
    keys: JAZZ_PHRASES_KEYS,
    chords: [jpChord("Imaj7", 0, 48)],
    bars: [[
      jpNote(0, "q"), jpNote(2, "e", { art: "legato" }), jpNote(4, "e", { art: "legato" }),
      jpNote(6, "h", { art: "tenuto" })
    ]],
    distractors: [
      [[jpNote(0, "q"), jpNote(2, "e"), jpNote(4, "e"), jpNote(7, "h")]],
      [[jpNote(0, "q"), jpNote(4, "e"), jpNote(2, "e"), jpNote(5, "h")]]
    ]
  },
  {
    id: "jp1_guide_drop",
    level: 1,
    tonality: "major",
    meterKey: "4/4",
    feel: "straight",
    keys: JAZZ_PHRASES_KEYS,
    chords: [jpChord("Imaj7", 0, 48)],
    bars: [[
      jpNote(6, "e", { art: "legato" }), jpNote(4, "e", { art: "legato" }),
      jpNote(2, "q"), jpNote(1, "q"), jpNote(2, "q", { art: "tenuto" })
    ]],
    distractors: [
      [[jpNote(6, "e"), jpNote(5, "e"), jpNote(4, "q"), jpNote(2, "q"), jpNote(0, "q")]],
      [[jpNote(6, "e"), jpNote(4, "e"), jpNote(5, "q"), jpNote(4, "q"), jpNote(2, "q")]]
    ]
  },
  {
    id: "jp1_ii_v_guide",
    level: 1,
    tonality: "major",
    meterKey: "4/4",
    feel: "straight",
    keys: JAZZ_PHRASES_KEYS,
    chords: [jpChord("ii7", 0, 24), jpChord("V7", 24, 48)],
    bars: [[
      jpNote(3, "q"), jpNote(5, "e", { art: "legato" }), jpNote(7, "e", { art: "legato" }),
      jpNote(6, "h", { art: "tenuto" })
    ]],
    distractors: [
      [[jpNote(3, "q"), jpNote(5, "e"), jpNote(6, "e"), jpNote(4, "h")]],
      [[jpNote(3, "q"), jpNote(4, "e"), jpNote(5, "e"), jpNote(6, "h")]]
    ]
  },
  {
    id: "jp1_nine_color",
    level: 1,
    tonality: "major",
    meterKey: "4/4",
    feel: "straight",
    keys: JAZZ_PHRASES_KEYS,
    chords: [jpChord("Imaj7", 0, 48)],
    bars: [[
      jpNote(2, "q"), jpNote(4, "q"),
      jpNote(6, "e", { art: "legato" }), jpNote(8, "e", { art: "accent" }),
      jpNote(7, "q", { art: "tenuto" })
    ]],
    distractors: [
      [[jpNote(2, "q"), jpNote(4, "q"), jpNote(5, "e"), jpNote(6, "e"), jpNote(7, "q")]],
      [[jpNote(2, "q"), jpNote(4, "q"), jpNote(6, "e"), jpNote(5, "e"), jpNote(4, "q")]]
    ]
  },
  {
    id: "jp1_dorian_cell",
    level: 1,
    tonality: "major",
    meterKey: "4/4",
    feel: "straight",
    keys: JAZZ_PHRASES_KEYS,
    chords: [jpChord("ii7", 0, 48)],
    bars: [[
      jpNote(1, "e", { art: "legato" }), jpNote(3, "e", { art: "legato" }),
      jpNote(5, "e", { art: "legato" }), jpNote(7, "e", { art: "accent" }),
      jpNote(5, "q"), jpNote(3, "q", { art: "tenuto" })
    ]],
    distractors: [
      [[jpNote(1, "e"), jpNote(3, "e"), jpNote(5, "e"), jpNote(6, "e"), jpNote(5, "q"), jpNote(3, "q")]],
      [[jpNote(1, "e"), jpNote(2, "e"), jpNote(3, "e"), jpNote(5, "e"), jpNote(4, "q"), jpNote(3, "q")]]
    ]
  },
  {
    id: "jp1_v7_resolve",
    level: 1,
    tonality: "major",
    meterKey: "4/4",
    feel: "straight",
    keys: JAZZ_PHRASES_KEYS,
    chords: [jpChord("V7", 0, 24), jpChord("Imaj7", 24, 48)],
    bars: [[
      jpNote(4, "q"), jpNote(3, "e", { art: "legato" }), jpNote(1, "e", { art: "legato" }),
      jpNote(2, "h", { art: "tenuto" })
    ]],
    distractors: [
      [[jpNote(4, "q"), jpNote(3, "e"), jpNote(1, "e"), jpNote(0, "h")]],
      [[jpNote(4, "q"), jpNote(5, "e"), jpNote(3, "e"), jpNote(2, "h")]]
    ]
  },

  // ── Stufe 2: Jazzphrasen ergänzen (2 Takte, Synkopen & chromatische Annäherung) ───────────
  {
    id: "jp2_sync_sharp4",
    level: 2,
    tonality: "major",
    meterKey: "4/4",
    feel: "straight",
    keys: JAZZ_PHRASES_KEYS,
    chords: [jpChord("ii7", 0, 48), jpChord("V7", 48, 72), jpChord("Imaj7", 72, 96)],
    bars: [
      [
        jpNote(1, "e"), jpNote(3, "q", { art: "accent" }), jpNote(5, "e"),
        jpNote(3, "e", { alt: 1, art: "legato" }), jpNote(4, "e", { art: "tenuto" }),
        jpNote(5, "q")
      ],
      [
        jpNote(4, "dq"), jpNote(2, "e", { alt: -1, art: "legato" }),
        jpNote(2, "h", { art: "tenuto" })
      ]
    ],
    gaps: [{ bar: 0, index: 3 }, { bar: 1, index: 1 }, { bar: 1, index: 2 }]
  },
  {
    id: "jp2_blue_third_sync",
    level: 2,
    tonality: "major",
    meterKey: "4/4",
    feel: "straight",
    keys: JAZZ_PHRASES_KEYS,
    chords: [jpChord("Imaj7", 0, 48), jpChord("V7", 48, 72), jpChord("Imaj7", 72, 96)],
    bars: [
      [
        jpNote(0, "q"), jpNote(2, "e", { alt: -1, art: "legato" }), jpNote(2, "e", { art: "tenuto" }),
        jpNote(4, "q"), jpNote(5, "q")
      ],
      [
        jpNote(4, "e"), jpNote(3, "q", { art: "accent" }), jpNote(1, "e"),
        jpNote(2, "h", { art: "tenuto" })
      ]
    ],
    gaps: [{ bar: 0, index: 1 }, { bar: 1, index: 1 }, { bar: 1, index: 3 }]
  },
  {
    id: "jp2_tied_approach",
    level: 2,
    tonality: "major",
    meterKey: "4/4",
    feel: "straight",
    keys: JAZZ_PHRASES_KEYS,
    chords: [jpChord("ii7", 0, 48), jpChord("V7", 48, 72), jpChord("Imaj7", 72, 96)],
    bars: [
      [
        jpNote(1, "q"), jpNote(3, "e"), jpNote(5, "e", { tie: true }),
        jpNote(5, "q"), jpNote(3, "e", { alt: 1, art: "legato" }), jpNote(4, "e")
      ],
      [
        jpNote(3, "q"), jpNote(1, "q"), jpNote(2, "h", { art: "tenuto" })
      ]
    ],
    gaps: [{ bar: 0, index: 4 }, { bar: 1, index: 0 }, { bar: 1, index: 2 }]
  },
  {
    id: "jp2_upper_enclosure",
    level: 2,
    tonality: "major",
    meterKey: "4/4",
    feel: "straight",
    keys: JAZZ_PHRASES_KEYS,
    chords: [jpChord("Imaj7", 0, 48), jpChord("V7", 48, 72), jpChord("Imaj7", 72, 96)],
    bars: [
      [
        jpNote(4, "e"), jpNote(6, "q", { art: "accent" }), jpNote(4, "e"),
        jpNote(3, "q", { alt: 1, art: "legato" }), jpNote(4, "q")
      ],
      [
        jpNote(3, "q"), jpNote(2, "e", { alt: -1, art: "legato" }), jpNote(2, "e"),
        jpNote(0, "h", { art: "tenuto" })
      ]
    ],
    gaps: [{ bar: 0, index: 3 }, { bar: 1, index: 1 }, { bar: 1, index: 2 }]
  },
  {
    id: "jp2_offbeat_resolve",
    level: 2,
    tonality: "major",
    meterKey: "4/4",
    feel: "straight",
    keys: JAZZ_PHRASES_KEYS,
    chords: [jpChord("ii7", 0, 48), jpChord("V7", 48, 72), jpChord("Imaj7", 72, 96)],
    bars: [
      [
        jpNote(5, "dq"), jpNote(3, "e"), jpNote(1, "e"),
        jpNote(2, "e", { alt: -1, art: "legato" }), jpNote(2, "q")
      ],
      [
        jpNote(4, "q"), jpNote(3, "e"), jpNote(1, "e"),
        jpNote(2, "h", { art: "tenuto" })
      ]
    ],
    gaps: [{ bar: 0, index: 3 }, { bar: 1, index: 1 }, { bar: 1, index: 3 }]
  },

  // ── Stufe 3: Jazzdiktat über ii–V–I (2 Takte, gerade Achtel, vollständiges Diktat) ───────
  {
    id: "jp3_iivi_guide_line",
    level: 3,
    tonality: "major",
    meterKey: "4/4",
    feel: "straight",
    keys: JAZZ_PHRASES_KEYS,
    chords: [jpChord("ii7", 0, 24), jpChord("V7", 24, 48), jpChord("Imaj7", 48, 96)],
    bars: [
      [
        jpNote(1, "q"), jpNote(3, "e", { art: "legato" }), jpNote(5, "e", { art: "legato" }),
        jpNote(4, "q"), jpNote(3, "q")
      ],
      [
        jpNote(2, "q", { art: "tenuto" }), jpNote(4, "e", { art: "legato" }), jpNote(2, "e", { art: "legato" }),
        jpNote(0, "h", { art: "tenuto" })
      ]
    ]
  },
  {
    id: "jp3_iivi_arpeggio_resolve",
    level: 3,
    tonality: "major",
    meterKey: "4/4",
    feel: "straight",
    keys: JAZZ_PHRASES_KEYS,
    chords: [jpChord("ii7", 0, 24), jpChord("V7", 24, 48), jpChord("Imaj7", 48, 96)],
    bars: [
      [
        jpNote(1, "e", { art: "legato" }), jpNote(3, "e", { art: "legato" }), jpNote(5, "q"),
        jpNote(6, "e", { art: "legato" }), jpNote(4, "e", { art: "legato" }), jpNote(3, "q")
      ],
      [
        jpNote(2, "dq", { art: "tenuto" }), jpNote(1, "e"), jpNote(0, "h", { art: "tenuto" })
      ]
    ]
  },
  {
    id: "jp3_iivi_chromatic_target",
    level: 3,
    tonality: "major",
    meterKey: "4/4",
    feel: "straight",
    keys: JAZZ_PHRASES_KEYS,
    chords: [jpChord("ii7", 0, 24), jpChord("V7", 24, 48), jpChord("Imaj7", 48, 96)],
    bars: [
      [
        jpNote(3, "q"), jpNote(5, "q"),
        jpNote(4, "e", { art: "legato" }), jpNote(3, "e", { art: "legato" }),
        jpNote(1, "e", { art: "legato" }), jpNote(2, "e", { alt: -1, art: "legato" })
      ],
      [
        jpNote(2, "q", { art: "tenuto" }), jpNote(4, "q"), jpNote(6, "h", { art: "tenuto" })
      ]
    ]
  },
  {
    id: "jp3_iivi_rest_answer",
    level: 3,
    tonality: "major",
    meterKey: "4/4",
    feel: "straight",
    keys: JAZZ_PHRASES_KEYS,
    chords: [jpChord("ii7", 0, 24), jpChord("V7", 24, 48), jpChord("Imaj7", 48, 96)],
    bars: [
      [
        jpNote(5, "q"), jpNote(3, "e", { art: "legato" }), jpNote(1, "e", { art: "staccato" }),
        jpRest("rq"),
        jpNote(4, "e", { art: "legato" }), jpNote(3, "e", { art: "legato" })
      ],
      [
        jpNote(2, "q", { art: "tenuto" }), jpNote(1, "q"), jpNote(0, "h", { art: "tenuto" })
      ]
    ]
  },
  {
    id: "jp3_iivi_step_up",
    level: 3,
    tonality: "major",
    meterKey: "4/4",
    feel: "straight",
    keys: JAZZ_PHRASES_KEYS,
    chords: [jpChord("ii7", 0, 24), jpChord("V7", 24, 48), jpChord("Imaj7", 48, 96)],
    bars: [
      [
        jpNote(1, "e", { art: "legato" }), jpNote(2, "e", { art: "legato" }),
        jpNote(3, "e", { art: "legato" }), jpNote(5, "e", { art: "legato" }),
        jpNote(6, "q"), jpNote(4, "q")
      ],
      [
        jpNote(6, "q"), jpNote(4, "e", { art: "legato" }), jpNote(2, "e", { art: "legato" }),
        jpNote(2, "h", { art: "tenuto" })
      ]
    ]
  },

  // ── Stufe 4: Swing-Diktat (2 Takte, Swing-Achtel & kurze harmonische Begleitung) ──────────
  {
    id: "jp4_swing_bounce",
    level: 4,
    tonality: "major",
    meterKey: "4/4",
    feel: "swing",
    swingRatio: 2 / 3,
    keys: JAZZ_PHRASES_KEYS,
    chords: [
      jpChord("ii7", 0, 18, { velocity: 0.58, gate: 0.85 }),
      jpChord("V7", 24, 42, { velocity: 0.58, gate: 0.85 }),
      jpChord("Imaj7", 48, 78, { velocity: 0.60, gate: 0.88 })
    ],
    bars: [
      [
        jpNote(1, "e"), jpNote(3, "e"), jpNote(5, "e"), jpNote(7, "e"),
        jpNote(6, "q", { art: "tenuto" }), jpNote(4, "q")
      ],
      [
        jpNote(4, "e"), jpNote(2, "e"), jpNote(1, "q"),
        jpNote(0, "h", { art: "tenuto" })
      ]
    ]
  },
  {
    id: "jp4_swing_approach",
    level: 4,
    tonality: "major",
    meterKey: "4/4",
    feel: "swing",
    swingRatio: 2 / 3,
    keys: JAZZ_PHRASES_KEYS,
    chords: [
      jpChord("ii7", 0, 18, { velocity: 0.58, gate: 0.85 }),
      jpChord("V7", 24, 42, { velocity: 0.58, gate: 0.85 }),
      jpChord("Imaj7", 48, 78, { velocity: 0.60, gate: 0.88 })
    ],
    bars: [
      [
        jpNote(3, "q"), jpNote(5, "e"), jpNote(4, "e"),
        jpNote(3, "e"), jpNote(1, "e"),
        jpNote(2, "e", { alt: -1 }), jpNote(2, "e")
      ],
      [
        jpNote(4, "q"), jpNote(2, "e"), jpNote(0, "e"),
        jpNote(2, "h", { art: "tenuto" })
      ]
    ]
  },
  {
    id: "jp4_swing_rest_lick",
    level: 4,
    tonality: "major",
    meterKey: "4/4",
    feel: "swing",
    swingRatio: 2 / 3,
    keys: JAZZ_PHRASES_KEYS,
    chords: [
      jpChord("ii7", 0, 18, { velocity: 0.58, gate: 0.85 }),
      jpChord("V7", 24, 42, { velocity: 0.58, gate: 0.85 }),
      jpChord("Imaj7", 48, 78, { velocity: 0.60, gate: 0.88 })
    ],
    bars: [
      [
        jpNote(5, "e"), jpNote(3, "e"), jpNote(1, "q", { art: "staccato" }),
        jpRest("rq"),
        jpNote(4, "e"), jpNote(3, "e")
      ],
      [
        jpNote(2, "e"), jpNote(4, "e"), jpNote(6, "e"), jpNote(4, "e"),
        jpNote(2, "h", { art: "tenuto" })
      ]
    ]
  },
  {
    id: "jp4_swing_sharp4",
    level: 4,
    tonality: "major",
    meterKey: "4/4",
    feel: "swing",
    swingRatio: 2 / 3,
    keys: JAZZ_PHRASES_KEYS,
    chords: [
      jpChord("ii7", 0, 18, { velocity: 0.58, gate: 0.85 }),
      jpChord("V7", 24, 42, { velocity: 0.58, gate: 0.85 }),
      jpChord("Imaj7", 48, 78, { velocity: 0.60, gate: 0.88 })
    ],
    bars: [
      [
        jpNote(1, "q"), jpNote(3, "e"), jpNote(5, "e"),
        jpNote(3, "e", { alt: 1 }), jpNote(4, "e"),
        jpNote(3, "q")
      ],
      [
        jpNote(2, "e"), jpNote(1, "e"), jpNote(0, "q"),
        jpNote(0, "h", { art: "tenuto" })
      ]
    ]
  },
  {
    id: "jp4_swing_turn",
    level: 4,
    tonality: "major",
    meterKey: "4/4",
    feel: "swing",
    swingRatio: 2 / 3,
    keys: JAZZ_PHRASES_KEYS,
    chords: [
      jpChord("ii7", 0, 18, { velocity: 0.58, gate: 0.85 }),
      jpChord("V7", 24, 42, { velocity: 0.58, gate: 0.85 }),
      jpChord("Imaj7", 48, 78, { velocity: 0.60, gate: 0.88 })
    ],
    bars: [
      [
        jpNote(3, "e"), jpNote(4, "e"), jpNote(5, "e"), jpNote(3, "e"),
        jpNote(4, "e"), jpNote(6, "e"), jpNote(4, "q")
      ],
      [
        jpNote(5, "e"), jpNote(4, "e"), jpNote(2, "q"),
        jpNote(0, "h", { art: "tenuto" })
      ]
    ]
  }
]);

// =====================================================================
// Realisierung, Begleit-Voicings & Validierung (rein & isoliert testbar)
// =====================================================================

function clampJazzPhraseLevel(level) {
  const n = Number(level);
  return Number.isInteger(n) && n >= 1 && n <= JAZZ_PHRASES_MAX_LEVEL ? n : 1;
}

function getJazzPhraseTemplatesForLevel(level) {
  const safe = clampJazzPhraseLevel(level);
  return JAZZ_PHRASE_TEMPLATES.filter(t => t.level === safe);
}

function buildJazzPhraseAccompanimentChord(keyCode, symbol) {
  const entry = JAZZ_PROGRESSION_CHORDS[symbol];
  if (!entry) throw new RangeError(`Unknown jazz phrase chord symbol: ${symbol}`);
  const [offset, degree, quality] = entry;
  const tonicMidi = HARMONIC_DATA.roots[keyCode]?.midi;
  if (!Number.isInteger(tonicMidi)) throw new RangeError(`Unsupported jazz phrase key: ${keyCode}`);
  const rootPc = normalizePitchClass(tonicMidi + offset);
  const rootKey = CHORD_ROOT_KEY_BY_PC[rootPc];
  const voicing = buildJazzVoicing(rootKey, quality, [1, 3, 7]);
  // Bass zwischen G2 (43) und F♯3 (54) halten, damit die Grundtöne auch am Telefon klar klingen.
  const bassMidi = 43 + normalizePitchClass(rootPc - 7);
  const floorMidi = Math.max(50, bassMidi + 3);
  const midis = voicing.tones.slice(1).map(tone => {
    const pc = normalizePitchClass(tone.midi);
    return floorMidi + normalizePitchClass(pc - floorMidi);
  }).sort((a, b) => a - b);
  const label = spellChordToneName(tonicMidi + offset, tonicMidi, keyCode, degree, false)
    + (quality === "maj" ? "" : getLocalizedChordDef(quality).symbol);
  return { symbol, label, bassMidi, midis };
}

function realizeJazzPhraseEvent(item, { keyCode, notationKey }) {
  const rhythm = JAZZ_PHRASES_RHYTHM[item.r || "q"];
  if (!rhythm) throw new RangeError(`Unsupported jazz phrase rhythm: ${item.r}`);
  if (item.kind === "rest" || rhythm.kind === "rest") {
    return {
      kind: "rest",
      base: rhythm.base,
      dotted: rhythm.dotted,
      ticks: rhythm.ticks,
      tiedToNext: false,
      staffStep: null,
      sign: 0,
      accidental: null,
      articulation: "normal"
    };
  }
  const rootMidi = JAZZ_PHRASES_MELODY_ROOTS[keyCode];
  if (!Number.isInteger(rootMidi)) throw new RangeError(`Unsupported jazz phrase key: ${keyCode}`);
  const octShift = Math.floor(item.d / 7);
  const degreeIdx = ((item.d % 7) + 7) % 7;
  const midi = rootMidi + octShift * 12 + JAZZ_PHRASES_MAJOR_SCALE[degreeIdx] + (item.alt || 0);
  const spelled = spellMelodyPitch(midi, degreeIdx, notationKey, "treble");
  return {
    kind: "note",
    base: rhythm.base,
    dotted: rhythm.dotted,
    ticks: rhythm.ticks,
    tiedToNext: Boolean(item.tie),
    staffStep: spelled.staffStep,
    sign: spelled.shownAccidental,
    accidental: spelled.accidental,
    articulation: item.art || "normal"
  };
}

function realizeJazzPhraseBars(templateBars, ctx) {
  return templateBars.map(bar => bar.map(item => realizeJazzPhraseEvent(item, ctx)));
}

function realizeJazzPhraseScore(template, keyCode, { feelOverride = null, barsOverride = null } = {}) {
  const tonality = template.tonality || "major";
  const meterKey = template.meterKey || "4/4";
  const meter = getVoiceDictationMeter(meterKey);
  if (!meter) throw new RangeError(`Unsupported meter: ${meterKey}`);
  const notationKey = getMelodyNotationKey({ keyCode, tonality });
  const rawBars = realizeJazzPhraseBars(barsOverride || template.bars, { keyCode, notationKey });
  // Taktgebundene Versetzungszeichen (z. B. Auflösungszeichen nach chromatischer Annäherung)
  // direkt am Bar-Kontext berechnen, damit feste Folgetöne in Stufe 2 korrekt notiert sind.
  const bars = rawBars.map(bar => {
    const resolved = resolveMelodyDictationBar(notationKey.keySig, bar, { clefId: "treble", draftMode: false });
    return bar.map((ev, idx) => ev.kind === "note" && resolved[idx]?.note
      ? { ...ev, sign: resolved[idx].note.shownAccidental }
      : ev);
  });
  const accompaniment = (template.chords || []).map((ch, idx) => {
    const built = buildJazzPhraseAccompanimentChord(keyCode, ch.symbol);
    return {
      ...built,
      start: ch.start,
      end: ch.end,
      bar: ch.bar,
      chordIndex: idx,
      velocity: ch.velocity ?? 0.62,
      gate: ch.gate ?? 0.90,
      legato: "chord"
    };
  });
  return {
    keyCode,
    tonality,
    keySig: notationKey.keySig,
    ...meter,
    barCount: bars.length,
    feel: feelOverride || template.feel || "straight",
    swingRatio: template.swingRatio || VOICE_DICT_DEFAULT_SWING_RATIO,
    voices: {
      melody: { clefId: "treble", bars }
    },
    accompaniment
  };
}

function getJazzPhraseMidiSignature(score, bars) {
  return bars.map(bar => {
    const resolved = resolveMelodyDictationBar(score.keySig, bar, { clefId: "treble", draftMode: false });
    return melodyBarToSoundSpans(resolved).spans.map(s => `${s.start}-${s.end}:${s.midi}`).join(",");
  }).join("|");
}

function getJazzPhraseRhythmSignature(bars) {
  return bars.map(bar => bar.map(ev => `${ev.kind}:${ev.base}:${ev.dotted ? 1 : 0}:${ev.ticks}:${ev.tiedToNext ? 1 : 0}`).join(",")).join("|");
}

function validateJazzPhraseTemplate(template) {
  const errors = [];
  if (!template || !template.id) errors.push("missing id");
  if (!Number.isInteger(template.level) || template.level < 1 || template.level > JAZZ_PHRASES_MAX_LEVEL) {
    errors.push(`invalid level: ${template.level}`);
  }
  const expectedBars = template.level === 1 ? 1 : 2;
  if (!Array.isArray(template.bars) || template.bars.length !== expectedBars) {
    errors.push(`expected ${expectedBars} bars, got ${template.bars?.length}`);
  }
  const keys = Array.isArray(template.keys) && template.keys.length ? template.keys : JAZZ_PHRASES_KEYS;
  for (const keyCode of keys) {
    const score = realizeJazzPhraseScore(template, keyCode);
    const melodyBars = score.voices.melody.bars;
    melodyBars.forEach((bar, bIdx) => {
      const total = getRhythmBarTotalTicks(bar);
      if (total !== score.barTicks) errors.push(`${template.id}[${keyCode}] bar ${bIdx} ticks=${total}`);
      const resolved = resolveMelodyDictationBar(score.keySig, bar, { clefId: "treble", draftMode: false });
      resolved.forEach((ev, eIdx) => {
        if (ev.kind !== "note") return;
        if (ev.note.staffStep < -3 || ev.note.staffStep > 10) {
          errors.push(`${template.id}[${keyCode}] b${bIdx}e${eIdx} out of range step=${ev.note.staffStep}`);
        }
        if (Math.abs(ev.note.accidental) > 1) {
          errors.push(`${template.id}[${keyCode}] b${bIdx}e${eIdx} double accidental=${ev.note.accidental}`);
        }
      });
    });

    if (template.level === 1) {
      const dists = template.distractors || [];
      if (dists.length !== 2) {
        errors.push(`${template.id} requires 2 distractors`);
      } else {
        const targetRhythm = getJazzPhraseRhythmSignature(melodyBars);
        const targetFirstMidi = resolveMelodyDictationBar(score.keySig, melodyBars[0], { clefId: "treble", draftMode: false })
          .find(ev => ev.kind === "note")?.note?.midi;
        const sigs = new Set([getJazzPhraseMidiSignature(score, melodyBars)]);
        dists.forEach((distBarsRaw, dIdx) => {
          const distScore = realizeJazzPhraseScore(template, keyCode, { barsOverride: distBarsRaw });
          const distBars = distScore.voices.melody.bars;
          if (getJazzPhraseRhythmSignature(distBars) !== targetRhythm) {
            errors.push(`${template.id}[${keyCode}] distractor ${dIdx} rhythm mismatch`);
          }
          const distFirstMidi = resolveMelodyDictationBar(distScore.keySig, distBars[0], { clefId: "treble", draftMode: false })
            .find(ev => ev.kind === "note")?.note?.midi;
          if (distFirstMidi !== targetFirstMidi) {
            errors.push(`${template.id}[${keyCode}] distractor ${dIdx} start pitch mismatch`);
          }
          sigs.add(getJazzPhraseMidiSignature(distScore, distBars));
        });
        if (sigs.size !== 3) errors.push(`${template.id}[${keyCode}] duplicate choice signature`);
      }
    }

    if (template.level === 2) {
      const gaps = template.gaps || [];
      if (gaps.length < 2) errors.push(`${template.id} needs >= 2 gaps`);
      gaps.forEach((g, gIdx) => {
        const ev = melodyBars[g.bar]?.[g.index];
        if (!ev || ev.kind !== "note") errors.push(`${template.id} gap ${gIdx} not a note`);
        if (g.bar === 0 && g.index === 0) errors.push(`${template.id} gap ${gIdx} hides starting note`);
        if (ev?.tiedToNext) errors.push(`${template.id} gap ${gIdx} is tied`);
      });
    }

    if (template.level === 4) {
      const straightSteps = planVoiceDictationPlayback(score, { includeAccompaniment: false, feel: "straight" });
      const swingSteps = planVoiceDictationPlayback(score, { includeAccompaniment: false, feel: "swing" });
      const hasSwingShift = swingSteps.some((st, i) => straightSteps[i] && (st.start !== straightSteps[i].start || st.end !== straightSteps[i].end));
      if (!hasSwingShift) errors.push(`${template.id}[${keyCode}] level 4 has no swung eighth pair`);
    }
  }
  return errors;
}

// =====================================================================
// Texte, Stufenlabels & Übungserzeugung
// =====================================================================

function jazzPhrasesTitle() {
  return getLocalizedMixModeLabel(JAZZ_PHRASES_MODE_ID);
}

function jazzPhrasesHint() {
  return tr(
    "Kurze Jazzmotive vom Hören bis zum Swing-Diktat mit Begleitung – Tonart und Startton sind angegeben.",
    "Short jazz motifs from listening to swing dictation with accompaniment — key and starting note are given."
  );
}

function jazzPhrasesLevelLabel(level) {
  switch (clampJazzPhraseLevel(level)) {
    case 1: return tr("Jazzmotive erkennen", "Recognize jazz motifs");
    case 2: return tr("Jazzphrasen ergänzen", "Complete jazz phrases");
    case 3: return tr("Jazzdiktat über ii–V–I", "ii–V–I jazz dictation");
    case 4: return tr("Swing-Diktat", "Swing dictation");
    default: return tr("Jazzmotive erkennen", "Recognize jazz motifs");
  }
}

function jazzPhrasesLevelSub(level) {
  switch (clampJazzPhraseLevel(level)) {
    case 1: return tr("1 Takt · Akkordtöne & Zielton", "1 bar · chord tones & target note");
    case 2: return tr("2 Takte · Synkopen & chromatische Annäherung", "2 bars · syncopation & chromatic approach");
    case 3: return tr("2 Takte · ii–V–I · gerade Achtel", "2 bars · ii–V–I · straight eighths");
    case 4: return tr("2 Takte · Swing-Achtel & Begleitung", "2 bars · swing eighths & accompaniment");
    default: return "";
  }
}

function jazzPhrasesTip(level) {
  switch (clampJazzPhraseLevel(level)) {
    case 1: return tr("Höre auf den Zielton am Ende des Takts – alle drei Bilder starten gleich.", "Listen for the target note at the end of the bar — all three choices start the same.");
    case 2: return tr("Der Rhythmus steht fest. Ergänze nur die fehlenden Tonhöhen und Vorzeichen.", "The rhythm is fixed. Fill in only the missing pitches and accidentals.");
    case 3: return tr("Die Akkordfolge ii–V–I gibt dir Halt: Achte auf Terz- und Septimziele.", "The ii–V–I harmony anchors the line: listen for third and seventh targets.");
    case 4: return tr("Swing wird als normale Achtel notiert. Du kannst die Melodie jederzeit allein anhören.", "Swing is notated as straight eighths. You can isolate the melody anytime.");
    default: return "";
  }
}

function getJazzPhraseStartNoteInfo(score) {
  const firstBar = score.voices.melody.bars[0] || [];
  const resolved = resolveMelodyDictationBar(score.keySig, firstBar, { clefId: "treble", draftMode: false });
  const firstNote = resolved.find(ev => ev.kind === "note")?.note || null;
  return firstNote;
}

function cloneJazzPhraseDraftBar(bar) {
  return Array.from(bar || [], ev => ({
    kind: ev.kind === "rest" ? "rest" : (ev.kind === "empty" ? "empty" : "note"),
    base: ev.base,
    dotted: Boolean(ev.dotted),
    ticks: Number(ev.ticks) || 0,
    tiedToNext: Boolean(ev.tiedToNext),
    staffStep: ev.staffStep != null ? Number(ev.staffStep) : null,
    sign: ev.sign ?? 0,
    accidental: ev.accidental != null ? Number(ev.accidental) : null,
    articulation: ev.articulation || "normal",
    fixed: Boolean(ev.fixed),
    isGap: Boolean(ev.isGap),
    gapIndex: Number.isInteger(ev.gapIndex) ? ev.gapIndex : -1
  }));
}

function cloneJazzPhraseDraftBars(bars) {
  return Array.from(bars || [], cloneJazzPhraseDraftBar);
}

function shuffleJazzPhraseArray(list) {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function buildJazzPhraseExerciseFromSpec(template, keyCode, { shuffleOptions = true, isTutorialDemo = false } = {}) {
  const score = realizeJazzPhraseScore(template, keyCode);
  const targetBars = cloneMelodyDictBars(score.voices.melody.bars);
  const startNote = getJazzPhraseStartNoteInfo(score);
  const keyName = getKeyDisplayName(keyCode, score.tonality);

  const ex = {
    type: JAZZ_PHRASES_MODE_ID,
    isJazzPhrases: true,
    level: template.level,
    templateId: template.id,
    keyCode,
    tonality: score.tonality,
    keySignatureId: score.keySig,
    keyName,
    meterKey: score.meterKey,
    beatsPerBar: score.beatsPerBar,
    ticksPerBeat: score.ticksPerBeat,
    barTicks: score.barTicks,
    barCount: score.barCount,
    melodyClef: "treble",
    feel: score.feel,
    swingRatio: score.swingRatio,
    score,
    targetBars,
    startNote,
    bars: [],
    reviewKey: template.id,
    reviewScope: JAZZ_PHRASES_MODE_ID,
    isTutorialDemo: Boolean(isTutorialDemo),
    isSolved: false,
    entryResult: null,
    mixWarning: null,
    isolatedMelody: false,
    playingBar: null,
    activePlaybackView: "full",
    hadWrongAttempt: false,
    // Level 1 (Erkennen)
    options: [],
    correctOptionKey: null,
    wrongChoiceKeys: [],
    lastWrongChoiceKey: null,
    // Level 2–4 (Noteneingabe)
    draftBars: [],
    gapList: [],
    activeGap: 0,
    activeBar: 0,
    selectedEventIndex: null,
    selectedValue: "eighth",
    dottedMode: false,
    cursorStep: startNote ? startNote.staffStep : 2,
    undoStack: [],
    invalidBars: [],
    wrongBars: [],
    barDetails: [],
    inputNotice: "",
    entryError: "",
    targetItem: {
      key: template.id,
      symbol: template.level === 1 ? "A" : `${keyName}`,
      label: `${keyName} · ${jazzPhrasesLevelLabel(template.level)}`
    }
  };

  if (template.level === 1) {
    const rawChoices = [
      { key: `${template.id}:target`, isCorrect: true, bars: targetBars },
      ...template.distractors.map((distRaw, idx) => {
        const distScore = realizeJazzPhraseScore(template, keyCode, { barsOverride: distRaw });
        return { key: `${template.id}:d${idx + 1}`, isCorrect: false, bars: cloneMelodyDictBars(distScore.voices.melody.bars) };
      })
    ];
    const ordered = shuffleOptions ? shuffleJazzPhraseArray(rawChoices) : rawChoices;
    ex.options = ordered.map((opt, idx) => ({
      ...opt,
      letter: JAZZ_PHRASES_CHOICE_LETTERS[idx]
    }));
    const correctOpt = ex.options.find(o => o.isCorrect);
    ex.correctOptionKey = correctOpt.key;
    ex.targetItem = {
      key: correctOpt.key,
      symbol: correctOpt.letter,
      label: `${correctOpt.letter} · ${keyName}`
    };
  } else if (template.level === 2) {
    const gapSet = new Map();
    (template.gaps || []).forEach((g, idx) => gapSet.set(`${g.bar}:${g.index}`, idx));
    ex.gapList = (template.gaps || []).map((g, idx) => ({ bar: g.bar, index: g.index, gapIndex: idx }));
    ex.draftBars = targetBars.map((bar, bIdx) => bar.map((ev, eIdx) => {
      const gIdx = gapSet.has(`${bIdx}:${eIdx}`) ? gapSet.get(`${bIdx}:${eIdx}`) : -1;
      if (gIdx >= 0) {
        return {
          kind: "empty",
          base: ev.base,
          dotted: Boolean(ev.dotted),
          ticks: ev.ticks,
          tiedToNext: Boolean(ev.tiedToNext),
          staffStep: null,
          sign: 0,
          accidental: null,
          articulation: ev.articulation || "normal",
          fixed: false,
          isGap: true,
          gapIndex: gIdx
        };
      }
      return {
        ...cloneJazzPhraseDraftBar([ev])[0],
        fixed: true,
        isGap: false,
        gapIndex: -1
      };
    }));
    refreshJazzPhraseFixedSigns(ex);
    ex.activeGap = 0;
    ex.activeBar = ex.gapList[0]?.bar || 0;
    ex.selectedEventIndex = ex.gapList[0]?.index ?? null;
  } else {
    ex.draftBars = Array.from({ length: score.barCount }, () => []);
    ex.activeBar = 0;
    ex.selectedEventIndex = null;
    ex.selectedValue = "eighth";
  }

  return ex;
}

function generateJazzPhraseExercise() {
  const level = clampJazzPhraseLevel(getExerciseModeCurrentLevel(JAZZ_PHRASES_MODE_ID));
  const templates = getJazzPhraseTemplatesForLevel(level);
  const prev = state.currentExercise;
  const prevId = prev?.type === JAZZ_PHRASES_MODE_ID && prev.level === level && !prev.isTutorialDemo ? prev.templateId : null;
  const poolIds = templates.map(t => t.id);
  const pickedId = pickTargetKeyWithSessionReview(JAZZ_PHRASES_MODE_ID, poolIds, { excludeKey: prevId });
  const template = templates.find(t => t.id === pickedId) || templates[0];
  const keys = Array.isArray(template.keys) && template.keys.length ? template.keys : JAZZ_PHRASES_KEYS;
  const preferredKey = state.currentKey && keys.includes(state.currentKey) ? state.currentKey : null;
  const prevKey = prev?.type === JAZZ_PHRASES_MODE_ID ? prev.keyCode : null;
  const keyPool = keys.length > 1 && prevKey && !preferredKey ? keys.filter(k => k !== prevKey) : keys;
  const keyCode = preferredKey || keyPool[Math.floor(Math.random() * keyPool.length)];
  const ex = buildJazzPhraseExerciseFromSpec(template, keyCode, { shuffleOptions: true });
  if (prev?.type === JAZZ_PHRASES_MODE_ID && prev.level === level && !prev.isTutorialDemo) {
    ex.isolatedMelody = Boolean(prev.isolatedMelody);
  }
  return ex;
}

function refreshJazzPhraseLabels(ex) {
  if (!ex || ex.type !== JAZZ_PHRASES_MODE_ID) return;
  ex.keyName = getKeyDisplayName(ex.keyCode, ex.tonality);
  ex.score.accompaniment.forEach(ch => {
    const rebuilt = buildJazzPhraseAccompanimentChord(ex.keyCode, ch.symbol);
    ch.label = rebuilt.label;
  });
  ex.startNote = getJazzPhraseStartNoteInfo(ex.score);
  if (ex.level === 1) {
    const correctOpt = ex.options.find(o => o.key === ex.correctOptionKey);
    if (correctOpt) {
      ex.targetItem = { key: correctOpt.key, symbol: correctOpt.letter, label: `${correctOpt.letter} · ${ex.keyName}` };
    }
  } else {
    ex.targetItem = { key: ex.templateId, symbol: ex.keyName, label: `${ex.keyName} · ${jazzPhrasesLevelLabel(ex.level)}` };
  }
}

// =====================================================================
// Wiedergabe (gemeinsame Uhr für Melodie + Begleitung, Einzeltakt, Solo)
// =====================================================================

function getJazzPhraseBpm() {
  const raw = Number(state.activeBpm || state.settings?.bpm || JAZZ_PHRASES_DEFAULT_BPM);
  return Number.isFinite(raw) && raw >= 48 && raw <= 180 ? raw : JAZZ_PHRASES_DEFAULT_BPM;
}

function checkJazzPhraseMixReady(ex) {
  const status = state.master.muted || !state.master.volume ? "muted" : audioEngine.getVoiceDictationMixStatus();
  if (status === "ready") {
    if (ex.mixWarning) {
      ex.mixWarning = null;
      syncJazzPhraseUI(ex);
    }
    return true;
  }
  ex.mixWarning = status;
  stopPlayback({ preserveStage: true });
  syncJazzPhraseUI(ex);
  announceForScreenReader(status === "muted"
    ? tr("Der Ton ist stummgeschaltet.", "Audio is muted.")
    : tr("Aktiviere ein Akkordinstrument im Mixer.", "Enable a chord instrument in the mixer."));
  return false;
}

function playJazzPhrase(ex = state.currentExercise, { barIndex = null, isolated = null, feelOverride = null, optionKey = null } = {}) {
  if (!ex || ex.type !== JAZZ_PHRASES_MODE_ID || ex !== state.currentExercise) return "ignored";
  if (!checkJazzPhraseMixReady(ex)) return ex.mixWarning;
  const includeAccompaniment = isolated != null ? !isolated : !ex.isolatedMelody;
  const targetScore = optionKey
    ? (() => {
        const opt = ex.options.find(o => o.key === optionKey);
        if (!opt) return ex.score;
        return { ...ex.score, voices: { melody: { clefId: "treble", bars: opt.bars } } };
      })()
    : ex.score;

  ex.activePlaybackView = optionKey ? "compare" : (!includeAccompaniment ? "solo" : (barIndex != null ? "bar" : "full"));
  const status = playVoiceDictation(targetScore, getJazzPhraseBpm(), {
    barIndex,
    includeAccompaniment,
    feel: feelOverride || ex.feel,
    swingRatio: ex.swingRatio,
    onBarChange(bar) {
      if (state.currentExercise !== ex) return;
      ex.playingBar = bar;
      if (ex.level >= 2) renderJazzPhraseView({ ex });
    },
    onEnded() {
      if (state.currentExercise !== ex) return;
      ex.playingBar = null;
      if (ex.level >= 2) renderJazzPhraseView({ ex });
      if (barIndex == null && !optionKey && typeof isExerciseTutorialRunning === "function" && isExerciseTutorialRunning()) {
        onExerciseTutorialPlaybackEnded(ex);
        return;
      }
      if (barIndex == null && !optionKey && ex.entryResult && ["correct", "redundant"].includes(ex.entryResult)) {
        scheduleJazzPhraseAdvance(ex);
      } else if (barIndex == null && !optionKey && !ex.entryResult && !ex.isSolved && state.settings.loop) {
        audioEngine.registerTimer(() => {
          if (state.currentExercise === ex && state.currentView === "exercise" && state.settings.loop && !ex.entryResult && !ex.isSolved) {
            playJazzPhrase(ex);
          }
        }, 650);
      }
    }
  });
  return status;
}

function playJazzPhraseStartNote(ex = state.currentExercise) {
  if (!ex || ex.type !== JAZZ_PHRASES_MODE_ID || ex !== state.currentExercise) return "ignored";
  stopPlayback({ preserveStage: true });
  prepareAudioNonBlocking();
  if (!checkJazzPhraseMixReady(ex)) return ex.mixWarning;
  if (!ex.startNote) return "ignored";
  audioEngine.playStep([ex.startNote.noteName], 0.95, null, "melody-note", {
    exactVoices: true, guitarVoicing: false, legato: false, velocity: 0.92
  });
  return "playing";
}

// Hörbeispiele für Wissensartikel (art-jazz-phrasing) und Tutorial-Kontrast
function playJazzPhraseArticleExample(exampleKey, feel = null, { isolated = false } = {}) {
  const idMap = {
    "chord-target": "jp1_maj7_climb",
    "chromatic-sync": "jp2_sync_sharp4",
    "iivi-straight": "jp3_iivi_guide_line",
    "swing-compare": "jp4_swing_bounce"
  };
  const tplId = idMap[exampleKey] || exampleKey;
  const template = JAZZ_PHRASE_TEMPLATES.find(t => t.id === tplId) || JAZZ_PHRASE_TEMPLATES[0];
  const resolvedFeel = feel || template.feel || "straight";
  const score = realizeJazzPhraseScore(template, "C", { feelOverride: resolvedFeel });
  return playVoiceDictation(score, resolvedFeel === "swing" ? 96 : 92, {
    includeAccompaniment: !isolated,
    feel: resolvedFeel
  });
}

// =====================================================================
// Eingabe-Operationen (Stufe 2: Lücken mit geschütztem Rhythmus; Stufe 3–4: freier Editor)
// =====================================================================

function pushJazzPhraseUndo(ex) {
  if (!ex) return;
  ex.undoStack.push({
    draftBars: cloneJazzPhraseDraftBars(ex.draftBars),
    activeBar: ex.activeBar,
    activeGap: ex.activeGap,
    selectedEventIndex: ex.selectedEventIndex,
    selectedValue: ex.selectedValue,
    dottedMode: ex.dottedMode,
    cursorStep: ex.cursorStep
  });
  if (ex.undoStack.length > 60) ex.undoStack.shift();
}

function clearJazzPhraseTransientFeedback(ex) {
  if (!ex) return;
  ex.inputNotice = "";
  ex.entryError = "";
  ex.invalidBars = [];
  ex.wrongBars = [];
  ex.barDetails = [];
}

function getJazzPhraseSelectedEvent(ex) {
  const bar = ex?.draftBars?.[ex.activeBar] || [];
  if (!bar.length) return { bar, index: null, event: null };
  const idx = Number.isInteger(ex.selectedEventIndex) && ex.selectedEventIndex >= 0 && ex.selectedEventIndex < bar.length
    ? ex.selectedEventIndex
    : bar.length - 1;
  return { bar, index: idx, event: bar[idx] || null };
}

// Stufe 2: Lücken-Navigation & Tonhöheneingabe bei geschützter Rhythmusstruktur
function selectJazzPhraseGap(ex, gapIdx) {
  if (!ex || ex.level !== 2 || ex.entryResult) return false;
  const total = ex.gapList.length;
  if (!total) return false;
  const safe = ((Number(gapIdx) || 0) % total + total) % total;
  const slot = ex.gapList[safe];
  ex.activeGap = safe;
  ex.activeBar = slot.bar;
  ex.selectedEventIndex = slot.index;
  ex.inputNotice = "";
  const ev = ex.draftBars[slot.bar]?.[slot.index];
  if (ev && ev.kind === "note" && ev.staffStep != null) ex.cursorStep = ev.staffStep;
  if (state.currentExercise === ex) {
    syncJazzPhraseUI(ex);
    announceForScreenReader(formatEntryStatusLabel(
      tf("Lücke {n} · Takt {b}", "Gap {n} · Bar {b}", { n: safe + 1, b: slot.bar + 1 }), getJazzPhraseGapStatus(ex, slot)));
  }
  return true;
}

// Vorgegebene Töne behalten ihre Höhe: Nach jeder Eingabe steht nur dann ein Zeichen davor, wenn es nötig ist.
function refreshJazzPhraseFixedSigns(ex) {
  for (const bar of ex.draftBars) {
    const alterations = new Map();
    for (const ev of bar) {
      if (ev.kind !== "note" || ev.staffStep == null) continue;
      const prior = alterations.has(ev.staffStep)
        ? alterations.get(ev.staffStep)
        : getNotationNoteFromStaffStep("treble", ev.staffStep, 0, ex.keySignatureId).keySigAccidental;
      if (ev.fixed) ev.sign = ev.accidental === prior ? 0 : (ev.accidental || "nat");
      alterations.set(ev.staffStep, ev.sign === "nat" ? 0 : ev.sign === "double-sharp" ? 2 : (ev.sign || prior));
    }
  }
}

function setJazzPhraseGapPitch(ex, staffStep, options = {}) {
  if (!ex || ex.level !== 2 || ex.entryResult) return false;
  const slot = ex.gapList[ex.activeGap];
  if (!slot) return false;
  const ev = ex.draftBars[slot.bar]?.[slot.index];
  if (!ev || ev.fixed || !ev.isGap) return false;
  const clamped = Math.max(-4, Math.min(12, Math.round(Number(staffStep) || 0)));
  pushJazzPhraseUndo(ex);
  clearJazzPhraseTransientFeedback(ex);
  ev.kind = "note";
  ev.staffStep = clamped;
  if (options.sign !== undefined) ev.sign = options.sign;
  refreshJazzPhraseFixedSigns(ex);
  ex.cursorStep = clamped;
  if (state.currentExercise === ex) {
    syncJazzPhraseUI(ex);
    const resolved = resolveMelodyDictationBar(ex.keySignatureId, ex.draftBars[slot.bar], { clefId: "treble", draftMode: true });
    announceForScreenReader(resolved[slot.index]?.note?.displayName || "");
  }
  return true;
}

function nudgeJazzPhraseGapPitch(ex, delta) {
  if (!ex || ex.level !== 2 || ex.entryResult) return false;
  const slot = ex.gapList[ex.activeGap];
  if (!slot) return false;
  const ev = ex.draftBars[slot.bar]?.[slot.index];
  if (!ev || ev.fixed || !ev.isGap) return false;
  const baseStep = ev.kind === "note" && ev.staffStep != null ? ev.staffStep + delta : (ex.cursorStep ?? 2);
  return setJazzPhraseGapPitch(ex, baseStep);
}

function toggleJazzPhraseGapAccidental(ex, sign) {
  if (!ex || ex.level !== 2 || ex.entryResult) return false;
  const slot = ex.gapList[ex.activeGap];
  if (!slot) return false;
  const ev = ex.draftBars[slot.bar]?.[slot.index];
  if (!ev || ev.fixed || !ev.isGap || ev.kind !== "note" || ev.staffStep == null) {
    ex.inputNotice = tr("Setze zuerst eine Note in die Lücke.", "Place a note in the gap first.");
    if (state.currentExercise === ex) {
      renderJazzPhraseStage(ex);
      announceForScreenReader(ex.inputNotice);
    }
    return false;
  }
  pushJazzPhraseUndo(ex);
  clearJazzPhraseTransientFeedback(ex);
  ev.sign = ev.sign === sign ? 0 : sign;
  refreshJazzPhraseFixedSigns(ex);
  if (state.currentExercise === ex) {
    syncJazzPhraseUI(ex);
    const resolved = resolveMelodyDictationBar(ex.keySignatureId, ex.draftBars[slot.bar], { clefId: "treble", draftMode: true });
    announceForScreenReader(resolved[slot.index]?.note?.displayName || "");
  }
  return true;
}

function clearJazzPhraseGap(ex) {
  if (!ex || ex.level !== 2 || ex.entryResult) return false;
  const slot = ex.gapList[ex.activeGap];
  if (!slot) return false;
  const ev = ex.draftBars[slot.bar]?.[slot.index];
  if (!ev || ev.fixed || !ev.isGap || ev.kind === "empty") return false;
  pushJazzPhraseUndo(ex);
  clearJazzPhraseTransientFeedback(ex);
  ev.kind = "empty";
  ev.staffStep = null;
  ev.sign = 0;
  refreshJazzPhraseFixedSigns(ex);
  if (state.currentExercise === ex) {
    syncJazzPhraseUI(ex);
    announceForScreenReader(tf("Lücke {n} geleert", "Gap {n} cleared", { n: ex.activeGap + 1 }));
  }
  return true;
}

// Stufe 3 & 4: Vollständige Melodiediktat-Eingabe (Tonhöhe + Dauer im bestehenden Format)
function selectJazzPhraseBar(ex, barIdx) {
  if (!ex || ex.level < 3) return false;
  const next = Math.max(0, Math.min(ex.targetBars.length - 1, Number(barIdx) || 0));
  if (next === ex.activeBar) return false;
  ex.activeBar = next;
  const bar = ex.draftBars[next] || [];
  ex.selectedEventIndex = bar.length ? bar.length - 1 : null;
  ex.inputNotice = "";
  const lastNote = [...bar].reverse().find(ev => ev.kind === "note");
  if (lastNote && lastNote.staffStep != null) ex.cursorStep = lastNote.staffStep;
  if (state.currentExercise === ex) {
    syncJazzPhraseUI(ex);
    announceForScreenReader(getMelodyDictBarLabel(ex, next));
  }
  return true;
}

function selectJazzPhraseEvent(ex, barIdx, eventIdx) {
  if (!ex || ex.entryResult) return false;
  if (ex.level === 2) {
    const ev = ex.draftBars[barIdx]?.[eventIdx];
    if (ev && ev.isGap && ev.gapIndex >= 0) return selectJazzPhraseGap(ex, ev.gapIndex);
    // Vorgegebene Noten sind geschützt und werden nicht überschrieben.
    return false;
  }
  if (ex.level < 3) return false;
  const nextBar = Math.max(0, Math.min(ex.targetBars.length - 1, Number(barIdx) || 0));
  const bar = ex.draftBars[nextBar] || [];
  const idx = Number(eventIdx);
  if (!Number.isInteger(idx) || idx < 0 || idx >= bar.length) return false;
  ex.activeBar = nextBar;
  ex.selectedEventIndex = idx;
  ex.inputNotice = "";
  if (bar[idx]?.kind === "note" && bar[idx].staffStep != null) ex.cursorStep = bar[idx].staffStep;
  if (state.currentExercise === ex) {
    syncJazzPhraseUI(ex);
    const ev = resolveMelodyDictationBar(ex.keySignatureId, bar, { clefId: "treble", draftMode: true })[idx];
    const label = [ev.kind === "rest" ? "" : ev.note?.displayName, describeRhythmEvent(ev)].filter(Boolean).join(" ");
    const barLabel = formatEntryStatusLabel(tf("Takt {n}", "Bar {n}", { n: nextBar + 1 }), getMelodyDictBarStatus(ex, nextBar));
    announceForScreenReader(formatEntrySelectionLabel(label, idx, bar.length, barLabel));
  }
  return true;
}

// Im falschen Takt kann eine einzelne Lücke trotzdem stimmen: verglichen wird wie in evaluateMelodyDictation
function getJazzPhraseGapStatus(ex, slot) {
  const barStatus = getMelodyDictBarStatus(ex, slot.bar);
  if (barStatus !== "wrong") return barStatus;
  const [target, draft] = [[ex.targetBars, false], [ex.draftBars, true]].map(([bars, draftMode]) =>
    resolveMelodyDictationBar(ex.keySignatureId, bars[slot.bar], { clefId: "treble", draftMode })[slot.index]?.note);
  return isMatchingMelodyDictNote(ex.keySignatureId, "treble", target, draft, true) ? "correct" : "wrong";
}

// Pfeil links/rechts: Lücke für Lücke (Stufe 2) bzw. Note für Note, am Taktende weiter in den Nachbartakt
function moveJazzPhraseSelection(ex, dir) {
  if (!ex || ex.level < 2 || ex.entryResult) return false;
  if (ex.level === 2) return selectJazzPhraseGap(ex, ex.activeGap + dir);
  const next = stepEntrySelection(ex.draftBars, ex.activeBar, getJazzPhraseSelectedEvent(ex).index, dir);
  return next.event == null ? selectJazzPhraseBar(ex, next.bar) : selectJazzPhraseEvent(ex, next.bar, next.event);
}

function selectJazzPhraseValue(ex, base) {
  if (!ex || ex.level < 3 || ex.entryResult || !MELODY_DICT_BASE_TICKS[base]) return false;
  ex.selectedValue = base;
  ex.inputNotice = "";
  if (state.currentExercise === ex) renderJazzPhraseControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
  return true;
}

function toggleJazzPhraseDot(ex) {
  if (!ex || ex.level < 3 || ex.entryResult) return false;
  ex.dottedMode = !ex.dottedMode;
  ex.inputNotice = "";
  if (state.currentExercise === ex) {
    renderJazzPhraseControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
    announceForScreenReader(ex.dottedMode ? tr("Punktierung aktiv", "Dotted value on") : tr("Punktierung aus", "Dotted value off"));
  }
  return true;
}

function appendJazzPhraseNote(ex, staffStep = ex.cursorStep, options = {}) {
  if (!ex || ex.level < 3 || ex.entryResult) return false;
  const base = options.base || ex.selectedValue || "eighth";
  const dotted = options.dotted != null ? Boolean(options.dotted) : Boolean(ex.dottedMode);
  const ticks = getMelodyDictSelectedTicks(ex, { base, dotted });
  if (!ticks) return false;
  const bar = ex.draftBars[ex.activeBar];
  const used = getRhythmBarTotalTicks(bar);
  if (used + ticks > ex.barTicks) {
    const rem = ex.barTicks - used;
    ex.inputNotice = rem <= 0
      ? tf("Takt {n} ist bereits voll.", "Bar {n} is already full.", { n: ex.activeBar + 1 })
      : tf("Passt nicht mehr in Takt {n} (noch {rem} frei).", "Does not fit in bar {n} ({rem} left).", {
          n: ex.activeBar + 1, rem: formatRhythmTicksAsBeats(rem, ex.ticksPerBeat)
        });
    if (state.currentExercise === ex) {
      renderJazzPhraseStage(ex);
      announceForScreenReader(ex.inputNotice);
    }
    return false;
  }
  const clamped = Math.max(-4, Math.min(12, Math.round(Number(staffStep) || 0)));
  pushJazzPhraseUndo(ex);
  clearJazzPhraseTransientFeedback(ex);
  bar.push({
    kind: "note",
    base,
    dotted,
    ticks,
    tiedToNext: false,
    staffStep: clamped,
    sign: options.sign ?? 0,
    accidental: null,
    articulation: "normal",
    fixed: false,
    isGap: false,
    gapIndex: -1
  });
  ex.selectedEventIndex = bar.length - 1;
  ex.cursorStep = clamped;
  if (dotted && options.dotted == null) ex.dottedMode = false;
  if (state.currentExercise === ex) {
    syncJazzPhraseUI(ex);
    const resolved = resolveMelodyDictationBar(ex.keySignatureId, bar, { clefId: "treble", draftMode: true });
    announceForScreenReader((resolved[resolved.length - 1]?.note?.displayName || "") + " · " + getRhythmBarStatusText(ex, ex.activeBar));
  }
  return true;
}

function appendJazzPhraseRest(ex, options = {}) {
  if (!ex || ex.level < 3 || ex.entryResult) return false;
  const base = options.base || ex.selectedValue || "quarter";
  const dotted = options.dotted != null ? Boolean(options.dotted) : Boolean(ex.dottedMode);
  const ticks = getMelodyDictSelectedTicks(ex, { base, dotted });
  if (!ticks) return false;
  const bar = ex.draftBars[ex.activeBar];
  const used = getRhythmBarTotalTicks(bar);
  if (used + ticks > ex.barTicks) {
    const rem = ex.barTicks - used;
    ex.inputNotice = rem <= 0
      ? tf("Takt {n} ist bereits voll.", "Bar {n} is already full.", { n: ex.activeBar + 1 })
      : tf("Passt nicht mehr in Takt {n} (noch {rem} frei).", "Does not fit in bar {n} ({rem} left).", {
          n: ex.activeBar + 1, rem: formatRhythmTicksAsBeats(rem, ex.ticksPerBeat)
        });
    if (state.currentExercise === ex) {
      renderJazzPhraseStage(ex);
      announceForScreenReader(ex.inputNotice);
    }
    return false;
  }
  pushJazzPhraseUndo(ex);
  clearJazzPhraseTransientFeedback(ex);
  bar.push({
    kind: "rest",
    base,
    dotted,
    ticks,
    tiedToNext: false,
    staffStep: null,
    sign: 0,
    accidental: null,
    articulation: "normal",
    fixed: false,
    isGap: false,
    gapIndex: -1
  });
  ex.selectedEventIndex = bar.length - 1;
  if (dotted && options.dotted == null) ex.dottedMode = false;
  if (state.currentExercise === ex) {
    syncJazzPhraseUI(ex);
    announceForScreenReader(tr("Pause", "Rest") + " · " + getRhythmBarStatusText(ex, ex.activeBar));
  }
  return true;
}

function nudgeJazzPhrasePitch(ex, delta) {
  if (!ex || ex.entryResult) return false;
  if (ex.level === 2) return nudgeJazzPhraseGapPitch(ex, delta);
  if (ex.level < 3) return false;
  const { bar, index, event: selected } = getJazzPhraseSelectedEvent(ex);
  if (!selected || selected.kind !== "note") {
    const targetStep = Math.max(-4, Math.min(12, (ex.cursorStep ?? 2) + (bar.length ? delta : 0)));
    return appendJazzPhraseNote(ex, targetStep);
  }
  const nextStep = Math.max(-4, Math.min(12, selected.staffStep + delta));
  if (nextStep === selected.staffStep) return false;
  pushJazzPhraseUndo(ex);
  clearJazzPhraseTransientFeedback(ex);
  selected.staffStep = nextStep;
  ex.selectedEventIndex = index;
  ex.cursorStep = nextStep;
  if (state.currentExercise === ex) {
    syncJazzPhraseUI(ex);
    const resolved = resolveMelodyDictationBar(ex.keySignatureId, bar, { clefId: "treble", draftMode: true });
    announceForScreenReader(resolved[index]?.note?.displayName || "");
  }
  return true;
}

function toggleJazzPhraseAccidental(ex, sign) {
  if (!ex || ex.entryResult) return false;
  if (ex.level === 2) return toggleJazzPhraseGapAccidental(ex, sign);
  if (ex.level < 3) return false;
  const { bar, index, event: selected } = getJazzPhraseSelectedEvent(ex);
  if (!selected || selected.kind !== "note") {
    ex.inputNotice = tr("Setze zuerst eine Note, um ihr ein Vorzeichen zu geben.", "Place a note first to add an accidental.");
    if (state.currentExercise === ex) {
      renderJazzPhraseStage(ex);
      announceForScreenReader(ex.inputNotice);
    }
    return false;
  }
  pushJazzPhraseUndo(ex);
  clearJazzPhraseTransientFeedback(ex);
  selected.sign = selected.sign === sign ? 0 : sign;
  ex.selectedEventIndex = index;
  if (state.currentExercise === ex) {
    syncJazzPhraseUI(ex);
    const resolved = resolveMelodyDictationBar(ex.keySignatureId, bar, { clefId: "treble", draftMode: true });
    announceForScreenReader(resolved[index]?.note?.displayName || "");
  }
  return true;
}

function toggleJazzPhraseTie(ex) {
  if (!ex || ex.level < 3 || ex.entryResult) return false;
  const { index, event: selected } = getJazzPhraseSelectedEvent(ex);
  if (!selected || selected.kind !== "note") {
    ex.inputNotice = tr("Wähle zuerst eine Note.", "Select a note first.");
    if (state.currentExercise === ex) {
      renderJazzPhraseStage(ex);
      announceForScreenReader(ex.inputNotice);
    }
    return false;
  }
  pushJazzPhraseUndo(ex);
  clearJazzPhraseTransientFeedback(ex);
  selected.tiedToNext = !selected.tiedToNext;
  ex.selectedEventIndex = index;
  if (state.currentExercise === ex) {
    syncJazzPhraseUI(ex);
    announceForScreenReader(selected.tiedToNext ? tr("Haltebogen gesetzt", "Tie added") : tr("Haltebogen entfernt", "Tie removed"));
  }
  return true;
}

function deleteJazzPhraseEvent(ex) {
  if (!ex || ex.entryResult) return false;
  if (ex.level === 2) return clearJazzPhraseGap(ex);
  if (ex.level < 3) return false;
  const { bar, index } = getJazzPhraseSelectedEvent(ex);
  if (!bar || index == null || !bar.length) return false;
  pushJazzPhraseUndo(ex);
  clearJazzPhraseTransientFeedback(ex);
  bar.splice(index, 1);
  if (bar.length > 0 && bar[bar.length - 1].tiedToNext) bar[bar.length - 1].tiedToNext = false;
  if (index > 0 && bar[index - 1]?.tiedToNext && (!bar[index] || bar[index].kind !== "note")) {
    bar[index - 1].tiedToNext = false;
  }
  ex.selectedEventIndex = bar.length > 0 ? Math.max(0, Math.min(index - 1, bar.length - 1)) : null;
  const activeEv = ex.selectedEventIndex != null ? bar[ex.selectedEventIndex] : null;
  if (activeEv && activeEv.kind === "note" && activeEv.staffStep != null) ex.cursorStep = activeEv.staffStep;
  if (state.currentExercise === ex) {
    syncJazzPhraseUI(ex);
    announceForScreenReader(getRhythmBarStatusText(ex, ex.activeBar));
  }
  return true;
}

function undoJazzPhraseEdit(ex) {
  if (!ex || ex.level < 2 || ex.entryResult || !ex.undoStack.length) return false;
  const snap = ex.undoStack.pop();
  ex.draftBars = cloneJazzPhraseDraftBars(snap.draftBars);
  ex.activeBar = Math.max(0, Math.min(ex.targetBars.length - 1, snap.activeBar));
  ex.activeGap = snap.activeGap || 0;
  ex.selectedEventIndex = snap.selectedEventIndex;
  ex.selectedValue = snap.selectedValue || "eighth";
  ex.dottedMode = Boolean(snap.dottedMode);
  if (snap.cursorStep != null) ex.cursorStep = snap.cursorStep;
  clearJazzPhraseTransientFeedback(ex);
  if (state.currentExercise === ex) {
    syncJazzPhraseUI(ex);
    announceForScreenReader(tr("Rückgängig", "Undo"));
  }
  return true;
}

// =====================================================================
// Bewertung (Stufe 1 Auswahl, Stufe 2 Lücken, Stufe 3–4 freies Diktat)
// =====================================================================

function evaluateJazzPhraseDraft(ex) {
  if (!ex || ex.level < 2) return null;
  if (ex.level === 2) {
    const firstEmpty = ex.gapList.find(slot => {
      const ev = ex.draftBars[slot.bar]?.[slot.index];
      return !ev || ev.kind === "empty" || ev.staffStep == null;
    });
    if (firstEmpty) {
      return {
        status: "invalid",
        firstEmptyGap: firstEmpty.gapIndex,
        firstInvalidBar: firstEmpty.bar,
        invalidBars: [{ bar: firstEmpty.bar, kind: "incomplete", gapIndex: firstEmpty.gapIndex }],
        wrongBars: [],
        barDetails: ex.targetBars.map((_, b) => ({
          ok: false,
          invalidKind: b === firstEmpty.bar ? "incomplete" : null,
          rhythmOk: true,
          pitchOk: false,
          pitchDetail: "",
          redundant: false
        }))
      };
    }
  }
  // Chromatische Nebentöne haben zwei übliche Schreibweisen (Dis oder Es vor E): Beide zählen.
  return evaluateMelodyDictation(ex.keySignatureId, ex.targetBars, ex.draftBars, ex.barTicks, "treble", { anyChromaticSpelling: true });
}

// Nach einer richtigen Antwort bleibt die eigene Schreibweise der chromatischen Töne stehen
function keepJazzPhraseOwnSpelling(ex) {
  const resolved = resolveMelodyDictationBars(ex.keySignatureId, ex.draftBars, { clefId: "treble", draftMode: true });
  const ownSpans = melodyBarsToSoundSpans(resolved, ex.barTicks).spans;
  ex.targetBars.forEach((bar, barIdx) => {
    let start = barIdx * ex.barTicks;
    bar.forEach(ev => {
      const own = ev.kind === "note" && ownSpans.find(span => span.start <= start && start < span.end);
      if (own) {
        ev.staffStep = own.staffStep;
        ev.accidental = own.accidental;
      }
      start += ev.ticks;
    });
  });
}

function evaluateJazzPhraseChoice(ex, selectedKey, btnElement, options = {}) {
  if (!ex || ex.type !== JAZZ_PHRASES_MODE_ID || ex.level !== 1 || ex.isSolved || ex.entryResult) return;
  if (ex.wrongChoiceKeys.includes(selectedKey)) return;
  if (ex.isTutorialDemo && typeof _exTutorial === "object" && _exTutorial.phase !== "guided-act") return;
  if (!checkJazzPhraseMixReady(ex)) return;

  const isCorrect = selectedKey === ex.correctOptionKey;
  if (!ex.isTutorialDemo) {
    if (isCorrect) {
      noteSessionReviewAnswer(ex, true);
    } else if (!ex.hadWrongAttempt) {
      ex.hadWrongAttempt = true;
      noteSessionReviewAnswer(ex, false, ex.reviewKey);
      resetExerciseStreakOnAttempt(ex);
    }
  }

  if (isCorrect) {
    stopPlayback({ preserveStage: true });
    ex.isSolved = true;
    ex.entryResult = "correct";
    state.exerciseSolved = true;
    ex.lastWrongChoiceKey = null;
    syncJazzPhraseUI(ex);
    if (ex.isTutorialDemo) {
      prepareAudioNonBlocking();
      completeGuidedTileAct(ex, getTutorialRecipe(getTutorialGroupId(ex)), btnElement);
      return;
    }
    const streak = recordExerciseStreakSuccess(ex);
    triggerCelebrationFeedback(btnElement, { isMilestone: streak.isMilestone, inputPoint: options.inputPoint });
    advanceExerciseScaffoldStep(ex);
    announceForScreenReader(tr("Richtig!", "Correct!") + " " + ex.targetItem.label);
    if (shouldPlayCorrectAnswerAudio()) playJazzPhrase(ex);
    else scheduleJazzPhraseAdvance(ex);
  } else {
    ex.wrongChoiceKeys.push(selectedKey);
    ex.lastWrongChoiceKey = selectedKey;
    syncJazzPhraseUI(ex);
    announceForScreenReader(tr("Noch nicht ganz – vergleiche deine Wahl mit der Lösung.", "Not quite — compare your pick with the target."));
  }
}

function finishJazzPhrase(ex = state.currentExercise, skip = false) {
  if (!ex || ex.type !== JAZZ_PHRASES_MODE_ID || ex !== state.currentExercise || ex.entryResult) return null;
  if (ex.isTutorialDemo && typeof _exTutorial === "object" && _exTutorial.phase !== "guided-act") return null;

  if (!skip && ex.level === 1) return null;

  if (!skip) {
    if (!checkJazzPhraseMixReady(ex)) return null;
    const evalRes = evaluateJazzPhraseDraft(ex);
    if (evalRes.status === "invalid") {
      ex.invalidBars = evalRes.invalidBars;
      ex.wrongBars = [];
      ex.barDetails = evalRes.barDetails;
      if (ex.activeBar !== evalRes.firstInvalidBar) ex.selectedEventIndex = null;
      ex.activeBar = evalRes.firstInvalidBar;
      if (ex.level === 2 && Number.isInteger(evalRes.firstEmptyGap)) {
        ex.activeGap = evalRes.firstEmptyGap;
        const slot = ex.gapList[ex.activeGap];
        if (slot) ex.selectedEventIndex = slot.index;
        ex.inputNotice = tf("Lücke {n} ist noch leer.", "Gap {n} is still empty.", { n: evalRes.firstEmptyGap + 1 });
      } else {
        ex.inputNotice = formatRhythmEntryInvalidMessage(ex, evalRes.invalidBars[0]);
      }
      ex.entryError = "";
      syncJazzPhraseUI(ex);
      announceForScreenReader(ex.inputNotice);
      return evalRes;
    }

    if (evalRes.status === "wrong") {
      ex.invalidBars = [];
      ex.wrongBars = evalRes.wrongBars;
      ex.barDetails = evalRes.barDetails;
      if (evalRes.wrongBars.length > 0 && ex.activeBar !== evalRes.wrongBars[0]) {
        ex.activeBar = evalRes.wrongBars[0];
        ex.selectedEventIndex = null;
      }
      if (ex.level === 2) {
        const wrongGap = ex.gapList.find(slot => getJazzPhraseGapStatus(ex, slot) === "wrong");
        if (wrongGap) {
          ex.activeGap = wrongGap.gapIndex;
          ex.selectedEventIndex = wrongGap.index;
        }
      }
      ex.inputNotice = "";
      ex.entryError = formatMelodyDictBarErrorMessage(evalRes.wrongBars[0], evalRes.barDetails[evalRes.wrongBars[0]]);
      if (!ex.isTutorialDemo && !ex.hadWrongAttempt) {
        ex.hadWrongAttempt = true;
        noteSessionReviewAnswer(ex, false, ex.reviewKey);
        resetExerciseStreakOnAttempt(ex);
      }
      syncJazzPhraseUI(ex);
      const wrongText = getMelodyDictWrongText(ex);
      announceForScreenReader(ex.wrongBars.length > 1 ? `${wrongText.main}. ${wrongText.line}` : wrongText.main);
      return evalRes;
    }
    ex.entryResult = evalRes.status;
    keepJazzPhraseOwnSpelling(ex);
  } else {
    ex.entryResult = "skip";
  }

  stopPlayback({ preserveStage: true });
  ex.invalidBars = [];
  ex.wrongBars = [];
  ex.inputNotice = "";
  ex.entryError = "";
  ex.isSolved = !skip;
  state.exerciseSolved = !skip;
  ex.barDetails = ex.targetBars.map(() => ({
    ok: !skip, invalidKind: null, rhythmOk: !skip, pitchOk: !skip, pitchDetail: "", redundant: ex.entryResult === "redundant"
  }));

  if (ex.isTutorialDemo) {
    syncJazzPhraseUI(ex);
    prepareAudioNonBlocking();
    completeGuidedTileAct(ex, getTutorialRecipe(getTutorialGroupId(ex)), null);
    return { status: ex.entryResult };
  }

  if (skip) {
    noteFocusDrillSkipped(ex);
    resetExerciseStreakOnAttempt(ex);
  } else {
    noteSessionReviewAnswer(ex, true);
    const streak = recordExerciseStreakSuccess(ex);
    triggerCelebrationFeedback(null, { isMilestone: streak.isMilestone });
    advanceExerciseScaffoldStep(ex);
  }

  syncJazzPhraseUI(ex, "[data-entry-check]");
  announceForScreenReader(skip
    ? tr("Übersprungen – Musterlösung angezeigt.", "Skipped — solution shown.")
    : ex.entryResult === "redundant"
      ? tr("Richtig! Hinweis: Mindestens ein Vorzeichen war überflüssig.", "Correct! Note: at least one accidental was redundant.")
      : tr("Richtig!", "Correct!"));
  if (!skip && shouldPlayCorrectAnswerAudio()) playJazzPhrase(ex);
  else if (!skip) scheduleJazzPhraseAdvance(ex);
  return { status: ex.entryResult };
}

function scheduleJazzPhraseAdvance(ex) {
  if (ex.isTutorialDemo || !["correct", "redundant"].includes(ex.entryResult) || !state.settings.autoNextAfterCorrect) return;
  audioEngine.registerTimer(() => {
    if (state.currentView === "exercise" && state.settings.autoNextAfterCorrect && state.currentExercise === ex) {
      advanceJazzPhrase(ex);
    }
  }, holdForStageMoment(ex.entryResult === "redundant" ? 1600 : 1200));
}

function advanceJazzPhrase(ex = state.currentExercise) {
  if (!ex || ex.type !== JAZZ_PHRASES_MODE_ID || ex !== state.currentExercise || !ex.entryResult || ex.isTutorialDemo) return;
  stopPlayback({ preserveStage: true });
  const outcome = ex.entryResult === "skip" ? "skip" : "correct";
  if (typeof handlePracticeMixNotationAdvance === "function" && handlePracticeMixNotationAdvance(ex, outcome)) {
    return;
  }
  // „Weiter“ steht in Stufe 1 im Modul und verschwindet mit der neuen Aufgabe. Den Fokus hält dann der Antwortbereich selbst,
  // damit ein gehaltenes Enter nicht gleich die erste Karte wählt.
  const keepFocus = isJazzPhraseAnswerFocus(document.activeElement);
  generateExercise();
  if (keepFocus && !isJazzPhraseAnswerFocus(document.activeElement)) document.getElementById("degreeButtonsGrid")?.focus({ preventScroll: true });
}

function skipJazzPhrase() {
  const ex = state.currentExercise;
  if (!ex || ex.type !== JAZZ_PHRASES_MODE_ID) return;
  if (ex.entryResult) advanceJazzPhrase(ex);
  else finishJazzPhrase(ex, true);
}

// =====================================================================
// SVG-Notensatz (Stufe 1 Auswahlkarten & Stufen 2–4 Leadsheet-System)
// =====================================================================

function buildJazzPhraseChoiceSVG(option, score, labelText) {
  return buildVoiceListeningChoiceSVG({ clefId: "treble", bars: option.bars }, score, labelText);
}

function buildJazzPhraseGapBarSvg(resolvedEvents, { ticksPerBeat, barTicks, xStart, xEnd, clefId, barIdx, selectedIndex, interactive }) {
  if (!resolvedEvents.length) return "";
  const xs = computeRhythmBarEventPositions(resolvedEvents, barTicks, xStart, xEnd);
  const parts = [];
  const beamLines = [];
  const starts = [];
  let cursor = 0;
  for (const ev of resolvedEvents) {
    starts.push(cursor);
    cursor += ev.ticks;
  }

  // Gebalkte Achtelgruppen nur für gefüllte Noten zeichnen
  const beamed = new Map();
  let i = 0;
  while (i < resolvedEvents.length) {
    const ev = resolvedEvents[i];
    if (ev.kind === "note" && ev.note && ev.base === "eighth" && !ev.dotted) {
      const beatIdx = Math.floor(starts[i] / ticksPerBeat);
      const group = [i];
      let j = i + 1;
      while (j < resolvedEvents.length) {
        const nxt = resolvedEvents[j];
        if (nxt.kind !== "note" || !nxt.note || nxt.base !== "eighth" || nxt.dotted) break;
        if (Math.floor(starts[j] / ticksPerBeat) !== beatIdx) break;
        group.push(j);
        j++;
      }
      if (group.length >= 2) {
        const steps = group.map(idx => resolvedEvents[idx].note.staffStep);
        const stemUp = steps.reduce((s, v) => s + v, 0) < 4 * group.length;
        const ys = steps.map(notationStepToY);
        const tipY = stemUp ? Math.min(...ys) - 26 : Math.max(...ys) + 26;
        const firstX = xs[group[0]] + (stemUp ? 5.6 : -5.6);
        const lastX = xs[group[group.length - 1]] + (stemUp ? 5.6 : -5.6);
        beamLines.push(`<line class="melody-beam" x1="${firstX.toFixed(1)}" y1="${tipY.toFixed(1)}" x2="${lastX.toFixed(1)}" y2="${tipY.toFixed(1)}" stroke="currentColor" stroke-width="4.2"/>`);
        group.forEach(idx => beamed.set(idx, { stemUp, tipY }));
      }
      i = j;
    } else {
      i++;
    }
  }

  resolvedEvents.forEach((ev, idx) => {
    const cx = xs[idx];
    const isGap = Boolean(ev.isGap);
    const isSelected = interactive && selectedIndex === idx;
    const prevMid = idx > 0 ? (xs[idx - 1] + cx) / 2 : xStart - 10;
    const nextMid = idx < resolvedEvents.length - 1 ? (cx + xs[idx + 1]) / 2 : xEnd + 8;
    const hitLeft = Math.max(prevMid, cx - 13);
    const hitRight = Math.min(nextMid, cx + 13);
    const hitW = Math.max(14, hitRight - hitLeft);
    const evParts = [];

    if (isSelected) {
      const focusW = Math.min(24, Math.max(18, hitW));
      evParts.push(`<rect class="melody-dict-event-focus" x="${(cx - focusW / 2).toFixed(1)}" y="44" width="${focusW.toFixed(1)}" height="92" rx="6"/>`);
    }
    if (interactive && isGap) {
      evParts.push(`<rect class="melody-dict-event-hit" x="${hitLeft.toFixed(1)}" y="38" width="${hitW.toFixed(1)}" height="102" rx="5"/>`);
    }

    if (ev.kind === "empty") {
      const boxCls = "tv-empty-slot-box" + (isSelected ? " is-selected" : "");
      evParts.push(`<rect class="${boxCls}" x="${(cx - 10).toFixed(1)}" y="58" width="20" height="58" rx="6"/>`);
      const hollow = ev.base === "half";
      evParts.push(`<circle class="tv-empty-slot-dot${hollow ? " is-hollow" : ""}" cx="${cx.toFixed(1)}" cy="88" r="4.8"/>`);
      if (ev.base === "eighth") {
        evParts.push(`<line x1="${(cx + 4.8).toFixed(1)}" y1="88" x2="${(cx + 4.8).toFixed(1)}" y2="68" stroke="currentColor" stroke-width="1.6"/>`);
        evParts.push(`<path d="M${(cx + 4.8).toFixed(1)} 68 C${(cx + 6).toFixed(1)} 72, ${(cx + 11).toFixed(1)} 74, ${(cx + 8.5).toFixed(1)} 80" fill="none" stroke="currentColor" stroke-width="1.6"/>`);
      } else if (ev.base === "quarter" || ev.base === "half") {
        evParts.push(`<line x1="${(cx + 4.8).toFixed(1)}" y1="88" x2="${(cx + 4.8).toFixed(1)}" y2="68" stroke="currentColor" stroke-width="1.6"/>`);
      }
      if (ev.dotted) {
        evParts.push(`<circle cx="${(cx + 8.5).toFixed(1)}" cy="84" r="1.8" fill="currentColor"/>`);
      }
      evParts.push(`<text class="tv-empty-slot-num" x="${cx.toFixed(1)}" y="130" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="11" font-weight="700">${ev.gapIndex + 1}</text>`);
      parts.push(`<g class="melody-dict-event jp-gap-slot${isSelected ? " is-selected" : ""}" data-melody-bar="${barIdx}" data-melody-event="${idx}">${evParts.join("")}</g>`);
      return;
    }

    if (ev.kind === "rest") {
      evParts.push(`<g class="melody-staff-rest">${buildMelodyRestGlyphSVG(ev.ticks / 12, cx)}</g>`);
      parts.push(`<g class="melody-dict-event" data-melody-bar="${barIdx}" data-melody-event="${idx}">${evParts.join("")}</g>`);
      return;
    }

    const note = ev.note;
    const step = note.staffStep;
    const y = notationStepToY(step);
    const hollow = ev.base === "half";
    const beamOpt = beamed.get(idx);
    const stemUp = beamOpt ? beamOpt.stemUp : step < 4;
    const tipY = beamOpt ? beamOpt.tipY : (stemUp ? y - 26 : y + 26);
    const stemX = stemUp ? cx + 5.6 : cx - 5.6;

    getLedgerLinesForStep(step).forEach(ls => {
      const ly = notationStepToY(ls);
      evParts.push(`<line class="notation-ledger-line" x1="${(cx - 10.5).toFixed(1)}" y1="${ly}" x2="${(cx + 10.5).toFixed(1)}" y2="${ly}"/>`);
    });
    if (note.shownAccidental) {
      evParts.push(getNotationAccidentalGlyphSVG(note.shownAccidental, cx - 12.5, y, 0.85));
    }
    if (hollow) {
      evParts.push(`<ellipse cx="${cx.toFixed(1)}" cy="${y.toFixed(1)}" rx="6.0" ry="4.2" transform="rotate(-18 ${cx.toFixed(1)} ${y.toFixed(1)})" fill="var(--surface-card, #fff)" stroke="currentColor" stroke-width="2.0"/>`);
    } else {
      evParts.push(`<ellipse cx="${cx.toFixed(1)}" cy="${y.toFixed(1)}" rx="6.2" ry="4.5" transform="rotate(-18 ${cx.toFixed(1)} ${y.toFixed(1)})" fill="currentColor"/>`);
    }
    evParts.push(`<line x1="${stemX.toFixed(1)}" y1="${(stemUp ? y - 1 : y + 1).toFixed(1)}" x2="${stemX.toFixed(1)}" y2="${tipY.toFixed(1)}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>`);
    if (ev.base === "eighth" && !beamOpt) {
      evParts.push(stemUp
        ? `<path d="M${stemX.toFixed(1)} ${tipY.toFixed(1)} C${(stemX + 1).toFixed(1)} ${(tipY + 6).toFixed(1)}, ${(stemX + 9).toFixed(1)} ${(tipY + 8).toFixed(1)}, ${(stemX + 5.5).toFixed(1)} ${(tipY + 17).toFixed(1)}" fill="none" stroke="currentColor" stroke-width="2.0" stroke-linecap="round"/>`
        : `<path d="M${stemX.toFixed(1)} ${tipY.toFixed(1)} C${(stemX + 1).toFixed(1)} ${(tipY - 6).toFixed(1)}, ${(stemX + 9).toFixed(1)} ${(tipY - 8).toFixed(1)}, ${(stemX + 5.5).toFixed(1)} ${(tipY - 17).toFixed(1)}" fill="none" stroke="currentColor" stroke-width="2.0" stroke-linecap="round"/>`);
    }
    if (ev.dotted) {
      const dotY = step % 2 === 0 ? y - 3 : y;
      evParts.push(`<circle cx="${(cx + 10.2).toFixed(1)}" cy="${dotY.toFixed(1)}" r="2.0" fill="currentColor"/>`);
    }
    if (ev.tiedToNext) {
      const dir = stemUp ? 1 : -1;
      const next = resolvedEvents[idx + 1];
      if (next && next.kind === "note") {
        const nx = xs[idx + 1];
        const startY = y + dir * 6;
        const ctrlY = y + dir * 15;
        evParts.push(`<path class="melody-dict-tie" d="M${(cx + 2).toFixed(1)} ${startY.toFixed(1)} Q${((cx + nx) / 2).toFixed(1)} ${ctrlY.toFixed(1)} ${(nx - 2).toFixed(1)} ${startY.toFixed(1)}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/>`);
      }
    }
    if (isGap) {
      evParts.push(`<text class="tv-empty-slot-num" x="${cx.toFixed(1)}" y="132" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="10.5" font-weight="700">${ev.gapIndex + 1}</text>`);
    }
    parts.push(`<g class="melody-dict-event${isGap ? " jp-gap-filled" : " jp-fixed-note"}${isSelected ? " is-selected" : ""}" data-melody-bar="${barIdx}" data-melody-event="${idx}">${evParts.join("")}</g>`);
  });

  if (beamLines.length) parts.push(`<g class="melody-dict-beams">${beamLines.join("")}</g>`);
  return parts.join("");
}

function buildJazzPhraseDictationSVG(ex) {
  const showSolution = Boolean(ex.entryResult);
  const rawBars = showSolution ? ex.targetBars : ex.draftBars;
  const resolvedBars = rawBars.map(bar => {
    const alterations = new Map();
    return Array.from(bar || []).map(ev => {
      if (ev.kind === "rest" || ev.kind === "empty") return { ...ev, note: null, redundantAccidental: false };
      const step = Number(ev.staffStep);
      const baseNote = getNotationNoteFromStaffStep("treble", step, 0, ex.keySignatureId);
      const prior = alterations.has(step) ? alterations.get(step) : baseNote.keySigAccidental;
      let acc;
      let shown;
      let redundantAccidental = false;
      if (!showSolution) {
        const s = ev.sign ?? 0;
        acc = s === "nat" ? 0 : s === "double-sharp" ? 2 : (s || prior);
        shown = s;
        if (s !== 0 && acc === prior) redundantAccidental = true;
      } else {
        acc = ev.accidental != null ? Number(ev.accidental) : prior;
        shown = acc === prior ? 0 : acc === 2 ? "double-sharp" : (acc || "nat");
      }
      alterations.set(step, acc);
      const note = getNotationNoteFromStaffStep("treble", step, acc, ex.keySignatureId, shown);
      return { ...ev, note, redundantAccidental };
    });
  });

  const count = resolvedBars.length;
  const sigItems = getNotationKeySignatureSteps("treble", ex.keySignatureId);
  const startX = 6;
  const sigPitch = sigItems.length > 3 ? 9.5 : 10.5;
  const sigStartX = startX + 44;
  const sigHtml = sigItems.map((ks, i) =>
    getNotationAccidentalGlyphSVG(ks.accidental, sigStartX + i * sigPitch, notationStepToY(ks.staffStep), 0.88)
  ).join("");
  const sigRight = sigItems.length ? sigStartX + (sigItems.length - 1) * sigPitch + 9 : startX + 40;
  const timeX = sigRight + 11;
  const headerW = timeX + 18;
  const barW = 188;
  const width = headerW + count * barW + 10;
  const endX = width - 6;

  const staffLines = [0, 2, 4, 6, 8].map(st => {
    const ly = notationStepToY(st);
    return `<line class="notation-staff-line" x1="${startX}" y1="${ly}" x2="${endX}" y2="${ly}"/>`;
  }).join("");

  const timeHtml = `<g class="melody-time-sig" font-family="'Lauscher Sans', sans-serif" font-weight="700" font-size="21" text-anchor="middle" fill="currentColor">
    <text x="${timeX}" y="83.5">4</text>
    <text x="${timeX}" y="107.5">4</text>
  </g>`;

  const invalidSet = new Set((ex.invalidBars || []).map(item => item.bar));
  const wrongSet = new Set(ex.wrongBars || []);
  const barParts = [];

  for (let b = 0; b < count; b++) {
    const bx = headerW + b * barW;
    const isActive = !showSolution && ex.activeBar === b;
    const isPlaying = ex.playingBar === b;
    const isWrong = !showSolution && wrongSet.has(b);
    const isInvalid = !showSolution && invalidSet.has(b);
    const isCorrect = ex.barDetails?.[b]?.ok === true && (showSolution || ex.wrongBars.length > 0);
    const cls = [
      "melody-dict-bar",
      isActive ? "is-active" : "",
      isPlaying ? "is-playing" : "",
      isWrong ? "is-wrong" : "",
      isInvalid ? "is-invalid" : "",
      isCorrect ? "is-correct" : ""
    ].filter(Boolean).join(" ");

    barParts.push(`<g class="${cls}" data-melody-bar="${b}">`);
    barParts.push(`<rect class="melody-dict-bar-bg" x="${(bx + 2).toFixed(1)}" y="22" width="${(barW - 4).toFixed(1)}" height="130" rx="8"/>`);
    const barEndX = bx + barW;
    if (b === count - 1) {
      barParts.push(`<line x1="${(barEndX - 5).toFixed(1)}" y1="64" x2="${(barEndX - 5).toFixed(1)}" y2="112" stroke="currentColor" stroke-width="1.3"/>`);
      barParts.push(`<line x1="${(barEndX - 1.5).toFixed(1)}" y1="64" x2="${(barEndX - 1.5).toFixed(1)}" y2="112" stroke="currentColor" stroke-width="3.4"/>`);
    } else {
      barParts.push(`<line class="melody-barline" x1="${barEndX.toFixed(1)}" y1="64" x2="${barEndX.toFixed(1)}" y2="112" stroke="currentColor" stroke-width="1.4"/>`);
    }

    // Leadsheet-Akkordsymbole über dem Takt
    const barChords = ex.score.accompaniment.filter(ch => ch.bar === b);
    barChords.forEach(ch => {
      const rel = (ch.start - b * ex.barTicks) / ex.barTicks;
      const cx = bx + 22 + rel * (barW - 36);
      barParts.push(`<text class="jp-chord-symbol" x="${cx.toFixed(1)}" y="39" font-family="'Lauscher Sans', sans-serif" font-size="12" font-weight="700">${escapeHtml(ch.label)}</text>`);
    });

    if (ex.level === 2 && !showSolution) {
      barParts.push(buildJazzPhraseGapBarSvg(resolvedBars[b], {
        ticksPerBeat: ex.ticksPerBeat,
        barTicks: ex.barTicks,
        xStart: bx + 17,
        xEnd: bx + barW - (b === count - 1 ? 16 : 11),
        clefId: "treble",
        barIdx: b,
        selectedIndex: isActive ? ex.selectedEventIndex : null,
        interactive: true
      }));
    } else {
      barParts.push(buildMelodyDictationBarSvg(resolvedBars[b], {
        ticksPerBeat: ex.ticksPerBeat,
        barTicks: ex.barTicks,
        xStart: bx + 17,
        xEnd: bx + barW - (b === count - 1 ? 16 : 11),
        clefId: "treble",
        barIdx: b,
        selectedIndex: isActive ? getJazzPhraseSelectedEvent(ex).index : null,
        interactive: !showSolution && ex.level >= 3
      }));
    }

    if (ex.level >= 3) {
      const used = getRhythmBarTotalTicks(rawBars[b]);
      const ratio = Math.min(1, used / Math.max(1, ex.barTicks));
      const fillCls = used === ex.barTicks ? "is-full" : used > ex.barTicks ? "is-over" : "is-partial";
      const trackX = bx + 10;
      const trackW = barW - 20;
      barParts.push(`<rect class="rhythm-entry-fill-track" x="${trackX.toFixed(1)}" y="142" width="${trackW.toFixed(1)}" height="4" rx="2"/>`);
      if (ratio > 0) {
        barParts.push(`<rect class="rhythm-entry-fill-bar ${fillCls}" x="${trackX.toFixed(1)}" y="142" width="${(trackW * ratio).toFixed(1)}" height="4" rx="2"/>`);
      }
    }
    barParts.push(`<text class="rhythm-entry-bar-num" x="${(bx + 8).toFixed(1)}" y="39" font-family="'Lauscher Sans', sans-serif" font-size="11.5" font-weight="700">${b + 1}</text>`);
    // Rechts neben der Taktnummer beginnt das Akkordsymbol, deshalb steht die Marke darunter
    barParts.push(buildEntryStatusMarkSVG(isWrong ? "wrong" : isCorrect ? "correct" : "", bx + 7.5, 52));
    barParts.push("</g>");
  }

  const swingBadge = ex.feel === "swing"
    ? `<text class="jp-swing-svg-tag" x="${(endX - 6).toFixed(1)}" y="39" text-anchor="end" font-family="'Lauscher Sans', sans-serif" font-size="11.5" font-weight="700">Swing</text>`
    : "";

  const aria = `${ex.keyName} · ${jazzPhrasesLevelLabel(ex.level)}${ex.feel === "swing" ? " · Swing" : ""}`;
  return `<svg class="notation-staff-svg melody-staff-svg melody-dict-svg jp-dict-svg" viewBox="0 18 ${width} 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(aria)}" dir="ltr">
    ${staffLines}
    ${getNotationClefGlyphSVG("treble", startX + 8, 1, 1)}
    ${sigHtml ? `<g class="notation-keysig-layer">${sigHtml}</g>` : ""}
    ${timeHtml}
    ${barParts.join("")}
    ${swingBadge}
  </svg>`;
}

// =====================================================================
// UI-Rendering (Bühne, Notenpanel, Bedienelemente, Kategorie-Stufen)
// =====================================================================

function syncJazzPhraseActionButtons(ex) {
  const tonicRow = document.getElementById("tonicRefRow");
  if (tonicRow) tonicRow.classList.remove("hidden");
  const tonicBtn = document.getElementById("tonicRefBtn");
  const tonicLbl = document.getElementById("tonicRefLabel");
  const startLabel = ex.startNote?.displayName || ex.keyName;
  if (tonicBtn) {
    tonicBtn.classList.remove("hidden");
    tonicBtn.title = tf("Startton {note} anhören", "Hear starting note {note}", { note: startLabel });
  }
  if (tonicLbl) tonicLbl.textContent = `${tr("Start", "Start")}: ${startLabel}`;

  const repeatBtn = document.getElementById("repeatToneBtn");
  if (repeatBtn) {
    repeatBtn.classList.remove("hidden");
    const span = repeatBtn.querySelector("span");
    let label;
    let title;
    if (ex.level === 1) {
      label = tr("Melodie", "Melody");
      title = tr("Melodie allein anhören", "Hear melody alone");
    } else {
      label = tf("Takt {n}", "Bar {n}", { n: ex.activeBar + 1 });
      title = tf("Takt {n} einzeln anhören", "Hear bar {n} alone", { n: ex.activeBar + 1 });
    }
    if (span) span.textContent = label;
    else repeatBtn.textContent = label;
    repeatBtn.title = title;
  }
}

function renderJazzPhraseStage(ex) {
  if (!ex || ex.isTutorialDemo) return;
  const sub = document.getElementById("stageSubtext");
  const main = document.getElementById("stageMainText");
  const fn = document.getElementById("stageFunctionText");
  const startLabel = ex.startNote?.displayName || "";
  const swingPrefix = ex.feel === "swing" ? "Swing · " : "";
  const metaLine = `${swingPrefix}${ex.keyName}${startLabel ? ` · ${tr("Start", "Start")}: ${startLabel}` : ""}`;

  if (ex.mixWarning) {
    setCentralStageMode("stage-wrong");
    updateStageMascot("thinking");
    if (sub) sub.textContent = tr("MIXER PRÜFEN", "CHECK MIXER");
    if (main) main.textContent = ex.mixWarning === "muted"
      ? tr("Ton ist stumm", "Audio is muted")
      : tr("Nur Bass aktiv", "Bass only active");
    if (fn) fn.textContent = ex.mixWarning === "muted"
      ? tr("Schalte den Ton im Mixer ein.", "Unmute audio in the mixer.")
      : tr("Aktiviere im Mixer Klavier, Gitarre oder Streicher.", "Enable piano, guitar, or strings in the mixer.");
    renderStageStreakUI();
    return;
  }

  if (ex.entryResult === "correct" || ex.entryResult === "redundant") {
    setCentralStageMode("stage-playing");
    updateStageMascot("happy");
    if (sub) sub.textContent = metaLine;
    if (main) main.textContent = ex.entryResult === "redundant"
      ? tr("Richtig! (Warnvorzeichen)", "Correct! (redundant accidental)")
      : tr("Richtig!", "Correct!");
    if (fn) fn.textContent = ex.feel === "swing"
      ? tr("Dieselbe Notation funktioniert gerade und im Swing.", "The same notation works straight and swung.")
      : tr("Phrase sicher erkannt und notiert.", "Phrase accurately recognized and notated.");
    renderStageStreakUI();
    return;
  }

  if (ex.entryResult === "skip") {
    setCentralStageMode("stage-idle");
    updateStageMascot("idle");
    if (sub) sub.textContent = metaLine;
    if (main) main.textContent = tr("Übersprungen", "Skipped");
    if (fn) fn.textContent = tr("Musterlösung angezeigt – unten kannst du sie anhören.", "Solution shown — tap Play below to listen.");
    renderStageStreakUI();
    return;
  }

  if (ex.inputNotice) {
    setCentralStageMode("stage-idle");
    updateStageMascot("question");
    if (sub) sub.textContent = metaLine;
    if (main) main.textContent = ex.inputNotice;
    if (fn) fn.textContent = tr("Eingabe noch unvollständig – keine Fehlwertung.", "Input incomplete — no penalty.");
    renderStageStreakUI();
    return;
  }

  if (ex.wrongBars.length > 0 || ex.lastWrongChoiceKey) {
    setCentralStageMode("stage-wrong");
    updateStageMascot("thinking");
    if (sub) sub.textContent = metaLine;
    const wrongText = ex.level === 1
      ? {
          main: tr("Noch nicht ganz", "Not quite"),
          line: tr("Vergleiche deine Wahl mit der gesuchten Phrase.", "Compare your pick with the target phrase.")
        }
      : getMelodyDictWrongText(ex);
    if (main) main.textContent = wrongText.main;
    if (fn) fn.textContent = wrongText.line;
    renderStageStreakUI();
    return;
  }

  setCentralStageMode("stage-idle");
  updateStageMascot("idle");
  if (sub) sub.textContent = metaLine;
  if (main) main.textContent = jazzPhrasesLevelLabel(ex.level);
  if (fn) fn.textContent = jazzPhrasesTip(ex.level);
  renderStageStreakUI();
}

function renderJazzPhraseView({ ex = state.currentExercise } = {}) {
  if (!ex || ex.type !== JAZZ_PHRASES_MODE_ID) return;
  const titleEl = document.getElementById("moduleTitleText");
  const badgeEl = document.getElementById("targetBarBadge");
  const promptEl = document.getElementById("inputPromptText");
  const keyBtn = document.getElementById("moduleKeyBtn");
  if (keyBtn) keyBtn.classList.add("hidden");

  const startLabel = ex.startNote?.displayName || "";
  if (titleEl) titleEl.textContent = jazzPhrasesTitle();
  if (badgeEl) {
    badgeEl.textContent = `${ex.feel === "swing" ? "Swing · " : ""}${ex.keyName}${startLabel ? ` · ${startLabel}` : ""}`;
  }
  if (promptEl) {
    if (ex.entryResult) {
      promptEl.textContent = tr("Musterlösung:", "Solution:");
    } else if (ex.level === 1) {
      promptEl.textContent = tr("Welches Notenbild erklingt?", "Which notation matches?");
    } else if (ex.level === 2) {
      promptEl.textContent = tf("Lücke {n} ergänzen:", "Fill gap {n}:", { n: ex.activeGap + 1 });
    } else {
      promptEl.textContent = ex.feel === "swing"
        ? tf("Takt {n} (Swing · als Achtel notieren):", "Bar {n} (Swing · write as eighths):", { n: ex.activeBar + 1 })
        : tf("Takt {n} notieren:", "Notate bar {n}:", { n: ex.activeBar + 1 });
    }
  }

  syncJazzPhraseActionButtons(ex);

  const barsGrid = document.getElementById("barsGrid");
  if (barsGrid) {
    const restoreFocus = rememberControlFocus(barsGrid);
    if (ex.level === 1) {
      const chordLine = ex.score.accompaniment.map(c => c.label).join(" – ");
      const actions = [];
      if (ex.mixWarning) {
        actions.push(`<button type="button" class="vl-inline-btn is-warn" data-jp-action="open-mixer">${escapeHtml(tr("Mixer öffnen", "Open mixer"))}</button>`);
      } else if (ex.lastWrongChoiceKey && !ex.entryResult) {
        actions.push(`<button type="button" class="vl-inline-btn" data-jp-action="play-wrong">▶ ${escapeHtml(tr("Deine Wahl", "Your pick"))}</button>`);
        actions.push(`<button type="button" class="vl-inline-btn is-primary" data-jp-action="play-full">▶ ${escapeHtml(tr("Gesucht", "Target"))}</button>`);
      } else if (ex.entryResult) {
        actions.push(`<button type="button" class="vl-inline-btn" data-jp-action="play-full">▶ ${escapeHtml(tr("Mit Begleitung", "With chords"))}</button>`);
        actions.push(`<button type="button" class="vl-inline-btn" data-jp-action="play-solo">▶ ${escapeHtml(tr("Melodie", "Melody"))}</button>`);
        if (!state.practiceMix?.active && !ex.isTutorialDemo) {
          actions.push(`<button type="button" class="vl-inline-btn" data-jp-action="open-guide">${escapeHtml(tr("Artikel", "Guide"))}</button>`);
        }
        if (!ex.isTutorialDemo) {
          actions.push(`<button type="button" class="vl-inline-btn is-primary" data-entry-check="1">${escapeHtml(tr("Weiter", "Next"))}</button>`);
        }
      }
      barsGrid.className = "bars-grid voice-listening-bars";
      barsGrid.innerHTML = `<div class="voice-listening-panel jp-level1-panel">
        <div class="vl-lanes">
          <div class="vl-lane is-target">
            <span class="vl-lane-dot" aria-hidden="true"></span>
            <span class="vl-lane-name">${escapeHtml(ex.keyName)} · ${escapeHtml(tr("Startton", "Starting note"))}: <bdi dir="ltr">${escapeHtml(startLabel)}</bdi></span>
            <span class="vl-lane-meta" dir="ltr">${escapeHtml(chordLine)}</span>
          </div>
        </div>
        ${actions.length ? `<div class="vl-action-row">${actions.join("")}</div>` : ""}
      </div>`;
      barsGrid.querySelector('[data-jp-action="open-mixer"]')?.addEventListener("click", () => openMixerModal());
      barsGrid.querySelector('[data-jp-action="play-wrong"]')?.addEventListener("click", () => playJazzPhrase(ex, { optionKey: ex.lastWrongChoiceKey, isolated: true }));
      barsGrid.querySelector('[data-jp-action="play-full"]')?.addEventListener("click", () => playJazzPhrase(ex, { isolated: false }));
      barsGrid.querySelector('[data-jp-action="play-solo"]')?.addEventListener("click", () => playJazzPhrase(ex, { isolated: true }));
      barsGrid.querySelector('[data-jp-action="open-guide"]')?.addEventListener("click", () => openKnowledgeArticle("art-jazz-phrasing", { returnView: "exercise" }));
      barsGrid.querySelector('[data-entry-check]')?.addEventListener("click", e => {
        if (e.detail > 1) return;
        advanceJazzPhrase(ex);
      });
    } else {
      barsGrid.className = "bars-grid is-notation is-melody-dictation is-jazz-phrases";
      const warnHtml = ex.mixWarning
        ? `<div class="tv-mix-banner"><button type="button" class="btn-tool tv-open-mixer-btn" data-jp-action="open-mixer">${escapeHtml(tr("Mixer öffnen", "Open mixer"))}</button></div>`
        : "";
      barsGrid.innerHTML = `${warnHtml}<div id="jazzPhrasePanel" tabindex="-1" class="notation-staff-panel melody-dict-panel${ex.wrongBars.length ? " is-wrong" : ""}${["correct", "redundant"].includes(ex.entryResult) ? " is-correct" : ""}" dir="ltr">${buildJazzPhraseDictationSVG(ex)}</div>`;
      barsGrid.querySelector('[data-jp-action="open-mixer"]')?.addEventListener("click", () => openMixerModal());
      const svg = barsGrid.querySelector("svg");
      if (svg && !ex.entryResult) {
        svg.classList.add("entry-staff");
        svg.addEventListener("click", event => {
          const evEl = event.target.closest("[data-melody-event]");
          if (evEl) {
            const bIdx = Number(evEl.dataset.melodyBar);
            const eIdx = Number(evEl.dataset.melodyEvent);
            if (ex.level === 2) {
              const targetEv = ex.draftBars[bIdx]?.[eIdx];
              if (targetEv?.isGap) {
                if (targetEv.gapIndex !== ex.activeGap) {
                  selectJazzPhraseGap(ex, targetEv.gapIndex);
                  return;
                }
                // Klick auf aktive Lücke setzt direkt die Tonhöhe
              } else {
                // Vorgegebene Note: geschützt – nicht veränderbar
                return;
              }
            } else {
              selectJazzPhraseEvent(ex, bIdx, eIdx);
              return;
            }
          }
          const barEl = event.target.closest("[data-melody-bar]");
          if (barEl && ex.level >= 3) {
            const bIdx = Number(barEl.dataset.melodyBar);
            if (bIdx !== ex.activeBar) {
              selectJazzPhraseBar(ex, bIdx);
              return;
            }
          }
          const matrix = svg.getScreenCTM?.();
          if (!matrix) return;
          const pt = new window.DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
          const step = Math.round((pt.y - notationStepToY(0)) / (notationStepToY(1) - notationStepToY(0)));
          if (ex.level === 2) setJazzPhraseGapPitch(ex, step);
          else appendJazzPhraseNote(ex, step);
        });
      }
    }
    restoreFocus();
  }

  renderJazzPhraseStage(ex);
  bindJazzPhraseKeyboardShortcuts();
}

function renderJazzPhraseControls({ ex = state.currentExercise, btnGrid = document.getElementById("degreeButtonsGrid") } = {}) {
  if (!ex || ex.type !== JAZZ_PHRASES_MODE_ID || !btnGrid) return;
  // Ein Klick neben oder (in Safari) auf einen Knopf fokussiert so den Antwortbereich, und die Tasten wirken weiter
  resetExerciseButtonsGridClasses(btnGrid, { focusable: true });
  const restoreFocus = rememberControlFocus(btnGrid, {
    // Stufe 1: „Weiter“ steht im Modul darüber. Bis dahin hält der Antwortbereich selbst den Fokus, denn die nächste
    // Karte würde ein gehaltenes Enter gleich als Antwort werten
    fallback: ['[data-jp-gap-btn][aria-pressed="true"]', '[data-melody-bar-btn][aria-pressed="true"]', "[data-entry-check]", "#degreeButtonsGrid"]
  });
  btnGrid.innerHTML = "";

  if (ex.level === 1) {
    btnGrid.classList.add("voice-listening-grid");
    ex.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "vl-choice-btn";
      btn.dataset.choiceKey = opt.key;
      btn.dataset.choiceIndex = String(idx + 1);
      const isWrong = ex.wrongChoiceKeys.includes(opt.key);
      const isCorrectShown = Boolean(ex.entryResult) && opt.key === ex.correctOptionKey;
      if (isWrong) btn.classList.add("btn-wrong");
      if (isCorrectShown) btn.classList.add("btn-correct");
      if (ex.entryResult || isWrong) btn.disabled = true;

      const ariaLabel = tf("Auswahl {letter}", "Choice {letter}", { letter: opt.letter });
      btn.setAttribute("aria-label", formatEntryStatusLabel(ariaLabel, isWrong ? "wrong" : isCorrectShown ? "correct" : ""));

      const badge = document.createElement("span");
      badge.className = "vl-choice-badge";
      badge.textContent = opt.letter;
      badge.setAttribute("aria-hidden", "true");

      const staffWrap = document.createElement("span");
      staffWrap.className = "vl-choice-staff";
      staffWrap.dir = "ltr";
      staffWrap.innerHTML = buildJazzPhraseChoiceSVG(opt, ex.score, ariaLabel);

      btn.appendChild(badge);
      btn.appendChild(staffWrap);
      btn.addEventListener("click", ev => {
        if (ev.detail > 1) return;
        handleAnswer(opt.key, btn, { inputPoint: extractEventInputPoint(ev) });
      });
      btnGrid.appendChild(btn);
    });
    restoreFocus();
    return;
  }

  btnGrid.classList.add("entry-grid", "melody-dict-grid", "dictation-grid");
  if (ex.level === 2) btnGrid.classList.add("jp-gap-grid");
  const resolved = Boolean(ex.entryResult);

  // Zeile 1 (nur Stufen 3 & 4): Notenwerte, Punkt, Pause, Haltebogen
  if (ex.level >= 3) {
    const { event: selEv } = getJazzPhraseSelectedEvent(ex);
    const selIsNote = Boolean(selEv && selEv.kind === "note");
    const valRow = document.createElement("div");
    valRow.className = "entry-controls melody-dict-values";
    valRow.dir = "ltr";
    valRow.setAttribute("role", "group");
    valRow.setAttribute("aria-label", tr("Notenwerte, Pause und Haltebogen", "Note values, rest and tie"));

    const addVal = (key, svg, label, fn, { pressed = null, disabled = false } = {}) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "btn-tool";
      b.dataset.melodyVal = key;
      b.innerHTML = svg;
      b.setAttribute("aria-label", label);
      b.title = label;
      if (pressed !== null) b.setAttribute("aria-pressed", String(Boolean(pressed)));
      b.disabled = resolved || disabled;
      b.addEventListener("click", fn);
      valRow.appendChild(b);
    };

    addVal("add-note", getMelodyDictAddIconSVG(), tr("Note einfügen", "Insert note"), () => appendJazzPhraseNote(ex, ex.cursorStep));
    addVal("half", getRhythmValueIconSVG("half"), tr("Halbe Note wählen", "Select half note"), () => selectJazzPhraseValue(ex, "half"), { pressed: ex.selectedValue === "half" });
    addVal("quarter", getRhythmValueIconSVG("quarter"), tr("Viertelnote wählen", "Select quarter note"), () => selectJazzPhraseValue(ex, "quarter"), { pressed: ex.selectedValue === "quarter" });
    addVal("eighth", getRhythmValueIconSVG("eighth"), tr("Achtelnote wählen", "Select eighth note"), () => selectJazzPhraseValue(ex, "eighth"), { pressed: ex.selectedValue === "eighth" });
    addVal("dot", getRhythmModIconSVG("dot"), tr("Punktierung umschalten", "Toggle dotted value"), () => toggleJazzPhraseDot(ex), { pressed: ex.dottedMode });
    addVal("rest", getRhythmModIconSVG("rest"), tr("Pause einfügen", "Insert rest"), () => appendJazzPhraseRest(ex));
    addVal("tie", getRhythmModIconSVG("tie"), tr("Haltebogen an markierter Note", "Tie selected note"), () => toggleJazzPhraseTie(ex), { pressed: Boolean(selIsNote && selEv.tiedToNext), disabled: !selIsNote });
    btnGrid.appendChild(valRow);
  }

  // Zeile 2 (Stufen 2, 3, 4): Tonhöhe, Vorzeichen, Undo, Löschen/Leeren
  const activeEv = ex.level === 2
    ? (() => {
        const slot = ex.gapList[ex.activeGap];
        return slot ? ex.draftBars[slot.bar]?.[slot.index] : null;
      })()
    : getJazzPhraseSelectedEvent(ex).event;
  const activeIsNote = Boolean(activeEv && activeEv.kind === "note");
  const canDelete = ex.level === 2
    ? Boolean(activeEv && activeEv.kind === "note")
    : (ex.draftBars[ex.activeBar]?.length || 0) > 0;

  const pitchRow = document.createElement("div");
  pitchRow.className = "entry-controls melody-dict-pitch";
  pitchRow.dir = "ltr";
  pitchRow.setAttribute("role", "group");
  pitchRow.setAttribute("aria-label", tr("Tonhöhe, Vorzeichen und Korrektur", "Pitch, accidentals and edit"));

  const addPitch = (key, svg, label, fn, { pressed = null, disabled = false } = {}) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "btn-tool";
    b.dataset.melodyPitch = key;
    b.innerHTML = svg;
    b.setAttribute("aria-label", label);
    b.title = label;
    if (pressed !== null) b.setAttribute("aria-pressed", String(Boolean(pressed)));
    b.disabled = resolved || disabled;
    b.addEventListener("click", fn);
    pitchRow.appendChild(b);
  };

  addPitch("down", getLauscherIconSVG("entry-down", { size: 22 }), tr("Tonhöhe tiefer", "Pitch down"), () => nudgeJazzPhrasePitch(ex, -1));
  addPitch("up", getLauscherIconSVG("entry-up", { size: 22 }), tr("Tonhöhe höher", "Pitch up"), () => nudgeJazzPhrasePitch(ex, 1));
  addPitch("sharp", getLauscherIconSVG("entry-sharp", { size: 22 }), tr("Kreuz", "Sharp"), () => toggleJazzPhraseAccidental(ex, 1), { pressed: activeIsNote && activeEv.sign === 1, disabled: !activeIsNote });
  addPitch("flat", getLauscherIconSVG("entry-flat", { size: 22 }), tr("Be", "Flat"), () => toggleJazzPhraseAccidental(ex, -1), { pressed: activeIsNote && activeEv.sign === -1, disabled: !activeIsNote });
  addPitch("natural", getLauscherIconSVG("entry-natural", { size: 22 }), tr("Auflösungszeichen", "Natural"), () => toggleJazzPhraseAccidental(ex, "nat"), { pressed: activeIsNote && activeEv.sign === "nat", disabled: !activeIsNote });
  addPitch("undo", getRhythmModIconSVG("undo"), tr("Rückgängig", "Undo"), () => undoJazzPhraseEdit(ex), { disabled: ex.undoStack.length === 0 });
  addPitch("delete", getRhythmModIconSVG("delete"), ex.level === 2 ? tr("Lücke leeren", "Clear gap") : tr("Markiertes Element löschen", "Delete selected item"), () => deleteJazzPhraseEvent(ex), { disabled: !canDelete });
  btnGrid.appendChild(pitchRow);

  // Footer: Lücken- oder Takt-Auswahl + (Stufe 4) Melodie allein + (gelöst) Artikel + Prüfen / Weiter
  const footer = document.createElement("div");
  footer.className = "entry-footer";

  const invalidSet = new Set((ex.invalidBars || []).map(item => item.bar));

  if (!resolved) {
    const slots = document.createElement("div");
    slots.className = "entry-slots";
    slots.dir = "ltr";
    if (ex.level === 2) {
      slots.setAttribute("role", "group");
      slots.setAttribute("aria-label", tr("Lücke auswählen", "Select gap"));
      ex.gapList.forEach((slot, idx) => {
        const ev = ex.draftBars[slot.bar]?.[slot.index];
        const filled = Boolean(ev && ev.kind === "note");
        const status = getJazzPhraseGapStatus(ex, slot);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-tool" + (filled ? " is-filled" : "") + (invalidSet.has(slot.bar) ? " is-invalid" : "") + getEntryStatusClass(status);
        btn.dataset.jpGapBtn = String(idx);
        btn.textContent = String(idx + 1);
        btn.setAttribute("aria-pressed", String(ex.activeGap === idx));
        btn.setAttribute("aria-label", formatEntryStatusLabel(tf("Lücke {n}", "Gap {n}", { n: idx + 1 }), status));
        btn.addEventListener("click", () => selectJazzPhraseGap(ex, idx));
        slots.appendChild(btn);
      });
    } else {
      slots.setAttribute("role", "group");
      slots.setAttribute("aria-label", tr("Takt auswählen", "Select bar"));
      ex.targetBars.forEach((_, idx) => {
        const used = getRhythmBarTotalTicks(ex.draftBars[idx]);
        const full = used === ex.barTicks;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-tool" + (full ? " is-filled" : "") + (invalidSet.has(idx) ? " is-invalid" : "")
          + getEntryStatusClass(getMelodyDictBarStatus(ex, idx));
        btn.dataset.melodyBarBtn = String(idx);
        btn.textContent = String(idx + 1);
        btn.setAttribute("aria-pressed", String(ex.activeBar === idx));
        btn.setAttribute("aria-label", getMelodyDictBarLabel(ex, idx));
        btn.addEventListener("click", () => selectJazzPhraseBar(ex, idx));
        slots.appendChild(btn);
      });
    }
    footer.appendChild(slots);

    if (ex.level === 4) {
      const soloBtn = document.createElement("button");
      soloBtn.type = "button";
      soloBtn.className = "btn-tool jp-solo-btn";
      soloBtn.dataset.jpSolo = "1";
      soloBtn.textContent = ex.isolatedMelody ? tr("Nur Melodie", "Melody only") : tr("Melodie allein", "Isolate melody");
      soloBtn.setAttribute("aria-pressed", String(Boolean(ex.isolatedMelody)));
      soloBtn.title = tr("Melodie ohne Begleitung anhören", "Listen to the melody without accompaniment");
      soloBtn.addEventListener("click", () => {
        ex.isolatedMelody = !ex.isolatedMelody;
        renderJazzPhraseControls({ ex, btnGrid });
        playJazzPhrase(ex, { isolated: ex.isolatedMelody });
      });
      footer.appendChild(soloBtn);
    }
  } else {
    if (ex.feel === "swing") {
      const straightBtn = document.createElement("button");
      straightBtn.type = "button";
      straightBtn.className = "btn-tool jp-compare-btn";
      straightBtn.dataset.jpCompareFeel = "straight";
      straightBtn.textContent = `▶ ${tr("Gerade", "Straight")}`;
      straightBtn.addEventListener("click", () => playJazzPhrase(ex, { feelOverride: "straight" }));
      footer.appendChild(straightBtn);
    }
    if (!state.practiceMix?.active && !ex.isTutorialDemo) {
      const guideBtn = document.createElement("button");
      guideBtn.type = "button";
      guideBtn.className = "btn-tool jp-guide-btn";
      guideBtn.dataset.jpGuide = "1";
      guideBtn.textContent = tr("Artikel", "Guide");
      guideBtn.addEventListener("click", () => openKnowledgeArticle("art-jazz-phrasing", { returnView: "exercise" }));
      footer.appendChild(guideBtn);
    }
  }

  const check = document.createElement("button");
  check.type = "button";
  check.className = "btn-primary-action";
  check.dataset.entryCheck = "1";
  check.textContent = resolved ? tr("Weiter", "Next") : tr("Prüfen", "Check");
  check.addEventListener("click", e => {
    if (e.detail > 1) return;
    if (resolved) advanceJazzPhrase(ex);
    else finishJazzPhrase(ex, false);
  });
  footer.appendChild(check);
  btnGrid.appendChild(footer);
  restoreFocus();
}

function syncJazzPhraseUI(ex, focusSelector = null) {
  if (!ex || state.currentExercise !== ex) return;
  renderJazzPhraseView({ ex });
  renderJazzPhraseControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
  if (focusSelector) document.querySelector(focusSelector)?.focus({ preventScroll: true });
  if (typeof queueFitExerciseLayout === "function") queueFitExerciseLayout(false);
}

// Einzeltasten (A–C, 1–3, Pfeile, Löschen) gelten nur, solange der Fokus bei Noten oder Antworten liegt (WCAG 2.1.4)
function isJazzPhraseAnswerFocus(el) {
  return Boolean(el?.closest?.("#barsGrid, #degreeButtonsGrid"));
}

function bindJazzPhraseKeyboardShortcuts() {
  if (bindJazzPhraseKeyboardShortcuts._bound) return;
  bindJazzPhraseKeyboardShortcuts._bound = true;
  document.addEventListener("keydown", ev => {
    const ex = state.currentExercise;
    if (!ex || ex.type !== JAZZ_PHRASES_MODE_ID || ex.entryResult || state.currentView !== "exercise") return;
    // Hinter Fenstern und während der Einführung nichts werten
    if (ev.defaultPrevented) return;
    if (typeof getOpenModalName === "function" && getOpenModalName()) return;
    if (typeof isExerciseTutorialActive === "function" && isExerciseTutorialActive()) return;
    if (ev.target && ["INPUT", "TEXTAREA", "SELECT"].includes(ev.target.tagName)) return;
    // Strg/Cmd+Z wirkt in der ganzen Übung, andere Browser-Kürzel wie Strg+C sind keine Antwort
    if (!isEntryUndoKey(ev) && (ev.ctrlKey || ev.metaKey || ev.altKey || !isJazzPhraseAnswerFocus(ev.target))) return;

    if (ex.level === 1) {
      if (ev.repeat || isEntryUndoKey(ev)) return;
      const key = String(ev.key || "").toLowerCase();
      const idx = key === "1" || key === "a" ? 0 : key === "2" || key === "b" ? 1 : key === "3" || key === "c" ? 2 : -1;
      if (idx >= 0 && ex.options[idx]) {
        const btn = document.querySelector(`[data-choice-key="${ex.options[idx].key}"]`);
        if (btn && !btn.disabled) {
          ev.preventDefault();
          handleAnswer(ex.options[idx].key, btn);
        }
      }
      return;
    }
    handleJazzPhraseEditorKey(ex, ev);
  });
}

function handleJazzPhraseEditorKey(ex, ev) {
  createEntryKeyHandler({
    step: (dir, target) => {
      moveJazzPhraseSelection(ex, dir);
      const follow = target?.dataset?.jpGapBtn != null ? "data-jp-gap-btn" : target?.dataset?.melodyBarBtn != null ? "data-melody-bar-btn" : "";
      if (follow) document.querySelector(`#degreeButtonsGrid [${follow}][aria-pressed="true"]`)?.focus({ preventScroll: true });
    },
    nudge: dir => nudgeJazzPhrasePitch(ex, dir),
    remove: () => deleteJazzPhraseEvent(ex),
    undo: () => undoJazzPhraseEdit(ex)
  })(ev);
}

function renderJazzPhraseCategoryLevels(container, title, desc) {
  const levels = getExerciseModeSpec(JAZZ_PHRASES_MODE_ID).levels;
  container.innerHTML = `<div class="subpage-section">
    <h3 class="subpage-section-title">${escapeHtml(title || jazzPhrasesTitle())}</h3>
    <p class="subpage-section-desc">${escapeHtml(desc || jazzPhrasesHint())}</p>
    <div class="subpage-nodes-grid">${levels.map(level => `
      <button class="subpage-node-btn" data-launch-jazz-phrases="${level}" data-level-num="${level}">
        <span class="node-circle ${level <= 2 ? "circle-sage" : "circle-peach"}">${level}</span>
        <span class="node-title">${escapeHtml(jazzPhrasesLevelLabel(level))}</span>
        <span class="node-sub">${escapeHtml(jazzPhrasesLevelSub(level))}</span>
      </button>`).join("")}</div></div>`;
  container.querySelectorAll("[data-launch-jazz-phrases]").forEach(btn => {
    btn.addEventListener("click", () => {
      applyModeAndLevelFromConfig({ mode: JAZZ_PHRASES_MODE_ID, level: Number(btn.dataset.launchJazzPhrases) });
      state.exerciseReturnView = "category";
      switchView("exercise");
    });
  });
}

// =====================================================================
// Tutorial-Demo & Modus-Registrierung
// =====================================================================

function buildJazzPhraseTutorialDemo() {
  return buildJazzPhraseExerciseFromSpec(JAZZ_PHRASE_TEMPLATES[0], "C", {
    shuffleOptions: false,
    isTutorialDemo: true
  });
}

function buildJazzPhraseTutorialSvg() {
  const tpl = JAZZ_PHRASE_TEMPLATES.find(t => t.id === "jp4_swing_bounce") || JAZZ_PHRASE_TEMPLATES[0];
  const score = realizeJazzPhraseScore(tpl, "C");
  return buildVoiceListeningChoiceSVG(
    { clefId: "treble", bars: [score.voices.melody.bars[0]] },
    { ...score, barCount: 1 },
    tr("Beispiel einer Jazzphrase", "Example of a jazz phrase")
  );
}

registerExerciseMode(JAZZ_PHRASES_MODE_ID, {
  generate: generateJazzPhraseExercise,
  play: ({ ex }) => playJazzPhrase(ex),
  playReference: ex => playJazzPhraseStartNote(ex),
  evaluate: evaluateJazzPhraseChoice,
  render: renderJazzPhraseView,
  renderAnswer: renderJazzPhraseControls,
  refreshLabels: refreshJazzPhraseLabels,
  levelLabel: jazzPhrasesLevelLabel,
  streakScope: (mode, settings) => `${mode}:${getExerciseModeCurrentLevel(mode, settings)}`,
  focusScope: mode => ({
    mode,
    setting: getExerciseModeLevelSettingKey(mode),
    levels: getExerciseModeSpec(mode).levels,
    pool: level => getJazzPhraseTemplatesForLevel(level).map(t => t.id),
    // Die Motive haben keinen Namen: ohne Bezeichnung lassen Rückblicke die Zeile weg, statt eine ID zu zeigen
    label: () => ""
  }),
  tutorialGroup: JAZZ_PHRASES_MODE_ID,
  tutorialRecipe: {
    groupId: JAZZ_PHRASES_MODE_ID,
    title: jazzPhrasesTitle,
    lens: {
      ideaTitle: () => tr("Motive hören, Phrasen notieren", "Hear motifs, notate phrases"),
      ideaText: jazzPhrasesHint,
      ideaMascotNote: () => tr("Tonart und Startton sind immer angegeben. Achte zuerst auf den Zielton und die Akkorde.", "Key and starting note are always shown. Listen first for the target note and chords."),
      ideaSvg: buildJazzPhraseTutorialSvg,
      contrastTitle: () => tr("Gerade und Swing aus derselben Notation", "Straight and swing from the same notation"),
      contrastHint: () => tr("Höre dieselbe geschriebene Achtelphrase gerade und im Swing.", "Hear the same written eighth-note phrase straight and swung."),
      contrastDoneHint: () => tr("Notiert werden in beiden Fällen normale Achtel.", "Both are written with regular eighth notes."),
      contrastSvg: buildJazzPhraseTutorialSvg,
      contrastOptions: () => [
        {
          id: "straight",
          tone: "sage",
          title: tr("Gerade Achtel", "Straight eighths"),
          sub: tr("Gleichmäßige 50:50-Teilung", "Even 50:50 division"),
          play: () => playJazzPhraseArticleExample("swing-compare", "straight")
        },
        {
          id: "swing",
          tone: "peach",
          title: tr("Swing-Achtel", "Swing eighths"),
          sub: tr("Lang–kurz im selben Schlag", "Long–short within each beat"),
          play: () => playJazzPhraseArticleExample("swing-compare", "swing")
        }
      ],
      trickTitle: () => tr("So gelingt der Einstieg", "How to get started"),
      tricks: () => [
        jazzPhrasesTip(1),
        jazzPhrasesTip(2),
        jazzPhrasesTip(4)
      ],
      startCta: () => tr("Gemeinsam üben", "Practice together")
    },
    buildCuratedExample: buildJazzPhraseTutorialDemo,
    guided: {
      mode: "choice",
      listenTitle: () => tr("Aufwärts zum Zielton", "Rising to the target note"),
      listenText: () => tr("Die Phrase beginnt auf C4 über Cmaj7 und zielt auf das H4 (große Septime).", "The phrase starts on C4 over Cmaj7 and aims for B4 (major seventh)."),
      actTitle: () => tr("Wähle das passende Notenbild", "Choose the matching notation"),
      actText: () => tr("Tippe auf die Karte mit C – E – G – H.", "Tap the card showing C – E – G – B."),
      doneTitle: () => tr("Du hast das Jazzmotiv erkannt!", "You recognized the jazz motif!"),
      doneText: ex => ex.targetItem.label,
      playConfirmation: ex => playJazzPhrase(ex)
    },
    scaffold: {
      anchorText: ex => jazzPhrasesLevelLabel(ex.level),
      tipText: ex => jazzPhrasesTip(ex.level),
      ahaText: ex => ex.targetItem.label
    }
  }
});
