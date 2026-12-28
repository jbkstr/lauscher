/**
 * Lauscher • Native WebAudio-Engine (ohne externe Audio-Frameworks)
 *
 * Schwerpunkte für maximale Stabilität auf allen Endgeräten (Desktop, iOS/Safari, Android/WebView, Bluetooth):
 * 1. Reiner nativer AudioContext ({ latencyHint: "playback" }) ohne Wrapper-Overhead oder Doppel-Contexte.
 * 2. Nur im Mixer aktive Stems (> 0 %) werden überhaupt ausgelöst (kein stummes 6-Spur-Mitlaufen).
 * 3. Automatisches Multi-Stem-Headroom-Scaling + Master-Compressor + transparenter Soft-Clipper (0 digitales Clipping).
 * 4. Globales Voice-Budget & knacksfreies Voice-Stealing / Stoppen per setTargetAtTime (C¹-stetig in allen Browsern).
 * 5. Sample-Puffer-Ende-Schutz (jede Stimme blendet garantiert vor Pufferende aus) & Zero-Copy-Trim-Offset.
 * 6. Synchron erzeugte, warme Stereo-Hall-IR (kein OfflineAudioContext, kein Freeverb, kein +17,5-dB-Boost).
 * 7. Schonendes, Playback-bewusstes Sample-Decoding mit Main-Thread-Pausen (schützt Android/iOS MediaCodec-Pools).
 */

/**
 * Dreiecksverteilter Zufallswert in [0, 1] (häuft sich organisch um 0,5, vermeidet harte Ausreißer).
 */
"use strict";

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

