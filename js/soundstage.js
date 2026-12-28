"use strict";
/**
 * Lauscher • Stereobild & Panorama (Soundstage-Trainer, prod-soundstage)
 * Mehrspurige 2-Takt-Arrangements mit echtem Stereo-Panning je Instrumentenspur,
 * 4 Schwierigkeitsstufen (5 Zonen, 7 nuancierte Zonen, stufenloser Regler, 3-Instrument-Bühne),
 * visueller Soundstage-Halbkreis-Bühne und Solo/Vollmix-A/B-Vergleich.
 */

const SOUNDSTAGE_ZONES_5 = [
  { key: "L100", pan: -1.0,  pct: -100, short: "L 100", side: "L" },
  { key: "L50",  pan: -0.5,  pct: -50,  short: "L 50",  side: "L" },
  { key: "C",    pan: 0.0,   pct: 0,    short: "C",     side: "C" },
  { key: "R50",  pan: 0.5,   pct: 50,   short: "R 50",  side: "R" },
  { key: "R100", pan: 1.0,   pct: 100,  short: "R 100", side: "R" }
];

const SOUNDSTAGE_ZONES_7 = [
  { key: "L100", pan: -1.0,  pct: -100, short: "L 100", side: "L" },
  { key: "L65",  pan: -0.65, pct: -65,  short: "L 65",  side: "L" },
  { key: "L30",  pan: -0.30, pct: -30,  short: "L 30",  side: "L" },
  { key: "C",    pan: 0.0,   pct: 0,    short: "C",     side: "C" },
  { key: "R30",  pan: 0.30,  pct: 30,   short: "R 30",  side: "R" },
  { key: "R65",  pan: 0.65,  pct: 65,   short: "R 65",  side: "R" },
  { key: "R100", pan: 1.0,   pct: 100,  short: "R 100", side: "R" }
];

const SOUNDSTAGE_SLIDER_TOLERANCE_PCT = 15;

const SOUNDSTAGE_INSTRUMENT_META = {
  piano:   { id: "piano",   stem: "piano",      abbr: "Pn", colorVar: "var(--sage-strong)",  colorHex: "#3C8C68", ink: "#0A0817" },
  guitar:  { id: "guitar",  stem: "guitar",     abbr: "Gt", colorVar: "var(--peach-strong)", colorHex: "#C96A42", ink: "#0A0817" },
  brass:   { id: "brass",   stem: "brass",      abbr: "Br", colorVar: "#C2841A",             colorHex: "#C2841A", ink: "#0A0817" },
  strings: { id: "strings", stem: "strings",    abbr: "St", colorVar: "var(--lilac-strong)", colorHex: "#7A5CC7" },
  voice:   { id: "voice",   stem: "voice",      abbr: "Ch", colorVar: "#B84B78",             colorHex: "#B84B78" },
  bass:    { id: "bass",    stem: "bass",       abbr: "Bs", colorVar: "#4A6FA5",             colorHex: "#4A6FA5" },
  perc:    { id: "perc",    stem: "percussion", abbr: "Pc", colorVar: "#2A8A8A",             colorHex: "#2A8A8A", ink: "#0A0817" },
  drums:   { id: "drums",   stem: "percussion", abbr: "Dr", colorVar: "var(--raccoon-mid)",  colorHex: "#6A6E78" }
};

function getSoundstageInstrumentLabel(instId) {
  switch (instId) {
    case "piano":   return tr("Klavier", "Piano");
    case "guitar":  return tr("Gitarre", "Guitar");
    case "brass":   return tr("Bläser", "Brass");
    case "strings": return tr("Streicher", "Strings");
    case "voice":   return tr("Chor", "Choir");
    case "bass":    return tr("Bass", "Bass", { ja: "ベース", ko: "베이스", hu: "Basszus" });
    case "perc":    return tr("Percussion", "Percussion");
    case "drums":   return tr("Drums", "Drums");
    default:        return String(instId || "");
  }
}

function getSoundstageStyleLabel(styleId) {
  switch (styleId) {
    case "soul-funk":    return tr("Soul / Funk", "Soul / Funk");
    case "acoustic-pop": return tr("Acoustic Pop", "Acoustic Pop");
    case "jazz-bossa":   return tr("Jazz / Bossa", "Jazz / Bossa");
    case "chamber-pop":  return tr("Kammer-Pop", "Chamber Pop");
    default:             return tr("Studio-Mix", "Studio Mix");
  }
}

function formatSoundstagePanLabel(pct) {
  const n = Math.round(Number(pct) || 0);
  if (Math.abs(n) < 4) return tr("Mitte (C)", "Center (C)");
  return n < 0 ? `L ${Math.abs(n)} %` : `R ${n} %`;
}

function formatSoundstagePanShort(pct) {
  const n = Math.round(Number(pct) || 0);
  if (Math.abs(n) < 4) return "C";
  return n < 0 ? `L ${Math.abs(n)}` : `R ${n}`;
}

function getSoundstageZoneDef(zoneKey, level = 2) {
  const list = level === 1 ? SOUNDSTAGE_ZONES_5 : SOUNDSTAGE_ZONES_7;
  return list.find(z => z.key === zoneKey) || SOUNDSTAGE_ZONES_7.find(z => z.key === zoneKey) || SOUNDSTAGE_ZONES_5[2];
}

function getSoundstageZonesForLevel(level) {
  return level === 1 ? SOUNDSTAGE_ZONES_5 : SOUNDSTAGE_ZONES_7;
}

function buildSoundstageInstrumentIconSVG(instId) {
  switch (instId) {
    case "piano":
      return `<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="2.5" y="4" width="15" height="12" rx="1.8" stroke="currentColor" stroke-width="1.6"/><line x1="7.5" y1="4" x2="7.5" y2="16" stroke="currentColor" stroke-width="1.2"/><line x1="12.5" y1="4" x2="12.5" y2="16" stroke="currentColor" stroke-width="1.2"/><rect x="6.2" y="4" width="2.6" height="6.8" rx="0.5" fill="currentColor"/><rect x="11.2" y="4" width="2.6" height="6.8" rx="0.5" fill="currentColor"/></svg>`;
    case "guitar":
      return `<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M13.5 3.5l3 3-3.2 3.2a3.6 3.6 0 1 1-3-3l3.2-3.2Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="7.6" cy="12.4" r="1.3" fill="currentColor"/></svg>`;
    case "brass":
      return `<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3 11.5h7.5l5.5-4v8l-5.5-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><line x1="6.5" y1="8.5" x2="6.5" y2="11.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><line x1="9" y1="8.5" x2="9" y2="11.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`;
    case "strings":
      return `<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 15.5c2.2-5 4.2-9 11-11M7.5 16.5c2-4.2 3.8-7.4 8.5-9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="15" cy="4.5" r="1.4" fill="currentColor"/></svg>`;
    case "voice":
      return `<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="7.2" y="3" width="5.6" height="8.5" rx="2.8" stroke="currentColor" stroke-width="1.6"/><path d="M4.8 9.6a5.2 5.2 0 0 0 10.4 0M10 14.8v2.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`;
    case "bass":
      return `<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10c1.8-4.2 3.6-4.2 5.4 0s3.6 4.2 5.4 0 1.4-2.8 2.2 0" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>`;
    case "perc":
      return `<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><ellipse cx="10" cy="8" rx="6.5" ry="2.6" stroke="currentColor" stroke-width="1.6"/><path d="M3.5 8v4.8c0 1.5 2.9 2.6 6.5 2.6s6.5-1.1 6.5-2.6V8" stroke="currentColor" stroke-width="1.6"/></svg>`;
    default:
      return `<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="6" stroke="currentColor" stroke-width="1.6"/><circle cx="10" cy="10" r="2" fill="currentColor"/></svg>`;
  }
}

/* =====================================================
   MUSIKALISCHE 2-TAKT-ARRANGEMENTS (4 STILE, TRANSPONIERBAR)
   ===================================================== */

function transposeMidiList(baseMidi, offsets, preferFlat = false) {
  return offsets.map(semi => midiToNote(baseMidi + semi, preferFlat));
}

function applyStudioDynamicAccents(arrangement) {
  if (!arrangement || !Array.isArray(arrangement.tracks)) return arrangement;
  arrangement.tracks.forEach(track => {
    if (!track || !Array.isArray(track.events)) return;
    track.events.forEach(ev => {
      if (!ev || !Number.isFinite(ev.vel)) return;
      if (ev.vel >= 0.82) ev.vel = Math.min(1.0, Math.round(ev.vel * 1.09 * 100) / 100);
      else if (ev.vel <= 0.68) ev.vel = Math.max(0.28, Math.round(ev.vel * 0.72 * 100) / 100);
    });
  });
  return arrangement;
}

