/**
 * Lauscher • Zweistimmiges Diktat (C4 / Phase 5c: notation-two-voice).
 *
 * Führt in fünf Stufen vom Eintragen einer Außenstimme im festen Viertelraster (mit sichtbarer
 * Gegenstimme) über beide Stimmen im gemeinsamen Raster bis zu zweitaktigen Diktaten mit
 * freier Dauer, Pausen und taktinernen Bindungen in Dur und harmonisch Moll.
 * Nutzt die gemeinsame Zeitachse, getrennte Stimmen-Historien und satztreue Wiedergabe aus
 * js/voice-dictation.js sowie Auflösung, Bewertung und Notensatz aus js/notation-melody-dictation.js.
 */
"use strict";

const TWO_VOICE_MODE_ID = "notation-two-voice";
const TWO_VOICE_MAX_LEVEL = 5;
const TWO_VOICE_DEFAULT_BPM = 80;

const TWO_VOICE_SCALES = Object.freeze({
  major: Object.freeze([0, 2, 4, 5, 7, 9, 11]),
  minor: Object.freeze([0, 2, 3, 5, 7, 8, 10])
});

// Grundton-MIDI-Referenzen je Tonart und Schlüssel, damit alle Transpositionen bequem lesbar
// und ohne unnötige Hilfslinien im antippbaren Bereich bleiben.
const TWO_VOICE_KEY_ROOTS = Object.freeze({
  C:  Object.freeze({ treble: 60, bass: 48 }),
  D:  Object.freeze({ treble: 62, bass: 50 }),
  E:  Object.freeze({ treble: 64, bass: 52 }),
  F:  Object.freeze({ treble: 65, bass: 53 }),
  G:  Object.freeze({ treble: 67, bass: 55 }),
  A:  Object.freeze({ treble: 69, bass: 57 }),
  Bb: Object.freeze({ treble: 58, bass: 46 })
});

const TWO_VOICE_RHYTHM = Object.freeze({
  e:  Object.freeze({ base: "eighth",  dotted: false, ticks: 6 }),
  q:  Object.freeze({ base: "quarter", dotted: false, ticks: 12 }),
  dq: Object.freeze({ base: "quarter", dotted: true,  ticks: 18 }),
  h:  Object.freeze({ base: "half",    dotted: false, ticks: 24 }),
  dh: Object.freeze({ base: "half",    dotted: true,  ticks: 36 })
});

function tvNote(d, r = "q", opts = null) {
  return {
    kind: "note",
    d,
    r,
    alt: opts?.alt || 0,
    tie: Boolean(opts?.tie)
  };
}

function tvRest(r = "q") {
  return {
    kind: "rest",
    r
  };
}

function tvBar(items) {
  return items.map(item => {
    if (typeof item === "number") return tvNote(item, "q");
    if (item && item.kind === "rest") return tvRest(item.r || "q");
    return tvNote(item.d, item.r || "q", item);
  });
}

// Musikalisch geprüfte Vorlagen für alle fünf Stufen (gemeinsam gesetzt, ohne Stimmkreuzung,
// ohne offene Quint-/Oktavparallelen zwischen den Stimmen, singbare Sprünge, max. 0–2 Vorzeichen).
const TWO_VOICE_TEMPLATES = Object.freeze([
  // ── Stufe 1: Oberstimme eintragen, Unterstimme sichtbar, 1 Takt Dur, festes Viertelraster ──
  {
    id: "tv1_contrary_cadence",
    level: 1,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "F", "G"],
    inputMode: "fixed",
    requiredVoices: ["upper"],
    visibleVoices: ["lower"],
    voices: {
      upper: { clefId: "treble", bars: [tvBar([2, 3, 1, 0])] },
      lower: { clefId: "bass",   bars: [tvBar([0, -2, -1, 0])] }
    }
  },
  {
    id: "tv1_arch_home",
    level: 1,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "F", "G"],
    inputMode: "fixed",
    requiredVoices: ["upper"],
    visibleVoices: ["lower"],
    voices: {
      upper: { clefId: "treble", bars: [tvBar([4, 5, 4, 2])] },
      lower: { clefId: "bass",   bars: [tvBar([0, 3, 2, 0])] }
    }
  },
  {
    id: "tv1_rise_step",
    level: 1,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "F", "G"],
    inputMode: "fixed",
    requiredVoices: ["upper"],
    visibleVoices: ["lower"],
    voices: {
      upper: { clefId: "treble", bars: [tvBar([0, 2, 1, 2])] },
      lower: { clefId: "bass",   bars: [tvBar([0, -2, -1, 0])] }
    }
  },
  {
    id: "tv1_sixth_close",
    level: 1,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "F", "G"],
    inputMode: "fixed",
    requiredVoices: ["upper"],
    visibleVoices: ["lower"],
    voices: {
      upper: { clefId: "treble", bars: [tvBar([2, 4, 3, 2])] },
      lower: { clefId: "bass",   bars: [tvBar([0, -1, 1, 0])] }
    }
  },

  // ── Stufe 2: Unterstimme eintragen, Oberstimme sichtbar, 1 Takt Dur, festes Viertelraster ──
  {
    id: "tv2_bass_step",
    level: 2,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "F", "G"],
    inputMode: "fixed",
    requiredVoices: ["lower"],
    visibleVoices: ["upper"],
    voices: {
      upper: { clefId: "treble", bars: [tvBar([4, 3, 2, 0])] },
      lower: { clefId: "bass",   bars: [tvBar([0, 1, -1, 0])] }
    }
  },
  {
    id: "tv2_bass_cadence",
    level: 2,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "F", "G"],
    inputMode: "fixed",
    requiredVoices: ["lower"],
    visibleVoices: ["upper"],
    voices: {
      upper: { clefId: "treble", bars: [tvBar([2, 3, 4, 2])] },
      lower: { clefId: "bass",   bars: [tvBar([0, 3, 2, 0])] }
    }
  },
  {
    id: "tv2_bass_descent",
    level: 2,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "F", "G"],
    inputMode: "fixed",
    requiredVoices: ["lower"],
    visibleVoices: ["upper"],
    voices: {
      upper: { clefId: "treble", bars: [tvBar([0, 2, 3, 4])] },
      lower: { clefId: "bass",   bars: [tvBar([0, -1, -2, 0])] }
    }
  },
  {
    id: "tv2_bass_neighbor",
    level: 2,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "F", "G"],
    inputMode: "fixed",
    requiredVoices: ["lower"],
    visibleVoices: ["upper"],
    voices: {
      upper: { clefId: "treble", bars: [tvBar([4, 5, 3, 2])] },
      lower: { clefId: "bass",   bars: [tvBar([0, -2, -1, 0])] }
    }
  },

  // ── Stufe 3: Beide Stimmen, 1 Takt Dur, gemeinsames vorgegebenes Raster ──
  {
    id: "tv3_quarters_contrary",
    level: 3,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "G", "F", "D"],
    inputMode: "fixed",
    requiredVoices: ["upper", "lower"],
    visibleVoices: [],
    voices: {
      upper: { clefId: "treble", bars: [tvBar([2, 3, 1, 0])] },
      lower: { clefId: "bass",   bars: [tvBar([0, 1, -1, 0])] }
    }
  },
  {
    id: "tv3_quarters_arch",
    level: 3,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "G", "F", "D"],
    inputMode: "fixed",
    requiredVoices: ["upper", "lower"],
    visibleVoices: [],
    voices: {
      upper: { clefId: "treble", bars: [tvBar([4, 3, 4, 2])] },
      lower: { clefId: "bass",   bars: [tvBar([0, 1, -1, 0])] }
    }
  },
  {
    id: "tv3_qqh_close",
    level: 3,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "G", "F", "D"],
    inputMode: "fixed",
    requiredVoices: ["upper", "lower"],
    visibleVoices: [],
    voices: {
      upper: { clefId: "treble", bars: [tvBar([tvNote(2, "q"), tvNote(1, "q"), tvNote(0, "h")])] },
      lower: { clefId: "bass",   bars: [tvBar([tvNote(0, "q"), tvNote(-1, "q"), tvNote(0, "h")])] }
    }
  },
  {
    id: "tv3_hqq_open",
    level: 3,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "G", "F", "D"],
    inputMode: "fixed",
    requiredVoices: ["upper", "lower"],
    visibleVoices: [],
    voices: {
      upper: { clefId: "treble", bars: [tvBar([tvNote(4, "h"), tvNote(3, "q"), tvNote(2, "q")])] },
      lower: { clefId: "bass",   bars: [tvBar([tvNote(0, "h"), tvNote(-1, "q"), tvNote(0, "q")])] }
    }
  },

  // ── Stufe 4: Beide Stimmen mit freier Dauer, 2 Takte Dur/Moll, gleicher gehörter Rhythmus ──
  {
    id: "tv4_maj_44_homorhythm",
    level: 4,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "G", "F", "D"],
    inputMode: "free",
    requiredVoices: ["upper", "lower"],
    visibleVoices: [],
    voices: {
      upper: {
        clefId: "treble",
        bars: [
          tvBar([tvNote(2, "q"), tvNote(3, "q"), tvNote(4, "h")]),
          tvBar([tvNote(3, "q"), tvNote(1, "q"), tvNote(0, "h")])
        ]
      },
      lower: {
        clefId: "bass",
        bars: [
          tvBar([tvNote(0, "q"), tvNote(1, "q"), tvNote(2, "h")]),
          tvBar([tvNote(1, "q"), tvNote(-3, "q"), tvNote(0, "h")])
        ]
      }
    }
  },
  {
    id: "tv4_maj_34_dotted",
    level: 4,
    tonality: "major",
    meterKey: "3/4",
    keys: ["C", "G", "F", "D"],
    inputMode: "free",
    requiredVoices: ["upper", "lower"],
    visibleVoices: [],
    voices: {
      upper: {
        clefId: "treble",
        bars: [
          tvBar([tvNote(2, "h"), tvNote(3, "q")]),
          tvBar([tvNote(4, "q"), tvNote(1, "q"), tvNote(0, "q")])
        ]
      },
      lower: {
        clefId: "bass",
        bars: [
          tvBar([tvNote(0, "h"), tvNote(1, "q")]),
          tvBar([tvNote(2, "q"), tvNote(-1, "q"), tvNote(0, "q")])
        ]
      }
    }
  },
  {
    id: "tv4_min_44_leading",
    level: 4,
    tonality: "minor",
    meterKey: "4/4",
    keys: ["A", "E", "D"],
    inputMode: "free",
    requiredVoices: ["upper", "lower"],
    visibleVoices: [],
    voices: {
      upper: {
        clefId: "treble",
        bars: [
          tvBar([tvNote(0, "q"), tvNote(2, "q"), tvNote(1, "h")]),
          tvBar([tvNote(0, "q"), tvNote(-1, "q", { alt: 1 }), tvNote(0, "h")])
        ]
      },
      lower: {
        clefId: "bass",
        bars: [
          tvBar([tvNote(0, "q"), tvNote(-3, "q"), tvNote(-1, "h", { alt: 1 })]),
          tvBar([tvNote(0, "q"), tvNote(-3, "q"), tvNote(0, "h")])
        ]
      }
    }
  },
  {
    id: "tv4_min_34_eighths",
    level: 4,
    tonality: "minor",
    meterKey: "3/4",
    keys: ["A", "E", "D"],
    inputMode: "free",
    requiredVoices: ["upper", "lower"],
    visibleVoices: [],
    voices: {
      upper: {
        clefId: "treble",
        bars: [
          tvBar([tvNote(2, "q"), tvNote(1, "e"), tvNote(0, "e"), tvNote(-1, "q", { alt: 1 })]),
          tvBar([tvNote(0, "h"), tvNote(2, "q")])
        ]
      },
      lower: {
        clefId: "bass",
        bars: [
          tvBar([tvNote(0, "q"), tvNote(-1, "e"), tvNote(-2, "e"), tvNote(-3, "q")]),
          tvBar([tvNote(0, "h"), tvNote(0, "q")])
        ]
      }
    }
  },

  // ── Stufe 5: Beide Stimmen mit freier Dauer, 2 Takte Dur/Moll, unabhängige Rhythmen, Pausen & Bindungen ──
  {
    id: "tv5_maj_tie_rest",
    level: 5,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "G", "F", "D", "Bb"],
    inputMode: "free",
    requiredVoices: ["upper", "lower"],
    visibleVoices: [],
    voices: {
      upper: {
        clefId: "treble",
        bars: [
          tvBar([tvNote(2, "q"), tvNote(3, "q", { tie: true }), tvNote(3, "q"), tvNote(2, "q")]),
          tvBar([tvRest("q"), tvNote(1, "q"), tvNote(0, "h")])
        ]
      },
      lower: {
        clefId: "bass",
        bars: [
          tvBar([tvNote(0, "h"), tvNote(1, "q"), tvNote(0, "q")]),
          tvBar([tvNote(-2, "q"), tvNote(-1, "q"), tvNote(0, "h")])
        ]
      }
    }
  },
  {
    id: "tv5_maj_rest_dialogue",
    level: 5,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "G", "F", "D", "Bb"],
    inputMode: "free",
    requiredVoices: ["upper", "lower"],
    visibleVoices: [],
    voices: {
      upper: {
        clefId: "treble",
        bars: [
          tvBar([tvNote(4, "q"), tvNote(3, "q"), tvNote(2, "h")]),
          tvBar([tvNote(3, "q"), tvNote(2, "e"), tvNote(1, "e"), tvNote(0, "h")])
        ]
      },
      lower: {
        clefId: "bass",
        bars: [
          tvBar([tvRest("q"), tvNote(1, "q"), tvNote(0, "q", { tie: true }), tvNote(0, "q")]),
          tvBar([tvNote(-2, "h"), tvNote(0, "h")])
        ]
      }
    }
  },
  {
    id: "tv5_min_44_poly",
    level: 5,
    tonality: "minor",
    meterKey: "4/4",
    keys: ["A", "E", "D"],
    inputMode: "free",
    requiredVoices: ["upper", "lower"],
    visibleVoices: [],
    voices: {
      upper: {
        clefId: "treble",
        bars: [
          tvBar([tvNote(0, "q"), tvNote(2, "q", { tie: true }), tvNote(2, "q"), tvNote(1, "q")]),
          tvBar([tvRest("q"), tvNote(-1, "q", { alt: 1 }), tvNote(0, "h")])
        ]
      },
      lower: {
        clefId: "bass",
        bars: [
          tvBar([tvNote(0, "h"), tvNote(-3, "q"), tvNote(-1, "q", { alt: 1 })]),
          tvBar([tvNote(0, "q"), tvNote(-3, "q"), tvNote(0, "h")])
        ]
      }
    }
  },
  {
    id: "tv5_min_34_poly",
    level: 5,
    tonality: "minor",
    meterKey: "3/4",
    keys: ["A", "E", "D"],
    inputMode: "free",
    requiredVoices: ["upper", "lower"],
    visibleVoices: [],
    voices: {
      upper: {
        clefId: "treble",
        bars: [
          tvBar([tvNote(2, "q"), tvNote(1, "q", { tie: true }), tvNote(1, "q")]),
          tvBar([tvNote(0, "q"), tvNote(-1, "q", { alt: 1 }), tvNote(0, "q")])
        ]
      },
      lower: {
        clefId: "bass",
        bars: [
          tvBar([tvRest("q"), tvNote(0, "q"), tvNote(-1, "q", { alt: 1 })]),
          tvBar([tvNote(-3, "h"), tvNote(0, "q")])
        ]
      }
    }
  },
  {
    id: "tv5_maj_cross_bar_tie",
    level: 5,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "G", "F", "D", "Bb"],
    inputMode: "free",
    requiredVoices: ["upper", "lower"],
    visibleVoices: [],
    voices: {
      upper: {
        clefId: "treble",
        bars: [
          tvBar([tvNote(4, "q"), tvNote(5, "q"), tvNote(4, "q"), tvNote(3, "q", { tie: true })]),
          tvBar([tvNote(3, "q"), tvNote(2, "q"), tvNote(1, "q"), tvNote(0, "q")])
        ]
      },
      lower: {
        clefId: "bass",
        bars: [
          tvBar([tvNote(0, "h"), tvNote(-1, "q"), tvNote(-2, "q")]),
          tvBar([tvNote(0, "h"), tvNote(-1, "q"), tvNote(0, "q")])
        ]
      }
    }
  }
]);

