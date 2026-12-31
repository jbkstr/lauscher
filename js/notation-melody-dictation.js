/**
 * Lauscher • Freies Melodiediktat (Tonhöhe + Dauer gemeinsam, Dur & harmonisch Moll, C1d-2 & C1d-3).
 * Verbindet die freie taktweise Dauereingabe im 12er-Tick-Raster (C1d-1) mit der Noteneingabe
 * und Takt-Vorzeichenregel aus C1c (resolveMelodyEntryNotes) sowie der Leistungskurs-Ausbaustufe
 * (einleitende Kadenz, Ambitus über eine Oktave und selbst einzutragende Generalvorzeichen).
 */
"use strict";

const MELODY_DICT_MODE_ID = "notation-melody-dictation";
const MELODY_DICT_MAX_LEVEL = 6;
const MELODY_DICT_SELF_KEY_POOL = Object.freeze(["none", "G", "D", "A", "F", "Bb", "Eb"]);
const MELODY_DICT_KEY_SIG_ORDER = Object.freeze([
  "Gb", "Db", "Ab", "Eb", "Bb", "F", "none", "G", "D", "A", "E", "B", "F#"
]);

const MELODY_DICT_BASE_TICKS = Object.freeze({
  half: 24,
  quarter: 12,
  eighth: 6
});

const MELODY_DICT_METERS = Object.freeze({
  "3/4": Object.freeze({ meterKey: "3/4", beatsPerBar: 3, ticksPerBeat: 12, barTicks: 36 }),
  "4/4": Object.freeze({ meterKey: "4/4", beatsPerBar: 4, ticksPerBeat: 12, barTicks: 48 }),
  "6/8": Object.freeze({ meterKey: "6/8", beatsPerBar: 2, ticksPerBeat: 18, barTicks: 36 })
});

const MELODY_DICT_LEVEL_CONFIGS = Object.freeze({
  1: Object.freeze({
    barCount: 2,
    meters: Object.freeze(["4/4"]),
    minor: false,
    patternsByMeter: Object.freeze({
      "4/4": Object.freeze([
        Object.freeze({ id: "md1_44_qqh",   tokens: Object.freeze(["q", "q", "h"]) }),
        Object.freeze({ id: "md1_44_hqq",   tokens: Object.freeze(["h", "q", "q"]) }),
        Object.freeze({ id: "md1_44_qeeh",  tokens: Object.freeze(["q", "e", "e", "h"]) }),
        Object.freeze({ id: "md1_44_heeq",  tokens: Object.freeze(["h", "e", "e", "q"]) }),
        Object.freeze({ id: "md1_44_qqqq",  tokens: Object.freeze(["q", "q", "q", "q"]) }),
        Object.freeze({ id: "md1_44_eeqh",  tokens: Object.freeze(["e", "e", "q", "h"]) })
      ])
    }),
    endingByMeter: Object.freeze({
      "4/4": Object.freeze([
        Object.freeze({ id: "md1_44_end_qqh", tokens: Object.freeze(["q", "q", "h"]) }),
        Object.freeze({ id: "md1_44_end_hh",  tokens: Object.freeze(["h", "h"]) }),
        Object.freeze({ id: "md1_44_end_eeqh", tokens: Object.freeze(["e", "e", "q", "h"]) })
      ])
    })
  }),
  2: Object.freeze({
    barCount: 2,
    meters: Object.freeze(["3/4"]),
    minor: false,
    patternsByMeter: Object.freeze({
      "3/4": Object.freeze([
        Object.freeze({ id: "md2_34_hq",    tokens: Object.freeze(["h", "q"]) }),
        Object.freeze({ id: "md2_34_qh",    tokens: Object.freeze(["q", "h"]) }),
        Object.freeze({ id: "md2_34_dqeq",  tokens: Object.freeze(["dq", "e", "q"]) }),
        Object.freeze({ id: "md2_34_qqq",   tokens: Object.freeze(["q", "q", "q"]) }),
        Object.freeze({ id: "md2_34_qeeq",  tokens: Object.freeze(["q", "e", "e", "q"]) })
      ])
    }),
    endingByMeter: Object.freeze({
      "3/4": Object.freeze([
        Object.freeze({ id: "md2_34_end_dh",   tokens: Object.freeze(["dh"]) }),
        Object.freeze({ id: "md2_34_end_qh",   tokens: Object.freeze(["q", "h"]) }),
        Object.freeze({ id: "md2_34_end_dqeq", tokens: Object.freeze(["dq", "e", "q"]) })
      ])
    })
  }),
  3: Object.freeze({
    barCount: 4,
    meters: Object.freeze(["4/4"]),
    minor: false,
    patternsByMeter: Object.freeze({
      "4/4": Object.freeze([
        Object.freeze({ id: "md3_44_dqeh",   tokens: Object.freeze(["dq", "e", "h"]) }),
        Object.freeze({ id: "md3_44_qeeqq",  tokens: Object.freeze(["q", "e", "e", "q", "q"]) }),
        Object.freeze({ id: "md3_44_hqq",    tokens: Object.freeze(["h", "q", "q"]) }),
        Object.freeze({ id: "md3_44_qrqeeq", tokens: Object.freeze(["q", "rq", "e", "e", "q"]) }),
        Object.freeze({ id: "md3_44_dqeqrq", tokens: Object.freeze(["dq", "e", "q", "rq"]) }),
        Object.freeze({ id: "md3_44_qe_eh",  tokens: Object.freeze(["q", "e~", "e", "h"]) }),
        Object.freeze({ id: "md3_44_qeeqre", tokens: Object.freeze(["q", "e", "e", "q", "re", "e"]) })
      ])
    }),
    endingByMeter: Object.freeze({
      "4/4": Object.freeze([
        Object.freeze({ id: "md3_44_end_qqh",  tokens: Object.freeze(["q", "q", "h"]) }),
        Object.freeze({ id: "md3_44_end_dqeh", tokens: Object.freeze(["dq", "e", "h"]) }),
        Object.freeze({ id: "md3_44_end_hh",   tokens: Object.freeze(["h", "h"]) })
      ])
    })
  }),
  4: Object.freeze({
    barCount: 4,
    meters: Object.freeze(["6/8"]),
    minor: false,
    patternsByMeter: Object.freeze({
      "6/8": Object.freeze([
        Object.freeze({ id: "md4_68_dqdq",   tokens: Object.freeze(["dq", "dq"]) }),
        Object.freeze({ id: "md4_68_eeedq",  tokens: Object.freeze(["e", "e", "e", "dq"]) }),
        Object.freeze({ id: "md4_68_dqqe",   tokens: Object.freeze(["dq", "q", "e"]) }),
        Object.freeze({ id: "md4_68_qedq",   tokens: Object.freeze(["q", "e", "dq"]) }),
        Object.freeze({ id: "md4_68_qeeee",  tokens: Object.freeze(["q", "e", "e", "e", "e"]) }),
        Object.freeze({ id: "md4_68_qredq",  tokens: Object.freeze(["q", "re", "dq"]) }),
        Object.freeze({ id: "md4_68_dqqre",  tokens: Object.freeze(["dq", "q", "re"]) })
      ])
    }),
    endingByMeter: Object.freeze({
      "6/8": Object.freeze([
        Object.freeze({ id: "md4_68_end_dqdq",  tokens: Object.freeze(["dq", "dq"]) }),
        Object.freeze({ id: "md4_68_end_qedq",  tokens: Object.freeze(["q", "e", "dq"]) }),
        Object.freeze({ id: "md4_68_end_eeedq", tokens: Object.freeze(["e", "e", "e", "dq"]) })
      ])
    })
  }),
  5: Object.freeze({
    barCount: 4,
    meters: Object.freeze(["4/4", "3/4", "6/8"]),
    minor: true,
    crossBarTieChance: 0.45,
    patternsByMeter: Object.freeze({
      "4/4": Object.freeze([
        Object.freeze({ id: "md5_44_dqeh",   tokens: Object.freeze(["dq", "e", "h"]) }),
        Object.freeze({ id: "md5_44_qeeqq",  tokens: Object.freeze(["q", "e", "e", "q", "q"]) }),
        Object.freeze({ id: "md5_44_hqq",    tokens: Object.freeze(["h", "q", "q"]) }),
        Object.freeze({ id: "md5_44_qrqqq",  tokens: Object.freeze(["q", "rq", "q", "q"]) }),
        Object.freeze({ id: "md5_44_qe_eh",  tokens: Object.freeze(["q", "e~", "e", "h"]) })
      ]),
      "3/4": Object.freeze([
        Object.freeze({ id: "md5_34_hq",     tokens: Object.freeze(["h", "q"]) }),
        Object.freeze({ id: "md5_34_dqeq",   tokens: Object.freeze(["dq", "e", "q"]) }),
        Object.freeze({ id: "md5_34_qqq",    tokens: Object.freeze(["q", "q", "q"]) }),
        Object.freeze({ id: "md5_34_qeeq",   tokens: Object.freeze(["q", "e", "e", "q"]) })
      ]),
      "6/8": Object.freeze([
        Object.freeze({ id: "md5_68_eeedq",  tokens: Object.freeze(["e", "e", "e", "dq"]) }),
        Object.freeze({ id: "md5_68_qedq",   tokens: Object.freeze(["q", "e", "dq"]) }),
        Object.freeze({ id: "md5_68_dqqe",   tokens: Object.freeze(["dq", "q", "e"]) }),
        Object.freeze({ id: "md5_68_dqdq",   tokens: Object.freeze(["dq", "dq"]) })
      ])
    }),
    endingByMeter: Object.freeze({
      "4/4": Object.freeze([
        Object.freeze({ id: "md5_44_end_qqh",  tokens: Object.freeze(["q", "q", "h"]) }),
        Object.freeze({ id: "md5_44_end_dqeh", tokens: Object.freeze(["dq", "e", "h"]) })
      ]),
      "3/4": Object.freeze([
        Object.freeze({ id: "md5_34_end_qh",   tokens: Object.freeze(["q", "h"]) }),
        Object.freeze({ id: "md5_34_end_dqeq", tokens: Object.freeze(["dq", "e", "q"]) })
      ]),
      "6/8": Object.freeze([
        Object.freeze({ id: "md5_68_end_qedq",  tokens: Object.freeze(["q", "e", "dq"]) }),
        Object.freeze({ id: "md5_68_end_eeedq", tokens: Object.freeze(["e", "e", "e", "dq"]) })
      ])
    })
  }),
  6: Object.freeze({
    barCount: 4,
    meters: Object.freeze(["4/4"]),
    minor: false,
    tonalityMode: "mixed",
    wide: true,
    hasIntroCadence: true,
    selfKeySignature: true,
    defaultKeyPool: MELODY_DICT_SELF_KEY_POOL,
    patternsByMeter: Object.freeze({
      "4/4": Object.freeze([
        Object.freeze({ id: "md6_44_dqeh",    tokens: Object.freeze(["dq", "e", "h"]) }),
        Object.freeze({ id: "md6_44_qeeqq",   tokens: Object.freeze(["q", "e", "e", "q", "q"]) }),
        Object.freeze({ id: "md6_44_hqq",     tokens: Object.freeze(["h", "q", "q"]) }),
        Object.freeze({ id: "md6_44_dqeqee",  tokens: Object.freeze(["dq", "e", "q", "e", "e"]) }),
        Object.freeze({ id: "md6_44_qe_eh",   tokens: Object.freeze(["q", "e~", "e", "h"]) }),
        Object.freeze({ id: "md6_44_qrqeeq",  tokens: Object.freeze(["q", "rq", "e", "e", "q"]) }),
        Object.freeze({ id: "md6_44_eeqh",    tokens: Object.freeze(["e", "e", "q", "h"]) }),
        Object.freeze({ id: "md6_44_qeeqre",  tokens: Object.freeze(["q", "e", "e", "q", "re", "e"]) })
      ])
    }),
    endingByMeter: Object.freeze({
      "4/4": Object.freeze([
        Object.freeze({ id: "md6_44_end_qqh",  tokens: Object.freeze(["q", "q", "h"]) }),
        Object.freeze({ id: "md6_44_end_dqeh", tokens: Object.freeze(["dq", "e", "h"]) }),
        Object.freeze({ id: "md6_44_end_eeqh", tokens: Object.freeze(["e", "e", "q", "h"]) })
      ])
    })
  })
});

function melodyDictationTitle() {
  return tr("Melodiediktat (frei)", "Free melody dictation");
}

function melodyDictationPrompt() {
  return tr("Höre die Melodie und notiere Tonhöhe und Rhythmus Takt für Takt.", "Listen and notate pitch and rhythm bar by bar.");
}

function melodyDictationHint() {
  return tr(
    "Wähle den Notenwert und tippe die Tonhöhe ins Notensystem – frei je Takt, mit Pausen, Punktierung, Haltebögen und Vorzeichen.",
    "Pick a note value and tap the pitch on the staff — bar by bar, with rests, dots, ties and accidentals."
  );
}

function isMelodyDictationMinorLevel(level) {
  return Number(level) === 5;
}

function melodyDictationLevelLabel(level) {
  switch (Number(level)) {
    case 1: return tr("Dur · 2 Takte · 4/4", "Major · 2 bars · 4/4");
    case 2: return tr("Dur · 2 Takte · 3/4", "Major · 2 bars · 3/4");
    case 3: return tr("Dur · 4 Takte · 4/4", "Major · 4 bars · 4/4");
    case 4: return tr("Dur · 4 Takte · 6/8", "Major · 4 bars · 6/8");
    case 5: return tr("Harmonisch Moll · 4 Takte", "Harmonic minor · 4 bars");
    case 6: return tr("Leistungskurs · 4 Takte", "Advanced · 4 bars");
    default: return tr("Dur · 2 Takte · 4/4", "Major · 2 bars · 4/4");
  }
}

function melodyDictationLevelSub(level) {
  switch (Number(level)) {
    case 1: return tr("Halbe, Viertel & Achtel in Dur", "Half, quarter & eighth notes in major");
    case 2: return tr("Dreiertakt mit Punktierungen", "Triple meter with dotted values");
    case 3: return tr("Vier Takte mit Pausen, Punktierung & Bindung", "Four bars with rests, dots & ties");
    case 4: return tr("Zusammengesetzter 6/8-Takt in Dur", "Compound 6/8 meter in major");
    case 5: return tr("4/4, 3/4 & 6/8 mit erhöhtem Leitton & Haltebögen", "4/4, 3/4 & 6/8 with raised leading tone & ties");
    case 6: return tr("Dur & harmonisch Moll · Kadenz & eigene Vorzeichen", "Major & harmonic minor · cadence & own key signature");
    default: return "";
  }
}

function getMelodyDictDraftKeySignatureId(ex) {
  if (!ex) return "none";
  return normalizeNotationKeySigId(ex.selfKeySignature ? (ex.draftKeySignatureId || "none") : (ex.keySignatureId || "none"));
}

function stepMelodyDictKeySignature(sigId, delta) {
  const safe = normalizeNotationKeySigId(sigId || "none");
  const idx = MELODY_DICT_KEY_SIG_ORDER.indexOf(safe);
  const baseIdx = idx >= 0 ? idx : MELODY_DICT_KEY_SIG_ORDER.indexOf("none");
  const nextIdx = Math.max(0, Math.min(MELODY_DICT_KEY_SIG_ORDER.length - 1, baseIdx + (Number(delta) || 0)));
  return MELODY_DICT_KEY_SIG_ORDER[nextIdx];
}

function formatMelodyDictKeySigStatus(sigId) {
  const def = getKeySignatureDef(sigId || "none");
  if (def.type === "none" || def.count === 0) return tr("Keine Vorzeichen", "No key signature");
  if (def.type === "sharp") {
    return def.count === 1 ? tr("1 Kreuz", "1 sharp") : tf("{n} Kreuze", "{n} sharps", { n: def.count });
  }
  return def.count === 1 ? tr("1 Be", "1 flat") : tf("{n} Be", "{n} flats", { n: def.count });
}

function formatMelodyDictKeySigShortBadge(sigId) {
  const def = getKeySignatureDef(sigId || "none");
  if (def.type === "none" || def.count === 0) return "0";
  return `${def.count} ${def.type === "sharp" ? "♯" : "♭"}`;
}

function buildMelodyDictationIntroCadence(rootMidi, minor = false) {
  const tonicPc = ((Number(rootMidi) % 12) + 12) % 12;
  // Mittlere Klavierlage (G3–F♯4), damit die Kadenz warm klingt und die Melodie-Oktave frei lässt
  const cadenceRootMidi = 55 + ((tonicPc - (55 % 12) + 12) % 12);
  const degreeKeys = minor ? ["i", "iv", "V", "i"] : ["I", "IV", "V", "I"];
  return degreeKeys.map(degKey => {
    const def = typeof getLocalizedDegreeDef === "function"
      ? getLocalizedDegreeDef(degKey)
      : HARMONIC_DATA.degrees[degKey];
    const built = buildChordNotes(cadenceRootMidi, def);
    return {
      key: degKey,
      symbol: def.roman || degKey,
      label: def.label || degKey,
      notes: built.chordNotes,
      bass: built.bassNote
    };
  });
}