function buildSoundstageArrangement(styleId, rootOffset = 0, trackPans = {}, targetTrackIds = [], options = {}) {
  const preferFlat = [1, 3, 5, 8, 10].includes(((rootOffset % 12) + 12) % 12);
  const rootMid = 60 + rootOffset; // C4-Umgebung
  const rootLow = 36 + rootOffset; // C2-Umgebung
  const neutralBalance = Boolean(options?.neutralBalance);
  const dynamicAccent = Boolean(options?.dynamicAccent);
  const targetSet = new Set(Array.isArray(targetTrackIds) ? targetTrackIds : [targetTrackIds]);
  const boostFor = (id, baseGain) => neutralBalance
    ? baseGain
    : baseGain * (targetSet.has(id) ? 1.16 : 0.92);
  const panFor = (id, fallback = 0) => (Number.isFinite(trackPans[id]) ? trackPans[id] : fallback);
  const n = (semi, base = rootMid) => transposeMidiList(base, Array.isArray(semi) ? semi : [semi], preferFlat);
  const finalizeArr = (arr) => (dynamicAccent ? applyStudioDynamicAccents(arr) : arr);

  if (styleId === "soul-funk") {
    // 2 Takte Soul/Funk (i7 → IV9), 96 BPM, lebendig & rhythmisch getrennt
    const i7 = n([0, 3, 7, 10]);
    const iv9 = n([5, 9, 12, 15, 19]);
    const gtr1 = n([0, 3, 7, 10], rootMid - 12);
    const gtr2 = n([5, 9, 12, 15], rootMid - 12);
    return finalizeArr({
      styleId,
      bpm: 96,
      durationSec: 5.1,
      tracks: [
        {
          id: "drums", stem: "percussion", pan: panFor("drums", 0), gain: 0.72, queryable: false,
          events: [
            { beat: 0, percKind: "kick", vel: 0.90 }, { beat: 1, percKind: "snare", vel: 0.80 },
            { beat: 1.5, percKind: "kick", vel: 0.72 }, { beat: 2.5, percKind: "kick", vel: 0.82 },
            { beat: 3, percKind: "snare", vel: 0.84 },
            { beat: 4, percKind: "kick", vel: 0.90 }, { beat: 5, percKind: "snare", vel: 0.80 },
            { beat: 5.5, percKind: "kick", vel: 0.72 }, { beat: 6.5, percKind: "kick", vel: 0.82 },
            { beat: 7, percKind: "snare", vel: 0.86 }
          ]
        },
        {
          id: "perc", stem: "percussion", pan: panFor("perc", 0.3), gain: boostFor("perc", 0.76), queryable: true,
          events: [
            { beat: 0, percKind: "hat", vel: 0.72 }, { beat: 0.5, percKind: "shaker", vel: 0.56 },
            { beat: 1, percKind: "hat", vel: 0.62 }, { beat: 1.5, percKind: "shaker", vel: 0.76 },
            { beat: 2, percKind: "hat", vel: 0.74 }, { beat: 2.5, percKind: "shaker", vel: 0.58 },
            { beat: 3, percKind: "hat", vel: 0.65 }, { beat: 3.5, percKind: "shaker", vel: 0.78 },
            { beat: 4, percKind: "hat", vel: 0.74 }, { beat: 4.5, percKind: "shaker", vel: 0.56 },
            { beat: 5, percKind: "hat", vel: 0.62 }, { beat: 5.5, percKind: "shaker", vel: 0.78 },
            { beat: 6, percKind: "hat", vel: 0.74 }, { beat: 6.5, percKind: "shaker", vel: 0.58 },
            { beat: 7, percKind: "hat", vel: 0.65 }, { beat: 7.5, percKind: "shaker", vel: 0.82 }
          ]
        },
        {
          id: "bass", stem: "bass", pan: panFor("bass", 0), gain: boostFor("bass", 0.88), queryable: true,
          events: [
            { beat: 0, durBeats: 0.9, notes: n(0, rootLow), vel: 0.92 },
            { beat: 1.5, durBeats: 0.5, notes: n(12, rootLow), vel: 0.82 },
            { beat: 2.5, durBeats: 0.5, notes: n(10, rootLow), vel: 0.84 },
            { beat: 3.25, durBeats: 0.6, notes: n(7, rootLow), vel: 0.80 },
            { beat: 4, durBeats: 0.9, notes: n(5, rootLow), vel: 0.92 },
            { beat: 5.5, durBeats: 0.5, notes: n(17, rootLow), vel: 0.82 },
            { beat: 6.5, durBeats: 0.5, notes: n(12, rootLow), vel: 0.84 },
            { beat: 7.25, durBeats: 0.6, notes: n(10, rootLow), vel: 0.82 }
          ]
        },
        {
          id: "piano", stem: "piano", pan: panFor("piano", -0.5), gain: boostFor("piano", 0.84), queryable: true,
          events: [
            { beat: 0, durBeats: 1.35, notes: i7, vel: 0.84 },
            { beat: 1.75, durBeats: 0.65, notes: i7, vel: 0.72 },
            { beat: 2.5, durBeats: 1.1, notes: i7, vel: 0.80 },
            { beat: 4, durBeats: 1.35, notes: iv9, vel: 0.84 },
            { beat: 5.75, durBeats: 0.65, notes: iv9, vel: 0.72 },
            { beat: 6.5, durBeats: 1.25, notes: iv9, vel: 0.82 }
          ]
        },
        {
          id: "guitar", stem: "guitar", pan: panFor("guitar", 0.5), gain: boostFor("guitar", 0.86), queryable: true,
          events: [
            { beat: 0.5, durBeats: 0.35, notes: gtr1, vel: 0.82, guitarVoicing: true },
            { beat: 1.5, durBeats: 0.32, notes: gtr1, vel: 0.78, guitarVoicing: true },
            { beat: 2.25, durBeats: 0.35, notes: gtr1, vel: 0.74, guitarVoicing: true },
            { beat: 3.5, durBeats: 0.38, notes: gtr1, vel: 0.84, guitarVoicing: true },
            { beat: 4.5, durBeats: 0.35, notes: gtr2, vel: 0.82, guitarVoicing: true },
            { beat: 5.5, durBeats: 0.32, notes: gtr2, vel: 0.78, guitarVoicing: true },
            { beat: 6.25, durBeats: 0.35, notes: gtr2, vel: 0.74, guitarVoicing: true },
            { beat: 7.5, durBeats: 0.42, notes: gtr2, vel: 0.86, guitarVoicing: true }
          ]
        },
        {
          id: "brass", stem: "brass", pan: panFor("brass", -0.65), gain: boostFor("brass", 0.82), queryable: true,
          events: [
            { beat: 0.75, durBeats: 0.45, notes: n([7, 10, 15]), vel: 0.80 },
            { beat: 2, durBeats: 0.55, notes: n([10, 12, 15]), vel: 0.86 },
            { beat: 3.5, durBeats: 0.42, notes: n([7, 10, 14]), vel: 0.76 },
            { beat: 4.75, durBeats: 0.45, notes: n([9, 12, 17]), vel: 0.82 },
            { beat: 6, durBeats: 0.75, notes: n([12, 15, 19]), vel: 0.88 }
          ]
        }
      ]
    });
  }

  if (styleId === "acoustic-pop") {
    // 2 Takte Acoustic Indie-Pop (I – V – vi – IV), 104 BPM
    const chI = n([0, 4, 7]);
    const chV = n([-5, -1, 2, 7]);
    const chVi = n([-3, 0, 4, 9]);
    const chIV = n([-7, -3, 0, 5]);
    return finalizeArr({
      styleId,
      bpm: 104,
      durationSec: 4.8,
      tracks: [
        {
          id: "drums", stem: "percussion", pan: panFor("drums", 0), gain: 0.66, queryable: false,
          events: [
            { beat: 0, percKind: "kick", vel: 0.86 }, { beat: 1, percKind: "snare", vel: 0.72 },
            { beat: 2, percKind: "kick", vel: 0.80 }, { beat: 2.5, percKind: "kick", vel: 0.65 },
            { beat: 3, percKind: "snare", vel: 0.76 },
            { beat: 4, percKind: "kick", vel: 0.86 }, { beat: 5, percKind: "snare", vel: 0.72 },
            { beat: 6, percKind: "kick", vel: 0.80 }, { beat: 7, percKind: "snare", vel: 0.78 }
          ]
        },
        {
          id: "perc", stem: "percussion", pan: panFor("perc", -0.65), gain: boostFor("perc", 0.78), queryable: true,
          events: [
            { beat: 0, percKind: "shaker", vel: 0.74 }, { beat: 0.5, percKind: "shaker", vel: 0.52 },
            { beat: 1, percKind: "clave", vel: 0.76 }, { beat: 1.5, percKind: "shaker", vel: 0.58 },
            { beat: 2, percKind: "shaker", vel: 0.74 }, { beat: 2.5, percKind: "shaker", vel: 0.52 },
            { beat: 3, percKind: "clave", vel: 0.78 }, { beat: 3.5, percKind: "shaker", vel: 0.60 },
            { beat: 4, percKind: "shaker", vel: 0.74 }, { beat: 4.5, percKind: "shaker", vel: 0.52 },
            { beat: 5, percKind: "clave", vel: 0.76 }, { beat: 5.5, percKind: "shaker", vel: 0.58 },
            { beat: 6, percKind: "shaker", vel: 0.74 }, { beat: 6.5, percKind: "shaker", vel: 0.52 },
            { beat: 7, percKind: "clave", vel: 0.80 }, { beat: 7.5, percKind: "shaker", vel: 0.60 }
          ]
        },
        {
          id: "bass", stem: "bass", pan: panFor("bass", 0), gain: boostFor("bass", 0.86), queryable: true,
          events: [
            { beat: 0, durBeats: 1.5, notes: n(0, rootLow), vel: 0.90 },
            { beat: 1.5, durBeats: 0.5, notes: n(4, rootLow), vel: 0.76 },
            { beat: 2, durBeats: 1.5, notes: n(7, rootLow), vel: 0.88 },
            { beat: 3.5, durBeats: 0.5, notes: n(11, rootLow), vel: 0.76 },
            { beat: 4, durBeats: 1.5, notes: n(9, rootLow), vel: 0.90 },
            { beat: 5.5, durBeats: 0.5, notes: n(7, rootLow), vel: 0.76 },
            { beat: 6, durBeats: 1.8, notes: n(5, rootLow), vel: 0.88 }
          ]
        },
        {
          id: "guitar", stem: "guitar", pan: panFor("guitar", 0.5), gain: boostFor("guitar", 0.88), queryable: true,
          events: [
            { beat: 0, durBeats: 0.55, notes: n(0, rootMid - 12), vel: 0.84 },
            { beat: 0.5, durBeats: 0.55, notes: n(7, rootMid - 12), vel: 0.78 },
            { beat: 1, durBeats: 0.55, notes: n(12, rootMid - 12), vel: 0.82 },
            { beat: 1.5, durBeats: 0.55, notes: n(16, rootMid - 12), vel: 0.78 },
            { beat: 2, durBeats: 0.55, notes: n(7, rootMid - 12), vel: 0.84 },
            { beat: 2.5, durBeats: 0.55, notes: n(11, rootMid - 12), vel: 0.78 },
            { beat: 3, durBeats: 0.55, notes: n(14, rootMid - 12), vel: 0.82 },
            { beat: 3.5, durBeats: 0.55, notes: n(19, rootMid - 12), vel: 0.78 },
            { beat: 4, durBeats: 0.55, notes: n(9, rootMid - 12), vel: 0.84 },
            { beat: 4.5, durBeats: 0.55, notes: n(12, rootMid - 12), vel: 0.78 },
            { beat: 5, durBeats: 0.55, notes: n(16, rootMid - 12), vel: 0.82 },
            { beat: 5.5, durBeats: 0.55, notes: n(19, rootMid - 12), vel: 0.78 },
            { beat: 6, durBeats: 0.55, notes: n(5, rootMid - 12), vel: 0.84 },
            { beat: 6.5, durBeats: 0.55, notes: n(12, rootMid - 12), vel: 0.78 },
            { beat: 7, durBeats: 0.9, notes: n([12, 17], rootMid - 12), vel: 0.82 }
          ]
        },
        {
          id: "piano", stem: "piano", pan: panFor("piano", -0.5), gain: boostFor("piano", 0.84), queryable: true,
          events: [
            { beat: 0, durBeats: 1.6, notes: chI, vel: 0.82 },
            { beat: 2, durBeats: 1.6, notes: chV, vel: 0.80 },
            { beat: 4, durBeats: 1.6, notes: chVi, vel: 0.82 },
            { beat: 6, durBeats: 1.8, notes: chIV, vel: 0.82 }
          ]
        },
        {
          id: "strings", stem: "strings", pan: panFor("strings", 0.65), gain: boostFor("strings", 0.80), queryable: true,
          events: [
            { beat: 0.5, durBeats: 1.5, notes: n([16, 19]), vel: 0.74 },
            { beat: 2.5, durBeats: 1.5, notes: n([14, 19]), vel: 0.76 },
            { beat: 4.5, durBeats: 1.5, notes: n([16, 21]), vel: 0.78 },
            { beat: 6.25, durBeats: 1.6, notes: n([17, 21]), vel: 0.76 }
          ]
        }
      ]
    });
  }

  if (styleId === "jazz-bossa") {
    // 2 Takte Jazz/Bossa (ii7 – V7 – Imaj7), 110 BPM
    const ii7 = n([2, 5, 9, 12]);
    const v7 = n([5, 7, 11, 16]);
    const imaj7 = n([0, 4, 7, 11]);
    return finalizeArr({
      styleId,
      bpm: 110,
      durationSec: 4.6,
      tracks: [
        {
          id: "drums", stem: "percussion", pan: panFor("drums", 0), gain: 0.60, queryable: false,
          events: [
            { beat: 0, percKind: "kick", vel: 0.76 }, { beat: 1.5, percKind: "kick", vel: 0.64 },
            { beat: 2, percKind: "kick", vel: 0.74 }, { beat: 3.5, percKind: "kick", vel: 0.64 },
            { beat: 4, percKind: "kick", vel: 0.76 }, { beat: 5.5, percKind: "kick", vel: 0.64 },
            { beat: 6, percKind: "kick", vel: 0.74 }
          ]
        },
        {
          id: "perc", stem: "percussion", pan: panFor("perc", 0.65), gain: boostFor("perc", 0.80), queryable: true,
          events: [
            { beat: 0, percKind: "clave", vel: 0.82 }, { beat: 0.5, percKind: "hat", vel: 0.52 },
            { beat: 1.5, percKind: "clave", vel: 0.80 }, { beat: 2, percKind: "hat", vel: 0.58 },
            { beat: 3, percKind: "clave", vel: 0.84 }, { beat: 3.5, percKind: "hat", vel: 0.52 },
            { beat: 4.5, percKind: "clave", vel: 0.82 }, { beat: 5, percKind: "hat", vel: 0.58 },
            { beat: 6, percKind: "clave", vel: 0.80 }, { beat: 7, percKind: "hat", vel: 0.58 },
            { beat: 7.5, percKind: "clave", vel: 0.76 }
          ]
        },
        {
          id: "bass", stem: "bass", pan: panFor("bass", 0), gain: boostFor("bass", 0.88), queryable: true,
          events: [
            { beat: 0, durBeats: 1.3, notes: n(2, rootLow), vel: 0.90 },
            { beat: 1.5, durBeats: 0.5, notes: n(9, rootLow), vel: 0.80 },
            { beat: 2, durBeats: 1.3, notes: n(7, rootLow), vel: 0.90 },
            { beat: 3.5, durBeats: 0.5, notes: n(14, rootLow), vel: 0.80 },
            { beat: 4, durBeats: 1.3, notes: n(0, rootLow), vel: 0.92 },
            { beat: 5.5, durBeats: 0.5, notes: n(7, rootLow), vel: 0.80 },
            { beat: 6, durBeats: 1.6, notes: n(12, rootLow), vel: 0.84 }
          ]
        },
        {
          id: "piano", stem: "piano", pan: panFor("piano", -0.5), gain: boostFor("piano", 0.84), queryable: true,
          events: [
            { beat: 0, durBeats: 0.9, notes: ii7, vel: 0.80 },
            { beat: 1.5, durBeats: 0.65, notes: ii7, vel: 0.72 },
            { beat: 2.5, durBeats: 1.0, notes: v7, vel: 0.82 },
            { beat: 4, durBeats: 1.2, notes: imaj7, vel: 0.84 },
            { beat: 5.5, durBeats: 0.6, notes: imaj7, vel: 0.74 },
            { beat: 6.5, durBeats: 1.2, notes: imaj7, vel: 0.80 }
          ]
        },
        {
          id: "guitar", stem: "guitar", pan: panFor("guitar", 0.35), gain: boostFor("guitar", 0.86), queryable: true,
          events: [
            { beat: 0.5, durBeats: 0.55, notes: n([2, 5, 9], rootMid - 12), vel: 0.80, guitarVoicing: true },
            { beat: 2, durBeats: 0.55, notes: n([5, 7, 11], rootMid - 12), vel: 0.82, guitarVoicing: true },
            { beat: 3.5, durBeats: 0.55, notes: n([5, 7, 11], rootMid - 12), vel: 0.76, guitarVoicing: true },
            { beat: 4.5, durBeats: 0.55, notes: n([0, 4, 7], rootMid - 12), vel: 0.82, guitarVoicing: true },
            { beat: 6, durBeats: 0.65, notes: n([0, 4, 11], rootMid - 12), vel: 0.80, guitarVoicing: true },
            { beat: 7, durBeats: 0.7, notes: n([0, 4, 7], rootMid - 12), vel: 0.76, guitarVoicing: true }
          ]
        },
        {
          id: "brass", stem: "brass", pan: panFor("brass", -0.65), gain: boostFor("brass", 0.82), queryable: true,
          events: [
            { beat: 0.5, durBeats: 0.75, notes: n(17), vel: 0.80 },
            { beat: 1.5, durBeats: 0.5, notes: n(16), vel: 0.78 },
            { beat: 2.25, durBeats: 0.85, notes: n(14), vel: 0.84 },
            { beat: 3.5, durBeats: 0.5, notes: n(16), vel: 0.78 },
            { beat: 4.25, durBeats: 1.6, notes: n([12, 16]), vel: 0.86 },
            { beat: 6.25, durBeats: 1.2, notes: n([11, 16]), vel: 0.80 }
          ]
        }
      ]
    });
  }

  // chamber-pop (90 BPM, vi – IV – I – V) mit Chor, Streichern, Klavier & Gitarre
  return finalizeArr({
    styleId: "chamber-pop",
    bpm: 90,
    durationSec: 5.5,
    tracks: [
      {
        id: "drums", stem: "percussion", pan: panFor("drums", 0), gain: 0.56, queryable: false,
        events: [
          { beat: 0, percKind: "kick", vel: 0.76 }, { beat: 2, percKind: "snare", vel: 0.62 },
          { beat: 4, percKind: "kick", vel: 0.76 }, { beat: 6, percKind: "snare", vel: 0.64 }
        ]
      },
      {
        id: "bass", stem: "bass", pan: panFor("bass", 0), gain: boostFor("bass", 0.86), queryable: true,
        events: [
          { beat: 0, durBeats: 1.85, notes: n(9, rootLow), vel: 0.88 },
          { beat: 2, durBeats: 1.85, notes: n(5, rootLow), vel: 0.88 },
          { beat: 4, durBeats: 1.85, notes: n(0, rootLow), vel: 0.90 },
          { beat: 6, durBeats: 1.85, notes: n(7, rootLow), vel: 0.88 }
        ]
      },
      {
        id: "piano", stem: "piano", pan: panFor("piano", -0.5), gain: boostFor("piano", 0.84), queryable: true,
        events: [
          { beat: 0, durBeats: 0.55, notes: n(9), vel: 0.80 }, { beat: 0.5, durBeats: 0.55, notes: n(12), vel: 0.74 },
          { beat: 1, durBeats: 0.55, notes: n(16), vel: 0.78 }, { beat: 1.5, durBeats: 0.55, notes: n(12), vel: 0.72 },
          { beat: 2, durBeats: 0.55, notes: n(5), vel: 0.80 }, { beat: 2.5, durBeats: 0.55, notes: n(9), vel: 0.74 },
          { beat: 3, durBeats: 0.55, notes: n(12), vel: 0.78 }, { beat: 3.5, durBeats: 0.55, notes: n(9), vel: 0.72 },
          { beat: 4, durBeats: 0.55, notes: n(0), vel: 0.80 }, { beat: 4.5, durBeats: 0.55, notes: n(7), vel: 0.74 },
          { beat: 5, durBeats: 0.55, notes: n(12), vel: 0.78 }, { beat: 5.5, durBeats: 0.55, notes: n(7), vel: 0.72 },
          { beat: 6, durBeats: 0.55, notes: n(7), vel: 0.80 }, { beat: 6.5, durBeats: 0.55, notes: n(11), vel: 0.74 },
          { beat: 7, durBeats: 0.95, notes: n([11, 14]), vel: 0.80 }
        ]
      },
      {
        id: "guitar", stem: "guitar", pan: panFor("guitar", 0.5), gain: boostFor("guitar", 0.86), queryable: true,
        events: [
          { beat: 0, durBeats: 1.7, notes: n([-3, 0, 4], rootMid), vel: 0.82, guitarVoicing: true },
          { beat: 2, durBeats: 1.7, notes: n([-7, -3, 0], rootMid), vel: 0.80, guitarVoicing: true },
          { beat: 4, durBeats: 1.7, notes: n([0, 4, 7], rootMid), vel: 0.82, guitarVoicing: true },
          { beat: 6, durBeats: 1.8, notes: n([-5, -1, 2], rootMid), vel: 0.82, guitarVoicing: true }
        ]
      },
      {
        id: "strings", stem: "strings", pan: panFor("strings", -0.65), gain: boostFor("strings", 0.80), queryable: true,
        events: [
          { beat: 0.5, durBeats: 1.5, notes: n(21), vel: 0.78 },
          { beat: 2.5, durBeats: 1.5, notes: n(19), vel: 0.76 },
          { beat: 4.5, durBeats: 1.5, notes: n(16), vel: 0.78 },
          { beat: 6.25, durBeats: 1.6, notes: n(14), vel: 0.80 }
        ]
      },
      {
        id: "voice", stem: "voice", pan: panFor("voice", 0.65), gain: boostFor("voice", 0.82), queryable: true,
        events: [
          { beat: 1, durBeats: 1.2, notes: n([12, 16]), vel: 0.76 },
          { beat: 3, durBeats: 1.2, notes: n([12, 17]), vel: 0.76 },
          { beat: 5, durBeats: 1.2, notes: n([12, 16]), vel: 0.78 },
          { beat: 6.75, durBeats: 1.2, notes: n([11, 14]), vel: 0.76 }
        ]
      }
    ]
  });
}

