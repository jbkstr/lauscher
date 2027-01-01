// Lauscher – Grafik-Bausteine für Klang im Wissen: Wellen, Frequenzachse, Spektrum, Schwebung, Cent-Skala und
// Filterkurven. Genutzt von knowledge-figures-physics.js, -intonation.js und -production.js.
"use strict";

const KFIG_AXIS_LOW = 20;
const KFIG_AXIS_HIGH = 20000;
const KFIG_TWO_PI = Math.PI * 2;

const kfNum = value => Number(value.toFixed(1));

function kfText(x, y, text, cls = "kf-line-text", anchor = "") {
  return `<text class="${cls}" x="${kfNum(x)}" y="${kfNum(y)}"${anchor ? ` style="text-anchor:${anchor}"` : ""}>${escapeHtml(String(text))}</text>`;
}

function kfLine(x1, y1, x2, y2, cls = "kf-line") {
  return `<path class="${cls}" d="M${kfNum(x1)} ${kfNum(y1)}L${kfNum(x2)} ${kfNum(y2)}"/>`;
}

function wrapFigureSVG(height, content) {
  return `<svg class="kf-svg" viewBox="0 0 ${KFIG_WIDTH} ${height}" aria-hidden="true" focusable="false">${content}</svg>`;
}

/** Text für Knöpfe und Vorlesetexte: Statt Auszeichnungen halten Steuerzeichen Zahlen in Arabisch und Urdu zusammen. */
function stripFigureMarkup(text) {
  return String(text).replace(/<span dir="ltr">(.*?)<\/span>/g, "\u2066$1\u2069").replace(/<[^>]*>/g, "");
}

/** Zahl in der Schreibweise der Sprache (Komma oder Punkt). */
function formatFigureNumber(value, digits = 0) {
  const fixed = Number(value).toFixed(digits);
  const plain = digits ? fixed.replace(/\.?0+$/, "") : fixed;
  return tr("1,5", "1.5").includes(",") ? plain.replace(".", ",") : plain;
}

/** Abweichung in Cent mit Vorzeichen: −14 ct, +2 ct, 0 ct */
function formatFigureCents(cents) {
  return `${cents > 0 ? "+" : cents < 0 ? "−" : ""}${formatFigureNumber(Math.abs(cents), 1)} ct`;
}

// ---------- Baustein: Kurve ----------

/** Punkte einer Funktion fn(t) mit t = 0 … 1 als Pfad. */
function buildFigureCurvePath(fn, { x = 0, width = KFIG_WIDTH, y, steps = 220 }) {
  let d = "";
  for (let i = 0; i <= steps; i++) d += `${i ? "L" : "M"}${kfNum(x + i / steps * width)} ${kfNum(y(fn(i / steps)))}`;
  return d;
}

// ---------- Baustein: Frequenzachse ----------

/** Waagerechte Stelle einer Frequenz. Jede Oktave ist gleich breit. */
function getFigureFreqX(hz) {
  return Math.log(hz / KFIG_AXIS_LOW) / Math.log(KFIG_AXIS_HIGH / KFIG_AXIS_LOW) * KFIG_WIDTH;
}

function buildFigureFreqAxis(top, bottom) {
  const ticks = [[100, "100 Hz"], [1000, "1 kHz"], [10000, "10 kHz"]];
  return ticks.map(([hz, label]) => {
    const x = getFigureFreqX(hz);
    return kfLine(x, top, x, bottom, "kf-guide") + kfText(x, bottom + 14, label);
  }).join("") + kfLine(0, bottom, KFIG_WIDTH, bottom) +
    kfText(0, bottom + 14, "20 Hz", "kf-line-text", "start");
}

// ---------- Baustein: Schwebung ----------

/**
 * Lautstärke zweier fast gleicher Töne über eine Sekunde: hz Bäuche, bei 0 ein gleichmäßiges Band.
 * So sähe die Aufnahme beider Töne in einem Schnittprogramm aus.
 */
function buildFigureBeatsSVG(hz) {
  const mid = 48;
  const amp = 38;
  const env = t => Math.abs(Math.cos(Math.PI * hz * t));
  const steps = Math.max(120, Math.round(hz * 24));
  const upper = buildFigureCurvePath(env, { x: 4, width: KFIG_WIDTH - 8, steps, y: v => mid - 1 - v * amp });
  const lower = buildFigureCurvePath(t => env(1 - t), { x: KFIG_WIDTH - 4, width: 8 - KFIG_WIDTH, steps, y: v => mid + 1 + v * amp });
  return wrapFigureSVG(118, `<path class="kf-fill is-root is-beats" d="${upper}${lower.replace("M", "L")}Z"/>` +
    `<path class="kf-line" d="M4 104v-6H${KFIG_WIDTH - 4}v6"/>` +
    `<rect class="kf-line-gap" x="${KFIG_WIDTH / 2 - 34}" y="90" width="68" height="16"/>` +
    kfText(KFIG_WIDTH / 2, 102, tr("1 Sekunde", "1 second")));
}

// ---------- Baustein: Cent-Skala ----------

/**
 * Waagerechte Skala mit Zeiger.
 *   range:   Cent nach links und rechts der Mitte
 *   ticks:   [{ cents, label }]
 *   marker:  { cents, label, role } – beschriftete Marke, wandert beim Wechsel
 *   zones:   [{ from, to, cls }] – farbige Bereiche, auch ohne Zeiger
 */
