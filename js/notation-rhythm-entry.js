/**
 * Lauscher • Freies Rhythmusdiktat auf einer 1-Linien-Rhythmuszeile (C1d-1).
 * 12er-Tick-Raster pro Viertel (18 Ticks pro punktierter Viertel im 6/8),
 * taktweise isolierte Eingabe, klangliche Äquivalenzbewertung und planRhythmBars-Wiedergabe.
 */
"use strict";

const RHYTHM_ENTRY_MODE_ID = "notation-rhythm-entry";

const RHYTHM_ENTRY_BASE_TICKS = Object.freeze({
  whole: 48,
  half: 24,
  quarter: 12,
  eighth: 6,
  sixteenth: 3
});

const RHYTHM_ENTRY_DOTTABLE = Object.freeze(["half", "quarter", "eighth"]);

const RHYTHM_ENTRY_METERS = Object.freeze({
  "2/4": Object.freeze({ meterKey: "2/4", beatsPerBar: 2, ticksPerBeat: 12, barTicks: 24, beatLabelDe: "Viertel", beatLabelEn: "quarter" }),
  "3/4": Object.freeze({ meterKey: "3/4", beatsPerBar: 3, ticksPerBeat: 12, barTicks: 36, beatLabelDe: "Viertel", beatLabelEn: "quarter" }),
  "4/4": Object.freeze({ meterKey: "4/4", beatsPerBar: 4, ticksPerBeat: 12, barTicks: 48, beatLabelDe: "Viertel", beatLabelEn: "quarter" }),
  "6/8": Object.freeze({ meterKey: "6/8", beatsPerBar: 2, ticksPerBeat: 18, barTicks: 36, beatLabelDe: "punkt. Viertel", beatLabelEn: "dotted quarter" })
});

// Explizite Token-Tabelle für vollständige, eindeutige Muster-Notation im 12er-Tick-Raster.
const RHYTHM_ENTRY_TOKEN_SPEC = Object.freeze({
  w:   { kind: "note", base: "whole",     dotted: false, tuplet: null, ticks: 48 },
  dh:  { kind: "note", base: "half",      dotted: true,  tuplet: null, ticks: 36 },
  h:   { kind: "note", base: "half",      dotted: false, tuplet: null, ticks: 24 },
  dq:  { kind: "note", base: "quarter",   dotted: true,  tuplet: null, ticks: 18 },
  q:   { kind: "note", base: "quarter",   dotted: false, tuplet: null, ticks: 12 },
  de:  { kind: "note", base: "eighth",    dotted: true,  tuplet: null, ticks: 9  },
  e:   { kind: "note", base: "eighth",    dotted: false, tuplet: null, ticks: 6  },
  t:   { kind: "note", base: "eighth",    dotted: false, tuplet: 3,    ticks: 4  },
  s:   { kind: "note", base: "sixteenth", dotted: false, tuplet: null, ticks: 3  },
  rw:  { kind: "rest", base: "whole",     dotted: false, tuplet: null, ticks: 48 },
  rdh: { kind: "rest", base: "half",      dotted: true,  tuplet: null, ticks: 36 },
  rh:  { kind: "rest", base: "half",      dotted: false, tuplet: null, ticks: 24 },
  rdq: { kind: "rest", base: "quarter",   dotted: true,  tuplet: null, ticks: 18 },
  rq:  { kind: "rest", base: "quarter",   dotted: false, tuplet: null, ticks: 12 },
  rde: { kind: "rest", base: "eighth",    dotted: true,  tuplet: null, ticks: 9  },
  re:  { kind: "rest", base: "eighth",    dotted: false, tuplet: null, ticks: 6  },
  rt:  { kind: "rest", base: "eighth",    dotted: false, tuplet: 3,    ticks: 4  },
  rs:  { kind: "rest", base: "sixteenth", dotted: false, tuplet: null, ticks: 3  }
});

function parseRhythmPatternTokens(tokens) {
  return tokens.map(raw => {
    const tiedToNext = raw.endsWith("~");
    const key = tiedToNext ? raw.slice(0, -1) : raw;
    const spec = RHYTHM_ENTRY_TOKEN_SPEC[key];
    if (!spec) throw new Error(`Unbekanntes Rhythmus-Token: ${raw}`);
    if (tiedToNext && spec.kind !== "note") {
      throw new Error(`Haltebogen nur an Noten erlaubt: ${raw}`);
    }
    return {
      kind: spec.kind,
      base: spec.base,
      dotted: spec.dotted,
      tuplet: spec.tuplet,
      ticks: spec.ticks,
      tiedToNext
    };
  });
}

function cloneRhythmBar(events) {
  return Array.from(events || [], ev => ({
    kind: ev.kind === "rest" ? "rest" : "note",
    base: ev.base,
    dotted: Boolean(ev.dotted),
    tuplet: ev.tuplet === 3 ? 3 : null,
    ticks: Number(ev.ticks) || 0,
    tiedToNext: ev.kind === "note" && Boolean(ev.tiedToNext)
  }));
}

function cloneRhythmBars(bars) {
  return Array.from(bars || [], cloneRhythmBar);
}

// Fünf gestaffelte Stufen mit vollständiger Muster-Notation (alle exakt taktfüllend).
const RHYTHM_ENTRY_LEVEL_CONFIGS = Object.freeze({
  1: Object.freeze({
    barCount: 2,
    meters: Object.freeze(["2/4", "4/4"]),
    noRests: false,
    patternsByMeter: Object.freeze({
      "2/4": Object.freeze([
        Object.freeze({ id: "l1_24_h",    tokens: Object.freeze(["h"]) }),
        Object.freeze({ id: "l1_24_qq",   tokens: Object.freeze(["q", "q"]) }),
        Object.freeze({ id: "l1_24_eeq",  tokens: Object.freeze(["e", "e", "q"]) }),
        Object.freeze({ id: "l1_24_qee",  tokens: Object.freeze(["q", "e", "e"]) }),
        Object.freeze({ id: "l1_24_eeee", tokens: Object.freeze(["e", "e", "e", "e"]) }),
        Object.freeze({ id: "l1_24_qrq",  tokens: Object.freeze(["q", "rq"]) }),
        Object.freeze({ id: "l1_24_rqee", tokens: Object.freeze(["rq", "e", "e"]) }),
        Object.freeze({ id: "l1_24_ereq", tokens: Object.freeze(["e", "re", "q"]) }),
        Object.freeze({ id: "l1_24_reeq", tokens: Object.freeze(["re", "e", "q"]) })
      ]),
      "4/4": Object.freeze([
        Object.freeze({ id: "l1_44_hqq",    tokens: Object.freeze(["h", "q", "q"]) }),
        Object.freeze({ id: "l1_44_qqh",    tokens: Object.freeze(["q", "q", "h"]) }),
        Object.freeze({ id: "l1_44_qeeh",   tokens: Object.freeze(["q", "e", "e", "h"]) }),
        Object.freeze({ id: "l1_44_heeq",   tokens: Object.freeze(["h", "e", "e", "q"]) }),
        Object.freeze({ id: "l1_44_qrqqq",  tokens: Object.freeze(["q", "rq", "q", "q"]) }),
        Object.freeze({ id: "l1_44_eeqrqq", tokens: Object.freeze(["e", "e", "q", "rq", "q"]) }),
        Object.freeze({ id: "l1_44_qqreeq", tokens: Object.freeze(["q", "q", "re", "e", "q"]) }),
        Object.freeze({ id: "l1_44_hrqee",  tokens: Object.freeze(["h", "rq", "e", "e"]) })
      ])
    })
  }),
  2: Object.freeze({
    barCount: 3,
    meters: Object.freeze(["3/4"]),
    noRests: false,
    requireFeature: "dotted",
    patternsByMeter: Object.freeze({
      "3/4": Object.freeze([
        Object.freeze({ id: "l2_34_dh",    feature: "dotted", tokens: Object.freeze(["dh"]) }),
        Object.freeze({ id: "l2_34_hq",    tokens: Object.freeze(["h", "q"]) }),
        Object.freeze({ id: "l2_34_qh",    tokens: Object.freeze(["q", "h"]) }),
        Object.freeze({ id: "l2_34_dqeq",  feature: "dotted", tokens: Object.freeze(["dq", "e", "q"]) }),
        Object.freeze({ id: "l2_34_qdqe",  feature: "dotted", tokens: Object.freeze(["q", "dq", "e"]) }),
        Object.freeze({ id: "l2_34_dqeee", feature: "dotted", tokens: Object.freeze(["dq", "e", "e", "e"]) }),
        Object.freeze({ id: "l2_34_qrqq",  tokens: Object.freeze(["q", "rq", "q"]) }),
        Object.freeze({ id: "l2_34_eeqq",  tokens: Object.freeze(["e", "e", "q", "q"]) }),
        Object.freeze({ id: "l2_34_qeerq", tokens: Object.freeze(["q", "e", "e", "rq"]) }),
        Object.freeze({ id: "l2_34_hrq",   tokens: Object.freeze(["h", "rq"]) })
      ])
    })
  }),
  3: Object.freeze({
    barCount: 4,
    meters: Object.freeze(["6/8"]),
    noRests: false,
    requireFeature: "tie",
    patternsByMeter: Object.freeze({
      "6/8": Object.freeze([
        Object.freeze({ id: "l3_68_dqdq",    tokens: Object.freeze(["dq", "dq"]) }),
        Object.freeze({ id: "l3_68_eeedq",   tokens: Object.freeze(["e", "e", "e", "dq"]) }),
        Object.freeze({ id: "l3_68_dqqe",    tokens: Object.freeze(["dq", "q", "e"]) }),
        Object.freeze({ id: "l3_68_qeeee",   tokens: Object.freeze(["q", "e", "e", "e", "e"]) }),
        Object.freeze({ id: "l3_68_eqdq",    tokens: Object.freeze(["e", "q", "dq"]) }),
        Object.freeze({ id: "l3_68_qe_eq",   feature: "tie", tokens: Object.freeze(["q", "e~", "e", "q"]) }),
        Object.freeze({ id: "l3_68_dqeee",   tokens: Object.freeze(["dq", "e", "e", "e"]) }),
        Object.freeze({ id: "l3_68_eeeqe",   tokens: Object.freeze(["e", "e", "e", "q", "e"]) }),
        Object.freeze({ id: "l3_68_qredq",   tokens: Object.freeze(["q", "re", "dq"]) }),
        Object.freeze({ id: "l3_68_dqrdq",   tokens: Object.freeze(["dq", "rdq"]) }),
        Object.freeze({ id: "l3_68_eee_eq",  feature: "tie", tokens: Object.freeze(["e", "e", "e~", "e", "q"]) }),
        Object.freeze({ id: "l3_68_reeedq",  tokens: Object.freeze(["re", "e", "e", "dq"]) })
      ])
    })
  }),
  4: Object.freeze({
    barCount: 4,
    meters: Object.freeze(["4/4"]),
    noRests: false,
    requireFeature: "subdiv",
    patternsByMeter: Object.freeze({
      "4/4": Object.freeze([
        Object.freeze({ id: "l4_44_qssssh",    feature: "subdiv", tokens: Object.freeze(["q", "s", "s", "s", "s", "h"]) }),
        Object.freeze({ id: "l4_44_essqdesq",  feature: "subdiv", tokens: Object.freeze(["e", "s", "s", "q", "de", "s", "q"]) }),
        Object.freeze({ id: "l4_44_sseqtttq",  feature: "subdiv", tokens: Object.freeze(["s", "s", "e", "q", "t", "t", "t", "q"]) }),
        Object.freeze({ id: "l4_44_deseeqrq",  feature: "subdiv", tokens: Object.freeze(["de", "s", "e", "e", "q", "rq"]) }),
        Object.freeze({ id: "l4_44_qtttssssq", feature: "subdiv", tokens: Object.freeze(["q", "t", "t", "t", "s", "s", "s", "s", "q"]) }),
        Object.freeze({ id: "l4_44_tttqessq",  feature: "subdiv", tokens: Object.freeze(["t", "t", "t", "q", "e", "s", "s", "q"]) }),
        Object.freeze({ id: "l4_44_hdesq",     feature: "subdiv", tokens: Object.freeze(["h", "de", "s", "q"]) }),
        Object.freeze({ id: "l4_44_qrqdesee",  feature: "subdiv", tokens: Object.freeze(["q", "rq", "de", "s", "e", "e"]) }),
        Object.freeze({ id: "l4_44_sssseeh",   feature: "subdiv", tokens: Object.freeze(["s", "s", "s", "s", "e", "e", "h"]) }),
        Object.freeze({ id: "l4_44_qesstttrq", feature: "subdiv", tokens: Object.freeze(["q", "e", "s", "s", "t", "t", "t", "rq"]) })
      ])
    })
  }),
  5: Object.freeze({
    barCount: 4,
    meters: Object.freeze(["4/4"]),
    noRests: true,
    requireFeature: "sync",
    patternsByMeter: Object.freeze({
      "4/4": Object.freeze([
        Object.freeze({ id: "l5_44_qq_qq",     feature: "sync", tokens: Object.freeze(["q", "q~", "q", "q"]) }),
        Object.freeze({ id: "l5_44_eqeh",      feature: "sync", tokens: Object.freeze(["e", "q", "e", "h"]) }),
        Object.freeze({ id: "l5_44_qee_qq",    feature: "sync", tokens: Object.freeze(["q", "e", "e~", "q", "q"]) }),
        Object.freeze({ id: "l5_44_dqetttq",   tokens: Object.freeze(["dq", "e", "t", "t", "t", "q"]) }),
        Object.freeze({ id: "l5_44_tttq_eeq",  feature: "sync", tokens: Object.freeze(["t", "t", "t", "q~", "e", "e", "q"]) }),
        Object.freeze({ id: "l5_44_desqdqe",   tokens: Object.freeze(["de", "s", "q", "dq", "e"]) }),
        Object.freeze({ id: "l5_44_eqe_eeq",   feature: "sync", tokens: Object.freeze(["e", "q", "e~", "e", "e", "q"]) }),
        Object.freeze({ id: "l5_44_htttdes",   tokens: Object.freeze(["h", "t", "t", "t", "de", "s"]) }),
        Object.freeze({ id: "l5_44_qsseedqe",  tokens: Object.freeze(["q", "s", "s", "e", "dq", "e"]) }),
        Object.freeze({ id: "l5_44_dqe_eeq",   feature: "sync", tokens: Object.freeze(["dq", "e~", "e", "e", "q"]) }),
        Object.freeze({ id: "l5_44_w",         noFirst: true, tokens: Object.freeze(["w"]) })
      ])
    })
  })
});