// =====================================================================
// Beschriftungen, Tonraum & Vorlagen-Realisierung
// =====================================================================

function twoVoiceDictationTitle() {
  return tr("Zweistimmiges Diktat", "Two-Voice Dictation");
}

function twoVoiceDictationHint() {
  return tr(
    "Höre zwei Stimmen gemeinsam und notiere erst eine Außenstimme im festen Raster, dann beide Stimmen frei mit Rhythmus, Pausen und Bindungen.",
    "Hear two voices together and notate one outer voice on a fixed grid first, then both voices freely with rhythm, rests and ties."
  );
}

function clampTwoVoiceLevel(level) {
  const n = parseInt(level, 10);
  if (!Number.isFinite(n)) return 1;
  return Math.max(1, Math.min(TWO_VOICE_MAX_LEVEL, n));
}

function twoVoiceDictationLevelLabel(level) {
  const lvl = clampTwoVoiceLevel(level);
  const labels = {
    1: tr("Oberstimme (Viertel)", "Upper voice (quarters)"),
    2: tr("Unterstimme (Viertel)", "Lower voice (quarters)"),
    3: tr("Beide Stimmen (Raster)", "Both voices (grid)"),
    4: tr("Beide Stimmen (2 Takte)", "Both voices (2 bars)"),
    5: tr("Unabhängige Stimmen", "Independent voices")
  };
  return labels[lvl] || labels[1];
}

function twoVoiceDictationLevelSub(level) {
  const lvl = clampTwoVoiceLevel(level);
  const subs = {
    1: tr("Unterstimme sichtbar · 1 Takt Dur", "Lower voice visible · 1 bar major"),
    2: tr("Oberstimme sichtbar · 1 Takt Dur", "Upper voice visible · 1 bar major"),
    3: tr("1 Takt Dur · vorgegebenes Raster", "1 bar major · fixed grid"),
    4: tr("Gleicher Rhythmus · Dur/Moll · freie Dauer", "Same rhythm · major/minor · free rhythm"),
    5: tr("2 Takte · Pausen & Bindungen", "2 bars · rests & ties")
  };
  return subs[lvl] || subs[1];
}

function getTwoVoiceName(voiceId) {
  return voiceId === "lower" ? tr("Unterstimme", "Lower voice") : tr("Oberstimme", "Upper voice");
}

function getTwoVoiceShortName(voiceId) {
  return voiceId === "lower" ? tr("Unten", "Lower") : tr("Oben", "Upper");
}

function getTwoVoiceRootMidi(keyCode, clefId) {
  const entry = TWO_VOICE_KEY_ROOTS[keyCode];
  if (!entry) throw new RangeError(`Unsupported two-voice key: ${keyCode}`);
  return clefId === "bass" ? entry.bass : entry.treble;
}

function realizeTwoVoiceEvent(item, { keyCode, tonality, clefId, notationKey }) {
  const rhythm = TWO_VOICE_RHYTHM[item.r || "q"];
  if (!rhythm) throw new RangeError(`Unsupported rhythm token: ${item.r}`);
  if (item.kind === "rest") {
    return {
      kind: "rest",
      base: rhythm.base,
      dotted: rhythm.dotted,
      ticks: rhythm.ticks,
      tiedToNext: false,
      staffStep: null,
      sign: 0,
      accidental: null
    };
  }
  const scale = TWO_VOICE_SCALES[tonality];
  const rootMidi = getTwoVoiceRootMidi(keyCode, clefId);
  const octShift = Math.floor(item.d / 7);
  const degreeIdx = ((item.d % 7) + 7) % 7;
  const midi = rootMidi + octShift * 12 + scale[degreeIdx] + (item.alt || 0);
  const spelled = spellMelodyPitch(midi, degreeIdx, notationKey, clefId);
  return {
    kind: "note",
    base: rhythm.base,
    dotted: rhythm.dotted,
    ticks: rhythm.ticks,
    staffStep: spelled.staffStep,
    accidental: spelled.accidental,
    sign: 0,
    tiedToNext: Boolean(item.tie)
  };
}

function realizeTwoVoiceScore(template, keyCode) {
  const tonality = template.tonality;
  const notationKey = getMelodyNotationKey({ keyCode, tonality });
  const voices = {};
  for (const [voiceId, spec] of Object.entries(template.voices)) {
    voices[voiceId] = {
      clefId: spec.clefId,
      bars: spec.bars.map(bar => bar.map(item => realizeTwoVoiceEvent(item, {
        keyCode,
        tonality,
        clefId: spec.clefId,
        notationKey
      })))
    };
  }
  return createVoiceDictationScore(voices, {
    keyCode,
    tonality,
    meterKey: template.meterKey || "4/4"
  });
}

// Prüft alle musikalischen und technischen Vorgaben für eine Vorlage in einer Tonart.
function validateTwoVoiceTemplate(template, keyCode) {
  const issues = [];
  const score = realizeTwoVoiceScore(template, keyCode);
  const spansByVoice = {};

  for (const id of ["upper", "lower"]) {
    const voice = score.voices[id];
    if (!voice) {
      issues.push(`${template.id}/${keyCode}: missing voice ${id}`);
      continue;
    }
    const { clefId, bars } = voice;
    const spans = getVoiceDictationSpans(score, id);
    spansByVoice[id] = spans;

    const resolvedBars = resolveMelodyDictationBars(score.keySig, bars, { clefId, draftMode: false });
    resolvedBars.forEach((resolved, barIdx) => {
      resolved.forEach((ev, evIdx) => {
        if (ev.kind === "rest") return;
        const step = ev.note.staffStep;
        if (step < -3 || step > 11) {
          issues.push(`${template.id}/${keyCode}/${id} b${barIdx}n${evIdx}: staffStep ${step} out of range`);
        }
        if (Math.abs(ev.note.accidental) > 1) {
          issues.push(`${template.id}/${keyCode}/${id} b${barIdx}n${evIdx}: double accidental ${ev.note.accidental}`);
        }
        if (ev.tiedToNext) {
          const next = evIdx + 1 < resolved.length ? resolved[evIdx + 1] : resolvedBars[barIdx + 1]?.[0];
          if (!next || next.kind !== "note" || next.note.midi !== ev.note.midi || next.note.staffStep !== ev.note.staffStep) {
            issues.push(`${template.id}/${keyCode}/${id} b${barIdx}n${evIdx}: invalid tie`);
          }
        }
      });
    });

    for (let i = 1; i < spans.length; i++) {
      const leap = Math.abs(spans[i].midi - spans[i - 1].midi);
      if (leap > 12 || leap === 6) {
        issues.push(`${template.id}/${keyCode}/${id}: unsingable leap ${leap} semitones at span ${i}`);
      }
      if (leap === 3 && Math.abs(spans[i].staffStep - spans[i - 1].staffStep) === 1) {
        issues.push(`${template.id}/${keyCode}/${id}: augmented second at span ${i}`);
      }
    }
  }

  // Stimmkreuzung, Abstand und offene Quint-/Oktavparallelen über alle Klangzeitpunkte prüfen
  const totalTicks = score.barCount * score.barTicks;
  const noteAt = (id, tick) => (spansByVoice[id] || []).find(s => tick >= s.start && tick < s.end) || null;
  let prevPair = null;
  for (let tick = 0; tick < totalTicks; tick += 3) {
    const low = noteAt("lower", tick);
    const high = noteAt("upper", tick);
    if (!low || !high) continue;
    if (low.midi >= high.midi) {
      issues.push(`${template.id}/${keyCode} @${tick}: voice crossing lower(${low.midi}) >= upper(${high.midi})`);
    }
    const spacing = high.midi - low.midi;
    if (spacing < 3 || spacing > 31) {
      issues.push(`${template.id}/${keyCode} @${tick}: outer spacing ${spacing} out of bounds`);
    }
    const isOnset = low.start === tick || high.start === tick;
    if (isOnset) {
      if (prevPair && prevPair.low !== low.midi && prevPair.high !== high.midi) {
        const dLow = low.midi - prevPair.low;
        const dHigh = high.midi - prevPair.high;
        const prevIv = (prevPair.high - prevPair.low) % 12;
        const curIv = (high.midi - low.midi) % 12;
        if (Math.sign(dLow) === Math.sign(dHigh) && prevIv === curIv && (curIv === 0 || curIv === 7)) {
          issues.push(`${template.id}/${keyCode} @${tick}: parallel ${curIv === 0 ? "octaves" : "fifths"}`);
        }
      }
      prevPair = { low: low.midi, high: high.midi };
    }
  }

  if (template.inputMode === "fixed") {
    for (const id of template.requiredVoices) {
      for (const bar of score.voices[id].bars) {
        if (bar.some(ev => ev.kind !== "note")) {
          issues.push(`${template.id}/${keyCode}/${id}: fixed-grid template must contain notes only`);
        }
      }
    }
  }

  return issues;
}

function getTwoVoiceTemplatesForLevel(level) {
  const lvl = clampTwoVoiceLevel(level);
  return TWO_VOICE_TEMPLATES.filter(tpl => tpl.level === lvl);
}

// =====================================================================
// Aufgaben-Erzeugung & Editor-Initialisierung
// =====================================================================

function getTwoVoiceDefaultCursorStep(score, voiceId) {
  const { clefId } = score.voices[voiceId];
  const rootMidi = getTwoVoiceRootMidi(score.keyCode, clefId);
  const notationKey = getMelodyNotationKey({ keyCode: score.keyCode, tonality: score.tonality });
  const spelled = spellMelodyPitch(rootMidi, 0, notationKey, clefId);
  return Math.max(-2, Math.min(9, spelled.staffStep));
}

function buildTwoVoiceEmptyFixedGrid(bars) {
  return bars.map(bar => bar.map(ev => ({
    kind: "empty",
    base: ev.base,
    dotted: Boolean(ev.dotted),
    ticks: Number(ev.ticks) || 0,
    tiedToNext: false,
    staffStep: null,
    sign: 0,
    accidental: null
  })));
}

function createTwoVoiceDictationExercise({
  level = 1,
  template = null,
  keyCode = null,
  excludeKey = null,
  isTutorialDemo = false
} = {}) {
  const lvl = clampTwoVoiceLevel(level);
  let chosenTpl = template;
  if (!chosenTpl) {
    const pool = getTwoVoiceTemplatesForLevel(lvl);
    const candidates = pool.flatMap(tpl => tpl.keys.map(k => ({ tpl, keyCode: k, sig: `${tpl.id}:${k}` })));
    const filtered = excludeKey ? candidates.filter(c => c.sig !== excludeKey) : candidates;
    const pick = (filtered.length ? filtered : candidates)[Math.floor(Math.random() * (filtered.length || candidates.length))];
    chosenTpl = pick.tpl;
    keyCode = pick.keyCode;
  }
  const chosenKey = keyCode || chosenTpl.keys[0];
  const score = realizeTwoVoiceScore(chosenTpl, chosenKey);
  const editor = createVoiceDictationEditor(score);
  const requiredVoices = [...chosenTpl.requiredVoices];
  const lockedVoices = ["upper", "lower"].filter(id => !requiredVoices.includes(id));

  for (const id of ["upper", "lower"]) {
    editor.views[id].cursorStep = getTwoVoiceDefaultCursorStep(score, id);
    if (lockedVoices.includes(id)) {
      editor.drafts[id] = cloneMelodyDictBars(score.voices[id].bars);
    } else if (chosenTpl.inputMode === "fixed") {
      editor.drafts[id] = buildTwoVoiceEmptyFixedGrid(score.voices[id].bars);
    }
  }

  const initialVoice = requiredVoices[0] || "upper";
  selectVoiceDictationPosition(editor, initialVoice, 0, 0);

  const tonicMidi = getTwoVoiceRootMidi(chosenKey, "treble");
  const keyName = notationKeyLabel(score.keySig, score.tonality === "minor");

  return {
    type: TWO_VOICE_MODE_ID,
    isTwoVoiceDictation: true,
    isNotationEntry: false,
    isTutorialDemo: Boolean(isTutorialDemo),
    level: lvl,
    templateId: chosenTpl.id,
    inputMode: chosenTpl.inputMode,
    requiredVoices,
    lockedVoices,
    score,
    editor,
    tonality: score.tonality,
    keyCode: chosenKey,
    keySignatureId: score.keySig,
    keyName,
    meterKey: score.meterKey,
    barCount: score.barCount,
    barTicks: score.barTicks,
    ticksPerBeat: score.ticksPerBeat,
    rootMidi: tonicMidi,
    tonicNoteName: midiToNote(tonicMidi),
    targetItem: {
      key: `${chosenTpl.id}:${chosenKey}`,
      clefId: score.voices[initialVoice].clefId,
      keySignatureId: score.keySig
    },
    playingBar: null,
    activePlaybackView: "full",
    mixWarning: null,
    usedVoiceHelp: false,
    evaluation: null,
    errorItems: [],
    inputNotice: "",
    entryResult: "",
    hadWrongAttempt: false,
    streakCounted: false,
    isSolved: false
  };
}