/* =====================================================
   GENERATOR FÜR ALLE 4 STUFEN
   ===================================================== */

const SOUNDSTAGE_STYLES = ["soul-funk", "acoustic-pop", "jazz-bossa", "chamber-pop"];
const SOUNDSTAGE_KEY_OFFSETS = [-3, -2, 0, 2, 3, 5];

function shuffleSoundstageList(list) {
  const arr = Array.isArray(list) ? list.slice() : [];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pickDistinctPanValues(count, pool, excludeValues = [], minDist = 0.3) {
  const chosen = [];
  const shuffled = shuffleSoundstageList(pool);
  for (const val of shuffled) {
    if (chosen.length >= count) break;
    const okExclude = excludeValues.every(ex => Math.abs(val - ex) >= minDist);
    const okChosen = chosen.every(c => Math.abs(val - c) >= minDist);
    if (okExclude && okChosen) chosen.push(val);
  }
  while (chosen.length < count) {
    const fallback = shuffled[chosen.length % shuffled.length] ?? 0;
    chosen.push(fallback);
  }
  return chosen;
}

function generateProdSoundstageExercise() {
  const lvl = Math.max(1, Math.min(4, parseInt(state.settings.prodSoundstageDifficulty, 10) || 1));
  const prevStyle = state.currentExercise?.type === "prod-soundstage" ? state.currentExercise.styleId : null;
  const styleCandidates = SOUNDSTAGE_STYLES.filter(s => s !== prevStyle);
  const styleId = styleCandidates[Math.floor(Math.random() * styleCandidates.length)] || SOUNDSTAGE_STYLES[0];
  const rootOffset = SOUNDSTAGE_KEY_OFFSETS[Math.floor(Math.random() * SOUNDSTAGE_KEY_OFFSETS.length)];

  // Grund-Arrangement einmal prüfen, welche abfragbaren Instrumente der Stil enthält
  const probe = buildSoundstageArrangement(styleId, rootOffset, {}, []);
  const queryableTracks = probe.tracks.filter(t => t.queryable);
  // In Stufe 1: 4 Spuren insgesamt (Drums + 3 melodische/Perc-Spuren) für klare Ortung
  let activeTracksIds;
  if (lvl === 1) {
    const core = shuffleSoundstageList(queryableTracks.filter(t => t.id !== "bass")).slice(0, 3);
    activeTracksIds = ["drums", "bass", ...core.map(t => t.id)];
  } else {
    activeTracksIds = probe.tracks.map(t => t.id);
  }

  const activeQueryable = queryableTracks.filter(t => activeTracksIds.includes(t.id));
  // Bevorzugt klar ortbare Mittel-/Hochton-Instrumente als Hauptziel (Bass seltener, aber in Stufe 2–4 möglich)
  const preferredTargets = activeQueryable.filter(t => t.id !== "bass");
  const targetPool = lvl === 1 ? preferredTargets : activeQueryable;

  const trackPans = { drums: 0 };
  let targetTracks = [];
  let choices = [];
  let reviewScope = null;
  let reviewKey = null;

  if (lvl === 1 || lvl === 2) {
    const zones = getSoundstageZonesForLevel(lvl);
    const zoneKeys = zones.map(z => z.key);
    const scope = `prod-soundstage:${lvl}`;
    const prevKey = state.currentExercise?.type === "prod-soundstage" ? state.currentExercise.reviewKey : null;
    const chosenZoneKey = typeof pickTargetKeyWithSessionReview === "function"
      ? pickTargetKeyWithSessionReview(scope, zoneKeys, prevKey)
      : zoneKeys[Math.floor(Math.random() * zoneKeys.length)];
    const chosenZone = getSoundstageZoneDef(chosenZoneKey, lvl);

    const prevInst = state.currentExercise?.type === "prod-soundstage" ? state.currentExercise.targetInstrumentId : null;
    const instCandidates = targetPool.filter(t => t.id !== prevInst);
    const chosenInst = (instCandidates.length ? instCandidates : targetPool)[Math.floor(Math.random() * (instCandidates.length || targetPool.length))];

    trackPans[chosenInst.id] = chosenZone.pan;
    const others = activeQueryable.filter(t => t.id !== chosenInst.id);
    const otherZonePans = pickDistinctPanValues(
      others.length,
      zones.map(z => z.pan),
      [chosenZone.pan],
      lvl === 1 ? 0.45 : 0.28
    );
    others.forEach((t, idx) => {
      // Bass bleibt in Stufe 1 zentriert oder sehr nah an der Mitte
      trackPans[t.id] = (lvl === 1 && t.id === "bass") ? 0 : otherZonePans[idx];
    });

    targetTracks = [{
      id: chosenInst.id,
      pan: chosenZone.pan,
      pct: chosenZone.pct,
      zoneKey: chosenZone.key
    }];
    choices = zoneKeys;
    reviewScope = scope;
    reviewKey = chosenZone.key;
  } else if (lvl === 3) {
    // Stufe 3: Stufenlose Soundstage (5-%-Schritte, -100 bis +100)
    const prevInst = state.currentExercise?.type === "prod-soundstage" ? state.currentExercise.targetInstrumentId : null;
    const instCandidates = targetPool.filter(t => t.id !== prevInst);
    const chosenInst = (instCandidates.length ? instCandidates : targetPool)[Math.floor(Math.random() * (instCandidates.length || targetPool.length))];

    // Alle 5-%-Positionen von -100 bis +100 (41 mögliche Positionen)
    const pctSteps = [];
    for (let p = -100; p <= 100; p += 5) pctSteps.push(p);
    const targetPct = pctSteps[Math.floor(Math.random() * pctSteps.length)];
    const targetPan = targetPct / 100;

    trackPans[chosenInst.id] = targetPan;
    const others = activeQueryable.filter(t => t.id !== chosenInst.id);
    const otherPans = pickDistinctPanValues(others.length, [-0.9, -0.65, -0.35, 0, 0.35, 0.65, 0.9], [targetPan], 0.28);
    others.forEach((t, idx) => {
      trackPans[t.id] = otherPans[idx];
    });

    targetTracks = [{
      id: chosenInst.id,
      pan: targetPan,
      pct: targetPct,
      zoneKey: formatSoundstagePanShort(targetPct)
    }];
    choices = [];
  } else {
    // Stufe 4: 3 Instrumente gleichzeitig auf das 7-Zonen-Raster mappen
    const zones = SOUNDSTAGE_ZONES_7;
    const picked = shuffleSoundstageList(preferredTargets).slice(0, 3);
    const pickedPans = pickDistinctPanValues(picked.length, zones.map(z => z.pan), [], 0.28);

    picked.forEach((t, idx) => {
      const panVal = pickedPans[idx];
      const zDef = zones.find(z => Math.abs(z.pan - panVal) < 0.02) || zones[3];
      trackPans[t.id] = zDef.pan;
      targetTracks.push({
        id: t.id,
        pan: zDef.pan,
        pct: zDef.pct,
        zoneKey: zDef.key
      });
    });

    const targetIds = new Set(picked.map(t => t.id));
    const others = activeQueryable.filter(t => !targetIds.has(t.id));
    const otherPans = pickDistinctPanValues(others.length, zones.map(z => z.pan), pickedPans, 0.25);
    others.forEach((t, idx) => {
      trackPans[t.id] = t.id === "bass" ? 0 : otherPans[idx];
    });
    choices = zones.map(z => z.key);
  }

  const fullArrangement = buildSoundstageArrangement(styleId, rootOffset, trackPans, targetTracks.map(t => t.id));
  fullArrangement.tracks = fullArrangement.tracks.filter(t => activeTracksIds.includes(t.id));

  const primary = targetTracks[0];
  if (typeof audioEngine !== "undefined" && typeof audioEngine.prefetchSoundstageStems === "function") {
    const stems = [...new Set(fullArrangement.tracks.map(t => t.stem).filter(s => s !== "percussion"))];
    audioEngine.prefetchSoundstageStems(stems);
  }

  state.currentExercise = {
    type: "prod-soundstage",
    level: lvl,
    styleId,
    keyName: getSoundstageStyleLabel(styleId),
    arrangement: fullArrangement,
    targetTracks,
    targetInstrumentId: primary.id,
    targetIndex: 0,
    targetItem: {
      key: primary.zoneKey,
      pan: primary.pan,
      pct: primary.pct,
      symbol: formatSoundstagePanShort(primary.pct),
      label: `${getSoundstageInstrumentLabel(primary.id)}: ${formatSoundstagePanLabel(primary.pct)}`,
      short: formatSoundstagePanShort(primary.pct),
      displayMain: formatSoundstagePanShort(primary.pct),
      desc: `${getSoundstageInstrumentLabel(primary.id)} • ${formatSoundstagePanLabel(primary.pct)}`
    },
    bars: [{ symbol: getSoundstageInstrumentLabel(primary.id) }],
    choices,
    sliderPct: 0,
    sliderTouched: false,
    multiSelectedInstId: targetTracks[0]?.id || null,
    multiAssignments: {},
    soloRevealActive: false,
    focusHelpActive: false,
    reviewScope,
    reviewKey
  };
}

/* =====================================================
   VISUELLE SOUNDSTAGE-BÜHNE (HALBKREIS-SVG, DIR="LTR")
   ===================================================== */

function soundstagePanToArcCoords(pan, radius = 84, cx = 160, cy = 108) {
  const clamped = Math.max(-1, Math.min(1, Number(pan) || 0));
  // -1 (Links) = PI, 0 (Mitte) = PI/2, +1 (Rechts) = 0
  const angle = Math.PI * (0.5 - clamped * 0.46);
  return {
    x: Math.round((cx + Math.cos(angle) * radius) * 10) / 10,
    y: Math.round((cy - Math.sin(angle) * radius) * 10) / 10
  };
}

function buildSoundstageVisualSVG(ex) {
  if (!ex || ex.type !== "prod-soundstage") return "";
  const isSolved = Boolean(ex.solved);
  const cx = 160;
  const cy = 108;
  const outerR = 88;
  const midR = 60;
  const innerR = 32;
  const targetIds = new Set((ex.targetTracks || []).map(t => t.id));

  // Winkel-Speichen für Orientierung (L100, L50, C, R50, R100)
  const spokes = [-1, -0.5, 0, 0.5, 1].map(p => {
    const pt = soundstagePanToArcCoords(p, outerR, cx, cy);
    return `<line x1="${cx}" y1="${cy}" x2="${pt.x}" y2="${pt.y}" class="ss-spoke" />`;
  }).join("");

  let markersSvg = "";

  if (isSolved) {
    // Komplettes Mix-Reveal: alle Spuren an ihren echten Positionen
    const tracks = ex.arrangement?.tracks || [];
    tracks.forEach((trItem, idx) => {
      const meta = SOUNDSTAGE_INSTRUMENT_META[trItem.id] || { abbr: "?", colorHex: "#666" };
      const isTarget = targetIds.has(trItem.id);
      const r = isTarget ? 78 : (48 + (idx % 2) * 15);
      const pos = soundstagePanToArcCoords(trItem.pan, r, cx, cy);
      if (isTarget) {
        markersSvg += `
          <line x1="${cx}" y1="${cy}" x2="${pos.x}" y2="${pos.y}" class="ss-target-ray" stroke="${meta.colorHex}" />
          <g class="ss-marker is-target">
            <circle cx="${pos.x}" cy="${pos.y}" r="13" fill="${meta.colorHex}" />
            <text x="${pos.x}" y="${pos.y + 3.8}" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700" fill="${meta.ink || "#FFFFFF"}">${escapeHtml(meta.abbr)}</text>
          </g>
        `;
      } else {
        markersSvg += `
          <g class="ss-marker is-context">
            <circle cx="${pos.x}" cy="${pos.y}" r="9.5" fill="var(--surface-white)" stroke="${meta.colorHex}" stroke-width="1.8" />
            <text x="${pos.x}" y="${pos.y + 3.1}" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="7.8" font-weight="700" fill="var(--raccoon-dark)">${escapeHtml(meta.abbr)}</text>
          </g>
        `;
      }
    });

    // In Stufe 3: Nutzer-Tipp als gestrichelten Vergleichs-Marker anzeigen
    if (ex.level === 3 && Number.isFinite(ex.lastSubmittedPct)) {
      const userPos = soundstagePanToArcCoords(ex.lastSubmittedPct / 100, 78, cx, cy);
      const targetPos = soundstagePanToArcCoords(ex.targetItem.pan, 78, cx, cy);
      markersSvg += `
        <line x1="${userPos.x}" y1="${userPos.y}" x2="${targetPos.x}" y2="${targetPos.y}" class="ss-diff-line" />
        <circle cx="${userPos.x}" cy="${userPos.y}" r="5.5" class="ss-user-guess-dot" />
      `;
    }
  } else if (ex.level === 3) {
    // Live-Vorschau des stufenlosen Reglers
    const pan = (Number(ex.sliderPct) || 0) / 100;
    const pos = soundstagePanToArcCoords(pan, 78, cx, cy);
    const meta = SOUNDSTAGE_INSTRUMENT_META[ex.targetInstrumentId] || { abbr: "?", colorHex: "#3C8C68" };
    markersSvg += `
      <line x1="${cx}" y1="${cy}" x2="${pos.x}" y2="${pos.y}" class="ss-live-ray" />
      <g class="ss-marker is-live">
        <circle cx="${pos.x}" cy="${pos.y}" r="12.5" fill="${meta.colorHex}" />
        <text x="${pos.x}" y="${pos.y + 3.6}" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700" fill="${meta.ink || "#FFFFFF"}">${escapeHtml(meta.abbr)}</text>
      </g>
    `;
  } else if (ex.level === 4) {
    // Live-Marker für alle bereits zugeordneten Instrumente in Stufe 4
    (ex.targetTracks || []).forEach((t, idx) => {
      const assignedKey = ex.multiAssignments?.[t.id];
      if (!assignedKey) return;
      const zDef = getSoundstageZoneDef(assignedKey, 4);
      const meta = SOUNDSTAGE_INSTRUMENT_META[t.id] || { abbr: "?", colorHex: "#3C8C68" };
      const r = 78 - (idx * 12);
      const pos = soundstagePanToArcCoords(zDef.pan, r, cx, cy);
      markersSvg += `
        <g class="ss-marker is-live">
          <circle cx="${pos.x}" cy="${pos.y}" r="11" fill="${meta.colorHex}" />
          <text x="${pos.x}" y="${pos.y + 3.4}" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="8.6" font-weight="700" fill="${meta.ink || "#FFFFFF"}">${escapeHtml(meta.abbr)}</text>
        </g>
      `;
    });
  } else {
    // Stufe 1 & 2 vor Antwort: offener Frage-Indikator im Zentrum des Bogens
    const meta = SOUNDSTAGE_INSTRUMENT_META[ex.targetInstrumentId] || { abbr: "?", colorHex: "#3C8C68" };
    markersSvg += `
      <g class="ss-marker is-mystery">
        <circle cx="${cx}" cy="${cy - 54}" r="14" fill="var(--surface-white)" stroke="${meta.colorHex}" stroke-width="2" stroke-dasharray="3 2.5" />
        <text x="${cx}" y="${cy - 49.5}" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="11.5" font-weight="700" fill="var(--raccoon-dark)">?</text>
      </g>
    `;
  }

  return `
    <svg class="ss-stage-svg" viewBox="0 0 320 124" fill="none" aria-hidden="true">
      <path d="M ${cx - outerR} ${cy} A ${outerR} ${outerR} 0 0 1 ${cx + outerR} ${cy}" class="ss-arc ss-arc-outer" />
      <path d="M ${cx - midR} ${cy} A ${midR} ${midR} 0 0 1 ${cx + midR} ${cy}" class="ss-arc" />
      <path d="M ${cx - innerR} ${cy} A ${innerR} ${innerR} 0 0 1 ${cx + innerR} ${cy}" class="ss-arc" />
      <line x1="${cx - outerR - 8}" y1="${cy}" x2="${cx + outerR + 8}" y2="${cy}" class="ss-baseline" />
      ${spokes}
      <text x="${cx - outerR - 14}" y="${cy + 3.5}" text-anchor="end" font-family="'Lauscher Sans', sans-serif" font-size="10" font-weight="700" class="ss-axis-label">L</text>
      <text x="${cx}" y="${cy - outerR - 6}" text-anchor="middle" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700" class="ss-axis-label">C</text>
      <text x="${cx + outerR + 14}" y="${cy + 3.5}" text-anchor="start" font-family="'Lauscher Sans', sans-serif" font-size="10" font-weight="700" class="ss-axis-label">R</text>
      <circle cx="${cx}" cy="${cy}" r="5.5" class="ss-listener-dot" />
      ${markersSvg}
    </svg>
  `;
}

function renderSoundstageVisual(ex = state.currentExercise) {
  const host = document.getElementById("stageSoundstageVisual");
  if (!host) return;
  if (!ex || ex.type !== "prod-soundstage") {
    host.classList.add("hidden");
    host.innerHTML = "";
    return;
  }

  const targetIds = new Set((ex.targetTracks || []).map(t => t.id));
  const castHtml = (ex.arrangement?.tracks || [])
    .filter(t => t.id !== "drums")
    .map(t => {
      const meta = SOUNDSTAGE_INSTRUMENT_META[t.id] || { abbr: "", colorHex: "#666" };
      const isTarget = targetIds.has(t.id);
      const posBadge = ex.solved ? ` · ${formatSoundstagePanShort(Math.round(t.pan * 100))}` : "";
      return `
        <span class="ss-cast-chip ${isTarget ? "is-target" : ""}" style="--ss-inst-color:${meta.colorHex}">
          <span class="ss-cast-dot" aria-hidden="true"></span>
          <span>${escapeHtml(getSoundstageInstrumentLabel(t.id))}${escapeHtml(posBadge)}</span>
        </span>
      `;
    }).join("");

  host.innerHTML = `
    <div class="ss-stage-canvas" dir="ltr">${buildSoundstageVisualSVG(ex)}</div>
    <div class="ss-cast-row">${castHtml}</div>
  `;
  host.classList.remove("hidden");
}

/* =====================================================
   ANTWORT-UI (5 ZONEN / 7 ZONEN / SLIDER / 3-INSTRUMENT)
   ===================================================== */

function getSoundstageZoneSubLabel(zoneKey, level = 1) {
  if (zoneKey === "C") return tr("Mitte", "Center");
  if (level === 1) {
    if (zoneKey === "L100") return tr("Hart Links", "Hard Left");
    if (zoneKey === "L50")  return tr("Halblinks", "Mid-Left");
    if (zoneKey === "R50")  return tr("Halbrechts", "Mid-Right");
    if (zoneKey === "R100") return tr("Hart Rechts", "Hard Right");
  }
  if (zoneKey === "L100" || zoneKey === "R100") return tr("Außen", "Wide");
  if (zoneKey === "L65"  || zoneKey === "R65")  return tr("Mittel", "Mid");
  if (zoneKey === "L30"  || zoneKey === "R30")  return tr("Leicht", "Slight");
  return "";
}

function renderSoundstageAnswerUI(ex) {
  const wrap = document.getElementById("soundstageControlWrap");
  if (!wrap) return;
  if (!ex || ex.type !== "prod-soundstage") {
    wrap.classList.add("hidden");
    wrap.innerHTML = "";
    return;
  }

  wrap.classList.remove("hidden");
  const restoreFocus = rememberControlFocus(wrap, { fallback: ["[data-ss-compare]"] });
  const lvl = ex.level || 1;
  const isSolved = Boolean(ex.solved);

  // Nach dem Lösen: Solo/Vollmix-A/B-Vergleichsleiste anzeigen (außer im strengen Blind-Exam)
  const showSoloBar = isSolved && !state.exam?.active;
  const soloTargetLabel = getSoundstageInstrumentLabel(ex.targetInstrumentId);
  const soloBarHtml = showSoloBar ? `
    <div class="ss-reveal-compare">
      <button type="button" class="btn-tool ss-compare-btn ${!ex.soloRevealActive ? "active" : ""}" aria-pressed="${!ex.soloRevealActive}" data-ss-compare="full">
        ${escapeHtml(tr("Vollmix hören", "Hear Full Mix"))}
      </button>
      <button type="button" class="btn-tool ss-compare-btn ${ex.soloRevealActive ? "active" : ""}" aria-pressed="${Boolean(ex.soloRevealActive)}" data-ss-compare="solo">
        ${escapeHtml(tf("Solo: {inst}", "Solo: {inst}", { inst: soloTargetLabel }))}
      </button>
    </div>
  ` : "";

  if (lvl === 1 || lvl === 2) {
    const zones = getSoundstageZonesForLevel(lvl);
    const buttonsHtml = zones.map(z => {
      const isCorrectZone = isSolved && z.key === ex.targetItem.key;
      const isWrongZone = ex.wrongZoneKeys?.includes(z.key);
      const subLbl = getSoundstageZoneSubLabel(z.key, lvl);
      return `
        <button type="button"
          class="degree-btn ss-zone-btn ${isCorrectZone ? "btn-correct" : ""} ${isWrongZone ? "btn-wrong" : ""}"
          data-ss-zone="${z.key}"
          ${isSolved ? "disabled" : ""}>
          <div class="degree-roman ss-zone-short">${escapeHtml(z.short)}</div>
          <span class="degree-label ss-zone-sub">${escapeHtml(subLbl)}</span>
        </button>
      `;
    }).join("");

    wrap.innerHTML = `
      ${soloBarHtml}
      <div class="ss-zone-strip is-count-${zones.length}" dir="ltr">${buttonsHtml}</div>
    `;

    wrap.querySelectorAll("[data-ss-zone]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        handleSoundstageZoneAnswer(btn.dataset.ssZone, btn, e);
      });
    });
  } else if (lvl === 3) {
    const val = Number(ex.sliderPct) || 0;
    wrap.innerHTML = `
      ${soloBarHtml}
      <div class="ss-slider-panel" dir="ltr">
        <div class="ss-slider-meta">
          <span class="ss-slider-end">L 100 %</span>
          <strong id="ssSliderReadout" class="ss-slider-readout">${escapeHtml(formatSoundstagePanLabel(val))}</strong>
          <span class="ss-slider-end">R 100 %</span>
        </div>
        <input id="ssPanSlider" class="ss-pan-slider" type="range" min="-100" max="100" step="5" value="${val}" ${isSolved ? "disabled" : ""} aria-label="${escapeHtml(tr("Stereo-Position wählen", "Choose stereo position"))}">
        <button id="ssSliderSubmitBtn" type="button" class="btn-primary-action ss-submit-btn" ${isSolved ? "disabled" : ""}>
          ${escapeHtml(tr("Position prüfen", "Check Position"))}
        </button>
      </div>
    `;

    const slider = document.getElementById("ssPanSlider");
    const readout = document.getElementById("ssSliderReadout");
    slider?.addEventListener("input", () => {
      ex.sliderPct = parseInt(slider.value, 10) || 0;
      ex.sliderTouched = true;
      if (readout) readout.textContent = formatSoundstagePanLabel(ex.sliderPct);
      renderSoundstageVisual(ex);
    });
    document.getElementById("ssSliderSubmitBtn")?.addEventListener("click", (e) => {
      handleSoundstageSliderSubmit(e);
    });
  } else {
    // Stufe 4: 3 Instrumente auf 7 Zonen mappen
    const targets = ex.targetTracks || [];
    const activeId = ex.multiSelectedInstId || targets[0]?.id;
    const assignedMap = ex.multiAssignments || {};
    const allAssigned = targets.length > 0 && targets.every(t => Boolean(assignedMap[t.id]));

    const instTabsHtml = targets.map(t => {
      const meta = SOUNDSTAGE_INSTRUMENT_META[t.id] || { abbr: "?", colorHex: "#3C8C68" };
      const assignedKey = assignedMap[t.id] || "";
      const isSelected = t.id === activeId;
      const evalState = ex.multiEval?.[t.id] || "";
      return `
        <button type="button"
          class="ss-multi-inst-btn ${isSelected ? "active" : ""} ${assignedKey ? "is-assigned" : ""} ${evalState === "ok" ? "is-ok" : ""} ${evalState === "wrong" ? "is-wrong" : ""}" aria-pressed="${isSelected}"
          data-ss-inst="${t.id}"
          style="--ss-inst-color:${meta.colorHex}">
          <span class="ss-multi-inst-icon">${buildSoundstageInstrumentIconSVG(t.id)}</span>
          <span class="ss-multi-inst-name">${escapeHtml(getSoundstageInstrumentLabel(t.id))}</span>
          <span class="ss-multi-inst-pos">${escapeHtml(assignedKey ? getSoundstageZoneDef(assignedKey, 4).short : "–")}</span>
        </button>
      `;
    }).join("");

    const zones = SOUNDSTAGE_ZONES_7;
    const activeAssignedKey = assignedMap[activeId] || "";
    const zonesHtml = zones.map(z => {
      const occupiedBy = targets.filter(t => assignedMap[t.id] === z.key);
      const dotsHtml = occupiedBy.map(t => {
        const meta = SOUNDSTAGE_INSTRUMENT_META[t.id] || { abbr: "?", colorHex: "#3C8C68" };
        return `<span class="ss-zone-tag" style="background:${meta.colorHex};color:${meta.ink || "#FFFFFF"}">${escapeHtml(meta.abbr)}</span>`;
      }).join("");
      return `
        <button type="button"
          class="degree-btn ss-zone-btn ss-zone-multi ${activeAssignedKey === z.key ? "is-selected" : ""}" aria-pressed="${activeAssignedKey === z.key}"
          data-ss-multi-zone="${z.key}"
          ${isSolved ? "disabled" : ""}>
          <div class="degree-roman ss-zone-short">${escapeHtml(z.short)}</div>
          <span class="ss-zone-tags">${dotsHtml}</span>
        </button>
      `;
    }).join("");

    wrap.innerHTML = `
      ${soloBarHtml}
      <div class="ss-multi-inst-row">${instTabsHtml}</div>
      <div class="ss-zone-strip is-count-7" dir="ltr">${zonesHtml}</div>
      <button id="ssMultiSubmitBtn" type="button" class="btn-primary-action ss-submit-btn" ${isSolved || !allAssigned ? "disabled" : ""}>
        ${escapeHtml(tr("Mix prüfen", "Check Mix"))}
      </button>
    `;

    wrap.querySelectorAll("[data-ss-inst]").forEach(btn => {
      btn.addEventListener("click", () => {
        ex.multiSelectedInstId = btn.dataset.ssInst;
        if (isSolved) {
          ex.targetInstrumentId = ex.multiSelectedInstId;
        }
        renderSoundstageAnswerUI(ex);
      });
    });

    wrap.querySelectorAll("[data-ss-multi-zone]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (isSolved || !activeId) return;
        if (!ex.multiAssignments) ex.multiAssignments = {};
        ex.multiAssignments[activeId] = btn.dataset.ssMultiZone;
        // Automatisch zum nächsten noch nicht gesetzten Instrument weiterhüpfen
        const nextUnset = targets.find(t => !ex.multiAssignments[t.id]);
        if (nextUnset) ex.multiSelectedInstId = nextUnset.id;
        renderSoundstageVisual(ex);
        renderSoundstageAnswerUI(ex);
      });
    });

    document.getElementById("ssMultiSubmitBtn")?.addEventListener("click", (e) => {
      handleSoundstageMultiSubmit(e);
    });
  }

  wrap.querySelectorAll("[data-ss-compare]").forEach(btn => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.ssCompare;
      triggerSoundstageComparePlayback(mode === "solo");
    });
  });
  restoreFocus();
}

