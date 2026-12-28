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
// Nicht dabei, obwohl in denselben Bereichen: Übungen mit festen Klängen (Bordun, Jazz, Singen, Keyboard),
// mit mehreren Stimmen (Diktat, Stimmen heraushören) und Intonation, wo das Vibrato stören würde.
const INSTRUMENT_ROTATION_MODES = Object.freeze([
  "interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-custom",
  "chord-arp-up", "chord-arp-down", "interval-chords", "chord-inversions", "chord-type-inversion",
  "solfege", "melody",
  "cadence", "cadence-minor", "modulation", "cadence-endings", "cadence-endings-minor"
]);
const INSTRUMENT_ROTATION_LOAD_WAIT_MS = 15000;

let instrumentRotationBag = [];
let lastInstrumentRotationStem = null;
let instrumentRotationLoad = null; // { stem, at }: Aufnahmen laden nacheinander
const instrumentRotationRequested = new Set();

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
  const stem = INSTRUMENT_ROTATION_STEMS.find(key => !ready(key) && !instrumentRotationRequested.has(key));
  instrumentRotationLoad = stem ? { stem, at: now } : null;
  if (!stem) return;
  instrumentRotationRequested.add(stem);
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