function melodyDictationNeedsDoubleSharp(ex) {
  return Boolean(ex && ex.tonality === "minor" && ["B", "F#"].includes(ex.keySignatureId));
}

function cloneMelodyDictBar(events) {
  return Array.from(events || [], ev => ({
    kind: ev.kind === "rest" ? "rest" : "note",
    base: ev.base,
    dotted: Boolean(ev.dotted),
    ticks: Number(ev.ticks) || 0,
    tiedToNext: ev.kind === "note" && Boolean(ev.tiedToNext),
    staffStep: ev.kind === "note" && ev.staffStep != null ? Number(ev.staffStep) : null,
    sign: ev.kind === "note" ? (ev.sign ?? 0) : 0,
    accidental: ev.accidental != null ? Number(ev.accidental) : null
  }));
}

function cloneMelodyDictBars(bars) {
  return Array.from(bars || [], cloneMelodyDictBar);
}

// =====================================================================
// Takt-Vorzeichenregel (auf Basis von C1c) & Reine Bewertungsfunktion
// =====================================================================

/**
 * Löst alle Noten eines Takts mit der taktgebundenen Vorzeichenregel (Oktave + Taktstrich) auf.
 * Im draftMode werden die vom Nutzer gesetzten Zeichen (`ev.sign`) angewendet;
 * im Zielmodus (`draftMode = false`) werden objektiv nötige Vorzeichen aus `ev.accidental` bestimmt.
 */
function resolveMelodyDictationBar(sig, barEvents, { clefId = "treble", draftMode = true, incomingTie = null } = {}) {
  const alterations = new Map();
  let activeIncomingTie = incomingTie && Number.isFinite(incomingTie.staffStep) ? incomingTie : null;
  return Array.from(barEvents || []).map((ev, idx) => {
    if (ev.kind === "rest") {
      activeIncomingTie = null;
      return { ...ev, note: null, redundantAccidental: false, tiedFromPrevBar: false };
    }
    const step = Number(ev.staffStep);
    const baseNote = getNotationNoteFromStaffStep(clefId, step, 0, sig);
    const prior = alterations.has(step) ? alterations.get(step) : baseNote.keySigAccidental;
    const matchesIncoming = Boolean(activeIncomingTie && step === activeIncomingTie.staffStep);
    let acc;
    let shown;
    let redundantAccidental = false;
    let keepUnalteredAfterTie = false;
    if (draftMode) {
      const s = ev.sign ?? 0;
      if (matchesIncoming) {
        if (s === 0) {
          // Über den Taktstrich gebundene Note übernimmt das Vorzeichen aus dem Vortakt,
          // ohne dass ein neues Versetzungszeichen für spätere ungebundene Noten im Takt gilt.
          acc = activeIncomingTie.accidental;
          shown = 0;
          keepUnalteredAfterTie = !alterations.has(step);
        } else {
          acc = s === "nat" ? 0 : s === "double-sharp" ? 2 : s;
          shown = s;
          if (acc === activeIncomingTie.accidental) redundantAccidental = true;
        }
      } else {
        acc = s === "nat" ? 0 : s === "double-sharp" ? 2 : (s || prior);
        shown = s;
        // Warnvorzeichen: Zeichen wurde explizit gesetzt, obwohl der Ton schon diesen Wert hatte.
        if (s !== 0 && acc === prior) redundantAccidental = true;
      }
    } else {
      if (matchesIncoming) {
        acc = ev.accidental != null ? Number(ev.accidental) : activeIncomingTie.accidental;
        if (acc === activeIncomingTie.accidental) {
          shown = 0;
          keepUnalteredAfterTie = !alterations.has(step);
        } else {
          shown = acc === prior ? 0 : acc === 2 ? "double-sharp" : (acc || "nat");
        }
      } else {
        acc = ev.accidental != null ? Number(ev.accidental) : prior;
        shown = acc === prior ? 0 : acc === 2 ? "double-sharp" : (acc || "nat");
      }
    }
    if (!keepUnalteredAfterTie) alterations.set(step, acc);
    const note = getNotationNoteFromStaffStep(clefId, step, acc, sig, shown);
    const tiedFromPrevBar = Boolean(idx === 0 && matchesIncoming && note.midi === activeIncomingTie.midi);
    // Geerbtes Taktstrich-Vorzeichen gilt weiter, solange die Bindungskette ungebrochen anhält
    if (!(matchesIncoming && ev.tiedToNext && note.midi === activeIncomingTie.midi)) {
      activeIncomingTie = null;
    }
    return { ...ev, note, redundantAccidental, tiedFromPrevBar };
  });
}

function resolveMelodyDictationBars(sig, bars, options = {}) {
  const out = [];
  let incomingTie = null;
  for (const bar of Array.from(bars || [])) {
    const resolved = resolveMelodyDictationBar(sig, bar, { ...options, incomingTie });
    out.push(resolved);
    const last = resolved[resolved.length - 1];
    if (last?.kind === "note" && last.note && last.tiedToNext) {
      incomingTie = {
        staffStep: last.note.staffStep,
        accidental: last.note.accidental,
        midi: last.note.midi
      };
    } else {
      incomingTie = null;
    }
  }
  return out;
}

/**
 * Wandelt mehrere aufgelöste Melodietakte in durchgehende klangliche Zeitspannen [start, end)
 * über alle Takte um. Haltebögen am Taktende verbinden sich bei gleicher Tonhöhe nahtlos
 * mit der ersten Note des Folgetakts.
 */
function melodyBarsToSoundSpans(resolvedBars, barTicks) {
  const spans = [];
  let tiedFromPrev = false;
  const list = Array.from(resolvedBars || []);
  for (let b = 0; b < list.length; b++) {
    const barStart = b * barTicks;
    let cursor = barStart;
    const events = Array.from(list[b] || []);
    for (const ev of events) {
      const dur = Number(ev?.ticks) || 0;
      if (ev?.kind === "note" && ev.note) {
        const prev = spans[spans.length - 1];
        if (tiedFromPrev && prev && prev.end === cursor && prev.midi === ev.note.midi && prev.staffStep === ev.note.staffStep) {
          prev.end += dur;
          if (ev.redundantAccidental) prev.redundantAccidental = true;
        } else {
          spans.push({
            start: cursor,
            end: cursor + dur,
            midi: ev.note.midi,
            staffStep: ev.note.staffStep,
            accidental: ev.note.accidental,
            shownAccidental: ev.note.shownAccidental,
            noteName: ev.note.noteName,
            displayName: ev.note.displayName,
            redundantAccidental: Boolean(ev.redundantAccidental)
          });
        }
        tiedFromPrev = Boolean(ev.tiedToNext);
      } else {
        tiedFromPrev = false;
      }
      cursor += dur;
    }
    if (cursor !== barStart + barTicks) tiedFromPrev = false;
  }
  return { spans, totalTicks: list.length * barTicks };
}

/** Schneidet taktenübergreifende Melodiespannen auf das Fenster eines einzelnen Takts zu. */
function sliceMelodySpansForBar(allSpans, barIdx, barTicks) {
  const bStart = barIdx * barTicks;
  const bEnd = bStart + barTicks;
  const segs = [];
  for (const sp of Array.from(allSpans || [])) {
    if (sp.end <= bStart || sp.start >= bEnd) continue;
    segs.push({
      ...sp,
      start: Math.max(0, sp.start - bStart),
      end: Math.min(barTicks, sp.end - bStart),
      tiedIn: sp.start < bStart,
      tiedOut: sp.end > bEnd
    });
  }
  return segs;
}

/**
 * Wandelt einen aufgelösten Melodietakt in klangliche Zeitspannen [start, end) mit Tonhöhe um.
 * Haltebögen verlängern die vorherige Note ohne neuen Anschlag, sofern die Folgenote dieselbe
 * Tonhöhe (`midi` und `staffStep`) trägt. Pausen brechen Bindungen sauber ab.
 */
function melodyBarToSoundSpans(resolvedEvents) {
  const spans = [];
  let cursor = 0;
  let tiedFromPrev = false;
  for (const ev of Array.from(resolvedEvents || [])) {
    const dur = Number(ev?.ticks) || 0;
    if (ev?.kind === "note" && ev.note) {
      const prev = spans[spans.length - 1];
      if (tiedFromPrev && prev && prev.midi === ev.note.midi && prev.staffStep === ev.note.staffStep) {
        prev.end += dur;
        if (ev.redundantAccidental) prev.redundantAccidental = true;
      } else {
        spans.push({
          start: cursor,
          end: cursor + dur,
          midi: ev.note.midi,
          staffStep: ev.note.staffStep,
          accidental: ev.note.accidental,
          shownAccidental: ev.note.shownAccidental,
          noteName: ev.note.noteName,
          displayName: ev.note.displayName,
          redundantAccidental: Boolean(ev.redundantAccidental)
        });
      }
      tiedFromPrev = Boolean(ev.tiedToNext);
    } else {
      tiedFromPrev = false;
    }
    cursor += dur;
  }
  return { spans, totalTicks: cursor };
}

/**
 * Passt ein eingetragener Ton zur Lösung? Gleicher Klang auf derselben Notenlinie.
 * Mit `anyChromaticSpelling` genügt bei leiterfremden Tönen der Klang: Dis und Es vor E sind dann gleichwertig.
 */
function isMatchingMelodyDictNote(sig, clefId, target, draft, anyChromaticSpelling = false) {
  if (!target || !draft || target.midi !== draft.midi) return false;
  if (target.staffStep === draft.staffStep) return true;
  return anyChromaticSpelling
    && target.accidental !== getNotationNoteFromStaffStep(clefId, target.staffStep, 0, sig).keySigAccidental;
}

/**
 * Reine Bewertungsfunktion für das freie Melodiediktat (Tonhöhe + Dauer gemeinsam).
 * 1. Prüft zuerst taktweise Unter-/Überfüllung als Eingabeproblem ohne Fehlwertung.
 * 2. Vergleicht jeden Takt isoliert nach klanglicher Zeitachse (Rhythmus) und Tonhöhe/Vorzeichen.
 *    Liefert lokale Hinweise pro Takt (`rhythmOk`, `pitchOk`, `pitchDetail`, `redundant`).
 */
function evaluateMelodyDictation(sig, targetBars, draftBars, barTicks, clefId = "treble", options = {}) {
  const count = targetBars?.length || 0;
  const requireKeySignature = Boolean(options?.requireKeySignature);
  const targetSig = normalizeNotationKeySigId(sig || "none");
  const sameNote = (ts, ds) => isMatchingMelodyDictNote(targetSig, clefId, ts, ds, Boolean(options?.anyChromaticSpelling));
  const draftSig = requireKeySignature
    ? normalizeNotationKeySigId(options?.draftKeySignatureId || "none")
    : targetSig;

  const invalidBars = [];
  for (let i = 0; i < count; i++) {
    const draft = Array.from(draftBars?.[i] || []);
    const total = getRhythmBarTotalTicks(draft);
    if (total < barTicks) {
      invalidBars.push({ bar: i, kind: "underfull", currentTicks: total, barTicks });
    } else if (total > barTicks) {
      invalidBars.push({ bar: i, kind: "overfull", currentTicks: total, barTicks });
    }
  }
  if (invalidBars.length > 0) {
    return {
      status: "invalid",
      keySigOk: true,
      keySigDetail: "",
      invalidBars,
      firstInvalidBar: invalidBars[0].bar,
      wrongBars: [],
      barDetails: Array.from({ length: count }, (_, i) => {
        const inv = invalidBars.find(item => item.bar === i);
        return { ok: false, invalidKind: inv ? inv.kind : null, rhythmOk: !inv, pitchOk: !inv, pitchDetail: "", redundant: false };
      })
    };
  }

  let keySigOk = true;
  let keySigDetail = "";
  if (requireKeySignature && draftSig !== targetSig) {
    keySigOk = false;
    const targetDef = getKeySignatureDef(targetSig);
    const draftDef = getKeySignatureDef(draftSig);
    if (targetDef.count === 0) keySigDetail = "unexpected";
    else if (draftDef.count === 0) keySigDetail = "missing";
    else if (draftDef.type !== targetDef.type) keySigDetail = "wrong-type";
    else keySigDetail = "wrong-count";
  }

  const resolvedTargetBars = resolveMelodyDictationBars(targetSig, targetBars, { clefId, draftMode: false });
  const resolvedDraftBars = resolveMelodyDictationBars(draftSig, draftBars, { clefId, draftMode: true });
  const targetAllSpans = melodyBarsToSoundSpans(resolvedTargetBars, barTicks).spans;
  const draftAllSpans = melodyBarsToSoundSpans(resolvedDraftBars, barTicks).spans;

  const tSlices = Array.from({ length: count }, (_, i) => sliceMelodySpansForBar(targetAllSpans, i, barTicks));
  const dSlices = Array.from({ length: count }, (_, i) => sliceMelodySpansForBar(draftAllSpans, i, barTicks));
  const sameTiming = (a, b, { checkIn = true, checkOut = true } = {}) => a.length === b.length && a.every((ts, k) =>
    ts.start === b[k].start && ts.end === b[k].end
    && (!checkIn || Boolean(ts.tiedIn) === Boolean(b[k].tiedIn))
    && (!checkOut || Boolean(ts.tiedOut) === Boolean(b[k].tiedOut))
  );
  const samePitchList = (a, b) => a.length === b.length && a.every((ts, k) => sameNote(ts, b[k]));
  const coreBarOk = Array.from({ length: count }, (_, i) =>
    sameTiming(tSlices[i], dSlices[i], { checkIn: false, checkOut: false }) && samePitchList(tSlices[i], dSlices[i])
  );

  const wrongBars = [];
  const barDetails = [];
  let anyRedundant = false;

  for (let i = 0; i < count; i++) {
    const resolvedDraft = resolvedDraftBars[i];
    const tSpans = tSlices[i];
    const dSpans = dSlices[i];

    let rhythmOk = sameTiming(tSpans, dSpans);
    if (!rhythmOk && sameTiming(tSpans, dSpans, { checkIn: false, checkOut: false })) {
      const onlyOut = sameTiming(tSpans, dSpans, { checkIn: true, checkOut: false });
      const onlyIn = sameTiming(tSpans, dSpans, { checkIn: false, checkOut: true });
      const draftLast = resolvedDraft?.[resolvedDraft.length - 1];
      const targetLast = resolvedTargetBars[i]?.[resolvedTargetBars[i].length - 1];
      // Takt i trägt bereits den richtigen ausgehenden Bogen, aber Takt i+1 schließt nicht passend an → Fehler liegt in Takt i+1
      if (onlyOut && Boolean(draftLast?.tiedToNext) === Boolean(targetLast?.tiedToNext) && i + 1 < count && !coreBarOk[i + 1]) {
        rhythmOk = true;
      }
      // Nur der hereinkommende Bogen fehlt, weil in Takt i-1 der Haltebogen am Taktende vergessen wurde → Fehler liegt in Takt i-1
      const prevDraftLast = i > 0 ? resolvedDraftBars[i - 1]?.[resolvedDraftBars[i - 1].length - 1] : null;
      const prevTargetLast = i > 0 ? resolvedTargetBars[i - 1]?.[resolvedTargetBars[i - 1].length - 1] : null;
      if (onlyIn && i > 0 && Boolean(prevDraftLast?.tiedToNext) !== Boolean(prevTargetLast?.tiedToNext)) {
        rhythmOk = true;
      }
    }

    let pitchOk = true;
    let pitchDetail = "";
    let redundant = false;

    if (rhythmOk) {
      for (let k = 0; k < tSpans.length; k++) {
        const ts = tSpans[k];
        const ds = dSpans[k];
        if (ds.midi !== ts.midi) {
          pitchOk = false;
          if (ds.staffStep === ts.staffStep) pitchDetail = "accidental";
          else pitchDetail = ds.staffStep < ts.staffStep ? "too-low" : "too-high";
          break;
        }
        if (!sameNote(ts, ds)) {
          pitchOk = false;
          pitchDetail = "enharmonic";
          break;
        }
        if (ds.redundantAccidental) redundant = true;
      }
      // Auch bei gebundenen Folgegliedern auf überflüssiges Zeichen prüfen
      if (pitchOk && resolvedDraft.some(ev => ev.kind === "note" && ev.redundantAccidental)) {
        redundant = true;
      }
    } else {
      // Grober Tonhöhenvergleich, damit bei kombiniertem Fehler „Rhythmus und Tonhöhe prüfen“ erscheint
      const samePitchSeq = samePitchList(tSpans, dSpans);
      if (!samePitchSeq) {
        pitchOk = false;
        pitchDetail = "pitch";
      }
    }

    const ok = rhythmOk && pitchOk;
    if (!ok) wrongBars.push(i);
    else if (redundant) anyRedundant = true;
    barDetails.push({ ok, invalidKind: null, rhythmOk, pitchOk, pitchDetail, redundant: ok && redundant });
  }

  // Sicherheitsnetz: abweichende Gesamtspannen dürfen nie als „correct“ durchgehen
  const globalMatch = targetAllSpans.length === draftAllSpans.length && targetAllSpans.every((ts, k) =>
    ts.start === draftAllSpans[k].start && ts.end === draftAllSpans[k].end
    && sameNote(ts, draftAllSpans[k])
  );
  if (wrongBars.length === 0 && !globalMatch) {
    const firstDiff = tSlices.findIndex((ts, i) => !sameTiming(ts, dSlices[i]) || !samePitchList(ts, dSlices[i]));
    const idx = firstDiff >= 0 ? firstDiff : 0;
    barDetails[idx] = { ...barDetails[idx], ok: false, rhythmOk: false };
    wrongBars.push(idx);
  }

  return {
    status: (keySigOk && wrongBars.length === 0) ? (anyRedundant ? "redundant" : "correct") : "wrong",
    keySigOk,
    keySigDetail,
    invalidBars: [],
    firstInvalidBar: null,
    wrongBars,
    barDetails
  };
}

