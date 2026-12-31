/**
 * Lauscher • WebAudio-Stimmen & DSP-Grundbausteine
 *
 * Enthält Konstanten, Knoten-/Kurven-/Rausch-Helfer, Gitarren-Voicings,
 * Sample-Lautheitsanalyse sowie EarLabSampledInstrument und EarLabNativeSynth.
 * Wird direkt vor audio.js geladen.
 */

"use strict";

/**
 * Dreiecksverteilter Zufallswert in [0, 1] (häuft sich organisch um 0,5, vermeidet harte Ausreißer).
 */
function triRand01(random = Math.random) {
  return (random() + random()) * 0.5;
}

/**
 * Sichere Aufräum-Helfer für WebAudio-Knoten (beim Stoppen oder Trennen bereits
 * beendeter Knoten wirft WebAudio erwartbar eine InvalidStateError-Ausnahme).
 */
function safeStopAudioNode(node, when) {
  if (!node || typeof node.stop !== "function") return;
  try {
    if (when !== undefined) node.stop(when);
    else node.stop();
  } catch (_) {}
}

function safeDisconnectAudioNode(node) {
  if (!node || typeof node.disconnect !== "function") return;
  try { node.disconnect(); } catch (_) {}
}

function safeDisposeAudioNode(node, when) {
  safeStopAudioNode(node, when);
  safeDisconnectAudioNode(node);
}

// So viele Cent liegen die Chor-Aufnahmen neben ihrem Ton, gemessen über die erste gute Sekunde. Das Abspielen gleicht es
// aus, sonst wäre jeder Schritt zwischen zwei Aufnahmen verstimmt.
const VOICE_SAMPLE_CENTS = Object.freeze({
  "E2": -20, "G2": -20, "A#2": -17, "C#3": -15, "E3": -14, "G3": -12, "A#3": -10,
  "E4": 5, "A#4": -11, "C#5": -9, "E5": -7, "G5": -7, "A#5": -5
});

const SAMPLED_STEM_CONFIG = {
  piano:   { demoStyle: "piano",   attackSec: 0.004, legatoAttackSec: 0.007, legatoStartSkipSec: 0.000, releaseSec: 0.62, legatoOverlapSec: 0.025, chordCrossfadeSec: 0.16, melodyCrossfadeSec: 0.15, chordSpreadMs: 9,  noteJitterMs: 3.5, chordRollMode: "roll",     ensembleRangeMs: [0, 4],  fallbackMult: 0.72, sampledMult: 0.92, demoGain: 0.84, useReverb: true,  maxPolyphony: 16 },
  guitar:  { demoStyle: "guitar",  attackSec: 0.004, legatoAttackSec: 0.008, legatoStartSkipSec: 0.000, releaseSec: 0.58, legatoOverlapSec: 0.022, chordCrossfadeSec: 0.15, melodyCrossfadeSec: 0.14, chordSpreadMs: 14, noteJitterMs: 3.0, chordRollMode: "roll",     ensembleRangeMs: [2, 8],  fallbackMult: 0.65, sampledMult: 0.78, demoGain: 0.82, useReverb: true,  maxPolyphony: 12 },
  strings: { demoStyle: "strings", attackSec: 0.024, legatoAttackSec: 0.048, legatoStartSkipSec: 0.042, releaseSec: 0.72, legatoOverlapSec: 0.055, chordCrossfadeSec: 0.16, melodyCrossfadeSec: 0.14, chordSpreadMs: 11, noteJitterMs: 5.0, chordRollMode: "ensemble", ensembleRangeMs: [4, 13], fallbackMult: 0.55, sampledMult: 0.58, demoGain: 0.62, useReverb: true,  maxPolyphony: 12 },
  brass:   { demoStyle: "brass",   attackSec: 0.012, legatoAttackSec: 0.026, legatoStartSkipSec: 0.018, releaseSec: 0.50, legatoOverlapSec: 0.036, chordCrossfadeSec: 0.13, melodyCrossfadeSec: 0.12, chordSpreadMs: 8,  noteJitterMs: 4.5, chordRollMode: "ensemble", ensembleRangeMs: [3, 10], fallbackMult: 0.42, sampledMult: 0.62, demoGain: 0.64, useReverb: true,  maxPolyphony: 12 },
  voice:   { demoStyle: "choir", sampleCents: VOICE_SAMPLE_CENTS, attackSec: 0.020, legatoAttackSec: 0.055, legatoStartSkipSec: 0.075, releaseSec: 0.68, legatoOverlapSec: 0.070, chordCrossfadeSec: 0.17, melodyCrossfadeSec: 0.15, chordSpreadMs: 13, noteJitterMs: 6.0, chordRollMode: "ensemble", ensembleRangeMs: [5, 15], fallbackMult: 0.45, sampledMult: 0.58, demoGain: 0.62, useReverb: true,  maxPolyphony: 12 },
  bass:    { demoStyle: "ebass", sampleRootOffset: -12,   attackSec: 0.004, legatoAttackSec: 0.007, legatoStartSkipSec: 0.000, releaseSec: 0.34, legatoOverlapSec: 0.016, chordCrossfadeSec: 0.075, melodyCrossfadeSec: 0.075, chordSpreadMs: 0, noteJitterMs: 2.5, chordRollMode: "ensemble", ensembleRangeMs: [0, 6],  fallbackMult: 0.92, sampledMult: 0.92, demoGain: 0.78, useReverb: false, maxPolyphony: 4 }
};

// Klangfarbe und Artikulation sind unabhängig vom Raum. dry und concert
// bleiben als Klavierfarben für bestehende Profile abrufbar.
const ROOM_EARLY_DELAYS = [.017, .026];
const ROOM_EARLY_GAIN = .16;
const ROOM_DAMP_HZ = Object.freeze({ dry: 5200, natural: 4800, concert: 5600 });
const PIANO_TONE_PROFILES = {
  focus:   { filterHz: 7200, releaseSec: 0.42, holdDecayFloor: 0.86, attackSec: 0.0045, spreadMs: 2, jitterMs: 1, humanize: true },
  warm:    { filterHz: 3800, releaseSec: 0.94, holdDecayFloor: 0.86, attackSec: 0.0045, spreadMs: 7, jitterMs: 2, humanize: true },
  dry:     { filterHz: 18000, releaseSec: 0.60, holdDecayFloor: 1.00, attackSec: 0.004,  spreadMs: 3.5, jitterMs: 1.5, humanize: true },
  natural: { filterHz: 5800,  releaseSec: 0.84, holdDecayFloor: 0.86, attackSec: 0.0045, spreadMs: 9.0, jitterMs: 3.5, humanize: true },
  concert: { filterHz: 5000,  releaseSec: 1.12, holdDecayFloor: 0.82, attackSec: 0.005,  spreadMs: 13.0, jitterMs: 4.5, humanize: true }
};

const STEM_REVERB_BY_CHAR = {
  dry:     { piano: 0.00, guitar: 0.00, strings: 0.00, brass: 0.00, voice: 0.00, bass: 0.00 },
  natural: { piano: 0.24, guitar: 0.28, strings: 0.34, brass: 0.40, voice: 0.40, bass: 0.06 },
  concert: { piano: 0.48, guitar: 0.60, strings: 0.66, brass: 0.80, voice: 0.74, bass: 0.16 }
};

const IOS_SILENT_WAV_DATA_URI = "data:audio/wav;base64,UklGRsQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YaAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";