function generateTwoVoiceDictationExercise() {
  const level = clampTwoVoiceLevel(state.settings.notationDifficulty);
  const prevKey = state.currentExercise?.isTwoVoiceDictation && state.currentExercise?.level === level
    ? state.currentExercise.targetItem?.key
    : null;
  const ex = createTwoVoiceDictationExercise({ level, excludeKey: prevKey });
  state.currentExercise = ex;
  state.exerciseSolved = false;
  return ex;
}

// =====================================================================
// Editor-Hilfsfunktionen (Stimmenwechsel, festes Raster & freie Dauer)
// =====================================================================

function isTwoVoiceLocked(ex, voiceId) {
  return !ex || !ex.isTwoVoiceDictation || ex.lockedVoices.includes(voiceId);
}

function getTwoVoiceEventStartTick(events, index) {
  let tick = 0;
  for (let i = 0; i < index && i < events.length; i++) {
    tick += Number(events[i]?.ticks) || 0;
  }
  return tick;
}

function getTwoVoiceSelectedEvent(ex, voiceId = ex?.editor?.activeId) {
  if (!ex || !ex.isTwoVoiceDictation || !voiceId) return { bar: [], index: null, event: null };
  const bar = ex.editor.drafts[voiceId]?.[ex.editor.bar] || [];
  const rawIdx = ex.editor.views[voiceId]?.selectedEventIndex;
  const index = Number.isInteger(rawIdx) && rawIdx >= 0 && rawIdx < bar.length ? rawIdx : null;
  return { bar, index, event: index != null ? bar[index] : null };
}

function clearTwoVoiceTransientFeedback(ex) {
  if (!ex) return;
  ex.inputNotice = "";
  ex.errorItems = [];
  ex.evaluation = null;
  ex.mixWarning = null;
}

function syncTwoVoiceUI(ex) {
  if (!ex || state.currentExercise !== ex) return;
  renderTwoVoiceDictationView({ ex });
  renderTwoVoiceDictationControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
  if (typeof queueFitExerciseLayout === "function") queueFitExerciseLayout(false);
}

function switchTwoVoiceActiveVoice(ex, voiceId) {
  if (!ex || !ex.isTwoVoiceDictation || ex.entryResult) return false;
  if (!ex.score.voices[voiceId] || isTwoVoiceLocked(ex, voiceId)) return false;
  if (ex.editor.activeId === voiceId) return false;
  selectVoiceDictationPosition(ex.editor, voiceId, ex.editor.bar, ex.editor.tick);
  ex.inputNotice = "";
  syncTwoVoiceUI(ex);
  const beatNum = Math.floor(ex.editor.tick / ex.ticksPerBeat) + 1;
  announceForScreenReader(
    [getTwoVoiceName(voiceId), ex.barCount > 1 ? tf("Takt {n}", "Bar {n}", { n: ex.editor.bar + 1 }) : "", tf("Schlag {n}", "Beat {n}", { n: beatNum })]
      .filter(Boolean).join(" · ")
  );
  return true;
}

// Ergebnis der letzten Prüfung je Stimme und Takt; jede Eingabe löscht es wieder (clearTwoVoiceTransientFeedback)
function getTwoVoiceBarStatus(ex, voiceId, barIdx) {
  if (ex.entryResult || ex.evaluation?.status !== "wrong" || isTwoVoiceLocked(ex, voiceId)) return "";
  const res = ex.evaluation.results?.[voiceId];
  if (res?.wrongBars?.includes(barIdx)) return "wrong";
  return res?.barDetails?.[barIdx]?.ok === true ? "correct" : "";
}

function getTwoVoiceStatus(ex, voiceId) {
  const bars = Array.from({ length: ex.barCount }, (_, b) => getTwoVoiceBarStatus(ex, voiceId, b));
  if (bars.includes("wrong")) return "wrong";
  return bars.every(status => status === "correct") ? "correct" : "";
}

function getTwoVoiceBarLabel(ex, voiceId, barIdx) {
  return formatEntryStatusLabel(tf("Takt {n}", "Bar {n}", { n: barIdx + 1 }), getTwoVoiceBarStatus(ex, voiceId, barIdx));
}

// Pfeil links/rechts: Note für Note (festes Raster: Platz für Platz), am Taktende weiter in den Nachbartakt
function moveTwoVoiceSelection(ex, dir) {
  if (!ex || !ex.isTwoVoiceDictation || ex.entryResult) return false;
  const voiceId = ex.editor.activeId;
  const { index } = getTwoVoiceSelectedEvent(ex, voiceId);
  const next = stepEntrySelection(ex.editor.drafts[voiceId], ex.editor.bar, index, dir);
  return next.event == null ? selectTwoVoiceBar(ex, next.bar) : selectTwoVoiceEvent(ex, voiceId, next.bar, next.event);
}

function selectTwoVoiceBar(ex, barIdx) {
  if (!ex || !ex.isTwoVoiceDictation) return false;
  const nextBar = Math.max(0, Math.min(ex.barCount - 1, Number(barIdx) || 0));
  if (nextBar === ex.editor.bar) return false;
  const voiceId = ex.editor.activeId;
  const nextEvents = ex.editor.drafts[voiceId]?.[nextBar] || [];
  const nextTick = ex.inputMode === "fixed"
    ? 0
    : (nextEvents.length ? getTwoVoiceEventStartTick(nextEvents, nextEvents.length - 1) : 0);
  selectVoiceDictationPosition(ex.editor, voiceId, nextBar, Math.min(ex.barTicks - 1, nextTick));
  ex.inputNotice = "";
  syncTwoVoiceUI(ex);
  announceForScreenReader(getTwoVoiceBarLabel(ex, voiceId, nextBar));
  return true;
}

function selectTwoVoiceEvent(ex, voiceId, barIdx, eventIdx) {
  if (!ex || !ex.isTwoVoiceDictation || ex.entryResult) return false;
  if (!ex.score.voices[voiceId] || isTwoVoiceLocked(ex, voiceId)) return false;
  const nextBar = Math.max(0, Math.min(ex.barCount - 1, Number(barIdx) || 0));
  const events = ex.editor.drafts[voiceId]?.[nextBar] || [];
  const idx = Number(eventIdx);
  if (!Number.isInteger(idx) || idx < 0 || idx >= events.length) return false;
  const startTick = getTwoVoiceEventStartTick(events, idx);
  selectVoiceDictationPosition(ex.editor, voiceId, nextBar, Math.min(ex.barTicks - 1, startTick));
  ex.editor.views[voiceId].selectedEventIndex = idx;
  const chosen = events[idx];
  if (chosen && chosen.kind === "note" && chosen.staffStep != null) {
    ex.editor.views[voiceId].cursorStep = chosen.staffStep;
  }
  ex.inputNotice = "";
  syncTwoVoiceUI(ex);
  const resolved = resolveTwoVoiceDraftBar(ex, voiceId, nextBar);
  const ev = resolved[idx];
  const label = ev?.kind === "empty"
    ? tf("Schlag {n} leer", "Slot {n} empty", { n: idx + 1 })
    : ev?.kind === "rest"
      ? describeRhythmEvent(ev)
      : [ev?.note?.displayName, ev ? describeRhythmEvent(ev) : ""].filter(Boolean).join(" ");
  const barLabel = ex.barCount > 1 || getTwoVoiceBarStatus(ex, voiceId, nextBar) ? getTwoVoiceBarLabel(ex, voiceId, nextBar) : "";
  announceForScreenReader(`${getTwoVoiceName(voiceId)} · ${formatEntrySelectionLabel(label, idx, events.length, barLabel)}`);
  return true;
}

function getTwoVoiceSelectedTicks(ex, voiceId = ex.editor.activeId) {
  const view = ex.editor.views[voiceId];
  const baseTicks = MELODY_DICT_BASE_TICKS[view.selectedValue] || 12;
  return view.dottedMode ? Math.round(baseTicks * 1.5) : baseTicks;
}

function setTwoVoiceFixedSlotPitch(ex, staffStep, slotIndex = null) {
  if (!ex || !ex.isTwoVoiceDictation || ex.inputMode !== "fixed" || ex.entryResult) return false;
  const voiceId = ex.editor.activeId;
  if (isTwoVoiceLocked(ex, voiceId)) return false;
  const bar = ex.editor.drafts[voiceId][ex.editor.bar];
  const idx = Number.isInteger(slotIndex) && slotIndex >= 0 && slotIndex < bar.length
    ? slotIndex
    : (ex.editor.views[voiceId].selectedEventIndex ?? 0);
  if (idx < 0 || idx >= bar.length) return false;
  const clampedStep = Math.max(-4, Math.min(12, Math.round(Number(staffStep) || 0)));
  const startTick = getTwoVoiceEventStartTick(bar, idx);
  selectVoiceDictationPosition(ex.editor, voiceId, ex.editor.bar, Math.min(ex.barTicks - 1, startTick));
  const nextBar = cloneVoiceDictationBar(bar);
  const prevSign = nextBar[idx].kind === "note" ? (nextBar[idx].sign ?? 0) : 0;
  nextBar[idx] = {
    ...nextBar[idx],
    kind: "note",
    staffStep: clampedStep,
    sign: prevSign,
    accidental: null
  };
  clearTwoVoiceTransientFeedback(ex);
  replaceVoiceDictationBar(ex.editor, nextBar);
  ex.editor.views[voiceId].selectedEventIndex = idx;
  ex.editor.views[voiceId].cursorStep = clampedStep;
  syncTwoVoiceUI(ex);
  const resolved = resolveTwoVoiceDraftBar(ex, voiceId, ex.editor.bar);
  announceForScreenReader(resolved[idx]?.note?.displayName || "");
  return true;
}

function appendTwoVoiceFreeNote(ex, staffStep = null, options = {}) {
  if (!ex || !ex.isTwoVoiceDictation || ex.inputMode !== "free" || ex.entryResult) return false;
  const voiceId = ex.editor.activeId;
  if (isTwoVoiceLocked(ex, voiceId)) return false;
  const view = ex.editor.views[voiceId];
  const base = options.base || view.selectedValue || "quarter";
  const dotted = options.dotted != null ? Boolean(options.dotted) : Boolean(view.dottedMode);
  const baseTicks = MELODY_DICT_BASE_TICKS[base];
  if (!baseTicks) return false;
  const ticks = dotted ? Math.round(baseTicks * 1.5) : baseTicks;
  const bar = ex.editor.drafts[voiceId][ex.editor.bar];
  const used = getRhythmBarTotalTicks(bar);
  if (used + ticks > ex.barTicks) {
    ex.inputNotice = tf("Takt {n} ist voll.", "Bar {n} is full.", { n: ex.editor.bar + 1 });
    syncTwoVoiceUI(ex);
    announceForScreenReader(ex.inputNotice);
    return false;
  }
  const clampedStep = Math.max(-4, Math.min(12, Math.round(staffStep != null ? Number(staffStep) : view.cursorStep)));
  const nextBar = cloneVoiceDictationBar(bar);
  nextBar.push({
    kind: "note",
    base,
    dotted,
    ticks,
    tiedToNext: false,
    staffStep: clampedStep,
    sign: options.sign ?? 0,
    accidental: null
  });
  const newIdx = nextBar.length - 1;
  const newTick = Math.min(ex.barTicks - 1, getTwoVoiceEventStartTick(nextBar, newIdx));
  clearTwoVoiceTransientFeedback(ex);
  replaceVoiceDictationBar(ex.editor, nextBar);
  selectVoiceDictationPosition(ex.editor, voiceId, ex.editor.bar, newTick);
  ex.editor.views[voiceId].selectedEventIndex = newIdx;
  ex.editor.views[voiceId].cursorStep = clampedStep;
  if (dotted && options.dotted == null) ex.editor.views[voiceId].dottedMode = false;
  syncTwoVoiceUI(ex);
  const resolved = resolveTwoVoiceDraftBar(ex, voiceId, ex.editor.bar);
  announceForScreenReader(resolved[newIdx]?.note?.displayName || "");
  return true;
}

function appendTwoVoiceFreeRest(ex, options = {}) {
  if (!ex || !ex.isTwoVoiceDictation || ex.inputMode !== "free" || ex.entryResult) return false;
  const voiceId = ex.editor.activeId;
  if (isTwoVoiceLocked(ex, voiceId)) return false;
  const view = ex.editor.views[voiceId];
  const base = options.base || view.selectedValue || "quarter";
  const dotted = options.dotted != null ? Boolean(options.dotted) : Boolean(view.dottedMode);
  const baseTicks = MELODY_DICT_BASE_TICKS[base];
  if (!baseTicks) return false;
  const ticks = dotted ? Math.round(baseTicks * 1.5) : baseTicks;
  const bar = ex.editor.drafts[voiceId][ex.editor.bar];
  const used = getRhythmBarTotalTicks(bar);
  if (used + ticks > ex.barTicks) {
    ex.inputNotice = tf("Takt {n} ist voll.", "Bar {n} is full.", { n: ex.editor.bar + 1 });
    syncTwoVoiceUI(ex);
    announceForScreenReader(ex.inputNotice);
    return false;
  }
  const nextBar = cloneVoiceDictationBar(bar);
  nextBar.push({
    kind: "rest",
    base,
    dotted,
    ticks,
    tiedToNext: false,
    staffStep: null,
    sign: 0,
    accidental: null
  });
  const newIdx = nextBar.length - 1;
  const newTick = Math.min(ex.barTicks - 1, getTwoVoiceEventStartTick(nextBar, newIdx));
  clearTwoVoiceTransientFeedback(ex);
  replaceVoiceDictationBar(ex.editor, nextBar);
  selectVoiceDictationPosition(ex.editor, voiceId, ex.editor.bar, newTick);
  ex.editor.views[voiceId].selectedEventIndex = newIdx;
  if (dotted && options.dotted == null) ex.editor.views[voiceId].dottedMode = false;
  syncTwoVoiceUI(ex);
  announceForScreenReader(describeRhythmEvent(nextBar[newIdx]));
  return true;
}

