#!/usr/bin/env node
/**
 * Lauscher • Automatisierte Logik-Tests (ohne npm / externe Abhängigkeiten).
 *
 * Einstieg des Test-Runners. Lädt die App-Skripte in exakter index.html-Reihenfolge (ohne Audio-Samples)
 * in eine isolierte Node-VM (scripts/tests/lib/sandbox.js), registriert die Bestands-Tests dieser Datei
 * und die modularen Suiten aus scripts/tests/*.test.js und führt sie nach Stufe & Auswahl aus
 * (scripts/tests/lib/harness.js, Suite-Katalog in scripts/tests/lib/suites.js).
 *
 * Aufruf:
 *   node scripts/run-tests.js                        # Standardlauf (Tier standard)
 *   node scripts/run-tests.js --tier=fast            # nur Wächter & Kern-Invarianten (~1 s)
 *   node scripts/run-tests.js --tier=deep            # + intensives Fuzzing & Matrizen (vor Releases)
 *   node scripts/run-tests.js --suite=homework,exam  # nur bestimmte Suiten
 *   node scripts/run-tests.js --filter="QR"          # einzelne Tests nach Name
 *   node scripts/run-tests.js --list                 # Suiten & Testzahlen je Tier
 * Welche Suiten nach einer Änderung sinnvoll sind, sagt: python3 scripts/test-scope.py
 *
 * Neue Tests gehören in scripts/tests/<thema>.test.js (automatische Zustands-Isolation, Seeds, Uhr).
 * Die Bestands-Tests unten bleiben unverändert; suite(...)-Marker ordnen sie nur Suiten zu.
 */

"use strict";

const assert = require("node:assert/strict");
const { createHash, webcrypto } = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { stylesheetPaths, readStylesheets } = require("./tests/lib/css.js");
const { createHarness, maybeRunParallel } = require("./tests/lib/harness.js");
if (maybeRunParallel(__filename)) return;
const {
  ROOT,
  createStubElement,
  loadAppSandbox,
  STUB_INTERNALS,
  SANDBOX_INTERNALS
} = require("./tests/lib/sandbox.js");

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

// Bestands-Tests registrieren sich nur; ausgeführt wird nach Tier/Suite/Filter am Dateiende
let harness = null;
function suite(name, suiteOpts) {
  harness.setLegacySuite(name, suiteOpts);
}
function runTest(name, fn) {
  harness.addLegacy(name, fn, false);
}
function runAsyncTest(name, fn) {
  harness.addLegacy(name, fn, true);
}

const sb = loadAppSandbox();
const getLex = (expr) => vm.runInContext(expr, sb);
harness = createHarness({
  sb,
  getLex,
  createStubElement,
  internals: { STUB_INTERNALS, SANDBOX_INTERNALS }
});
// Grundzustand jeder Auswahl: UI-Rendern ist headless ein No-Op. Früher setzte das erst der Generator-Test
// für alle folgenden Tests – so bleiben einzeln gewählte Suiten (--suite/--filter) unabhängig davon.
sb.renderUI = () => {};
const appState = getLex("state");
const TUNER_A4_MAX = getLex("TUNER_A4_MAX");
const TunerLowFreqDownsampler = getLex("TunerLowFreqDownsampler");

// =====================================================
// 1. Tuner-DSP & Pitch-Erkennung
// =====================================================
suite("tuner");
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
suite("generators");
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
  const expectedTypeOverrides = { "cadence-minor": "cadence", "cadence-endings": "cadence-ending", "cadence-endings-minor": "cadence-ending" };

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

suite("rhythm");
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

suite("notation");
runTest("Dansk: H/B, einfache Endungen, Tonarten und Intervallqualitäten", () => {
  const language = appState.settings.language;
  try {
    appState.settings.language = "da";
    assert.equal(sb.getLanguageConfig().defaultNotation, "de");
    assert.equal(sb.midiToGermanNote(71, false), "H4");
    assert.equal(sb.midiToGermanNote(70, true), "B4");
    assert.equal(sb.midiToGermanNote(66, false), "Fis4");
    assert.equal(sb.midiToGermanNote(63, true), "Es4");
    assert.equal(sb.getKeyDisplayName("Bb"), "b-dur");
    assert.equal(sb.getKeyDisplayName("B"), "h-dur");
    assert.equal(sb.getKeyDisplayName("F#", "minor"), "fis-mol");
    assert.equal(sb.getKeyDisplayName("A", "minor"), "a-mol");
    assert.equal(sb.getLocalizedIntervalDef("m3").label, "Lille terts");
    assert.equal(sb.getLocalizedIntervalDef("M3").label, "Stor terts");
  } finally {
    appState.settings.language = language;
  }
});

runTest("Português (Brasil): Tonnamen, Tonarten, Kürzel 3m/3M/5J und Funktionssymbole Tr/Ta", () => {
  const { language } = appState.settings;
  const { intervalNotation, harmonyLabels } = appState.profile;
  try {
    appState.settings.language = "pt";
    appState.profile.intervalNotation = "de";
    assert.equal(sb.getLanguageConfig().htmlLang, "pt-BR");
    assert.equal(sb.getKeyDisplayName("Bb"), "Si♭ maior");
    assert.equal(sb.getKeyDisplayName("F#", "minor"), "Fá♯ menor");
    assert.equal(sb.getLocalizedIntervalDef("m3").label, "Terça menor");
    const symbols = ["P1", "m2", "M3", "P4", "TT", "P5", "P8", "M10"].map(key => sb.formatIntervalSymbol(key));
    assert.deepEqual([...symbols], ["1J", "2m", "3M", "4J", "TT", "5J", "8J", "10M"]);
    assert.equal(sb.getNotationIntervalChoice("A4").symbol, "4A");
    assert.equal(sb.getNotationIntervalChoice("d5").symbol, "5d");
    appState.profile.intervalNotation = "intl";
    assert.equal(sb.formatIntervalSymbol("m3"), "m3");
    assert.equal(sb.getNotationIntervalChoice("A4").symbol, "A4");
    // Akkord: fundamental, Tonleiter: tônica
    assert.equal(sb.getChordRootLabel(), "Fundamental");
    assert.equal(sb.tr("Grundton", "Root"), "Tônica");
    appState.settings.language = "ja";
    assert.equal(sb.getChordRootLabel(), "根音");
    assert.equal(sb.tr("Grundton", "Root"), "主音");
    appState.settings.language = "pt";
    // Koellreutter: relativa und antirrelativa statt Parallele und Gegenklang
    appState.profile.harmonyLabels = "functions";
    assert.deepEqual(["vi", "ii", "III", "VI", "V/V"].map(key => sb.formatDegreeDisplaySymbol(key)), ["Tr", "Sr", "tR", "tA", "DD"]);
    assert.equal(sb.localizeFunctionSymbol("Dp / Tg"), "Dr / Ta");
    appState.settings.language = "de";
    assert.equal(sb.formatDegreeDisplaySymbol("vi"), "Tp");
  } finally {
    appState.settings.language = language;
    Object.assign(appState.profile, { intervalNotation, harmonyLabels });
  }
});