function isIOSLikeDevice() {
  if (typeof navigator === "undefined") return false;
  const ua = String(navigator.userAgent || "");
  const platform = String(navigator.platform || "");
  const maxTouch = Number(navigator.maxTouchPoints || 0);
  return /iPad|iPhone|iPod/i.test(ua) || (platform === "MacIntel" && maxTouch > 1);
}

/**
 * Setzt den Typ der Web Audio Session API (iOS 17+ Safari / WKWebView),
 * z. B. "playback" (ignoriert Hardware-Stummschalter) oder "play-and-record" (Mikrofon).
 * Auf Plattformen ohne navigator.audioSession (Android / Desktop) ein sicherer No-Op.
 */
function setWebAudioSessionType(type = "playback") {
  try {
    if (typeof navigator === "undefined" || !("audioSession" in navigator) || !navigator.audioSession) {
      return false;
    }
    if (navigator.audioSession.type !== type) {
      navigator.audioSession.type = type;
    }
    return true;
  } catch (_) {
    return false;
  }
}

/**
 * iOS/iPadOS und Geräte mit wenig Arbeitsspeicher: Inaktive Instrumente nicht im Hintergrund
 * decodieren. Entpackte PCM-Daten aller Packs belegen sonst mehrere hundert MB, und Safari/WebKit
 * lädt die Seite bei Speicherdruck neu. Diese Stems werden erst bei Bedarf geladen
 * (Mixer-Pegel > 0 über setMixerGains, Instrumenten-Demos über playInstrumentSample, prefetchStem).
 */
function shouldDeferInactiveStemDecode() {
  if (isIOSLikeDevice()) return true;
  if (typeof navigator !== "undefined") {
    const mem = Number(navigator.deviceMemory);
    if (Number.isFinite(mem) && mem > 0 && mem <= 3) return true;
    if (navigator.connection?.saveData === true) return true;
  }
  return false;
}

/**
 * Erkennt Mobilgeräte (Android, iOS/iPadOS) und Safari/WebKit, die von kürzeren Faltungs-IRs,
 * strafferem Voice-Budget und etwas größerem Scheduling-Lookahead besonders profitieren.
 */
function shouldUseLiteReverb() {
  if (typeof navigator === "undefined") return false;
  const ua = String(navigator.userAgent || "");
  const isAndroid = /Android/i.test(ua);
  const isWebKitOnly = /AppleWebKit/i.test(ua) && !/Chrome|Chromium|Edg\/|OPR\//i.test(ua);
  return isIOSLikeDevice() || isWebKitOnly || isAndroid || /CriOS|FxiOS/i.test(ua);
}

// Schrittweite des Tonhöhenverlaufs einer Stimme. Feiner als ein Rechenblock (2,7 ms) bringt nichts.
const PITCH_CURVE_STEP_SEC = 0.0025;

/**
 * Tonhöhenverlauf einer Stimme (envOverride.pitch, z. B. Hammer-on oder Bending): points = [[Sekunden ab Einsatz, Halbtöne], …],
 * dazwischen gerade, danach bleibt der letzte Wert. Rückgabe: Faktoren je Schritt, oder null ohne gültigen Verlauf.
 */
function buildPitchCurve(points) {
  if (!Array.isArray(points)) return null;
  const list = points.filter(p => Number.isFinite(p?.[0]) && Number.isFinite(p?.[1]) && p[0] >= 0).sort((a, b) => a[0] - b[0]);
  if (!list.length) return null;
  const end = list[list.length - 1];
  const steps = Math.max(1, Math.ceil(end[0] / PITCH_CURVE_STEP_SEC));
  const factors = new Float32Array(steps + 1);
  let next = 0;
  for (let i = 0; i <= steps; i++) {
    const sec = i * PITCH_CURVE_STEP_SEC;
    while (next < list.length && list[next][0] <= sec) next++;
    const from = next > 0 ? list[next - 1] : [0, 0];
    const to = list[next];
    const semitones = to ? from[1] + (to[1] - from[1]) * (sec - from[0]) / (to[0] - from[0]) : from[1];
    factors[i] = Math.pow(2, semitones / 12);
  }
  factors[steps] = Math.pow(2, end[1] / 12);
  return { factors, durSec: steps * PITCH_CURVE_STEP_SEC, endStep: Math.round(end[1]) };
}

/** Legt den Verlauf auf playbackRate oder frequency. base: Wert ohne Verlauf, startAt liegt immer in der Zukunft */
function schedulePitchCurve(param, base, curve, startAt) {
  if (!curve) return;
  try {
    param.setValueCurveAtTime(curve.factors.map(factor => factor * base), startAt, curve.durSec);
  } catch (_) {
    // Lieber der Ton ohne Verlauf als gar keiner
  }
}

/** Wie lange ein Sample von bufferSec Länge klingt. Mit Verlauf wird es unterwegs schneller oder langsamer verbraucht. */
function getPitchedDurationSec(bufferSec, rate, curve) {
  const base = Math.max(0.25, rate);
  if (!curve) return bufferSec / base;
  const { factors } = curve;
  let used = 0;
  for (let i = 1; i < factors.length; i++) {
    const step = (factors[i - 1] + factors[i]) / 2 * base * PITCH_CURVE_STEP_SEC;
    if (used + step >= bufferSec) return (i - 1 + (bufferSec - used) / step) * PITCH_CURVE_STEP_SEC;
    used += step;
  }
  return curve.durSec + (bufferSec - used) / (factors[factors.length - 1] * base);
}

function connectAudioNodeToTarget(node, target) {
  if (!node || !target) return;
  if (typeof node.connect === "function") {
    node.connect(target.input || target);
  }
}

/**
 * Knacksfreie Parameter-Änderung per setTargetAtTime (C¹-stetig, frei vom Safari/Firefox-p.value-Bug).
 */
function smoothSetAudioParam(param, targetValue, rawCtx, rampSec = 0.03) {
  if (!param) return;
  const val = Number.isFinite(targetValue) ? targetValue : 0;
  const now = rawCtx?.currentTime || 0;
  const state = rawCtx?.state || "suspended";
  try {
    const t = now + 0.004;
    if (state === "running" && typeof param.setTargetAtTime === "function" && rampSec > 0.001) {
      if (typeof param.cancelAndHoldAtTime === "function") {
        param.cancelAndHoldAtTime(t);
      } else if (typeof param.cancelScheduledValues === "function") {
        param.cancelScheduledValues(t);
      }
      param.setTargetAtTime(val, t, Math.max(0.003, rampSec / 3));
    } else {
      param.cancelScheduledValues?.(now);
      param.setValueAtTime?.(val, now);
      param.value = val;
    }
  } catch (_) {
    try { param.value = val; } catch (_e) {}
  }
}

/**
 * Erzeugt eine transparente Soft-Clipper-Kennlinie für WaveShaperNode:
 * - Innerhalb [-0.72, +0.72] exakt linear (y = x, 0 % Verzerrung bei Normalpegel).
 * - Oberhalb 0.72 weiche C¹-stetige tanh-Sättigung asymptotisch gegen ±0.94 (-0,54 dBFS),
 *   sodass digitales 0-dBFS-Clipping (hartes Knacksen/Kratzen) physisch ausgeschlossen ist.
 */