function nudgeTwoVoicePitch(ex, delta) {
  if (!ex || !ex.isTwoVoiceDictation || ex.entryResult) return false;
  const voiceId = ex.editor.activeId;
  if (isTwoVoiceLocked(ex, voiceId)) return false;
  const view = ex.editor.views[voiceId];
  const { bar, index, event: selected } = getTwoVoiceSelectedEvent(ex, voiceId);

  if (ex.inputMode === "fixed") {
    const slotIdx = index != null ? index : 0;
    const slot = bar[slotIdx];
    if (!slot) return false;
    const nextStep = slot.kind === "note"
      ? Math.max(-4, Math.min(12, slot.staffStep + delta))
      : Math.max(-4, Math.min(12, view.cursorStep));
    if (slot.kind === "note" && nextStep === slot.staffStep) return false;
    return setTwoVoiceFixedSlotPitch(ex, nextStep, slotIdx);
  }

  if (!selected || selected.kind !== "note") {
    const targetStep = Math.max(-4, Math.min(12, view.cursorStep + (bar.length ? delta : 0)));
    return appendTwoVoiceFreeNote(ex, targetStep);
  }
  const nextStep = Math.max(-4, Math.min(12, selected.staffStep + delta));
  if (nextStep === selected.staffStep) return false;
  const nextBar = cloneVoiceDictationBar(bar);
  nextBar[index].staffStep = nextStep;
  clearTwoVoiceTransientFeedback(ex);
  replaceVoiceDictationBar(ex.editor, nextBar);
  ex.editor.views[voiceId].selectedEventIndex = index;
  ex.editor.views[voiceId].cursorStep = nextStep;
  syncTwoVoiceUI(ex);
  const resolved = resolveTwoVoiceDraftBar(ex, voiceId, ex.editor.bar);
  announceForScreenReader(resolved[index]?.note?.displayName || "");
  return true;
}

function toggleTwoVoiceAccidental(ex, sign) {
  if (!ex || !ex.isTwoVoiceDictation || ex.entryResult) return false;
  const voiceId = ex.editor.activeId;
  if (isTwoVoiceLocked(ex, voiceId)) return false;
  const { bar, index, event: selected } = getTwoVoiceSelectedEvent(ex, voiceId);
  if (!selected || selected.kind !== "note" || index == null) return false;
  const nextBar = cloneVoiceDictationBar(bar);
  nextBar[index].sign = nextBar[index].sign === sign ? 0 : sign;
  clearTwoVoiceTransientFeedback(ex);
  replaceVoiceDictationBar(ex.editor, nextBar);
  ex.editor.views[voiceId].selectedEventIndex = index;
  syncTwoVoiceUI(ex);
  const resolved = resolveTwoVoiceDraftBar(ex, voiceId, ex.editor.bar);
  announceForScreenReader(resolved[index]?.note?.displayName || "");
  return true;
}

function toggleTwoVoiceTie(ex) {
  if (!ex || !ex.isTwoVoiceDictation || ex.inputMode !== "free" || ex.entryResult) return false;
  const voiceId = ex.editor.activeId;
  if (isTwoVoiceLocked(ex, voiceId)) return false;
  const { bar, index, event: selected } = getTwoVoiceSelectedEvent(ex, voiceId);
  if (!selected || selected.kind !== "note" || index == null) return false;
  const nextBar = cloneVoiceDictationBar(bar);
  nextBar[index].tiedToNext = !nextBar[index].tiedToNext;
  clearTwoVoiceTransientFeedback(ex);
  replaceVoiceDictationBar(ex.editor, nextBar);
  ex.editor.views[voiceId].selectedEventIndex = index;
  syncTwoVoiceUI(ex);
  announceForScreenReader(nextBar[index].tiedToNext ? tr("Haltebogen aktiv", "Tie active") : tr("Haltebogen entfernt", "Tie removed"));
  return true;
}

function deleteTwoVoiceEvent(ex) {
  if (!ex || !ex.isTwoVoiceDictation || ex.entryResult) return false;
  const voiceId = ex.editor.activeId;
  if (isTwoVoiceLocked(ex, voiceId)) return false;
  const { bar, index, event: selected } = getTwoVoiceSelectedEvent(ex, voiceId);

  if (ex.inputMode === "fixed") {
    const idx = index != null ? index : 0;
    if (!bar[idx] || bar[idx].kind === "empty") return false;
    const nextBar = cloneVoiceDictationBar(bar);
    nextBar[idx] = {
      ...nextBar[idx],
      kind: "empty",
      staffStep: null,
      sign: 0,
      accidental: null,
      tiedToNext: false
    };
    clearTwoVoiceTransientFeedback(ex);
    replaceVoiceDictationBar(ex.editor, nextBar);
    ex.editor.views[voiceId].selectedEventIndex = idx;
    syncTwoVoiceUI(ex);
    announceForScreenReader(tr("Position geleert", "Slot cleared"));
    return true;
  }

  if (!bar.length) return false;
  const removeIdx = index != null ? index : bar.length - 1;
  const nextBar = cloneVoiceDictationBar(bar);
  nextBar.splice(removeIdx, 1);
  const nextIdx = nextBar.length ? Math.min(removeIdx, nextBar.length - 1) : null;
  const nextTick = nextIdx != null ? Math.min(ex.barTicks - 1, getTwoVoiceEventStartTick(nextBar, nextIdx)) : 0;
  clearTwoVoiceTransientFeedback(ex);
  replaceVoiceDictationBar(ex.editor, nextBar);
  selectVoiceDictationPosition(ex.editor, voiceId, ex.editor.bar, nextTick);
  ex.editor.views[voiceId].selectedEventIndex = nextIdx;
  syncTwoVoiceUI(ex);
  announceForScreenReader(tr("Element gelöscht", "Item deleted"));
  return true;
}

function undoTwoVoiceEdit(ex) {
  if (!ex || !ex.isTwoVoiceDictation || ex.entryResult) return false;
  const voiceId = ex.editor.activeId;
  if (isTwoVoiceLocked(ex, voiceId)) return false;
  const undone = undoVoiceDictationEdit(ex.editor);
  if (!undone) return false;
  clearTwoVoiceTransientFeedback(ex);
  syncTwoVoiceUI(ex);
  announceForScreenReader(tr("Rückgängig", "Undo"));
  return true;
}

function selectTwoVoiceValue(ex, valueKey) {
  if (!ex || !ex.isTwoVoiceDictation || ex.inputMode !== "free" || ex.entryResult) return false;
  if (!MELODY_DICT_BASE_TICKS[valueKey]) return false;
  const view = ex.editor.views[ex.editor.activeId];
  view.selectedValue = valueKey;
  syncTwoVoiceUI(ex);
  return true;
}

function toggleTwoVoiceDot(ex) {
  if (!ex || !ex.isTwoVoiceDictation || ex.inputMode !== "free" || ex.entryResult) return false;
  const view = ex.editor.views[ex.editor.activeId];
  view.dottedMode = !view.dottedMode;
  syncTwoVoiceUI(ex);
  return true;
}

// =====================================================================
// Auflösung, Bewertung & gezielte Fehlerführung
// =====================================================================

function resolveTwoVoiceDraftBars(ex, voiceId, { showSolution = false } = {}) {
  const { clefId, bars: targetBars } = ex.score.voices[voiceId];
  const isLocked = isTwoVoiceLocked(ex, voiceId);
  const rawBars = (showSolution || isLocked) ? targetBars : (ex.editor.drafts[voiceId] || []);
  const draftMode = !showSolution && !isLocked;
  if (!rawBars.some(bar => Array.isArray(bar) && bar.some(ev => ev?.kind === "empty"))) {
    return resolveMelodyDictationBars(ex.keySignatureId, rawBars, { clefId, draftMode });
  }
  return rawBars.map((_, idx) => resolveTwoVoiceDraftBar(ex, voiceId, idx, { showSolution }));
}

function resolveTwoVoiceDraftBar(ex, voiceId, barIdx, { showSolution = false } = {}) {
  const { clefId, bars: targetBars } = ex.score.voices[voiceId];
  const isLocked = isTwoVoiceLocked(ex, voiceId);
  const rawBars = (showSolution || isLocked) ? targetBars : (ex.editor.drafts[voiceId] || []);
  const rawBar = rawBars[barIdx] || [];
  const draftMode = !showSolution && !isLocked;
  if (!rawBar.some(ev => ev?.kind === "empty") && !rawBars.some(bar => Array.isArray(bar) && bar.some(ev => ev?.kind === "empty"))) {
    return resolveMelodyDictationBars(ex.keySignatureId, rawBars, { clefId, draftMode })[barIdx] || [];
  }
  // Taktvorzeichen werden über alle gesetzten Noten des Takts geführt; leere Raster-Slots bleiben neutral.
  const alterations = new Map();
  return rawBar.map(ev => {
    if (ev.kind === "empty" || ev.kind === "rest") {
      return { ...ev, note: null, redundantAccidental: false };
    }
    const step = Number(ev.staffStep);
    const baseNote = getNotationNoteFromStaffStep(clefId, step, 0, ex.keySignatureId);
    const prior = alterations.has(step) ? alterations.get(step) : baseNote.keySigAccidental;
    const s = ev.sign ?? 0;
    const acc = s === "nat" ? 0 : s === "double-sharp" ? 2 : (s || prior);
    const redundantAccidental = s !== 0 && acc === prior;
    alterations.set(step, acc);
    const note = getNotationNoteFromStaffStep(clefId, step, acc, ex.keySignatureId, s);
    return { ...ev, note, redundantAccidental };
  });
}

function detectTwoVoiceOctaveMismatch(score, voiceId, barIdx, draftBar) {
  const { clefId, bars } = score.voices[voiceId];
  const resolvedTargets = resolveMelodyDictationBars(score.keySig, bars, { clefId, draftMode: false });
  const tSpans = melodyBarToSoundSpans(resolvedTargets[barIdx] || []).spans;
  const dSpans = melodyBarToSoundSpans(resolveMelodyDictationBar(score.keySig, draftBar, { clefId, draftMode: true })).spans;
  if (tSpans.length !== dSpans.length) return false;
  for (let i = 0; i < tSpans.length; i++) {
    if (tSpans[i].midi !== dSpans[i].midi) {
      return normalizePitchClass(tSpans[i].midi) === normalizePitchClass(dSpans[i].midi);
    }
  }
  return false;
}

function formatTwoVoiceErrorReason(score, voiceId, barIdx, detail, draftBar) {
  const voiceLabel = getTwoVoiceName(voiceId);
  const barPrefix = score.barCount > 1
    ? `${voiceLabel}, ${tf("Takt {n}", "Bar {n}", { n: barIdx + 1 })}`
    : voiceLabel;
  if (!detail.rhythmOk && !detail.pitchOk) {
    return `${barPrefix}: ${tr("Rhythmus und Tonhöhe", "Rhythm and pitch")}`;
  }
  if (!detail.rhythmOk) {
    return `${barPrefix}: ${tr("Rhythmus", "Rhythm")}`;
  }
  if (detail.pitchDetail === "accidental") {
    return `${barPrefix}: ${tr("Vorzeichen", "Accidental")}`;
  }
  if (detail.pitchDetail === "enharmonic") {
    return `${barPrefix}: ${tr("Schreibweise (enharmonisch)", "Spelling (enharmonic)")}`;
  }
  if (detectTwoVoiceOctaveMismatch(score, voiceId, barIdx, draftBar)) {
    return `${barPrefix}: ${tr("Tonhöhe (Oktave)", "Pitch (octave)")}`;
  }
  if (detail.pitchDetail === "too-low") {
    return `${barPrefix}: ${tr("Tonhöhe (zu tief)", "Pitch (too low)")}`;
  }
  if (detail.pitchDetail === "too-high") {
    return `${barPrefix}: ${tr("Tonhöhe (zu hoch)", "Pitch (too high)")}`;
  }
  return `${barPrefix}: ${tr("Tonhöhe", "Pitch")}`;
}

function formatTwoVoiceInvalidNotice(ex, voiceId, inv) {
  const voiceLabel = getTwoVoiceName(voiceId);
  const barPrefix = ex.barCount > 1
    ? `${voiceLabel}, ${tf("Takt {n}", "Bar {n}", { n: inv.bar + 1 })}`
    : voiceLabel;
  if (inv.kind === "incomplete") {
    return `${barPrefix}: ${tr("noch nicht alle Positionen ausgefüllt", "not all positions filled yet")}`;
  }
  if (inv.kind === "underfull") {
    return `${barPrefix}: ${tr("Takt noch unvollständig", "bar is still incomplete")}`;
  }
  return `${barPrefix}: ${tr("Takt ist überfüllt", "bar is overfilled")}`;
}

function collectTwoVoiceErrorItems(ex, evalRes) {
  const items = [];
  for (const voiceId of ex.requiredVoices) {
    const res = evalRes.results[voiceId];
    if (!res || res.status !== "wrong") continue;
    for (const barIdx of res.wrongBars) {
      const detail = res.barDetails[barIdx];
      items.push({
        voiceId,
        barIdx,
        detail,
        label: formatTwoVoiceErrorReason(ex.score, voiceId, barIdx, detail, ex.editor.drafts[voiceId][barIdx])
      });
    }
  }
  return items;
}