// =====================================================================
// Aufgaben-Generator (nutzt C1c-Spelling & resolveMelodyDictationBars)
// =====================================================================

/**
 * Erzeugt eine leitereigene Melodie mit Ambitus über einer Oktave (> 12 Halbtöne),
 * deren Töne in allen 13 Tonarten sicher im Violinschlüssel-Bereich (staffStep -3..+10) bleiben.
 */
function generateWideMelodyDictationDegrees(tonicStep, count, minor) {
  const safeCount = Math.max(8, Number(count) || 8);
  let baseOctaveShift = 0;
  let low = 0;
  let high = 9;
  let openings;
  if (tonicStep >= 4) {
    baseOctaveShift = -12;
    low = 0;
    high = 9;
    openings = [[0, 2, 4, 7, 9], [9, 7, 4, 2, 0], [0, 4, 7, 8, 7]];
  } else if (tonicStep <= 0) {
    low = 0;
    high = 9;
    openings = [[0, 2, 4, 7, 9], [9, 7, 4, 2, 0], [0, 4, 7, 8, 7]];
  } else {
    low = -3;
    high = 7;
    openings = [[-3, 0, 2, 4, 7], [7, 4, 2, 0, -3], [0, -3, 0, 4, 7]];
  }

  const degrees = [...openings[Math.floor(Math.random() * openings.length)]];
  while (degrees.length < safeCount - 1) {
    const prev = degrees[degrees.length - 1];
    const moves = getLongMelodyMoves(degrees, low, high, minor);
    degrees.push(prev + moves[Math.floor(Math.random() * moves.length)]);
  }
  const last = degrees[degrees.length - 1];
  const targetEnd = Math.abs(last - 7) < Math.abs(last - 0) ? 7 : 0;
  degrees.push(last === targetEnd ? (targetEnd === 7 ? 0 : 7) : targetEnd);

  if (minor) {
    const hasLeading = degrees.some(d => ((d % 7) + 7) % 7 === 6);
    if (!hasLeading) {
      if (high >= 7 && degrees.length >= 8) {
        degrees.splice(-3, 3, 4, 6, 7);
      } else if (low <= -3 && degrees.length >= 8) {
        degrees.splice(-3, 3, -3, -1, 0);
      } else {
        degrees[degrees.length - 2] = high >= 6 ? 6 : -1;
      }
    }
  }
  return { degrees, baseOctaveShift };
}

function buildMelodyDictationTargetBars(sig, meterKey, patternList, degrees, minor, { baseOctaveShift = 0 } = {}) {
  const tonic = notationKeyTonic(sig, minor);
  const scale = getSolfegeScaleSteps(minor ? "minor" : "major", minor ? "harmonic-minor" : "major");
  // Zuerst alle Events aus den Mustern parsen und den Klang-Anschlägen (ohne gebundene Folgenoten) Stufen zuweisen
  const rawBars = patternList.map(p => parseRhythmPatternTokens(p.tokens));
  // Ein Haltebogen am Taktende bindet auch die erste Note des Folgetakts
  let degIdx = 0;
  let tiedFromPrev = false;
  let lastPitch = null;

  const bars = rawBars.map(bar => bar.map(ev => {
    const { kind, base, dotted, ticks } = ev;
    if (kind === "rest") {
      tiedFromPrev = false;
      lastPitch = null;
      return { kind, base, dotted, ticks, tiedToNext: false, staffStep: null, sign: 0, accidental: null };
    }
    let pitch = tiedFromPrev ? lastPitch : null;
    if (!pitch) {
      const entry = degrees[Math.min(degIdx, degrees.length - 1)];
      degIdx++;
      let d;
      let octShift = baseOctaveShift;
      if (typeof entry === "object" && entry !== null) {
        d = Number(entry.degreeIdx) || 0;
        octShift += Number(entry.octaveShift) || 0;
      } else {
        const signed = Number(entry) || 0;
        octShift += Math.floor(signed / 7) * 12;
        d = ((signed % 7) + 7) % 7;
      }
      pitch = spellMelodyPitch(tonic.midi + scale[d].semitones + octShift, d, { keySig: sig, tonicLetter: tonic.letter });
    }
    lastPitch = pitch;
    tiedFromPrev = Boolean(ev.tiedToNext);
    return { kind, base, dotted, ticks, tiedToNext: tiedFromPrev, staffStep: pitch.staffStep, sign: 0, accidental: pitch.accidental };
  }));

  // Sichtbare Vorzeichen nach derselben Taktregel setzen, mit der auch bewertet und gezeichnet wird
  const resolved = resolveMelodyDictationBars(sig, bars, { clefId: "treble", draftMode: false });
  return bars.map((bar, b) => bar.map((ev, i) =>
    ev.kind === "note" ? { ...ev, sign: resolved[b][i].note.shownAccidental } : ev
  ));
}

/**
 * Bindet eine zufällige kurze Schlussnote (höchstens ein Schlag) an die erste Note des Folgetakts,
 * sodass eine Synkope über den Taktstrich entsteht. Ohne passende Stelle bleiben die Muster unverändert.
 */
function addMelodyDictationCrossBarTie(patterns, ticksPerBeat) {
  const candidates = [];
  for (let i = 0; i < patterns.length - 1; i++) {
    const last = parseRhythmPatternTokens(patterns[i].tokens.slice(-1))[0];
    const nextFirst = parseRhythmPatternTokens(patterns[i + 1].tokens.slice(0, 1))[0];
    if (last.kind === "note" && last.ticks <= ticksPerBeat && nextFirst.kind === "note") candidates.push(i);
  }
  if (!candidates.length) return patterns;
  const idx = candidates[Math.floor(Math.random() * candidates.length)];
  return patterns.map((p, i) => i === idx
    ? { id: `${p.id}~`, tokens: [...p.tokens.slice(0, -1), `${p.tokens[p.tokens.length - 1]}~`] }
    : p);
}

function resolveMelodyDictationKeySigForLevel(level, keyMode, excludeSig = null) {
  const cfg = MELODY_DICT_LEVEL_CONFIGS[level] || MELODY_DICT_LEVEL_CONFIGS[1];
  const safeMode = normalizeNotationKeyMode(keyMode || "none");
  if (cfg.selfKeySignature && safeMode === "none") {
    const pool = cfg.defaultKeyPool || MELODY_DICT_SELF_KEY_POOL;
    const filtered = excludeSig && pool.length > 1 ? pool.filter(id => id !== excludeSig) : pool;
    const src = filtered.length ? filtered : pool;
    return src[Math.floor(Math.random() * src.length)];
  }
  return typeof resolveNotationKeySignatureId === "function"
    ? resolveNotationKeySignatureId(safeMode, excludeSig)
    : "none";
}

function pickMelodyDictationExerciseData(level, keySignatureId, preferredMeter = null, minorOverride = null) {
  const lvl = Math.max(1, Math.min(MELODY_DICT_MAX_LEVEL, parseInt(level, 10) || 1));
  const cfg = MELODY_DICT_LEVEL_CONFIGS[lvl];
  const minor = minorOverride != null
    ? Boolean(minorOverride)
    : (cfg.tonalityMode === "mixed" ? Math.random() < 0.5 : Boolean(cfg.minor));
  const sig = normalizeNotationKeySigId(keySignatureId || "none");
  const meterKey = preferredMeter && cfg.patternsByMeter[preferredMeter]
    ? preferredMeter
    : cfg.meters[Math.floor(Math.random() * cfg.meters.length)];
  const meter = MELODY_DICT_METERS[meterKey];
  const pool = cfg.patternsByMeter[meterKey];
  const endings = cfg.endingByMeter[meterKey];

  let chosen = [];
  for (let i = 0; i < cfg.barCount; i++) {
    const list = i === cfg.barCount - 1 ? endings : pool;
    const prevId = i > 0 ? chosen[i - 1].id : null;
    const eligible = list.filter(p => p.id !== prevId);
    const src = eligible.length ? eligible : list;
    chosen.push(src[Math.floor(Math.random() * src.length)]);
  }

  if (cfg.crossBarTieChance && Math.random() < cfg.crossBarTieChance) {
    chosen = addMelodyDictationCrossBarTie(chosen, meter.ticksPerBeat);
  }

  // Anzahl neuer Ton-Anschläge (gebundene Folgenoten wiederholen ihre Vorgängernote, auch über den Taktstrich)
  let attackCount = 0;
  let tied = false;
  for (const pat of chosen) {
    const events = parseRhythmPatternTokens(pat.tokens);
    for (const ev of events) {
      if (ev.kind === "note") {
        if (!tied) attackCount++;
        tied = Boolean(ev.tiedToNext);
      } else {
        tied = false;
      }
    }
  }

  let degrees;
  let baseOctaveShift = 0;
  if (cfg.wide) {
    const tonic = notationKeyTonic(sig, minor);
    const tonicStep = spellMelodyPitch(tonic.midi, 0, { keySig: sig, tonicLetter: tonic.letter }).staffStep;
    const wideBuilt = generateWideMelodyDictationDegrees(tonicStep, Math.max(8, attackCount), minor);
    degrees = wideBuilt.degrees;
    baseOctaveShift = wideBuilt.baseOctaveShift;
  } else {
    const scalePool = getSolfegeScaleSteps(minor ? "minor" : "major", minor ? "harmonic-minor" : "major");
    // In Moll zuerst Melodien suchen, die den Leitton von selbst enthalten, sonst endet fast jede mit Sol–Ti–Do
    for (let attempt = 0; attempt < 4; attempt++) {
      degrees = generateLongMelodySteps(scalePool, Math.max(3, attackCount), false)
        .map(e => MELODY_DEGREE_INDEX[e.step.key]);
      if (!minor || degrees.includes(6)) break;
    }

    if (minor) {
      // Harmonisch Moll: erhöhten Leitton (7. Stufe = Index 6) zuverlässig einbauen (Kadenzwendung zum Grundton)
      if (!degrees.includes(6)) {
        if (degrees.length >= 3) degrees.splice(-3, 3, 4, 6, 7);
        else degrees[Math.max(0, degrees.length - 2)] = 6;
      }
    }
  }

  const targetBars = buildMelodyDictationTargetBars(sig, meterKey, chosen, degrees, minor, { baseOctaveShift });
  return { level: lvl, minor, sig, meter, baseOctaveShift, patternIds: chosen.map(p => p.id), targetBars };
}

function createMelodyDictationExercise({
  level = 1,
  keySignatureId = null,
  notationKeyMode = null,
  meterKey = null,
  targetBars = null,
  minor = null,
  excludeKeySignatureId = null,
  isTutorialDemo = false
} = {}) {
  const lvl = Math.max(1, Math.min(MELODY_DICT_MAX_LEVEL, parseInt(level, 10) || 1));
  const cfg = MELODY_DICT_LEVEL_CONFIGS[lvl];
  const keyMode = notationKeyMode || (typeof state !== "undefined" ? normalizeNotationKeyMode(state.settings?.notationKeyMode) : "none");
  const sig = keySignatureId != null
    ? normalizeNotationKeySigId(keySignatureId)
    : resolveMelodyDictationKeySigForLevel(lvl, keyMode, excludeKeySignatureId);

  const built = targetBars
    ? {
        level: lvl,
        minor: minor != null ? Boolean(minor) : isMelodyDictationMinorLevel(lvl),
        sig,
        meter: MELODY_DICT_METERS[meterKey || "4/4"],
        baseOctaveShift: 0,
        patternIds: [],
        targetBars: cloneMelodyDictBars(targetBars)
      }
    : pickMelodyDictationExerciseData(lvl, sig, meterKey, minor);

  const tonic = notationKeyTonic(built.sig, built.minor);
  const cursorMidi = tonic.midi + (built.baseOctaveShift || 0);
  const tonicStep = spellMelodyPitch(cursorMidi, 0, { keySig: built.sig, tonicLetter: tonic.letter }).staffStep;
  const selfKeySignature = Boolean(cfg.selfKeySignature);
  const hasIntroCadence = Boolean(cfg.hasIntroCadence);
  const cadenceBars = hasIntroCadence ? buildMelodyDictationIntroCadence(tonic.midi, built.minor) : [];

  const count = built.targetBars.length;
  return {
    type: MELODY_DICT_MODE_ID,
    isMelodyDictation: true,
    isNotationEntry: false,
    isTutorialDemo: Boolean(isTutorialDemo),
    level: built.level,
    tonality: built.minor ? "minor" : "major",
    keySignatureId: built.sig,
    selfKeySignature,
    draftKeySignatureId: selfKeySignature ? "none" : built.sig,
    hasIntroCadence,
    cadenceBars,
    notationKeyMode: keyMode,
    keyName: notationKeyLabel(built.sig, built.minor),
    rootMidi: tonic.midi,
    tonicStaffStep: tonicStep,
    melodyClef: "treble",
    meterKey: built.meter.meterKey,
    beatsPerBar: built.meter.beatsPerBar,
    ticksPerBeat: built.meter.ticksPerBeat,
    barTicks: built.meter.barTicks,
    patternIds: built.patternIds,
    targetBars: built.targetBars,
    targetItem: {
      clefId: "treble",
      keySignatureId: built.sig,
      key: `${built.sig}:${built.minor ? "m" : "M"}:${built.meter.meterKey}:${built.patternIds.join("|") || "custom"}`
    },
    draftBars: Array.from({ length: count }, () => []),
    activeBar: 0,
    selectedEventIndex: null,
    playingBar: null,
    playingTonic: false,
    hasPlayedFull: false,
    selectedValue: "quarter",
    dottedMode: false,
    cursorStep: tonicStep,
    undoStack: [],
    keySigOk: true,
    keySigDetail: "",
    wrongBars: [],
    invalidBars: [],
    barDetails: [],
    inputNotice: "",
    entryResult: "",
    entryError: "",
    hadWrongAttempt: false,
    streakCounted: false,
    isSolved: false
  };
}

function generateMelodyDictationExercise() {
  const level = Math.max(1, Math.min(MELODY_DICT_MAX_LEVEL, parseInt(state.settings.notationDifficulty, 10) || 1));
  const prevSig = state.currentExercise?.isMelodyDictation && state.currentExercise?.level === level
    ? state.currentExercise.keySignatureId
    : null;
  const ex = createMelodyDictationExercise({ level, excludeKeySignatureId: prevSig });
  state.currentExercise = ex;
  state.exerciseSolved = false;
  return ex;
}

// =====================================================================
// Entwurfs-Operationen (Taktwechsel, Noten, Pausen, Vorzeichen, Undo)
// =====================================================================

function pushMelodyDictUndo(ex) {
  if (!ex) return;
  ex.undoStack.push({
    draftBars: cloneMelodyDictBars(ex.draftBars),
    draftKeySignatureId: ex.draftKeySignatureId || "none",
    activeBar: ex.activeBar,
    selectedEventIndex: getMelodyDictSelectedEventIndex(ex),
    selectedValue: ex.selectedValue,
    dottedMode: ex.dottedMode,
    cursorStep: ex.cursorStep
  });
  if (ex.undoStack.length > 60) ex.undoStack.shift();
}

function clearMelodyDictTransientFeedback(ex) {
  if (!ex) return;
  ex.inputNotice = "";
  ex.entryError = "";
  ex.keySigOk = true;
  ex.keySigDetail = "";
  ex.invalidBars = [];
  ex.wrongBars = [];
  ex.barDetails = [];
}