function rhythmEntryTitle() {
  return tr("Rhythmus notieren", "Rhythm notation");
}

function rhythmEntryPrompt() {
  return tr("Höre den Rhythmus und notiere Takt für Takt.", "Listen and notate the rhythm bar by bar.");
}

function rhythmEntryHint() {
  return tr(
    "Höre das Diktat an und notiere jeden Takt frei auf der Rhythmuszeile – mit Notenwerten, Pausen, Punktierung, Haltebögen und Triolen.",
    "Listen to the dictation and notate each bar freely on the rhythm line — with note values, rests, dots, ties and triplets."
  );
}

function rhythmEntryLevelLabel(level) {
  switch (Number(level)) {
    case 1: return tr("2 Takte · 2/4 & 4/4", "2 bars · 2/4 & 4/4");
    case 2: return tr("3 Takte · 3/4 & Punktierung", "3 bars · 3/4 & dotted");
    case 3: return tr("4 Takte · 6/8 & Bindungen", "4 bars · 6/8 & ties");
    case 4: return tr("4 Takte · 16tel & Triolen", "4 bars · 16ths & triplets");
    case 5: return tr("4 Takte · 4/4 ohne Pausen", "4 bars · 4/4 no rests");
    default: return tr("2 Takte · 2/4 & 4/4", "2 bars · 2/4 & 4/4");
  }
}

function rhythmEntryLevelSub(level) {
  switch (Number(level)) {
    case 1: return tr("Halbe, Viertel, Achtel & Pausen", "Half, quarter, eighth notes & rests");
    case 2: return tr("Zusätzlich punktierte Halbe & Viertel", "Adds dotted half & dotted quarter notes");
    case 3: return tr("6/8-Hauptpuls, Pausen & Haltebögen", "6/8 compound pulse, rests & ties");
    case 4: return tr("Sechzehntel, punktierte Achtel & Achteltriolen", "16th groups, dotted eighths & eighth triplets");
    case 5: return tr("Synkopen, Bindungen, Triolen & Punktierung (Prüfungs-Vorbereitung)", "Syncopation, ties, triplets & dots (exam prep)");
    default: return "";
  }
}

// =====================================================================
// Reine Zeitachsen- & Bewertungsfunktionen (gut isoliert testbar)
// =====================================================================

function getRhythmBarTotalTicks(events) {
  return Array.from(events || []).reduce((sum, ev) => sum + (Number(ev?.ticks) || 0), 0);
}

/**
 * Prüft, ob alle Achteltriolen im Takt in vollständigen 3er-Gruppen stehen.
 */
function hasIncompleteRhythmTuplet(events) {
  let run = 0;
  for (const ev of Array.from(events || [])) {
    if (ev?.tuplet === 3) {
      run++;
    } else {
      if (run % 3 !== 0) return true;
      run = 0;
    }
  }
  return run % 3 !== 0;
}

/**
 * Wandelt einen Takt in klangliche Zeitspannen [start, end) im 12er-Tick-Raster um.
 * Haltebögen verlängern die vorherige Note ohne neuen Anschlag; Pausen erzeugen Stille
 * und beenden eine eventuell offene Bindung. Aufeinanderfolgende Pausen gleicher Gesamtdauer
 * führen so automatisch zu identischen Klangspannen.
 */
