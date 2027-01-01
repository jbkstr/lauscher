// Lauscher – Grafik-Baustein Zeitraster: Wer spielt oder singt wann? Spuren übereinander, Zeit von links nach rechts.
// Bild und Klang kommen aus denselben Daten. Genutzt von js/knowledge-figures-sing-and-play.js und -arranging.js.
"use strict";

const FIGURE_LANE_LABEL_H = 15;
const FIGURE_LANE_GAP = 7;
const FIGURE_MIX_GAIN = 1.6;
const FIGURE_PERC_LEVELS = Object.freeze({ kick: 0, snare: 0.5, hat: 1, shaker: 1, timpani: 0.3, wood_accent: 0.5, accent: 0.5, tick: 0.5 });

/** Setzt {name} ein, danach koreanische Partikeln und ungarische Artikel. Die Vorlagen stehen in knowledge/copy/. */
function fillFigureText(template, values) {
  return resolveSentenceForms(template.replace(/\{(\w+)\}/g, (match, key) => key in values ? values[key] : match));
}

/** Schriftgröße, mit der ein Wort in die Breite passt. Chinesisch-japanische und koreanische Zeichen sind breiter. */
function fitFigureFontSize(text, width, max = 11.5) {
  const units = [...text].reduce((sum, char) => sum + (char.codePointAt(0) > 0x2e80 ? 1 : 0.6), 0);
  return Number(Math.max(6, Math.min(max, width / Math.max(0.6, units))).toFixed(1));
}

/**
 * Zeitraster.
 *   beats:  Länge in Schlägen, bar: Schläge je Takt, step: Schläge je Hervorhebung beim Spielen
 *   counts: "beat" = 1 2 3 4, "half" = 1 + 2 + …, null = ohne Zählzeiten. heads = eigene Spaltentitel [{ at, len, text }]
 *   lanes:  [{ label, labelEnd, height, dim, events }] – labelEnd = Name am rechten Rand
 *   minHeight: gleiche Bildhöhe für alle Auswahlen, die Spuren teilen sich den Platz
 *   events: [{ at, len, text, tone, level }] – tone: lead | ground | pad | fill | ghost | breath, level: 0 unten bis 1 oben
 *           [{ at, arrow: "down" | "up", air }] – Anschlag, air = Hand schwingt am Ton vorbei
 *   links:  [{ at, from, to }] – senkrechte Verbindung zwischen zwei Spuren (Treffpunkt)
 */
function buildFigureTimelineSVG({ beats, bar = 4, step = 1, counts = "beat", heads = [], lanes, links = [], eventH = 16, minHeight = 0 }) {
  const n = value => Number(value.toFixed(1));
  const x = beat => beat / beats * KFIG_WIDTH;
  const top = counts || heads.length ? 18 : 4;
  let y = top;
  const natural = lanes.reduce((sum, lane) => sum + FIGURE_LANE_LABEL_H + (lane.height || 22) + FIGURE_LANE_GAP, top) - FIGURE_LANE_GAP + 3;
  const extra = Math.max(0, minHeight - natural) / lanes.length;
  const placed = lanes.map(lane => {
    const body = y + FIGURE_LANE_LABEL_H;
    const height = (lane.height || 22) + extra;
    y = body + height + FIGURE_LANE_GAP;
    return { ...lane, labelY: body - 4, body, height };
  });
  const bottom = y - FIGURE_LANE_GAP + 3;

  const columns = Array.from({ length: Math.round(beats / step) }, (_, i) =>
    `<rect class="kf-column" data-kf-step="${i}" x="${n(x(i * step))}" y="0" width="${n(x(step))}" height="${n(bottom)}" rx="4"/>`).join("");
  const grid = Array.from({ length: beats + 1 }, (_, beat) => beat % bar && beats > 24 ? "" :
    `<path class="kf-grid${beat % bar ? "" : " is-bar"}" d="M${n(x(beat))} ${top - 2}V${n(bottom)}"/>`).join("");
  const countText = !counts ? "" : Array.from({ length: beats * (counts === "half" ? 2 : 1) }, (_, i) => {
    const at = counts === "half" ? i / 2 : i;
    const slot = counts === "half" ? 0.5 : 1;
    return `<text class="kf-count${at % 1 ? " is-off" : ""}" x="${n(x(at + slot / 2))}" y="12">${at % 1 ? "+" : at % bar + 1}</text>`;
  }).join("");
  const headText = heads.map(({ at, len, text }) =>
    `<text class="kf-count" x="${n(x(at + len / 2))}" y="12" style="font-size:${fitFigureFontSize(text, x(len) - 4)}px">${escapeHtml(text)}</text>`).join("");

  const drawEvent = (lane, event) => {
    if (event.arrow) return drawFigureStroke(x(event.at + 0.25), lane.body, lane.height, event);
    const level = event.level ?? 0.5;
    const h = Math.min(event.h || eventH, lane.height);
    const width = Math.max(3, x(event.len) - 2);
    const ey = lane.body + (1 - level) * (lane.height - h);
    const text = event.text ? `<text class="kf-event-text is-${event.tone}" x="${n(x(event.at) + 1 + width / 2)}" y="${n(ey + h / 2 + 4)}"` +
      ` style="font-size:${fitFigureFontSize(event.text, width - 3)}px">${escapeHtml(event.text)}</text>` : "";
    return `<rect class="kf-event is-${event.tone}" x="${n(x(event.at) + 1)}" y="${n(ey)}" width="${n(width)}" height="${n(h)}" rx="${n(Math.min(5, h / 2, width / 2))}"/>${text}`;
  };
  const body = placed.map(lane => `<g${lane.dim ? ' class="is-dim"' : ""}>` +
    `<text class="kf-lane-label${lane.labelEnd ? " is-end" : ""}" x="${lane.labelEnd ? KFIG_WIDTH - 2 : 2}" y="${n(lane.labelY)}">${escapeHtml(lane.label)}</text>` +
    `<path class="kf-grid" d="M0 ${n(lane.body + lane.height + 2)}H${KFIG_WIDTH}"/>${lane.events.map(event => drawEvent(lane, event)).join("")}</g>`).join("");
  const linkLines = links.map(({ at, from, to }) =>
    `<path class="kf-anchor" d="M${n(x(at) + 8)} ${n(placed[from].body + placed[from].height)}V${n(placed[to].body)}"/>`).join("");
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} ${n(bottom)}" aria-hidden="true" focusable="false">${columns}${grid}${countText}${headText}${linkLines}${body}</svg>`;
}

