/**
 * Lauscher • Klangwahl: Mix-Presets merken und Instrumente je Aufgabe wechseln
 *
 * Gespeichert in profile.instrumentMix = { preset, custom }. state.mixer enthält immer die eingestellten Pegel;
 * was gerade klingt, liefert getPlaybackMixer(). Nur beim Preset „rotate“ (Wechselndes Instrument) weicht es ab:
 * In den Übungen aus INSTRUMENT_ROTATION_MODES bekommt jede Aufgabe ein eigenes Instrument (ex.rotationStem) und
 * behält es beim Wiederholen, beim Vergleich nach einem Fehler und in der klingenden Antwort.
 * Überall sonst und in Prüfungen klingt das Klavier.
 */

"use strict";

const INSTRUMENT_MIX_STEMS = Object.freeze(["piano", "guitar", "strings", "brass", "voice", "bass"]);
const INSTRUMENT_MIX_PRESETS = Object.freeze({
  piano:     Object.freeze({ piano: 0.90, guitar: 0.00, strings: 0.00, brass: 0.00, voice: 0.00, bass: 0.00 }),
  duo:       Object.freeze({ piano: 0.90, guitar: 0.85, strings: 0.00, brass: 0.00, voice: 0.00, bass: 0.00 }),
  ensemble:  Object.freeze({ piano: 0.85, guitar: 0.70, strings: 0.45, brass: 0.00, voice: 0.00, bass: 0.80 }),
  orchestra: Object.freeze({ piano: 0.35, guitar: 0.00, strings: 0.85, brass: 0.65, voice: 0.00, bass: 0.85 }),
  // Grundlage außerhalb der wechselnden Übungen
  rotate:    Object.freeze({ piano: 0.90, guitar: 0.00, strings: 0.00, brass: 0.00, voice: 0.00, bass: 0.00 })
});

const INSTRUMENT_ROTATION_STEMS = Object.freeze(["piano", "guitar", "strings", "brass", "voice"]);
const INSTRUMENT_ROTATION_LEVEL = 0.90;
// Einzeln gespielt sind die Instrumente verschieden laut. Gemessen in LUFS über Melodie, Kadenz, Akkord und
// Zweiklang: Gitarre rund 7 dB, Streicher rund 1,5 dB leiser als das Klavier.
const INSTRUMENT_ROTATION_TRIMS = Object.freeze({ piano: 1, guitar: 2.15, strings: 1.2, brass: 1, voice: 1.05 });
// Korrektur in Zehntel-dB je Halbton C2–C6, zusätzlich zum Grundpegel. Gemessen mit den
// Hauptsamples (0,85 s, Ziel −27 LUFS bei 67 %, trocken und mit natürlichem Raum, 44,1/48 kHz).
// Ein Teil der natürlichen Pegelunterschiede bleibt stehen. Bei neuen Aufnahmen erneut messen.
const ROTATION_PITCH_DB10 = Object.freeze({
  piano: [
     -2,  -1,   0,   1,  -1,   0,  -4,  -3,  -6,  -4,  -6,  -4,
     -1,   1,  -4,  -3,  -3,  -1,  -7,  -4,  -7,  -6,  -9,  -4,
    -10,  -6, -11,  -4,  -8,  -5,  -6,  -3, -11,  -1,  -7,  -8,
     -9,  -9, -12,   1,  -1,  -4,  -3,   1,   2,  -3,   5,   2,
     12
  ],
  guitar: [
    -74, -73, -71, -70, -69, -59, -53, -49, -48, -49, -48, -46,
    -40, -40, -46, -40, -31, -21, -18,  -9, -12, -15, -15,  -7,
    -10,  -7,  -5,   3,  -2,   6,  11,  15,  17,  15,  21,  25,
     31,  30,  28,  28,  23,  43,  39,  53,  54,  52,  53,  50,
     55
  ],
  strings: [
     19,  18,  14,  12,  11,  -4,  -4,  -4,   3,   4,   4,  10,
     15,  12,   9,   6,   7,  17,  17,  16,  -4,  -7, -11,   7,
      4,   6, -10,  -7, -11,   6,   0,   0, -10,  -8, -10,   1,
     -5,  -3,  -8,  -7,  -6, -14, -14, -13,  -6,  -9,  -9,  -3,
     -5
  ],
  brass: [
     18,  17,  17,  17,  17,  12,  11,  11,  -3,  -3,  -4,  -4,
     -4,  -5,   4,   2,  -1,  16,  16,  12,   5,   8,   6,   8,
      5,   5, -10,  -6, -12,  -2,   0,  -6,  -1,  -3,  -3,   3,
     -1,  -1,  -3,  -1,  -3,   0,  -1,  -7,  -8,  -9, -14, -14,
    -11
  ],
  voice: [
     30,  26,  23,  20,  17,  14,  13,  10,   7,   4,  -1,  -3,
      1,  -2,  -8, -16,  -9,  -9,  -6,  -8,  -5,   6,  -5,   0,
      5,  -2,   2,  14,   7,   6,   6,   6,   4,  -6,  -9,  -5,
     14,   9,   5,  19,  20,  17,  19,  16,  17,  11,  10,   7,
     -3
  ]
});