function createSoftClipperCurve(samples = 4096) {
  const curve = new Float32Array(samples);
  const knee = 0.72;
  const ceiling = 0.94;
  const headroom = ceiling - knee;
  for (let i = 0; i < samples; i++) {
    const x = (i * 2) / (samples - 1) - 1;
    const ax = Math.abs(x);
    if (ax <= knee) {
      curve[i] = x;
    } else {
      const y = knee + headroom * Math.tanh((ax - knee) / headroom);
      curve[i] = x < 0 ? -y : y;
    }
  }
  return curve;
}

function dbToLinearGain(db) {
  const n = Number(db);
  return Number.isFinite(n) ? Math.pow(10, n / 20) : 1;
}

/**
 * Erzeugt synchron im RAM eine warme, dekorrelierte Stereo-Raum-Impulsantwort (ohne OfflineAudioContext!).
 * RMS-normiert für gleichmäßigen, kontrollierten Hall-Pegel ohne extremen Nachverstärkungs-Boost.
 */
function buildNativeReverbIR(rawCtx, durationSec = 1.35, dampHz = 4800) {
  const sr = rawCtx.sampleRate || 44100;
  const len = Math.max(1024, Math.floor(sr * Math.max(0.25, Math.min(3.2, durationSec))));
  const buffer = rawCtx.createBuffer(2, len, sr);
  const attackSamples = Math.max(64, Math.floor(sr * 0.014));
  const preDelaySamples = Math.floor(sr * 0.012);
  // 1-Pol-Tiefpass-Koeffizient für warme, natürliche Höhendämpfung in der Hallfahne
  const lpCoeff = Math.exp((-2 * Math.PI * Math.min(sr * 0.4, Math.max(1200, dampHz))) / sr);
  const lpInv = 1 - lpCoeff;

  const makeRng = (seed) => {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return (((t ^ (t >>> 14)) >>> 0) / 4294967296) * 2 - 1;
    };
  };

  let energySum = 0;
  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    const rng = makeRng(ch === 0 ? 0x51A7BEEF : 0xC0FFEE42);
    let lpState = 0;
    const decayRate = 6.2 / Math.max(0.3, (len - preDelaySamples) / sr);
    for (let i = preDelaySamples; i < len; i++) {
      const rel = i - preDelaySamples;
      const tSec = rel / sr;
      const env = Math.exp(-decayRate * tSec);
      const fadeIn = rel < attackSamples ? Math.sin((rel / attackSamples) * (Math.PI * 0.5)) : 1;
      // Leichtes Ausblenden am absoluten Ende (10 ms) gegen IR-Abbruch
      const tailLeft = len - i;
      const fadeOut = tailLeft < 480 ? tailLeft / 480 : 1;
      const white = rng();
      lpState = lpState * lpCoeff + white * lpInv;
      const sample = lpState * env * fadeIn * fadeOut;
      data[i] = sample;
      energySum += sample * sample;
    }
  }

  // Exakte Faltungs-Energie-Normierung (L2-Norm pro Kanal = 0,85 → ~ -1,4 dB bei 100 % Wet,
  // unabhängig von Sample-Rate und IR-Länge; niemals Übersteuerung im Hall-Bus)
  const channelL2 = Math.sqrt(energySum / 2);
  const normScale = channelL2 > 1e-6 ? (0.85 / channelL2) : 0.015;
  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    for (let i = 0; i < len; i++) {
      data[i] *= normScale;
    }
  }
  return buffer;
}

/**
 * Erzeugt einmalig einen nahtlos geloopten 4-Sekunden-Puffer mit echtem Rosa Rauschen (-3 dB/Okt., Paul Kellet).
 */
function buildLoopedPinkNoiseBuffer(rawCtx, seconds = 4.0) {
  const sr = rawCtx.sampleRate || 44100;
  const len = Math.max(sr, Math.floor(sr * seconds));
  const buffer = rawCtx.createBuffer(1, len, sr);
  const data = buffer.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  // Warmlauf, damit der Filter bereits im eingeschwungenen Zustand startet
  for (let i = 0; i < 512; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.96900 * b2 + white * 0.1538520;
    b3 = 0.86650 * b3 + white * 0.3104856;
    b4 = 0.55000 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.0168980;
    b6 = white * 0.115926;
  }
  let maxAbs = 0.001;
  const xfade = Math.floor(sr * 0.02);
  for (let i = 0; i < len + xfade; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.96900 * b2 + white * 0.1538520;
    b3 = 0.86650 * b3 + white * 0.3104856;
    b4 = 0.55000 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.0168980;
    const pink = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
    b6 = white * 0.115926;
    if (i < len) {
      data[i] = pink;
    } else {
      // Den Filter nach dem Loop-Ende weiterlaufen lassen. Am Anfang steht so
      // der echte Folgewert. In 20 ms leistungsgleich zum Anfang überblenden.
      const j = i - len;
      const theta = (j / xfade) * Math.PI / 2;
      data[j] = pink * Math.cos(theta) + data[j] * Math.sin(theta);
    }
    maxAbs = Math.max(maxAbs, Math.abs(data[i % len]));
  }
  const scale = 0.82 / maxAbs;
  for (let i = 0; i < len; i++) data[i] *= scale;
  return buffer;
}

function buildWhiteNoiseBuffer(rawCtx, seconds = 1.0) {
  const sr = rawCtx.sampleRate || 44100;
  const len = Math.max(4096, Math.floor(sr * seconds));
  const buffer = rawCtx.createBuffer(1, len, sr);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
}

/**
 * Gitarren-Griffe für Kadenzen: Sucht zu einem Akkord (Tonnamen + Basston) einen Griff, wie ihn ein Gitarrist
 * in Standardstimmung (E2 A2 D3 G3 B3 E4) spielen würde: 4–6 zusammenhängende Saiten, tiefster Ton = Basston,
 * alle Akkordtöne (bei Vierklängen darf einer fehlen), Spannweite ≤ 3 Bünde, höchstens 4 Finger bzw. Barré + 3.
 * Bevorzugt volle Griffe, offene Akkorde und tiefe Lagen.
 * Ergebnis: Tonnamen von tief nach hoch, oder null (dann spielt die Gitarre die übergebenen Töne).
 */
const GUITAR_STANDARD_TUNING = [40, 45, 50, 55, 59, 64];
const GUITAR_VOICING_NAMES = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
const guitarVoicingCache = new Map();

