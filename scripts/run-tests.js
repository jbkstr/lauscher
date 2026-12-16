#!/usr/bin/env node
/**
 * Lauscher • Automatisierte Logik-Tests (ohne npm / externe Abhängigkeiten).
 *
 * Lädt die App-Skripte in exakter index.html-Reihenfolge (ohne Audio-Samples)
 * in eine isolierte Node-VM und prüft:
 *   1. Tuner-DSP & Pitch-Erkennung (synthetische Signale inkl. Tiefton-Dezimierung)
 *   2. Alle Übungs-Generatoren über sämtliche Modi und Stufen + Sitzungs-Gedächtnis
 *   3. Rhythmus-Tap-Auswertung & Notations-/Akkord-Helfer
 *   4. Nashville Number System & Tonarten-/Transpositions-Helfer
 *   5. Lokales Meilenstein-System (Achievements)
 *
 * Aufruf:
 *   node scripts/run-tests.js
 */

"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ROOT = path.resolve(__dirname, "..");

function createStubElement() {
  const attrs = new Map();
  const classes = new Set();
  const styleMap = new Map();
  const el = {
    tagName: "DIV",
    id: "",
    innerHTML: "",
    textContent: "",
    value: "",
    checked: false,
    disabled: false,
    hidden: false,
    dataset: {},
    clientWidth: 390,
    clientHeight: 700,
    scrollWidth: 390,
    scrollHeight: 700,
    offsetWidth: 390,
    offsetHeight: 700,
    children: [],
    childNodes: [],
    parentElement: null,
    classList: {
      add(...names) { names.forEach(n => classes.add(n)); },
      remove(...names) { names.forEach(n => classes.delete(n)); },
      toggle(n, force) {
        if (force === undefined) {
          if (classes.has(n)) { classes.delete(n); return false; }
          classes.add(n); return true;
        }
        if (force) classes.add(n); else classes.delete(n);
        return Boolean(force);
      },
      contains(n) { return classes.has(n); }
    },
    style: {
      setProperty(k, v) { styleMap.set(k, String(v)); },
      removeProperty(k) { styleMap.delete(k); },
      getPropertyValue(k) { return styleMap.get(k) || ""; }
    },
    setAttribute(k, v) { attrs.set(k, String(v)); },
    getAttribute(k) { return attrs.has(k) ? attrs.get(k) : null; },
    removeAttribute(k) { attrs.delete(k); },
    hasAttribute(k) { return attrs.has(k); },
    addEventListener() {},
    removeEventListener() {},
    querySelector() { return null; },
    querySelectorAll() { return []; },
    closest() { return null; },
    appendChild(child) { this.children.push(child); return child; },
    removeChild(child) { return child; },
    insertBefore(child) { this.children.push(child); return child; },
    replaceChildren(...nodes) { this.children = nodes; },
    getBoundingClientRect() { return { top: 0, left: 0, width: 390, height: 80, right: 390, bottom: 80 }; },
    focus() {},
    blur() {},
    click() {},
    scrollIntoView() {}
  };
  return el;
}

function loadAppSandbox() {
  const indexHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const scriptRe = /<script\b[^>]*\s(?:data-lazy-)?src="([^"]+)"[^>]*><\/script>/g;
  const scripts = [];
  let match;
  while ((match = scriptRe.exec(indexHtml)) !== null) {
    const src = match[1];
    if (/^(https?:|\/\/|data:)/i.test(src)) continue;
    if (src.startsWith("samples/")) continue;
    scripts.push(src);
  }

  const storage = new Map();
  const sessionStore = new Map();
  const docEl = createStubElement();
  const bodyEl = createStubElement();
  const headEl = createStubElement();

  const sandbox = {
    console,
    Math, Date, JSON, Object, Array, Map, Set, Number, String, Boolean, RegExp, Error, TypeError, RangeError, Promise,
    parseInt, parseFloat, isNaN, isFinite, encodeURIComponent, decodeURIComponent, URLSearchParams, TextEncoder,
    Float32Array, Float64Array, Int16Array, Int32Array, Uint8Array, Uint16Array, Uint32Array,
    setTimeout: () => 0,
    clearTimeout() {},
    setInterval: () => 0,
    clearInterval() {},
    requestAnimationFrame: () => 0,
    cancelAnimationFrame() {},
    performance: { now: () => 1000 },
    navigator: { language: "de-DE", languages: ["de-DE"], userAgent: "lauscher-test" },
    localStorage: {
      getItem: (k) => (storage.has(k) ? storage.get(k) : null),
      setItem: (k, v) => { storage.set(k, String(v)); },
      removeItem: (k) => { storage.delete(k); },
      clear: () => { storage.clear(); }
    },
    sessionStorage: {
      getItem: (k) => (sessionStore.has(k) ? sessionStore.get(k) : null),
      setItem: (k, v) => { sessionStore.set(k, String(v)); },
      removeItem: (k) => { sessionStore.delete(k); },
      clear: () => { sessionStore.clear(); }
    },
    document: {
      readyState: "complete",
      documentElement: docEl,
      body: bodyEl,
      head: headEl,
      addEventListener() {},
      removeEventListener() {},
      getElementById: () => null,
      querySelector: () => null,
      querySelectorAll: () => [],
      createElement: () => createStubElement(),
      createTextNode: (t) => ({ nodeType: 3, textContent: String(t) })
    },
    window: {
      addEventListener() {},
      removeEventListener() {},
      matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
      history: { pushState() {}, replaceState() {}, back() {} },
      location: { protocol: "https:", hostname: "jbkstr.github.io", origin: "https://jbkstr.github.io", pathname: "/lauscher/", hash: "", search: "", href: "https://jbkstr.github.io/lauscher/" },
      innerWidth: 390,
      innerHeight: 844,
      devicePixelRatio: 2
    },
    ResizeObserver: class { observe() {} unobserve() {} disconnect() {} },
    MutationObserver: class { observe() {} disconnect() {} }
  };

  sandbox.globalThis = sandbox;
  sandbox.self = sandbox;
  sandbox.window.document = sandbox.document;
  sandbox.window.localStorage = sandbox.localStorage;
  sandbox.window.sessionStorage = sandbox.sessionStorage;
  sandbox.window.navigator = sandbox.navigator;

  vm.createContext(sandbox);
  for (const rel of scripts) {
    const code = fs.readFileSync(path.join(ROOT, rel), "utf8");
    vm.runInContext(code, sandbox, { filename: rel });
  }
  return sandbox;
}

function makeHarmonicSignal(freqHz, sampleRate, length, harmonics = [1.0, 0.55, 0.3, 0.15]) {
  const buf = new Float32Array(length);
  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    let sum = 0;
    for (let h = 0; h < harmonics.length; h++) {
      sum += harmonics[h] * Math.sin(2 * Math.PI * freqHz * (h + 1) * t);
    }
    buf[i] = sum * 0.25;
  }
  return buf;
}

function centsDiff(measuredHz, expectedHz) {
  return 1200 * Math.log2(measuredHz / expectedHz);
}

const results = [];
const asyncTests = [];
function runTest(name, fn) {
  try {
    fn();
    results.push({ name, ok: true });
  } catch (err) {
    results.push({ name, ok: false, err });
  }
}
function runAsyncTest(name, fn) {
  asyncTests.push({ name, fn });
}

const sb = loadAppSandbox();
const getLex = (expr) => vm.runInContext(expr, sb);
const appState = getLex("state");
const TUNER_A4_MAX = getLex("TUNER_A4_MAX");
const TunerLowFreqDownsampler = getLex("TunerLowFreqDownsampler");

// =====================================================
// 1. Tuner-DSP & Pitch-Erkennung
// =====================================================
runTest("Tuner-DSP: Noten/MIDI/Frequenz-Umrechnung & Kalibrierung", () => {
  assert.equal(sb.tunerNoteToMidi("A4"), 69);
  assert.equal(sb.tunerNoteToMidi("C4"), 60);
  assert.equal(sb.tunerNoteToMidi("E2"), 40);
  assert.equal(sb.tunerNoteToMidi("E1"), 28);
  assert.equal(sb.tunerNoteToMidi("Bb3"), 58);
  assert.equal(sb.tunerNoteToMidi("F#4"), 66);

  assert.ok(Math.abs(sb.tunerMidiToFreq(69, 440) - 440) < 1e-6);
  assert.ok(Math.abs(sb.tunerMidiToFreq(69, 442) - 442) < 1e-6);
  assert.ok(Math.abs(sb.tunerMidiToFreq(57, 440) - 220) < 1e-6);
  assert.ok(Math.abs(sb.tunerFreqToMidiFloat(440, 440) - 69) < 1e-6);
  assert.ok(Math.abs(sb.tunerFreqToMidiFloat(82.406889, 440) - 40) < 1e-3);

  const prefs = sb.sanitizeTunerPrefs({ a4: 999, instrument: "nicht-existent", transposition: "Bb" });
  assert.equal(prefs.a4, TUNER_A4_MAX);
  assert.equal(prefs.instrument, undefined);
  assert.equal(prefs.transposition, "Bb");
  assert.equal(sb.getTunerTranspositionSemis(prefs), 0);
  const transpPrefs = sb.sanitizeTunerPrefs({ a4: 440, instrument: "chromatic", transposition: "Bb" });
  assert.equal(sb.getTunerTranspositionSemis(transpPrefs), 2);
  const validPrefs = sb.sanitizeTunerPrefs({ a4: 440, instrument: "guitar", displayMode: "strobe" });
  assert.equal(validPrefs.instrument, "guitar");
  assert.equal(validPrefs.displayMode, "strobe");
});

runTest("Tuner-DSP: Biquad-Koeffizienten & Tiefton-Dezimierung", () => {
  const lp = sb.computeTunerBiquadCoeffs("lowpass", 420, 0.7071, 48000);
  const hp = sb.computeTunerBiquadCoeffs("highpass", 30, 0.7071, 48000);
  for (const coeff of [lp.b0, lp.b1, lp.b2, lp.a1, lp.a2, hp.b0, hp.b1, hp.b2, hp.a1, hp.a2]) {
    assert.ok(Number.isFinite(coeff), "Biquad-Koeffizient nicht endlich");
  }
  const ds = new TunerLowFreqDownsampler();
  const sig = makeHarmonicSignal(41.2034, 48000, 8192);
  const res = ds.process(sig, 48000);
  assert.equal(res.factor, 4);
  assert.equal(res.sampleRate, 12000);
  assert.equal(res.length, 2048);
});

runTest("Tuner-Pitch: A4 (440 Hz), Gitarre E2 (82,41 Hz), Bass E1 (41,20 Hz) & Stille", () => {
  const sr = 48000;
  const winLen = 8192;

  const cases = [
    { label: "A4 chromatisch", freq: 440.0, profileKey: "chromatic", minF: 27, maxF: 4200, maxCents: 2.0 },
    { label: "Gitarre E2",     freq: 82.4069, profileKey: "guitar",  minF: 60, maxF: 1200, maxCents: 2.5 },
    { label: "Gitarre G3",     freq: 195.9977, profileKey: "guitar", minF: 60, maxF: 1200, maxCents: 2.0 },
    { label: "Bass E1",        freq: 41.2034, profileKey: "bass",    minF: 27, maxF: 400,  maxCents: 3.5 }
  ];

  for (const c of cases) {
    const signal = makeHarmonicSignal(c.freq, sr, winLen);
    const prep = sb.prepareTunerMainWorkBuffer(signal, sr);
    const profile = sb.getTunerDspProfile(c.profileKey);
    const detected = sb.detectTunerPitchWithProfile(signal, sr, prep, c.minF, c.maxF, profile, 0);
    assert.ok(detected.freq > 0, `${c.label}: keine Frequenz erkannt`);
    const errCents = Math.abs(centsDiff(detected.freq, c.freq));
    assert.ok(errCents <= c.maxCents, `${c.label}: ${detected.freq.toFixed(2)} Hz statt ${c.freq} Hz (${errCents.toFixed(2)} Cent)`);
  }

  // Stille darf keinen Ton erkennen
  const silence = new Float32Array(winLen);
  const prepSilence = sb.prepareTunerMainWorkBuffer(silence, sr);
  const resSilence = sb.detectTunerPitchWithProfile(silence, sr, prepSilence, 27, 4200, sb.getTunerDspProfile("chromatic"), 0);
  assert.equal(resSilence.freq, 0);
});

// =====================================================
// 2. Übungs-Generatoren & Sitzungs-Gedächtnis
// =====================================================
runTest("Übungs-Generatoren: alle Modi über mehrere Stufen ohne Fehler & valide Daten", () => {
  // UI-Rendern im headless Test als No-Op stubben (getestet wird hier die reine Generator-Logik)
  sb.renderUI = () => {};

  // Modi & Stufen direkt aus den App-Katalogen (statt einer eigenen Liste, die veralten kann)
  const catalog = getLex("({ ...MIX_MODE_CATALOG, ...SING_MATCH_MODE_CATALOG, ...MIDI_PLAY_MODE_CATALOG })");
  // Sing- & MIDI-Modi haben keine Übe-Mixe → Stufe direkt setzen
  const directLevelKeys = {
    "sing-interval": "singIntervalDifficulty",
    "sing-degree": "singDegreeDifficulty",
    "midi-interval": "midiIntervalDifficulty",
    "midi-chord": "midiChordDifficulty",
    "midi-scale": "midiScaleDifficulty"
  };
  // Jeder Modus muss seinen eigenen Generator erreichen (nicht den Intervall-Fallback in generateExercise)
  const expectedTypeOverrides = { "cadence-minor": "cadence" };

  let generatedCount = 0;
  for (const [mode, info] of Object.entries(catalog)) {
    for (const lvl of info.levels) {
      if (directLevelKeys[mode]) {
        appState.settings.mode = mode;
        appState.settings[directLevelKeys[mode]] = lvl;
      } else {
        sb.applyModeAndLevelFromConfig({ mode, level: lvl });
      }
      assert.equal(appState.settings.mode, mode, `${mode} L${lvl}: Modus wurde nicht übernommen`);
      for (let i = 0; i < 4; i++) {
        sb.generateExercise();
        const ex = appState.currentExercise;
        assert.ok(ex && typeof ex === "object", `${mode} L${lvl}: currentExercise fehlt`);
        assert.ok(typeof ex.type === "string" && ex.type.length > 0, `${mode} L${lvl}: ex.type fehlt`);
        assert.equal(ex.type, expectedTypeOverrides[mode] || mode, `${mode} L${lvl}: falscher Aufgabentyp (Fallback?)`);
        if (Array.isArray(ex.choices) && ex.choices.length > 0) {
          const targetKey = ex.targetKey ?? ex.correctKey ?? ex.target;
          if (typeof targetKey === "string") {
            assert.ok(
              ex.choices.includes(targetKey),
              `${mode} L${lvl}: Ziel "${targetKey}" nicht in choices [${ex.choices.join(", ")}]`
            );
          }
        }
        generatedCount++;
      }
    }
  }
  assert.ok(Object.keys(catalog).length >= 33, `Katalog unvollständig: ${Object.keys(catalog).length} Modi`);
  assert.ok(generatedCount >= 250, `Erwartet >= 250 generierte Aufgaben, erhalten: ${generatedCount}`);
});

runTest("Sitzungs-Gedächtnis: Fehler merken, herunterzählen & erfolgreich abhaken", () => {
  const scope = "__unit_test_scope__";
  sb.rememberSessionMistake(scope, "M3");
  const bucket = sb.getSessionReviewBucket(scope, false);
  assert.ok(bucket && bucket.has("M3"), "Fehlereintrag wurde nicht angelegt");

  // Runterzählen bis überfällig (sicheres Einstreuen)
  for (let i = 0; i < 10; i++) {
    sb.tickSessionReview(scope);
  }
  const picked = sb.pickSessionReviewKey(scope, ["m2", "M2", "m3", "M3"], "m2");
  assert.equal(picked, "M3");

  // Zwei Treffer räumen den Eintrag ab (hitsNeeded = 2)
  sb.recordSessionReviewSuccess(scope, "M3");
  sb.recordSessionReviewSuccess(scope, "M3");
  assert.equal(Boolean(sb.getSessionReviewBucket(scope, false)?.has("M3")), false);
});

runTest("Sitzungs-Gedächtnis: Kadenzen, Taktart & Produktion holen Verwechseltes zurück", () => {
  sb.renderUI = () => {};
  const specs = [
    { mode: "cadence",       levelKey: "difficulty",            level: 1, extra: { cadencePos: "end" } },
    { mode: "cadence",       levelKey: "difficulty",            level: 1, extra: { cadencePos: "random" } },
    { mode: "cadence",       levelKey: "difficulty",            level: 3, extra: { cadencePos: "end" } },
    { mode: "cadence-minor", levelKey: "difficulty",            level: 4, extra: { cadencePos: "random" } },
    { mode: "rhythm-meter",  levelKey: "rhythmMeterDifficulty", level: 3 },
    { mode: "prod-tone",     levelKey: "prodToneDifficulty",    level: 3 },
    { mode: "prod-eq-noise", levelKey: "prodEqNoiseDifficulty", level: 3 }
  ];
  const prevCadencePos = appState.settings.cadencePos;
  for (const spec of specs) {
    const label = `${spec.mode} L${spec.level} ${spec.extra?.cadencePos || ""}`.trim();
    appState.settings.mode = spec.mode;
    appState.settings[spec.levelKey] = spec.level;
    Object.assign(appState.settings, spec.extra || {});
    // Mehrere Durchläufe, weil die Auswahl zufällig ist
    for (let run = 0; run < 15; run++) {
      sb.generateExercise();
      const missed = appState.currentExercise;
      sb.getSessionReviewBucket(missed.reviewScope, false)?.clear(); // jeder Durchlauf für sich
      assert.ok(missed.reviewScope && missed.reviewKey != null, `${label}: reviewScope/reviewKey fehlt`);
      assert.equal(missed.reviewKey, missed.targetItem.key, `${label}: reviewKey ≠ Zielantwort`);
      sb.noteSessionReviewAnswer(missed, false);

      let backAt = -1;
      for (let i = 1; i <= 6; i++) {
        sb.generateExercise();
        const ex = appState.currentExercise;
        if (ex.targetItem.key === missed.reviewKey) {
          if (i === 1) assert.fail(`${label}: Verwechseltes kam direkt in der nächsten Aufgabe`);
          backAt = i;
          sb.noteSessionReviewAnswer(ex, true);
          break;
        }
        sb.noteSessionReviewAnswer(ex, true);
      }
      assert.ok(backAt > 1, `${label}: "${missed.reviewKey}" kam in 6 Aufgaben nicht wieder`);
    }
    sb.getSessionReviewBucket(appState.currentExercise.reviewScope, false)?.clear();
  }
  appState.settings.cadencePos = prevCadencePos;
});

runTest("Sitzungs-Gedächtnis: einmal pro Aufgabe zählen, Moll-Solfège & nur Erstversuch", () => {
  sb.renderUI = () => {};

  // Notationssymbole: Wartezeit sinkt pro Aufgabe um genau 1
  appState.settings.mode = "notation-symbols";
  appState.settings.notationDifficulty = 2;
  sb.generateExercise();
  const symScope = appState.currentExercise.reviewScope;
  sb.rememberSessionMistake(symScope, "__probe__");
  const probe = sb.getSessionReviewBucket(symScope, false).get("__probe__");
  const waitBefore = probe.wait;
  sb.generateExercise();
  assert.equal(probe.wait, waitBefore - 1, "Notationssymbole zählen die Wartezeit doppelt herunter");
  sb.getSessionReviewBucket(symScope, false).clear();

  // Nur der erste Versuch zählt: falsch, dann richtig → kein Treffer gutgeschrieben
  const ex = appState.currentExercise;
  sb.noteSessionReviewAnswer(ex, false);
  sb.noteSessionReviewAnswer(ex, true);
  assert.equal(sb.getSessionReviewBucket(symScope, false).get(ex.reviewKey).hits, 0);
  sb.getSessionReviewBucket(symScope, false).clear();

  // Moll-Solfège: ein überfälliger Fehler kommt nie direkt nach derselben Stufe
  appState.settings.mode = "solfege";
  appState.settings.solfegeDifficulty = 11;
  for (let run = 0; run < 20; run++) {
    sb.generateExercise();
    const prev = appState.currentExercise;
    assert.equal(prev.reviewScope, "solfege-minor");
    sb.rememberSessionMistake("solfege-minor", prev.reviewKey);
    const entry = sb.getSessionReviewBucket("solfege-minor", false).get(prev.reviewKey);
    entry.wait = -5; // überfällig → würde sicher eingestreut
    sb.generateExercise();
    assert.notEqual(appState.currentExercise.reviewKey, prev.reviewKey, "Moll-Solfège wiederholt die Stufe direkt");
    sb.getSessionReviewBucket("solfege-minor", false)?.clear();
  }

  // Prüfungen zählen die Wartezeit nicht herunter
  sb.rememberSessionMistake("__exam_scope__", "A");
  const examEntry = sb.getSessionReviewBucket("__exam_scope__", false).get("A");
  const examWait = examEntry.wait;
  const prevExam = appState.exam;
  appState.exam = { active: true };
  sb.tickSessionReview("__exam_scope__");
  appState.exam = prevExam;
  assert.equal(examEntry.wait, examWait);
  sb.getSessionReviewBucket("__exam_scope__", false).clear();
});

runTest("Sitzungs-Gedächtnis: Kontrast, wachsende Abstände & Platz schaffen", () => {
  appState.exam = null;
  const scope = "__unit_contrast__";
  const ex = { reviewScope: scope, reviewKey: "M6" };
  sb.noteSessionReviewAnswer(ex, false, "m6");
  sb.noteSessionReviewAnswer(ex, false, "P5"); // zweiter Fehlversuch zählt nicht
  const bucket = sb.getSessionReviewBucket(scope, false);
  assert.ok(bucket.has("M6") && bucket.has("m6"), "Ziel und gewählte Antwort fehlen im Gedächtnis");
  assert.equal(bucket.has("P5"), false, "nur der erste Fehlversuch liefert den Kontrast");
  assert.equal(bucket.get("m6").contrast, true);
  assert.ok(bucket.get("M6").wait >= 2 && bucket.get("M6").wait <= 3);

  // Echte Fehler kommen vor Kontrast-Einträgen dran
  bucket.forEach(e => { e.wait = -5; });
  assert.equal(sb.pickSessionReviewKey(scope, ["M6", "m6", "P5", "P4"], null), "M6");

  // Kontrast: ein Treffer genügt
  sb.recordSessionReviewSuccess(scope, "m6");
  assert.equal(bucket.has("m6"), false);

  // Ein Kontrast-Eintrag schwächt einen echten Fehler nicht ab
  sb.rememberSessionMistake(scope, "M6", null, false, { contrast: true });
  assert.equal(bucket.get("M6").contrast, false);

  // Wachsender Abstand: nach dem 1. Treffer 5–8 Aufgaben, mehrfach Verwechseltes braucht 3 Treffer
  sb.rememberSessionMistake(scope, "M6"); // 2. Fehler → misses = 2
  const m6 = bucket.get("M6");
  assert.equal(m6.misses >= 2, true);
  sb.recordSessionReviewSuccess(scope, "M6");
  assert.ok(m6.wait >= 5 && m6.wait <= 8, `Abstand nach 1. Treffer: ${m6.wait}`);
  sb.recordSessionReviewSuccess(scope, "M6");
  assert.ok(bucket.has("M6"), "mehrfach Verwechseltes braucht 3 Treffer");
  assert.ok(m6.wait >= 8 && m6.wait <= 11, `Abstand nach 2. Treffer: ${m6.wait}`);
  sb.recordSessionReviewSuccess(scope, "M6");
  assert.equal(Boolean(sb.getSessionReviewBucket(scope, false)?.has("M6")), false);

  // Platz schaffen: Kontrast und fast Gelerntes gehen vor frischen Fehlern
  ["a", "b", "c", "d", "e"].forEach(k => sb.rememberSessionMistake(scope, k));
  sb.recordSessionReviewSuccess(scope, "b");
  sb.rememberSessionMistake(scope, "x", null, false, { contrast: true });
  sb.rememberSessionMistake(scope, "f"); // 7 Einträge → x (Kontrast) fliegt
  const b2 = sb.getSessionReviewBucket(scope, false);
  assert.equal(b2.has("x"), false);
  sb.rememberSessionMistake(scope, "g"); // → b (schon ein Treffer) fliegt
  assert.equal(b2.has("b"), false);
  assert.ok(["a", "c", "d", "e", "f", "g"].every(k => b2.has(k)));
  sb.clearSessionReviewMemory();

  // Kleiner Pool, alles wartet: nie die vorige Aufgabe
  sb.rememberSessionMistake(scope, "I");
  sb.rememberSessionMistake(scope, "IV");
  sb.rememberSessionMistake(scope, "V");
  const freeKeys = Array.from(sb.filterCoolingSessionReviewKeys(scope, ["I", "IV", "V"], "I"));
  assert.equal(freeKeys.includes("I"), false);
  sb.clearSessionReviewMemory();
});

runTest("Schwächen-Gewichte: lernen, abklingen, gewichtet ziehen & sichern", () => {
  appState.exam = null;
  const profileBackup = appState.profile;
  appState.profile = sb.createDefaultProfile();
  const scope = "interval-melodic";

  sb.noteSessionReviewAnswer({ reviewScope: scope, reviewKey: "M6" }, false, "m6");
  assert.equal(sb.getReviewWeight(scope, "M6"), 1);
  assert.equal(sb.getReviewWeight(scope, "m6"), 0.5);
  sb.noteSessionReviewAnswer({ reviewScope: scope, reviewKey: "m6" }, true);
  assert.equal(sb.getReviewWeight(scope, "m6"), 0, "Treffer auf Anhieb baut die Schwäche ab");
  assert.equal(appState.profile.reviewWeights[scope].m6, undefined);

  // Abklingen: nach 4 Tagen die Hälfte, nach 2 Wochen weg (beim Laden aufgeräumt)
  const today = sb.getReviewWeightDay();
  assert.ok(Math.abs(sb.getEffectiveReviewWeight([2, today - 4], today) - 1) < 1e-9);
  const loaded = sb.sanitizeReviewWeights({
    "interval-melodic": { M6: [2, today - 1], P4: [1, today - 20], "<bad>": "x" },
    "BAD SCOPE": { a: [1, today] },
    "notation-symbols:2": { "term:presto": [9, today] }
  });
  assert.ok(loaded["interval-melodic"].M6);
  assert.equal(loaded["interval-melodic"].P4, undefined);
  assert.equal(loaded["BAD SCOPE"], undefined);
  assert.equal(loaded["notation-symbols:2"]["term:presto"][0], 4, "Gewicht wird auf das Maximum begrenzt");

  // Gewichtete Auswahl: Schwaches kommt deutlich öfter, in Prüfungen gleich verteilt
  appState.profile.reviewWeights = { [scope]: { M6: [4, today] } };
  const pool = ["P1", "M3", "P5", "M6"];
  const count = (n) => { let c = 0; for (let i = 0; i < n; i++) if (sb.pickWeightedReviewItem(scope, pool) === "M6") c++; return c / n; };
  const share = count(4000);
  assert.ok(share > 0.45 && share < 0.65, `Anteil des schwachen Elements: ${share}`); // erwartet 4/7 ≈ 0,57
  appState.exam = { active: true };
  const examShare = count(4000);
  appState.exam = null;
  assert.ok(examShare > 0.18 && examShare < 0.32, `Prüfung nicht gleich verteilt: ${examShare}`);

  // Prüfungsantworten verändern keine Gewichte
  appState.exam = { active: true };
  sb.noteSessionReviewAnswer({ reviewScope: scope, reviewKey: "P1" }, false, "M3");
  appState.exam = null;
  assert.equal(sb.getReviewWeight(scope, "P1"), 0);

  // Sicherung: Gewichte wandern mit; alte Sicherungen ohne Feld behalten die aktuellen
  const json = sb.exportUserProfileJSON();
  assert.ok(JSON.parse(json).profile.reviewWeights[scope].M6);
  appState.profile = sb.createDefaultProfile();
  sb.importUserProfileJSON(json);
  assert.ok(sb.getReviewWeight(scope, "M6") > 3.9);
  const oldBackup = JSON.parse(json);
  delete oldBackup.profile.reviewWeights;
  sb.importUserProfileJSON(JSON.stringify(oldBackup));
  assert.ok(sb.getReviewWeight(scope, "M6") > 3.9, "Import ohne Gewichte löscht die aktuellen");

  // Konto zurücksetzen leert Gewichte und Sitzungs-Gedächtnis
  sb.rememberSessionMistake(scope, "M6");
  sb.resetUserProfile();
  assert.equal(sb.getReviewWeight(scope, "M6"), 0);
  assert.equal(sb.getSessionReviewBucket(scope, false), null);

  appState.profile = profileBackup;
  sb.clearSessionReviewMemory();
});

runTest("Verwechslungen: Paare merken, abbauen, prüfen & sichern", () => {
  appState.exam = null;
  const profileBackup = appState.profile;
  const settingsBackup = { ...appState.settings };
  appState.profile = sb.createDefaultProfile();
  const scope = "interval-melodic";

  sb.noteSessionReviewAnswer({ reviewScope: scope, reviewKey: "M6" }, false, "m6");
  assert.equal(sb.getReviewConfusion(scope, "M6", "m6"), 1);
  assert.equal(sb.getReviewConfusion(scope, "m6", "M6"), 0, "Richtung bleibt erhalten");
  // Nur der erste Fehlversuch einer Aufgabe zählt
  const ex = { reviewScope: scope, reviewKey: "P4" };
  sb.noteSessionReviewAnswer(ex, false, "P5");
  sb.noteSessionReviewAnswer(ex, false, "P5");
  assert.equal(sb.getReviewConfusion(scope, "P4", "P5"), 1);
  // Treffer auf Anhieb beim Gesuchten baut seine Paare ab
  sb.noteSessionReviewAnswer({ reviewScope: scope, reviewKey: "M6" }, true);
  assert.equal(sb.getReviewConfusion(scope, "M6", "m6"), 0.5);
  // Prüfungen ändern nichts
  appState.exam = { active: true };
  sb.noteSessionReviewAnswer({ reviewScope: scope, reviewKey: "M3" }, false, "m3");
  appState.exam = null;
  assert.equal(sb.getReviewConfusion(scope, "M3", "m3"), 0);

  // Ungültige Paare werden weder gebildet noch geladen
  assert.equal(sb.getReviewConfusionPairKey("a>b", "c"), null);
  assert.equal(sb.getReviewConfusionPairKey("a", "a"), null);
  const today = sb.getReviewWeightDay();
  const loaded = sb.sanitizeReviewConfusions({
    [scope]: { "M6>m6": [2, today], "kaputt": [1, today], "a>a": [1, today], "P4>P5": [1, today - 30] }
  });
  assert.deepEqual(Object.keys(loaded[scope]), ["M6>m6"]);

  // Sicherung: Paare wandern mit; alte Sicherungen ohne Feld behalten die aktuellen
  const json = sb.exportUserProfileJSON();
  assert.ok(JSON.parse(json).profile.reviewConfusions[scope]["M6>m6"]);
  appState.profile = sb.createDefaultProfile();
  sb.importUserProfileJSON(json);
  assert.equal(sb.getReviewConfusion(scope, "M6", "m6"), 0.5);
  const oldBackup = JSON.parse(json);
  delete oldBackup.profile.reviewConfusions;
  sb.importUserProfileJSON(JSON.stringify(oldBackup));
  assert.equal(sb.getReviewConfusion(scope, "M6", "m6"), 0.5, "Import ohne Verwechslungen löscht die aktuellen");
  sb.resetUserProfile();
  assert.equal(sb.getReviewConfusion(scope, "M6", "m6"), 0);

  appState.profile = profileBackup;
  Object.assign(appState.settings, settingsBackup);
  sb.clearSessionReviewMemory();
});

runTest("Übungstage: Ringpuffer, Sortierung & Aufgaben pro Tag", () => {
  const DAY = 86400000;
  const base = Date.UTC(2024, 0, 1, 12);
  const stats = sb.createDefaultAchievementsData().stats;
  for (let i = 0; i < 400; i++) sb.addPracticeDay(stats, base + i * DAY);
  assert.equal(stats.practiceDays.length, 400);
  const oldest = stats.practiceDays[0];
  assert.equal(sb.addPracticeDay(stats, base + 500 * DAY), true, "neuer Tag kommt auch bei vollem Speicher dazu");
  assert.equal(stats.practiceDays.length, 400);
  assert.equal(stats.practiceDays.includes(oldest), false, "der älteste Tag fällt heraus");
  assert.equal(sb.addPracticeDay(stats, base - 10 * DAY), false, "ein Tag vor dem Speicherbeginn bleibt draußen");
  assert.deepEqual([...stats.practiceDays], [...stats.practiceDays].sort());

  const clean = sb.sanitizeAchievementsData({ stats: {
    practiceDays: ["2025-02-01", "2025-01-01", "kaputt", "2025-01-01"],
    practiceDayCounts: { "2025-01-01": 3.4, "x": 2, "2025-01-02": 0 }
  } }).stats;
  assert.deepEqual([...clean.practiceDays], ["2025-01-01", "2025-02-01"]);
  assert.deepEqual({ ...clean.practiceDayCounts }, { "2025-01-01": 3 });

  // Tageszähler: nur die jüngsten 120 Tage
  const s2 = sb.createDefaultAchievementsData().stats;
  for (let i = 0; i < 130; i++) sb.addPracticeDayCount(s2, 2, base + i * DAY);
  sb.addPracticeDayCount(s2, 1, base + 129 * DAY);
  assert.equal(Object.keys(s2.practiceDayCounts).length, 120);
  assert.equal(s2.practiceDayCounts[sb.getLocalDateKey(base + 129 * DAY)], 3);
  assert.equal(s2.practiceDayCounts[sb.getLocalDateKey(base)], undefined);
  assert.equal(sb.addPracticeDayCount(s2, 0), false);

  // Gelöste Übungsaufgaben und beantwortete Prüfungsfragen zählen für heute
  const profileBackup = appState.profile;
  appState.profile = sb.createDefaultProfile();
  sb.recordAchievementEvent({ type: "exercise-solved", mode: "solfege" });
  sb.recordAchievementEvent({ type: "exam-completed", categoryKey: "interval", percent: 50, questionCount: 10 });
  assert.equal(appState.profile.achievements.stats.practiceDayCounts[sb.getLocalDateKey()], 11);
  appState.profile = profileBackup;
});

runTest("Übe-Überblick: aktive Übezeit mit Pausen-Deckel, strenge Kalender-Stufen & Zeit-Meilensteine", () => {
  const profileBackup = appState.profile;
  const viewBackup = appState.currentView;
  try {
    appState.profile = sb.createDefaultProfile();
    const noon = new Date();
    noon.setHours(12, 0, 0, 0);
    const base = noon.getTime();
    const key = sb.getLocalDateKey(base);
    // Ausgangslage: keine laufende Übe-Phase
    appState.currentView = "home";
    sb.endPracticeTimePhase(base - 1000);

    appState.currentView = "exercise";
    sb.notePracticeTimeActivity(base);                     // Phase beginnt
    sb.notePracticeTimeActivity(base + 20000);             // +20 s
    sb.notePracticeTimeActivity(base + 20000 + 10 * 60000); // 10 Min. Pause → nur 45 s
    sb.endPracticeTimePhase(base + 20000 + 10 * 60000 + 5000); // +5 s bis zum Verlassen
    const stats = appState.profile.achievements.stats;
    assert.equal(stats.practiceDaySeconds[key], 70, "Pausen zählen höchstens 45 s");

    // Außerhalb der Übe-Ansichten zählt nichts
    appState.currentView = "metronome";
    sb.notePracticeTimeActivity(base + 15 * 60000);
    sb.notePracticeTimeActivity(base + 15 * 60000 + 30000);
    assert.equal(stats.practiceDaySeconds[key], 70);

    // Kalender-Stufen: Zeit (mittel ab 10, voll ab 20 Min.), ältere Tage nur mit Aufgabenzahl streng
    assert.equal(sb.getPracticeDayLevel(9 * 60, 500), 1, "viele schnelle Aufgaben machen den Tag nicht voll");
    assert.equal(sb.getPracticeDayLevel(10 * 60, 0), 2);
    assert.equal(sb.getPracticeDayLevel(20 * 60, 0), 3);
    assert.equal(sb.getPracticeDayLevel(0, 59), 1);
    assert.equal(sb.getPracticeDayLevel(0, 60), 2);
    assert.equal(sb.getPracticeDayLevel(0, 120), 3);

    // Zeit-Meilensteine hängen am längsten Tag
    sb.recordAchievementEvent({ type: "practice-time", seconds: 15 * 60, ts: base });
    const unlocked = appState.profile.achievements.unlocked;
    assert.ok(unlocked["day-time-15"], "15 Minuten an einem Tag");
    assert.ok(!unlocked["day-time-30"]);
    assert.equal(stats.bestPracticeDaySeconds, 15 * 60 + 70);
    // Die gemessenen Minuten erscheinen nirgends als Zahl (nur Balken)
    const timeItems = getLex("ACHIEVEMENTS_CATALOG").filter(item => item.id.startsWith("day-time-"));
    assert.equal(timeItems.length, 4);
    assert.ok(timeItems.every(item => item.hideProgressValue === true), "Zeit-Meilensteine ohne Zahl im Fortschritt");

    // Sanitizer: Tageswerte gerundet & begrenzt, Bestwert bleibt auch ohne Tageseintrag erhalten
    const clean = sb.sanitizeAchievementsData({ stats: {
      practiceDaySeconds: { "2025-01-01": 90.6, "x": 5, "2025-01-02": 0, "2025-01-03": 999999 },
      bestPracticeDaySeconds: 4000
    } }).stats;
    assert.deepEqual({ ...clean.practiceDaySeconds }, { "2025-01-01": 91, "2025-01-03": 86400 });
    assert.equal(clean.bestPracticeDaySeconds, 86400);
    assert.equal(sb.sanitizeAchievementsData({ stats: { bestPracticeDaySeconds: 4000 } }).stats.bestPracticeDaySeconds, 4000);
  } finally {
    appState.profile = profileBackup;
    appState.currentView = viewBackup;
  }
});

runTest("Stand pro Stufe: Schlüssel passend zu den Stufen-Knöpfen, zählen & sichern", () => {
  appState.exam = null;
  const profileBackup = appState.profile;
  const settingsBackup = { ...appState.settings };
  appState.profile = sb.createDefaultProfile();
  const keyRe = getLex("LEVEL_STATS_KEY_RE");

  // Für jede Art Stufen-Knopf: gleicher Schlüssel aus dem Knopf und aus den Einstellungen nach dem Klick
  const cases = [
    [{ launchCadence: "1", cadencePos: "last", cadenceTonality: "major" }, s => { s.setMode("cadence"); s.setDifficulty(1); s.setCadencePos("last"); }],
    [{ launchCadence: "2", cadencePos: "random", cadenceTonality: "minor" }, s => { s.setMode("cadence-minor"); s.setDifficulty(2); s.setCadencePos("random"); }],
    [{ launchInt: "interval-drone", intLvl: "6" }, s => { s.setMode("interval-drone"); s.setIntervalDifficulty(6); }],
    [{ launchChord: "chord-arp-down", chordLvl: "3" }, s => { s.setMode("chord-arp-down"); s.setChordDifficulty(3); }],
    [{ launchChord: "chord-inversions", chordLvl: "2" }, s => { s.setMode("chord-inversions"); s.setChordInversionDifficulty(2); }],
    [{ launchChord: "midi-chord", chordLvl: "4" }, s => { s.setMode("midi-chord"); s.setMidiPlayLevel("midi-chord", 4); }],
    [{ launchMelody: "sol-do", melodyKey: "random", melodyOctave: "multi", melodyStyle: "steady" }, s => { s.setMode("melody"); s.setMelodyConfig("sol-do", "random", "multi", "steady"); }],
    [{ launchSolfege: "12" }, s => { s.setMode("solfege"); s.setSolfegeDifficulty(12); }],
    [{ launchRhythm: "rhythm-tap", rhythmRead: "1", rhythmLvl: "3" }, s => s.setRhythmLevel("rhythm-tap", 3, true)],
    [{ launchRhythm: "rhythm-dictation", rhythmLvl: "2" }, s => s.setRhythmLevel("rhythm-dictation", 2, false)],
    [{ launchProd: "prod-soundstage", prodLvl: "4" }, s => s.setProdLevel("prod-soundstage", 4)],
    [{ launchModes: "modes-cadence", modesLvl: "2" }, s => s.setModesLevel("modes-cadence", 2)],
    [{ launchModes: "midi-scale", modesLvl: "3" }, s => { s.setMode("midi-scale"); s.setMidiPlayLevel("midi-scale", 3); }],
    [{ launchNotation: "notation-grand", notationLvl: "5" }, s => { s.setNotationKeyMode("none"); s.setNotationLevel("notation-grand", 5); }],
    // Notenlesen mit Generalvorzeichen: je Tonart-Gruppe, Einzeltonart zählt zu ihrer Gruppe
    [{ launchNotation: "notation-treble", notationLvl: "2", notationKeygroup: "easy" }, s => { s.setNotationKeyMode("D"); s.setNotationLevel("notation-treble", 2); }],
    [{ launchNotation: "notation-chords", notationLvl: "3", notationKeygroup: "hard" }, s => { s.setNotationKeyMode("hard"); s.setNotationLevel("notation-chords", 3); }],
    [{ launchNotationKey: "key_all", notationMode: "notation-bass", notationLvl: "3", notationKeymodeLaunch: "all" }, s => s.setNotationLevel("notation-bass", 3, "all")],
    // Symbole kennen keine Tonart
    [{ launchNotation: "notation-symbols", notationLvl: "4" }, s => { s.setNotationKeyMode("medium"); s.setNotationLevel("notation-symbols", 4); }]
  ];
  for (const [dataset, apply] of cases) {
    apply(appState);
    const expected = sb.getExerciseProgressNodeKey({ dataset });
    assert.ok(expected && keyRe.test(expected), `Knopf-Schlüssel ungültig: ${JSON.stringify(dataset)}`);
    assert.equal(sb.getPracticeNodeKeyFromSettings(appState.settings), expected, JSON.stringify(dataset));
  }

  // Zählen: gelöst gesamt, jüngste 20 Aufgaben, davon auf Anhieb
  appState.setMode("interval-melodic");
  appState.setIntervalDifficulty(3);
  for (let i = 0; i < 25; i++) sb.recordPracticeNodeResult(i !== 3); // der Fehler bei Aufgabe 4 rutscht aus dem Fenster
  let st = sb.getPracticeNodeStats("interval-melodic:3");
  assert.equal(st.solved, 25);
  assert.equal(st.recentTotal, 20);
  assert.equal(st.recentFirstTry, 20);
  sb.recordPracticeNodeResult(false);
  assert.equal(sb.getPracticeNodeStats("interval-melodic:3").recentFirstTry, 19);
  // Prüfungen und Übungen ohne eigenen Stufen-Knopf zählen nicht
  appState.exam = { active: true };
  sb.recordPracticeNodeResult(true);
  appState.exam = null;
  assert.equal(sb.getPracticeNodeStats("interval-melodic:3").solved, 26);
  appState.settings.mode = "interval-custom";
  sb.recordPracticeNodeResult(true);
  assert.equal(Object.keys(appState.profile.levelStats).length, 1);

  // Obergrenze: die zuletzt geübten Stufen bleiben
  for (let i = 1; i <= 160; i++) sb.recordPracticeNodeResult(true, `solfege:${i}`);
  const kept = appState.profile.levelStats;
  assert.equal(Object.keys(kept).length, 150);
  assert.equal(kept["interval-melodic:3"], undefined);
  assert.equal(kept["solfege:10"], undefined);
  assert.ok(kept["solfege:11"] && kept["solfege:160"]);

  // Laden: kaputte Einträge raus, nur so viele Ergebnis-Bits wie gelöste Aufgaben
  const today = sb.getLevelStatsDay();
  const loaded = sb.sanitizeLevelStats({
    "interval-melodic:3": [3, 0xFFFFF, today],
    "BAD KEY": [1, 1, today],
    "solfege:2": [0, 0, today],
    "solfege:3": [2, -1, today]
  });
  assert.deepEqual(Object.keys(loaded), ["interval-melodic:3"]);
  assert.equal(loaded["interval-melodic:3"][1], 7);

  // Sicherung: wandert mit; alte Sicherungen ohne Feld behalten den aktuellen Stand
  appState.profile.levelStats = { "interval-melodic:3": [5, 31, today] };
  const json = sb.exportUserProfileJSON();
  appState.profile = sb.createDefaultProfile();
  sb.importUserProfileJSON(json);
  assert.equal(sb.getPracticeNodeStats("interval-melodic:3").solved, 5);
  const oldBackup = JSON.parse(json);
  delete oldBackup.profile.levelStats;
  appState.profile.levelStats = { "solfege:1": [2, 3, today] };
  sb.importUserProfileJSON(JSON.stringify(oldBackup));
  assert.equal(sb.getPracticeNodeStats("solfege:1").solved, 2, "Import ohne Stand pro Stufe löscht den aktuellen");

  appState.profile = profileBackup;
  Object.assign(appState.settings, settingsBackup);
});

// =====================================================
runTest("Stufen-Marker: geübt, sicher ab 17/20 an 2 Tagen, Rückschritt erst unter 15/20", () => {
  appState.exam = null;
  const profileBackup = appState.profile;
  const dayBackup = sb.getLevelStatsDay;
  let day = 20000;
  sb.getLevelStatsDay = () => day;
  const solve = (key, n, firstTry = true) => { for (let i = 0; i < n; i++) sb.recordPracticeNodeResult(firstTry, key); };
  try {
    appState.profile = sb.createDefaultProfile();
    const key = "interval-melodic:2";
    assert.equal(sb.getPracticeNodeStatus(key), null, "nie gelöst");
    solve(key, 1, false);
    assert.equal(sb.getPracticeNodeStatus(key), "started");
    // 20 gelöst, letzte 20: 19 auf Anhieb – aber alles an einem Tag → noch nicht sicher
    solve(key, 19);
    assert.equal(sb.getPracticeNodeStats(key).days, 1);
    assert.equal(sb.getPracticeNodeStatus(key), "started", "2-Tage-Regel");
    // Ring: bis auf den zweiten Übungstag alles erfüllt → knapp vor voll, Text nennt den fehlenden Tag
    const ring = sb.getNodeMasteryProgress(sb.getPracticeNodeStats(key));
    assert.equal(ring.remaining, 0);
    assert.equal(ring.pct, 90);
    // Fünf gelöste, alle auf Anhieb: noch mind. 15 (20 gelöst nötig), Ring zu 25 %
    const early = sb.getNodeMasteryProgress({ solved: 5, recentFirstTry: 5, days: 1 });
    assert.equal(early.remaining, 15);
    assert.equal(early.pct, 25);
    // Volles Fenster mit nur 12 auf Anhieb: noch mind. 5 richtige
    assert.equal(sb.getNodeMasteryProgress({ solved: 30, recentFirstTry: 12, days: 3 }).remaining, 5);
    // Am nächsten Tag reicht eine weitere gelöste Aufgabe
    day += 1;
    solve(key, 1);
    assert.equal(sb.getPracticeNodeStats(key).days, 2);
    assert.equal(sb.getPracticeNodeStatus(key), "mastered");
    // Ein schlechter Tag (4 Fehlversuche → 16/20) nimmt das Häkchen nicht weg …
    solve(key, 4, false);
    assert.equal(sb.getPracticeNodeStatus(key), "mastered");
    // … erst unter 15/20 (6 Fehlversuche unter den letzten 20)
    solve(key, 2, false);
    assert.equal(sb.getPracticeNodeStats(key).recentFirstTry, 14);
    assert.equal(sb.getPracticeNodeStatus(key), "started");
    // Wieder erreichen braucht erneut 17/20: die 6 Fehlversuche müssen erst aus dem Fenster
    solve(key, 16);
    assert.equal(sb.getPracticeNodeStats(key).recentFirstTry, 16);
    assert.equal(sb.getPracticeNodeStatus(key), "started", "16/20 genügt nach Rückschritt nicht");
    solve(key, 1);
    assert.equal(sb.getPracticeNodeStatus(key), "mastered");

    // Erreichen: 16/20 reicht nicht, 17/20 schon (an 2 Tagen)
    const other = "chord-arp-up:1";
    solve(other, 4, false);
    day += 1;
    solve(other, 16);
    assert.equal(sb.getPracticeNodeStats(other).recentFirstTry, 16);
    assert.equal(sb.getPracticeNodeStatus(other), "started");
    solve(other, 1);
    assert.equal(sb.getPracticeNodeStatus(other), "mastered");

    // Format: alte 3er-Einträge laden als 1 Übungstag & nicht sicher, Merker & Tage bleiben beim Sichern
    const loaded = sb.sanitizeLevelStats({
      "solfege:1": [30, 0xFFFFF, day],
      "solfege:2": [30, 0xFFFFF, day, 4, 1],
      "solfege:3": [2, 3, day, 50, 1],
      "solfege:4": [2, 3, day, 1]
    });
    assert.deepEqual([...loaded["solfege:1"]], [30, 0xFFFFF, day, 1, 0, 0, 0, 0]);
    assert.deepEqual([...loaded["solfege:2"]], [30, 0xFFFFF, day, 4, 1, 0, day + 7, 0], "sicher ohne Plan → 7 Tage nach dem letzten Üben fällig");
    assert.equal(loaded["solfege:3"][3], 2, "nie mehr Übungstage als gelöste Aufgaben");
    assert.equal(loaded["solfege:4"], undefined, "unvollständiger Eintrag");

    assert.equal(sb.isProgressHintsEnabled(), true);
    appState.profile.showProgressHints = false;
    assert.equal(sb.isProgressHintsEnabled(), false);
  } finally {
    sb.getLevelStatsDay = dayBackup;
    appState.profile = profileBackup;
  }
});

runTest("Auffrischen: sichere Stufen kommen nach 7 → 14 → 30 → 60 → 120 Tagen wieder", () => {
  appState.exam = null;
  const profileBackup = appState.profile;
  const dayBackup = sb.getLevelStatsDay;
  let day = 20000;
  sb.getLevelStatsDay = () => day;
  const solve = (key, n, firstTry = true) => { for (let i = 0; i < n; i++) sb.recordPracticeNodeResult(firstTry, key); };
  try {
    appState.profile = sb.createDefaultProfile();
    const key = "interval-melodic:2";
    solve(key, 20);
    assert.equal(sb.getPracticeNodeStats(key).refreshDueDay, 0, "nicht sicher → kein Plan");
    day += 1;
    solve(key, 1);
    let st = sb.getPracticeNodeStats(key);
    assert.equal(st.mastered, true);
    assert.equal(st.refreshStage, 0);
    assert.equal(st.refreshDueDay, 20001 + 7, "erster Abstand: 7 Tage");
    assert.equal(st.needsRefresh, false);

    // Üben vor dem Fällig-Tag verschiebt nichts und startet keinen Check
    day = 20005;
    solve(key, 3);
    st = sb.getPracticeNodeStats(key);
    assert.equal(st.refreshDueDay, 20008);
    assert.equal(st.refreshCheck, 0);
    // Fällig, aber gerade erst geübt → noch keine Erinnerung; erst nach 7 Tagen Pause
    day = 20008;
    assert.equal(sb.getPracticeNodeStats(key).needsRefresh, false);
    day = 20012;
    assert.equal(sb.getPracticeNodeStats(key).needsRefresh, true);
    assert.equal(sb.getPracticeNodesNeedingRefresh()[0].nodeKey, key);

    // Auffrisch-Check: 5 Aufgaben, der Stand bleibt auch zwischendurch erhalten
    solve(key, 4);
    st = sb.getPracticeNodeStats(key);
    assert.equal(st.refreshCheck, 4);
    assert.equal(st.needsRefresh, true, "angefangener Check bleibt dran");
    solve(key, 1);
    st = sb.getPracticeNodeStats(key);
    assert.equal(st.refreshStage, 1);
    assert.equal(st.refreshDueDay, 20012 + 14, "bestanden → 14 Tage");
    assert.equal(st.refreshCheck, 0);
    assert.equal(st.needsRefresh, false);

    // Nicht bestanden (3 von 5 auf Anhieb): zurück auf 7 Tage, das Häkchen bleibt
    day = 20040;
    assert.equal(sb.getPracticeNodeStats(key).needsRefresh, true);
    solve(key, 2, false);
    solve(key, 3);
    st = sb.getPracticeNodeStats(key);
    assert.equal(st.refreshStage, 0);
    assert.equal(st.refreshDueDay, 20040 + 7);
    assert.equal(sb.getPracticeNodeStatus(key), "mastered", "Häkchen bleibt nach einem schwachen Check");

    // Bestandene Checks: 14 → 30 → 60 → 120 → 120 Tage
    const seen = [];
    for (let i = 0; i < 5; i++) {
      day = sb.getPracticeNodeStats(key).refreshDueDay;
      assert.equal(sb.getPracticeNodeStats(key).needsRefresh, true, "am Fällig-Tag dran (Abstand ≥ 7 Tage seit dem letzten Üben)");
      solve(key, 5);
      st = sb.getPracticeNodeStats(key);
      seen.push(st.refreshDueDay - day);
    }
    assert.deepEqual(seen, [14, 30, 60, 120, 120]);

    // Häkchen verloren (Rückschritt) → Plan entfällt; wieder sicher → neu ab 7 Tagen
    solve(key, 6, false);
    st = sb.getPracticeNodeStats(key);
    assert.equal(st.mastered, false);
    assert.deepEqual([...appState.profile.levelStats[key].slice(5)], [0, 0, 0]);
    assert.equal(sb.getPracticeNodesNeedingRefresh().length, 0);

    // Laden: kaputte Plan-Werte werden repariert, nicht sichere Stufen tragen keinen Plan
    const loaded = sb.sanitizeLevelStats({
      "solfege:1": [30, 0xFFFFF, 20000, 3, 1, 9, -4, 7],
      "solfege:2": [30, 0xFFFFF, 20000, 3, 0, 2, 20050, 1],
      "solfege:3": [30, 0xFFFFF, 20000, 3, 1, 3, 20100, 2],
      "solfege:4": [30, 0xFFFFF, 20000, 3, 1, 0]
    });
    assert.deepEqual([...loaded["solfege:1"]], [30, 0xFFFFF, 20000, 3, 1, 0, 20007, 0]);
    assert.deepEqual([...loaded["solfege:2"]], [30, 0xFFFFF, 20000, 3, 0, 0, 0, 0]);
    assert.deepEqual([...loaded["solfege:3"]], [30, 0xFFFFF, 20000, 3, 1, 3, 20100, 2]);
    assert.equal(loaded["solfege:4"], undefined, "unvollständiger Eintrag");

    // Schema 2 → 3: vorhandene sichere Stufen werden ab morgen über 3 Wochen verteilt, älteste zuerst
    const today = 21000;
    const migrated = sb.migrateLevelStatsRefreshPlan({
      "a:1": [30, 1, 20500, 3, 1],
      "a:2": [30, 1, 20100, 3, 1],
      "a:3": [30, 1, 20999, 3, 1],
      "a:4": [30, 1, 20100, 3, 0]
    }, today);
    assert.equal(migrated["a:2"][6], today + 1, "am längsten nicht geübt → zuerst");
    assert.equal(migrated["a:1"][6], today + 1 + 7);
    assert.equal(migrated["a:3"][6], today + 1 + 14, "über 3 Wochen verteilt");
    assert.equal(sb.migrateLevelStatsRefreshPlan({ "b:1": [30, 1, today - 1, 3, 1] }, today)["b:1"][6], today + 6,
      "gerade geübt → frühestens 7 Tage danach");
    assert.equal(migrated["a:4"].length, 5, "nicht sicher bleibt unverändert");
    const migratedProfile = sb.sanitizeUserProfile(sb.migrateUserProfileSchema({ schemaVersion: 2, levelStats: { "solfege:5": [30, 1, 20100, 3, 1] } }));
    assert.equal(migratedProfile.schemaVersion, getLex("PROFILE_SCHEMA_VERSION"));
    assert.equal(migratedProfile.levelStats["solfege:5"].length, 8);
    assert.ok(migratedProfile.levelStats["solfege:5"][6] > sb.getLevelStatsDay(), "fällig frühestens ab morgen");
    assert.equal(sb.migrateUserProfileSchema({ schemaVersion: 2 }).levelStats, undefined);
  } finally {
    sb.getLevelStatsDay = dayBackup;
    appState.profile = profileBackup;
  }
});

runTest("Wiederholungsprüfung: bestanden ab 80 %, fällig nach 30 → 90 → 180 Tagen", () => {
  const profileBackup = appState.profile;
  const dayBackup = sb.getLevelStatsDay;
  let day = 20000;
  sb.getLevelStatsDay = () => day;
  try {
    appState.profile = sb.createDefaultProfile();
    assert.deepEqual({ ...appState.profile.examRefresh }, {});
    const key = "interval:interval_l1";
    // Nicht bestanden → kein Eintrag; bestanden → fällig nach 30 Tagen
    assert.equal(sb.recordExamRefreshResult("interval", "interval_l1", 79), false);
    assert.equal(appState.profile.examRefresh[key], undefined);
    sb.recordExamRefreshResult("interval", "interval_l1", 80);
    assert.deepEqual([...appState.profile.examRefresh[key]], [0, 20030, 20000]);
    assert.equal(sb.getDueExamRefreshLevels("interval").length, 0);

    // Vor dem Fällig-Tag: bestanden schiebt den Termin, nicht bestanden ändert nichts
    day = 20010;
    sb.recordExamRefreshResult("interval", "interval_l1", 40);
    assert.deepEqual([...appState.profile.examRefresh[key]], [0, 20030, 20000]);
    sb.recordExamRefreshResult("interval", "interval_l1", 90);
    assert.deepEqual([...appState.profile.examRefresh[key]], [0, 20040, 20010]);

    // Fällig: die Karte fragt nach
    day = 20040;
    const due = sb.getDueExamRefreshLevels("interval");
    assert.equal(due.length, 1);
    assert.equal(due[0].preset.id, "interval_l1");
    assert.equal(due[0].daysSincePass, 30);
    appState.profile.showProgressHints = false;
    assert.equal(sb.getDueExamRefreshLevels("interval").length, 0, "Fortschrittshinweise aus");
    appState.profile.showProgressHints = true;

    // Wiederholungen bestanden: 90, dann 180, dann bleibt es bei 180
    const gaps = [];
    for (let i = 0; i < 3; i++) {
      day = appState.profile.examRefresh[key][1];
      assert.equal(sb.recordExamRefreshResult("interval", "interval_l1", 80), true, "fällige Wiederholung bestanden");
      gaps.push(appState.profile.examRefresh[key][1] - day);
    }
    assert.deepEqual(gaps, [90, 180, 180]);
    // Fällige Wiederholung nicht bestanden: kein Durchfallen, nur wieder 30 Tage
    day = appState.profile.examRefresh[key][1];
    const passedDay = appState.profile.examRefresh[key][2];
    assert.equal(sb.recordExamRefreshResult("interval", "interval_l1", 50), false);
    assert.deepEqual([...appState.profile.examRefresh[key]], [0, day + 30, passedDay]);

    // Eigene Auswahl-Prüfungen zählen nicht
    sb.recordExamRefreshResult("interval", "interval_custom", 100);
    assert.equal(appState.profile.examRefresh["interval:interval_custom"], undefined);

    // Laden: nur bekannte, wiederholbare Stufen mit gültigen Werten
    const clean = sb.sanitizeExamRefresh({
      "interval:interval_l1": [7, 20100, 20000],
      "interval:interval_custom": [0, 20100, 20000],
      "interval:nope": [0, 20100, 20000],
      "rhythm": [0, 20100, 20000],
      "interval:interval_l2": [0, -1, 20000]
    });
    assert.deepEqual(Object.keys(clean), ["interval:interval_l1"]);
    assert.equal(clean["interval:interval_l1"][0], 0, "unbekannte Stufe → 0");
    assert.equal(JSON.stringify(sb.sanitizeUserProfile({ examRefresh: { "interval:interval_l1": [1, 20100, 20000] } }).examRefresh),
      JSON.stringify({ "interval:interval_l1": [1, 20100, 20000] }));

    // Schema 2 → 3: aus dem Verlauf (letzte bestandene Prüfung je Stufe), verteilt ab morgen
    const today = 21000;
    const ms = (d) => d * 86400000 + 3600000;
    const derived = sb.deriveExamRefreshFromHistory([
      { categoryKey: "interval", levelId: "interval_l1", percent: 80, completedAt: ms(20500) },
      { categoryKey: "interval", levelId: "interval_l1", percent: 95, completedAt: ms(20400) },
      { categoryKey: "interval", levelId: "interval_l2", percent: 79, completedAt: ms(20990) },
      { categoryKey: "interval", levelId: "interval_l2", percent: 81, completedAt: ms(20990) },
      { categoryKey: "interval", levelId: "interval_custom", percent: 100, completedAt: ms(20000) }
    ], today);
    assert.deepEqual(Object.keys(derived).sort(), ["interval:interval_l1", "interval:interval_l2"]);
    assert.deepEqual([...derived["interval:interval_l1"]], [0, today + 1, 20500], "älteste zuerst, ab morgen");
    assert.deepEqual([...derived["interval:interval_l2"]], [0, 20990 + 30, 20990], "frühestens 30 Tage nach dem Bestehen");
    const migrated = sb.migrateUserProfileSchema({
      schemaVersion: 2,
      examHistory: [{ categoryKey: "interval", levelId: "interval_l1", percent: 90, completedAt: ms(20000) }]
    });
    assert.ok(Array.isArray(migrated.examRefresh["interval:interval_l1"]));
    assert.equal(JSON.stringify(sb.migrateUserProfileSchema({ schemaVersion: 2, examRefresh: { a: 1 }, examHistory: [] }).examRefresh), JSON.stringify({ a: 1 }),
      "vorhandener Plan wird nicht überschrieben");
  } finally {
    sb.getLevelStatsDay = dayBackup;
    appState.profile = profileBackup;
  }
});

runTest("Tagesrunde: fällige sichere Stufe wird zum Teil „Auffrischen“", () => {
  appState.exam = null;
  const profileBackup = appState.profile;
  const settingsBackup = { ...appState.settings };
  const dayBackup = sb.getLevelStatsDay;
  let day = 20000;
  sb.getLevelStatsDay = () => day;
  const solve = (key, n, firstTry = true) => { for (let i = 0; i < n; i++) sb.recordPracticeNodeResult(firstTry, key); };
  try {
    appState.profile = sb.createDefaultProfile();
    appState.settings.mode = "interval-melodic";
    appState.settings.intervalDifficulty = 1;
    solve("chord-arp-up:2", 20);
    day += 1;
    solve("chord-arp-up:2", 1);
    solve("interval-melodic:1", 10);
    // Noch nicht fällig → normales Aufwärmen
    let plan = sb.buildDailyRoundPlan(12);
    assert.equal(plan.blocks[0].kind, "warmup");
    assert.equal(sb.pickDailyRoundRefreshTarget(), null);

    day += 10;
    plan = sb.buildDailyRoundPlan(12);
    assert.equal(plan.blocks[0].kind, "refresh");
    assert.equal(plan.blocks[0].nodeKey, "chord-arp-up:2");
    assert.equal(plan.blocks[0].quota, 5, "genug Aufgaben für den ganzen Check");
    assert.equal(plan.blocks.reduce((sum, b) => sum + b.quota, 0), 12);
    assert.ok(plan.blocks.filter(b => b.kind === "refresh").length === 1);
    assert.equal(sb.buildDailyRoundPlan(21).blocks.reduce((sum, b) => sum + b.quota, 0), 21);
    const short = sb.buildDailyRoundPlan(6);
    assert.equal(short.blocks.reduce((sum, b) => sum + b.quota, 0), 6, "kurze Runde: Check läuft über mehrere Runden");
    assert.ok(/Zuletzt geübt vor 10 Tagen/.test(sb.getDailyRoundRefreshText(plan.blocks[0])));
    assert.equal(sb.getDailyRoundBlockLabel("refresh"), "Auffrischen");

    // Im Entdecker-Modus ausgeblendete Kategorien werden nicht aufgefrischt
    const allowedBackup = sb.isDailyRoundModeAllowed;
    sb.isDailyRoundModeAllowed = (mode) => mode !== "chord-arp-up" && allowedBackup(mode);
    assert.equal(sb.pickDailyRoundRefreshTarget(), null);
    sb.isDailyRoundModeAllowed = allowedBackup;
  } finally {
    sb.getLevelStatsDay = dayBackup;
    appState.profile = profileBackup;
    Object.assign(appState.settings, settingsBackup);
  }
});

runTest("Tagesrunde: Plan aus Aufwärmen, Feinschliff & Neuem", () => {
  appState.exam = null;
  const profileBackup = appState.profile;
  const settingsBackup = { ...appState.settings };
  const dayBackup = sb.getLevelStatsDay;
  let day = 20000;
  sb.getLevelStatsDay = () => day;
  const solve = (key, n, firstTry = true) => { for (let i = 0; i < n; i++) sb.recordPracticeNodeResult(firstTry, key); };
  const startModes = new Set(["interval-melodic", "chord-arp-up", "cadence", "solfege", "modes-scale", "rhythm-meter", "prod-tone"]);
  try {
    appState.profile = sb.createDefaultProfile();
    appState.profile.focuses = ["allround"];
    appState.profile.focus = "allround";
    appState.settings.mode = "interval-melodic";
    appState.settings.intervalDifficulty = 1;

    // Ganz neu: Aufwärmen = aktueller Übungsstand, kein Feinschliff, Neues nur am Anfang einer Kategorie
    let plan = sb.buildDailyRoundPlan(12);
    assert.deepEqual([...plan.blocks.map(b => b.kind)], ["warmup", "impulse"]);
    assert.equal(plan.blocks[0].nodeKey, "interval-melodic:1");
    assert.ok(startModes.has(plan.blocks[1].mode) && plan.blocks[1].mode !== "interval-melodic", "Einstieg einer anderen Kategorie");
    assert.equal(plan.blocks[1].level, 1);
    assert.deepEqual([...plan.blocks.map(b => b.quota)], [6, 6]);
    assert.equal(sb.buildDailyRoundPlan(21).blocks.reduce((sum, b) => sum + b.quota, 0), 21);
    assert.equal(sb.buildDailyRoundPlan(99).length, 12, "unbekannte Länge → Normal");
    // Wechselt von Tag zu Tag
    const impulses = new Set();
    for (let d = 0; d < 7; d++) { day = 20000 + d; impulses.add(sb.buildDailyRoundPlan(12).blocks[1].mode); }
    assert.ok(impulses.size >= 3, "Neuer Impuls rotiert");
    day = 20000;

    // Mit Stand: gut sitzende Stufe wärmt auf, Verwechslung wird Feinschliff mit Drill
    solve("chord-arp-up:2", 10);
    solve("interval-melodic:5", 6, false);
    solve("interval-melodic:5", 4);
    const today = sb.getReviewWeightDay();
    appState.profile.reviewConfusions = { "interval-melodic": { "M6>m6": [2, today] } };
    appState.settings.intervalDifficulty = 5;
    plan = sb.buildDailyRoundPlan(12);
    assert.deepEqual([...plan.blocks.map(b => b.kind)], ["warmup", "polish", "impulse"]);
    assert.equal(plan.blocks[0].nodeKey, "chord-arp-up:2");
    assert.equal(plan.blocks[1].nodeKey, "interval-melodic:5");
    assert.deepEqual([...plan.blocks[1].drill.keys], ["M6", "m6"]);
    assert.deepEqual([...plan.blocks.map(b => b.quota)], [4, 4, 4]);
    // Neues: Akkorde & Intervalle sind schon dran; der nächste Schritt in Intervallen (abwärts) ist jetzt freigeschaltet
    assert.ok(!["chord-arp-up", "interval-melodic"].includes(plan.blocks[2].mode));
    assert.ok(startModes.has(plan.blocks[2].mode) || ["interval-melodic-down", "chord-arp-down"].includes(plan.blocks[2].mode));
    assert.equal(sb.getDailyRoundNextLevel("chord-arp-up"), 1, "Stufe 1 nie geübt → erste nicht sichere Stufe");

    // Ohne Verwechslung: schwächste zuletzt geübte Stufe
    appState.profile.reviewConfusions = {};
    plan = sb.buildDailyRoundPlan(12);
    assert.equal(plan.blocks.find(b => b.kind === "polish")?.nodeKey, "interval-melodic:5");
    assert.equal(plan.blocks.find(b => b.kind === "polish").drill, undefined);

    // Schwerpunkt Rhythmus: Neues nur aus Rhythmus
    appState.profile.focuses = ["rhythm"];
    appState.profile.focus = "rhythm";
    for (let d = 0; d < 5; d++) {
      day = 20000 + d;
      const imp = sb.buildDailyRoundPlan(12).blocks.find(b => b.kind === "impulse");
      assert.ok(imp && imp.mode.startsWith("rhythm-"), "Schwerpunkt bestimmt den neuen Impuls");
    }

    // Nicht erlaubte Übungen (z. B. Melodie) fallen auf einen Einstieg zurück
    appState.profile = sb.createDefaultProfile();
    appState.settings.mode = "melody";
    plan = sb.buildDailyRoundPlan(6);
    assert.ok(plan.blocks.every(b => sb.isDailyRoundMode(b.mode)));
    assert.equal(sb.parseDailyRoundNodeKey("cadence:2:random"), null);
    assert.deepEqual({ ...sb.parseDailyRoundNodeKey("cadence:2:last") }, { mode: "cadence", level: 2 });
    assert.equal(sb.parseDailyRoundNodeKey("interval-melodic:10"), null, "eigene Auswahl gehört nicht in die Runde");

    // Länge im Profil
    assert.equal(sb.createDefaultProfile().dailyRoundLength, 12);
    assert.equal(sb.sanitizeUserProfile({ dailyRoundLength: 21 }).dailyRoundLength, 21);
    assert.equal(sb.sanitizeUserProfile({ dailyRoundLength: 7 }).dailyRoundLength, 12);
  } finally {
    sb.getLevelStatsDay = dayBackup;
    appState.profile = profileBackup;
    Object.assign(appState.settings, settingsBackup);
  }
});

runTest("Tagesrunde: Ablauf, Zählen & Wiederherstellen", () => {
  appState.exam = null;
  const profileBackup = appState.profile;
  const settingsBackup = { ...appState.settings };
  const stubs = ["switchView", "playSequence", "showAppToast", "setModalVisibility", "openDailyRoundSummary", "saveUserProfile", "replaceAppHistory"];
  const saved = Object.fromEntries(stubs.map(n => [n, sb[n]]));
  const calls = { views: [], plays: 0, toasts: [], summaries: [] };
  sb.switchView = (v) => { calls.views.push(v); appState.currentView = v; };
  sb.playSequence = () => { calls.plays += 1; };
  sb.showAppToast = (msg) => calls.toasts.push(msg);
  sb.setModalVisibility = () => {};
  sb.openDailyRoundSummary = (summary) => calls.summaries.push(summary);
  sb.saveUserProfile = () => {};
  sb.replaceAppHistory = () => {};
  const viewBackup = appState.currentView;
  try {
    appState.profile = sb.createDefaultProfile();
    appState.currentView = "home";
    Object.assign(appState.settings, {
      mode: "cadence", difficulty: 3, cadencePos: "random", autoNextAfterCorrect: false, solfegeAutoNext: false,
      loop: true, randomBpm: true, bpm: 77, chordDifficulty: 2
    });
    const practiceBefore = JSON.stringify(appState.profile.practice || {});
    const plan = {
      length: 4,
      blocks: [
        { kind: "warmup", mode: "chord-arp-up", level: 1, nodeKey: "chord-arp-up:1", quota: 2 },
        { kind: "impulse", mode: "cadence", level: 2, nodeKey: "cadence:2:last", quota: 2 }
      ]
    };
    assert.equal(sb.startDailyRound(plan), true);
    assert.equal(appState.dailyRound.active, true);
    assert.equal(appState.settings.mode, "chord-arp-up");
    assert.equal(appState.settings.chordDifficulty, 1);
    assert.equal(appState.settings.autoNextAfterCorrect, true, "Automatisch weiter an");
    assert.equal(appState.settings.loop, false);
    assert.equal(calls.views.at(-1), "exercise");
    assert.equal(calls.plays, 1, "erste Aufgabe wird gleich vorgespielt");
    assert.ok(/1 \/ 4/.test(sb.getDailyRoundHeaderText()));

    // Aufgaben lösen (Fehlversuch zählt als gelöst, aber nicht auf Anhieb) und überspringen
    const task = (extra = {}) => { const ex = { dailyRoundTask: true, ...extra }; return ex; };
    const t1 = task({ reviewScope: "chord-arp-up", reviewKey: "maj", hadWrongAttempt: true });
    sb.noteDailyRoundSolved(t1);
    sb.noteDailyRoundSolved(t1);
    assert.equal(appState.dailyRound.done, 1, "pro Aufgabe nur einmal");
    sb.noteDailyRoundSkipped(task());
    assert.equal(appState.dailyRound.done, 2);
    assert.equal(appState.dailyRound.solved, 1);
    assert.equal(appState.dailyRound.firstTry, 0);
    sb.noteDailyRoundSolved({ reviewScope: "chord-arp-up" });
    assert.equal(appState.dailyRound.done, 2, "Aufgaben von außerhalb der Runde zählen nicht");

    // Nächste Aufgabe → Teil 2 mit eigener Stufe & Kadenz-Position „Takt 4“
    assert.equal(sb.beforeDailyRoundExercise(), null);
    assert.equal(appState.dailyRound.blockIdx, 1);
    assert.equal(appState.settings.mode, "cadence");
    assert.equal(appState.settings.difficulty, 2);
    assert.equal(appState.settings.cadencePos, "last");
    assert.ok(calls.toasts.some(t => /Teil 2/.test(t)));
    assert.equal(JSON.stringify(appState.profile.practice || {}), practiceBefore, "Übungsstand bleibt unberührt");

    sb.noteDailyRoundSolved(task());
    sb.noteDailyRoundSolved(task());
    assert.equal(appState.dailyRound.finishing, true);
    // Die nächste Aufgabe würde erzeugt → Runde endet
    assert.equal(sb.beforeDailyRoundExercise(), "ended");
    assert.equal(appState.dailyRound, null);
    assert.equal(calls.views.at(-1), "home");
    assert.equal(calls.summaries.length, 1);
    assert.equal(calls.summaries[0].completed, true);
    assert.equal(calls.summaries[0].done, 4);
    assert.ok(calls.summaries[0].notes.some(n => /Kadenzen|Impuls/.test(n)), "Teil ohne Fehlversuch wird genannt");
    // Einstellungen exakt zurück
    assert.equal(appState.settings.mode, "cadence");
    assert.equal(appState.settings.difficulty, 3);
    assert.equal(appState.settings.cadencePos, "random");
    assert.equal(appState.settings.autoNextAfterCorrect, false);
    assert.equal(appState.settings.solfegeAutoNext, false);
    assert.equal(appState.settings.loop, true);
    assert.equal(appState.settings.randomBpm, true);
    assert.equal(appState.settings.bpm, 77);
    assert.equal(appState.settings.chordDifficulty, 2);
    const stats = appState.profile.achievements.stats;
    assert.equal(stats.dailyRoundsCompleted, 1);
    assert.equal(stats.lastDailyRoundDay, sb.getLocalDateKey(Date.now()));
    assert.equal(sb.sanitizeUserProfile(JSON.parse(JSON.stringify(appState.profile))).achievements.stats.dailyRoundsCompleted, 1);

    // Vorzeitiges Ende: unter 3 Aufgaben nur ein Hinweis, ab 3 ein Rückblick ohne „geschafft“
    calls.summaries.length = 0;
    sb.startDailyRound({ length: 6, blocks: [{ kind: "warmup", mode: "solfege", level: 3, nodeKey: "solfege:3", quota: 6 }] });
    assert.equal(appState.settings.solfegeDifficulty, 3);
    assert.equal(appState.settings.solfegeAutoNext, true);
    sb.noteDailyRoundSolved(task());
    sb.endDailyRound({ reason: "left" });
    assert.equal(appState.dailyRound, null);
    assert.equal(appState.settings.mode, "cadence");
    assert.ok(calls.toasts.at(-1).includes("beendet"));
    assert.equal(appState.profile.achievements.stats.dailyRoundsCompleted, 1, "abgebrochene Runde zählt nicht");
    sb.startDailyRound({ length: 6, blocks: [{ kind: "warmup", mode: "solfege", level: 3, nodeKey: "solfege:3", quota: 6 }] });
    for (let i = 0; i < 3; i++) sb.noteDailyRoundSolved(task());
    sb.endDailyRound({ reason: "left" });
    assert.equal(appState.dailyRound, null);

    // Nie während einer Prüfung
    appState.exam = { active: true };
    assert.equal(sb.startDailyRound(plan), false);
  } finally {
    appState.exam = null;
    appState.dailyRound = null;
    stubs.forEach(n => { sb[n] = saved[n]; });
    appState.currentView = viewBackup;
    appState.profile = profileBackup;
    Object.assign(appState.settings, settingsBackup);
  }
});

runTest("Gerade knifflig & Vergleichs-Drill", () => {
  appState.exam = null;
  const profileBackup = appState.profile;
  const settingsBackup = { ...appState.settings };
  const toastBackup = sb.showAppToast;
  const randomBackup = Math.random;
  const toasts = [];
  sb.showAppToast = (msg) => toasts.push(msg);
  try {
    appState.profile = sb.createDefaultProfile();
    const scope = "interval-melodic";
    const today = sb.getReviewWeightDay();
    appState.profile.reviewConfusions = {
      [scope]: { "M6>m6": [1.5, today], "m6>M6": [1, today], "P4>P5": [1, today] },
      "chord-inversions": { "inv0>inv9": [3, today] },      // nicht in einer Stufe → kein Hinweis
      "sing-interval": { "M6>m6": [3, today] }               // Nachsingen: in v1 ohne Hinweis
    };
    const spots = sb.getTrickySpots(3);
    assert.equal(spots.length, 1, "nur Paare ab der Mindest-Summe und mit gemeinsamer Stufe");
    assert.equal(spots[0].scope, scope);
    assert.deepEqual([...spots[0].keys], ["M6", "m6"], "häufiger verfehltes Element zuerst");
    assert.equal(spots[0].score, 2.5);
    assert.equal(sb.getTrickySpots(3, 3).length, 0);
    const labels = sb.getTrickySpotLabels(spots[0]);
    assert.ok(labels.a && labels.a !== "M6" && labels.exercise, "lesbare Bezeichnungen");

    // Stufe: aktuelle, falls beide drin sind – sonst die niedrigste passende
    appState.settings.mode = scope;
    appState.settings.intervalDifficulty = 3;
    assert.equal(sb.getFocusDrillLevel(scope, ["M6", "m6"]), 5);
    assert.equal(sb.getFocusDrillLevel(scope, ["P1", "M3"]), 1);
    appState.settings.intervalDifficulty = 4;
    assert.equal(sb.getFocusDrillLevel(scope, ["P1", "M3"]), 4);
    assert.equal(sb.getFocusDrillLevel("solfege-minor", ["Me", "Le"]), 11, "Moll-Solfège nur auf Moll-Stufen");
    assert.equal(sb.getFocusDrillLevel("cadence", ["V7", "V/V"]), 3);

    // Auswahl: bevorzugt ein Fokus-Element, nicht zweimal dasselbe hintereinander
    appState.focusDrill = { scope, keys: ["M6", "m6"], remaining: 2, lastKey: null };
    const pool = ["P1", "M3", "M6", "m6", "P5"];
    Math.random = () => 0;
    assert.equal(sb.pickFocusDrillKey(scope, pool, "M6"), "m6");
    assert.equal(sb.pickFocusDrillKey("interval-harmonic", pool, null), null, "anderer Scope");
    assert.equal(sb.pickFocusDrillKey(scope, ["P1", "P5"], null), null, "nicht im Pool");
    assert.ok(["M6", "m6"].includes(sb.pickSessionReviewKey(scope, pool, null)), "greift über pickSessionReviewKey");
    Math.random = () => 0.99;
    assert.equal(sb.pickFocusDrillKey(scope, pool, null), null, "sonst normale Auswahl");
    appState.exam = { active: true };
    Math.random = () => 0;
    assert.equal(sb.pickFocusDrillKey(scope, pool, null), null, "nie in Prüfungen");
    appState.exam = null;

    // Ende nach der festgelegten Zahl gelöster Aufgaben, still bei Übungswechsel
    sb.noteFocusDrillSolved({ reviewScope: scope });
    assert.equal(appState.focusDrill.remaining, 1);
    sb.noteFocusDrillSolved({ reviewScope: scope });
    assert.equal(appState.focusDrill, null);
    assert.equal(toasts.length, 1);
    appState.focusDrill = { scope, keys: ["M6", "m6"], remaining: 5, lastKey: null };
    sb.noteFocusDrillSolved({ reviewScope: "chord-arp-up" });
    assert.equal(appState.focusDrill, null);
    assert.equal(toasts.length, 1);

    // Schalter „Fortschrittshinweise“ im Profil
    assert.equal(sb.createDefaultProfile().showProgressHints, true);
    assert.equal(sb.sanitizeUserProfile({ showProgressHints: false }).showProgressHints, false);
    assert.equal(sb.sanitizeUserProfile({}).showProgressHints, true);

    // Schalter „Beschreibungen auf Auswahlseiten“ (Standard: kompakt/aus) & kompakte Meta-Kürzung
    assert.equal(sb.createDefaultProfile().showCategoryDetails, false);
    assert.equal(sb.sanitizeUserProfile({ showCategoryDetails: true }).showCategoryDetails, true);
    assert.equal(sb.sanitizeUserProfile({ showCategoryDetails: "yes" }).showCategoryDetails, false);
    assert.equal(sb.sanitizeUserProfile({}).showCategoryDetails, false);
    assert.equal(sb.getCompactCategoryMeta("9 Stufen • Dur, Moll & Chromatisch"), "9 Stufen");
    assert.equal(sb.getCompactCategoryMeta("4 Stufen"), "4 Stufen");
    assert.equal(sb.getCompactCategoryMeta("Frei wählbar · alle 4 Spielarten"), "Frei wählbar");
    assert.equal(sb.getCompactCategoryMeta(""), "");
  } finally {
    Math.random = randomBackup;
    sb.showAppToast = toastBackup;
    appState.focusDrill = null;
    appState.profile = profileBackup;
    Object.assign(appState.settings, settingsBackup);
    sb.clearSessionReviewMemory();
  }
});

// 3. Rhythmus-Auswertung & Notations-/Akkord-Helfer
// =====================================================
runTest("Rhythmus-Tap-Auswertung: exakt, knapp, verpasst und Extra-Taps", () => {
  const expected = [{ relMs: 0 }, { relMs: 500 }, { relMs: 1000 }, { relMs: 1500 }];

  const exact = sb.evaluateRhythmTaps(expected, [5, 495, 1008, 1492], 120);
  assert.equal(exact.passed, true);
  assert.equal(exact.exactCount, 4);
  assert.equal(exact.missedCount, 0);
  assert.equal(exact.extraCount, 0);

  const close = sb.evaluateRhythmTaps(expected, [0, 595, 1000, 1500], 120);
  assert.equal(close.passed, true);
  assert.equal(close.closeCount, 1);

  const missed = sb.evaluateRhythmTaps(expected, [0, 500, 1500], 120);
  assert.equal(missed.passed, false);
  assert.equal(missed.missedCount, 1);

  const extra = sb.evaluateRhythmTaps(expected, [0, 250, 500, 1000, 1500], 120);
  assert.equal(extra.passed, false);
  assert.equal(extra.extraCount, 1);
});

runTest("Notation & Akkorde: MIDI-Namen, deutsches H/B, Hilfslinien & Umkehrungen", () => {
  assert.equal(sb.midiToNote(60), "C4");
  assert.equal(sb.midiToNote(69), "A4");

  appState.settings.language = "de";
  assert.equal(sb.midiToGermanNote(71, false), "H4");
  assert.equal(sb.midiToGermanNote(70, true), "B4");

  assert.deepEqual(Array.from(sb.getLedgerLinesForStep(0)), []);
  assert.deepEqual(Array.from(sb.getLedgerLinesForStep(-2)), [-2]);
  assert.deepEqual(Array.from(sb.getLedgerLinesForStep(10)), [10]);

  const inv = sb.buildChordInversionNotes(60, "maj", 1, "C");
  assert.ok(Array.isArray(inv.midis) && inv.midis.length === 3);
  assert.equal(inv.bassMidi % 12, 4, "1. Umkehrung von C-Dur muss E (pc 4) im Bass haben");

  const layout = sb.computeBalancedRows(["a", "b", "c", "d", "e", "f"]);
  assert.equal(layout.maxCols, 3);
  assert.equal(layout.rows.length, 2);
  assert.equal(layout.rows.reduce((sum, r) => sum + r.length, 0), 6);
});

// =====================================================
// 4. Nashville Number System
// =====================================================
runTest("Nashville Number System: Stufenauflösung, Akkordtöne & deutsche Schreibweise", () => {
  const keyC = sb.getNnsKeyByPc(0);
  const keyG = sb.getNnsKeyByPc(7);
  assert.ok(keyC && keyG);

  appState.settings.language = "en";
  const cOne = sb.resolveNnsToken("1", keyC, "major");
  const cFour = sb.resolveNnsToken("4", keyC, "major");
  const cSix = sb.resolveNnsToken("6-", keyC, "major");
  assert.equal(cOne.chordName, "C");
  assert.equal(cFour.chordName, "F");
  assert.equal(cSix.chordName, "Am");
  assert.deepEqual(Array.from(sb.buildNnsChordNoteNames(cOne, keyC)), ["C3", "C4", "E4", "G4"]);

  const gFive = sb.resolveNnsToken("5", keyG, "major");
  assert.equal(gFive.chordName, "D");

  appState.settings.language = "de";
  assert.equal(sb.formatNnsPitch("B"), "H");
  assert.equal(sb.formatNnsPitch("B♭"), "B");
});

// =====================================================
// 5. Lokale Meilensteine (Achievements)
// =====================================================
runTest("Meilensteine: Katalog, 10-Sprachen-Parität, Bonus-Themes & Titel", () => {
  const catalog = getLex("ACHIEVEMENTS_CATALOG");
  const groups = new Set(getLex("ACHIEVEMENT_GROUPS"));
  const titles = getLex("ACHIEVEMENT_TITLES");
  const bonusThemes = getLex("ACHIEVEMENT_BONUS_THEMES");
  const validThemes = getLex("VALID_THEMES");
  const achI18n = getLex("ACHIEVEMENTS_I18N");
  const titleI18n = getLex("ACHIEVEMENT_TITLES_I18N");
  const uiI18n = getLex("ACHIEVEMENTS_UI_I18N");
  const langs = ["de", "en", "fr", "es", "it", "pl", "uk", "ur", "tr", "ar"];

  assert.equal(catalog.length, 54, "Erwartet 54 Meilensteine im Katalog");
  assert.equal(bonusThemes.length, 4, "Erwartet 4 Bonus-Themes");

  const seenIds = new Set();
  for (const item of catalog) {
    assert.ok(!seenIds.has(item.id), `Doppelte Meilenstein-ID: ${item.id}`);
    seenIds.add(item.id);
    assert.ok(groups.has(item.group), `Unbekannte Gruppe ${item.group} bei ${item.id}`);
    assert.ok(achI18n[item.id], `Fehlende i18n-Texte für ${item.id}`);
    for (const lang of langs) {
      assert.ok(achI18n[item.id].title?.[lang], `Fehlender Titel (${lang}) für ${item.id}`);
      assert.ok(achI18n[item.id].desc?.[lang], `Fehlende Beschreibung (${lang}) für ${item.id}`);
    }
    if (item.titleRewardId) {
      assert.ok(titles.some(t => t.id === item.titleRewardId && t.milestoneId === item.id), `Titel-Verknüpfung fehlt für ${item.id}`);
    }
  }

  for (const t of titles) {
    assert.ok(seenIds.has(t.milestoneId), `Titel ${t.id} verweist auf unbekannten Meilenstein ${t.milestoneId}`);
    for (const lang of langs) {
      assert.ok(titleI18n[t.id]?.[lang], `Fehlender Titel-Text (${lang}) für ${t.id}`);
    }
  }

  for (const bt of bonusThemes) {
    assert.ok(validThemes.includes(bt.id), `Bonus-Theme ${bt.id} fehlt in VALID_THEMES`);
    for (const lang of langs) {
      assert.ok(uiI18n[bt.nameKey]?.[lang], `Fehlender Theme-Name (${lang}) für ${bt.id}`);
      assert.ok(uiI18n[bt.taglineKey]?.[lang], `Fehlende Theme-Tagline (${lang}) für ${bt.id}`);
    }
  }
});

runTest("Meilensteine: Dev-Profil schaltet alle Meilensteine, Titel & Bonus-Themes frei", () => {
  const devProfilePath = path.join(ROOT, "dev", "lauscher-dev-profile.json");
  assert.ok(fs.existsSync(devProfilePath), "dev/lauscher-dev-profile.json fehlt – python3 scripts/build-dev-profile.py");
  const prepared = sb.prepareProfileImport(fs.readFileSync(devProfilePath, "utf8"));
  assert.equal(prepared.ok, true, "Dev-Profil lässt sich nicht laden");
  const unlocked = prepared.profile.achievements.unlocked;
  const missing = getLex("ACHIEVEMENTS_CATALOG").filter(item => !(unlocked[item.id] > 0)).map(item => item.id);
  assert.deepEqual(Array.from(missing), [], "Dev-Profil veraltet – python3 scripts/build-dev-profile.py ausführen");
  const count = Object.keys(unlocked).length;
  for (const bt of getLex("ACHIEVEMENT_BONUS_THEMES")) {
    assert.ok(count >= bt.requiredCount, `Bonus-Theme ${bt.id} im Dev-Profil nicht frei`);
  }
  assert.ok(prepared.profile.selectedTitleId, "Dev-Profil ohne gewählten Titel");
  assert.equal(prepared.meta.isNewer, false, "Dev-Profil hat ein neueres Schema als die App");
});

runTest("Meilensteine: Events, Retroaktiv-Sync, Next-Up & Bonus-Theme-Schwellen", () => {
  const prevAchievements = appState.profile.achievements;
  const prevHistory = appState.profile.examHistory;
  try {
    appState.profile.achievements = sb.createDefaultAchievementsData();
    appState.profile.examHistory = [
      { id: "e1", categoryKey: "interval", levelId: "interval_l1", percent: 90, feedbackMode: "blind", maxReplays: 2, completedAt: Date.now() - 86400000 },
      { id: "e2", categoryKey: "chords", levelId: "chords_l1", percent: 85, feedbackMode: "instant", maxReplays: 0, completedAt: Date.now() },
      { id: "e3", categoryKey: "cadence", levelId: "cadence_l1", percent: 100, feedbackMode: "instant", maxReplays: 0, completedAt: Date.now() },
      { id: "e4", categoryKey: "rhythm", levelId: "rhythm_l1", percent: 80, feedbackMode: "instant", maxReplays: 0, completedAt: Date.now() },
      { id: "e5", categoryKey: "modes", levelId: "modes_l1", percent: 85, feedbackMode: "instant", maxReplays: 0, completedAt: Date.now() }
    ];

    sb.syncRetroactiveAchievements({ save: false });
    const unlocked = appState.profile.achievements.unlocked;
    assert.ok(unlocked["exam-first"], "exam-first rückwirkend");
    assert.ok(unlocked["exam-allrounder"], "exam-allrounder rückwirkend");
    assert.ok(unlocked["exam-perfect"], "exam-perfect rückwirkend");
    assert.ok(unlocked["exam-five-total"], "exam-five-total rückwirkend");
    assert.ok(unlocked["exam-strict-pass"], "exam-strict-pass rückwirkend");

    // Neue Übungs-Events testen
    sb.recordAchievementEvent({ type: "exercise-solved", mode: "cadence", isMinorCadence: true, isMaxLevel: true, streak: 1 });
    assert.ok(appState.profile.achievements.unlocked["peak-challenge"], "peak-challenge bei höchster Stufe");
    for (let i = 0; i < 5; i++) {
      sb.recordAchievementEvent({ type: "exercise-solved", mode: "rhythm-meter", isOddMeter: true, streak: i + 1 });
      sb.recordAchievementEvent({ type: "review-comeback" });
    }
    assert.ok(appState.profile.achievements.unlocked["odd-meter-master"], "odd-meter-master nach 5 ungeraden Takten");
    assert.ok(appState.profile.achievements.unlocked["comeback-ear"], "comeback-ear nach 5 Comebacks");

    // Next-Up liefert begonnene offene Ziele
    const nextUp = sb.getNextUpAchievements(appState.profile.achievements, 2);
    assert.ok(Array.isArray(nextUp) && nextUp.length > 0, "Next-Up-Liste befüllt");

    // Bonus-Theme-Schwellen (5, 10, 20, 32)
    assert.equal(sb.getBonusThemeLockInfo("konzertsaal").requiredCount, 5);
    assert.equal(sb.getBonusThemeLockInfo("mitternacht").requiredCount, 10);
    assert.equal(sb.getBonusThemeLockInfo("analogstudio").requiredCount, 20);
    assert.equal(sb.getBonusThemeLockInfo("klangkosmos").requiredCount, 32);

    // Soundstage-Meilensteine (soundstage-ear & soundstage-architect)
    for (let i = 0; i < 10; i++) {
      sb.recordAchievementEvent({
        type: "exercise-solved",
        mode: "prod-soundstage",
        isSoundstagePerfectMulti: i === 9,
        streak: i + 1
      });
    }
    assert.ok(appState.profile.achievements.unlocked["soundstage-ear"], "soundstage-ear nach 10 Soundstage-Aufgaben");
    assert.ok(appState.profile.achievements.unlocked["soundstage-architect"], "soundstage-architect nach fehlerfreier Stufe 4");
  } finally {
    appState.profile.achievements = prevAchievements;
    appState.profile.examHistory = prevHistory;
  }
});

runTest("Kontrast der Instrumentenkürzel und der Fehlerflächen eigener Themes", () => {
  const lum = hex => sb.relativeLuminance(sb.parseCssColorToRgba(hex, "#000000")) + 0.05;
  function check(ink, background, label) {
    const a = lum(ink);
    const b = lum(background);
    assert.ok(Math.max(a, b) / Math.min(a, b) >= 4.5, `${label}: ${ink} auf ${background}`);
  }
  for (const meta of Object.values(getLex("SOUNDSTAGE_INSTRUMENT_META"))) {
    check(meta.ink || "#FFFFFF", meta.colorHex, meta.abbr);
  }
  for (const statusErr of ["#FFF0EF", "#760E11", "#D96B6B", "#777777"]) {
    const { cssVars } = sb.buildDerivedCustomThemeVars({ statusErr });
    check(cssVars["--on-error-accent"], cssVars["--status-err-text"], "Fehlerfläche");
  }
});

runTest("Stereobild & Panorama (prod-soundstage): Generator über alle 4 Stufen & Arrangements", () => {
  const prevMode = appState.settings.mode;
  const prevLvl = appState.settings.prodSoundstageDifficulty;
  try {
    for (let lvl = 1; lvl <= 4; lvl++) {
      appState.setProdLevel("prod-soundstage", lvl);
      sb.generateProdSoundstageExercise();
      const ex = appState.currentExercise;
      assert.equal(ex.type, "prod-soundstage");
      assert.equal(ex.level, lvl);
      assert.ok(ex.arrangement && Array.isArray(ex.arrangement.tracks) && ex.arrangement.tracks.length >= 4, `Stufe ${lvl}: mindestens 4 Spuren`);
      ex.arrangement.tracks.forEach(t => {
        assert.ok(t.pan >= -1 && t.pan <= 1, `Pan im Bereich [-1, 1] für ${t.id}`);
        assert.ok(Array.isArray(t.events) && t.events.length > 0, `Events vorhanden für ${t.id}`);
      });
      if (lvl === 1) assert.equal(ex.choices.length, 5);
      if (lvl === 2) assert.equal(ex.choices.length, 7);
      if (lvl === 3) {
        assert.ok(ex.targetItem.pct >= -100 && ex.targetItem.pct <= 100);
        assert.equal(Math.abs(ex.targetItem.pct) % 5, 0);
      }
      if (lvl === 4) {
        assert.equal(ex.targetTracks.length, 3);
        assert.equal(ex.choices.length, 7);
      }
      const svg = sb.buildSoundstageVisualSVG(ex);
      assert.ok(svg.includes("<svg") && svg.includes("ss-stage-svg"), `SVG-Bühne für Stufe ${lvl}`);
    }
  } finally {
    appState.settings.mode = prevMode;
    appState.settings.prodSoundstageDifficulty = prevLvl;
  }
});

runTest("Intonations-Trainer (intonation): Generator, reine Verhältnisse & Cent-Abweichung über alle 5 Stufen", () => {
  const prevMode = appState.settings.mode;
  const prevLvl = appState.settings.intonationDifficulty;
  const prevEx = appState.currentExercise;
  const cents = (a, b) => 1200 * Math.log2(a / b);
  try {
    for (let lvl = 1; lvl <= 5; lvl++) {
      appState.setIntonationLevel(lvl);
      const cfg = getLex("INTONATION_LEVELS")[lvl];
      const seen = new Set();
      for (let run = 0; run < 40; run++) {
        sb.generateExercise();
        const ex = appState.currentExercise;
        assert.equal(ex.type, "intonation");
        assert.equal(ex.level, lvl);
        assert.deepEqual([...ex.choices], ["flat", "in", "sharp"]);
        assert.ok(ex.choices.includes(ex.targetItem.key), "Zielantwort im Pool");
        assert.equal(ex.reviewKey, ex.targetItem.key);
        seen.add(ex.targetItem.key);
        // Abweichung passt zur Antwort und zur Stufe
        const dev = cents(ex.targetHz, ex.inTuneHz);
        assert.ok(Math.abs(dev - ex.cents) < 0.01, "Zielton weicht genau um ex.cents ab");
        if (ex.targetItem.key === "in") assert.equal(ex.cents, 0);
        else {
          assert.ok(Math.abs(ex.cents) >= cfg.cents[0] && Math.abs(ex.cents) <= cfg.cents[1], `Stufe ${lvl}: ${ex.cents} ct außerhalb ${cfg.cents}`);
          assert.equal(Math.sign(ex.cents), ex.targetItem.key === "sharp" ? 1 : -1);
        }
        // Bezug: reine Quinte über dem Grundton, Akkord ab Stufe 5 mit reiner Terz
        const root = ex.refFreqs[0];
        assert.ok(ex.refFreqs.some(f => Math.abs(cents(f, root) - 701.955) < 0.01), "reine Quinte im Bezug");
        assert.equal(ex.refFreqs.length, cfg.ref === "chord" ? 4 : 3);
        if (cfg.ref === "chord") {
          const third = ex.tonality === "minor" ? 315.641 : 386.314;
          assert.ok(ex.refFreqs.some(f => Math.abs(cents(f, root) - third) < 0.01), "reine Terz im Akkord");
        }
        // Sauberer Zielton liegt eine Oktave über dem Bezug im reinen Verhältnis
        const justCents = { P1: 0, m3: 315.641, M3: 386.314, P4: 498.045, P5: 701.955, m6: 813.686, M6: 884.359, P8: 1200 };
        assert.ok(Math.abs(cents(ex.inTuneHz, root * 2) - justCents[ex.intervalKey]) < 0.01, `rein gestimmtes ${ex.intervalKey}`);
        assert.ok(root >= 105 && root <= 210, "Bezugs-Grundton zwischen A2 und G♯3");
        assert.ok(ex.bars.length === 2 && ex.targetIndex === 1);
        assert.ok(sb.getChoiceItem("intonation", ex.targetItem.key)?.short, "Antwort-Kachel hat Beschriftung");
      }
      assert.equal(seen.size, 3, `Stufe ${lvl}: alle drei Antworten kommen vor`);
    }
    assert.equal(sb.getPracticeNodeKeyFromSettings(appState.settings), sb.getExerciseProgressNodeKey({ dataset: { launchInton: "5" } }));
    appState.setIntonationLevel(99);
    assert.equal(appState.settings.intonationDifficulty, 5);
  } finally {
    appState.settings.mode = prevMode;
    appState.settings.intonationDifficulty = prevLvl;
    appState.currentExercise = prevEx;
  }
});

runTest("Eigenes Intervall-Training: Dezimen nur dort, höchstens 8 Intervalle", () => {
  const prev = {
    pool: appState.settings.intervalCustomPool,
    scale: appState.settings.intervalCustomScale,
    scope: appState.settings.intervalCustomScope
  };
  try {
    // Feste Stufen bleiben bei Prime bis großer None
    const lvl5 = Array.from(sb.getIntervalPoolForLevel(5));
    assert.equal(lvl5.length, 15);
    assert.ok(!lvl5.includes("m10") && !lvl5.includes("M10"), "Stufe 5 ohne Dezimen");
    assert.equal(getLex("HARMONIC_DATA").intervals.m10.semitones, 15);
    assert.equal(getLex("HARMONIC_DATA").intervals.M10.semitones, 16);

    // Eigene Auswahl mit Dezimen
    appState.settings.intervalCustomPool = ["P1", "P8", "m10", "M10"];
    assert.deepEqual(Array.from(sb.getActiveIntervalCustomPool()), ["P1", "P8", "m10", "M10"]);

    // Mehr als 8 → zurück zur Tonleiter
    appState.settings.intervalCustomScale = "ionian";
    appState.settings.intervalCustomScope = "full";
    appState.settings.intervalCustomPool = ["P1", "m2", "M2", "m3", "M3", "P4", "TT", "P5", "m6"];
    assert.equal(sb.getActiveIntervalCustomPool().length, 8);

    // Chromatisch: „ganze Tonleiter“ entfällt, kein Umfang liefert mehr als 8
    appState.settings.intervalCustomPool = null;
    appState.settings.intervalCustomScale = "chromatic";
    assert.ok(!sb.getIntervalCustomScopeIds("chromatic").includes("full"));
    assert.equal(sb.getEffectiveIntervalCustomScope("chromatic", "full"), "lower");
    for (const scale of Object.keys(getLex("INTERVAL_SCALE_PRESETS"))) {
      for (const scope of ["triad", "lower", "upper", "full"]) {
        const n = sb.getIntervalCustomDefaultPool(scale, scope).length;
        assert.ok(n >= 2 && n <= 8, `${scale}/${scope}: ${n} Intervalle`);
      }
    }

    // Gespeicherte Auswahl: 2–8 gültig, mehr fliegt raus
    assert.deepEqual(Array.from(sb.sanitizePracticeProgress({ intervalCustomPool: ["P1", "M10"] }).intervalCustomPool), ["P1", "M10"]);
    assert.equal(sb.sanitizePracticeProgress({ intervalCustomPool: ["P1", "m2", "M2", "m3", "M3", "P4", "TT", "P5", "m6"] }).intervalCustomPool, undefined);
  } finally {
    appState.settings.intervalCustomPool = prev.pool;
    appState.settings.intervalCustomScale = prev.scale;
    appState.settings.intervalCustomScope = prev.scope;
  }
});

// =====================================================
// 6. Profil-Sicherung: Übungsstand, Prüfungsverlauf & Meilensteine
// =====================================================
runTest("Profil-Sicherung: Übungsstand, Prüfungsverlauf & Meilensteine (Export, Import, alte Sicherungen)", () => {
  // Ungültige Werte fliegen raus, gültige bleiben
  const clean = sb.sanitizePracticeProgress({
    mode: "solfege", solfegeDifficulty: 7, intervalDifficulty: 99, melodyStyle: "jazz",
    modesRoot: "5", rhythmTapClick: false, intervalCustomPool: ["P1", "M3", "<x>"], foo: "bar"
  });
  assert.equal(clean.mode, "solfege");
  assert.equal(clean.solfegeDifficulty, 7);
  assert.equal(clean.intervalDifficulty, undefined);
  assert.equal(clean.melodyStyle, undefined);
  assert.equal(clean.modesRoot, "5");
  assert.equal(clean.rhythmTapClick, false);
  assert.deepEqual(Array.from(clean.intervalCustomPool), ["P1", "M3"]);
  assert.equal(clean.foo, undefined);

  // Übungsstand merken
  appState.exam = null;
  appState.settings.mode = "interval-melodic";
  appState.settings.intervalDifficulty = 6;
  appState.settings.chordDifficulty = 3;
  appState.settings.melodyStyle = "dictation";
  sb.rememberPracticeProgress();
  assert.equal(appState.profile.practice.mode, "interval-melodic");
  assert.equal(appState.profile.practice.intervalDifficulty, 6);

  // Prüfung & Meilenstein ins Profil legen
  const catKey = Object.keys(getLex("EXAM_CATEGORY_LEVELS"))[0];
  const preset = getLex("EXAM_CATEGORY_LEVELS")[catKey].presets[0];
  appState.profile.examHistory = [{ id: "exam_test_1", categoryKey: catKey, levelId: preset.id, totalQuestions: 10, earnedScore: 8, correctCount: 8, percent: 80, completedAt: 1700000000000 }];
  const achId = Array.from(getLex("ACHIEVEMENT_VALID_IDS"))[0];
  appState.profile.achievements.unlocked[achId] = 1700000000000;

  const json = sb.exportUserProfileJSON();
  const payload = JSON.parse(json);
  assert.equal(payload.version, 2);
  assert.equal(payload.progressStored, true);
  assert.equal(payload.profile.practice.intervalDifficulty, 6);
  assert.equal(payload.profile.practice.melodyStyle, "dictation");
  assert.equal(payload.profile.examHistory.length, 1);
  assert.ok(payload.profile.achievements.unlocked[achId] > 0);
  assert.equal(typeof payload.display.language, "string");

  // Neues Gerät simulieren: Stand zurücksetzen, dann Sicherung laden
  appState.settings.mode = "cadence";
  appState.settings.intervalDifficulty = 1;
  appState.settings.chordDifficulty = 1;
  appState.settings.melodyStyle = "rhythmic";
  appState.profile = sb.createDefaultProfile();
  const res = sb.importUserProfileJSON(json);
  assert.equal(res.ok, true);
  assert.equal(appState.settings.mode, "interval-melodic");
  assert.equal(appState.settings.intervalDifficulty, 6);
  assert.equal(appState.settings.chordDifficulty, 3);
  assert.equal(appState.settings.melodyStyle, "dictation");
  assert.equal(appState.profile.examHistory.length, 1);
  assert.ok(appState.profile.achievements.unlocked[achId] > 0);

  // Alte Sicherung (Version 1, ohne Übungsstand): aktueller Übungsstand bleibt erhalten
  const v1 = JSON.stringify({ app: "Lauschebaer", version: 1, progressStored: false, profile: { name: "Alt" } });
  const resV1 = sb.importUserProfileJSON(v1);
  assert.equal(resV1.ok, true);
  assert.equal(appState.profile.name, "Alt");
  assert.equal(appState.settings.intervalDifficulty, 6);
  assert.equal(appState.profile.practice.intervalDifficulty, 6);

  // Fremde JSON-Dateien dürfen das Profil nicht überschreiben
  const nameBefore = appState.profile.name;
  for (const bad of ["{}", "[1,2,3]", '{"name":"pkg","version":"1.0.0"}', '{"app":"Other","profile":{"name":"X"}}', "kein json"]) {
    const r = sb.importUserProfileJSON(bad);
    assert.equal(r.ok, false, `Import sollte abgelehnt werden: ${bad}`);
  }
  assert.equal(appState.profile.name, nameBefore);
});

// =====================================================
// „… treffen“: Nachsingen mit Rückmeldung (Auswertung & Aufgaben)
// =====================================================
function makeSungFrames(segments, hopMs = 25) {
  // segments: [{ ms, midi | null }] → Messpunkte wie aus js/pitch-capture.js
  const frames = [];
  let t = 0;
  for (const seg of segments) {
    const n = Math.round(seg.ms / hopMs);
    for (let i = 0; i < n; i++) {
      const voiced = seg.midi !== null && seg.midi !== undefined;
      const midi = voiced ? (typeof seg.midi === "function" ? seg.midi(i, n) : seg.midi) : null;
      frames.push({ t, db: voiced ? -30 : -70, floorDb: -70, voiced, freq: voiced ? 440 : 0, midi, clarity: voiced ? 0.95 : 0 });
      t += hopMs;
    }
  }
  return frames;
}

runTest("Nachsingen: großzügige, oktavunabhängige Auswertung ohne Cent-Werte", () => {
  const target = 67; // G4
  const clean = sb.evaluateSungPitch(makeSungFrames([{ ms: 900, midi: 67.05 }]), target);
  assert.equal(clean.status, "hit");
  assert.equal(clean.direction, "center");

  // gut ein halber Halbton zu hoch zählt noch als Treffer (mit Richtungshinweis)
  const sharp = sb.evaluateSungPitch(makeSungFrames([{ ms: 900, midi: 67.55 }]), target);
  assert.equal(sharp.status, "hit");
  assert.equal(sharp.direction, "high");

  // eine Oktave tiefer (Männerstimme) zählt gleich
  const octaveDown = sb.evaluateSungPitch(makeSungFrames([{ ms: 900, midi: 55.1 }]), target);
  assert.equal(octaveDown.status, "hit");

  // ein Ganzton daneben: kein Treffer, aber „Fast“ mit Richtung
  const near = sb.evaluateSungPitch(makeSungFrames([{ ms: 900, midi: 65.9 }]), target);
  assert.equal(near.status, "miss");
  assert.equal(near.nearMiss, true);
  assert.equal(near.direction, "low");

  // klar daneben (Terz)
  const far = sb.evaluateSungPitch(makeSungFrames([{ ms: 900, midi: 71 }]), target);
  assert.equal(far.status, "miss");
  assert.equal(far.nearMiss, false);

  // Anschleifen von unten wird ignoriert, der gehaltene Ton zählt
  const scoop = sb.evaluateSungPitch(makeSungFrames([
    { ms: 175, midi: (i, n) => 65.6 + (1.4 * i) / n },
    { ms: 800, midi: 67 }
  ]), target);
  assert.equal(scoop.status, "hit");

  // zu kurz oder Stille: nichts gehört
  assert.equal(sb.evaluateSungPitch(makeSungFrames([{ ms: 200, midi: 67 }]), target).status, "none");
  assert.equal(sb.evaluateSungPitch(makeSungFrames([{ ms: 1500, midi: null }]), target).status, "none");

  // Faltung auf ±6 Halbtöne
  assert.ok(Math.abs(sb.foldSingMatchSemis(12.2) - 0.2) < 1e-9);
  assert.ok(Math.abs(sb.foldSingMatchSemis(-11.5) - 0.5) < 1e-9);
});

runTest("Nachsingen: Aufgaben liegen in der gewählten Stimmlage", () => {
  sb.renderUI = () => {};
  const spans = getLex("SING_MATCH_VOICE_SPANS");
  for (const voice of ["mixed", "soprano", "alto", "tenor", "bass"]) {
    appState.profile.singVoiceRange = voice;
    const [lo, hi] = spans[voice];
    for (const dir of ["up", "down", "mixed"]) {
      appState.settings.mode = "sing-interval";
      appState.settings.singIntervalDirection = dir;
      appState.settings.singIntervalDifficulty = 5;
      for (let i = 0; i < 12; i++) {
        sb.generateExercise();
        const ex = appState.currentExercise;
        assert.equal(ex.type, "sing-interval");
        assert.ok(ex.singTask && Number.isFinite(ex.singTask.targetMidi), "singTask fehlt");
        assert.ok(ex.rootMidi >= lo && ex.rootMidi <= hi, `${voice}: Ausgangston ${ex.rootMidi} außerhalb ${lo}–${hi}`);
        assert.ok(ex.targetMidi >= lo && ex.targetMidi <= hi, `${voice}/${dir}: Zielton ${ex.targetMidi} außerhalb ${lo}–${hi}`);
        if (dir === "up") assert.ok(ex.targetMidi >= ex.rootMidi);
        if (dir === "down") assert.ok(ex.targetMidi <= ex.rootMidi);
      }
    }
    appState.settings.mode = "sing-degree";
    for (const lvl of [1, 4, 5]) {
      appState.settings.singDegreeDifficulty = lvl;
      for (let i = 0; i < 8; i++) {
        sb.generateExercise();
        const ex = appState.currentExercise;
        assert.equal(ex.type, "sing-degree");
        assert.equal(ex.cadenceChords.length, 4);
        assert.ok(ex.targetMidi >= lo && ex.targetMidi <= hi + 1, `${voice} L${lvl}: Zielton ${ex.targetMidi} außerhalb ${lo}–${hi}`);
        assert.ok(ex.choices.includes(ex.reviewKey), "Stufe nicht im Tonvorrat");
      }
    }
  }
  appState.profile.singVoiceRange = "";
});

runTest("Nachsingen: Stimm-Profil erkennt gesungene Töne", () => {
  const sr = 48000;
  const profile = sb.getTunerDspProfile("voice");
  assert.ok(profile && profile.searchRange[0] <= 70, "Stimm-Profil fehlt");
  for (const midi of [43, 52, 60, 69, 79]) {
    const freq = 440 * Math.pow(2, (midi - 69) / 12);
    const sig = makeHarmonicSignal(freq, sr, 4096, [1.0, 0.6, 0.35, 0.2, 0.1]);
    const prep = sb.prepareTunerMainWorkBuffer(sig, sr, null);
    const res = sb.detectTunerPitchWithProfile(sig, sr, prep, profile.searchRange[0], profile.searchRange[1], profile, 0);
    assert.ok(res.freq > 0, `MIDI ${midi}: kein Ton erkannt`);
    const errSemis = Math.abs(sb.tunerFreqToMidiFloat(res.freq, 440) - midi);
    assert.ok(errSemis < 0.15, `MIDI ${midi}: ${res.freq.toFixed(1)} Hz statt ${freq.toFixed(1)} Hz`);
  }
});

runTest("Tuner und Nachsingen: kein Sprung zum halben oder gedrittelten Grundton", () => {
  const profiles = getLex("TUNER_DSP_PROFILES");
  for (const sr of [44100, 48000]) {
    // Nachsingen nutzt direkt das voice-Profil, die Instrumentauswahl
    // „Gesang“ im Stimmgerät dagegen das sustained-Profil.
    for (const [profileKey, n] of [["voice", 4096], ["sustained", 4096], ["chromatic", 8192]]) {
      const profile = profiles[profileKey];
      for (const freq of [140, 220, 392, 441.273]) {
        for (const fund of [0, 0.1, 1]) {
          const signal = makeHarmonicSignal(freq, sr, n, [fund, 0.8, 0.4]);
          const prep = sb.prepareTunerMainWorkBuffer(signal, sr);
          const result = sb.detectTunerPitchWithProfile(signal, sr, prep, ...profile.searchRange, profile, 0);
          assert.ok(Math.abs(centsDiff(result.freq, freq)) < 5,
            `${profileKey} @ ${sr}, Grundtonanteil ${fund}: ${result.freq} statt ${freq} Hz`);
        }
      }
    }
  }
});

runTest("MIDI: Protokoll-Parser (NoteOn, Vel0-Off, Running Status, Sustain, Realtime-Filter)", () => {
  const ev1 = sb.parseMidiMessageBytes([0x90, 60, 96]);
  assert.equal(ev1.length, 1);
  assert.equal(ev1[0].type, "noteon");
  assert.equal(ev1[0].midi, 60);
  assert.equal(ev1[0].velocity, 96);

  // Note-On mit Velocity 0 muss als Note-Off erkannt werden
  const ev2 = sb.parseMidiMessageBytes([0x90, 60, 0]);
  assert.equal(ev2.length, 1);
  assert.equal(ev2[0].type, "noteoff");
  assert.equal(ev2[0].midi, 60);

  // Running Status + Clock (0xF8) + Active Sensing (0xFE) dazwischen + Sustain CC 64
  const ev3 = sb.parseMidiMessageBytes([0xF8, 0x90, 60, 80, 0xFE, 64, 75, 0xB0, 64, 127]);
  assert.equal(ev3.length, 3);
  assert.equal(ev3[0].midi, 60);
  assert.equal(ev3[1].type, "noteon");
  assert.equal(ev3[1].midi, 64);
  assert.equal(ev3[2].type, "cc");
  assert.equal(ev3[2].cc, 64);
  assert.equal(ev3[2].value, 127);

  // SysEx wird übersprungen
  const ev4 = sb.parseMidiMessageBytes([0xF0, 0x7E, 0x7F, 0x06, 0x01, 0xF7, 0x80, 64, 0]);
  assert.equal(ev4.length, 1);
  assert.equal(ev4[0].type, "noteoff");
  assert.equal(ev4[0].midi, 64);
});

runTest("MIDI: Realtime-Bytes zwischen Datenbytes & Statusbyte-Resync (A-16)", () => {
  // MIDI-Clock (0xF8) und Active Sensing (0xFE) mitten in einem Note-On
  const evInterleaved = sb.parseMidiMessageBytes([0x90, 0xF8, 60, 0xFE, 100]);
  assert.equal(evInterleaved.length, 1);
  assert.deepEqual({ ...evInterleaved[0] }, { type: "noteon", midi: 60, velocity: 100, channel: 0 });

  // Running Status bleibt über Realtime-Bytes erhalten (auch mitten in Datenbytes)
  const evRunning = sb.parseMidiMessageBytes([0x90, 60, 80, 0xF8, 64, 0xFE, 75]);
  assert.equal(evRunning.length, 2);
  assert.deepEqual({ ...evRunning[0] }, { type: "noteon", midi: 60, velocity: 80, channel: 0 });
  assert.deepEqual({ ...evRunning[1] }, { type: "noteon", midi: 64, velocity: 75, channel: 0 });

  // Unerwartetes Statusbyte in Datenbyte-Position bricht aktuelle Nachricht ab und resynchronisiert
  const evResync = sb.parseMidiMessageBytes([0x90, 60, 0x80, 60, 0]);
  assert.equal(evResync.length, 1);
  assert.deepEqual({ ...evResync[0] }, { type: "noteoff", midi: 60, velocity: 0, channel: 0 });

  // 1-Byte Channel Message (Program Change 0xC0) mit Realtime-Byte vor Datenbyte
  const evProg = sb.parseMidiMessageBytes([0xC0, 0xF8, 12, 0x90, 69, 95]);
  assert.equal(evProg.length, 1);
  assert.deepEqual({ ...evProg[0] }, { type: "noteon", midi: 69, velocity: 95, channel: 0 });

  // System Common (0xF2 Song Position) mit Realtime-Byte dazwischen
  const evSysCommon = sb.parseMidiMessageBytes([0xF2, 0xF8, 1, 2, 0x90, 62, 90]);
  assert.equal(evSysCommon.length, 1);
  assert.deepEqual({ ...evSysCommon[0] }, { type: "noteon", midi: 62, velocity: 90, channel: 0 });

  // SysEx mit Realtime-Byte dazwischen sowie SysEx-Abbruch durch Non-Realtime-Statusbyte
  const evSysExRt = sb.parseMidiMessageBytes([0xF0, 0x7E, 0xF8, 0x01, 0xF7, 0x90, 65, 85]);
  assert.equal(evSysExRt.length, 1);
  assert.deepEqual({ ...evSysExRt[0] }, { type: "noteon", midi: 65, velocity: 85, channel: 0 });

  const evSysExAbort = sb.parseMidiMessageBytes([0xF0, 0x7E, 0x90, 67, 88]);
  assert.equal(evSysExAbort.length, 1);
  assert.deepEqual({ ...evSysExAbort[0] }, { type: "noteon", midi: 67, velocity: 88, channel: 0 });
});

runTest("MIDI: Geräteauswahl übersteht geänderte IDs und blockiert nie still", () => {
  const devices = [
    { id: "3Kb9+/Zq7w==", name: "Digital Piano", hasInput: true },
    { id: "x1", name: "Pad Controller", hasInput: true }
  ];
  assert.equal(sb.resolveMidiDeviceSelection("all", "", devices), "all");
  assert.equal(sb.resolveMidiDeviceSelection("x1", "Pad Controller", devices), "x1");
  // Firefox vergibt nach Neustart eine neue ID → per Name wiederfinden
  assert.equal(sb.resolveMidiDeviceSelection("alteID==", "Digital Piano", devices), "3Kb9+/Zq7w==");
  // Unbekannte ID ohne passenden Namen → alle Geräte statt Stille
  assert.equal(sb.resolveMidiDeviceSelection("alteID==", "", devices), "all");
  assert.equal(sb.resolveMidiDeviceSelection("alteID==", "Anderes Gerät", devices), "all");
  assert.equal(sb.resolveMidiDeviceSelection("x1", "Pad Controller", []), "all");
});

runTest("MIDI: Notenlesen verlangt exakte Oktave & erkennt Oktav-Abweichung", () => {
  const target = { midi: 48, pc: 0 }; // C3
  const hit = sb.evaluateMidiNotationMatch(target, 48, { exactOctave: true });
  assert.equal(hit.ok, true);
  assert.equal(hit.status, "correct");

  const octHigh = sb.evaluateMidiNotationMatch(target, 60, { exactOctave: true });
  assert.equal(octHigh.ok, false);
  assert.equal(octHigh.status, "wrong-octave");
  assert.equal(octHigh.octaveDiff, 1);

  const octLow = sb.evaluateMidiNotationMatch(target, 36, { exactOctave: true });
  assert.equal(octLow.ok, false);
  assert.equal(octLow.status, "wrong-octave");
  assert.equal(octLow.octaveDiff, -1);

  const tolerant = sb.evaluateMidiNotationMatch(target, 60, { exactOctave: false });
  assert.equal(tolerant.ok, true);
  assert.equal(tolerant.status, "correct");

  const wrong = sb.evaluateMidiNotationMatch(target, 50, { exactOctave: true });
  assert.equal(wrong.ok, false);
  assert.equal(wrong.status, "wrong");
});

runTest("MIDI: Akkord-, Umkehrungs- & Tonleiter-Auswertung (Phase 2)", () => {
  // Exakter Akkord (C-Dur in 1. Umkehrung: E4-G4-C5)
  const chordTask = { targetMidis: [64, 67, 72], requireBassPc: 4 };
  assert.equal(sb.evaluateMidiChordAttempt(chordTask, [64, 67, 72]).ok, true);
  // Gleiche Töne, aber C im Bass statt E -> wrong-bass
  const badBass = sb.evaluateMidiChordAttempt(chordTask, [60, 64, 67]);
  assert.equal(badBass.ok, false);
  assert.equal(badBass.status, "wrong-bass");
  // Falscher Ton dabei (F# statt G) -> wrong-notes
  assert.equal(sb.evaluateMidiChordAttempt(chordTask, [64, 66, 72]).status, "wrong-notes");
  // Noch unvollständig -> incomplete
  assert.equal(sb.evaluateMidiChordAttempt(chordTask, [64, 67]).status, "incomplete");

  // Tonleiter-Schritte: Schritt 0 verankert Oktave (z. B. C3 = 48), danach aufwärts
  const scaleTask = { rootMidi: 60, rootPc: 0, scaleIntervals: [0, 2, 4, 5, 7, 9, 11, 12] };
  const s0 = sb.evaluateMidiScaleStep(scaleTask, 0, 48, null);
  assert.equal(s0.ok, true);
  assert.equal(s0.nextAnchorMidi, 48);
  const s1 = sb.evaluateMidiScaleStep(scaleTask, 1, 50, s0.nextAnchorMidi);
  assert.equal(s1.ok, true);
  const s1WrongOct = sb.evaluateMidiScaleStep(scaleTask, 1, 62, s0.nextAnchorMidi);
  assert.equal(s1WrongOct.ok, false);
  assert.equal(s1WrongOct.status, "wrong-octave");

  // Intervall spielen: C4 -> E4 (M3)
  const intTask = { rootMidi: 60, targetMidi: 64 };
  assert.equal(sb.evaluateMidiIntervalAttempt(intTask, 64).ok, true);
  assert.equal(sb.evaluateMidiIntervalAttempt(intTask, 76).status, "wrong-octave");
  const m3 = sb.evaluateMidiIntervalAttempt(intTask, 63);
  assert.equal(m3.ok, false);
  assert.equal(m3.playedSemis, 3);
});

runTest("MIDI: Phase-2 Generatoren erzeugen gültige Aufgaben (Intervalle, Akkorde, Tonleitern)", () => {
  sb.renderUI = () => {};
  appState.settings.mode = "midi-interval";
  for (const lvl of [1, 5, 9]) {
    appState.settings.midiIntervalDifficulty = lvl;
    for (const dir of ["up", "down", "mixed"]) {
      appState.settings.midiIntervalDirection = dir;
      sb.generateExercise();
      const ex = appState.currentExercise;
      assert.equal(ex.type, "midi-interval");
      assert.ok(ex.midiTask && Number.isFinite(ex.midiTask.targetMidi));
      if (dir === "up") assert.ok(ex.midiTask.targetMidi >= ex.midiTask.rootMidi);
      if (dir === "down") assert.ok(ex.midiTask.targetMidi <= ex.midiTask.rootMidi);
    }
  }
  appState.settings.mode = "midi-chord";
  for (const lvl of [1, 2, 3, 4]) {
    appState.settings.midiChordDifficulty = lvl;
    sb.generateExercise();
    const ex = appState.currentExercise;
    assert.equal(ex.type, "midi-chord");
    assert.ok(ex.midiTask.targetMidis.length >= (lvl === 4 ? 4 : 3));
    if (lvl === 3) assert.notEqual(ex.midiTask.requireBassPc, null);
  }
  appState.settings.mode = "midi-scale";
  for (const lvl of [1, 2, 3]) {
    appState.settings.midiScaleDifficulty = lvl;
    sb.generateExercise();
    const ex = appState.currentExercise;
    assert.equal(ex.type, "midi-scale");
    assert.ok(ex.midiTask.scaleIntervals.length >= 6);
    assert.equal(ex.midiTask.scaleMidis.length, ex.midiTask.scaleIntervals.length);
  }
});

runTest("MIDI: Bildschirm-Klaviatur deckt jede Aufgabe ab & Tonleiter-Start ist dort exakt", () => {
  sb.renderUI = () => {};
  const isWhite = (m) => [0, 2, 4, 5, 7, 9, 11].includes(((m % 12) + 12) % 12);
  const checkRange = (ex, needed) => {
    const r = sb.getMidiPlayFallbackRange(ex);
    assert.ok(r, "Bereich fehlt");
    needed.forEach(m => assert.ok(m >= r.lo && m <= r.hi, `Ton ${m} außerhalb ${r.lo}–${r.hi}`));
    assert.ok(isWhite(r.firstWhite) && isWhite(r.lastWhite));
    assert.ok(r.firstWhite <= r.lo && r.lastWhite >= r.hi);
    // Bei Intervall & Tonleiter rastet das Fenster sauber auf C oder F ein (12–15 weiße Tasten)
    if (ex.type === "midi-interval" || ex.type === "midi-scale") {
      const startPc = ((r.firstWhite % 12) + 12) % 12;
      assert.ok(startPc === 0 || startPc === 5, `Unerwarteter Fenster-Anker pc=${startPc}`);
    }
    // höchstens gut zwei Oktaven, damit die Tasten auf dem Handy tippbar bleiben
    assert.ok(r.lastWhite - r.firstWhite <= 26, `Bereich zu groß: ${r.lastWhite - r.firstWhite}`);
    return r;
  };
  for (const [mode, key, levels] of [
    ["midi-interval", "midiIntervalDifficulty", [1, 5, 9]],
    ["midi-chord", "midiChordDifficulty", [1, 2, 3, 4]],
    ["midi-scale", "midiScaleDifficulty", [1, 2, 3]]
  ]) {
    appState.settings.mode = mode;
    for (const lvl of levels) {
      appState.settings[key] = lvl;
      for (const dir of ["up", "down"]) {
        appState.settings.midiIntervalDirection = dir;
        for (let i = 0; i < 12; i++) {
          sb.generateExercise();
          const ex = appState.currentExercise;
          const t = ex.midiTask;
          if (mode === "midi-interval") checkRange(ex, [t.rootMidi, t.targetMidi]);
          else if (mode === "midi-chord") {
            const r = checkRange(ex, t.targetMidis);
            // Umkehrungen: eine falsche Lage (Basston eine Oktave höher oder Oberton eine Oktave tiefer) muss greifbar sein
            if (t.inversion > 0) {
              const bassUp = t.targetMidis[0] + 12;
              const topDown = t.targetMidis[t.targetMidis.length - 1] - 12;
              assert.ok(bassUp <= r.hi || topDown >= r.lo, "Keine andere Lage greifbar");
            }
          }
          else checkRange(ex, t.scaleMidis);
        }
      }
    }
  }

  // Hysterese: zwei aufeinanderfolgende Aufgaben im selben C/F-Block halten die Klaviatur stabil
  const ex1 = { type: "midi-interval", choices: ["P8"], midiTask: { rootMidi: 62, targetMidi: 74, directionSign: 1 } }; // D4..D5
  const r1 = sb.getMidiPlayFallbackRange(ex1, null);
  assert.equal(r1.firstWhite, 60); // C4..G5
  assert.equal(r1.lastWhite, 79);
  const ex2 = { type: "midi-interval", choices: ["P8"], midiTask: { rootMidi: 67, targetMidi: 79, directionSign: 1 } }; // G4..G5
  const r2 = sb.getMidiPlayFallbackRange(ex2, { type: "midi-interval", firstWhite: r1.firstWhite, lastWhite: r1.lastWhite });
  assert.equal(r2.firstWhite, r1.firstWhite, "Klaviatur sollte bei passender Folgeaufgabe nicht springen");
  assert.equal(r2.lastWhite, r1.lastWhite);

  // Bildschirm: Tonleiter muss auf dem angezeigten Grundton starten (nicht eine Oktave höher)
  const scaleTask = { rootMidi: 60, rootPc: 0, scaleIntervals: [0, 2, 4, 5, 7, 9, 11, 12] };
  const topStart = sb.evaluateMidiScaleStep(scaleTask, 0, 72, null, { exactRoot: true });
  assert.equal(topStart.ok, false);
  assert.equal(topStart.status, "wrong-octave");
  assert.equal(sb.evaluateMidiScaleStep(scaleTask, 0, 60, null, { exactRoot: true }).ok, true);
  // Ohne exactRoot (MIDI) darf jede Oktave starten
  assert.equal(sb.evaluateMidiScaleStep(scaleTask, 0, 72, null).ok, true);
});

runTest("MIDI: Gerätelisten-Vergleich verhindert statechange-Schleifen", () => {
  const d1 = { id: "a", name: "Casio PX-S", hasInput: true, hasOutput: true };
  const d2 = { id: "b", name: "Roland FP-30X", hasInput: true, hasOutput: false };
  assert.equal(sb.haveMidiDeviceListsChanged([d1, d2], [d2, d1]), false);
  assert.equal(sb.haveMidiDeviceListsChanged([d1], [d1]), false);
  assert.equal(sb.haveMidiDeviceListsChanged([d1], [d1, d2]), true);
  assert.equal(sb.haveMidiDeviceListsChanged([], [d1]), true);
  assert.equal(sb.haveMidiDeviceListsChanged([d1], []), true);
});

runTest("MIDI-Prüfungen: Tonleiter-Durchspiel-Wertung (anteilig) & Prüfungs-Presets", () => {
  const cMajor = { rootMidi: 60, rootPc: 0, scaleIntervals: [0, 2, 4, 5, 7, 9, 11, 12] };

  // 1) Perfekter Durchlauf (auch eine Oktave tiefer am MIDI-Keyboard gestartet)
  const perfect = sb.evaluateMidiScaleExamRun(cMajor, [48, 50, 52, 53, 55, 57, 59, 60]);
  assert.equal(perfect.status, "correct");
  assert.equal(perfect.score, 1);
  assert.equal(perfect.correctCount, 8);
  assert.equal(perfect.wrongSteps.length, 0);

  // 2) Anteiliger Durchlauf: 7 von 8 richtig (Stufe 4 Fis statt F)
  const partial = sb.evaluateMidiScaleExamRun(cMajor, [60, 62, 64, 66, 67, 69, 71, 72]);
  assert.equal(partial.status, "partial");
  assert.equal(partial.correctCount, 7);
  assert.equal(partial.score, 0.88);
  assert.equal(partial.wrongSteps.length, 1);
  assert.equal(partial.wrongSteps[0].stepNumber, 4);
  assert.equal(partial.wrongSteps[0].expectedMidi, 65);
  assert.equal(partial.wrongSteps[0].playedMidi, 66);

  // 3) Falscher Startton fällt sauber auf erwartete Start-Oktave zurück, Rest wird weiter bewertet
  const wrongStart = sb.evaluateMidiScaleExamRun(cMajor, [61, 62, 64, 65, 67, 69, 71, 72]);
  assert.equal(wrongStart.status, "partial");
  assert.equal(wrongStart.correctCount, 7);
  assert.equal(wrongStart.wrongSteps[0].stepNumber, 1);

  // 3b) Falscher Startton in Oktave 3 (88-Tasten-Klavier): Rest zählt in Oktave 3 weiter als richtig
  const wrongStartLow = sb.evaluateMidiScaleExamRun(cMajor, [49, 50, 52, 53, 55, 57, 59, 60]);
  assert.equal(wrongStartLow.correctCount, 7);
  assert.equal(wrongStartLow.anchorMidi, 48);
  assert.equal(wrongStartLow.wrongSteps[0].stepNumber, 1);
  assert.equal(wrongStartLow.wrongSteps[0].expectedMidi, 48);

  // 4) Bildschirm-Klaviatur (exactRoot: true) verlangt die angezeigte Oktave auf Schritt 0
  const wrongOctScreen = sb.evaluateMidiScaleExamRun(cMajor, [72, 62, 64, 65, 67, 69, 71, 72], { exactRoot: true });
  assert.equal(wrongOctScreen.steps[0].ok, false);
  assert.equal(wrongOctScreen.steps[0].wrongOctave, true);
  assert.equal(wrongOctScreen.correctCount, 7);

  // 5) Alle 3 Spiel-Prüfungskategorien enthalten sauber getrennte examGroup:"play"-Presets
  const cats = getLex("EXAM_CATEGORY_LEVELS");
  for (const [catKey, modeName, minCount] of [
    ["interval", "midi-interval", 3],
    ["chords", "midi-chord", 4],
    ["modes", "midi-scale", 3]
  ]) {
    const playPresets = (cats[catKey]?.presets || []).filter(p => p.examGroup === "play");
    assert.ok(playPresets.length >= minCount, `Zu wenige Play-Presets in ${catKey}`);
    playPresets.forEach(p => {
      assert.deepEqual(Array.from(p.modes), [modeName]);
      assert.ok(p.apply && Object.keys(p.apply).length > 0, `apply fehlt in ${p.id}`);
    });
  }
});

runTest("Doppelsystem (Grand Staff): Stufen 1–5 erzeugen gültige ein- und zweihändige Aufgaben & SVGs", () => {
  appState.settings.mode = "notation-grand";
  appState.settings.notationKeyMode = "none";
  for (const lvl of [1, 2, 3, 4, 5]) {
    appState.settings.notationDifficulty = lvl;
    for (let i = 0; i < 10; i++) {
      sb.generateNotationExercise("notation-grand");
      const ex = appState.currentExercise;
      assert.equal(ex.type, "notation-grand");
      assert.equal(ex.level, lvl);
      assert.ok(ex.isGrandStaff);
      const t = ex.targetItem;
      assert.ok(t, `targetItem fehlt auf Stufe ${lvl}`);
      if (lvl <= 2) {
        assert.ok(!t.isGrandMulti, `Stufe ${lvl} sollte Einzelnoten erzeugen`);
        assert.ok(t.clefId === "treble" || t.clefId === "bass");
      } else {
        assert.ok(t.isGrandMulti, `Stufe ${lvl} sollte mehrstimmige Grand-Staff-Aufgaben erzeugen`);
        assert.ok(t.bassTones.length >= 1 && t.trebleTones.length >= 1, `Beide Systeme erwartet auf Stufe ${lvl}`);
        const maxBass = Math.max(...t.bassTones.map(n => n.midi));
        const minTreble = Math.min(...t.trebleTones.map(n => n.midi));
        assert.ok(minTreble > maxBass, `Überkreuzte Hände: Bass ${maxBass} >= Violin ${minTreble}`);
        if (lvl === 3) {
          assert.equal(t.targetMidis.length, 2, "Stufe 3 erwartet Zweiklänge (1+1)");
        } else if (lvl === 4) {
          assert.ok(t.targetMidis.length >= 3 && t.targetMidis.length <= 4, `Stufe 4 erwartet 3–4 Töne, war ${t.targetMidis.length}`);
        }
        // SVG muss beide Systeme zeichnen und foundMidis unterstützen
        const svg = sb.buildNotationGrandStaffSVG(ex.notationQueue, {
          keySignatureId: ex.keySignatureId,
          foundMidis: [t.bassTones[0].midi]
        });
        assert.ok(svg.includes("notation-grand-treble") && svg.includes("notation-grand-bass"));
        assert.ok(svg.includes("notation-chord-found"));
      }
    }
  }
});

// =====================================================
// Profil-Schema, Theme-Speicher & Härtung gegen manipulierte Sicherungen
// =====================================================
runTest("Profil-Schema: Migration 1 → 2 & Theme-Speicher ist nur noch Darstellungs-Cache", () => {
  const ls = sb.localStorage;
  const PROFILE_KEY = getLex("PERSONAL_PROFILE_STORAGE_KEY");
  const THEMES_KEY = getLex("CUSTOM_THEMES_STORAGE_KEY");
  const CURRENT = getLex("PROFILE_SCHEMA_VERSION");
  const legacyTheme = { id: "custom_2", slotIndex: 1, name: "Altes Theme", colors: { bgBase: "#102030", sage: "#33aa66" } };
  ls.setItem(PROFILE_KEY, JSON.stringify({ name: "Alt", customThemes: [null, null, null] }));
  ls.setItem(THEMES_KEY, JSON.stringify([null, legacyTheme, null]));

  // Schema 1: Lücke im Profil wird einmalig aus dem Alt-Speicher gefüllt
  const migrated = sb.loadUserProfile();
  assert.equal(migrated.schemaVersion, CURRENT);
  assert.equal(migrated.name, "Alt");
  assert.equal(migrated.customThemes[1]?.name, "Altes Theme");

  // Speichern: Profil hält die Farben, der Theme-Speicher nur noch, was das <head>-Skript braucht
  sb.saveUserProfile(migrated);
  const storedProfile = JSON.parse(ls.getItem(PROFILE_KEY));
  assert.equal(storedProfile.schemaVersion, CURRENT);
  assert.ok(storedProfile.customThemes[1]?.colors?.bgBase, "Profil soll die Grundfarben enthalten");
  const cache = JSON.parse(ls.getItem(THEMES_KEY));
  assert.ok(cache[1]?.cssVars && cache[1].metaBg, "Cache soll CSS-Variablen & metaBg enthalten");
  assert.equal(cache[1].colors, undefined, "Cache soll keine Grundfarben mehr doppelt speichern");

  // Schema 2: Der Cache wird beim Laden nicht mehr gelesen (gelöschtes Theme kommt nicht zurück)
  ls.setItem(PROFILE_KEY, JSON.stringify({ ...storedProfile, customThemes: [null, null, null] }));
  ls.setItem(THEMES_KEY, JSON.stringify([null, legacyTheme, null]));
  assert.equal(sb.loadUserProfile().customThemes[1], null);

  // Import einer alten Sicherung: wird migriert, aber nie mit Themes dieses Geräts gemischt
  const imported = sb.migrateUserProfileSchema({ name: "Backup" });
  assert.equal(imported.schemaVersion, CURRENT);
  assert.equal(imported.customThemes, undefined);
  ls.removeItem(PROFILE_KEY);
  ls.removeItem(THEMES_KEY);
});

runTest("Härtung: Prüfungs-Snapshots aus Sicherungen werden strukturell bereinigt", () => {
  const melody = {
    type: "melody", activeBpm: 92, melodyStyle: "dictation", melodyPulse: true, beatsPerBar: 4,
    targetSlots: [{ syllable: "Do", noteName: "C4", beatOffset: 0, durationBeats: 1, rhythmKey: "q", velocity: 0.8 }],
    chosenSlots: [{ syllable: "Re", noteName: "D4", beatOffset: 0, durationBeats: 1, rhythmKey: "q", velocity: 0.8 }]
  };
  assert.deepEqual(JSON.parse(JSON.stringify(sb.sanitizeExamAudioSnapshot(melody))), melody, "gültige Snapshots bleiben unverändert");
  const cadence = { type: "cadence", currentKey: "F#", activeTimeSig: "6/8", chosenKey: "ii-V-I", targetKey: "IV-V-I", rootMidi: 66 };
  assert.deepEqual(JSON.parse(JSON.stringify(sb.sanitizeExamAudioSnapshot(cadence))), cadence);

  const evil = JSON.parse('{"type":"notation-symbols","svgKey":"<img src=x onerror=alert(1)>","promptText":"ok","__proto__":{"polluted":1},"bad key":1,"deep":{"a":{"b":{"c":{"d":{"e":1}}}}},"n":1e999}');
  const clean = sb.sanitizeExamAudioSnapshot(evil);
  assert.equal(clean.svgKey, undefined, "Markup in Bezeichner-Feldern fliegt raus");
  assert.equal(clean.promptText, "ok");
  assert.equal(clean["bad key"], undefined);
  assert.equal(({}).polluted, undefined);
  assert.equal(clean.n, undefined, "Unendlich ist kein gültiger Zahlenwert");
  assert.equal(clean.deep.a.b.c, undefined, "Verschachtelung ist begrenzt");
  assert.equal(sb.sanitizeExamAudioSnapshot("x"), null);
  assert.equal(sb.sanitizeExamAudioSnapshot([1, 2]), null);
  assert.equal(sb.sanitizeExamAudioSnapshot({ tapsMs: new Array(5000).fill(1) }).tapsMs.length, 128);

  // Auch ein unbekannter Symbol-Schlüssel wird im SVG nur als Text gezeigt
  const svg = sb.buildNotationSymbolSVG("<b>x</b>", { compact: true });
  assert.ok(!svg.includes("<b>"), "unbekannter svgKey darf kein Markup erzeugen");
});

runTest("Hell/Dunkel folgt standardmäßig dem Gerät, bis der Nutzer selbst wählt", () => {
  const key = "lauschebaer_visual_prefs_v1";
  const profileKey = "lauschebaer_profile_v1";
  const saved = sb.localStorage.getItem(key);
  const savedProfile = sb.localStorage.getItem(profileKey);
  try {
    sb.localStorage.removeItem(key);
    sb.localStorage.removeItem(profileKey);
    assert.equal(sb.loadVisualPrefs().appearance, "system", "Erststart: wie das Gerät");
    sb.localStorage.setItem(profileKey, "{}");
    assert.equal(sb.loadVisualPrefs().appearance, "system", "Profil ohne gespeicherte Wahl: wie das Gerät");
    for (const val of ["light", "dark", "system"]) {
      sb.localStorage.setItem(key, JSON.stringify({ appearance: val }));
      assert.equal(sb.loadVisualPrefs().appearance, val, `gespeichertes „${val}“ bleibt`);
    }
    sb.localStorage.setItem(key, JSON.stringify({ appearance: "bogus" }));
    assert.equal(sb.loadVisualPrefs().appearance, "system");
  } finally {
    if (saved === null) sb.localStorage.removeItem(key); else sb.localStorage.setItem(key, saved);
    if (savedProfile === null) sb.localStorage.removeItem(profileKey); else sb.localStorage.setItem(profileKey, savedProfile);
  }

  // Das <head>-Skript muss denselben Standard nutzen
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  assert.ok(html.includes('prefs.appearance === "system") ? prefs.appearance : "system";'), "<head>-Skript: Standard muss „system“ sein");
});

runTest("Härtung: Eigene Themes setzen nur harmlose CSS-Variablen (JS & <head>-Skript gleich)", () => {
  const templates = getLex("CUSTOM_THEME_TEMPLATES");
  for (const [tplKey, colors] of Object.entries(templates)) {
    const built = sb.buildDerivedCustomThemeVars(colors);
    for (const [prop, val] of Object.entries(built.cssVars)) {
      assert.ok(sb.isSafeCustomThemeCssVar(prop, val), `Vorlage ${tplKey}: ${prop} = ${val} würde verworfen`);
    }
    assert.ok(/^#[0-9a-fA-F]{3,8}$/.test(built.metaBg), `Vorlage ${tplKey}: metaBg ${built.metaBg}`);
  }
  for (const bad of ["url(https://example.com/x.png)", "URL( //x )", "image-set(x)", "red; background: blue", "expression(alert(1))", "var(--x)", "\"quoted\""]) {
    assert.equal(sb.isSafeCustomThemeCssVar("--bg-base", bad), false, `sollte abgelehnt werden: ${bad}`);
  }
  assert.equal(sb.isSafeCustomThemeCssVar("color", "#fff"), false, "nur eigene CSS-Variablen (--…)");

  // Das Inline-Skript in index.html muss dieselben Regeln nutzen
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const pick = (name) => {
    const m = html.match(new RegExp(`var ${name} = (/.+?/[a-z]*);`));
    assert.ok(m, `${name} fehlt im <head>-Skript`);
    return m[1];
  };
  assert.equal(pick("CUSTOM_VAR_NAME_RE"), String(getLex("CUSTOM_THEME_VAR_NAME_RE")));
  assert.equal(pick("CUSTOM_VAR_VALUE_RE"), String(getLex("CUSTOM_THEME_VAR_VALUE_RE")));
  assert.equal(pick("CUSTOM_VAR_BLOCKED_RE"), String(getLex("CUSTOM_THEME_VAR_BLOCKED_RE")));
});

runTest("Prüfungs-Zwischenstand: sessionStorage speichert, validiert und räumt sauber auf", () => {
  const st = getLex("state");
  sb.clearActiveExamSession();
  assert.equal(sb.loadSavedExamSession(), null);

  const preset = sb.getExamPresetById("interval", "interval_l1");
  assert.ok(preset, "Preset interval_l1 muss existieren");

  st.exam = {
    active: true,
    categoryKey: "interval",
    levelId: preset.id,
    levelNumber: preset.levelNumber,
    feedbackMode: "blind",
    maxReplays: 2,
    totalQuestions: 10,
    currentIdx: 2,
    plan: new Array(10).fill("interval-melodic"),
    difficultyPlan: null,
    fixedIntervalPool: null,
    useCustomIntervalRoot: false,
    questions: [
      { qIndex: 1, mode: "interval-melodic", status: "correct", score: 1, chosenKey: "P5", targetKey: "P5", chosenLabel: "Reine Quinte", targetLabel: "Reine Quinte", detailNote: "", audioSnapshot: null },
      { qIndex: 2, mode: "interval-melodic", status: "wrong", score: 0, chosenKey: "P4", targetKey: "P5", chosenLabel: "Reine Quarte", targetLabel: "Reine Quinte", detailNote: "", audioSnapshot: null }
    ],
    currentAnswered: false,
    currentPromptPlayedOnce: false,
    currentReplaysUsed: 0,
    startedWallMs: Date.now() - 45000,
    advanceTimerId: null,
    autoPlayTimerId: null,
    prevSettings: { ...st.settings },
    prevHasManualBpm: false
  };
  sb.saveActiveExamSession();

  const restored = sb.loadSavedExamSession();
  assert.ok(restored, "Gültige laufende Prüfung muss wiederhergestellt werden");
  assert.equal(restored.categoryKey, "interval");
  assert.equal(restored.levelId, preset.id);
  assert.equal(restored.currentIdx, 2);
  assert.equal(restored.questions.length, 2);

  // Manipulierter bzw. abgelaufener Eintrag wird verworfen und gelöscht
  const key = getLex("EXAM_SESSION_STORAGE_KEY");
  sb.sessionStorage.setItem(key, JSON.stringify({ v: 1, categoryKey: "interval", levelId: "does_not_exist", plan: ["interval-melodic"], totalQuestions: 1, savedAt: Date.now() }));
  assert.equal(sb.loadSavedExamSession(), null);
  assert.equal(sb.sessionStorage.getItem(key), null, "Ungültiger Eintrag muss gelöscht werden");

  sb.sessionStorage.setItem(key, JSON.stringify({ v: 1, categoryKey: "interval", levelId: preset.id, plan: ["interval-melodic"], totalQuestions: 1, savedAt: Date.now() - 24 * 60 * 60 * 1000 }));
  assert.equal(sb.loadSavedExamSession(), null, "Abgelaufene Prüfung wird nicht geladen");

  st.exam = null;
  sb.clearActiveExamSession();
});

runTest("Hausaufgaben-Links & Offline-QR-Code: Roundtrip, Sanitization & ISO-Struktur", () => {
  const cases = [
    { mode: "interval-melodic", level: 3, bpm: 85 },
    { mode: "cadence", level: 2, cadencePos: "random", keyMode: "easy", timeSignature: "3/4", bpm: 95 },
    { mode: "melody", level: "sol-do", melodyRange: "sol-do", melodyKeyMode: "random", melodyOctaveMode: "multi", melodyStyle: "rhythmic", melodyPulse: false },
    { mode: "notation-treble", level: 2, notationKeyMode: "G" },
    { mode: "interval-custom", level: 1, intervalCustomRoot: "0", intervalCustomScale: "dorian", intervalCustomScope: "lower", intervalCustomPool: ["m3", "M3", "P5"] },
    { mode: "sing-interval", level: 4, singIntervalDirection: "mixed" },
    { mode: "midi-interval", level: 2, midiIntervalDirection: "down" },
    { mode: "rhythm-tap", level: 3, rhythmTapReadMode: true, rhythmTapClick: false, bpm: 100 },
    { mode: "modes-scale", level: 2, modesRoot: "7", modesRootPad: true }
  ];

  for (const sample of cases) {
    const hash = sb.encodeHomeworkHash(sample);
    assert.ok(hash.startsWith("#hw="), `Hash für ${sample.mode}: ${hash}`);
    const parsed = sb.parseHomeworkHash(hash);
    assert.ok(parsed, `Parser für ${sample.mode}`);
    assert.equal(parsed.mode, sample.mode);
    assert.equal(parsed.level, sample.level);
    if (sample.bpm) assert.equal(parsed.bpm, sample.bpm);
    if (sample.notationKeyMode) assert.equal(parsed.notationKeyMode, sample.notationKeyMode);
    if (sample.intervalCustomPool) assert.deepEqual(Array.from(parsed.intervalCustomPool), sample.intervalCustomPool);
    if (sample.singIntervalDirection) assert.equal(parsed.singIntervalDirection, sample.singIntervalDirection);
    if (sample.midiIntervalDirection) assert.equal(parsed.midiIntervalDirection, sample.midiIntervalDirection);
  }

  // Kurzform #mix=mode:level[:bpm]
  const shortParsed = sb.parseHomeworkHash("#mix=interval-melodic:2:80");
  assert.ok(shortParsed);
  assert.equal(shortParsed.mode, "interval-melodic");
  assert.equal(shortParsed.level, 2);
  assert.equal(shortParsed.bpm, 80);

  // Doppelt encodiertes Fragment (z. B. durch Messenger-Apps)
  const reEncoded = sb.parseHomeworkHash("#hw=m%3Dinterval-melodic%26l%3D2%26bpm%3D85");
  assert.ok(reEncoded);
  assert.equal(reEncoded.mode, "interval-melodic");
  assert.equal(reEncoded.level, 2);
  assert.equal(reEncoded.bpm, 85);

  // Ungültige / bösartige Hashes (inkl. defekter Prozent-Codierung) werden sicher abgelehnt
  assert.equal(sb.parseHomeworkHash("#hw=m=evil-mode&l=1"), null);
  assert.equal(sb.parseHomeworkHash("#hw=" + "a".repeat(600)), null);
  assert.equal(sb.parseHomeworkHash("#other=123"), null);
  assert.equal(sb.parseHomeworkHash("#mix=%E0%A4%A"), null);
  assert.equal(sb.parseHomeworkHash("#mix=cadence%2"), null);

  // End-to-End: Kadenz-Taktart (timeSig) und Stereobild-Stufe (prod-soundstage) im Export/Launch & Mix
  const st = getLex("state");
  const prevSettings = { ...st.settings };
  const prevNotation = st.profile.notation;
  const prevMixes = [...(st.profile.mixes || [])];
  try {
    st.settings.mode = "cadence";
    st.settings.difficulty = 2;
    st.settings.cadencePos = "random";
    st.settings.keyMode = "easy";
    st.settings.timeSig = "3/4";
    const cadPayload = sb.buildHomeworkPayloadFromCurrentExercise();
    assert.equal(cadPayload?.timeSignature, "3/4", "Kadenz-Taktart muss aus state.settings.timeSig übernommen werden");
    const cadParsed = sb.parseHomeworkHash(sb.encodeHomeworkHash(cadPayload));
    assert.equal(cadParsed?.timeSignature, "3/4");
    st.settings.timeSig = "4/4";
    sb.applyHomeworkConfigAndLaunch(cadParsed);
    assert.equal(st.settings.timeSig, "3/4", "Hausaufgaben-Start muss state.settings.timeSig setzen");

    st.settings.mode = "prod-soundstage";
    st.settings.intervalDifficulty = 1;
    st.settings.prodSoundstageDifficulty = 4;
    const ssPayload = sb.buildHomeworkPayloadFromCurrentExercise();
    assert.equal(ssPayload?.level, 4, "Soundstage-Hausaufgabe muss prodSoundstageDifficulty statt intervalDifficulty nutzen");
    const ssMix = sb.captureCurrentExerciseAsMix("Soundstage Test");
    assert.equal(ssMix?.mode, "prod-soundstage");
    assert.equal(ssMix?.level, 4, "captureCurrentExerciseAsMix muss prodSoundstageDifficulty nutzen");

    // Grundton-Notation richtet sich nach profile.notation statt nur nach App-Sprache
    st.settings.language = "de";
    st.profile.notation = "intl";
    assert.equal(sb.getHomeworkPitchClassName("11"), "B", "Internationale Notation zeigt B auch bei deutscher App-Sprache");
    st.profile.notation = "de";
    assert.equal(sb.getHomeworkPitchClassName("11"), "H", "Deutsche Notation zeigt H");
  } finally {
    Object.assign(st.settings, prevSettings);
    st.profile.notation = prevNotation;
    st.profile.mixes = prevMixes;
  }

  // Offline-QR-Code: gültige Matrix, Finder-Ecken, Reed-Solomon-Syndrome = 0 und sauberes SVG
  const url = sb.buildHomeworkShareUrl({ mode: "interval-melodic", level: 2, bpm: 85 });
  assert.ok(url.startsWith("https://jbkstr.github.io/lauscher/#hw="));
  const qr = sb.generateQrMatrix(url);
  assert.ok(qr && qr.version >= 1 && qr.version <= 10, "QR-Version muss in V1–V10 liegen");
  // Alle 3 Finder-Zentren (3,3), (3,size-4), (size-4,3) sind dunkel, umgeben von weißem Ring
  for (const [r, c] of [[3, 3], [3, qr.size - 4], [qr.size - 4, 3]]) {
    assert.equal(qr.modules[r][c], 1);
    assert.equal(qr.modules[r - 2][c], 0);
    assert.equal(qr.modules[r - 3][c], 1);
  }
  // Reed-Solomon-Syndrom-Check auf V1-M
  const cw = sb.qrBuildCodewordsM(sb.qrUtf8Bytes("Hello, world!"), 1);
  let root = 1;
  for (let k = 0; k < 10; k++) {
    let syn = 0;
    for (const b of cw) syn = sb.qrGfMul(syn, root) ^ b;
    assert.equal(syn, 0, `RS-Syndrom an Wurzel ${k} muss 0 sein`);
    root = sb.qrGfMul(root, 2);
  }
  const svg = sb.renderQrCodeSvg(url);
  assert.ok(svg.startsWith("<svg ") && svg.includes('fill="#ffffff"') && svg.includes('fill="#1a1a1a"'));
});

runTest("Querformat-Unterstützung: keine Hochformat-Sperre & 2-Spalten-Layout vorhanden", () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "manifest.webmanifest"), "utf8"));
  assert.equal(manifest.orientation, "any", "manifest.webmanifest muss Querformat erlauben");

  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  assert.ok(!html.includes("portraitLockOverlay"), "Hochformat-Sperre darf nicht mehr im Markup stehen");

  const css = fs.readFileSync(path.join(ROOT, "styles.css"), "utf8");
  assert.ok(!css.includes(".portrait-lock-overlay"), "Hochformat-Sperre darf nicht mehr im CSS stehen");
  assert.ok(css.includes("@media (orientation: landscape) and (min-width: 600px)"), "Landscape-Breakpoint fehlt");
  assert.equal(sb.isExerciseLandscapeSplit(null), false);
});

runTest("Entdecker-Modus & Eltern-PIN: Hash, Sperre, Filter & Hausaufgaben-Freigabe", () => {
  const st = getLex("state");
  assert.equal(sb.isValidExplorerPin("1234"), true);
  assert.equal(sb.isValidExplorerPin("123"), false);
  assert.equal(sb.isValidExplorerPin("12a4"), false);

  const h1 = sb.hashExplorerPin("2580");
  const h2 = sb.hashExplorerPin("1357");
  assert.ok(/^v1:[0-9a-f]{16}$/.test(h1), `Unerwartetes Hash-Format: ${h1}`);
  assert.notEqual(h1, h2);
  assert.ok(!h1.includes("2580"), "PIN darf nie im Klartext im Hash stehen");

  // Metal-Theme ist im Entdecker-Modus gesperrt: aktives Metal wird auf waldlichtung zurückgesetzt
  sb.setThemePreference("metal");
  assert.equal(st.settings.theme, "metal");
  sb.setExplorerMode(true, { toast: false });
  assert.equal(sb.isExplorerModeEnabled(), true);
  assert.equal(sb.document.documentElement.getAttribute("data-explorer-mode"), "1");
  assert.equal(sb.isExplorerPinLockActive(), false);
  assert.equal(sb.isThemeAllowedInExplorer("metal"), false);
  assert.equal(sb.isThemeAllowedInExplorer("waldlichtung"), true);
  assert.equal(st.settings.theme, "waldlichtung", "Aktivieren des Entdecker-Modus muss Metal-Theme abwählen");
  sb.setThemePreference("metal");
  assert.equal(st.settings.theme, "waldlichtung", "Metal-Theme darf im Entdecker-Modus nicht wählbar sein");

  sb.saveExplorerPinHash(h1);
  assert.equal(sb.isExplorerPinLockActive(), true);
  assert.equal(sb.verifyExplorerPin("2580"), true);
  assert.equal(sb.verifyExplorerPin("0000"), false);

  // Import mit explorerMode: false darf aktive PIN-Sperre nicht umgehen und Metal-Theme nicht aktivieren
  sb.applyImportedDisplayPrefs({ explorerMode: false, appearance: "dark", theme: "metal" });
  assert.equal(sb.isExplorerModeEnabled(), true, "Import darf aktiven PIN-geschützten Entdecker-Modus nicht abschalten");
  assert.equal(st.settings.theme, "waldlichtung", "Import darf Metal-Theme im Entdecker-Modus nicht aktivieren");

  // Kategorie- & Mix-Filter: Kadenzen bleiben drin (major-last, minor-last), Studio/Modi raus
  const filteredCad = sb.filterExplorerCategoryItems("cadence", [
    { id: "major-last", meta: "4 Stufen" },
    { id: "major-random", meta: "4 Stufen" },
    { id: "minor-last", meta: "4 Stufen" }
  ]);
  assert.deepEqual(filteredCad.map(x => x.id), ["major-last", "minor-last"]);
  assert.equal(sb.isModeAllowedInExplorerMix("cadence"), true);
  assert.equal(sb.isModeAllowedInExplorerMix("prod-eq-noise"), false);
  assert.equal(sb.isModeAllowedInExplorerMix("modes-scale"), false);
  assert.deepEqual(Array.from(sb.getExplorerAllowedLevelsForMix("cadence", [1, 2, 3, 4])), [1, 2]);
  assert.deepEqual(Array.from(sb.getExplorerAllowedLevelsForMix("melody", ["do-fa", "sol-do", "full"])), ["do-fa", "sol-do"]);

  // Prüfungen im Entdecker-Modus: nur Einsteiger-Stufen <= 2, keine Custom-Prüfung
  const presets = sb.filterExplorerExamPresets("interval", getLex("EXAM_CATEGORY_LEVELS").interval.presets);
  assert.ok(presets.length > 0 && presets.every(p => p.levelNumber <= 2 && !p.isCustomIntervalExam));

  // Hausaufgaben-Links bleiben auch im Entdecker-Modus voll funktionsfähig
  const hw = sb.parseHomeworkHash("#hw=m=modes-scale&l=2");
  assert.ok(hw && hw.mode === "modes-scale" && hw.level === 2);

  // Aufräumen für nachfolgende Tests
  sb.saveExplorerPinHash("");
  sb.setExplorerMode(false, { toast: false });
  assert.equal(st.settings.explorerMode, false);
  assert.equal(sb.document.documentElement.getAttribute("data-explorer-mode"), null);
});

runTest("Profil-Rolle: Entkopplung, Sanitization, i18n & rollenabhängige Teilen-Texte", () => {
  const st = getLex("state");
  const roles = getLex("PROFILE_ROLE_OPTIONS");
  const defRole = getLex("PROFILE_ROLE_DEFAULT");
  assert.equal(defRole, "self");
  assert.deepEqual(Object.keys(roles), ["self", "student", "teacher", "parent", "ensemble"]);

  const defProfile = sb.createDefaultProfile();
  assert.equal(defProfile.role, "self");

  // Sanitization: gültige Rolle bleibt, ungültige oder fehlende fällt auf "self" zurück
  assert.equal(sb.sanitizeUserProfile({ role: "teacher", instruments: ["Gitarre"] }).role, "teacher");
  assert.equal(sb.sanitizeUserProfile({ role: "student" }).role, "student");
  assert.equal(sb.sanitizeUserProfile({ role: "ungueltig" }).role, "self");
  assert.equal(sb.sanitizeUserProfile({}).role, "self");

  // Alle Rollen haben Übersetzungen in allen 10 Sprachen
  const langs = getLex("VALID_LANGUAGES");
  langs.forEach(lang => {
    st.settings.language = lang;
    Object.keys(roles).forEach(rk => {
      const loc = sb.getLocalizedProfileRole(rk);
      assert.ok(loc && typeof loc.label === "string" && loc.label.length > 0, `Rolle ${rk} fehlt in ${lang}`);
      assert.ok(typeof loc.hint === "string" && loc.hint.length > 0, `Rollen-Hint ${rk} fehlt in ${lang}`);
    });
  });
  st.settings.language = "de";

  // Rollenabhängige Texte für Teilen / Hausaufgaben
  const prevRole = st.profile.role;
  st.profile.role = "teacher";
  assert.equal(sb.isTeacherShareRole(), true);
  assert.equal(sb.isHomeworkReceiveRole(), true);
  assert.equal(sb.getHomeworkShareActionLabel(), "Als Hausaufgabe teilen");

  st.profile.role = "student";
  assert.equal(sb.isTeacherShareRole(), false);
  assert.equal(sb.isHomeworkReceiveRole(), true);
  assert.equal(sb.getHomeworkShareActionLabel(), "Übung teilen");

  st.profile.role = "self";
  assert.equal(sb.isTeacherShareRole(), false);
  assert.equal(sb.isHomeworkReceiveRole(), false);
  assert.equal(sb.getHomeworkShareActionLabel(), "Übung teilen");

  st.profile.role = prevRole;
});

runTest("Onboarding-Willkommensmelodie: Klavier-Komposition & Schutz vor stopPlayback()", () => {
  const melody = getLex("ONBOARDING_WELCOME_MELODY");
  const SampledInst = getLex("EarLabSampledInstrument");
  const Engine = getLex("AudioEngine");
  assert.ok(Array.isArray(melody) && melody.length >= 16);

  // Jede Note muss gültig sein, Spielzeit zwischen 3 und 5 Sekunden
  let maxStart = 0;
  melody.forEach(ev => {
    const midi = SampledInst.noteToMidi(ev.note);
    assert.ok(Number.isInteger(midi) && midi >= 36 && midi <= 96, `Ungültige Note: ${ev.note}`);
    assert.ok(ev.t >= 0 && ev.dur > 0 && ev.vel > 0 && ev.vel <= 1);
    if (ev.t > maxStart) maxStart = ev.t;
  });
  assert.ok(maxStart >= 3.0 && maxStart <= 5.0, `Melodie-Länge außerhalb 3–5 s: ${maxStart}`);

  // stopPlayback() darf eine laufende Welcome-Session NICHT vorzeitig abbrechen
  const engine = new Engine();
  let released = false;
  engine.activeWelcomeSession = {
    instrument: { releaseAll() { released = true; } },
    tempGain: null,
    cleanupTimer: null
  };
  engine.stopPlayback();
  assert.equal(released, false, "stopPlayback() darf die Onboarding-Melodie nicht stoppen");
  assert.ok(engine.activeWelcomeSession, "activeWelcomeSession muss bei stopPlayback() erhalten bleiben");

  // Explizites stopOnboardingWelcomeMelody() (z. B. App-Hintergrund) stoppt sie sauber
  engine.stopOnboardingWelcomeMelody();
  assert.equal(released, true, "stopOnboardingWelcomeMelody() muss die Melodie sauber beenden");
  assert.equal(engine.activeWelcomeSession, null);
});

runTest("Intervall-Abstandshilfe: Modus, Entdecker-Auto, Texte & Mini-SVG", () => {
  const st = getLex("state");
  const prevHelp = st.profile.intervalDistanceHelp;
  const prevManual = st.profile.intervalDistanceHelpManual;
  const prevInstruments = Array.isArray(st.profile.instruments) ? [...st.profile.instruments] : ["Klavier"];
  const prevExplorer = st.settings.explorerMode;
  const prevExam = st.exam;

  try {
    // Sanitization & Profil-Defaults
    assert.equal(sb.sanitizeIntervalDistanceHelp("keys"), "keys");
    assert.equal(sb.sanitizeIntervalDistanceHelp("frets"), "frets");
    assert.equal(sb.sanitizeIntervalDistanceHelp("semitones"), "semitones");
    assert.equal(sb.sanitizeIntervalDistanceHelp("invalid"), "off");
    const defProfile = sb.createDefaultProfile();
    assert.equal(defProfile.intervalDistanceHelp, "off");
    assert.equal(defProfile.intervalDistanceHelpManual, false);

    // Normalmodus ohne manuelle Wahl -> off
    st.settings.explorerMode = false;
    st.profile.intervalDistanceHelp = "off";
    st.profile.intervalDistanceHelpManual = false;
    st.profile.instruments = ["Klavier"];
    st.exam = { active: false };
    assert.equal(sb.getEffectiveIntervalDistanceHelp(), "off");

    // Entdecker-Modus aktiviert automatisch Klaviertasten (oder Bünde bei reinem Saiten-Profil)
    st.settings.explorerMode = true;
    assert.equal(sb.getEffectiveIntervalDistanceHelp(), "keys");
    assert.equal(sb.isIntervalPlainLanguageActive(), true);
    st.profile.instruments = ["Gitarre"];
    assert.equal(sb.getEffectiveIntervalDistanceHelp(), "frets");

    // Manuelle Überschreibung gewinnt auch im Entdecker-Modus
    st.profile.intervalDistanceHelp = "semitones";
    st.profile.intervalDistanceHelpManual = true;
    assert.equal(sb.getEffectiveIntervalDistanceHelp(), "semitones");

    // In Prüfungen ist die Abstandshilfe immer aus
    st.exam = { active: true };
    assert.equal(sb.getEffectiveIntervalDistanceHelp(), "off");
    assert.equal(sb.getEffectiveIntervalDistanceHelp({ ignoreExam: true }), "semitones");
    st.exam = { active: false };

    // Kachel-Formatierung & proportionaler Balken
    const upM3 = sb.formatIntervalTileDistance(4, "interval-melodic", "keys", true);
    assert.equal(upM3.headline, "+4");
    assert.equal(upM3.subline, "4 Tasten");
    assert.equal(upM3.isZero, false);

    const downM3 = sb.formatIntervalTileDistance(4, "interval-melodic-down", "frets", false);
    assert.equal(downM3.headline, "−4");
    assert.equal(downM3.subline, "−4 Bünde");

    const unison = sb.formatIntervalTileDistance(0, "interval-melodic", "keys", true);
    assert.equal(unison.headline, "= 0");
    assert.equal(unison.subline, "Gleicher Ton");
    assert.equal(unison.isZero, true);

    assert.equal(sb.getIntervalDistanceBarPercent(0, 12), 0);
    assert.ok(sb.getIntervalDistanceBarPercent(4, 12) < sb.getIntervalDistanceBarPercent(7, 12));
    assert.equal(sb.getIntervalDistanceBarPercent(12, 12), 100);

    // Feedback- & Auflösungs-Texte
    const sampleEx = {
      type: "interval-melodic",
      effectiveRootMidi: 60,
      targetMidi: 64,
      refPreferFlat: false,
      targetPreferFlat: false,
      targetItem: { key: "M3", symbol: "G3", label: "Große Terz", short: "gr. Terz", semitones: 4, rootMidi: 60, directionSign: 1 }
    };
    const revealTxt = sb.formatIntervalRevealDescription(sampleEx, "keys");
    assert.ok(revealTxt.includes("4 Tasten") && revealTxt.includes("C4") && revealTxt.includes("E4"), `Unerwarteter Auflösungstext: ${revealTxt}`);

    const wrongLarge = sb.formatIntervalWrongChoiceFeedback(sampleEx, { key: "P5", short: "Quinte", semitones: 7 }, "keys");
    assert.ok(wrongLarge.includes("kleiner"), `Unerwartetes Fehler-Feedback: ${wrongLarge}`);

    const wrongSmall = sb.formatIntervalWrongChoiceFeedback(sampleEx, { key: "P1", short: "Prime", semitones: 0 }, "keys");
    assert.ok(wrongSmall.includes("größer"), `Unerwartetes Fehler-Feedback (zu klein): ${wrongSmall}`);

    // Mini-Klaviatur & Mini-Griffbrett SVGs
    const kbSvg = sb.buildIntervalMiniKeyboardSVG({
      rootMidi: 60, endMidi: 64, directionSign: 1, variant: "reveal", badgeText: "+4 Tasten"
    });
    assert.ok(kbSvg.includes("<svg") && kbSvg.includes("is-keyboard") && kbSvg.includes("+4 Tasten") && kbSvg.includes("is-root") && kbSvg.includes("is-end"), "Mini-Klaviatur SVG unvollständig");

    const fbSvg = sb.buildIntervalMiniFretboardSVG({
      rootMidi: 60, endMidi: 64, directionSign: 1, variant: "reveal", badgeText: "+4 Bünde"
    });
    assert.ok(fbSvg.includes("<svg") && fbSvg.includes("is-fretboard") && fbSvg.includes("+4 Bünde") && fbSvg.includes("ifb-dot"), "Mini-Griffbrett SVG unvollständig");

    const anchorSvg = sb.buildIntervalMiniKeyboardSVG({
      rootMidi: 67, endMidi: null, directionSign: -1, variant: "anchor", badgeText: "Start: G", isAnchorOnly: true
    });
    assert.ok(anchorSvg.includes("ivis-stem") && !anchorSvg.includes("ivis-arc") && !anchorSvg.includes("is-end"), "Anker-SVG darf keinen Bogen und keinen Zielton anzeigen");
  } finally {
    st.profile.intervalDistanceHelp = prevHelp;
    st.profile.intervalDistanceHelpManual = prevManual;
    st.profile.instruments = prevInstruments;
    st.settings.explorerMode = prevExplorer;
    st.exam = prevExam;
  }
});

runTest("Lernhilfen (Akkorde, Kadenzen, Taktarten & Solfège): Modus-Auflösung, Hinweise & Akkord-SVG", () => {
  const st = appState;
  const prevHints = st.profile.exerciseHints;
  const prevManual = st.profile.exerciseHintsManual;
  const prevExplorer = st.settings.explorerMode;
  const prevExam = st.exam;
  try {
    assert.equal(sb.isExerciseHintsSupportedType("interval-chords"), true);
    assert.equal(sb.isExerciseHintsSupportedType("chord-arp-up"), true);
    assert.equal(sb.isExerciseHintsSupportedType("chord-arp-down"), true);
    assert.equal(sb.isExerciseHintsSupportedType("cadence"), true);
    assert.equal(sb.isExerciseHintsSupportedType("rhythm-meter"), true);
    assert.equal(sb.isExerciseHintsSupportedType("solfege"), true);
    assert.equal(sb.isExerciseHintsSupportedType("interval-melodic"), false);
    assert.equal(sb.isExerciseHintsSupportedType("melody"), false);

    // Normalmodus ohne manuelle Wahl -> aus
    st.settings.explorerMode = false;
    st.profile.exerciseHints = false;
    st.profile.exerciseHintsManual = false;
    st.exam = { active: false };
    assert.equal(sb.isExerciseHintsActive(), false);

    // Entdecker-Modus aktiviert automatisch Lernhilfen
    st.settings.explorerMode = true;
    assert.equal(sb.isExerciseHintsActive(), true);

    // Manuelle Überschreibung gewinnt im Entdecker-Modus
    st.profile.exerciseHints = false;
    st.profile.exerciseHintsManual = true;
    assert.equal(sb.isExerciseHintsActive(), false);

    st.profile.exerciseHints = true;
    assert.equal(sb.isExerciseHintsActive(), true);

    // In Prüfungen sind Lernhilfen immer aus
    st.exam = { active: true };
    assert.equal(sb.isExerciseHintsActive(), false);
    assert.equal(sb.isExerciseHintsActive({ ignoreExam: true }), true);
    st.exam = { active: false };

    // Akkord-Stimmungen, Kadenz-Gefühle, Takt-Pulse
    assert.ok(sb.getChordMoodHint("maj").length > 0);
    assert.ok(sb.getChordMoodHint("min").length > 0);
    assert.ok(sb.getChordMoodHint("7s9").length > 0);
    assert.equal(sb.getChordMoodHint("unknown"), "");

    assert.ok(sb.getCadenceFeelHint("I").length > 0);
    assert.ok(sb.getCadenceFeelHint("V7").length > 0);
    assert.ok(sb.getCadenceFeelHint("N6").length > 0);
    assert.equal(sb.getCadenceFeelHint("unknown"), "");

    const pat34 = sb.getMeterPulsePattern("3/4");
    assert.deepEqual(Array.from(pat34.dots), ["accent", "weak", "weak"]);
    assert.equal(pat34.count, "1 – 2 – 3");
    assert.ok(sb.getMeterPulsePattern("7/8").dots.includes("gap"));
    assert.equal(sb.getMeterPulsePattern("11/8"), null);

    // Einfache Fragestellungen
    assert.ok(sb.getPlainExercisePromptText({ type: "interval-chords" }).includes("Akkord"));
    assert.ok(sb.getPlainExercisePromptText({ type: "cadence", targetIndex: 2 }).includes("3"));
    assert.ok(sb.getPlainExercisePromptText({ type: "rhythm-meter" }).includes("Eins"));
    assert.ok(sb.getPlainExercisePromptText({ type: "solfege" }).includes("Do (1)"));

    // Auflösungs- & Falschwahl-Texte
    const chordEx = {
      type: "interval-chords",
      targetItem: { key: "maj", label: "Dur-Dreiklang", short: "Dur", symbol: "Dur", rootMidi: 60, offsets: [0, 4, 7] }
    };
    assert.ok(sb.formatExerciseHintRevealDescription(chordEx).includes("Hell"));
    assert.ok(sb.formatExerciseHintWrongFeedback(chordEx, { key: "min", short: "Moll" }).includes("Weich"));

    const meterEx = {
      type: "rhythm-meter",
      targetItem: { key: "3/4", label: "Dreivierteltakt", short: "3/4", symbol: "3/4" }
    };
    assert.ok(sb.formatExerciseHintRevealDescription(meterEx).includes("1 – 2 – 3"));
    assert.ok(sb.formatExerciseHintWrongFeedback(meterEx, { key: "4/4", symbol: "4/4" }).includes("1 – 2 – 3 – 4"));

    // Solfège-Stufen-Badges & präziser Richtungshinweis (nah vs. weit)
    assert.equal(sb.getSolfegeDegreeBadgeText(0, "major"), "1");
    assert.equal(sb.getSolfegeDegreeBadgeText(4, "major"), "3");
    assert.equal(sb.getSolfegeDegreeBadgeText(3, "minor"), "♭3");
    assert.equal(sb.getSolfegeDegreeBadgeText(12, "major"), "8");
    const solfEx = { type: "solfege", rootMidi: 60, tonality: "major", targetItem: { midi: 64, syllable: "Mi" } };
    const closeUp = sb.getSolfegeWrongDirectionInfo(62, 64, solfEx);
    assert.equal(closeUp.direction, 1);
    assert.equal(closeUp.isClose, true);
    assert.ok(closeUp.text.includes("höher") && closeUp.text.includes("rechts"));
    const farDown = sb.getSolfegeWrongDirectionInfo(67, 64, solfEx);
    assert.equal(farDown.direction, -1);
    assert.equal(farDown.isClose, false);
    assert.ok(farDown.text.includes("tiefer") && farDown.text.includes("links"));
    assert.equal(sb.getSolfegeWrongDirectionHint(64, 64, solfEx), "");

    // Akkord-Mini-Klaviatur SVG (Reveal + A/B-Mystery)
    const chordSvg = sb.buildChordMiniKeyboardSVG({
      rootMidi: 60, offsets: [0, 4, 7], preferFlat: false, variant: "reveal", badgeText: "Dur • C · E · G"
    });
    assert.ok(chordSvg.includes("is-chord-kb") && chordSvg.includes("is-root") && chordSvg.includes("is-end") && chordSvg.includes("Dur • C · E · G"), "Akkord-SVG unvollständig");

    const mysterySvg = sb.buildChordMiniKeyboardSVG({
      rootMidi: 60, offsets: [0, 4, 7], preferFlat: false, variant: "mystery", badgeText: "Gesucht (?)", isCompareMystery: true
    });
    assert.ok(mysterySvg.includes("is-chord-kb") && mysterySvg.includes("is-root") && !mysterySvg.includes("is-end"), "A/B-Mystery-Akkord-SVG darf keine Zieltöne verraten");
  } finally {
    st.profile.exerciseHints = prevHints;
    st.profile.exerciseHintsManual = prevManual;
    st.settings.explorerMode = prevExplorer;
    st.exam = prevExam;
  }
});

runTest("Soundstage-Feinschliff: Bühne, Tutorial-Gruppe, Auto-Weiter & Kachelbreite im Fit-Layout", () => {
  const st = appState;
  const prevEx = st.currentExercise;
  const prevView = st.currentView;
  const prevExam = st.exam;
  const prevLoop = st.settings.loop;
  const prevAutoNext = st.settings.autoNextAfterCorrect;
  const prevDiff = st.settings.prodSoundstageDifficulty;
  const prevGetById = sb.document.getElementById;
  const stubs = {
    centralStageCard: createStubElement(),
    stageSubtext: createStubElement(),
    stageMainText: createStubElement(),
    stageFunctionText: createStubElement(),
    stageBurstLayer: createStubElement(),
    stageSoundstageVisual: createStubElement(),
    feedbackContainer: createStubElement(),
    soundstageControlWrap: createStubElement()
  };
  sb.document.getElementById = (id) => stubs[id] || prevGetById.call(sb.document, id);
  try {
    st.settings.prodSoundstageDifficulty = 1;
    sb.generateProdSoundstageExercise();
    const ex = st.currentExercise;
    st.currentView = "exercise";
    st.exam = { active: false };

    // 1) setCentralStageMode behält is-soundstage bei jedem Statuswechsel
    const stageEl = stubs.centralStageCard;
    sb.setCentralStageMode("stage-target");
    assert.ok(stageEl.className.includes("is-soundstage"), "setCentralStageMode muss is-soundstage behalten");
    sb.setCentralStageMode("stage-playing");
    assert.ok(stageEl.className.includes("is-soundstage"), "stage-playing muss is-soundstage behalten");

    // 2) resetCentralStage & showAwaitingAnswerStage schreiben niemals 'Bereit' oder 'Wo sitzt:'
    const expectedInst = sb.getSoundstageInstrumentLabel(ex.targetInstrumentId);
    sb.resetCentralStage();
    assert.equal(stubs.stageMainText.textContent, expectedInst);
    assert.notEqual(stubs.stageMainText.textContent, "Bereit");
    sb.showAwaitingAnswerStage(ex);
    assert.equal(stubs.stageMainText.textContent, expectedInst);
    assert.ok(stageEl.className.includes("is-soundstage"));

    // 3) Dedizierte Tutorial-Gruppe 'soundstage' für alle 4 Stufen
    assert.equal(sb.getTutorialGroupId(ex), "soundstage");
    for (const lvl of [1, 2, 3, 4]) {
      st.settings.prodSoundstageDifficulty = lvl;
      sb.generateProdSoundstageExercise();
      const lvlEx = st.currentExercise;
      const meta = sb.getTutorialMeta("soundstage", lvlEx);
      assert.ok(meta.title.includes("Stereobild") && meta.intro.length > 20 && meta.listen.length > 15);
      const lbl = sb.getTutorialTargetDisplayLabel(lvlEx, "soundstage");
      assert.ok(lbl && lbl.length > 0 && meta.answerPrompt(lbl).length > 15);
    }
    st.currentExercise = ex;

    // 4) finalizeSoundstageCorrect stoppt erst Playback und registriert danach Auto-Weiter-Timer
    const engine = getLex("audioEngine");
    let stopCalls = 0;
    let scheduledFn = null;
    let scheduledDelay = 0;
    const prevStop = engine.stopPlayback.bind(engine);
    const prevReg = engine.registerTimer.bind(engine);
    const prevGen = sb.generateExercise;
    const prevPlay = sb.playSequence;
    let advancedGen = 0;
    let advancedPlay = 0;
    try {
      engine.stopPlayback = () => { stopCalls += 1; engine.playbackId += 1; };
      engine.registerTimer = (fn, ms) => { scheduledFn = fn; scheduledDelay = ms; };
      sb.generateExercise = () => { advancedGen += 1; };
      sb.playSequence = () => { advancedPlay += 1; };
      st.settings.loop = true;
      st.settings.autoNextAfterCorrect = false;
      sb.finalizeSoundstageCorrect(ex);
      assert.equal(stopCalls, 1, "finalizeSoundstageCorrect muss aktives Playback vor dem Timer stoppen");
      assert.ok(typeof scheduledFn === "function" && scheduledDelay >= 1000, "Auto-Weiter-Timer muss registriert werden");
      scheduledFn();
      assert.equal(advancedGen, 1, "Auto-Weiter muss nächste Aufgabe generieren");
      assert.equal(advancedPlay, 1, "Auto-Weiter mit Loop muss nächste Aufgabe direkt abspielen");
    } finally {
      engine.stopPlayback = prevStop;
      engine.registerTimer = prevReg;
      sb.generateExercise = prevGen;
      sb.playSequence = prevPlay;
    }

    // 5) CSS-Guard: .fit-1..fit-4 halten .degree-btn.ss-zone-btn auf voller Kachelbreite (keine Pillen)
    const css = fs.readFileSync(path.join(ROOT, "styles.css"), "utf8");
    assert.ok(css.includes("#viewExercise.fit-1 .degree-btn.ss-zone-btn") && css.includes("width: 100%"));
  } finally {
    st.currentExercise = prevEx;
    st.currentView = prevView;
    st.exam = prevExam;
    st.settings.loop = prevLoop;
    st.settings.autoNextAfterCorrect = prevAutoNext;
    st.settings.prodSoundstageDifficulty = prevDiff;
    sb.document.getElementById = prevGetById;
  }
});

runTest("Bordun-Generator: Frequenzen (A4=440/442) & reine Quinte (3:2)", () => {
  assert.equal(typeof sb.computeDroneFrequencyHz, "function");
  assert.equal(typeof sb.getDroneVoicingReadout, "function");
  // A4 = 440 Hz, A4 = 442 Hz
  assert.ok(Math.abs(sb.computeDroneFrequencyHz(9, 4, 440) - 440) < 0.001);
  assert.ok(Math.abs(sb.computeDroneFrequencyHz(9, 4, 442) - 442) < 0.001);
  // C3 @ 440 Hz ≈ 130.8128 Hz
  const c3 = sb.computeDroneFrequencyHz(0, 3, 440);
  assert.ok(Math.abs(c3 - 130.8128) < 0.01);
  // Voicing "full" liefert Grundton, reine Quinte (3:2) & Oktave (2:1)
  const full = sb.getDroneVoicingReadout(0, 3, "full", 440);
  assert.equal(full.items.length, 3);
  assert.ok(Math.abs(full.items[1].hz - c3 * 1.5) < 0.001, "Quinte muss reine 3:2-Quinte sein");
  assert.ok(Math.abs(full.items[2].hz - c3 * 2.0) < 0.001, "Oktave muss 2:1 sein");
});

runTest("Transponierende Instrumente: Konzert <-> Notiert für alle 9 Instrumente", () => {
  const insts = vm.runInContext("TRANSPOSE_INSTRUMENTS", sb);
  assert.ok(Array.isArray(insts) && insts.length === 9);
  const byId = id => sb.getTransposeInstrumentById(id);

  // Konzert C (pc 0) -> notiert:
  assert.equal(sb.concertToWrittenPc(0, byId("bb-trumpet")), 2, "B-Trompete: C klingt -> D notiert");
  assert.equal(sb.concertToWrittenPc(0, byId("bb-tenor-sax")), 2, "B-Tenorsax: C klingt -> D notiert");
  assert.equal(sb.concertToWrittenPc(0, byId("eb-alto-sax")), 9, "Es-Altsax: C klingt -> A notiert");
  assert.equal(sb.concertToWrittenPc(0, byId("f-horn")), 7, "F-Horn: C klingt -> G notiert");
  assert.equal(sb.concertToWrittenPc(0, byId("a-clarinet")), 3, "A-Klarinette: C klingt -> Eb notiert");
  assert.equal(sb.concertToWrittenPc(0, byId("g-alto-flute")), 5, "G-Altflöte: C klingt -> F notiert");

  // Umgekehrt: notiertes C (pc 0) klingt wie Stimmung des Instruments
  assert.equal(sb.writtenToConcertPc(0, byId("bb-trumpet")), 10, "B-Trompete: notiertes C -> klingt Bb");
  assert.equal(sb.writtenToConcertPc(0, byId("eb-alto-sax")), 3, "Es-Altsax: notiertes C -> klingt Eb");
  assert.equal(sb.writtenToConcertPc(0, byId("f-horn")), 5, "F-Horn: notiertes C -> klingt F");
  assert.equal(sb.writtenToConcertPc(0, byId("a-clarinet")), 9, "A-Klarinette: notiertes C -> klingt A");
  assert.equal(sb.writtenToConcertPc(0, byId("g-alto-flute")), 7, "G-Altflöte: notiertes C -> klingt G");

  // Vollständige Hin-und-Zurück-Inversion über alle 9 Instrumente und alle 12 Tonarten
  for (const inst of insts) {
    for (let pc = 0; pc < 12; pc++) {
      const w = sb.concertToWrittenPc(pc, inst);
      assert.equal(sb.writtenToConcertPc(w, inst), pc);
    }
  }
  for (let pc = 0; pc < 12; pc++) {
    const lbl = sb.formatTransposePcLabel(pc);
    assert.ok(typeof lbl === "string" && lbl.length > 0, `Pitch-Label für pc ${pc} darf nicht leer sein`);
  }
});

runTest("Klaviatur-Nachschlagewerk: Akkord-Umkehrungen, 9er-Voicings, Skalen & Rückwärtssuche", () => {
  assert.equal(typeof sb.computePianoChordVoicing, "function");
  assert.equal(typeof sb.computePianoScaleNotes, "function");
  assert.equal(typeof sb.identifyPianoChordsFromMidis, "function");

  // C-Dur Grundstellung, 1. und 2. Umkehrung
  const c0 = sb.computePianoChordVoicing(0, "maj", 0);
  assert.deepEqual(Array.from(c0.midis), [48, 52, 55]);
  assert.equal(c0.slashSymbol, "C");

  const c1 = sb.computePianoChordVoicing(0, "maj", 1);
  assert.deepEqual(Array.from(c1.midis), [52, 55, 60]);
  assert.equal(c1.slashSymbol, "C/E");

  const c2 = sb.computePianoChordVoicing(0, "maj", 2);
  assert.deepEqual(Array.from(c2.midis), [55, 60, 64]);
  assert.equal(c2.slashSymbol, "C/G");

  // 9er-Akkord (C9) nutzt echte None (+14) statt Sekund-Cluster (+2) und passt in [48..76]
  const c9 = sb.computePianoChordVoicing(0, "9", 0);
  assert.deepEqual(Array.from(c9.midis), [48, 52, 55, 58, 62]);
  // Selbst höchster Grundton (B=11) mit 9er-Akkord in allen Umkehrungen bleibt im Tastaturbereich
  const qualities = vm.runInContext("FB_CHORD_QUALITIES", sb);
  for (const q of qualities) {
    for (let rootPc = 0; rootPc < 12; rootPc++) {
      for (let inv = 0; inv <= 3; inv++) {
        const v = sb.computePianoChordVoicing(rootPc, q.id, inv);
        assert.ok(v.midis[0] >= 48 && v.midis[v.midis.length - 1] <= 76,
          `Voicing ${q.id} root=${rootPc} inv=${inv} außerhalb [48..76]: ${v.midis}`);
      }
    }
  }

  // Skala D Dorisch: 8 Töne im Run, Charakterton B (pc 11, offset 9) markiert
  const dDor = sb.computePianoScaleNotes(2, "dorian");
  assert.equal(dDor.runMidis.length, 8);
  assert.equal(dDor.pcMap.get(11)?.isChar, true);

  // Rückwärtssuche: E3-G3-C4 -> C/E (1. Umkehrung)
  const revC1 = sb.identifyPianoChordsFromMidis([52, 55, 60]);
  assert.ok(revC1.length > 0 && revC1[0].slashSymbol === "C/E" && revC1[0].inversionIdx === 1);

  // Rückwärtssuche: A3-C4-E4-G4 -> Am7 (Grundstellung)
  const revAm7 = sb.identifyPianoChordsFromMidis([57, 60, 64, 67]);
  assert.ok(revAm7.length > 0 && revAm7[0].symbol === "Am7" && revAm7[0].isRootInBass);
});

runTest("Konto: Profil-Bearbeiten startet nur für neue Nutzer ohne Namen offen", () => {
  assert.equal(typeof sb.shouldAutoOpenProfileEdit, "function");
  assert.equal(sb.shouldAutoOpenProfileEdit({ name: "", hasPracticed: false }), true);
  assert.equal(sb.shouldAutoOpenProfileEdit({ name: "   ", hasPracticed: false }), true);
  assert.equal(sb.shouldAutoOpenProfileEdit({ name: "Lena", hasPracticed: false }), false);
  assert.equal(sb.shouldAutoOpenProfileEdit({ name: "", hasPracticed: true }), false);
  assert.equal(sb.shouldAutoOpenProfileEdit({ name: "Lena", hasPracticed: true }), false);
  assert.equal(sb.shouldAutoOpenProfileEdit(null), false);
});

runTest("Wochenziel: Sanitizing und Wochenzählung nach Wochenstart (Mo / So / Sa)", () => {
  assert.equal(typeof sb.sanitizeWeeklyGoalDays, "function");
  assert.equal(typeof sb.getCurrentWeekPracticeStats, "function");

  // Sanitizing: 0 (Aus) und 2..7 erlaubt; alles andere -> 0
  assert.equal(sb.sanitizeWeeklyGoalDays(0), 0);
  assert.equal(sb.sanitizeWeeklyGoalDays(2), 2);
  assert.equal(sb.sanitizeWeeklyGoalDays(3), 3);
  assert.equal(sb.sanitizeWeeklyGoalDays(5), 5);
  assert.equal(sb.sanitizeWeeklyGoalDays(7), 7);
  assert.equal(sb.sanitizeWeeklyGoalDays(1), 0);
  assert.equal(sb.sanitizeWeeklyGoalDays(8), 0);
  assert.equal(sb.sanitizeWeeklyGoalDays(-3), 0);
  assert.equal(sb.sanitizeWeeklyGoalDays(3.5), 0);
  assert.equal(sb.sanitizeWeeklyGoalDays("invalid"), 0);
  assert.equal(sb.sanitizeWeeklyGoalDays(undefined), 0);

  // Profil-Sanitizing übernimmt weeklyGoalDays sauber
  const clean = sb.sanitizeUserProfile({ weeklyGoalDays: 4 });
  assert.equal(clean.weeklyGoalDays, 4);
  const bad = sb.sanitizeUserProfile({ weeklyGoalDays: 1 });
  assert.equal(bad.weeklyGoalDays, 0);

  // Referenztag: Sonntag, 2026-12-06
  // Tage in Liste: Sa 2026-12-05, So 2026-12-06, Mo 2026-11-30 (Beginn Mo-Woche), So 2026-11-29 (Vorwoche für Mo, Beginn So-Woche)
  const refSun = new Date(2026, 11, 6, 12, 0, 0);
  const practiceDays = ["2026-11-29", "2026-11-30", "2026-12-05", "2026-12-06"];

  // Wochenstart Montag (1): Woche 2026-11-30 .. 2026-12-06 -> 3 Tage (30.11., 5.12., 6.12.)
  const monWeek = sb.getCurrentWeekPracticeStats(refSun, practiceDays, 1);
  assert.equal(monWeek.days[0].key, "2026-11-30");
  assert.equal(monWeek.days[6].key, "2026-12-06");
  assert.equal(monWeek.practicedCount, 3);

  // Wochenstart Sonntag (0): Woche 2026-12-06 .. 2026-12-12 -> 1 Tag (nur 6.12.)
  const sunWeek = sb.getCurrentWeekPracticeStats(refSun, practiceDays, 0);
  assert.equal(sunWeek.days[0].key, "2026-12-06");
  assert.equal(sunWeek.days[6].key, "2026-12-12");
  assert.equal(sunWeek.practicedCount, 1);

  // Wochenstart Samstag (6): Woche 2026-12-05 .. 2026-12-11 -> 2 Tage (5.12. & 6.12.)
  const satWeek = sb.getCurrentWeekPracticeStats(refSun, practiceDays, 6);
  assert.equal(satWeek.days[0].key, "2026-12-05");
  assert.equal(satWeek.days[6].key, "2026-12-11");
  assert.equal(satWeek.practicedCount, 2);
});

runTest("Lokale Erinnerungen: Sanitizing, Capacitor-Wochentage und Benachrichtigungs-Plan", () => {
  assert.equal(typeof sb.sanitizeReminderPrefs, "function");
  assert.equal(typeof sb.jsWeekdayToCapacitorWeekday, "function");
  assert.equal(typeof sb.buildLocalReminderNotifications, "function");

  // Default & Sanitizing
  const def = sb.sanitizeReminderPrefs(null);
  assert.equal(def.enabled, false);
  assert.deepEqual([...def.days], [1, 3, 5]);
  assert.equal(def.time, "18:30");

  const cleaned = sb.sanitizeReminderPrefs({ enabled: 1, days: [5, 0, 5, 9, -1, 2], time: "07:45" });
  assert.equal(cleaned.enabled, true);
  assert.deepEqual([...cleaned.days], [0, 2, 5]);
  assert.equal(cleaned.time, "07:45");

  const badTime = sb.sanitizeReminderPrefs({ enabled: true, days: [1], time: "25:99" });
  assert.equal(badTime.time, "18:30");

  // JS (0=So..6=Sa) -> Capacitor (1=So..7=Sa)
  assert.equal(sb.jsWeekdayToCapacitorWeekday(0), 1);
  assert.equal(sb.jsWeekdayToCapacitorWeekday(1), 2);
  assert.equal(sb.jsWeekdayToCapacitorWeekday(6), 7);
  assert.equal(sb.jsWeekdayToCapacitorWeekday(7), null);

  // Payload-Bau mit konkreten Terminen (IDs ab 7101, schedule.at)
  const fixedNow = new Date(2026, 11, 7, 15, 0, 0, 0); // Montag, 07.12.2026, 15:00 lokal
  const list = sb.buildLocalReminderNotifications(
    { enabled: true, days: [0, 3, 6], time: "19:15" },
    "Test-Text",
    { nowDate: fixedNow }
  );
  assert.ok(list.length >= 6 && list.length <= 21);
  assert.deepEqual([...list.slice(0, 3).map(n => n.id)], [7101, 7102, 7103]);
  assert.deepEqual([...list.slice(0, 3).map(n => n.schedule.at.getDay())], [3, 6, 0]);
  assert.equal(list[0].schedule.at.getHours(), 19);
  assert.equal(list[0].schedule.at.getMinutes(), 15);
  assert.equal(list[0].schedule.allowWhileIdle, true);
  assert.equal(list[0].body, "Test-Text");

  // Deaktiviert -> leere Liste
  assert.equal(sb.buildLocalReminderNotifications({ enabled: false, days: [1, 3], time: "18:30" }, "Test").length, 0);

  // In-App-Zeitauswahl: Stepper mit Überlauf & 5-Minuten-Raster
  assert.equal(typeof sb.stepReminderTime, "function");
  assert.equal(sb.stepReminderTime("18:30", "hour", 1), "19:30");
  assert.equal(sb.stepReminderTime("23:30", "hour", 1), "00:30");
  assert.equal(sb.stepReminderTime("00:15", "hour", -1), "23:15");
  assert.equal(sb.stepReminderTime("18:30", "minute", 5), "18:35");
  assert.equal(sb.stepReminderTime("18:55", "minute", 5), "18:00");
  assert.equal(sb.stepReminderTime("18:00", "minute", -5), "18:55");
  assert.equal(sb.stepReminderTime("18:32", "minute", 5), "18:35");
  assert.equal(sb.stepReminderTime("18:32", "minute", -5), "18:30");

  // Abwechslungsreiche & standabhängige Benachrichtigungen (jeder geplante Tag ein eigener Text)
  assert.equal(typeof sb.buildLocalReminderMessageCandidates, "function");
  const cands = sb.buildLocalReminderMessageCandidates({
    topicLabel: "Intervalle",
    trickyPair: "kl. Sexte ↔ gr. Sexte",
    hasWeeklyGoal: true,
    rotationOffset: 0
  });
  assert.ok(cands.length >= 9);
  assert.ok(cands.some(t => t.includes("Intervalle")));
  assert.ok(cands.some(t => t.includes("kl. Sexte ↔ gr. Sexte")));
  const multiDay = sb.buildLocalReminderNotifications(
    { enabled: true, days: [1, 3, 5, 6], time: "18:30" },
    cands,
    { nowDate: fixedNow }
  );
  assert.equal(new Set(multiDay.slice(0, 4).map(n => n.body)).size, 4, "Die nächsten 4 Termine sollen unterschiedliche Texte erhalten");

  // Kopplung an Übungs-Tracking: heute geübt -> heute überspringen, morgen „gestern fleißig geübt“, danach Fortschritt & Pause
  const prevProfile = appState.profile;
  try {
    appState.profile = sb.createDefaultProfile();
    appState.profile.name = "Mira";
    appState.profile.hasPracticed = true;
    appState.profile.weeklyGoalDays = 4;
    appState.profile.practice = { mode: "interval-melodic" };
    appState.profile.achievements.stats.solvedCount = 132;
    appState.profile.achievements.stats.dailyRoundsCompleted = 5;
    appState.profile.achievements.stats.practiceDays = ["2026-12-06", "2026-12-07"];
    appState.profile.achievements.stats.practiceDayCounts = { "2026-12-06": 8, "2026-12-07": 14 };
    appState.profile.achievements.stats.practiceDayLog = {
      "2026-12-07": { modes: { "interval-melodic": [14, 12] }, dailyRound: true }
    };
    appState.profile.levelStats = {
      "interval-melodic:1": [24, 0xfffff, sb.getLevelStatsDay(fixedNow.getTime()), 3, 1, 0, sb.getLevelStatsDay(fixedNow.getTime()) + 14, 0],
      "chord-arp-up:1": [22, 0xfffff, sb.getLevelStatsDay(fixedNow.getTime()), 2, 1, 0, sb.getLevelStatsDay(fixedNow.getTime()) + 14, 0]
    };

    const ctx = sb.getCurrentReminderContext(fixedNow);
    assert.equal(ctx.practicedToday, true);
    assert.equal(ctx.lastPracticeDay, "2026-12-07");
    assert.equal(ctx.lastPracticeWasIntense, true);
    assert.equal(ctx.recentDayStreak, 2);
    assert.equal(ctx.masteredLevelsCount, 2);
    assert.equal(ctx.weekDone, 1, "Montag 07.12.2026 ist Tag 1 der neuen Kalenderwoche (DE: Wochenstart Montag)");

    const planned = sb.buildLocalReminderNotifications(
      { enabled: true, days: [1, 2, 4, 6], time: "18:30" },
      ctx,
      { nowDate: fixedNow }
    );
    assert.ok(planned.length >= 8);
    // Montag 18:30 (heute) wurde übersprungen -> erster Termin ist Dienstag 08.12.2026
    assert.equal(planned[0].schedule.at.getDate(), 8, "Wenn heute schon geübt wurde, muss der heutige Termin übersprungen werden");
    assert.ok(
      /gestern|Tage am Stück|Übungstage in Folge/i.test(planned[0].body),
      `Morgen-Nachricht nach fleißigem Üben muss an gestern/Serie anknüpfen, war: ${planned[0].body}`
    );
    // Donnerstag (3 Tage später) darf NICHT fälschlich „gestern“ sagen
    assert.equal(/gestern/i.test(planned[1].body), false, `3 Tage später darf kein „gestern“ stehen, war: ${planned[1].body}`);
    // Hin und wieder Fortschrittshinweis (Wochenziel, sichere Stufen, gelöste Aufgaben, Tagesrunden)
    assert.ok(
      planned.some(n => /Wochenziel|Stufen sicher|Mehr als 100|Tagesrunden/i.test(n.body)),
      "Geplante Erinnerungen müssen hin und wieder auf den eigenen Fortschritt hinweisen"
    );
    // Keine zwei identischen Nachrichten direkt hintereinander
    for (let i = 1; i < planned.length; i++) {
      assert.notEqual(planned[i].body, planned[i - 1].body, `Keine direkten Wiederholungen an Slot ${i}`);
    }
    // Name wird gelegentlich, aber nicht bei jeder einzelnen Nachricht eingebaut
    const namedCount = planned.filter(n => n.body.includes("Mira")).length;
    assert.ok(namedCount > 0 && namedCount < planned.length, `Name soll gelegentlich vorkommen (${namedCount}/${planned.length})`);

    // Wochenziel bereits erreicht -> feiert statt „noch ein Baustein“ in derselben Woche
    const reachedMsgs = sb.buildReminderProgressMessages(
      { hintsOn: true, weeklyGoal: 3, weekDone: 3 },
      { sameCalendarWeek: true }
    );
    assert.ok(reachedMsgs.some(m => /schon geschafft/i.test(m)));

    // Fortschrittshinweise aus -> keine Stufen-/Wochenziel-/Knifflig-Hinweise
    appState.profile.showProgressHints = false;
    const noHintCtx = sb.getCurrentReminderContext(fixedNow);
    assert.equal(noHintCtx.weeklyGoal, 0);
    assert.equal(noHintCtx.masteredLevelsCount, 0);
    assert.equal(noHintCtx.trickyPair, "");

    // Noch nie geübt -> einladende Erststart-Nachricht
    appState.profile = sb.createDefaultProfile();
    const freshCtx = sb.getCurrentReminderContext(fixedNow);
    const freshPlanned = sb.buildLocalReminderNotifications(
      { enabled: true, days: [1, 3, 5], time: "18:30" },
      freshCtx,
      { nowDate: fixedNow }
    );
    assert.equal(freshPlanned[0].schedule.at.getDate(), 7, "Ohne heutige Übung bleibt der heutige Termin aktiv");
    assert.ok(/erste|ersten|Waschbär-Ohren/i.test(freshPlanned[0].body), `Erststart-Text erwartet, war: ${freshPlanned[0].body}`);

    // Längere Pause (8 Tage) -> druckfreies, warmes Wiederhören
    const pauseMsgs = sb.buildReminderRecencyMessages({ hasPracticed: true, topicLabel: "Akkorde" }, 8);
    assert.ok(pauseMsgs.some(m => /Waschbär-Ohren|längeren Pause|Kein Punktestand/i.test(m)));
    assert.equal(pauseMsgs.some(m => /gestern/i.test(m)), false);
  } finally {
    appState.profile = prevProfile;
  }

  // Onboarding: Erinnerungs-Schritt nur sichtbar, wenn LocalNotifications-Plugin vorhanden ist
  assert.equal(typeof sb.getActiveWelcomeWizardSteps, "function");
  const webSteps = [...sb.getActiveWelcomeWizardSteps()];
  assert.equal(webSteps.includes("welcomeStepReminder"), false);
  const origGetPlugin = sb.getLocalNotificationsPlugin;
  try {
    sb.getLocalNotificationsPlugin = () => ({ schedule() {} });
    const appSteps = [...sb.getActiveWelcomeWizardSteps()];
    assert.equal(appSteps.includes("welcomeStepReminder"), true);
    assert.equal(appSteps[appSteps.length - 1], "welcomeStepGreet");
  } finally {
    sb.getLocalNotificationsPlugin = origGetPlugin;
  }
});

// =====================================================
runTest("Profil-Sicherung: Rundlauf identisch, kaputte Dateien & voller Speicher ändern nichts", () => {
  appState.exam = null;
  const profileBackup = appState.profile;
  const settingsBackup = { ...appState.settings };
  const remindersBackup = sb.getReminderPrefs();
  const ls = sb.localStorage;
  const PROFILE_KEY = "lauschebaer_profile_v1";
  try {
    appState.profile = sb.createDefaultProfile();
    appState.profile.name = "Mira";
    sb.setPianoTonePreference("warm");
    sb.setPianoCharacterPreference("concert");
    sb.setInstrumentReverbPreference("piano", 0.34);
    sb.setPianoTonePreference("focus");
    sb.setPianoTonePreference("warm");
    assert.equal(appState.profile.pianoSound.reverb, 0.34);
    appState.profile.examHistory = sb.sanitizeExamHistoryArray([
      { categoryKey: "interval", percent: 90, earnedScore: 9, totalQuestions: 10, completedAt: Date.now() - 86400000 }
    ]);
    appState.profile.reviewWeights = { "interval-melodic": { M6: [3, sb.getReviewWeightDay()] } };
    // wie in der App: Meilensteine aus dem Prüfungsverlauf sind schon angerechnet
    sb.syncRetroactiveAchievements({ save: false });
    sb.saveUserProfile(appState.profile);
    sb.saveReminderPrefs({ enabled: true, days: [2, 4, 6], time: "20:15" });

    // Rundlauf: Sichern → Konto & Erinnerungen zurücksetzen → Laden → erneut sichern ergibt dieselbe Datei
    const first = sb.exportUserProfileJSON();
    const firstParsed = JSON.parse(first);
    assert.deepEqual(firstParsed.reminders, { enabled: true, days: [2, 4, 6], time: "20:15" }, "Export enthält Erinnerungs-Einstellungen");
    sb.resetUserProfile();
    sb.resetLocalRemindersForAppReset();
    assert.equal(appState.profile.name, "");
    assert.equal(appState.profile.pianoSound.tone, "focus");
    assert.equal(appState.profile.pianoSound.reverb, 0.06);
    assert.equal(sb.getReminderPrefs().enabled, false);
    const res = sb.importUserProfileJSON(first);
    assert.equal(res.ok, true);
    assert.equal(appState.profile.name, "Mira");
    assert.equal(appState.profile.pianoSound.tone, "warm");
    assert.equal(appState.profile.pianoSound.character, "concert");
    assert.equal(appState.profile.pianoSound.instruments.piano, 0.34);
    assert.equal(JSON.parse(ls.getItem(PROFILE_KEY)).name, "Mira", "geladenes Profil steht im Speicher");
    assert.deepEqual(JSON.parse(JSON.stringify(sb.getReminderPrefs())), { enabled: true, days: [2, 4, 6], time: "20:15" }, "Import stellt Erinnerungs-Einstellungen wieder her");
    assert.deepEqual(JSON.parse(ls.getItem(getLex("REMINDER_PREFS_STORAGE_KEY"))), { enabled: true, days: [2, 4, 6], time: "20:15" }, "Erinnerungen stehen im Speicher");
    const strip = (j) => { const o = JSON.parse(j); delete o.exportedAt; return JSON.stringify(o); };
    assert.equal(strip(sb.exportUserProfileJSON()), strip(first), "Export → Import → Export ist identisch");

    // Ältere Sicherung ohne reminders-Block lässt bestehende Erinnerungen unangetastet
    const withoutReminders = JSON.parse(first);
    delete withoutReminders.reminders;
    assert.equal(sb.importUserProfileJSON(JSON.stringify(withoutReminders)).ok, true);
    assert.deepEqual(JSON.parse(JSON.stringify(sb.getReminderPrefs())), { enabled: true, days: [2, 4, 6], time: "20:15" }, "Sicherung ohne reminders überschreibt bestehende Erinnerungen nicht");

    // Kaputte, fremde und leere Dateien: klare Fehlercodes, nichts wird verändert
    const stored = ls.getItem(PROFILE_KEY);
    const cases = {
      "": "empty",
      "   \n": "empty",
      "{kaputt": "invalid",
      "[1,2]": "invalid",
      "null": "invalid",
      "42": "invalid",
      [JSON.stringify({ app: "Andere App", profile: { name: "X" } })]: "invalid",
      [JSON.stringify({ app: "Lauschebaer", version: 2 })]: "invalid",
      [JSON.stringify({ app: "Lauschebaer", profile: [] })]: "invalid",
      [JSON.stringify({ irgendwas: 1 })]: "invalid",
      ["x".repeat(getLex("PROFILE_IMPORT_MAX_CHARS") + 1)]: "too-large"
    };
    for (const [text, code] of Object.entries(cases)) {
      const r = sb.importUserProfileJSON(text);
      assert.equal(r.ok, false, `ungültige Datei angenommen: ${text.slice(0, 40)}`);
      assert.equal(r.error, code, `Fehlercode für ${text.slice(0, 40)}`);
    }
    assert.equal(ls.getItem(PROFILE_KEY), stored, "Fehlerfälle verändern den Speicher nicht");
    assert.equal(appState.profile.name, "Mira");

    // UTF-8-BOM (z. B. nach Bearbeiten unter Windows) und ältere Formate werden angenommen
    assert.equal(sb.prepareProfileImport("﻿" + first).ok, true);
    const v1 = JSON.parse(first);
    v1.version = 1;
    delete v1.display;
    delete v1.profile.practice;
    delete v1.profile.reviewWeights;
    delete v1.profile.schemaVersion;
    const v1Prepared = sb.prepareProfileImport(JSON.stringify(v1));
    assert.equal(v1Prepared.ok, true);
    assert.ok(v1Prepared.profile.reviewWeights["interval-melodic"].M6, "v1 ohne Gewichte behält die aktuellen");
    assert.equal(v1Prepared.meta.isNewer, false);
    assert.equal(sb.prepareProfileImport(JSON.stringify(JSON.parse(first).profile)).ok, true, "reines Profil-Objekt");
    const newer = JSON.parse(first);
    newer.version = 99;
    assert.equal(sb.prepareProfileImport(JSON.stringify(newer)).meta.isNewer, true);
    assert.equal(sb.prepareProfileImport(first).meta.examCount, 1);

    // Speicher voll: bisheriges Profil bleibt im Speicher und im Zustand erhalten
    const other = JSON.parse(first);
    other.profile.name = "Neu";
    const origSet = ls.setItem;
    ls.setItem = (k, v) => {
      if (k === PROFILE_KEY) throw new Error("QuotaExceededError");
      return origSet(k, v);
    };
    let failed;
    try {
      failed = sb.importUserProfileJSON(JSON.stringify(other));
    } finally {
      ls.setItem = origSet;
    }
    assert.equal(failed.ok, false);
    assert.equal(failed.error, "storage");
    assert.equal(appState.profile.name, "Mira", "Zustand zurückgerollt");
    assert.equal(ls.getItem(PROFILE_KEY), stored, "Speicher unverändert");

    // Sicherung prüft sich selbst
    assert.equal(sb.prepareProfileImport(sb.buildVerifiedProfileBackupJSON()).ok, true);
  } finally {
    appState.profile = profileBackup;
    Object.assign(appState.settings, settingsBackup);
    sb.saveUserProfile(appState.profile);
    sb.saveReminderPrefs(remindersBackup);
  }
});

// =====================================================
runTest("Audit-Regressionen (Paket 0.2): Auto-Weiter, Mix-Undo-Titel, Erinnerungs-Thema & Null-Button", () => {
  const prevSettings = { ...appState.settings };
  const prevProfile = appState.profile;
  const prevExam = appState.exam;
  const prevEx = appState.currentExercise;
  const prevLastWrong = appState.lastAnswerWasWrong;
  const origShowUndoToast = sb.showUndoToast;
  const origGetById = sb.document.getElementById;
  try {
    // 1. setAutoNextPreference synchronisiert auch singMatchAutoNext
    sb.setAutoNextPreference(false);
    assert.equal(appState.settings.singMatchAutoNext, false, "singMatchAutoNext muss bei Auto-Weiter=Aus ebenfalls false sein");
    sb.setAutoNextPreference(true);
    assert.equal(appState.settings.singMatchAutoNext, true, "singMatchAutoNext muss bei Auto-Weiter=An ebenfalls true sein");

    // 2. deleteProfileMix nutzt removed.title statt removed.name im Undo-Toast
    let capturedToastMsg = "";
    sb.showUndoToast = (msg) => { capturedToastMsg = String(msg || ""); };
    appState.profile = sb.createDefaultProfile();
    appState.profile.mixes = [sb.sanitizeMixEntry({ id: "mix_undo_test", title: "Konzert-Mix", mode: "cadence", level: 2 })];
    sb.deleteProfileMix("mix_undo_test");
    assert.ok(capturedToastMsg.includes("Konzert-Mix"), `Undo-Toast muss Mix-Titel enthalten, war: ${capturedToastMsg}`);

    // 3. getReminderCurrentTopicLabel liest profile.practice.mode (nicht lastMode)
    appState.profile.hasPracticed = true;
    appState.profile.practice = { mode: "rhythm-meter" };
    appState.settings.mode = "cadence";
    const topicLabel = sb.getReminderCurrentTopicLabel();
    assert.ok(topicLabel && /rhyth/i.test(topicLabel), `Erinnerungsthema muss aus practice.mode kommen, war: ${topicLabel}`);

    // 4. handleAnswer darf bei btnElement === null und falscher Antwort nicht werfen
    appState.exam = null;
    appState.lastAnswerWasWrong = false;
    appState.settings.mode = "interval-melodic";
    appState.settings.intervalDifficulty = 1;
    sb.generateExercise();
    const ex = appState.currentExercise;
    const wrongChoice = (ex.choices || []).find(k => k !== ex.targetItem?.key);
    assert.ok(wrongChoice, "Braucht mindestens eine falsche Auswahlmöglichkeit");
    const stubEls = new Map();
    sb.document.getElementById = (id) => {
      if (typeof id === "string" && id.startsWith("barCard_")) return null;
      if (!stubEls.has(id)) {
        const el = createStubElement();
        el.id = id;
        el.remove = () => {};
        stubEls.set(id, el);
      }
      return stubEls.get(id);
    };
    assert.doesNotThrow(() => sb.handleAnswer(wrongChoice, null));
    assert.equal(appState.lastAnswerWasWrong, true, "Falsche Antwort ohne Button muss trotzdem gewertet werden");
  } finally {
    sb.document.getElementById = origGetById;
    sb.showUndoToast = origShowUndoToast;
    appState.profile = prevProfile;
    Object.assign(appState.settings, prevSettings);
    appState.exam = prevExam;
    appState.currentExercise = prevEx;
    appState.lastAnswerWasWrong = prevLastWrong;
    sb.saveUserProfile(appState.profile);
  }
});

// =====================================================
runTest("Audit-Regressionen (Paket 0.3): Entdecker-Modus in Tagesrunde & „Gerade knifflig“", () => {
  const prevSettings = { ...appState.settings };
  const prevProfile = appState.profile;
  const prevExam = appState.exam;
  const prevDrill = appState.focusDrill;
  try {
    const policy = getLex("EXPLORER_MODE_POLICY");
    const today = sb.getReviewWeightDay();
    const statDay = sb.getLevelStatsDay();
    appState.exam = null;
    appState.profile = sb.createDefaultProfile();
    appState.settings.explorerMode = true;
    appState.settings.mode = "interval-melodic";
    appState.settings.intervalDifficulty = 7;

    // 1. Versteckte Modi und zu hohe Stufen in levelStats werden ausgefiltert
    appState.profile.levelStats = {
      "intonation:2": { recent: [1, 1, 1, 1, 1], lastDay: statDay, mastered: true },
      "interval-drone:1": { recent: [1, 1, 1, 1, 1], lastDay: statDay, mastered: true },
      "chord-inversions:1": { recent: [1, 1, 1, 1, 1], lastDay: statDay, mastered: true },
      "prod-tone:1": { recent: [1, 1, 1, 1, 1], lastDay: statDay, mastered: true },
      "modes-scale:1": { recent: [1, 1, 1, 1, 1], lastDay: statDay, mastered: true },
      "interval-melodic:7": { recent: [1, 1, 1, 1, 1], lastDay: statDay, mastered: false },
      "solfege:11": { recent: [1, 1, 1, 1, 1], lastDay: statDay, mastered: false },
      "cadence:4:last": { recent: [1, 1, 1, 1, 1], lastDay: statDay, mastered: false },
      "rhythm-dictation:3": { recent: [1, 1, 1, 1, 1], lastDay: statDay, mastered: false }
    };

    assert.equal(sb.parseDailyRoundNodeKey("intonation:2"), null, "intonation im Entdecker-Modus gesperrt");
    assert.equal(sb.parseDailyRoundNodeKey("interval-drone:1"), null, "interval-drone im Entdecker-Modus gesperrt");
    assert.equal(sb.parseDailyRoundNodeKey("chord-inversions:1"), null, "chord-inversions im Entdecker-Modus gesperrt");
    assert.equal(sb.parseDailyRoundNodeKey("prod-tone:1"), null, "prod-tone im Entdecker-Modus gesperrt");
    assert.equal(sb.parseDailyRoundNodeKey("interval-melodic:7"), null, "Intervalle Stufe 7 über Entdecker-Limit");
    assert.equal(sb.parseDailyRoundNodeKey("solfege:11"), null, "Moll-Solfège über Entdecker-Limit");
    assert.equal(sb.parseDailyRoundNodeKey("cadence:4:last"), null, "Kadenz Stufe 4 über Entdecker-Limit");
    assert.equal(sb.parseDailyRoundNodeKey("rhythm-dictation:3"), null, "Rhythmus-Diktat Stufe 3 über Entdecker-Limit");
    assert.deepEqual({ ...sb.parseDailyRoundNodeKey("interval-melodic:3") }, { mode: "interval-melodic", level: 3 });
    assert.deepEqual({ ...sb.parseDailyRoundNodeKey("solfege:4") }, { mode: "solfege", level: 4 });
    assert.deepEqual({ ...sb.parseDailyRoundNodeKey("cadence:2:last") }, { mode: "cadence", level: 2 });

    // 2. reviewConfusions & reviewWeights mit versteckten Modi und Profi-Paaren
    appState.profile.reviewWeights = {
      "intonation": { "flat": [4, today] },
      "prod-tone": { "250": [4, today] },
      "interval-drone": { "P1": [4, today] },
      "chord-inversions": { "root": [4, today] }
    };
    appState.profile.reviewConfusions = {
      "intonation": { "flat>clean": [4, today] },
      "prod-tone": { "250>500": [4, today] },
      "modes-scale": { "dorian>aeolian": [4, today] },
      "chord-inversions": { "root>inv1": [4, today] },
      "interval-drone": { "P1>M3": [4, today] },
      "solfege-minor": { "Me>Le": [4, today] },
      "cadence": { "V7>V/V": [4, today] },
      "interval-melodic": { "M6>m6": [4, today], "P1>M3": [2.5, today] }
    };

    const spots = sb.getTrickySpots(10, 1);
    assert.equal(spots.length, 1, `Im Entdecker-Modus darf nur das erlaubte Paar P1/M3 übrig bleiben, war: ${JSON.stringify(spots)}`);
    assert.equal(spots[0].scope, "interval-melodic");
    assert.deepEqual([...spots[0].keys].sort(), ["M3", "P1"]);

    // 3. getFocusDrillLevel & startFocusDrill respektieren Entdecker-Limits
    assert.equal(sb.getFocusDrillLevel("interval-melodic", ["P1", "M3"]), 1, "Aktuelle Stufe 7 darf im Entdecker-Modus nicht übernommen werden");
    assert.equal(sb.getFocusDrillLevel("interval-melodic", ["M6", "m6"]), null, "Paar erst ab Stufe 5 → im Entdecker-Modus null");
    assert.equal(sb.getFocusDrillLevel("solfege-minor", ["Me", "Le"]), null, "Moll-Solfège im Entdecker-Modus gesperrt");
    assert.equal(sb.getFocusDrillLevel("intonation", ["flat", "clean"]), null, "Intonation im Entdecker-Modus gesperrt");
    assert.equal(sb.startFocusDrill({ scope: "prod-tone", keys: ["250", "500"], score: 4 }), false);
    assert.equal(sb.startFocusDrill({ scope: "solfege-minor", keys: ["Me", "Le"], score: 4 }), false);

    // 4. buildDailyRoundPlan liefert ausschließlich erlaubte Modi & Stufen
    const plan = sb.buildDailyRoundPlan(12);
    assert.ok(plan.blocks.length >= 1, "Tagesrunde hat mindestens einen Block");
    for (const block of plan.blocks) {
      assert.equal(sb.isModeAllowedInExplorerMix(block.mode), true, `Block-Modus ${block.mode} im Entdecker-Modus nicht erlaubt`);
      const maxLvl = policy.maxLevelsByMode[block.mode];
      assert.ok(typeof maxLvl === "number" && block.level <= maxLvl, `Block ${block.mode}:${block.level} überschreitet Entdecker-Limit ${maxLvl}`);
    }

    // 5. Bei deaktiviertem Entdecker-Modus sind Profi-Stufen wieder normal verfügbar
    appState.settings.explorerMode = false;
    assert.equal(sb.getFocusDrillLevel("solfege-minor", ["Me", "Le"]), 11);
    assert.equal(sb.getFocusDrillLevel("interval-melodic", ["M6", "m6"]), 5);
    assert.deepEqual({ ...sb.parseDailyRoundNodeKey("interval-melodic:7") }, { mode: "interval-melodic", level: 7 });
  } finally {
    appState.profile = prevProfile;
    Object.assign(appState.settings, prevSettings);
    appState.exam = prevExam;
    appState.focusDrill = prevDrill;
    sb.saveUserProfile(appState.profile);
  }
});

// =====================================================
runTest("Audit-Regressionen (Paket 1.1): Soundstage-Bus-Cleanup, Hall-Return, Metronom-Abbruch & Fisher-Yates", () => {
  const makeAudioParam = (v = 0) => ({
    value: v,
    setValueAtTime(val) { this.value = val; },
    linearRampToValueAtTime(val) { this.value = val; },
    setTargetAtTime(val) { this.value = val; },
    cancelScheduledValues() {}
  });
  const makeMockNode = () => ({
    gain: makeAudioParam(1),
    pan: makeAudioParam(0),
    connectedTo: [],
    disconnected: false,
    stopped: false,
    connect(dest) { this.connectedTo.push(dest); return dest; },
    disconnect() { this.disconnected = true; },
    stop() { this.stopped = true; }
  });

  // 1. A-03 & A-20: Soundstage-Bus-Cleanup & Hall-Return bei 0 % Mixer-Hall
  const eng = getLex("new AudioEngine()");
  const mockCtx = {
    state: "running",
    currentTime: 10.0,
    createGain: () => makeMockNode(),
    createStereoPanner: () => makeMockNode(),
    createBufferSource: () => makeMockNode()
  };
  eng.isInitialized = true;
  eng.rawCtx = mockCtx;
  eng.masterGain = makeMockNode();
  eng.stemReverbBusGain = makeMockNode();
  eng.pianoReverbReturn = makeMockNode();
  eng.instrumentReverbMix = { piano: 0, guitar: 0, strings: 0, brass: 0, voice: 0, bass: 0 };
  eng.piano = { triggerAttackRelease() {} };

  assert.equal(eng.hasAnyActiveReverb(), false, "Bei 0 % Mixer-Hall ohne Bordun/Soundstage kein aktiver Hall");

  // Bordun (Streicher/Tanpura vs. Sinus)
  eng.activeDroneSession = { options: { timbre: "strings" } };
  assert.equal(eng.hasAnyActiveReverb(), true, "Streicher-Bordun muss Hall-Return aktiv halten");
  eng.activeDroneSession = { options: { timbre: "tanpura" } };
  assert.equal(eng.hasAnyActiveReverb(), true, "Tanpura-Bordun muss Hall-Return aktiv halten");
  eng.activeDroneSession = { options: { timbre: "sine" } };
  assert.equal(eng.hasAnyActiveReverb(), false, "Sinus-Bordun braucht keinen Hall-Return");
  eng.activeDroneSession = null;

  // Soundstage-Mix erzeugt Busse, aktiviert Hall-Return und räumt sie nach Ablauf auf
  const timers = [];
  eng.registerTimer = (cb, delayMs) => {
    timers.push({ cb, delayMs });
    return timers.length;
  };
  const arrangement = {
    bpm: 120,
    durationSec: 2.0,
    tracks: [
      { id: "piano", stem: "piano", pan: -0.6, gain: 0.8, reverbSend: 0.15, events: [{ beat: 0, durBeats: 1, notes: ["C4"] }] },
      { id: "guitar", stem: "piano", pan: 0.6, gain: 0.8, reverbSend: 0.15, events: [{ beat: 1, durBeats: 1, notes: ["E4"] }] }
    ]
  };
  const totalMs = eng.playSoundstageMix(arrangement, {});
  assert.equal(eng.activeDemoNodes.length, 2, "2 Soundstage-Busse angelegt");
  assert.equal(eng.hasAnyActiveReverb(), true, "Aktiver Soundstage-Bus mit Reverb-Send muss Hall-Return aktiv halten");
  assert.ok(eng.pianoReverbReturn.gain.value > 0, "syncReverbReturnState muss Hall-Return öffnen");

  const cleanupTimers = timers.filter(t => t.delayMs === totalMs + 450);
  assert.equal(cleanupTimers.length, 1, "Cleanup-Timer bei totalMs + 450 ms geplant");
  cleanupTimers[0].cb();
  assert.equal(eng.activeDemoNodes.length, 0, "Soundstage-Busse müssen nach Ablauf aus activeDemoNodes entfernt sein");
  assert.equal(eng.hasAnyActiveReverb(), false, "Nach Bus-Ende darf Hall-Return bei 0 % Mixer-Hall wieder schließen");

  // 2. A-31: cancelPendingPercussion bricht nur zukünftige Metronom-Klicks ab
  const pastSrc = makeMockNode();
  const futureMetroSrc = makeMockNode();
  const futureOtherSrc = makeMockNode();
  eng.registerScheduledPercNode(pastSrc, makeMockNode(), 9.9, "metronome");
  eng.registerScheduledPercNode(futureMetroSrc, makeMockNode(), 10.08, "metronome");
  eng.registerScheduledPercNode(futureOtherSrc, makeMockNode(), 10.08, "exercise");
  eng.cancelPendingPercussion("metronome");
  assert.equal(pastSrc.stopped, false, "Bereits gestarteter Klick bleibt unberührt");
  assert.equal(futureMetroSrc.stopped, true, "Vorausgeplanter Metronom-Klick muss gestoppt werden");
  assert.equal(futureOtherSrc.stopped, false, "Anderer Tag darf nicht abgebrochen werden");

  // Metronom-Reschedule leert visuelle Timer & ruft cancelPendingPercussion("metronome")
  const origRunning = appState.metronome.running;
  const origBpm = appState.metronome.bpm;
  const origBeats = appState.metronome.beats.slice();
  const realAudio = getLex("audioEngine");
  const origCancelPerc = realAudio.cancelPendingPercussion;
  let cancelCalls = 0;
  try {
    realAudio.cancelPendingPercussion = (tag) => { if (tag === "metronome") cancelCalls += 1; };
    appState.metronome.running = true;
    const rt = getLex("_metroRuntime");
    rt.visualTimers.push(setTimeout(() => {}, 5000));
    rt.nextNoteTime = realAudio.getAudioTime() + 5;
    sb.setMetronomeBpm(140, { reschedule: true });
    assert.ok(cancelCalls >= 1, "setMetronomeBpm(reschedule) muss cancelPendingPercussion('metronome') aufrufen");
    // Beim Zurücknehmen des Lookaheads darf der erste noch ausstehende
    // Schlag nicht verloren gehen (auch wenn er stumm geschaltet ist).
    rt.pendingSteps = [{ time: realAudio.getAudioTime() + 0.09, beat: 1, sub: 0 }];
    rt.currentBeatIndex = 2;
    sb.resetMetronomePendingSchedule();
    assert.equal(rt.currentBeatIndex, 1);
    assert.equal(rt.pendingSteps.length, 0);
    sb.applyMetronomeMeterPreset(3);
    assert.ok(cancelCalls >= 2, "Taktwechsel muss ausstehende Metronom-Klicks abbrechen");
  } finally {
    sb.stopMetronome();
    realAudio.cancelPendingPercussion = origCancelPerc;
    appState.metronome.running = origRunning;
    appState.metronome.bpm = origBpm;
    appState.metronome.beats = origBeats;
  }

  // 3. A-32: Fisher-Yates-Helper in soundstage.js erhält alle Elemente & mutiert Eingabe nicht
  const srcList = [1, 2, 3, 4, 5, 6, 7];
  const shuffled = sb.shuffleSoundstageList(srcList);
  assert.deepEqual(srcList, [1, 2, 3, 4, 5, 6, 7], "Original-Array darf nicht mutiert werden");
  assert.deepEqual(shuffled.slice().sort((a, b) => a - b), srcList, "Permutation muss exakt dieselben Elemente enthalten");
});

// =====================================================
runAsyncTest("Audit-Regressionen (Paket 1.1): Sample-Decode-Teilfehler & Velocity-Layer-Retry", async () => {
  const eng = getLex("new AudioEngine()");
  eng.rawCtx = { createBufferSource: () => ({}) };
  eng.liteReverb = false;
  eng.yieldToMainThread = async () => {};
  eng.findLeadingSilenceOffsetSec = () => 0;
  eng.base64ToArrayBuffer = (b64) => ({ tag: b64 });

  const origWarn = console.warn;
  console.warn = () => {};
  try {
    // 1. 1 fehlerhaftes von 3 Samples darf die anderen 2 nicht verwerfen
    eng.decodeAudioBufferCompat = async (buf) => {
      if (buf.tag === "BAD") throw new Error("decode timeout");
      return { duration: 1.0, sampleRate: 44100 };
    };
    const partial = await eng.decodeSamplePackBuffers({ notes: { C4: "OK1", D4: "BAD", E4: "OK2" } }, true, false);
    assert.ok(partial && partial.bufferMap, "Teil-Decode muss gültige Puffer behalten");
    assert.equal(Object.keys(partial.bufferMap).length, 2, "2 von 3 gültigen Samples müssen erhalten bleiben");
    assert.ok(partial.bufferMap.C4 && partial.bufferMap.E4 && !partial.bufferMap.D4);

    // 2. 0 gültige Samples liefert null statt Exception
    eng.decodeAudioBufferCompat = async () => { throw new Error("all bad"); };
    const none = await eng.decodeSamplePackBuffers({ notes: { C4: "BAD1", D4: "BAD2" } }, true, false);
    assert.equal(none, null, "Bei 0 gültigen Samples muss null zurückgegeben werden");

    // 3. Velocity-Layer gibt store.loading[name] nach Fehler wieder frei (Retry möglich)
    let attempt = 0;
    eng.decodeSamplePackBuffers = async () => {
      attempt += 1;
      if (attempt === 1) throw new Error("transient decode error");
      return { bufferMap: { C4: { buffer: { duration: 1.0 }, trimOffsetSec: 0 } }, rawCtx: eng.rawCtx };
    };
    const store = eng.createVelocityLayerStore("piano", {
      velocityLayers: { soft: { maxDynamic: 0.45, notes: { C4: "AAA" } } }
    });
    assert.equal(store.pick(0.3), null);
    await new Promise(r => setTimeout(r, 10));
    assert.equal(store.loading.soft, undefined, "loading-Flag muss nach Fehler gelöscht werden");
    assert.equal(store.pick(0.3), null, "Zweiter Aufruf startet Retry");
    await new Promise(r => setTimeout(r, 10));
    assert.ok(Array.isArray(store.samples.soft) && store.samples.soft.length === 1, "Retry muss Velocity-Layer laden");
  } finally {
    console.warn = origWarn;
  }
});

// =====================================================
runAsyncTest("Audit-Regressionen (Paket 1.2): Playback-, Tuner- & Erinnerungs-Race-Conditions", async () => {
  const prevView = appState.currentView;
  const prevEx = appState.currentExercise;
  const prevExam = appState.exam;
  const prevPlaying = appState.isPlaying;
  const prevSettings = { ...appState.settings };
  const origEnsureAudioReady = sb.ensureAudioReady;
  const origAudioStop = getLex("audioEngine").stopPlayback;
  const origPlayInterval = getLex("audioEngine").playInterval;
  const origPlayChord = getLex("audioEngine").playChord;
  const origPlayNotes = getLex("audioEngine").playNoteSequence;
  const origNativePlugin = sb.getNativeRawAudioTunerPlugin;
  const origReminderPlugin = sb.getLocalNotificationsPlugin;
  const origCap = sb.window.Capacitor;
  const eng = getLex("audioEngine");

  try {
    // 1. A-14a: Verlassen der Übung während ensureAudioReady() verhindert Audio-Start & Replay-Verbrauch
    let resolveAudio1;
    sb.ensureAudioReady = () => new Promise(res => { resolveAudio1 = res; });
    let engineStopCalls = 0;
    eng.stopPlayback = () => { engineStopCalls += 1; eng.playbackId += 1; };
    appState.currentView = "exercise";
    appState.settings.mode = "interval-melodic";
    appState.settings.intervalDifficulty = 1;
    appState.exam = null;
    sb.generateExercise();
    appState.exam = { active: true, plan: ["interval-melodic"], currentAnswered: false, currentPromptPlayedOnce: true, currentReplaysUsed: 0, maxReplays: 2, feedbackMode: "instant", totalQuestions: 5, currentIdx: 0 };
    appState.isPlaying = false;

    const pLeave = sb.playSequence();
    appState.currentView = "home";
    resolveAudio1();
    await pLeave;
    assert.equal(appState.isPlaying, false, "Nach View-Wechsel darf playSequence nicht starten");
    assert.equal(appState.exam.currentReplaysUsed, 0, "Nach abgebrochenem Start darf kein Exam-Replay verbraucht werden");
    assert.equal(engineStopCalls, 0, "Abgebrochenes playSequence darf audioEngine.stopPlayback nicht nachziehen");

    // 1b. A-14b: Doppeltipp während ensureAudioReady() im Prüfungsmodus verbraucht genau 1 Replay
    const resolvers = [];
    sb.ensureAudioReady = () => new Promise(res => resolvers.push(res));
    appState.currentView = "exercise";
    appState.exam = { active: true, plan: ["interval-melodic"], currentAnswered: false, currentPromptPlayedOnce: true, currentReplaysUsed: 0, maxReplays: 3, feedbackMode: "instant", totalQuestions: 5, currentIdx: 0 };
    eng.playInterval = () => 100;
    eng.playChord = () => 100;
    eng.playNoteSequence = () => 100;

    const pTap1 = sb.playSequence();
    const pTap2 = sb.playSequence();
    assert.equal(appState.exam.currentReplaysUsed, 0, "Replay darf erst nach dem Guard abgebucht werden");
    resolvers.forEach(r => r());
    await Promise.all([pTap1, pTap2]);
    assert.equal(appState.exam.currentReplaysUsed, 1, "Doppeltipp während ensureAudioReady() darf nur 1 Replay verbrauchen");

    // 1c. A-14c: repeatMelodySlotTone bei Doppeltipp während ensureAudioReady()
    const melResolvers = [];
    sb.ensureAudioReady = () => new Promise(res => melResolvers.push(res));
    appState.currentExercise = {
      type: "melody",
      melodyStep: 0,
      melodyStyle: "steady",
      melodySlots: [{ note: "C4", syllable: "Do", germanNote: "C", solved: false, pitchSolved: false }]
    };
    appState.exam = { active: true, plan: ["melody"], currentAnswered: false, currentPromptPlayedOnce: true, currentReplaysUsed: 0, maxReplays: 3, feedbackMode: "instant", totalQuestions: 5, currentIdx: 0 };
    const pMel1 = sb.repeatMelodySlotTone(0);
    const pMel2 = sb.repeatMelodySlotTone(0);
    melResolvers.forEach(r => r());
    await Promise.all([pMel1, pMel2]);
    assert.equal(appState.exam.currentReplaysUsed, 1, "Doppeltipp bei repeatMelodySlotTone darf nur 1 Replay verbrauchen");

    // 2. A-15: stopTunerSession() während laufendem nativePlugin.start() bricht Start ab & ruft stop()
    const tuner = getLex("_tuner");
    appState.currentView = "tuner";
    let resolveNativeStart;
    let nativeStopCount = 0;
    sb.getNativeRawAudioTunerPlugin = () => ({
      start: () => new Promise(res => { resolveNativeStart = res; }),
      stop: async () => { nativeStopCount += 1; }
    });
    const pTuner = sb.startTunerSession();
    assert.equal(tuner.starting, true, "Tuner muss während des Starts starting=true melden");
    sb.stopTunerSession();
    assert.equal(tuner.starting, false, "stopTunerSession muss starting zurücksetzen");
    resolveNativeStart({ sampleRate: 48000, bufferSize: 4096, source: "unprocessed" });
    await pTuner;
    assert.equal(tuner.running, false, "Abgebrochener Tuner-Start darf nicht nachträglich running=true setzen");
    assert.equal(nativeStopCount, 1, "Abgebrochener nativer Tuner-Start muss nativePlugin.stop() aufrufen");

    // 3. A-22: Parallele syncLocalRemindersSchedule()-Aufrufe werden serialisiert; nur der letzte Stand plant
    let releaseFirstCancel;
    let cancelCount = 0;
    const scheduledBatches = [];
    const mockRemPlugin = {
      cancel: () => {
        cancelCount += 1;
        if (cancelCount === 1) {
          return new Promise(res => { releaseFirstCancel = res; });
        }
        return Promise.resolve();
      },
      checkPermissions: async () => ({ display: "granted" }),
      schedule: async ({ notifications }) => {
        scheduledBatches.push(Array.from(new Set(notifications.map(n => n.schedule?.at?.getDay()))).sort((a, b) => a - b));
      }
    };
    sb.getLocalNotificationsPlugin = () => mockRemPlugin;
    sb.saveReminderPrefs({ enabled: true, days: [1], time: "18:30" });
    const s1 = sb.syncLocalRemindersSchedule();
    sb.saveReminderPrefs({ enabled: true, days: [1, 2], time: "18:30" });
    const s2 = sb.syncLocalRemindersSchedule();
    sb.saveReminderPrefs({ enabled: true, days: [1, 2, 4], time: "18:30" });
    const s3 = sb.syncLocalRemindersSchedule();

    await new Promise(r => setTimeout(r, 10));
    releaseFirstCancel();
    const [r1, r2, r3] = await Promise.all([s1, s2, s3]);
    assert.equal(r1.skipped, true, "Überholter 1. Sync-Aufruf muss vor schedule() abbrechen");
    assert.equal(r2.skipped, true, "Überholter 2. Sync-Aufruf muss übersprungen werden");
    assert.equal(r3.ok, true);
    assert.ok(r3.scheduled >= 12 && r3.scheduled <= 21, "Letzter Sync-Aufruf muss konkrete kommende Termine planen");
    assert.equal(scheduledBatches.length, 1, "plugin.schedule() darf nur einmal für den finalen Stand laufen");
    assert.deepEqual([...scheduledBatches[0]], [1, 2, 4], "Finale Wochentage (Mo=1, Di=2, Do=4) müssen exakt passen");
  } finally {
    sb.ensureAudioReady = origEnsureAudioReady;
    eng.stopPlayback = origAudioStop;
    eng.playInterval = origPlayInterval;
    eng.playChord = origPlayChord;
    eng.playNoteSequence = origPlayNotes;
    sb.getNativeRawAudioTunerPlugin = origNativePlugin;
    sb.getLocalNotificationsPlugin = origReminderPlugin;
    sb.window.Capacitor = origCap;
    appState.currentView = prevView;
    appState.currentExercise = prevEx;
    appState.exam = prevExam;
    appState.isPlaying = prevPlaying;
    Object.assign(appState.settings, prevSettings);
  }
});

// =====================================================
runTest("Audit-Regressionen (Paket 1.3): Soundstage-Prüfung & Sing-Match-Farbcache", () => {
  const prevExam = appState.exam;
  const prevEx = appState.currentExercise;
  const prevSettings = { ...appState.settings };
  const origGetById = sb.document.getElementById;
  const origGetComputedStyle = sb.getComputedStyle;
  try {
    // 1. A-09: Soundstage im Prüfungsmodus (Sofort-Feedback) setzt ex.solved, markiert Zonen & rendert Bühne
    const stubEls = new Map();
    sb.document.getElementById = (id) => {
      if (typeof id === "string" && id.startsWith("barCard_")) return null;
      if (!stubEls.has(id)) {
        const el = createStubElement();
        el.id = id;
        stubEls.set(id, el);
      }
      return stubEls.get(id);
    };
    appState.settings.mode = "prod-soundstage";
    appState.settings.prodSoundstageDifficulty = 1;
    appState.exam = null;
    sb.generateProdSoundstageExercise();
    const ex = appState.currentExercise;
    const wrongZone = (ex.choices || []).find(z => z !== ex.targetItem.key);
    assert.ok(wrongZone, "Braucht eine falsche Zone");

    appState.exam = {
      active: true,
      plan: ["prod-soundstage"],
      questions: [],
      currentAnswered: false,
      currentPromptPlayedOnce: true,
      currentReplaysUsed: 0,
      maxReplays: 2,
      feedbackMode: "instant",
      totalQuestions: 5,
      currentIdx: 0
    };
    sb.handleSoundstageZoneAnswer(wrongZone, createStubElement());
    assert.equal(ex.solved, true, "Soundstage-Prüfung (Sofort-Feedback) muss ex.solved=true setzen");
    assert.ok(Array.isArray(ex.wrongZoneKeys) && ex.wrongZoneKeys.includes(wrongZone), "Falsche Zone muss in ex.wrongZoneKeys vermerkt werden");
    const wrapHtml = stubEls.get("soundstageControlWrap")?.innerHTML || "";
    assert.ok(wrapHtml.includes("btn-correct"), "Richtige Soundstage-Zone muss mit btn-correct gerendert werden");
    assert.ok(wrapHtml.includes("btn-wrong"), "Falsch gewählte Soundstage-Zone muss mit btn-wrong gerendert werden");
    assert.ok(wrapHtml.includes("disabled"), "Soundstage-Zonen-Knöpfe müssen nach Antwort gesperrt sein");
    const stageHtml = stubEls.get("stageSoundstageVisual")?.innerHTML || "";
    assert.ok(stageHtml.includes("<svg"), "Soundstage-Bühne muss nach Antwort aktualisiert/aufgedeckt werden");

    // 2. A-24: readSingMatchColors cacht bis invalidateSingMatchColors / applyThemeAndAppearance
    let styleCalls = 0;
    let themeColor = "#112233";
    sb.getComputedStyle = () => {
      styleCalls += 1;
      return { getPropertyValue: (name) => (name === "--raccoon-dark" ? themeColor : "") };
    };
    sb.invalidateSingMatchColors();
    const dummyStage = createStubElement();
    const c1 = sb.readSingMatchColors(dummyStage);
    const c2 = sb.readSingMatchColors(dummyStage);
    const c3 = sb.readSingMatchColors(dummyStage);
    assert.equal(styleCalls, 1, "readSingMatchColors darf getComputedStyle() im Render-Loop nicht wiederholt aufrufen");
    assert.equal(c1.line, "#112233");
    assert.strictEqual(c1, c2);
    assert.strictEqual(c2, c3);

    themeColor = "#445566";
    sb.applyThemeAndAppearance();
    const c4 = sb.readSingMatchColors(dummyStage);
    assert.equal(styleCalls, 2, "Theme-Wechsel muss den Sing-Match-Farbcache invalidieren");
    assert.equal(c4.line, "#445566");
  } finally {
    sb.document.getElementById = origGetById;
    sb.getComputedStyle = origGetComputedStyle;
    sb.invalidateSingMatchColors();
    appState.exam = prevExam;
    appState.currentExercise = prevEx;
    Object.assign(appState.settings, prevSettings);
  }
});

// =====================================================
runTest("Audit-Regressionen (Paket 3.3): Lokale Kalendertage (A-23) & atomarer Profil-Import (A-26)", () => {
  // 1. A-23: getLevelStatsDay wechselt exakt um lokale Mitternacht (nicht UTC)
  const localMorning = new Date(2026, 6, 15, 0, 15, 0).getTime();   // 15.07.2026 00:15 lokal
  const localNoon = new Date(2026, 6, 15, 12, 0, 0).getTime();      // 15.07.2026 12:00 lokal
  const localLate = new Date(2026, 6, 15, 23, 55, 0).getTime();     // 15.07.2026 23:55 lokal
  const localNextDay = new Date(2026, 6, 16, 0, 5, 0).getTime();    // 16.07.2026 00:05 lokal
  assert.equal(sb.getLevelStatsDay(localMorning), sb.getLevelStatsDay(localNoon), "00:15 und 12:00 desselben lokalen Tages müssen denselben Tages-Integer liefern");
  assert.equal(sb.getLevelStatsDay(localNoon), sb.getLevelStatsDay(localLate), "12:00 und 23:55 desselben lokalen Tages müssen denselben Tages-Integer liefern");
  assert.equal(sb.getLevelStatsDay(localNextDay), sb.getLevelStatsDay(localLate) + 1, "Nach lokaler Mitternacht muss der Tages-Integer genau um +1 steigen");
  // Sommer-/Winterzeitumstellung (23h-/25h-Tag) bleibt exakt +1 pro Kalendertag
  const dstSpringBefore = new Date(2026, 2, 28, 12, 0, 0).getTime();
  const dstSpringDay = new Date(2026, 2, 29, 12, 0, 0).getTime();
  const dstSpringAfter = new Date(2026, 2, 30, 12, 0, 0).getTime();
  assert.equal(sb.getLevelStatsDay(dstSpringDay) - sb.getLevelStatsDay(dstSpringBefore), 1);
  assert.equal(sb.getLevelStatsDay(dstSpringAfter) - sb.getLevelStatsDay(dstSpringDay), 1);

  // 2. A-26: Profil-Import rollt bei Quota-Fehler auf Schlüssel 2 oder 3 alle 3 localStorage-Schlüssel zurück
  const prevProfile = appState.profile;
  const prevSettings = { ...appState.settings };
  const ls = sb.localStorage;
  const PROFILE_KEY = getLex("PERSONAL_PROFILE_STORAGE_KEY");
  const THEMES_KEY = getLex("CUSTOM_THEMES_STORAGE_KEY");
  const VISUAL_KEY = getLex("VISUAL_PREFS_STORAGE_KEY");
  const origSetItem = ls.setItem;

  try {
    appState.profile = sb.createDefaultProfile();
    appState.profile.name = "Bestand";
    appState.settings.theme = "waldlichtung";
    appState.settings.appearance = "light";
    appState.settings.language = "de";
    sb.saveUserProfile(appState.profile);
    sb.saveVisualPrefs("light", "waldlichtung", "de");

    const beforeProfileRaw = ls.getItem(PROFILE_KEY);
    const beforeThemesRaw = ls.getItem(THEMES_KEY);
    const beforeVisualRaw = ls.getItem(VISUAL_KEY);

    const backupObj = JSON.parse(sb.exportUserProfileJSON());
    backupObj.profile.name = "Importiert";
    backupObj.display = {
      ...(backupObj.display || {}),
      appearance: "dark",
      theme: "nachthimmel",
      language: "en"
    };
    const backupJson = JSON.stringify(backupObj);

    // Fall A: Quota-Fehler beim Schreiben von CUSTOM_THEMES_STORAGE_KEY (2. Schlüssel)
    ls.setItem = (k, v) => {
      if (k === THEMES_KEY) throw new Error("QuotaExceededError");
      return origSetItem(k, v);
    };
    const resThemesFail = sb.importUserProfileJSON(backupJson);
    ls.setItem = origSetItem;
    assert.equal(resThemesFail.ok, false);
    assert.equal(resThemesFail.error, "storage");
    assert.equal(appState.profile.name, "Bestand", "Profilname muss nach Fehler auf Themes-Key zurückgerollt sein");
    assert.equal(ls.getItem(PROFILE_KEY), beforeProfileRaw, "Profil-Key muss zurückgerollt sein");
    assert.equal(ls.getItem(THEMES_KEY), beforeThemesRaw, "Themes-Key muss unverändert bleiben");
    assert.equal(ls.getItem(VISUAL_KEY), beforeVisualRaw, "Visual-Key muss unverändert bleiben");

    // Fall B: Quota-Fehler beim Schreiben von VISUAL_PREFS_STORAGE_KEY (3. Schlüssel)
    ls.setItem = (k, v) => {
      if (k === VISUAL_KEY) throw new Error("QuotaExceededError");
      return origSetItem(k, v);
    };
    const resVisualFail = sb.importUserProfileJSON(backupJson);
    ls.setItem = origSetItem;
    assert.equal(resVisualFail.ok, false);
    assert.equal(resVisualFail.error, "storage");
    assert.equal(appState.profile.name, "Bestand", "Profilname muss nach Fehler auf Visual-Key zurückgerollt sein");
    assert.equal(appState.settings.theme, "waldlichtung", "Theme muss nach Fehler auf Visual-Key zurückgerollt sein");
    assert.equal(appState.settings.appearance, "light", "Appearance muss nach Fehler auf Visual-Key zurückgerollt sein");
    assert.equal(ls.getItem(PROFILE_KEY), beforeProfileRaw, "Profil-Key muss nach Fehler auf Visual-Key zurückgerollt sein");
    assert.equal(ls.getItem(THEMES_KEY), beforeThemesRaw, "Themes-Key muss nach Fehler auf Visual-Key zurückgerollt sein");
    assert.equal(ls.getItem(VISUAL_KEY), beforeVisualRaw, "Visual-Key muss unverändert bleiben");
  } finally {
    ls.setItem = origSetItem;
    appState.profile = prevProfile;
    Object.assign(appState.settings, prevSettings);
  }
});

// =====================================================
runTest("Maskottchen-Effekte: jede Lausch- & Frage-Pose hat einen Anker (js/mascot-fx.js)", () => {
  const ctx = { console, Object, Array, Math, Number, String, JSON };
  vm.createContext(ctx);
  for (const rel of ["samples/mascot-bundle.js", "samples/mascot-hd-bundle.js", "samples/mascot-metal-bundle.js"]) {
    // const → var, damit die Bundles als Eigenschaften des Kontexts lesbar sind
    vm.runInContext(fs.readFileSync(path.join(ROOT, rel), "utf8").replace(/^const /gm, "var "), ctx, { filename: rel });
  }
  vm.runInContext(fs.readFileSync(path.join(ROOT, "js/mascot-fx.js"), "utf8").replace(/^const MASCOT_FX_ANCHORS/m, "var MASCOT_FX_ANCHORS"), ctx, { filename: "js/mascot-fx.js" });
  const anchors = ctx.MASCOT_FX_ANCHORS;
  const used = new Set();
  const missing = [];
  const pools = {
    "Standard 168 px": ctx.LAUSCHER_MASCOT_VARIANTS,
    "Standard HD": ctx.LAUSCHER_MASCOT_HD_VARIANTS,
    "Metal 168 px": ctx.LAUSCHER_MASCOT_METAL_VARIANTS,
    "Metal HD": ctx.LAUSCHER_MASCOT_METAL_HD_VARIANTS
  };
  for (const [label, map] of Object.entries(pools)) {
    assert.ok(map, `${label}: Bundle fehlt`);
    for (const mood of ["listening", "question"]) {
      (map[mood] || []).forEach((uri, i) => {
        const key = ctx.getMascotFxPoseKey(uri);
        const a = anchors[key];
        if (!a) {
          missing.push(`${label} · ${mood} ${i + 1} (${key})`);
          return;
        }
        used.add(key);
        assert.ok(a.length === 3 && a[0] >= -5 && a[0] <= 105 && a[1] >= -5 && a[1] <= 105 && Math.abs(a[2]) === 1,
          `${label} · ${mood} ${i + 1}: Anker ${JSON.stringify(a)} ungültig`);
      });
    }
  }
  assert.deepEqual(missing, [], "Posen ohne Effekt-Anker – mit python3 scripts/mascot-fx-anchors.py ergänzen");
  const orphans = Object.keys(anchors).filter(k => !used.has(k));
  assert.deepEqual(orphans, [], "Anker ohne passende Pose (Pose ersetzt oder entfernt) aus MASCOT_FX_ANCHORS löschen");
});

// =====================================================
runTest("Audit-Regressionen (Paket 4.1): Metal-Maskottchen-Bundle wird lazy geladen (A-11)", () => {
  const indexHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  assert.ok(
    !indexHtml.includes('<script src="samples/mascot-metal-bundle.js"></script>'),
    "mascot-metal-bundle.js darf nicht mehr synchron in index.html geladen werden"
  );
  assert.ok(
    indexHtml.includes('data-lazy-mascot="metal" data-lazy-src="samples/mascot-metal-bundle.js"'),
    "mascot-metal-bundle.js muss als lazy Platzhalter in index.html stehen"
  );

  // Selektoren für metal & hd sind sauber getrennt; nur Metal-Theme löst Nachladen aus
  const origQuery = sb.document.querySelector;
  const origCreate = sb.document.createElement;
  const origAppend = sb.document.head.appendChild;
  const prevSettings = { ...appState.settings };
  const prevDataTheme = sb.document.documentElement.getAttribute("data-theme");
  const prevMetalGlobal = sb.LAUSCHER_MASCOT_METAL_VARIANTS;
  const prevStdGlobal = sb.LAUSCHER_MASCOT_VARIANTS;
  const appendedSrcs = [];

  try {
    sb.LAUSCHER_MASCOT_METAL_VARIANTS = undefined;
    sb.LAUSCHER_MASCOT_VARIANTS = { idle: ["data:image/png;base64,STD"] };
    sb.document.querySelector = (sel) => {
      if (sel === 'script[data-lazy-mascot="metal"][data-lazy-src]') {
        return { getAttribute: (k) => (k === "data-lazy-src" ? "samples/mascot-metal-bundle.js" : null) };
      }
      if (sel === 'script[data-lazy-mascot="hd"][data-lazy-src]') {
        return { getAttribute: (k) => (k === "data-lazy-src" ? "samples/mascot-hd-bundle.js" : null) };
      }
      return null;
    };
    sb.document.createElement = () => ({ src: "", async: false, onload: null, onerror: null });
    sb.document.head.appendChild = (el) => {
      appendedSrcs.push(el.src);
      return el;
    };

    // Standard-Theme lädt kein Metal-Bundle nach
    appState.settings.theme = "waldlichtung";
    sb.applyThemeAndAppearance();
    assert.deepEqual(appendedSrcs, [], "Standard-Theme darf mascot-metal-bundle.js nicht nachladen");

    // Im Metal-Theme ohne geladenes Bundle greift sofort der Standard-Fallback + Nachladen startet
    sb.document.documentElement.setAttribute("data-theme", "metal");
    const fallbackVariants = sb.getMascotVariantsForMood("idle");
    assert.equal(fallbackVariants[0], "data:image/png;base64,STD", "Ohne geladenes Metal-Bundle muss Standard-Pose als Fallback dienen");
    sb.loadMascotMetalBundle();
    assert.deepEqual(appendedSrcs, ["samples/mascot-metal-bundle.js"], "loadMascotMetalBundle muss gezielt das Metal-Bundle laden");
  } finally {
    sb.document.querySelector = origQuery;
    sb.document.createElement = origCreate;
    sb.document.head.appendChild = origAppend;
    sb.LAUSCHER_MASCOT_METAL_VARIANTS = prevMetalGlobal;
    sb.LAUSCHER_MASCOT_VARIANTS = prevStdGlobal;
    if (prevDataTheme === null) sb.document.documentElement.removeAttribute("data-theme");
    else sb.document.documentElement.setAttribute("data-theme", prevDataTheme);
    Object.assign(appState.settings, prevSettings);
    // Promise-Cache zurücksetzen
    vm.runInContext("_mascotMetalBundleLoad = null; _mascotHdBundleLoad = null;", sb);
  }
});

// =====================================================
runAsyncTest("Audit-Regressionen (Paket 4.2): Service Worker App-Shell + Runtime-Cache & skipWaiting-Schutz (A-11)", async () => {
  const swCode = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8");
  const listeners = {};
  const cacheStore = new Map();
  let skipWaitingCalls = 0;
  let openClientsCount = 1;
  let fetchCalls = 0;

  const makeCache = (name) => {
    if (!cacheStore.has(name)) cacheStore.set(name, new Map());
    const map = cacheStore.get(name);
    return {
      async put(key, res) { map.set(String(key), res); },
      async match(req) {
        const k = typeof req === "string" ? req : req.url;
        return map.get(k) || null;
      },
      async keys() { return [...map.keys()].map(u => ({ url: u })); },
      async delete(req) { return map.delete(typeof req === "string" ? req : req.url); }
    };
  };

  const swCtx = {
    URL,
    Map,
    Set,
    Promise,
    Array,
    Object,
    Request: function Request(url) { this.url = url; },
    self: {
      location: { origin: "https://example.test", href: "https://example.test/sw.js", toString() { return this.href; } },
      addEventListener(type, fn) { listeners[type] = fn; },
      async skipWaiting() { skipWaitingCalls += 1; },
      clients: {
        async matchAll() { return Array.from({ length: openClientsCount }, () => ({})); }
      }
    },
    caches: {
      async open(name) { return makeCache(name); },
      async keys() { return [...cacheStore.keys()]; },
      async delete(name) { return cacheStore.delete(name); }
    },
    async fetch(req) {
      fetchCalls += 1;
      const body = `resp:${typeof req === "string" ? req : req.url}`;
      return { ok: true, status: 200, body, clone() { return { ...this }; } };
    }
  };
  swCtx.globalThis = swCtx;
  vm.createContext(swCtx);
  vm.runInContext(swCode, swCtx);

  const precacheUrls = vm.runInContext("PRECACHE_URLS", swCtx);
  const runtimeKeys = vm.runInContext("RUNTIME_CACHE_KEYS", swCtx);

  // Core-Shell enthält Startdateien, aber KEINE großen Lazy-/Sample-/Sprach-Bundles
  assert.ok(precacheUrls.includes("./index.html"), "index.html muss im Core-Precache sein");
  assert.ok(precacheUrls.includes("./samples/mascot-bundle.js"), "Standard-Maskottchen muss im Core-Precache sein");
  assert.ok(precacheUrls.includes("./fonts/LauscherSans/LauscherSans-Regular.woff2"), "Aktive Schrift Regular muss im Core-Precache sein");
  assert.ok(precacheUrls.includes("./fonts/LauscherDisplay/LauscherDisplay-Bold.woff2"), "Überschriften-Schrift Display muss im Core-Precache sein");
  for (const lazyRel of [
    "./samples/piano-bundle.js",
    "./samples/mascot-hd-bundle.js",
    "./samples/mascot-metal-bundle.js",
    "./knowledge-fr.js",
    "./fonts/LauscherSans/LauscherSans-Italic.woff2"
  ]) {
    assert.ok(!precacheUrls.includes(lazyRel), `${lazyRel} darf nicht im blockierenden Core-Precache liegen`);
    assert.ok(typeof runtimeKeys[lazyRel] === "string" && runtimeKeys[lazyRel].includes("?h="), `${lazyRel} muss im hash-versionierten Runtime-Cache stehen`);
  }

  // Install mit offenem Tab darf skipWaiting() NICHT erzwingen (Version-Skew-Schutz)
  let installPromise = null;
  listeners.install({ waitUntil(p) { installPromise = p; } });
  await installPromise;
  assert.equal(skipWaitingCalls, 0, "Bei offenen Tabs darf install kein skipWaiting() erzwingen");

  // Runtime-Cache: 1. Abruf lädt vom Netz & cacht unter Hash-Key; 2. Abruf kommt direkt aus dem Cache
  const beforeFetches = fetchCalls;
  let firstResp = null;
  listeners.fetch({
    request: { method: "GET", mode: "no-cors", url: "https://example.test/samples/piano-bundle.js" },
    respondWith(p) { firstResp = p; }
  });
  const r1 = await firstResp;
  assert.equal(r1.ok, true);
  assert.equal(fetchCalls, beforeFetches + 1, "Erster Abruf eines Runtime-Assets muss vom Netz laden");

  let secondResp = null;
  listeners.fetch({
    request: { method: "GET", mode: "no-cors", url: "https://example.test/samples/piano-bundle.js" },
    respondWith(p) { secondResp = p; }
  });
  const r2 = await secondResp;
  assert.equal(r2.body, r1.body);
  assert.equal(fetchCalls, beforeFetches + 1, "Zweiter Abruf eines Runtime-Assets muss aus dem Runtime-Cache kommen");
});

// =====================================================
runTest("Audit-Regressionen (Paket 4.3): Pro-Sprache i18n-Bundles & Lazy-Loader (A-11)", () => {
  const indexHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  assert.ok(indexHtml.includes('<script src="i18n/dist/lang-de.js"></script>'), "lang-de.js muss synchron geladen werden");
  assert.ok(indexHtml.includes('<script src="i18n/dist/lang-en.js"></script>'), "lang-en.js muss synchron geladen werden");
  assert.ok(!indexHtml.includes('<script src="i18n/phrases-core.js"></script>'), "Ko-lokalisierte Quellen dürfen nicht mehr direkt in index.html geladen werden");
  for (const lazyLang of ["fr", "es", "it", "pl", "tr", "uk", "ur", "ar"]) {
    assert.ok(
      indexHtml.includes(`data-lazy-i18n="${lazyLang}" data-lazy-src="i18n/dist/lang-${lazyLang}.js"`),
      `i18n/dist/lang-${lazyLang}.js muss als lazy Platzhalter in index.html stehen`
    );
  }

  // Alle 10 Sprachen sind in der Test-Sandbox über registerCompiledLanguagePack geladen
  for (const lang of ["de", "en", "fr", "es", "it", "pl", "tr", "uk", "ur", "ar"]) {
    assert.equal(sb.isI18nLanguageLoaded(lang), true, `Sprache ${lang} muss geladen sein`);
  }

  // Lazy-Loader: für noch nicht geladene Sprache wird exakt der data-lazy-i18n-Platzhalter geladen & Callback gefeuert
  const origQuery = sb.document.querySelector;
  const origCreate = sb.document.createElement;
  const origAppend = sb.document.head.appendChild;
  const loadedScripts = [];
  let callbackLang = null;

  try {
    vm.runInContext('_loadedI18nLangs.delete("fr"); delete _i18nLazyLoads["fr"];', sb);
    assert.equal(sb.isI18nLanguageLoaded("fr"), false);
    sb.document.querySelector = (sel) => (
      sel === 'script[data-lazy-i18n="fr"][data-lazy-src]'
        ? { getAttribute: (k) => (k === "data-lazy-src" ? "i18n/dist/lang-fr.js" : null) }
        : null
    );
    sb.document.createElement = () => ({ src: "", async: false, onload: null, onerror: null, remove() {} });
    sb.document.head.appendChild = (el) => {
      loadedScripts.push(el);
      return el;
    };

    const started = sb.ensureI18nLanguageLoaded("fr", (l) => { callbackLang = l; });
    assert.equal(started, true, "Lazy-Load für noch nicht geladene Sprache muss starten");
    assert.equal(loadedScripts.length, 1);
    assert.equal(loadedScripts[0].src, "i18n/dist/lang-fr.js");
    // Simuliere abgeschlossenes Nachladen
    vm.runInContext('_loadedI18nLangs.add("fr");', sb);
    loadedScripts[0].onload();
    assert.equal(callbackLang, "fr", "Callback muss nach dem Laden mit Sprachcode aufgerufen werden");
    assert.equal(sb.ensureI18nLanguageLoaded("de"), false, "Bereits geladene Sprache (de) darf nicht nachgeladen werden");
  } finally {
    sb.document.querySelector = origQuery;
    sb.document.createElement = origCreate;
    sb.document.head.appendChild = origAppend;
    vm.runInContext('_loadedI18nLangs.add("fr"); delete _i18nLazyLoads["fr"];', sb);
  }
});

// =====================================================
runTest("Architektur (Paket 5.1): Zentrale EXERCISE_MODE_REGISTRY konsistent über alle Kataloge (A-29)", () => {
  const reg = getLex("EXERCISE_MODE_REGISTRY");
  const mixCat = getLex("MIX_MODE_CATALOG");
  const singCat = getLex("SING_MATCH_MODE_CATALOG");
  const midiCat = getLex("MIDI_PLAY_MODE_CATALOG");
  const catMap = getLex("MODE_CATEGORY_MAP");
  const nodeKeys = getLex("PRACTICE_NODE_LEVEL_SETTING");
  const explorerPolicy = getLex("EXPLORER_MODE_POLICY");
  const dailyLevels = getLex("DAILY_ROUND_MODE_LEVELS");

  const validCats = new Set(["cadence", "interval", "chords", "melody", "solfege", "rhythm", "production", "modes", "notation"]);
  const entries = Object.entries(reg);
  assert.ok(entries.length >= 35, "EXERCISE_MODE_REGISTRY muss alle Übungsmodi enthalten");

  for (const [mode, spec] of entries) {
    assert.ok(validCats.has(spec.category), `Ungültige Kategorie für ${mode}: ${spec.category}`);
    assert.ok(typeof spec.label === "string" && spec.label.length > 0, `Fehlendes Label für ${mode}`);
    assert.ok(Array.isArray(spec.levels) && spec.levels.length >= 1, `Fehlende Stufenliste für ${mode}`);
    assert.equal(typeof spec.supportsBpm, "boolean", `supportsBpm muss Boolean sein für ${mode}`);
    assert.equal(catMap[mode], spec.category, `MODE_CATEGORY_MAP für ${mode} muss aus Registry stammen`);
    if (spec.levelSettingKey) {
      assert.ok(
        Object.prototype.hasOwnProperty.call(appState.settings, spec.levelSettingKey),
        `levelSettingKey "${spec.levelSettingKey}" von ${mode} muss in state.settings existieren`
      );
    }
    if (spec.kind === "mix") assert.ok(mixCat[mode], `${mode} muss in MIX_MODE_CATALOG sein`);
    if (spec.kind === "sing") assert.ok(singCat[mode], `${mode} muss in SING_MATCH_MODE_CATALOG sein`);
    if (spec.kind === "midi") assert.ok(midiCat[mode], `${mode} muss in MIDI_PLAY_MODE_CATALOG sein`);
    if (spec.practiceNodeLevelKey) assert.equal(nodeKeys[mode], spec.practiceNodeLevelKey);
    if (typeof spec.explorerMaxLevel === "number") assert.equal(explorerPolicy.maxLevelsByMode[mode], spec.explorerMaxLevel);
    if (Array.isArray(spec.dailyRoundLevels)) {
      assert.deepEqual([...dailyLevels[mode]], [...spec.dailyRoundLevels]);
    }
  }
  assert.equal(sb.getCategoryForMode("interval-custom"), "interval");
  assert.equal(sb.getExerciseModeLevelSettingKey("prod-soundstage"), "prodSoundstageDifficulty");
  assert.equal(sb.doesExerciseModeSupportBpm("prod-soundstage"), false);
  assert.equal(sb.doesExerciseModeSupportBpm("cadence"), true);
});

// =====================================================
runTest("Architektur (Paket 5.2): js/music-utils.js & zentraler HTML-Escaper (A-29)", () => {
  assert.equal(sb.midiToNote(60), "C4");
  assert.equal(sb.midiToNote(69), "A4");
  assert.equal(sb.midiToNote(61), "C#4");
  assert.equal(sb.noteToMidi("C4"), 60);
  assert.equal(sb.noteToMidi("A4"), 69);
  assert.equal(sb.noteToMidi("F#3"), 54);
  assert.equal(sb.noteToMidi("F♯3"), 54);
  assert.equal(sb.noteToMidi("Bb2"), 46);
  assert.equal(sb.noteToMidi("E♭4"), 63);
  assert.equal(sb.noteToMidi("H3"), 59);
  assert.equal(sb.noteToMidi("ungueltig"), null);
  assert.ok(Math.abs(sb.midiToFreq(69) - 440) < 1e-9);
  assert.ok(Math.abs(sb.midiToFreq(69, 442) - 442) < 1e-9);
  assert.ok(Math.abs(sb.freqToMidi(440) - 69) < 1e-9);
  assert.ok(Math.abs(sb.freqToMidi(261.625565) - 60) < 1e-4);
  assert.equal(sb.normalizePitchClass(-1), 11);
  assert.equal(sb.formatPitchClassDisplay(11, { german: true, style: "unicode" }), "H");
  assert.equal(sb.formatPitchClassDisplay(11, { german: false, style: "unicode" }), "B");
  assert.equal(sb.escapeHtml(`<a "x"&'y'>`), "&lt;a &quot;x&quot;&amp;&#39;y&#39;&gt;");
  assert.equal(typeof sb.escapeIntervalSvgText, "undefined", "Duplikat escapeIntervalSvgText muss entfernt sein");
  assert.equal(typeof sb.escapeWhySoundHtml, "undefined", "Duplikat escapeWhySoundHtml muss entfernt sein");
});

// =====================================================
runTest("Audio: Stimmenbudget gilt bei Überlappung, Stopp erfasst auch verdrängte Stimmen und geplante Schläge", () => {
  const eng = getLex("new AudioEngine()");
  eng.rawCtx = { currentTime: 0 };
  eng.isInitialized = true;
  eng.maxGlobalVoices = 2;
  const voice = (startAt, fadeOutEnd) => ({
    startAt, fadeOutEnd, releaseAt: fadeOutEnd - 0.1,
    retire(fade, at = 0) { this.retiredAt = at; }
  });
  const early = voice(0.1, 0.5);
  const a = voice(1, 2);
  const b = voice(1.2, 1.8);
  [early, a, b].forEach(v => eng.registerVoice(v));
  assert.equal(early.retiredAt, undefined, "Keine Opfer vor dem Einsatz");
  eng.registerVoice(voice(0.8, 1.5));
  assert.equal(a.retiredAt, 1.2, "Erst beim dritten gleichzeitigen Einsatz ablösen");
  assert.equal(b.retiredAt, undefined);
  const click = tag => eng.registerScheduledPercNode({ stop() { this.stopped = true; } }, null, 0.12, tag);
  const exercise = click("playback");
  const metronome = click("metronome");
  eng.stopPlayback();
  assert.equal(a.retiredAt, 0);
  assert.ok(exercise.src.stopped);
  assert.ok(!metronome.src.stopped);
  assert.equal(eng.getProductionGainDb(undefined), 9);
  assert.equal(eng.getProductionGainDb(0), 0);
  const delays = [];
  eng.playInstrumentSample = () => {};
  eng.registerTimer = (_, ms) => delays.push(ms);
  eng.playDroneIntervalCue(["C3"], ["E4"]);
  eng.playDroneIntervalCue(["C3"], ["E4"], { delayMs: 0 });
  assert.deepEqual(delays, [1100, 0]);
  const Sample = getLex("EarLabSampledInstrument");
  const cfg = getLex("SAMPLED_STEM_CONFIG.bass");
  const bass = new Sample({ E2: { duration: 2 } }, null, cfg);
  assert.equal(bass.samples[0].midi, 28, "E2 des Bass-Packs klingt als E1");
});

runTest("Architektur & Audio-Mocks (Paket 5.3 / 5.4): Strict-Mode-Wache, Builder-Vollständigkeit & AudioEngine Voice-Budget (A-27)", () => {
  // 1. Dauerhafte Strict-Mode-Wache für alle App-JS-Dateien
  const jsFiles = [
    "app.js", "audio.js", "i18n.js", "legal.js", "version.js",
    ...fs.readdirSync(path.join(ROOT, "js")).filter(f => f.endsWith(".js")).map(f => path.join("js", f))
  ];
  for (const rel of jsFiles) {
    const head = fs.readFileSync(path.join(ROOT, rel), "utf8").split("\n").slice(0, 25).join("\n");
    assert.ok(
      head.includes('"use strict"') || head.includes("'use strict'"),
      `${rel} muss mit "use strict"; beginnen`
    );
  }

  // 2. Zerlegte Dispatch-Maps vollständig vorhanden
  const catBuilders = getLex("CATEGORY_PAGE_BUILDERS");
  for (const cat of ["cadence", "interval", "chords", "melody", "solfege", "rhythm", "production", "modes", "notation", "warmup"]) {
    assert.equal(typeof catBuilders[cat], "function", `CATEGORY_PAGE_BUILDERS.${cat} muss eine Funktion sein`);
  }
  const playHandlers = getLex("PLAY_SEQUENCE_EXACT_HANDLERS");
  for (const m of ["intonation", "prod-tone", "prod-eq-noise", "prod-soundstage", "rhythm-meter", "rhythm-dictation", "rhythm-tap", "rhythm-groove", "melody", "solfege", "interval-melodic", "interval-drone"]) {
    assert.equal(typeof playHandlers[m], "function", `PLAY_SEQUENCE_EXACT_HANDLERS["${m}"] muss eine Funktion sein`);
  }

  // 3. WebAudio-Mock-Schicht: EarLabSampledInstrument Voice-Budget & releaseAll
  const makeParam = (initial = 1) => ({
    value: initial,
    cancelScheduledValues() {},
    setValueAtTime(v) { this.value = v; },
    linearRampToValueAtTime(v) { this.value = v; },
    exponentialRampToValueAtTime(v) { this.value = v; },
    setTargetAtTime(v) { this.value = v; }
  });
  const createdSources = [];
  const mockRawCtx = {
    currentTime: 5.0,
    createGain() {
      return { gain: makeParam(1), connect() {}, disconnect() {} };
    },
    createBufferSource() {
      const src = {
        buffer: null,
        playbackRate: makeParam(1),
        onended: null,
        started: false,
        stopped: false,
        connect() {},
        disconnect() {},
        start() { this.started = true; },
        stop() { this.stopped = true; }
      };
      createdSources.push(src);
      return src;
    }
  };
  const mockTarget = { connect() {}, disconnect() {} };
  const SampledCtor = getLex("EarLabSampledInstrument");
  const sampler = new SampledCtor(
    { C4: { buffer: { duration: 4.0 }, trimOffsetSec: 0 } },
    mockTarget,
    { rawCtx: mockRawCtx, maxPolyphony: 4 }
  );
  for (let i = 0; i < 10; i++) {
    sampler.triggerAttackRelease([60 + i], 1.2, 5.0 + i * 0.05, 0.8);
    assert.ok(sampler.activeVoices.length <= 4, `Voice-Budget verletzt nach Note ${i + 1}: ${sampler.activeVoices.length} > 4`);
  }
  assert.equal(createdSources.length, 10);
  assert.ok(createdSources.slice(0, 6).every(s => s.stopped), "Verdrängte ältere Stimmen müssen gestoppt werden");
  sampler.releaseAll();
  assert.equal(sampler.activeVoices.length, 0, "releaseAll() muss alle aktiven Stimmen aufräumen");

  // 4. AudioEngine.stopPlayback(): erhöht playbackId, bricht Timer ab, stoppt Demo-Nodes & Soundstage-Busse
  const eng = getLex("new AudioEngine()");
  eng.rawCtx = mockRawCtx;
  const origSetTimeout = sb.setTimeout;
  const origClearTimeout = sb.clearTimeout;
  const clearedIds = [];
  const scheduledCallbacks = [];
  let nextTimerId = 100;
  try {
    sb.setTimeout = (fn) => {
      scheduledCallbacks.push(fn);
      return ++nextTimerId;
    };
    sb.clearTimeout = (id) => { clearedIds.push(id); };
    const idBefore = eng.playbackId;
    eng.registerTimer(() => {}, 500);
    eng.registerTimer(() => {}, 1000);
    let demoReleased = false;
    let busDisconnected = false;
    const busEntry = {
      soundstageBus: true,
      monoInput: { disconnect() { busDisconnected = true; } },
      panner: { disconnect() {} },
      outGain: { gain: makeParam(0.8), disconnect() {} },
      revSend: { disconnect() {} }
    };
    eng.activeDemoNodes.push({
      demoSampler: { releaseAll() { demoReleased = true; } }
    });
    eng.activeDemoNodes.push(busEntry);
    eng.stopPlayback();
    assert.equal(eng.playbackId, idBefore + 1, "stopPlayback() muss playbackId erhöhen");
    assert.equal(clearedIds.length, 2, "stopPlayback() muss alle registrierten Timer abbrechen");
    assert.equal(demoReleased, true, "stopPlayback() muss aktive Demo-Sampler beenden");
    assert.equal(busEntry.stopped, true, "stopPlayback() muss aktive Soundstage-Busse als gestoppt markieren");
    assert.equal(eng.activeDemoNodes.length, 0, "activeDemoNodes muss nach stopPlayback() leer sein");
    // 80-ms-Fadeout-Callback ausführen → Nodes werden getrennt
    scheduledCallbacks.slice(2).forEach(fn => fn());
    assert.equal(busDisconnected, true, "Nach dem Fadeout müssen Soundstage-Bus-Nodes getrennt werden");
  } finally {
    sb.setTimeout = origSetTimeout;
    sb.clearTimeout = origClearTimeout;
  }
});

// =====================================================
runTest("PWA-Auto-Update: aktiviert wartenden SW nur in Ruhe & schützt vor Reload-Schleifen", () => {
  const pwaState = getLex("_pwaUpdateState");
  const prevView = appState.currentView;
  const prevExam = appState.exam;
  const prevPlaying = appState.isPlaying;
  const prevSw = sb.navigator.serviceWorker;
  const ss = sb.sessionStorage;
  const posted = [];
  const fakeWorker = { postMessage(msg) { posted.push(msg); } };

  try {
    sb.navigator.serviceWorker = { controller: {} };
    ss.clear();
    pwaState.pendingWorker = fakeWorker;
    pwaState.registration = { waiting: fakeWorker };

    // Während einer Übung oder Prüfung darf KEIN Auto-Reload starten
    appState.currentView = "exercise";
    appState.isPlaying = false;
    appState.exam = null;
    assert.equal(sb.tryActivatePendingPwaUpdate(), false, "In Übung darf kein automatisches Update auslösen");
    assert.equal(posted.length, 0);

    // Auf der Startseite in Ruhe löst SKIP_WAITING aus + setzt Toast-Flag & Reload-Guard
    appState.currentView = "home";
    assert.equal(sb.tryActivatePendingPwaUpdate(), true, "Auf Startseite in Ruhe muss SKIP_WAITING ausgelöst werden");
    assert.equal(posted.length, 1);
    assert.equal(posted[0].type, "SKIP_WAITING");
    assert.equal(ss.getItem(getLex("PWA_UPDATE_TOAST_KEY")), "1");

    // Reload-Schleifen-Schutz: direkt danach darf kein zweiter Auto-Reload starten
    pwaState.pendingWorker = fakeWorker;
    assert.equal(sb.tryActivatePendingPwaUpdate(), false, "Reload-Guard muss wiederholten Auto-Reload blockieren");
    assert.equal(posted.length, 1);
  } finally {
    pwaState.pendingWorker = null;
    pwaState.registration = null;
    sb.navigator.serviceWorker = prevSw;
    appState.currentView = prevView;
    appState.exam = prevExam;
    appState.isPlaying = prevPlaying;
    ss.clear();
  }
});

runTest("practiceDayLog: protokollieren, begrenzen und bereinigen", () => {
  const stats = sb.createDefaultAchievementsData().stats;
  const ts1 = new Date(2026, 11, 6, 10, 30).getTime();
  assert.equal(sb.addPracticeDayLogEntry(stats, { mode: "interval-melodic", firstTry: true }, ts1), true);
  assert.equal(sb.addPracticeDayLogEntry(stats, { mode: "interval-melodic", firstTry: false }, ts1), true);
  assert.equal(sb.addPracticeDayLogEntry(stats, { warmup: true }, ts1), true);
  assert.equal(sb.addPracticeDayLogEntry(stats, { dailyRound: true }, ts1), true);

  const key = sb.getLocalDateKey(ts1);
  assert.deepEqual(Array.from(stats.practiceDayLog[key].modes["interval-melodic"]), [2, 1]);
  assert.equal(stats.practiceDayLog[key].warmups, 1);
  assert.equal(stats.practiceDayLog[key].dailyRound, true);

  // Sanitizer verwirft ungültige Tage/Modi und klemmt firstTry <= solved
  const clean = sb.sanitizePracticeDayLog({
    "invalid": { modes: { cadence: [2, 1] } },
    "2026-12-06": { modes: { cadence: [3, 99], "bad key!": [1, 1], empty: [0, 0] }, warmups: 2, dailyRound: true },
    "2026-12-05": { modes: {}, warmups: 0, dailyRound: false }
  });
  assert.deepEqual(Object.keys(clean), ["2026-12-06"]);
  assert.deepEqual(Object.keys(clean["2026-12-06"].modes), ["cadence"]);
  assert.deepEqual(Array.from(clean["2026-12-06"].modes.cadence), [3, 3]);
  assert.equal(clean["2026-12-06"].warmups, 2);
  assert.equal(clean["2026-12-06"].dailyRound, true);

  // Bruchteile „auf Anhieb“ (Melodie mit einzelnen falschen Tönen) bleiben auf 2 Stellen erhalten
  const partial = sb.sanitizePracticeDayLog({ "2026-12-07": { modes: { melody: [3, 1.6667] } } });
  assert.deepEqual(Array.from(partial["2026-12-07"].modes.melody), [3, 1.67]);
});

runTest("Melodie: Teilwertung pro Ton im Tages-Überblick", () => {
  const slots = (n) => Array.from({ length: n }, () => ({}));
  const melody = { type: "melody", melodySlots: slots(4), melodyStep: 0 };
  assert.equal(sb.getExerciseFirstTryCredit(melody), 1);

  // Zweiter Ton zweimal falsch, Rest auf Anhieb → 3 von 4 Tönen
  melody.melodyStep = 1;
  sb.resetExerciseStreakOnAttempt(melody);
  sb.resetExerciseStreakOnAttempt(melody);
  assert.equal(melody.hadWrongAttempt, true);
  assert.equal(sb.getExerciseFirstTryCredit(melody), 0.75);
  melody.melodyStep = 3;
  sb.resetExerciseStreakOnAttempt(melody);
  assert.equal(sb.getExerciseFirstTryCredit(melody), 0.5);

  const dictation = { type: "rhythm-dictation", rhythmSlots: slots(4), rhythmStep: 2 };
  sb.resetExerciseStreakOnAttempt(dictation);
  assert.equal(sb.getExerciseFirstTryCredit(dictation), 0.75);

  // Einteilige Aufgaben bleiben bei 0 nach einem Fehlversuch
  const single = { type: "interval-melodic" };
  sb.resetExerciseStreakOnAttempt(single);
  assert.equal(sb.getExerciseFirstTryCredit(single), 0);

  const stats = sb.createDefaultAchievementsData().stats;
  const ts = new Date(2026, 11, 7, 9, 0).getTime();
  sb.addPracticeDayLogEntry(stats, { mode: "melody", firstTry: false, firstTryCredit: 0.75 }, ts);
  sb.addPracticeDayLogEntry(stats, { mode: "melody", firstTry: true }, ts);
  sb.addPracticeDayLogEntry(stats, { mode: "melody", firstTry: false }, ts);
  assert.deepEqual(Array.from(stats.practiceDayLog[sb.getLocalDateKey(ts)].modes.melody), [3, 1.75]);
});

runTest("Klavierklang: Fokus ab Erststart, Raum und Klang bleiben unabhängig, alte Profile behalten ihre Farbe", () => {
  const fresh = sb.createDefaultProfile().pianoSound;
  const engine = getLex("new AudioEngine()");
  assert.equal(fresh.tone, "focus");
  assert.equal(fresh.character, "natural");
  assert.equal(fresh.instruments.piano, 0.06);
  assert.equal(engine.pianoReverbMix, fresh.instruments.piano);
  assert.equal(engine.getActivePianoProfile().filterHz, 7200);
  assert.equal(engine.getActivePianoProfile().releaseSec, 0.42);
  assert.equal(sb.sanitizePianoSound({ tone: "toString" }).tone, "focus");

  for (const character of ["natural", "dry", "concert"]) {
    const saved = { schemaVersion: 5, pianoSoundDefaultV2: true,
      pianoSound: { character, instruments: { piano: 0.12, guitar: 0.5 } } };
    const migrated = sb.sanitizeUserProfile(sb.migrateUserProfileSchema(saved));
    assert.equal(saved.pianoSound.tone, undefined);
    const sound = migrated.pianoSound;
    assert.equal(sound.tone, character);
    assert.equal(sound.character, character);
    assert.equal(sound.instruments.piano, 0.12);
    assert.equal(sound.instruments.guitar, 0.5);
    assert.equal(sound.legacyTone, character === "natural" ? undefined : character);
    const changed = sb.sanitizePianoSound({ ...sound, tone: "warm" });
    engine.setPianoSoundProfile(character, changed.instruments, changed.tone);
    assert.equal(engine.getActivePianoProfile().filterHz, 3800);
    assert.equal(engine.getActivePianoProfile().releaseSec, 0.94);
    assert.deepEqual({ ...engine.instrumentReverbMix }, { ...sound.instruments });
    const copy = JSON.parse(JSON.stringify({ ...migrated, pianoSound: changed }));
    const restored = sb.sanitizeUserProfile(sb.migrateUserProfileSchema(copy));
    assert.deepEqual(restored.pianoSound, changed);
    assert.equal(sb.sanitizePianoSound({ ...restored.pianoSound, tone: character }).tone, character);
    engine.setPianoSoundProfile("dry");
    assert.equal(engine.pianoTone, "warm");
    assert.equal(engine.pianoReverbMix, 0);
  }
  const old = sb.sanitizeUserProfile(sb.migrateUserProfileSchema({ schemaVersion: 5 }));
  assert.equal(old.pianoSound.tone, "natural");
  assert.equal(old.pianoSound.reverb, 0.24);
});

runTest("Raumklang-Standardwerte (Natürlich & Konzertsaal) + einmalige Migration", () => {
  const presets = getLex("STEM_REVERB_PRESETS");
  const audioPresets = getLex("STEM_REVERB_BY_CHAR");
  const expectedNatural = { piano: 0.24, guitar: 0.28, strings: 0.34, brass: 0.40, voice: 0.40, bass: 0.06 };
  const expectedConcert = { piano: 0.48, guitar: 0.60, strings: 0.66, brass: 0.80, voice: 0.74, bass: 0.16 };
  assert.deepEqual({ ...presets.natural }, expectedNatural);
  assert.deepEqual({ ...presets.concert }, expectedConcert);
  assert.deepEqual({ ...audioPresets.natural }, expectedNatural);
  assert.deepEqual({ ...audioPresets.concert }, expectedConcert);

  // Unveränderte Alt-Profile wandern einmalig auf die neuen Standards
  const migratedNat = sb.sanitizeUserProfile({
    pianoSound: {
      character: "natural",
      reverb: 0.24,
      instruments: { piano: 0.24, guitar: 0.22, strings: 0.34, brass: 0.26, voice: 0.30, bass: 0.06 }
    }
  });
  assert.deepEqual({ ...migratedNat.pianoSound.instruments }, expectedNatural);
  assert.equal(migratedNat.pianoSoundDefaultV2, true);

  const migratedConcert = sb.sanitizeUserProfile({
    pianoSound: {
      character: "concert",
      reverb: 0.48,
      instruments: { piano: 0.48, guitar: 0.42, strings: 0.56, brass: 0.46, voice: 0.52, bass: 0.16 }
    }
  });
  assert.deepEqual({ ...migratedConcert.pianoSound.instruments }, expectedConcert);

  // Manuell veränderte Werte bleiben unangetastet
  const custom = sb.sanitizeUserProfile({
    pianoSound: {
      character: "natural",
      reverb: 0.24,
      instruments: { piano: 0.24, guitar: 0.50, strings: 0.34, brass: 0.26, voice: 0.30, bass: 0.06 }
    }
  });
  assert.equal(custom.pianoSound.instruments.guitar, 0.50);
  assert.equal(custom.pianoSound.instruments.brass, 0.26);
});

runTest("Rhythmus-Rad: 9 Figuren (inkl. Synkope), 60 BPM Default & sprachabhängige Standard-Beschriftung", () => {
  const defaultBpm = getLex("RHYTHM_WHEEL_DEFAULT_BPM");
  const figures = getLex("RHYTHM_WHEEL_FIGURES");
  assert.equal(defaultBpm, 60);
  assert.equal(figures.length, 9);
  const ids = figures.map(f => f.id);
  assert.ok(ids.includes("syncopation"), "Synkope fehlt im Rhythmus-Rad");

  for (const fig of figures) {
    assert.equal(fig.onsets.length, fig.durations.length, `Onsets/Durations passen bei ${fig.id} nicht`);
    const durSum = fig.durations.reduce((a, b) => a + b, 0);
    assert.ok(Math.abs(durSum - 1) < 1e-6, `Dauernsumme ≠ 1 bei ${fig.id}: ${durSum}`);
    for (const o of fig.onsets) {
      assert.ok(o >= 0 && o < 1, `Onset außerhalb [0,1) bei ${fig.id}: ${o}`);
    }
    const svg = sb.buildRhythmWheelNotationSvg(fig.id);
    const noteMatches = svg.match(/data-rw-note="/g) || [];
    assert.equal(noteMatches.length, fig.onsets.length, `Notenkopf-Anzahl falsch bei ${fig.id}`);
  }

  assert.equal(sb.getRhythmWheelDefaultLabelMode("de"), "words");
  assert.equal(sb.getRhythmWheelDefaultLabelMode("en"), "words");
  for (const lang of ["fr", "es", "it", "pl", "tr", "uk", "ur", "ar"]) {
    assert.equal(sb.getRhythmWheelDefaultLabelMode(lang), "takadimi", `Standard für ${lang} sollte takadimi sein`);
    const modes = [...sb.getRhythmWheelAvailableModes(lang)].map(m => m.id);
    assert.deepEqual(modes, ["takadimi", "count", "kodaly"]);
  }
  assert.deepEqual([...sb.getRhythmWheelAvailableModes("de")].map(m => m.id), ["words", "count", "takadimi", "kodaly"]);
  assert.deepEqual([...sb.getRhythmWheelAvailableModes("en")].map(m => m.id), ["words", "count", "takadimi", "kodaly"]);

  const refHtml = sb.renderRhythmReferenceHTML();
  assert.ok(refHtml.includes("data-rhythm-wheel-mount"), "Mount-Container fehlt in renderRhythmReferenceHTML");
});

runTest("iOS Rand-Zurück-Geste: Erkennung, RTL & Fehlauslöser-Schutz", () => {
  // LTR: gültiger voller Wisch vom linken Rand nach rechts
  assert.equal(sb.evaluateIosEdgeBackGesture({
    startX: 10, startY: 300, endX: 110, endY: 312, durationMs: 320, viewportWidth: 390, edgeZonePx: 24, isRtl: false
  }), true, "Voller LTR-Randwisch sollte auslösen");

  // LTR: schneller Flick ab 52 px
  assert.equal(sb.evaluateIosEdgeBackGesture({
    startX: 12, startY: 300, endX: 70, endY: 306, durationMs: 180, viewportWidth: 390, edgeZonePx: 24, isRtl: false
  }), true, "Schneller LTR-Flick sollte auslösen");

  // Zu weit innen gestartet (> edgeZonePx)
  assert.equal(sb.evaluateIosEdgeBackGesture({
    startX: 40, startY: 300, endX: 160, endY: 305, durationMs: 260, viewportWidth: 390, edgeZonePx: 24, isRtl: false
  }), false, "Wisch außerhalb der Randzone darf nicht auslösen");

  // Vertikales Scrollen entlang der Kante darf nicht auslösen
  assert.equal(sb.evaluateIosEdgeBackGesture({
    startX: 10, startY: 200, endX: 90, endY: 340, durationMs: 280, viewportWidth: 390, edgeZonePx: 24, isRtl: false
  }), false, "Steil vertikaler Wisch darf nicht auslösen");

  // Zu kurz / zurückgezogen (abgebrochen)
  assert.equal(sb.evaluateIosEdgeBackGesture({
    startX: 10, startY: 300, endX: 42, endY: 302, durationMs: 350, viewportWidth: 390, edgeZonePx: 24, isRtl: false
  }), false, "Zu kurzer Wisch darf nicht auslösen");

  // RTL: rechter Rand nach links
  assert.equal(sb.evaluateIosEdgeBackGesture({
    startX: 382, startY: 300, endX: 270, endY: 308, durationMs: 300, viewportWidth: 390, edgeZonePx: 24, isRtl: true
  }), true, "RTL-Randwisch vom rechten Rand nach links sollte auslösen");
  assert.equal(sb.evaluateIosEdgeBackGesture({
    startX: 10, startY: 300, endX: 120, endY: 308, durationMs: 300, viewportWidth: 390, edgeZonePx: 24, isRtl: true
  }), false, "Linker Rand darf bei RTL nicht auslösen");

  // Fehlauslöser-Schutz auf interaktiven Widgets
  const plain = createStubElement();
  assert.equal(sb.isIosEdgeBackBlockedTarget(plain), false, "Normales Element darf nicht blockiert sein");

  const slider = createStubElement();
  slider.tagName = "INPUT";
  assert.equal(sb.isIosEdgeBackBlockedTarget(slider), true, "Input/Range-Slider muss blockiert sein");

  const svPad = createStubElement();
  svPad.setAttribute("role", "slider");
  assert.equal(sb.isIosEdgeBackBlockedTarget(svPad), true, "2D-Farbwähler (role=slider) muss blockiert sein");

  const pianoKey = createStubElement();
  pianoKey.classList.add("freeplay-kb-white");
  const pianoLabel = createStubElement();
  pianoLabel.parentElement = pianoKey;
  assert.equal(sb.isIosEdgeBackBlockedTarget(pianoLabel), true, "Klaviaturtaste (inkl. Kind-Element) muss blockiert sein");

  const nutCell = createStubElement();
  nutCell.classList.add("fb-nut-cell");
  assert.equal(sb.isIosEdgeBackBlockedTarget(nutCell), true, "Griffbrett-Sattel muss blockiert sein");

  const tapPad = createStubElement();
  tapPad.classList.add("rhythm-tap-pad");
  assert.equal(sb.isIosEdgeBackBlockedTarget(tapPad), true, "Rhythmus-Tap-Pad muss blockiert sein");

  const noSwipeEl = createStubElement();
  noSwipeEl.dataset = { noSwipe: "true" };
  assert.equal(sb.isIosEdgeBackBlockedTarget(noSwipeEl), true, "data-no-swipe='true' muss blockiert sein");

  assert.equal(sb.evaluateIosEdgeBackGesture({
    startX: 8, startY: 300, endX: 120, endY: 305, durationMs: 250, viewportWidth: 390, edgeZonePx: 24, isRtl: false, target: pianoLabel
  }), false, "Randwisch auf Klaviaturtaste darf nicht auslösen");
});

runAsyncTest("syncNativeSystemBars: Statusleiste folgt Hell/Dunkel – auch in Bonus-Themes", async () => {
  const calls = [];
  const origCap = sb.window.Capacitor;
  const origTheme = sb.document.documentElement.getAttribute("data-theme");
  const origApp = sb.document.documentElement.getAttribute("data-appearance");
  sb.window.Capacitor = {
    Plugins: {
      SystemBars: {
        setStyle(opts) {
          calls.push({ ...opts });
          return Promise.resolve();
        }
      }
    }
  };
  try {
    sb.document.documentElement.setAttribute("data-theme", "waldlichtung");
    sb.document.documentElement.setAttribute("data-appearance", "light");
    sb.syncNativeSystemBars("light");
    await Promise.resolve();
    assert.deepEqual(calls, [{ style: "LIGHT" }], "Waldlichtung hell setzt LIGHT");

    // Ohne Deko-Leiste unter der Statusleiste folgen auch die Bonus-Themes nur Hell/Dunkel
    for (const theme of ["konzertsaal", "analogstudio"]) {
      for (const look of ["light", "dark"]) {
        calls.length = 0;
        sb.document.documentElement.setAttribute("data-theme", theme);
        sb.document.documentElement.setAttribute("data-appearance", look);
        sb.syncNativeSystemBars(look);
        await Promise.resolve();
        await Promise.resolve();
        assert.deepEqual(calls, [{ style: look === "dark" ? "DARK" : "LIGHT" }], `${theme} ${look} setzt nur die Basis`);
      }
    }

    calls.length = 0;
    sb.document.documentElement.setAttribute("data-theme", "klangkosmos");
    sb.document.documentElement.setAttribute("data-appearance", "dark");
    sb.syncNativeSystemBars("dark");
    await Promise.resolve();
    assert.deepEqual(calls, [{ style: "DARK" }], "Klangkosmos dunkel setzt nur DARK");
  } finally {
    sb.window.Capacitor = origCap;
    if (origTheme !== null) sb.document.documentElement.setAttribute("data-theme", origTheme);
    if (origApp !== null) sb.document.documentElement.setAttribute("data-appearance", origApp);
  }
});

runTest("Transportleiste: Vektor-Icons statt Emojis in Solfège, Prüfung & Symbol-Übungen", () => {
  const btn = { innerHTML: "" };
  sb.setDockActionButtonContent(btn, "▶ Abspielen");
  assert.ok(btn.innerHTML.includes("dock-btn-icon-lead") && btn.innerHTML.includes('<span class="dock-btn-label">Abspielen</span>'));
  assert.equal(btn.innerHTML.includes("▶"), false);

  sb.setDockActionButtonContent(btn, "■ Stopp");
  assert.ok(btn.innerHTML.includes("dock-btn-icon-lead") && btn.innerHTML.includes('<span class="dock-btn-label">Stopp</span>'));
  assert.equal(btn.innerHTML.includes("■"), false);

  sb.setDockActionButtonContent(btn, "Nächste Frage →");
  assert.ok(btn.innerHTML.includes("dock-btn-icon-trail") && btn.innerHTML.includes('<span class="dock-btn-label">Nächste Frage</span>'));
  assert.equal(btn.innerHTML.includes("→"), false);

  sb.setDockActionButtonContent(btn, "Nächste Abfrage ⏭");
  assert.ok(btn.innerHTML.includes("dock-btn-icon-trail") && btn.innerHTML.includes('<span class="dock-btn-label">Nächste Abfrage</span>'));
  assert.equal(btn.innerHTML.includes("⏭"), false);

  // Solfège-Auflösung über updatePlayButtonUI(): kein ⏭-Emoji, sondern Vektor-Pfeil
  const origGetById = sb.document.getElementById;
  const playEl = { innerHTML: "", classList: { add() {}, remove() {}, toggle() {} } };
  const prevMode = appState.settings.mode;
  const prevAnswered = appState.solfegeAnswered;
  const prevExam = appState.exam;
  try {
    sb.document.getElementById = (id) => (id === "playBtn" ? playEl : origGetById.call(sb.document, id));
    appState.exam = null;
    appState.settings.mode = "solfege";
    appState.solfegeAnswered = true;
    sb.updatePlayButtonUI(false);
    assert.ok(playEl.innerHTML.includes("dock-btn-icon-trail"), "Solfège-Auflösung muss ein einfarbiges Vektor-Icon nutzen");
    assert.equal(playEl.innerHTML.includes("⏭"), false, "Solfège-Auflösung darf kein ⏭-Emoji enthalten");
    assert.ok(playEl.innerHTML.includes('<span class="dock-btn-label">Nächste Abfrage</span>'));
  } finally {
    sb.document.getElementById = origGetById;
    appState.settings.mode = prevMode;
    appState.solfegeAnswered = prevAnswered;
    appState.exam = prevExam;
  }
});

runTest("Schnellstart-Automatik: Einsteiger-Fallback, Als-Nächstes, Fokus/Zeit-Sortierung & Migration", () => {
  // 1. Profil-Migration für homeQuickMixMode
  const def = sb.createDefaultProfile();
  assert.equal(def.showHomeQuickMixes, false);
  assert.equal(def.homeQuickMixMode, "auto");
  const legacyEnabled = sb.sanitizeUserProfile({ showHomeQuickMixes: true });
  assert.equal(legacyEnabled.homeQuickMixMode, "custom", "Alt-Profil mit aktivem Schnellstart bleibt bei eigenen Mixen");
  const legacyDisabled = sb.sanitizeUserProfile({ showHomeQuickMixes: false });
  assert.equal(legacyDisabled.homeQuickMixMode, "auto", "Alt-Profil ohne aktiven Schnellstart startet im Auto-Modus");
  const explicitAuto = sb.sanitizeUserProfile({ showHomeQuickMixes: true, homeQuickMixMode: "auto" });
  assert.equal(explicitAuto.homeQuickMixMode, "auto");

  const prevLevelStats = appState.profile.levelStats;
  const prevFocus = appState.profile.focus;
  const prevFocuses = appState.profile.focuses;
  const prevExplorer = appState.settings.explorerMode;
  try {
    appState.settings.explorerMode = false;

    // 2. Einsteiger-Fallback (noch keine sichere Stufe) → 3 Start-Übungen, Fokus zuerst
    appState.profile.levelStats = {};
    appState.profile.focus = "rhythm";
    appState.profile.focuses = ["rhythm", "notation"];
    const starterRes = sb.getAutoQuickMixSuggestions(3);
    assert.equal(starterRes.kind, "start");
    assert.equal(starterRes.items.length, 3);
    assert.ok(starterRes.items.every(it => it.badgeKind === "start"), "Alle Einträge tragen Start-Badge");
    assert.ok(
      new Set(starterRes.items.slice(0, 2).map(it => it.category)).has("rhythm") &&
      new Set(starterRes.items.slice(0, 2).map(it => it.category)).has("notation"),
      "Beide Fokus-Kategorien belegen die ersten beiden Plätze"
    );

    // 3. Echte „Als Nächstes“-Kandidaten (5 Kategorien → max. 3, Fokus + Aktualität nach Zeit)
    const fullBits = (1 << 20) - 1;
    // levelStats in zeitlicher Einfügereihenfolge: älteste zuerst, neueste zuletzt
    appState.profile.levelStats = {
      "notation-treble:1": [20, fullBits, 20010, 3, 1, 0, 0, 0],
      "rhythm-meter:1":    [20, fullBits, 20012, 3, 1, 0, 0, 0],
      "chord-arp-up:1":    [20, fullBits, 20015, 3, 1, 0, 0, 0],
      "cadence:1:last":    [20, fullBits, 20018, 3, 1, 0, 0, 0],
      "interval-melodic:1":[20, fullBits, 20020, 3, 1, 0, 0, 0]
    };

    // Ohne speziellen Fokus (allround): die 3 zeitlich aktuellsten Übungsgebiete gewinnen
    appState.profile.focus = "allround";
    appState.profile.focuses = ["allround"];
    const byRecency = sb.getAutoQuickMixSuggestions(3);
    assert.equal(byRecency.kind, "next");
    assert.equal(byRecency.totalAvailable, 5);
    assert.deepEqual(
      Array.from(byRecency.items, it => it.key),
      ["interval-melodic:2", "cadence:2:last", "chord-arp-up:2"],
      "Ohne Fokus gewinnen die 3 zeitlich aktuellsten Als-Nächstes-Übungen"
    );

    // Mit Fokus auf Notenlesen & Rhythmus: Fokus zuerst (nach Zeit geordnet), 3. Platz = aktuellstes übriges Gebiet
    appState.profile.focus = "notation";
    appState.profile.focuses = ["notation", "rhythm"];
    const byFocusAndTime = sb.getAutoQuickMixSuggestions(3);
    assert.equal(byFocusAndTime.kind, "next");
    assert.deepEqual(
      Array.from(byFocusAndTime.items, it => it.key),
      ["rhythm-meter:2", "notation-treble:2", "interval-melodic:2"],
      "Fokus-Kategorien zuerst (nach Zeit), dritter Platz aus aktuellstem übrigen Gebiet"
    );

    // 4. Explorer-Modus blendet versteckte Kategorien (production/modes) & zu hohe Stufen aus
    appState.settings.explorerMode = true;
    appState.profile.focus = "allround";
    appState.profile.focuses = ["allround"];
    appState.profile.levelStats = {
      "prod-tone:1":       [20, fullBits, 20030, 3, 1, 0, 0, 0],
      "modes-scale:1":     [20, fullBits, 20029, 3, 1, 0, 0, 0],
      "cadence:2:last":    [20, fullBits, 20028, 3, 1, 0, 0, 0], // Stufe 3 > Explorer-Limit 2
      "interval-melodic:1":[20, fullBits, 20025, 3, 1, 0, 0, 0]
    };
    const explorerRes = sb.getAutoQuickMixSuggestions(3);
    assert.equal(explorerRes.kind, "next");
    assert.deepEqual(
      Array.from(explorerRes.items, it => it.key),
      ["interval-melodic:2"],
      "Explorer-Modus filtert Produktion, Modi und Stufen über dem Explorer-Limit heraus"
    );
  } finally {
    appState.profile.levelStats = prevLevelStats;
    appState.profile.focus = prevFocus;
    appState.profile.focuses = prevFocuses;
    appState.settings.explorerMode = prevExplorer;
  }
});

runTest("4-Stufen-Demo-System (Welle 1): Rezepte, Paradebeispiele & Stützräder-Ablauf", () => {
  assert.equal(sb.getTutorialGroupId({ type: "intonation" }), "intonation");
  assert.equal(sb.getTutorialGroupId({ type: "interval-melodic" }), "interval");
  assert.equal(sb.getTutorialGroupId({ type: "cadence" }), "cadence");
  assert.equal(sb.getTutorialGroupId({ type: "rhythm-tap" }), "rhythm-tap");

  const pilots = [
    { groupId: "interval", seed: { type: "interval-melodic", choices: ["m2", "M2", "P5", "P8"] }, minOpts: 2 },
    { groupId: "interval", seed: { type: "interval-melodic-down", choices: ["m2", "M2", "P5", "P8"] }, minOpts: 2 },
    { groupId: "interval", seed: { type: "interval-harmonic", choices: ["m2", "M2", "P5", "P8"] }, minOpts: 2 },
    { groupId: "interval", seed: { type: "interval-drone", choices: ["m2", "M2", "P5", "P8"] }, minOpts: 2 },
    { groupId: "cadence", seed: { type: "cadence", tonality: "major", choices: ["I", "IV", "V", "vi"] }, minOpts: 3 },
    { groupId: "rhythm-tap", seed: { type: "rhythm-tap", level: 1, meterKey: "4/4", readMode: false }, minOpts: 2 },
    { groupId: "intonation", seed: { type: "intonation", level: 1 }, minOpts: 2 }
  ];

  // Alle 4 Intervall-Untertypen müssen unterschiedliche Schaubilder erzeugen
  const ivRecipe = sb.getTutorialRecipe("interval");
  const ivSvgs = ["interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone"]
    .map(t => ivRecipe.lens.ideaSvg({ type: t }));
  assert.equal(new Set(ivSvgs).size, 4, "Alle 4 Intervall-Untertypen brauchen eigene Grafiken");

  for (const p of pilots) {
    const recipe = sb.getTutorialRecipe(p.groupId);
    assert.ok(recipe, `Rezept für ${p.groupId} muss existieren`);
    assert.ok(recipe.lens.ideaSvg(p.seed).includes("<svg"), `${p.groupId}: Hör-Brille-SVG fehlt`);
    const opts = recipe.lens.contrastOptions(p.seed);
    assert.ok(opts.length >= p.minOpts, `${p.groupId}: mindestens ${p.minOpts} Kontrast-Optionen erwartet`);
    assert.ok(recipe.lens.tricks(p.seed).length >= 2, `${p.groupId}: mindestens 2 Hör-Tricks erwartet`);

    const demoEx = recipe.buildCuratedExample(p.seed);
    assert.equal(demoEx.isTutorialDemo, true, `${p.groupId}: Paradebeispiel muss isTutorialDemo markieren`);
    assert.ok(demoEx.targetItem, `${p.groupId}: targetItem fehlt im Paradebeispiel`);
    if (recipe.guided.mode === "tiles") {
      assert.ok(demoEx.choices.includes(demoEx.targetItem.key), `${p.groupId}: Ziel muss in choices vorkommen`);
    } else {
      assert.ok(Array.isArray(demoEx.tapSlots) && demoEx.tapSlots.length >= 3, `${p.groupId}: tapSlots fehlen`);
    }

    assert.ok(recipe.scaffold.anchorText(demoEx).length > 4, `${p.groupId}: Stützrad-Anker fehlt`);
    assert.ok(recipe.scaffold.tipText(demoEx).length > 4, `${p.groupId}: Stützrad-Tipp fehlt`);
    assert.ok(recipe.scaffold.ahaText(demoEx).length > 4, `${p.groupId}: Aha-Brücke fehlt`);
  }

  // Stützräder-Zähler: 2 Aufgaben aktiv (2 -> 1 -> graduated -> aus), nur nach Lösung dekrementiert
  const prevView = appState.currentView;
  try {
    sb.stopExerciseTutorial({ keepPlayback: true, refreshExercise: false });
    appState.currentView = "exercise";
    sb.activateExerciseScaffold("intonation");
    const t1 = { type: "intonation", targetItem: { key: "flat" } };
    const t2 = { type: "intonation", targetItem: { key: "in" } };
    const t3 = { type: "intonation", targetItem: { key: "sharp" } };
    const t4 = { type: "intonation", targetItem: { key: "in" } };

    sb.onExerciseGeneratedForScaffold(t1);
    assert.equal(sb.getExerciseScaffoldState().active, true);
    assert.equal(sb.getExerciseScaffoldState().remaining, 2);

    // Überspringen ohne Lösung verbraucht kein Stützrad
    sb.onExerciseGeneratedForScaffold(t2);
    assert.equal(sb.getExerciseScaffoldState().remaining, 2);

    // Nach Lösung von Aufgabe 1 zählt Aufgabe 2 herunter
    sb.onExerciseSolvedForScaffold(t2, true);
    sb.onExerciseGeneratedForScaffold(t3);
    assert.equal(sb.getExerciseScaffoldState().active, true);
    assert.equal(sb.getExerciseScaffoldState().remaining, 1);
    assert.equal(sb.getExerciseScaffoldState().graduated, false);

    // Nach Lösung von Aufgabe 2 erscheint bei Aufgabe 3 die kurze Abschluss-Mitteilung („Stützräder ab!“)
    sb.onExerciseSolvedForScaffold(t3, true);
    sb.onExerciseGeneratedForScaffold(t4);
    assert.equal(sb.getExerciseScaffoldState().active, true);
    assert.equal(sb.getExerciseScaffoldState().graduated, true);

    // Nach Aufgabe 3 verschwindet die Abschluss-Mitteilung automatisch
    sb.onExerciseSolvedForScaffold(t4, true);
    assert.equal(sb.getExerciseScaffoldState().active, false);
    assert.equal(sb.getExerciseScaffoldState().graduated, false);

    // Abwechslungsreiche Abschluss-Mitteilungen: zwei aufeinanderfolgende Aufrufe wiederholen sich nicht
    const m1 = sb.pickNextGraduatedScaffoldText();
    const m2 = sb.pickNextGraduatedScaffoldText();
    assert.ok(m1.length > 8 && m2.length > 8);
    assert.notEqual(m1, m2, "Abschluss-Mitteilungen sollen abwechslungsreich variieren");
  } finally {
    sb.clearExerciseScaffold();
    appState.currentView = prevView;
  }
});

runTest("4-Stufen-Demo-System (Welle 2): Akkorde, Solfège, Notenlesen, Taktart & Groove", () => {
  assert.equal(sb.getTutorialGroupId({ type: "notation-symbols", isNotationSymbols: true }), "notation-symbols");
  assert.equal(sb.getTutorialGroupId({ type: "chord-inversions" }), "chord");
  assert.equal(sb.getTutorialGroupId({ type: "solfege" }), "solfege");
  assert.equal(sb.getTutorialGroupId({ type: "rhythm-groove" }), "rhythm-choice");

  // Akkord-Untertypen brauchen eigene Schaubilder (Arpeggio ↗/↘, Gleichzeitig, Umkehrungen)
  const chRecipe = sb.getTutorialRecipe("chord");
  const chSvgs = ["interval-chords", "chord-arp-up", "chord-arp-down", "chord-inversions"]
    .map(t => chRecipe.lens.ideaSvg({ type: t }));
  assert.equal(new Set(chSvgs).size, 4, "Alle 4 Akkord-Untertypen brauchen eigene Grafiken");
  assert.equal(chRecipe.lens.contrastOptions({ type: "chord-inversions" }).length, 3, "Umkehrungen brauchen 3 Lagen im Kontrast");

  // Solfège: 3 kontextuelle Beispiele (Zuhause, Offen, Zugkraft)
  const solRecipe = sb.getTutorialRecipe("solfege");
  assert.equal(solRecipe.lens.contrastOptions({ type: "solfege", tonality: "major" }).length, 3);
  assert.equal(solRecipe.guided.mode, "keyboard");
  const solDemo = solRecipe.buildCuratedExample({ type: "solfege", tonality: "major" });
  assert.equal(solDemo.isTutorialDemo, true);
  assert.ok(Number.isFinite(solDemo.targetItem?.midi));

  // Notenlesen: Schlüssel-Untertypen (Violin, Bass, Alt, Doppelsystem) + Symbole + Akkorde
  const nkRecipe = sb.getTutorialRecipe("notation-keys");
  const nkSvgs = ["notation-treble", "notation-bass", "notation-alto", "notation-grand"]
    .map(t => nkRecipe.lens.ideaSvg({ type: t }));
  assert.equal(new Set(nkSvgs).size, 4, "Notenlesen-Schlüssel brauchen eigene Anker-Grafiken");
  assert.equal(nkRecipe.guided.mode, "keyboard");

  const ncRecipe = sb.getTutorialRecipe("notation-chords");
  assert.ok(ncRecipe.lens.ideaSvg({}).includes("<svg"));
  const nsRecipe = sb.getTutorialRecipe("notation-symbols");
  assert.ok(nsRecipe.lens.ideaSvg({ promptKind: "symbol-to-meaning" }).includes("<svg"));
  assert.notEqual(
    nsRecipe.lens.ideaSvg({ promptKind: "symbol-to-meaning" }),
    nsRecipe.lens.ideaSvg({ promptKind: "flow-order" }),
    "Symbole & Sprungzeichen brauchen eigene Grafiken"
  );

  // Taktart & Groove: 4 Untertypen (Meter, Style, Offbeat, Micro)
  const rcRecipe = sb.getTutorialRecipe("rhythm-choice");
  const rcSeeds = [
    { type: "rhythm-meter", level: 1, choices: ["2/4", "3/4", "4/4"] },
    { type: "rhythm-groove", level: 1, grooveKind: "style" },
    { type: "rhythm-groove", level: 2, grooveKind: "offbeat" },
    { type: "rhythm-groove", level: 3, grooveKind: "micro" }
  ];
  const rcSvgs = rcSeeds.map(s => rcRecipe.lens.ideaSvg(s));
  assert.equal(new Set(rcSvgs).size, 4, "Taktart & die 3 Groove-Stufen brauchen eigene Grafiken");
  for (const s of rcSeeds) {
    const demo = rcRecipe.buildCuratedExample(s);
    assert.equal(demo.isTutorialDemo, true);
    assert.ok(demo.choices.includes(demo.targetItem.key));
  }
});

runTest("4-Stufen-Demo-System (Welle 3): Melodie, Rhythmus-Diktat, Stereobild, Produktion & Modi", () => {
  // Gruppen-Zuordnung
  assert.equal(sb.getTutorialGroupId({ type: "melody", melodyStyle: "play" }), "melody");
  assert.equal(sb.getTutorialGroupId({ type: "melody", melodyStyle: "dictation" }), "melody-dictation");
  assert.equal(sb.getTutorialGroupId({ type: "rhythm-dictation" }), "rhythm-dictation");
  assert.equal(sb.getTutorialGroupId({ type: "prod-soundstage" }), "soundstage");
  assert.equal(sb.getTutorialGroupId({ type: "prod-tone" }), "production");
  assert.equal(sb.getTutorialGroupId({ type: "prod-eq-noise" }), "production");
  assert.equal(sb.getTutorialGroupId({ type: "modes-scale" }), "modes");
  assert.equal(sb.getTutorialGroupId({ type: "modes-char" }), "modes");
  assert.equal(sb.getTutorialGroupId({ type: "modes-cadence" }), "modes");

  // Melodie & Melodie-Diktat: unterschiedliche Grafiken, multi-keyboard, kuratierte Demo-Slots
  const melRecipe = sb.getTutorialRecipe("melody");
  const melDictRecipe = sb.getTutorialRecipe("melody-dictation");
  assert.equal(melRecipe.guided.mode, "multi-keyboard");
  assert.equal(melDictRecipe.guided.mode, "multi-keyboard");
  assert.notEqual(melRecipe.lens.ideaSvg({}), melDictRecipe.lens.ideaSvg({}), "Melodie & Melodie-Diktat brauchen eigene Grafiken");
  const melDemo = melRecipe.buildCuratedExample({
    type: "melody",
    melodyStyle: "play",
    melodySlots: [{ midi: 60, syllable: "do" }, { midi: 62, syllable: "re" }, { midi: 64, syllable: "mi" }]
  });
  assert.equal(melDemo.isTutorialDemo, true);
  assert.equal(melDemo.melodySlots.length, 3);
  assert.equal(melDemo.melodySlots.every(s => !s.pitchSolved && s.rhythmSolved), true);

  const melDictDemo = melDictRecipe.buildCuratedExample({
    type: "melody",
    melodyStyle: "dictation",
    melodySlots: [
      { midi: 60, syllable: "do", rhythmKey: "quarter" },
      { midi: 62, syllable: "re", rhythmKey: "quarter" },
      { midi: 64, syllable: "mi", rhythmKey: "half" }
    ]
  });
  assert.equal(melDictDemo.isTutorialDemo, true);
  assert.equal(melDictDemo.melodyStyle, "dictation");
  assert.equal(melDictDemo.melodySlots.length, 3);
  assert.equal(melDictDemo.melodySlots.every(s => !s.pitchSolved && !s.rhythmSolved), true);

  // Rhythmus-Diktat: 3 Bausteine im Kontrast (Viertel, 2 Achtel, Pause), multi-tiles, 4 Slots
  const rdRecipe = sb.getTutorialRecipe("rhythm-dictation");
  assert.equal(rdRecipe.guided.mode, "multi-tiles");
  assert.equal(rdRecipe.lens.contrastOptions({}).length, 3, "Rhythmus-Diktat braucht 3 Grund-Bausteine inkl. Pause");
  const rdDemo = rdRecipe.buildCuratedExample({ type: "rhythm-dictation", level: 1, choices: ["quarter", "eighth2", "rest"] });
  assert.equal(rdDemo.isTutorialDemo, true);
  assert.equal(rdDemo.rhythmSlots.length, 4);
  assert.ok(rdDemo.choices.includes("rest"));

  // Stereobild: 3 Positionen (L / Mitte / R), soundstage-Modus, kuratierter Mix
  const ssRecipe = sb.getTutorialRecipe("soundstage");
  assert.equal(ssRecipe.guided.mode, "soundstage");
  assert.equal(ssRecipe.lens.contrastOptions({ level: 1 }).length, 3, "Stereobild braucht Links/Mitte/Rechts");
  const ssDemo1 = ssRecipe.buildCuratedExample({
    type: "prod-soundstage",
    level: 1,
    arrangement: { tracks: [] },
    targetPan: -0.7
  });
  assert.equal(ssDemo1.isTutorialDemo, true);
  assert.equal(ssDemo1.solved, false);

  // Produktion: 2 Unter-Typen (prod-tone vs prod-eq-noise) mit eigenen Grafiken & 3 Kontrasten
  const prodRecipe = sb.getTutorialRecipe("production");
  assert.notEqual(
    prodRecipe.lens.ideaSvg({ type: "prod-tone" }),
    prodRecipe.lens.ideaSvg({ type: "prod-eq-noise" }),
    "Sinuston & EQ-Rauschen brauchen eigene Grafiken"
  );
  assert.equal(prodRecipe.lens.contrastOptions({ type: "prod-tone" }).length, 3);
  assert.equal(prodRecipe.lens.contrastOptions({ type: "prod-eq-noise" }).length, 3);
  const prodToneDemo = prodRecipe.buildCuratedExample({ type: "prod-tone", choices: ["250", "1000", "4000"] });
  assert.equal(prodToneDemo.isTutorialDemo, true);
  assert.ok(prodToneDemo.choices.includes(prodToneDemo.targetItem.key));
  const prodEqDemo = prodRecipe.buildCuratedExample({ type: "prod-eq-noise", choices: ["250", "1000", "4000"] });
  assert.equal(prodEqDemo.isTutorialDemo, true);
  assert.ok(prodEqDemo.choices.includes(prodEqDemo.targetItem.key));

  // Tonleitern & Modi: 3 Unter-Typen (modes-scale, modes-char, modes-cadence) mit eigenen Grafiken & 3 Kontrasten
  const modeRecipe = sb.getTutorialRecipe("modes");
  const modeTypes = ["modes-scale", "modes-char", "modes-cadence"];
  const modeSvgs = modeTypes.map(t => modeRecipe.lens.ideaSvg({ type: t }));
  assert.equal(new Set(modeSvgs).size, 3, "Alle 3 Modi-Untertypen brauchen eigene Grafiken");
  for (const t of modeTypes) {
    assert.equal(modeRecipe.lens.contrastOptions({ type: t }).length, 3);
    const mDemo = modeRecipe.buildCuratedExample({
      type: t,
      choices: ["ionian", "aeolian", "dorian", "lydian"],
      targetItem: { key: "dorian", label: "Dorisch" }
    });
    assert.equal(mDemo.isTutorialDemo, true);
    assert.ok(mDemo.choices.includes(mDemo.targetItem.key));
  }
});

runTest("4-Stufen-Demo-System (Welle 4): Nachsingen (Mikrofon), Aktiv spielen (MIDI/Klaviatur) & Solfège-Mi", () => {
  // Solfège-Proberunde nutzt standardmäßig Mi (Dur) bzw. Me (Moll) als Zielton
  const solRecipe = sb.getTutorialRecipe("solfege");
  const prevSolfDiff = appState.settings.solfegeDifficulty;
  appState.settings.solfegeDifficulty = 1;
  const solDemoMajor = solRecipe.buildCuratedExample({ type: "solfege", tonality: "major" });
  assert.equal(solDemoMajor.targetItem?.key, "Mi", "Solfège-Proberunde (Dur) soll standardmäßig Mi wählen");
  appState.settings.solfegeDifficulty = 9;
  const solDemoMinor = solRecipe.buildCuratedExample({ type: "solfege", tonality: "minor" });
  assert.equal(solDemoMinor.targetItem?.key, "Me", "Solfège-Proberunde (Moll) soll standardmäßig Me wählen");
  appState.settings.solfegeDifficulty = prevSolfDiff;

  // Gruppen-Zuordnung Welle 4
  assert.equal(sb.getTutorialGroupId({ type: "sing-interval" }), "sing-match");
  assert.equal(sb.getTutorialGroupId({ type: "sing-degree" }), "sing-match");
  assert.equal(sb.getTutorialGroupId({ type: "midi-interval" }), "midi-play");
  assert.equal(sb.getTutorialGroupId({ type: "midi-chord" }), "midi-play");
  assert.equal(sb.getTutorialGroupId({ type: "midi-scale" }), "midi-play");

  // sing-match: 3 eigene Unter-Typ-Grafiken (Intervall ↗ / Intervall ↘ / Stufen) & Skip-Option ohne Mikro
  const singRecipe = sb.getTutorialRecipe("sing-match");
  assert.equal(singRecipe.guided.mode, "sing-demo");
  assert.ok(singRecipe.guided.actSkipAction, "Sing-Demo braucht stressfreie Weiter-Option ohne Mikro");
  const singSvgs = [
    singRecipe.lens.ideaSvg({ type: "sing-interval", directionSign: 1 }),
    singRecipe.lens.ideaSvg({ type: "sing-interval", directionSign: -1 }),
    singRecipe.lens.ideaSvg({ type: "sing-degree", singTask: { kind: "degree" } })
  ];
  assert.equal(new Set(singSvgs).size, 3, "Sing-Untertypen (↗ / ↘ / Stufen) brauchen eigene Grafiken");
  const singDemo = singRecipe.buildCuratedExample({
    type: "sing-interval",
    directionSign: 1,
    singTask: { kind: "interval", refMidi: 60, targetMidi: 67, taskMain: "5 ↗", taskLabel: "Reine Quinte" }
  });
  assert.equal(singDemo.isTutorialDemo, true);
  assert.equal(singDemo.isSolved, false);

  // midi-play: 5 Unter-Typ-Grafiken (Intervall ↗/↘, Akkord, Umkehrung, Tonleiter)
  const midiRecipe = sb.getTutorialRecipe("midi-play");
  assert.equal(midiRecipe.guided.mode, "midi-play");
  const midiSeeds = [
    { type: "midi-interval", midiTask: { directionSign: 1, rootMidi: 60, targetMidi: 67 } },
    { type: "midi-interval", midiTask: { directionSign: -1, rootMidi: 67, targetMidi: 60 } },
    { type: "midi-chord", midiTask: { targetMidis: [60, 64, 67], requireBassPc: null } },
    { type: "midi-chord", midiTask: { targetMidis: [64, 67, 72], requireBassPc: 4 } },
    { type: "midi-scale", midiTask: { rootMidi: 60, scaleMidis: [60, 62, 64, 65, 67, 69, 71, 72] } }
  ];
  const midiSvgs = midiSeeds.map(s => midiRecipe.lens.ideaSvg(s));
  assert.equal(new Set(midiSvgs).size, 5, "Alle 5 MIDI-Untertypen brauchen eigene Grafiken");
  for (const s of midiSeeds) {
    const mDemo = midiRecipe.buildCuratedExample(s);
    assert.equal(mDemo.isTutorialDemo, true);
    assert.equal(mDemo.isSolved, false);
    assert.equal(mDemo.midiTask.currentStep, 0);
  }
});

runTest("4-Stufen-Demo-Buttons: einheitliche Position (Sekundär links, Primär rechts, Ghost in Meta-Zeile)", () => {
  const doneActs = sb.buildTutorialDoneActions("interval");
  assert.equal(doneActs.length, 2);
  assert.ok(doneActs[0].cls.includes("is-secondary"), "Abschluss-Demo: Sekundär-Button zuerst (links)");
  assert.ok(doneActs[1].cls.includes("is-primary"), "Abschluss-Demo: Primär-Button zuletzt (rechts)");

  // Hilfs-DOM für renderTutorialCardActions & openExerciseTutorialLens (Schritte 0, 1, 2)
  const makeNode = (tag) => {
    const n = {
      tagName: String(tag || "div").toUpperCase(),
      className: "",
      textContent: "",
      children: [],
      _listeners: {},
      classList: {
        add() {},
        remove() {},
        toggle() {}
      },
      appendChild(c) { this.children.push(c); return c; },
      addEventListener(ev, fn) { this._listeners[ev] = fn; },
      querySelectorAll() { return []; },
      set innerHTML(v) { if (v === "") this.children = []; this._html = v; },
      get innerHTML() { return this._html || ""; }
    };
    return n;
  };

  const origGetById = sb.document.getElementById;
  const origCreate = sb.document.createElement;
  const prevView = appState.currentView;
  const actionsEl = makeNode("div");
  const cardEl = makeNode("div");
  const stubs = {
    exerciseTutorialCard: cardEl,
    exTutorialActions: actionsEl,
    exTutorialStepBadge: makeNode("span"),
    exTutorialDots: makeNode("div"),
    exTutorialTitle: makeNode("strong"),
    exTutorialText: makeNode("p"),
    exTutorialRichBody: makeNode("div"),
    exTutorialMascot: makeNode("div")
  };

  try {
    sb.document.getElementById = (id) => stubs[id] || null;
    sb.document.createElement = (tag) => makeNode(tag);
    appState.currentView = "exercise";
    const seedEx = { type: "interval-melodic", choices: ["m2", "M2", "P5", "P8"] };

    // Schritt 1 (Hör-Idee) mit autoOffered: Sekundär links, Primär rechts, Ghost separat in Meta-Zeile
    sb.openExerciseTutorialLens(seedEx, "interval", 0, { autoOffered: true });
    assert.equal(actionsEl.children.length, 2, "Schritt 1 (autoOffered) hat Hauptzeile + Meta-Zeile");
    const step0Row = actionsEl.children[0];
    const step0Meta = actionsEl.children[1];
    assert.equal(step0Row.className, "ex-tutorial-actions-row");
    assert.equal(step0Meta.className, "ex-tutorial-actions-meta");
    assert.ok(step0Row.children[0].className.includes("is-secondary"), "Schritt 1: Sekundär-Button links");
    assert.ok(step0Row.children[1].className.includes("is-primary"), "Schritt 1: Primär-Button rechts");
    assert.ok(step0Meta.children[0].className.includes("is-ghost"), "Schritt 1: Ghost-Link in eigener Meta-Zeile");

    // Schritt 2 (Direkt-Kontrast): Sekundär links, Primär rechts
    sb.openExerciseTutorialLens(seedEx, "interval", 1, { autoOffered: false });
    assert.equal(actionsEl.children.length, 1);
    const step1Row = actionsEl.children[0];
    assert.ok(step1Row.children[0].className.includes("is-secondary"), "Schritt 2: Zurück-Button links");
    assert.ok(step1Row.children[1].className.includes("is-primary"), "Schritt 2: Weiter-Button rechts");

    // Schritt 3 (Dein Hör-Trick): Sekundär links, Primär rechts
    sb.openExerciseTutorialLens(seedEx, "interval", 2, { autoOffered: false });
    assert.equal(actionsEl.children.length, 1);
    const step2Row = actionsEl.children[0];
    assert.ok(step2Row.children[0].className.includes("is-secondary"), "Schritt 3: Zurück-Button links");
    assert.ok(step2Row.children[1].className.includes("is-primary"), "Schritt 3: Start-CTA rechts");

    // Querformat-Bühne: setCentralStageMode behält has-detached-mascot & Coach-Klassen bei
    const stageClasses = new Set(["central-stage", "has-tutorial-coach", "is-coach-guided", "has-detached-mascot"]);
    const stageStub = {
      set className(v) {
        stageClasses.clear();
        String(v || "").split(/\s+/).filter(Boolean).forEach(c => stageClasses.add(c));
      },
      get className() { return Array.from(stageClasses).join(" "); },
      classList: {
        contains: (c) => stageClasses.has(c),
        add: (...cs) => cs.forEach(c => stageClasses.add(c)),
        remove: (...cs) => cs.forEach(c => stageClasses.delete(c)),
        toggle: (c, f) => { if (f === undefined ? !stageClasses.has(c) : f) stageClasses.add(c); else stageClasses.delete(c); }
      }
    };
    stubs.centralStageCard = stageStub;
    sb.setCentralStageMode("stage-playing");
    assert.ok(stageStub.classList.contains("has-detached-mascot"), "has-detached-mascot bleibt bei setCentralStageMode erhalten");
    assert.ok(stageStub.classList.contains("is-coach-guided"), "Coach-Klassen bleiben bei setCentralStageMode erhalten");
  } finally {
    sb.stopExerciseTutorial({ keepPlayback: true, refreshExercise: false });
    sb.document.getElementById = origGetById;
    sb.document.createElement = origCreate;
    appState.currentView = prevView;
  }
});

// =====================================================
// Gemerkte Übungen, Schema-4-Migration & mehrstufige Übe-Mixe
// =====================================================
runTest("Schema 3 → 4: Alt-Mixe werden verlustfrei migriert (gemerkte Übungen & Übungsreihen)", () => {
  const legacyProfile = {
    schemaVersion: 3,
    mixes: [
      { id: "mix_warmup", title: "Morgen-Warmup", mode: "solfege", level: 3, bpm: 0 },
      { id: "mix_custom_1", title: "Mein Diktat", mode: "cadence", level: 2, bpm: 90 }
    ]
  };
  const migrated = sb.sanitizeUserProfile(sb.migrateUserProfileSchema(legacyProfile));
  assert.equal(migrated.schemaVersion, getLex("PROFILE_SCHEMA_VERSION"));
  assert.equal(migrated.mixes.length, 2);
  assert.ok(migrated.mixes[0].steps.length >= 2, "Unveränderter Standard-Mix wird zur mehrstufigen Standard-Reihe");
  assert.equal(migrated.mixes[1].id, "mix_custom_1");
  assert.equal(migrated.mixes[1].steps.length, 1, "Eigener Alt-Mix bleibt als 1-Schritt-Mix erhalten");
  assert.equal(migrated.mixes[1].steps[0].mode, "cadence");
  assert.equal(migrated.mixes[1].steps[0].bpm, 90);
  assert.equal(migrated.savedExercises.length, 1, "Eigener Alt-Mix landet zusätzlich in savedExercises");
  assert.equal(migrated.savedExercises[0].mode, "cadence");
  assert.equal(migrated.savedExercises[0].level, 2);
  assert.equal(migrated.savedExercises[0].bpm, 90);
});

runTest("Schema 4 → 5: Frühere Maskottchen-Accessoires werden bereinigt", () => {
  const legacyProfile = {
    schemaVersion: 4,
    name: "Mila",
    companionAccessory: "headphones",
    companionAccessories: ["headphones", "beret"]
  };
  const migratedRaw = sb.migrateUserProfileSchema(legacyProfile);
  assert.equal(migratedRaw.schemaVersion, getLex("PROFILE_SCHEMA_VERSION"));
  assert.equal(Object.prototype.hasOwnProperty.call(migratedRaw, "companionAccessory"), false);
  assert.equal(Object.prototype.hasOwnProperty.call(migratedRaw, "companionAccessories"), false);

  const sanitized = sb.sanitizeUserProfile(migratedRaw);
  assert.equal(sanitized.name, "Mila");
  assert.equal(Object.prototype.hasOwnProperty.call(sanitized, "companionAccessory"), false);
  assert.equal(Object.prototype.hasOwnProperty.call(sanitized, "companionAccessories"), false);
  assert.equal(typeof sb.getMascotSVG("idle", { slot: "hero" }), "string");
});

runTest("Wissensmodul Intonation: Renderer, direkter Übungs-Link & Entdecker-Modus", () => {
  const html = sb.renderIntonationReferenceHTML();
  assert.ok(html.includes('data-play-intonation-demo="flat-25"'), "Intonations-Kapitel braucht Hörbeispiele");
  assert.ok(html.includes('data-play-intonation-demo="chord-compare"'), "Intonations-Kapitel braucht Akkord-Vergleich");
  assert.ok(html.includes('data-open-article-link="art-temperament"'), "Intonations-Kapitel verlinkt auf den Stimmungs-Artikel");

  const refTarget = getLex("KNOWLEDGE_REF_TRAIN_CATEGORY").intonation;
  assert.equal(refTarget.category, "interval");
  assert.equal(refTarget.sectionId, "intonation");

  const prevExplorer = appState.settings.explorerMode;
  try {
    appState.settings.explorerMode = false;
    const cta = sb.getTrainEarCtaHtml(refTarget);
    assert.ok(cta.includes('data-train-ear-category="interval"'), "CTA verweist auf Kategorie Intervalle");
    assert.ok(cta.includes('data-train-ear-section="intonation"'), "CTA springt direkt in die Intonations-Unterseite");

    appState.settings.explorerMode = true;
    assert.equal(sb.isTrainEarTargetAvailable("interval", "intonation"), false, "Intonation-CTA bleibt im Entdecker-Modus aus");
    assert.equal(sb.getTrainEarCtaHtml(refTarget), "");
  } finally {
    appState.settings.explorerMode = prevExplorer;
  }
});

runTest("Gemerkte Übungen: vollständige Konfiguration, Duplikaterkennung & Undo-Löschen", () => {
  const profileBackup = JSON.parse(JSON.stringify(appState.profile));
  const origUndoToast = sb.showUndoToast;
  let capturedUndo = null;
  sb.showUndoToast = (_msg, onUndo) => { capturedUndo = onUndo; };
  try {
    appState.profile.savedExercises = [];
    const cfg = {
      mode: "cadence",
      level: 2,
      bpm: 88,
      cadencePos: "random",
      keyMode: "easy",
      timeSignature: "3/4"
    };
    assert.equal(sb.isExerciseAlreadySaved(cfg), false);
    const first = sb.saveExerciseToProfile(cfg, { title: "Walzer-Kadenzen" });
    assert.ok(first.entry, "Übung muss gespeichert werden");
    assert.equal(first.alreadyExists, false);
    assert.equal(first.entry.timeSignature, "3/4");
    assert.equal(first.entry.cadencePos, "random");
    assert.equal(sb.isExerciseAlreadySaved(cfg), true, "Signatur muss Duplikat erkennen");

    const dup = sb.saveExerciseToProfile(cfg);
    assert.equal(dup.alreadyExists, true);
    assert.equal(appState.profile.savedExercises.length, 1, "Duplikat darf nicht doppelt angelegt werden");

    // Auch Sing-Match-Übung speicherbar
    const singRes = sb.saveExerciseToProfile({ mode: "sing-interval", level: 3, singIntervalDirection: "mixed" });
    assert.equal(singRes.entry?.mode, "sing-interval");
    assert.equal(singRes.entry?.singIntervalDirection, "mixed");
    assert.equal(appState.profile.savedExercises.length, 2);

    // Löschen & Rückgängig
    sb.deleteSavedExercise(first.entry.id);
    assert.equal(appState.profile.savedExercises.length, 1);
    assert.equal(typeof capturedUndo, "function");
    capturedUndo();
    assert.equal(appState.profile.savedExercises.length, 2, "Undo stellt gemerkte Übung wieder her");
  } finally {
    sb.showUndoToast = origUndoToast;
    appState.profile = profileBackup;
  }
});

runTest("Übe-Mix-Runner: Aufgaben-Schritt, Minuten-Schritt, Notenlesen-Schritt & Settings-Restore", () => {
  const profileBackup = JSON.parse(JSON.stringify(appState.profile));
  const settingsBackup = { ...appState.settings };
  const prevView = appState.currentView;
  const origSwitchView = sb.switchView;
  const origPlaySeq = sb.playSequence;
  const origOpenSummary = sb.openDailyRoundSummary;
  let lastSummary = null;
  sb.switchView = (v) => { appState.currentView = v; };
  sb.playSequence = () => {};
  sb.openDailyRoundSummary = (s) => { lastSummary = s; };
  try {
    appState.settings.mode = "cadence";
    appState.settings.difficulty = 3;
    appState.settings.autoNextAfterCorrect = false;

    const mix = sb.sanitizeMixEntry({
      id: "mix_chain_test",
      title: "Test-Kette",
      steps: [
        { mode: "interval-melodic", level: 2, bpm: 0, limitType: "tasks", limitValue: 2 },
        { mode: "rhythm-tap", level: 2, bpm: 92, limitType: "minutes", limitValue: 1 },
        { mode: "notation-treble", level: 1, bpm: 0, limitType: "tasks", limitValue: 2 }
      ]
    });
    assert.equal(mix.steps.length, 3);
    assert.ok(sb.formatMixChainSummary(mix).includes("3 Übungen"));

    const started = sb.startPracticeMix(mix, "space");
    assert.equal(started, true);
    assert.equal(sb.isPracticeMixActive(), true);
    assert.equal(appState.settings.mode, "interval-melodic");
    assert.equal(appState.settings.intervalDifficulty, 2);
    assert.ok(sb.getPracticeMixHeaderText().includes("1/3"));

    // Schritt 1: 2 Aufgaben
    const ex1 = { type: "interval-melodic", practiceMixTask: true };
    const ex2 = { type: "interval-melodic", practiceMixTask: true, hadWrongAttempt: true };
    sb.notePracticeMixSolved(ex1);
    sb.notePracticeMixSolved(ex1); // doppelt zählt nicht
    assert.equal(appState.practiceMix.doneInStep, 1);
    sb.notePracticeMixSolved(ex2);
    assert.equal(appState.practiceMix.doneInStep, 2);

    // Wechsel zu Schritt 2 (Minuten-Modus)
    assert.equal(sb.beforePracticeMixExercise(), null);
    assert.equal(appState.practiceMix.stepIdx, 1);
    assert.equal(appState.settings.mode, "rhythm-tap");
    assert.equal(appState.settings.bpm, 92);
    assert.ok(sb.getPracticeMixHeaderText().includes("1:00"));

    // 60 Sekunden simulieren (unsolved task → kein harter Abbruch, sondern timeUpInStep = true)
    const ex3 = { type: "rhythm-tap", practiceMixTask: true, isSolved: false };
    appState.currentExercise = ex3;
    for (let i = 0; i < 60; i++) sb.tickPracticeMix();
    assert.equal(appState.practiceMix.timeUpInStep, true);
    assert.ok(sb.getPracticeMixHeaderText().includes("0:00"));

    // Aktuelle Aufgabe wird gelöst → nächster beforePracticeMixExercise wechselt zu Schritt 3
    sb.notePracticeMixSolved(ex3);
    assert.equal(sb.beforePracticeMixExercise(), null);
    assert.equal(appState.practiceMix.stepIdx, 2);
    assert.equal(appState.settings.mode, "notation-treble");

    // Schritt 3: Notenlesen (2 Noten über handlePracticeMixNotationAdvance)
    const exNot = { type: "notation-treble", practiceMixTask: true, isNotationSymbols: false };
    assert.equal(sb.handlePracticeMixNotationAdvance(exNot, "correct"), false, "Nach 1. Note weiter in der Warteschlange");
    assert.equal(appState.practiceMix.doneInStep, 1);
    assert.equal(sb.handlePracticeMixNotationAdvance(exNot, "correct"), true, "Nach 2. Note ist der Mix komplett");

    assert.equal(sb.isPracticeMixActive(), false);
    assert.equal(appState.practiceMix, null);
    assert.equal(appState.settings.mode, "cadence", "Vorherige Übungseinstellungen werden exakt wiederhergestellt");
    assert.equal(appState.settings.difficulty, 3);
    assert.equal(appState.settings.autoNextAfterCorrect, false);
    assert.equal(lastSummary?.kind, "mix");
    assert.equal(lastSummary?.completed, true);
    assert.equal(lastSummary?.done, 5);
  } finally {
    if (appState.practiceMix?.active) sb.endPracticeMix({ reason: "replaced" });
    sb.switchView = origSwitchView;
    sb.playSequence = origPlaySeq;
    sb.openDailyRoundSummary = origOpenSummary;
    Object.assign(appState.settings, settingsBackup);
    appState.profile = profileBackup;
    appState.currentView = prevView;
  }
});

runTest("Lernpfade: Verweise gültig, Fortschritt abgeleitet, Schritt-Start passt zum Stufen-Schlüssel", () => {
  const paths = getLex("LEARNING_PATHS");
  const reg = getLex("EXERCISE_MODE_REGISTRY");
  const keyRe = getLex("LEVEL_STATS_KEY_RE");
  const articleIds = new Set(sb.getLocalizedKnowledgeArticles().map(a => a.id));
  assert.ok(paths.length >= 3, "Mindestens drei Lernpfade erwartet");
  const pathIds = new Set();
  for (const path of paths) {
    assert.ok(/^[a-z0-9-]{2,40}$/.test(path.id), `Ungültige Pfad-ID ${path.id}`);
    assert.ok(!pathIds.has(path.id), `Doppelte Pfad-ID ${path.id}`);
    pathIds.add(path.id);
    assert.ok(["sage", "peach", "lilac"].includes(path.accent), `Akzent fehlt: ${path.id}`);
    assert.ok(typeof path.title() === "string" && path.title().length > 0);
    assert.ok(typeof path.desc() === "string" && path.desc().length > 0);
    const stepKeys = new Set();
    for (const { step } of sb.getLearningPathSteps(path)) {
      const key = sb.getLearningPathStepKey(step);
      assert.ok(key, `Schritt ohne Schlüssel in ${path.id}: ${JSON.stringify(step)}`);
      assert.ok(!stepKeys.has(key), `Doppelter Schritt ${key} in ${path.id}`);
      stepKeys.add(key);
      if (step.kind === "practice") {
        const spec = reg[step.mode];
        assert.ok(spec, `Unbekannter Modus ${step.mode} in ${path.id}`);
        assert.ok(spec.levels.includes(step.level), `Ungültige Stufe ${step.mode}:${step.level} in ${path.id}`);
        assert.ok(keyRe.test(key), `Stufen-Schlüssel ${key} passt nicht zu levelStats`);
      } else if (step.kind === "exam") {
        assert.ok(sb.getExamPresetById(step.category, step.preset), `Unbekannte Prüfung ${step.category}/${step.preset}`);
      } else if (step.kind === "article") {
        assert.ok(articleIds.has(step.id), `Unbekannter Artikel ${step.id} in ${path.id}`);
      } else {
        assert.fail(`Unbekannte Schritt-Art ${step.kind}`);
      }
    }
  }

  // Profil-Feld: nur Format, Standard leer
  const plain = (o) => JSON.parse(JSON.stringify(o));
  assert.deepEqual(plain(sb.sanitizeLearningPathState(null)), { activeId: "", startedDay: 0 });
  assert.deepEqual(plain(sb.sanitizeLearningPathState({ activeId: "choir-fit", startedDay: 20500 })), { activeId: "choir-fit", startedDay: 20500 });
  assert.deepEqual(plain(sb.sanitizeLearningPathState({ activeId: "<x>", startedDay: 5 })), { activeId: "", startedDay: 0 });
  assert.deepEqual(plain(sb.sanitizeUserProfile({ learningPath: { activeId: "songs-by-ear", startedDay: 3 } }).learningPath), { activeId: "songs-by-ear", startedDay: 3 });

  const profileBackup = JSON.parse(JSON.stringify(appState.profile));
  const settingsBackup = { ...appState.settings };
  const origSwitchView = sb.switchView;
  const origToast = sb.showAppToast;
  const origSave = sb.saveUserProfile;
  const toasts = [];
  sb.switchView = (v) => { appState.currentView = v; };
  sb.showAppToast = (msg, variant, ms, opts) => { toasts.push({ msg, opts }); };
  sb.saveUserProfile = () => {};
  try {
    const path = sb.getLearningPathById("choir-fit");
    appState.profile.levelStats = {};
    appState.profile.examHistory = [];
    appState.profile.examRefresh = {};
    appState.profile.achievements.stats.knowledgeSeen = [];
    let prog = sb.getLearningPathProgress(path);
    assert.equal(prog.done, 0);
    assert.equal(prog.stageIdx, 0);
    assert.equal(sb.getLearningPathStepKey(prog.next.step), "solfege:1");

    // Übung „sicher“, Artikel gelesen, Prüfung bestanden → erledigt
    appState.profile.levelStats["solfege:1"] = [30, 0xFFFFF, 20500, 3, 1, 0, 20507, 0];
    appState.profile.levelStats["solfege:2"] = [4, 0xF, 20500, 1, 0, 0, 0, 0];
    appState.profile.achievements.stats.knowledgeSeen = ["article:art-functional"];
    appState.profile.examHistory = [{ categoryKey: "interval", levelId: "interval_l2", percent: 85 }];
    const steps = sb.getLearningPathSteps(path);
    assert.equal(sb.getLearningPathStepStatus(steps[0].step), "done");
    assert.equal(sb.getLearningPathStepStatus(steps[1].step), "started");
    assert.equal(sb.getLearningPathStepStatus(steps[2].step), "done");
    assert.equal(sb.getLearningPathStepStatus(steps.find(e => e.step.kind === "exam").step), "done");
    prog = sb.getLearningPathProgress(path);
    assert.equal(prog.done, 3);
    assert.equal(sb.getLearningPathStepKey(prog.next.step), "solfege:2");

    // Schritt starten: Einstellungen ergeben genau den Stufen-Schlüssel des Schritts
    for (const p of paths) {
      for (const { step } of sb.getLearningPathSteps(p)) {
        if (step.kind !== "practice") continue;
        const key = sb.getLearningPathStepKey(step);
        assert.equal(sb.launchLearningPathStep(p.id, key), true, `Start fehlgeschlagen: ${key}`);
        assert.equal(sb.getPracticeNodeKeyFromSettings(), key, `Start von ${key} stellt eine andere Stufe ein`);
        assert.equal(appState.exerciseReturnView, "path-detail");
      }
    }

    // Aktiver Pfad + Kopfzeile + Toast beim Sicher-Werden
    sb.setActiveLearningPathId("choir-fit");
    assert.equal(sb.getActiveLearningPath().id, "choir-fit");
    sb.launchLearningPathStep("choir-fit", "solfege:2");
    assert.ok(sb.getLearningPathHeaderText().includes("1"), "Kopfzeile nennt Etappe");
    sb.noteLearningPathNodeResult("solfege:2", false, true);
    assert.equal(toasts.length, 1);
    assert.ok(toasts[0].opts && typeof toasts[0].opts.onAction === "function", "Toast bietet „Weiter“");
    sb.noteLearningPathNodeResult("solfege:2", true, true);
    assert.equal(toasts.length, 1, "Bereits sichere Stufe meldet nichts");
    sb.clearLearningPathRun();
    assert.equal(sb.getLearningPathHeaderText(), "");
  } finally {
    sb.switchView = origSwitchView;
    sb.showAppToast = origToast;
    sb.saveUserProfile = origSave;
    sb.clearLearningPathRun();
    appState.profile = profileBackup;
    Object.assign(appState.settings, settingsBackup);
  }
});

runTest("Willkommens-Assistent: Sprach-Mottos in eigener Sprache & Lernpfad-Auswahl", () => {
  // Die Sprachwahl zeigt Mottos, bevor die Sprachpakete geladen sind – sie stehen deshalb in
  // APP_LANGUAGES und müssen exakt "app.tagline" aus i18n/static.js entsprechen.
  let staticSource = null;
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, "i18n/static.js"), "utf8"), {
    registerColocatedStatic: (obj) => { staticSource = obj; }
  });
  assert.ok(staticSource && staticSource["app.tagline"], "app.tagline fehlt in i18n/static.js");
  Object.values(vm.runInContext("APP_LANGUAGES", sb)).filter((cfg) => cfg.available !== false && !cfg.placeholder).forEach((cfg) => {
    assert.equal(cfg.tagline, staticSource["app.tagline"][cfg.code], `Motto für ${cfg.code} weicht von app.tagline ab`);
  });

  // Lernpfad-Auswahl: Klick wählt, zweiter Klick wählt ab
  const appState = getLex("state");
  const prevProfile = JSON.parse(JSON.stringify(appState.profile));
  const origSave = sb.saveUserProfile;
  sb.saveUserProfile = () => {};
  const listeners = {};
  const fakeBtns = [];
  const listEl = {
    set innerHTML(html) {
      fakeBtns.length = 0;
      for (const m of html.matchAll(/data-welcome-path="([^"]+)"/g)) {
        const id = m[1];
        fakeBtns.push({ dataset: { welcomePath: id }, addEventListener: (_t, fn) => { listeners[id] = fn; } });
      }
    },
    querySelectorAll: () => fakeBtns
  };
  const wrap = { classList: { toggle() {} } };
  const origGet = sb.document.getElementById;
  sb.document.getElementById = (id) => (id === "welcomePathList" ? listEl : id === "welcomePathWrap" ? wrap : origGet.call(sb.document, id));
  try {
    sb.setActiveLearningPathId("");
    sb.renderWelcomePathChoices();
    assert.equal(fakeBtns.length, sb.getAvailableLearningPaths().length);
    listeners["songs-by-ear"]();
    assert.equal(sb.getActiveLearningPath()?.id, "songs-by-ear");
    listeners["songs-by-ear"]();
    assert.equal(sb.getActiveLearningPath(), null);
  } finally {
    sb.document.getElementById = origGet;
    sb.saveUserProfile = origSave;
    appState.profile = prevProfile;
  }
});

runTest("UI: Auswahlfenster tragen die Akzentfarbe ihrer Pille (pop-accent-* = chip-*)", () => {
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const nav = fs.readFileSync(path.join(ROOT, "js/navigation.js"), "utf8");
  const listMatch = nav.match(/function closeTransientPopovers\(\) \{\s*\[([\s\S]*?)\]\.forEach/);
  assert.ok(listMatch, "closeTransientPopovers-Liste nicht gefunden");
  const pairs = [...listMatch[1].matchAll(/\["([A-Za-z]+)", "([A-Za-z]+)"\]/g)].map(m => [m[1], m[2]]);
  assert.ok(pairs.length >= 10, "zu wenige Pillen-Fenster gefunden");
  const classOf = (id) => {
    const m = html.match(new RegExp(`id="${id}"[^>]*class="([^"]+)"`)) || html.match(new RegExp(`class="([^"]+)"[^>]*id="${id}"`));
    assert.ok(m, `#${id} fehlt in index.html`);
    return m[1].split(/\s+/);
  };
  for (const [popId, btnId] of pairs) {
    const popAccent = (classOf(popId).find(c => c.startsWith("pop-accent-")) || "").replace("pop-accent-", "");
    assert.ok(popAccent, `#${popId} braucht eine pop-accent-*-Klasse`);
    // Das Ziel-Badge (Grundton-Auswahl) ist als Knopf immer Salbei
    const chipAccent = btnId === "targetBarBadge"
      ? "sage"
      : (classOf(btnId).find(c => /^chip-(sage|peach|lilac)$/.test(c)) || "").replace("chip-", "");
    assert.equal(popAccent, chipAccent, `#${popId} (${popAccent}) passt nicht zur Pille #${btnId} (${chipAccent})`);
  }
});

runTest("Wissen/Instrumente: Icons im Register, Renderer-Struktur und 10-Sprachen-Parität", () => {
  const iconPaths = getLex("LAUSCHER_ICON_PATHS");
  const modsDE = getLex("INSTRUMENT_MODULES_DATA");
  const rhythmDE = getLex("RHYTHM_INSTRUMENTS_DATA");
  assert.equal(rhythmDE.length, 12, "RHYTHM_INSTRUMENTS_DATA muss 12 Einträge enthalten");
  rhythmDE.forEach((item, idx) => {
    assert.ok(item.icon && iconPaths[item.icon], `Rhythmus-Instrument #${idx} braucht ein registriertes Icon (${item.icon})`);
    assert.ok(item.earTip && item.earTip.length > 10, `Rhythmus-Instrument #${idx} braucht einen Hör-Hinweis`);
    assert.ok(item.rhythmKey || item.ensembleKey || (Array.isArray(item.demos) && item.demos.length > 0), `Rhythmus-Instrument #${idx} braucht ein Hörbeispiel`);
  });

  const expectedMods = ["strings", "woodwinds", "brass", "keyboards", "plucked", "electronic", "ensembles"];
  expectedMods.forEach(modKey => {
    const mod = modsDE[modKey];
    assert.ok(mod, `Modul ${modKey} fehlt`);
    assert.ok(mod.icon && iconPaths[mod.icon], `Modul ${modKey} braucht ein registriertes Familien-Icon`);
    assert.ok(mod.extraBox && Array.isArray(mod.extraBox.facts) && mod.extraBox.facts.length >= 2, `Modul ${modKey} braucht extraBox.facts`);
    mod.items.forEach((item, idx) => {
      assert.ok(item.icon && iconPaths[item.icon], `${modKey}[${idx}] braucht ein registriertes Icon (${item.icon})`);
      assert.ok(item.earTip && item.earTip.length > 10, `${modKey}[${idx}] braucht einen Hör-Hinweis`);
      assert.ok(Array.isArray(item.demos) && item.demos.length >= 1, `${modKey}[${idx}] braucht mind. ein Hörbeispiel`);
    });
    const html = sb.renderInstrumentModuleHTML(modKey);
    assert.ok(html.includes("inst-icon-tile"), `${modKey} muss Icon-Kacheln rendern`);
    assert.ok(html.includes("inst-ear-tip"), `${modKey} muss Hör-Hinweise rendern`);
    if (mod.familyChart) {
      assert.ok(html.includes("inst-family-chart"), `${modKey} muss den Tonumfang-Familienvergleich rendern`);
      assert.ok(html.includes("inst-range-viz"), `${modKey} muss Tonumfang-Balken rendern`);
    }
  });

  const rhythmHtml = sb.renderRhythmInstrumentsHTML("all");
  assert.ok(rhythmHtml.includes("inst-icon-tile"), "Rhythmus-Instrumente müssen Icon-Kacheln rendern");
  assert.ok(rhythmHtml.includes("data-play-ensemble=\"ens-rhythm-section\""), "Rhythm Section muss ein Ensemble-Hörbeispiel enthalten");

  // Parität in allen 9 übersetzten knowledge-xx.js Dateien prüfen
  const langs = ["en", "fr", "es", "it", "pl", "tr", "uk", "ur", "ar"];
  const kbCtx = vm.createContext({
    console,
    window: {},
    LOCALIZED_KNOWLEDGE_BY_LANG: {}
  });
  kbCtx.registerKnowledgeBundle = (lang, bundle) => {
    kbCtx.LOCALIZED_KNOWLEDGE_BY_LANG[lang] = bundle;
  };
  for (const lang of langs) {
    const src = fs.readFileSync(path.join(ROOT, `knowledge-${lang}.js`), "utf8");
    vm.runInContext(src, kbCtx, { filename: `knowledge-${lang}.js` });
    const rList = lang === "en"
      ? vm.runInContext("RHYTHM_INSTRUMENTS_DATA_EN", kbCtx)
      : lang === "fr"
        ? vm.runInContext("RHYTHM_INSTRUMENTS_DATA_FR", kbCtx)
        : kbCtx.LOCALIZED_KNOWLEDGE_BY_LANG[lang]?.data?.rhythmInstruments;
    assert.ok(Array.isArray(rList) && rList.length === rhythmDE.length, `rhythmInstruments Länge in ${lang} weicht ab`);
    rList.forEach((it, idx) => {
      assert.ok(it.earTip && it.earTip.length > 5, `rhythmInstruments[${idx}].earTip fehlt in ${lang}`);
    });
    const mMap = lang === "en"
      ? vm.runInContext("INSTRUMENT_MODULES_DATA_EN", kbCtx)
      : lang === "fr"
        ? vm.runInContext("INSTRUMENT_MODULES_DATA_FR", kbCtx)
        : kbCtx.LOCALIZED_KNOWLEDGE_BY_LANG[lang]?.data?.instrumentModules;
    assert.ok(mMap && typeof mMap === "object", `instrumentModules fehlen in ${lang}`);
    for (const modKey of expectedMods) {
      const lm = mMap[modKey];
      const dm = modsDE[modKey];
      assert.ok(lm, `${modKey} fehlt in ${lang}`);
      assert.equal(lm.items.length, dm.items.length, `${modKey}.items Länge in ${lang} weicht ab`);
      dm.items.forEach((di, idx) => {
        const li = lm.items[idx];
        assert.ok(li.earTip && li.earTip.length > 5, `${modKey}[${idx}].earTip fehlt in ${lang}`);
        assert.equal((li.demos || []).length, (di.demos || []).length, `${modKey}[${idx}].demos Länge in ${lang} weicht ab`);
      });
      assert.ok(lm.extraBox && Array.isArray(lm.extraBox.facts) && lm.extraBox.facts.length === dm.extraBox.facts.length, `${modKey}.extraBox.facts in ${lang} weicht ab`);
      assert.equal((lm.extraBox.demos || []).length, (dm.extraBox.demos || []).length, `${modKey}.extraBox.demos Länge in ${lang} weicht ab`);
    }
  }
});

runTest("Über-Fenster: Hilfe-Knopf, Hilfe-Ansicht, Icons und Hilfe-Heroquotes", () => {
  const iconPaths = getLex("LAUSCHER_ICON_PATHS");
  const requiredIcons = ["ui-help", "nav-home", "nav-tools", "nav-knowledge", "nav-space", "ui-volume", "ui-settings"];
  requiredIcons.forEach(id => {
    assert.ok(iconPaths[id], `Icon "${id}" muss in LAUSCHER_ICON_PATHS registriert sein`);
  });

  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  assert.ok(html.includes('data-about-action="help"'), "Über-Fenster braucht einen Hilfe-Knopf (data-about-action=\"help\")");
  assert.ok(html.includes('id="aboutHelpPane"'), "Über-Fenster braucht eine Hilfe-Ansicht (#aboutHelpPane)");
  assert.ok(html.includes('id="aboutHelpBackBtn"'), "Hilfe-Ansicht braucht einen Zurück-Knopf (#aboutHelpBackBtn)");

  assert.equal(typeof sb.openAboutHelp, "function", "openAboutHelp muss definiert sein");
  assert.equal(typeof sb.closeAboutHelp, "function", "closeAboutHelp muss definiert sein");
  assert.equal(typeof sb.isAboutHelpOpen, "function", "isAboutHelpOpen muss definiert sein");
  assert.equal(typeof sb.isAboutSubPaneOpen, "function", "isAboutSubPaneOpen muss definiert sein");
  assert.equal(typeof sb.closeAboutSubPane, "function", "closeAboutSubPane muss definiert sein");

  const quotesDE = getLex("LAUSCHEBAER_QUOTES");
  const helpQuotesDE = quotesDE.filter(q => q && typeof q.text === "string" && q.text.includes("Über Lauscher") && q.text.includes("Hilfe"));
  assert.ok(helpQuotesDE.length >= 4, `Mindestens 4 Hilfe-Heroquotes erwartet, gefunden: ${helpQuotesDE.length}`);

  const langs = ["de", "en", "fr", "es", "it", "pl", "tr", "uk", "ur", "ar"];
  for (const lang of langs) {
    const packSrc = fs.readFileSync(path.join(ROOT, "i18n", "dist", `lang-${lang}.js`), "utf8");
    let captured = null;
    const ctx = vm.createContext({
      registerCompiledLanguagePack: (_code, pack) => { captured = pack; }
    });
    vm.runInContext(packSrc, ctx, { filename: `lang-${lang}.js` });
    assert.ok(captured && Array.isArray(captured.quotes), `lang-${lang}.js muss quotes enthalten`);
    assert.equal(captured.quotes.length, quotesDE.length, `Quotes-Anzahl in ${lang} weicht ab`);
    assert.ok(captured.staticStrings["about.linkHelp"], `about.linkHelp fehlt in ${lang}`);
    assert.ok(captured.staticStrings["about.helpTitle"], `about.helpTitle fehlt in ${lang}`);
    assert.ok(captured.staticStrings["about.helpTipDesc"], `about.helpTipDesc fehlt in ${lang}`);
  }
});

// =====================================================
// 11. KLANG-LABOR (FREEPLAY) & GRIFFBRETT (FRETBOARD)
// =====================================================
runTest("Klang-Labor (freeplay.js): Einzelton, Intervalle, Akkorde, Umkehrungen, Slash & Alternativen", () => {
  const st = getLex("state");
  const prevNot = st.profile.notation;
  const prevLang = st.profile.language;
  st.profile.notation = "de";
  st.profile.language = "de";
  try {
    const empty = sb.analyzeFreeplayMidis([]);
    assert.equal(empty.kind, "empty");
    assert.equal(empty.midis.length, 0);

    const a4 = sb.analyzeFreeplayMidis([69]);
    assert.equal(a4.kind, "note");
    assert.equal(a4.title, "A4");
    assert.ok(a4.sub.includes("440,0"), `A4-Frequenz erwartet, bekam: ${a4.sub}`);

    const oct = sb.analyzeFreeplayMidis([60, 72]);
    assert.equal(oct.kind, "interval");
    assert.ok(oct.title.includes("Oktave"), `Oktave erwartet, bekam: ${oct.title}`);

    const fifth = sb.analyzeFreeplayMidis([60, 67]);
    assert.equal(fifth.kind, "interval");
    assert.equal(fifth.noteRoles.length, 2);

    const power = sb.analyzeFreeplayMidis([48, 55, 60]);
    assert.equal(power.kind, "chord");
    assert.equal(power.title, "C5");
    assert.equal(power.tplId, "5");

    const cmaj = sb.analyzeFreeplayMidis([60, 64, 67]);
    assert.equal(cmaj.kind, "chord");
    assert.equal(cmaj.title, "C");
    assert.equal(cmaj.rootPc, 0);
    assert.equal(cmaj.bassPc, 0);

    const cmajFirstInv = sb.analyzeFreeplayMidis([52, 55, 60]);
    assert.equal(cmajFirstInv.kind, "chord");
    assert.equal(cmajFirstInv.title, "C/E");
    assert.equal(cmajFirstInv.rootPc, 0);
    assert.equal(cmajFirstInv.bassPc, 4);

    // G3 + F4-A4-C5 muss als Slash-Akkord F/G erkannt werden (nicht Fadd9/G)
    const fOverG = sb.analyzeFreeplayMidis([55, 65, 69, 72]);
    assert.equal(fOverG.kind, "chord");
    assert.equal(fOverG.title, "F/G");
    assert.equal(fOverG.rootPc, 5);
    assert.equal(fOverG.bassPc, 7);

    // Mehrdeutiger 4-Ton-Akkord (C6 / Am7/C) liefert echte Alternativen ohne Duplikate
    const matches = sb.findAllFreeplayChordMatches([60, 64, 67, 69]);
    assert.equal(matches.primary.title, "C6");
    assert.ok(matches.alternatives.some(a => a.symbol === "Am7/C"), "C6 muss Am7/C als Alternative anbieten");
    const altSyms = matches.alternatives.map(a => a.symbol);
    assert.equal(new Set(altSyms).size, altSyms.length, "Alternativen dürfen keine Duplikate enthalten");

    // Freier Cluster
    const cluster = sb.analyzeFreeplayMidis([60, 61, 62]);
    assert.equal(cluster.kind, "custom");

    // Enharmonik, Stufenrollen & Mini-Notensystem
    assert.equal(sb.getFreeplayPreferFlatForRoot(5, "maj"), true);
    assert.equal(sb.getFreeplayPreferFlatForRoot(0, "min"), true);
    assert.equal(sb.getFreeplayPreferFlatForRoot(7, "maj"), false);
    assert.equal(sb.getFreeplayDegreeRole(9, "dim7"), "♭♭7");
    assert.equal(sb.getFreeplayDegreeRole(1, "7b9"), "♭9");
    assert.equal(sb.getFreeplayDegreeRole(3, "7s9"), "♯9");
    assert.equal(sb.getFreeplayDegreeRole(2, "sus2"), "2");
    assert.equal(sb.getFreeplayDegreeRole(8, "aug"), "♯5");

    assert.deepEqual({ ...sb.getFreeplayMiniStaffStep(60, false) }, { diatonic: 28, acc: 0 });
    assert.deepEqual({ ...sb.getFreeplayMiniStaffStep(66, false) }, { diatonic: 31, acc: 1 });
    assert.deepEqual({ ...sb.getFreeplayMiniStaffStep(66, true) }, { diatonic: 32, acc: -1 });
  } finally {
    st.profile.notation = prevNot;
    st.profile.language = prevLang;
  }
});

runTest("Griffbrett (fretboard.js): Fingersatz, Barré, Voicing-Generator & CAGED-Skalenlagen", () => {
  const tunings = getLex("FB_TUNINGS");
  const qualities = getLex("FB_CHORD_QUALITIES");
  const scales = getLex("FB_SCALES");
  const maxFret = getLex("FB_MAX_FRET");
  const stdTuning = tunings.find(t => t.id === "standard");
  const dropDTuning = tunings.find(t => t.id === "drop_d") || tunings[1];
  assert.ok(stdTuning && dropDTuning, "Standard- und Zweitstimmung müssen existieren");

  // 1. Fingersatz & Barré-Erkennung
  const openC = sb.computeGuitarFingering([-1, 3, 2, 0, 1, 0]);
  assert.equal(openC.playable, true);
  assert.equal(openC.barre, null);
  assert.equal(openC.fingerCount, 3);

  const fBarre = sb.computeGuitarFingering([1, 3, 3, 2, 1, 1]);
  assert.equal(fBarre.playable, true);
  assert.ok(fBarre.barre && fBarre.barre.fret === 1 && fBarre.barre.fromString === 0 && fBarre.barre.toString === 5, "F-Dur braucht Voll-Barré auf Bund 1");
  assert.equal(fBarre.fingerCount, 4);

  const aShapeDoubleBarre = sb.computeGuitarFingering([-1, 3, 5, 5, 5, 3]);
  assert.equal(aShapeDoubleBarre.playable, true);
  assert.ok(aShapeDoubleBarre.barre && aShapeDoubleBarre.barre.fret === 3, "A-Form Doppel-Barré auf Bund 3 erwartet");
  assert.equal(aShapeDoubleBarre.fingerCount, 2);

  const impossible = sb.computeGuitarFingering([1, 7, -1, -1, -1, -1]);
  assert.equal(impossible.playable, false, "6-Bund-Spreizung in Lage 1 muss unspielbar sein");

  assert.equal(sb.formatFretReadout([-1, 3, 2, 0, 1, 0]), "x · 3 · 2 · 0 · 1 · 0");
  const soundingC = sb.fretsToSoundingNotes([-1, 3, 2, 0, 1, 0], stdTuning.midis);
  assert.deepEqual(Array.from(soundingC, n => n.midi), [48, 52, 55, 60, 64]);

  // 2. Voicing-Generator: Standard-, Moll-, Sept-, Powerchord- & Slash-Akkorde über Stimmungen
  const cases = [
    { root: 0, q: "maj", bass: 0, tuning: stdTuning },
    { root: 9, q: "min", bass: 9, tuning: stdTuning },
    { root: 7, q: "7",   bass: 7, tuning: stdTuning },
    { root: 5, q: "maj", bass: 5, tuning: stdTuning },
    { root: 4, q: "5",   bass: 4, tuning: stdTuning },
    { root: 0, q: "maj", bass: 4, tuning: stdTuning }, // C/E
    { root: 0, q: "maj", bass: 7, tuning: stdTuning }, // C/G
    { root: 2, q: "maj", bass: 2, tuning: dropDTuning }
  ];

  for (const tc of cases) {
    const qDef = qualities.find(x => x.id === tc.q);
    assert.ok(qDef, `Qualität ${tc.q} fehlt`);
    const chordPcs = new Set(qDef.intervals.map(i => (tc.root + i) % 12));
    const reqPcs = new Set(qDef.required.map(i => (tc.root + i) % 12));
    const voicings = sb.generateGuitarChordVoicings(tc.root, tc.q, tc.bass, tc.tuning);
    assert.ok(voicings.length >= 1, `Mindestens 1 Voicing für ${tc.root}/${tc.q}/${tc.bass} (${tc.tuning.id}) erwartet`);

    for (const v of voicings) {
      assert.equal(v.fingering.playable, true, "Jedes generierte Voicing muss spielbar sein");
      const notes = sb.fretsToSoundingNotes(v.frets, tc.tuning.midis);
      assert.ok(notes.length >= 2, "Voicing braucht mindestens 2 klingende Saiten");
      assert.equal(((notes[0].midi % 12) + 12) % 12, tc.bass, "Tiefster Ton muss exakter Basston sein");
      const pcs = new Set(notes.map(n => ((n.midi % 12) + 12) % 12));
      for (const pc of pcs) {
        assert.ok(chordPcs.has(pc) || pc === tc.bass, `Unerwartete Tonklasse ${pc} in ${tc.q}`);
      }
      for (const r of reqPcs) {
        assert.ok(pcs.has(r), `Pflicht-Tonklasse ${r} fehlt in ${tc.q}`);
      }
    }
  }

  // Kanonischer C-Dur-Griff erscheint ganz vorne
  const cVoicings = sb.generateGuitarChordVoicings(0, "maj", 0, stdTuning);
  assert.ok(cVoicings.slice(0, 2).some(v => v.frets.join(",") === "-1,3,2,0,1,0"), "Kanonischer offener C-Dur-Griff muss unter den Top-2 stehen");

  // 3. CAGED-Skalenlagen
  for (const scaleDef of scales.slice(0, 4)) {
    const boxes = sb.computeScalePositions(0, scaleDef, stdTuning);
    assert.equal(boxes.length, 5, `${scaleDef.id} muss genau 5 CAGED-Boxen liefern`);
    for (const b of boxes) {
      assert.ok(b.minFret >= 0 && b.maxFret <= maxFret && b.minFret <= b.maxFret, `Ungültiger Bundbereich in ${scaleDef.id}`);
    }
  }
});

// =====================================================
// 12. PRÜFUNGS-ENGINE (EXAM.JS) & ANTWORT-AUSWERTUNG (PLAYBACK.JS)
// =====================================================
runTest("Prüfung (exam.js): Fragenplan, Replay-Limit, Snapshots & komplette Prüfungs-Auswertung", () => {
  // 1. Fragen- und Schwierigkeitsplan
  const qPlan = sb.buildExamQuestionPlan(["interval-melodic", "interval-harmonic"], 10);
  assert.equal(qPlan.length, 10);
  assert.equal(qPlan.filter(m => m === "interval-melodic").length, 5);
  assert.equal(qPlan.filter(m => m === "interval-harmonic").length, 5);
  assert.equal(sb.buildExamQuestionPlan(["cadence"], 999).length, 50, "Maximale Fragenzahl auf 50 begrenzt");

  const dPlan = sb.buildExamDifficultyPlan([1, 2, 3], 9);
  assert.equal(dPlan.length, 9);
  assert.equal(dPlan.filter(d => d === 1).length, 3);
  assert.equal(dPlan.filter(d => d === 2).length, 3);
  assert.equal(dPlan.filter(d => d === 3).length, 3);
  assert.equal(sb.buildExamDifficultyPlan([], 10), null);

  // 2. Badges & Formatierung
  const b100 = sb.getLauschebaerExamBadge(100);
  const b50 = sb.getLauschebaerExamBadge(50);
  assert.ok(b100 && b100.title && b50 && b50.title && b100.title !== b50.title, "Prüfungs-Badges müssen sich nach Prozent unterscheiden");

  // 3. Replay-Limit, 1-Versuch-Regel & completeCategoryExam mit vollständigem Zustands-Restore
  const st = getLex("state");
  const origGetById = sb.document.getElementById;
  const stubEls = new Map();
  const backupProfile = JSON.stringify(st.profile);
  const backupSettings = JSON.stringify(st.settings);
  const backupExam = st.exam;
  const backupEx = st.currentExercise;
  const backupView = st.currentView;
  try {
    sb.document.getElementById = (id) => {
      if (typeof id === "string" && id.startsWith("barCard_")) return null;
      if (!stubEls.has(id)) {
        const el = createStubElement();
        el.id = id;
        el.remove = () => {};
        stubEls.set(id, el);
      }
      return stubEls.get(id);
    };
    st.profile.examHistory = [];
    st.exam = {
      active: true,
      categoryKey: "interval",
      levelId: "interval_l1",
      levelNumber: 1,
      feedbackMode: "immediate",
      maxReplays: 2,
      currentPromptPlayedOnce: false,
      currentReplaysUsed: 0,
      currentAnswered: false,
      currentIdx: 0,
      totalQuestions: 3,
      plan: ["interval-melodic", "interval-harmonic", "interval-chords"],
      difficultyPlan: null,
      questions: [],
      startedWallMs: Date.now() - 12000,
      savedSettingsSnapshot: JSON.parse(backupSettings)
    };

    // Erstes Abspielen zählt nicht als Wiederholung; danach max. 2 Replays
    assert.equal(sb.tryConsumeExamReplay(), true);
    assert.equal(st.exam.currentPromptPlayedOnce, true);
    assert.equal(st.exam.currentReplaysUsed, 0);
    assert.equal(sb.tryConsumeExamReplay(), true);
    assert.equal(st.exam.currentReplaysUsed, 1);
    assert.equal(sb.tryConsumeExamReplay(), true);
    assert.equal(st.exam.currentReplaysUsed, 2);
    assert.equal(sb.tryConsumeExamReplay(), false, "3. Replay bei maxReplays=2 muss blockiert werden");

    // Unbegrenzte Wiederholungen (maxReplays = 0)
    st.exam.maxReplays = 0;
    assert.equal(sb.tryConsumeExamReplay(), true);

    // Frage 1: Richtig beantworten + 1-Versuch-Sperre prüfen
    st.exam.maxReplays = 2;
    st.settings.mode = "interval-melodic";
    st.settings.intervalDifficulty = 1;
    sb.generateExercise();
    const ex1 = st.currentExercise;
    assert.ok(ex1 && ex1.targetItem?.key, "Prüfungsfrage 1 muss generiert werden");
    const snap1 = sb.buildExamChoiceSnapshot(ex1, ex1.targetItem.key);
    assert.ok(snap1 && snap1.type === "interval-melodic" && snap1.targetKey === ex1.targetItem.key, "Snapshot für Intervall-Frage erwartet");

    sb.handleExamChoiceAnswer(ex1, ex1.targetItem.key, null);
    assert.equal(st.exam.currentAnswered, true);
    assert.equal(st.exam.questions.length, 1);
    assert.equal(st.exam.questions[0].status, "correct");
    assert.equal(sb.tryConsumeExamReplay(), false, "Nach Antwort darf kein Replay mehr laufen");

    // Zweiter Klick auf dieselbe Prüfungsfrage darf nichts doppelt werten
    const wrong1 = ex1.choices.find(c => c !== ex1.targetItem.key);
    sb.handleExamChoiceAnswer(ex1, wrong1, null);
    assert.equal(st.exam.questions.length, 1, "1-Versuch-Regel: zweiter Klick ignoriert");

    // Frage 2: Falsch beantworten
    st.exam.currentIdx = 1;
    st.exam.currentAnswered = false;
    st.settings.mode = "interval-chords";
    sb.generateExercise();
    const ex2 = st.currentExercise;
    const wrong2 = ex2.choices.find(c => c !== ex2.targetItem.key);
    sb.handleExamChoiceAnswer(ex2, wrong2, null);
    assert.equal(st.exam.questions.length, 2);
    assert.equal(st.exam.questions[1].status, "wrong");
    assert.equal(st.exam.questions[1].score, 0);

    // Frage 3: Richtig beantworten (Cadence-Snapshot ebenfalls mitprüfen)
    st.exam.currentIdx = 2;
    st.exam.currentAnswered = false;
    st.settings.mode = "cadence";
    sb.generateExercise();
    const ex3 = st.currentExercise;
    const snap3 = sb.buildExamChoiceSnapshot(ex3, ex3.targetItem.key);
    assert.ok(snap3 && snap3.type === "cadence" && Array.isArray(snap3.bars), "Cadence-Snapshot erwartet");
    sb.handleExamChoiceAnswer(ex3, ex3.targetItem.key, null);
    assert.equal(st.exam.questions.length, 3);

    // Abschließen: 2 von 3 richtig = 67 %
    sb.completeCategoryExam();
    assert.equal(st.exam, null, "completeCategoryExam muss state.exam aufräumen");
    assert.equal(st.profile.examHistory.length, 1, "Prüfung muss im Verlauf landen");
    const entry = st.profile.examHistory[0];
    assert.equal(entry.totalQuestions, 3);
    assert.equal(entry.correctCount, 2);
    assert.equal(entry.wrongCount, 1);
    assert.equal(entry.percent, 67);
    assert.equal(entry.moduleBreakdown.length, 3, "Alle 3 Modi müssen im Breakdown erscheinen");
  } finally {
    sb.document.getElementById = origGetById;
    st.profile = JSON.parse(backupProfile);
    Object.assign(st.settings, JSON.parse(backupSettings));
    st.exam = backupExam;
    st.currentExercise = backupEx;
    st.currentView = backupView;
    sb.clearActiveExamSession();
  }
});

runTest("Antwort-Auswertung (playback.js): handleAnswer für Fehler, 2. Versuch, Erstversuch-Streak & Nur-Hören", () => {
  const st = getLex("state");
  const origGetById = sb.document.getElementById;
  const stubEls = new Map();
  const backupProfile = JSON.stringify(st.profile);
  const backupSettings = JSON.stringify(st.settings);
  const backupStreak = JSON.stringify(st.streakState || {});
  const backupListenOnly = JSON.stringify(st.listenOnly || {});
  const backupExam = st.exam;
  try {
    sb.document.getElementById = (id) => {
      if (typeof id === "string" && id.startsWith("barCard_")) return null;
      if (!stubEls.has(id)) {
        const el = createStubElement();
        el.id = id;
        el.remove = () => {};
        stubEls.set(id, el);
      }
      return stubEls.get(id);
    };
    st.exam = null;
    st.listenOnly = { active: false, phase: "idle", token: 0 };
    st.streakState = { count: 2, best: 2, milestone: 0 };
    st.settings.mode = "interval-melodic";
    st.settings.intervalDifficulty = 2;
    st.settings.autoNextAfterCorrect = false;
    st.settings.loop = false;
    sb.clearSessionReviewMemory();

    // 1. Erst falsch, dann richtig → Streak zurückgesetzt, kein Erstversuch-Kredit
    sb.generateExercise();
    const ex1 = st.currentExercise;
    const wrongKey = ex1.choices.find(c => c !== ex1.targetItem.key);
    assert.ok(wrongKey, "Falsche Auswahlmöglichkeit muss existieren");

    sb.handleAnswer(wrongKey, null);
    assert.equal(Boolean(ex1.isSolved), false, "Falsche Antwort darf Aufgabe nicht als gelöst markieren");
    assert.equal(st.lastAnswerWasWrong, true);
    assert.equal(st.wrongAnswerData?.target?.key, ex1.targetItem.key);
    assert.equal(st.wrongAnswerData?.chosen?.key, wrongKey);
    assert.equal(st.streakState.count, 0, "Falsche Antwort muss Streak auf 0 setzen");
    assert.equal(sb.getExerciseFirstTryCredit(ex1), 0, "Nach Fehlversuch kein Erstversuch-Kredit");

    sb.handleAnswer(ex1.targetItem.key, null);
    assert.equal(ex1.isSolved, true, "Richtige Antwort im 2. Versuch löst die Aufgabe");
    assert.equal(st.exerciseSolved, true);
    assert.equal(st.streakState.count, 0, "2. Versuch darf Streak nicht erhöhen");

    // 2. Neue Aufgabe direkt im 1. Versuch richtig → Streak steigt exakt 1× (Doppelklick-geschützt)
    sb.generateExercise();
    const ex2 = st.currentExercise;
    sb.handleAnswer(ex2.targetItem.key, null);
    assert.equal(ex2.isSolved, true);
    assert.equal(st.streakState.count, 1, "Erstversuch richtig muss Streak auf 1 erhöhen");
    sb.handleAnswer(ex2.targetItem.key, null);
    assert.equal(st.streakState.count, 1, "Zweiter Klick auf gelöste Aufgabe darf Streak nicht doppelt zählen");

    // 3. Nur-Hören-Modus löst Aufgabe ohne Streak oder Review-Speicher zu verändern
    sb.generateExercise();
    const ex3 = st.currentExercise;
    st.listenOnly = { active: true, phase: "prompt", token: 42 };
    sb.handleAnswer(ex3.targetItem.key, null, { fromListenOnly: true });
    assert.equal(ex3.isSolved, true);
    assert.equal(st.listenOnly.phase, "reveal");
    assert.equal(st.streakState.count, 1, "Nur-Hören darf Streak nicht verändern");
  } finally {
    sb.document.getElementById = origGetById;
    st.profile = JSON.parse(backupProfile);
    Object.assign(st.settings, JSON.parse(backupSettings));
    st.streakState = JSON.parse(backupStreak);
    st.listenOnly = JSON.parse(backupListenOnly);
    st.exam = backupExam;
    sb.clearSessionReviewMemory();
  }
});

// =====================================================
// 13. WERKZEUGE & PITCH-CAPTURE (WARMUP, PITCH, METRONOM, CAPO, TEMPO)
// =====================================================
runTest("Einsingen (warmup.js): Presets, Tonart-Fortschreitung, Bass-Register & Restzeit", () => {
  const presets = getLex("WARMUP_PRESETS");
  const catalog = getLex("WARMUP_STEP_CATALOG");
  assert.ok(Array.isArray(presets) && presets.length >= 4, "WARMUP_PRESETS müssen gefüllt sein");

  for (const p of presets) {
    const steps = sb.getWarmupStepsForPreset(p.id);
    assert.ok(steps.length > 0, `Preset ${p.id} braucht Schritte`);
    for (const s of steps) {
      assert.ok(catalog[s.id], `Unbekannte Warmup-Schritt-ID "${s.id}" in Preset "${p.id}"`);
      const dur = sb.getWarmupRoundDurationSec(s, 96);
      assert.ok(Number.isFinite(dur) && dur > 0, `Runden-Dauer für ${s.id} muss > 0 sein`);
      assert.ok(sb.getWarmupStepRoundCount(s) >= 1, `Rundenzahl für ${s.id} muss >= 1 sein`);
    }
  }

  // Grundton-Berechnung inkl. Stimmlage, Offset, Transposition & Clamping (36..82)
  const step = { keyOffsets: [0, 2, 4] };
  const t0 = sb.getWarmupTonicMidi(step, 0, { voiceRange: "mixed", transposeShift: 0 });
  const t2 = sb.getWarmupTonicMidi(step, 2, { voiceRange: "mixed", transposeShift: 0 });
  assert.equal(t2 - t0, 4, "keyOffset[2] muss 4 Halbtöne über keyOffset[0] liegen");
  assert.equal(sb.getWarmupTonicMidi(step, 0, { voiceRange: "low", transposeShift: -50 }), 36, "Untergrenze 36 (C2)");
  assert.equal(sb.getWarmupTonicMidi(step, 0, { voiceRange: "high", transposeShift: 50 }), 82, "Obergrenze 82 (Bb5)");

  // Tiefes Bass-Register für Atemführung immer in 36..47
  for (const m of [24, 36, 48, 60, 71, 84]) {
    const b = sb.getWarmupBreathBaseMidi(m);
    assert.ok(b >= 36 && b <= 47, `Atem-Bass ${b} für MIDI ${m} außerhalb 36..47`);
    assert.equal(b % 12, ((m % 12) + 12) % 12, "Tonklasse muss beim Oktavieren erhalten bleiben");
  }

  // Restzeit sinkt monoton & ist bei completed 0
  const presetId = presets[0].id;
  const remStart = sb.getWarmupRemainingSec({ presetId, bpm: 96, stepIndex: 0, keyOffsetIndex: 0, status: "running" });
  const remMid = sb.getWarmupRemainingSec({ presetId, bpm: 96, stepIndex: 1, keyOffsetIndex: 0, status: "running" });
  const remDone = sb.getWarmupRemainingSec({ presetId, bpm: 96, stepIndex: 0, keyOffsetIndex: 0, status: "completed" });
  assert.ok(remStart > remMid && remMid > 0, `Restzeit muss sinken (Start=${remStart}, Mitte=${remMid})`);
  assert.equal(remDone, 0);

  // Enharmonik Dur vs. Moll
  assert.equal(sb.getWarmupKeyNameFromMidi(60, "major").preferFlat, false);
  assert.equal(sb.getWarmupKeyNameFromMidi(60, "minor").preferFlat, true);
});

runTest("Mikrofon-Pitch-Analyse (pitch-capture.js): Fehler-Mapping, Median-Sprung & Gate/Sinus-Erkennung", () => {
  // 1. Fehler-Mapping
  assert.equal(sb.mapPitchCaptureError({ name: "NotAllowedError" }), "denied");
  assert.equal(sb.mapPitchCaptureError({ name: "SecurityError" }), "denied");
  assert.equal(sb.mapPitchCaptureError({ code: "PERMISSION_DENIED" }), "denied");
  assert.equal(sb.mapPitchCaptureError({ name: "NotFoundError" }), "notfound");
  assert.equal(sb.mapPitchCaptureError({ name: "OverconstrainedError" }), "notfound");
  assert.equal(sb.mapPitchCaptureError({ name: "AbortError" }), "failed");

  // 2. Median-Filter glättet kleine Schwankungen, springt aber bei > 1,5 Halbtönen sofort
  sb.resetPitchCaptureTracking();
  assert.equal(sb.pushPitchCaptureMedian(60.0), 60.0);
  assert.equal(sb.pushPitchCaptureMedian(60.8), 60.8);
  assert.equal(sb.pushPitchCaptureMedian(60.1), 60.1, "Median aus [60.0, 60.8, 60.1] muss 60.1 sein");
  assert.equal(sb.pushPitchCaptureMedian(67.0), 67.0, "Sprung > 1,5 Halbtöne muss Ring sofort zurücksetzen");

  // 3. Gate, Floor-Freeze & synthetischer Sinuston (A4 = 440 Hz = MIDI 69)
  sb.resetPitchCaptureTracking();
  const frames = [];
  sb.setPitchCaptureListener(f => frames.push(f));
  try {
    const sr = 48000;
    const len = 4096;
    const silence = new Float32Array(len);

    // Eingefrorenes Grundrauschen bewegt sich bei Stille nicht
    sb.setPitchCaptureFloorFrozen(true);
    const floorBefore = sb.getPitchCaptureFloorDb();
    sb.analyzePitchCaptureBuffer(silence, sr);
    assert.equal(sb.getPitchCaptureFloorDb(), floorBefore, "Eingefrorenes Grundrauschen darf sich nicht ändern");
    assert.equal(frames[frames.length - 1].voiced, false, "Stille darf nicht als voiced erkannt werden");

    // Sauberer 440-Hz-Sinus öffnet Gate und erkennt MIDI 69
    sb.setPitchCaptureFloorFrozen(false);
    const sineA4 = new Float32Array(len);
    for (let i = 0; i < len; i++) {
      sineA4[i] = 0.25 * Math.sin(2 * Math.PI * 440 * i / sr);
    }
    sb.analyzePitchCaptureBuffer(sineA4, sr);
    const voicedFrame = frames[frames.length - 1];
    assert.equal(voicedFrame.voiced, true, "440-Hz-Sinus muss das Gate öffnen und erkannt werden");
    assert.ok(Math.abs(voicedFrame.midi - 69) < 0.25, `MIDI ~69 erwartet, bekam ${voicedFrame.midi}`);
    assert.ok(voicedFrame.clarity >= 0.8, `Hohe Clarity erwartet, bekam ${voicedFrame.clarity}`);

    // Danach Stille schließt das Gate wieder
    sb.analyzePitchCaptureBuffer(silence, sr);
    assert.equal(frames[frames.length - 1].voiced, false, "Stille nach Ton muss Gate wieder schließen");
  } finally {
    sb.setPitchCaptureListener(null);
    sb.setPitchCaptureFloorFrozen(false);
    sb.resetPitchCaptureTracking();
  }
});

runTest("Metronom (metronome.js): Beat-Zyklus, Tempo-Bezeichnungen & Tap-Tempo-Glättung", () => {
  // 1. Beat-Zustandszyklus
  assert.equal(sb.cycleMetronomeBeatState("normal"), "accent");
  assert.equal(sb.cycleMetronomeBeatState("accent"), "muted");
  assert.equal(sb.cycleMetronomeBeatState("muted"), "normal");

  // 2. Tempo-Bezeichnungen über alle Bereiche
  const st = getLex("state");
  const prevLang = st.profile.language;
  st.profile.language = "de";
  try {
    assert.ok(sb.getMetronomeTempoMarking(44).startsWith("Largo"));
    assert.ok(sb.getMetronomeTempoMarking(60).startsWith("Adagio"));
    assert.ok(sb.getMetronomeTempoMarking(80).startsWith("Andante"));
    assert.ok(sb.getMetronomeTempoMarking(100).startsWith("Moderato"));
    assert.ok(sb.getMetronomeTempoMarking(120).startsWith("Allegretto"));
    assert.ok(sb.getMetronomeTempoMarking(150).startsWith("Allegro"));
    assert.ok(sb.getMetronomeTempoMarking(180).startsWith("Vivace"));
    assert.ok(sb.getMetronomeTempoMarking(210).startsWith("Presto"));
  } finally {
    st.profile.language = prevLang;
  }

  // 3. Tap-Tempo: erster Tap, Prellschutz, 120 BPM, Ausreißer-Trimming, Timeout & Ring-Limit
  let r = sb.computeTapTempoFromHistory([], 1000);
  assert.equal(r.bpm, null);
  assert.equal(r.tapCount, 1);

  const bounce = sb.computeTapTempoFromHistory(r.timestamps, 1050);
  assert.equal(bounce.ignoredBounce, true, "Taps < 110 ms müssen als Preller ignoriert werden");
  assert.equal(bounce.tapCount, 1);

  r = sb.computeTapTempoFromHistory(r.timestamps, 1500);
  assert.equal(r.bpm, 120, "500 ms Abstand muss exakt 120 BPM ergeben");

  // Ausreißer-Bereinigung ab 4 Intervallen: [500, 300, 900, 500] → Min(300) & Max(900) raus → 500 ms = 120 BPM
  const outlier = sb.computeTapTempoFromHistory([1000, 1500, 1800, 2700], 3200);
  assert.equal(outlier.bpm, 120, `Ausreißer-Bereinigung muss 120 BPM liefern, bekam ${outlier.bpm}`);

  // Lange Pause (> 2200 ms) setzt Historie zurück
  const resetAfterPause = sb.computeTapTempoFromHistory([1000, 1500, 2000], 5000);
  assert.equal(resetAfterPause.bpm, null);
  assert.equal(resetAfterPause.tapCount, 1);

  // Ring-Limit auf METRONOME_TAP_MAX_TIMESTAMPS (9)
  let hist = [];
  for (let i = 0; i < 12; i++) {
    hist = sb.computeTapTempoFromHistory(hist, 1000 + i * 500).timestamps;
  }
  assert.equal(hist.length, getLex("METRONOME_TAP_MAX_TIMESTAMPS"));
});

runTest("Kapodaster (capo.js) & Tempo-Anzeige (tempo-display.js): Sanitization, Transposition & Entdecker-Standard", () => {
  const st = getLex("state");
  const origGetById = sb.document.getElementById;
  const capoStub = createStubElement();
  capoStub.id = "capoToolContent";
  const backupCapo = st.capoState ? { ...st.capoState } : null;
  const backupProfile = JSON.stringify(st.profile);
  const backupExplorer = st.settings.explorerMode;
  try {
    sb.document.getElementById = (id) => (id === "capoToolContent" ? capoStub : origGetById(id));
    // 1. Kapodaster-Zustand sanieren
    st.capoState = { keyIdx: NaN, mode: "invalid", fret: NaN };
    const clean = sb.getCapoState();
    assert.equal(clean.keyIdx, 0);
    assert.equal(clean.mode, "major");
    assert.equal(clean.fret, 0);

    // Kapo-Übersetzung beim Rendern: D-Dur (pc=2) mit Kapo Bund 2 → Greif-Tonart C-Dur (pc=0)
    const nnsKeys = getLex("NNS_KEYS");
    const dIdx = nnsKeys.findIndex(k => k.pc === 2);
    assert.ok(dIdx >= 0, "D-Dur muss in NNS_KEYS existieren");
    st.capoState = { keyIdx: dIdx, mode: "major", fret: 2 };
    sb.renderCapoView();
    assert.ok(capoStub.innerHTML.includes("C"), "Klingt in D + Kapo 2 muss Greif-Tonart C rendern");
    assert.ok(capoStub.innerHTML.includes("= D"), "Kacheln müssen klingenden Akkord (= D) zeigen");

    // 2. Tempo-Anzeige: BPM-Wortstufen, NBSP-Formatierung & Entdecker-Umschaltung
    assert.equal(sb.getTempoWordStepForBpm(55), 0);
    assert.equal(sb.getTempoWordStepForBpm(80), 1);
    assert.equal(sb.getTempoWordStepForBpm(90), 2);
    assert.equal(sb.getTempoWordStepForBpm(120), 2);
    assert.equal(sb.getTempoWordStepForBpm(130), 3);
    assert.equal(sb.getTempoWordStepForBpm(160), 4);
    assert.equal(sb.formatTempoBpm(90), "90\u00A0BPM", "Zahl und BPM müssen geschütztes Leerzeichen nutzen");

    st.profile.language = "de";
    st.settings.explorerMode = false;
    st.profile.tempoShowBpmManual = false;
    assert.equal(sb.isTempoBpmDisplayEnabled(), true);
    assert.equal(sb.formatTempoChipLabel(90), "90\u00A0BPM");

    // Im Entdecker-Modus standardmäßig Worte statt BPM
    st.settings.explorerMode = true;
    assert.equal(sb.isTempoBpmDisplayEnabled(), false);
    assert.equal(sb.formatTempoChipLabel(90), "Tempo: Mittel");

    // Manuelle Überschreibung & Zurücksetzen auf Modus-Standard
    sb.setTempoBpmDisplayPreference(true);
    assert.equal(sb.isTempoBpmDisplayEnabled(), true);
    assert.equal(sb.formatTempoChipLabel(90), "90\u00A0BPM");

    sb.resetTempoBpmDisplayToModeDefault();
    assert.equal(st.profile.tempoShowBpmManual, false);
    assert.equal(sb.isTempoBpmDisplayEnabled(), false);
  } finally {
    sb.document.getElementById = origGetById;
    st.capoState = backupCapo;
    st.profile = JSON.parse(backupProfile);
    st.settings.explorerMode = backupExplorer;
  }
});

runTest("Nutzertext kürzen (truncateUserText): Emojis an der Längengrenze werden nie halbiert", () => {
  const EMOJI = "\u{1F3B5}"; // 🎵, ein Surrogatpaar (2 UTF-16-Einheiten)
  const hasLoneSurrogate = (s) => /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:^|[^\uD800-\uDBFF])[\uDC00-\uDFFF]/.test(s);
  // Emoji genau auf der Grenze: die erste Hälfte wäre Einheit N, die zweite N+1
  const atBoundary = (n) => "a".repeat(n - 1) + EMOJI + "zz";
  const expectClean = (label, value, n) => {
    assert.equal(typeof value, "string", `${label}: kein Text`);
    assert.ok(value.length <= n, `${label}: Länge ${value.length} > ${n}`);
    assert.ok(!hasLoneSurrogate(value), `${label}: einzelnes Surrogat in ${JSON.stringify(value)}`);
    assert.equal(value, "a".repeat(n - 1), `${label}: unerwartetes Ergebnis`);
  };

  // 1. Helfer selbst
  for (const n of [1, 2, 24, 28, 32, 36]) {
    const once = sb.truncateUserText(atBoundary(n), n);
    expectClean(`truncateUserText(${n})`, once, n);
    assert.equal(sb.truncateUserText(once, n), once, "Helfer nicht idempotent");
  }
  assert.equal(sb.truncateUserText(`  ${EMOJI}${EMOJI}  `, 4), EMOJI + EMOJI, "ganze Emojis bleiben erhalten");
  assert.equal(sb.truncateUserText(`ab ${EMOJI}`, 4), "ab", "Leerzeichen vor abgeschnittenem Emoji wird getrimmt");
  assert.equal(sb.truncateUserText("Mix ", 36, { trim: false }), "Mix ", "Live-Eingabe behält Leerzeichen am Ende");
  assert.equal(sb.truncateUserText("ab" + EMOJI, 3, { trim: false }), "ab");
  assert.equal(sb.truncateUserText("kaputt\uD83C", 36), "kaputt", "schon gespeichertes halbes Emoji am Ende wird geheilt");
  assert.equal(sb.truncateUserText(null, 10), "");
  assert.equal(sb.truncateUserText(undefined, 10), "");

  // 2. Sanitizer im Profil (Länge, sauberes Ergebnis, erneutes Sanitizing ändert nichts)
  const checkSanitizer = (label, n, run) => {
    const first = run(atBoundary(n));
    expectClean(label, first, n);
    assert.equal(run(first), first, `${label}: Sanitizing nicht idempotent`);
  };
  checkSanitizer("Eigenes Theme", 28, (name) => sb.sanitizeCustomThemeEntry({ name, colors: {} }, 0).name);
  checkSanitizer("Metronom-Profil", 32, (name) => sb.sanitizeMetronomeProfileEntry({ id: "metro_1", name, bpm: 100, beats: [] }, 0).name);
  checkSanitizer("Gemerkte Übung", 36, (title) => sb.sanitizeSavedExerciseEntry({ id: "ex_1", mode: "cadence", title }, 0).title);
  checkSanitizer("Mix-Schritt", 36, (title) => sb.sanitizeMixStep({ mode: "cadence", title }, 0).title);
  checkSanitizer("Mix", 36, (title) => sb.sanitizeMixEntry({ id: "mix_1", title, steps: [{ mode: "cadence", title: "Schritt" }] }, 0).title);
  checkSanitizer("Profilname", 24, (name) => sb.sanitizeUserProfile({ name }).name);
  // Über den ganzen Profil-Weg: Mix mit Emoji-Titel bleibt nach doppeltem Sanitizing gleich
  const profileOnce = sb.sanitizeUserProfile({ name: atBoundary(24), mixes: [{ id: "mix_1", title: atBoundary(36), steps: [{ mode: "cadence", title: atBoundary(36) }] }] });
  const profileTwice = sb.sanitizeUserProfile(JSON.parse(JSON.stringify(profileOnce)));
  assert.equal(JSON.stringify(profileTwice.mixes), JSON.stringify(profileOnce.mixes));
  assert.equal(profileTwice.name, profileOnce.name);

  // 3. Eingabe-Wege mit eigenem Kürzen: Metronom speichern, Willkommens-Name, Mix-Editor
  const st = getLex("state");
  const origGetById = sb.document.getElementById;
  const backupProfile = JSON.stringify(st.profile);
  const backupMetronome = st.metronome ? JSON.parse(JSON.stringify(st.metronome)) : st.metronome;
  const backupMixEditor = JSON.stringify(getLex("_mixEditorState"));
  try {
    const metroEntry = sb.saveCurrentMetronomeProfile(atBoundary(32));
    expectClean("Metronom speichern", metroEntry.name, 32);

    const stubs = {};
    sb.document.getElementById = (id) => {
      if (!stubs[id]) {
        const el = createStubElement();
        el.id = id;
        el._handlers = {};
        el.addEventListener = (type, fn) => { el._handlers[type] = fn; };
        stubs[id] = el;
      }
      return stubs[id];
    };
    sb.bindWelcomeOnboardingControls();
    const nameInput = stubs.welcomeProfileNameInput;
    assert.ok(nameInput && typeof nameInput._handlers.input === "function", "Willkommens-Namensfeld nicht gebunden");
    nameInput.value = atBoundary(24);
    nameInput._handlers.input({ target: nameInput });
    expectClean("Willkommens-Name", st.profile.name, 24);

    sb.initPracticeMixControls();
    const mixInput = stubs.mixNameInput;
    assert.ok(mixInput && typeof mixInput._handlers.input === "function", "Mix-Namensfeld nicht gebunden");
    mixInput.value = atBoundary(36);
    mixInput._handlers.input({ target: mixInput });
    expectClean("Mix-Editor", getLex("_mixEditorState").title, 36);
  } finally {
    sb.document.getElementById = origGetById;
    st.profile = JSON.parse(backupProfile);
    st.metronome = backupMetronome;
    vm.runInContext(`_mixEditorState = ${backupMixEditor};`, sb);
  }

  // 4. Konto-Namensfeld & Theme-Editor (app.js, im DOMContentLoaded-Block, hier nicht ausführbar): Quelle prüfen
  const appSrc = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
  assert.ok(/state\.profile\.name = truncateUserText\(e\.target\.value \|\| "", 24\)/.test(appSrc), "Konto-Namensfeld kürzt nicht über truncateUserText");
  assert.ok(/state\.customThemeEditor\.name = truncateUserText\(e\.target\.value \|\| "", 28, \{ trim: false \}\)/.test(appSrc), "Theme-Editor kürzt nicht über truncateUserText");
});

// Ergebnis-Ausgabe (inkl. Async-Tests)
(async () => {
  for (const t of asyncTests) {
    try {
      await t.fn();
      results.push({ name: t.name, ok: true });
    } catch (err) {
      results.push({ name: t.name, ok: false, err });
    }
  }
  const failed = results.filter(r => !r.ok);
  for (const r of results) {
    if (r.ok) {
      console.log(`  ✓ ${r.name}`);
    } else {
      console.error(`  ✗ ${r.name}`);
      console.error(`    ${r.err && r.err.stack ? r.err.stack : r.err}`);
    }
  }

  if (failed.length > 0) {
    console.error(`\n✗ ${failed.length} von ${results.length} Logik-Tests fehlgeschlagen.`);
    process.exit(1);
  }
  console.log(`✓ ${results.length} Logik-Tests bestanden.`);
  process.exit(0);
})();