function buildFigureCentScaleSVG({ range, ticks, marker = null, zones = [] }) {
  const pad = 30;
  const y = 62;
  const x = cents => pad + (cents + range) / (2 * range) * (KFIG_WIDTH - 2 * pad);
  const bands = zones.map(({ from, to, cls }) =>
    `<rect class="kf-zone ${cls}" x="${kfNum(x(from))}" y="${y - 17}" width="${kfNum(x(to) - x(from))}" height="34" rx="6"/>`).join("");
  const scale = kfLine(x(-range), y, x(range), y) + ticks.map(({ cents, label }) =>
    kfLine(x(cents), y - 8, x(cents), y + 8) + kfText(x(cents), y + 30, label)).join("");
  let mark = "";
  if (marker) {
    const mx = kfNum(x(marker.cents));
    const w = Math.max(44, String(marker.label).length * 7.2 + 14);
    const left = Math.min(Math.max(mx, w / 2 + 1), KFIG_WIDTH - w / 2 - 1);
    mark = `<g data-kf-tone="marker" data-x="${mx}" data-y="${y}"><g>` +
      kfLine(mx, 34, mx, y, "kf-pointer") + `<circle class="kf-mark is-${marker.role}" cx="${mx}" cy="${y}" r="8"/>` +
      `<rect class="kf-mark is-${marker.role}" x="${kfNum(left - w / 2)}" y="10" width="${kfNum(w)}" height="24" rx="12"/>` +
      kfText(left, 26, marker.label, `kf-mark-text is-${marker.role}`) + "</g></g>";
  }
  return wrapFigureSVG(98, bands + scale + mark);
}

// ---------- Baustein: Filterkurve ----------

/** Verstärkung eines Filters in dB. Dieselben Formen wie die Filter der Web-Audio-Schnittstelle. */
function getFigureFilterDb({ type, freqHz, q = 1, gainDb = 0 }, hz) {
  const w = hz / freqHz;
  const mag = (re, im) => Math.hypot(re, im);
  if (type === "highpass" || type === "lowpass") {
    // Resonanz bei Hoch- und Tiefpass in dB, Vorgabe 1
    const top = type === "highpass" ? w * w : 1;
    return 20 * Math.log10(top / mag(1 - w * w, w / Math.pow(10, 1 / 20)));
  }
  const a = Math.pow(10, gainDb / 40);
  if (type === "peaking") return 20 * Math.log10(mag(1 - w * w, w * a / q) / mag(1 - w * w, w / (a * q)));
  const slope = Math.SQRT2 * Math.sqrt(a) * w;
  return 20 * Math.log10(a * mag(1 - a * w * w, slope) / mag(a - w * w, slope)); // highshelf
}

/** Filterkurve über der Frequenzachse. Die Fläche zeigt, was lauter oder leiser wird. */
function buildFigureFilterSVG(filter) {
  const zero = 62;
  const y = db => Math.min(134, Math.max(8, zero - db * 4));
  const curve = t => getFigureFilterDb(filter, KFIG_AXIS_LOW * Math.pow(KFIG_AXIS_HIGH / KFIG_AXIS_LOW, t));
  const path = buildFigureCurvePath(curve, { y });
  const isCut = filter.type === "highpass" || filter.type === "lowpass" || filter.gainDb < 0;
  return wrapFigureSVG(158, buildFigureFreqAxis(8, 138) +
    `<path class="kf-fill is-${isCut ? "third" : "root"}" d="${path}L${KFIG_WIDTH} ${zero}L0 ${zero}Z"/>` +
    kfLine(0, zero, KFIG_WIDTH, zero, "kf-guide is-zero") + `<path class="kf-trace is-${isCut ? "third" : "root"}" d="${path}"/>` +
    kfText(4, zero - 6, "0 dB", "kf-line-text is-strong", "start") + kfText(4, y(12) + 4, "+12 dB", "kf-line-text is-strong", "start") +
    kfText(4, y(-12) + 4, "−12 dB", "kf-line-text is-strong", "start"));
}

// ---------- Ton ----------

/** Vor jedem Hörbeispiel: Ton entsperren, alles andere stoppen. Liefert die Kennung dieser Wiedergabe. */
function startKnowledgeFigureSound() {
  prepareAudioNonBlocking();
  if (typeof stopRhythmWheel === "function") stopRhythmWheel();
  audioEngine.stopPlayback();
  return audioEngine.playbackId;
}

/** Klänge nacheinander: steps = [{ freqs, dur }], stepMs Abstand, onStep meldet den hörbaren Schritt. */
function playKnowledgeFreqSteps(steps, stepMs, osc = "triangle", onStep = null) {
  const currentId = startKnowledgeFigureSound();
  const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
  steps.forEach(({ freqs, dur }, i) => audioEngine.registerTimer(() => {
    if (audioEngine.playbackId === currentId) audioEngine.playFrequencies(freqs, dur, osc);
  }, i * stepMs));
  followKnowledgeSteps(onStep, currentId, baseAt, steps.map((_, i) => i * stepMs), steps.length * stepMs);
}

function playKnowledgeFreqs(freqs, dur = 1.8, osc = "sine", level = undefined) {
  startKnowledgeFigureSound();
  audioEngine.playFrequencies(freqs, dur, osc, level);
}