runTest("Suomi: H/B, einfache Endungen, Tonarten und Intervallkürzel p/s", () => {
  const language = appState.settings.language;
  try {
    appState.settings.language = "fi";
    assert.equal(sb.getLanguageConfig().defaultNotation, "de");
    assert.equal(sb.midiToGermanNote(71, false), "H4");
    assert.equal(sb.midiToGermanNote(70, true), "B4");
    assert.equal(sb.midiToGermanNote(66, false), "Fis4");
    assert.equal(sb.midiToGermanNote(63, true), "Es4");
    assert.equal(sb.getKeyDisplayName("Bb"), "B-duuri");
    assert.equal(sb.getKeyDisplayName("B"), "H-duuri");
    assert.equal(sb.getKeyDisplayName("F#", "minor"), "fis-molli");
    assert.equal(sb.getKeyDisplayName("A", "minor"), "a-molli");
    assert.equal(sb.getLocalizedIntervalDef("m3").label, "Pieni terssi");
    assert.equal(sb.getLocalizedIntervalDef("M3").label, "Suuri terssi");
    assert.equal(sb.formatIntervalSymbol("m3"), "p3");
    assert.equal(sb.formatIntervalSymbol("M3"), "s3");
    assert.equal(sb.formatIntervalSymbol("P5"), "P5");
  } finally {
    appState.settings.language = language;
  }
});

runTest("Čeština: H/B, Tonarten, Intervallkürzel č/v/m und Zahlformen", () => {
  const { language } = appState.settings;
  const { intervalNotation } = appState.profile;
  try {
    appState.settings.language = "cs";
    appState.profile.intervalNotation = "de";
    assert.equal(sb.getLanguageConfig().defaultNotation, "de");
    assert.equal(sb.midiToGermanNote(71, false), "H4");
    assert.equal(sb.midiToGermanNote(70, true), "B4");
    assert.equal(sb.midiToGermanNote(66, false), "Fis4");
    assert.equal(sb.midiToGermanNote(63, true), "Es4");
    assert.equal(sb.getKeyDisplayName("Bb"), "B dur");
    assert.equal(sb.getKeyDisplayName("B"), "H dur");
    assert.equal(sb.getKeyDisplayName("F#", "minor"), "fis moll");
    assert.equal(sb.getKeyDisplayName("A", "minor"), "a moll");
    assert.equal(sb.getLocalizedIntervalDef("m3").label, "Malá tercie");
    assert.equal(sb.getLocalizedIntervalDef("M3").label, "Velká tercie");
    for (const [key, symbol] of [["P1", "č1"], ["m2", "m2"], ["M3", "v3"], ["P5", "č5"], ["A4", "zv4"], ["d5", "zm5"]]) {
      assert.equal(sb.formatIntervalSymbol(key), symbol);
    }
    appState.profile.intervalNotation = "intl";
    assert.equal(sb.formatIntervalSymbol("M3"), "M3");
    // Anders als im Polnischen bleibt es auch bei 22 und 104 bei der dritten Form
    for (const [n, form] of [[1, "a"], [2, "b"], [4, "b"], [5, "c"], [12, "c"], [21, "c"], [22, "c"], [104, "c"], [0, "c"]]) {
      assert.equal(sb.pickPluralForm(n, ["a", "b", "c"]), form, String(n));
    }
  } finally {
    appState.settings.language = language;
    appState.profile.intervalNotation = intervalNotation;
  }
});

runTest("Notation & Akkorde: MIDI-Namen, deutsches H/B, Hilfslinien & Umkehrungen", () => {
  assert.equal(sb.midiToNote(60), "C4");
  assert.equal(sb.midiToNote(69), "A4");

  appState.settings.language = "de";
  assert.equal(sb.midiToGermanNote(71, false), "H4");
  assert.equal(sb.midiToGermanNote(70, true), "B4");
  // Norwegisch und Schwedisch: H/B wie im Deutschen, Endungen mit Doppel-s
  for (const lang of ["no", "sv"]) {
    appState.settings.language = lang;
    assert.equal(sb.midiToGermanNote(71, false), "H4");
    assert.equal(sb.midiToGermanNote(70, true), "B4");
    assert.equal(sb.midiToGermanNote(66, false), "Fiss4");
    assert.equal(sb.midiToGermanNote(63, true), "Ess4");
  }
  appState.settings.language = "de";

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
suite("tools");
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

suite("generators");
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
suite("profile");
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

suite("sing");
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

suite("notation");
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
suite("profile");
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

suite("exam");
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

suite("exam");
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

suite("homework");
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
  const prevView = st.currentView;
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
    // Der echte Start öffnet eine Übungs-Einführung – ohne Aufräumen pausiert sie z. B. den Übe-Mix-Zähler späterer Tests
    sb.stopExerciseTutorial({ refreshExercise: false });
    st.currentView = prevView;
    Object.assign(st.settings, prevSettings);
    st.profile.notation = prevNotation;
    st.profile.mixes = prevMixes;
  }

  // Offline-QR-Code: gültige Matrix, Finder-Ecken, Reed-Solomon-Syndrome = 0 und sauberes SVG
  const url = sb.buildHomeworkShareUrl({ mode: "interval-melodic", level: 2, bpm: 85 });
  assert.ok(url.startsWith("https://lauscher.app/#hw="));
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

suite("layout");
runTest("Querformat-Unterstützung: keine Hochformat-Sperre & 2-Spalten-Layout vorhanden", () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "manifest.webmanifest"), "utf8"));
  assert.equal(manifest.orientation, "any", "manifest.webmanifest muss Querformat erlauben");

  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  assert.ok(!html.includes("portraitLockOverlay"), "Hochformat-Sperre darf nicht mehr im Markup stehen");

  const css = readStylesheets(ROOT).map(s => s.text).join("\n");
  assert.ok(!css.includes(".portrait-lock-overlay"), "Hochformat-Sperre darf nicht mehr im CSS stehen");
  assert.ok(css.includes("@media (orientation: landscape) and (min-width: 600px)"), "Landscape-Breakpoint fehlt");
  assert.equal(sb.isExerciseLandscapeSplit(null), false);
});

suite("explorer");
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

suite("profile");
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

  // Alle Rollen haben Übersetzungen in allen 12 Sprachen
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

suite("tools");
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