const SAMPLED_STEM_CONFIG = {
  piano:   { demoStyle: "piano",   attackSec: 0.004, legatoAttackSec: 0.007, legatoStartSkipSec: 0.000, releaseSec: 0.62, legatoOverlapSec: 0.025, chordCrossfadeSec: 0.16, melodyCrossfadeSec: 0.15, chordSpreadMs: 9,  noteJitterMs: 3.5, chordRollMode: "roll",     ensembleRangeMs: [0, 4],  fallbackMult: 0.72, sampledMult: 0.92, demoGain: 0.84, useReverb: true,  maxPolyphony: 16 },
  guitar:  { demoStyle: "guitar",  attackSec: 0.004, legatoAttackSec: 0.008, legatoStartSkipSec: 0.000, releaseSec: 0.58, legatoOverlapSec: 0.022, chordCrossfadeSec: 0.15, melodyCrossfadeSec: 0.14, chordSpreadMs: 14, noteJitterMs: 3.0, chordRollMode: "roll",     ensembleRangeMs: [2, 8],  fallbackMult: 0.65, sampledMult: 0.78, demoGain: 0.82, useReverb: true,  maxPolyphony: 12 },
  strings: { demoStyle: "strings", attackSec: 0.024, legatoAttackSec: 0.048, legatoStartSkipSec: 0.042, releaseSec: 0.72, legatoOverlapSec: 0.055, chordCrossfadeSec: 0.16, melodyCrossfadeSec: 0.14, chordSpreadMs: 11, noteJitterMs: 5.0, chordRollMode: "ensemble", ensembleRangeMs: [4, 13], fallbackMult: 0.55, sampledMult: 0.58, demoGain: 0.62, useReverb: true,  maxPolyphony: 12 },
  brass:   { demoStyle: "brass",   attackSec: 0.012, legatoAttackSec: 0.026, legatoStartSkipSec: 0.018, releaseSec: 0.50, legatoOverlapSec: 0.036, chordCrossfadeSec: 0.13, melodyCrossfadeSec: 0.12, chordSpreadMs: 8,  noteJitterMs: 4.5, chordRollMode: "ensemble", ensembleRangeMs: [3, 10], fallbackMult: 0.42, sampledMult: 0.62, demoGain: 0.64, useReverb: true,  maxPolyphony: 12 },
  voice:   { demoStyle: "choir",   attackSec: 0.020, legatoAttackSec: 0.055, legatoStartSkipSec: 0.075, releaseSec: 0.68, legatoOverlapSec: 0.070, chordCrossfadeSec: 0.17, melodyCrossfadeSec: 0.15, chordSpreadMs: 13, noteJitterMs: 6.0, chordRollMode: "ensemble", ensembleRangeMs: [5, 15], fallbackMult: 0.45, sampledMult: 0.58, demoGain: 0.62, useReverb: true,  maxPolyphony: 12 },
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

/**
 * Spuren von Schlussmusik, Hörpausen und Begrüßungsmusik (playClosingMusic): Pegel, Panorama, Hallanteil, Stereobreite.
 * shelfHz = ab hier formt der Anschlag die Farbe
 */
const CLOSING_MUSIC_TRACKS = Object.freeze({
  // Klavier und Streicher springen in den Aufnahmen je Ton im Stereobild, deshalb schmaler
  piano:   { gain: 0.86, pan: 0,     reverb: 0.16, width: 0.18, filterHz: 7200, shelfHz: 1800 },
  strings: { gain: 0.62, pan: 0.06,  reverb: 0.34, width: 0.35, shelfHz: 1700 },
  guitar:  { gain: 1.08, pan: -0.14, reverb: 0.22, width: 1, shelfHz: 1500 },
  bass:    { gain: 0.62, pan: 0,     reverb: 0.04, width: 1, shelfHz: 700 },
  voice:   { gain: 0.60, pan: 0.05,  reverb: 0.40, width: 1, shelfHz: 1700 },
  perc:    { gain: 0.90, pan: 0.10,  reverb: 0.12, width: 1, shelfHz: 2500 }
});
/** Verlauf eines Tons (swell: [[Sekunde, Faktor], …]) mal Ausgleich der Aufnahme (gains aus getEvenGains) */
function evenOutSwell(swell, gains) {
  if (!swell) return gains.map((gain, i) => [i * SAMPLE_LEVEL_STEP_SEC, gain]);
  let k = 0;
  return gains.map((gain, i) => {
    const sec = i * SAMPLE_LEVEL_STEP_SEC;
    while (k < swell.length - 2 && sec > swell[k + 1][0]) k++;
    const [t0, v0] = swell[k], [t1, v1] = swell[k + 1];
    return [sec, gain * (v0 + (v1 - v0) * Math.max(0, Math.min(1, (sec - t0) / (t1 - t0))))];
  });
}
const CLOSING_MUSIC_PERC_LEVELS = Object.freeze({ kick: 0.92, hat: 0.78, clave: 0.84, shaker: 0.75 });

/**
 * EarLab Audio Engine (100 % native Web Audio API)
 */
class AudioEngine {
  constructor() {
    this.isInitialized = false;
    this.graphBuilt = false;
    this.samplesLoaded = false;
    this.wave1SamplesReady = false;
    this.wave1SamplesPromise = null;
    this.preparePromise = null;
    this.rawCtx = null;
    this._iosUnlockAudioEl = null;
    this._iosHtmlAudioUnlocked = false;
    this._silentBufferPlayed = false;
    // true, solange der Tuner das Mikrofon nutzt: Die iOS-AudioSession muss dann "play-and-record"
    // bleiben, sonst schaltet iOS die laufende Aufnahme stumm bzw. beendet sie.
    this.captureSessionActive = false;
    // Optionaler Callback, wenn iOS die Audio-Ausgabe unterbricht (Anruf, Siri, Wecker …)
    this.onSessionInterrupted = null;

    this.liteReverb = shouldUseLiteReverb();
    this.maxGlobalVoices = this.liteReverb ? 28 : 44;
    this.globalVoices = [];

    this.softClipper = null;
    this.limiterTrim = null;
    this.masterLimiter = null;
    this.masterGain = null;
    this.stemMixCompGain = null;
    this.stemReverbBusGain = null;
    this.pianoReverb = null;
    this.pianoReverbReturn = null;
    this.pianoReverbDamp = null;
    this.pianoReverbSend = null;
    this.stemReverbSends = {};
    this.demoReverbSends = {};
    this.pianoToneFilter = null;
    this.demoPianoToneFilter = null;
    this.roomCharacter = "natural";
    this.pianoTone = "focus";
    this.pianoReverbMix = 0.06;
    this.instrumentReverbMix = { ...STEM_REVERB_BY_CHAR.natural, piano: this.pianoReverbMix };
    this.dronePadGainScale = 0.50;
    this.droneToneGainScale = 1.00;
    this.masterLevel = 0.85;
    this.masterMuted = false;

    this.stemLevels = { piano: 0.90, guitar: 0, strings: 0, brass: 0, voice: 0, bass: 0 };
    this.stemTrims = {}; // Lautheitsausgleich je Instrument, ohne Einfluss auf den Headroom (setMixerGains)
    this.stemLoadingPromises = {};

    this.piano = null;
    this.pianoFallbackSynth = null;
    this.pianoGain = null;
    this.pianoGainMultiplier = SAMPLED_STEM_CONFIG.piano.fallbackMult;
    this.pianoUsingSampler = false;
    this.demoPiano = null;
    this.demoPianoGain = null;
    this.demoPianoBufferMap = null;
    this.demoPianoVelocityLayerStore = null;
    this.guitar = null;
    this.guitarFallbackSynth = null;
    this.guitarGain = null;
    this.strings = null;
    this.stringsFallbackSynth = null;
    this.stringsGain = null;
    this.brass = null;
    this.brassFallbackSynth = null;
    this.brassGain = null;
    this.voice = null;
    this.voiceFallbackSynth = null;
    this.voiceGain = null;
    this.bass = null;
    this.bassFallbackSynth = null;
    this.bassGain = null;

    this.sampledStems = { piano: false, guitar: false, strings: false, brass: false, voice: false, bass: false };
    this.stemGainMultipliers = {
      piano: SAMPLED_STEM_CONFIG.piano.fallbackMult,
      guitar: SAMPLED_STEM_CONFIG.guitar.fallbackMult,
      strings: SAMPLED_STEM_CONFIG.strings.fallbackMult,
      brass: SAMPLED_STEM_CONFIG.brass.fallbackMult,
      voice: SAMPLED_STEM_CONFIG.voice.fallbackMult,
      bass: SAMPLED_STEM_CONFIG.bass.fallbackMult
    };
    this.demoSamplers = {};
    this.demoGains = {};
    this.percSamples = {};
    this.percSampleRawCtx = null;
    this.percSampleGain = null;
    this.percUsingSamples = false;

    this.pinkNoiseBuffer = null;
    this.whiteNoiseBuffer = null;

    this.activeTimers = [];
    this.activeDemoNodes = [];
    this.scheduledPercNodes = [];
    this.activeNoiseSession = null;
    this.activeDroneSession = null;
    this.activeStudioMixSession = null;
    this.studioReverbIRs = null;
    this.playbackId = 0;

    // Trockener Schutz-Limiter für Frequenz- & Noise-Training (-14 dBFS vor Master)
    this.prodSafetyLimiter = null;
  }

  getRawAudioContext() {
    return this.rawCtx || null;
  }

  /**
   * Einheitliche Hardware-Audio-Uhr (Sekunden) für alle Sequenzen, Rhythmen & das Metronom.
   */
  getAudioTime() {
    if (this.rawCtx && Number.isFinite(this.rawCtx.currentTime)) {
      return this.rawCtx.currentTime;
    }
    return Date.now() / 1000;
  }

  getScheduleLookaheadSec() {
    return this.liteReverb ? 0.045 : 0.028;
  }

  ensurePlaybackContext() {
    if (this.rawCtx && this.rawCtx.state !== "closed") {
      return this.rawCtx;
    }
    const Ctx = typeof window !== "undefined" ? (window.AudioContext || window.webkitAudioContext) : null;
    if (!Ctx) return null;
    setWebAudioSessionType(this.captureSessionActive ? "play-and-record" : "playback");
    try {
      // "playback" nutzt größere Hardware-Puffer → drastisch stabiler auf Mobilgeräten & Bluetooth
      this.rawCtx = new Ctx({ latencyHint: "playback" });
    } catch (_) {
      try {
        this.rawCtx = new Ctx();
      } catch (_e) {
        return null;
      }
    }
    if (this.rawCtx && !this.rawCtx._earlabStateListenerAttached && typeof this.rawCtx.addEventListener === "function") {
      this.rawCtx._earlabStateListenerAttached = true;
      this.rawCtx.addEventListener("statechange", () => {
        if (this.rawCtx.state === "interrupted" || this.rawCtx.state === "suspended") {
          this._iosHtmlAudioUnlocked = false;
          this._silentBufferPlayed = false;
          try { this.onSessionInterrupted?.(this.rawCtx.state); } catch (_) {}
        }
      });
    }
    return this.rawCtx;
  }

  isAudioUnlocked() {
    const rawCtx = this.getRawAudioContext();
    if (!rawCtx || rawCtx.state !== "running") return false;
    if (isIOSLikeDevice() && !this._iosHtmlAudioUnlocked) return false;
    return true;
  }

  markAudioSessionInterrupted() {
    this._iosHtmlAudioUnlocked = false;
    this._silentBufferPlayed = false;
  }

  registerVoice(voice) {
    if (!voice) return;
    this.globalVoices.push(voice);
    if (this.globalVoices.length <= this.maxGlobalVoices) return;

    // Vorplanung (z. B. Tremolo) belegt erst beim Einsatz eine Stimme. Auch später
    // beginnende Stimmen prüfen, da mehrere Spuren unabhängig voneinander planen.
    const end = v => v.retiredAt ?? v.fadeOutEnd;
    const overlaps = this.globalVoices.filter(v => v !== voice && !v.released
      && end(v) > voice.startAt && v.startAt < end(voice));
    if (overlaps.length < this.maxGlobalVoices) return;
    const starts = new Set([voice.startAt]);
    for (const v of overlaps) if (v.startAt > voice.startAt) starts.add(v.startAt);
    for (const t of Array.from(starts).sort((a, b) => a - b)) {
      let count = 0, oldest = null, releasing = null;
      for (const v of overlaps) {
        if (v.startAt > t || end(v) <= t) continue;
        count++;
        if (!oldest || v.startAt < oldest.startAt) oldest = v;
        if (v.releaseAt <= t && (!releasing || v.releaseAt < releasing.releaseAt)) releasing = v;
      }
      if (count >= this.maxGlobalVoices) (releasing || oldest).retire(0.024, t);
    }
  }

  unregisterVoice(voice) {
    const idx = this.globalVoices.indexOf(voice);
    if (idx !== -1) this.globalVoices.splice(idx, 1);
  }

  /**
   * Synchroner Audio-Unlock direkt innerhalb einer Nutzer-Geste (insbesondere iOS Safari & WKWebView):
   * 1. Setzt iOS 17+ AudioSession auf "playback" (umgeht Hardware-Stummschalter).
   * 2. Spielt einen winzigen stummen HTML5-<audio playsinline>-WAV-Clip (iOS < 17 & WKWebView).
   * 3. Weckt den nativen WebAudio-Kontext aus "suspended" / "interrupted" + 1-Sample-Silent-Buffer.
   */
  unlockAudioSessionSync() {
    setWebAudioSessionType(this.captureSessionActive ? "play-and-record" : "playback");

    const rawCtx = this.ensurePlaybackContext();

    if (typeof document !== "undefined" && typeof Audio !== "undefined" && (!this._iosHtmlAudioUnlocked || rawCtx?.state !== "running")) {
      try {
        if (!this._iosUnlockAudioEl) {
          const el = new Audio();
          el.preload = "auto";
          el.playsInline = true;
          el.setAttribute?.("playsinline", "");
          el.setAttribute?.("webkit-playsinline", "");
          el.muted = false;
          el.volume = 0.01;
          el.src = IOS_SILENT_WAV_DATA_URI;
          this._iosUnlockAudioEl = el;
        }
        const el = this._iosUnlockAudioEl;
        if (el.paused || el.ended) {
          try { el.currentTime = 0; } catch (_) {}
          const playRes = el.play();
          if (playRes && typeof playRes.then === "function") {
            playRes.then(() => {
              this._iosHtmlAudioUnlocked = true;
            }).catch(() => {});
          } else {
            this._iosHtmlAudioUnlocked = true;
          }
        }
      } catch (_) {}
    }

    if (rawCtx && (rawCtx.state === "suspended" || rawCtx.state === "interrupted") && typeof rawCtx.resume === "function") {
      try {
        Promise.resolve(rawCtx.resume()).catch(() => {});
      } catch (_) {}
    }

    if (rawCtx && (!this._silentBufferPlayed || rawCtx.state !== "running")
      && typeof rawCtx.createBuffer === "function" && typeof rawCtx.createBufferSource === "function") {
      try {
        const silentBuf = rawCtx.createBuffer(1, 1, 22050);
        const src = rawCtx.createBufferSource();
        src.buffer = silentBuf;
        src.connect(rawCtx.destination);
        src.start(0);
        this._silentBufferPlayed = true;
      } catch (_) {}
    }

    return rawCtx;
  }

  /**
   * Automatisches Headroom-Scaling bei mehreren gleichzeitig aktiven Mixer-Spuren:
   * - Ein einzelnes Instrument bleibt bei Faktor 1,0 (unveränderte Lautstärke).
   * - Bei 2–6 gleichzeitig aktiven Spuren wird der Summenbus sanft abgesenkt, sodass
   *   weder der Master-Compressor pumpt noch Transienten übersteuern.
   */
  computeMultiStemCompensation() {
    let effSum = 0;
    Object.keys(SAMPLED_STEM_CONFIG).forEach(k => {
      const lv = Math.max(0, Number(this.stemLevels[k]) || 0);
      if (lv > 0.005) {
        effSum += lv * (this.stemGainMultipliers[k] || 0.75);
      }
    });
    if (effSum <= 0.95) return 1.0;
    return Math.max(0.38, Math.min(1.0, 1 / Math.pow(effSum / 0.95, 0.56)));
  }

  updateMultiStemCompensation(rampSec = 0.045) {
    if (!this.rawCtx) return;
    const comp = this.computeMultiStemCompensation();
    smoothSetAudioParam(this.stemMixCompGain?.gain, comp, this.rawCtx, rampSec);
    // Hall-Bus noch etwas ruhiger halten, wenn viele Spuren gleichzeitig senden
    const revComp = Math.max(0.32, Math.min(1.0, comp * 0.95));
    smoothSetAudioParam(this.stemReverbBusGain?.gain, revComp, this.rawCtx, rampSec);
  }

  hasAnyActiveReverb() {
    if (Object.values(this.instrumentReverbMix || {}).some(v => Number(v) > 0.005)) {
      return true;
    }
    const droneTimbre = this.activeDroneSession?.options?.timbre;
    if (this.activeDroneSession && (droneTimbre === "strings" || droneTimbre === "tanpura")) {
      return true;
    }
    if (Array.isArray(this.activeDemoNodes) && this.activeDemoNodes.some(n => n && n.soundstageBus && n.revSend && !n.stopped)) {
      return true;
    }
    return false;
  }

  syncReverbReturnState() {
    if (!this.pianoReverbReturn?.gain || !this.rawCtx) return;
    const target = this.hasAnyActiveReverb() ? 0.55 : 0;
    smoothSetAudioParam(this.pianoReverbReturn.gain, target, this.rawCtx, 0.06);
  }

  buildAudioGraphSync(initialMaster = 0.85, initialMuted = false, initialMixer = null) {
    if (this.graphBuilt) return true;

    const rawCtx = this.ensurePlaybackContext();
    if (!rawCtx) return false;
    this.liteReverb = shouldUseLiteReverb();
    this.maxGlobalVoices = this.liteReverb ? 28 : 44;

    // 1. Klippsichere Master-Ausgangskette:
    //    masterGain → masterLimiter (transparenter Peak-Compressor) → limiterTrim → softClipper (tanh ab -2,8 dB) → destination
    this.softClipper = rawCtx.createWaveShaper();
    this.softClipper.curve = createSoftClipperCurve(4096);
    this.softClipper.oversample = "none";
    this.softClipper.connect(rawCtx.destination);

    this.limiterTrim = rawCtx.createGain();
    this.limiterTrim.gain.value = Math.pow(10, -2.0 / 20);
    this.limiterTrim.connect(this.softClipper);

    this.masterLimiter = rawCtx.createDynamicsCompressor();
    this.masterLimiter.threshold.value = -8;
    this.masterLimiter.knee.value = 8;
    this.masterLimiter.ratio.value = 10;
    this.masterLimiter.attack.value = 0.003;
    this.masterLimiter.release.value = 0.18;
    this.masterLimiter.connect(this.limiterTrim);

    this.masterLevel = Number.isFinite(initialMaster) ? initialMaster : 0.85;
    this.masterMuted = Boolean(initialMuted);
    this.masterGain = rawCtx.createGain();
    this.masterGain.gain.value = this.masterMuted ? 0 : this.masterLevel * 0.48;
    this.masterGain.connect(this.masterLimiter);

    // Gemeinsamer Summenbus für die 6 Mixer-Spuren (automatischer Headroom bei Mehrspur-Mix)
    this.stemMixCompGain = rawCtx.createGain();
    this.stemMixCompGain.gain.value = 1.0;
    this.stemMixCompGain.connect(this.masterGain);

    // 2. Schlanker, synchron generierter Faltungshall (0 OfflineAudioContext, 0 Freeverb, kein 7,5×-Boost)
    const initPianoProf = this.getActivePianoProfile();
    const initPianoMix = Number.isFinite(this.instrumentReverbMix?.piano)
      ? Math.max(0, Math.min(1, this.instrumentReverbMix.piano))
      : (Number.isFinite(this.pianoReverbMix) ? Math.max(0, Math.min(1, this.pianoReverbMix)) : STEM_REVERB_BY_CHAR[this.roomCharacter].piano);

    this.pianoReverbReturn = rawCtx.createGain();
    this.pianoReverbReturn.gain.value = this.hasAnyActiveReverb() ? 0.55 : 0;
    this.pianoReverbReturn.connect(this.masterGain);

    this.pianoReverbDamp = rawCtx.createBiquadFilter();
    this.pianoReverbDamp.type = "lowpass";
    this.pianoReverbDamp.frequency.value = ROOM_DAMP_HZ[this.roomCharacter];
    this.pianoReverbDamp.Q.value = 0.7;

    this.stemReverbBusGain = rawCtx.createGain();
    this.stemReverbBusGain.gain.value = 1.0;
    this.stemReverbBusGain.connect(this.pianoReverbDamp);

    // Dezente Stereo-Erstreflexionen (sehr leichtgewichtig)
    try {
      const earlyTapL = rawCtx.createDelay(0.06);
      earlyTapL.delayTime.value = ROOM_EARLY_DELAYS[0];
      const earlyGainL = rawCtx.createGain();
      earlyGainL.gain.value = ROOM_EARLY_GAIN;
      const earlyTapR = rawCtx.createDelay(0.06);
      earlyTapR.delayTime.value = ROOM_EARLY_DELAYS[1];
      const earlyGainR = rawCtx.createGain();
      earlyGainR.gain.value = ROOM_EARLY_GAIN;

      if (typeof rawCtx.createStereoPanner === "function") {
        const panL = rawCtx.createStereoPanner();
        panL.pan.value = -0.55;
        const panR = rawCtx.createStereoPanner();
        panR.pan.value = 0.55;
        this.pianoReverbDamp.connect(earlyTapL);
        earlyTapL.connect(panL);
        panL.connect(earlyGainL);
        earlyGainL.connect(this.pianoReverbReturn);

        this.pianoReverbDamp.connect(earlyTapR);
        earlyTapR.connect(panR);
        panR.connect(earlyGainR);
        earlyGainR.connect(this.pianoReverbReturn);
      } else {
        this.pianoReverbDamp.connect(earlyTapL);
        earlyTapL.connect(earlyGainL);
        earlyGainL.connect(this.pianoReverbReturn);
      }
    } catch (_) {}

    // Native ConvolverNode mit synchron berechneter, kurzer & warmer IR
    if (typeof rawCtx.createConvolver === "function") {
      try {
        this.pianoReverb = rawCtx.createConvolver();
        this.pianoReverb.normalize = false;
        this.pianoReverb.buffer = buildNativeReverbIR(
          rawCtx,
          this.liteReverb ? 1.15 : 1.65,
          ROOM_DAMP_HZ[this.roomCharacter]
        );
        this.pianoReverbDamp.connect(this.pianoReverb);
        this.pianoReverb.connect(this.pianoReverbReturn);
      } catch (_) {}
    }

    // 3. Die 6 Instrumenten-Stems + schlanke native Fallback-Synths
    const levels = initialMixer || {
      piano: 0.90,
      guitar: 0.00,
      strings: 0.00,
      brass: 0.00,
      voice: 0.00,
      bass: 0.00
    };
    Object.keys(SAMPLED_STEM_CONFIG).forEach(k => {
      const lv = Number(levels[k]);
      this.stemLevels[k] = Number.isFinite(lv) ? Math.max(0, Math.min(1, lv)) : 0;
    });

    const voiceHooks = {
      onVoiceStart: (v) => this.registerVoice(v),
      onVoiceEnd: (v) => this.unregisterVoice(v)
    };

    const wireStemBus = (stemKey) => {
      const gainNode = rawCtx.createGain();
      gainNode.gain.value = this.stemLevels[stemKey] * this.stemGainMultipliers[stemKey];
      gainNode.connect(this.stemMixCompGain);

      const stemMix = Number.isFinite(this.instrumentReverbMix?.[stemKey])
        ? Math.max(0, Math.min(1, this.instrumentReverbMix[stemKey]))
        : initPianoMix;
      const sendNode = rawCtx.createGain();
      sendNode.gain.value = stemMix;
      sendNode.connect(this.stemReverbBusGain);
      gainNode.connect(sendNode);

      this[`${stemKey}Gain`] = gainNode;
      this.stemReverbSends[stemKey] = sendNode;
      if (stemKey === "piano") this.pianoReverbSend = sendNode;
      return gainNode;
    };

    // 1. Klavier
    const pianoGain = wireStemBus("piano");
    this.pianoToneFilter = rawCtx.createBiquadFilter();
    this.pianoToneFilter.type = "lowpass";
    this.pianoToneFilter.frequency.value = initPianoProf.filterHz;
    this.pianoToneFilter.Q.value = 0.7;
    this.pianoToneFilter.connect(pianoGain);
    this.pianoFallbackSynth = new EarLabNativeSynth(rawCtx, this.pianoToneFilter, {
      oscType: "triangle", filterHz: 3200, attack: 0.006, decay: 1.2, sustain: 0.25, release: initPianoProf.releaseSec + 0.35, baseGain: 0.36, maxPolyphony: 12, ...voiceHooks
    });
    this.piano = this.pianoFallbackSynth;

    // 2. Gitarre
    const guitarGain = wireStemBus("guitar");
    this.guitarFallbackSynth = new EarLabNativeSynth(rawCtx, guitarGain, {
      oscType: "triangle", filterHz: 2600, attack: 0.008, decay: 0.85, sustain: 0.20, release: 0.75, baseGain: 0.34, maxPolyphony: 10, ...voiceHooks
    });
    this.guitar = this.guitarFallbackSynth;

    // 3. Streicher
    const stringsGain = wireStemBus("strings");
    this.stringsFallbackSynth = new EarLabNativeSynth(rawCtx, stringsGain, {
      oscType: "sawtooth", filterHz: 1850, attack: 0.20, decay: 0.35, sustain: 0.78, release: 0.85, baseGain: 0.22, detuneSpread: 5, maxPolyphony: 10, ...voiceHooks
    });
    this.strings = this.stringsFallbackSynth;

    // 4. Bläser
    const brassGain = wireStemBus("brass");
    this.brassFallbackSynth = new EarLabNativeSynth(rawCtx, brassGain, {
      oscType: "sawtooth", filterHz: 2100, attack: 0.055, decay: 0.25, sustain: 0.65, release: 0.55, baseGain: 0.24, maxPolyphony: 10, ...voiceHooks
    });
    this.brass = this.brassFallbackSynth;

    // 5. Stimme (Chor)
    const voiceGain = wireStemBus("voice");
    this.voiceFallbackSynth = new EarLabNativeSynth(rawCtx, voiceGain, {
      oscType: "triangle", filterHz: 1900, attack: 0.14, decay: 0.22, sustain: 0.80, release: 0.60, baseGain: 0.30, detuneSpread: 4, maxPolyphony: 10, ...voiceHooks
    });
    this.voice = this.voiceFallbackSynth;

    // 6. Bass
    const bassGain = wireStemBus("bass");
    this.bassFallbackSynth = new EarLabNativeSynth(rawCtx, bassGain, {
      oscType: "triangle", filterHz: 420, attack: 0.008, decay: 0.50, sustain: 0.45, release: 0.35, baseGain: 0.44, monophonic: true, maxPolyphony: 2, ...voiceHooks
    });
    this.bass = this.bassFallbackSynth;

    this.updateMultiStemCompensation(0);
    this.graphBuilt = true;
    this.isInitialized = true;
    return true;
  }

  async prepareAudioGraph(initialMaster = 0.85, initialMuted = false, initialMixer = null) {
    if (this.preparePromise) return this.preparePromise;

    const levels = initialMixer || {
      piano: 0.90,
      guitar: 0.00,
      strings: 0.00,
      brass: 0.00,
      voice: 0.00,
      bass: 0.00
    };

    try {
      this.buildAudioGraphSync(initialMaster, initialMuted, levels);
    } catch (err) {
      this.graphBuilt = false;
      this.isInitialized = false;
      throw err;
    }

    this.preparePromise = (async () => {
      try {
        await this.loadSampledPacks(levels);
        this.setPianoSoundProfile(this.roomCharacter, this.instrumentReverbMix, this.pianoTone);
        this.samplesLoaded = true;
        return true;
      } catch (err) {
        console.warn("Audio-Vorbereitung mit Synth-Fallback abgeschlossen:", err);
        return true;
      }
    })();

    return this.preparePromise;
  }

  /**
   * Startet Audiopuffer-Vorladen direkt beim App-Start ohne auf den ersten Klick zu warten.
   */
  preload(initialMaster = 0.85, initialMuted = false, initialMixer = null) {
    return this.prepareAudioGraph(initialMaster, initialMuted, initialMixer).catch(() => false);
  }

  async init(initialMaster = 0.85, initialMuted = false, initialMixer = null) {
    // 1. User-Geste & iOS-AudioSession synchron vor jedem await erfassen
    const rawCtx = this.unlockAudioSessionSync();

    // 2. Audio-Graph synchron aufbauen -> Fallback-Synths sind sofort spielbereit
    try {
      this.buildAudioGraphSync(initialMaster, initialMuted, initialMixer);
    } catch (err) {
      console.warn("Audio-Graph konnte nicht aufgebaut werden:", err);
      return false;
    }

    // 3. Sample-Packs im Hintergrund starten (idempotent)
    if (!this.preparePromise) {
      this.prepareAudioGraph(initialMaster, initialMuted, initialMixer).catch(() => {});
    }

    // 4. Context-Resume mit kurzem Timeout abwarten
    if (rawCtx && rawCtx.state !== "running" && typeof rawCtx.resume === "function") {
      await Promise.race([
        Promise.resolve(rawCtx.resume()).catch(() => {}),
        new Promise(resolve => setTimeout(resolve, 260))
      ]);
    }

    // 5. Welle 1 (Klavier, Perkussion, Stimme & aktive Stems) kurz abwarten
    if (!this.wave1SamplesReady && this.wave1SamplesPromise) {
      await Promise.race([
        this.wave1SamplesPromise.catch(() => {}),
        new Promise(resolve => setTimeout(resolve, 1600))
      ]);
    }

    this.setMasterVolume(initialMaster, initialMuted);
    if (initialMixer) this.setMixerGains(initialMixer);
    this.isInitialized = true;
    return true;
  }

  base64ToArrayBuffer(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return bytes.buffer;
  }

  decodeAudioBufferCompat(arrayBuffer, timeoutMs = 5000) {
    const rawCtx = this.getRawAudioContext();
    if (!rawCtx || typeof rawCtx.decodeAudioData !== "function") {
      return Promise.reject(new Error("WebAudio decodeAudioData unavailable"));
    }
    return new Promise((resolve, reject) => {
      let settled = false;
      const timerId = setTimeout(() => {
        if (!settled) {
          settled = true;
          reject(new Error("WebAudio decodeAudioData timeout"));
        }
      }, timeoutMs);
      const onOk = (buf) => {
        if (!settled) {
          settled = true;
          clearTimeout(timerId);
          resolve(buf);
        }
      };
      const onErr = (err) => {
        if (!settled) {
          settled = true;
          clearTimeout(timerId);
          reject(err);
        }
      };
      try {
        const maybePromise = rawCtx.decodeAudioData(arrayBuffer, onOk, onErr);
        if (maybePromise && typeof maybePromise.then === "function") {
          maybePromise.then(onOk, onErr);
        }
      } catch (err) {
        onErr(err);
      }
    });
  }

  /**
   * Ermittelt ggf. browserseitig belassene AAC/MP4-Encoder-Vorlaufstille (> 3 ms)
   * als reinen Start-Offset (Zero-Copy, keine doppelte AudioBuffer-Allokation im RAM!).
   */
  findLeadingSilenceOffsetSec(audioBuffer, thresholdDb = -62, prePadMs = 1.0) {
    if (!audioBuffer || !audioBuffer.sampleRate || !audioBuffer.length) return 0;
    const sr = audioBuffer.sampleRate;
    const len = audioBuffer.length;
    const chCount = audioBuffer.numberOfChannels;
    const thresh = Math.pow(10, thresholdDb / 20);
    const scanLimit = Math.min(len, Math.floor(sr * 0.25));
    let firstActive = len;

    for (let c = 0; c < chCount; c++) {
      const data = audioBuffer.getChannelData(c);
      for (let i = 0; i < scanLimit; i++) {
        if (Math.abs(data[i]) >= thresh) {
          if (i < firstActive) firstActive = i;
          break;
        }
      }
    }

    const preSamples = Math.floor((prePadMs / 1000) * sr);
    const trimStart = firstActive - preSamples;
    if (firstActive >= len || trimStart <= Math.floor(sr * 0.003)) {
      return 0;
    }
    return Math.min(audioBuffer.duration - 0.05, trimStart / sr);
  }

  normalizeSamplerNoteKey(noteName) {
    const flatToSharp = { Db: "C#", Eb: "D#", Gb: "F#", Ab: "G#", Bb: "A#" };
    return String(noteName).replace(/^([A-G]b)(\d)$/, (_, pc, oct) => `${flatToSharp[pc] || pc}${oct}`);
  }

  yieldToMainThread(ms = 6) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Wartet für Welle-2-Hintergrund-Decoding kurz ab, falls gerade aktiv Töne laufen,
   * damit Base64-Parsing und MediaCodec niemals laufendes Audio ins Stottern bringen.
   */
  async waitForPlaybackBreath(maxWaitMs = 1200) {
    const started = Date.now();
    while (this.globalVoices.length > 0 && Date.now() - started < maxWaitMs) {
      await this.yieldToMainThread(90);
    }
  }

  /**
   * Gibt die Base64-Quelltexte eines erfolgreich decodierten Packs frei. Nach dem Decodieren liegen die
   * Töne als AudioBuffer vor; die Strings (zusammen ~13 MB, im JS-Heap doppelt so viel) braucht niemand mehr.
   * Jeder Pack wird pro Seitenaufruf nur einmal decodiert (sampledStems / store.samples verhindern Wiederholungen).
   */
  releasePackSourceStrings(pack) {
    if (pack && pack.notes && typeof pack.notes === "object") {
      pack.notes = {};
      pack.notesReleased = true;
    }
  }

  async decodeSamplePackBuffers(pack, normalizeNoteKeys = true, isBackgroundWave = false) {
    const rawCtx = this.getRawAudioContext();
    if (!pack || !pack.notes || !rawCtx || typeof rawCtx.createBufferSource !== "function") return null;

    const entries = Object.entries(pack.notes);
    if (entries.length === 0) return null;

    // Begrenzte Parallelität schützt Android-MediaCodec- & iOS-AAC-Decoder-Pools vor Überlastung
    const isConstrained = this.liteReverb;
    const concurrency = isBackgroundWave ? 1 : (isConstrained ? 2 : 3);
    const yieldMs = isBackgroundWave ? 14 : (isConstrained ? 8 : 2);
    const bufferMap = {};
    let cursor = 0;
    let failedCount = 0;

    const worker = async () => {
      while (cursor < entries.length) {
        if (isBackgroundWave && this.globalVoices.length > 0) {
          await this.waitForPlaybackBreath(1000);
        }
        const idx = cursor++;
        if (idx >= entries.length) break;
        const [key, b64] = entries[idx];
        try {
          const arrBuf = this.base64ToArrayBuffer(b64);
          const decoded = await this.decodeAudioBufferCompat(arrBuf);
          if (decoded) {
            const trimOffsetSec = this.findLeadingSilenceOffsetSec(decoded);
            const outKey = normalizeNoteKeys ? this.normalizeSamplerNoteKey(key) : key;
            bufferMap[outKey] = { buffer: decoded, trimOffsetSec };
          } else {
            failedCount++;
          }
        } catch (err) {
          failedCount++;
          console.warn(`Sample "${key}" konnte nicht decodiert werden und wird übersprungen:`, err);
        }
        if (yieldMs > 0) await this.yieldToMainThread(yieldMs);
      }
    };

    const workers = [];
    const workerCount = Math.min(concurrency, entries.length);
    for (let i = 0; i < workerCount; i++) {
      workers.push(worker());
    }
    await Promise.all(workers);

    if (Object.keys(bufferMap).length === 0) {
      if (failedCount > 0) {
        console.warn("Sample-Pack konnte nicht decodiert werden (0 gültige Samples).");
      }
      return null;
    }

    return { bufferMap, rawCtx };
  }

  async initSampledInstrument(pack, targetNode, samplerOpts = {}, isBackgroundWave = false) {
    const decoded = await this.decodeSamplePackBuffers(pack, true, isBackgroundWave);
    if (!decoded) return null;

    const sampler = new EarLabSampledInstrument(decoded.bufferMap, targetNode, {
      rawCtx: decoded.rawCtx,
      attackSec: samplerOpts.attackSec ?? 0.004,
      legatoAttackSec: samplerOpts.legatoAttackSec,
      legatoStartSkipSec: samplerOpts.legatoStartSkipSec,
      releaseSec: samplerOpts.releaseSec ?? 0.60,
      legatoOverlapSec: samplerOpts.legatoOverlapSec,
      chordCrossfadeSec: samplerOpts.chordCrossfadeSec,
      melodyCrossfadeSec: samplerOpts.melodyCrossfadeSec,
      chordSpreadMs: samplerOpts.chordSpreadMs,
      noteJitterMs: samplerOpts.noteJitterMs,
      chordRollMode: samplerOpts.chordRollMode,
      maxPolyphony: samplerOpts.maxPolyphony ?? 16,
      getSoundProfile: samplerOpts.getSoundProfile,
      velocityLayerStore: samplerOpts.velocityLayerStore || null,
      sampleRootOffset: samplerOpts.sampleRootOffset,
      onVoiceStart: (v) => this.registerVoice(v),
      onVoiceEnd: (v) => this.unregisterVoice(v)
    });

    return { sampler, bufferMap: decoded.bufferMap, rawCtx: decoded.rawCtx };
  }

  getActivePianoProfile() {
    return PIANO_TONE_PROFILES[this.pianoTone];
  }

  loadSingleSampledStem(stemKey, cfg, packs, levelMap, isBackgroundWave = false) {
    if (!packs?.[stemKey]) return Promise.resolve();
    if (this.sampledStems[stemKey]) return Promise.resolve();
    if (this.stemLoadingPromises[stemKey]) return this.stemLoadingPromises[stemKey];

    const gainNode = this[`${stemKey}Gain`];
    const rawCtx = this.getRawAudioContext();
    if (!gainNode || !rawCtx) return Promise.resolve();

    const isPiano = stemKey === "piano";
    const stemTargetNode = (isPiano && this.pianoToneFilter) ? this.pianoToneFilter : gainNode;
    const pianoProfGetter = isPiano ? () => this.getActivePianoProfile() : null;
    const velocityLayerStore = this.createVelocityLayerStore(stemKey, packs[stemKey]);

    const promise = (async () => {
      try {
        const decoded = await this.initSampledInstrument(packs[stemKey], stemTargetNode, {
          attackSec: cfg.attackSec,
          legatoAttackSec: cfg.legatoAttackSec,
          legatoStartSkipSec: cfg.legatoStartSkipSec,
          releaseSec: cfg.releaseSec,
          legatoOverlapSec: cfg.legatoOverlapSec,
          chordCrossfadeSec: cfg.chordCrossfadeSec,
          melodyCrossfadeSec: cfg.melodyCrossfadeSec,
          chordSpreadMs: cfg.chordSpreadMs,
          noteJitterMs: cfg.noteJitterMs,
          chordRollMode: cfg.chordRollMode,
          sampleRootOffset: cfg.sampleRootOffset,
          maxPolyphony: cfg.maxPolyphony,
          getSoundProfile: pianoProfGetter,
          velocityLayerStore
        }, isBackgroundWave);
        if (!decoded) return;
        // Hauptlayer liegt jetzt als AudioBuffer vor (Velocity-Layer bleiben bis zu ihrem eigenen Bedarf)
        this.releasePackSourceStrings(packs[stemKey]);

        // Evtl. noch klingende Fallback-Synth-Stimmen weich verabschieden
        this[`${stemKey}FallbackSynth`]?.releaseAll?.();

        this[stemKey] = decoded.sampler;
        this.sampledStems[stemKey] = true;
        this.stemGainMultipliers[stemKey] = cfg.sampledMult;

        const currentLevel = Number.isFinite(this.stemLevels[stemKey])
          ? this.stemLevels[stemKey]
          : (Number.isFinite(levelMap?.[stemKey]) ? levelMap[stemKey] : 0);
        smoothSetAudioParam(gainNode.gain, currentLevel * cfg.sampledMult * (this.stemTrims[stemKey] ?? 1), rawCtx, 0.04);
        this.updateMultiStemCompensation(0.04);

        // Separater Demo-Bus für Instrumentenkunde/Theorie-Beispiele (teilt dieselben AudioBuffer im RAM)
        const demoGain = rawCtx.createGain();
        demoGain.gain.value = cfg.demoGain;
        demoGain.connect(this.masterGain);

        const initDemoReverbMix = this.instrumentReverbMix?.[stemKey] ?? (isPiano ? this.pianoReverbMix : 0.22);
        if (this.pianoReverbDamp) {
          const demoSend = rawCtx.createGain();
          demoSend.gain.value = initDemoReverbMix;
          demoSend.connect(this.pianoReverbDamp);
          this.demoReverbSends[stemKey] = demoSend;
          demoGain.connect(demoSend);
        }

        let demoTarget = demoGain;
        if (isPiano) {
          this.demoPianoToneFilter = rawCtx.createBiquadFilter();
          this.demoPianoToneFilter.type = "lowpass";
          this.demoPianoToneFilter.frequency.value = this.getActivePianoProfile().filterHz;
          this.demoPianoToneFilter.Q.value = 0.7;
          this.demoPianoToneFilter.connect(demoGain);
          demoTarget = this.demoPianoToneFilter;
        }

        const demoSampler = new EarLabSampledInstrument(decoded.bufferMap, demoTarget, {
          rawCtx: decoded.rawCtx,
          attackSec: cfg.attackSec,
          legatoAttackSec: cfg.legatoAttackSec,
          legatoStartSkipSec: cfg.legatoStartSkipSec,
          releaseSec: cfg.releaseSec,
          legatoOverlapSec: cfg.legatoOverlapSec,
          chordCrossfadeSec: cfg.chordCrossfadeSec,
          melodyCrossfadeSec: cfg.melodyCrossfadeSec,
          chordSpreadMs: cfg.chordSpreadMs,
          noteJitterMs: cfg.noteJitterMs,
          chordRollMode: cfg.chordRollMode,
          sampleRootOffset: cfg.sampleRootOffset,
          maxPolyphony: cfg.maxPolyphony,
          getSoundProfile: pianoProfGetter,
          velocityLayerStore,
          onVoiceStart: (v) => this.registerVoice(v),
          onVoiceEnd: (v) => this.unregisterVoice(v)
        });
        this.demoGains[cfg.demoStyle] = demoGain;
        this.demoSamplers[cfg.demoStyle] = demoSampler;

        if (isPiano) {
          this.pianoUsingSampler = true;
          this.pianoGainMultiplier = cfg.sampledMult;
          this.demoPianoGain = demoGain;
          this.demoPiano = demoSampler;
          this.demoPianoBufferMap = decoded.bufferMap;
          this.demoPianoVelocityLayerStore = velocityLayerStore;
        }
      } catch (stemErr) {
        console.warn(`Sample-Pack "${stemKey}" konnte nicht decodiert werden, nutze Synth-Fallback:`, stemErr);
        const fallback = this[`${stemKey}FallbackSynth`];
        if (fallback) this[stemKey] = fallback;
        this.sampledStems[stemKey] = false;
        this.stemGainMultipliers[stemKey] = cfg.fallbackMult;
        if (stemKey === "piano") {
          this.pianoUsingSampler = false;
          this.pianoGainMultiplier = cfg.fallbackMult;
        }
      } finally {
        delete this.stemLoadingPromises[stemKey];
      }
    })();

    this.stemLoadingPromises[stemKey] = promise;
    return promise;
  }

  /**
   * Velocity-Layer eines Sample-Packs (pack.velocityLayers = { p: { maxDynamic, notes }, f: { minDynamic, notes } }).
   * Die Layer werden erst beim ersten Bedarf schonend decodiert (spart RAM, solange keine Übung Dynamik vorgibt);
   * bis dahin liefert pick() null und der Sampler spielt den Hauptlayer.
   */
  createVelocityLayerStore(stemKey, pack) {
    const defs = pack?.velocityLayers;
    if (!defs || typeof defs !== "object") return null;
    const engine = this;
    const store = {
      samples: {},
      loading: {},
      pick(dynamic) {
        const name = Object.keys(defs).find(key => {
          const def = defs[key] || {};
          if (Number.isFinite(def.maxDynamic) && dynamic <= def.maxDynamic) return true;
          if (Number.isFinite(def.minDynamic) && dynamic >= def.minDynamic) return true;
          return false;
        });
        if (!name) return null;
        if (store.samples[name]) return store.samples[name];
        if (!store.loading[name]) {
          store.loading[name] = engine.decodeSamplePackBuffers({ notes: defs[name].notes || {} }, true, true)
            .then(decoded => {
              const list = decoded ? EarLabSampledInstrument.buildSampleList(decoded.bufferMap) : [];
              if (list.length > 0) {
                store.samples[name] = list;
                engine.releasePackSourceStrings(defs[name]);
              } else {
                delete store.loading[name];
              }
            })
            .catch(err => {
              delete store.loading[name];
              console.warn(`Velocity-Layer "${stemKey}/${name}" konnte nicht decodiert werden:`, err);
            });
        }
        return null;
      }
    };
    return store;
  }

  /**
   * Lädt die Samples eines Instruments vorab, z. B. beim Öffnen einer Ansicht, die es sicher braucht.
   */
  prefetchStem(stemKey) {
    if (!this.graphBuilt) return;
    this.prioritizeStemDecode(stemKey);
  }

  prioritizeStemDecode(stemKey) {
    if (!stemKey || this.sampledStems[stemKey] || this.stemLoadingPromises[stemKey]) return;
    const packs = typeof window !== "undefined" ? window.EARLAB_SAMPLE_PACKS : null;
    const cfg = SAMPLED_STEM_CONFIG[stemKey];
    if (!cfg) return;
    if (!packs?.[stemKey]) {
      // Bundle erst bei Bedarf nachladen und nach dem Eintreffen einmal erneut versuchen
      if (isSamplePackBundlePending(stemKey) || hasSamplePackBundlePlaceholder(stemKey)) {
        waitForSamplePackBundle(stemKey).then(ok => { if (ok) this.prioritizeStemDecode(stemKey); });
      }
      return;
    }
    this.loadSingleSampledStem(stemKey, cfg, packs, this.stemLevels, false).catch(() => {});
  }

  async loadSampledPacks(initialLevels = {}) {
    const levelMap = typeof initialLevels === "number"
      ? { piano: initialLevels }
      : (initialLevels || {});
    try {
      const packs = typeof window !== "undefined" ? window.EARLAB_SAMPLE_PACKS : null;
      if (!packs) {
        this.wave1SamplesReady = true;
        return;
      }

      const allEntries = Object.entries(SAMPLED_STEM_CONFIG);
      const prioritySet = new Set(["piano"]);
      allEntries.forEach(([stemKey]) => {
        if ((levelMap[stemKey] || 0) > 0.005) prioritySet.add(stemKey);
      });

      const loadPercussionPack = async () => {
        await waitForSamplePackBundle("percussion");
        if (!packs.percussion || this.percUsingSamples) return;
        try {
          const decodedPerc = await this.decodeSamplePackBuffers(packs.percussion, false, false);
          if (decodedPerc && Object.keys(decodedPerc.bufferMap).length > 0) {
            this.percSampleRawCtx = decodedPerc.rawCtx;
            this.percSampleGain = decodedPerc.rawCtx.createGain();
            this.percSampleGain.gain.value = 1.0;
            this.percSampleGain.connect(this.masterGain);
            this.percSamples = decodedPerc.bufferMap;
            this.percUsingSamples = true;
            this.releasePackSourceStrings(packs.percussion);
          }
        } catch (percErr) {
          console.warn("Percussion-Sample-Pack konnte nicht decodiert werden, nutze Synth-Fallback:", percErr);
          this.percSamples = {};
          this.percUsingSamples = false;
        }
      };

      const priorityEntries = allEntries.filter(([stemKey]) => prioritySet.has(stemKey));
      const wave2Entries = allEntries.filter(([stemKey]) => !prioritySet.has(stemKey));

      // Welle 1 (Klavier, Perkussion & aktuell aktive Mixer-Stems): Netz-Abrufe für diese Packs jetzt
      // starten, aber seriell pro Pack decodieren, damit Android- & iOS-Hardware-Decoder stabil bleiben.
      const runWave1 = async () => {
        const wave1Keys = ["piano", "percussion"];
        for (const [stemKey] of priorityEntries) {
          if (!wave1Keys.includes(stemKey)) wave1Keys.push(stemKey);
        }
        startSamplePackBundleLoading(wave1Keys);

        const pianoEntry = priorityEntries.find(([k]) => k === "piano");
        if (pianoEntry) {
          await waitForSamplePackBundle("piano");
          await this.loadSingleSampledStem(pianoEntry[0], pianoEntry[1], packs, levelMap, false);
        }
        await loadPercussionPack();
        for (const [stemKey, cfg] of priorityEntries) {
          if (stemKey === "piano") continue;
          await waitForSamplePackBundle(stemKey);
          await this.loadSingleSampledStem(stemKey, cfg, packs, levelMap, false);
        }
        this.wave1SamplesReady = true;
      };

      this.wave1SamplesPromise = runWave1().catch(() => {
        this.wave1SamplesReady = true;
      });
      await this.wave1SamplesPromise;

      // Welle 2 (inaktive Orchester-/Band-Stems) erst nach dem vollständigen Seitenstart extrem schonend
      // nacheinander laden & decodieren (pausiert während Wiedergabe). Auf iOS, Geräten mit wenig RAM
      // oder aktivem Datensparmodus entfällt sie komplett: dort laden Stems nur noch on-demand.
      if (shouldDeferInactiveStemDecode()) return;
      if (wave2Entries.length > 0) {
        await waitForSampleWave2Idle();
      }
      for (const [stemKey, cfg] of wave2Entries) {
        if (this.sampledStems[stemKey]) continue;
        await waitForSamplePackBundle(stemKey);
        await this.waitForPlaybackBreath(1400);
        await this.loadSingleSampledStem(stemKey, cfg, packs, levelMap, true);
      }
    } catch (err) {
      this.wave1SamplesReady = true;
      console.warn("Sample-Packs konnten nicht geladen werden, nutze Synth-Fallback:", err);
    }
  }

  setMasterVolume(val, isMuted) {
    this.masterLevel = Number.isFinite(Number(val)) ? Math.max(0, Math.min(1, Number(val))) : this.masterLevel;
    this.masterMuted = Boolean(isMuted);
    if ((!this.isInitialized && !this.graphBuilt) || !this.masterGain) return;
    const target = this.masterMuted ? 0 : this.masterLevel * 0.48;
    smoothSetAudioParam(this.masterGain.gain, target, this.rawCtx, 0.04);
  }

  setInstrumentReverb(instrumentKey = "piano", reverbMix = null) {
    const validKeys = Object.keys(SAMPLED_STEM_CONFIG);
    const key = validKeys.includes(instrumentKey) ? instrumentKey : "piano";
    const charProf = STEM_REVERB_BY_CHAR[this.roomCharacter] || STEM_REVERB_BY_CHAR.natural;
    const rawNum = Number(reverbMix);
    const mix = Number.isFinite(rawNum)
      ? Math.max(0, Math.min(1, rawNum))
      : (charProf[key] ?? 0.24);
    this.instrumentReverbMix[key] = mix;
    if (key === "piano") this.pianoReverbMix = mix;

    if (!this.isInitialized && !this.graphBuilt) return;
    smoothSetAudioParam(this.stemReverbSends?.[key]?.gain, mix, this.rawCtx, 0.05);
    smoothSetAudioParam(this.demoReverbSends?.[key]?.gain, mix, this.rawCtx, 0.05);
    this.syncReverbReturnState();
  }

  setAllInstrumentReverbs(reverbMap = null) {
    const src = (reverbMap && typeof reverbMap === "object")
      ? reverbMap
      : (STEM_REVERB_BY_CHAR[this.roomCharacter] || STEM_REVERB_BY_CHAR.natural);
    Object.keys(SAMPLED_STEM_CONFIG).forEach(stemKey => {
      if (Object.prototype.hasOwnProperty.call(src, stemKey)) {
        this.setInstrumentReverb(stemKey, src[stemKey]);
      }
    });
  }

  setPianoSoundProfile(character = "natural", reverbMixOrMap = null, tone = this.pianoTone) {
    const charKey = Object.prototype.hasOwnProperty.call(ROOM_DAMP_HZ, character)
      ? character
      : "natural";
    this.pianoTone = Object.prototype.hasOwnProperty.call(PIANO_TONE_PROFILES, tone) ? tone : "focus";
    const prof = this.getActivePianoProfile();
    const presetMap = STEM_REVERB_BY_CHAR[charKey] || STEM_REVERB_BY_CHAR.natural;
    this.roomCharacter = charKey;

    if (reverbMixOrMap && typeof reverbMixOrMap === "object") {
      Object.keys(SAMPLED_STEM_CONFIG).forEach(stemKey => {
        const val = Number(reverbMixOrMap[stemKey]);
        this.instrumentReverbMix[stemKey] = Number.isFinite(val)
          ? Math.max(0, Math.min(1, val))
          : presetMap[stemKey];
      });
      this.pianoReverbMix = this.instrumentReverbMix.piano;
    } else if (reverbMixOrMap !== null && reverbMixOrMap !== undefined && Number.isFinite(Number(reverbMixOrMap))) {
      const pianoMix = Math.max(0, Math.min(1, Number(reverbMixOrMap)));
      this.instrumentReverbMix.piano = pianoMix;
      this.pianoReverbMix = pianoMix;
    } else {
      Object.keys(SAMPLED_STEM_CONFIG).forEach(stemKey => {
        this.instrumentReverbMix[stemKey] = presetMap[stemKey];
      });
      this.pianoReverbMix = this.instrumentReverbMix.piano;
    }

    if (!this.isInitialized && !this.graphBuilt) return;
    this.setAllInstrumentReverbs(this.instrumentReverbMix);
    smoothSetAudioParam(this.pianoToneFilter?.frequency, prof.filterHz, this.rawCtx, 0.04);
    smoothSetAudioParam(this.demoPianoToneFilter?.frequency, prof.filterHz, this.rawCtx, 0.04);
    smoothSetAudioParam(this.pianoReverbDamp?.frequency, ROOM_DAMP_HZ[charKey], this.rawCtx, 0.04);
    if (this.pianoFallbackSynth) {
      this.pianoFallbackSynth.release = prof.releaseSec + 0.35;
    }
  }

  setDroneIntervalMix(padLevel = 0.60, toneLevel = 1.00) {
    const padNum = Number(padLevel);
    const toneNum = Number(toneLevel);
    if (Number.isFinite(padNum)) this.dronePadGainScale = Math.max(0, Math.min(1, padNum));
    if (Number.isFinite(toneNum)) this.droneToneGainScale = Math.max(0, Math.min(1, toneNum));
  }

  /** trims: optionaler Lautheitsausgleich je Instrument, wenn sie einzeln spielen (js/instrument-mix.js) */
  setMixerGains(levels, trims = null) {
    if (!levels) return;
    this.stemTrims = trims || {};
    Object.keys(SAMPLED_STEM_CONFIG).forEach(stemKey => {
      const rawLevel = levels[stemKey];
      const level = Number.isFinite(rawLevel) ? Math.max(0, Math.min(1, rawLevel)) : (stemKey === "voice" ? 0 : undefined);
      if (Number.isFinite(level)) {
        this.stemLevels[stemKey] = level;
        const gainNode = this[`${stemKey}Gain`];
        if ((this.isInitialized || this.graphBuilt) && gainNode?.gain) {
          smoothSetAudioParam(gainNode.gain, level * this.stemGainMultipliers[stemKey] * (this.stemTrims[stemKey] ?? 1), this.rawCtx, 0.04);
        }
        // Wird ein noch nicht fertig geladener Stem aufgedreht, sofort bevorzugt decodieren
        if (level > 0.005 && this.graphBuilt && !this.sampledStems[stemKey]) {
          this.prioritizeStemDecode(stemKey);
        }
      }
    });
    if (this.isInitialized || this.graphBuilt) {
      this.updateMultiStemCompensation(0.045);
    }
  }

  stopNoiseEntryNow(entry) {
    if (!entry || entry.stopped) return;
    entry.stopped = true;
    if (entry.autoStopTimer) {
      clearTimeout(entry.autoStopTimer);
      entry.autoStopTimer = null;
    }
    try {
      smoothSetAudioParam(entry.fadeGain?.gain, 0, this.rawCtx, 0.025);
      setTimeout(() => {
        try { entry.src?.stop?.(); } catch (_) {}
        [entry.src, entry.hpFilter, entry.lpFilter, entry.eqFilter, entry.fadeGain].forEach(n => {
          try { n?.disconnect?.(); } catch (_) {}
        });
      }, 90);
    } catch (_) {}
  }

  stopBreathEntryNow(entry) {
    const v = entry?.breathVoice;
    if (!v || v.stopped) return;
    v.stopped = true;
    if (v.cleanupTimer) {
      clearTimeout(v.cleanupTimer);
      v.cleanupTimer = null;
    }
    try {
      smoothSetAudioParam(v.envGain?.gain, 0, v.rawCtx, 0.035);
      setTimeout(() => {
        v.stopNodes.forEach(osc => { safeStopAudioNode(osc); });
        v.cleanupNodes.forEach(node => { safeDisconnectAudioNode(node); });
      }, 95);
    } catch (_) {}
  }

  stopPlayback() {
    this.playbackId++;
    this.activeTimers.forEach(timer => clearTimeout(timer));
    this.activeTimers = [];
    this.cancelPendingPercussion("playback", this.rawCtx?.currentTime);

    if (this.activeNoiseSession?.autoStopTimer) {
      clearTimeout(this.activeNoiseSession.autoStopTimer);
    }
    this.activeNoiseSession = null;
    if (this.activeStudioMixSession) {
      this.stopStudioMixSession(this.activeStudioMixSession);
    }

    this.activeDemoNodes.forEach(entry => {
      try {
        if (entry.studioMixSession) {
          this.stopStudioMixSession(entry);
          return;
        }
        if (entry.soundstageBus) {
          this.stopSoundstageBusEntry(entry);
          return;
        }
        if (entry.noise) {
          this.stopNoiseEntryNow(entry);
          return;
        }
        if (entry.breathVoice) {
          this.stopBreathEntryNow(entry);
          return;
        }
        if (entry.customDemo) {
          entry.stop?.();
          return;
        }
        if (entry.demoSampler) {
          entry.demoSampler.releaseAll?.();
          if (entry.stopChain) entry.stopChain();
          return;
        }
        if (entry.nativeSynth) {
          // Knacksfrei ausblenden statt hartem .dispose()!
          entry.nativeSynth.releaseAll();
          setTimeout(() => {
            try { entry.gain?.disconnect?.(); } catch (_) {}
            try { entry.filter?.disconnect?.(); } catch (_) {}
          }, 120);
          return;
        }
      } catch (_) {}
    });
    this.activeDemoNodes = [];
    this.syncReverbReturnState();

    if (!this.isInitialized) return;
    [this.piano, this.guitar, this.strings, this.brass, this.voice, this.bass].forEach(inst => {
      if (!inst) return;
      if (typeof inst.releaseAll === "function") inst.releaseAll();
      else inst.triggerRelease?.();
    });
    Object.values(this.demoSamplers).forEach(sampler => sampler?.releaseAll?.());
    // Das lokale Polyphonie-Limit kann vorgeplante Stimmen bereits aus activeVoices
    // entfernt haben. Global bleiben sie bis onended erreichbar.
    this.globalVoices.forEach(voice => voice.retire?.(0.038));
  }

  /**
   * Stellt einen trockenen Schutz-Bus mit -14 dBFS Limiter vor dem Master-Gain bereit,
   * damit Reintöne und Rosa Rauschen die Ohren nicht überlasten.
   */
  ensureProductionBus() {
    if (!this.isInitialized || !this.masterGain || !this.rawCtx) return null;
    if (!this.prodSafetyLimiter) {
      const comp = this.rawCtx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.knee.value = 3;
      comp.ratio.value = 18;
      comp.attack.value = 0.002;
      comp.release.value = 0.14;
      comp.connect(this.masterGain);
      this.prodSafetyLimiter = comp;
    }
    return this.prodSafetyLimiter;
  }

  /**
   * Lautheits-Ausgleichskurve (angelehnt an Kurven gleicher Lautheit),
   * um empfindliche Ohrresonanzen bei 2–4 kHz abzusenken und Bässe ausgewogen zu halten.
   */
  getSafeSineGain(freqHz) {
    const f = Math.max(40, Math.min(16000, Number(freqHz) || 1000));
    const table = [
      [63, 0.21],
      [125, 0.17],
      [250, 0.14],
      [500, 0.115],
      [1000, 0.095],
      [2000, 0.068],
      [4000, 0.062],
      [8000, 0.082],
      [12000, 0.095]
    ];
    if (f <= table[0][0]) return table[0][1];
    if (f >= table[table.length - 1][0]) return table[table.length - 1][1];
    const logF = Math.log2(f);
    for (let i = 0; i < table.length - 1; i++) {
      const [f0, g0] = table[i];
      const [f1, g1] = table[i + 1];
      if (f >= f0 && f <= f1) {
        const t = (logF - Math.log2(f0)) / (Math.log2(f1) - Math.log2(f0));
        return Math.max(0.04, Math.min(0.24, g0 + t * (g1 - g0)));
      }
    }
    return 0.095;
  }

  /**
   * Spielt einen gehörschonenden Reinton (Sinus) mit weichem Ein-/Ausblenden
   * über den trockenen Produktions-Schutzbus ab.
   */
  playProductionTone(freqHz, durationSec = 1.35) {
    if (!this.isInitialized || !this.masterGain || !this.rawCtx) return;
    const dest = this.ensureProductionBus() || this.masterGain;
    const dur = Math.max(0.25, Math.min(4.0, Number(durationSec) || 1.35));
    const safeGain = this.getSafeSineGain(freqHz);

    const tempGain = this.rawCtx.createGain();
    tempGain.gain.value = safeGain;
    tempGain.connect(dest);

    const tempSynth = new EarLabNativeSynth(this.rawCtx, tempGain, {
      oscType: "sine",
      attack: 0.045,
      decay: 0.10,
      sustain: 0.85,
      release: 0.24,
      baseGain: 1.0,
      onVoiceStart: (v) => this.registerVoice(v),
      onVoiceEnd: (v) => this.unregisterVoice(v)
    });

    const entry = { nativeSynth: tempSynth, gain: tempGain };
    this.activeDemoNodes.push(entry);
    tempSynth.triggerAttackRelease([Number(freqHz) || 1000], dur, this.getAudioTime() + this.getScheduleLookaheadSec(), 1.0);

    setTimeout(() => {
      safeDisconnectAudioNode(tempGain);
      this.activeDemoNodes = this.activeDemoNodes.filter(item => item !== entry);
    }, (dur + 0.65) * 1000);
  }

  getProductionGainDb(value) {
    const db = Number(value ?? 9);
    return Number.isFinite(db) ? Math.max(-12, Math.min(11, db)) : 9;
  }

  /**
   * Baut die bandbegrenzte Rosa-Rauschen-Signalkette mit parametrischer Peaking-EQ-Stufe auf.
   */
  createNoiseChain(dest, freqHz, qVal, initialGainDb) {
    const rawCtx = this.rawCtx;
    if (!this.pinkNoiseBuffer) {
      this.pinkNoiseBuffer = buildLoopedPinkNoiseBuffer(rawCtx, 4.0);
    }
    const fadeGain = rawCtx.createGain();
    fadeGain.gain.value = 0;
    fadeGain.connect(dest);

    const eqFilter = rawCtx.createBiquadFilter();
    eqFilter.type = "peaking";
    eqFilter.frequency.value = freqHz;
    eqFilter.Q.value = qVal;
    eqFilter.gain.value = initialGainDb;
    eqFilter.connect(fadeGain);

    const lpFilter = rawCtx.createBiquadFilter();
    lpFilter.type = "lowpass";
    lpFilter.frequency.value = 15000;
    lpFilter.connect(eqFilter);

    const hpFilter = rawCtx.createBiquadFilter();
    hpFilter.type = "highpass";
    hpFilter.frequency.value = 28;
    hpFilter.connect(lpFilter);

    const src = rawCtx.createBufferSource();
    src.buffer = this.pinkNoiseBuffer;
    src.loop = true;
    src.connect(hpFilter);

    return { noise: true, src, hpFilter, lpFilter, eqFilter, fadeGain, stopped: false };
  }

  /**
   * Startet dauerhaftes Rosa Rauschen (Pink Noise) mit aktiver EQ-Anhebung bis zum Treffer oder Stopp.
   */
  startProductionNoiseContinuous(options = {}) {
    if (!this.isInitialized || !this.masterGain || !this.rawCtx) return false;
    const dest = this.ensureProductionBus() || this.masterGain;

    if (this.activeNoiseSession) {
      const prev = this.activeNoiseSession;
      this.activeNoiseSession = null;
      this.activeDemoNodes = this.activeDemoNodes.filter(item => item !== prev);
      this.stopNoiseEntryNow(prev);
    }

    const freqHz = Math.max(40, Math.min(14000, Number(options.freqHz) || 1000));
    const qVal = Math.max(0.7, Math.min(6.0, Number(options.q) || 2.0));
    const gainDb = this.getProductionGainDb(options.gainDb);
    const startBypassed = Boolean(options.startBypassed);
    const maxDurationSec = Math.max(5, Math.min(180, Number(options.maxDurationSec) || 120));

    const baseNoiseGain = 0.14;
    const makeup = Number.isFinite(options.makeupGain)
      ? Math.max(0.55, Math.min(1, options.makeupGain))
      : Math.max(0.66, Math.min(0.88, 1 - gainDb * 0.025));

    const chain = this.createNoiseChain(dest, freqHz, qVal, startBypassed ? 0 : gainDb);
    const session = {
      ...chain,
      baseNoiseGain,
      makeup,
      gainDb,
      bypassed: startBypassed,
      autoStopTimer: null,
      onAutoStop: typeof options.onAutoStop === "function" ? options.onAutoStop : null
    };

    this.activeDemoNodes.push(session);
    this.activeNoiseSession = session;

    const startAt = this.getAudioTime() + 0.02;
    const targetGain = startBypassed ? baseNoiseGain : (baseNoiseGain * makeup);
    session.fadeGain.gain.setValueAtTime(0.0001, startAt);
    session.fadeGain.gain.linearRampToValueAtTime(targetGain, startAt + 0.09);
    session.src.start(startAt);

    session.autoStopTimer = setTimeout(() => {
      if (this.activeNoiseSession !== session) return;
      const cb = session.onAutoStop;
      this.stopPlayback();
      cb?.();
    }, maxDurationSec * 1000);

    return true;
  }

  /**
   * Schaltet beim laufenden Dauer-Noise fließend zwischen EQ-Boost (false) und Flat/Bypass (true) um.
   */
  setProductionNoiseBypass(isBypassed = false) {
    const s = this.activeNoiseSession;
    if (!s || !this.rawCtx) return false;
    const bypass = Boolean(isBypassed);
    s.bypassed = bypass;
    smoothSetAudioParam(s.eqFilter?.gain, bypass ? 0 : s.gainDb, this.rawCtx, 0.055);
    smoothSetAudioParam(s.fadeGain?.gain, bypass ? s.baseNoiseGain : (s.baseNoiseGain * s.makeup), this.rawCtx, 0.055);
    return true;
  }

  /**
   * Spielt Rosa Rauschen mit optionaler parametrischer Peaking-EQ-Anhebung (Flat → Boost / Boost-Only).
   */
  playProductionNoiseEQ(options = {}) {
    if (!this.isInitialized || !this.masterGain || !this.rawCtx) return;
    const dest = this.ensureProductionBus() || this.masterGain;

    const mode = options.mode || "ab-switch";
    const filterType = options.filterType || "peaking";
    const freqHz = Math.max(40, Math.min(14000, Number(options.freqHz) || 1000));
    const qVal = Math.max(0.5, Math.min(6.0, Number(options.q) || 2.0));
    const gainDb = this.getProductionGainDb(options.gainDb);
    const flatDur = Math.max(0.35, Math.min(2.5, Number(options.flatDurationSec) || 0.85));
    const boostDur = Math.max(0.45, Math.min(3.5, Number(options.boostDurationSec) || 1.65));
    const singleDur = Math.max(0.35, Math.min(3.5, Number(options.durationSec) || 1.35));
    const totalDur = mode === "ab-switch" ? (flatDur + boostDur) : singleDur;

    const baseNoiseGain = 0.155;
    const isCutFilter = filterType === "highpass" || filterType === "lowpass";
    const defaultMakeup = (isCutFilter || gainDb <= 0)
      ? 1.0
      : Math.max(0.68, Math.min(0.88, 1 - gainDb * 0.024));
    const makeup = Number.isFinite(options.makeupGain)
      ? Math.max(0.55, Math.min(1, options.makeupGain))
      : defaultMakeup;

    const entry = this.createNoiseChain(dest, freqHz, qVal, (!isCutFilter && mode === "boost-only") ? gainDb : 0);
    const { src, hpFilter, lpFilter, eqFilter, fadeGain } = entry;
    this.activeDemoNodes.push(entry);

    const startAt = this.getAudioTime() + 0.025;
    const fadeInSec = 0.085;
    const fadeOutSec = 0.13;
    const startGain = mode === "boost-only" ? (baseNoiseGain * makeup) : baseNoiseGain;

    if (filterType === "highpass" && mode === "boost-only") {
      hpFilter.frequency.setValueAtTime(freqHz, startAt);
    } else if (filterType === "lowpass" && mode === "boost-only") {
      lpFilter.frequency.setValueAtTime(freqHz, startAt);
    }

    fadeGain.gain.setValueAtTime(0.0001, startAt);
    fadeGain.gain.linearRampToValueAtTime(startGain, startAt + fadeInSec);

    if (mode === "ab-switch") {
      const switchAt = startAt + flatDur;
      if (filterType === "highpass") {
        hpFilter.frequency.setValueAtTime(28, switchAt);
        hpFilter.frequency.exponentialRampToValueAtTime(freqHz, switchAt + 0.075);
      } else if (filterType === "lowpass") {
        lpFilter.frequency.setValueAtTime(15000, switchAt);
        lpFilter.frequency.exponentialRampToValueAtTime(freqHz, switchAt + 0.075);
      } else {
        eqFilter.gain.setValueAtTime(0, switchAt);
        eqFilter.gain.linearRampToValueAtTime(gainDb, switchAt + 0.055);
      }
      fadeGain.gain.setValueAtTime(baseNoiseGain, switchAt);
      fadeGain.gain.linearRampToValueAtTime(baseNoiseGain * makeup, switchAt + 0.055);
    }

    const fadeOutAt = startAt + Math.max(fadeInSec + 0.05, totalDur - fadeOutSec);
    fadeGain.gain.setValueAtTime(mode === "flat-only" ? baseNoiseGain : (baseNoiseGain * makeup), fadeOutAt);
    fadeGain.gain.linearRampToValueAtTime(0, startAt + totalDur);

    src.start(startAt);
    src.stop(startAt + totalDur + 0.04);

    setTimeout(() => {
      if (!entry.stopped) {
        entry.stopped = true;
        [entry.src, entry.hpFilter, entry.lpFilter, entry.eqFilter, entry.fadeGain].forEach(n => {
          try { n?.disconnect?.(); } catch (_) {}
        });
      }
      this.activeDemoNodes = this.activeDemoNodes.filter(item => item !== entry);
    }, (totalDur + 0.45) * 1000);
  }

  /**
   * Hörvergleich: immer dieselben Flügelaufnahmen (mf), direkt über den Master.
   * Audiozeiten einschließlich Ausklang oder null, wenn der Dreiklang nicht spielbar ist.
   */
  playReferencePianoTriad(midis) {
    if (!this.isInitialized || !this.masterGain || !this.rawCtx || this.rawCtx.state === "closed"
        || !this.demoPianoBufferMap || !Array.isArray(midis) || midis.length !== 3
        || ![...midis].every(Number.isInteger) || new Set(midis).size !== 3) return null;

    // Die vorhandenen AudioBuffer teilen, aber keine Mixer-, Hall- oder Klangprofile übernehmen.
    const piano = new EarLabSampledInstrument(this.demoPianoBufferMap, this.masterGain, {
      rawCtx: this.rawCtx, attackSec: 0.0045, releaseSec: 0.42,
      onVoiceStart: voice => this.registerVoice(voice),
      onVoiceEnd: voice => this.unregisterVoice(voice)
    });
    // Das Klavier enthält jeden Ganzton ab C. Bei fehlender Aufnahme darf der
    // Sampler nicht unbemerkt auf einen anderen Nachbarton ausweichen.
    if (!midis.every(m => piano.findClosestSample(m)?.midi === m - m % 2)) return null;
    const at = this.getAudioTime() + this.getScheduleLookaheadSec();
    piano.triggerAttackRelease(midis, 1.2, at, 0.43, { humanize: false });
    const voices = piano.activeVoices;
    if (voices.length !== 3) {
      piano.stopAll?.();
      return null;
    }
    return { startAt: voices[0].startAt, endAt: Math.max(...voices.map(v => v.fadeOutEnd)) };
  }

  /**
   * Hörvergleich (Intervalle): immer dieselben Flügelaufnahmen (mf), nacheinander direkt über den Master.
   * Audiozeiten einschließlich Ausklang oder null, wenn das Intervall nicht spielbar ist.
   */
  playReferencePianoInterval(midis) {
    if (!this.isInitialized || !this.masterGain || !this.rawCtx || this.rawCtx.state === "closed"
        || !this.demoPianoBufferMap || !Array.isArray(midis) || midis.length !== 2
        || ![...midis].every(Number.isInteger) || midis[0] === midis[1]) return null;

    const piano = new EarLabSampledInstrument(this.demoPianoBufferMap, this.masterGain, {
      rawCtx: this.rawCtx, attackSec: 0.0045, releaseSec: 0.42,
      onVoiceStart: voice => this.registerVoice(voice),
      onVoiceEnd: voice => this.unregisterVoice(voice)
    });
    if (!midis.every(m => piano.findClosestSample(m)?.midi === m - m % 2)) return null;
    const at = this.getAudioTime() + this.getScheduleLookaheadSec();
    piano.triggerAttackRelease([midis[0]], 0.62, at, 0.43, { humanize: false });
    piano.triggerAttackRelease([midis[1]], 0.95, at + 0.65, 0.43, { humanize: false });
    const voices = piano.activeVoices;
    if (voices.length !== 2) {
      piano.stopAll?.();
      return null;
    }
    return { startAt: voices[0].startAt, endAt: Math.max(...voices.map(v => v.fadeOutEnd)) };
  }

  /**
   * Spielt exakte Frequenzen in Hz mit wählbarer Wellenform über den Master-Bus ab
   * (z. B. für Wellenform-, Schwebungs- und Stimmungs-Experimente im Wissensbereich).
   */
  playFrequencies(freqs, durationSec = 1.6, oscType = "sine", level = 0.28, atTime = null) {
    if (!this.isInitialized || !this.masterGain || !this.rawCtx || !freqs || freqs.length === 0) return;
    const dur = Math.max(0.25, durationSec);
    const wave = oscType || "sine";
    // Psychoakustische Lautheits-Angleichung (Fletcher-Munson): obertonreiche Sägezahn-/Rechteckwellen
    // besitzen im empfindlichen 1–5-kHz-Bereich ein Vielfaches der gefühlten Lautheit einer Sinuswelle.
    const waveLoudnessScale = wave === "sawtooth"
      ? 0.28
      : (wave === "square" ? 0.24 : (wave === "triangle" ? 0.88 : 1.0));
    const filterHz = (wave === "sawtooth" || wave === "square") ? 3200 : 0;
    const voiceLevel = (level * waveLoudnessScale) / Math.sqrt(freqs.length);

    const tempGain = this.rawCtx.createGain();
    tempGain.gain.value = voiceLevel;
    tempGain.connect(this.masterGain);

    const tempSynth = new EarLabNativeSynth(this.rawCtx, tempGain, {
      oscType: wave,
      filterHz,
      attack: 0.03,
      decay: 0.15,
      sustain: 0.80,
      release: 0.28,
      baseGain: 1.0,
      onVoiceStart: (v) => this.registerVoice(v),
      onVoiceEnd: (v) => this.unregisterVoice(v)
    });

    const entry = { nativeSynth: tempSynth, gain: tempGain };
    this.activeDemoNodes.push(entry);
    tempSynth.triggerAttackRelease(freqs, dur, atTime ?? (this.getAudioTime() + this.getScheduleLookaheadSec()), 1.0);

    setTimeout(() => {
      safeDisconnectAudioNode(tempGain);
      this.activeDemoNodes = this.activeDemoNodes.filter(item => item !== entry);
    }, (dur + 0.65) * 1000);
  }

  /**
   * Liefert eine gecachte PeriodicWave für ausdrucksstarke, realistische Instrumenten-Demos
   * ohne externe Samples (z. B. Flöte, Oboe, Klarinette, Fagott, Saxophon, Orgel, Harfe, Cembalo).
   */
  getDemoPeriodicWave(waveKey) {
    if (!this.rawCtx || typeof this.rawCtx.createPeriodicWave !== "function") return null;
    if (!this._demoWaves) this._demoWaves = new Map();
    if (this._demoWaves.has(waveKey)) return this._demoWaves.get(waveKey);

    // Sinus-Obertonspektren (imag[k] = Amplitude des k-ten Teiltons, k = 1 = Grundton)
    const HARMONICS = {
      flute:          [0, 1.00, 0.28, 0.08, 0.02],
      recorder:       [0, 1.00, 0.06, 0.24, 0.03, 0.06],
      oboe:           [0, 0.62, 0.92, 1.00, 0.78, 0.45, 0.26, 0.14, 0.07],
      clarinet:       [0, 1.00, 0.05, 0.74, 0.04, 0.44, 0.03, 0.22, 0.02, 0.10],
      bassoon:        [0, 0.72, 1.00, 0.88, 0.62, 0.40, 0.22, 0.12, 0.06],
      sax:            [0, 1.00, 0.82, 0.56, 0.42, 0.28, 0.18, 0.11, 0.06],
      pizzicato:      [0, 1.00, 0.58, 0.30, 0.16, 0.08, 0.04],
      cembalo:        [0, 0.55, 0.88, 0.95, 0.72, 0.64, 0.48, 0.36, 0.25, 0.18, 0.12],
      organ:          [0, 1.00, 0.68, 0.42, 0.52, 0.16, 0.28, 0.06, 0.22],
      hammond:        [0, 1.00, 0.78, 0.55, 0.62, 0.00, 0.30, 0.00, 0.18],
      accordion:      [0, 0.95, 0.74, 0.58, 0.42, 0.30, 0.20, 0.12, 0.07],
      harp:           [0, 1.00, 0.42, 0.18, 0.08, 0.04],
      banjo:          [0, 0.72, 0.96, 0.78, 0.58, 0.42, 0.30, 0.20, 0.12],
      ukulele:        [0, 1.00, 0.46, 0.22, 0.10, 0.05],
      oud:            [0, 1.00, 0.66, 0.46, 0.26, 0.15, 0.08],
      "trombone-gliss": [0, 1.00, 0.84, 0.66, 0.48, 0.34, 0.22, 0.13, 0.07]
    };
    const imagArr = HARMONICS[waveKey];
    if (!imagArr) return null;
    try {
      const real = new Float32Array(imagArr.length);
      const imag = new Float32Array(imagArr);
      const wave = this.rawCtx.createPeriodicWave(real, imag, { disableNormalization: false });
      this._demoWaves.set(waveKey, wave);
      return wave;
    } catch (_) {
      return null;
    }
  }

  /**
   * Baut eine temporäre Klangformungs-/Effektkette für gesampelte Instrumenten-Varianten
   * (z. B. Nylon vs. Stahl, Overdrive, Sordino, Straight-/Wah-Wah-Dämpfer, Trocken/Hall/Delay).
   */
  createSampledDemoChain(profile, baseAt, totalWindowSec, safeGainScale) {
    const rawCtx = this.rawCtx;
    const nodes = [];
    const input = rawCtx.createGain();
    input.gain.value = 1.0;
    nodes.push(input);
    let head = input;

    // Dieselbe Saite um eine halbe Schwingung versetzt dazu: Die ungeraden Teiltöne löschen sich aus, wie beim Berühren am 12. Bund
    if (Number.isFinite(profile.halfPeriodSec)) {
      const shift = rawCtx.createDelay(0.05);
      shift.delayTime.value = profile.halfPeriodSec;
      const sum = rawCtx.createGain();
      input.connect(sum);
      input.connect(shift);
      shift.connect(sum);
      head = sum;
      nodes.push(shift, sum);
    }

    if (Number.isFinite(profile.highpassHz) && profile.highpassHz > 20) {
      const hp = rawCtx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = profile.highpassHz;
      hp.Q.value = 0.7;
      head.connect(hp);
      head = hp;
      nodes.push(hp);
    }

    if (profile.peakHz) {
      const pk = rawCtx.createBiquadFilter();
      pk.type = "peaking";
      pk.frequency.value = profile.peakHz;
      pk.Q.value = profile.peakQ || 1.4;
      pk.gain.value = profile.peakDb || 0;
      head.connect(pk);
      head = pk;
      nodes.push(pk);
    }

    if (profile.wah) {
      const wah = rawCtx.createBiquadFilter();
      wah.type = "bandpass";
      wah.Q.value = 3.6;
      wah.frequency.setValueAtTime(680, baseAt);
      const span = Math.max(0.8, totalWindowSec);
      const cycles = Math.max(2, Math.round(span / 0.52));
      for (let i = 0; i < cycles; i++) {
        const t0 = baseAt + (i * span) / cycles;
        const tMid = t0 + (span / cycles) * 0.45;
        const tEnd = t0 + (span / cycles) * 0.95;
        wah.frequency.exponentialRampToValueAtTime(2150, tMid);
        wah.frequency.exponentialRampToValueAtTime(680, tEnd);
      }
      head.connect(wah);
      head = wah;
      nodes.push(wah);
    }

    if (profile.overdrive) {
      const pre = rawCtx.createGain();
      pre.gain.value = 2.6;
      const shaper = rawCtx.createWaveShaper();
      const curve = new Float32Array(2048);
      for (let i = 0; i < curve.length; i++) {
        const x = (i * 2) / (curve.length - 1) - 1;
        curve[i] = Math.tanh(x * 3.1) * 0.85;
      }
      shaper.curve = curve;
      shaper.oversample = "2x";
      head.connect(pre);
      pre.connect(shaper);
      head = shaper;
      nodes.push(pre, shaper);
    }

    if (Number.isFinite(profile.lowpassHz) && profile.lowpassHz > 120) {
      const lp = rawCtx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = profile.lowpassHz;
      lp.Q.value = profile.lowpassQ || 0.72;
      head.connect(lp);
      head = lp;
      nodes.push(lp);
    }

    if (profile.highshelfHz && Number.isFinite(profile.highshelfDb)) {
      const hs = rawCtx.createBiquadFilter();
      hs.type = "highshelf";
      hs.frequency.value = profile.highshelfHz;
      hs.gain.value = profile.highshelfDb;
      head.connect(hs);
      head = hs;
      nodes.push(hs);
    }

    const outGain = rawCtx.createGain();
    outGain.gain.value = Math.max(0.05, Math.min(1.25, (profile.gain || 0.82) * safeGainScale));
    head.connect(outGain);
    outGain.connect(this.masterGain);
    nodes.push(outGain);

    if (profile.delay) {
      const dly = rawCtx.createDelay(1.0);
      dly.delayTime.value = 0.28;
      const fb = rawCtx.createGain();
      fb.gain.value = 0.36;
      const dlyLp = rawCtx.createBiquadFilter();
      dlyLp.type = "lowpass";
      dlyLp.frequency.value = 2600;
      const wet = rawCtx.createGain();
      wet.gain.value = 0.44;
      outGain.connect(dly);
      dly.connect(dlyLp);
      dlyLp.connect(fb);
      fb.connect(dly);
      dlyLp.connect(wet);
      wet.connect(this.masterGain);
      nodes.push(dly, fb, dlyLp, wet);
    }

    const revSendVal = Number.isFinite(profile.reverbSend) ? profile.reverbSend : 0.22;
    if (this.pianoReverbDamp && revSendVal > 0.005) {
      const revSend = rawCtx.createGain();
      revSend.gain.value = Math.min(0.85, revSendVal);
      outGain.connect(revSend);
      revSend.connect(this.pianoReverbDamp);
      nodes.push(revSend);
      this.syncReverbReturnState();
    }

    let cleaned = false;
    const stopChain = () => {
      if (cleaned) return;
      cleaned = true;
      const now = rawCtx?.currentTime || 0;
      try {
        outGain.gain.cancelScheduledValues(now);
        outGain.gain.setTargetAtTime(0, now, 0.015);
      } catch (_) {}
      setTimeout(() => {
        nodes.forEach(n => { safeDisconnectAudioNode(n); });
      }, 95);
    };

    return { input, stopChain };
  }

  /**
   * Spielt eine ausdrucksstarke, knacks- und verzerrungsfreie WebAudio-Klangprobe für Instrumente
   * ohne eigenes Sample-Pack (Holzbläser, Harfe, Cembalo, Orgel, Rhodes, Hammond, Akkordeon,
   * Banjo, Ukulele, Oud, Marimba, Vibraphon, 808, FM-Bell, Filter-Sweep, Posaunen-Glissando).
   */
  playExpressiveSynthDemo(style, notes, durationSec, arpeggioStepMs, safeGainScale, envOverride = null) {
    const rawCtx = this.rawCtx;
    if (!rawCtx || !this.masterGain || !notes || !notes.length) return false;

    const SYNTH_SPECS = {
      flute:             { wave: "flute",          mono: true,  attack: 0.065, decay: 0.14, sustain: 0.84, release: 0.26, lpHz: 4200, gain: 0.25, reverb: 0.26, breath: 0.045, breathHz: 2600, vibHz: 5.2, vibCents: 10, vibDelay: 0.14 },
      recorder:          { wave: "recorder",       mono: true,  attack: 0.032, decay: 0.12, sustain: 0.82, release: 0.18, lpHz: 3400, gain: 0.25, reverb: 0.18, breath: 0.035, breathHz: 2100 },
      oboe:              { wave: "oboe",           mono: true,  attack: 0.042, decay: 0.14, sustain: 0.80, release: 0.22, lpHz: 3800, peakHz: 1150, peakQ: 3.0, peakDb: 6.5, peak2Hz: 2750, peak2Q: 2.6, peak2Db: 4.5, gain: 0.18, reverb: 0.24, vibHz: 5.4, vibCents: 11, vibDelay: 0.14 },
      clarinet:          { wave: "clarinet",       mono: true,  attack: 0.045, decay: 0.14, sustain: 0.85, release: 0.22, lpHz: 1450, peakHz: 620,  peakQ: 1.8, peakDb: 3.0, gain: 0.22, reverb: 0.22 },
      bassoon:           { wave: "bassoon",        mono: true,  attack: 0.038, decay: 0.16, sustain: 0.78, release: 0.20, lpHz: 1250, peakHz: 480,  peakQ: 2.1, peakDb: 4.5, gain: 0.24, reverb: 0.20 },
      sax:               { wave: "sax",            mono: true,  attack: 0.040, decay: 0.18, sustain: 0.80, release: 0.24, lpHz: 1850, lpAttackHz: 2900, gain: 0.21, reverb: 0.26, breath: 0.028, breathHz: 1900, vibHz: 5.0, vibCents: 13, vibDelay: 0.16 },
      reed:              { wave: "clarinet",       mono: true,  attack: 0.042, decay: 0.15, sustain: 0.82, release: 0.22, lpHz: 1550, gain: 0.21, reverb: 0.22 },
      pizzicato:         { wave: "pizzicato",      mono: false, attack: 0.005, decay: 0.24, sustain: 0.02, release: 0.14, lpHz: 480,  lpAttackHz: 2500, lpDecaySec: 0.13, gain: 0.34, reverb: 0.22, pluckThump: true },
      "strings-harmonics": { special: "harmonics", mono: true,  attack: 0.14,  decay: 0.25, sustain: 0.78, release: 0.55, gain: 0.20, reverb: 0.52 },
      "trombone-gliss":  { special: "glissando",   wave: "trombone-gliss", attack: 0.045, release: 0.28, lpHz: 1650, gain: 0.24, reverb: 0.28 },
      cembalo:           { wave: "cembalo",        mono: false, attack: 0.004, decay: 0.42, sustain: 0.04, release: 0.18, lpHz: 1900, lpAttackHz: 5400, lpDecaySec: 0.16, gain: 0.22, reverb: 0.22, click: 0.06 },
      organ:             { wave: "organ",          mono: false, attack: 0.028, decay: 0.12, sustain: 0.90, release: 0.28, lpHz: 3200, gain: 0.22, reverb: 0.50 },
      rhodes:            { special: "rhodes",      mono: false, attack: 0.006, decay: 0.95, sustain: 0.24, release: 0.55, gain: 0.26, reverb: 0.28 },
      hammond:           { wave: "hammond",        mono: false, attack: 0.010, decay: 0.08, sustain: 0.92, release: 0.18, lpHz: 3600, gain: 0.22, reverb: 0.24, click: 0.08, detune: 5 },
      accordion:         { wave: "accordion",      mono: false, attack: 0.045, decay: 0.12, sustain: 0.88, release: 0.24, lpHz: 2400, gain: 0.21, reverb: 0.22, detune: 8 },
      harp:              { wave: "harp",           mono: false, attack: 0.007, decay: 1.05, sustain: 0.08, release: 0.65, lpHz: 1050, lpAttackHz: 3600, lpDecaySec: 0.28, gain: 0.27, reverb: 0.44 },
      banjo:             { wave: "banjo",          mono: false, attack: 0.004, decay: 0.30, sustain: 0.03, release: 0.14, lpHz: 2600, lpAttackHz: 5200, lpDecaySec: 0.10, peakHz: 1050, peakQ: 2.2, peakDb: 4.5, gain: 0.24, reverb: 0.16 },
      ukulele:           { wave: "ukulele",        mono: false, attack: 0.005, decay: 0.48, sustain: 0.05, release: 0.24, lpHz: 1650, lpAttackHz: 3400, lpDecaySec: 0.18, gain: 0.28, reverb: 0.22 },
      oud:               { wave: "oud",            mono: true,  attack: 0.006, decay: 0.65, sustain: 0.08, release: 0.28, lpHz: 1100, lpAttackHz: 2600, lpDecaySec: 0.20, peakHz: 540, peakQ: 1.8, peakDb: 4.0, gain: 0.28, reverb: 0.28 },
      marimba:           { special: "marimba",     mono: false, attack: 0.004, decay: 0.36, sustain: 0.01, release: 0.18, gain: 0.34, reverb: 0.22 },
      vibraphone:        { special: "vibraphone",  mono: false, attack: 0.006, decay: 1.45, sustain: 0.16, release: 0.72, gain: 0.26, reverb: 0.36 },
      "sub-808":         { special: "sub808",      mono: true,  attack: 0.004, decay: 0.65, sustain: 0.28, release: 0.22, gain: 0.38, reverb: 0.02 },
      "fm-bell":         { special: "fmbell",      mono: false, attack: 0.004, decay: 1.25, sustain: 0.06, release: 0.65, gain: 0.24, reverb: 0.36 },
      "synth-saw":       { osc: "sawtooth",        mono: true,  attack: 0.016, decay: 0.20, sustain: 0.72, release: 0.26, lpHz: 1050, lpAttackHz: 3100, lpDecaySec: 0.22, lpQ: 2.2, detune: 6, gain: 0.18, reverb: 0.24 },
      "synth-filter":    { special: "filterSweep", mono: false, attack: 0.04,  release: 0.45, gain: 0.21, reverb: 0.26 },
      "synth-pad":       { osc: "triangle",        mono: false, attack: 0.34,  decay: 0.32, sustain: 0.84, release: 0.75, lpHz: 1550, detune: 8, gain: 0.22, reverb: 0.44 }
    };

    const spec = SYNTH_SPECS[style];
    if (!spec) return false;

    const parsedNotes = notes.map(tok => {
      const midi = typeof tok === "number" ? tok : EarLabSampledInstrument.noteToMidi(tok);
      const freq = midi !== null ? EarLabSampledInstrument.midiToFreq(midi) : null;
      return Number.isFinite(freq) && freq > 18 ? { midi, freq } : null;
    }).filter(Boolean);
    if (!parsedNotes.length) return true;

    const articulation = envOverride?.articulation || "auto";
    const isSeq = arpeggioStepMs > 0 && parsedNotes.length > 1;
    const stepSec = Math.max(0.05, arpeggioStepMs / 1000);
    const stepDur = Math.max(0.16, Number(durationSec) || 1.0);
    const nowAt = this.getAudioTime();
    const leadAt = this.getScheduleLookaheadSec();
    const reqAt = Number.isFinite(envOverride?.atTime) ? envOverride.atTime : (nowAt + leadAt);
    const baseAt = Math.max(nowAt + 0.018, reqAt > nowAt + 30 ? (nowAt + leadAt) : reqAt);

    // Master-Bus für diese Demo (sauberer Headroom + dezenter Hall + knacksfreier Stopp)
    const busGain = rawCtx.createGain();
    busGain.gain.value = Math.max(0.05, Math.min(1.15, safeGainScale));
    const allNodes = [busGain];
    const allOscs = [];

    let busHead = busGain;
    if (spec.peakHz) {
      const pk = rawCtx.createBiquadFilter();
      pk.type = "peaking";
      pk.frequency.value = spec.peakHz;
      pk.Q.value = spec.peakQ || 2.0;
      pk.gain.value = spec.peakDb || 0;
      busHead.connect(pk);
      busHead = pk;
      allNodes.push(pk);
    }
    if (spec.peak2Hz) {
      const pk2 = rawCtx.createBiquadFilter();
      pk2.type = "peaking";
      pk2.frequency.value = spec.peak2Hz;
      pk2.Q.value = spec.peak2Q || 2.0;
      pk2.gain.value = spec.peak2Db || 0;
      busHead.connect(pk2);
      busHead = pk2;
      allNodes.push(pk2);
    }

    busHead.connect(this.masterGain);
    if (this.pianoReverbDamp && (spec.reverb || 0) > 0.01) {
      const revSend = rawCtx.createGain();
      revSend.gain.value = Math.min(0.75, spec.reverb);
      busHead.connect(revSend);
      revSend.connect(this.pianoReverbDamp);
      allNodes.push(revSend);
      this.syncReverbReturnState();
    }

    let totalEndAt = baseAt + stepDur + (spec.release || 0.35);

    // 1) Spezial-Fall: echtes stufenloses Posaunen-Glissando
    if (spec.special === "glissando") {
      const osc = rawCtx.createOscillator();
      const wave = this.getDemoPeriodicWave(spec.wave);
      if (wave) osc.setPeriodicWave(wave);
      else osc.type = "sawtooth";
      const lp = rawCtx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = spec.lpHz || 1650;
      const g = rawCtx.createGain();
      const firstFreq = parsedNotes[0].freq;
      const holdFirst = 0.28;
      const glideDur = Math.max(0.45, stepSec * Math.max(1, parsedNotes.length - 1));
      const holdLast = Math.max(0.45, stepDur * 0.65);
      const endAt = baseAt + holdFirst + glideDur + holdLast;
      const fadeEnd = endAt + spec.release;
      osc.frequency.setValueAtTime(firstFreq, baseAt);
      osc.frequency.setValueAtTime(firstFreq, baseAt + holdFirst);
      if (parsedNotes.length >= 2) {
        const segDur = glideDur / (parsedNotes.length - 1);
        for (let i = 1; i < parsedNotes.length; i++) {
          osc.frequency.exponentialRampToValueAtTime(parsedNotes[i].freq, baseAt + holdFirst + segDur * i);
        }
      }
      g.gain.setValueAtTime(0.0001, baseAt);
      g.gain.linearRampToValueAtTime(spec.gain, baseAt + spec.attack);
      g.gain.setValueAtTime(spec.gain * 0.92, endAt);
      g.gain.exponentialRampToValueAtTime(0.0006, fadeEnd - 0.01);
      g.gain.linearRampToValueAtTime(0, fadeEnd);
      osc.connect(lp);
      lp.connect(g);
      g.connect(busGain);
      osc.start(baseAt);
      osc.stop(fadeEnd + 0.03);
      allOscs.push(osc);
      allNodes.push(lp, g);
      totalEndAt = fadeEnd;

    // 2) Spezial-Fall: Subtraktiver Filter-Sweep (hörbare Cutoff- + Resonanz-Fahrt)
    } else if (spec.special === "filterSweep") {
      const dur = Math.max(1.8, stepDur);
      const endAt = baseAt + dur;
      const fadeEnd = endAt + spec.release;
      const polyScale = 1 / Math.sqrt(Math.max(1, parsedNotes.length));
      const lp = rawCtx.createBiquadFilter();
      lp.type = "lowpass";
      lp.Q.value = 5.2;
      lp.frequency.setValueAtTime(260, baseAt);
      lp.frequency.exponentialRampToValueAtTime(3400, baseAt + dur * 0.52);
      lp.frequency.exponentialRampToValueAtTime(320, endAt);
      const g = rawCtx.createGain();
      g.gain.setValueAtTime(0.0001, baseAt);
      g.gain.linearRampToValueAtTime(spec.gain * polyScale, baseAt + 0.06);
      g.gain.setValueAtTime(spec.gain * polyScale * 0.88, endAt);
      g.gain.exponentialRampToValueAtTime(0.0006, fadeEnd - 0.01);
      g.gain.linearRampToValueAtTime(0, fadeEnd);
      lp.connect(g);
      g.connect(busGain);
      allNodes.push(lp, g);
      parsedNotes.forEach(({ freq }) => {
        [-5, 5].forEach(det => {
          const osc = rawCtx.createOscillator();
          osc.type = "sawtooth";
          osc.frequency.setValueAtTime(freq, baseAt);
          osc.detune.setValueAtTime(det, baseAt);
          osc.connect(lp);
          osc.start(baseAt);
          osc.stop(fadeEnd + 0.03);
          allOscs.push(osc);
        });
      });
      totalEndAt = fadeEnd;

    // 3) Standard- & Spezial-Einzelstimmen (pro Note oder Akkord)
    } else {
      const isMonoLine = isSeq && (articulation === "legato" || (articulation === "auto" && spec.mono && arpeggioStepMs >= 90));
      const isStaccato = articulation === "staccato" || articulation === "spiccato";
      const concurrentEst = isMonoLine
        ? 1.15
        : (isSeq ? Math.min(parsedNotes.length, 4.5) : parsedNotes.length);
      const polyScale = 1 / Math.sqrt(Math.max(1, concurrentEst));

      const wave = spec.wave ? this.getDemoPeriodicWave(spec.wave) : null;

      parsedNotes.forEach(({ freq }, idx) => {
        const isLast = idx === parsedNotes.length - 1;
        const tStart = isSeq ? (baseAt + idx * stepSec) : baseAt;
        let noteDur = stepDur;
        let noteRel = Number.isFinite(envOverride?.releaseSec) ? envOverride.releaseSec : (spec.release || 0.24);
        if (isSeq) {
          if (isStaccato) {
            noteDur = Math.min(0.14, stepSec * 0.44);
            noteRel = Math.min(noteRel, 0.075);
          } else if (isMonoLine) {
            // Sauberes Legato: Vorgänger trägt exakt bis kurz nach dem Einsatz der nächsten Note
            noteDur = isLast ? Math.max(stepDur * 0.85, stepSec * 1.55) : Math.max(0.11, stepSec * 0.96);
            noteRel = isLast ? Math.max(noteRel, 0.24) : Math.min(0.11, stepSec * 0.34);
          }
        }
        const effAttack = Number.isFinite(envOverride?.attackSec) ? envOverride.attackSec : (spec.attack || 0.015);
        const peakAt = tStart + effAttack;
        const endAt = Math.max(peakAt + 0.02, tStart + noteDur);
        const fadeEnd = endAt + noteRel;
        if (fadeEnd > totalEndAt) totalEndAt = fadeEnd;

        const peakGain = Math.min(0.45, (spec.gain || 0.24) * polyScale);

        if (spec.special === "sub808") {
          const osc = rawCtx.createOscillator();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq * 2.15, tStart);
          osc.frequency.exponentialRampToValueAtTime(freq, tStart + 0.032);
          const g = rawCtx.createGain();
          g.gain.setValueAtTime(0.0001, tStart);
          g.gain.linearRampToValueAtTime(peakGain, tStart + 0.005);
          g.gain.exponentialRampToValueAtTime(Math.max(0.002, peakGain * 0.38), endAt);
          g.gain.exponentialRampToValueAtTime(0.0005, fadeEnd - 0.01);
          g.gain.linearRampToValueAtTime(0, fadeEnd);
          osc.connect(g);
          g.connect(busGain);
          osc.start(tStart);
          osc.stop(fadeEnd + 0.025);
          allOscs.push(osc);
          allNodes.push(g);
          return;
        }

        if (spec.special === "fmbell") {
          const carrier = rawCtx.createOscillator();
          const mod = rawCtx.createOscillator();
          const modGain = rawCtx.createGain();
          const g = rawCtx.createGain();
          carrier.type = "sine";
          mod.type = "sine";
          carrier.frequency.setValueAtTime(freq, tStart);
          mod.frequency.setValueAtTime(freq * 3.5, tStart);
          const idxPeak = freq * 2.8;
          modGain.gain.setValueAtTime(idxPeak, tStart);
          modGain.gain.exponentialRampToValueAtTime(Math.max(4, freq * 0.12), tStart + Math.min(0.85, noteDur));
          mod.connect(modGain);
          modGain.connect(carrier.frequency);

          g.gain.setValueAtTime(0.0001, tStart);
          g.gain.linearRampToValueAtTime(peakGain, tStart + 0.005);
          g.gain.exponentialRampToValueAtTime(Math.max(0.001, peakGain * 0.14), endAt);
          g.gain.exponentialRampToValueAtTime(0.0005, fadeEnd - 0.01);
          g.gain.linearRampToValueAtTime(0, fadeEnd);
          carrier.connect(g);
          g.connect(busGain);
          carrier.start(tStart);
          mod.start(tStart);
          carrier.stop(fadeEnd + 0.025);
          mod.stop(fadeEnd + 0.025);
          allOscs.push(carrier, mod);
          allNodes.push(modGain, g);
          return;
        }

        if (spec.special === "rhodes") {
          const body = rawCtx.createOscillator();
          const tine = rawCtx.createOscillator();
          const tineG = rawCtx.createGain();
          const g = rawCtx.createGain();
          const trem = rawCtx.createGain();
          const lfo = rawCtx.createOscillator();
          const lfoG = rawCtx.createGain();
          body.type = "sine";
          tine.type = "triangle";
          body.frequency.setValueAtTime(freq, tStart);
          tine.frequency.setValueAtTime(freq * 4, tStart);
          tineG.gain.setValueAtTime(0.0001, tStart);
          tineG.gain.linearRampToValueAtTime(peakGain * 0.26, tStart + 0.004);
          tineG.gain.exponentialRampToValueAtTime(0.0005, tStart + 0.18);

          trem.gain.value = 0.88;
          lfo.type = "sine";
          lfo.frequency.value = 3.8;
          lfoG.gain.value = 0.12;
          lfo.connect(lfoG);
          lfoG.connect(trem.gain);

          g.gain.setValueAtTime(0.0001, tStart);
          g.gain.linearRampToValueAtTime(peakGain, tStart + 0.007);
          g.gain.exponentialRampToValueAtTime(Math.max(0.002, peakGain * 0.28), endAt);
          g.gain.exponentialRampToValueAtTime(0.0005, fadeEnd - 0.01);
          g.gain.linearRampToValueAtTime(0, fadeEnd);

          body.connect(g);
          tine.connect(tineG);
          tineG.connect(trem);
          g.connect(trem);
          trem.connect(busGain);
          body.start(tStart);
          tine.start(tStart);
          lfo.start(tStart);
          body.stop(fadeEnd + 0.025);
          tine.stop(tStart + 0.22);
          lfo.stop(fadeEnd + 0.025);
          allOscs.push(body, tine, lfo);
          allNodes.push(tineG, g, trem, lfoG);
          return;
        }

        if (spec.special === "marimba" || spec.special === "vibraphone") {
          const isVibe = spec.special === "vibraphone";
          const body = rawCtx.createOscillator();
          const over = rawCtx.createOscillator();
          const overG = rawCtx.createGain();
          const g = rawCtx.createGain();
          body.type = "sine";
          over.type = "sine";
          body.frequency.setValueAtTime(freq, tStart);
          over.frequency.setValueAtTime(freq * 4, tStart);
          overG.gain.setValueAtTime(0.0001, tStart);
          overG.gain.linearRampToValueAtTime(peakGain * (isVibe ? 0.24 : 0.28), tStart + 0.003);
          overG.gain.exponentialRampToValueAtTime(0.0005, tStart + (isVibe ? 0.34 : 0.085));

          g.gain.setValueAtTime(0.0001, tStart);
          g.gain.linearRampToValueAtTime(peakGain, tStart + 0.004);
          g.gain.exponentialRampToValueAtTime(Math.max(0.001, peakGain * (isVibe ? 0.24 : 0.03)), endAt);
          g.gain.exponentialRampToValueAtTime(0.0005, fadeEnd - 0.01);
          g.gain.linearRampToValueAtTime(0, fadeEnd);

          body.connect(g);
          over.connect(overG);
          if (isVibe) {
            const trem = rawCtx.createGain();
            trem.gain.value = 0.84;
            const lfo = rawCtx.createOscillator();
            const lfoG = rawCtx.createGain();
            lfo.frequency.value = 5.4;
            lfoG.gain.value = 0.16;
            lfo.connect(lfoG);
            lfoG.connect(trem.gain);
            g.connect(trem);
            overG.connect(trem);
            trem.connect(busGain);
            lfo.start(tStart);
            lfo.stop(fadeEnd + 0.025);
            allOscs.push(lfo);
            allNodes.push(trem, lfoG);
          } else {
            g.connect(busGain);
            overG.connect(busGain);
          }
          body.start(tStart);
          over.start(tStart);
          body.stop(fadeEnd + 0.025);
          over.stop(tStart + (isVibe ? 0.4 : 0.11));
          allOscs.push(body, over);
          allNodes.push(overG, g);
          return;
        }

        if (spec.special === "harmonics") {
          const osc = rawCtx.createOscillator();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, tStart);
          const g = rawCtx.createGain();
          g.gain.setValueAtTime(0.0001, tStart);
          g.gain.linearRampToValueAtTime(peakGain, peakAt);
          g.gain.setValueAtTime(peakGain * 0.88, endAt);
          g.gain.exponentialRampToValueAtTime(0.0005, fadeEnd - 0.01);
          g.gain.linearRampToValueAtTime(0, fadeEnd);
          osc.connect(g);
          g.connect(busGain);
          osc.start(tStart);
          osc.stop(fadeEnd + 0.025);
          allOscs.push(osc);
          allNodes.push(g);
          return;
        }

        // Standard-Stimme mit PeriodicWave, dynamischem Filter, optionalem Vibrato & Anblas-Chiff
        const envG = rawCtx.createGain();
        let dest = envG;
        if (spec.lpHz) {
          const lp = rawCtx.createBiquadFilter();
          lp.type = "lowpass";
          lp.Q.value = spec.lpQ || 0.78;
          if (spec.lpAttackHz) {
            lp.frequency.setValueAtTime(spec.lpAttackHz, tStart);
            lp.frequency.exponentialRampToValueAtTime(spec.lpHz, tStart + (spec.lpDecaySec || 0.18));
          } else {
            lp.frequency.setValueAtTime(spec.lpHz, tStart);
          }
          lp.connect(envG);
          dest = lp;
          allNodes.push(lp);
        }

        const detunes = spec.detune ? [-spec.detune, spec.detune] : [0];
        const perOscPeak = peakGain / detunes.length;
        const noteOscs = detunes.map(det => {
          const osc = rawCtx.createOscillator();
          if (wave) osc.setPeriodicWave(wave);
          else osc.type = spec.osc || "triangle";
          osc.frequency.setValueAtTime(freq, tStart);
          if (det !== 0) osc.detune.setValueAtTime(det, tStart);
          osc.connect(dest);
          osc.start(tStart);
          osc.stop(fadeEnd + 0.03);
          allOscs.push(osc);
          return osc;
        });

        if (spec.vibHz && spec.vibCents && noteDur > (spec.vibDelay || 0.12) + 0.08) {
          const vib = rawCtx.createOscillator();
          const vibG = rawCtx.createGain();
          vib.frequency.value = spec.vibHz;
          const vStart = tStart + (spec.vibDelay || 0.12);
          vibG.gain.setValueAtTime(0.001, tStart);
          vibG.gain.setValueAtTime(0.001, vStart);
          vibG.gain.linearRampToValueAtTime(spec.vibCents, vStart + 0.18);
          vib.connect(vibG);
          noteOscs.forEach(o => vibG.connect(o.detune));
          vib.start(tStart);
          vib.stop(fadeEnd + 0.02);
          allOscs.push(vib);
          allNodes.push(vibG);
        }

        if ((spec.breath || spec.click) && (this.whiteNoiseBuffer || (this.whiteNoiseBuffer = buildWhiteNoiseBuffer(rawCtx, 1.0)))) {
          const nSrc = rawCtx.createBufferSource();
          nSrc.buffer = this.whiteNoiseBuffer;
          const nFilt = rawCtx.createBiquadFilter();
          nFilt.type = "bandpass";
          nFilt.frequency.value = spec.breathHz || 3600;
          nFilt.Q.value = spec.click ? 1.2 : 1.8;
          const nG = rawCtx.createGain();
          const nLevel = (spec.breath || spec.click) * polyScale;
          const nDur = spec.click ? 0.016 : Math.min(0.11, noteDur * 0.55);
          nG.gain.setValueAtTime(0.0001, tStart);
          nG.gain.linearRampToValueAtTime(nLevel, tStart + 0.006);
          nG.gain.exponentialRampToValueAtTime(0.0004, tStart + nDur);
          nSrc.connect(nFilt);
          nFilt.connect(nG);
          nG.connect(busGain);
          nSrc.start(tStart);
          nSrc.stop(tStart + nDur + 0.02);
          allOscs.push(nSrc);
          allNodes.push(nFilt, nG);
        }

        const sustainVal = Math.max(0.0008, perOscPeak * (spec.sustain ?? 0.65));
        const decayEnd = Math.min(endAt, peakAt + (spec.decay || 0.2));
        envG.gain.setValueAtTime(0.0001, tStart);
        envG.gain.linearRampToValueAtTime(perOscPeak * detunes.length, peakAt);
        let relStart = perOscPeak * detunes.length;
        if (decayEnd > peakAt + 0.008) {
          envG.gain.exponentialRampToValueAtTime(Math.max(0.0008, sustainVal * detunes.length), decayEnd);
          relStart = sustainVal * detunes.length;
        }
        if (endAt > decayEnd) {
          envG.gain.setValueAtTime(relStart, endAt);
        }
        envG.gain.exponentialRampToValueAtTime(0.0005, Math.max(endAt + 0.012, fadeEnd - 0.01));
        envG.gain.linearRampToValueAtTime(0, fadeEnd);
        envG.connect(busGain);
        allNodes.push(envG);
      });
    }

    let stopped = false;
    const stopNow = () => {
      if (stopped) return;
      stopped = true;
      const now = rawCtx?.currentTime || 0;
      try {
        busGain.gain.cancelScheduledValues(now);
        busGain.gain.setTargetAtTime(0, now, 0.014);
      } catch (_) {}
      setTimeout(() => {
        allOscs.forEach(o => { safeStopAudioNode(o); safeDisconnectAudioNode(o); });
        allNodes.forEach(n => { safeDisconnectAudioNode(n); });
      }, 90);
    };

    const entry = { customDemo: true, stop: stopNow };
    this.activeDemoNodes.push(entry);
    const cleanupMs = Math.max(400, (totalEndAt - nowAt + 0.45) * 1000);
    setTimeout(() => {
      this.activeDemoNodes = this.activeDemoNodes.filter(item => item !== entry);
      if (!stopped) {
        allOscs.forEach(o => { safeDisconnectAudioNode(o); });
        allNodes.forEach(n => { safeDisconnectAudioNode(n); });
      }
    }, cleanupMs);

    return true;
  }

  /**
   * Spielt mehrinstrumentige Ensemble- & Band-Hörbeispiele direkt über die zentrale Engine ab.
   */
  playInstrumentEnsembleDemo(presetKey) {
    if (!this.isInitialized || !this.rawCtx || !this.masterGain) return false;
    const baseAt = this.getAudioTime() + Math.max(0.045, this.getScheduleLookaheadSec());

    if (presetKey === "ens-orchestra") {
      // Warmer Streicher-Teppich + strahlende Blech-Fanfare darüber
      this.playInstrumentSample("strings", ["C2", "G2", "E3", "C4"], 2.35, 0, 0.72, { atTime: baseAt, attackSec: 0.14 });
      this.playInstrumentSample("trumpet", ["C4", "G4", "C5", "E5"], 0.85, 290, 0.78, { atTime: baseAt + 0.48, articulation: "legato" });
      return true;
    }
    if (presetKey === "ens-quartet") {
      // Streichquartett: 4 Stimmen treten gestaffelt von Cello → Bratsche → Violine II → Violine I ein
      this.playInstrumentSample("cello",  ["C3"], 2.20, 0, 0.76, { atTime: baseAt,        attackSec: 0.10 });
      this.playInstrumentSample("viola",  ["G3"], 1.85, 0, 0.72, { atTime: baseAt + 0.36, attackSec: 0.10 });
      this.playInstrumentSample("violin", ["E4"], 1.50, 0, 0.68, { atTime: baseAt + 0.72, attackSec: 0.09 });
      this.playInstrumentSample("violin", ["C5"], 1.15, 0, 0.68, { atTime: baseAt + 1.08, attackSec: 0.09 });
      return true;
    }
    if (presetKey === "ens-bigband") {
      // Swing-Puls (Hi-Hat + Walking Bass) + akzentuierte Horn-Section-Voicings
      this.playRhythmSequence([
        [0, "hat", 0.62], [380, "hat", 0.55], [640, "hat", 0.45],
        [760, "hat", 0.65], [1140, "hat", 0.55], [1400, "hat", 0.48],
        [1520, "hat", 0.68], [1900, "hat", 0.55]
      ], baseAt);
      this.playInstrumentSample("ebass", ["Bb1", "D2", "F2", "G2", "Bb2", "F2"], 0.42, 380, 0.78, { atTime: baseAt, articulation: "legato" });
      this.playInstrumentSample("brass", ["Bb2", "Ab3", "C4", "D4", "G4"], 0.46, 0, 0.72, { atTime: baseAt + 0.38 });
      this.playInstrumentSample("brass", ["Bb2", "Ab3", "C4", "D4", "G4"], 1.10, 0, 0.76, { atTime: baseAt + 1.14 });
      return true;
    }
    if (presetKey === "ens-rockband") {
      // Moderne Band: Kick + Snare + Hi-Hat + E-Bass + Piano/Gitarren-Voicing
      this.playRhythmSequence([
        [0, "kick", 0.85], [0, "hat", 0.55], [260, "hat", 0.42],
        [520, "snare", 0.80], [520, "hat", 0.55], [780, "hat", 0.42],
        [1040, "kick", 0.85], [1040, "hat", 0.55], [1300, "kick", 0.74], [1300, "hat", 0.44],
        [1560, "snare", 0.82], [1560, "hat", 0.55], [1820, "hat", 0.44]
      ], baseAt);
      this.playInstrumentSample("ebass", ["A1", "A1", "E2", "G2", "A2"], 0.45, 520, 0.78, { atTime: baseAt, articulation: "legato" });
      this.playInstrumentSample("piano", ["A3", "C#4", "E4", "G4"], 0.85, 22, 0.68, { atTime: baseAt });
      this.playInstrumentSample("piano", ["D3", "F#3", "A3", "C#4"], 1.05, 22, 0.68, { atTime: baseAt + 1.04 });
      return true;
    }
    if (presetKey === "ens-choir") {
      // SATB-Chor: Stimmen bauen sich nacheinander zum vollen Akkord auf
      this.playInstrumentSample("choir", ["C3"], 2.25, 0, 0.74, { atTime: baseAt,        attackSec: 0.14 });
      this.playInstrumentSample("choir", ["G3"], 1.85, 0, 0.70, { atTime: baseAt + 0.40, attackSec: 0.14 });
      this.playInstrumentSample("choir", ["E4"], 1.45, 0, 0.68, { atTime: baseAt + 0.80, attackSec: 0.14 });
      this.playInstrumentSample("choir", ["C5"], 1.05, 0, 0.68, { atTime: baseAt + 1.20, attackSec: 0.14 });
      return true;
    }
    if (presetKey === "ens-rhythm-section") {
      // Rhythm Section: Kick + Snare + Hi-Hat + E-Bass + knackige Rhythmusgitarre
      this.playRhythmSequence([
        [0, "kick", 0.85], [0, "hat", 0.55], [250, "hat", 0.40],
        [500, "snare", 0.78], [500, "hat", 0.55], [750, "hat", 0.40],
        [1000, "kick", 0.85], [1000, "hat", 0.55], [1250, "kick", 0.72], [1250, "hat", 0.42],
        [1500, "snare", 0.80], [1500, "hat", 0.55], [1750, "hat", 0.42]
      ], baseAt);
      this.playInstrumentSample("ebass", ["E1", "E1", "G1", "A1", "B1"], 0.44, 500, 0.80, { atTime: baseAt, articulation: "legato" });
      this.playInstrumentSample("eguitar-clean", ["E3", "G#3", "B3", "D4"], 0.24, 18, 0.64, { atTime: baseAt + 0.50 });
      this.playInstrumentSample("eguitar-clean", ["E3", "G#3", "B3", "D4"], 0.24, 18, 0.64, { atTime: baseAt + 1.50 });
      return true;
    }
    return false;
  }

  /**
   * Spielt eine isolierte Instrumenten- oder Gesangsklangprobe direkt über den Master-Bus ab
   * (unabhängig davon, wie die 6 Mixer-Fader der Übung gerade stehen).
   */
  playInstrumentSample(style, notes, durationSec = 1.35, arpeggioStepMs = 0, gainScale = 1.0, envOverride = null) {
    if (!this.isInitialized || !this.masterGain || !this.rawCtx || !notes || notes.length === 0) return;
    if (Number.isFinite(gainScale) && gainScale <= 0) return;

    const safeGainScale = Math.max(0.01, Math.min(1.25, Number.isFinite(gainScale) ? gainScale : 1.0));
    const articulation = envOverride?.articulation || "auto";

    // Gesampelte Instrumenten-Varianten mit maßgeschneiderter Klangformung (nutzen echte Samples!)
    const SAMPLED_STYLE_PROFILES = {
      violin:            { base: "strings", mono: true,  highpassHz: 190, peakHz: 3200, peakQ: 1.2, peakDb: 2.2, gain: 0.62, reverbSend: 0.28 },
      viola:             { base: "strings", mono: true,  lowpassHz: 2350, peakHz: 420,  peakQ: 1.2, peakDb: 2.2, gain: 0.62, reverbSend: 0.30 },
      cello:             { base: "strings", mono: true,  highpassHz: 55,  lowpassHz: 2550, peakHz: 240, peakQ: 1.1, peakDb: 1.8, gain: 0.60, reverbSend: 0.30 },
      contrabass:        { base: "strings", mono: true,  highpassHz: 42,  lowpassHz: 1350, gain: 0.56, reverbSend: 0.16 },
      "strings-sordino": { base: "strings", mono: true,  lowpassHz: 1300, peakHz: 2400, peakQ: 1.0, peakDb: -4.0, gain: 0.56, reverbSend: 0.34 },
      trumpet:           { base: "brass",   mono: true,  highpassHz: 190, peakHz: 2800, peakQ: 1.3, peakDb: 2.2, gain: 0.64, reverbSend: 0.26 },
      flugelhorn:        { base: "brass",   mono: true,  lowpassHz: 1320, peakHz: 560,  peakQ: 1.2, peakDb: 2.2, gain: 0.64, reverbSend: 0.32, attackSec: 0.032 },
      horn:              { base: "brass",   mono: true,  lowpassHz: 1550, peakHz: 520,  peakQ: 1.2, peakDb: 2.0, gain: 0.62, reverbSend: 0.36, attackSec: 0.036 },
      trombone:          { base: "brass",   mono: true,  highpassHz: 68,  lowpassHz: 2150, gain: 0.62, reverbSend: 0.28 },
      tuba:              { base: "brass",   mono: true,  highpassHz: 38,  lowpassHz: 760,  gain: 0.54, reverbSend: 0.18 },
      "brass-mute":      { base: "brass",   mono: true,  highpassHz: 760, peakHz: 2350, peakQ: 2.4, peakDb: 5.5, lowpassHz: 4400, gain: 0.58, reverbSend: 0.24 },
      "brass-wah":       { base: "brass",   mono: true,  wah: true, gain: 0.78, reverbSend: 0.24 },
      nylon:             { base: "guitar",  mono: false, lowpassHz: 2150, peakHz: 240,  peakQ: 1.1, peakDb: 2.4, gain: 0.76, reverbSend: 0.28, attackSec: 0.011 },
      "eguitar-clean":   { base: "guitar",  mono: false, highpassHz: 120, peakHz: 2700, peakQ: 1.3, peakDb: 2.6, gain: 0.74, reverbSend: 0.34 },
      "eguitar-overdrive": { base: "guitar", mono: false, overdrive: true, highpassHz: 110, lowpassHz: 3100, gain: 0.48, reverbSend: 0.20 },
      "sul-tasto":       { base: "guitar",  mono: false, lowpassHz: 1550, peakHz: 280,  peakQ: 1.1, peakDb: 2.6, gain: 0.78, reverbSend: 0.24, attackSec: 0.012 },
      "sul-ponticello":  { base: "guitar",  mono: false, highpassHz: 240, highshelfHz: 2400, highshelfDb: 5.0, gain: 0.70, reverbSend: 0.20 },
      "fx-dry":          { base: "guitar",  mono: false, gain: 0.76, reverbSend: 0.0 },
      "fx-reverb":       { base: "guitar",  mono: false, gain: 0.68, reverbSend: 0.74 },
      "fx-delay":        { base: "guitar",  mono: false, delay: true, gain: 0.68, reverbSend: 0.16 },
      // Spieltechniken im Tab (playTab), vom Nutzer nach Hörprobe gewählt
      "guitar-palm":     { base: "guitar",  mono: false, lowpassHz: 420, lowpassQ: 0.7, peakHz: 130, peakQ: 1, peakDb: 6, gain: 0.82, reverbSend: 0.28 },
      "guitar-muted":    { base: "guitar",  mono: false, highpassHz: 300, lowpassHz: 2200, lowpassQ: 0.7, samplesOnly: true, gain: 0.82, reverbSend: 0.28 },
      "guitar-muted-one": { base: "guitar", mono: false, highpassHz: 300, lowpassHz: 2200, lowpassQ: 0.7, samplesOnly: true, gain: 1.06, reverbSend: 0.14 },
      "guitar-harmonic": { base: "guitar",  mono: false, halfString: true, gain: 0.9, reverbSend: 0.28 }
    };

    let shapedProfile = SAMPLED_STYLE_PROFILES[style] || null;
    const baseStyle = shapedProfile ? shapedProfile.base : style;
    const demoSampler = this.demoSamplers[baseStyle] || (baseStyle === "piano" ? this.demoPiano : null);
    const stemKey = Object.keys(SAMPLED_STEM_CONFIG).find(k => SAMPLED_STEM_CONFIG[k].demoStyle === baseStyle);
    if (!demoSampler) {
      if (stemKey) this.prioritizeStemDecode(stemKey);
      // Der Ersatzklang gäbe dem abgedämpften Schlag eine klare Tonhöhe – daher kurzer, ungestimmter perkussiver Impuls
      if (shapedProfile?.samplesOnly) {
        this.playMutedPercussiveFallback(shapedProfile, notes.length, durationSec, arpeggioStepMs, safeGainScale, envOverride);
        return;
      }
    }

    if (demoSampler) {
      if (shapedProfile?.halfString) {
        // Flageolett am 12. Bund: Es klingt die Leersaite, eine Oktave unter dem hörbaren Ton
        const openMidi = EarLabSampledInstrument.noteToMidi(notes[0]) - 12;
        notes = [midiToNote(openMidi)];
        shapedProfile = { ...shapedProfile, halfPeriodSec: 0.5 / EarLabSampledInstrument.midiToFreq(openMidi) };
      }
      const isSeq = arpeggioStepMs > 0 && notes.length > 1;
      const stepSec = Math.max(0.012, arpeggioStepMs / 1000);
      const stepDur = Math.max(Number.isFinite(envOverride?.minDurSec) ? envOverride.minDurSec : 0.18, durationSec);
      const nowAt = this.getAudioTime();
      const leadAt = this.getScheduleLookaheadSec();
      const reqAt = Number.isFinite(envOverride?.atTime) ? envOverride.atTime : (nowAt + leadAt);
      const baseAt = Math.max(nowAt + 0.018, reqAt > nowAt + 30 ? (nowAt + leadAt) : reqAt);

      // Spezial-Artikulation: Streicher-Tremolo (schnelle, spannungsgeladene Bogenwechsel)
      if (articulation === "tremolo") {
        const tremStepSec = 0.088;
        const hits = Math.max(10, Math.min(20, Math.round(stepDur / tremStepSec)));
        const chain = shapedProfile ? this.createSampledDemoChain(shapedProfile, baseAt, hits * tremStepSec + 0.4, safeGainScale) : null;
        const entry = { demoSampler, stopChain: chain?.stopChain || null };
        this.activeDemoNodes.push(entry);
        const tremNotes = [...new Set(notes)];
        const velBase = Math.min(0.72, 0.78 / Math.sqrt(Math.max(1, tremNotes.length))) * Math.min(1, safeGainScale);
        for (let i = 0; i < hits; i++) {
          const tHit = baseAt + i * tremStepSec;
          const dyn = velBase * (i % 2 === 0 ? 1.0 : 0.84);
          demoSampler.triggerAttackRelease(tremNotes, tremStepSec * 0.95, tHit, dyn, {
            ...(envOverride || {}),
            attackSec: 0.014,
            releaseSec: 0.075,
            legatoGroup: "chord",
            outputNode: chain?.input || envOverride?.outputNode
          });
        }
        setTimeout(() => {
          chain?.stopChain?.();
          this.activeDemoNodes = this.activeDemoNodes.filter(item => item !== entry);
        }, (hits * tremStepSec + 0.85) * 1000);
        return;
      }

      const defaultMono = shapedProfile
        ? Boolean(shapedProfile.mono)
        : ["strings", "brass", "choir", "ebass"].includes(baseStyle);
      const isStaccato = articulation === "staccato" || articulation === "spiccato";
      const isMonoLegato = isSeq && !isStaccato && (
        articulation === "legato" ||
        (articulation === "auto" && defaultMono && arpeggioStepMs >= 90)
      );

      const samplerNotes = isSeq ? notes : [...new Set(notes)];
      const totalWindowSec = isSeq
        ? ((samplerNotes.length - 1) * arpeggioStepMs) / 1000 + stepDur
        : stepDur;

      // Sauberes Headroom-Scaling: überlappende Arpeggios / Strums / Akkorde verzerren nie
      let baseVel;
      if (isMonoLegato || isStaccato) {
        baseVel = 0.84;
      } else if (isSeq) {
        baseVel = Math.min(0.86, 1.02 / Math.sqrt(Math.min(samplerNotes.length, 4.5)));
      } else {
        baseVel = Math.min(0.88, 0.96 / Math.sqrt(Math.max(1, samplerNotes.length)));
      }
      const vel = Math.min(0.95, baseVel * Math.min(1, safeGainScale));

      const chain = shapedProfile
        ? this.createSampledDemoChain(shapedProfile, baseAt, totalWindowSec + 0.8, safeGainScale)
        : null;
      const baseEnv = {
        ...(envOverride || {}),
        ...(shapedProfile?.attackSec && !Number.isFinite(envOverride?.attackSec) ? { attackSec: shapedProfile.attackSec } : {}),
        ...(chain ? { outputNode: chain.input } : {})
      };
      if (!chain && safeGainScale > 1) {
        baseEnv.gainMult = (Number.isFinite(envOverride?.gainMult) ? envOverride.gainMult : 1) * safeGainScale;
      }

      const entry = { demoSampler, stopChain: chain?.stopChain || null };
      this.activeDemoNodes.push(entry);

      // Nur musikalische Beispiele. Zeit, Hüllkurve und Effekte der
      // Spieltechnik-, Vergleichs- und Referenzklänge bleiben unverändert.
      const phraseDemo = EXPRESSIVE_PLAYBACK && !isStaccato && (articulation === "auto" || isMonoLegato)
        && !style.startsWith("fx-") && !style.startsWith("guitar-")
        && !shapedProfile?.wah && (!isSeq || arpeggioStepMs >= 90)
        && (!envOverride || envOverride.phrase || (!Number.isFinite(envOverride.atTime)
          && !envOverride.pitch && !envOverride.attackSec && !envOverride.releaseSec && envOverride.phrase !== false));
      const demoEnv = (env, index, at, duration) => {
        if (!phraseDemo) return env;
        const phrase = envOverride?.phrase || (isSeq ? sequencePhrasing("example", index, samplerNotes.length) : null);
        const plan = planStepPhrasing("interval", duration, { phrase });
        return phraseEnvelope(demoSampler, stemKey, plan, env, at, duration, vel);
      };

      if (isSeq) {
        samplerNotes.forEach((n, idx) => {
          const isLast = idx === samplerNotes.length - 1;
          const tNote = baseAt + idx * stepSec;
          let noteDur = stepDur;
          const noteEnv = { ...baseEnv };
          if (isStaccato) {
            noteDur = Math.min(0.16, stepSec * 0.45);
            noteEnv.releaseSec = Math.min(0.085, Number.isFinite(baseEnv.releaseSec) ? baseEnv.releaseSec : 0.085);
            noteEnv.attackSec = Math.min(0.012, Number.isFinite(baseEnv.attackSec) ? baseEnv.attackSec : 0.012);
          } else if (isMonoLegato) {
            // Echtes Legato ohne matschige Überlappung: jeder Ton endet weich am Übergang zum nächsten
            noteDur = isLast ? Math.max(stepDur * 0.9, stepSec * 1.65) : Math.max(0.14, stepSec * 1.04);
            noteEnv.legatoGroup = "melody";
            if (!isLast) {
              noteEnv.releaseSec = Math.min(0.16, stepSec * 0.42);
            }
          }
          demoSampler.triggerAttackRelease(n, noteDur, tNote, vel, demoEnv(noteEnv, idx, tNote, noteDur));
        });
      } else {
        demoSampler.triggerAttackRelease(samplerNotes, stepDur, baseAt, vel, demoEnv(baseEnv, 0, baseAt, stepDur));
      }

      setTimeout(() => {
        chain?.stopChain?.();
        this.activeDemoNodes = this.activeDemoNodes.filter(item => item !== entry);
      }, (totalWindowSec + 1.15) * 1000);
      return;
    }

    // Spezialisierte WebAudio-Klangfarben (Holzbläser, Harfe, Cembalo, Orgel, Rhodes, Hammond, Akkordeon, 808, FM, ...)
    if (this.playExpressiveSynthDemo(style, notes, durationSec, arpeggioStepMs, safeGainScale, envOverride)) {
      return;
    }

    // Fallback-Synth (wenn ein Sample-Pack noch decodiert)
    const PRESETS = {
      strings:     { osc: "sawtooth", filter: 1850, detune: 5, attack: 0.18, decay: 0.28, sustain: 0.78, release: 0.52, gain: 0.22, mono: true },
      brass:       { osc: "sawtooth", filter: 1950, detune: 3, attack: 0.048, decay: 0.20, sustain: 0.72, release: 0.30, gain: 0.20, mono: true },
      piano:       { osc: "triangle", filter: 3200, detune: 0, attack: 0.006, decay: 1.15, sustain: 0.24, release: 0.65, gain: 0.30, mono: false },
      guitar:      { osc: "triangle", filter: 2500, detune: 0, attack: 0.008, decay: 0.80, sustain: 0.15, release: 0.48, gain: 0.30, mono: false },
      ebass:       { osc: "sawtooth", filter: 480,  detune: 0, attack: 0.01,  decay: 0.45, sustain: 0.42, release: 0.24, gain: 0.32, mono: true },
      choir:       { osc: "triangle", filter: 1850, detune: 4, attack: 0.14,  decay: 0.22, sustain: 0.80, release: 0.48, gain: 0.24, mono: true }
    };

    const cfg = PRESETS[baseStyle] || PRESETS.piano;
    const isSeq = arpeggioStepMs > 0 && notes.length > 1;
    const stepSec = Math.max(0.015, arpeggioStepMs / 1000);
    const stepDur = Math.max(0.18, durationSec);
    const totalWindowSec = isSeq ? ((notes.length - 1) * arpeggioStepMs) / 1000 + stepDur : stepDur;
    const isMonoLegato = isSeq && (articulation === "legato" || (articulation === "auto" && cfg.mono && arpeggioStepMs >= 90));

    const tempGain = this.rawCtx.createGain();
    tempGain.gain.value = safeGainScale * (isSeq && !isMonoLegato ? (1 / Math.sqrt(Math.min(notes.length, 4))) : 1);
    tempGain.connect(this.masterGain);

    const tempSynth = new EarLabNativeSynth(this.rawCtx, tempGain, {
      oscType: cfg.osc,
      filterHz: cfg.filter,
      detuneSpread: cfg.detune,
      attack: Number.isFinite(envOverride?.attackSec) ? envOverride.attackSec : cfg.attack,
      decay: cfg.decay,
      sustain: cfg.sustain,
      release: Number.isFinite(envOverride?.releaseSec) ? envOverride.releaseSec : cfg.release,
      baseGain: cfg.gain,
      monophonic: isMonoLegato,
      onVoiceStart: (v) => this.registerVoice(v),
      onVoiceEnd: (v) => this.unregisterVoice(v)
    });

    const entry = { nativeSynth: tempSynth, gain: tempGain };
    this.activeDemoNodes.push(entry);

    const nowAt = this.getAudioTime();
    const leadAt = this.getScheduleLookaheadSec();
    const reqAt = Number.isFinite(envOverride?.atTime) ? envOverride.atTime : (nowAt + leadAt);
    const baseAt = Math.max(nowAt + 0.018, reqAt > nowAt + 30 ? (nowAt + leadAt) : reqAt);
    if (isSeq) {
      notes.forEach((n, idx) => {
        const isLast = idx === notes.length - 1;
        const d = isMonoLegato ? (isLast ? Math.max(stepDur * 0.85, stepSec * 1.5) : Math.max(0.14, stepSec * 1.02)) : stepDur;
        tempSynth.triggerAttackRelease([n], d, baseAt + idx * stepSec, 0.92, {
          ...(envOverride || {}),
          ...(isMonoLegato ? { legatoGroup: "melody" } : {})
        });
      });
    } else {
      tempSynth.triggerAttackRelease(notes, stepDur, baseAt, 0.92, envOverride);
    }

    setTimeout(() => {
      safeDisconnectAudioNode(tempGain);
      this.activeDemoNodes = this.activeDemoNodes.filter(item => item !== entry);
    }, (totalWindowSec + 0.95) * 1000);
  }

  /**
   * Kurzer, ungestimmter perkussiver Ersatzimpuls für abgedämpfte Saitenschläge (guitar-muted / guitar-muted-one),
   * solange die Gitarren-Samples noch nicht decodiert oder offline nicht verfügbar sind.
   */
  playMutedPercussiveFallback(shapedProfile, hitCount = 1, durationSec = 0.048, arpeggioStepMs = 0, safeGainScale = 1, envOverride = null) {
    const rawCtx = this.rawCtx;
    if (!rawCtx || !this.masterGain || typeof rawCtx.createBufferSource !== "function" || typeof rawCtx.createGain !== "function") {
      return;
    }
    const noiseBuf = this.getBreathNoiseBuffer();
    if (!noiseBuf) return;

    const count = Math.max(1, Number(hitCount) || 1);
    const isSeq = arpeggioStepMs > 0 && count > 1;
    const hits = isSeq ? count : 1;
    const stepSec = Math.max(0.012, arpeggioStepMs / 1000);
    const decaySec = Math.min(0.068, Math.max(0.032, Number(durationSec) || 0.048));
    const nowAt = this.getAudioTime();
    const leadAt = this.getScheduleLookaheadSec();
    const reqAt = Number.isFinite(envOverride?.atTime) ? envOverride.atTime : (nowAt + leadAt);
    const baseAt = Math.max(nowAt + 0.018, reqAt > nowAt + 30 ? (nowAt + leadAt) : reqAt);
    const peak = Math.min(0.48, Math.max(0.05, 0.34 * (shapedProfile?.gain || 0.85) * safeGainScale));
    const revAmt = Math.max(0, Math.min(0.35, (shapedProfile?.reverbSend ?? 0.2) * 0.6));

    const sources = [];
    const nodes = [];
    let cleaned = false;
    let cleanupTimer = null;
    const cleanup = (stopSources) => {
      if (cleaned) return;
      cleaned = true;
      if (cleanupTimer !== null) {
        clearTimeout(cleanupTimer);
        cleanupTimer = null;
      }
      if (stopSources) {
        sources.forEach(src => safeStopAudioNode(src));
      }
      sources.forEach(src => safeDisconnectAudioNode(src));
      nodes.forEach(node => safeDisconnectAudioNode(node));
      this.activeDemoNodes = this.activeDemoNodes.filter(item => item !== entry);
    };

    const entry = {
      customDemo: true,
      stop: () => cleanup(true)
    };
    this.activeDemoNodes.push(entry);

    const maxOffset = Math.max(0.05, (Number(noiseBuf.duration) || 1) - decaySec - 0.05);
    for (let i = 0; i < hits; i++) {
      const tHit = baseAt + i * stepSec;
      const src = rawCtx.createBufferSource();
      src.buffer = noiseBuf;

      const filter = typeof rawCtx.createBiquadFilter === "function" ? rawCtx.createBiquadFilter() : null;
      if (filter) {
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(1050, tHit);
        filter.Q.setValueAtTime(1.3, tHit);
      }

      const env = rawCtx.createGain();
      env.gain.setValueAtTime(0.0001, tHit);
      env.gain.linearRampToValueAtTime(peak, tHit + 0.003);
      env.gain.exponentialRampToValueAtTime(0.0001, tHit + decaySec);

      if (filter) {
        src.connect(filter);
        filter.connect(env);
        nodes.push(filter);
      } else {
        src.connect(env);
      }
      env.connect(this.masterGain);
      nodes.push(env);

      if (this.reverbSend && revAmt > 0.001) {
        const revGain = rawCtx.createGain();
        revGain.gain.setValueAtTime(revAmt, tHit);
        env.connect(revGain);
        revGain.connect(this.reverbSend);
        nodes.push(revGain);
      }

      const offset = ((i * 0.13 + (nowAt % 1) + 1) % maxOffset);
      try {
        src.start(tHit, offset, decaySec + 0.02);
      } catch (_) {
        try { src.start(tHit); } catch (_e) {}
        safeStopAudioNode(src, tHit + decaySec + 0.02);
      }
      sources.push(src);
    }

    const totalWindowSec = (hits - 1) * stepSec + decaySec;
    cleanupTimer = setTimeout(() => cleanup(false), Math.max(120, Math.round((totalWindowSec + 0.25) * 1000)));
  }

  /**
   * Spielt Begleit- oder Stimmführungs-Töne für den Einsing-Helfer direkt über den Master-Bus ab.
   */
  playWarmupNotes(soundMode, notes, durationSec = 0.85, isChordCue = false, layerChoirOnChord = false, options = null) {
    if (!this.isInitialized || !notes || notes.length === 0) return;
    const dur = Math.max(0.22, Number(durationSec) || 0.85);
    const mode = soundMode === "voice" || soundMode === "piano-voice" ? soundMode : "piano";
    const envOverride = options && typeof options === "object"
      ? {
          atTime: options.atTime,
          legatoGroup: options.legato === false
            ? null
            : (options.legato === "chord" || options.legato === "melody" ? options.legato : null)
        }
      : null;

    if (mode === "voice") {
      this.playInstrumentSample("choir", notes, dur, 0, isChordCue ? 0.72 : 0.88, envOverride);
      return;
    }

    this.playInstrumentSample("piano", notes, dur, 0, isChordCue ? 0.80 : 0.90, envOverride);
    if (mode === "piano-voice" && (!isChordCue || layerChoirOnChord)) {
      this.playInstrumentSample("choir", notes, Math.max(0.32, dur * 1.06), 0, isChordCue ? 0.44 : 0.56, envOverride);
    }
  }

  /**
   * Atem-Cues für den Einsing-Helfer: Jede Atemphase hat einen eigenen, klar unterscheidbaren Klang.
   * - inhale: aufsteigendes Glocken-Signal (Grundton → Quinte) + anschwellender Luft-/Klangteppich
   * - hold:   einzelner Klangschalen-Schlag + ruhiger, unbewegter Halteton
   * - exhale: absteigendes Glocken-Signal (Quinte → Grundton) + sich schließender, leiser werdender Teppich
   * - rest:   weicher, kurzer Holzton (Marimba-artig) – danach Stille zum Lösen
   * Die Signaltöne liegen bewusst im Mittenbereich (C4–G6), damit sie auch über Handy-Lautsprecher hörbar sind.
   */
  playWarmupBreathCue(phase, baseNoteOrMidi, durationSec = 4.0) {
    if (!this.isInitialized || !this.masterGain || !this.rawCtx) return;
    const baseMidi = EarLabSampledInstrument.noteToMidi(baseNoteOrMidi);
    if (baseMidi === null) return;
    const voice = this.createWarmupBreathCueVoice();
    if (!voice) return;
    const { rawCtx } = voice;
    const dur = Math.max(0.4, Number(durationSec) || 4.0);
    const t0 = (rawCtx.currentTime || 0) + 0.025;
    const tEnd = t0 + dur;
    const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
    let tailSec = 0.4;

    if (phase === "inhale") {
      this.addBreathBell(voice, hz(baseMidi + 36), t0, 0.21, 1.3);
      this.addBreathBell(voice, hz(baseMidi + 43), t0 + 0.2, 0.24, 1.6);
      // Luft strömt ein: Rauschen wird lauter und heller
      this.addBreathNoiseBed(voice, t0 + 0.12, tEnd, {
        fromHz: 420, toHz: 1700, peak: 0.075, peakFrac: 0.86, shape: "swell"
      });
      this.addBreathPadBed(voice, [hz(baseMidi + 12), hz(baseMidi + 19)], t0 + 0.1, tEnd, {
        fromHz: 260, toHz: 1150, peak: 0.20, peakFrac: 0.84, shape: "swell"
      });
      tailSec = 1.7;
    } else if (phase === "hold") {
      this.addBreathBowl(voice, hz(baseMidi + 31), t0, 0.26, Math.min(6.0, Math.max(2.0, dur * 0.85)));
      this.addBreathPadBed(voice, [hz(baseMidi + 24), hz(baseMidi + 31)], t0 + 0.25, tEnd, {
        fromHz: 900, toHz: 900, peak: 0.045, peakFrac: 0.12, shape: "flat", oscType: "sine"
      });
      tailSec = Math.min(6.0, Math.max(2.0, dur * 0.85)) + 0.3;
    } else if (phase === "exhale") {
      this.addBreathBell(voice, hz(baseMidi + 43), t0, 0.24, 1.3);
      this.addBreathBell(voice, hz(baseMidi + 36), t0 + 0.2, 0.21, 1.6);
      // Luft strömt aus: warmer Teppich wird dunkler und leiser
      this.addBreathPadBed(voice, [hz(baseMidi + 12), hz(baseMidi + 24)], t0 + 0.08, tEnd, {
        fromHz: 1150, toHz: 260, peak: 0.22, peakFrac: 0.14, shape: "fade"
      });
      this.addBreathNoiseBed(voice, t0 + 0.08, Math.min(tEnd, t0 + 0.08 + Math.max(1.2, dur * 0.35)), {
        fromHz: 1500, toHz: 450, peak: 0.03, peakFrac: 0.12, shape: "fade"
      });
      tailSec = 1.7;
    } else if (phase === "rest") {
      this.addBreathWoodTone(voice, hz(baseMidi + 24), t0, 0.22);
      this.addBreathWoodTone(voice, hz(baseMidi + 12), t0 + 0.012, 0.12);
      tailSec = 1.3;
    } else {
      return;
    }

    this.finishWarmupBreathCueVoice(voice, Math.max(dur, tailSec));
  }

  /** Kurzer, knackiger „F!“-Impuls (Luftstoß + tiefer Schub) für die Zwerchfell-Impulse. */
  playWarmupBreathPulse(baseNoteOrMidi, accent = false) {
    if (!this.isInitialized || !this.masterGain || !this.rawCtx) return;
    const baseMidi = EarLabSampledInstrument.noteToMidi(baseNoteOrMidi);
    if (baseMidi === null) return;
    const voice = this.createWarmupBreathCueVoice({ reverb: false });
    if (!voice) return;
    const { rawCtx } = voice;
    const t0 = (rawCtx.currentTime || 0) + 0.015;
    const level = accent ? 1.0 : 0.78;

    // Luftstoß
    const noise = this.createBreathNoiseSource(voice);
    const bp = rawCtx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 1.1;
    bp.frequency.setValueAtTime(accent ? 2100 : 1700, t0);
    bp.frequency.exponentialRampToValueAtTime(900, t0 + 0.11);
    const ng = rawCtx.createGain();
    ng.gain.setValueAtTime(0.0001, t0);
    ng.gain.linearRampToValueAtTime(0.34 * level, t0 + 0.006);
    ng.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.13);
    noise.connect(bp);
    bp.connect(ng);
    ng.connect(voice.outGain);
    noise.start(t0);
    noise.stop(t0 + 0.16);
    voice.stopNodes.push(noise);
    voice.cleanupNodes.push(noise, bp, ng);

    // Tiefer Schub (kurz nach unten gleitend), eine Oktave über dem Atem-Grundton
    const osc = rawCtx.createOscillator();
    osc.type = "sine";
    const f = 440 * Math.pow(2, (baseMidi + 12 - 69) / 12);
    osc.frequency.setValueAtTime(f * 1.9, t0);
    osc.frequency.exponentialRampToValueAtTime(f, t0 + 0.05);
    const og = rawCtx.createGain();
    og.gain.setValueAtTime(0.0001, t0);
    og.gain.linearRampToValueAtTime(0.42 * level, t0 + 0.005);
    og.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.17);
    osc.connect(og);
    og.connect(voice.outGain);
    osc.start(t0);
    osc.stop(t0 + 0.2);
    voice.stopNodes.push(osc);
    voice.cleanupNodes.push(osc, og);

    this.finishWarmupBreathCueVoice(voice, 0.25);
  }

  /** Leiser „Tropfen“-Tick zur Orientierung in sehr langen Ausatem-Phasen. */
  playWarmupBreathTick(baseNoteOrMidi) {
    if (!this.isInitialized || !this.masterGain || !this.rawCtx) return;
    const baseMidi = EarLabSampledInstrument.noteToMidi(baseNoteOrMidi);
    if (baseMidi === null) return;
    const voice = this.createWarmupBreathCueVoice();
    if (!voice) return;
    const { rawCtx } = voice;
    const t0 = (rawCtx.currentTime || 0) + 0.015;
    const f = 440 * Math.pow(2, (baseMidi + 48 - 69) / 12);
    const osc = rawCtx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(f * 1.35, t0);
    osc.frequency.exponentialRampToValueAtTime(f, t0 + 0.035);
    const g = rawCtx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.12, t0 + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0006, t0 + 0.22);
    osc.connect(g);
    g.connect(voice.outGain);
    osc.start(t0);
    osc.stop(t0 + 0.25);
    voice.stopNodes.push(osc);
    voice.cleanupNodes.push(osc, g);
    this.finishWarmupBreathCueVoice(voice, 0.3);
  }

  createWarmupBreathCueVoice(options = {}) {
    const rawCtx = this.rawCtx;
    if (!rawCtx || !this.masterGain) return null;
    const outGain = rawCtx.createGain();
    outGain.gain.value = 1;
    outGain.connect(this.masterGain);
    const cleanupNodes = [outGain];
    if (options.reverb !== false && this.pianoReverbDamp) {
      const wetMix = Number.isFinite(this.instrumentReverbMix?.strings)
        ? Math.max(0, Math.min(0.30, this.instrumentReverbMix.strings * 0.7))
        : 0.22;
      if (wetMix > 0.005) {
        const send = rawCtx.createGain();
        send.gain.value = wetMix;
        outGain.connect(send);
        send.connect(this.pianoReverbDamp);
        cleanupNodes.push(send);
      }
    }
    // envGain = Ausgangsregler, über den stopBreathEntryNow() knacksfrei ausblendet
    return { rawCtx, outGain, envGain: outGain, stopNodes: [], cleanupNodes, stopped: false, cleanupTimer: null };
  }

  finishWarmupBreathCueVoice(voice, totalSec) {
    const entry = { breathVoice: voice };
    this.activeDemoNodes.push(entry);
    voice.cleanupTimer = setTimeout(() => {
      if (voice.stopped) return;
      voice.stopped = true;
      voice.cleanupNodes.forEach(node => { safeDisconnectAudioNode(node); });
      this.activeDemoNodes = this.activeDemoNodes.filter(item => item !== entry);
    }, (totalSec + 0.5) * 1000);
  }

  getBreathNoiseBuffer() {
    if (this._breathNoiseBuffer && this._breathNoiseBuffer.sampleRate === this.rawCtx.sampleRate) {
      return this._breathNoiseBuffer;
    }
    const rawCtx = this.rawCtx;
    const len = Math.floor(rawCtx.sampleRate * 2);
    const buf = rawCtx.createBuffer(1, len, rawCtx.sampleRate);
    const data = buf.getChannelData(0);
    // Leicht gefärbtes (rosa-artiges) Rauschen klingt weicher als weißes Rauschen
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.0990460;
      b1 = 0.96300 * b1 + white * 0.2965164;
      b2 = 0.57000 * b2 + white * 1.0526913;
      data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.18;
    }
    this._breathNoiseBuffer = buf;
    return buf;
  }

  createBreathNoiseSource(voice) {
    const src = voice.rawCtx.createBufferSource();
    src.buffer = this.getBreathNoiseBuffer();
    src.loop = true;
    return src;
  }

  /** Weicher Glockenton (leicht obertonreich, schnell ausklingend). */
  addBreathBell(voice, freq, at, level, decaySec) {
    const { rawCtx } = voice;
    const partials = [
      { ratio: 1, gain: 1, decay: 1 },
      { ratio: 2.0, gain: 0.28, decay: 0.55 },
      { ratio: 3.01, gain: 0.10, decay: 0.35 },
      { ratio: 4.2, gain: 0.05, decay: 0.22 }
    ];
    partials.forEach(p => {
      const osc = rawCtx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq * p.ratio, at);
      const g = rawCtx.createGain();
      const d = Math.max(0.12, decaySec * p.decay);
      g.gain.setValueAtTime(0.0001, at);
      g.gain.linearRampToValueAtTime(level * p.gain, at + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0005, at + d);
      osc.connect(g);
      g.connect(voice.outGain);
      osc.start(at);
      osc.stop(at + d + 0.05);
      voice.stopNodes.push(osc);
      voice.cleanupNodes.push(osc, g);
    });
  }

  /** Klangschale: unharmonische Teiltöne mit leichter Schwebung, lang ausklingend. */
  addBreathBowl(voice, freq, at, level, decaySec) {
    const { rawCtx } = voice;
    const partials = [
      { ratio: 1, gain: 0.62, decay: 1 },
      { ratio: 1.0035, gain: 0.38, decay: 0.95 },
      { ratio: 2.71, gain: 0.30, decay: 0.6 },
      { ratio: 5.15, gain: 0.08, decay: 0.3 }
    ];
    partials.forEach(p => {
      const osc = rawCtx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq * p.ratio, at);
      const g = rawCtx.createGain();
      const d = Math.max(0.3, decaySec * p.decay);
      g.gain.setValueAtTime(0.0001, at);
      g.gain.linearRampToValueAtTime(level * p.gain, at + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0004, at + d);
      osc.connect(g);
      g.connect(voice.outGain);
      osc.start(at);
      osc.stop(at + d + 0.05);
      voice.stopNodes.push(osc);
      voice.cleanupNodes.push(osc, g);
    });
  }

  /** Weicher, kurzer Holzton (Marimba-artig) für „Lösen“. */
  addBreathWoodTone(voice, freq, at, level) {
    const { rawCtx } = voice;
    const partials = [
      { ratio: 1, gain: 1, decay: 0.95 },
      { ratio: 3.93, gain: 0.16, decay: 0.18 },
      { ratio: 9.2, gain: 0.03, decay: 0.06 }
    ];
    partials.forEach(p => {
      const osc = rawCtx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq * p.ratio, at);
      const g = rawCtx.createGain();
      const d = Math.max(0.05, p.decay);
      g.gain.setValueAtTime(0.0001, at);
      g.gain.linearRampToValueAtTime(level * p.gain, at + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0005, at + d);
      osc.connect(g);
      g.connect(voice.outGain);
      osc.start(at);
      osc.stop(at + d + 0.05);
      voice.stopNodes.push(osc);
      voice.cleanupNodes.push(osc, g);
    });
  }

  /**
   * Lautstärke-Hüllkurve für Klangteppiche.
   * shape "swell": langsam anschwellen bis peakFrac, dann kurz ausblenden
   * shape "fade":  schnell einblenden bis peakFrac, dann langsam leiser werden
   * shape "flat":  einblenden, gleichbleibend halten, am Ende ausblenden
   */
  applyBreathBedEnvelope(param, from, to, peak, peakFrac, shape) {
    const dur = Math.max(0.2, to - from);
    const peakAt = from + dur * Math.max(0.05, Math.min(0.95, peakFrac));
    const releaseSec = Math.min(0.45, dur * 0.12);
    param.setValueAtTime(0.0001, from);
    if (shape === "swell") {
      param.linearRampToValueAtTime(peak * 0.25, from + (peakAt - from) * 0.3);
      param.linearRampToValueAtTime(peak, peakAt);
      param.linearRampToValueAtTime(0.0001, to);
    } else if (shape === "fade") {
      param.linearRampToValueAtTime(peak, peakAt);
      param.linearRampToValueAtTime(peak * 0.35, Math.max(peakAt + 0.02, to - releaseSec));
      param.linearRampToValueAtTime(0.0001, to);
    } else {
      param.linearRampToValueAtTime(peak, peakAt);
      param.setValueAtTime(peak, Math.max(peakAt + 0.02, to - releaseSec));
      param.linearRampToValueAtTime(0.0001, to);
    }
  }

  addBreathNoiseBed(voice, from, to, opts) {
    const { rawCtx } = voice;
    if (to - from < 0.2) return;
    const src = this.createBreathNoiseSource(voice);
    const bp = rawCtx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 0.85;
    bp.frequency.setValueAtTime(opts.fromHz, from);
    bp.frequency.exponentialRampToValueAtTime(opts.toHz, to);
    const g = rawCtx.createGain();
    this.applyBreathBedEnvelope(g.gain, from, to, opts.peak, opts.peakFrac, opts.shape);
    src.connect(bp);
    bp.connect(g);
    g.connect(voice.outGain);
    src.start(from, Math.random() * 1.5);
    src.stop(to + 0.05);
    voice.stopNodes.push(src);
    voice.cleanupNodes.push(src, bp, g);
  }

  addBreathPadBed(voice, freqs, from, to, opts) {
    const { rawCtx } = voice;
    if (to - from < 0.2) return;
    const lp = rawCtx.createBiquadFilter();
    lp.type = "lowpass";
    lp.Q.value = 0.6;
    lp.frequency.setValueAtTime(opts.fromHz, from);
    if (opts.toHz !== opts.fromHz) lp.frequency.exponentialRampToValueAtTime(opts.toHz, to);
    const g = rawCtx.createGain();
    this.applyBreathBedEnvelope(g.gain, from, to, opts.peak, opts.peakFrac, opts.shape);
    lp.connect(g);
    g.connect(voice.outGain);
    voice.cleanupNodes.push(lp, g);
    const perFreq = 1 / Math.max(1, freqs.length);
    freqs.forEach((f, idx) => {
      const layers = opts.oscType === "sine"
        ? [{ type: "sine", detune: 0, gain: 1 }]
        : [
            { type: "sine", detune: 0, gain: 0.55 },
            { type: "triangle", detune: -4, gain: 0.3 },
            { type: "triangle", detune: 4, gain: 0.3 }
          ];
      layers.forEach(layer => {
        const osc = rawCtx.createOscillator();
        osc.type = layer.type;
        osc.frequency.setValueAtTime(f, from);
        osc.detune.setValueAtTime(layer.detune, from);
        const lg = rawCtx.createGain();
        lg.gain.value = layer.gain * perFreq * (idx === 0 ? 1 : 0.8);
        osc.connect(lg);
        lg.connect(lp);
        osc.start(from);
        osc.stop(to + 0.05);
        voice.stopNodes.push(osc);
        voice.cleanupNodes.push(osc, lg);
      });
    });
  }

  /**
   * Spielt einen warmen, stufenlosen Vokal-Glide (Sirenenübung) entlang gegebener Waypoints.
   * waypoints: [{ tFrac: 0..1, midi: number }, ...]
   */
  playWarmupSirenGlide(waypoints, durationSec = 4.2, options = {}) {
    if (!this.isInitialized || !this.masterGain || !this.rawCtx) return;
    if (!Array.isArray(waypoints) || waypoints.length < 2) return;

    const rawCtx = this.rawCtx;
    const dur = Math.max(0.8, Number(durationSec) || 4.2);
    const startAt = Number.isFinite(options.atTime)
      ? Math.max((rawCtx.currentTime || 0) + 0.02, options.atTime)
      : ((rawCtx.currentTime || 0) + 0.03);
    const endAt = startAt + dur;

    const evalMidiAt = (frac) => {
      const f = Math.max(0, Math.min(1, frac));
      for (let i = 0; i < waypoints.length - 1; i++) {
        const a = waypoints[i];
        const b = waypoints[i + 1];
        if (f <= b.tFrac || i === waypoints.length - 2) {
          const span = Math.max(0.0001, b.tFrac - a.tFrac);
          const u = Math.max(0, Math.min(1, (f - a.tFrac) / span));
          // Weiche S-Kurve an Gipfel- und Talpunkten
          const ease = 0.5 - 0.5 * Math.cos(Math.PI * u);
          return a.midi + (b.midi - a.midi) * ease;
        }
      }
      return waypoints[waypoints.length - 1].midi;
    };

    const midiToHz = (m) => 440 * Math.pow(2, (m - 69) / 12);
    const sampleSteps = 32;
    const startHz = Math.max(60, midiToHz(evalMidiAt(0)));

    const filter = rawCtx.createBiquadFilter();
    filter.type = "lowpass";
    filter.Q.value = 0.75;
    filter.frequency.setValueAtTime(Math.min(2200, Math.max(360, startHz * 2.9)), startAt);

    const envGain = rawCtx.createGain();
    const peakGain = 0.28;
    const attackSec = Math.min(0.28, dur * 0.12);
    const releaseSec = Math.min(0.35, dur * 0.14);
    envGain.gain.setValueAtTime(0.0001, startAt);
    envGain.gain.linearRampToValueAtTime(peakGain, startAt + attackSec);
    envGain.gain.setValueAtTime(peakGain * 0.94, Math.max(startAt + attackSec + 0.02, endAt - releaseSec));
    envGain.gain.linearRampToValueAtTime(0.0001, Math.max(startAt + attackSec + 0.04, endAt - 0.01));
    envGain.gain.linearRampToValueAtTime(0, endAt);

    filter.connect(envGain);
    envGain.connect(this.masterGain);

    let reverbSendGain = null;
    const wetMix = Number.isFinite(this.instrumentReverbMix?.voice)
      ? Math.max(0.10, Math.min(0.32, this.instrumentReverbMix.voice * 0.72))
      : 0.22;
    if (this.pianoReverbDamp && wetMix > 0.005) {
      reverbSendGain = rawCtx.createGain();
      reverbSendGain.gain.value = wetMix;
      envGain.connect(reverbSendGain);
      reverbSendGain.connect(this.pianoReverbDamp);
    }

    const oscSpecs = [
      { type: "sine", mult: 1.0, gain: 0.64 },
      { type: "triangle", mult: 0.999, gain: 0.20 },
      { type: "sine", mult: 2.0, gain: 0.14 }
    ];
    const stopNodes = [];
    const cleanupNodes = [filter, envGain];
    if (reverbSendGain) cleanupNodes.push(reverbSendGain);

    oscSpecs.forEach(spec => {
      const osc = rawCtx.createOscillator();
      osc.type = spec.type;
      osc.frequency.setValueAtTime(startHz * spec.mult, startAt);
      for (let s = 1; s <= sampleSteps; s++) {
        const frac = s / sampleSteps;
        const t = startAt + frac * dur;
        const hz = Math.max(55, midiToHz(evalMidiAt(frac)));
        osc.frequency.exponentialRampToValueAtTime(hz * spec.mult, t);
        if (spec.mult === 1.0) {
          filter.frequency.exponentialRampToValueAtTime(Math.min(2400, Math.max(360, hz * 2.9)), t);
        }
      }
      const layerGain = rawCtx.createGain();
      layerGain.gain.value = spec.gain;
      osc.connect(layerGain);
      layerGain.connect(filter);
      stopNodes.push(osc);
      cleanupNodes.push(osc, layerGain);
    });

    const breathVoice = { rawCtx, envGain, stopNodes, cleanupNodes, stopped: false, cleanupTimer: null };
    const entry = { breathVoice };
    this.activeDemoNodes.push(entry);

    stopNodes.forEach(osc => {
      osc.start(startAt);
      osc.stop(endAt + 0.05);
    });

    breathVoice.cleanupTimer = setTimeout(() => {
      if (breathVoice.stopped) return;
      breathVoice.stopped = true;
      cleanupNodes.forEach(node => { safeDisconnectAudioNode(node); });
      this.activeDemoNodes = this.activeDemoNodes.filter(item => item !== entry);
    }, (Math.max(0, endAt - (rawCtx.currentTime || 0)) + 0.35) * 1000);
  }

  /**
   * Spielt eine weiche Streicher-Grundtonfläche ab und lässt nach definierter Verzögerung
   * den gesuchten Intervallton auf dem Klavier darüber erklingen.
   */
  playDroneIntervalCue(padNotes, pianoNotes, options = {}) {
    if (!this.isInitialized || !Array.isArray(padNotes) || padNotes.length === 0) return;
    const currentId = this.playbackId;
    const padDurSec = Math.max(1.0, Number(options.padDurSec) || 2.8);
    const delayMs = Math.max(0, Math.round(Number(options.delayMs ?? 1100)));
    const pianoDurSec = Math.max(0.35, Number(options.pianoDurSec) || 1.35);
    const padGainScale = Number.isFinite(options.padGainScale) ? options.padGainScale : this.dronePadGainScale;
    const pianoGainScale = Number.isFinite(options.pianoGainScale) ? options.pianoGainScale : this.droneToneGainScale;

    this.playInstrumentSample("strings", padNotes, padDurSec, 0, padGainScale, {
      attackSec: 0.14,
      releaseSec: 0.85
    });

    if (Array.isArray(pianoNotes) && pianoNotes.length > 0) {
      this.registerTimer(() => {
        if (!this.isInitialized || this.playbackId !== currentId) return;
        options.onTargetStart?.();
        this.playInstrumentSample("piano", pianoNotes, pianoDurSec, 0, pianoGainScale);
      }, delayMs);
    }
  }

  /**
   * Intonations-Trainer (js/intonation.js): Bezugsklang (Bordun bzw. Akkord) und Zielton als
   * exakte Frequenzen. Bewusst ohne Chorus-Verstimmung (detuneSpread 0), Vibrato und Samples,
   * damit Abweichungen ab 5 Cent als Schwebung hörbar bleiben. Obertonreicher, gefilterter
   * Sägezahn, weil die Schwebungen bei Quinten & Terzen zwischen den Obertönen entstehen.
   */
  playIntonationCue(options = {}) {
    if (!this.isInitialized || !this.masterGain || !this.rawCtx) return;
    const refFreqs = (Array.isArray(options.refFreqs) ? options.refFreqs : [])
      .filter(f => Number.isFinite(f) && f > 20 && f < 5000);
    const targetHz = Number(options.targetHz);
    const hasTarget = Number.isFinite(targetHz) && targetHz > 20 && targetHz < 5000;
    if (refFreqs.length === 0 && !hasTarget) return;

    const startAt = this.getAudioTime() + this.getScheduleLookaheadSec();
    const refDurSec = Math.max(0.6, Math.min(8, Number(options.refDurSec) || 3.2));
    const targetDelaySec = Math.max(0, Math.min(4, Number(options.targetDelaySec) || 0));
    const targetDurSec = Math.max(0.4, Math.min(6, Number(options.targetDurSec) || 2.0));
    const voiceHooks = {
      onVoiceStart: (v) => this.registerVoice(v),
      onVoiceEnd: (v) => this.unregisterVoice(v)
    };
    const addSynth = (freqs, when, durSec, synthOpts) => {
      const outGain = this.rawCtx.createGain();
      outGain.gain.value = 1;
      outGain.connect(this.masterGain);
      const synth = new EarLabNativeSynth(this.rawCtx, outGain, {
        oscType: "sawtooth",
        detuneSpread: 0,
        maxPolyphony: 6,
        ...synthOpts,
        ...voiceHooks
      });
      const entry = { nativeSynth: synth, gain: outGain };
      this.activeDemoNodes.push(entry);
      synth.triggerAttackRelease(freqs, durSec, when, 1.0);
      const cleanupMs = Math.round((when - this.getAudioTime() + durSec + (synthOpts.release || 0.5) + 0.5) * 1000);
      setTimeout(() => {
        safeDisconnectAudioNode(outGain);
        this.activeDemoNodes = this.activeDemoNodes.filter(item => item !== entry);
      }, Math.max(400, cleanupMs));
    };

    if (refFreqs.length > 0) {
      // Bordun/Akkord: weicher Einsatz, dunkler gefiltert, leiser als der Zielton
      addSynth(refFreqs, startAt, refDurSec, {
        filterHz: 1500, attack: 0.22, decay: 0.3, sustain: 0.9, release: 0.55, baseGain: 0.12
      });
    }
    if (hasTarget) {
      addSynth([targetHz], startAt + targetDelaySec, targetDurSec, {
        filterHz: 2600, attack: 0.07, decay: 0.2, sustain: 0.88, release: 0.4, baseGain: 0.085
      });
    }
  }

  /**
   * Spielt eine weiche Streicher-Fläche auf dem Bezugsgrundton (z. B. unter Modi-Übungen).
   */
  playRootPad(padNotes, durSec, options = {}) {
    if (!this.isInitialized || !Array.isArray(padNotes) || padNotes.length === 0) return;
    const gainScale = Number.isFinite(options.gainScale) ? options.gainScale : this.dronePadGainScale * 0.75;
    this.playInstrumentSample("strings", padNotes, Math.max(1.0, Number(durSec) || 3), 0, gainScale, {
      attackSec: 0.3,
      releaseSec: 1.0
    });
  }

  getActiveChordStems() {
    return ["piano", "guitar", "strings", "brass", "voice"].filter(k => (this.stemLevels[k] || 0) > 0.005);
  }

  getVoiceDictationMixStatus() {
    if (this.getActiveChordStems().length) return "ready";
    return this.stemLevels.bass > 0.005 ? "needs-chord-stem" : "muted";
  }

  /**
   * Spielt einen Schritt ausschließlich über die aktuell im Mixer aktiven Kanäle (> 0 %) ab.
   * Stumme Spuren erzeugen keine AudioNodes und verbrauchen 0 % CPU.
   */
  playStep(notes, durationSec = 1.2, bassNote = null, _mode = "cadence", timingOpts = null) {
    if (!this.isInitialized || !this.rawCtx) return;
    if ((this.rawCtx.state === "suspended" || this.rawCtx.state === "interrupted") && typeof this.rawCtx.resume === "function") {
      try { Promise.resolve(this.rawCtx.resume()).catch(() => {}); } catch (_) {}
    }

    const now = this.rawCtx.currentTime || 0;
    const lead = this.getScheduleLookaheadSec();
    const rawRequested = Number.isFinite(timingOpts?.atTime) ? timingOpts.atTime : (now + lead);
    // Schutz gegen Uhr-Mismatch (z. B. Fallback-Date.now() vor Context-Start)
    const safeRequested = rawRequested > now + 30 ? (now + lead) : rawRequested;
    const phrasing = planStepPhrasing(_mode, durationSec, timingOpts);
    const at = Math.max(now + 0.018, safeRequested + (phrasing?.delay || 0));
    const velScale = Number.isFinite(timingOpts?.velocity) ? Math.max(0.08, Math.min(1, timingOpts.velocity)) : 1;
    const minDur = timingOpts ? 0.14 : 0.2;
    const dur = Math.max(minDur, durationSec * (phrasing?.gate ?? 1));
    const hasNotes = Array.isArray(notes) && notes.length > 0;
    const exactVoices = timingOpts?.exactVoices === true;
    const hasBass = Boolean(bassNote && this.bass && (this.stemLevels.bass || 0) > 0.005);
    const uniqNotes = hasNotes ? [...new Set(notes)] : [];
    // Bei Diktaten muss der notierte Bass auch ohne Bassspur und Klavier erklingen.
    if (exactVoices && !hasBass && bassNote && !uniqNotes.includes(bassNote)) uniqNotes.unshift(bassNote);
    // level macht nur leiser: Die Anschlagsfarbe (velocity) bleibt, etwa für eine Begleitung unter der Melodie
    const level = Number.isFinite(timingOpts?.level) ? Math.max(0.05, Math.min(1.5, timingOpts.level)) : 1;
    const chordVel = (uniqNotes.length > 0 ? Math.min(1, 1.02 / Math.sqrt(uniqNotes.length)) * velScale : velScale) * level;

    let harmonicVoices = null;
    if (_mode === "interval-harmonic" && uniqNotes.length === 2) {
      const sorted = uniqNotes.slice().sort(
        (a, b) => EarLabSampledInstrument.noteToMidi(a) - EarLabSampledInstrument.noteToMidi(b)
      );
      const onsetGapSec = phrasing ? 0.006 : 0.022;
      harmonicVoices = [
        { note: sorted[0], dur, at, vel: (phrasing ? .82 : .50) * velScale },
        { note: sorted[1], dur: Math.max(0.2, dur - onsetGapSec), at: at + onsetGapSec, vel: (phrasing ? .91 : 1) * velScale }
      ];
    }

    const legatoMode = timingOpts?.legato === false
      ? null
      : (timingOpts?.legato === "chord" || timingOpts?.legato === "melody"
          ? timingOpts.legato
          : (timingOpts?.legato === true
              ? (uniqNotes.length <= 1 ? "melody" : "chord")
              : (_mode === "cadence" && uniqNotes.length >= 2 ? "chord" : null)));
    const hasExplicitDynamic = Number.isFinite(timingOpts?.velocity);
    // Beim Artikulationsvergleich darf der Ausklang die Pause nicht überdecken; die klingende Antwort bestimmt ihn je Ton selbst.
    const releaseSec = timingOpts?.staccato === true ? 0.06 : timingOpts?.releaseSec;
    const hasExplicitRelease = Number.isFinite(releaseSec);
    const envOverride = (legatoMode || hasExplicitDynamic || hasExplicitRelease)
      ? {
          ...(hasExplicitRelease ? { releaseSec } : {}),
          ...(legatoMode ? { legatoGroup: legatoMode } : {}),
          // Ausdrücklich angegebene Spieldynamik wählt bei Instrumenten mit Velocity-Layern die Anschlagsfarbe
          ...(hasExplicitDynamic ? { dynamic: velScale } : {})
        }
      : null;

    // Nur aktive Stems (> 0,5 %) auslösen; im Mehr-Instrumenten-Zusammenspiel feiner menschlicher Ensemble-Versatz
    const activeChordStems = hasNotes ? this.getActiveChordStems() : [];
    const totalActiveStems = activeChordStems.length + (hasBass ? 1 : 0);
    // Bei rhythmischen Melodien bleibt der Ensemble-Versatz besonders straff, bei Akkorden/Kadenzen organisch
    const ensembleScale = !exactVoices && totalActiveStems >= 2
      ? (_mode === "melody-note" ? 0.35 : 1.0)
      : 0;
    const sampleEnsembleOffsetSec = (stemKey) => {
      if (ensembleScale <= 0) return 0;
      const range = SAMPLED_STEM_CONFIG[stemKey]?.ensembleRangeMs || [0, 6];
      const random = phrasing ? phraseRandom(phrasing.index, stemKey) : Math.random;
      const ms = (range[0] + triRand01(random) * (range[1] - range[0])) * ensembleScale;
      return ms / 1000;
    };

    // Ist die Bass-Spur stumm, übernimmt das Klavier den Basston als linke Hand (sonst klingen Kadenzen
    // im Standard-Mix nur in der Mittellage). Lautstärke bleibt die der Akkordtöne.
    // Spielt ein anderes Instrument allein, übernimmt es den Basston genauso.
    const bassCarrier = activeChordStems.includes("piano") ? "piano"
      : (activeChordStems.length === 1 ? activeChordStems[0] : null);
    const leftHandNote = !hasBass && !harmonicVoices && bassNote && hasNotes
      && timingOpts?.pianoBass !== false
      && bassCarrier && !uniqNotes.includes(bassNote)
      ? bassNote
      : null;

    // In Kadenzen greift die Gitarre echte Gitarren-Akkorde (eigener Griff über 4–6 Saiten, angeschlagen)
    // statt der Klavier-Lage; ohne passenden Griff spielt sie die übergebenen Töne
    // Beim Instrumentenwechsel bleiben Lage, Stimmen und Bass der Aufgabe auch im Vergleich erhalten.
    const rotating = typeof INSTRUMENT_ROTATION_TRIMS !== "undefined" && this.stemTrims === INSTRUMENT_ROTATION_TRIMS;
    const guitarVoicing = !rotating && !harmonicVoices && _mode === "cadence" && timingOpts?.guitarVoicing !== false
      && uniqNotes.length >= 3 && activeChordStems.includes("guitar")
      ? getGuitarChordVoicing(uniqNotes, bassNote)
      : null;

    if (hasNotes) {
      activeChordStems.forEach(stemKey => {
        const inst = this[stemKey];
        if (!inst) return;
        const stemOffset = sampleEnsembleOffsetSec(stemKey);
        let env = phraseEnvelope(inst, stemKey, phrasing, envOverride, at + stemOffset, dur, timingOpts?.velocity, this);
        if (rotating) {
          env = { ...env, rotationGain: midi => rotationNoteGain(stemKey, midi, _mode, timingOpts?.phrase, dur) };
        }
        if (harmonicVoices) {
          const extra = phrasing && stemKey === "guitar" ? .006 : 0;
          harmonicVoices.forEach((v, i) => inst.triggerAttackRelease([v.note], v.dur - i * extra,
            v.at + stemOffset + i * extra, v.vel, env));
        } else if (stemKey === "guitar" && guitarVoicing) {
          const guitarVel = Math.min(1, 1.02 / Math.sqrt(guitarVoicing.length)) * velScale;
          inst.triggerAttackRelease(guitarVoicing, dur, at + stemOffset, guitarVel, env);
        } else {
          const stemNotes = stemKey === bassCarrier && leftHandNote ? [leftHandNote, ...uniqNotes] : uniqNotes;
          inst.triggerAttackRelease(stemNotes, dur, at + stemOffset, chordVel, env);
        }
      });
    }

    if (hasBass) {
      const bassOffset = sampleEnsembleOffsetSec("bass");
      const bassEnv = phraseEnvelope(this.bass, "bass", phrasing, legatoMode ? { legatoGroup: legatoMode } : null,
        at + bassOffset, dur, timingOpts?.velocity);
      this.bass.triggerAttackRelease(bassNote, dur, at + bassOffset, 0.95 * velScale, bassEnv);
    }
  }

  registerScheduledPercNode(src, gain, startAt, tag = null, extraNodes = []) {
    if (!src) return null;
    const entry = { src, gain, startAt: Number(startAt) || 0, tag, extraNodes };
    this.scheduledPercNodes.push(entry);
    return entry;
  }

  unregisterScheduledPercNode(entry) {
    if (!entry) return;
    this.scheduledPercNodes = this.scheduledPercNodes.filter(item => item !== entry);
  }

  /**
   * Bricht noch nicht gestartete, vorausgeplante Percussion-Clicks (z. B. Metronom-Lookahead) sauber ab.
   */
  cancelPendingPercussion(tag = null, afterTimeSec = null) {
    if (!Array.isArray(this.scheduledPercNodes) || this.scheduledPercNodes.length === 0) return;
    const now = this.rawCtx?.currentTime || 0;
    const cutoff = Number.isFinite(afterTimeSec) ? afterTimeSec : (now + 0.004);
    const keep = [];
    for (const entry of this.scheduledPercNodes) {
      const matchesTag = !tag || entry.tag === tag;
      if (matchesTag && entry.startAt > cutoff) {
        try { entry.src?.stop?.(now); } catch (_) {}
        try { entry.src?.disconnect?.(); } catch (_) {}
        try { entry.gain?.disconnect?.(); } catch (_) {}
        if (Array.isArray(entry.extraNodes)) {
          entry.extraNodes.forEach(n => { try { n?.disconnect?.(); } catch (_) {} });
        }
      } else {
        keep.push(entry);
      }
    }
    this.scheduledPercNodes = keep;
  }

  /**
   * Nativer Percussion-Sample-Player mit 1-ms-Attack-Rampe gegen Nulldurchgangs-Clicks.
   */
  playPercussionSample(entry, when, gainVal, rate = 1.0, outputOverride = null, tag = null) {
    const buffer = entry?.buffer || entry;
    const trimOff = entry?.trimOffsetSec || 0;
    const targetOut = outputOverride || this.percSampleGain;
    if (!buffer || !this.percSampleRawCtx || !targetOut) return false;
    const rawCtx = this.percSampleRawCtx;
    const startAt = Math.max(when, (rawCtx.currentTime || 0) + 0.006);
    const src = rawCtx.createBufferSource();
    src.buffer = buffer;
    src.playbackRate.value = rate;

    const gainNode = rawCtx.createGain();
    const peak = Math.max(0.01, Math.min(1.4, gainVal));
    gainNode.gain.setValueAtTime(0.0001, startAt);
    gainNode.gain.linearRampToValueAtTime(peak, startAt + 0.0015);

    src.connect(gainNode);
    gainNode.connect(targetOut);

    const tracked = tag ? this.registerScheduledPercNode(src, gainNode, startAt, tag) : null;
    src.onended = () => {
      this.unregisterScheduledPercNode(tracked);
      safeDisconnectAudioNode(src);
      safeDisconnectAudioNode(gainNode);
    };

    const availDur = Math.max(0.05, ((buffer.duration || 1.2) - trimOff) / Math.max(0.25, rate));
    const fadeStart = startAt + Math.max(0.02, availDur - 0.015);
    gainNode.gain.setValueAtTime(peak, fadeStart);
    gainNode.gain.linearRampToValueAtTime(0, startAt + availDur);

    src.start(startAt, trimOff);
    src.stop(startAt + availDur + 0.02);
    return true;
  }

  /**
   * Schlanker nativer Percussion-Synthesizer (für Toms/Congas/Timpani sowie als Sample-Fallback).
   */
  triggerNativePercussionSynth(kind, when, vel, outputOverride = null, tag = null) {
    const rawCtx = this.rawCtx;
    const targetOut = outputOverride || this.masterGain;
    if (!rawCtx || !targetOut) return;
    const startAt = Math.max(when, (rawCtx.currentTime || 0) + 0.006);

    const playMembrane = (baseNote, dur = 0.22, octaves = 3.2, level = 0.72) => {
      const midi = EarLabSampledInstrument.noteToMidi(baseNote) ?? 36;
      const baseFreq = EarLabSampledInstrument.midiToFreq(midi);
      const osc = rawCtx.createOscillator();
      const gain = rawCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(baseFreq * Math.pow(2, octaves * 0.45), startAt);
      osc.frequency.exponentialRampToValueAtTime(baseFreq, startAt + 0.045);

      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.linearRampToValueAtTime(level * vel, startAt + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0005, startAt + dur);
      gain.gain.linearRampToValueAtTime(0, startAt + dur + 0.01);

      osc.connect(gain);
      gain.connect(targetOut);
      const tracked = tag ? this.registerScheduledPercNode(osc, gain, startAt, tag) : null;
      osc.onended = () => {
        this.unregisterScheduledPercNode(tracked);
        safeDisconnectAudioNode(osc);
        safeDisconnectAudioNode(gain);
      };
      osc.start(startAt);
      osc.stop(startAt + dur + 0.025);
    };

    const playNoiseBurst = (filterType, freqHz, qVal, decaySec, level) => {
      if (!this.whiteNoiseBuffer) this.whiteNoiseBuffer = buildWhiteNoiseBuffer(rawCtx, 1.0);
      const src = rawCtx.createBufferSource();
      src.buffer = this.whiteNoiseBuffer;
      const filter = rawCtx.createBiquadFilter();
      filter.type = filterType;
      filter.frequency.value = freqHz;
      filter.Q.value = qVal;
      const gain = rawCtx.createGain();
      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.linearRampToValueAtTime(level * vel, startAt + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0005, startAt + decaySec);
      gain.gain.linearRampToValueAtTime(0, startAt + decaySec + 0.01);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(targetOut);
      const tracked = tag ? this.registerScheduledPercNode(src, gain, startAt, tag, [filter]) : null;
      src.onended = () => {
        this.unregisterScheduledPercNode(tracked);
        safeDisconnectAudioNode(src);
        safeDisconnectAudioNode(filter);
        safeDisconnectAudioNode(gain);
      };
      src.start(startAt);
      src.stop(startAt + decaySec + 0.025);
    };

    const playClickTone = (note, dur, level = 0.34) => {
      const midi = EarLabSampledInstrument.noteToMidi(note) ?? 79;
      const osc = rawCtx.createOscillator();
      const gain = rawCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(EarLabSampledInstrument.midiToFreq(midi), startAt);
      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.linearRampToValueAtTime(level * vel, startAt + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0005, startAt + dur);
      gain.gain.linearRampToValueAtTime(0, startAt + dur + 0.01);
      osc.connect(gain);
      gain.connect(targetOut);
      const tracked = tag ? this.registerScheduledPercNode(osc, gain, startAt, tag) : null;
      osc.onended = () => {
        this.unregisterScheduledPercNode(tracked);
        safeDisconnectAudioNode(osc);
        safeDisconnectAudioNode(gain);
      };
      osc.start(startAt);
      osc.stop(startAt + dur + 0.02);
    };

    const membraneMap = {
      kick: "C1", tom_low: "G2", tom_mid: "C3", tom_high: "F3",
      conga_low: "A2", conga_high: "E3", timpani: "C2",
      timpani_low: "C2", timpani_high: "G2", djembe_bass: "F2"
    };
    const toneMap = {
      accent: { note: "C6", dur: 0.055 },
      tick: { note: "G5", dur: 0.045 },
      clave: { note: "E6", dur: 0.04 },
      wood_accent: { note: "G6", dur: 0.045 },
      wood_tick: { note: "D6", dur: 0.04 },
      wood_sub: { note: "A6", dur: 0.03 },
      cowbell: { note: "G#5", dur: 0.11 },
      cowbell_accent: { note: "B5", dur: 0.11 },
      cowbell_tick: { note: "G#5", dur: 0.095 },
      cowbell_sub: { note: "E6", dur: 0.045 }
    };

    if (kind === "cajon_bass") {
      playMembrane("F2", 0.19, 1.5, 0.68);
      playNoiseBurst("bandpass", 320, 1.2, 0.055, 0.18);
    } else if (kind === "cajon_slap") {
      playClickTone("G4", 0.04, 0.24);
      playNoiseBurst("bandpass", 2400, 0.9, 0.085, 0.34);
    } else if (kind === "djembe_slap") {
      playClickTone("D5", 0.035, 0.26);
      playNoiseBurst("bandpass", 1850, 1.4, 0.065, 0.30);
    } else if (membraneMap[kind]) {
      const isTimp = kind === "timpani" || kind === "timpani_low" || kind === "timpani_high";
      playMembrane(membraneMap[kind], isTimp ? 0.56 : 0.22, isTimp ? 0.45 : 3.2, isTimp ? 0.62 : 0.72);
    } else if (kind === "rimshot_accent") {
      playClickTone("F5", 0.035, 0.36);
      playNoiseBurst("highpass", 1500, 0.8, 0.11, 0.32);
    } else if (kind === "rimshot_tick") {
      playClickTone("C5", 0.03, 0.28);
      playNoiseBurst("highpass", 1500, 0.8, 0.07, 0.22);
    } else if (kind === "rimshot_sub") {
      playNoiseBurst("highpass", 6200, 0.8, 0.045, 0.20);
    } else if (kind === "snare") {
      playMembrane("D3", 0.10, 1.2, 0.28);
      playNoiseBurst("highpass", 1500, 0.8, 0.14, 0.38);
    } else if (kind === "hat") {
      playNoiseBurst("highpass", 6200, 0.8, 0.05, 0.22);
    } else if (kind === "shaker") {
      playNoiseBurst("bandpass", 4400, 1.5, 0.07, 0.22);
    } else if (toneMap[kind]) {
      const def = toneMap[kind];
      playClickTone(def.note, def.dur, 0.35);
    }
  }

  triggerPercussion(kind, scheduledTime = null, velocity = 1, outputOverride = null, tag = null) {
    if (!this.isInitialized || !this.rawCtx) return;
    if ((this.rawCtx.state === "suspended" || this.rawCtx.state === "interrupted") && typeof this.rawCtx.resume === "function") {
      try { Promise.resolve(this.rawCtx.resume()).catch(() => {}); } catch (_) {}
    }
    const now = this.rawCtx.currentTime || 0;
    const hasSched = scheduledTime !== null && scheduledTime !== undefined && Number.isFinite(scheduledTime) && scheduledTime <= now + 30;
    const when = hasSched
      ? Math.max(now + 0.006, scheduledTime)
      : (now + 0.015);
    const vel = Math.max(0.05, Math.min(1, Number.isFinite(velocity) ? velocity : 1));

    if (this.percUsingSamples) {
      const sampleTable = {
        kick:           { key: "kick",    gain: 0.92, rate: 1.0 },
        snare:          { key: "snare",   gain: 0.88, rate: 1.0 },
        tick:           { key: "tick",    gain: 0.72, rate: 1.0 },
        accent:         { key: "tick",    gain: 0.95, rate: 1.335 },
        wood_accent:    { key: "clave",   gain: 0.96, rate: 1.28 },
        wood_tick:      { key: "clave",   gain: 0.78, rate: 0.96 },
        wood_sub:       { key: "clave",   gain: 0.62, rate: 1.48 },
        cowbell_accent: { key: "cowbell", gain: 0.94, rate: 1.22 },
        cowbell_tick:   { key: "cowbell", gain: 0.78, rate: 0.96 },
        cowbell_sub:    { key: "cowbell", gain: 0.58, rate: 1.42 },
        rimshot_accent: { key: "snare",   gain: 0.96, rate: 1.45 },
        rimshot_tick:   { key: "snare",   gain: 0.78, rate: 1.15 },
        rimshot_sub:    { key: "hat",     gain: 0.68, rate: 1.2 },
        hat:            { key: "hat",     gain: 0.78, rate: 1.0 },
        clave:          { key: "clave",   gain: 0.84, rate: 1.0 },
        shaker:         { key: "shaker",  gain: 0.75, rate: 1.0 },
        cowbell:        { key: "cowbell", gain: 0.82, rate: 1.0 }
      };
      const spec = sampleTable[kind];
      const sampleEntry = spec ? this.percSamples[spec.key] : null;
      if (sampleEntry && this.playPercussionSample(sampleEntry, when, vel * spec.gain, spec.rate, outputOverride, tag)) {
        return;
      }
    }

    this.triggerNativePercussionSynth(kind, when, vel, outputOverride, tag);
  }

  /**
   * Spielt ein Rhythmus-Muster aus [delayMs, instrumentKind, optionalVelocity] Paaren ab.
   * Nutzt Lookahead auf die WebAudio-Hardware-Uhr für jitterfreies Timing.
   */
  playRhythmSequence(events, baseAudioTimeOverride = null) {
    if (!this.isInitialized || !events || events.length === 0) return;
    const currentId = this.playbackId;
    const baseAudioTime = baseAudioTimeOverride !== null && baseAudioTimeOverride !== undefined
      ? baseAudioTimeOverride
      : (this.getAudioTime() + 0.045);
    const lookaheadMs = 110;

    events.forEach(([delayMs, kind, vel]) => {
      const safeDelay = Math.max(0, delayMs);
      const targetAudioTime = baseAudioTime + safeDelay / 1000;
      const timerDelay = Math.max(0, safeDelay - lookaheadMs);
      this.registerTimer(() => {
        if (!this.isInitialized || this.playbackId !== currentId) return;
        this.triggerPercussion(kind, targetAudioTime, vel !== undefined ? vel : 1, null, "playback");
      }, timerDelay);
    });
  }

  stopSoundstageBusEntry(entry) {
    if (!entry || !entry.soundstageBus || entry.stopped) return;
    entry.stopped = true;
    this.activeDemoNodes = this.activeDemoNodes.filter(item => item !== entry);
    const rawCtx = this.rawCtx;
    const now = rawCtx?.currentTime || 0;
    try {
      if (entry.outGain?.gain && rawCtx) {
        entry.outGain.gain.cancelScheduledValues(now);
        entry.outGain.gain.setTargetAtTime(0, now, 0.008);
      }
    } catch (_) {}
    setTimeout(() => {
      safeDisconnectAudioNode(entry.monoInput);
      safeDisconnectAudioNode(entry.panner);
      safeDisconnectAudioNode(entry.outGain);
      safeDisconnectAudioNode(entry.revSend);
    }, 80);
    this.syncReverbReturnState();
  }

  /**
   * Eigene Spur mit Panorama, Pegel und Hallanteil. width = Anteil der Stereobreite, der von der Aufnahme bleibt
   * (Standard 0 = mono, 1 = unverändert), filterHz dämpft die Höhen, maxGain ist die Obergrenze des Pegels.
   */
  createSoundstageTrackBus(pan = 0, gainVal = 0.85, reverbSendVal = 0.12, { width = 0, filterHz = 0, maxGain = 1.3 } = {}) {
    const rawCtx = this.rawCtx;
    if (!rawCtx || !this.masterGain) return null;

    // Mono-Summierung vor dem Panner, damit auch Stereo-Samples (z. B. Klavier) punktgenau ortbar sind
    const monoInput = rawCtx.createGain();
    monoInput.gain.value = 1.0;
    try {
      monoInput.channelCount = width > 0 ? 2 : 1;
      // Unverändert heißt auch: Monoaufnahmen bleiben mono, sonst legt der Panner sie 3 dB lauter an
      monoInput.channelCountMode = width === 1 ? "max" : "explicit";
      monoInput.channelInterpretation = "speakers";
    } catch (_) {}

    const clampedPan = Math.max(-1, Math.min(1, Number(pan) || 0));
    let panner = null;
    if (typeof rawCtx.createStereoPanner === "function") {
      panner = rawCtx.createStereoPanner();
      panner.pan.value = clampedPan;
    }

    const outGain = rawCtx.createGain();
    outGain.gain.value = Math.max(0.01, Math.min(maxGain, Number(gainVal) || 0.8));

    let source = monoInput;
    if (filterHz > 0) {
      const filter = rawCtx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = filterHz;
      filter.Q.value = 0.7;
      source.connect(filter);
      source = filter;
    }
    if (width > 0 && width < 1) {
      // Seitenanteil verringern: Jede Seite bekommt einen Teil der anderen dazu
      const splitter = rawCtx.createChannelSplitter(2);
      const merger = rawCtx.createChannelMerger(2);
      source.connect(splitter);
      [[0, 0], [1, 1], [0, 1], [1, 0]].forEach(([from, to]) => {
        const share = rawCtx.createGain();
        share.gain.value = (from === to ? 1 + width : 1 - width) / 2;
        splitter.connect(share, from);
        share.connect(merger, 0, to);
      });
      source = merger;
    }
    if (panner) {
      source.connect(panner);
      panner.connect(outGain);
    } else {
      source.connect(outGain);
    }
    outGain.connect(this.masterGain);

    let revSend = null;
    if (this.stemReverbBusGain && reverbSendVal > 0.005) {
      revSend = rawCtx.createGain();
      revSend.gain.value = Math.min(0.85, reverbSendVal);
      outGain.connect(revSend);
      revSend.connect(this.stemReverbBusGain);
    }

    const entry = { soundstageBus: true, monoInput, panner, outGain, revSend };
    this.activeDemoNodes.push(entry);
    if (revSend) this.syncReverbReturnState();
    return entry;
  }

  prefetchSoundstageStems(stems = ["piano", "guitar", "bass", "strings", "brass", "voice"]) {
    if (typeof this.prefetchStem !== "function") return;
    (Array.isArray(stems) ? stems : []).forEach(stemKey => {
      if (SAMPLED_STEM_CONFIG[stemKey]) {
        try { this.prefetchStem(stemKey); } catch (_) {}
      }
    });
  }

  /**
   * Spielt einen mehrspurigen Soundstage-Mix mit eigenem Stereo-Panning je Instrumentenspur ab,
   * ohne den persönlichen Mixer des Nutzers zu verändern.
   */
  playSoundstageMix(arrangement, options = {}) {
    if (!this.isInitialized || !this.rawCtx || !arrangement || !Array.isArray(arrangement.tracks)) return 0;
    if ((this.rawCtx.state === "suspended" || this.rawCtx.state === "interrupted") && typeof this.rawCtx.resume === "function") {
      try { Promise.resolve(this.rawCtx.resume()).catch(() => {}); } catch (_) {}
    }

    const currentId = this.playbackId;
    const bpm = Math.max(60, Math.min(160, Number(arrangement.bpm) || 100));
    const beatSec = 60 / bpm;
    const lookaheadMs = 120;
    const baseAudioTime = this.getAudioTime() + Math.max(0.06, this.getScheduleLookaheadSec());
    const soloTrackId = options.soloTrackId || null;
    const focusTrackId = options.focusTrackId || null;

    const tracks = soloTrackId
      ? arrangement.tracks.filter(t => t && t.id === soloTrackId)
      : arrangement.tracks;

    if (!tracks.length) return 0;

    // Gesamt-Pegelausgleich je nach Anzahl gleichzeitiger Spuren
    const activeCount = tracks.length;
    const mixScale = activeCount <= 1 ? 0.96 : Math.max(0.46, Math.min(0.84, 1 / Math.pow(activeCount / 1.5, 0.44)));

    const buses = new Map();
    tracks.forEach(track => {
      if (!track || !Array.isArray(track.events) || !track.events.length) return;
      const isFocused = !focusTrackId || track.id === focusTrackId;
      const duckFactor = isFocused ? 1.0 : 0.38;
      const stemMult = SAMPLED_STEM_CONFIG[track.stem]?.fallbackMult || 0.78;
      const baseGain = (Number.isFinite(track.gain) ? track.gain : 0.85) * stemMult * mixScale * duckFactor;
      const revVal = Number.isFinite(track.reverbSend)
        ? Math.max(0, Math.min(0.85, track.reverbSend))
        : (track.stem === "bass" || track.stem === "percussion" ? 0.04 : 0.12);
      const bus = this.createSoundstageTrackBus(track.pan || 0, baseGain, revVal);
      if (bus) buses.set(track.id, bus);
    });

    let maxEndSec = Number(arrangement.durationSec) || 4.8;

    tracks.forEach(track => {
      const bus = buses.get(track.id);
      if (!bus) return;
      const isPerc = track.stem === "percussion";
      const inst = !isPerc ? this[track.stem] : null;
      if (!isPerc && !inst) return;

      track.events.forEach(ev => {
        const startSec = Math.max(0, (Number(ev.beat) || 0) * beatSec);
        const durSec = Math.max(0.12, (Number(ev.durBeats) || 0.5) * beatSec);
        const endSec = startSec + durSec;
        if (endSec > maxEndSec) maxEndSec = endSec;

        const targetAudioTime = baseAudioTime + startSec;
        const timerDelayMs = Math.max(0, Math.round(startSec * 1000) - lookaheadMs);
        const vel = Number.isFinite(ev.vel) ? Math.max(0.12, Math.min(1, ev.vel)) : 0.78;

        this.registerTimer(() => {
          if (!this.isInitialized || this.playbackId !== currentId) return;
          if (isPerc) {
            this.triggerPercussion(ev.percKind || "hat", targetAudioTime, vel, bus.monoInput, "playback");
          } else {
            let playNotes = Array.isArray(ev.notes) ? ev.notes : [ev.notes];
            if (track.stem === "guitar" && ev.guitarVoicing && playNotes.length >= 3) {
              const voicing = getGuitarChordVoicing(playNotes, ev.bassNote || null);
              if (voicing && voicing.length) playNotes = voicing;
            }
            const chordVel = playNotes.length > 1
              ? Math.min(1, 0.96 / Math.sqrt(playNotes.length)) * vel
              : vel;
            inst.triggerAttackRelease(playNotes, durSec, targetAudioTime, chordVel, {
              outputNode: bus.monoInput,
              dynamic: vel
            });
          }
        }, timerDelayMs);
      });
    });

    const totalMs = Math.round((maxEndSec + 0.35) * 1000);
    const createdBuses = Array.from(buses.values());
    if (createdBuses.length) {
      this.registerTimer(() => {
        createdBuses.forEach(bus => this.stopSoundstageBusEntry(bus));
      }, totalMs + 450);
    }
    if (typeof options.onEnded === "function") {
      this.registerTimer(() => {
        if (this.playbackId !== currentId) return;
        options.onEnded();
      }, totalMs);
    }
    return totalMs;
  }

  /**
   * Erzeugt und cacht drei kompakte, L2-normierte Studio-Hall-Impulsantworten (Raum, Platte, Saal),
   * unabhängig von der persönlichen Raum-Einstellung des Nutzers. Auf Geräten mit liteReverb wird
   * die maximale Länge zugunsten von Speicher & CPU sanft gedeckelt.
   */
  ensureStudioReverbIRs() {
    if (!this.rawCtx || typeof this.rawCtx.createBuffer !== "function") return null;
    if (this.studioReverbIRs && this.studioReverbIRs.rawCtx === this.rawCtx) {
      return this.studioReverbIRs.buffers;
    }
    const lite = Boolean(this.liteReverb);
    const buffers = {
      room:  buildNativeReverbIR(this.rawCtx, 0.32, 2400),
      plate: buildNativeReverbIR(this.rawCtx, lite ? 1.05 : 1.20, 8500),
      hall:  buildNativeReverbIR(this.rawCtx, lite ? 2.35 : 2.85, 3600)
    };
    this.studioReverbIRs = { rawCtx: this.rawCtx, buffers };
    return buffers;
  }

  stopStudioMixSession(session = this.activeStudioMixSession) {
    if (!session || !session.studioMixSession || session.stopped) return;
    session.stopped = true;
    if (this.activeStudioMixSession === session) this.activeStudioMixSession = null;
    this.activeDemoNodes = this.activeDemoNodes.filter(item => item !== session);
    const rawCtx = this.rawCtx;
    const now = rawCtx?.currentTime || 0;
    try {
      if (session.headroomGain?.gain && rawCtx) {
        session.headroomGain.gain.cancelScheduledValues(now);
        session.headroomGain.gain.setTargetAtTime(0, now, 0.008);
      }
    } catch (_) {}
    setTimeout(() => {
      (session.allNodes || []).forEach(node => safeDisconnectAudioNode(node));
    }, 90);
  }

  /**
   * Schaltet eine laufende Studio-Mix-Sitzung nahtlos zwischen Neutral/Referenz (bypassed = true)
   * und Bearbeitet/Mix (bypassed = false) um, ohne den Band-Loop neu zu starten.
   */
  setStudioMixBypass(isBypassed) {
    const session = this.activeStudioMixSession;
    if (!session || session.stopped || !this.rawCtx) return false;
    const rawCtx = this.rawCtx;
    const bypassed = Boolean(isBypassed);
    session.bypassed = bypassed;

    if (session.masterEq) {
      const { eqFilter, eqMakeup, gainDb, makeupGain } = session.masterEq;
      smoothSetAudioParam(eqFilter?.gain, bypassed ? 0 : gainDb, rawCtx, 0.012);
      smoothSetAudioParam(eqMakeup?.gain, bypassed ? 1 : makeupGain, rawCtx, 0.012);
    }

    if (session.masterComp) {
      const { cleanBranchGain, compBranchGain } = session.masterComp;
      smoothSetAudioParam(cleanBranchGain?.gain, bypassed ? 1 : 0, rawCtx, 0.014);
      smoothSetAudioParam(compBranchGain?.gain, bypassed ? 0 : 1, rawCtx, 0.014);
    }

    session.tracks.forEach(trBus => {
      if (trBus.eqFilter) {
        smoothSetAudioParam(trBus.eqFilter.gain, bypassed ? 0 : trBus.eqGainDb, rawCtx, 0.012);
        if (trBus.eqMakeup) {
          smoothSetAudioParam(trBus.eqMakeup.gain, bypassed ? 1 : trBus.eqMakeupGain, rawCtx, 0.012);
        }
      }
      if (trBus.deltaGain) {
        const targetLinear = bypassed ? 1 : dbToLinearGain(trBus.currentDeltaDb);
        smoothSetAudioParam(trBus.deltaGain.gain, targetLinear, rawCtx, 0.012);
      }
      if (trBus.reverbCtrl) {
        const rc = trBus.reverbCtrl;
        if (trBus.dryGain) {
          smoothSetAudioParam(trBus.dryGain.gain, bypassed ? rc.bypassDry : rc.activeDry, rawCtx, 0.014);
        }
        if (trBus.wetSendGain) {
          smoothSetAudioParam(trBus.wetSendGain.gain, bypassed ? rc.bypassWet : rc.activeWet, rawCtx, 0.014);
        }
        if (trBus.airShelfFilter) {
          smoothSetAudioParam(trBus.airShelfFilter.gain, bypassed ? 0 : rc.airShelfDb, rawCtx, 0.014);
        }
      }
    });

    return true;
  }

  /**
   * Ändert den Pegel einer einzelnen Spur in einer laufenden Studio-Mix-Sitzung (z. B. Live-Fader
   * in prod-balance) knackfrei in Echtzeit.
   */
  setStudioMixTrackDeltaDb(trackId, deltaDb) {
    const session = this.activeStudioMixSession;
    if (!session || session.stopped || !this.rawCtx) return false;
    const trBus = session.tracks.get(trackId);
    if (!trBus || !trBus.deltaGain) return false;
    const clamped = Math.max(-18, Math.min(12, Number(deltaDb) || 0));
    trBus.currentDeltaDb = clamped;
    if (!session.bypassed) {
      smoothSetAudioParam(trBus.deltaGain.gain, dbToLinearGain(clamped), this.rawCtx, 0.010);
    }
    return true;
  }

  /**
   * Liefert die aktuelle Gain-Reduction des aktiven Studio-Kompressors in dB (<= 0, 0 im Bypass).
   */
  getStudioCompressorReductionDb() {
    const session = this.activeStudioMixSession;
    if (!session || session.stopped || session.bypassed || !session.masterComp?.comp) return 0;
    const red = Number(session.masterComp.comp.reduction);
    return Number.isFinite(red) ? red : 0;
  }

  /**
   * Spielt einen mehrspurigen Band-Loop über eine isolierte Studio-Mix-Kette ab:
   * - Spur-EQ, Live-Delta-dB, unabhängiger Studio-Hall-Bus (Raum/Platte/Saal) mit Pre-Delay & Luftdämpfung
   * - Master-EQ und paralleler Master-Kompressor mit Auto-Makeup & knackfreiem Echtzeit-A/B-Crossfade
   * - definierte Headroom-Reserve unterhalb von masterLimiter, damit Balance & Dynamik unverfälscht bleiben.
   */
  playStudioMix(arrangement, options = {}) {
    if (!this.isInitialized || !this.rawCtx || !this.masterGain || !arrangement || !Array.isArray(arrangement.tracks)) return 0;
    const rawCtx = this.rawCtx;
    if ((rawCtx.state === "suspended" || rawCtx.state === "interrupted") && typeof rawCtx.resume === "function") {
      try { Promise.resolve(rawCtx.resume()).catch(() => {}); } catch (_) {}
    }

    if (this.activeStudioMixSession) {
      this.stopStudioMixSession(this.activeStudioMixSession);
    }

    const currentId = this.playbackId;
    const bpm = Math.max(60, Math.min(160, Number(arrangement.bpm) || 100));
    const beatSec = 60 / bpm;
    const lookaheadMs = 120;
    const baseAudioTime = this.getAudioTime() + Math.max(0.06, this.getScheduleLookaheadSec());
    const soloTrackId = options.soloTrackId || null;
    const focusTrackId = options.focusTrackId || null;
    const bypassed = Boolean(options.bypassed);
    const trackFxMap = (options.trackFx && typeof options.trackFx === "object") ? options.trackFx : {};
    const defaultReverbSpace = ["room", "plate", "hall"].includes(options.defaultReverbSpace) ? options.defaultReverbSpace : "plate";

    const tracks = soloTrackId
      ? arrangement.tracks.filter(t => t && t.id === soloTrackId)
      : arrangement.tracks;

    if (!tracks.length) return 0;

    const allNodes = [];
    const trackNode = (node) => {
      if (node) allNodes.push(node);
      return node;
    };

    // 1. Studio-Summenbus → optional Master-EQ → optional paralleler Master-Kompressor → Headroom → masterGain
    const studioSumBus = trackNode(rawCtx.createGain());
    studioSumBus.gain.value = 1.0;

    let masterChainOut = studioSumBus;
    let masterEqState = null;

    if (options.masterEq && typeof rawCtx.createBiquadFilter === "function") {
      const freqHz = Math.max(40, Math.min(14000, Number(options.masterEq.freqHz) || 1000));
      const qVal = Math.max(0.5, Math.min(6.0, Number(options.masterEq.q) || 1.6));
      const gainDb = Math.max(-14, Math.min(12, Number(options.masterEq.gainDb) || 0));
      const makeupGain = Number.isFinite(options.masterEq.makeupGain)
        ? Math.max(0.55, Math.min(1.45, options.masterEq.makeupGain))
        : 1.0;

      const eqFilter = trackNode(rawCtx.createBiquadFilter());
      eqFilter.type = "peaking";
      eqFilter.frequency.value = freqHz;
      eqFilter.Q.value = qVal;
      eqFilter.gain.value = bypassed ? 0 : gainDb;

      const eqMakeup = trackNode(rawCtx.createGain());
      eqMakeup.gain.value = bypassed ? 1 : makeupGain;

      masterChainOut.connect(eqFilter);
      eqFilter.connect(eqMakeup);
      masterChainOut = eqMakeup;
      masterEqState = { eqFilter, eqMakeup, freqHz, qVal, gainDb, makeupGain };
    }

    let masterCompState = null;
    if (options.masterComp && typeof rawCtx.createDynamicsCompressor === "function") {
      const cfg = options.masterComp;
      const preGainVal = Number.isFinite(cfg.preGain) ? Math.max(0.25, Math.min(4.0, cfg.preGain)) : 1.0;
      const netMakeup = Number.isFinite(cfg.makeupGain) ? Math.max(0.15, Math.min(3.5, cfg.makeupGain)) : 1.0;

      const cleanBranchGain = trackNode(rawCtx.createGain());
      cleanBranchGain.gain.value = bypassed ? 1 : 0;

      const preCompGain = trackNode(rawCtx.createGain());
      preCompGain.gain.value = preGainVal;

      const comp = trackNode(rawCtx.createDynamicsCompressor());
      comp.threshold.value = Math.max(-50, Math.min(0, Number.isFinite(cfg.threshold) ? cfg.threshold : -24));
      comp.knee.value = Math.max(0, Math.min(40, Number.isFinite(cfg.knee) ? cfg.knee : 6));
      comp.ratio.value = Math.max(1, Math.min(20, Number.isFinite(cfg.ratio) ? cfg.ratio : 6));
      comp.attack.value = Math.max(0.001, Math.min(0.25, Number.isFinite(cfg.attack) ? cfg.attack : 0.012));
      comp.release.value = Math.max(0.02, Math.min(1.0, Number.isFinite(cfg.release) ? cfg.release : 0.12));

      const compPostMakeup = trackNode(rawCtx.createGain());
      compPostMakeup.gain.value = netMakeup / preGainVal;

      const compBranchGain = trackNode(rawCtx.createGain());
      compBranchGain.gain.value = bypassed ? 0 : 1;

      const compMergeBus = trackNode(rawCtx.createGain());
      compMergeBus.gain.value = 1.0;

      masterChainOut.connect(cleanBranchGain);
      cleanBranchGain.connect(compMergeBus);

      masterChainOut.connect(preCompGain);
      preCompGain.connect(comp);
      comp.connect(compPostMakeup);
      compPostMakeup.connect(compBranchGain);
      compBranchGain.connect(compMergeBus);

      masterChainOut = compMergeBus;
      masterCompState = { preCompGain, comp, compPostMakeup, cleanBranchGain, compBranchGain };
    }

    const headroomDb = Number.isFinite(options.headroomDb) ? Math.max(-14, Math.min(0, options.headroomDb)) : -4.5;
    const headroomGain = trackNode(rawCtx.createGain());
    headroomGain.gain.value = dbToLinearGain(headroomDb);
    masterChainOut.connect(headroomGain);
    headroomGain.connect(this.masterGain);

    // 2. Session-eigene Hall-Convolver je genutztem Raum (cachen nur die IR-Puffer)
    const studioReverbReturns = { room: 1.15, plate: 1.45, hall: 1.75 };
    const sessionReverbInputs = Object.create(null);
    const getSessionReverbInput = (spaceKey) => {
      const key = ["room", "plate", "hall"].includes(spaceKey) ? spaceKey : defaultReverbSpace;
      if (sessionReverbInputs[key]) return sessionReverbInputs[key];
      if (typeof rawCtx.createConvolver !== "function") return null;
      const irs = this.ensureStudioReverbIRs();
      if (!irs || !irs[key]) return null;
      try {
        const revIn = trackNode(rawCtx.createGain());
        revIn.gain.value = 1.0;
        const conv = trackNode(rawCtx.createConvolver());
        conv.normalize = false;
        conv.buffer = irs[key];
        const revOut = trackNode(rawCtx.createGain());
        revOut.gain.value = studioReverbReturns[key] || 0.65;
        revIn.connect(conv);
        conv.connect(revOut);
        revOut.connect(studioSumBus);
        sessionReverbInputs[key] = revIn;
        return revIn;
      } catch (_) {
        return null;
      }
    };

    // 3. Pro-Spur-Busse (Mono-Summierung → optional Spur-EQ → Panner → Base-Gain → Live-Delta-Gain → Dry/Wet)
    const activeCount = tracks.length;
    const mixScale = activeCount <= 1 ? 0.96 : Math.max(0.46, Math.min(0.84, 1 / Math.pow(activeCount / 1.5, 0.44)));
    const sessionTracks = new Map();

    tracks.forEach(track => {
      if (!track || !Array.isArray(track.events) || !track.events.length) return;
      const fx = trackFxMap[track.id] || {};
      const isFocused = !focusTrackId || track.id === focusTrackId;
      const duckFactor = isFocused ? 1.0 : 0.40;
      const stemMult = SAMPLED_STEM_CONFIG[track.stem]?.fallbackMult || 0.78;
      const baseGain = (Number.isFinite(track.gain) ? track.gain : 0.85) * stemMult * mixScale * duckFactor;

      const monoInput = trackNode(rawCtx.createGain());
      monoInput.gain.value = 1.0;
      try {
        monoInput.channelCount = 1;
        monoInput.channelCountMode = "explicit";
        monoInput.channelInterpretation = "speakers";
      } catch (_) {}

      let chain = monoInput;
      let eqFilter = null;
      let eqMakeup = null;
      let eqGainDb = 0;
      let eqMakeupGain = 1.0;

      if (fx.eq && typeof rawCtx.createBiquadFilter === "function") {
        const freqHz = Math.max(40, Math.min(14000, Number(fx.eq.freqHz) || 1000));
        const qVal = Math.max(0.5, Math.min(6.0, Number(fx.eq.q) || 1.8));
        eqGainDb = Math.max(-14, Math.min(12, Number(fx.eq.gainDb) || 0));
        eqMakeupGain = Number.isFinite(fx.eq.makeupGain) ? Math.max(0.55, Math.min(1.45, fx.eq.makeupGain)) : 1.0;

        eqFilter = trackNode(rawCtx.createBiquadFilter());
        eqFilter.type = "peaking";
        eqFilter.frequency.value = freqHz;
        eqFilter.Q.value = qVal;
        eqFilter.gain.value = bypassed ? 0 : eqGainDb;

        eqMakeup = trackNode(rawCtx.createGain());
        eqMakeup.gain.value = bypassed ? 1 : eqMakeupGain;

        chain.connect(eqFilter);
        eqFilter.connect(eqMakeup);
        chain = eqMakeup;
      }

      if (typeof rawCtx.createStereoPanner === "function") {
        const panner = trackNode(rawCtx.createStereoPanner());
        panner.pan.value = Math.max(-1, Math.min(1, Number(track.pan) || 0));
        chain.connect(panner);
        chain = panner;
      }

      const baseGainNode = trackNode(rawCtx.createGain());
      baseGainNode.gain.value = Math.max(0.01, Math.min(1.8, baseGain));
      chain.connect(baseGainNode);

      const initialDeltaDb = Math.max(-18, Math.min(12, Number(fx.deltaDb) || 0));
      const deltaGain = trackNode(rawCtx.createGain());
      deltaGain.gain.value = bypassed ? 1 : dbToLinearGain(initialDeltaDb);
      baseGainNode.connect(deltaGain);

      // Dry- & Raum-Aufteilung
      const revCfg = fx.reverb && typeof fx.reverb === "object" ? fx.reverb : null;
      const defaultWet = Number.isFinite(track.reverbSend)
        ? Math.max(0, Math.min(0.85, track.reverbSend))
        : (track.stem === "bass" || track.stem === "percussion" ? 0.04 : 0.12);

      const activeDry = revCfg && Number.isFinite(revCfg.dry) ? Math.max(0.15, Math.min(1.35, revCfg.dry)) : 1.0;
      const bypassDry = revCfg && Number.isFinite(revCfg.bypassDry) ? Math.max(0.15, Math.min(1.35, revCfg.bypassDry)) : 1.0;
      const activeWet = revCfg && Number.isFinite(revCfg.wet) ? Math.max(0, Math.min(2.4, revCfg.wet)) : defaultWet;
      const bypassWet = revCfg && Number.isFinite(revCfg.bypassWet) ? Math.max(0, Math.min(2.4, revCfg.bypassWet)) : (revCfg ? 0 : defaultWet);
      const airShelfDb = revCfg && Number.isFinite(revCfg.airShelfDb) ? Math.max(-8, Math.min(0, revCfg.airShelfDb)) : 0;

      const dryGain = trackNode(rawCtx.createGain());
      dryGain.gain.value = bypassed ? bypassDry : activeDry;
      deltaGain.connect(dryGain);

      let dryOut = dryGain;
      let airShelfFilter = null;
      if (airShelfDb !== 0 && typeof rawCtx.createBiquadFilter === "function") {
        airShelfFilter = trackNode(rawCtx.createBiquadFilter());
        airShelfFilter.type = "highshelf";
        airShelfFilter.frequency.value = 6000;
        airShelfFilter.gain.value = bypassed ? 0 : airShelfDb;
        dryGain.connect(airShelfFilter);
        dryOut = airShelfFilter;
      }
      dryOut.connect(studioSumBus);

      let wetSendGain = null;
      if (activeWet > 0.005 || bypassWet > 0.005) {
        const revDest = getSessionReverbInput(revCfg?.space || defaultReverbSpace);
        if (revDest) {
          wetSendGain = trackNode(rawCtx.createGain());
          wetSendGain.gain.value = bypassed ? bypassWet : activeWet;
          const preDelaySec = revCfg && Number.isFinite(revCfg.preDelaySec)
            ? Math.max(0, Math.min(0.06, revCfg.preDelaySec))
            : 0;
          if (preDelaySec > 0.001 && typeof rawCtx.createDelay === "function") {
            const preDelay = trackNode(rawCtx.createDelay(0.08));
            preDelay.delayTime.value = preDelaySec;
            deltaGain.connect(preDelay);
            preDelay.connect(wetSendGain);
          } else {
            deltaGain.connect(wetSendGain);
          }
          wetSendGain.connect(revDest);
        }
      }

      sessionTracks.set(track.id, {
        monoInput,
        eqFilter,
        eqMakeup,
        eqGainDb,
        eqMakeupGain,
        deltaGain,
        currentDeltaDb: initialDeltaDb,
        dryGain,
        wetSendGain,
        airShelfFilter,
        reverbCtrl: revCfg ? { activeDry, bypassDry, activeWet, bypassWet, airShelfDb } : null
      });
    });

    const session = {
      studioMixSession: true,
      stopped: false,
      bypassed,
      headroomGain,
      masterEq: masterEqState,
      masterComp: masterCompState,
      tracks: sessionTracks,
      allNodes
    };
    this.activeStudioMixSession = session;
    this.activeDemoNodes.push(session);

    // 4. Events zeitgenau einplanen (identische Timing-Logik wie playSoundstageMix)
    let maxEndSec = Number(arrangement.durationSec) || 4.8;

    tracks.forEach(track => {
      const trBus = sessionTracks.get(track.id);
      if (!trBus) return;
      const isPerc = track.stem === "percussion";
      const inst = !isPerc ? this[track.stem] : null;
      if (!isPerc && !inst) return;

      track.events.forEach(ev => {
        const startSec = Math.max(0, (Number(ev.beat) || 0) * beatSec);
        const durSec = Math.max(0.12, (Number(ev.durBeats) || 0.5) * beatSec);
        const endSec = startSec + durSec;
        if (endSec > maxEndSec) maxEndSec = endSec;

        const targetAudioTime = baseAudioTime + startSec;
        const timerDelayMs = Math.max(0, Math.round(startSec * 1000) - lookaheadMs);
        const vel = Number.isFinite(ev.vel) ? Math.max(0.12, Math.min(1, ev.vel)) : 0.78;

        this.registerTimer(() => {
          if (!this.isInitialized || this.playbackId !== currentId || session.stopped) return;
          if (isPerc) {
            this.triggerPercussion(ev.percKind || "hat", targetAudioTime, vel, trBus.monoInput, "playback");
          } else {
            let playNotes = Array.isArray(ev.notes) ? ev.notes : [ev.notes];
            if (track.stem === "guitar" && ev.guitarVoicing && playNotes.length >= 3) {
              const voicing = getGuitarChordVoicing(playNotes, ev.bassNote || null);
              if (voicing && voicing.length) playNotes = voicing;
            }
            const chordVel = playNotes.length > 1
              ? Math.min(1, 0.96 / Math.sqrt(playNotes.length)) * vel
              : vel;
            inst.triggerAttackRelease(playNotes, durSec, targetAudioTime, chordVel, {
              outputNode: trBus.monoInput,
              dynamic: vel
            });
          }
        }, timerDelayMs);
      });
    });

    // Bei Hall-Übungen etwas mehr Ausklang zulassen, bevor die Busse abgebaut werden
    const hasLongReverb = Boolean(sessionReverbInputs.hall);
    const tailCleanupExtraMs = hasLongReverb ? 1100 : 500;
    const totalMs = Math.round((maxEndSec + 0.35) * 1000);

    this.registerTimer(() => {
      this.stopStudioMixSession(session);
    }, totalMs + tailCleanupExtraMs);

    if (typeof options.onEnded === "function") {
      this.registerTimer(() => {
        if (this.playbackId !== currentId) return;
        options.onEnded();
      }, totalMs);
    }
    return totalMs;
  }

  /** Lädt, was Schlussmusik, Hörpausen und Begrüßungsmusik brauchen: die Instrumente und ihre leisen Aufnahmen (soft = welche davon). */
  prefetchClosingMusic(stems, soft = ["piano"]) {
    this.prefetchSoundstageStems(stems);
    soft.forEach(stem => { if (stems.includes(stem)) this[stem]?.velocityLayerStore?.pick(0.3); });
  }

  isClosingMusicReady(stems) {
    return stems.every(stem => stem === "perc" ? this.percUsingSamples : this.sampledStems[stem] === true);
  }

  /**
   * Spielt Schlussmusik, Hörpausen und Begrüßungsmusik (Töne aus js/closing-music-performance.js, js/listening-pause-performance.js
   * und js/welcome-music.js) mit festen Instrumenten auf eigenen Spuren, ohne den persönlichen Mixer zu verändern. Alle Töne sind
   * sofort geplant, deshalb stockt auch bei einem Ansichtswechsel nichts; stopPlayback() nimmt sie zurück.
   * gain = Pegel im Ganzen, mix = Pegel einzelner Spuren. Liefert den Vorlauf in Sekunden.
   */
  playClosingMusic(notes, { gain = 1, mix = {} } = {}) {
    if (!this.isInitialized || !this.rawCtx || !notes?.length) return null;
    const rawCtx = this.rawCtx;
    if ((rawCtx.state === "suspended" || rawCtx.state === "interrupted") && typeof rawCtx.resume === "function") {
      try { Promise.resolve(rawCtx.resume()).catch(() => {}); } catch (_) {}
    }
    const buses = {};
    for (const inst of new Set(notes.map(note => note.inst))) {
      const track = CLOSING_MUSIC_TRACKS[inst];
      const bus = this.createSoundstageTrackBus(track.pan, track.gain * (mix[inst] ?? 1) * gain, track.reverb, { ...track, maxGain: 6 });
      if (!bus) return null;
      buses[inst] = bus;
    }
    const hasSoftLayer = Boolean(this.piano?.velocityLayerStore?.samples?.p);
    const leadSec = Math.max(0.1, this.getScheduleLookaheadSec());
    const startAt = this.getAudioTime() + leadSec;
    let endSec = 0;
    notes.forEach(note => {
      const at = startAt + note.at;
      const usesFallback = note.shelfWithoutLayer !== undefined && !hasSoftLayer;
      // Der Anschlag formt die Klangfarbe
      const tone = rawCtx.createBiquadFilter();
      tone.type = "highshelf";
      tone.frequency.value = CLOSING_MUSIC_TRACKS[note.inst].shelfHz;
      tone.gain.value = usesFallback ? note.shelfWithoutLayer : note.shelf;
      // Beim Anschwellen wird der Strich auch heller
      note.tint?.forEach(([sec, value], i) => {
        if (i) tone.gain.linearRampToValueAtTime(value, at + sec);
        else tone.gain.setValueAtTime(value, at + sec);
      });
      const dynamic = note.inst === "piano" ? (usesFallback ? 0.6 : note.dynamic) : note.layer;
      const even = note.even
        ? this[note.inst].getEvenGains?.(note.midi, note.dur + note.releaseSec, note.skipSec) : null;
      const swell = even ? evenOutSwell(note.swell, even.map(gain => gain ** note.even)) : note.swell;
      let out = tone;
      if (swell) {
        // Bogen und Stimme schwellen innerhalb des Tons
        out = rawCtx.createGain();
        swell.forEach(([sec, value], i) => {
          if (i) out.gain.linearRampToValueAtTime(value, at + sec);
          else out.gain.setValueAtTime(value, at + sec);
        });
        tone.connect(out);
      }
      out.connect(buses[note.inst].monoInput);
      if (note.inst === "perc") {
        const level = note.vel * CLOSING_MUSIC_PERC_LEVELS[note.kind];
        this.playPercussionSample(this.percSamples[note.kind], at, level, note.rate, tone, "playback");
        return;
      }
      this[note.inst].triggerAttackRelease([note.midi], note.dur, at, note.vel, {
        outputNode: tone, humanize: false, attackSec: note.attackSec, releaseSec: note.releaseSec, dynamic,
        skipSec: note.skipSec, keepSame: note.keepSame
      });
      endSec = Math.max(endSec, note.at + note.dur + note.releaseSec);
    });
    this.registerTimer(() => Object.values(buses).forEach(bus => this.stopSoundstageBusEntry(bus)), (leadSec + endSec + 0.4) * 1000);
    return leadSec;
  }

  /** Blendet laufende Musik auf eigenen Spuren weich aus. Beginnt in der Zeit etwas Neues, räumt dessen stopPlayback() auf. */
  fadeOutClosingMusic(fadeSec) {
    const buses = this.activeDemoNodes.filter(entry => entry.soundstageBus);
    if (!buses.length || !this.rawCtx) return;
    const now = this.rawCtx.currentTime;
    buses.forEach(({ outGain }) => {
      outGain.gain.cancelScheduledValues(now);
      outGain.gain.setTargetAtTime(0, now, fadeSec / 4);
    });
    this.registerTimer(() => this.stopPlayback(), fadeSec * 1000);
  }

  /**
   * Kurzer Stereo-Test (weicher Ton links, dann rechts), damit Nutzer ihre Kopfhörer prüfen können.
   */
  playStereoLRCheck(onSideChange = null, onDone = null) {
    if (!this.isInitialized || !this.rawCtx) return;
    this.stopPlayback();
    const currentId = this.playbackId;
    const busL = this.createSoundstageTrackBus(-0.95, 0.85, 0.08);
    const busR = this.createSoundstageTrackBus(0.95, 0.85, 0.08);
    if (!busL || !busR) return;

    const inst = this.piano || this.guitar;
    const now = this.getAudioTime() + 0.04;
    if (typeof onSideChange === "function") onSideChange("L");
    if (inst) {
      inst.triggerAttackRelease(["C5"], 0.42, now, 0.78, { outputNode: busL.monoInput, dynamic: 0.75 });
    }
    this.registerTimer(() => {
      if (this.playbackId !== currentId) return;
      if (typeof onSideChange === "function") onSideChange("R");
      const tR = this.getAudioTime() + 0.03;
      if (inst) {
        inst.triggerAttackRelease(["G5"], 0.48, tR, 0.78, { outputNode: busR.monoInput, dynamic: 0.75 });
      }
    }, 520);
    this.registerTimer(() => {
      if (this.playbackId !== currentId) return;
      if (typeof onSideChange === "function") onSideChange("");
      if (typeof onDone === "function") onDone();
    }, 1150);
    this.registerTimer(() => {
      this.stopSoundstageBusEntry(busL);
      this.stopSoundstageBusEntry(busR);
    }, 1650);
  }

  /**
   * Eigenständiger kontinuierlicher Bordun- / Stimmton-Generator (#viewDrone).
   * Läuft entkoppelt von stopPlayback() auf einem eigenen Bus in masterGain
   * und wird über stopDroneGenerator() knacksfrei ausgeblendet.
   */
  isDroneGeneratorRunning() {
    return Boolean(this.activeDroneSession);
  }

  getDroneVoiceSpecs(baseHz, voicing = "fifth") {
    const f = Math.max(32, Math.min(2093, Number(baseHz) || 130.81));
    if (voicing === "root") {
      return [{ hz: f, gain: 1.0 }];
    }
    if (voicing === "octave") {
      return [
        { hz: f, gain: 0.78 },
        { hz: f * 2.0, gain: 0.40 }
      ];
    }
    if (voicing === "full") {
      return [
        { hz: f, gain: 0.70 },
        { hz: f * 1.5, gain: 0.36 },
        { hz: f * 2.0, gain: 0.30 }
      ];
    }
    // Standard: Grundton + reine Quinte (3:2)
    return [
      { hz: f, gain: 0.78 },
      { hz: f * 1.5, gain: 0.45 }
    ];
  }

  startDroneGenerator(options = {}) {
    if ((!this.isInitialized && !this.graphBuilt) || !this.rawCtx || !this.masterGain) return false;
    if ((this.rawCtx.state === "suspended" || this.rawCtx.state === "interrupted") && typeof this.rawCtx.resume === "function") {
      try { Promise.resolve(this.rawCtx.resume()).catch(() => {}); } catch (_) {}
    }

    const baseHz = Math.max(32, Math.min(2093, Number(options.baseHz) || 130.81));
    const voicing = ["root", "fifth", "octave", "full"].includes(options.voicing) ? options.voicing : "fifth";
    const timbre = ["strings", "tanpura", "organ", "sine"].includes(options.timbre) ? options.timbre : "strings";
    const volume = Math.max(0.05, Math.min(1, Number.isFinite(options.volume) ? options.volume : 0.65));

    // Laufende Session weich überblenden
    if (this.activeDroneSession) {
      this.stopDroneGenerator(0.14);
    }

    const rawCtx = this.rawCtx;
    const now = rawCtx.currentTime || 0;
    const voices = this.getDroneVoiceSpecs(baseHz, voicing);
    const oscs = [];
    const nodes = [];

    const voiceSum = rawCtx.createGain();
    voiceSum.gain.value = 1.0;
    nodes.push(voiceSum);

    let chainOut = voiceSum;

    if (timbre === "strings") {
      const lp = rawCtx.createBiquadFilter();
      lp.type = "lowpass";
      const cutoff = Math.min(1900, Math.max(460, baseHz * 4.4));
      lp.frequency.setValueAtTime(cutoff, now);
      lp.Q.value = 0.75;
      voiceSum.connect(lp);
      nodes.push(lp);

      // Sanfte Atmung des Tiefpassfilters
      const lfo = rawCtx.createOscillator();
      lfo.type = "sine";
      lfo.frequency.setValueAtTime(0.18, now);
      const lfoGain = rawCtx.createGain();
      lfoGain.gain.setValueAtTime(Math.min(120, cutoff * 0.14), now);
      lfo.connect(lfoGain);
      lfoGain.connect(lp.frequency);
      lfo.start(now);
      oscs.push(lfo);
      nodes.push(lfoGain);

      chainOut = lp;
    } else if (timbre === "tanpura") {
      const lp = rawCtx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(Math.min(2600, Math.max(950, baseHz * 8.0)), now);
      lp.Q.value = 0.8;

      const formant = rawCtx.createBiquadFilter();
      formant.type = "peaking";
      const formantHz = Math.min(1600, Math.max(580, baseHz * 5.0));
      formant.frequency.setValueAtTime(formantHz, now);
      formant.Q.value = 2.1;
      formant.gain.setValueAtTime(4.8, now);

      voiceSum.connect(lp);
      lp.connect(formant);
      nodes.push(lp, formant);

      const lfo = rawCtx.createOscillator();
      lfo.type = "sine";
      lfo.frequency.setValueAtTime(0.24, now);
      const lfoGain = rawCtx.createGain();
      lfoGain.gain.setValueAtTime(Math.min(180, formantHz * 0.18), now);
      lfo.connect(lfoGain);
      lfoGain.connect(formant.frequency);
      lfo.start(now);
      oscs.push(lfo);
      nodes.push(lfoGain);

      chainOut = formant;
    } else if (timbre === "organ") {
      const lp = rawCtx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(2400, now);
      lp.Q.value = 0.6;
      voiceSum.connect(lp);
      nodes.push(lp);
      chainOut = lp;
    }

    const addOsc = (type, freq, detuneCents, gainVal) => {
      if (freq > 14000) return;
      const osc = rawCtx.createOscillator();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (detuneCents) osc.detune.setValueAtTime(detuneCents, now);
      const g = rawCtx.createGain();
      g.gain.setValueAtTime(gainVal, now);
      osc.connect(g);
      g.connect(voiceSum);
      osc.start(now);
      oscs.push(osc);
      nodes.push(g);
    };

    voices.forEach((v) => {
      if (timbre === "strings") {
        addOsc("triangle", v.hz, 0, v.gain * 0.56);
        addOsc("sawtooth", v.hz, -4.0, v.gain * 0.18);
        addOsc("sawtooth", v.hz, 4.2, v.gain * 0.18);
      } else if (timbre === "tanpura") {
        addOsc("triangle", v.hz, -2.5, v.gain * 0.44);
        addOsc("triangle", v.hz, 2.2, v.gain * 0.40);
        addOsc("sawtooth", v.hz, 0.8, v.gain * 0.22);
        addOsc("sine", v.hz * 3.0, 0, v.gain * 0.08);
      } else if (timbre === "organ") {
        addOsc("sine", v.hz, 0, v.gain * 0.66);
        addOsc("sine", v.hz * 2.0, 0, v.gain * 0.24);
        addOsc("sine", v.hz * 3.0, 0, v.gain * 0.10);
      } else {
        addOsc("sine", v.hz, 0, v.gain * 0.88);
      }
    });

    const busGain = rawCtx.createGain();
    const timbreScale = timbre === "sine" ? 0.34 : (timbre === "organ" ? 0.36 : 0.40);
    const targetGain = volume * timbreScale;
    busGain.gain.setValueAtTime(0.0001, now);
    busGain.gain.linearRampToValueAtTime(targetGain, now + 0.22);

    chainOut.connect(busGain);
    busGain.connect(this.masterGain);
    nodes.push(busGain);

    // Dezenter Raumhall für Streicher- & Tanpura-Bordun
    if ((timbre === "strings" || timbre === "tanpura") && this.stemReverbBusGain) {
      const revSend = rawCtx.createGain();
      revSend.gain.setValueAtTime(timbre === "tanpura" ? 0.28 : 0.22, now);
      busGain.connect(revSend);
      revSend.connect(this.stemReverbBusGain);
      nodes.push(revSend);
    }

    this.activeDroneSession = {
      busGain,
      timbreScale,
      oscs,
      nodes,
      options: { baseHz, voicing, timbre, volume }
    };
    this.syncReverbReturnState();
    return true;
  }

  setDroneGeneratorVolume(volume) {
    const session = this.activeDroneSession;
    if (!session || !this.rawCtx) return;
    const clamped = Math.max(0.05, Math.min(1, Number.isFinite(volume) ? volume : 0.65));
    session.options.volume = clamped;
    const target = clamped * (session.timbreScale || 0.38);
    smoothSetAudioParam(session.busGain.gain, target, this.rawCtx, 0.05);
  }

  stopDroneGenerator(fadeSec = 0.16) {
    const session = this.activeDroneSession;
    if (!session) return;
    this.activeDroneSession = null;
    const rawCtx = this.rawCtx;
    const dur = Math.max(0.04, Number(fadeSec) || 0.16);
    try {
      if (rawCtx && session.busGain) {
        const now = rawCtx.currentTime || 0;
        session.busGain.gain.cancelScheduledValues(now);
        const cur = Math.max(0.0001, session.busGain.gain.value || 0.0001);
        session.busGain.gain.setValueAtTime(cur, now);
        session.busGain.gain.linearRampToValueAtTime(0.0001, now + dur);
      }
    } catch (_) {}
    setTimeout(() => {
      session.oscs.forEach(o => {
        safeStopAudioNode(o);
        safeDisconnectAudioNode(o);
      });
      session.nodes.forEach(n => {
        safeDisconnectAudioNode(n);
      });
      this.syncReverbReturnState();
    }, Math.round((dur + 0.06) * 1000));
  }

  registerTimer(callback, delayMs) {
    const timerId = setTimeout(callback, delayMs);
    this.activeTimers.push(timerId);
    return timerId;
  }
}