// Für kurze Antworten gelten eigene Pegel, weil die gehaltenen Klänge langsamer einschwingen.
const ROTATION_ANSWER_DB = Object.freeze({ piano: -1, guitar: -1.2, strings: 1.4, brass: 0.8, voice: 1.9 });

function rotationNoteGain(stem, midi, mode, phrase, duration) {
  const pitch = ROTATION_PITCH_DB10[stem];
  if (!pitch || !Number.isFinite(midi)) return 1;
  // Beide Intervalltöne teilen die Korrektur des Ausgangstons. intervalLevelDb gleicht den
  // zweiten bereits relativ dazu an. Die erste Note darf die gesuchte Entfernung nie verraten.
  const reference = phrase?.pair?.[0] ?? midi;
  const index = Math.max(0, Math.min(pitch.length - 1, Math.round(reference) - 36));
  let db = pitch[index] / 10;
  const sustained = stem === "strings" || stem === "brass" || stem === "voice";
  if (mode === "success-echo") {
    db += ROTATION_ANSWER_DB[stem];
  } else if (phrase?.pair) {
    db += sustained ? (stem === "voice" ? 1.25 : 1) : -0.4;
  } else if (mode === "interval" && !phrase) {
    // Kurze Einzeltöne und freie Intervalle enden schon während des Anschwellens.
    const short = Math.max(0, Math.min(1, (0.75 - duration) / 0.3));
    db += short * (sustained ? 1.2 : -1);
  } else if (mode === "interval-harmonic") {
    db += sustained ? -1.8 : (stem === "guitar" ? 2.4 : 1.6);
  } else if (mode === "cadence" && !phrase) {
    // Bei langen Akkorden verklingen Klavier und Gitarre früher als das Ensemble.
    const length = Math.max(0, Math.min(1, (duration - 0.85) / 1.55));
    db += length * (sustained ? -1.8 : (stem === "guitar" ? 2.3 : 1.7));
  } else if (phrase?.kind === "cadence") {
    const length = Math.max(0, Math.min(1, (duration - 1) / 0.8));
    db += length * (sustained ? -0.9 : 0.9);
  }
  return 10 ** (db / 20);
}

// Nicht dabei, obwohl in denselben Bereichen: Übungen mit festen Klängen (Bordun, Jazz, Singen, Keyboard),
// mit mehreren Stimmen (Diktat, Stimmen heraushören) und Intonation, wo das Vibrato stören würde.
const INSTRUMENT_ROTATION_MODES = Object.freeze([
  "interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-custom",
  "chord-arp-up", "chord-arp-down", "interval-chords", "chord-inversions", "chord-type-inversion",
  "solfege", "melody",
  "cadence", "cadence-minor", "modulation", "cadence-endings", "cadence-endings-minor"
]);
const INSTRUMENT_ROTATION_LOAD_WAIT_MS = 15000;
const INSTRUMENT_ROTATION_RETRY_MS = 180000; // z. B. nach kurzem Offline

let instrumentRotationBag = [];
let lastInstrumentRotationStem = null;
let instrumentRotationLoad = null; // { stem, at }: Aufnahmen laden nacheinander
const instrumentRotationRequested = new Map(); // Instrument → Zeitpunkt der letzten Anforderung
const instrumentRotationEvicted = new Set();

/** Merkt einen auf iOS/Low-RAM entladenen Stem für einen späteren Durchlauf (N-07). */
function noteInstrumentRotationStemEvicted(stem) {
  if (INSTRUMENT_ROTATION_STEMS.includes(stem)) {
    instrumentRotationEvicted.add(stem);
  }
}

/** Ohne hörbares Akkordinstrument blieben Übungen stumm (der Bass allein spielt nur Basstöne). */
function isInstrumentMixAudible(mix) {
  return INSTRUMENT_MIX_STEMS.some(stem => stem !== "bass" && Number(mix?.[stem]) > 0.005);
}

function sanitizeInstrumentMix(raw) {
  const src = (raw && typeof raw === "object" && !Array.isArray(raw)) ? raw : {};
  const customSrc = (src.custom && typeof src.custom === "object") ? src.custom : {};
  const custom = {};
  INSTRUMENT_MIX_STEMS.forEach(stem => {
    const level = customSrc[stem];
    custom[stem] = typeof level === "number" && Number.isFinite(level) ? Math.round(Math.max(0, Math.min(1, level)) * 100) / 100 : 0;
  });
  // Ein stummer Mix gilt nur bis zum Neustart, sonst bliebe die App danach ohne erkennbaren Grund still
  const audible = isInstrumentMixAudible(custom);
  const known = src.preset === "custom" ? audible : Object.prototype.hasOwnProperty.call(INSTRUMENT_MIX_PRESETS, src.preset);
  return {
    preset: known ? src.preset : "piano",
    custom: audible ? custom : { ...INSTRUMENT_MIX_PRESETS.piano }
  };
}