function getTwoVoiceErrorCountText(ex) {
  return tf("Noch {n} Stellen prüfen – korrekte Takte bleiben erhalten.", "Check {n} places — correct bars stay intact.", { n: ex.errorItems.length });
}

function jumpToTwoVoiceIssue(ex, voiceId, barIdx, slotIdx = null) {
  if (!ex || !ex.isTwoVoiceDictation || isTwoVoiceLocked(ex, voiceId)) return false;
  const bar = ex.editor.drafts[voiceId]?.[barIdx] || [];
  let tick = 0;
  if (Number.isInteger(slotIdx) && slotIdx >= 0 && slotIdx < bar.length) {
    tick = getTwoVoiceEventStartTick(bar, slotIdx);
  }
  selectVoiceDictationPosition(ex.editor, voiceId, barIdx, Math.min(ex.barTicks - 1, tick));
  if (Number.isInteger(slotIdx) && slotIdx >= 0 && slotIdx < bar.length) {
    ex.editor.views[voiceId].selectedEventIndex = slotIdx;
  }
  syncTwoVoiceUI(ex);
  return true;
}

function finishTwoVoiceDictation(ex, skip = false) {
  if (!ex || !ex.isTwoVoiceDictation || ex.entryResult) return { status: "done" };

  if (!skip) {
    const evalRes = evaluateVoiceDictation(ex.score, ex.editor.drafts, { voiceIds: ex.requiredVoices });
    ex.evaluation = evalRes;

    if (evalRes.status === "invalid") {
      // Eingabehinweis ohne Fehlversuch!
      ex.errorItems = [];
      for (const voiceId of ex.requiredVoices) {
        const res = evalRes.results[voiceId];
        if (res?.status === "invalid" && res.invalidBars?.length) {
          const first = res.invalidBars[0];
          ex.inputNotice = formatTwoVoiceInvalidNotice(ex, voiceId, first);
          jumpToTwoVoiceIssue(ex, voiceId, first.bar, first.firstEmptyIndex ?? null);
          announceForScreenReader(ex.inputNotice);
          return { status: "invalid", voiceId, bar: first.bar };
        }
      }
      return { status: "invalid" };
    }

    if (evalRes.status === "wrong") {
      ex.hadWrongAttempt = true;
      if (!ex.isTutorialDemo) resetExerciseStreakOnAttempt(ex);
      ex.inputNotice = "";
      ex.errorItems = collectTwoVoiceErrorItems(ex, evalRes);
      const firstErr = ex.errorItems[0];
      if (firstErr) {
        jumpToTwoVoiceIssue(ex, firstErr.voiceId, firstErr.barIdx);
      } else {
        syncTwoVoiceUI(ex);
      }
      announceForScreenReader(firstErr
        ? [firstErr.label, ex.errorItems.length > 1 ? getTwoVoiceErrorCountText(ex) : ""].filter(Boolean).join(". ")
        : tr("Noch nicht richtig – bitte prüfen.", "Not quite right — please check."));
      return { status: "wrong", errors: ex.errorItems };
    }

    ex.entryResult = evalRes.status; // "correct" oder "redundant"
  } else {
    ex.entryResult = "skip";
  }

  stopPlayback({ preserveStage: true });
  ex.inputNotice = "";
  ex.errorItems = [];
  ex.mixWarning = null;
  ex.isSolved = !skip;
  state.exerciseSolved = !skip;

  if (ex.isTutorialDemo) {
    prepareAudioNonBlocking();
    renderTwoVoiceDictationView({ ex });
    completeGuidedTileAct(ex, getTutorialRecipe(getTutorialGroupId(ex)), null);
    return { status: ex.entryResult };
  }

  if (skip) {
    resetExerciseStreakOnAttempt(ex);
  } else {
    const streak = recordExerciseStreakSuccess(ex);
    triggerCelebrationFeedback(null, { isMilestone: streak.isMilestone });
    advanceExerciseScaffoldStep(ex);
  }

  syncTwoVoiceUI(ex);
  const withAudio = !skip && shouldPlayCorrectAnswerAudio()
    && playTwoVoicePassage(ex, { mode: "full", asSolution: true }) === "playing";
  document.querySelector("[data-entry-check]")?.focus({ preventScroll: true });
  announceForScreenReader(
    skip
      ? tr("Übersprungen – Musterlösung angezeigt.", "Skipped — solution shown.")
      : ex.entryResult === "redundant"
        ? tr("Richtig! Hinweis: Mindestens ein Vorzeichen war überflüssig.", "Correct! Note: at least one accidental was redundant.")
        : tr("Richtig notiert!", "Correctly notated!")
  );
  if (!skip && !withAudio) scheduleTwoVoiceAdvance(ex, false);
  return { status: ex.entryResult };
}

function scheduleTwoVoiceAdvance(ex, withAudio) {
  if (!state.settings.autoNextAfterCorrect || ex.isTutorialDemo || !["correct", "redundant"].includes(ex.entryResult)) return;
  const target = ex.targetItem;
  const delay = (withAudio ? 500 : 1100) + (ex.entryResult === "redundant" ? 500 : 0);
  audioEngine.registerTimer(() => {
    if (state.currentView !== "exercise" || state.exam?.active || !state.settings.autoNextAfterCorrect) return;
    if (state.currentExercise === ex && ex.targetItem === target) advanceTwoVoiceDictation(ex);
  }, holdForStageMoment(delay));
}

function advanceTwoVoiceDictation(ex) {
  if (!ex || !ex.isTwoVoiceDictation || ex !== state.currentExercise || !ex.entryResult) return;
  stopPlayback({ preserveStage: true });
  if (typeof handlePracticeMixNotationAdvance === "function"
      && handlePracticeMixNotationAdvance(ex, ex.entryResult === "skip" ? "skip" : "correct")) {
    return;
  }
  generateExercise();
  document.querySelector("#degreeButtonsGrid button")?.focus({ preventScroll: true });
}

function skipTwoVoiceDictation() {
  const ex = state.currentExercise;
  if (!ex || !ex.isTwoVoiceDictation) return;
  if (ex.entryResult) advanceTwoVoiceDictation(ex);
  else finishTwoVoiceDictation(ex, true);
}

// =====================================================================
// Wiedergabe (Gesamtsatz, Einzeltakt, Hilfe: Aktive Stimme, Vergleich)
// =====================================================================

function getTwoVoiceBpm() {
  const raw = Number(state.activeBpm || state.settings?.bpm || TWO_VOICE_DEFAULT_BPM);
  return Number.isFinite(raw) && raw >= 40 && raw <= 180 ? raw : TWO_VOICE_DEFAULT_BPM;
}

function handleTwoVoicePlaybackStatus(ex, status, modeLabel) {
  if (!ex) return;
  if (status === "needs-chord-stem" || status === "muted") {
    ex.mixWarning = status;
    syncTwoVoiceUI(ex);
    if (status === "needs-chord-stem") {
      announceForScreenReader(tr(
        "Im Mixer ist nur der Bass aktiv. Bitte ein Akkordinstrument dazuschalten.",
        "Only bass is active in the mixer. Please enable a chord instrument."
      ));
    } else {
      announceForScreenReader(tr("Der Ton ist stummgeschaltet.", "Audio is muted."));
    }
    return;
  }
  ex.mixWarning = null;
  ex.activePlaybackView = modeLabel;
  if (state.currentExercise === ex) {
    renderTwoVoiceStage(ex);
    renderTwoVoiceDictationControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
  }
}

function playTwoVoicePassage(ex = state.currentExercise, { mode = "full", barIndex = null, asHelp = false, asSolution = false } = {}) {
  if (!ex || !ex.isTwoVoiceDictation) return "invalid";
  const voiceIds = mode === "upper" ? ["upper"] : (mode === "lower" ? ["lower"] : null);
  if (asHelp && !ex.entryResult) {
    ex.usedVoiceHelp = true;
    ex.hadWrongAttempt = true; // Hilfe schließt ungestützten Ersttreffer aus
  }
  const status = playVoiceDictation(ex.score, getTwoVoiceBpm(), {
    voiceIds,
    barIndex,
    onBarChange: activeBar => {
      if (state.currentExercise !== ex) return;
      ex.playingBar = activeBar;
      renderTwoVoiceDictationView({ ex });
    },
    onEnded: () => {
      if (state.currentExercise !== ex) return;
      ex.playingBar = null;
      renderTwoVoiceDictationView({ ex });
      if (ex.isTutorialDemo) {
        onExerciseTutorialPlaybackEnded(ex);
      } else if (["correct", "redundant"].includes(ex.entryResult)) {
        scheduleTwoVoiceAdvance(ex, true);
      }
    }
  });
  // Kann die Lösung nicht klingen (stumm, nur Bass), bleibt der Erfolg auf der Bühne statt eines Mixer-Hinweises
  if (asSolution && status !== "playing") return status;
  handleTwoVoicePlaybackStatus(ex, status, mode);
  return status;
}

function playTwoVoiceActiveVoiceHelp(ex = state.currentExercise) {
  if (!ex || !ex.isTwoVoiceDictation) return "invalid";
  const voiceId = ex.editor.activeId || ex.requiredVoices[0] || "upper";
  return playTwoVoicePassage(ex, { mode: voiceId, asHelp: !ex.entryResult });
}

function playTwoVoiceSingleBar(ex = state.currentExercise) {
  if (!ex || !ex.isTwoVoiceDictation) return "invalid";
  return playTwoVoicePassage(ex, { mode: "full", barIndex: ex.editor.bar });
}

function playTwoVoiceTonic(ex = state.currentExercise) {
  if (!ex || !ex.isTwoVoiceDictation) return "invalid";
  stopPlayback({ preserveStage: true });
  prepareAudioNonBlocking();
  const mix = audioEngine.getVoiceDictationMixStatus();
  if (state.master.muted || !state.master.volume) {
    handleTwoVoicePlaybackStatus(ex, "muted", "full");
    return "muted";
  }
  if (mix !== "ready") {
    handleTwoVoicePlaybackStatus(ex, mix, "full");
    return mix;
  }
  ex.mixWarning = null;
  const bassMidi = getTwoVoiceRootMidi(ex.keyCode, "bass");
  const topMidi = getTwoVoiceRootMidi(ex.keyCode, "treble");
  const lead = Math.max(0.05, audioEngine.getScheduleLookaheadSec());
  const at = audioEngine.getAudioTime() + lead;
  audioEngine.playStep([midiToNote(bassMidi), midiToNote(topMidi)], 0.9, null, "melody-note", {
    atTime: at,
    exactVoices: true,
    guitarVoicing: false,
    legato: false
  });
  return "playing";
}

// =====================================================================
// Zweistimmiges Notensystem-SVG (identischer X-Zeitmaßstab)
// =====================================================================

function buildTwoVoiceFixedGridBarSvg(resolvedEvents, { ticksPerBeat, barTicks, xStart, xEnd, voiceId, barIdx, selectedIndex, interactive }) {
  if (!resolvedEvents.length) return "";
  const xs = computeRhythmBarEventPositions(resolvedEvents, barTicks, xStart, xEnd);
  const parts = [];

  resolvedEvents.forEach((ev, idx) => {
    const cx = xs[idx];
    const isSelected = interactive && selectedIndex === idx;
    const prevMid = idx > 0 ? (xs[idx - 1] + cx) / 2 : xStart - 12;
    const nextMid = idx < resolvedEvents.length - 1 ? (cx + xs[idx + 1]) / 2 : xEnd + 10;
    const hitLeft = Math.max(prevMid, cx - 18);
    const hitRight = Math.min(nextMid, cx + 18);
    const hitW = Math.max(18, hitRight - hitLeft);
    const evParts = [];

    if (isSelected) {
      const focusW = Math.min(28, Math.max(20, hitW));
      evParts.push(`<rect class="melody-dict-event-focus" x="${(cx - focusW / 2).toFixed(1)}" y="40" width="${focusW.toFixed(1)}" height="96" rx="6"/>`);
    }
    if (interactive) {
      evParts.push(`<rect class="melody-dict-event-hit" x="${hitLeft.toFixed(1)}" y="34" width="${hitW.toFixed(1)}" height="106" rx="5"/>`);
    }

    if (ev.kind === "empty") {
      const hollow = ev.base === "half";
      evParts.push(`<rect class="tv-empty-slot-box${isSelected ? " is-selected" : ""}" x="${(cx - 10).toFixed(1)}" y="68" width="20" height="40" rx="5"/>`);
      evParts.push(`<circle class="tv-empty-slot-dot${hollow ? " is-hollow" : ""}" cx="${cx.toFixed(1)}" cy="88" r="4.2"/>`);
      evParts.push(`<text class="tv-empty-slot-num" x="${cx.toFixed(1)}" y="124" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="10" font-weight="700">${idx + 1}</text>`);
      parts.push(`<g class="melody-dict-event tv-fixed-slot${isSelected ? " is-selected" : ""}" data-tv-voice="${voiceId}" data-tv-bar="${barIdx}" data-tv-event="${idx}">${evParts.join("")}</g>`);
      return;
    }

    const note = ev.note;
    const step = note.staffStep;
    const y = notationStepToY(step);
    const hollow = ev.base === "half";
    const stemUp = step < 4;
    const tipY = stemUp ? y - 26 : y + 26;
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
    if (ev.dotted) {
      const dotY = step % 2 === 0 ? y - 3 : y;
      evParts.push(`<circle cx="${(cx + 10.2).toFixed(1)}" cy="${dotY.toFixed(1)}" r="2.0" fill="currentColor"/>`);
    }
    parts.push(`<g class="melody-dict-event tv-fixed-slot${isSelected ? " is-selected" : ""}" data-tv-voice="${voiceId}" data-tv-bar="${barIdx}" data-tv-event="${idx}">${evParts.join("")}</g>`);
  });

  return parts.join("");
}