const audioEngine = new AudioEngine();

// ---------------------------------------------------------------------------
// Sample-Bundles bedarfsorientiert & nicht-blockierend laden
// index.html führt die Instrument-Bundles als Platzhalter mit data-lazy-sample und data-lazy-src
// auf (Typ text/plain). Sie werden NICHT mehr beim Parsen von audio.js vor den übrigen Skripten
// geladen, sondern gezielt je Bedarf: Welle 1 (Klavier, Perkussion & aktive Mixer-Stems) startet
// erst nach dem App-Start, inaktive Stems auf iOS/Low-RAM/Save-Data gar nicht im Hintergrund und
// sonst erst nach window.load im Leerlauf. Bei Netzwerkfehler (z. B. offline) wird der Eintrag
// freigegeben, damit ein späterer Versuch wieder online sauber nachlädt.
// Im Mobile-Bundle sind alle Samples eingebettet, dann gibt es keine Platzhalter.
// ---------------------------------------------------------------------------
const _samplePackBundleLoads = {};
if (typeof window !== "undefined") {
  window.EARLAB_SAMPLE_PACKS = window.EARLAB_SAMPLE_PACKS || {};
}

function getSamplePackPlaceholder(key) {
  if (!key || typeof document === "undefined" || typeof document.querySelector !== "function") return null;
  return document.querySelector(`script[data-lazy-sample="${key}"][data-lazy-src]`);
}