/* =====================================================
   WIEDERGABE, SOLO-VERGLEICH & L/R-TEST
   ===================================================== */

function updateSoundstageStageHeader(ex, phase = "idle", detailText = "") {
  if (!ex || ex.type !== "prod-soundstage") return;
  const subEl = document.getElementById("stageSubtext");
  const mainEl = document.getElementById("stageMainText");
  const descEl = document.getElementById("stageFunctionText");
  const instName = getSoundstageInstrumentLabel(ex.targetInstrumentId);

  if (phase === "solved") {
    if (subEl) subEl.textContent = `${tr("RICHTIG!", "CORRECT!")} • ${getSoundstageStyleLabel(ex.styleId)}`;
    if (mainEl) {
      mainEl.textContent = ex.level === 4
        ? tr("Bühne komplett!", "Soundstage Mapped!")
        : `${instName} · ${formatSoundstagePanShort(ex.targetItem.pct)}`;
    }
    if (descEl) {
      descEl.textContent = detailText || (
        ex.level === 4
          ? tr("Tippe „Solo“ oder „Vollmix“, um die Position im Mix zu vergleichen.", "Tap “Solo” or “Full Mix” to compare the position inside the mix.")
          : tf(
              "{pos} · Tippe „Solo“ oder „Vollmix“ zum Nachhören.",
              "{pos} · Tap “Solo” or “Full Mix” to compare.",
              { pos: formatSoundstagePanLabel(ex.targetItem.pct) }
            )
      );
    }
    return;
  }

  if (phase === "wrong") {
    if (subEl) subEl.textContent = tr("NOCH NICHT GANZ", "NOT QUITE");
    if (mainEl) {
      mainEl.textContent = ex.level === 4
        ? tr("3 Instrumente orten", "Locate 3 Instruments")
        : instName;
    }
    if (descEl) {
      descEl.textContent = detailText || tr("Hör nochmal genau hin und probiere es erneut.", "Listen closely and try again.");
    }
    return;
  }

  if (phase === "awaiting") {
    if (subEl) {
      subEl.textContent = ex.level === 4
        ? tr("3 INSTRUMENTE • DEIN TIPP", "3 INSTRUMENTS • YOUR PICK")
        : tr("GESUCHTES INSTRUMENT • DEIN TIPP", "TARGET INSTRUMENT • YOUR PICK");
    }
    if (mainEl) {
      mainEl.textContent = ex.level === 4
        ? tr("3 Instrumente orten", "Locate 3 Instruments")
        : instName;
    }
    if (descEl) {
      if (ex.focusHelpActive) {
        descEl.textContent = tf("Fokus-Hilfe aktiv: {inst} steht etwas weiter vorn im Mix.", "Focus help active: {inst} is brought slightly forward in the mix.", { inst: instName });
      } else {
        descEl.textContent = tr("Wähle unten die gehörte Position – oder hör nochmal rein.", "Pick the position you heard below — or replay anytime.");
      }
    }
    return;
  }

  if (subEl) {
    subEl.textContent = ex.level === 4
      ? tr("GESUCHT: 3 INSTRUMENTE", "TARGET: 3 INSTRUMENTS")
      : tr("GESUCHTES INSTRUMENT", "TARGET INSTRUMENT");
  }
  if (mainEl) {
    mainEl.textContent = ex.level === 4
      ? tr("3 Instrumente orten", "Locate 3 Instruments")
      : instName;
  }
  if (descEl) {
    if (ex.focusHelpActive) {
      descEl.textContent = tf("Fokus-Hilfe aktiv: {inst} steht etwas weiter vorn im Mix.", "Focus help active: {inst} is brought slightly forward in the mix.", { inst: instName });
    } else if (ex.level === 4) {
      descEl.textContent = tr("Wähle jedes Instrument und setze seine Position im Stereobild.", "Pick each instrument and place its position in the stereo field.");
    } else if (phase === "playing") {
      descEl.textContent = tr("Höre den Mix und bestimme die Panorama-Position.", "Listen to the mix and pinpoint its panning position.");
    } else {
      descEl.textContent = tr("Drücke unten auf Abspielen und orte es im Stereobild.", "Press Play below and locate it in the stereo field.");
    }
  }
}