function adjustMelodyDictationKeySig(ex, delta) {
  if (!ex || !ex.isMelodyDictation || !ex.selfKeySignature || ex.entryResult) return false;
  const current = getMelodyDictDraftKeySignatureId(ex);
  const next = stepMelodyDictKeySignature(current, delta);
  if (next === current) return false;
  pushMelodyDictUndo(ex);
  clearMelodyDictTransientFeedback(ex);
  ex.draftKeySignatureId = next;
  if (state.currentExercise === ex) {
    renderMelodyDictationView({ ex });
    renderMelodyDictationControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
    announceForScreenReader(tr("Generalvorzeichen", "Key signature") + ": " + formatMelodyDictKeySigStatus(next));
  }
  return true;
}

function resetMelodyDictationKeySig(ex) {
  if (!ex || !ex.isMelodyDictation || !ex.selfKeySignature || ex.entryResult) return false;
  const current = getMelodyDictDraftKeySignatureId(ex);
  if (current === "none") return false;
  pushMelodyDictUndo(ex);
  clearMelodyDictTransientFeedback(ex);
  ex.draftKeySignatureId = "none";
  if (state.currentExercise === ex) {
    renderMelodyDictationView({ ex });
    renderMelodyDictationControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
    announceForScreenReader(tr("Generalvorzeichen", "Key signature") + ": " + formatMelodyDictKeySigStatus("none"));
  }
  return true;
}

function getMelodyDictSelectedTicks(ex, { base = ex.selectedValue, dotted = ex.dottedMode } = {}) {
  const baseTicks = MELODY_DICT_BASE_TICKS[base];
  if (!baseTicks) return 0;
  return dotted ? Math.round(baseTicks * 1.5) : baseTicks;
}

function getMelodyDictSelectedEventIndex(ex) {
  if (!ex || !ex.isMelodyDictation) return null;
  const bar = ex.draftBars?.[ex.activeBar];
  if (!bar || !bar.length) return null;
  if (Number.isInteger(ex.selectedEventIndex) && ex.selectedEventIndex >= 0 && ex.selectedEventIndex < bar.length) {
    return ex.selectedEventIndex;
  }
  return bar.length - 1;
}

function getMelodyDictSelectedEvent(ex) {
  const bar = ex?.draftBars?.[ex.activeBar] || [];
  const index = getMelodyDictSelectedEventIndex(ex);
  return { bar, index, event: index != null ? bar[index] : null };
}

function selectMelodyDictationEvent(ex, barIdx, eventIdx) {
  if (!ex || !ex.isMelodyDictation || ex.entryResult) return false;
  const nextBar = Math.max(0, Math.min(ex.targetBars.length - 1, Number(barIdx) || 0));
  const bar = ex.draftBars[nextBar] || [];
  const idx = Number(eventIdx);
  if (!Number.isInteger(idx) || idx < 0 || idx >= bar.length) return false;
  const changed = ex.activeBar !== nextBar || getMelodyDictSelectedEventIndex(ex) !== idx;
  ex.activeBar = nextBar;
  ex.selectedEventIndex = idx;
  ex.inputNotice = "";
  const chosen = bar[idx];
  if (chosen && chosen.kind === "note" && chosen.staffStep != null) {
    ex.cursorStep = chosen.staffStep;
  }
  if (changed && state.currentExercise === ex) {
    renderMelodyDictationView({ ex });
    renderMelodyDictationControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
    const resolved = resolveMelodyDictationBar(getMelodyDictDraftKeySignatureId(ex), bar, { clefId: ex.melodyClef, draftMode: true });
    const ev = resolved[idx];
    const label = ev?.kind === "rest"
      ? describeRhythmEvent(ev)
      : [ev?.note?.displayName, ev ? describeRhythmEvent(ev) : ""].filter(Boolean).join(" ");
    const barLabel = formatEntryStatusLabel(tf("Takt {n}", "Bar {n}", { n: nextBar + 1 }), getMelodyDictBarStatus(ex, nextBar));
    announceForScreenReader(formatEntrySelectionLabel(label, idx, bar.length, barLabel));
  }
  return changed;
}

// Pfeil links/rechts: Note für Note, am Taktende weiter in den Nachbartakt
function moveMelodyDictationSelection(ex, dir) {
  if (!ex || !ex.isMelodyDictation || ex.entryResult) return false;
  const next = stepEntrySelection(ex.draftBars, ex.activeBar, getMelodyDictSelectedEventIndex(ex), dir);
  return next.event == null
    ? selectMelodyDictationBar(ex, next.bar)
    : selectMelodyDictationEvent(ex, next.bar, next.event);
}

// Ergebnis der letzten Prüfung je Takt; jede Eingabe löscht es wieder (clearMelodyDictTransientFeedback)
function getMelodyDictBarStatus(ex, barIdx) {
  if (!ex.wrongBars?.length) return "";
  if (ex.wrongBars.includes(barIdx)) return "wrong";
  return ex.barDetails?.[barIdx]?.ok === true ? "correct" : "";
}

// Nach der Prüfung zählt richtig oder falsch, davor der Füllstand (auch für Jazzphrasen)
function getMelodyDictBarLabel(ex, barIdx) {
  const status = getMelodyDictBarStatus(ex, barIdx);
  return status
    ? formatEntryStatusLabel(tf("Takt {n}", "Bar {n}", { n: barIdx + 1 }), status)
    : getRhythmBarStatusText(ex, barIdx);
}

function selectMelodyDictationBar(ex, barIdx) {
  if (!ex || !ex.isMelodyDictation) return false;
  const next = Math.max(0, Math.min(ex.targetBars.length - 1, Number(barIdx) || 0));
  if (next === ex.activeBar) return false;
  ex.activeBar = next;
  const nextBar = ex.draftBars[next] || [];
  ex.selectedEventIndex = nextBar.length ? nextBar.length - 1 : null;
  ex.inputNotice = "";
  const lastNote = [...nextBar].reverse().find(ev => ev.kind === "note");
  if (lastNote && lastNote.staffStep != null) ex.cursorStep = lastNote.staffStep;
  if (state.currentExercise === ex) {
    renderMelodyDictationView({ ex });
    renderMelodyDictationControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
    announceForScreenReader(getMelodyDictBarLabel(ex, next));
  }
  return true;
}

function selectMelodyDictationValue(ex, base) {
  if (!ex || !ex.isMelodyDictation || ex.entryResult || !MELODY_DICT_BASE_TICKS[base]) return false;
  ex.selectedValue = base;
  ex.inputNotice = "";
  if (state.currentExercise === ex) {
    renderMelodyDictationControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
  }
  return true;
}

function toggleMelodyDictationDot(ex) {
  if (!ex || !ex.isMelodyDictation || ex.entryResult) return;
  ex.dottedMode = !ex.dottedMode;
  ex.inputNotice = "";
  if (state.currentExercise === ex) {
    renderMelodyDictationControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
    announceForScreenReader(ex.dottedMode ? tr("Punktierung aktiv", "Dotted value on") : tr("Punktierung aus", "Dotted value off"));
  }
}

function appendMelodyDictationNote(ex, staffStep = ex.cursorStep, options = {}) {
  if (!ex || !ex.isMelodyDictation || ex.entryResult) return false;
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
      renderMelodyDictationStage(ex);
      renderMelodyDictationView({ ex });
      announceForScreenReader(ex.inputNotice);
    }
    return false;
  }

  const clampedStep = Math.max(-4, Math.min(12, Math.round(Number(staffStep) || 0)));
  const sign = options.sign ?? 0;
  pushMelodyDictUndo(ex);
  clearMelodyDictTransientFeedback(ex);
  bar.push({
    kind: "note",
    base,
    dotted,
    ticks,
    tiedToNext: false,
    staffStep: clampedStep,
    sign,
    accidental: null
  });
  ex.selectedEventIndex = bar.length - 1;
  ex.cursorStep = clampedStep;
  if (dotted && options.dotted == null) ex.dottedMode = false;

  if (state.currentExercise === ex) {
    renderMelodyDictationView({ ex });
    renderMelodyDictationControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
    const resolved = resolveMelodyDictationBar(getMelodyDictDraftKeySignatureId(ex), bar, { clefId: ex.melodyClef, draftMode: true });
    const placed = resolved[resolved.length - 1]?.note;
    announceForScreenReader((placed?.displayName || "") + " · " + getRhythmBarStatusText(ex, ex.activeBar));
  }
  return true;
}

function appendMelodyDictationRest(ex, options = {}) {
  if (!ex || !ex.isMelodyDictation || ex.entryResult) return false;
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
      renderMelodyDictationStage(ex);
      renderMelodyDictationView({ ex });
      announceForScreenReader(ex.inputNotice);
    }
    return false;
  }

  pushMelodyDictUndo(ex);
  clearMelodyDictTransientFeedback(ex);
  bar.push({
    kind: "rest",
    base,
    dotted,
    ticks,
    tiedToNext: false,
    staffStep: null,
    sign: 0,
    accidental: null
  });
  ex.selectedEventIndex = bar.length - 1;
  if (dotted && options.dotted == null) ex.dottedMode = false;

  if (state.currentExercise === ex) {
    renderMelodyDictationView({ ex });
    renderMelodyDictationControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
    announceForScreenReader(tr("Pause", "Rest") + " · " + getRhythmBarStatusText(ex, ex.activeBar));
  }
  return true;
}

function nudgeMelodyDictationPitch(ex, delta) {
  if (!ex || !ex.isMelodyDictation || ex.entryResult) return false;
  const { bar, index, event: selected } = getMelodyDictSelectedEvent(ex);
  if (!selected || selected.kind !== "note") {
    // Leerer Takt oder ausgewählte Eingabe ist eine Pause -> neue Note auf angepasster Cursor-Höhe setzen
    const targetStep = Math.max(-4, Math.min(12, (ex.cursorStep ?? ex.tonicStaffStep ?? 0) + (bar.length ? delta : 0)));
    return appendMelodyDictationNote(ex, targetStep);
  }
  const nextStep = Math.max(-4, Math.min(12, selected.staffStep + delta));
  if (nextStep === selected.staffStep) return false;
  pushMelodyDictUndo(ex);
  clearMelodyDictTransientFeedback(ex);
  selected.staffStep = nextStep;
  ex.selectedEventIndex = index;
  ex.cursorStep = nextStep;
  if (state.currentExercise === ex) {
    renderMelodyDictationView({ ex });
    renderMelodyDictationControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
    const resolved = resolveMelodyDictationBar(getMelodyDictDraftKeySignatureId(ex), bar, { clefId: ex.melodyClef, draftMode: true });
    const placed = resolved[index]?.note;
    announceForScreenReader(placed?.displayName || "");
  }
  return true;
}

function toggleMelodyDictationAccidental(ex, sign) {
  if (!ex || !ex.isMelodyDictation || ex.entryResult) return false;
  const { bar, index, event: selected } = getMelodyDictSelectedEvent(ex);
  if (!selected || selected.kind !== "note") {
    ex.inputNotice = tr("Setze zuerst eine Note, um ihr ein Vorzeichen zu geben.", "Place a note first to add an accidental.");
    if (state.currentExercise === ex) {
      renderMelodyDictationStage(ex);
      announceForScreenReader(ex.inputNotice);
    }
    return false;
  }
  pushMelodyDictUndo(ex);
  clearMelodyDictTransientFeedback(ex);
  selected.sign = selected.sign === sign ? 0 : sign;
  ex.selectedEventIndex = index;
  if (state.currentExercise === ex) {
    renderMelodyDictationView({ ex });
    renderMelodyDictationControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
    const resolved = resolveMelodyDictationBar(getMelodyDictDraftKeySignatureId(ex), bar, { clefId: ex.melodyClef, draftMode: true });
    const placed = resolved[index]?.note;
    announceForScreenReader(placed?.displayName || "");
  }
  return true;
}

function toggleMelodyDictationTie(ex) {
  if (!ex || !ex.isMelodyDictation || ex.entryResult) return false;
  const { index, event: selected } = getMelodyDictSelectedEvent(ex);
  if (!selected || selected.kind !== "note") {
    ex.inputNotice = tr("Wähle zuerst eine Note.", "Select a note first.");
    if (state.currentExercise === ex) {
      renderMelodyDictationStage(ex);
      announceForScreenReader(ex.inputNotice);
    }
    return false;
  }
  pushMelodyDictUndo(ex);
  clearMelodyDictTransientFeedback(ex);
  selected.tiedToNext = !selected.tiedToNext;
  ex.selectedEventIndex = index;
  if (state.currentExercise === ex) {
    renderMelodyDictationView({ ex });
    renderMelodyDictationControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
    announceForScreenReader(selected.tiedToNext ? tr("Haltebogen gesetzt", "Tie added") : tr("Haltebogen entfernt", "Tie removed"));
  }
  return true;
}

function deleteLastMelodyDictationEvent(ex) {
  if (!ex || !ex.isMelodyDictation || ex.entryResult) return false;
  const { bar, index } = getMelodyDictSelectedEvent(ex);
  if (!bar || index == null || bar.length === 0) return false;
  pushMelodyDictUndo(ex);
  clearMelodyDictTransientFeedback(ex);
  bar.splice(index, 1);
  // Im allerletzten Takt hat ein ausgehender Haltebogen am Taktende kein Ziel mehr
  if (ex.activeBar === ex.draftBars.length - 1 && bar.length > 0 && bar[bar.length - 1].tiedToNext) {
    bar[bar.length - 1].tiedToNext = false;
  }
  if (index > 0 && bar[index - 1]?.tiedToNext && bar[index] && bar[index].kind !== "note") {
    bar[index - 1].tiedToNext = false;
  }
  ex.selectedEventIndex = bar.length > 0 ? Math.max(0, Math.min(index - 1, bar.length - 1)) : null;
  const activeEv = ex.selectedEventIndex != null ? bar[ex.selectedEventIndex] : null;
  if (activeEv && activeEv.kind === "note" && activeEv.staffStep != null) {
    ex.cursorStep = activeEv.staffStep;
  } else {
    const prevNote = [...bar].reverse().find(ev => ev.kind === "note");
    if (prevNote && prevNote.staffStep != null) ex.cursorStep = prevNote.staffStep;
  }
  if (state.currentExercise === ex) {
    renderMelodyDictationView({ ex });
    renderMelodyDictationControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
    announceForScreenReader(getRhythmBarStatusText(ex, ex.activeBar));
  }
  return true;
}

function undoMelodyDictation(ex) {
  if (!ex || !ex.isMelodyDictation || ex.entryResult || !ex.undoStack.length) return false;
  const snap = ex.undoStack.pop();
  ex.draftBars = cloneMelodyDictBars(snap.draftBars);
  if (ex.selfKeySignature && snap.draftKeySignatureId != null) {
    ex.draftKeySignatureId = normalizeNotationKeySigId(snap.draftKeySignatureId);
  }
  ex.activeBar = Math.max(0, Math.min(ex.targetBars.length - 1, snap.activeBar));
  const restoredBar = ex.draftBars[ex.activeBar] || [];
  if (!restoredBar.length) {
    ex.selectedEventIndex = null;
  } else if (Number.isInteger(snap.selectedEventIndex) && snap.selectedEventIndex >= 0 && snap.selectedEventIndex < restoredBar.length) {
    ex.selectedEventIndex = snap.selectedEventIndex;
  } else {
    ex.selectedEventIndex = restoredBar.length - 1;
  }
  ex.selectedValue = snap.selectedValue || "quarter";
  ex.dottedMode = Boolean(snap.dottedMode);
  if (snap.cursorStep != null) ex.cursorStep = snap.cursorStep;
  clearMelodyDictTransientFeedback(ex);
  if (state.currentExercise === ex) {
    renderMelodyDictationView({ ex });
    renderMelodyDictationControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
    announceForScreenReader(tr("Rückgängig", "Undo") + " · " + getRhythmBarStatusText(ex, ex.activeBar));
  }
  return true;
}

// =====================================================================
// Prüfen, Feedback, Überspringen & Weiter
// =====================================================================

function formatMelodyDictKeySigErrorMessage(ex, detail) {
  const key = ex?.keyName || "";
  switch (detail) {
    case "missing":
      return tf("Generalvorzeichen fehlen für {key}", "Key signature missing for {key}", { key });
    case "unexpected":
      return tf("{key} hat keine Generalvorzeichen", "{key} has no key signature", { key });
    case "wrong-type":
      return tf("Vorzeichenart (♯/♭) für {key} prüfen", "Check sharp/flat type for {key}", { key });
    case "wrong-count":
      return tf("Anzahl der Vorzeichen für {key} prüfen", "Check key signature count for {key}", { key });
    default:
      return tf("Generalvorzeichen für {key} prüfen", "Check key signature for {key}", { key });
  }
}