function hasSamplePackBundlePlaceholder(key) {
  return Boolean(getSamplePackPlaceholder(key));
}

function ensureSamplePackBundleLoaded(key) {
  if (!key || typeof window === "undefined") return Promise.resolve(false);
  window.EARLAB_SAMPLE_PACKS = window.EARLAB_SAMPLE_PACKS || {};
  if (window.EARLAB_SAMPLE_PACKS[key]) return Promise.resolve(true);
  if (_samplePackBundleLoads[key]) return _samplePackBundleLoads[key].promise;
  const placeholder = getSamplePackPlaceholder(key);
  if (!placeholder) return Promise.resolve(false);
  const src = placeholder.getAttribute("data-lazy-src");
  if (!src) return Promise.resolve(false);

  const entry = { pending: true, promise: null };
  entry.promise = new Promise(resolve => {
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = () => {
      entry.pending = false;
      const ok = Boolean(window.EARLAB_SAMPLE_PACKS[key]);
      if (!ok) {
        delete _samplePackBundleLoads[key];
        script.remove?.();
      }
      resolve(ok);
    };
    script.onerror = () => {
      entry.pending = false;
      delete _samplePackBundleLoads[key];
      script.remove?.();
      console.warn(`Sample-Bundle "${key}" konnte nicht geladen werden, nutze Synth-Fallback.`);
      resolve(false);
    };
    document.head.appendChild(script);
  });
  _samplePackBundleLoads[key] = entry;
  return entry.promise;
}