suite("profile");
runTest("Konto: Profil-Bearbeiten startet nur für neue Nutzer ohne Namen offen", () => {
  assert.equal(typeof sb.shouldAutoOpenProfileEdit, "function");
  assert.equal(sb.shouldAutoOpenProfileEdit({ name: "", hasPracticed: false }), true);
  assert.equal(sb.shouldAutoOpenProfileEdit({ name: "   ", hasPracticed: false }), true);
  assert.equal(sb.shouldAutoOpenProfileEdit({ name: "Lena", hasPracticed: false }), false);
  assert.equal(sb.shouldAutoOpenProfileEdit({ name: "", hasPracticed: true }), false);
  assert.equal(sb.shouldAutoOpenProfileEdit({ name: "Lena", hasPracticed: true }), false);
  assert.equal(sb.shouldAutoOpenProfileEdit(null), false);
});

suite("reminders");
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

  // Payload-Bau mit konkreten Terminen (IDs ab 7101, schedule.at). Inhalte prüft scripts/tests/reminders.test.js
  const fixedNow = new Date(2026, 11, 7, 15, 0, 0, 0); // Montag, 07.12.2026, 15:00 lokal
  const list = sb.buildLocalReminderNotifications(
    { enabled: true, days: [0, 3, 6], time: "19:15" },
    sb.getCurrentReminderContext(fixedNow)
  );
  assert.ok(list.length >= 6 && list.length <= 21);
  assert.deepEqual([...list.slice(0, 3).map(n => n.id)], [7101, 7102, 7103]);
  assert.deepEqual([...list.slice(0, 3).map(n => n.schedule.at.getDay())], [3, 6, 0]);
  assert.equal(list[0].schedule.at.getHours(), 19);
  assert.equal(list[0].schedule.at.getMinutes(), 15);
  assert.equal(list[0].schedule.allowWhileIdle, true);

  // Deaktiviert -> leere Liste
  assert.equal(sb.buildLocalReminderNotifications({ enabled: false, days: [1, 3], time: "18:30" }).length, 0);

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
suite("profile");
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
    // Vorbedingung explizit (vorher nur durch frühere Tests gegeben): Mit dem App-Standard „cadence“ setzt ein nie
    // geübtes Profil nach dem Import absichtlich den Einsteiger-Startpunkt (applyHomeFreshStartSuggestion)
    appState.settings.mode = "interval-melodic";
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
suite("pwa");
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
  const precacheKeys = vm.runInContext("PRECACHE_KEYS", swCtx);
  const runtimeKeys = vm.runInContext("RUNTIME_CACHE_KEYS", swCtx);

  // Core-Shell enthält Startdateien (hash-versioniert für Delta-Updates), aber KEINE großen Lazy-/Sample-/Sprach-/Wissens-Bundles
  assert.ok(precacheUrls.includes("./index.html"), "index.html muss im Core-Precache sein");
  assert.ok(!precacheUrls.includes("./"), "./ darf nicht doppelt neben ./index.html precacht werden");
  assert.ok(typeof precacheKeys["./index.html"] === "string" && precacheKeys["./index.html"].includes("?h="), "index.html braucht einen Inhalts-Hash im Precache");
  assert.ok(precacheUrls.includes("./samples/mascot-start-bundle.js"), "Start-Posen müssen im Core-Precache sein");
  assert.ok(precacheUrls.includes("./samples/mascot-bundle.js"), "Standard-Maskottchen lädt erst nach dem Start, muss offline aber im Core-Precache sein");
  for (const file of [...stylesheetPaths(ROOT), "css/icons/app-icon.jpg"]) {
    assert.ok(precacheUrls.includes("./" + file), `${file} fehlt im Core-Precache`);
  }
  assert.ok(precacheUrls.includes("./css/fonts/LauscherSans/LauscherSans-Regular.woff2"), "Aktive Schrift Regular muss im Core-Precache sein");
  assert.ok(precacheUrls.includes("./css/fonts/LauscherDisplay/LauscherDisplay-Bold.woff2"), "Überschriften-Schrift Display muss im Core-Precache sein");
  for (const lazyRel of [
    "./legal.js",
    "./js/whats-new.js",
    "./samples/piano-bundle.js",
    "./samples/mascot-hd-bundle.js",
    "./samples/mascot-metal-bundle.js",
    "./samples/mascot-metal-hd-bundle.js",
    ...["de", "en", "fr", "es", "it", "nl", "da", "no", "pl", "tr", "uk", "ur", "ar", "sv", "el", "fi", "pt", "ja", "cs", "ko", "hu"].map(l => `./knowledge/dist/knowledge-${l}.js`),
    "./css/fonts/LauscherSans/LauscherSans-Italic.woff2",
    "./css/fonts/LauscherSansJP/LauscherSansJP-Medium.woff2",
    "./css/fonts/LauscherSansKR/LauscherSansKR-Regular.woff2"
  ]) {
    assert.ok(!precacheUrls.includes(lazyRel), `${lazyRel} darf nicht im blockierenden Core-Precache liegen`);
    assert.ok(typeof runtimeKeys[lazyRel] === "string" && runtimeKeys[lazyRel].includes("?h="), `${lazyRel} muss im hash-versionierten Runtime-Cache stehen`);
  }

  // Install mit offenem Tab darf skipWaiting() NICHT erzwingen (Version-Skew-Schutz)
  let installPromise = null;
  listeners.install({ waitUntil(p) { installPromise = p; } });
  await installPromise;
  assert.equal(skipWaitingCalls, 0, "Bei offenen Tabs darf install kein skipWaiting() erzwingen");
  // Update aus app.js: nie aktivieren, solange ein Fenster sichtbar ist (alle Fenster laden dabei neu)
  swCtx.MessageChannel = function MessageChannel() {
    this.port1 = {};
    this.port2 = { postMessage: data => this.port1.onmessage({ data }) };
  };
  Object.assign(swCtx, { setTimeout, clearTimeout });
  const matchAllBefore = swCtx.self.clients.matchAll;
  for (const [states, expected] of [[["hidden", "visible"], 0], [["hidden", "hidden"], 1]]) {
    let done = null;
    swCtx.self.clients.matchAll = async () => states.map((visibilityState, id) => ({ visibilityState, id, postMessage(_msg, [port]) { port.postMessage(true); } }));
    listeners.message({ data: { type: "SKIP_WAITING", onlyIfHidden: true }, source: { id: 0 }, waitUntil(p) { done = p; } });
    await done;
    assert.equal(skipWaitingCalls, expected, `SKIP_WAITING bei Fenstern ${states.join("/")}`);
  }
  // Ein anderes verdecktes Fenster in einer Übung oder Prüfung darf ablehnen, das anfragende selbst wird nicht gefragt
  for (const answer of [false, true]) {
    skipWaitingCalls = 0;
    let done = null;
    swCtx.self.clients.matchAll = async () => [
      { id: "a", visibilityState: "hidden", postMessage() { assert.fail("anfragendes Fenster gefragt"); } },
      { id: "b", visibilityState: "hidden", postMessage(msg, [port]) { assert.equal(msg.type, "CAN_RELOAD"); port.postMessage(answer); } }
    ];
    listeners.message({ data: { type: "SKIP_WAITING", onlyIfHidden: true }, source: { id: "a" }, waitUntil(p) { done = p; } });
    await done;
    assert.equal(skipWaitingCalls, answer ? 1 : 0, `anderes Fenster antwortet ${answer}`);
  }
  swCtx.self.clients.matchAll = matchAllBefore;
  skipWaitingCalls = 0;

  const fetchesAfterInitialInstall = fetchCalls;
  assert.equal(fetchesAfterInitialInstall, precacheUrls.length, "Erst-Install muss genau alle Core-Dateien laden");

  // Delta-Update: erneutes Install bei unveränderten Hashes darf 0 Netz-Abrufe auslösen
  let deltaInstallPromise = null;
  listeners.install({ waitUntil(p) { deltaInstallPromise = p; } });
  await deltaInstallPromise;
  assert.equal(fetchCalls, fetchesAfterInitialInstall, "Delta-Precache darf unveränderte Core-Dateien nicht neu laden");

  // Wartet beim Öffnen oder Neuladen eine neue Fassung, übernimmt sie über eine kurze Zwischenseite, aber höchstens dreimal
  // und nie, solange ein verdeckter Tab noch die alte nutzt
  const handedOver = [];
  swCtx.Response = function Response(body) { this.body = body; };
  swCtx.self.registration = { waiting: { postMessage(msg) { handedOver.push(msg.type); } } };
  const openApp = async (states) => {
    swCtx.self.clients.matchAll = async () => states.map(visibilityState => ({ visibilityState }));
    let resp = null;
    listeners.fetch({ request: { method: "GET", mode: "navigate", url: "https://example.test/" }, respondWith(p) { resp = p; } });
    return String((await resp).body);
  };
  assert.match(await openApp(["hidden"]), /index\.html/, "Verdeckter Tab: bisherige Fassung weiter ausliefern");
  assert.match(await openApp(["visible", "hidden"]), /index\.html/);
  assert.equal(handedOver.length, 0);
  for (const states of [[], ["visible"], []]) assert.match(await openApp(states), /controllerchange[\s\S]*setTimeout/);
  assert.deepEqual(handedOver, ["SKIP_WAITING", "SKIP_WAITING", "SKIP_WAITING"]);
  assert.match(await openApp([]), /index\.html/, "Nach drei Versuchen keine Neulade-Schleife");
  delete swCtx.self.registration;
  swCtx.self.clients.matchAll = matchAllBefore;

  // Navigation auf "/" liefert gecachtes index.html ohne Netz-Abruf
  let navResp = null;
  listeners.fetch({
    request: { method: "GET", mode: "navigate", url: "https://example.test/" },
    respondWith(p) { navResp = p; }
  });
  const nr = await navResp;
  assert.equal(nr.body, "resp:./index.html", "Navigation auf ./ muss gecachtes index.html liefern");
  assert.equal(fetchCalls, fetchesAfterInitialInstall, "Navigation auf ./ darf aus dem Precache-Pool kommen");

  // Die Android-Downloadseite kommt immer frisch aus dem Netz, ohne Netz erscheint die App
  const openOnlinePage = (page) => {
    let response = null;
    listeners.fetch({ request: { method: "GET", mode: "navigate", url: "https://example.test/" + page + "?lang=de" }, respondWith(p) { response = p; } });
    return response;
  };
  assert.equal((await openOnlinePage("android")).body, "resp:https://example.test/android?lang=de", "/android darf nicht die App zeigen");
  assert.equal((await openOnlinePage("entdecken")).body, "resp:https://example.test/entdecken?lang=de", "/entdecken lädt die Hörseite");
  for (const page of ["lehrkraefte/", "en/teachers/", "wissen/"]) {
    assert.equal((await openOnlinePage(page)).body, `resp:https://example.test/${page}?lang=de`, `/${page} leitet der Server um`);
  }
  const onlineFetch = swCtx.fetch;
  swCtx.fetch = async () => { throw new Error("offline"); };
  assert.equal((await openOnlinePage("android")).body, "resp:./index.html", "/android ohne Netz zeigt die App");
  assert.equal((await openOnlinePage("entdecken")).body, "resp:./index.html", "/entdecken ohne Netz zeigt die App");
  swCtx.fetch = onlineFetch;
  for (const page of ["lehrkraefte", "teachers"]) {
    let response = null;
    listeners.fetch({ request: { method: "GET", mode: "navigate", url: `https://example.test/${page}` }, respondWith(p) { response = p; } });
    assert.equal((await response).body, `resp:https://example.test/${page}`, `/${page} darf nicht die App zeigen`);
  }
  let apkHandled = false;
  listeners.fetch({ request: { method: "GET", mode: "navigate", url: "https://example.test/android/lauscher-1.0.0-build1-release.apk" }, respondWith() { apkHandled = true; } });
  assert.equal(apkHandled, false, "Die APK lädt der Browser selbst, sonst käme die App statt der Datei");
  for (const url of [...precacheUrls, ...Object.keys(runtimeKeys)]) assert.ok(!/(?:android|teachers|discover)(?:-page|\.html)/.test(url), `${url} gehört nicht in den Cache`);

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

  // Ein alter Worker konnte Release-Code unter dem aktuellen Inhalts-Hash ablegen.
  // Vorladen und erster Aufruf müssen die versionierte Adresse vom Netz holen.
  const runtime = makeCache("lauscher-runtime");
  for (const [rel, warm] of [["./js/knowledge-ui.js", true], ["./js/metronome.js", false]]) {
    const key = runtimeKeys[rel];
    const hash = createHash("sha256").update(fs.readFileSync(path.join(ROOT, rel))).digest("hex").slice(0, 12);
    await runtime.put(rel + "?h=" + hash, { ok: true, body: "alter Code" });
    const before = fetchCalls;
    const load = () => {
      let response;
      listeners.fetch({
        request: { method: "GET", url: new URL(rel, swCtx.self.location).href },
        respondWith(p) { response = p; }
      });
      return response;
    };
    if (warm) {
      let pending;
      listeners.message({ data: { type: "WARM_RUNTIME", urls: [rel] }, waitUntil(p) { pending = p; } });
      await pending;
      assert.equal((await runtime.match(key))?.body, "resp:" + key, rel + " muss den aktuellen Code vorladen");
    }
    assert.equal((await load()).body, "resp:" + key, rel + " muss den aktuellen Code ausliefern");
    assert.equal((await load()).body, "resp:" + key);
    assert.equal(fetchCalls, before + 1, rel + " soll nur einmal vom Netz laden");
  }

  // Was die Seite schon geladen hat, kommt aus dem HTTP-Cache, aber nur mit passendem Inhalt. Fremdes bleibt draußen.
  swCtx.crypto = webcrypto;
  swCtx.Uint8Array = Uint8Array;
  for (const [rel, current] of [["./samples/mascot-hd-bundle.js", true], ["./samples/mascot-metal-bundle.js", false]]) {
    const requests = [];
    swCtx.fetch = async (url, options) => {
      requests.push([url, options?.cache]);
      const bytes = current ? fs.readFileSync(path.join(ROOT, rel)) : Buffer.from("alter Stand");
      return { ok: true, body: url, clone() { return this; }, async arrayBuffer() { return bytes; } };
    };
    let pending;
    listeners.message({ data: { type: "WARM_RUNTIME", loaded: true, urls: [rel, rel, "./app.js", "./fremd.js"] }, waitUntil(p) { pending = p; } });
    await pending;
    const expected = [[rel, "force-cache"], ...(current ? [] : [[runtimeKeys[rel], undefined]])];
    assert.deepEqual(requests, expected, rel);
    assert.equal((await runtime.match(runtimeKeys[rel])).body, expected.at(-1)[0], rel + " muss im Runtime-Cache liegen");
  }
  swCtx.fetch = onlineFetch;
});