function playSoundstageExercise(ex, currentId, listenOnlyCycleToken) {
  if (!ex || ex.type !== "prod-soundstage" || !ex.arrangement) return;
  const isListenOnly = Boolean(state.listenOnly?.active);

  function runMixCycle() {
    if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
    setCentralStageMode(ex.solved ? "stage-playing" : "stage-target");
    updateStageMascot(ex.solved ? "listening" : "question");
    updateSoundstageStageHeader(ex, ex.solved ? "solved" : "playing");
    renderSoundstageVisual(ex);

    const soloId = ex.solved && ex.soloRevealActive ? ex.targetInstrumentId : null;
    const focusId = !ex.solved && ex.focusHelpActive && !state.exam?.active ? ex.targetInstrumentId : null;

    audioEngine.playSoundstageMix(ex.arrangement, {
      soloTrackId: soloId,
      focusTrackId: focusId,
      onEnded: () => {
        if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
        if (isListenOnly) {
          if (state.listenOnly?.active && state.listenOnly.token === listenOnlyCycleToken && state.currentExercise === ex) {
            handleListenOnlyPromptEnded(ex);
          }
          return;
        }
        if (state?.settings?.loop && !state.exam?.active && !ex.solved) {
          audioEngine.registerTimer(() => {
            if (!state.isPlaying || audioEngine.playbackId !== currentId) return;
            runMixCycle();
          }, 420);
        } else if (typeof completePromptPlayback === "function") {
          completePromptPlayback(ex);
        } else {
          state.isPlaying = false;
          updatePlayButtonUI(false);
        }
      }
    });
  }

  runMixCycle();
}