function getGuitarChordVoicing(notes, bassNote = null) {
  const pcOf = (m) => ((m % 12) + 12) % 12;
  const midis = (notes || []).map(n => EarLabSampledInstrument.noteToMidi(n)).filter(Number.isFinite);
  if (midis.length < 3) return null;
  const pcs = [...new Set(midis.map(pcOf))];
  const bassMidi = EarLabSampledInstrument.noteToMidi(bassNote);
  const bassPc = Number.isFinite(bassMidi) ? pcOf(bassMidi) : pcOf(Math.min(...midis));
  if (!pcs.includes(bassPc)) pcs.push(bassPc);
  if (pcs.length < 3 || pcs.length > 4) return null;
  const cacheKey = `${pcs.slice().sort((a, b) => a - b).join(",")}/${bassPc}`;
  if (guitarVoicingCache.has(cacheKey)) return guitarVoicingCache.get(cacheKey);

  // Bei Vierklängen (Grundton + Terz + Quinte + Sexte/Septime) darf nur die Quinte fehlen
  let omittablePc = null;
  if (pcs.length === 4) {
    for (const r of pcs) {
      const iv = new Set(pcs.map(p => pcOf(p - r)));
      if (iv.has(7) && (iv.has(3) || iv.has(4)) && (iv.has(9) || iv.has(10) || iv.has(11))) {
        omittablePc = pcOf(r + 7);
        break;
      }
    }
  }

  const tuning = GUITAR_STANDARD_TUNING;
  let best = null;
  const evaluate = (frets) => {
    const played = [];
    for (let s = 0; s < 6; s++) if (frets[s] >= 0) played.push(s);
    if (played.length < 4 || played[played.length - 1] - played[0] + 1 !== played.length) return;
    const sounding = played.map(s => tuning[s] + frets[s]);
    if (pcOf(sounding[0]) !== bassPc || Math.min(...sounding) !== sounding[0]) return;
    const covered = new Set(sounding.map(pcOf));
    const missingPcs = pcs.filter(pc => !covered.has(pc));
    if (missingPcs.length > 1 || (missingPcs.length === 1 && missingPcs[0] !== omittablePc)) return;
    const missing = missingPcs.length;
    const fretted = played.map(s => frets[s]).filter(f => f > 0);
    const minF = fretted.length ? Math.min(...fretted) : 0;
    const maxF = fretted.length ? Math.max(...fretted) : 0;
    if (maxF - minF > 3) return;
    const hasOpen = played.some(s => frets[s] === 0);
    let fingers = fretted.length;
    let barre = false;
    if (fingers > 4) {
      // Barré: Zeigefinger über den tiefsten Bund, nur ohne Leersaiten oberhalb der tiefsten Barré-Saite
      const barreFrom = played.find(s => frets[s] === minF);
      if (!played.some(s => s > barreFrom && frets[s] === 0)) {
        fingers = 1 + fretted.filter(f => f > minF).length;
        barre = true;
      }
    }
    if (fingers > 4) return;
    const unisons = sounding.length - new Set(sounding).size; // gleicher Ton auf zwei Saiten klingt nicht nach Griff
    let score = -3 * played.length + 0.9 * minF + 2 * missing + 4 * unisons; // fehlende Quinte ist bei Gitarren üblich
    score += 1.5 * (maxF - minF);                     // Spreizung
    if (barre) score += frets[played[0]] === minF ? 3 : 6; // Barré, ungewohnt, wenn der Basston darüber gegriffen wird
    if (hasOpen) score += minF > 4 ? 5 : (maxF > 3 ? 1.5 * (maxF - 3) : -1); // offene Griffe bevorzugen, aber ohne Streckung
    if (played[played.length - 1] !== 5) score += 2;  // hohe E-Saite nicht gespielt
    if (sounding[0] > 52) score += 0.5 * (sounding[0] - 52); // Basston über E3
    if (!best || score < best.score) best = { score, sounding };
  };

  const frets = new Array(6);
  for (let pos = 0; pos <= 9; pos++) {
    const lo = Math.max(1, pos);
    const hi = pos === 0 ? 3 : pos + 3;
    const options = tuning.map(open => {
      const opts = [-1];
      if (pcs.includes(pcOf(open))) opts.push(0);
      for (let f = lo; f <= hi; f++) if (pcs.includes(pcOf(open + f))) opts.push(f);
      return opts;
    });
    const walk = (s) => {
      if (s === 6) { evaluate(frets); return; }
      for (const f of options[s]) { frets[s] = f; walk(s + 1); }
    };
    walk(0);
  }

  const result = best
    ? best.sounding.map(m => `${GUITAR_VOICING_NAMES[pcOf(m)]}${Math.floor(m / 12) - 1}`)
    : null;
  guitarVoicingCache.set(cacheKey, result);
  return result;
}

const SAMPLE_LEVEL_STEP_SEC = 0.05;
const SAMPLE_EVEN_LEVEL_DB = -20.5;       // mittlere Lautheit der Streicheraufnahmen, gemessen mit getSampleLevels
const SAMPLE_EVEN_MAX_DB = 6;             // größter Ausgleich
const sampleLevelCache = new WeakMap();

/** Lautheit einer Aufnahme in dB je SAMPLE_LEVEL_STEP_SEC, ohne tiefes Rumpeln und leicht geglättet. Wird nur einmal gemessen. */
function getSampleLevels(buffer) {
  if (sampleLevelCache.has(buffer)) return sampleLevelCache.get(buffer);
  const stride = 2, hop = Math.round(buffer.sampleRate * SAMPLE_LEVEL_STEP_SEC / stride), count = Math.floor(buffer.length / stride / hop);
  const keep = 1 - 2 * Math.PI * 150 * stride / buffer.sampleRate;       // Hochpass bei 150 Hz
  // Monosumme, wie auf den Spuren: Manche Aufnahme löscht sich dort zum Teil aus
  const channels = Array.from({ length: buffer.numberOfChannels }, (_, ch) => buffer.getChannelData(ch));
  let last = 0, high = 0;
  const power = Array.from({ length: count }, (_, k) => {
    let sum = 0;
    for (let i = k * hop; i < (k + 1) * hop; i++) {
      let value = 0;
      for (const data of channels) value += data[i * stride];
      value /= channels.length;
      high = keep * (high + value - last);
      last = value;
      sum += high * high;
    }
    return sum / hop + 1e-10;
  });
  const levels = power.map((_, k) => {
    const near = power.slice(Math.max(0, k - 1), k + 2);
    return 10 * Math.log10(near.reduce((sum, value) => sum + value, 0) / near.length);
  });
  sampleLevelCache.set(buffer, levels);
  return levels;
}

/**
 * Schlanker nativer WebAudio-Sampler für Studio-Samples.
 * Features:
 * - Zero-Copy Trim-Offset (keine doppelten AudioBuffer im RAM).
 * - Sample-Puffer-Ende-Schutz (blendet garantiert vor Ende des Samples aus → 0 Knackser bei hohen/langen Tönen).
 * - Knacksfreies Ausblenden per setTargetAtTime (in allen Browsern C¹-stetig).
 * - Anbindung an globales Voice-Budget & Same-Note-Anti-Stacking.
 */
class EarLabSampledInstrument {
  constructor(bufferMap, targetNode, options = {}) {
    this.urls = bufferMap || {};
    this.rawCtx = options.rawCtx;
    this.targetNode = targetNode;
    this.attackSec = Math.max(0.004, options.attackSec ?? 0.004);
    this.legatoAttackSec = Math.max(this.attackSec, options.legatoAttackSec ?? Math.min(0.045, this.attackSec * 1.6));
    this.legatoStartSkipSec = Math.max(0, options.legatoStartSkipSec ?? 0);
    this.releaseSec = options.releaseSec ?? 0.60;
    this.legatoOverlapSec = Math.max(0.008, options.legatoOverlapSec ?? 0.025);
    this.chordCrossfadeSec = Math.max(0.04, options.chordCrossfadeSec ?? 0.15);
    this.melodyCrossfadeSec = Math.max(0.04, options.melodyCrossfadeSec ?? 0.14);
    this.chordSpreadMs = Math.max(0, options.chordSpreadMs ?? 9);
    this.noteJitterMs = Math.max(0, options.noteJitterMs ?? 3.5);
    this.chordRollMode = options.chordRollMode || "roll";
    this.maxPolyphony = options.maxPolyphony ?? 16;
    this.getSoundProfile = typeof options.getSoundProfile === "function" ? options.getSoundProfile : null;
    this.onVoiceStart = typeof options.onVoiceStart === "function" ? options.onVoiceStart : null;
    this.onVoiceEnd = typeof options.onVoiceEnd === "function" ? options.onVoiceEnd : null;
    this.activeVoices = [];
    this._played = [];
    this._humanizeCounter = 0;
    // Optionale Velocity-Layer (z. B. Gitarre p/f), geteilt zwischen Haupt- und Demo-Sampler
    this.velocityLayerStore = options.velocityLayerStore || null;

    this.samples = EarLabSampledInstrument.buildSampleList(this.urls);
    // Im vorhandenen E-Bass-Pack sind die Tasten wie für eine transponierende
    // Bassstimme beschriftet (z. B. E2 enthält 41,2 Hz). Klingende Lage für die
    // Sample-Auswahl und die Abspielrate verwenden, auch im Demo-Sampler.
    if (options.sampleRootOffset) {
      this.samples.forEach(sample => { sample.midi += options.sampleRootOffset; });
    }
    if (options.sampleCents) {
      this.samples.forEach(sample => { sample.midi += (options.sampleCents[sample.note] || 0) / 100; });
    }
  }