/** Anschlag als Pfeil nach unten oder oben, ein Luftschlag ist gestrichelt. */
function drawFigureStroke(cx, top, height, { arrow, air }) {
  const n = value => Number(value.toFixed(1));
  const [tail, tip] = arrow === "down" ? [top + 1, top + height - 1] : [top + height - 1, top + 1];
  const wing = arrow === "down" ? -6 : 6;
  return `<path class="kf-stroke${air ? " is-air" : ""}" d="M${n(cx)} ${n(tail)}V${n(tip)}"/>` +
    `<path class="kf-stroke${air ? " is-air-head" : ""}" d="M${n(cx - 4.5)} ${n(tip + wing)}L${n(cx)} ${n(tip)}L${n(cx + 4.5)} ${n(tip + wing)}"/>`;
}

// ---------- Spuren mit Klang ----------

/**
 * Macht aus den Spuren eines Arrangements Zeilen für das Zeitraster. Die Höhe im Feld folgt der Tonhöhe.
 *   arrangement: { bpm, beats, tracks: [{ id, stem, label, tone, height, range, events: [{ beat, durBeats, notes | percKind }] }] }
 */
function buildFigureArrangementLanes({ tracks }) {
  return tracks.map(track => {
    const pitches = track.events.flatMap(event => event.notes || []).map(noteToMidi);
    const [low, high] = track.range || [Math.min(...pitches), Math.max(...pitches)];
    const level = note => high > low ? (noteToMidi(note) - low) / (high - low) : 0.5;
    const events = track.events.flatMap(event => event.percKind
      ? [{ at: event.beat, len: 0.3, h: 6, tone: track.tone, level: FIGURE_PERC_LEVELS[event.percKind] ?? 0.5 }]
      : event.notes.map(note => ({ at: event.beat, len: event.durBeats, h: 6, tone: event.tone || track.tone, level: level(note) })));
    return { label: track.label, height: track.height || 24, dim: track.dim, events };
  });
}

/** Spielt die Spuren. mark bekommt den laufenden Schritt, step = Schläge je Spalte im Bild. */
function playFigureArrangement({ bpm, beats, tracks }, mark = null, { step = 1, columns = beats / step } = {}) {
  prepareAudioNonBlocking();
  if (typeof stopRhythmWheel === "function") stopRhythmWheel();
  audioEngine.stopPlayback();
  const currentId = audioEngine.playbackId;
  const baseAt = audioEngine.getAudioTime() + Math.max(0.06, audioEngine.getScheduleLookaheadSec?.() || 0.045);
  const beatMs = 60000 / bpm;
  // Der Soundstage-Mix ist leiser abgestimmt als die einzelnen Akkorde daneben
  const audible = tracks.filter(track => !track.dim && track.stem).map(track => ({ ...track, gain: track.gain * FIGURE_MIX_GAIN }));
  audioEngine.playSoundstageMix?.({ bpm, durationSec: beats * beatMs / 1000, tracks: audible });
  const times = Array.from({ length: Math.round(beats / step) }, (_, i) => i * step * beatMs);
  followKnowledgeSteps(mark && (index => mark(index < 0 ? -1 : index % columns)), currentId, baseAt, times, beats * beatMs + 200);
}

/** Kurzschreibweise für Melodien: [["E4", 0, 1.5], …] = Ton, Beginn und Länge in Schlägen. */
function figureNoteEvents(list, vel = 0.8) {
  return list.map(([notes, beat, durBeats, tone]) => ({ beat, durBeats, notes: notes.split(" "), vel, ...(tone && { tone }) }));
}

/** Schlagzeug in Kurzschreibweise: { kick: [0, 2], hat: [0, 1, 2, 3] } */
function figureDrumEvents(pattern) {
  const vel = { kick: 0.85, snare: 0.75, hat: 0.4, timpani: 0.8 };
  return Object.entries(pattern).flatMap(([percKind, beats]) => beats.map(beat => ({ beat, durBeats: 0.3, percKind, vel: vel[percKind] ?? 0.7 })));
}