function triggerSoundstageComparePlayback(soloMode) {
  const ex = state.currentExercise;
  if (!ex || ex.type !== "prod-soundstage") return;
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
  ex.soloRevealActive = Boolean(soloMode);
  renderSoundstageAnswerUI(ex);
  if (typeof stopPlayback === "function") stopPlayback();
  state.isPlaying = true;
  updatePlayButtonUI(true);
  const currentId = audioEngine.playbackId;
  playSoundstageExercise(ex, currentId, 0);
}

function triggerSoundstageLRCheck() {
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
  const refBtn = document.getElementById("tonicRefBtn");
  const refLbl = document.getElementById("tonicRefLabel");
  audioEngine.playStereoLRCheck(
    (side) => {
      if (refBtn) refBtn.classList.toggle("btn-active", Boolean(side));
      if (refLbl) {
        if (side === "L") refLbl.textContent = tr("◄ Links", "◄ Left");
        else if (side === "R") refLbl.textContent = tr("Rechts ►", "Right ►");
        else refLbl.textContent = tr("L / R Test", "L / R Check");
      }
    },
    () => {
      if (refBtn) refBtn.classList.remove("btn-active");
      if (refLbl) refLbl.textContent = tr("L / R Test", "L / R Check");
    }
  );
}

/* =====================================================
   AUSWERTUNG (STUFEN 1–4)
   ===================================================== */

