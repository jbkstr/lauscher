/**
 * Deterministische Logik-, DSP- und Randfall-Tests für das Stimmgerät
 * (js/tuner-dsp.js & reine Logik in js/tuner.js).
 */
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  t.suite("tuner");

  function makeSignal(freq, sr, len, harmonics = [1, 0.5, 0.25, 0.12], amp = 0.35, phaseOffset = 0) {
    const out = new Float32Array(len);
    const twoPi = 2 * Math.PI;
    for (let i = 0; i < len; i++) {
      let s = 0;
      const tSec = i / sr;
      for (let h = 0; h < harmonics.length; h++) {
        const w = harmonics[h];
        if (!w) continue;
        s += w * Math.sin(twoPi * freq * (h + 1) * tSec + phaseOffset);
      }
      out[i] = s * amp;
    }
    return out;
  }

  function centsDiff(fActual, fTarget) {
    return 1200 * Math.log2(fActual / fTarget);
  }

  t.test("Umrechnung: tunerNoteToMidi, tunerMidiToFreq, tunerFreqToMidiFloat & tunerRmsToDb (Randfälle)", { tier: "fast" }, () => {
    // Randlagen, Enharmonik & ungültige Eingaben (Fallback 69 = A4)
    assert.equal(sb.tunerNoteToMidi("C-1"), 0);
    assert.equal(sb.tunerNoteToMidi("B-1"), 11);
    assert.equal(sb.tunerNoteToMidi("A0"), 21);
    assert.equal(sb.tunerNoteToMidi("C8"), 108);
    assert.equal(sb.tunerNoteToMidi("Cb4"), 59);
    assert.equal(sb.tunerNoteToMidi("E#4"), 65);
    assert.equal(sb.tunerNoteToMidi("B#3"), 60);
    for (const bad of ["", null, undefined, "H4", "C", "A44", "X#3", "a4", "C##4"]) {
      assert.equal(sb.tunerNoteToMidi(bad), 69, `Ungültige Note ${JSON.stringify(bad)} muss auf A4 (69) zurückfallen`);
    }

    // A4-Kammerton-Abweichungen & Roundtrip über Klaviatur A0–C8
    for (const a4 of [415, 430, 432, 440, 442, 450]) {
      assert.ok(Math.abs(sb.tunerMidiToFreq(69, a4) - a4) < 1e-9);
      for (const midi of [21, 28, 40, 60, 69, 84, 108]) {
        const freq = sb.tunerMidiToFreq(midi, a4);
        assert.ok(Number.isFinite(freq) && freq > 0);
        const back = sb.tunerFreqToMidiFloat(freq, a4);
        assert.ok(Math.abs(back - midi) < 1e-9, `Roundtrip MIDI ${midi} @ A4=${a4}: ${back}`);
      }
    }
    // Ungültige Kammertöne fallen auf 440 Hz zurück
    assert.ok(Math.abs(sb.tunerMidiToFreq(69, 0) - 440) < 1e-9);
    assert.ok(Math.abs(sb.tunerMidiToFreq(69, -440) - 440) < 1e-9);
    assert.ok(Math.abs(sb.tunerMidiToFreq(69, NaN) - 440) < 1e-9);

    // Frequenz <= 0 oder nicht endlich → NaN
    for (const badF of [0, -1, -440, NaN, Infinity, -Infinity]) {
      assert.ok(Number.isNaN(sb.tunerFreqToMidiFloat(badF, 440)), `freq=${badF} muss NaN liefern`);
    }

    // tunerRmsToDb: Stille, negative Werte, 0 dBFS und Dekaden
    assert.ok(Math.abs(sb.tunerRmsToDb(1) - 0) < 1e-9);
    assert.ok(Math.abs(sb.tunerRmsToDb(0.1) - (-20)) < 1e-9);
    assert.ok(Math.abs(sb.tunerRmsToDb(0.01) - (-40)) < 1e-9);
    assert.ok(Math.abs(sb.tunerRmsToDb(0) - (-140)) < 1e-9);
    assert.ok(Math.abs(sb.tunerRmsToDb(-0.5) - (-140)) < 1e-9);
    assert.ok(Math.abs(sb.tunerRmsToDb(1e-12) - (-140)) < 1e-9);
  });

  t.test("DSP-Profile & Transpositionen: alle Instrumente, Bb/Eb/F/G und Fallbacks", { tier: "fast" }, () => {
    const instruments = getLex("TUNER_INSTRUMENTS");
    const profiles = getLex("TUNER_DSP_PROFILES");

    for (const [key, def] of Object.entries(instruments)) {
      const p = sb.getTunerDspProfile(key);
      assert.ok(p && p.id === def.dspProfile, `Instrument ${key} erwartet Profil ${def.dspProfile}, erhielt ${p?.id}`);
      assert.equal(p, profiles[def.dspProfile]);
      assert.ok(Array.isArray(p.searchRange) && p.searchRange[0] > 0 && p.searchRange[1] > p.searchRange[0]);
    }
    // Unbekannte / leere Schlüssel fallen sicher auf chromatic zurück
    for (const fallbackKey of ["", null, undefined, "ukulele-unknown", "__proto__"]) {
      assert.equal(sb.getTunerDspProfile(fallbackKey), profiles.chromatic);
    }

    // Transpositionen für unterstützte Instrumente (chromatic, winds)
    for (const inst of ["chromatic", "winds"]) {
      assert.equal(sb.getTunerTranspositionSemis({ instrument: inst, transposition: "C" }), 0);
      assert.equal(sb.getTunerTranspositionSemis({ instrument: inst, transposition: "Bb" }), 2);
      assert.equal(sb.getTunerTranspositionSemis({ instrument: inst, transposition: "Eb" }), 9);
      assert.equal(sb.getTunerTranspositionSemis({ instrument: inst, transposition: "F" }), 7);
      // Nicht definierte Transposition (z. B. G) → sauberer Fallback 0
      assert.equal(sb.getTunerTranspositionSemis({ instrument: inst, transposition: "G" }), 0);
      assert.equal(sb.getTunerTranspositionSemis({ instrument: inst, transposition: "" }), 0);
    }
    // Instrumente ohne Transpositionsunterstützung bleiben immer bei 0
    for (const inst of ["guitar", "eguitar", "ebass", "piano", "voice", "violin", "cello", "banjo"]) {
      assert.equal(sb.getTunerTranspositionSemis({ instrument: inst, transposition: "Bb" }), 0);
      assert.equal(sb.getTunerTranspositionSemis({ instrument: inst, transposition: "Eb" }), 0);
    }
    assert.equal(sb.getTunerTranspositionSemis(null), 0);
    assert.equal(sb.getTunerTranspositionSemis({}), 0);
  });

  t.test("Railsback-Spreizung, Sweetened Guitar & Zielfrequenz-Berechnung", { tier: "fast" }, () => {
    // Railsback: Randklemmung, Stützstellen, lineare Interpolation & strenge Monotonie
    assert.equal(sb.getTunerRailsbackOffset(0), -30.0);
    assert.equal(sb.getTunerRailsbackOffset(21), -30.0);
    assert.equal(sb.getTunerRailsbackOffset(60), -0.5);
    assert.equal(sb.getTunerRailsbackOffset(69), 0.0);
    assert.equal(sb.getTunerRailsbackOffset(108), 32.0);
    assert.equal(sb.getTunerRailsbackOffset(127), 32.0);
    // Mittelpunkt zwischen C2 (36, -10) und C3 (48, -3) = F#2 (42, -6.5)
    assert.ok(Math.abs(sb.getTunerRailsbackOffset(42) - (-6.5)) < 1e-9);
    // Streng monoton steigend von A0 (21) bis C8 (108)
    let prev = -Infinity;
    for (let m = 21; m <= 108; m++) {
      const c = sb.getTunerRailsbackOffset(m);
      assert.ok(c > prev, `Railsback nicht monoton bei MIDI ${m}: ${c} <= ${prev}`);
      prev = c;
    }

    // Sweetened Guitar: 6-saitig & 7-saitig, über stringIndex und über midi-Fallback
    const g6 = { instrument: "guitar", tuning: "standard", guitarSweetened: true, a4: 440 };
    assert.equal(sb.getTunerSweetenedOffset(g6, 0, 40), -2.3);
    assert.equal(sb.getTunerSweetenedOffset(g6, 4, 59), 0.0);
    assert.equal(sb.getTunerSweetenedOffset(g6, 5, 64), -0.5);
    // Ohne stringIndex (-1): Zuordnung über MIDI-Tonhöhe der Leersaite
    assert.equal(sb.getTunerSweetenedOffset(g6, -1, 45), -1.9); // A2 = Saite 1
    assert.equal(sb.getTunerSweetenedOffset(g6, -1, 61), 0);    // keine Leersaite
    // Ausgeschaltet oder ungeeignetes Instrument
    assert.equal(sb.getTunerSweetenedOffset({ ...g6, guitarSweetened: false }, 0, 40), 0);
    assert.equal(sb.getTunerSweetenedOffset({ instrument: "ebass", tuning: "four", guitarSweetened: true }, 0, 28), 0);
    assert.equal(sb.getTunerSweetenedOffset({ instrument: "guitar", tuning: "unknown", guitarSweetened: true }, 0, 40), 0);

    const g7 = { instrument: "eguitar", tuning: "sevenString", guitarSweetened: true, a4: 440 };
    assert.equal(sb.getTunerSweetenedOffset(g7, 0, 35), -2.5);  // B1
    assert.equal(sb.getTunerSweetenedOffset(g7, 1, 40), -2.3);  // E2
    assert.equal(sb.getTunerSweetenedOffset(g7, -1, 35), -2.5);

    // getTunerTargetOffsetCents & getTunerTargetFreq: isoliert je Instrument & A4
    assert.equal(sb.getTunerTargetOffsetCents(g6, 40, 0), -2.3);
    assert.equal(sb.getTunerTargetOffsetCents({ instrument: "guitar", tuning: "standard", pianoStretch: true }, 21), 0);
    const pianoStretch = { instrument: "piano", pianoStretch: true, a4: 442 };
    assert.equal(sb.getTunerTargetOffsetCents(pianoStretch, 21), -30.0);
    assert.equal(sb.getTunerTargetOffsetCents(pianoStretch, 108), 32.0);
    assert.equal(sb.getTunerTargetOffsetCents({ instrument: "piano", pianoStretch: false, a4: 442 }, 21), 0);

    const fA0Stretched = sb.getTunerTargetFreq(21, pianoStretch);
    const fA0Expected = sb.tunerMidiToFreq(21, 442) * Math.pow(2, -30 / 1200);
    assert.ok(Math.abs(fA0Stretched - fA0Expected) < 1e-9);
    const fE2Sweet = sb.getTunerTargetFreq(40, g6, 0);
    assert.ok(Math.abs(centsDiff(fE2Sweet, sb.tunerMidiToFreq(40, 440)) - (-2.3)) < 1e-6);
  });

  t.test("Biquad-Koeffizienten: Endlichkeit, BIBO-Stabilität & DC/Nyquist-Verstärkung im gesamten Bereich", { tier: "fast" }, () => {
    const sampleRates = [22050, 44100, 48000, 96000];
    const qs = [0.5411961, 0.7071068, 1.306563, 4.0];

    for (const sr of sampleRates) {
      const cutoffs = [1, 5, 25, 80, 440, 1800, 4200, sr * 0.25, sr * 0.45, sr * 0.6];
      for (const type of ["lowpass", "highpass"]) {
        for (const q of qs) {
          for (const fc of cutoffs) {
            const c = sb.computeTunerBiquadCoeffs(type, fc, q, sr);
            for (const v of [c.b0, c.b1, c.b2, c.a1, c.a2]) {
              assert.ok(Number.isFinite(v), `Nicht-endlicher Koeffizient (${type}, fc=${fc}, q=${q}, sr=${sr})`);
            }
            // Jury-Stabilitätskriterium für 1 + a1 z^-1 + a2 z^-2
            assert.ok(Math.abs(c.a2) < 1, `Instabil |a2|>=1 (${type}, fc=${fc}, q=${q}, sr=${sr}): a2=${c.a2}`);
            assert.ok(1 + c.a1 + c.a2 > 0, `Instabil 1+a1+a2<=0 (${type}, fc=${fc}, q=${q}, sr=${sr})`);
            assert.ok(1 - c.a1 + c.a2 > 0, `Instabil 1-a1+a2<=0 (${type}, fc=${fc}, q=${q}, sr=${sr})`);

            const dcGain = (c.b0 + c.b1 + c.b2) / (1 + c.a1 + c.a2);
            const nyqGain = (c.b0 - c.b1 + c.b2) / (1 - c.a1 + c.a2);
            if (type === "lowpass") {
              assert.ok(Math.abs(dcGain - 1) < 1e-6, `Lowpass DC-Gain != 1: ${dcGain}`);
              assert.ok(Math.abs(nyqGain) < 1e-6, `Lowpass Nyquist-Gain != 0: ${nyqGain}`);
            } else {
              assert.ok(Math.abs(dcGain) < 1e-6, `Highpass DC-Gain != 0: ${dcGain}`);
              assert.ok(Math.abs(nyqGain - 1) < 1e-6, `Highpass Nyquist-Gain != 1: ${nyqGain}`);
            }
          }
        }
      }
    }
  });

  t.test("DSP-Bausteine: Downsampler, Kammfilter, Onset-, Vibrato- und Phasen-Tracker", { tier: "fast" }, () => {
    const Downsampler = getLex("TunerLowFreqDownsampler");
    const Comb = getLex("TunerHarmonicCombFilter");
    const Onset = getLex("TunerOnsetDetector");
    const Vibrato = getLex("TunerVibratoTracker");
    const Phase = getLex("TunerPhaseTracker");

    // 1) Downsampler: Faktoren je Samplerate & DC-Entfernung
    const ds = new Downsampler();
    assert.equal(ds.getFactor(96000), 8);
    assert.equal(ds.getFactor(48000), 4);
    assert.equal(ds.getFactor(44100), 4);
    assert.equal(ds.getFactor(24000), 2);
    assert.equal(ds.getFactor(16000), 1);
    const dcPlusTone = makeSignal(55, 48000, 4096, [1], 0.4);
    for (let i = 0; i < dcPlusTone.length; i++) dcPlusTone[i] += 0.5;
    const dec = ds.process(dcPlusTone, 48000);
    assert.equal(dec.factor, 4);
    assert.equal(dec.length, 1024);
    let mean = 0;
    for (let i = 0; i < dec.length; i++) mean += dec.buffer[i];
    mean /= dec.length;
    assert.ok(Math.abs(mean) < 0.03, `DC-Anteil nicht entfernt: mean=${mean}`);

    // 2) Kammfilter: Bypass-Grenzen & Dämpfung nicht-harmonischer Nachbarfrequenz (1,5× f_lock)
    const comb = new Comb();
    const tone110 = makeSignal(110, 48000, 4096, [1, 0.5], 0.4);
    assert.equal(comb.process(tone110, 48000, 0, 0.7, 1), tone110);
    assert.equal(comb.process(tone110, 48000, 20, 0.7, 1), tone110);
    assert.equal(comb.process(tone110, 48000, 2000, 0.7, 1), tone110);
    const intrude165 = makeSignal(165, 48000, 4096, [1], 0.4);
    const rmsOf = (a) => {
      let s = 0;
      for (let i = 600; i < a.length - 600; i++) s += a[i] * a[i];
      return Math.sqrt(s / (a.length - 1200));
    };
    const kept110Rms = rmsOf(comb.process(tone110, 48000, 110, 0.85, 2));
    const cut165Rms = rmsOf(comb.process(intrude165, 48000, 110, 0.85, 2));
    assert.ok(kept110Rms > rmsOf(tone110) * 0.92, "Kammfilter muss Grundton/Obertöne durchlassen");
    assert.ok(cut165Rms < rmsOf(intrude165) * 0.35, "Kammfilter muss Nachbarfrequenz 1,5f deutlich dämpfen");

    // 3) Onset-Detektor: Pegel-Transient vs. Spectral-Flux-Onset vs. ruhiger Dauerton
    const onset = new Onset();
    const profileGuitar = sb.getTunerDspProfile("guitar");
    const magA = new Float32Array(130);
    magA[12] = 10; magA[24] = 5;
    // Erster Frame initialisiert prevMag → pegelbedingt Transient bei starkem Anstieg
    const o1 = onset.evaluate(magA, -22, -45, -60, -46.5, profileGuitar);
    assert.equal(o1.isTransient, true);
    assert.equal(o1.isOnset, true);
    // Gleiches Spektrum, stabiler Pegel → kein Onset
    const o2 = onset.evaluate(magA, -22, -22, -60, -46.5, profileGuitar);
    assert.equal(o2.isTransient, false);
    assert.equal(o2.isOnset, false);
    // Spektralwechsel bei konstantem Pegel (weicher Saitenwechsel) → Flux-Onset
    const magB = new Float32Array(130);
    for (let i = 30; i < 90; i++) magB[i] = 4;
    const o3 = onset.evaluate(magB, -22, -22, -60, -46.5, profileGuitar);
    assert.equal(o3.isTransient, false);
    assert.equal(o3.isOnset, true);

    // 4) Vibrato-Tracker: aus bei "off", ruhig bei Dauerton, erkennt 5,5 Hz Vibrato & mittelt exakt
    const vib = new Vibrato();
    const offRes = vib.push(69.1, 100, "off");
    assert.equal(offRes.active, false);
    assert.ok(Math.abs(offRes.centerCents - 6910) < 1e-6);

    // 22 Frames @ 25 ms (550 ms) mit 5,5 Hz Vibrato ±28 Cent um A4 (69,00)
    let lastVib = null;
    for (let k = 0; k < 24; k++) {
      const tMs = 1000 + k * 25;
      const centsOffset = 28 * Math.sin(2 * Math.PI * 5.5 * (k * 0.025));
      lastVib = vib.push(69 + centsOffset / 100, tMs, "active");
    }
    assert.equal(lastVib.active, true, "5,5-Hz-Vibrato muss erkannt werden");
    assert.ok(lastVib.rateHz >= 4.0 && lastVib.rateHz <= 7.5, `Unerwartete Vibrato-Rate: ${lastVib.rateHz}`);
    assert.ok(Math.abs(lastVib.centerCents - 6900) < 4.0, `Vibrato-Mittelpunkt ungenau: ${lastVib.centerCents}`);
    // Großer Sprung (> 95 Cent) setzt den Tracker sauber zurück
    const afterJump = vib.push(71, 1600, "active");
    assert.equal(afterJump.active, false);

    // 5) Quadratur-Phasen-Tracker: Sub-Cent-Genauigkeit, Abbruch bei großem Grobfehler & 2.-Oberton-Fallback
    const ph = new Phase();
    const sr = 48000;
    const fExact = 440 * Math.pow(2, 4.3 / 1200);
    const sigFine = makeSignal(fExact, sr, 8192, [1, 0.3], 0.4);
    const phRes = ph.track(sigFine, sr, 440, 69, fExact * 1.001);
    assert.equal(phRes.valid, true);
    assert.ok(Math.abs(phRes.cents - 4.3) < 0.35, `Phase-Tracker +4,3 ¢ ergab ${phRes.cents.toFixed(2)} ¢`);
    // Grobfehler > 26 Cent wird abgelehnt
    assert.equal(ph.track(sigFine, sr, 440, 69, 440 * Math.pow(2, 35 / 1200)).valid, false);
    // Tiefbass mit schwachem Grundton, starkem 2. Oberton (< 140 Hz) → harmonic === 2
    ph.reset();
    const fBass = 82.4069 * Math.pow(2, -6.2 / 1200);
    const sigWeakFund = makeSignal(fBass, sr, 8192, [0.02, 1.0, 0.3], 0.4);
    const phBass = ph.track(sigWeakFund, sr, 82.4069, 40, fBass);
    assert.equal(phBass.valid, true);
    assert.equal(phBass.harmonic, 2);
    assert.ok(Math.abs(phBass.cents - (-6.2)) < 0.4, `Bass-Phase-Tracker -6,2 ¢ ergab ${phBass.cents.toFixed(2)} ¢`);
  });

  t.test("Pitch-Erkennung: Tiefbass (B0), hohe Lagen (C6–A7), Oberton-Dominanz & Rauschen/Stille", { tier: "standard" }, (ctx) => {
    const sr = 48000;
    const winLen = 8192;
    const _tuner = getLex("_tuner");
    try {
      sb.resetTunerTrackingState(0);

      const cases = [
        { label: "5-Saiter Bass B0", freq: 30.8677, inst: "ebass", minF: 25, maxF: 350, harm: [0.4, 1.0, 0.7, 0.4], maxCents: 4.5 },
        { label: "Klavier C6", freq: 1046.5023, inst: "piano", minF: 25, maxF: 4200, harm: [1.0, 0.4, 0.2], maxCents: 2.5 },
        { label: "Klavier C7", freq: 2093.0045, inst: "piano", minF: 25, maxF: 4200, harm: [1.0, 0.3], maxCents: 3.0 },
        { label: "Klavier A7", freq: 3520.0, inst: "piano", minF: 25, maxF: 4200, harm: [1.0], maxCents: 4.0 },
        { label: "Gitarre A2 obertonreich", freq: 110.0, inst: "guitar", minF: 65, maxF: 1200, harm: [0.15, 0.9, 0.7, 0.4, 0.2], maxCents: 3.0 }
      ];

      for (const c of cases) {
        const sig = makeSignal(c.freq, sr, winLen, c.harm, 0.35);
        const prep = sb.prepareTunerMainWorkBuffer(sig, sr);
        const profile = sb.getTunerDspProfile(c.inst);
        const res = sb.detectTunerPitchWithProfile(sig, sr, prep, c.minF, c.maxF, profile, 0);
        assert.ok(res.freq > 0, `${c.label}: keine Frequenz erkannt`);
        const err = Math.abs(centsDiff(res.freq, c.freq));
        assert.ok(err <= c.maxCents, `${c.label}: ${res.freq.toFixed(2)} Hz statt ${c.freq} Hz (${err.toFixed(2)} ¢)`);
      }

      // Signal unterhalb der absoluten Gate-Schwelle (noiseGateAbsMinRms = 0.0005)
      const ultraQuiet = makeSignal(440, sr, winLen, [1], 0.0001);
      const prepQuiet = sb.prepareTunerMainWorkBuffer(ultraQuiet, sr);
      const resQuiet = sb.detectTunerPitchWithProfile(ultraQuiet, sr, prepQuiet, 27, 2000, sb.getTunerDspProfile("chromatic"), 0);
      assert.equal(resQuiet.freq, 0, "Signal unter noiseGateAbsMinRms muss stumm bleiben");

      // Deterministisches weißes Rauschen darf keine hohe Konfidenz liefern
      const noise = new Float32Array(winLen);
      for (let i = 0; i < winLen; i++) noise[i] = (Math.random() * 2 - 1) * 0.2;
      const prepNoise = sb.prepareTunerMainWorkBuffer(noise, sr);
      const resNoise = sb.detectTunerPitchWithProfile(noise, sr, prepNoise, 27, 2000, sb.getTunerDspProfile("chromatic"), 0);
      const cfg = getLex("TUNER_CONFIG");
      assert.ok(resNoise.freq === 0 || resNoise.clarity < cfg.clarityMin,
        `Weißes Rauschen darf nicht als klarer Ton gelten (freq=${resNoise.freq}, clarity=${resNoise.clarity})`);
    } finally {
      sb.resetTunerTrackingState(0);
      _tuner.tunedStrings.clear();
    }
  });

  t.test("Glättung, Median-Ausreißerfilter, Gate- & In-Tune-Hysterese (js/tuner.js)", { tier: "fast" }, () => {
    const _tuner = getLex("_tuner");
    const cfg = getLex("TUNER_CONFIG");
    const instruments = getLex("TUNER_INSTRUMENTS");
    try {
      // 1) pushTunerMedian: einzelner Oktav-Ausreißer wird unterdrückt, 2 konsistente Frames übernehmen Sprung
      sb.resetTunerTrackingState(0);
      assert.ok(Math.abs(sb.pushTunerMedian(440, 5) - 440) < 1e-6);
      assert.ok(Math.abs(sb.pushTunerMedian(440.5, 5) - 440.5) < 1e-6);
      assert.ok(Math.abs(sb.pushTunerMedian(439.8, 5) - 440) < 1e-6);
      // Einzelner Ausreißer (+1 Oktave = 880 Hz) darf Median nicht springen lassen
      const afterSpike = sb.pushTunerMedian(880, 5);
      assert.ok(Math.abs(afterSpike - 440) < 2, `Einzelner Ausreißer darf Median nicht kippen: ${afterSpike}`);
      // Zwei konsistente Frames auf neuem Ton (523,25 Hz = C5) setzen Median-Ring sofort um
      sb.pushTunerMedian(523.25, 5);
      const afterJump = sb.pushTunerMedian(523.4, 5);
      assert.ok(Math.abs(afterJump - 523.4) < 1.0, `Zwei konsistente Frames müssen Sprung übernehmen: ${afterJump}`);

      // 2) Noise-Gate-Hysterese über analyzeTunerBuffer (Öffnen +13,5 dB, Halten über +9,5 dB, Schließen darunter)
      sb.resetTunerTrackingState(0);
      _tuner.noiseInitUntil = 0; // Start-Kalibrierung abgeschlossen
      _tuner.noiseFloorDb = -60; // Öffnen bei -46,5 dB, Schließen bei -50,5 dB
      const sr = 48000;
      const prefs = { instrument: "chromatic", tuning: "standard", a4: 440, mode: "auto", displayMode: "gauge", transposition: "C" };
      const ctxObj = {
        prefs,
        inst: instruments.chromatic,
        profile: sb.getTunerDspProfile("chromatic"),
        tol: 4,
        strings: [],
        flat: false,
        isSingle: false,
        targetMidi: null,
        now: 500
      };
      // Unter Öffnungsschwelle (-54 dB → rms ≈ 0.002) bleibt Gate zu
      sb.analyzeTunerBuffer(makeSignal(440, sr, 4096, [1], 0.0025), sr, null, { ...ctxObj, now: 500 });
      assert.equal(_tuner.gateOpen, false);
      // Über Öffnungsschwelle (-20 dB → rms ≈ 0.1) öffnet Gate
      sb.analyzeTunerBuffer(makeSignal(440, sr, 4096, [1], 0.14), sr, null, { ...ctxObj, now: 530 });
      assert.equal(_tuner.gateOpen, true);
      // Zwischen Schließ- (-50,5 dB) und Öffnungsschwelle (-46,5 dB), z. B. -48 dB (amp ≈ 0.0056) → bleibt durch Hysterese offen
      sb.analyzeTunerBuffer(makeSignal(440, sr, 4096, [1], 0.0056), sr, null, { ...ctxObj, now: 560 });
      assert.equal(_tuner.gateOpen, true, "Hysterese muss Gate zwischen Close- und Open-Schwelle offen halten");
      // Unter Schließschwelle (-58 dB → amp ≈ 0.0018) → schließt Gate
      sb.analyzeTunerBuffer(makeSignal(440, sr, 4096, [1], 0.0018), sr, null, { ...ctxObj, now: 590 });
      assert.equal(_tuner.gateOpen, false, "Unter Schließschwelle muss Gate schließen");

      // 3) handleTunerNoPitch: Hold → Quiet-Fade → vollständiger Reset
      sb.resetTunerTrackingState(1000);
      _tuner.lastPitchAt = 1000;
      _tuner.smoothCents = 12;
      _tuner.emaFreq = 443;
      sb.handleTunerNoPitch(1000 + cfg.holdMs - 10);
      assert.equal(_tuner.inQuietFade, false);
      assert.equal(_tuner.smoothCents, 12);
      sb.handleTunerNoPitch(1000 + cfg.holdMs + 100);
      assert.equal(_tuner.inQuietFade, true);
      assert.ok(_tuner.smoothCents < 12 && _tuner.smoothCents > 0);
      sb.handleTunerNoPitch(1000 + cfg.holdMs + cfg.idleFadeMs + 20);
      assert.equal(_tuner.inQuietFade, false);
      assert.equal(_tuner.smoothCents, null);
      assert.equal(_tuner.emaFreq, 0);

      // 4) updateTunerReading: In-Tune-Haltezeit (450 ms) & Hysterese bis tol * 1,6
      sb.resetTunerTrackingState(2000);
      const readCtx = { ...ctxObj, now: 2000 };
      sb.updateTunerReading(440, 0.95, cfg.clarityMin, null, sr, { ...readCtx, now: 2000 });
      assert.equal(_tuner.inTune, false);
      assert.equal(_tuner.inTuneSince, 2000);
      sb.updateTunerReading(440, 0.95, cfg.clarityMin, null, sr, { ...readCtx, now: 2000 + cfg.inTuneHoldMs - 10 });
      assert.equal(_tuner.inTune, false);
      sb.updateTunerReading(440, 0.95, cfg.clarityMin, null, sr, { ...readCtx, now: 2000 + cfg.inTuneHoldMs + 10 });
      assert.equal(_tuner.inTune, true, "Nach Haltezeit in Zielzone muss inTune aktiv sein");
      // Leichte Abweichung (z. B. +5 Cent > tol=4, aber <= tol*1,6=6,4) behält inTune über Hysterese
      const fSlight = 440 * Math.pow(2, 5.2 / 1200);
      _tuner.smoothCents = 5.0;
      sb.updateTunerReading(fSlight, 0.95, cfg.clarityMin, null, sr, { ...readCtx, now: 2600 });
      assert.equal(_tuner.inTune, true, "Hysterese innerhalb tol*1,6 hält inTune");
      // Deutlich außerhalb (+15 Cent > 6,4) löst inTune sofort
      const fOff = 440 * Math.pow(2, 15 / 1200);
      _tuner.smoothCents = 14.0;
      sb.updateTunerReading(fOff, 0.95, cfg.clarityMin, null, sr, { ...readCtx, now: 2650 });
      assert.equal(_tuner.inTune, false, "Abweichung > tol*1,6 muss inTune zurücksetzen");
    } finally {
      sb.resetTunerTrackingState(0);
      _tuner.tunedStrings.clear();
    }
  });

  t.test("Reine Tuner-Helfer: Formatierung, PCM16-Dekoder, Mikrofon-Heuristik, Saiten & Sanitizer", { tier: "fast" }, () => {
    // formatTunerCentsText (Gauge-Ganzzahl vs. Strobe-0,1-Cent)
    assert.equal(sb.formatTunerCentsText(0, false), "± 0 ¢");
    assert.equal(sb.formatTunerCentsText(3.6, false), "+ 4 ¢");
    assert.equal(sb.formatTunerCentsText(-2.4, false), "− 2 ¢");
    assert.equal(sb.formatTunerCentsText(0.02, true), "± 0.0 ¢");
    assert.equal(sb.formatTunerCentsText(-0.02, true), "± 0.0 ¢");
    assert.equal(sb.formatTunerCentsText(1.26, true), "+ 1.3 ¢");
    assert.equal(sb.formatTunerCentsText(-4.06, true), "− 4.1 ¢");
    assert.equal(sb.formatTunerCentsText(-4.04, true), "− 4.0 ¢");

    // decodePcm16Base64ToFloat32: 0, +32767, -32768, -1 (Little-Endian)
    const raw = Buffer.from([
      0x00, 0x00, // 0
      0xFF, 0x7F, // +32767
      0x00, 0x80, // -32768
      0xFF, 0xFF  // -1
    ]).toString("base64");
    const decoded = sb.decodePcm16Base64ToFloat32(raw);
    assert.equal(decoded.length, 4);
    assert.equal(decoded[0], 0);
    assert.ok(Math.abs(decoded[1] - 32767 / 32768) < 1e-6);
    assert.equal(decoded[2], -1);
    assert.ok(Math.abs(decoded[3] - (-1 / 32768)) < 1e-6);
    // Wiederverwendung eines übergebenen Zielpuffers
    const reuse = new Float32Array(4);
    assert.equal(sb.decodePcm16Base64ToFloat32(raw, reuse), reuse);

    // Bluetooth- vs. internes Mikrofon-Erkennung
    assert.equal(sb.isTunerBluetoothMicLabel("AirPods Pro Hands-Free AG Audio"), true);
    assert.equal(sb.isTunerBluetoothMicLabel("Galaxy Buds2"), true);
    assert.equal(sb.isTunerBluetoothMicLabel("MacBook Pro Microphone"), false);
    assert.equal(sb.isTunerBuiltInMicLabel("MacBook Pro Built-in Microphone"), true);
    assert.equal(sb.isTunerBuiltInMicLabel("iPhone Bottom Mic"), true);
    assert.equal(sb.isTunerBuiltInMicLabel("Bluetooth Headset Internal"), false);
    assert.equal(sb.isTunerTrackBluetooth({ label: "USB Mic", getSettings: () => ({ sampleRate: 16000 }) }), true);
    assert.equal(sb.isTunerTrackBluetooth({ label: "USB Mic", getSettings: () => ({ sampleRate: 48000 }) }), false);
    assert.equal(sb.isTunerTrackBluetooth(null), false);

    // Saiten, Ziel-MIDI, Bereich & Pref-Sanitizing
    const gPrefs = { instrument: "guitar", tuning: "dropD", a4: 440, targetMidi: 99 };
    const strings = sb.getTunerStrings(gPrefs);
    assert.equal(strings.length, 6);
    assert.equal(strings[0].name, "D2");
    assert.equal(strings[0].midi, 38);
    // Nicht passende targetMidi fällt auf erste Saite zurück
    assert.equal(sb.getTunerTargetMidi(gPrefs), 38);
    assert.equal(sb.getTunerTargetStringIndex(gPrefs, 45), 1);
    assert.equal(sb.getTunerTargetStringIndex(gPrefs, 99), -1);
    const [lo, hi] = sb.getTunerRange(gPrefs);
    assert.ok(lo >= 25 && lo < sb.tunerMidiToFreq(38, 440));
    assert.ok(hi <= 4200 && hi > sb.tunerMidiToFreq(64, 440));

    const clean = sb.sanitizeTunerPrefs({
      instrument: "piano",
      tuning: "invalid-with-dash!",
      a4: 100,
      mode: "single",
      targetMidi: 5,
      displayMode: "invalid",
      transposition: "G",
      guitarSweetened: 1,
      pianoStretch: true
    });
    assert.equal(clean.instrument, "piano");
    assert.equal(clean.tuning, undefined);
    assert.equal(clean.a4, getLex("TUNER_A4_MIN"));
    assert.equal(clean.mode, "single");
    assert.equal(clean.targetMidi, 21);
    assert.equal(clean.displayMode, "gauge");
    assert.equal(clean.transposition, "C");
    assert.equal(clean.guitarSweetened, true);
    assert.equal(clean.pianoStretch, true);
    assert.deepEqual({ ...sb.sanitizeTunerPrefs(null) }, {});
  });

  t.test("Fuzzing: pathologische Audio-Puffer, PCM16-Bytes & Prefs werfen nie und erzeugen kein NaN im Tuner-Zustand", { tier: "standard" }, (ctx) => {
    const _tuner = getLex("_tuner");
    const tunerInstruments = getLex("TUNER_INSTRUMENTS");
    const runs = ctx.iterations({ fast: 15, standard: 60, deep: 250 });
    const lengths = [0, 1, 2, 7, 64, 512, 2048];
    const rates = [8000, 16000, 44100, 48000];
    const instruments = Object.keys(tunerInstruments);
    sb.resetTunerTrackingState(0);
    _tuner.noiseInitUntil = 0;
    try {
      for (let i = 0; i < runs; i++) {
        const len = ctx.rng.pick(lengths);
        const sr = ctx.rng.pick(rates);
        const buf = new Float32Array(len);
        const shape = ctx.rng.int(0, 5);
        for (let k = 0; k < len; k++) {
          if (shape === 0) buf[k] = 0;
          else if (shape === 1) buf[k] = (ctx.rng() * 2 - 1) * ctx.rng.pick([1, 1e-6, 1e6]);
          else if (shape === 2) buf[k] = ctx.rng() < 0.2 ? ctx.rng.pick([NaN, Infinity, -Infinity]) : Math.sin(k * 0.1);
          else if (shape === 3) buf[k] = ctx.rng.pick([-1, 1, 100, -100]); // starkes Clipping / DC
          else if (shape === 4) buf[k] = Math.sin(2 * Math.PI * ctx.rng.int(30, 3000) * k / sr);
          else buf[k] = k === 0 ? NaN : 0.5;
        }
        const instrument = ctx.rng.pick(instruments);
        const isSingle = ctx.rng() < 0.5;
        const prefs = {
          instrument,
          tuning: "standard",
          a4: ctx.rng.int(415, 466),
          mode: isSingle ? "single" : "auto",
          displayMode: "gauge",
          transposition: "C"
        };
        const ctxObj = {
          prefs,
          inst: tunerInstruments[instrument] || tunerInstruments.chromatic,
          profile: sb.getTunerDspProfile(instrument),
          tol: 4,
          strings: sb.getTunerStrings(prefs),
          flat: false,
          isSingle,
          targetMidi: isSingle ? ctx.rng.int(21, 108) : null,
          now: 100 + i * 35
        };
        sb.analyzeTunerBuffer(buf, sr, null, ctxObj);
        assert.ok(_tuner.emaFreq === 0 || Number.isFinite(_tuner.emaFreq), `Lauf #${i}: emaFreq=${_tuner.emaFreq}`);
        assert.ok(_tuner.smoothCents === null || Number.isFinite(_tuner.smoothCents), `Lauf #${i}: smoothCents=${_tuner.smoothCents}`);
        assert.ok(Number.isFinite(_tuner.noiseFloorDb), `Lauf #${i}: noiseFloorDb=${_tuner.noiseFloorDb}`);

        // PCM16-Dekoder mit beliebigen Längen (auch 0 und ungerade Bytezahl)
        const byteLen = ctx.rng.int(0, 257);
        const rawBytes = Buffer.alloc(byteLen);
        for (let b = 0; b < byteLen; b++) rawBytes[b] = ctx.rng.int(0, 255);
        const pcm = sb.decodePcm16Base64ToFloat32(rawBytes.toString("base64"));
        assert.equal(pcm.length, byteLen >> 1);
        for (let s = 0; s < pcm.length; s++) {
          assert.ok(Number.isFinite(pcm[s]) && pcm[s] >= -1 && pcm[s] <= 1, `PCM #${i}[${s}]=${pcm[s]}`);
        }

        // Pref-Sanitizer & Cents-Formatierung mit Müllwerten
        const cleanPrefs = sb.sanitizeTunerPrefs({
          instrument: ctx.rng.pick(["guitar", "unbekannt", null, 42]),
          tuning: ctx.rng.pick(["standard", "bad!tuning", "", null]),
          a4: ctx.rng.pick([NaN, Infinity, -50, 440, 9999, "abc"]),
          mode: ctx.rng.pick(["auto", "single", "kaputt", null]),
          targetMidi: ctx.rng.pick([NaN, -10, 0, 69, 999]),
          displayMode: ctx.rng.pick(["gauge", "strobe", "anderes", 123]),
          transposition: ctx.rng.pick(["C", "Bb", "Z", null])
        });
        assert.ok(cleanPrefs && typeof cleanPrefs === "object");
        if (cleanPrefs.a4 !== undefined) assert.ok(Number.isFinite(cleanPrefs.a4));
        if (cleanPrefs.targetMidi !== undefined) assert.ok(Number.isFinite(cleanPrefs.targetMidi));
      }
      for (const cents of [0, -0, 0.01, -0.01, 50, -50, 999, -999]) {
        for (const strobe of [false, true]) {
          const text = sb.formatTunerCentsText(cents, strobe);
          assert.ok(typeof text === "string" && text.length > 0 && !text.includes("NaN"), `format(${cents}, ${strobe})=${text}`);
        }
      }
    } finally {
      sb.resetTunerTrackingState(0);
      _tuner.tunedStrings.clear();
    }
  });
};
