/**
 * Deterministische Grenzwert-Tests für js/audio-voices.js (ausgekoppelt in PR #178).
 * Suite audio.
 */
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  t.suite("audio");

  t.test("getGuitarChordVoicing: Dreiklänge, Umkehrungen, Septakkorde (auslassbare Quinte) & Randfälle", { tier: "fast" }, () => {
    const Sampler = getLex("EarLabSampledInstrument");
    const pcOf = (n) => ((Sampler.noteToMidi(n) % 12) + 12) % 12;

    // Zu wenige Töne (< 3) oder > 4 verschiedene Tonklassen → null
    assert.equal(sb.getGuitarChordVoicing([]), null);
    assert.equal(sb.getGuitarChordVoicing(["C4"]), null);
    assert.equal(sb.getGuitarChordVoicing(["C4", "E4"]), null);
    assert.equal(sb.getGuitarChordVoicing(["C3", "E3", "G3", "Bb3", "D4"]), null);

    // Dreiklänge & Umkehrungen: 4–6 Saiten, richtiger Basston, alle Dreiklangstöne vorhanden, aufsteigend
    const triadCases = [
      { label: "C-Dur Grundstellung", notes: ["C3", "E3", "G3"], bass: null, reqPcs: [0, 4, 7], bassPc: 0 },
      { label: "C/E (1. Umkehrung)", notes: ["C4", "E4", "G4"], bass: "E3", reqPcs: [0, 4, 7], bassPc: 4 },
      { label: "C/G (2. Umkehrung)", notes: ["C4", "E4", "G4"], bass: "G3", reqPcs: [0, 4, 7], bassPc: 7 },
      { label: "a-Moll", notes: ["A3", "C4", "E4"], bass: null, reqPcs: [9, 0, 4], bassPc: 9 },
      { label: "F-Dur (Barré)", notes: ["F3", "A3", "C4"], bass: null, reqPcs: [5, 9, 0], bassPc: 5 }
    ];
    for (const c of triadCases) {
      const voicing = sb.getGuitarChordVoicing(c.notes, c.bass);
      assert.ok(Array.isArray(voicing) && voicing.length >= 4 && voicing.length <= 6, `${c.label}: ungültiges Voicing ${voicing}`);
      const midis = voicing.map(n => Sampler.noteToMidi(n));
      for (let i = 1; i < midis.length; i++) {
        assert.ok(midis[i] >= midis[i - 1], `${c.label}: nicht sortiert ${voicing}`);
      }
      assert.equal(pcOf(voicing[0]), c.bassPc, `${c.label}: falscher Basston ${voicing[0]}`);
      const pcs = new Set(voicing.map(pcOf));
      for (const req of c.reqPcs) {
        assert.ok(pcs.has(req), `${c.label}: Tonklasse ${req} fehlt in ${voicing}`);
      }
      // Cache-Treffer liefert konsistentes Ergebnis
      assert.deepEqual([...sb.getGuitarChordVoicing(c.notes, c.bass)], [...voicing]);
    }

    // Vierklänge (Septakkorde): Grundton, Terz und Septime müssen klingen; höchstens die Quinte darf fehlen
    const seventhCases = [
      { label: "G7", notes: ["G3", "B3", "D4", "F4"], bass: null, mustHave: [7, 11, 5], bassPc: 7 },
      { label: "Cmaj7", notes: ["C3", "E3", "G3", "B3"], bass: null, mustHave: [0, 4, 11], bassPc: 0 },
      { label: "Dm7", notes: ["D3", "F3", "A3", "C4"], bass: null, mustHave: [2, 5, 0], bassPc: 2 },
      { label: "G7/B (1. Umkehrung)", notes: ["G3", "B3", "D4", "F4"], bass: "B2", mustHave: [7, 11, 5], bassPc: 11 }
    ];
    for (const c of seventhCases) {
      const voicing = sb.getGuitarChordVoicing(c.notes, c.bass);
      assert.ok(Array.isArray(voicing) && voicing.length >= 4, `${c.label}: kein Voicing gefunden`);
      assert.equal(pcOf(voicing[0]), c.bassPc, `${c.label}: Basston ${voicing[0]} passt nicht`);
      const pcs = new Set(voicing.map(pcOf));
      for (const req of c.mustHave) {
        assert.ok(pcs.has(req), `${c.label}: Pflichtton ${req} fehlt in ${voicing}`);
      }
    }
  });

  t.test("buildPitchCurve & getPitchedDurationSec: unsortierte Punkte, Abwärts-Bending & Mindest-Rate", { tier: "fast" }, () => {
    // Unsortierte Punkte werden nach Zeit sortiert; Abwärts-Bending (-2 Halbtöne) verlangsamt Verbrauch
    const curve = sb.buildPitchCurve([[0.2, -2], [0, 0]]);
    assert.ok(curve && curve.factors.length > 2);
    assert.equal(curve.endStep, -2);
    assert.ok(Math.abs(curve.factors[0] - 1) < 1e-6);
    assert.ok(Math.abs(curve.factors[curve.factors.length - 1] - Math.pow(2, -2 / 12)) < 1e-6);

    // Ein Sample wird bei negativem Bending länger gespielt als ohne Verlauf
    const baseDur = sb.getPitchedDurationSec(1.0, 1.0, null);
    const bentDownDur = sb.getPitchedDurationSec(1.0, 1.0, curve);
    assert.ok(bentDownDur > baseDur, `Abwärts-Bending muss Dauer verlängern (${bentDownDur} <= ${baseDur})`);

    // Zu kleine Rate wird sicher auf 0,25 geklemmt (keine Division durch 0 / Infinity)
    assert.equal(sb.getPitchedDurationSec(1.0, 0, null), 4.0);
    assert.equal(sb.getPitchedDurationSec(1.0, -2, null), 4.0);
    assert.ok(Number.isFinite(sb.getPitchedDurationSec(1.0, 0.05, curve)));
  });

  t.test("Gesang: Jede zu tiefe Aufnahme spielt um ihre gemessenen Cent höher, die übrigen Instrumente bleiben unberührt", { tier: "fast" }, () => {
    const Sampler = getLex("EarLabSampledInstrument");
    const config = getLex("SAMPLED_STEM_CONFIG");
    const cents = config.voice.sampleCents;
    // Aufnahmen im Gesangspaket, geschrieben wie dort
    const notes = ["E2", "G2", "A#2", "C#3", "E3", "G3", "A#3", "C#4", "E4", "G4", "A#4", "C#5", "E5", "G5", "A#5"];
    assert.deepEqual(Object.keys(cents).filter(note => !notes.includes(note)), []);
    const build = options => new Sampler({ urls: Object.fromEntries(notes.map(note => [note, { duration: 2 }])), ...options }).samples;
    const plain = build({});
    build({ sampleCents: cents }).forEach((sample, i) => {
      const shift = (sample.midi - plain[i].midi) * 100;
      assert.ok(Math.abs(shift - (cents[sample.note] || 0)) < 1e-6, `${sample.note}: ${shift}`);
      // Liegt die Aufnahme tiefer als ihr Name, muss sie schneller laufen (sample.midi kleiner)
      assert.ok(Math.abs(shift) <= 20);
    });
    assert.deepEqual(Object.keys(config).filter(key => config[key].sampleCents), ["voice"]);
  });

  t.test("createSoftClipperCurve, dbToLinearGain & triRand01: Linearität, Symmetrie & Sättigungsgrenzen", { tier: "fast" }, () => {
    const curve = sb.createSoftClipperCurve(1025);
    assert.equal(curve.length, 1025);
    // Mittelpunkt (x = 0) exakt 0
    assert.equal(curve[512], 0);
    // Ungerade Symmetrie, strikte Monotonie, exakte Linearität bis ±0,72 & Ceiling < 0,94
    for (let i = 0; i < curve.length; i++) {
      const x = (i * 2) / (curve.length - 1) - 1;
      assert.ok(Math.abs(curve[i] + curve[curve.length - 1 - i]) < 1e-5, `Asymmetrie bei i=${i}`);
      assert.ok(Math.abs(curve[i]) < 0.94, `Ceiling überschritten bei x=${x}: ${curve[i]}`);
      if (Math.abs(x) <= 0.72) {
        assert.ok(Math.abs(curve[i] - x) < 1e-5, `Nicht linear im Kniebereich x=${x}: ${curve[i]}`);
      }
      if (i > 0) {
        assert.ok(curve[i] >= curve[i - 1], `Nicht monoton bei i=${i}`);
      }
    }

    // dbToLinearGain
    assert.equal(sb.dbToLinearGain(0), 1);
    assert.ok(Math.abs(sb.dbToLinearGain(-20) - 0.1) < 1e-9);
    assert.ok(Math.abs(sb.dbToLinearGain(20) - 10) < 1e-9);
    assert.equal(sb.dbToLinearGain(NaN), 1);
    assert.equal(sb.dbToLinearGain("invalid"), 1);

    // triRand01
    assert.equal(sb.triRand01(() => 0), 0);
    assert.equal(sb.triRand01(() => 1), 1);
    assert.equal(sb.triRand01(() => 0.5), 0.5);
  });
};