/** Felder für AppState (mixer, customMixer, activePreset) aus dem Profil */
function readInstrumentMixState(profile) {
  const { preset, custom } = sanitizeInstrumentMix(profile?.instrumentMix);
  return {
    activePreset: preset,
    customMixer: custom,
    mixer: { ...(preset === "custom" ? custom : INSTRUMENT_MIX_PRESETS[preset]) }
  };
}

function saveInstrumentMix() {
  if (!state.profile) state.profile = createDefaultProfile();
  state.profile.instrumentMix = { preset: state.activePreset, custom: { ...state.customMixer } };
  saveUserProfile(state.profile);
}

function syncInstrumentMixControls() {
  syncMixerSliders();
  document.querySelectorAll("[data-preset]").forEach(btn => {
    setToggleActive(btn, btn.dataset.preset === state.activePreset);
  });
  const hint = document.getElementById("mixerPresetHint");
  if (hint) {
    hint.dataset.i18n = state.activePreset === "rotate" ? "mixer.presetRotateHint" : "mixer.presetHint";
    hint.textContent = getStaticI18nText(hint.dataset.i18n);
  }
}

/** Nach Profil-Import und Zurücksetzen */
function applyInstrumentMixFromProfile() {
  Object.assign(state, readInstrumentMixState(state.profile));
  syncInstrumentMixControls();
  applyPlaybackMixer();
}

function setInstrumentPreset(preset) {
  const levels = preset === "custom" ? state.customMixer : INSTRUMENT_MIX_PRESETS[preset];
  if (!levels) return false;
  state.activePreset = preset;
  state.mixer = { ...levels };
  syncInstrumentMixControls();
  saveInstrumentMix();
  return true;
}

/** Nach einer Änderung an state.mixer von Hand. Beim Ziehen eines Reglers mit save: false, gespeichert wird beim Loslassen. */
function adoptCustomInstrumentMix({ save = true } = {}) {
  state.customMixer = { ...state.mixer };
  state.activePreset = "custom";
  syncInstrumentMixControls();
  if (save) saveInstrumentMix();
}

function isInstrumentRotationActive() {
  return state.activePreset === "rotate" && state.currentView === "exercise" && !state.exam?.active
    && Boolean(state.currentExercise) && INSTRUMENT_ROTATION_MODES.includes(state.settings.mode);
}

/** Lädt fehlende Aufnahmen einzeln nach. Bis dahin wechseln nur die Instrumente, die schon bereit sind. */
function loadNextRotationStem(now = Date.now()) {
  const ready = stem => audioEngine.sampledStems?.[stem] === true;
  if (!audioEngine.graphBuilt) return;
  if (instrumentRotationLoad && !ready(instrumentRotationLoad.stem)
    && now - instrumentRotationLoad.at < INSTRUMENT_ROTATION_LOAD_WAIT_MS) return;
  let stem = INSTRUMENT_ROTATION_STEMS.find(key => !ready(key) && !instrumentRotationRequested.has(key));
  if (!stem && instrumentRotationEvicted.size > 0) {
    stem = [...instrumentRotationEvicted].find(key => !ready(key)) || null;
    if (stem) instrumentRotationEvicted.delete(stem);
  }
  stem ||= INSTRUMENT_ROTATION_STEMS.find(key => !ready(key) && now - instrumentRotationRequested.get(key) >= INSTRUMENT_ROTATION_RETRY_MS);
  instrumentRotationLoad = stem ? { stem, at: now } : null;
  if (!stem) return;
  instrumentRotationRequested.set(stem, now);
  audioEngine.prefetchStem(stem);
}

/** Zieht reihum aus einem gemischten Beutel, nie zweimal hintereinander dasselbe Instrument */
function pickRotationStem() {
  const ready = INSTRUMENT_ROTATION_STEMS.filter(stem => stem === "piano" || audioEngine.sampledStems?.[stem] === true);
  if (ready.length === 1) return ready[0];
  let pool = instrumentRotationBag.filter(stem => ready.includes(stem) && stem !== lastInstrumentRotationStem);
  if (!pool.length) {
    instrumentRotationBag = [...ready];
    pool = ready.filter(stem => stem !== lastInstrumentRotationStem);
  }
  const stem = pool[Math.floor(Math.random() * pool.length)];
  instrumentRotationBag = instrumentRotationBag.filter(key => key !== stem);
  return stem;
}

function getRotationStem() {
  if (!isInstrumentRotationActive()) return null;
  const ex = state.currentExercise;
  if (!ex.rotationStem) {
    loadNextRotationStem();
    ex.rotationStem = pickRotationStem();
    lastInstrumentRotationStem = ex.rotationStem;
  }
  return ex.rotationStem;
}

function getPlaybackMixer() {
  const rotationStem = getRotationStem();
  if (!rotationStem) return state.mixer;
  return Object.fromEntries(INSTRUMENT_MIX_STEMS.map(stem => [stem, stem === rotationStem ? INSTRUMENT_ROTATION_LEVEL : 0]));
}

function applyPlaybackMixer() {
  audioEngine?.setMixerGains?.(getPlaybackMixer(), getRotationStem() ? INSTRUMENT_ROTATION_TRIMS : null);
}