function startSamplePackBundleLoading(keys = null) {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  window.EARLAB_SAMPLE_PACKS = window.EARLAB_SAMPLE_PACKS || {};
  if (Array.isArray(keys)) {
    keys.forEach(key => { ensureSamplePackBundleLoaded(key); });
    return;
  }
  if (!document.querySelectorAll) return;
  document.querySelectorAll("script[data-lazy-sample][data-lazy-src]").forEach(placeholder => {
    const key = placeholder.getAttribute("data-lazy-sample");
    if (key) ensureSamplePackBundleLoaded(key);
  });
}

function isSamplePackBundlePending(key) {
  return Boolean(_samplePackBundleLoads[key]?.pending);
}

function waitForSamplePackBundle(key) {
  if (typeof window !== "undefined" && window.EARLAB_SAMPLE_PACKS?.[key]) return Promise.resolve(true);
  if (_samplePackBundleLoads[key]) return _samplePackBundleLoads[key].promise;
  return ensureSamplePackBundleLoaded(key);
}

function waitForSampleWave2Idle(delayMs = 800) {
  if (typeof window === "undefined" || typeof document === "undefined") return Promise.resolve();
  const waitAfterLoad = () => new Promise(resolve => {
    const finish = () => {
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(() => resolve(), { timeout: 2500 });
      } else {
        resolve();
      }
    };
    setTimeout(finish, delayMs);
  });
  if (document.readyState === "complete") return waitAfterLoad();
  return new Promise(resolve => {
    let settled = false;
    const go = () => {
      if (settled) return;
      settled = true;
      waitAfterLoad().then(resolve);
    };
    window.addEventListener("load", go, { once: true });
    setTimeout(go, 4000);
  });
}