function buildTwoVoiceStaffBand(ex, voiceId, { barIdx, yShift, bandTop, bandHeight, startX, headerW, barW, endX, showSolution }) {
  const { clefId } = ex.score.voices[voiceId];
  const isLocked = isTwoVoiceLocked(ex, voiceId);
  const isActive = !showSolution && ex.editor.activeId === voiceId;
  const resolvedAll = resolveTwoVoiceDraftBars(ex, voiceId, { showSolution });
  const resolved = resolvedAll[barIdx] || [];
  const lastEv = resolved[resolved.length - 1];
  const nextFirst = barIdx + 1 < resolvedAll.length ? resolvedAll[barIdx + 1]?.[0] : null;
  const crossBarTieOut = Boolean(
    lastEv?.kind === "note" && lastEv.tiedToNext && nextFirst?.kind === "note"
    && lastEv.note && nextFirst.note
    && lastEv.note.midi === nextFirst.note.midi && lastEv.note.staffStep === nextFirst.note.staffStep
  );
  const crossBarTieIn = Boolean(resolved[0]?.tiedFromPrevBar);
  const sigItems = getNotationKeySignatureSteps(clefId, ex.keySignatureId);
  const sigStartX = startX + 42;
  const sigPitch = sigItems.length > 3 ? 9.2 : 10.2;
  const sigHtml = sigItems.map((ks, i) =>
    getNotationAccidentalGlyphSVG(ks.accidental, sigStartX + i * sigPitch, notationStepToY(ks.staffStep), 0.85)
  ).join("");
  const timeX = headerW - 14;
  const [meterTop, meterBottom] = String(ex.meterKey || "4/4").split("/");
  const isPlayingBar = ex.playingBar === barIdx;

  const voiceEval = ex.evaluation?.results?.[voiceId];
  const status = getTwoVoiceBarStatus(ex, voiceId, barIdx);
  const isWrong = status === "wrong";
  const isInvalid = !showSolution && !isLocked && voiceEval?.invalidBars?.some(item => item.bar === barIdx);
  const isCorrect = !isLocked && (showSolution || status === "correct");

  const staffLines = [0, 2, 4, 6, 8].map(st => {
    const ly = notationStepToY(st);
    return `<line class="notation-staff-line" x1="${startX}" y1="${ly}" x2="${endX}" y2="${ly}"/>`;
  }).join("");

  const timeHtml = barIdx === 0
    ? `<g class="melody-time-sig" font-family="'Lauscher Sans', sans-serif" font-weight="700" font-size="20" text-anchor="middle" fill="currentColor">
         <text x="${timeX}" y="83.5">${escapeHtml(meterTop || "4")}</text>
         <text x="${timeX}" y="107.5">${escapeHtml(meterBottom || "4")}</text>
       </g>`
    : "";

  const xStart = headerW + 18;
  const xEnd = headerW + barW - (barIdx === ex.barCount - 1 ? 18 : 12);
  const selectedIndex = isActive ? ex.editor.views[voiceId].selectedEventIndex : null;

  let eventsSvg = "";
  if (resolved.some(ev => ev.kind === "empty")) {
    eventsSvg = buildTwoVoiceFixedGridBarSvg(resolved, {
      ticksPerBeat: ex.ticksPerBeat,
      barTicks: ex.barTicks,
      xStart,
      xEnd,
      voiceId,
      barIdx,
      selectedIndex,
      interactive: isActive
    });
  } else {
    eventsSvg = buildMelodyDictationBarSvg(resolved, {
      ticksPerBeat: ex.ticksPerBeat,
      barTicks: ex.barTicks,
      xStart,
      xEnd,
      clefId,
      barIdx,
      selectedIndex,
      interactive: isActive,
      crossBarTieIn,
      crossBarTieOut,
      barLeftX: headerW,
      barRightX: headerW + barW
    });
  }

  // Bei leerem freien Takt einen ruhigen Hinweis im System zeigen, sein Saum unterbricht die Mittellinie
  const emptyFreeHint = !showSolution && !isLocked && ex.inputMode === "free" && resolved.length === 0
    ? `<text class="tv-empty-bar-hint" x="${((xStart + xEnd) / 2).toFixed(1)}" y="92" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="11.5" font-weight="600">${escapeHtml(isActive ? tr("Hier tippen oder +", "Tap here or +") : tr("Noch leer", "Empty"))}</text>`
    : "";

  // End-Taktstrich
  const barEndX = headerW + barW;
  const barlineSvg = barIdx === ex.barCount - 1
    ? `<line x1="${(barEndX - 5).toFixed(1)}" y1="64" x2="${(barEndX - 5).toFixed(1)}" y2="112" stroke="currentColor" stroke-width="1.3"/>
       <line x1="${(barEndX - 1.5).toFixed(1)}" y1="64" x2="${(barEndX - 1.5).toFixed(1)}" y2="112" stroke="currentColor" stroke-width="3.2"/>`
    : `<line class="melody-barline" x1="${barEndX.toFixed(1)}" y1="64" x2="${barEndX.toFixed(1)}" y2="112" stroke="currentColor" stroke-width="1.4"/>`;

  // Füllstandsbalken (nur bei freier Dauer für editierbare Stimmen)
  let fillBarSvg = "";
  if (!isLocked && ex.inputMode === "free") {
    const rawBar = showSolution ? ex.score.voices[voiceId].bars[barIdx] : ex.editor.drafts[voiceId][barIdx];
    const used = getRhythmBarTotalTicks(rawBar);
    const ratio = Math.min(1, used / Math.max(1, ex.barTicks));
    const fillCls = used === ex.barTicks ? "is-full" : used > ex.barTicks ? "is-over" : "is-partial";
    const trackX = headerW + 10;
    const trackW = barW - 20;
    fillBarSvg = `<rect class="rhythm-entry-fill-track" x="${trackX.toFixed(1)}" y="136" width="${trackW.toFixed(1)}" height="3.8" rx="1.9"/>`
      + (ratio > 0 ? `<rect class="rhythm-entry-fill-bar ${fillCls}" x="${trackX.toFixed(1)}" y="136" width="${(trackW * ratio).toFixed(1)}" height="3.8" rx="1.9"/>` : "");
  }

  const tagLabel = isLocked
    ? `${getTwoVoiceShortName(voiceId)} · ${tr("Vorgabe", "Given")}`
    : isActive
      ? `${getTwoVoiceShortName(voiceId)} · ${tr("Aktiv", "Active")}`
      : getTwoVoiceShortName(voiceId);

  const cls = [
    "tv-staff-band",
    isActive ? "is-active" : "is-orient",
    isLocked ? "is-locked" : "is-editable",
    isPlayingBar ? "is-playing" : "",
    isWrong ? "is-wrong" : "",
    isInvalid ? "is-invalid" : "",
    isCorrect ? "is-correct" : ""
  ].filter(Boolean).join(" ");

  return `<g class="${cls}" data-tv-band="${voiceId}" data-tv-yshift="${yShift}" transform="translate(0 ${yShift})">
    <rect class="tv-band-bg" x="2" y="${bandTop}" width="${endX + 4}" height="${bandHeight}" rx="9"/>
    ${buildEntryStatusMarkSVG(status, endX - 9, bandTop + 15)}
    <text class="tv-band-tag" x="${startX + 4}" y="${bandTop + 14}" font-family="'Lauscher Sans', sans-serif" font-size="10.5" font-weight="700">${escapeHtml(tagLabel)}</text>
    ${staffLines}
    ${getNotationClefGlyphSVG(clefId, startX + 7, 1, 1)}
    ${sigHtml ? `<g class="notation-keysig-layer">${sigHtml}</g>` : ""}
    ${timeHtml}
    ${barlineSvg}
    ${eventsSvg}
    ${emptyFreeHint}
    ${fillBarSvg}
  </g>`;
}

function buildTwoVoiceDictationSVG(ex) {
  const showSolution = Boolean(ex.entryResult);
  const barIdx = ex.editor.bar;
  const startX = 12;
  const maxSigCount = Math.max(
    getNotationKeySignatureSteps("treble", ex.keySignatureId).length,
    getNotationKeySignatureSteps("bass", ex.keySignatureId).length
  );
  const sigRight = maxSigCount ? startX + 42 + (maxSigCount - 1) * 10.2 + 9 : startX + 38;
  const headerW = sigRight + 28;
  const barW = 228;
  const endX = headerW + barW;
  const width = endX + 10;

  // Aktive Stimme bekommt den großzügigen Notenraum (Höhe 122), Orientierungsstimme ist kompakter (Höhe 86).
  // Beide teilen exakt denselben X-Zeitmaßstab (headerW .. endX).
  const activeId = showSolution ? "upper" : ex.editor.activeId;
  const upperActive = showSolution || activeId === "upper";
  const lowerActive = showSolution || activeId === "lower";

  const upperTop = upperActive ? 22 : 38;
  const upperHeight = upperActive ? 122 : 90;
  const upperShift = -upperTop + 4;

  const lowerTop = lowerActive ? 22 : 38;
  const lowerHeight = lowerActive ? 122 : 90;
  const gap = 8;
  const lowerBandY = 4 + upperHeight + gap;
  const lowerShift = lowerBandY - lowerTop;
  const totalHeight = lowerBandY + lowerHeight + 4;

  // Gemeinsame linke Akkoladen-Linie verbindet beide Stimmen auf derselben Zeitachse
  const braceTopY = upperShift + notationStepToY(8);
  const braceBotY = lowerShift + notationStepToY(0);
  const braceSvg = `<line class="tv-system-brace" x1="${startX}" y1="${braceTopY.toFixed(1)}" x2="${startX}" y2="${braceBotY.toFixed(1)}" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`;

  const upperSvg = buildTwoVoiceStaffBand(ex, "upper", {
    barIdx, yShift: upperShift, bandTop: upperTop, bandHeight: upperHeight,
    startX, headerW, barW, endX, showSolution
  });
  const lowerSvg = buildTwoVoiceStaffBand(ex, "lower", {
    barIdx, yShift: lowerShift, bandTop: lowerTop, bandHeight: lowerHeight,
    startX, headerW, barW, endX, showSolution
  });

  const desc = twoVoiceDictationDescription(ex);
  return `<svg class="notation-staff-svg tv-dict-svg" viewBox="0 0 ${width} ${totalHeight}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(desc)}" dir="ltr">
    ${upperSvg}
    ${lowerSvg}
    ${braceSvg}
  </svg>`;
}

function twoVoiceDictationDescription(ex) {
  const showSolution = Boolean(ex.entryResult);
  const parts = [
    twoVoiceDictationTitle(),
    ex.keyName,
    ex.meterKey,
    ex.barCount > 1 ? tf("Takt {n}", "Bar {n}", { n: ex.editor.bar + 1 }) : ""
  ].filter(Boolean);
  for (const voiceId of ["upper", "lower"]) {
    const resolved = resolveTwoVoiceDraftBar(ex, voiceId, ex.editor.bar, { showSolution });
    const roleTag = isTwoVoiceLocked(ex, voiceId) ? tr("Vorgabe", "Given")
      : (!showSolution && ex.editor.activeId === voiceId ? tr("aktiv", "active") : tr("Entwurf", "Draft"));
    const items = resolved.map((ev, idx) => {
      if (ev.kind === "empty") return tf("Platz {n} leer", "Slot {n} empty", { n: idx + 1 });
      if (ev.kind === "rest") return describeRhythmEvent(ev);
      return [ev.note?.displayName, describeRhythmEvent(ev)].filter(Boolean).join(" ");
    });
    parts.push(`${formatEntryStatusLabel(`${getTwoVoiceName(voiceId)} (${roleTag})`, getTwoVoiceBarStatus(ex, voiceId, ex.editor.bar))}: ${items.length ? items.join(", ") : tr("leer", "empty")}`);
  }
  return parts.join(" · ");
}

// =====================================================================
// Bühne, Aufgabenmodul & Bedienleiste
// =====================================================================

function renderTwoVoiceStage(ex) {
  const card = document.getElementById("centralStageCard");
  if (!card) return;
  card.classList.add("has-entry-question");
  const sub = document.getElementById("stageSubtext");
  const main = document.getElementById("stageMainText");
  const desc = document.getElementById("stageFunctionText");

  const metaSub = [
    ex.keyName,
    ex.meterKey,
    ex.barCount > 1 ? `${tf("Takt {n}", "Bar {n}", { n: ex.editor.bar + 1 })}/${ex.barCount}` : ""
  ].filter(Boolean).join(" · ");

  if (ex.mixWarning === "needs-chord-stem") {
    setCentralStageMode("stage-wrong");
    updateStageMascot("thinking");
    if (sub) sub.textContent = tr("INSTRUMENT WÄHLEN", "CHOOSE INSTRUMENT");
    if (main) main.textContent = tr("Nur Bass aktiv", "Bass only active");
    if (desc) desc.textContent = tr(
      "Schalte im Mixer Klavier, Gitarre oder Streicher hinzu, um beide Stimmen zu hören.",
      "Enable piano, guitar, or strings in the mixer to hear both voices."
    );
    renderStageStreakUI();
    return;
  }
  if (ex.mixWarning === "muted") {
    setCentralStageMode("stage-wrong");
    updateStageMascot("thinking");
    if (sub) sub.textContent = tr("TON STUMM", "AUDIO MUTED");
    if (main) main.textContent = tr("Lautstärke ist aus", "Volume is muted");
    if (desc) desc.textContent = tr(
      "Schalte den Ton im Mixer wieder ein, um das Diktat zu hören.",
      "Unmute audio in the mixer to hear the dictation."
    );
    renderStageStreakUI();
    return;
  }

  if (ex.entryResult === "correct" || ex.entryResult === "redundant") {
    setCentralStageMode("stage-playing");
    updateStageMascot("happy");
    if (sub) sub.textContent = metaSub;
    if (main) main.textContent = ex.entryResult === "redundant"
      ? tr("Richtig! (Warnvorzeichen)", "Correct! (redundant accidental)")
      : tr("Richtig notiert!", "Correctly notated!");
    if (desc) desc.textContent = tr(
      "Vergleiche unten direkt Gesamtsatz, Oberstimme und Unterstimme.",
      "Compare full texture, upper voice and lower voice below."
    );
    renderStageStreakUI();
    return;
  }

  if (ex.entryResult === "skip") {
    setCentralStageMode("stage-idle");
    updateStageMascot("idle");
    if (sub) sub.textContent = metaSub;
    if (main) main.textContent = tr("Übersprungen", "Skipped");
    if (desc) desc.textContent = tr(
      "Musterlösung angezeigt – höre Satz oder Einzelstimmen unten nach.",
      "Solution shown — replay the full texture or single voices below."
    );
    renderStageStreakUI();
    return;
  }

  if (ex.inputNotice) {
    setCentralStageMode("stage-idle");
    updateStageMascot("question");
    if (sub) sub.textContent = metaSub;
    if (main) main.textContent = ex.inputNotice;
    if (desc) desc.textContent = tr("Eingabe noch unvollständig – keine Fehlwertung.", "Input incomplete — no penalty.");
    renderStageStreakUI();
    return;
  }

  if (ex.errorItems.length > 0) {
    setCentralStageMode("stage-wrong");
    updateStageMascot("sad");
    const activeErr = ex.errorItems.find(it => it.voiceId === ex.editor.activeId && it.barIdx === ex.editor.bar) || ex.errorItems[0];
    if (sub) sub.textContent = metaSub;
    if (main) main.textContent = activeErr.label;
    if (desc) desc.textContent = ex.errorItems.length > 1
      ? getTwoVoiceErrorCountText(ex)
      : tr("Korrigiere die markierte Stimme – korrekte Takte bleiben erhalten.", "Adjust the marked voice — correct bars stay intact.");
    renderStageStreakUI();
    return;
  }

  setCentralStageMode(state.isPlaying ? "stage-playing" : "stage-idle");
  updateStageMascot(state.isPlaying ? "listening" : "idle");
  if (sub) sub.textContent = metaSub;
  if (main) {
    main.textContent = ex.requiredVoices.length === 1
      ? tf("{voice} notieren", "Notate {voice}", { voice: getTwoVoiceName(ex.requiredVoices[0]) })
      : tf("{voice} aktiv", "{voice} active", { voice: getTwoVoiceName(ex.editor.activeId) });
  }
  if (desc) {
    desc.textContent = ex.inputMode === "fixed"
      ? tr("Tippe im aktiven System auf die gewünschte Tonhöhe oder nutze ↑/↓.", "Tap the pitch on the active staff or use ↑/↓.")
      : tr("Notenwert wählen, mit + oder Tipp setzen und zwischen den Stimmen wechseln.", "Pick a note value, add with + or tap, and switch between voices.");
  }
  renderStageStreakUI();
}