  static buildSampleList(bufferMap) {
    return Object.entries(bufferMap || {})
      .map(([note, entry]) => {
        const isObj = entry && typeof entry === "object" && entry.buffer;
        return {
          note,
          midi: EarLabSampledInstrument.noteToMidi(note),
          buffer: isObj ? entry.buffer : entry,
          trimOffsetSec: isObj ? (entry.trimOffsetSec || 0) : 0
        };
      })
      .filter(entry => entry.midi !== null && entry.buffer)
      .sort((a, b) => a.midi - b.midi);
  }

  static noteToMidi(noteOrMidi) {
    if (typeof noteOrMidi === "number" && Number.isFinite(noteOrMidi)) return noteOrMidi;
    const m = String(noteOrMidi || "").trim().match(/^([A-Ga-g])([#b]?)(-?\d)$/);
    if (!m) return null;
    const baseMap = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
    let pc = baseMap[m[1].toLowerCase()];
    if (m[2] === "#") pc += 1;
    else if (m[2] === "b") pc -= 1;
    const oct = parseInt(m[3], 10);
    return (oct + 1) * 12 + pc;
  }

  static midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  /**
   * Aufnahme für einen Ton. Ein Layer deckt nicht jeden Ton ab (z. B. Klavier p/f nur C2–C6): bei weitem Abstand lieber der
   * Hauptlayer, statt ein Sample stark zu transponieren.
   */
  chooseSample(targetMidi, layerSamples = null) {
    const chosen = this.findClosestSample(targetMidi, layerSamples);
    return layerSamples && chosen && Math.abs(chosen.midi - targetMidi) > 2 ? this.findClosestSample(targetMidi) : chosen;
  }

  /**
   * Gleicht aus, was eine gestrichene Aufnahme von sich aus lauter und leiser wird (bis 6 dB), damit nur die Musik den Verlauf
   * bestimmt: Faktoren im Abstand SAMPLE_LEVEL_STEP_SEC ab dem Einsatz.
   */
  getEvenGains(targetMidi, durSec, skipSec = 0) {
    const sample = this.chooseSample(targetMidi);
    if (!sample) return null;
    const levels = getSampleLevels(sample.buffer);
    const from = ((sample.trimOffsetSec || 0) + skipSec) / SAMPLE_LEVEL_STEP_SEC, rate = Math.pow(2, (targetMidi - sample.midi) / 12);
    let gain = 1;
    return Array.from({ length: Math.ceil(durSec / SAMPLE_LEVEL_STEP_SEC) + 1 }, (_, i) => {
      const lift = SAMPLE_EVEN_LEVEL_DB - levels[Math.round(from + i * rate)];
      if (lift < 2 * SAMPLE_EVEN_MAX_DB) gain = Math.pow(10, Math.max(-SAMPLE_EVEN_MAX_DB, Math.min(SAMPLE_EVEN_MAX_DB, lift)) / 20); // das Ende der Aufnahme nicht hochziehen
      return gain;
    });
  }

  findClosestSample(targetMidi, sampleList = null) {
    const list = sampleList && sampleList.length > 0 ? sampleList : this.samples;
    let best = list[0];
    let bestDist = Infinity;
    for (let i = 0; i < list.length; i++) {
      const d = Math.abs(list[i].midi - targetMidi);
      if (d < bestDist) {
        bestDist = d;
        best = list[i];
      }
    }
    return best;
  }

  retireVoice(voice, fadeSec = 0.032, whenSec = null) {
    if (!voice) return;
    const now = this.rawCtx?.currentTime || 0;
    const t = Number.isFinite(whenSec) ? Math.max(now + 0.006, whenSec) : (now + 0.006);
    if (voice.released) return;
    if (Number.isFinite(voice.retiredAt) && voice.retiredAt <= t + 0.002) return;
    if (Number.isFinite(voice.fadeOutEnd) && t >= voice.fadeOutEnd - 0.012) {
      voice.retiredAt = voice.fadeOutEnd;
      if (t <= now + 0.015) voice.released = true;
      return;
    }
    voice.retiredAt = t;
    const isImmediate = t <= now + 0.015;
    if (isImmediate) voice.released = true;
    try {
      const p = voice.gain.gain;
      if (Number.isFinite(voice.startAt) && t < voice.startAt - 0.004) {
        // Noch nicht gestartete, vorab geplante Stimme lautlos abbrechen
        p.cancelScheduledValues(0);
        p.setValueAtTime(0, t);
        voice.released = true;
        safeStopAudioNode(voice.src, t);
        return;
      }
      const safeFade = Math.max(0.02, fadeSec);
      const tau = Math.max(0.004, safeFade / 4.5);
      if (typeof p.cancelAndHoldAtTime === "function") {
        p.cancelAndHoldAtTime(t);
      } else {
        p.cancelScheduledValues(t);
      }
      p.setTargetAtTime(0, t, tau);
      safeStopAudioNode(voice.src, t + safeFade + 0.055);
    } catch (_) {}
  }

  triggerAttackRelease(notes, durationSec = 1.0, whenTime = null, velocity = 1, envOverride = null) {
    if (!this.rawCtx || this.samples.length === 0) return;
    const noteList = Array.isArray(notes) ? notes : [notes];
    if (noteList.length === 0) return;

    const now = this.rawCtx.currentTime || 0;
    const minLead = shouldUseLiteReverb() ? 0.032 : 0.022;
    const startAt = Math.max(now + minLead, Number.isFinite(whenTime) ? whenTime : now + minLead);
    const dur = Math.max(0.06, Number(durationSec) || 0.6);
    const safeVel = Math.max(0.02, Math.min(1, Number.isFinite(velocity) ? velocity : 1));
    const prof = this.getSoundProfile ? this.getSoundProfile() : null;
    const legatoGroup = (envOverride?.legatoGroup === "chord" || envOverride?.legatoGroup === "melody")
      ? envOverride.legatoGroup
      : null;

    const resolvedEntries = noteList
      .map(noteToken => ({ noteToken, targetMidi: EarLabSampledInstrument.noteToMidi(noteToken) }))
      .filter(entry => entry.targetMidi !== null);
    if (resolvedEntries.length === 0) return;
    const incomingMidiSet = new Set(resolvedEntries.map(e => e.targetMidi));

    // Legato-Übergänge & Same-Note-Anti-Stacking präzise auf den echten Einsatzzeitpunkt (startAt) planen
    let hasLegatoPredecessor = false;
    let hasDifferentPitchPredecessor = false;
    const overlapSec = Number.isFinite(envOverride?.legatoOverlapSec)
      ? Math.max(0.005, envOverride.legatoOverlapSec)
      : this.legatoOverlapSec;
    const crossfadeSec = Number.isFinite(envOverride?.legatoCrossfadeSec)
      ? Math.max(0.035, envOverride.legatoCrossfadeSec)
      : (legatoGroup === "melody" ? this.melodyCrossfadeSec : this.chordCrossfadeSec);

    for (let i = 0; i < this.activeVoices.length; i++) {
      const existing = this.activeVoices[i];
      if (!existing || existing.released || existing.startAt > startAt - 0.012) continue;
      const existingEnd = Number.isFinite(existing.retiredAt) ? existing.retiredAt : (existing.fadeOutEnd || 0);
      const isSamePitch = incomingMidiSet.has(existing.midi);

      if (legatoGroup && existing.legatoGroup === legatoGroup && existingEnd >= startAt - 0.08) {
        hasLegatoPredecessor = true;
        if (!isSamePitch) hasDifferentPitchPredecessor = true;
        if (isSamePitch) {
          if (legatoGroup === "melody") {
            // Tonwiederholung in einer Melodie: minimaler sauberer Neuansatz vor startAt für klare Rhythmik
            this.retireVoice(existing, 0.026, Math.max(now + 0.006, startAt - 0.022));
          } else {
            // Gemeinsamer Akkordton (z. B. C in I → vi): nahtlose Übergabe ohne Lücke & ohne Kammfilter
            this.retireVoice(existing, 0.042, Math.max(now + 0.006, startAt - 0.004));
          }
        } else {
          // Klangwechsel: Vorgängerton trägt bis kurz nach startAt und blendet dann wie beim Halbpedal/Bogenwechsel weich aus
          this.retireVoice(existing, crossfadeSec, startAt + overlapSec);
        }
      } else if (isSamePitch && !envOverride?.keepSame && existingEnd > startAt - 0.01) {
        // Same-Note-Anti-Stacking erst am tatsächlichen startAt statt sofort bei Lookahead-Vorplanung
        this.retireVoice(existing, 0.036, Math.max(now + 0.006, startAt - 0.004));
      }
    }

    const useLegatoContinuation = Boolean(legatoGroup && hasLegatoPredecessor && (legatoGroup === "chord" || hasDifferentPitchPredecessor));
    const baseAttackSec = prof ? (prof.attackSec ?? this.attackSec) : this.attackSec;
    const effAttackSec = Math.max(
      0.004,
      Number.isFinite(envOverride?.attackSec)
        ? envOverride.attackSec
        : (useLegatoContinuation ? Math.max(baseAttackSec, this.legatoAttackSec) : baseAttackSec)
    );
    // skipSec: mitten im Strich beginnen statt mit einem neuen Ansatz
    const extraStartSkipSec = Number.isFinite(envOverride?.skipSec) ? envOverride.skipSec
      : (useLegatoContinuation ? this.legatoStartSkipSec : 0);
    const baseReleaseSec = Number.isFinite(envOverride?.releaseSec)
      ? Math.max(0.04, envOverride.releaseSec)
      : (prof ? (prof.releaseSec ?? this.releaseSec) : this.releaseSec);
    const effReleaseSec = (!Number.isFinite(envOverride?.releaseSec) && prof && noteList.length === 1 && dur <= 0.38)
      ? Math.min(baseReleaseSec, Math.max(0.40, dur * 1.6))
      : baseReleaseSec;

    const allowHumanize = envOverride?.humanize !== false && (!prof || prof.humanize !== false);
    const random = envOverride?.random || Math.random;
    const effSpreadMs = envOverride?.spreadMs ?? prof?.spreadMs ?? this.chordSpreadMs;
    const effJitterMs = prof && Number.isFinite(prof.jitterMs) ? prof.jitterMs : this.noteJitterMs;
    const sortedMidis = allowHumanize && resolvedEntries.length >= 2
      ? resolvedEntries.map(e => e.targetMidi).sort((a, b) => a - b)
      : null;
    // Pro Akkord ein gemeinsamer, dezent variierter Anschlag.
    const chordRollFactor = 0.65 + triRand01(random) * 0.70;
    const invertRoll = this.chordRollMode === "roll" && resolvedEntries.length >= 3 && random() < 0.16;
    // Klangfarbe nach ausdrücklich angegebener Dynamik (nicht nach der akkordbedingt abgesenkten Velocity);
    // noch nicht decodierte Layer werden angestoßen, bis dahin klingt der Hauptlayer
    const layerSamples = this.velocityLayerStore && Number.isFinite(envOverride?.dynamic)
      ? this.velocityLayerStore.pick(envOverride.dynamic)
      : null;

    const bend = buildPitchCurve(envOverride?.pitch);

    resolvedEntries.forEach(({ targetMidi }) => {
      const chosen = this.chooseSample(targetMidi, layerSamples);
      if (!chosen) return;

      while (this.activeVoices.length >= this.maxPolyphony) {
        let evictIdx = this.activeVoices.findIndex(v => Number.isFinite(v.retiredAt) && v.retiredAt <= startAt + 0.02);
        if (evictIdx === -1) evictIdx = 0;
        const oldest = this.activeVoices.splice(evictIdx, 1)[0];
        this.retireVoice(oldest, 0.028, Math.max(now + 0.006, Math.min(startAt, oldest?.retiredAt ?? startAt)));
      }

      const rate = Math.pow(2, (targetMidi - chosen.midi) / 12);
      const src = this.rawCtx.createBufferSource();
      src.buffer = chosen.buffer;
      src.playbackRate.value = rate;

      let voiceStartAt = startAt;
      let voiceVel = safeVel;
      if (allowHumanize) {
        const velJitter = 0.96 + triRand01(random) * 0.08;
        if (sortedMidis && sortedMidis.length >= 2) {
          const rank = sortedMidis.indexOf(targetMidi);
          const rawPos = sortedMidis.length > 1 ? rank / (sortedMidis.length - 1) : 0;
          const normPos = invertRoll ? (1 - rawPos) : rawPos;
          const dyadScale = sortedMidis.length === 2 ? 0.55 : 1.0;
          if (sortedMidis.length >= 3) {
            const balanceScale = rank === sortedMidis.length - 1 ? 1.00 : (rank === 0 ? 0.94 : 0.83);
            voiceVel = Math.max(0.02, Math.min(1, safeVel * balanceScale * velJitter));
          } else {
            voiceVel = Math.max(0.02, Math.min(1, safeVel * velJitter));
          }
          if (this.chordRollMode === "ensemble") {
            // Streicher/Chor/Bläser: jede Stimme im Ensemble setzt organisch minimal versetzt ein
            const spreadRange = (effSpreadMs * dyadScale + effJitterMs) / 1000;
            voiceStartAt += triRand01(random) * spreadRange;
          } else {
            // Klavier/Gitarre: feines organisches Akkord-Roll + zufälliger Finger-Mikroversatz
            const rollSec = normPos * ((effSpreadMs * dyadScale * chordRollFactor) / 1000);
            const jitterSec = triRand01(random) * (effJitterMs / 1000);
            voiceStartAt += rollSec + jitterSec;
          }
        } else {
          voiceVel = Math.max(0.02, Math.min(1, safeVel * velJitter));
        }
      }
      const gainMult = Number.isFinite(envOverride?.gainMult)
        ? Math.max(0.05, Math.min(1.5, envOverride.gainMult))
        : 1.0;
      voiceVel *= gainMult;
      // Erst nach Anschlagsstufe und Akkordbalance anwenden, ohne den Mixer umzuschalten.
      if (envOverride?.rotationGain) voiceVel *= envOverride.rotationGain(targetMidi);

      const envGain = this.rawCtx.createGain();
      const gainParam = envGain.gain;
      const trimOff = Math.max(0, Math.min((chosen.buffer.duration || 0) - 0.12, (chosen.trimOffsetSec || 0) + extraStartSkipSec));
      const availBufDur = Math.max(0.08, getPitchedDurationSec((chosen.buffer.duration || 4.0) - trimOff, rate, bend));
      const safeEndCeiling = voiceStartAt + Math.max(0.06, availBufDur - 0.02);

      const peakAt = Math.min(voiceStartAt + effAttackSec, safeEndCeiling - 0.035);
      let relAt = voiceStartAt + dur;
      let fadeOutEnd = relAt + effReleaseSec;

      // Sample-Puffer-Ende-Schutz: jede Stimme blendet garantiert weich auf 0 aus, BEVOR der Puffer endet!
      if (fadeOutEnd > safeEndCeiling) {
        fadeOutEnd = safeEndCeiling;
        const minRelSpan = Math.min(effReleaseSec, Math.max(0.045, availBufDur * 0.28));
        relAt = Math.max(peakAt + 0.008, fadeOutEnd - minRelSpan);
      }
      const stopAt = fadeOutEnd + 0.025;

      gainParam.value = 0.0001;
      gainParam.setValueAtTime(0.0001, voiceStartAt);
      gainParam.linearRampToValueAtTime(voiceVel, peakAt);

      let relStartVel = voiceVel;
      if (prof && prof.holdDecayFloor < 0.99 && relAt > peakAt + 0.04) {
        const octFactor = Math.max(0.84, Math.min(1.04, 1.0 - (targetMidi - 60) * 0.004));
        relStartVel = Math.max(0.35 * voiceVel, Math.min(voiceVel * 0.96, voiceVel * prof.holdDecayFloor * octFactor));
        gainParam.exponentialRampToValueAtTime(relStartVel, relAt);
      } else if (relAt > peakAt) {
        gainParam.setValueAtTime(voiceVel, relAt);
      }

      // Zweistufiges musikalisches Ausklingen (weiche Dämpfer-Schulter statt steiler -62-dB-Klippe)
      const relSpan = Math.max(0.025, fadeOutEnd - relAt);
      if (relSpan >= 0.09) {
        const kneeAt = relAt + relSpan * 0.36;
        const tailAt = Math.max(kneeAt + 0.02, fadeOutEnd - 0.014);
        const kneeVel = Math.max(0.002, relStartVel * 0.42);
        gainParam.exponentialRampToValueAtTime(kneeVel, kneeAt);
        gainParam.exponentialRampToValueAtTime(0.0008, tailAt);
        gainParam.linearRampToValueAtTime(0, fadeOutEnd);
      } else {
        gainParam.exponentialRampToValueAtTime(0.0008, Math.max(relAt + 0.015, fadeOutEnd - 0.01));
        gainParam.linearRampToValueAtTime(0, fadeOutEnd);
      }

      schedulePitchCurve(src.playbackRate, rate, bend, voiceStartAt);
      src.connect(envGain);
      connectAudioNodeToTarget(envGain, envOverride?.outputNode || this.targetNode);

      const voice = {
        src,
        gain: envGain,
        midi: targetMidi + (bend?.endStep || 0),
        startAt: voiceStartAt,
        releaseAt: relAt,
        fadeOutEnd,
        retiredAt: undefined,
        legatoGroup,
        released: false,
        retire: (fade = 0.028, when = null) => this.retireVoice(voice, fade, when)
      };
      this.activeVoices.push(voice);
      this.onVoiceStart?.(voice);

      src.onended = () => {
        const idx = this.activeVoices.indexOf(voice);
        if (idx !== -1) this.activeVoices.splice(idx, 1);
        this.onVoiceEnd?.(voice);
        safeDisconnectAudioNode(src);
        safeDisconnectAudioNode(envGain);
      };

      src.start(voiceStartAt, trimOff);
      src.stop(stopAt);
    });
  }

  releaseAll() {
    const copy = this.activeVoices.slice();
    this.activeVoices = [];
    copy.forEach(v => this.retireVoice(v, 0.038));
  }
}

/**
 * Schlanker nativer WebAudio-Synthesizer als Fallback (solange Samples laden oder für Theorie-/Klang-Demos).
 * Ersetzt schwere Tone.PolySynth/Tone.AMSynth-Wrapper durch direkte OscillatorNode + BiquadFilterNode + GainNode
 * mit garantiert knacksfreiem Ausblenden.
 */
class EarLabNativeSynth {
  constructor(rawCtx, targetNode, options = {}) {
    this.rawCtx = rawCtx;
    this.targetNode = targetNode;
    this.oscType = options.oscType || "triangle";
    this.filterHz = Number.isFinite(options.filterHz) ? options.filterHz : 0;
    this.attack = Math.max(0.005, options.attack ?? 0.01);
    this.decay = Math.max(0.04, options.decay ?? 0.5);
    this.sustain = Math.max(0.02, Math.min(1, options.sustain ?? 0.35));
    this.release = Math.max(0.04, options.release ?? 0.45);
    this.baseGain = Number.isFinite(options.baseGain) ? options.baseGain : 0.32;
    this.maxPolyphony = options.maxPolyphony ?? 10;
    this.monophonic = Boolean(options.monophonic);
    this.detuneSpread = Number.isFinite(options.detuneSpread) ? options.detuneSpread : 0;
    this.onVoiceStart = typeof options.onVoiceStart === "function" ? options.onVoiceStart : null;
    this.onVoiceEnd = typeof options.onVoiceEnd === "function" ? options.onVoiceEnd : null;
    this.activeVoices = [];
  }

  retireVoice(voice, fadeSec = 0.03, whenSec = null) {
    if (!voice || voice.released) return;
    const now = this.rawCtx?.currentTime || 0;
    const t = Number.isFinite(whenSec) ? Math.max(now + 0.006, whenSec) : (now + 0.006);
    if (Number.isFinite(voice.retiredAt) && voice.retiredAt <= t + 0.002) return;
    if (Number.isFinite(voice.fadeOutEnd) && t >= voice.fadeOutEnd - 0.012) {
      voice.retiredAt = voice.fadeOutEnd;
      if (t <= now + 0.015) voice.released = true;
      return;
    }
    voice.retiredAt = t;
    if (t <= now + 0.015) voice.released = true;
    try {
      const p = voice.gain.gain;
      if (Number.isFinite(voice.startAt) && t < voice.startAt - 0.004) {
        p.cancelScheduledValues(0);
        p.setValueAtTime(0, t);
        voice.released = true;
        voice.oscs.forEach(o => { safeStopAudioNode(o, t); });
        return;
      }
      const safeFade = Math.max(0.02, fadeSec);
      const tau = Math.max(0.004, safeFade / 4.5);
      if (typeof p.cancelAndHoldAtTime === "function") {
        p.cancelAndHoldAtTime(t);
      } else {
        p.cancelScheduledValues(t);
      }
      p.setTargetAtTime(0, t, tau);
      const stopAt = t + safeFade + 0.055;
      voice.oscs.forEach(o => { safeStopAudioNode(o, stopAt); });
    } catch (_) {}
  }

  triggerAttackRelease(notesOrFreqs, durationSec = 1.0, whenTime = null, velocity = 1, envOverride = null) {
    if (!this.rawCtx) return;
    const list = Array.isArray(notesOrFreqs) ? notesOrFreqs : [notesOrFreqs];
    if (list.length === 0) return;

    const now = this.rawCtx.currentTime || 0;
    const minLead = shouldUseLiteReverb() ? 0.032 : 0.022;
    const startAt = Math.max(now + minLead, Number.isFinite(whenTime) ? whenTime : now + minLead);
    const dur = Math.max(0.06, Number(durationSec) || 0.6);
    const safeVel = Math.max(0.02, Math.min(1, Number.isFinite(velocity) ? velocity : 1));
    const polyScale = list.length > 1 ? (1 / Math.sqrt(list.length)) : 1;
    const legatoGroup = (envOverride?.legatoGroup === "chord" || envOverride?.legatoGroup === "melody")
      ? envOverride.legatoGroup
      : null;

    const parsed = list.map(token => {
      let freq = null;
      let midi = null;
      if (typeof token === "number" && Number.isFinite(token) && token > 15) {
        freq = token;
      } else {
        midi = EarLabSampledInstrument.noteToMidi(token);
        if (midi !== null) freq = EarLabSampledInstrument.midiToFreq(midi);
      }
      return { freq, midi };
    }).filter(x => Number.isFinite(x.freq) && x.freq > 15);
    if (parsed.length === 0) return;

    const incomingMidiSet = new Set(parsed.map(x => x.midi).filter(m => m !== null));
    if (this.monophonic) {
      this.activeVoices.forEach(existing => {
        if (existing && !existing.released && existing.startAt <= startAt - 0.01) {
          this.retireVoice(existing, 0.055, Math.max(now + 0.006, startAt + 0.01));
        }
      });
    } else if (legatoGroup) {
      this.activeVoices.forEach(existing => {
        if (!existing || existing.released || existing.startAt > startAt - 0.012) return;
        const existingEnd = Number.isFinite(existing.retiredAt) ? existing.retiredAt : (existing.fadeOutEnd || 0);
        if (existing.legatoGroup === legatoGroup && existingEnd >= startAt - 0.08) {
          const isSamePitch = existing.midi !== null && incomingMidiSet.has(existing.midi);
          if (isSamePitch && legatoGroup === "melody") {
            this.retireVoice(existing, 0.026, Math.max(now + 0.006, startAt - 0.022));
          } else if (isSamePitch) {
            this.retireVoice(existing, 0.04, Math.max(now + 0.006, startAt - 0.004));
          } else {
            this.retireVoice(existing, 0.13, startAt + 0.022);
          }
        }
      });
    }

    const bend = buildPitchCurve(envOverride?.pitch);

    parsed.forEach(({ freq, midi }) => {
      if (!this.monophonic) {
        while (this.activeVoices.length >= this.maxPolyphony) {
          let evictIdx = this.activeVoices.findIndex(v => Number.isFinite(v.retiredAt) && v.retiredAt <= startAt + 0.02);
          if (evictIdx === -1) evictIdx = 0;
          const oldest = this.activeVoices.splice(evictIdx, 1)[0];
          this.retireVoice(oldest, 0.025, Math.max(now + 0.006, Math.min(startAt, oldest?.retiredAt ?? startAt)));
        }
      }

      const envGain = this.rawCtx.createGain();
      let dest = envGain;
      let filter = null;
      if (this.filterHz > 0) {
        filter = this.rawCtx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = this.filterHz;
        filter.Q.value = 0.7;
        filter.connect(envGain);
        dest = filter;
      }

      const oscs = [];
      const detunes = this.detuneSpread > 0 ? [-this.detuneSpread, this.detuneSpread] : [0];
      const oscGainScale = 1 / detunes.length;
      detunes.forEach(det => {
        const osc = this.rawCtx.createOscillator();
        osc.type = this.oscType;
        if (bend) {
          osc.frequency.value = freq;
          schedulePitchCurve(osc.frequency, freq, bend, startAt);
        } else {
          osc.frequency.setValueAtTime(freq, startAt);
        }
        if (det !== 0) osc.detune.setValueAtTime(det, startAt);
        osc.connect(dest);
        oscs.push(osc);
      });

      const peak = Math.min(0.9, this.baseGain * safeVel * polyScale * oscGainScale);
      const sustainVal = Math.max(0.0005, peak * this.sustain);
      const peakAt = startAt + this.attack;
      const decayEnd = Math.min(startAt + dur, peakAt + this.decay);
      const relAt = Math.max(peakAt + 0.01, startAt + dur);
      const fadeEnd = relAt + (Number.isFinite(envOverride?.releaseSec) ? Math.max(0.04, envOverride.releaseSec) : this.release);

      const gp = envGain.gain;
      gp.value = 0.0001;
      gp.setValueAtTime(0.0001, startAt);
      gp.linearRampToValueAtTime(peak, peakAt);
      let relStartVal = peak;
      if (decayEnd > peakAt + 0.005) {
        gp.exponentialRampToValueAtTime(sustainVal, decayEnd);
        relStartVal = sustainVal;
      }
      if (relAt > decayEnd) {
        gp.setValueAtTime(relStartVal, relAt);
      }
      const relSpan = Math.max(0.025, fadeEnd - relAt);
      if (relSpan >= 0.09) {
        const kneeAt = relAt + relSpan * 0.36;
        const tailAt = Math.max(kneeAt + 0.02, fadeEnd - 0.014);
        gp.exponentialRampToValueAtTime(Math.max(0.002, relStartVal * 0.42), kneeAt);
        gp.exponentialRampToValueAtTime(0.0005, tailAt);
        gp.linearRampToValueAtTime(0, fadeEnd);
      } else {
        gp.exponentialRampToValueAtTime(0.0005, Math.max(relAt + 0.015, fadeEnd - 0.01));
        gp.linearRampToValueAtTime(0, fadeEnd);
      }

      connectAudioNodeToTarget(envGain, envOverride?.outputNode || this.targetNode);

      const voice = {
        oscs,
        filter,
        gain: envGain,
        midi: midi === null ? null : midi + (bend?.endStep || 0),
        startAt,
        releaseAt: relAt,
        fadeOutEnd: fadeEnd,
        retiredAt: undefined,
        legatoGroup,
        released: false,
        retire: (fade = 0.028, when = null) => this.retireVoice(voice, fade, when)
      };
      this.activeVoices.push(voice);
      this.onVoiceStart?.(voice);

      const primaryOsc = oscs[0];
      primaryOsc.onended = () => {
        const idx = this.activeVoices.indexOf(voice);
        if (idx !== -1) this.activeVoices.splice(idx, 1);
        this.onVoiceEnd?.(voice);
        oscs.forEach(o => { safeDisconnectAudioNode(o); });
        safeDisconnectAudioNode(filter);
        safeDisconnectAudioNode(envGain);
      };

      const stopAt = fadeEnd + 0.03;
      oscs.forEach(o => {
        o.start(startAt);
        o.stop(stopAt);
      });
    });
  }

  triggerRelease() {
    this.releaseAll();
  }

  releaseAll() {
    const copy = this.activeVoices.slice();
    this.activeVoices = [];
    copy.forEach(v => this.retireVoice(v, 0.035));
  }
}