function finalizeSoundstageCorrect(ex, btnEl = null, inputEvent = null, customFeedback = "") {
  ex.solved = true;
  ex.isSolved = true;
  state.exerciseSolved = true;
  ex.soloRevealActive = false;
  clearWhySoundPick(ex);

  // Laufenden Mix sauber stoppen, BEVOR der Weiter-Timer registriert wird –
  // sonst bricht onEnded -> completePromptPlayback -> stopPlayback den Timer ab.
  const shouldAutoContinue = Boolean(state?.settings?.autoNextAfterCorrect || state?.settings?.loop);
  audioEngine.stopPlayback();
  state.isPlaying = false;
  if (typeof updatePlayButtonUI === "function") updatePlayButtonUI(false);
  const solvedPlaybackId = audioEngine.playbackId;

  if (typeof noteSessionReviewAnswer === "function" && ex.reviewScope && ex.reviewKey != null) {
    noteSessionReviewAnswer(ex, true, null);
  }
  const streakRes = typeof recordExerciseStreakSuccess === "function"
    ? recordExerciseStreakSuccess(ex)
    : { count: 0, isMilestone: false };
  if (typeof onExerciseSolvedForScaffold === "function") onExerciseSolvedForScaffold(ex, true);

  document.getElementById("feedbackContainer")?.classList.add("hidden");
  setCentralStageMode("stage-playing");
  updateStageMascot("happy");
  updateSoundstageStageHeader(ex, "solved", customFeedback);
  renderSoundstageVisual(ex);
  renderSoundstageAnswerUI(ex);
  if (typeof fitExerciseLayout === "function") fitExerciseLayout(false);

  if (typeof triggerCelebrationFeedback === "function") {
    const inputPoint = inputEvent && Number.isFinite(inputEvent.clientX)
      ? { x: inputEvent.clientX, y: inputEvent.clientY }
      : null;
    triggerCelebrationFeedback(btnEl || document.getElementById("centralStageCard"), {
      isMilestone: streakRes.isMilestone,
      inputPoint
    });
  }
  if (typeof announceForScreenReader === "function") {
    announceForScreenReader(customFeedback || tr("Richtig geortet!", "Located accurately!"));
  }

  if (!state.exam?.active && !state.listenOnly?.active) {
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== solvedPlaybackId) return;
      if (state.currentView !== "exercise" || state.currentExercise !== ex || state.exam?.active) return;
      if (typeof generateExercise === "function") generateExercise();
      if (shouldAutoContinue && typeof playSequence === "function") playSequence();
    }, holdForStageMoment(1850));
  }
}

function handleSoundstageZoneAnswer(zoneKey, btnEl, inputEvent = null) {
  const ex = state.currentExercise;
  if (!ex || ex.type !== "prod-soundstage" || ex.solved || ex.isSolved) return;

  if (state.exam?.active && typeof handleExamChoiceAnswer === "function") {
    handleExamChoiceAnswer(ex, zoneKey, btnEl);
    return;
  }

  const isCorrect = zoneKey === ex.targetItem.key;
  if (isCorrect) {
    btnEl?.classList.add("btn-correct");
    finalizeSoundstageCorrect(ex, btnEl, inputEvent);
  } else {
    if (!Array.isArray(ex.wrongZoneKeys)) ex.wrongZoneKeys = [];
    if (!ex.wrongZoneKeys.includes(zoneKey)) ex.wrongZoneKeys.push(zoneKey);
    btnEl?.classList.add("btn-wrong");
    if (typeof recordExerciseWrongAnswer === "function") recordExerciseWrongAnswer(ex);
    if (typeof noteSessionReviewAnswer === "function" && ex.reviewScope && ex.reviewKey != null) {
      noteSessionReviewAnswer(ex, false, zoneKey);
    }
    // Bei aktiven Lernhilfen schaltet ein Fehlversuch sanftes Fokus-Ducking beim Nachhören ein
    if (typeof isExerciseHintsActive === "function" && isExerciseHintsActive()) {
      ex.focusHelpActive = true;
    }
    const chosenDef = getSoundstageZoneDef(zoneKey, ex.level);
    const wrongMsg = tf(
      "Nicht ganz ({chosen}) – hör nochmal genau hin!",
      "Not quite ({chosen}) — listen closely again!",
      { chosen: chosenDef.short }
    );
    document.getElementById("feedbackContainer")?.classList.add("hidden");
    setCentralStageMode("stage-wrong");
    updateSoundstageStageHeader(ex, "wrong", wrongMsg);
    if (typeof announceForScreenReader === "function") {
      announceForScreenReader(tr("Noch nicht ganz – probiere es nochmal.", "Not quite — try again."));
    }
    noteWhySoundPick(ex, { targetKey: ex.targetItem.key, chosenKey: zoneKey });
  }
}

function handleSoundstageSliderSubmit(inputEvent = null) {
  const ex = state.currentExercise;
  if (!ex || ex.type !== "prod-soundstage" || ex.level !== 3 || ex.solved) return;
  const guessPct = Number(ex.sliderPct) || 0;
  const targetPct = Number(ex.targetItem.pct) || 0;
  const diff = Math.abs(guessPct - targetPct);
  ex.lastSubmittedPct = guessPct;

  if (diff <= SOUNDSTAGE_SLIDER_TOLERANCE_PCT) {
    const msg = diff === 0
      ? tf("Punktlandung! {target}", "Bullseye! {target}", { target: formatSoundstagePanLabel(targetPct) })
      : tf(
          "Stark! Dein Tipp: {guess} · Ziel: {target} (±{diff} %)",
          "Great ear! Your guess: {guess} · Target: {target} (±{diff}%)",
          { guess: formatSoundstagePanShort(guessPct), target: formatSoundstagePanShort(targetPct), diff }
        );
    finalizeSoundstageCorrect(ex, document.getElementById("ssSliderSubmitBtn"), inputEvent, msg);
  } else {
    if (typeof recordExerciseWrongAnswer === "function") recordExerciseWrongAnswer(ex);
    if (typeof isExerciseHintsActive === "function" && isExerciseHintsActive()) {
      ex.focusHelpActive = true;
    }
    const dirHint = guessPct < targetPct
      ? tr("etwas weiter rechts", "a little further right")
      : tr("etwas weiter links", "a little further left");
    const wrongMsg = tf(
      "Das Instrument sitzt {hint}.",
      "The instrument sits {hint}.",
      { hint: dirHint }
    );
    document.getElementById("feedbackContainer")?.classList.add("hidden");
    setCentralStageMode("stage-wrong");
    updateSoundstageStageHeader(ex, "wrong", wrongMsg);
    if (typeof announceForScreenReader === "function") {
      announceForScreenReader(tr("Noch etwas daneben – korrigiere den Regler.", "Slightly off — adjust the slider."));
    }
    noteWhySoundPick(ex, { targetKey: String(targetPct), chosenKey: String(guessPct) });
  }
}

function handleSoundstageMultiSubmit(inputEvent = null) {
  const ex = state.currentExercise;
  if (!ex || ex.type !== "prod-soundstage" || ex.level !== 4 || ex.solved) return;
  const targets = ex.targetTracks || [];
  const assigned = ex.multiAssignments || {};
  const evalMap = {};
  let correctCount = 0;

  targets.forEach(t => {
    const ok = assigned[t.id] === t.zoneKey;
    evalMap[t.id] = ok ? "ok" : "wrong";
    if (ok) correctCount += 1;
  });

  ex.multiEval = evalMap;
  if (correctCount === targets.length) {
    const cleanSweep = !ex.hadWrongAttempt;
    ex.soundstagePerfectMulti = cleanSweep;
    finalizeSoundstageCorrect(
      ex,
      document.getElementById("ssMultiSubmitBtn"),
      inputEvent,
      tr("Alle 3 Instrumente sitzen exakt an ihrem Platz!", "All 3 instruments placed accurately on the soundstage!")
    );
  } else {
    if (typeof recordExerciseWrongAnswer === "function") recordExerciseWrongAnswer(ex);
    const firstWrong = targets.find(t => evalMap[t.id] === "wrong");
    if (firstWrong) ex.multiSelectedInstId = firstWrong.id;
    renderSoundstageAnswerUI(ex);
    const wrongMsg = tf(
      "{ok} von {total} richtig – korrigiere die markierten Instrumente!",
      "{ok} of {total} right — adjust the highlighted instruments!",
      { ok: correctCount, total: targets.length }
    );
    document.getElementById("feedbackContainer")?.classList.add("hidden");
    setCentralStageMode("stage-wrong");
    updateSoundstageStageHeader(ex, "wrong", wrongMsg);
    noteWhySoundPick(ex, firstWrong && assigned[firstWrong.id]
      ? { targetKey: firstWrong.zoneKey, chosenKey: assigned[firstWrong.id], trackId: firstWrong.id }
      : null);
  }
}


// ---------- TUTORIAL-REZEPT (STEREOBILD) ----------

function buildTutorialSoundstageSvg(activeKind = "overview") {
  const lHi = activeKind === "left";
  const cHi = activeKind === "center";
  const rHi = activeKind === "right";
  const anyHi = lHi || cHi || rHi;
  const lblL = escapeHtml(tr("Links", "Left"));
  const lblC = escapeHtml(tr("Mitte", "Center"));
  const lblR = escapeHtml(tr("Rechts", "Right"));
  return `
    <svg class="ex-lens-svg" viewBox="0 0 264 118" role="img" aria-hidden="true" dir="ltr">
      <path d="M30 96 A102 82 0 0 1 234 96" fill="none" stroke="var(--border-strong)" stroke-width="2.4" stroke-dasharray="5 4"/>
      <line x1="132" y1="14" x2="132" y2="96" stroke="var(--border-soft)" stroke-width="1.5"/>
      <g opacity="${anyHi && !lHi ? 0.28 : 1}">
        <circle cx="52" cy="70" r="${lHi ? 14 : 11}" fill="var(--peach-strong)"/>
        <text x="52" y="104" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${lblL}</text>
      </g>
      <g opacity="${anyHi && !cHi ? 0.28 : 1}">
        <circle cx="132" cy="28" r="${cHi ? 14 : 11}" fill="var(--sage-strong)"/>
        <text x="132" y="104" text-anchor="middle" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${lblC}</text>
      </g>
      <g opacity="${anyHi && !rHi ? 0.28 : 1}">
        <circle cx="212" cy="70" r="${rHi ? 14 : 11}" fill="var(--lilac-strong)"/>
        <text x="212" y="104" text-anchor="middle" fill="var(--lilac-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${lblR}</text>
      </g>
    </svg>
  `;
}

function buildCuratedSoundstageDemoExercise(baseEx) {
  if (baseEx?.type === "prod-soundstage" && baseEx.arrangement) {
    return { ...baseEx, isTutorialDemo: true, solved: false };
  }
  if (typeof generateProdSoundstageExercise === "function") generateProdSoundstageExercise();
  return { ...state.currentExercise, isTutorialDemo: true, solved: false };
}