function formatMelodyDictBarErrorMessage(barIdx, detail) {
  const prefix = tf("Takt {n}", "Bar {n}", { n: barIdx + 1 }) + " · ";
  if (!detail) return prefix + tr("Nochmal prüfen", "Check again");
  if (!detail.rhythmOk && !detail.pitchOk) {
    return prefix + tr("Rhythmus und Tonhöhe prüfen", "Check rhythm and pitch");
  }
  if (!detail.rhythmOk) {
    return prefix + tr("Rhythmus prüfen", "Check rhythm");
  }
  switch (detail.pitchDetail) {
    case "too-low": return prefix + tr("Tonhöhe zu tief", "Pitch too low");
    case "too-high": return prefix + tr("Tonhöhe zu hoch", "Pitch too high");
    case "accidental": return prefix + tr("Vorzeichen prüfen", "Check accidental");
    case "enharmonic": return prefix + tr("Anderer Stammton", "Different note letter");
    default: return prefix + tr("Tonhöhe prüfen", "Check pitch");
  }
}

// Alle falschen Takte nennen; bei mehreren folgt in line der Befund zum gerade gewählten Takt
function getMelodyDictWrongText(ex) {
  const bars = ex.wrongBars || [];
  if (ex.keySigOk === false) {
    return {
      main: formatMelodyDictKeySigErrorMessage(ex, ex.keySigDetail),
      line: !bars.length
        ? tr("Stelle oben die passenden Generalvorzeichen ein und prüfe erneut.", "Set the matching key signature above and check again.")
        : bars.length === 1
          ? tf("Prüfe zuerst die Generalvorzeichen, danach Takt {n}.", "Check the key signature first, then bar {n}.", { n: bars[0] + 1 })
          : tf("Prüfe zuerst die Generalvorzeichen, danach die Takte {bars}.", "Check the key signature first, then bars {bars}.", { bars: bars.map(i => i + 1).join(", ") })
    };
  }
  const detail = bars.includes(ex.activeBar) ? formatMelodyDictBarErrorMessage(ex.activeBar, ex.barDetails[ex.activeBar]) : "";
  const hint = tr("Höre den Takt nochmal an und korrigiere deine Eingabe.", "Replay the bar and adjust your notation.");
  if (bars.length > 1) return { main: formatEntryWrongBars(bars), line: detail || hint };
  return { main: detail || ex.entryError || formatEntryWrongBars(bars), line: hint };
}

function finishMelodyDictation(ex, skip = false) {
  if (!ex || !ex.isMelodyDictation || ex !== state.currentExercise || state.exam?.active || ex.entryResult) return null;
  if (ex.isTutorialDemo && typeof _exTutorial === "object" && _exTutorial.phase !== "guided-act") return null;

  if (!skip) {
    const evalRes = evaluateMelodyDictation(
      ex.keySignatureId,
      ex.targetBars,
      ex.draftBars,
      ex.barTicks,
      ex.melodyClef,
      {
        requireKeySignature: Boolean(ex.selfKeySignature),
        draftKeySignatureId: getMelodyDictDraftKeySignatureId(ex)
      }
    );
    if (evalRes.status === "invalid") {
      ex.keySigOk = true;
      ex.keySigDetail = "";
      ex.invalidBars = evalRes.invalidBars;
      ex.wrongBars = [];
      ex.barDetails = evalRes.barDetails;
      if (ex.activeBar !== evalRes.firstInvalidBar) ex.selectedEventIndex = null;
      ex.activeBar = evalRes.firstInvalidBar;
      ex.inputNotice = formatRhythmEntryInvalidMessage(ex, evalRes.invalidBars[0]);
      ex.entryError = "";
      renderMelodyDictationView({ ex });
      renderMelodyDictationControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
      announceForScreenReader(ex.inputNotice);
      queueFitExerciseLayout(false);
      return evalRes;
    }

    if (evalRes.status === "wrong") {
      ex.keySigOk = evalRes.keySigOk;
      ex.keySigDetail = evalRes.keySigDetail || "";
      ex.invalidBars = [];
      ex.wrongBars = evalRes.wrongBars;
      ex.barDetails = evalRes.barDetails;
      if (evalRes.wrongBars.length > 0 && ex.activeBar !== evalRes.wrongBars[0]) {
        ex.activeBar = evalRes.wrongBars[0];
        ex.selectedEventIndex = null;
      }
      ex.inputNotice = "";
      ex.entryError = !evalRes.keySigOk
        ? formatMelodyDictKeySigErrorMessage(ex, evalRes.keySigDetail)
        : formatMelodyDictBarErrorMessage(evalRes.wrongBars[0], evalRes.barDetails[evalRes.wrongBars[0]]);
      if (!ex.isTutorialDemo) {
        recordExerciseWrongAnswer(ex);
      }
      renderMelodyDictationView({ ex });
      renderMelodyDictationControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
      const wrongText = getMelodyDictWrongText(ex);
      announceForScreenReader(!ex.keySigOk || ex.wrongBars.length > 1 ? `${wrongText.main}. ${wrongText.line}` : wrongText.main);
      queueFitExerciseLayout(false);
      return evalRes;
    }

    ex.keySigOk = true;
    ex.keySigDetail = "";
    ex.entryResult = evalRes.status; // "correct" oder "redundant"
  } else {
    ex.keySigOk = true;
    ex.keySigDetail = "";
    ex.entryResult = "skip";
  }

  stopPlayback();
  ex.invalidBars = [];
  ex.wrongBars = [];
  ex.inputNotice = "";
  ex.entryError = "";
  ex.isSolved = !skip;
  state.exerciseSolved = !skip;
  ex.barDetails = ex.targetBars.map(() => ({ ok: !skip, invalidKind: null, rhythmOk: !skip, pitchOk: !skip, pitchDetail: "", redundant: ex.entryResult === "redundant" }));

  renderMelodyDictationView({ ex });
  if (ex.isTutorialDemo) {
    prepareAudioNonBlocking();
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

  const withAudio = shouldPlayCorrectAnswerAudio();
  if (withAudio) {
    prepareAudioNonBlocking();
    playMelodyDictation({ ex, forceSimple: true });
  }
  updatePlayButtonUI(state.isPlaying);
  renderMelodyDictationControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
  renderMelodyDictationStage(ex);
  document.querySelector("[data-entry-check]")?.focus({ preventScroll: true });
  announceForScreenReader(
    (skip
      ? tr("Übersprungen – Musterlösung angezeigt.", "Skipped — solution shown.")
      : ex.entryResult === "redundant"
        ? tr("Richtig! Hinweis: Mindestens ein Vorzeichen war überflüssig.", "Correct! Note: at least one accidental was redundant.")
        : tr("Richtig!", "Correct!"))
    + " " + melodyDictationDescription(ex)
  );
  queueFitExerciseLayout(false);
  if (!skip && !withAudio) scheduleMelodyDictationAdvance(ex, false);
  return { status: ex.entryResult };
}

function scheduleMelodyDictationAdvance(ex, withAudio) {
  if (!state.settings.autoNextAfterCorrect || ex.isTutorialDemo || !["correct", "redundant"].includes(ex.entryResult)) return;
  const target = ex.targetItem;
  const delay = (withAudio ? 500 : 1100) + (ex.entryResult === "redundant" ? 500 : 0);
  audioEngine.registerTimer(() => {
    if (state.currentView !== "exercise" || state.exam?.active || !state.settings.autoNextAfterCorrect) return;
    if (state.currentExercise === ex && ex.targetItem === target) advanceMelodyDictation(ex);
  }, holdForStageMoment(delay));
}

function advanceMelodyDictation(ex) {
  if (!ex || !ex.isMelodyDictation || ex !== state.currentExercise || !ex.entryResult) return;
  stopPlayback();
  if (typeof handlePracticeMixNotationAdvance === "function"
      && handlePracticeMixNotationAdvance(ex, ex.entryResult === "skip" ? "skip" : "correct")) {
    return;
  }
  generateExercise();
  document.querySelector(".melody-dict-values button")?.focus({ preventScroll: true });
}

function skipMelodyDictation() {
  const ex = state.currentExercise;
  if (!ex || !ex.isMelodyDictation) return;
  if (ex.entryResult) advanceMelodyDictation(ex);
  else finishMelodyDictation(ex, true);
}

// =====================================================================
// Wiedergabe mit planRhythmBars, Melodie-Spannen & Tonika-Referenz
// =====================================================================

function scheduleMelodyDictationBars(plan, targetSpanBars, beats, ticksPerBeat, beatMs, base, currentId, options = null) {
  const pulses = [];
  const resolvedBars = options?.resolvedBars || null;
  const barTicks = options?.barTicks || (beats * ticksPerBeat);
  // base: Beginn der Wiedergabe, introMs: Vorspann (Tonika oder Kadenz) bis zum ersten Takt
  const introMs = options?.introMs || 0;
  const startsAt = base + introMs / 1000;
  const runs = [];
  let curRun = null;
  for (const entry of plan.bars) {
    pulses.push(...getDictationPulse(beats, beatMs, entry.start, entry.index === null));
    if (entry.index === null) {
      curRun = null;
      continue;
    }
    const isContiguous = curRun
      && entry.index === curRun.bars[curRun.bars.length - 1].index + 1
      && Math.abs(entry.start - (curRun.bars[curRun.bars.length - 1].start + beats)) < 1e-6;
    if (isContiguous) curRun.bars.push(entry);
    else {
      curRun = { bars: [entry] };
      runs.push(curRun);
    }
  }
  if (resolvedBars) {
    for (const run of runs) {
      const startBeat = run.bars[0].start;
      const runResolved = run.bars.map(item => resolvedBars[item.index] || []);
      const { spans } = melodyBarsToSoundSpans(runResolved, barTicks);
      const startsTiedIn = Boolean(runResolved[0]?.[0]?.tiedFromPrevBar);
      let accentedBar = -1;
      spans.forEach((sp, i) => {
        const startPulse = startBeat + sp.start / ticksPerBeat;
        const durPulse = (sp.end - sp.start) / ticksPerBeat;
        const ms = startPulse * beatMs;
        // Der erste Anschlag jedes Takts ist leicht betont. Ein über den Taktstrich gehaltener Ton schlägt dort nicht neu an
        const bar = Math.floor(sp.start / barTicks);
        const velocity = (i === 0 && sp.start === 0 && startsTiedIn) ? 0.72 : (bar !== accentedBar ? 0.94 : 0.84);
        accentedBar = bar;
        audioEngine.registerTimer(() => {
          if (audioEngine.playbackId !== currentId) return;
          audioEngine.playStep([sp.noteName], durPulse * beatMs / 1000 * 0.94, null, "melody-note", {
            atTime: startsAt + ms / 1000,
            phrase: sequencePhrasing("melody", i, spans.length, startPulse),
            legato: "melody",
            velocity
          });
        }, Math.max(0, introMs + ms - 110));
      });
    }
  } else {
    for (const { index, start } of plan.bars) {
      if (index === null) continue;
      const spans = targetSpanBars[index] || [];
      spans.forEach((sp, i) => {
        const startPulse = start + sp.start / ticksPerBeat;
        const durPulse = (sp.end - sp.start) / ticksPerBeat;
        const ms = startPulse * beatMs;
        audioEngine.registerTimer(() => {
          if (audioEngine.playbackId !== currentId) return;
          audioEngine.playStep([sp.noteName], durPulse * beatMs / 1000 * 0.94, null, "melody-note", {
            atTime: startsAt + ms / 1000,
            phrase: sequencePhrasing("melody", i, spans.length, startPulse),
            legato: "melody",
            velocity: i === 0 ? 0.94 : 0.84
          });
        }, Math.max(0, introMs + ms - 110));
      });
    }
  }
  audioEngine.playRhythmSequence(pulses, startsAt);
}

function scheduleMelodyDictationIntroCadence(cadenceBars, beatMs, base, currentId, chordBeats = 1.2) {
  const chordMs = chordBeats * beatMs;
  const chordSec = (chordMs / 1000) * 0.96;
  cadenceBars.forEach((bar, idx) => {
    const ms = idx * chordMs;
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== currentId) return;
      audioEngine.playStep(bar.notes, chordSec, bar.bass, "cadence", {
        atTime: base + ms / 1000,
        phrase: sequencePhrasing("cadence", idx, cadenceBars.length),
        legato: "chord"
      });
    }, Math.max(0, ms - 110));
  });
}

/** Grundakkord in derselben Lage wie die Kadenz der Stufe 6 */
function getMelodyDictationTonic(ex) {
  return buildMelodyDictationIntroCadence(ex.rootMidi, ex.tonality === "minor")[0];
}

function playMelodyDictation({ ex = state.currentExercise, currentId = audioEngine.playbackId, singleIndex = null, forceSimple = false } = {}) {
  if (!ex || !ex.isMelodyDictation) return;
  const target = ex.targetItem;
  const beatMs = 60000 / (state.activeBpm || 90);
  const beats = ex.beatsPerBar;
  const guided = !forceSimple && singleIndex === null && Boolean(state.settings.rhythmDictationGuided) && !state.exam?.active && !ex.isTutorialDemo && !ex.entryResult;
  const playCadence = !forceSimple && singleIndex === null && Boolean(ex.hasIntroCadence) && Array.isArray(ex.cadenceBars) && ex.cadenceBars.length > 0 && !ex.isTutorialDemo && !ex.entryResult;
  const withTonic = !forceSimple && singleIndex === null && !ex.hasIntroCadence && !ex.hasPlayedFull && !ex.entryResult;
  const plan = planRhythmBars(ex.targetBars.length, beats, guided, singleIndex);
  const resolvedBars = resolveMelodyDictationBars(ex.keySignatureId, ex.targetBars, { clefId: ex.melodyClef, draftMode: false });
  const spanBars = resolvedBars.map(bar => melodyBarToSoundSpans(bar).spans);

  state.isPlaying = true;
  updatePlayButtonUI(true);
  ex.playingBar = null;
  const valid = () => state.isPlaying && state.currentExercise === ex && ex.targetItem === target && audioEngine.playbackId === currentId;

  const setPlayingBar = idx => {
    ex.playingBar = idx;
    const panel = document.getElementById("melodyDictPanel");
    if (!panel) return;
    panel.querySelectorAll("[data-melody-bar]").forEach(el => {
      el.classList.toggle("is-playing", idx !== null && Number(el.dataset.melodyBar) === idx);
    });
  };

  setPlayingBar(null);
  const base = getAudioClockSec() + 0.04;
  const chordBeats = 1.2;
  const cadenceGapBeats = 0.8;
  const introBeats = playCadence ? ex.cadenceBars.length * chordBeats + cadenceGapBeats
    : withTonic ? DICTATION_TONIC_LEAD_SEC * 1000 / beatMs : 0;

  if (playCadence) {
    scheduleMelodyDictationIntroCadence(ex.cadenceBars, beatMs, base, currentId, chordBeats);
  }
  setDictationTonicPlaying(ex, withTonic);
  if (withTonic) {
    playMelodyDictationTonicChord(ex, base);
    renderMelodyDictationStage(ex);
  }
  scheduleMelodyDictationBars(plan, spanBars, beats, ex.ticksPerBeat, beatMs, base, currentId, {
    resolvedBars,
    barTicks: ex.barTicks,
    introMs: introBeats * beatMs
  });

  const at = (beat, fn) => audioEngine.registerTimer(() => {
    if (valid()) fn();
  }, 40 + Math.round(beat * beatMs));

  if (playCadence) {
    ex.cadenceBars.forEach((bar, idx) => {
      at(idx * chordBeats, () => {
        setPlayingBar(null);
        setCentralStageMode("stage-playing");
        updateStageMascot("listening");
        document.getElementById("stageSubtext").textContent = `${tf("Kadenz ({n}/4)", "Cadence ({n}/4)", { n: idx + 1 })} · ${ex.keyName}`;
        document.getElementById("stageMainText").textContent = bar.symbol;
        document.getElementById("stageFunctionText").textContent = bar.label;
      });
    });
  }

  if (singleIndex === null) {
    // Gehört ist die Aufgabe erst ab hier: Wer schon während der Tonika stoppt, bekommt sie noch einmal
    at(introBeats, () => {
      setDictationTonicPlaying(ex, false);
      ex.hasPlayedFull = true;
    });
  }

  for (const { index, start } of plan.bars) {
    const shiftedStart = introBeats + start;
    if (index === null) {
      for (let b = 0; b < beats; b++) {
        at(shiftedStart + b, () => {
          setCentralStageMode("stage-playing");
          updateStageMascot("listening");
          document.getElementById("stageSubtext").textContent = `${tr("Metronom", "Metronome")} · ${ex.meterKey}`;
          document.getElementById("stageMainText").textContent = `${b + 1} / ${beats}`;
          document.getElementById("stageFunctionText").textContent = melodyDictationPrompt();
        });
      }
      continue;
    }
    at(shiftedStart, () => {
      setPlayingBar(index);
      setCentralStageMode(ex.entryResult ? "stage-playing" : "stage-target");
      updateStageMascot("listening");
      document.getElementById("stageSubtext").textContent = `${ex.keyName} · ${tf("Takt {n}", "Bar {n}", { n: index + 1 })} / ${ex.targetBars.length}`;
      document.getElementById("stageMainText").textContent = ex.entryResult
        ? (ex.entryResult === "skip" ? tr("Musterlösung", "Solution") : tr("Richtig!", "Correct!"))
        : tf("Takt {n}", "Bar {n}", { n: index + 1 });
      document.getElementById("stageFunctionText").textContent = singleIndex !== null
        ? tr("Einzelner Takt wird vorgespielt.", "Playing single bar.")
        : melodyDictationPrompt();
    });
    at(shiftedStart + beats, () => setPlayingBar(null));
  }

  at(introBeats + plan.totalBeats, () => {
    setPlayingBar(null);
    state.isPlaying = false;
    updatePlayButtonUI(false);
    if (ex.isTutorialDemo && typeof onExerciseTutorialPlaybackEnded === "function") {
      onExerciseTutorialPlaybackEnded(ex);
    } else {
      renderMelodyDictationStage(ex);
      if (["correct", "redundant"].includes(ex.entryResult)) scheduleMelodyDictationAdvance(ex, true);
    }
  });
}