function renderTwoVoiceDictationView({ ex = state.currentExercise } = {}) {
  if (!ex || !ex.isTwoVoiceDictation) return;
  const barsGrid = document.getElementById("barsGrid");
  if (barsGrid) {
    const hasErr = !ex.entryResult && ex.errorItems.length > 0;
    const isOk = ["correct", "redundant"].includes(ex.entryResult);
    barsGrid.className = "bars-grid is-notation is-two-voice-dictation";
    const mixCtaHtml = ex.mixWarning === "needs-chord-stem" || ex.mixWarning === "muted"
      ? `<div class="tv-mix-banner"><button type="button" class="btn-tool tv-open-mixer-btn" data-tv-open-mixer="1">${escapeHtml(tr("Mixer öffnen", "Open Mixer"))}</button></div>`
      : "";
    const restoreFocus = rememberControlFocus(barsGrid);
    barsGrid.innerHTML = `
      <div id="twoVoicePanel" class="notation-staff-panel tv-dict-panel${hasErr ? " is-wrong" : ""}${isOk ? " is-correct" : ""}" dir="ltr">
        ${buildTwoVoiceDictationSVG(ex)}
      </div>
      ${mixCtaHtml}
    `;
    restoreFocus();

    barsGrid.querySelector("[data-tv-open-mixer]")?.addEventListener("click", () => {
      openMixerModal();
    });

    const svg = barsGrid.querySelector("#twoVoicePanel svg");
    if (svg && !ex.entryResult) {
      svg.classList.add("entry-staff");
      svg.addEventListener("click", event => {
        const bandEl = event.target.closest("[data-tv-band]");
        if (!bandEl) return;
        const bandVoice = bandEl.dataset.tvBand;
        if (isTwoVoiceLocked(ex, bandVoice)) return;

        // Klick auf die inaktive (editierbare) Orientierungsstimme wechselt direkt die Stimme
        if (bandVoice !== ex.editor.activeId) {
          switchTwoVoiceActiveVoice(ex, bandVoice);
          return;
        }

        const yShift = Number(bandEl.dataset.tvYshift) || 0;
        const computeStaffStep = () => {
          const matrix = svg.getScreenCTM?.();
          if (!matrix) return null;
          const point = new window.DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
          const localY = point.y - yShift;
          return Math.round((localY - notationStepToY(0)) / (notationStepToY(1) - notationStepToY(0)));
        };

        const evEl = event.target.closest("[data-tv-event], [data-melody-event]");
        if (evEl) {
          const eventIdx = Number(evEl.dataset.tvEvent ?? evEl.dataset.melodyEvent);
          const bar = ex.editor.drafts[bandVoice]?.[ex.editor.bar] || [];
          const clicked = bar[eventIdx];
          if (ex.inputMode === "fixed") {
            const alreadySelected = ex.editor.views[bandVoice].selectedEventIndex === eventIdx;
            if (clicked?.kind === "empty" || alreadySelected) {
              const step = computeStaffStep();
              if (step != null) setTwoVoiceFixedSlotPitch(ex, step, eventIdx);
              else selectTwoVoiceEvent(ex, bandVoice, ex.editor.bar, eventIdx);
            } else {
              selectTwoVoiceEvent(ex, bandVoice, ex.editor.bar, eventIdx);
            }
          } else {
            selectTwoVoiceEvent(ex, bandVoice, ex.editor.bar, eventIdx);
          }
          return;
        }

        const step = computeStaffStep();
        if (step == null) return;
        if (ex.inputMode === "fixed") {
          setTwoVoiceFixedSlotPitch(ex, step);
        } else {
          appendTwoVoiceFreeNote(ex, step);
        }
      });
    }
  }

  const moduleTitleEl = document.getElementById("moduleTitleText");
  const targetBadgeEl = document.getElementById("targetBarBadge");
  const promptEl = document.getElementById("inputPromptText");
  const tonicRow = document.getElementById("tonicRefRow");
  const tonicBtn = document.getElementById("tonicRefBtn");
  const tonicLabel = document.getElementById("tonicRefLabel");
  const repeatBtn = document.getElementById("repeatToneBtn");

  if (moduleTitleEl) moduleTitleEl.textContent = twoVoiceDictationTitle();
  if (targetBadgeEl) {
    targetBadgeEl.textContent = `${ex.keyName} · ${ex.meterKey} · ${tf("Stufe {lvl}", "Level {lvl}", { lvl: ex.level })}`;
  }
  if (promptEl) {
    promptEl.textContent = ex.entryResult
      ? tr("Musterlösung:", "Solution:")
      : ex.requiredVoices.length === 1
        ? tf("{voice} eintragen:", "Enter {voice}:", { voice: getTwoVoiceName(ex.requiredVoices[0]) })
        : tf("{voice} bearbeiten:", "Edit {voice}:", { voice: getTwoVoiceName(ex.editor.activeId) });
  }
  if (tonicRow) tonicRow.classList.remove("hidden");
  if (tonicLabel) tonicLabel.textContent = tr("Grundton", "Tonic");
  if (tonicBtn) {
    tonicBtn.classList.remove("hidden");
    tonicBtn.title = tr("Grundton abspielen", "Play tonic reference");
  }
  if (repeatBtn) {
    const showSingleBar = ex.barCount > 1;
    repeatBtn.classList.toggle("hidden", !showSingleBar);
    if (showSingleBar) {
      const repeatLabel = repeatBtn.querySelector("span");
      if (repeatLabel) repeatLabel.textContent = tf("Takt {n}", "Bar {n}", { n: ex.editor.bar + 1 });
      repeatBtn.title = tf("Takt {n} anhören", "Replay bar {n}", { n: ex.editor.bar + 1 });
    }
  }

  if (!ex.isTutorialDemo) {
    renderTwoVoiceStage(ex);
  }
}