const SOUNDSTAGE_TUTORIAL_RECIPE = {
    groupId: "soundstage",
    title: () => tr("Stereobild verstehen", "Understanding Soundstage"),
    lens: {
      ideaTitle: () => tr("Wo steht das Instrument?", "Where does the instrument sit?"),
      ideaText: (ex) => (ex?.level || 1) === 4
        ? tr(
            "Stell dir eine echte Band auf einer Halbkreis-Bühne vor. Mit Kopfhörern hörst du genau, ob ein Instrument links, in der Mitte oder rechts steht – hier ordnest du gleich 3 Instrumente zu.",
            "Picture a real band on a semicircle stage. With headphones you hear whether an instrument sits left, center, or right — here you place 3 instruments."
          )
        : tr(
            "Stell dir eine echte Band auf einer Halbkreis-Bühne vor. Mit Kopfhörern hörst du sofort, ob das gesuchte Instrument eher links, in der Mitte oder rechts steht.",
            "Picture a real band on a semicircle stage. With headphones you immediately hear whether the target instrument sits left, center, or right."
          ),
      ideaMascotNote: () => tr(
        "Am besten mit Kopfhörern üben – auf Handylautsprechern ist Stereo kaum hörbar!",
        "Headphones make a huge difference — phone speakers barely show stereo width!"
      ),
      ideaSvg: () => buildTutorialSoundstageSvg("overview"),
      contrastTitle: () => tr("Links · Mitte · Rechts spüren!", "Feel Left · Center · Right!"),
      contrastHint: () => tr(
        "Tippe alle drei Positionen an und prüfe, ob deine Kopfhörer richtig sitzen!",
        "Tap all three positions and check that your headphones sit the right way!"
      ),
      contrastDoneHint: () => tr(
        "Super! Genau so verteilen sich auch die Instrumente im echten Band-Mix.",
        "Great! That’s exactly how the instruments spread across the real band mix."
      ),
      contrastSvg: (activeId) => buildTutorialSoundstageSvg(activeId || "overview"),
      contrastOptions: () => [
        { id: "left", tone: "peach", title: tr("Links (L)", "Left (L)"), sub: tr("linkes Ohr", "left ear"), play: () => playTutorialPannedPing(-0.92) },
        { id: "right", tone: "lilac", title: tr("Rechts (R)", "Right (R)"), sub: tr("rechtes Ohr", "right ear"), play: () => playTutorialPannedPing(0.92) },
        { id: "center", tone: "sage", title: tr("Mitte (C)", "Center (C)"), sub: tr("genau zwischen beiden Ohren", "right between both ears"), play: () => playTutorialPannedPing(0) }
      ],
      trickTitle: () => tr("Dein Stereo-Trick", "Your stereo trick"),
      tricks: () => [
        tr("Augen kurz schließen: Zeige gedanklich mit dem Finger dorthin, woher das Instrument kommt.", "Close your eyes briefly: mentally point to where the instrument comes from."),
        tr("Klangfarbe isolieren: Blende die übrige Band aus und folge nur dem gesuchten Instrument.", "Isolate the timbre: tune out the rest of the band and follow only the target instrument.")
      ],
      startCta: () => tr("▶ 1× gemeinsam orten", "▶ Locate 1× together")
    },
    buildCuratedExample: buildCuratedSoundstageDemoExercise,
    guided: {
      mode: "soundstage",
      playPrompt: (ex) => {
        if (ex?.arrangement && audioEngine?.isInitialized) {
          audioEngine.playSoundstageMix(ex.arrangement, { soloTrackId: null, focusTrackId: null });
        }
      },
      extraListenAction: {
        label: () => tr("Solo hören", "Hear solo"),
        onClick: (ex) => {
          if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
          if (typeof stopPlayback === "function") stopPlayback({ preserveStage: true });
          if (ex?.arrangement && audioEngine?.isInitialized) {
            audioEngine.playSoundstageMix(ex.arrangement, { soloTrackId: ex.targetInstrumentId, focusTrackId: null });
          }
        }
      },
      listenTitle: () => tr("Erst den Band-Mix hören", "Listen to the band mix first"),
      listenText: (ex) => {
        const inst = typeof getSoundstageInstrumentLabel === "function" ? getSoundstageInstrumentLabel(ex?.targetInstrumentId) : "";
        return (ex?.level || 1) === 4
          ? tr("Hör in den ganzen Mix hinein und achte auf die Positionen der 3 gesuchten Instrumente.", "Listen across the whole mix and spot where the 3 target instruments sit.")
          : tf("Achte im Mix auf „{inst}“ – probier gern auch „Solo hören“!", "Focus on “{inst}” in the mix — try “Hear solo” too!", { inst });
      },
      actTitle: () => tr("Jetzt du – bestätige die Position!", "Your turn — confirm the position!"),
      actText: (lbl, ex) => (ex?.level || 1) >= 3
        ? tf("Die Position ist bei {lbl} eingestellt – tippe unten auf den leuchtenden Knopf!", "Position is set to {lbl} — tap the glowing button below!", { lbl })
        : tf("Das Instrument sitzt bei {lbl} – tippe unten selbst auf die leuchtende Zone!", "The instrument sits at {lbl} — tap the glowing zone below yourself!", { lbl }),
      doneTitle: () => tr("Sauber geortet ✓", "Located cleanly ✓"),
      doneText: () => tr("Hör es noch einmal solo! Gleich starten 2 Aufgaben mit kleinen Stützrädern.", "Hear it solo once more! Next up are 2 tasks with gentle training wheels."),
      playConfirmation: (ex) => {
        if (ex?.arrangement && audioEngine?.isInitialized) {
          audioEngine.playSoundstageMix(ex.arrangement, {
            soloTrackId: (ex.level || 1) === 4 ? null : ex.targetInstrumentId,
            focusTrackId: null
          });
        }
      }
    },
    scaffold: {
      anchorText: () => tr("Fokussiere dich nur auf das gesuchte Instrument – links, Mitte oder rechts?", "Focus only on the target instrument — left, center, or right?"),
      tipText: (ex) => {
        const pct = Number(ex?.targetItem?.pct || 0);
        if (Math.abs(pct) <= 12) return tr("Tipp: Das Instrument steht sehr mittig im Stereobild.", "Tip: The instrument sits very close to the center.");
        return pct < 0
          ? tr("Tipp: Achte auf dein linkes Ohr – das Instrument liegt links der Mitte.", "Tip: Focus on your left ear — the instrument sits left of center.")
          : tr("Tipp: Achte auf dein rechtes Ohr – das Instrument liegt rechts der Mitte.", "Tip: Focus on your right ear — the instrument sits right of center.");
      },
      ahaText: () => tr("Stark geortet! Mit dem Solo-Vergleich schärfst du dein Panorama-Gehör enorm.", "Great placement! Comparing with solo sharpens your stereo ear fast.")
    }
  };

function buildSoundstageTutorialMeta(ex) {
  const instName = typeof getSoundstageInstrumentLabel === "function"
    ? getSoundstageInstrumentLabel(ex?.targetInstrumentId)
    : "";
  const lvl = ex?.level || 1;
  return {
    title: tr("So funktioniert: Stereobild & Panorama", "How it works: Soundstage & Panorama"),
    intro: lvl === 4
      ? tr(
          "Setze am besten Kopfhörer auf. Höre den Mehrspur-Mix und ordne alle 3 gesuchten Instrumente ihrer Position zwischen Links und Rechts zu.",
          "Headphones work best here. Listen to the multi-track mix and place all 3 target instruments across Left to Right."
        )
      : (lvl === 3
          ? tr(
              "Setze am besten Kopfhörer auf. Höre den Mehrspur-Mix und schiebe den Regler unten auf die gehörte Stereo-Position des gesuchten Instruments.",
              "Headphones work best here. Listen to the multi-track mix and move the slider below to the target instrument’s stereo position."
            )
          : tr(
              "Setze am besten Kopfhörer auf. Höre den Mehrspur-Mix, achte auf das gesuchte Instrument und tippe unten seine Position zwischen Links und Rechts.",
              "Headphones work best here. Listen to the multi-track mix, focus on the target instrument, and tap its position from Left to Right below."
            )),
    listen: lvl === 4
      ? tr(
          "Hör in den gesamten Mix hinein und achte auf die Positionen der 3 gesuchten Instrumente im Stereobild.",
          "Listen across the whole mix and notice where the 3 target instruments sit in the stereo field."
        )
      : tf(
          "Hör genau auf „{inst}“ im Mix – kommt es eher von links, aus der Mitte oder von rechts?",
          "Listen closely for “{inst}” in the mix — does it come from the left, center, or right?",
          { inst: instName }
        ),
    answerPrompt: (lbl) => lvl === 4
      ? tf(
          "So verteilen sich die 3 Instrumente: {lbl}. Wähle oben jedes Instrument und tippe seine Zone.",
          "Here is where the 3 instruments sit: {lbl}. Pick each instrument above and tap its zone.",
          { lbl }
        )
      : (lvl === 3
          ? tf(
              "„{inst}“ sitzt bei {lbl} – schiebe den Regler auf diese Position und bestätige. Gleich hörst du es noch einmal solo.",
              "“{inst}” sits at {lbl} — move the slider there and confirm. Next you’ll hear it solo once.",
              { inst: instName, lbl }
            )
          : tf(
              "„{inst}“ sitzt {lbl} – tippe unten auf die hervorgehobene Kachel. Gleich hörst du es noch einmal solo.",
              "“{inst}” sits at {lbl} — tap the highlighted tile below. Next you’ll hear it solo once.",
              { inst: instName, lbl }
            ))
  };
}

registerExerciseMode("prod-soundstage", {
  generate: () => generateProdSoundstageExercise(),
  play: ({ ex, currentId, listenOnlyCycleToken }) => playSoundstageExercise(ex, currentId, listenOnlyCycleToken),
  syncHeader({ ex }) {
    return {
      barsGridClass: "hidden",
      title: getLocalizedExamModeName(ex.type),
      badge: `${ex.keyName} • ${tf("Stufe {lvl}", "Level {lvl}", { lvl: ex.level })}`,
      prompt: ex.level === 4
        ? tr("Ordne die 3 Instrumente im Panorama ein:", "Place the 3 instruments in the stereo field:")
        : (ex.level === 3
            ? tr("Schiebe den Regler auf die gehörte Position:", "Slide to the position you hear:")
            : tr("Wo sitzt das gesuchte Instrument im Stereobild?", "Where does the target instrument sit in the stereo field?"))
    };
  },
  referenceButtonLabel: () => tr("L / R Test", "L / R Check"),
  tutorialGroup: "soundstage",
  tutorialMeta: buildSoundstageTutorialMeta,
  tutorialRecipe: SOUNDSTAGE_TUTORIAL_RECIPE,
  refreshLabels(ex) {
    ex.keyName = getSoundstageStyleLabel(ex.styleId);
    if (ex.targetItem) {
      const instLbl = getSoundstageInstrumentLabel(ex.targetInstrumentId);
      ex.targetItem.label = `${instLbl}: ${formatSoundstagePanLabel(ex.targetItem.pct)}`;
      ex.targetItem.desc = `${instLbl} • ${formatSoundstagePanLabel(ex.targetItem.pct)}`;
      if (ex.bars?.[0]) ex.bars[0].symbol = instLbl;
    }
  }
});