function playMelodyDictationCadenceOnly() {
  const ex = state.currentExercise;
  if (!ex || !ex.isMelodyDictation) return;
  if (!ex.hasIntroCadence || !Array.isArray(ex.cadenceBars) || !ex.cadenceBars.length) {
    playMelodyDictationTonic();
    return;
  }
  if (state.listenOnly?.active) setListenOnlyMode(false, { keepPlayback: true });
  if (typeof _playRequestGen === "number") ++_playRequestGen;
  prepareAudioNonBlocking();
  audioEngine.stopPlayback();
  const currentId = audioEngine.playbackId;
  const target = ex.targetItem;
  const beatMs = 60000 / (state.activeBpm || 90);
  const chordBeats = 1.2;
  const base = getAudioClockSec() + 0.04;

  state.isPlaying = true;
  updatePlayButtonUI(true);
  ex.playingBar = null;
  const valid = () => state.isPlaying && state.currentExercise === ex && ex.targetItem === target && audioEngine.playbackId === currentId;
  scheduleMelodyDictationIntroCadence(ex.cadenceBars, beatMs, base, currentId, chordBeats);

  const at = (beat, fn) => audioEngine.registerTimer(() => {
    if (valid()) fn();
  }, 40 + Math.round(beat * beatMs));

  ex.cadenceBars.forEach((bar, idx) => {
    at(idx * chordBeats, () => {
      setCentralStageMode("stage-playing");
      updateStageMascot("listening");
      document.getElementById("stageSubtext").textContent = `${tf("Kadenz ({n}/4)", "Cadence ({n}/4)", { n: idx + 1 })} · ${ex.keyName}`;
      document.getElementById("stageMainText").textContent = bar.symbol;
      document.getElementById("stageFunctionText").textContent = bar.label;
    });
  });

  at(ex.cadenceBars.length * chordBeats + 0.25, () => {
    state.isPlaying = false;
    updatePlayButtonUI(false);
    renderMelodyDictationStage(ex);
  });
}

function playMelodyDictationSingleBar(barIdx = null) {
  const ex = state.currentExercise;
  if (!ex || !ex.isMelodyDictation) return;
  if (state.listenOnly?.active) setListenOnlyMode(false, { keepPlayback: true });
  const idx = typeof barIdx === "number" ? barIdx : ex.activeBar;
  if (idx < 0 || idx >= ex.targetBars.length) return;
  if (typeof _playRequestGen === "number") ++_playRequestGen;
  prepareAudioNonBlocking();
  audioEngine.stopPlayback();
  playMelodyDictation({ ex, currentId: audioEngine.playbackId, singleIndex: idx });
}

function playMelodyDictationTonicChord(ex, atTime = null) {
  const { notes, bass } = getMelodyDictationTonic(ex);
  audioEngine.playStep(notes, DICTATION_TONIC_SEC, bass, "cadence", { atTime, legato: "chord" });
}

/** Knopf „Tonika“: derselbe Akkord wie vor dem ersten Abspielen */
function playMelodyDictationTonic() {
  const ex = state.currentExercise;
  if (!ex || !ex.isMelodyDictation) return;
  stopPlayback({ preserveStage: true });
  prepareAudioNonBlocking();
  const currentId = audioEngine.playbackId;
  state.isPlaying = true;
  updatePlayButtonUI(true);
  playMelodyDictationTonicChord(ex);
  setDictationTonicPlaying(ex, true);
  renderMelodyDictationStage(ex);
  audioEngine.registerTimer(() => {
    if (audioEngine.playbackId !== currentId) return;
    state.isPlaying = false;
    updatePlayButtonUI(false);
    if (state.currentExercise === ex) renderMelodyDictationStage(ex);
  }, DICTATION_TONIC_SEC * 1000);
}

// =====================================================================
// 5-Linien-Notensystem-SVG für freies Melodiediktat
// =====================================================================