function rhythmBarToSoundSpans(events) {
  const spans = [];
  let cursor = 0;
  let tiedFromPrev = false;
  for (const ev of Array.from(events || [])) {
    const dur = Number(ev?.ticks) || 0;
    if (ev?.kind === "note") {
      if (tiedFromPrev && spans.length > 0) {
        spans[spans.length - 1].end += dur;
      } else {
        spans.push({ start: cursor, end: cursor + dur });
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
 * Wandelt mehrere aufeinanderfolgende Takte in klangliche Zeitspannen [start, end)
 * über die gesamte Taktfolge hinweg um. Haltebögen am Taktende verbinden sich
 * nahtlos mit der ersten Note des Folgetakts (taktübergreifende Bindung).
 */
function rhythmBarsToSoundSpans(bars, barTicks) {
  const spans = [];
  let tiedFromPrev = false;
  const list = Array.from(bars || []);
  for (let b = 0; b < list.length; b++) {
    const barStart = b * barTicks;
    let cursor = barStart;
    const events = Array.from(list[b] || []);
    for (const ev of events) {
      const dur = Number(ev?.ticks) || 0;
      if (ev?.kind === "note") {
        const prev = spans[spans.length - 1];
        if (tiedFromPrev && prev && prev.end === cursor) {
          prev.end += dur;
        } else {
          spans.push({ start: cursor, end: cursor + dur });
        }
        tiedFromPrev = Boolean(ev.tiedToNext);
      } else {
        tiedFromPrev = false;
      }
      cursor += dur;
    }
    // Bindung in den Folgetakt nur fortsetzen, wenn der Takt bis zum Taktstrich ausgefüllt war
    if (cursor !== barStart + barTicks) tiedFromPrev = false;
  }
  return { spans, totalTicks: list.length * barTicks };
}

/** Schneidet taktenübergreifende Rhythmusspannen auf das Fenster eines einzelnen Takts zu. */
function sliceRhythmSpansForBar(allSpans, barIdx, barTicks) {
  const bStart = barIdx * barTicks;
  const bEnd = bStart + barTicks;
  const segs = [];
  for (const sp of Array.from(allSpans || [])) {
    if (sp.end <= bStart || sp.start >= bEnd) continue;
    segs.push({
      start: Math.max(0, sp.start - bStart),
      end: Math.min(barTicks, sp.end - bStart),
      tiedIn: sp.start < bStart,
      tiedOut: sp.end > bEnd
    });
  }
  return segs;
}

function rhythmBarSegmentsEqual(aSegs, bSegs, { checkTiedIn = true, checkTiedOut = true } = {}) {
  if (!aSegs || !bSegs || aSegs.length !== bSegs.length) return false;
  for (let i = 0; i < aSegs.length; i++) {
    if (aSegs[i].start !== bSegs[i].start || aSegs[i].end !== bSegs[i].end) return false;
    if (checkTiedIn && Boolean(aSegs[i].tiedIn) !== Boolean(bSegs[i].tiedIn)) return false;
    if (checkTiedOut && Boolean(aSegs[i].tiedOut) !== Boolean(bSegs[i].tiedOut)) return false;
  }
  return true;
}

function rhythmSoundSpansEqual(aSpans, bSpans) {
  if (!aSpans || !bSpans || aSpans.length !== bSpans.length) return false;
  for (let i = 0; i < aSpans.length; i++) {
    if (aSpans[i].start !== bSpans[i].start || aSpans[i].end !== bSpans[i].end) return false;
  }
  return true;
}

/**
 * Wandelt einen Takt in das von scheduleRhythmBars erwartete Wiedergabe-Format
 * ({ offsets, durations } in Hauptpulsen) um. Gebundene Noten klingen nahtlos durch.
 */
function rhythmBarToPlaybackCell(events, ticksPerBeat) {
  const { spans } = rhythmBarToSoundSpans(events);
  return {
    offsets: spans.map(s => s.start / ticksPerBeat),
    durations: spans.map(s => (s.end - s.start) / ticksPerBeat)
  };
}

/**
 * Reine Bewertungsfunktion für das freie Rhythmusdiktat.
 * 1. Prüft zuerst taktweise Unter-/Überfüllung & unvollständige Triolen als Eingabeproblem
 *    (status: "invalid", ohne Fehlwertung).
 * 2. Vergleicht dann über taktübergreifende Klangspannen und ordnet Fehler lokal je Takt zu.
 */
function evaluateRhythmEntry(targetBars, draftBars, barTicks) {
  const count = targetBars?.length || 0;
  const invalidBars = [];
  for (let i = 0; i < count; i++) {
    const draft = Array.from(draftBars?.[i] || []);
    const total = getRhythmBarTotalTicks(draft);
    if (total < barTicks) {
      invalidBars.push({ bar: i, kind: "underfull", currentTicks: total, barTicks });
    } else if (total > barTicks) {
      invalidBars.push({ bar: i, kind: "overfull", currentTicks: total, barTicks });
    } else if (hasIncompleteRhythmTuplet(draft)) {
      invalidBars.push({ bar: i, kind: "incomplete-tuplet", currentTicks: total, barTicks });
    }
  }
  if (invalidBars.length > 0) {
    return {
      status: "invalid",
      invalidBars,
      firstInvalidBar: invalidBars[0].bar,
      wrongBars: [],
      barResults: Array.from({ length: count }, (_, i) => {
        const inv = invalidBars.find(item => item.bar === i);
        return inv ? inv.kind : "valid";
      })
    };
  }
  const targetAll = rhythmBarsToSoundSpans(targetBars, barTicks).spans;
  const draftAll = rhythmBarsToSoundSpans(draftBars, barTicks).spans;
  const tSlices = Array.from({ length: count }, (_, i) => sliceRhythmSpansForBar(targetAll, i, barTicks));
  const dSlices = Array.from({ length: count }, (_, i) => sliceRhythmSpansForBar(draftAll, i, barTicks));
  const coreOk = Array.from({ length: count }, (_, i) =>
    rhythmBarSegmentsEqual(tSlices[i], dSlices[i], { checkTiedIn: false, checkTiedOut: false })
  );
  const wrongBars = [];
  const barResults = [];
  for (let i = 0; i < count; i++) {
    let ok = rhythmBarSegmentsEqual(tSlices[i], dSlices[i]);
    if (!ok && coreOk[i]) {
      const onlyTiedOutMismatch = rhythmBarSegmentsEqual(tSlices[i], dSlices[i], { checkTiedIn: true, checkTiedOut: false });
      const onlyTiedInMismatch = rhythmBarSegmentsEqual(tSlices[i], dSlices[i], { checkTiedIn: false, checkTiedOut: true });
      const draftLast = draftBars[i]?.[draftBars[i].length - 1];
      const targetLast = targetBars[i]?.[targetBars[i].length - 1];
      // Wenn Takt i selbst korrekt gebunden ist, aber Takt i+1 falsch anfängt (z. B. Pause), liegt der Fehler in Takt i+1
      if (onlyTiedOutMismatch && Boolean(draftLast?.tiedToNext) === Boolean(targetLast?.tiedToNext) && i + 1 < count && !coreOk[i + 1]) {
        ok = true;
      }
      // Wenn nur der hereinkommende Bogen fehlt, weil in Takt i-1 der Haltebogen am Taktende vergessen wurde, liegt der Fehler in Takt i-1
      const prevDraftLast = i > 0 ? draftBars[i - 1]?.[draftBars[i - 1].length - 1] : null;
      const prevTargetLast = i > 0 ? targetBars[i - 1]?.[targetBars[i - 1].length - 1] : null;
      if (onlyTiedInMismatch && i > 0 && Boolean(prevDraftLast?.tiedToNext) !== Boolean(prevTargetLast?.tiedToNext)) {
        ok = true;
      }
    }
    barResults.push(ok ? "correct" : "wrong");
    if (!ok) wrongBars.push(i);
  }
  // Sicherheitsnetz: abweichende Gesamtspannen dürfen nie als „correct“ durchgehen
  if (wrongBars.length === 0 && !rhythmSoundSpansEqual(targetAll, draftAll)) {
    const firstDiff = tSlices.findIndex((ts, i) => !rhythmBarSegmentsEqual(ts, dSlices[i]));
    const idx = firstDiff >= 0 ? firstDiff : 0;
    barResults[idx] = "wrong";
    wrongBars.push(idx);
  }
  return {
    status: wrongBars.length === 0 ? "correct" : "wrong",
    invalidBars: [],
    firstInvalidBar: null,
    wrongBars,
    barResults
  };
}

// =====================================================================
// Aufgaben-Generator & Entwurfs-Verwaltung
// =====================================================================

function pickRhythmEntryLevelBars(level, preferredMeter = null) {
  const lvl = Math.max(1, Math.min(5, parseInt(level, 10) || 1));
  const cfg = RHYTHM_ENTRY_LEVEL_CONFIGS[lvl];
  const meterKey = preferredMeter && cfg.patternsByMeter[preferredMeter]
    ? preferredMeter
    : cfg.meters[Math.floor(Math.random() * cfg.meters.length)];
  const meter = RHYTHM_ENTRY_METERS[meterKey];
  const pool = cfg.patternsByMeter[meterKey];
  const chosen = [];
  for (let i = 0; i < cfg.barCount; i++) {
    const prevId = i > 0 ? chosen[i - 1].id : null;
    const eligible = pool.filter(p => !(i === 0 && p.noFirst) && p.id !== prevId);
    const list = eligible.length ? eligible : pool;
    chosen.push(list[Math.floor(Math.random() * list.length)]);
  }
  if (cfg.requireFeature && !chosen.some(p => p.feature === cfg.requireFeature)) {
    const featured = pool.filter(p => p.feature === cfg.requireFeature);
    if (featured.length) {
      const slot = Math.min(cfg.barCount - 1, Math.floor(Math.random() * cfg.barCount));
      chosen[slot] = featured[Math.floor(Math.random() * featured.length)];
    }
  }
  const targetBars = chosen.map(p => parseRhythmPatternTokens(p.tokens));
  // Stufe 5 (Prüfungs-Vorbereitung): gelegentlich eine Synkope über den Taktstrich einbauen
  if (lvl === 5 && targetBars.length >= 2 && Math.random() < 0.45) {
    const candidates = [];
    for (let i = 0; i < targetBars.length - 1; i++) {
      const last = targetBars[i][targetBars[i].length - 1];
      const nextFirst = targetBars[i + 1][0];
      if (last?.kind === "note" && (last.base === "eighth" || last.base === "quarter") && nextFirst?.kind === "note") {
        candidates.push(i);
      }
    }
    if (candidates.length) {
      const idx = candidates[Math.floor(Math.random() * candidates.length)];
      targetBars[idx][targetBars[idx].length - 1].tiedToNext = true;
    }
  }
  return { level: lvl, meter, noRests: cfg.noRests, patternIds: chosen.map(p => p.id), targetBars };
}

function createRhythmEntryExercise({ level, meterKey = null, targetBars = null, isTutorialDemo = false } = {}) {
  const lvl = Math.max(1, Math.min(5, parseInt(level, 10) || 1));
  const built = targetBars
    ? {
        level: lvl,
        meter: RHYTHM_ENTRY_METERS[meterKey || "4/4"],
        noRests: lvl === 5,
        patternIds: [],
        targetBars: cloneRhythmBars(targetBars)
      }
    : pickRhythmEntryLevelBars(lvl, meterKey);

  const count = built.targetBars.length;
  return {
    type: RHYTHM_ENTRY_MODE_ID,
    isRhythmEntry: true,
    isNotationEntry: false,
    isTutorialDemo: Boolean(isTutorialDemo),
    level: built.level,
    meterKey: built.meter.meterKey,
    beatsPerBar: built.meter.beatsPerBar,
    ticksPerBeat: built.meter.ticksPerBeat,
    barTicks: built.meter.barTicks,
    noRests: built.noRests,
    patternIds: built.patternIds,
    targetBars: built.targetBars,
    targetItem: { key: `${built.meter.meterKey}:${built.patternIds.join("|") || "custom"}` },
    draftBars: Array.from({ length: count }, () => []),
    activeBar: 0,
    selectedEventIndex: null, // null = letztes Element, -1 = vor dem ersten
    playingBar: null,
    restMode: false,
    dottedMode: false,
    undoStack: [],
    wrongBars: [],
    invalidBars: [],
    barResults: [],
    inputNotice: "",
    entryResult: "",
    entryError: "",
    hadWrongAttempt: false,
    streakCounted: false,
    isSolved: false
  };
}

function generateRhythmEntryExercise() {
  const level = Math.max(1, Math.min(5, parseInt(state.settings.notationDifficulty, 10) || 1));
  const ex = createRhythmEntryExercise({ level });
  state.currentExercise = ex;
  state.exerciseSolved = false;
  return ex;
}

function pushRhythmEntryUndo(ex) {
  if (!ex) return;
  ex.undoStack.push({
    draftBars: cloneRhythmBars(ex.draftBars),
    activeBar: ex.activeBar,
    selectedEventIndex: ex.selectedEventIndex,
    restMode: ex.restMode,
    dottedMode: ex.dottedMode
  });
  if (ex.undoStack.length > 60) ex.undoStack.shift();
}

function clearRhythmEntryTransientFeedback(ex) {
  if (!ex) return;
  ex.inputNotice = "";
  ex.entryError = "";
  ex.invalidBars = [];
  ex.wrongBars = [];
  ex.barResults = [];
}

function formatRhythmTicksAsBeats(ticks, ticksPerBeat) {
  const safeTicks = Math.max(0, Number(ticks) || 0);
  const whole = Math.floor(safeTicks / ticksPerBeat);
  const rem = safeTicks % ticksPerBeat;
  if (rem === 0) return String(whole);
  // Gängige Brüche für 12er- und 18er-Raster lesbar darstellen
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const g = gcd(rem, ticksPerBeat);
  const num = rem / g;
  const den = ticksPerBeat / g;
  const fracMap = { "1/2": "½", "1/3": "⅓", "2/3": "⅔", "1/4": "¼", "3/4": "¾" };
  const frac = fracMap[`${num}/${den}`] || `${num}/${den}`;
  return whole > 0 ? `${whole} ${frac}` : frac;
}

function getRhythmBarStatusText(ex, barIdx = ex.activeBar) {
  const bar = ex.draftBars[barIdx] || [];
  const used = getRhythmBarTotalTicks(bar);
  const max = ex.barTicks;
  const beatStr = formatRhythmTicksAsBeats(used, ex.ticksPerBeat);
  const maxStr = formatRhythmTicksAsBeats(max, ex.ticksPerBeat);
  if (used === max) {
    return tf("Takt {n} voll ({used}/{max})", "Bar {n} full ({used}/{max})", { n: barIdx + 1, used: beatStr, max: maxStr });
  }
  if (used > max) {
    return tf("Takt {n} überfüllt ({used}/{max})", "Bar {n} overfull ({used}/{max})", { n: barIdx + 1, used: beatStr, max: maxStr });
  }
  const remStr = formatRhythmTicksAsBeats(max - used, ex.ticksPerBeat);
  return tf("Takt {n}: {used}/{max} · noch {rem}", "Bar {n}: {used}/{max} · {rem} left", {
    n: barIdx + 1, used: beatStr, max: maxStr, rem: remStr
  });
}

// Ergebnis der letzten Prüfung je Takt; jede Eingabe löscht es wieder (clearRhythmEntryTransientFeedback)
function getRhythmEntryBarStatus(ex, barIdx) {
  const result = ex.barResults?.[barIdx];
  return result === "wrong" || result === "correct" ? result : "";
}

function getRhythmEntryBarLabel(ex, barIdx) {
  const status = getRhythmEntryBarStatus(ex, barIdx);
  return status
    ? formatEntryStatusLabel(tf("Takt {n}", "Bar {n}", { n: barIdx + 1 }), status)
    : getRhythmBarStatusText(ex, barIdx);
}

// Markiertes Element im aktiven Takt; -1: leerer Takt oder Eingabe vor dem ersten Element
function getRhythmEntrySelectedIndex(ex) {
  const count = ex.draftBars[ex.activeBar]?.length || 0;
  const idx = ex.selectedEventIndex;
  return Number.isInteger(idx) && idx >= -1 && idx < count ? idx : count - 1;
}

// Eine Achteltriole gehört zusammen: Anfang und Ende der Dreiergruppe um idx, sonst das einzelne Element
function getRhythmEntryGroupRange(bar, idx) {
  if (bar[idx]?.tuplet !== 3) return { start: idx, end: idx };
  let runStart = idx;
  let runEnd = idx;
  while (bar[runStart - 1]?.tuplet === 3) runStart--;
  while (bar[runEnd + 1]?.tuplet === 3) runEnd++;
  if ((runEnd - runStart + 1) % 3 !== 0) return { start: idx, end: idx };
  const start = runStart + Math.floor((idx - runStart) / 3) * 3;
  return { start, end: start + 2 };
}

// Neue Elemente kommen hinter das markierte (ohne Auswahl also ans Taktende), nie mitten in eine Triole
function insertRhythmEntryEvents(ex, events) {
  const bar = ex.draftBars[ex.activeBar];
  const idx = getRhythmEntrySelectedIndex(ex);
  const at = idx < 0 ? 0 : getRhythmEntryGroupRange(bar, idx).end + 1;
  bar.splice(at, 0, ...events);
  ex.selectedEventIndex = at + events.length - 1;
}

function selectRhythmEntryEvent(ex, barIdx, eventIdx) {
  if (!ex || !ex.isRhythmEntry || ex.entryResult) return false;
  const bar = ex.draftBars[barIdx];
  if (!bar?.[eventIdx]) return false;
  if (barIdx === ex.activeBar && eventIdx === getRhythmEntrySelectedIndex(ex)) return false;
  ex.activeBar = barIdx;
  ex.selectedEventIndex = eventIdx;
  ex.inputNotice = "";
  if (state.currentExercise === ex) {
    renderRhythmEntryView({ ex });
    renderRhythmEntryControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
    const barLabel = formatEntryStatusLabel(tf("Takt {n}", "Bar {n}", { n: barIdx + 1 }), getRhythmEntryBarStatus(ex, barIdx));
    announceForScreenReader(formatEntrySelectionLabel(describeRhythmEvent(bar[eventIdx]), eventIdx, bar.length, barLabel));
  }
  return true;
}

// Pfeil links/rechts: Note für Note, am Taktende weiter in den Nachbartakt
function moveRhythmEntrySelection(ex, dir) {
  if (!ex || !ex.isRhythmEntry || ex.entryResult) return false;
  const next = stepEntrySelection(ex.draftBars, ex.activeBar, getRhythmEntrySelectedIndex(ex), dir);
  return next.event == null ? selectRhythmEntryBar(ex, next.bar) : selectRhythmEntryEvent(ex, next.bar, next.event);
}

function selectRhythmEntryBar(ex, barIdx) {
  if (!ex || !ex.isRhythmEntry) return false;
  const next = Math.max(0, Math.min(ex.targetBars.length - 1, Number(barIdx) || 0));
  if (next === ex.activeBar) return false;
  ex.activeBar = next;
  ex.selectedEventIndex = null;
  ex.inputNotice = "";
  if (state.currentExercise === ex) {
    renderRhythmEntryView({ ex });
    renderRhythmEntryControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
    announceForScreenReader(getRhythmEntryBarLabel(ex, next));
  }
  return true;
}

function toggleRhythmEntryRestMode(ex) {
  if (!ex || !ex.isRhythmEntry || ex.entryResult) return;
  ex.restMode = !ex.restMode;
  ex.inputNotice = "";
  if (state.currentExercise === ex) {
    renderRhythmEntryControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
    announceForScreenReader(ex.restMode ? tr("Pause aktiv", "Rest mode on") : tr("Note aktiv", "Note mode on"));
  }
}

function toggleRhythmEntryDottedMode(ex) {
  if (!ex || !ex.isRhythmEntry || ex.entryResult) return;
  ex.dottedMode = !ex.dottedMode;
  ex.inputNotice = "";
  if (state.currentExercise === ex) {
    renderRhythmEntryControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
    announceForScreenReader(ex.dottedMode ? tr("Punktierung aktiv", "Dotted value on") : tr("Punktierung aus", "Dotted value off"));
  }
}

function toggleRhythmEntryTie(ex) {
  if (!ex || !ex.isRhythmEntry || ex.entryResult) return false;
  const bar = ex.draftBars[ex.activeBar];
  const selected = bar?.[getRhythmEntrySelectedIndex(ex)];
  if (!selected || selected.kind !== "note") {
    ex.inputNotice = tr("Wähle zuerst eine Note.", "Select a note first.");
    if (state.currentExercise === ex) {
      renderRhythmEntryStage(ex);
      announceForScreenReader(ex.inputNotice);
    }
    return false;
  }
  pushRhythmEntryUndo(ex);
  clearRhythmEntryTransientFeedback(ex);
  selected.tiedToNext = !selected.tiedToNext;
  if (state.currentExercise === ex) {
    renderRhythmEntryView({ ex });
    renderRhythmEntryControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
    announceForScreenReader(selected.tiedToNext ? tr("Haltebogen gesetzt", "Tie added") : tr("Haltebogen entfernt", "Tie removed"));
  }
  return true;
}

function appendRhythmEntryValue(ex, base, options = {}) {
  if (!ex || !ex.isRhythmEntry || ex.entryResult) return false;
  const baseTicks = RHYTHM_ENTRY_BASE_TICKS[base];
  if (!baseTicks) return false;
  const isRest = options.kind ? options.kind === "rest" : Boolean(ex.restMode);
  const wantDot = options.dotted != null ? Boolean(options.dotted) : Boolean(ex.dottedMode);
  const dotted = wantDot && RHYTHM_ENTRY_DOTTABLE.includes(base);
  const ticks = dotted ? Math.round(baseTicks * 1.5) : baseTicks;

  if (wantDot && !dotted) {
    ex.inputNotice = tr("Punktierung gilt für Halbe, Viertel und Achtel.", "Dots apply to half, quarter and eighth values.");
    if (state.currentExercise === ex) {
      renderRhythmEntryStage(ex);
      announceForScreenReader(ex.inputNotice);
    }
    return false;
  }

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
      renderRhythmEntryStage(ex);
      renderRhythmEntryView({ ex });
      announceForScreenReader(ex.inputNotice);
    }
    return false;
  }

  pushRhythmEntryUndo(ex);
  clearRhythmEntryTransientFeedback(ex);
  insertRhythmEntryEvents(ex, [{
    kind: isRest ? "rest" : "note",
    base,
    dotted,
    tuplet: null,
    ticks,
    tiedToNext: false
  }]);
  // Punktierung nach dem Einfügen zurücksetzen, damit Folgeeingaben unpunktiert bleiben.
  if (dotted && options.dotted == null) ex.dottedMode = false;
  if (state.currentExercise === ex) {
    renderRhythmEntryView({ ex });
    renderRhythmEntryControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
    announceForScreenReader(getRhythmBarStatusText(ex, ex.activeBar));
  }
  return true;
}

/**
 * Fügt eine vollständige Achteltriole (3 × 4 = 12 Ticks) im 12er-Raster ein.
 * Im Pausenmodus werden 3 Triolen-Achtelpausen (oder bei normaler Note 3 Triolen-Achtel) gesetzt.
 */
function appendRhythmEntryTriplet(ex, options = {}) {
  if (!ex || !ex.isRhythmEntry || ex.entryResult) return false;
  const isRest = options.kind ? options.kind === "rest" : Boolean(ex.restMode);
  const count = options.single ? 1 : 3;
  const needed = count * 4;
  const bar = ex.draftBars[ex.activeBar];
  const used = getRhythmBarTotalTicks(bar);
  if (used + needed > ex.barTicks) {
    const rem = ex.barTicks - used;
    ex.inputNotice = rem <= 0
      ? tf("Takt {n} ist bereits voll.", "Bar {n} is already full.", { n: ex.activeBar + 1 })
      : tf("Triole passt nicht mehr in Takt {n} (noch {rem} frei).", "Triplet does not fit in bar {n} ({rem} left).", {
          n: ex.activeBar + 1, rem: formatRhythmTicksAsBeats(rem, ex.ticksPerBeat)
        });
    if (state.currentExercise === ex) {
      renderRhythmEntryStage(ex);
      renderRhythmEntryView({ ex });
      announceForScreenReader(ex.inputNotice);
    }
    return false;
  }
  pushRhythmEntryUndo(ex);
  clearRhythmEntryTransientFeedback(ex);
  insertRhythmEntryEvents(ex, Array.from({ length: count }, () => ({
    kind: isRest ? "rest" : "note",
    base: "eighth",
    dotted: false,
    tuplet: 3,
    ticks: 4,
    tiedToNext: false
  })));
  if (ex.dottedMode) ex.dottedMode = false;
  if (state.currentExercise === ex) {
    renderRhythmEntryView({ ex });
    renderRhythmEntryControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
    announceForScreenReader(getRhythmBarStatusText(ex, ex.activeBar));
  }
  return true;
}

function deleteLastRhythmEntryEvent(ex) {
  if (!ex || !ex.isRhythmEntry || ex.entryResult) return false;
  const bar = ex.draftBars[ex.activeBar];
  if (!bar || bar.length === 0) return false;
  pushRhythmEntryUndo(ex);
  clearRhythmEntryTransientFeedback(ex);
  // Markiertes Element entfernen, eine Triole im Ganzen, damit keine 8-Tick-Reste entstehen. Danach ist das Element davor
  // markiert, damit die nächste Eingabe an derselben Stelle landet. Vor dem ersten Element fällt das folgende weg.
  const { start, end } = getRhythmEntryGroupRange(bar, Math.max(0, getRhythmEntrySelectedIndex(ex)));
  bar.splice(start, end - start + 1);
  ex.selectedEventIndex = start - 1;
  if (start > 0 && bar[start]?.kind !== "note") bar[start - 1].tiedToNext = false;
  if (state.currentExercise === ex) {
    renderRhythmEntryView({ ex });
    renderRhythmEntryControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
    announceForScreenReader([
      getRhythmBarStatusText(ex, ex.activeBar),
      start === 0 && bar.length ? tr("Eingabe am Taktanfang", "Input at the start of the bar") : ""
    ].filter(Boolean).join(" · "));
  }
  return true;
}

function undoRhythmEntry(ex) {
  if (!ex || !ex.isRhythmEntry || ex.entryResult || !ex.undoStack.length) return false;
  const snap = ex.undoStack.pop();
  ex.draftBars = cloneRhythmBars(snap.draftBars);
  ex.activeBar = Math.max(0, Math.min(ex.targetBars.length - 1, snap.activeBar));
  ex.selectedEventIndex = snap.selectedEventIndex ?? null;
  ex.restMode = Boolean(snap.restMode);
  ex.dottedMode = Boolean(snap.dottedMode);
  clearRhythmEntryTransientFeedback(ex);
  if (state.currentExercise === ex) {
    renderRhythmEntryView({ ex });
    renderRhythmEntryControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
    announceForScreenReader(tr("Rückgängig", "Undo") + " · " + getRhythmBarStatusText(ex, ex.activeBar));
  }
  return true;
}

// =====================================================================
// Prüfen, Überspringen & Weiter
// =====================================================================

function formatRhythmEntryInvalidMessage(ex, invalidInfo) {
  if (!invalidInfo) return "";
  const n = invalidInfo.bar + 1;
  if (invalidInfo.kind === "overfull") {
    return tf("Takt {n} ist zu lang – entferne bitte zu viel notierte Dauer.", "Bar {n} is overfull — please remove extra duration.", { n });
  }
  if (invalidInfo.kind === "incomplete-tuplet") {
    return tf("Takt {n} enthält eine unvollständige Triole.", "Bar {n} has an incomplete triplet.", { n });
  }
  const rem = formatRhythmTicksAsBeats(invalidInfo.barTicks - invalidInfo.currentTicks, ex.ticksPerBeat);
  return tf("Takt {n} ist noch nicht voll (noch {rem} offen).", "Bar {n} is not full yet ({rem} left).", { n, rem });
}

function finishRhythmEntry(ex, skip = false) {
  if (!ex || !ex.isRhythmEntry || ex !== state.currentExercise || state.exam?.active || ex.entryResult) return null;
  if (ex.isTutorialDemo && typeof _exTutorial === "object" && _exTutorial.phase !== "guided-act") return null;

  if (!skip) {
    const evalRes = evaluateRhythmEntry(ex.targetBars, ex.draftBars, ex.barTicks);
    if (evalRes.status === "invalid") {
      // Eingabeproblem vor dem Prüfen: keine Fehlwertung, kein Streak-Verlust!
      ex.invalidBars = evalRes.invalidBars;
      ex.wrongBars = [];
      ex.barResults = evalRes.barResults;
      if (ex.activeBar !== evalRes.firstInvalidBar) ex.selectedEventIndex = null;
      ex.activeBar = evalRes.firstInvalidBar;
      ex.inputNotice = formatRhythmEntryInvalidMessage(ex, evalRes.invalidBars[0]);
      ex.entryError = "";
      renderRhythmEntryView({ ex });
      renderRhythmEntryControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
      announceForScreenReader(ex.inputNotice);
      queueFitExerciseLayout(false);
      return evalRes;
    }

    if (evalRes.status === "wrong") {
      ex.invalidBars = [];
      ex.wrongBars = evalRes.wrongBars;
      ex.barResults = evalRes.barResults;
      if (ex.activeBar !== evalRes.wrongBars[0]) ex.selectedEventIndex = null;
      ex.activeBar = evalRes.wrongBars[0];
      ex.inputNotice = "";
      ex.entryError = "wrong";
      if (!ex.isTutorialDemo) {
        recordExerciseWrongAnswer(ex);
      }
      renderRhythmEntryView({ ex });
      renderRhythmEntryControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
      announceForScreenReader(formatEntryWrongBars(evalRes.wrongBars));
      queueFitExerciseLayout(false);
      return evalRes;
    }
  }

  // Erfolg oder Überspringen
  stopPlayback();
  ex.invalidBars = [];
  ex.wrongBars = [];
  ex.inputNotice = "";
  ex.entryError = "";
  ex.entryResult = skip ? "skip" : "correct";
  ex.isSolved = !skip;
  state.exerciseSolved = !skip;
  ex.barResults = ex.targetBars.map(() => (skip ? "skip" : "correct"));

  renderRhythmEntryView({ ex });
  if (ex.isTutorialDemo) {
    prepareAudioNonBlocking();
    completeGuidedTileAct(ex, getTutorialRecipe(getTutorialGroupId(ex)), null);
    return { status: ex.entryResult };
  }

  if (skip) {
    resetExerciseStreakOnAttempt(ex);
    if (typeof notePracticeMixSkipped === "function") notePracticeMixSkipped(ex);
  } else {
    const streak = recordExerciseStreakSuccess(ex);
    triggerCelebrationFeedback(null, { isMilestone: streak.isMilestone });
    advanceExerciseScaffoldStep(ex);
  }

  const withAudio = shouldPlayCorrectAnswerAudio();
  if (withAudio) {
    prepareAudioNonBlocking();
    playRhythmEntry({ ex, forceSimple: true });
  }
  updatePlayButtonUI(state.isPlaying);
  renderRhythmEntryControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
  renderRhythmEntryStage(ex);
  document.querySelector("[data-entry-check]")?.focus({ preventScroll: true });
  announceForScreenReader(
    (skip ? tr("Übersprungen – Musterlösung angezeigt.", "Skipped — solution shown.") : tr("Richtig!", "Correct!"))
    + " " + rhythmEntryDescription(ex)
  );
  queueFitExerciseLayout(false);
  if (!skip && !withAudio) scheduleRhythmEntryAdvance(ex, false);
  return { status: ex.entryResult };
}

function scheduleRhythmEntryAdvance(ex, withAudio) {
  if (!state.settings.autoNextAfterCorrect || ex.isTutorialDemo || ex.entryResult !== "correct") return;
  const target = ex.targetItem;
  const delay = withAudio ? 500 : 1100;
  audioEngine.registerTimer(() => {
    if (state.currentView !== "exercise" || state.exam?.active || !state.settings.autoNextAfterCorrect) return;
    if (state.currentExercise === ex && ex.targetItem === target) advanceRhythmEntry(ex);
  }, holdForStageMoment(delay));
}

function advanceRhythmEntry(ex) {
  if (!ex || !ex.isRhythmEntry || ex !== state.currentExercise || !ex.entryResult) return;
  stopPlayback();
  if (typeof state.practiceMix?.active === "boolean" && state.practiceMix.active && !state.exam?.active) {
    if (typeof isPracticeMixStepFinished === "function" && isPracticeMixStepFinished(state.practiceMix)) {
      if (state.practiceMix.finishing || state.practiceMix.stepIdx >= state.practiceMix.steps.length - 1) {
        completePracticeMix();
        return;
      }
    }
  }
  generateExercise();
  document.querySelector(".rhythm-entry-values button")?.focus({ preventScroll: true });
}

function skipRhythmEntry() {
  const ex = state.currentExercise;
  if (!ex || !ex.isRhythmEntry) return;
  if (ex.entryResult) {
    advanceRhythmEntry(ex);
  } else {
    finishRhythmEntry(ex, true);
  }
}

// =====================================================================
// Wiedergabe mit planRhythmBars & Audio-Disziplin
// =====================================================================

function getRhythmEntryPlaybackCells(ex) {
  return ex.targetBars.map(bar => rhythmBarToPlaybackCell(bar, ex.ticksPerBeat));
}

/**
 * Plant die Wiedergabe eines Rhythmusdiktats inkl. taktübergreifender Haltebögen:
 * zusammenhängende Takt-Läufe spielen übergebundene Noten ohne Neuanschlag durch,
 * isolierte Einzeltakte setzen einen aus dem Vortakt hereingehaltenen Ton weich am Taktanfang an.
 */
function scheduleRhythmEntryPlan(plan, targetBars, barTicks, beats, ticksPerBeat, beatMs, base, currentId) {
  const pulses = [];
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
    if (isContiguous) {
      curRun.bars.push(entry);
    } else {
      curRun = { bars: [entry] };
      runs.push(curRun);
    }
  }
  for (const run of runs) {
    const startBeat = run.bars[0].start;
    const firstBarIdx = run.bars[0].index;
    const runBars = run.bars.map(item => targetBars[item.index] || []);
    const { spans } = rhythmBarsToSoundSpans(runBars, barTicks);
    const prevBar = firstBarIdx > 0 ? targetBars[firstBarIdx - 1] : null;
    const prevLast = prevBar?.[prevBar.length - 1];
    const startsTiedFromPrevBar = Boolean(prevLast?.kind === "note" && prevLast.tiedToNext && runBars[0]?.[0]?.kind === "note");
    spans.forEach((sp, spIdx) => {
      const offsetBeats = sp.start / ticksPerBeat;
      const durBeats = (sp.end - sp.start) / ticksPerBeat;
      const ms = (startBeat + offsetBeats) * beatMs;
      const velocity = (spIdx === 0 && sp.start === 0 && startsTiedFromPrevBar) ? 0.72 : 0.88;
      audioEngine.registerTimer(() => {
        if (audioEngine.playbackId !== currentId) return;
        audioEngine.playStep(["C5"], durBeats * beatMs / 1000 * 0.92, null, "melody-note",
          { atTime: base + ms / 1000, velocity });
      }, Math.max(0, ms - 110));
    });
  }
  audioEngine.playRhythmSequence(pulses, base);
}

function playRhythmEntry({ ex = state.currentExercise, currentId = audioEngine.playbackId, singleIndex = null, forceSimple = false } = {}) {
  if (!ex || !ex.isRhythmEntry) return;
  const target = ex.targetItem;
  const beatMs = 60000 / (state.activeBpm || 90);
  const beats = ex.beatsPerBar;
  const guided = !forceSimple && singleIndex === null && Boolean(state.settings.rhythmDictationGuided) && !state.exam?.active && !ex.isTutorialDemo && !ex.entryResult;
  const plan = planRhythmBars(ex.targetBars.length, beats, guided, singleIndex);

  state.isPlaying = true;
  updatePlayButtonUI(true);
  ex.playingBar = null;
  const valid = () => state.isPlaying && state.currentExercise === ex && ex.targetItem === target && audioEngine.playbackId === currentId;

  const setPlayingBar = idx => {
    ex.playingBar = idx;
    const panel = document.getElementById("rhythmEntryPanel");
    if (!panel) return;
    panel.querySelectorAll("[data-rhythm-bar]").forEach(el => {
      el.classList.toggle("is-playing", idx !== null && Number(el.dataset.rhythmBar) === idx);
    });
  };

  setPlayingBar(null);
  scheduleRhythmEntryPlan(plan, ex.targetBars, ex.barTicks, beats, ex.ticksPerBeat, beatMs, getAudioClockSec() + 0.04, currentId);

  const at = (beat, fn) => audioEngine.registerTimer(() => {
    if (valid()) fn();
  }, 40 + Math.round(beat * beatMs));

  for (const { index, start } of plan.bars) {
    if (index === null) {
      for (let b = 0; b < beats; b++) {
        at(start + b, () => {
          setCentralStageMode("stage-playing");
          updateStageMascot("listening");
          document.getElementById("stageSubtext").textContent = `${tr("Metronom", "Metronome")} · ${ex.meterKey}`;
          document.getElementById("stageMainText").textContent = `${b + 1} / ${beats}`;
          document.getElementById("stageFunctionText").textContent = rhythmEntryPrompt();
        });
      }
      continue;
    }
    at(start, () => {
      setPlayingBar(index);
      setCentralStageMode(ex.entryResult ? "stage-playing" : "stage-target");
      updateStageMascot("listening");
      document.getElementById("stageSubtext").textContent = `${ex.meterKey} · ${tf("Takt {n}", "Bar {n}", { n: index + 1 })} / ${ex.targetBars.length}`;
      document.getElementById("stageMainText").textContent = ex.entryResult
        ? (ex.entryResult === "skip" ? tr("Musterlösung", "Solution") : tr("Richtig!", "Correct!"))
        : tf("Takt {n}", "Bar {n}", { n: index + 1 });
      document.getElementById("stageFunctionText").textContent = singleIndex !== null
        ? tr("Einzelner Takt wird vorgespielt.", "Playing single bar.")
        : rhythmEntryPrompt();
    });
    at(start + beats, () => setPlayingBar(null));
  }

  at(plan.totalBeats, () => {
    setPlayingBar(null);
    state.isPlaying = false;
    updatePlayButtonUI(false);
    if (ex.isTutorialDemo && typeof onExerciseTutorialPlaybackEnded === "function") {
      onExerciseTutorialPlaybackEnded(ex);
    } else {
      renderRhythmEntryStage(ex);
      if (ex.entryResult === "correct") scheduleRhythmEntryAdvance(ex, true);
    }
  });
}

function playRhythmEntrySingleBar(barIdx = null) {
  const ex = state.currentExercise;
  if (!ex || !ex.isRhythmEntry) return;
  if (state.listenOnly?.active) setListenOnlyMode(false, { keepPlayback: true });
  const idx = typeof barIdx === "number" ? barIdx : ex.activeBar;
  if (idx < 0 || idx >= ex.targetBars.length) return;
  if (typeof _playRequestGen === "number") ++_playRequestGen;
  prepareAudioNonBlocking();
  audioEngine.stopPlayback();
  playRhythmEntry({ ex, currentId: audioEngine.playbackId, singleIndex: idx });
}

function playRhythmEntryMetronome() {
  const ex = state.currentExercise;
  if (!ex || !ex.isRhythmEntry) return;
  prepareAudioNonBlocking();
  audioEngine.playRhythmSequence(getDictationPulse(ex.beatsPerBar, 60000 / (state.activeBpm || 90)));
}

// =====================================================================
// 1-Linien-Rhythmuszeile (SVG)
// =====================================================================

function computeRhythmBarEventPositions(events, barTicks, xStart, xEnd) {
  const n = events.length;
  if (!n) return [];
  const span = Math.max(20, xEnd - xStart);
  let cursor = 0;
  const raw = events.map(ev => {
    const pos = xStart + (cursor / Math.max(barTicks, 1)) * span;
    cursor += ev.ticks;
    return pos;
  });
  // Mindestabstand sichern, damit dichte 16tel/Triolen nicht kollidieren
  const minStep = Math.min(14, span / Math.max(n, 1));
  const xs = [...raw];
  for (let i = 1; i < n; i++) {
    if (xs[i] < xs[i - 1] + minStep) xs[i] = xs[i - 1] + minStep;
  }
  const overflow = xs[n - 1] - (xEnd - 4);
  if (overflow > 0) {
    const first = xs[0];
    const avail = Math.max(8, (xEnd - 4) - first);
    const curSpan = Math.max(1, xs[n - 1] - first);
    for (let i = 0; i < n; i++) {
      xs[i] = first + ((xs[i] - first) / curSpan) * avail;
    }
  }
  return xs;
}

function buildRhythmRestSvg(ev, cx, lineY) {
  const parts = [];
  if (ev.base === "whole") {
    parts.push(`<rect x="${(cx - 5).toFixed(1)}" y="${lineY.toFixed(1)}" width="10" height="4.4" fill="currentColor"/>`);
  } else if (ev.base === "half") {
    parts.push(`<rect x="${(cx - 5).toFixed(1)}" y="${(lineY - 4.4).toFixed(1)}" width="10" height="4.4" fill="currentColor"/>`);
  } else if (ev.base === "quarter") {
    const ox = cx - 23.5;
    const oy = lineY - 15;
    parts.push(`<path d="M${(ox + 22).toFixed(1)} ${(oy + 5.5).toFixed(1)} L${(ox + 26.2).toFixed(1)} ${(oy + 10.5).toFixed(1)} L${(ox + 21.6).toFixed(1)} ${(oy + 14.5).toFixed(1)} L${(ox + 26.2).toFixed(1)} ${(oy + 19.5).toFixed(1)} C${(ox + 22.8).toFixed(1)} ${(oy + 19.5).toFixed(1)} ${(ox + 21).toFixed(1)} ${(oy + 21.5).toFixed(1)} ${(ox + 23.4).toFixed(1)} ${(oy + 24).toFixed(1)}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`);
  } else if (ev.base === "eighth") {
    parts.push(`<circle cx="${(cx - 2.2).toFixed(1)}" cy="${(lineY - 6.5).toFixed(1)}" r="2" fill="currentColor"/>`);
    parts.push(`<path d="M${(cx - 1.5).toFixed(1)} ${(lineY - 5.5).toFixed(1)} Q${(cx + 2.5).toFixed(1)} ${(lineY - 5).toFixed(1)} ${(cx + 3.2).toFixed(1)} ${(lineY - 8).toFixed(1)} L${(cx - 1.2).toFixed(1)} ${(lineY + 7.5).toFixed(1)}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/>`);
  } else {
    parts.push(`<circle cx="${(cx - 2.4).toFixed(1)}" cy="${(lineY - 8.5).toFixed(1)}" r="1.8" fill="currentColor"/>`);
    parts.push(`<circle cx="${(cx - 3.6).toFixed(1)}" cy="${(lineY - 3).toFixed(1)}" r="1.8" fill="currentColor"/>`);
    parts.push(`<path d="M${(cx - 1.5).toFixed(1)} ${(lineY - 7.5).toFixed(1)} Q${(cx + 2.5).toFixed(1)} ${(lineY - 7).toFixed(1)} ${(cx + 3.4).toFixed(1)} ${(lineY - 10).toFixed(1)} L${(cx - 1.8).toFixed(1)} ${(lineY + 8).toFixed(1)}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" fill="none"/>`);
    parts.push(`<path d="M${(cx - 2.6).toFixed(1)} ${(lineY - 2).toFixed(1)} Q${(cx + 1.2).toFixed(1)} ${(lineY - 1.5).toFixed(1)} ${(cx + 2).toFixed(1)} ${(lineY - 4.4).toFixed(1)}" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/>`);
  }
  if (ev.dotted) {
    parts.push(`<circle cx="${(cx + 6.8).toFixed(1)}" cy="${(lineY - 3.5).toFixed(1)}" r="1.5" fill="currentColor"/>`);
  }
  return parts.join("");
}

// selectedIndex: markiertes Element (-1 = Einfügestelle am Taktanfang, null = nichts). interactive: Elemente einzeln antippbar
function buildRhythmBarEventsSvg(events, { ticksPerBeat, barTicks, xStart, xEnd, lineY, selectedIndex = null, interactive = false, crossBarTieIn = false, crossBarTieOut = false, barLeftX = null, barRightX = null }) {
  if (!events.length) return "";
  const xs = computeRhythmBarEventPositions(events, barTicks, xStart, xEnd);
  const stemTopY = lineY - 27;
  const parts = [];
  // Marke und Tippfläche je Element: bis zur Mitte zum Nachbarn, höchstens 13 zu jeder Seite
  const spans = xs.map((x, i) => {
    const left = Math.max(i > 0 ? (xs[i - 1] + x) / 2 : xStart - 9, x - 13);
    const right = Math.min(i < xs.length - 1 ? (x + xs[i + 1]) / 2 : xEnd + 8, x + 13);
    return { left, width: Math.max(8, right - left) };
  });
  if (selectedIndex === -1) {
    parts.push(`<line class="rhythm-entry-caret" x1="${(xs[0] - 7.5).toFixed(1)}" y1="${stemTopY.toFixed(1)}" x2="${(xs[0] - 7.5).toFixed(1)}" y2="${(lineY + 10).toFixed(1)}"/>`);
  } else if (selectedIndex != null && spans[selectedIndex]) {
    const width = Math.min(17, spans[selectedIndex].width);
    parts.push(`<rect class="melody-dict-event-focus" x="${(xs[selectedIndex] + 1 - width / 2).toFixed(1)}" y="${(stemTopY - 2).toFixed(1)}" width="${width.toFixed(1)}" height="42" rx="4"/>`);
  }
  const starts = [];
  let cursor = 0;
  for (const ev of events) {
    starts.push(cursor);
    cursor += ev.ticks;
  }

  // Balken-Gruppen bestimmen (innerhalb desselben Hauptpulses, Triolen separat in 3er-Gruppen)
  const beamed = new Set();
  const beamGroups = [];
  let i = 0;
  while (i < events.length) {
    const ev = events[i];
    if (ev.kind === "note" && (ev.base === "eighth" || ev.base === "sixteenth")) {
      const beatIdx = Math.floor(starts[i] / ticksPerBeat);
      const isTriplet = ev.tuplet === 3;
      const group = [i];
      let j = i + 1;
      while (j < events.length) {
        const nxt = events[j];
        if (nxt.kind !== "note" || (nxt.base !== "eighth" && nxt.base !== "sixteenth")) break;
        if ((nxt.tuplet === 3) !== isTriplet) break;
        if (isTriplet) {
          if (group.length >= 3) break;
        } else if (Math.floor(starts[j] / ticksPerBeat) !== beatIdx) {
          break;
        }
        group.push(j);
        j++;
      }
      if (group.length >= 2) {
        beamGroups.push({ indices: group, isTriplet });
        group.forEach(idx => beamed.add(idx));
      }
      i = j;
    } else {
      i++;
    }
  }

  // Notenköpfe, Hälse, Pausen, Punkte, Fähnchen & Haltebögen
  events.forEach((ev, idx) => {
    const cx = xs[idx];
    if (ev.kind === "rest") {
      parts.push(buildRhythmRestSvg(ev, cx, lineY));
      return;
    }
    const isHollow = ev.base === "whole" || ev.base === "half";
    const rx = ev.base === "whole" ? 4.8 : 3.9;
    const ry = ev.base === "whole" ? 3.0 : 2.6;
    if (isHollow) {
      parts.push(`<ellipse cx="${cx.toFixed(1)}" cy="${lineY.toFixed(1)}" rx="${rx}" ry="${ry}" transform="rotate(-16 ${cx.toFixed(1)} ${lineY.toFixed(1)})" fill="var(--surface-card, #fff)" stroke="currentColor" stroke-width="1.7"/>`);
    } else {
      parts.push(`<ellipse cx="${cx.toFixed(1)}" cy="${lineY.toFixed(1)}" rx="${rx}" ry="${ry}" transform="rotate(-18 ${cx.toFixed(1)} ${lineY.toFixed(1)})" fill="currentColor"/>`);
    }
    if (ev.base !== "whole") {
      const sx = cx + 3.4;
      parts.push(`<line x1="${sx.toFixed(1)}" y1="${(lineY - 0.8).toFixed(1)}" x2="${sx.toFixed(1)}" y2="${stemTopY.toFixed(1)}" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"/>`);
      if ((ev.base === "eighth" || ev.base === "sixteenth") && !beamed.has(idx)) {
        parts.push(`<path d="M${sx.toFixed(1)} ${stemTopY.toFixed(1)} Q${(sx + 6.5).toFixed(1)} ${(stemTopY + 3.5).toFixed(1)} ${(sx + 3.6).toFixed(1)} ${(stemTopY + 10.5).toFixed(1)}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/>`);
        if (ev.base === "sixteenth") {
          parts.push(`<path d="M${sx.toFixed(1)} ${(stemTopY + 5).toFixed(1)} Q${(sx + 6.5).toFixed(1)} ${(stemTopY + 8.5).toFixed(1)} ${(sx + 3.6).toFixed(1)} ${(stemTopY + 15).toFixed(1)}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/>`);
        }
      }
    }
    if (ev.dotted) {
      parts.push(`<circle cx="${(cx + 7.2).toFixed(1)}" cy="${(lineY - 4.2).toFixed(1)}" r="1.5" fill="currentColor"/>`);
    }
    if (idx === 0 && crossBarTieIn) {
      const lx = barLeftX != null ? barLeftX : (xStart - 10);
      const midX = (lx + cx) / 2;
      parts.push(`<path class="rhythm-entry-tie is-cross-bar-in" d="M${lx.toFixed(1)} ${(lineY + 7.2).toFixed(1)} Q${midX.toFixed(1)} ${(lineY + 11.2).toFixed(1)} ${(cx - 1.5).toFixed(1)} ${(lineY + 4.8).toFixed(1)}" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" fill="none"/>`);
    }
    if (ev.tiedToNext) {
      const next = events[idx + 1];
      if (next && next.kind === "note") {
        const nx = xs[idx + 1];
        const midX = (cx + nx) / 2;
        const arcY = lineY + 11.5;
        parts.push(`<path class="rhythm-entry-tie" d="M${(cx + 1.5).toFixed(1)} ${(lineY + 4.8).toFixed(1)} Q${midX.toFixed(1)} ${arcY.toFixed(1)} ${(nx - 1.5).toFixed(1)} ${(lineY + 4.8).toFixed(1)}" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" fill="none"/>`);
      } else if (idx === events.length - 1 && crossBarTieOut) {
        const rxEnd = barRightX != null ? barRightX : (xEnd + 9);
        const midX = (cx + rxEnd) / 2;
        parts.push(`<path class="rhythm-entry-tie is-cross-bar" d="M${(cx + 1.5).toFixed(1)} ${(lineY + 4.8).toFixed(1)} Q${midX.toFixed(1)} ${(lineY + 11.2).toFixed(1)} ${rxEnd.toFixed(1)} ${(lineY + 7.2).toFixed(1)}" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" fill="none"/>`);
      } else {
        // Offener Haltebogen-Ansatz für die nächste einzugebende Note
        parts.push(`<path class="rhythm-entry-tie is-pending" d="M${(cx + 1.8).toFixed(1)} ${(lineY + 4.8).toFixed(1)} Q${(cx + 8).toFixed(1)} ${(lineY + 10).toFixed(1)} ${(cx + 13).toFixed(1)} ${(lineY + 6.5).toFixed(1)}" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2.5 2" stroke-linecap="round" fill="none"/>`);
      }
    }
  });

  // Balken zeichnen (1. Balken für Achtel/16tel, 2. Balken + Teilbalken für 16tel)
  for (const group of beamGroups) {
    const idxs = group.indices;
    const x1 = xs[idxs[0]] + 3.4;
    const x2 = xs[idxs[idxs.length - 1]] + 3.4;
    parts.push(`<line class="rhythm-entry-beam" x1="${x1.toFixed(1)}" y1="${(stemTopY + 1.2).toFixed(1)}" x2="${x2.toFixed(1)}" y2="${(stemTopY + 1.2).toFixed(1)}" stroke="currentColor" stroke-width="2.9" stroke-linecap="butt"/>`);
    const y2 = stemTopY + 5.6;
    for (let k = 0; k < idxs.length; k++) {
      const curIdx = idxs[k];
      if (events[curIdx].base !== "sixteenth") continue;
      const sx = xs[curIdx] + 3.4;
      const nextIs16 = k + 1 < idxs.length && events[idxs[k + 1]].base === "sixteenth";
      const prevIs16 = k > 0 && events[idxs[k - 1]].base === "sixteenth";
      if (nextIs16) {
        const nx = xs[idxs[k + 1]] + 3.4;
        parts.push(`<line x1="${sx.toFixed(1)}" y1="${y2.toFixed(1)}" x2="${nx.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="currentColor" stroke-width="2.4" stroke-linecap="butt"/>`);
      } else if (!prevIs16) {
        // Kurzer Teilbalken Richtung Gruppennachbar
        const dir = k === 0 ? 1 : -1;
        parts.push(`<line x1="${sx.toFixed(1)}" y1="${y2.toFixed(1)}" x2="${(sx + dir * 5.2).toFixed(1)}" y2="${y2.toFixed(1)}" stroke="currentColor" stroke-width="2.4" stroke-linecap="butt"/>`);
      }
    }
  }

  // Triolen-Klammer / Ziffer „3“ für alle 3er-Gruppen (auch bei Pausen-Triolen)
  let tIdx = 0;
  while (tIdx < events.length) {
    if (events[tIdx].tuplet === 3) {
      let end = tIdx;
      while (end + 1 < events.length && events[end + 1].tuplet === 3 && end - tIdx < 2) end++;
      const x1 = xs[tIdx];
      const x2 = xs[end];
      const midX = (x1 + x2) / 2 + 2;
      const numY = stemTopY - 4.2;
      parts.push(`<text class="rhythm-entry-tuplet-num" x="${midX.toFixed(1)}" y="${numY.toFixed(1)}" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="10" font-weight="700" fill="currentColor">3</text>`);
      if (events[tIdx].kind === "rest" || events[end].kind === "rest" || end - tIdx < 2) {
        const bY = stemTopY - 7.5;
        parts.push(`<path d="M${(x1 - 3).toFixed(1)} ${(bY + 3).toFixed(1)} V${bY.toFixed(1)} H${(midX - 5).toFixed(1)} M${(midX + 5).toFixed(1)} ${bY.toFixed(1)} H${(x2 + 6).toFixed(1)} V${(bY + 3).toFixed(1)}" stroke="currentColor" stroke-width="1.1" fill="none"/>`);
      }
      tIdx = end + 1;
    } else {
      tIdx++;
    }
  }

  if (interactive) {
    spans.forEach((span, idx) => {
      parts.push(`<rect class="melody-dict-event-hit" data-rhythm-event="${idx}" x="${span.left.toFixed(1)}" y="${(lineY - 32).toFixed(1)}" width="${span.width.toFixed(1)}" height="50"/>`);
    });
  }
  return parts.join("");
}

function buildRhythmLineSVG(ex) {
  const showSolution = Boolean(ex.entryResult);
  const bars = showSolution ? ex.targetBars : ex.draftBars;
  const count = bars.length;
  const headerW = 42;
  const barW = count <= 2 ? 156 : count === 3 ? 120 : 102;
  const width = headerW + count * barW + 10;
  const height = 84;
  const lineY = 48;
  const [meterTop, meterBottom] = String(ex.meterKey || "4/4").split("/");

  const svgParts = [];
  // Neutraler Rhythmus-Schlüssel (2 vertikale Balken) + Taktart
  svgParts.push(`<rect x="11" y="${lineY - 7}" width="2.4" height="14" rx="1" fill="currentColor"/>`);
  svgParts.push(`<rect x="16" y="${lineY - 7}" width="2.4" height="14" rx="1" fill="currentColor"/>`);
  svgParts.push(`<text x="30" y="${lineY - 3}" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="14.5" font-weight="800" fill="currentColor">${escapeHtml(meterTop)}</text>`);
  svgParts.push(`<text x="30" y="${lineY + 12.5}" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="14.5" font-weight="800" fill="currentColor">${escapeHtml(meterBottom)}</text>`);
  // Durchgehende 1-Linien-Rhythmuszeile
  svgParts.push(`<line x1="8" y1="${lineY}" x2="${width - 8}" y2="${lineY}" stroke="currentColor" stroke-width="1.35" opacity="0.58"/>`);

  const invalidSet = new Set((ex.invalidBars || []).map(item => item.bar));
  const wrongSet = new Set(ex.wrongBars || []);

  for (let b = 0; b < count; b++) {
    const bx = headerW + b * barW;
    const isActive = !showSolution && ex.activeBar === b;
    const isPlaying = ex.playingBar === b;
    const isWrong = !showSolution && wrongSet.has(b);
    const isInvalid = !showSolution && invalidSet.has(b);
    const isCorrect = ex.barResults?.[b] === "correct";
    const cls = [
      "rhythm-entry-bar",
      isActive ? "is-active" : "",
      isPlaying ? "is-playing" : "",
      isWrong ? "is-wrong" : "",
      isInvalid ? "is-invalid" : "",
      isCorrect ? "is-correct" : ""
    ].filter(Boolean).join(" ");

    const used = getRhythmBarTotalTicks(bars[b]);
    const ratio = Math.min(1, used / Math.max(1, ex.barTicks));
    const fillCls = used === ex.barTicks ? "is-full" : used > ex.barTicks ? "is-over" : "is-partial";

    svgParts.push(`<g class="${cls}" data-rhythm-bar="${b}">`);
    svgParts.push(`<rect class="rhythm-entry-bar-bg" x="${bx + 1.5}" y="4" width="${barW - 3}" height="74" rx="7"/>`);
    // Taktstrich am rechten Taktende (am letzten Takt Schlusstaktstrich)
    const endX = bx + barW;
    if (b === count - 1) {
      svgParts.push(`<line x1="${endX - 4.5}" y1="${lineY - 12}" x2="${endX - 4.5}" y2="${lineY + 12}" stroke="currentColor" stroke-width="1.3"/>`);
      svgParts.push(`<line x1="${endX - 1}" y1="${lineY - 12}" x2="${endX - 1}" y2="${lineY + 12}" stroke="currentColor" stroke-width="3.2"/>`);
    } else {
      svgParts.push(`<line x1="${endX}" y1="${lineY - 12}" x2="${endX}" y2="${lineY + 12}" stroke="currentColor" stroke-width="1.45" opacity="0.8"/>`);
    }

    // Ereignisse im Takt (inkl. taktübergreifender Haltebögen zu Nachbartakten)
    const prevLast = b > 0 ? bars[b - 1]?.[bars[b - 1].length - 1] : null;
    const curFirst = bars[b]?.[0];
    const curLast = bars[b]?.[bars[b].length - 1];
    const nextFirst = b + 1 < count ? bars[b + 1]?.[0] : null;
    const crossBarTieIn = Boolean(prevLast?.kind === "note" && prevLast.tiedToNext && curFirst?.kind === "note");
    const crossBarTieOut = Boolean(curLast?.kind === "note" && curLast.tiedToNext && nextFirst?.kind === "note");
    const evSvg = buildRhythmBarEventsSvg(bars[b], {
      ticksPerBeat: ex.ticksPerBeat,
      barTicks: ex.barTicks,
      xStart: bx + 11,
      xEnd: bx + barW - (b === count - 1 ? 13 : 9),
      lineY,
      selectedIndex: isActive ? getRhythmEntrySelectedIndex(ex) : null,
      interactive: isActive,
      crossBarTieIn,
      crossBarTieOut,
      barLeftX: bx,
      barRightX: endX
    });
    svgParts.push(evSvg);

    // Dezenter Füllstandsbalken + Taktnummer am unteren Rand (verrät nie die Lösung)
    const trackX = bx + 8;
    const trackW = barW - 16;
    svgParts.push(`<rect class="rhythm-entry-fill-track" x="${trackX}" y="68" width="${trackW}" height="3.2" rx="1.6"/>`);
    if (ratio > 0) {
      svgParts.push(`<rect class="rhythm-entry-fill-bar ${fillCls}" x="${trackX}" y="68" width="${(trackW * ratio).toFixed(1)}" height="3.2" rx="1.6"/>`);
    }
    svgParts.push(`<text class="rhythm-entry-bar-num" x="${bx + 8}" y="14.5" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${b + 1}</text>`);
    svgParts.push(buildEntryStatusMarkSVG(isWrong ? "wrong" : isCorrect ? "correct" : "", bx + 16, 15, 9.5));
    svgParts.push("</g>");
  }

  const desc = rhythmEntryDescription(ex);
  return `<svg class="rhythm-entry-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtml(desc)}" dir="ltr" fill="none">${svgParts.join("")}</svg>`;
}

function describeRhythmEvent(ev) {
  const baseNames = {
    whole: tr("Ganze", "Whole"),
    half: tr("Halbe", "Half"),
    quarter: tr("Viertel", "Quarter"),
    eighth: tr("Achtel", "Eighth"),
    sixteenth: tr("Sechzehntel", "16th")
  };
  let name = baseNames[ev.base] || ev.base;
  if (ev.tuplet === 3) name = tr("Triolen-Achtel", "Triplet eighth");
  else if (ev.dotted) name = tr("Punktierte", "Dotted") + " " + name;
  if (ev.kind === "rest") name += " " + tr("Pause", "rest");
  if (ev.tiedToNext) name += " (" + tr("gebunden", "tied") + ")";
  return name;
}

function rhythmEntryDescription(ex) {
  const showSolution = Boolean(ex.entryResult);
  const bars = showSolution ? ex.targetBars : ex.draftBars;
  const parts = [ex.meterKey, showSolution ? tr("Musterlösung", "Solution") : tr("Entwurf", "Draft")];
  bars.forEach((bar, i) => {
    const prefix = formatEntryStatusLabel(tf("Takt {n}", "Bar {n}", { n: i + 1 }), showSolution ? "" : getRhythmEntryBarStatus(ex, i)) + (!showSolution && ex.activeBar === i ? " " + tr("aktiv", "active") : "");
    if (!bar.length) {
      parts.push(`${prefix}: ${tr("leer", "empty")}`);
    } else {
      parts.push(`${prefix}: ${bar.map(describeRhythmEvent).join(", ")}`);
    }
  });
  return parts.join(" · ");
}

// =====================================================================
// Bühnen-, Panel- & Steuerungs-Rendering
// =====================================================================

function renderRhythmEntryStage(ex) {
  const card = document.getElementById("centralStageCard");
  if (!card) return;
  card.classList.add("has-entry-question");
  const sub = document.getElementById("stageSubtext");
  const main = document.getElementById("stageMainText");
  const desc = document.getElementById("stageFunctionText");

  if (ex.entryResult === "correct") {
    setCentralStageMode("stage-playing");
    updateStageMascot("happy");
    if (sub) sub.textContent = `${ex.meterKey} · ${rhythmEntryLevelLabel(ex.level)}`;
    if (main) main.textContent = tr("Richtig!", "Correct!");
    if (desc) desc.textContent = tr("Alle Takte stimmen klanglich überein.", "All bars match the rhythm.");
    renderStageStreakUI();
    return;
  }
  if (ex.entryResult === "skip") {
    setCentralStageMode("stage-idle");
    updateStageMascot("idle");
    if (sub) sub.textContent = `${ex.meterKey} · ${rhythmEntryLevelLabel(ex.level)}`;
    if (main) main.textContent = tr("Übersprungen", "Skipped");
    if (desc) desc.textContent = tr("Musterlösung angezeigt – zum Anhören unten auf Abspielen tippen.", "Solution shown — tap Play below to listen.");
    renderStageStreakUI();
    return;
  }

  if (ex.inputNotice) {
    setCentralStageMode("stage-idle");
    updateStageMascot("question");
    if (sub) sub.textContent = `${ex.meterKey} · ${tf("Takt {n}", "Bar {n}", { n: ex.activeBar + 1 })} / ${ex.targetBars.length}`;
    if (main) main.textContent = ex.inputNotice;
    if (desc) desc.textContent = tr("Eingabe noch unvollständig – keine Fehlwertung.", "Input incomplete — no penalty.");
    renderStageStreakUI();
    return;
  }

  if (ex.wrongBars.length > 0) {
    setCentralStageMode("stage-wrong");
    updateStageMascot("sad");
    if (sub) sub.textContent = `${ex.meterKey} · ${tf("Takt {n}", "Bar {n}", { n: ex.activeBar + 1 })} / ${ex.targetBars.length}`;
    if (main) main.textContent = formatEntryWrongBars(ex.wrongBars);
    if (desc) desc.textContent = tr("Höre den Takt nochmal an und korrigiere deine Eingabe.", "Replay the bar and adjust your notation.");
    renderStageStreakUI();
    return;
  }

  setCentralStageMode("stage-idle");
  updateStageMascot("idle");
  if (sub) sub.textContent = `${ex.meterKey} · ${tf("Takt {n}", "Bar {n}", { n: ex.activeBar + 1 })} / ${ex.targetBars.length}`;
  if (main) main.textContent = getRhythmBarStatusText(ex, ex.activeBar);
  if (desc) desc.textContent = ex.noRests
    ? tr("Stufe ohne Pausen · höre genau auf Bindungen und Triolen.", "No rests in this level — listen for ties and triplets.")
    : rhythmEntryPrompt();
  renderStageStreakUI();
}

function renderRhythmEntryView({ ex = state.currentExercise } = {}) {
  if (!ex || !ex.isRhythmEntry) return;
  const barsGrid = document.getElementById("barsGrid");
  if (barsGrid) {
    barsGrid.className = "bars-grid is-notation is-rhythm-entry";
    barsGrid.innerHTML = `<div id="rhythmEntryPanel" class="rhythm-entry-panel${ex.wrongBars.length ? " is-wrong" : ""}${ex.entryResult === "correct" ? " is-correct" : ""}" dir="ltr">${buildRhythmLineSVG(ex)}</div>`;
    const panel = document.getElementById("rhythmEntryPanel");
    if (panel && !ex.entryResult) {
      panel.addEventListener("click", ev => {
        const g = ev.target.closest("[data-rhythm-bar]");
        if (!g) return;
        // Einzelne Noten nur im aktiven Takt antippbar: In den schmalen Nachbartakten zielt ein Tipp auf den Takt
        const evEl = ev.target.closest("[data-rhythm-event]");
        if (evEl) selectRhythmEntryEvent(ex, ex.activeBar, Number(evEl.dataset.rhythmEvent));
        else selectRhythmEntryBar(ex, Number(g.dataset.rhythmBar));
      });
    }
  }
  const moduleTitleEl = document.getElementById("moduleTitleText");
  const targetBadgeEl = document.getElementById("targetBarBadge");
  const promptEl = document.getElementById("inputPromptText");
  if (moduleTitleEl) moduleTitleEl.textContent = rhythmEntryTitle();
  if (targetBadgeEl) {
    targetBadgeEl.textContent = `${ex.meterKey} · ${tf("Stufe {lvl}", "Level {lvl}", { lvl: ex.level })}`;
  }
  if (promptEl) {
    promptEl.textContent = ex.entryResult
      ? tr("Musterlösung:", "Solution:")
      : tf("Takt {n} notieren:", "Notate bar {n}:", { n: ex.activeBar + 1 });
  }
  if (!ex.isTutorialDemo) {
    renderRhythmEntryStage(ex);
  }
}

function getRhythmValueIconSVG(key, restMode = false) {
  if (key === "triplet") {
    return `<svg viewBox="0 0 28 24" aria-hidden="true" fill="none">
      <text x="14" y="7.5" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="7.5" font-weight="800" fill="currentColor">3</text>
      <ellipse cx="6.5" cy="19.5" rx="2.7" ry="1.9" transform="rotate(-18 6.5 19.5)" fill="currentColor"/>
      <ellipse cx="14" cy="19.5" rx="2.7" ry="1.9" transform="rotate(-18 14 19.5)" fill="currentColor"/>
      <ellipse cx="21.5" cy="19.5" rx="2.7" ry="1.9" transform="rotate(-18 21.5 19.5)" fill="currentColor"/>
      <line x1="8.8" y1="19" x2="8.8" y2="10" stroke="currentColor" stroke-width="1.5"/>
      <line x1="16.3" y1="19" x2="16.3" y2="10" stroke="currentColor" stroke-width="1.5"/>
      <line x1="23.8" y1="19" x2="23.8" y2="10" stroke="currentColor" stroke-width="1.5"/>
      <line x1="8.2" y1="10.2" x2="24.4" y2="10.2" stroke="currentColor" stroke-width="2.4"/>
    </svg>`;
  }
  if (restMode) {
    return `<svg viewBox="0 0 28 24" aria-hidden="true" fill="none">
      <line x1="4" y1="13" x2="24" y2="13" stroke="currentColor" stroke-width="1" opacity="0.35"/>
      ${buildRhythmRestSvg({ base: key, dotted: false }, 14, 13)}
    </svg>`;
  }
  switch (key) {
    case "whole":
      return `<svg viewBox="0 0 28 24" aria-hidden="true" fill="none">
        <ellipse cx="14" cy="14" rx="5.2" ry="3.4" transform="rotate(-14 14 14)" stroke="currentColor" stroke-width="1.9"/>
      </svg>`;
    case "half":
      return `<svg viewBox="0 0 28 24" aria-hidden="true" fill="none">
        <ellipse cx="12" cy="17.5" rx="4" ry="2.7" transform="rotate(-18 12 17.5)" stroke="currentColor" stroke-width="1.8"/>
        <line x1="15.5" y1="17" x2="15.5" y2="4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`;
    case "quarter":
      return `<svg viewBox="0 0 28 24" aria-hidden="true" fill="none">
        <ellipse cx="12" cy="17.5" rx="4" ry="2.7" transform="rotate(-18 12 17.5)" fill="currentColor"/>
        <line x1="15.4" y1="17" x2="15.4" y2="4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`;
    case "eighth":
      return `<svg viewBox="0 0 28 24" aria-hidden="true" fill="none">
        <ellipse cx="11" cy="17.5" rx="3.9" ry="2.6" transform="rotate(-18 11 17.5)" fill="currentColor"/>
        <line x1="14.3" y1="17" x2="14.3" y2="4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M14.3 4.8 Q21 7.8 18 14.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" fill="none"/>
      </svg>`;
    case "sixteenth":
      return `<svg viewBox="0 0 28 24" aria-hidden="true" fill="none">
        <ellipse cx="11" cy="18" rx="3.7" ry="2.5" transform="rotate(-18 11 18)" fill="currentColor"/>
        <line x1="14.1" y1="17.5" x2="14.1" y2="4" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
        <path d="M14.1 4.2 Q20.5 6.8 17.8 12.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/>
        <path d="M14.1 8.8 Q20.5 11.4 17.8 17" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/>
      </svg>`;
    default:
      return "";
  }
}

function getRhythmModIconSVG(kind) {
  switch (kind) {
    case "rest":
      return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none">
        <path d="M10.5 4.5 L14.5 9.2 L10 13 L14.5 17.6 C11.4 17.6 9.8 19.3 12 21.3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    case "dot":
      return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none">
        <ellipse cx="9" cy="14.5" rx="3.5" ry="2.4" transform="rotate(-18 9 14.5)" fill="currentColor"/>
        <line x1="12" y1="14" x2="12" y2="4.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
        <circle cx="17.5" cy="14.5" r="2.3" fill="currentColor"/>
      </svg>`;
    case "tie":
      return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none">
        <circle cx="6.2" cy="10.5" r="2.4" fill="currentColor"/>
        <circle cx="17.8" cy="10.5" r="2.4" fill="currentColor"/>
        <path d="M6.2 14.5 Q12 20.5 17.8 14.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
    case "undo":
      return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none">
        <path d="M8.5 8.5 L4.5 12.5 L8.5 16.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M5 12.5 H14.5 C17.5 12.5 19.5 14.3 19.5 16.8 C19.5 18.6 18.2 19.8 16.5 20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
    case "delete":
      return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none">
        <path d="M9.5 6.5 H19.5 C20.3 6.5 21 7.2 21 8 V16 C21 16.8 20.3 17.5 19.5 17.5 H9.5 L4 12 Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
        <line x1="12.5" y1="9.5" x2="17.5" y2="14.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="17.5" y1="9.5" x2="12.5" y2="14.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`;
    default:
      return "";
  }
}

function renderRhythmEntryControls({ ex = state.currentExercise, btnGrid = document.getElementById("degreeButtonsGrid") } = {}) {
  if (!ex || !ex.isRhythmEntry || !btnGrid) return;
  resetExerciseButtonsGridClasses(btnGrid);
  btnGrid.classList.add("entry-grid", "rhythm-entry-grid", "dictation-grid");
  const restoreFocus = rememberControlFocus(btnGrid, { fallback: ['[data-rhythm-bar-btn][aria-pressed="true"]', "[data-entry-check]"] });
  btnGrid.innerHTML = "";

  const resolved = Boolean(ex.entryResult);
  const activeBarEvents = ex.draftBars[ex.activeBar] || [];
  const selectedEvent = activeBarEvents[getRhythmEntrySelectedIndex(ex)] || null;
  const canTie = !resolved && selectedEvent?.kind === "note";
  const tieActive = selectedEvent?.kind === "note" && Boolean(selectedEvent.tiedToNext);

  // Zeile 1: Notenwerte + Achteltriole
  const valRow = document.createElement("div");
  valRow.className = "entry-controls rhythm-entry-values";
  valRow.dir = "ltr";
  valRow.setAttribute("role", "group");
  valRow.setAttribute("aria-label", tr("Notenwerte", "Note values"));

  const valueButtons = [
    { key: "whole",     label: ex.restMode ? tr("Ganze Pause", "Whole rest") : tr("Ganze Note", "Whole note"), disabled: ex.barTicks < 48 || ex.dottedMode },
    { key: "half",      label: ex.restMode ? tr("Halbe Pause", "Half rest") : tr("Halbe Note", "Half note"), disabled: ex.barTicks < 24 },
    { key: "quarter",   label: ex.restMode ? tr("Viertelpause", "Quarter rest") : tr("Viertelnote", "Quarter note"), disabled: false },
    { key: "eighth",    label: ex.restMode ? tr("Achtelpause", "Eighth rest") : tr("Achtelnote", "Eighth note"), disabled: false },
    { key: "sixteenth", label: ex.restMode ? tr("Sechzehntelpause", "16th rest") : tr("Sechzehntelnote", "16th note"), disabled: ex.dottedMode },
    { key: "triplet",   label: tr("Achteltriole (3×♪)", "Eighth triplet (3×♪)"), disabled: ex.dottedMode }
  ];
  for (const item of valueButtons) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-tool";
    btn.dataset.rhythmVal = item.key;
    btn.innerHTML = getRhythmValueIconSVG(item.key, ex.restMode);
    btn.setAttribute("aria-label", item.label);
    btn.title = item.label;
    btn.disabled = resolved || item.disabled;
    btn.addEventListener("click", () => {
      if (item.key === "triplet") appendRhythmEntryTriplet(ex);
      else appendRhythmEntryValue(ex, item.key);
    });
    valRow.appendChild(btn);
  }

  // Zeile 2: Modifikatoren (Pause, Punktierung, Haltebogen) & Korrektur (Undo, Löschen)
  const modRow = document.createElement("div");
  modRow.className = "entry-controls rhythm-entry-mods";
  modRow.dir = "ltr";
  modRow.setAttribute("role", "group");
  modRow.setAttribute("aria-label", tr("Pause, Punktierung, Haltebogen und Korrektur", "Rest, dot, tie and edit"));

  const addMod = (key, label, action, { pressed = null, disabled = false } = {}) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-tool";
    btn.dataset.rhythmMod = key;
    btn.innerHTML = getRhythmModIconSVG(key);
    btn.setAttribute("aria-label", label);
    btn.title = label;
    if (pressed !== null) btn.setAttribute("aria-pressed", String(Boolean(pressed)));
    btn.disabled = resolved || disabled;
    btn.addEventListener("click", action);
    modRow.appendChild(btn);
    return btn;
  };

  addMod("rest", tr("Pause umschalten", "Toggle rest"), () => toggleRhythmEntryRestMode(ex), { pressed: ex.restMode });
  addMod("dot", tr("Punktierung umschalten", "Toggle dotted value"), () => toggleRhythmEntryDottedMode(ex), { pressed: ex.dottedMode });
  addMod("tie", tr("Haltebogen an markierter Note", "Tie selected note"), () => toggleRhythmEntryTie(ex), { pressed: tieActive, disabled: !canTie });
  addMod("undo", tr("Rückgängig", "Undo"), () => undoRhythmEntry(ex), { disabled: ex.undoStack.length === 0 });
  addMod("delete", tr("Markiertes Element löschen", "Delete selected item"), () => deleteLastRhythmEntryEvent(ex), { disabled: activeBarEvents.length === 0 });

  // Zeile 3: Takt-Tabs + Prüfen / Weiter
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
        + getEntryStatusClass(getRhythmEntryBarStatus(ex, idx));
      btn.dataset.rhythmBarBtn = String(idx);
      btn.textContent = String(idx + 1);
      btn.setAttribute("aria-pressed", String(ex.activeBar === idx));
      btn.setAttribute("aria-label", getRhythmEntryBarLabel(ex, idx));
      btn.addEventListener("click", () => selectRhythmEntryBar(ex, idx));
      slots.appendChild(btn);
    });
    footer.appendChild(slots);
  } else {
    const hint = document.createElement("span");
    hint.className = "entry-feedback";
    hint.textContent = ex.entryResult === "correct"
      ? tr("Richtig notiert!", "Correctly notated!")
      : tr("Musterlösung angezeigt", "Solution shown");
    footer.appendChild(hint);
  }

  const check = document.createElement("button");
  check.type = "button";
  check.className = "btn-primary-action";
  check.dataset.entryCheck = "1";
  check.textContent = resolved ? tr("Weiter", "Next") : tr("Prüfen", "Check");
  check.addEventListener("click", () => {
    if (resolved) advanceRhythmEntry(ex);
    else finishRhythmEntry(ex, false);
  });
  footer.appendChild(check);

  if (!resolved) {
    const onKeyDown = createEntryKeyHandler({
      step: (dir, target) => {
        moveRhythmEntrySelection(ex, dir);
        if (target?.dataset?.rhythmBarBtn != null) {
          btnGrid.querySelector(`[data-rhythm-bar-btn="${ex.activeBar}"]`)?.focus({ preventScroll: true });
        }
      },
      remove: () => deleteLastRhythmEntryEvent(ex),
      undo: () => undoRhythmEntry(ex)
    });
    [valRow, modRow, footer].forEach(row => row.addEventListener("keydown", onKeyDown));
  }

  btnGrid.appendChild(valRow);
  btnGrid.appendChild(modRow);
  btnGrid.appendChild(footer);
  restoreFocus();
}