function renderTwoVoiceDictationControls({ ex = state.currentExercise, btnGrid = document.getElementById("degreeButtonsGrid") } = {}) {
  if (!ex || !ex.isTwoVoiceDictation || !btnGrid) return;
  resetExerciseButtonsGridClasses(btnGrid);
  btnGrid.classList.add("entry-grid", "melody-dict-grid", "tv-dict-grid", "dictation-grid");
  btnGrid.classList.toggle("is-fixed-grid", ex.inputMode === "fixed");
  const restoreFocus = rememberControlFocus(btnGrid, {
    fallback: ["[data-tv-slot-btn]", "[data-tv-bar-btn]", "[data-tv-voice-btn]"].map(s => `${s}[aria-pressed="true"]`).concat("[data-entry-check]")
  });
  btnGrid.innerHTML = "";

  const resolved = Boolean(ex.entryResult);
  const voiceId = ex.editor.activeId;
  const view = ex.editor.views[voiceId];
  const { bar: activeBarEvents, index: selectedIdx, event: selectedEvent } = getTwoVoiceSelectedEvent(ex, voiceId);
  const selectedIsNote = Boolean(selectedEvent && selectedEvent.kind === "note");
  const tieActive = Boolean(selectedIsNote && selectedEvent.tiedToNext);

  // ── Kopfzeile: Stimmenwechsel + Taktwahl (+ Hilfe: Aktive Stimme vor Abgabe / Vergleich nach Auflösung) ──
  const topRow = document.createElement("div");
  topRow.className = "tv-top-bar";

  if (!resolved) {
    // Stimmenwechsel-Gruppe
    const voiceGroup = document.createElement("div");
    voiceGroup.className = "tv-voice-switch";
    voiceGroup.setAttribute("role", "group");
    voiceGroup.setAttribute("aria-label", tr("Stimme wählen", "Select voice"));

    for (const id of ["upper", "lower"]) {
      const locked = isTwoVoiceLocked(ex, id);
      const voiceStatus = getTwoVoiceStatus(ex, id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-tool tv-voice-btn" + (locked ? " is-locked" : "") + getEntryStatusClass(voiceStatus);
      btn.dataset.tvVoiceBtn = id;
      btn.textContent = locked
        ? `${getTwoVoiceShortName(id)} (${tr("fest", "fixed")})`
        : getTwoVoiceShortName(id);
      btn.setAttribute("aria-pressed", String(!locked && voiceId === id));
      if (voiceStatus) btn.setAttribute("aria-label", formatEntryStatusLabel(getTwoVoiceShortName(id), voiceStatus));
      btn.disabled = locked;
      btn.addEventListener("click", () => switchTwoVoiceActiveVoice(ex, id));
      voiceGroup.appendChild(btn);
    }
    topRow.appendChild(voiceGroup);

    // Taktwahl (bei 2 Takten)
    if (ex.barCount > 1) {
      const barGroup = document.createElement("div");
      barGroup.className = "tv-bar-switch";
      barGroup.dir = "ltr";
      barGroup.setAttribute("role", "group");
      barGroup.setAttribute("aria-label", tr("Takt auswählen", "Select bar"));

      for (let b = 0; b < ex.barCount; b++) {
        const used = getRhythmBarTotalTicks(ex.editor.drafts[voiceId][b]);
        const full = used === ex.barTicks;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-tool tv-bar-btn" + (full ? " is-filled" : "") + getEntryStatusClass(getTwoVoiceBarStatus(ex, voiceId, b));
        btn.dataset.tvBarBtn = String(b);
        btn.textContent = tf("T.{n}", "B.{n}", { n: b + 1 });
        btn.setAttribute("aria-pressed", String(ex.editor.bar === b));
        btn.setAttribute("aria-label", nameWithVisibleText(btn.textContent, getTwoVoiceBarLabel(ex, voiceId, b)));
        btn.addEventListener("click", () => selectTwoVoiceBar(ex, b));
        barGroup.appendChild(btn);
      }
      topRow.appendChild(barGroup);
    }

    // Ausdrücklich markierte Hilfe: aktive Stimme allein anhören (schließt Ersttreffer aus)
    const helpBtn = document.createElement("button");
    helpBtn.type = "button";
    helpBtn.className = "btn-tool tv-help-btn" + (ex.usedVoiceHelp ? " is-used" : "");
    helpBtn.dataset.tvVoiceHelp = "1";
    helpBtn.textContent = tr("Hilfe: Stimme", "Help: Voice");
    helpBtn.title = tr("Spielt nur die aktive Stimme (zählt dann nicht als Ersttreffer)", "Plays only the active voice (disables first-try credit)");
    helpBtn.addEventListener("click", () => playTwoVoiceActiveVoiceHelp(ex));
    topRow.appendChild(helpBtn);
  } else {
    // Nach Auflösung: Vergleich Gesamtsatz / Oberstimme / Unterstimme (+ Taktwahl bei 2 Takten)
    const cmpGroup = document.createElement("div");
    cmpGroup.className = "tv-compare-group";
    cmpGroup.setAttribute("role", "group");
    cmpGroup.setAttribute("aria-label", tr("Satz und Einzelstimmen vergleichen", "Compare texture and single voices"));
    [
      { mode: "full",  label: tr("Satz", "Full") },
      { mode: "upper", label: tr("Oben", "Upper") },
      { mode: "lower", label: tr("Unten", "Lower") }
    ].forEach(item => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-tool tv-compare-btn";
      btn.dataset.tvCompare = item.mode;
      btn.textContent = item.label;
      btn.setAttribute("aria-pressed", String(ex.activePlaybackView === item.mode));
      btn.addEventListener("click", () => playTwoVoicePassage(ex, { mode: item.mode }));
      cmpGroup.appendChild(btn);
    });
    topRow.appendChild(cmpGroup);

    if (ex.barCount > 1) {
      const barGroup = document.createElement("div");
      barGroup.className = "tv-bar-switch";
      barGroup.dir = "ltr";
      for (let b = 0; b < ex.barCount; b++) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-tool tv-bar-btn";
        btn.dataset.tvBarBtn = String(b);
        btn.textContent = tf("T.{n}", "B.{n}", { n: b + 1 });
        btn.setAttribute("aria-pressed", String(ex.editor.bar === b));
        btn.addEventListener("click", () => selectTwoVoiceBar(ex, b));
        barGroup.appendChild(btn);
      }
      topRow.appendChild(barGroup);
    }
  }
  btnGrid.appendChild(topRow);

  // ── Bei freier Dauer (Stufen 4–5): Notenwert-Zeile wie in 2e5e0f2 (+ links, Werte, Punkt, Pause, Bindung) ──
  let valRow = null;
  if (ex.inputMode === "free") {
    valRow = document.createElement("div");
    valRow.className = "entry-controls melody-dict-values tv-dict-values";
    valRow.dir = "ltr";
    valRow.setAttribute("role", "group");
    valRow.setAttribute("aria-label", tr("Notenwerte, Pause und Haltebogen", "Note values, rest and tie"));

    const addValBtn = (key, iconSvg, label, action, { pressed = null, disabled = false } = {}) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-tool";
      btn.dataset.melodyVal = key;
      btn.innerHTML = iconSvg;
      btn.setAttribute("aria-label", label);
      btn.title = label;
      if (pressed !== null) btn.setAttribute("aria-pressed", String(Boolean(pressed)));
      btn.disabled = resolved || disabled;
      btn.addEventListener("click", action);
      valRow.appendChild(btn);
      return btn;
    };

    addValBtn("add-note", getMelodyDictAddIconSVG(), tr("Note einfügen", "Insert note"), () => appendTwoVoiceFreeNote(ex));
    addValBtn("half", getRhythmValueIconSVG("half"), tr("Halbe Note wählen", "Select half note"), () => selectTwoVoiceValue(ex, "half"), { pressed: view.selectedValue === "half" });
    addValBtn("quarter", getRhythmValueIconSVG("quarter"), tr("Viertelnote wählen", "Select quarter note"), () => selectTwoVoiceValue(ex, "quarter"), { pressed: view.selectedValue === "quarter" });
    addValBtn("eighth", getRhythmValueIconSVG("eighth"), tr("Achtelnote wählen", "Select eighth note"), () => selectTwoVoiceValue(ex, "eighth"), { pressed: view.selectedValue === "eighth" });
    addValBtn("dot", getRhythmModIconSVG("dot"), tr("Punktierung umschalten", "Toggle dotted value"), () => toggleTwoVoiceDot(ex), { pressed: view.dottedMode });
    addValBtn("rest", getRhythmModIconSVG("rest"), tr("Pause einfügen", "Insert rest"), () => appendTwoVoiceFreeRest(ex));
    addValBtn("tie", getRhythmModIconSVG("tie"), tr("Haltebogen an markierter Note", "Tie selected note"), () => toggleTwoVoiceTie(ex), { pressed: tieActive, disabled: !selectedIsNote });
    btnGrid.appendChild(valRow);
  }

  // ── Tonhöhe, Vorzeichen, Undo, Löschen ──
  const pitchRow = document.createElement("div");
  pitchRow.className = "entry-controls melody-dict-pitch tv-dict-pitch";
  pitchRow.dir = "ltr";
  pitchRow.setAttribute("role", "group");
  pitchRow.setAttribute("aria-label", tr("Tonhöhe, Vorzeichen und Korrektur", "Pitch, accidentals and edit"));

  const addPitchBtn = (key, iconSvg, label, action, { pressed = null, disabled = false } = {}) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-tool";
    btn.dataset.melodyPitch = key;
    btn.innerHTML = iconSvg;
    btn.setAttribute("aria-label", label);
    btn.title = label;
    if (pressed !== null) btn.setAttribute("aria-pressed", String(Boolean(pressed)));
    btn.disabled = resolved || disabled;
    btn.addEventListener("click", action);
    pitchRow.appendChild(btn);
    return btn;
  };

  const canDelete = ex.inputMode === "fixed"
    ? Boolean(selectedEvent && selectedEvent.kind !== "empty")
    : activeBarEvents.length > 0;
  const canUndo = (ex.editor.history[voiceId]?.length || 0) > 0;

  addPitchBtn("down", getLauscherIconSVG("entry-down", { size: 22 }), tr("Tonhöhe tiefer", "Pitch down"), () => nudgeTwoVoicePitch(ex, -1));
  addPitchBtn("up", getLauscherIconSVG("entry-up", { size: 22 }), tr("Tonhöhe höher", "Pitch up"), () => nudgeTwoVoicePitch(ex, 1));
  addPitchBtn("sharp", getLauscherIconSVG("entry-sharp", { size: 22 }), tr("Kreuz", "Sharp"), () => toggleTwoVoiceAccidental(ex, 1), { pressed: selectedIsNote && selectedEvent.sign === 1, disabled: !selectedIsNote });
  addPitchBtn("flat", getLauscherIconSVG("entry-flat", { size: 22 }), tr("Be", "Flat"), () => toggleTwoVoiceAccidental(ex, -1), { pressed: selectedIsNote && selectedEvent.sign === -1, disabled: !selectedIsNote });
  addPitchBtn("natural", getLauscherIconSVG("entry-natural", { size: 22 }), tr("Auflösungszeichen", "Natural"), () => toggleTwoVoiceAccidental(ex, "nat"), { pressed: selectedIsNote && selectedEvent.sign === "nat", disabled: !selectedIsNote });
  addPitchBtn("undo", getRhythmModIconSVG("undo"), tr("Rückgängig", "Undo"), () => undoTwoVoiceEdit(ex), { disabled: !canUndo });
  addPitchBtn("delete", getRhythmModIconSVG("delete"), tr("Markiertes Element löschen", "Delete selected item"), () => deleteTwoVoiceEvent(ex), { disabled: !canDelete });
  btnGrid.appendChild(pitchRow);

  // ── Footer: Positionen (festes Raster) oder Fehler-Sprung / Status + Prüfen/Weiter ──
  const footer = document.createElement("div");
  footer.className = "entry-footer tv-dict-footer";

  if (!resolved && ex.inputMode === "fixed") {
    const slots = document.createElement("div");
    slots.className = "entry-slots";
    slots.dir = "ltr";
    slots.setAttribute("role", "group");
    slots.setAttribute("aria-label", tr("Position im Takt wählen", "Select position in bar"));
    activeBarEvents.forEach((ev, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-tool" + (ev.kind === "note" ? " is-filled" : "");
      btn.dataset.tvSlotBtn = String(idx);
      btn.textContent = String(idx + 1);
      btn.setAttribute("aria-pressed", String(selectedIdx === idx));
      btn.setAttribute("aria-label", tf("Position {n}", "Position {n}", { n: idx + 1 }));
      btn.addEventListener("click", () => selectTwoVoiceEvent(ex, voiceId, ex.editor.bar, idx));
      slots.appendChild(btn);
    });
    footer.appendChild(slots);
  } else if (!resolved && ex.errorItems.length > 0) {
    const errChip = document.createElement("button");
    errChip.type = "button";
    errChip.className = "btn-tool tv-error-jump-btn";
    errChip.dataset.tvErrorJump = "1";
    const errIdx = ex.errorItems.findIndex(it => it.voiceId === voiceId && it.barIdx === ex.editor.bar);
    const nextErr = ex.errorItems[(errIdx + 1) % ex.errorItems.length];
    errChip.textContent = ex.errorItems.length > 1
      ? tf("Nächster Fehler ({n})", "Next error ({n})", { n: ex.errorItems.length })
      : tr("Zum Fehler", "Jump to error");
    errChip.addEventListener("click", () => jumpToTwoVoiceIssue(ex, nextErr.voiceId, nextErr.barIdx));
    footer.appendChild(errChip);
  } else {
    const hint = document.createElement("span");
    hint.className = "entry-feedback";
    hint.textContent = resolved
      ? (ex.entryResult === "skip" ? tr("Musterlösung angezeigt", "Solution shown") : tr("Richtig notiert!", "Correctly notated!"))
      : `${getTwoVoiceName(voiceId)} · ${getRhythmBarTotalTicks(activeBarEvents) / 12}/${ex.barTicks / 12}`;
    footer.appendChild(hint);
  }

  const check = document.createElement("button");
  check.type = "button";
  check.className = "btn-primary-action";
  check.dataset.entryCheck = "1";
  check.textContent = resolved ? tr("Weiter", "Next") : tr("Prüfen", "Check");
  check.addEventListener("click", () => {
    if (resolved) advanceTwoVoiceDictation(ex);
    else finishTwoVoiceDictation(ex, false);
  });
  footer.appendChild(check);
  btnGrid.appendChild(footer);

  // Tastaturbedienung
  if (!resolved) {
    const onKeyDown = createEntryKeyHandler({
      step: (dir, target) => {
        moveTwoVoiceSelection(ex, dir);
        const follow = target?.dataset?.tvSlotBtn != null ? "data-tv-slot-btn" : target?.dataset?.tvBarBtn != null ? "data-tv-bar-btn" : "";
        if (follow) btnGrid.querySelector(`[${follow}][aria-pressed="true"]`)?.focus({ preventScroll: true });
      },
      nudge: dir => nudgeTwoVoicePitch(ex, dir),
      remove: () => deleteTwoVoiceEvent(ex),
      undo: () => undoTwoVoiceEdit(ex),
      extra: key => {
        if (key !== "v" || ex.requiredVoices.length < 2) return false;
        switchTwoVoiceActiveVoice(ex, voiceId === "upper" ? "lower" : "upper");
        return true;
      }
    });
    [topRow, valRow, pitchRow, footer].forEach(row => row?.addEventListener("keydown", onKeyDown));
  }
  restoreFocus();
}

function refreshTwoVoiceDictationLabels(ex) {
  if (!ex || !ex.isTwoVoiceDictation) return;
  ex.keyName = notationKeyLabel(ex.keySignatureId, ex.tonality === "minor");
  syncTwoVoiceUI(ex);
}

// =====================================================================
// Tutorial-Demo & Modus-Registrierung
// =====================================================================

function twoVoiceDictationDemo(base = {}) {
  const demo = createTwoVoiceDictationExercise({
    level: 1,
    template: TWO_VOICE_TEMPLATES[0],
    keyCode: "C",
    isTutorialDemo: true
  });
  return { ...base, ...demo };
}

registerExerciseMode(TWO_VOICE_MODE_ID, {
  generate: generateTwoVoiceDictationExercise,
  play: ({ ex }) => {
    playTwoVoicePassage(ex, { mode: "full" });
  },
  syncHeader: syncNotationExerciseHeader,
  render: renderTwoVoiceDictationView,
  renderAnswer: renderTwoVoiceDictationControls,
  levelLabel: twoVoiceDictationLevelLabel,
  refreshLabels: refreshTwoVoiceDictationLabels,
  streakScope: (mode, settings) => `${mode}:${clampTwoVoiceLevel(settings.notationDifficulty)}`,
  tutorialGroup: TWO_VOICE_MODE_ID,
  tutorialMeta: () => ({ title: twoVoiceDictationTitle(), intro: twoVoiceDictationHint(), listen: twoVoiceDictationTitle(), answerPrompt: twoVoiceDictationHint }),
  tutorialRecipe: {
    groupId: TWO_VOICE_MODE_ID,
    title: twoVoiceDictationTitle,
    get lens() {
      return {
        ...((typeof TUTORIAL_RECIPES !== "undefined" && TUTORIAL_RECIPES.melody?.lens) || {}),
        ideaTitle: () => tr("Zwei Stimmen im selben Takt notieren", "Notate two voices on one timeline"),
        ideaText: twoVoiceDictationHint,
        ideaMascotNote: () => tr(
          "Die aktive Stimme steht groß im Fokus, die zweite bleibt darunter als zeitgleiche Orientierung.",
          "The active voice is shown large while the second stays aligned as a reference."
        ),
        ideaSvg: () => {
          const sample = twoVoiceDictationDemo();
          sample.entryResult = "correct";
          return buildTwoVoiceDictationSVG(sample);
        },
        trickTitle: () => tr("So arbeitest du Stimme für Stimme", "How to work voice by voice"),
        tricks: () => [
          tr(
            "In Stufe 1–2 ist eine Stimme vorgegeben. Ab Stufe 3 wechselst du direkt zwischen Oben und Unten – jeder Entwurf und jedes Rückgängig bleibt getrennt.",
            "In levels 1–2 one voice is given. From level 3 you switch directly between upper and lower — each draft and undo history stays separate."
          ),
          tr(
            "„Hilfe: Stimme“ spielt die aktive Stimme allein (ohne Ersttreffer). Nach der Lösung kannst du Satz, Ober- und Unterstimme direkt vergleichen.",
            "“Help: Voice” plays the active voice alone (without first-try credit). After solving you can compare full texture, upper and lower voice."
          )
        ],
        startCta: () => tr("Gemeinsam üben", "Practice together")
      };
    },
    buildCuratedExample: twoVoiceDictationDemo,
    guided: {
      mode: "entry",
      listenTitle: () => tr("Zweistimmigen Takt anhören", "Listen to the two-voice bar"),
      listenText: () => tr(
        "Die Unterstimme ist sichtbar. Achte beim Hören auf die Bewegung der Oberstimme.",
        "The lower voice is visible. Listen closely to the movement of the upper voice."
      ),
      actTitle: () => tr("Oberstimme eintragen", "Notate the upper voice"),
      actText: () => tr(
        "Tippe die vier Viertel der Oberstimme (e'–f'–d'–c') in das aktive obere System und drücke „Prüfen“.",
        "Tap the four quarter notes of the upper voice (E4–F4–D4–C4) on the active upper staff and press “Check”."
      ),
      doneTitle: () => tr("Richtig notiert!", "Correctly notated!"),
      doneText: () => "E4 – F4 – D4 – C4",
      playConfirmation: ex => playTwoVoicePassage(ex, { mode: "full" })
    },
    scaffold: {
      anchorText: () => tr("Erst die aktive Stimme verfolgen, dann Note für Note setzen.", "Follow the active voice first, then place note by note."),
      tipText: () => tr("Nutze bei Bedarf „Grundton“ oder „Hilfe: Stimme“.", "Use “Tonic” or “Help: Voice” if needed."),
      ahaText: () => tr("Richtig! Vergleiche jetzt Satz, Ober- und Unterstimme.", "Correct! Now compare full texture, upper and lower voice.")
    }
  }
});