function buildMelodyDictationBarSvg(resolvedEvents, { ticksPerBeat, barTicks, xStart, xEnd, clefId, barIdx = 0, selectedIndex = null, interactive = false, crossBarTieIn = false, crossBarTieOut = false, barLeftX = null, barRightX = null }) {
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

  // Achtelbalken nach Hauptpuls gruppieren (2er im 3/4 & 4/4, 3er im 6/8)
  const beamed = new Map();
  let i = 0;
  while (i < resolvedEvents.length) {
    const ev = resolvedEvents[i];
    if (ev.kind === "note" && ev.base === "eighth" && !ev.dotted) {
      const beatIdx = Math.floor(starts[i] / ticksPerBeat);
      const group = [i];
      let j = i + 1;
      while (j < resolvedEvents.length) {
        const nxt = resolvedEvents[j];
        if (nxt.kind !== "note" || nxt.base !== "eighth" || nxt.dotted) break;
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
        group.forEach(idx => beamed.set(idx, { stemUp, tipY, beamed: true }));
      }
      i = j;
    } else {
      i++;
    }
  }

  resolvedEvents.forEach((ev, idx) => {
    const cx = xs[idx];
    const isSelected = interactive && selectedIndex === idx;
    const prevMid = idx > 0 ? (xs[idx - 1] + cx) / 2 : xStart - 10;
    const nextMid = idx < resolvedEvents.length - 1 ? (cx + xs[idx + 1]) / 2 : xEnd + 8;
    const hitLeft = Math.max(prevMid, cx - 13);
    const hitRight = Math.min(nextMid, cx + 13);
    const hitW = Math.max(12, hitRight - hitLeft);
    const evParts = [];

    if (isSelected) {
      const focusW = Math.min(22, Math.max(16, hitW));
      const focusX = cx - focusW / 2;
      evParts.push(`<rect class="melody-dict-event-focus" x="${focusX.toFixed(1)}" y="42" width="${focusW.toFixed(1)}" height="96" rx="6"/>`);
    }
    if (interactive) {
      evParts.push(`<rect class="melody-dict-event-hit" x="${hitLeft.toFixed(1)}" y="36" width="${hitW.toFixed(1)}" height="104" rx="5"/>`);
    }

    if (ev.kind === "rest") {
      const restBeats = ev.ticks / 12;
      evParts.push(`<g class="melody-staff-rest">${buildMelodyRestGlyphSVG(restBeats, cx)}</g>`);
      if (ev.dotted) {
        evParts.push(`<circle cx="${(cx + 8.5).toFixed(1)}" cy="83" r="1.9" fill="currentColor"/>`);
      }
      parts.push(`<g class="melody-dict-event${isSelected ? " is-selected" : ""}" data-melody-bar="${barIdx}" data-melody-event="${idx}">${evParts.join("")}</g>`);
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

    // Hilfslinien
    getLedgerLinesForStep(step).forEach(ls => {
      const ly = notationStepToY(ls);
      evParts.push(`<line class="notation-ledger-line" x1="${(cx - 10.5).toFixed(1)}" y1="${ly}" x2="${(cx + 10.5).toFixed(1)}" y2="${ly}"/>`);
    });
    // Versetzungszeichen
    if (note.shownAccidental) {
      evParts.push(getNotationAccidentalGlyphSVG(note.shownAccidental, cx - 12.5, y, 0.85));
    }
    // Notenkopf
    if (hollow) {
      evParts.push(`<ellipse cx="${cx.toFixed(1)}" cy="${y.toFixed(1)}" rx="6.0" ry="4.2" transform="rotate(-18 ${cx.toFixed(1)} ${y.toFixed(1)})" fill="var(--surface-card, #fff)" stroke="currentColor" stroke-width="2.0"/>`);
    } else {
      evParts.push(`<ellipse cx="${cx.toFixed(1)}" cy="${y.toFixed(1)}" rx="6.2" ry="4.5" transform="rotate(-18 ${cx.toFixed(1)} ${y.toFixed(1)})" fill="currentColor"/>`);
    }
    // Hals
    evParts.push(`<line x1="${stemX.toFixed(1)}" y1="${(stemUp ? y - 1 : y + 1).toFixed(1)}" x2="${stemX.toFixed(1)}" y2="${tipY.toFixed(1)}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>`);
    // Fähnchen (nur ungebalkte Achtel)
    if (ev.base === "eighth" && !beamOpt) {
      evParts.push(stemUp
        ? `<path d="M${stemX.toFixed(1)} ${tipY.toFixed(1)} C${(stemX + 1).toFixed(1)} ${(tipY + 6).toFixed(1)}, ${(stemX + 9).toFixed(1)} ${(tipY + 8).toFixed(1)}, ${(stemX + 5.5).toFixed(1)} ${(tipY + 17).toFixed(1)}" fill="none" stroke="currentColor" stroke-width="2.0" stroke-linecap="round"/>`
        : `<path d="M${stemX.toFixed(1)} ${tipY.toFixed(1)} C${(stemX + 1).toFixed(1)} ${(tipY - 6).toFixed(1)}, ${(stemX + 9).toFixed(1)} ${(tipY - 8).toFixed(1)}, ${(stemX + 5.5).toFixed(1)} ${(tipY - 17).toFixed(1)}" fill="none" stroke="currentColor" stroke-width="2.0" stroke-linecap="round"/>`);
    }
    // Punktierung
    if (ev.dotted) {
      const dotY = step % 2 === 0 ? y - 3 : y;
      evParts.push(`<circle cx="${(cx + 10.2).toFixed(1)}" cy="${dotY.toFixed(1)}" r="2.0" fill="currentColor"/>`);
    }
    // Haltebogen (taktintern sowie taktübergreifend herein/hinaus). Beide Hälften über den Taktstrich
    // treffen sich dort waagerecht auf Scheitelhöhe, damit ein Bogen ohne Knick entsteht
    if (idx === 0 && (crossBarTieIn || ev.tiedFromPrevBar)) {
      const dir = stemUp ? 1 : -1;
      const lx = barLeftX != null ? barLeftX : (xStart - 16);
      const startY = y + dir * 6;
      const topY = y + dir * 11;
      const midX = (lx + cx) / 2;
      evParts.push(`<path class="melody-dict-tie is-cross-bar-in" d="M${lx.toFixed(1)} ${topY.toFixed(1)} Q${midX.toFixed(1)} ${topY.toFixed(1)} ${(cx - 2).toFixed(1)} ${startY.toFixed(1)}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/>`);
    }
    if (ev.tiedToNext) {
      const dir = stemUp ? 1 : -1;
      const next = resolvedEvents[idx + 1];
      if (next && next.kind === "note") {
        const nx = xs[idx + 1];
        const midX = (cx + nx) / 2;
        const startY = y + dir * 6;
        const ctrlY = y + dir * 15;
        evParts.push(`<path class="melody-dict-tie" d="M${(cx + 2).toFixed(1)} ${startY.toFixed(1)} Q${midX.toFixed(1)} ${ctrlY.toFixed(1)} ${(nx - 2).toFixed(1)} ${startY.toFixed(1)}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/>`);
      } else if (idx === resolvedEvents.length - 1 && crossBarTieOut) {
        const rxEnd = barRightX != null ? barRightX : (xEnd + 11);
        const midX = (cx + rxEnd) / 2;
        const startY = y + dir * 6;
        const topY = y + dir * 11;
        evParts.push(`<path class="melody-dict-tie is-cross-bar" d="M${(cx + 2).toFixed(1)} ${startY.toFixed(1)} Q${midX.toFixed(1)} ${topY.toFixed(1)} ${rxEnd.toFixed(1)} ${topY.toFixed(1)}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/>`);
      } else {
        const startY = y + dir * 6;
        const ctrlY = y + dir * 13;
        evParts.push(`<path class="melody-dict-tie is-pending" d="M${(cx + 2).toFixed(1)} ${startY.toFixed(1)} Q${(cx + 9).toFixed(1)} ${ctrlY.toFixed(1)} ${(cx + 15).toFixed(1)} ${(startY + dir * 2).toFixed(1)}" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2.5" stroke-linecap="round" fill="none"/>`);
      }
    }
    parts.push(`<g class="melody-dict-event${isSelected ? " is-selected" : ""}" data-melody-bar="${barIdx}" data-melody-event="${idx}">${evParts.join("")}</g>`);
  });

  if (beamLines.length) parts.push(`<g class="melody-dict-beams">${beamLines.join("")}</g>`);
  return parts.join("");
}

// Höhe eines Notensystems samt Taktnummer und Füllbalken, Höhe zweier Systeme = 2 ×
const MELODY_DICT_SYSTEM_H = 122;
const MELODY_DICT_STAFF_MIN_PX = 58; // Grundhöhe beim Einpassen, darunter wird die Übung nicht verdichtet gemessen
const MELODY_DICT_STAFF_GOOD_SCALE = 0.68; // gut 8 px zwischen zwei Notenlinien
const MELODY_DICT_STAFF_MAX_SCALE = 1.1;

/**
 * Maße des Notenbilds für eine oder zwei Zeilen. Zwei Takte je Zeile bekommen auf dem Handy
 * deutlich größere Noten als vier nebeneinander. Die zweite Zeile spart den Platz der Taktart.
 */
function getMelodyDictStaffLayout(ex, systems = 1) {
  const showSolution = Boolean(ex.entryResult);
  const sigCount = getNotationKeySignatureSteps(ex.melodyClef || "treble", showSolution ? ex.keySignatureId : getMelodyDictDraftKeySignatureId(ex)).length;
  const reservedSigSlots = ex.selfKeySignature ? Math.max(3, sigCount) : sigCount;
  const sigPitch = reservedSigSlots > 4 ? 9.5 : 10.5;
  const sigRight = reservedSigSlots ? 50 + (reservedSigSlots - 1) * sigPitch + 9 : 46;
  const count = ex.targetBars.length;
  const rowCount = systems === 2 && count > 2 ? 2 : 1;
  const perSystem = Math.ceil(count / rowCount);
  const headers = Array.from({ length: rowCount }, (_, sys) => sigRight + (sys ? 8 : 29));
  const width = Math.max(perSystem <= 2 ? 372 : 0, headers[0] + perSystem * (perSystem <= 2 ? 136 : 132) + 10);
  return {
    systems: rowCount,
    perSystem,
    reservedSigSlots,
    sigPitch,
    sigRight,
    width,
    height: rowCount * MELODY_DICT_SYSTEM_H,
    rows: headers.map(headerW => ({ headerW, barW: (width - 10 - headerW) / perSystem }))
  };
}

function buildMelodyDictationSVG(ex) {
  const showSolution = Boolean(ex.entryResult);
  const displaySigId = showSolution ? ex.keySignatureId : getMelodyDictDraftKeySignatureId(ex);
  const rawBars = showSolution ? ex.targetBars : ex.draftBars;
  const resolvedBars = resolveMelodyDictationBars(displaySigId, rawBars, { clefId: ex.melodyClef, draftMode: !showSolution });
  const count = resolvedBars.length;
  const clefId = ex.melodyClef || "treble";
  const sigItems = getNotationKeySignatureSteps(clefId, displaySigId);
  const startX = 6;
  const layout = getMelodyDictStaffLayout(ex, ex.staffSystems);
  const { reservedSigSlots, perSystem, width } = layout;
  const systemOf = b => Math.floor(b / perSystem);
  const inSystem = (sys, html) => sys ? `<g transform="translate(0 ${sys * MELODY_DICT_SYSTEM_H})">${html}</g>` : html;
  const sigPitch = layout.sigPitch;
  const sigStartX = startX + 44;
  const sigHtml = sigItems.map((ks, i) =>
    getNotationAccidentalGlyphSVG(ks.accidental, sigStartX + i * sigPitch, notationStepToY(ks.staffStep), 0.88)
  ).join("");
  const { sigRight } = layout;
  const keySigBoxHtml = ex.selfKeySignature ? (() => {
    const boxX = sigStartX - 8;
    const boxW = Math.max(30, sigRight - boxX + 2);
    const boxCls = showSolution
      ? (ex.entryResult === "skip" ? "" : " is-correct")
      : (ex.keySigOk === false ? " is-wrong" : " is-editable");
    const placeholder = !showSolution && sigItems.length === 0
      ? `<text class="notation-keysig-placeholder" x="${(boxX + boxW / 2).toFixed(1)}" y="92" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="11" font-weight="700">♯/♭</text>`
      : "";
    const mark = boxCls === " is-wrong" ? buildEntryStatusMarkSVG("wrong", boxX + 2, 50) : "";
    return `<g class="notation-keysig-zone${boxCls}"><rect class="notation-keysig-box" x="${boxX.toFixed(1)}" y="54" width="${boxW.toFixed(1)}" height="68" rx="6"/>${placeholder}${mark}</g>`;
  })() : "";
  const timeX = sigRight + 11;
  const [meterTop, meterBottom] = String(ex.meterKey || "4/4").split("/");
  const endX = width - 6;

  // Abschnittsweise über der Taktfläche, sonst verdeckt deren Farbe im gewählten oder geprüften Takt die Linien
  const staffLines = (x1, x2) => [0, 2, 4, 6, 8].map(st => {
    const ly = notationStepToY(st);
    return `<line class="notation-staff-line" x1="${x1.toFixed(1)}" y1="${ly}" x2="${x2.toFixed(1)}" y2="${ly}"/>`;
  }).join("");

  const timeHtml = `<g class="melody-time-sig" font-family="'Lauscher Sans', sans-serif" font-weight="700" font-size="21" text-anchor="middle" fill="currentColor">
    <text x="${timeX}" y="83.5">${escapeHtml(meterTop || "4")}</text>
    <text x="${timeX}" y="107.5">${escapeHtml(meterBottom || "4")}</text>
  </g>`;
  // Jede Zeile beginnt mit Schlüssel und Vorzeichen, die Taktart steht nur in der ersten
  const systemHeads = Array.from({ length: layout.systems }, (_, sys) => inSystem(sys, `
    ${staffLines(startX, layout.rows[sys].headerW)}
    ${sys ? "" : keySigBoxHtml}
    ${getNotationClefGlyphSVG(clefId, startX + 8, 1, 1)}
    ${sigHtml ? `<g class="notation-keysig-layer">${sigHtml}</g>` : ""}
    ${sys ? "" : timeHtml}`)).join("");

  const invalidSet = new Set((ex.invalidBars || []).map(item => item.bar));
  const wrongSet = new Set(ex.wrongBars || []);
  const barParts = [];

  for (let b = 0; b < count; b++) {
    const sys = systemOf(b);
    const { headerW, barW } = layout.rows[sys];
    const bx = headerW + (b - sys * perSystem) * barW;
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

    const used = getRhythmBarTotalTicks(rawBars[b]);
    const ratio = Math.min(1, used / Math.max(1, ex.barTicks));
    const fillCls = used === ex.barTicks ? "is-full" : used > ex.barTicks ? "is-over" : "is-partial";

    const parts = [`<g class="${cls}" data-melody-bar="${b}">`];
    parts.push(`<rect class="melody-dict-bar-bg" x="${(bx + 2).toFixed(1)}" y="28" width="${(barW - 4).toFixed(1)}" height="119" rx="8"/>`);
    const barEndX = bx + barW;
    parts.push(staffLines(bx, (b + 1) % perSystem === 0 || b === count - 1 ? endX : barEndX));
    if (b === count - 1) {
      parts.push(`<line x1="${(barEndX - 5).toFixed(1)}" y1="64" x2="${(barEndX - 5).toFixed(1)}" y2="112" stroke="currentColor" stroke-width="1.3"/>`);
      parts.push(`<line x1="${(barEndX - 1.5).toFixed(1)}" y1="64" x2="${(barEndX - 1.5).toFixed(1)}" y2="112" stroke="currentColor" stroke-width="3.4"/>`);
    } else {
      parts.push(`<line class="melody-barline" x1="${barEndX.toFixed(1)}" y1="64" x2="${barEndX.toFixed(1)}" y2="112" stroke="currentColor" stroke-width="1.4"/>`);
    }

    const curLast = resolvedBars[b]?.[resolvedBars[b].length - 1];
    const nextFirst = b + 1 < count ? resolvedBars[b + 1]?.[0] : null;
    const crossBarTieOut = Boolean(
      curLast?.kind === "note" && curLast.tiedToNext && nextFirst?.kind === "note"
      && curLast.note && nextFirst.note
      && curLast.note.midi === nextFirst.note.midi && curLast.note.staffStep === nextFirst.note.staffStep
    );
    const crossBarTieIn = Boolean(resolvedBars[b]?.[0]?.tiedFromPrevBar);
    parts.push(buildMelodyDictationBarSvg(resolvedBars[b], {
      ticksPerBeat: ex.ticksPerBeat,
      barTicks: ex.barTicks,
      xStart: bx + 17,
      xEnd: bx + barW - (b === count - 1 ? 16 : 11),
      clefId,
      barIdx: b,
      selectedIndex: isActive ? getMelodyDictSelectedEventIndex(ex) : null,
      interactive: !showSolution,
      crossBarTieIn,
      crossBarTieOut,
      barLeftX: bx,
      barRightX: barEndX
    }));

    const trackX = bx + 10;
    const trackW = barW - 20;
    parts.push(`<rect class="rhythm-entry-fill-track" x="${trackX.toFixed(1)}" y="140.5" width="${trackW.toFixed(1)}" height="4" rx="2"/>`);
    if (ratio > 0) {
      parts.push(`<rect class="rhythm-entry-fill-bar ${fillCls}" x="${trackX.toFixed(1)}" y="140.5" width="${(trackW * ratio).toFixed(1)}" height="4" rx="2"/>`);
    }
    parts.push(`<text class="rhythm-entry-bar-num" x="${(bx + 9).toFixed(1)}" y="41" font-family="'Lauscher Sans', sans-serif" font-size="12" font-weight="700">${b + 1}</text>`);
    parts.push(buildEntryStatusMarkSVG(isWrong ? "wrong" : isCorrect ? "correct" : "", bx + 19, 41));
    parts.push("</g>");
    barParts.push(inSystem(sys, parts.join("")));
  }

  const desc = melodyDictationDescription(ex);
  return `<svg class="notation-staff-svg melody-staff-svg melody-dict-svg" viewBox="0 27 ${width} ${layout.height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(desc)}" dir="ltr">
    ${systemHeads}
    ${barParts.join("")}
  </svg>`;
}

function melodyDictationDescription(ex) {
  const showSolution = Boolean(ex.entryResult);
  const displaySigId = showSolution ? ex.keySignatureId : getMelodyDictDraftKeySignatureId(ex);
  const rawBars = showSolution ? ex.targetBars : ex.draftBars;
  const resolvedBars = resolveMelodyDictationBars(displaySigId, rawBars, { clefId: ex.melodyClef, draftMode: !showSolution });
  const parts = [ex.keyName, getLocalizedNotationClefName(ex.melodyClef || "treble"), ex.meterKey];
  if (ex.selfKeySignature) {
    parts.push(`${tr("Generalvorzeichen", "Key signature")}: ${formatMelodyDictKeySigStatus(displaySigId)}`);
  }
  parts.push(showSolution ? tr("Musterlösung", "Solution") : tr("Entwurf", "Draft"));
  resolvedBars.forEach((bar, i) => {
    const prefix = formatEntryStatusLabel(tf("Takt {n}", "Bar {n}", { n: i + 1 }), showSolution ? "" : getMelodyDictBarStatus(ex, i)) + (!showSolution && ex.activeBar === i ? " " + tr("aktiv", "active") : "");
    if (!bar.length) {
      parts.push(`${prefix}: ${tr("leer", "empty")}`);
    } else {
      const items = bar.map(ev => ev.kind === "rest"
        ? describeRhythmEvent(ev)
        : [ev.note?.displayName, describeRhythmEvent(ev)].filter(Boolean).join(" "));
      parts.push(`${prefix}: ${items.join(", ")}`);
    }
  });
  return parts.join(" · ");
}

// =====================================================================
// Bühne, Panel & Eingabesteuerung
// =====================================================================

function renderMelodyDictationStage(ex) {
  const card = document.getElementById("centralStageCard");
  if (!card) return;
  card.classList.add("has-entry-question");
  const sub = document.getElementById("stageSubtext");
  const main = document.getElementById("stageMainText");
  const desc = document.getElementById("stageFunctionText");

  if (ex.entryResult === "correct" || ex.entryResult === "redundant") {
    setCentralStageMode("stage-playing");
    updateStageMascot("happy");
    if (sub) sub.textContent = `${ex.keyName} · ${ex.meterKey}`;
    if (main) main.textContent = ex.entryResult === "redundant"
      ? tr("Richtig! (Warnvorzeichen)", "Correct! (redundant accidental)")
      : tr("Richtig!", "Correct!");
    if (desc) desc.textContent = ex.entryResult === "redundant"
      ? tr("Klang und Rhythmus stimmen – ein Vorzeichen war überflüssig.", "Pitch and rhythm match — one accidental was redundant.")
      : tr("Alle Takte stimmen in Tonhöhe und Rhythmus.", "All bars match in pitch and rhythm.");
    renderStageStreakUI();
    return;
  }
  if (ex.entryResult === "skip") {
    setCentralStageMode("stage-idle");
    updateStageMascot("idle");
    if (sub) sub.textContent = `${ex.keyName} · ${ex.meterKey}`;
    if (main) main.textContent = tr("Übersprungen", "Skipped");
    if (desc) desc.textContent = tr("Musterlösung angezeigt – zum Anhören unten auf Abspielen tippen.", "Solution shown — tap Play below to listen.");
    renderStageStreakUI();
    return;
  }

  if (ex.inputNotice) {
    setCentralStageMode("stage-idle");
    updateStageMascot("question");
    if (sub) sub.textContent = `${ex.keyName} · ${ex.meterKey} · ${tf("Takt {n}", "Bar {n}", { n: ex.activeBar + 1 })}/${ex.targetBars.length}`;
    if (main) main.textContent = ex.inputNotice;
    if (desc) desc.textContent = tr("Eingabe noch unvollständig – keine Fehlwertung.", "Input incomplete — no penalty.");
    renderStageStreakUI();
    return;
  }

  if (ex.keySigOk === false || ex.wrongBars.length > 0) {
    setCentralStageMode("stage-wrong");
    updateStageMascot("sad");
    if (sub) sub.textContent = `${ex.keyName} · ${ex.meterKey} · ${tf("Takt {n}", "Bar {n}", { n: ex.activeBar + 1 })}/${ex.targetBars.length}`;
    const wrongText = getMelodyDictWrongText(ex);
    if (main) main.textContent = wrongText.main;
    if (desc) desc.textContent = wrongText.line;
    renderStageStreakUI();
    return;
  }

  if (ex.playingTonic) return showDictationTonicStage(ex);

  setCentralStageMode("stage-idle");
  updateStageMascot("idle");
  if (sub) sub.textContent = `${ex.keyName} · ${ex.meterKey} · ${tf("Takt {n}", "Bar {n}", { n: ex.activeBar + 1 })}/${ex.targetBars.length}`;
  if (main) main.textContent = getRhythmBarStatusText(ex, ex.activeBar);
  if (desc) desc.textContent = ex.selfKeySignature
    ? tr("Generalvorzeichen für die Tonart setzen, Kadenz hören und 4 Takte notieren.", "Set the key signature, listen to the cadence and notate 4 bars.")
    : !ex.hasPlayedFull
      ? tr("Abspielen: erst die Tonika, dann die Melodie.", "Play: first the tonic, then the melody.")
      : ex.tonality === "minor"
        ? melodyEntryKeyHint()
        : tr("Notenwert wählen und direkt ins System tippen.", "Pick a note value and tap directly on the staff.");
  renderStageStreakUI();
}

function applyMelodyDictStaffHeight(ex, px = ex.staffHeight) {
  const svg = document.querySelector("#melodyDictPanel > svg");
  if (svg && px) svg.style.maxHeight = `${px}px`;
}

/**
 * Teil von fitExerciseLayout(): gibt dem Notenbild den Platz, den die Bühne übrig lässt. Vier Takte stehen in zwei
 * Zeilen, sobald die Noten dadurch merklich größer werden. Bleiben sie zu klein, wird bis fit-3 weiter verdichtet.
 * Innerhalb einer Aufgabe (reset = false) bleibt die Zeilenzahl, und das Notenbild wird höchstens kleiner.
 */
function fitMelodyDictationStaff(ex, level, { reset, applyLevel, fits, getSpare }) {
  const svg = document.querySelector("#melodyDictPanel > svg");
  if (!svg) return level;
  const choices = (reset ? [1, 2] : [ex.staffSystems || 1])
    .filter(systems => systems === 1 || ex.targetBars.length > 2)
    .map(systems => ({ systems, layout: getMelodyDictStaffLayout(ex, systems) }));
  let best = null;
  for (let l = level; l <= Math.max(level, reset ? 3 : 0); l++) {
    if (l > level) {
      applyLevel(l);
      if (!fits()) continue;
    }
    const budget = MELODY_DICT_STAFF_MIN_PX + Math.max(0, getSpare() - 2);
    for (const { systems, layout } of choices) {
      const scale = Math.min(MELODY_DICT_STAFF_MAX_SCALE, svg.clientWidth / layout.width, budget / layout.height);
      if (!best || (best.scale < 0.95 && scale > best.scale * 1.1)) best = { scale, systems, level: l, height: Math.floor(scale * layout.height) };
    }
    if (best.scale >= MELODY_DICT_STAFF_GOOD_SCALE) break;
  }
  applyLevel(best.level);
  const previous = reset ? Infinity : (ex.staffHeight || Infinity);
  ex.staffHeight = Math.max(MELODY_DICT_STAFF_MIN_PX, Math.min(previous, best.height));
  if (best.systems !== (ex.staffSystems || 1)) {
    ex.staffSystems = best.systems;
    renderMelodyDictationView({ ex });
  } else applyMelodyDictStaffHeight(ex);
  // Die Bühne verdichtet ihren Text sprunghaft (Container-Queries), deshalb am Ergebnis nachmessen
  while (best.level <= 3 && ex.staffHeight > MELODY_DICT_STAFF_MIN_PX && !fits()) {
    ex.staffHeight = Math.max(MELODY_DICT_STAFF_MIN_PX, ex.staffHeight - 6);
    applyMelodyDictStaffHeight(ex);
  }
  return best.level;
}

function renderMelodyDictationView({ ex = state.currentExercise } = {}) {
  if (!ex || !ex.isMelodyDictation) return;
  const barsGrid = document.getElementById("barsGrid");
  if (barsGrid) {
    barsGrid.className = "bars-grid is-notation is-melody-dictation" + (ex.selfKeySignature ? " has-self-keysig" : "");
    barsGrid.innerHTML = `<div id="melodyDictPanel" class="notation-staff-panel melody-dict-panel${(ex.wrongBars.length || ex.keySigOk === false) ? " is-wrong" : ""}${["correct", "redundant"].includes(ex.entryResult) ? " is-correct" : ""}" dir="ltr">${buildMelodyDictationSVG(ex)}</div>`;
    applyMelodyDictStaffHeight(ex);
    const panel = document.getElementById("melodyDictPanel");
    const svg = panel?.querySelector("svg");
    if (svg && !ex.entryResult) {
      svg.classList.add("entry-staff");
      svg.addEventListener("click", event => {
        const evEl = event.target.closest("[data-melody-event]");
        if (evEl) {
          const barIdx = Number(evEl.dataset.melodyBar);
          const eventIdx = Number(evEl.dataset.melodyEvent);
          selectMelodyDictationEvent(ex, barIdx, eventIdx);
          return;
        }
        const barEl = event.target.closest("[data-melody-bar]");
        if (barEl) {
          const barIdx = Number(barEl.dataset.melodyBar);
          if (barIdx !== ex.activeBar) {
            selectMelodyDictationBar(ex, barIdx);
            return;
          }
        }
        const matrix = svg.getScreenCTM?.();
        if (!matrix) return;
        const point = new window.DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
        // Neben den Takten zählt nur die Zeile, in der der aktive Takt steht
        const sys = Math.floor(ex.activeBar / getMelodyDictStaffLayout(ex, ex.staffSystems).perSystem);
        const y = point.y - sys * MELODY_DICT_SYSTEM_H;
        if (y < 27 || y > 27 + MELODY_DICT_SYSTEM_H) return;
        const step = Math.round((y - notationStepToY(0)) / (notationStepToY(1) - notationStepToY(0)));
        appendMelodyDictationNote(ex, step);
      });
    }
  }
  const moduleTitleEl = document.getElementById("moduleTitleText");
  const targetBadgeEl = document.getElementById("targetBarBadge");
  const promptEl = document.getElementById("inputPromptText");
  if (moduleTitleEl) moduleTitleEl.textContent = melodyDictationTitle();
  if (targetBadgeEl) {
    targetBadgeEl.textContent = `${ex.meterKey} · ${tf("Stufe {lvl}", "Level {lvl}", { lvl: ex.level })}`;
  }
  if (promptEl) {
    promptEl.textContent = ex.entryResult
      ? tr("Musterlösung:", "Solution:")
      : tf("Takt {n} notieren:", "Notate bar {n}:", { n: ex.activeBar + 1 });
  }
  if (!ex.isTutorialDemo) {
    renderMelodyDictationStage(ex);
  }
}

function getMelodyDictAddIconSVG() {
  return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none">
    <line x1="12" y1="5.5" x2="12" y2="18.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="5.5" y1="12" x2="18.5" y2="12" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`;
}

function renderMelodyDictationControls({ ex = state.currentExercise, btnGrid = document.getElementById("degreeButtonsGrid") } = {}) {
  if (!ex || !ex.isMelodyDictation || !btnGrid) return;
  resetExerciseButtonsGridClasses(btnGrid);
  btnGrid.classList.add("entry-grid", "melody-dict-grid", "dictation-grid");
  if (ex.selfKeySignature) btnGrid.classList.add("has-self-keysig");
  const restoreFocus = rememberControlFocus(btnGrid, { fallback: ['[data-melody-bar-btn][aria-pressed="true"]', "[data-entry-check]"] });
  btnGrid.innerHTML = "";

  const resolved = Boolean(ex.entryResult);
  const { bar: activeBarEvents, event: selectedEvent } = getMelodyDictSelectedEvent(ex);
  const selectedIsNote = Boolean(selectedEvent && selectedEvent.kind === "note");
  const tieActive = Boolean(selectedIsNote && selectedEvent.tiedToNext);

  // Optional (Stufe 6): Kompakte Generalvorzeichen-Leiste [♭] [0 / 2♯ / 3♭] [♯]
  let keySigRow = null;
  if (ex.selfKeySignature && !resolved) {
    const draftSig = getMelodyDictDraftKeySignatureId(ex);
    keySigRow = document.createElement("div");
    keySigRow.className = "melody-dict-keysig-row" + (ex.keySigOk === false ? " is-wrong" : "");
    keySigRow.setAttribute("role", "group");
    keySigRow.setAttribute("aria-label", tr("Generalvorzeichen einstellen", "Set key signature"));

    const lbl = document.createElement("span");
    lbl.className = "melody-dict-keysig-label";
    lbl.textContent = tr("Vorzeichen", "Key sig.");
    keySigRow.appendChild(lbl);

    const stepper = document.createElement("div");
    stepper.className = "melody-dict-keysig-stepper";
    stepper.dir = "ltr";

    const flatBtn = document.createElement("button");
    flatBtn.type = "button";
    flatBtn.className = "btn-tool";
    flatBtn.dataset.melodyKeysig = "flat";
    flatBtn.innerHTML = getLauscherIconSVG("entry-flat", { size: 20 });
    flatBtn.setAttribute("aria-label", tr("Ein Be hinzufügen oder ein Kreuz entfernen", "Add one flat or remove one sharp"));
    flatBtn.title = tr("Richtung ♭", "Toward ♭");
    flatBtn.disabled = draftSig === MELODY_DICT_KEY_SIG_ORDER[0];
    flatBtn.addEventListener("click", () => adjustMelodyDictationKeySig(ex, -1));

    const valBtn = document.createElement("button");
    valBtn.type = "button";
    const keySigStatus = ex.keySigOk === false ? "wrong" : "";
    valBtn.className = "btn-tool melody-dict-keysig-val" + getEntryStatusClass(keySigStatus);
    valBtn.dataset.melodyKeysig = "reset";
    valBtn.textContent = formatMelodyDictKeySigShortBadge(draftSig);
    valBtn.setAttribute("aria-label", nameWithVisibleText(valBtn.textContent,
      formatEntryStatusLabel(tr("Generalvorzeichen", "Key signature") + ": " + formatMelodyDictKeySigStatus(draftSig), keySigStatus)
      + (draftSig !== "none" ? " · " + tr("Tippen setzt auf 0 zurück", "Tap to reset to 0") : "")
    ));
    valBtn.title = draftSig !== "none" ? tr("Auf 0 Vorzeichen zurücksetzen", "Reset to 0 accidentals") : formatMelodyDictKeySigStatus(draftSig);
    valBtn.disabled = draftSig === "none";
    valBtn.addEventListener("click", () => resetMelodyDictationKeySig(ex));

    const sharpBtn = document.createElement("button");
    sharpBtn.type = "button";
    sharpBtn.className = "btn-tool";
    sharpBtn.dataset.melodyKeysig = "sharp";
    sharpBtn.innerHTML = getLauscherIconSVG("entry-sharp", { size: 20 });
    sharpBtn.setAttribute("aria-label", tr("Ein Kreuz hinzufügen oder ein Be entfernen", "Add one sharp or remove one flat"));
    sharpBtn.title = tr("Richtung ♯", "Toward ♯");
    sharpBtn.disabled = draftSig === MELODY_DICT_KEY_SIG_ORDER[MELODY_DICT_KEY_SIG_ORDER.length - 1];
    sharpBtn.addEventListener("click", () => adjustMelodyDictationKeySig(ex, 1));

    stepper.appendChild(flatBtn);
    stepper.appendChild(valBtn);
    stepper.appendChild(sharpBtn);
    keySigRow.appendChild(stepper);
  }

  // Zeile 1 (7 Tasten): +Note (akzentuiert ganz links), Halbe, Viertel, Achtel, Punkt, Pause, Haltebogen
  const valRow = document.createElement("div");
  valRow.className = "entry-controls melody-dict-values";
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

  addValBtn("add-note", getMelodyDictAddIconSVG(), tr("Note einfügen", "Insert note"), () => appendMelodyDictationNote(ex, ex.cursorStep));
  addValBtn("half", getRhythmValueIconSVG("half"), tr("Halbe Note wählen", "Select half note"), () => selectMelodyDictationValue(ex, "half"), { pressed: ex.selectedValue === "half" });
  addValBtn("quarter", getRhythmValueIconSVG("quarter"), tr("Viertelnote wählen", "Select quarter note"), () => selectMelodyDictationValue(ex, "quarter"), { pressed: ex.selectedValue === "quarter" });
  addValBtn("eighth", getRhythmValueIconSVG("eighth"), tr("Achtelnote wählen", "Select eighth note"), () => selectMelodyDictationValue(ex, "eighth"), { pressed: ex.selectedValue === "eighth" });
  addValBtn("dot", getRhythmModIconSVG("dot"), tr("Punktierung umschalten", "Toggle dotted value"), () => toggleMelodyDictationDot(ex), { pressed: ex.dottedMode });
  addValBtn("rest", getRhythmModIconSVG("rest"), tr("Pause einfügen", "Insert rest"), () => appendMelodyDictationRest(ex));
  addValBtn("tie", getRhythmModIconSVG("tie"), tr("Haltebogen an markierter Note", "Tie selected note"), () => toggleMelodyDictationTie(ex), { pressed: tieActive, disabled: !selectedIsNote });

  // Zeile 2 (7 Tasten): ↓, ↑, ♯, ♭, ♮, Undo, Löschen
  const pitchRow = document.createElement("div");
  pitchRow.className = "entry-controls melody-dict-pitch";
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

  addPitchBtn("down", getLauscherIconSVG("entry-down", { size: 22 }), tr("Tonhöhe tiefer", "Pitch down"), () => nudgeMelodyDictationPitch(ex, -1));
  addPitchBtn("up", getLauscherIconSVG("entry-up", { size: 22 }), tr("Tonhöhe höher", "Pitch up"), () => nudgeMelodyDictationPitch(ex, 1));
  addPitchBtn("sharp", getLauscherIconSVG("entry-sharp", { size: 22 }), tr("Kreuz", "Sharp"), () => toggleMelodyDictationAccidental(ex, 1), { pressed: selectedIsNote && selectedEvent.sign === 1, disabled: !selectedIsNote });
  addPitchBtn("flat", getLauscherIconSVG("entry-flat", { size: 22 }), tr("Be", "Flat"), () => toggleMelodyDictationAccidental(ex, -1), { pressed: selectedIsNote && selectedEvent.sign === -1, disabled: !selectedIsNote });
  addPitchBtn("natural", getLauscherIconSVG("entry-natural", { size: 22 }), tr("Auflösungszeichen", "Natural"), () => toggleMelodyDictationAccidental(ex, "nat"), { pressed: selectedIsNote && selectedEvent.sign === "nat", disabled: !selectedIsNote });
  addPitchBtn("undo", getRhythmModIconSVG("undo"), tr("Rückgängig", "Undo"), () => undoMelodyDictation(ex), { disabled: ex.undoStack.length === 0 });
  addPitchBtn("delete", getRhythmModIconSVG("delete"), tr("Markiertes Element löschen", "Delete selected item"), () => deleteLastMelodyDictationEvent(ex), { disabled: activeBarEvents.length === 0 });

  // Zeile 3 (Footer): Takt-Auswahl (+ ggf. Doppelkreuz bei gis-/dis-Moll) + Prüfen / Weiter
  const footer = document.createElement("div");
  footer.className = "entry-footer";

  const invalidSet = new Set((ex.invalidBars || []).map(item => item.bar));

  if (!resolved) {
    const slots = document.createElement("div");
    slots.className = "entry-slots";
    slots.dir = "ltr";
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
      btn.addEventListener("click", () => selectMelodyDictationBar(ex, idx));
      slots.appendChild(btn);
    });
    footer.appendChild(slots);

    if (melodyDictationNeedsDoubleSharp(ex)) {
      const dsBtn = document.createElement("button");
      dsBtn.type = "button";
      dsBtn.className = "btn-tool";
      dsBtn.dataset.entrySign = "double-sharp";
      dsBtn.innerHTML = getLauscherIconSVG("entry-double-sharp", { size: 22 });
      dsBtn.setAttribute("aria-label", tr("Doppelkreuz", "Double sharp"));
      dsBtn.title = tr("Doppelkreuz", "Double sharp");
      dsBtn.setAttribute("aria-pressed", String(selectedIsNote && selectedEvent.sign === "double-sharp"));
      dsBtn.disabled = !selectedIsNote;
      dsBtn.addEventListener("click", () => toggleMelodyDictationAccidental(ex, "double-sharp"));
      footer.appendChild(dsBtn);
    }
  } else {
    const hint = document.createElement("span");
    hint.className = "entry-feedback";
    hint.textContent = ex.entryResult === "skip"
      ? tr("Musterlösung angezeigt", "Solution shown")
      : tr("Richtig notiert!", "Correctly notated!");
    footer.appendChild(hint);
  }

  const check = document.createElement("button");
  check.type = "button";
  check.className = "btn-primary-action";
  check.dataset.entryCheck = "1";
  check.textContent = resolved ? tr("Weiter", "Next") : tr("Prüfen", "Check");
  check.addEventListener("click", () => {
    if (resolved) advanceMelodyDictation(ex);
    else finishMelodyDictation(ex, false);
  });
  footer.appendChild(check);

  if (!resolved) {
    const onKeyDown = createEntryKeyHandler({
      step: (dir, target) => {
        moveMelodyDictationSelection(ex, dir);
        if (target?.dataset?.melodyBarBtn != null) {
          btnGrid.querySelector(`[data-melody-bar-btn="${ex.activeBar}"]`)?.focus({ preventScroll: true });
        }
      },
      nudge: dir => nudgeMelodyDictationPitch(ex, dir),
      remove: () => deleteLastMelodyDictationEvent(ex),
      undo: () => undoMelodyDictation(ex)
    });
    [keySigRow, valRow, pitchRow, footer].forEach(row => row?.addEventListener("keydown", onKeyDown));
  }

  if (keySigRow) btnGrid.appendChild(keySigRow);
  btnGrid.appendChild(valRow);
  btnGrid.appendChild(pitchRow);
  btnGrid.appendChild(footer);
  restoreFocus();
}