runAsyncTest("Service Worker anmelden: keine Update-Suche während der Installation (sonst hängt Safari), Nachladen unabhängig davon", async () => {
  const source = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
  const start = source.indexOf("function warmPwaRuntimeCache()");
  const end = source.indexOf("\n}\n", source.indexOf("function initPwaServiceWorker()")) + 3;
  assert.ok(start > 0 && end > start);
  const boot = async ({ known, registered, deferred = false, saveData = false }) => {
    const calls = { update: 0, register: 0, messages: [] };
    const makeReg = (parts) => ({ installing: null, waiting: null, active: null, addEventListener() {}, async update() { calls.update += 1; }, ...parts });
    const sw = {
      controller: null,
      ready: Promise.resolve({ active: { postMessage: (message) => calls.messages.push(message) } }),
      addEventListener() {},
      async getRegistration() { return known ? makeReg(known) : undefined; },
      register() { calls.register += 1; return registered ? Promise.resolve(makeReg(registered)) : new Promise(() => {}); }
    };
    const location = { protocol: "https:", hostname: "example.test", href: "https://example.test/?x=1" };
    const ctx = {
      URL, Set, Promise, Date, console, location, setTimeout: () => 0,
      navigator: { serviceWorker: sw, connection: { saveData } }, shouldDeferInactiveStemDecode: () => deferred,
      document: { readyState: "complete", visibilityState: "visible", addEventListener() {}, querySelectorAll: (sel) => sel.includes("data-lazy-sample") ? [{ getAttribute: () => "samples/guitar-bundle.js" }] : [] },
      _pwaUpdateState: { lastCheckAt: 0, listenersBound: false }, PWA_UPDATE_CHECK_COOLDOWN_MS: 1, SAMPLE_WAIT_MAX_MS: 1,
      waitForSamplePackBundle: async () => true, showPendingPwaUpdatedNotice() {},
      PerformanceObserver: class {
        constructor(callback) { this.callback = callback; }
        observe() {
          const names = ["https://example.test/samples/piano-bundle.js?x", "https://fremd.test/a.js"];
          this.callback({ getEntries: () => names.map(name => ({ name })) });
        }
      }
    };
    ctx.window = ctx;
    ctx.addEventListener = () => {};
    vm.createContext(ctx);
    vm.runInContext(source.slice(start, end) + "\ninitPwaServiceWorker();", ctx);
    await new Promise(resolve => setImmediate(resolve));
    return JSON.parse(JSON.stringify(calls));
  };

  const first = await boot({ registered: { installing: { addEventListener() {} } } });
  assert.deepEqual([first.register, first.update], [1, 0], "Erster Besuch: anmelden, aber nicht nach Updates suchen");
  const reloaded = await boot({ known: { installing: { addEventListener() {} } } });
  assert.deepEqual([reloaded.register, reloaded.update], [0, 0], "Neu geladen während der Installation: laufende Installation nutzen");
  const later = await boot({ known: { active: {} }, registered: { active: {} } });
  assert.deepEqual([later.register, later.update], [1, 1], "Späterer Besuch: nach Updates suchen");
  const stuck = await boot({});
  assert.deepEqual(stuck.messages[0], { type: "WARM_RUNTIME", urls: ["./samples/piano-bundle.js"], loaded: true }, "Nachladen darf nicht an register() hängen");
  assert.equal(stuck.messages[1].loaded, false);
  const guitar = "./samples/guitar-bundle.js";
  assert.ok(!stuck.messages[1].urls.includes(guitar), "Sonst lädt die Seite die Klänge selbst");
  assert.equal((await boot({ deferred: true })).messages[1].urls.at(-1), guitar, "iPhone: übrige Instrumente zuletzt offline sichern");
  assert.ok(!(await boot({ deferred: true, saveData: true })).messages[1].urls.includes(guitar), "Datensparmodus: nichts extra laden");
});