function refreshRhythmEntryLabels(ex) {
  if (!ex || !ex.isRhythmEntry) return;
  renderRhythmEntryView({ ex });
  renderRhythmEntryControls({ ex, btnGrid: document.getElementById("degreeButtonsGrid") });
}

// =====================================================================
// Tutorial-Demo & Modus-Registrierung
// =====================================================================

function rhythmEntryDemo(base = {}) {
  const demo = createRhythmEntryExercise({
    level: 1,
    meterKey: "2/4",
    targetBars: [
      parseRhythmPatternTokens(["q", "q"]),
      parseRhythmPatternTokens(["h"])
    ],
    isTutorialDemo: true
  });
  return { ...base, ...demo };
}

registerExerciseMode(RHYTHM_ENTRY_MODE_ID, {
  generate: generateRhythmEntryExercise,
  play: playRhythmEntry,
  syncHeader: syncNotationExerciseHeader,
  render: renderRhythmEntryView,
  renderAnswer: renderRhythmEntryControls,
  levelLabel: rhythmEntryLevelLabel,
  refreshLabels: refreshRhythmEntryLabels,
  streakScope: (mode, settings) => `${mode}:${getExerciseModeCurrentLevel(mode, settings)}`,
  tutorialGroup: RHYTHM_ENTRY_MODE_ID,
  tutorialMeta: () => ({ title: rhythmEntryTitle(), intro: rhythmEntryHint(), listen: rhythmEntryPrompt(), answerPrompt: rhythmEntryHint }),
  tutorialRecipe: {
    groupId: RHYTHM_ENTRY_MODE_ID,
    title: rhythmEntryTitle,
    get lens() {
      return {
        ...((typeof TUTORIAL_RECIPES !== "undefined" && TUTORIAL_RECIPES["rhythm-dictation"]?.lens) || {}),
        ideaTitle: rhythmEntryTitle,
        ideaText: rhythmEntryHint,
        ideaMascotNote: rhythmEntryPrompt,
        ideaSvg: () => {
          const sample = rhythmEntryDemo();
          sample.entryResult = "correct";
          return buildRhythmLineSVG(sample);
        },
        trickTitle: rhythmEntryTitle,
        tricks: () => [
          tr(
            "Notiere jeden Takt einzeln. Ein zu kurzer oder zu langer Takt verschiebt die anderen Takte nicht.",
            "Notate each bar on its own. An incomplete bar never shifts the other bars."
          ),
          tr(
            "Klanglich gleichwertige Schreibweisen (z. B. punktierte Viertel oder Viertel mit Haltebogen zur Achtel) zählen als Treffer.",
            "Equivalent sounding spellings (e.g. a dotted quarter or a quarter tied to an eighth) count as correct."
          )
        ],
        startCta: () => tr("Gemeinsam üben", "Practice together")
      };
    },
    buildCuratedExample: rhythmEntryDemo,
    guided: {
      mode: "entry",
      listenTitle: rhythmEntryTitle,
      listenText: rhythmEntryHint,
      actTitle: rhythmEntryPrompt,
      actText: () => tr(
        "Tippe für Takt 1 zwei Viertel und für Takt 2 eine Halbe ein. Dann drücke „Prüfen“.",
        "Enter two quarters in bar 1 and a half note in bar 2. Then press “Check”."
      ),
      doneTitle: () => tr("Richtig!", "Correct!"),
      doneText: () => tr("Takt 1: ♩ ♩ · Takt 2: 𝅗𝅥", "Bar 1: ♩ ♩ · Bar 2: 𝅗𝅥"),
      playConfirmation: ex => playRhythmEntry({ ex, forceSimple: true })
    },
    scaffold: {
      anchorText: rhythmEntryTitle,
      tipText: rhythmEntryHint,
      ahaText: () => tr("Richtig!", "Correct!")
    }
  }
});