function refreshMelodyDictationLabels(ex) {
  if (!ex || !ex.isMelodyDictation) return;
  ex.keyName = notationKeyLabel(ex.keySignatureId, ex.tonality === "minor");
  if (ex.hasIntroCadence) {
    ex.cadenceBars = buildMelodyDictationIntroCadence(ex.rootMidi, ex.tonality === "minor");
  }
  renderMelodyDictationView({ ex });
  renderMelodyDictationControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
}

// =====================================================================
// Tutorial-Demo & Modus-Registrierung
// =====================================================================

function melodyDictationDemo(base = {}) {
  const targetBars = buildMelodyDictationTargetBars(
    "none",
    "4/4",
    [{ tokens: ["q", "q", "h"] }, { tokens: ["h", "h"] }],
    [0, 1, 2, 1, 0],
    false
  );
  const demo = createMelodyDictationExercise({
    level: 1,
    keySignatureId: "none",
    notationKeyMode: "none",
    meterKey: "4/4",
    targetBars,
    isTutorialDemo: true
  });
  return { ...base, ...demo };
}

registerExerciseMode(MELODY_DICT_MODE_ID, {
  generate: generateMelodyDictationExercise,
  play: playMelodyDictation,
  syncHeader: syncNotationExerciseHeader,
  render: renderMelodyDictationView,
  renderAnswer: renderMelodyDictationControls,
  usesMinorKeySignature: isMelodyDictationMinorLevel,
  levelLabel: melodyDictationLevelLabel,
  refreshLabels: refreshMelodyDictationLabels,
  streakScope: (mode, settings) => getNotationProgressNodeKey(mode, getExerciseModeCurrentLevel(mode, settings), settings.notationKeyMode),
  tutorialGroup: MELODY_DICT_MODE_ID,
  tutorialMeta: () => ({ title: melodyDictationTitle(), intro: melodyDictationHint(), listen: melodyDictationPrompt(), answerPrompt: melodyDictationHint }),
  tutorialRecipe: {
    groupId: MELODY_DICT_MODE_ID,
    title: melodyDictationTitle,
    get lens() {
      return {
        ...((typeof TUTORIAL_RECIPES !== "undefined" && TUTORIAL_RECIPES.melody?.lens) || {}),
        ideaTitle: melodyDictationTitle,
        ideaText: melodyDictationHint,
        ideaMascotNote: melodyDictationPrompt,
        ideaSvg: () => {
          const sample = melodyDictationDemo();
          sample.entryResult = "correct";
          return buildMelodyDictationSVG(sample);
        },
        trickTitle: melodyDictationTitle,
        tricks: () => [
          tr(
            "Wähle den Notenwert und tippe auf + oder direkt ins Notensystem. Tippe eine gesetzte Note an, um sie mit ↑/↓ und ♯/♭/♮ zu korrigieren.",
            "Pick a note value and tap + or directly on the staff. Tap any placed note to adjust it with ↑/↓ and ♯/♭/♮."
          ),
          tr(
            "Ein Vorzeichen gilt für dieselbe Note in derselben Oktave bis zum Taktstrich. Fehler werden getrennt nach Rhythmus und Tonhöhe je Takt angezeigt.",
            "An accidental applies to the same note in the same octave until the bar line. Errors are reported per bar for rhythm and pitch."
          ),
          tr(
            "Klingt ein Ton über den Taktstrich weiter, notiere ihn in beiden Takten mit Haltebogen. Das Vorzeichen gilt dabei weiter.",
            "If a note keeps sounding across the bar line, write it in both bars with a tie. The accidental carries over."
          )
        ],
        startCta: () => tr("Gemeinsam üben", "Practice together")
      };
    },
    buildCuratedExample: melodyDictationDemo,
    guided: {
      mode: "entry",
      listenTitle: melodyDictationTitle,
      listenText: () => tr("Zuerst klingt die Tonika, dann folgen zwei Takte in C-Dur.", "First you hear the tonic, then two bars in C major."),
      actTitle: melodyDictationPrompt,
      actText: () => tr(
        "Notiere Takt 1 (c'–d'–e' als Viertel, Viertel, Halbe) und Takt 2 (d'–c' als Halbe, Halbe). Dann drücke „Prüfen“.",
        "Notate bar 1 (C4–D4–E4 as quarter, quarter, half) and bar 2 (D4–C4 as half, half). Then press “Check”."
      ),
      doneTitle: () => tr("Richtig!", "Correct!"),
      doneText: () => "C4 – D4 – E4 | D4 – C4",
      playConfirmation: ex => playMelodyDictation({ ex, forceSimple: true })
    },
    scaffold: {
      anchorText: melodyDictationTitle,
      tipText: melodyDictationHint,
      ahaText: () => tr("Richtig!", "Correct!")
    }
  }
});