// =====================================================
suite("i18n");
runTest("Audit-Regressionen (Paket 4.3): Pro-Sprache i18n-Bundles & Lazy-Loader (A-11)", () => {
  const indexHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  assert.ok(/<script(?:\s+defer)? src="i18n\/dist\/lang-de\.js"><\/script>/.test(indexHtml), "lang-de.js muss im Start geladen werden");
  assert.ok(indexHtml.includes('data-lazy-i18n="en" data-lazy-src="i18n/dist/lang-en.js"'), "lang-en.js muss als lazy Platzhalter in index.html stehen");
  assert.ok(!indexHtml.includes('<script src="i18n/phrases-core.js"></script>'), "Ko-lokalisierte Quellen dürfen nicht mehr direkt in index.html geladen werden");
  for (const lazyLang of ["fr", "es", "it", "nl", "da", "no", "pl", "tr", "uk", "ur", "ar", "sv", "el", "fi", "pt", "ja", "cs", "ko", "hu"]) {
    assert.ok(
      indexHtml.includes(`data-lazy-i18n="${lazyLang}" data-lazy-src="i18n/dist/lang-${lazyLang}.js"`),
      `i18n/dist/lang-${lazyLang}.js muss als lazy Platzhalter in index.html stehen`
    );
  }

  // Alle Sprachen sind in der Test-Sandbox über registerCompiledLanguagePack geladen
  for (const lang of ["de", "en", "fr", "es", "it", "nl", "da", "no", "pl", "tr", "uk", "ur", "ar", "sv", "el", "fi", "pt", "ja", "cs", "ko", "hu"]) {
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
suite("audio");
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
  for (const m of ["intonation", "prod-tone", "prod-eq-noise", "prod-soundstage", "modulation", "phrase-errors", "phrase-features", "voice-listening", "notation-two-voice", "cadence-dictation", "rhythm-meter", "rhythm-dictation", "rhythm-tap", "rhythm-groove", "melody", "solfege", "interval-melodic", "interval-drone"]) {
    const fn = sb.getExerciseModeHandler(m, "play") || playHandlers[m];
    assert.equal(typeof fn, "function", `Play-Handler für "${m}" muss über registerExerciseMode oder PLAY_SEQUENCE_EXACT_HANDLERS registriert sein`);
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
suite("pwa");
runTest("PWA-Auto-Update: aktiviert wartenden SW nur in Ruhe und im Hintergrund & schützt vor Reload-Schleifen", () => {
  const pwaState = getLex("_pwaUpdateState");
  const prevView = appState.currentView;
  const prevExam = appState.exam;
  const prevPlaying = appState.isPlaying;
  const prevSw = sb.navigator.serviceWorker;
  const ss = sb.sessionStorage;
  const prevVisibility = sb.document.visibilityState;
  const posted = [];
  const fakeWorker = { postMessage(msg) { posted.push(msg); } };

  try {
    sb.document.visibilityState = "hidden";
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

    // Sichtbare Startseite: nicht vor den Augen neu laden
    appState.currentView = "home";
    sb.document.visibilityState = "visible";
    assert.equal(sb.tryActivatePendingPwaUpdate(), false, "Sichtbare Startseite darf nicht neu laden");
    assert.equal(posted.length, 0);

    // Startseite im Hintergrund löst SKIP_WAITING aus + setzt den Reload-Guard
    sb.document.visibilityState = "hidden";
    assert.equal(sb.tryActivatePendingPwaUpdate(), true, "Auf Startseite in Ruhe muss SKIP_WAITING ausgelöst werden");
    assert.equal(posted.length, 1);
    assert.equal(posted[0].type, "SKIP_WAITING");
    assert.equal(posted[0].onlyIfHidden, true, "Ein anderes sichtbares Fenster darf nicht neu laden");
    assert.ok(Number(ss.getItem(getLex("PWA_UPDATE_RELOAD_GUARD_KEY"))) > 0);

    // Reload-Schleifen-Schutz: direkt danach darf kein zweiter Auto-Reload starten
    pwaState.pendingWorker = fakeWorker;
    assert.equal(sb.tryActivatePendingPwaUpdate(), false, "Reload-Guard muss wiederholten Auto-Reload blockieren");
    assert.equal(posted.length, 1);
  } finally {
    pwaState.pendingWorker = null;
    pwaState.registration = null;
    sb.document.visibilityState = prevVisibility;
    sb.navigator.serviceWorker = prevSw;
    appState.currentView = prevView;
    appState.exam = prevExam;
    appState.isPlaying = prevPlaying;
    ss.clear();
  }
});

suite("audio");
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

runTest("Hörvergleich-Übergang: Referenz-Flügel bleibt unabhängig von Mixer, Klavierklang und Raumklang", () => {
  const eng = getLex("new AudioEngine()");
  const param = () => ({
    setValueAtTime() {}, linearRampToValueAtTime(v) { this.peak ??= v; },
    exponentialRampToValueAtTime() {}, cancelScheduledValues() {}
  });
  const targets = [];
  eng.rawCtx = {
    currentTime: 4, state: "running",
    createGain: () => ({ gain: param(), connect(target) { targets.push(target); } }),
    createBufferSource: () => ({ playbackRate: {}, connect() {}, stop() {}, start() {} })
  };
  eng.isInitialized = true;
  eng.masterGain = eng.rawCtx.createGain();
  eng.demoPianoBufferMap = Object.fromEntries(["C3", "D3", "E3", "F#3", "G#3"].map(note => [note, { note, duration: 4 }]));
  // Mixer ohne Klavier + veränderter Klavier-/Raumklang dürfen Referenz-Dreiklang nicht verändern
  eng.setPianoSoundProfile("concert", { piano: 0.9, strings: 0.8 }, "warm");
  eng.stemLevels = { piano: 0, strings: 1, guitar: 1 };
  const timing = eng.playReferencePianoTriad([48, 52, 55]);
  assert.ok(timing && Math.abs(timing.endAt - timing.startAt - 1.62) < 1e-8);
  assert.equal(eng.globalVoices.length, 3);
  assert.ok(targets.every(t => t === eng.masterGain), "Direkt auf Master-Bus ohne Raum/Mixer");
  assert.ok(eng.globalVoices.every(v => v.gain.gain.peak === 0.43), "Fester Referenzpegel 0,43");
});

suite("tools");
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
  for (const lang of ["fr", "es", "it", "nl", "da", "no", "pl", "tr", "uk", "ur", "ar", "sv", "el", "fi", "pt", "ja", "cs", "ko", "hu"]) {
    // In Japan (タン, タタ, タカタカ) und Korea (1 & 2 &) zählt man Rhythmen, das steht dort unter „count“. In Ungarn lernt man sie mit Kodály-Silben.
    const expected = lang === "hu" ? "kodaly" : ["ja", "ko"].includes(lang) ? "count" : "takadimi";
    assert.equal(sb.getRhythmWheelDefaultLabelMode(lang), expected, `Standard für ${lang} sollte ${expected} sein`);
    const modes = [...sb.getRhythmWheelAvailableModes(lang)].map(m => m.id);
    assert.deepEqual(modes, lang === "hu" ? ["kodaly", "count", "takadimi"] : ["takadimi", "count", "kodaly"]);
  }
  assert.deepEqual([...sb.getRhythmWheelAvailableModes("de")].map(m => m.id), ["words", "count", "takadimi", "kodaly"]);
  assert.deepEqual([...sb.getRhythmWheelAvailableModes("en")].map(m => m.id), ["words", "count", "takadimi", "kodaly"]);

  const refHtml = sb.renderRhythmReferenceHTML();
  assert.ok(refHtml.includes("data-rhythm-wheel-mount"), "Mount-Container fehlt in renderRhythmReferenceHTML");
});

suite("navigation");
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

suite("exercise-ui");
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

// =====================================================
// Gemerkte Übungen, Schema-4-Migration & mehrstufige Übe-Mixe
// =====================================================
suite("profile");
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

suite("knowledge");
runTest("Wissensmodul Intonation: Renderer, direkter Übungs-Link & Entdecker-Modus", () => {
  const html = sb.renderIntonationReferenceHTML();
  assert.ok(html.includes('data-k-figure="inton-cents"'), "Intonations-Kapitel braucht Hörbeispiele");
  assert.ok(html.includes('data-kf-play="chord"'), "Intonations-Kapitel braucht Akkord-Vergleich");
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

suite("onboarding");
runTest("Willkommens-Assistent: Sprach-Mottos in eigener Sprache", () => {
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
});

suite("exercise-ui");
runTest("UI: Auswahlfenster tragen die Akzentfarbe ihrer Pille (pop-accent-* = chip-*)", () => {
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const pairs = getLex("PILL_POPOVER_PAIRS").map(p => [...p]);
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

suite("knowledge");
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

  // Parität aller im Test geladenen Sprachpakete (ohne Laufzeit-Fallback).
  for (const lang of ["en", "fr", "es", "it", "nl", "da", "no", "pl", "tr", "uk", "ur", "ar", "sv", "el", "fi", "pt", "ja", "cs", "ko", "hu"]) {
    const data = getLex("LOCALIZED_KNOWLEDGE_BY_LANG")[lang].data;
    const rList = data.rhythmInstruments;
    assert.ok(Array.isArray(rList) && rList.length === rhythmDE.length, `rhythmInstruments Länge in ${lang} weicht ab`);
    rList.forEach((it, idx) => {
      assert.ok(it.earTip && it.earTip.length > 5, `rhythmInstruments[${idx}].earTip fehlt in ${lang}`);
    });
    const mMap = data.instrumentModules;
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

suite("navigation");
runTest("Über-Fenster: Hilfe-Knopf, Hilfe-Ansicht, Icons und Sprachpakete", () => {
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
  const langs = ["de", "en", "fr", "es", "it", "nl", "da", "no", "pl", "tr", "uk", "ur", "ar", "sv", "el", "fi", "pt", "ja", "cs", "ko", "hu"];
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

runTest("Über-Fenster: „Was ist neu?“ (Kachel, Lazy-Modul, 5 Releases & Synchronität mit version.js)", () => {
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  assert.ok(html.includes('data-about-action="whats-new"'), 'Über-Fenster braucht die Kachel data-about-action="whats-new"');
  assert.ok(html.includes('id="aboutWhatsNewPane"'), "Über-Fenster braucht die Ansicht #aboutWhatsNewPane");
  assert.ok(html.includes('id="aboutWhatsNewBackBtn"'), "Was-ist-neu-Ansicht braucht #aboutWhatsNewBackBtn");
  assert.ok(
    html.includes('data-lazy-module="whats-new" data-lazy-src="js/whats-new.js"'),
    "js/whats-new.js muss als lazy Platzhalter in index.html stehen"
  );

  assert.equal(typeof sb.openAboutWhatsNew, "function", "openAboutWhatsNew muss definiert sein");
  assert.equal(typeof sb.closeAboutWhatsNew, "function", "closeAboutWhatsNew muss definiert sein");
  assert.equal(typeof sb.isAboutWhatsNewOpen, "function", "isAboutWhatsNewOpen muss definiert sein");
  assert.equal(typeof sb.ensureWhatsNewScriptLoaded, "function", "ensureWhatsNewScriptLoaded muss definiert sein");
  assert.equal(typeof sb.getWhatsNewData, "function", "getWhatsNewData muss definiert sein");

  const maxReleases = getLex("LAUSCHER_WHATS_NEW_MAX_RELEASES");
  const releases = getLex("LAUSCHER_WHATS_NEW_RELEASES");
  const versionInfo = getLex("LAUSCHER_VERSION");
  assert.equal(maxReleases, 5, "LAUSCHER_WHATS_NEW_MAX_RELEASES muss 5 sein");
  assert.ok(Array.isArray(releases) && releases.length >= 1 && releases.length <= maxReleases,
    `LAUSCHER_WHATS_NEW_RELEASES muss 1 bis ${maxReleases} Einträge enthalten (aktuell ${releases?.length})`);
  assert.equal(
    releases[0].version,
    versionInfo.name,
    `Oberster Eintrag in js/whats-new.js (${releases[0]?.version}) muss zu version.js (${versionInfo.name}) passen – bei Releases bitte js/whats-new.js aktualisieren (RELEASING.md)`
  );

  const seenVersions = new Set();
  for (const rel of releases) {
    assert.ok(rel.version && !seenVersions.has(rel.version), `Doppelte oder leere Version in js/whats-new.js: ${rel.version}`);
    seenVersions.add(rel.version);
    assert.match(String(rel.date || ""), /^\d{4}-\d{2}-\d{2}$/, `Ungültiges Datum in js/whats-new.js für ${rel.version}`);
    assert.ok(Array.isArray(rel.de) && rel.de.length >= 1, `Deutsche Punkte fehlen für ${rel.version}`);
    assert.ok(Array.isArray(rel.en) && rel.en.length >= 1, `Englische Punkte fehlen für ${rel.version}`);
    for (const item of [...rel.de, ...rel.en]) {
      assert.ok(typeof item === "string" && item.trim().length > 0, `Leerer Punkt in js/whats-new.js (${rel.version})`);
    }
  }

  const deData = sb.getWhatsNewData("de");
  assert.equal(deData.lang, "de");
  assert.equal(deData.showLangNotice, false);
  assert.match(deData.releases[0].dateLabel, /^\d{2}\.\d{2}\.\d{4}$/);

  const enData = sb.getWhatsNewData("en");
  assert.equal(enData.lang, "en");
  assert.equal(enData.showLangNotice, false);

  const frData = sb.getWhatsNewData("fr");
  assert.equal(frData.lang, "en");
  assert.equal(frData.showLangNotice, true);
  assert.deepEqual(frData.releases[0].items, enData.releases[0].items);
});

runTest("Startseite: passende Gedanken ohne Druck, Wiederholung oder fremde Übungsmodi", () => {
  const st = getLex("state");
  const quotes = getLex("LAUSCHEBAER_QUOTES");
  const old = { currentQuoteIndex: st.currentQuoteIndex, heroQuoteContext: st.heroQuoteContext, heroQuoteRemaining: st.heroQuoteRemaining };
  try {
    assert.equal(new Set(quotes.map(q => q.id)).size, quotes.length);
    assert.equal(new Set(quotes.map(q => q.text)).size, quotes.length);
    for (const q of quotes) {
      assert.ok(q.cat && q.text && !q.weight);
      for (const mode of q.modes || []) assert.ok(sb.getExerciseModeSpec(mode), mode);
    }
    for (const mode of Object.keys(getLex("EXERCISE_MODE_REGISTRY"))) {
      assert.ok(quotes.some(q => q.modes?.includes(mode)), "Kein passender Gedanke für " + mode);
    }
    // Beim Neustart kann auch ein Modus mit nur einem Tipp anders beginnen.
    const math = getLex("Math");
    const random = math.random;
    try {
      for (const greeting of [false, true]) {
        math.random = () => greeting ? 0.999 : 0;
        st.heroQuoteContext = null;
        st.currentQuoteIndex = -1;
        sb.pickHeroQuote("notation-bass", false);
        assert.equal(quotes[st.currentQuoteIndex].badge === "hero.welcome", greeting);
        if (greeting) sb.pickHeroQuote("notation-bass", false, true);
        assert.ok(quotes[st.currentQuoteIndex].modes.includes("notation-bass"));
      }
    } finally {
      math.random = random;
    }
    st.heroQuoteContext = null;
    sb.pickHeroQuote("interval-melodic", true);
    assert.equal(quotes[st.currentQuoteIndex].badge, "hero.welcome");
    sb.pickHeroQuote("interval-melodic", true, true);
    assert.ok(quotes[st.currentQuoteIndex].modes.includes("interval-melodic"));
    for (const mode of ["notation-bass", "rhythm-tap", "prod-eq-noise", "voice-listening", ""]) {
      sb.pickHeroQuote(mode, false);
      const first = st.currentQuoteIndex;
      if (mode) assert.ok(quotes[first].modes.includes(mode));
      sb.pickHeroQuote(mode, false);
      assert.equal(st.currentQuoteIndex, first, "Erneutes Rendern behält den Gedanken");
      const seen = new Set([first]);
      const pool = sb.getHeroQuotePool(mode);
      for (let i = 1; i < pool.length; i++) {
        sb.pickHeroQuote(mode, false, true);
        seen.add(st.currentQuoteIndex);
      }
      assert.equal(seen.size, pool.length);
      for (const i of seen) assert.ok(!quotes[i].modes || quotes[i].modes.includes(mode));
      const last = st.currentQuoteIndex;
      sb.pickHeroQuote(mode, false, true);
      assert.notEqual(st.currentQuoteIndex, last);
    }
  } finally {
    Object.assign(st, old);
  }
});

// =====================================================
// 11. KLANG-LABOR (FREEPLAY) & GRIFFBRETT (FRETBOARD)
// =====================================================
suite("tools");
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

    assert.deepEqual({ ...sb.getFreeplayMiniStaffStep(60, 0) }, { diatonic: 28, acc: 0 }, "C4");
    assert.deepEqual({ ...sb.getFreeplayMiniStaffStep(66, 3) }, { diatonic: 31, acc: 1 }, "Fis4");
    assert.deepEqual({ ...sb.getFreeplayMiniStaffStep(66, 4) }, { diatonic: 32, acc: -1 }, "Ges4");
    assert.deepEqual({ ...sb.getFreeplayMiniStaffStep(71, 0) }, { diatonic: 35, acc: -1 }, "Ces5 klingt wie H4, steht aber eine Stufe höher");
    assert.deepEqual({ ...sb.getFreeplayMiniStaffStep(69, 6) }, { diatonic: 34, acc: -2 }, "Heses4");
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
suite("exam");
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

suite("answers");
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
suite("warmup");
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

runTest("Einsingen: Die Tonspur folgt jedem Ton, auch abwärts in melodisch Moll", () => {
  const catalog = getLex("WARMUP_STEP_CATALOG");
  for (const step of Object.values(catalog).filter(s => s.kind === "vocal-pattern")) {
    const labels = sb.getWarmupDegrees(step);
    assert.equal(labels.length, step.noteBeats.length, step.id);
    assert.ok(labels.every(Boolean), step.id);
  }
  assert.deepEqual([...sb.getWarmupDegrees(catalog["minor-melodic-scale"])],
    ["1", "2", "♭3", "4", "5", "6", "7", "8", "♭7", "♭6", "5", "4", "♭3", "2", "1"]);
});

runTest("Einsingen: Restzeit der Schlusskadenz und Tempowechsel erst ab der nächsten Runde", () => {
  const presetId = "breath-choir";
  const steps = sb.getWarmupStepsForPreset(presetId);
  const stepIndex = steps.length - 1;
  const step = steps[stepIndex];
  assert.equal(step.kind, "choir-cadence");
  for (let midi = 36; midi <= 82; midi++) {
    const bass = sb.getWarmupChoirBass(midi);
    assert.ok(bass >= 36 && bass <= midi);
    assert.equal(bass % 12, midi % 12);
  }
  const beats = 1.25 + 0.8 + 4 * step.stackStepBeats + step.holdBeats + step.postRestBeats;
  assert.equal(sb.getWarmupRoundDurationSec(step, 120), beats / 2);
  const w = { presetId, stepIndex, status: "running", keyOffsetIndex: 0, bpm: 120, roundBpm: 80 };
  const expected = beats * 60 / 80 + (sb.getWarmupStepRoundCount(step) - 1) * beats / 2;
  assert.equal(sb.getWarmupRemainingSec(w), Math.round(expected));
  assert.equal(sb.getWarmupRemainingSec({ ...w, status: "paused" }),
    Math.round(sb.getWarmupStepRoundCount(step) * beats / 2));
});

runTest("Einsingen: Beim Schrittwechsel bleiben keine Signale der vorigen Übung stehen", () => {
  const w = { voiceRange: "alto", bpm: 90, activeMidis: [60], patternIndex: 2,
    breathCueText: "Einatmen", hintText: "Zyklus 1/3", vowelLabel: "A", roundStartedWallMs: 412 };
  sb.resetWarmupCues(w);
  assert.equal(w.activeMidis.length, 0);
  assert.equal(w.patternIndex, -1);
  assert.equal(w.breathCueText + w.hintText + w.vowelLabel, "");
  assert.equal(w.roundStartedWallMs, 0);
  assert.equal(w.voiceRange, "alto");
  assert.equal(w.bpm, 90);
});

suite("sing");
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

suite("tools");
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
    assert.ok(sb.getMetronomeTempoMarking(140).startsWith("Allegro ("));
    assert.ok(sb.getMetronomeTempoMarking(160).startsWith("Vivace"));
    assert.ok(sb.getMetronomeTempoMarking(210).startsWith("Presto"));
    // Metronom und Tempo-Karten nennen dasselbe Tempo: Jeder Wert liegt im BPM-Bereich der Karte oder in einer Lücke
    const cards = getLex("NOTATION_TERMS_CATALOG").filter(e => /^\d+–\d+\sBPM$/.test(e.bpmHint || ""))
      .map(e => ({ name: e.term.split(" ")[0], range: e.bpmHint.match(/\d+/g).map(Number) }));
    assert.equal(cards.length, 8);
    for (let bpm = 40; bpm <= 200; bpm++) {
      const fitting = cards.filter(c => bpm >= c.range[0] && bpm <= c.range[1]).map(c => c.name);
      const name = sb.getMetronomeTempoMarking(bpm).split(" ")[0];
      assert.ok(fitting.length === 0 || fitting.includes(name), `${bpm} BPM: Metronom ${name}, Karte ${fitting.join("/")}`);
    }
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

// =====================================================
// Modulare Suiten (scripts/tests/*.test.js) laden & ausführen
// =====================================================
harness.loadSuiteFiles(path.join(__dirname, "tests"), {
  sb,
  getLex,
  assert,
  fs,
  path,
  vm,
  ROOT,
  createStubElement,
  loadAppSandbox,
  harnessOpts: harness.opts
});

harness.run().catch((err) => {
  console.error(err && err.stack ? err.stack : err);
  process.exitCode = 1;
});
