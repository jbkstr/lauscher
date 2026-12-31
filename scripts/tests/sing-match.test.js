/**
 * Deterministische Randfall-Tests für Nachsingen & Tonhöhen-Auswertung
 * (js/sing-match.js, js/sing-melody.js & Gate-Hysterese in js/pitch-capture.js).
 */
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  t.suite("sing");

  function makeFrames(segments, startT = 0, hopMs = 25) {
    const out = [];
    let tMs = startT;
    for (const seg of segments) {
      const count = Math.round((seg.ms ?? 600) / hopMs);
      for (let i = 0; i < count; i++) {
        const midiVal = typeof seg.midi === "function" ? seg.midi(i, count) : seg.midi;
        const voiced = midiVal !== null && midiVal !== undefined && Number.isFinite(midiVal);
        out.push({
          t: tMs,
          voiced,
          midi: voiced ? midiVal : null,
          db: seg.db ?? (voiced ? -24 : -66),
          floorDb: seg.floorDb ?? -60
        });
        tMs += hopMs;
      }
    }
    return out;
  }

  t.test("evaluateSungPitch: exakte Cent-/Halbton-Grenzen, Richtung, Oktav-Toleranz & Haltedauer", { tier: "fast" }, () => {
    const cfg = getLex("SING_MATCH_CONFIG");
    const target = 64; // E4

    // Exakter Treffer
    const exact = sb.evaluateSungPitch(makeFrames([{ midi: target, ms: 700 }]), target, cfg);
    assert.equal(exact.status, "hit");
    assert.equal(exact.deviation, 0);
    assert.equal(exact.direction, "center");
    assert.equal(exact.nearMiss, false);

    // Symmetrische Grenzen: close (0,30), hit (0,65) drin vs. draußen, nearMiss (1,60) drin vs. draußen
    for (const sign of [-1, 1]) {
      const dir = sign < 0 ? "low" : "high";

      const atClose = sb.evaluateSungPitch(makeFrames([{ midi: target + sign * 0.29, ms: 700 }]), target, cfg);
      assert.equal(atClose.status, "hit");
      assert.equal(atClose.direction, "center");

      const beyondClose = sb.evaluateSungPitch(makeFrames([{ midi: target + sign * 0.31, ms: 700 }]), target, cfg);
      assert.equal(beyondClose.status, "hit");
      assert.equal(beyondClose.direction, dir);

      const atHit = sb.evaluateSungPitch(makeFrames([{ midi: target + sign * 0.64, ms: 700 }]), target, cfg);
      assert.equal(atHit.status, "hit");
      assert.equal(atHit.direction, dir);
      assert.equal(atHit.nearMiss, false);

      const beyondHit = sb.evaluateSungPitch(makeFrames([{ midi: target + sign * 0.66, ms: 700 }]), target, cfg);
      assert.equal(beyondHit.status, "miss");
      assert.equal(beyondHit.nearMiss, true);
      assert.equal(beyondHit.direction, dir);

      const atNear = sb.evaluateSungPitch(makeFrames([{ midi: target + sign * 1.59, ms: 700 }]), target, cfg);
      assert.equal(atNear.status, "miss");
      assert.equal(atNear.nearMiss, true);

      const beyondNear = sb.evaluateSungPitch(makeFrames([{ midi: target + sign * 1.61, ms: 700 }]), target, cfg);
      assert.equal(beyondNear.status, "miss");
      assert.equal(beyondNear.nearMiss, false);
    }

    // Oktav-Toleranz in beide Richtungen (±1 und ±2 Oktaven)
    for (const shift of [-24, -12, 12, 24]) {
      const res = sb.evaluateSungPitch(makeFrames([{ midi: target + shift, ms: 700 }]), target, cfg);
      assert.equal(res.status, "hit", `Oktavversatz ${shift} muss als Treffer zählen`);
      assert.ok(Math.abs(res.deviation) < 1e-9);
      assert.equal(res.direction, "center");
    }

    // Haltedauer-Grenze mit onsetSkipMs (150 ms) und minRunMs (300 ms):
    // 425 ms gesamt → nach 150 ms Onset-Skip bleiben 275 ms < 300 ms → "none"
    assert.equal(sb.evaluateSungPitch(makeFrames([{ midi: target, ms: 425 }]), target, cfg).status, "none");
    // 450 ms gesamt → nach 150 ms Onset-Skip bleiben genau 300 ms >= 300 ms → "hit"
    const exactMinHold = sb.evaluateSungPitch(makeFrames([{ midi: target, ms: 450 }]), target, cfg);
    assert.equal(exactMinHold.status, "hit");
    assert.equal(exactMinHold.durationMs, 300);

    // Lücken-Grenze (maxGapMs = 140 ms): 100 ms Stille (= 125 ms Frame-Abstand <= 140) verbindet Run,
    // 125 ms Stille (= 150 ms Frame-Abstand > 140) trennt Run
    const bridged = sb.findSungPitchRuns(makeFrames([
      { midi: target, ms: 300 },
      { midi: null, ms: 100 },
      { midi: target, ms: 300 }
    ]), cfg);
    assert.equal(bridged.length, 1);
    const split = sb.findSungPitchRuns(makeFrames([
      { midi: target, ms: 300 },
      { midi: null, ms: 125 },
      { midi: target, ms: 300 }
    ]), cfg);
    assert.equal(split.length, 0, "Zwei zu kurze Stücke mit Lücke > maxGapMs dürfen keinen gültigen Run bilden");
  });

  t.test("evaluateSungPitch: Auswahl bei mehreren Runs, Stille/Instabilität & foldSingMatchSemis", { tier: "fast" }, () => {
    const cfg = getLex("SING_MATCH_CONFIG");
    const target = 60;

    // Falscher erster Ton (länger) + richtiger zweiter Ton (kürzer, aber gültig) → Treffer hat Vorrang
    const missThenHit = sb.evaluateSungPitch(makeFrames([
      { midi: 65, ms: 900 },
      { midi: null, ms: 200 },
      { midi: 60.1, ms: 500 }
    ]), target, cfg);
    assert.equal(missThenHit.status, "hit");
    assert.equal(missThenHit.runs.length, 2);
    assert.ok(Math.abs(missThenHit.sungMidi - 60.1) < 1e-9);

    // Zwei Treffer-Runs → längerer Run gewinnt
    const twoHits = sb.evaluateSungPitch(makeFrames([
      { midi: 60.5, ms: 500 },
      { midi: null, ms: 200 },
      { midi: 60.05, ms: 900 }
    ]), target, cfg);
    assert.equal(twoHits.status, "hit");
    assert.equal(twoHits.direction, "center");
    assert.ok(twoHits.durationMs >= 700);

    // Kein stabiles Signal: leere Eingabe, null, NaN-MIDI, schnelles Hin-und-Her-Springen
    assert.equal(sb.evaluateSungPitch([], target, cfg).status, "none");
    assert.equal(sb.evaluateSungPitch(null, target, cfg).status, "none");
    assert.equal(sb.evaluateSungPitch([{ t: 0, voiced: true, midi: NaN }], target, cfg).status, "none");
    const unstable = makeFrames(Array.from({ length: 30 }, (_, i) => ({
      midi: i % 2 === 0 ? 60 : 61.2,
      ms: 25
    })));
    assert.equal(sb.evaluateSungPitch(unstable, target, cfg).status, "none");

    // foldSingMatchSemis an den exakten ±6-Tritonus-Grenzen & Vielfachen von 12
    assert.equal(sb.foldSingMatchSemis(0), 0);
    assert.equal(sb.foldSingMatchSemis(6), 6);
    assert.equal(sb.foldSingMatchSemis(-6), -6);
    assert.ok(Math.abs(sb.foldSingMatchSemis(6.2) - (-5.8)) < 1e-9);
    assert.ok(Math.abs(sb.foldSingMatchSemis(-6.2) - 5.8) < 1e-9);
    assert.equal(sb.foldSingMatchSemis(24), 0);
    assert.ok(Math.abs(sb.foldSingMatchSemis(-24)) === 0);

    // medianOfNumbers: leer, ungerade, gerade & Original-Array unverändert
    assert.ok(Number.isNaN(sb.medianOfNumbers([])));
    const unsorted = [70, 60, 65, 62];
    assert.equal(sb.medianOfNumbers(unsorted), 63.5);
    assert.deepEqual(unsorted, [70, 60, 65, 62]);
    assert.equal(sb.medianOfNumbers([69, 60, 64]), 64);
  });

  t.test("„Intervalle treffen“: Die Aufgabe sagt offen, wenn eine andere Lage zählt, und die Prime hat keinen Pfeil", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    state.settings.mode = "sing-interval";
    state.settings.singIntervalDifficulty = 5;
    const seen = new Set();
    for (const direction of ["up", "down"]) {
      state.settings.singIntervalDirection = direction;
      for (let i = 0; i < 260; i++) {
        sb.generateExercise();
        const { singTask: task } = state.currentExercise;
        const semis = Math.abs(task.targetMidi - task.refMidi);
        const text = sb.getSingIntervalInstruction(task);
        // Der nahe Ton zählt wirklich: bei der Oktave der Ausgangston, bei der None die Sekunde
        const near = task.refMidi + Math.sign(task.targetMidi - task.refMidi) * (semis - 12);
        if (semis >= 12) assert.equal(sb.evaluateSungPitch(makeFrames([{ midi: near, ms: 1200 }]), task.targetMidi).status, "hit", `${semis} Halbtöne`);
        assert.equal(/Jede Lage zählt/.test(text), semis >= 12, text);
        assert.equal(/[↗↘]/.test(task.taskMain), semis > 0, `${semis}: ${task.taskMain}`);
        seen.add(semis);
      }
    }
    assert.ok([0, 12, 13, 14].every(semis => seen.has(semis)), [...seen].join(" "));
  });

  t.test("evaluateSungSequence: strikte Oktave per cfg vs. Oktav-Toleranz & Tonwiederholungen", { tier: "fast" }, () => {
    const seqCfg = getLex("SING_SEQUENCE_CONFIG");
    const targets = [60, 64, 67];
    const sungOctUp = makeFrames([
      { midi: 72, ms: 550 },
      { midi: 76, ms: 550 },
      { midi: 79, ms: 550 }
    ]);

    // Standard: Oktav-Toleranz erkennt +12 sauber als gemeinsamen Versatz
    const tolerant = sb.evaluateSungSequence(sungOctUp, targets);
    assert.equal(tolerant.status, "hit");
    assert.equal(tolerant.octaveShift, 12);

    // Mit octaveShifts: [0] wird eine Oktav-Verwechslung nicht mehr akzeptiert
    const strictOct = sb.evaluateSungSequence(sungOctUp, targets, { cfg: { ...seqCfg, octaveShifts: [0] } });
    assert.equal(strictOct.status, "miss");
    assert.equal(strictOct.hitCount, 0);
    assert.equal(strictOct.matchedCount, 0);

    // Unmittelbare Tonwiederholung: allowImmediateRepeats=false verschmilzt, true trennt sauber
    const repeatedSegs = makeFrames([
      { midi: 62, ms: 400 },
      { midi: null, ms: 180 },
      { midi: 62, ms: 400 },
      { midi: 65, ms: 450 }
    ]);
    const merged = sb.evaluateSungSequence(repeatedSegs, [62, 65], { allowImmediateRepeats: false });
    assert.equal(merged.status, "hit");
    assert.equal(merged.runs.length, 2);

    const separated = sb.evaluateSungSequence(repeatedSegs, [62, 62, 65], { allowImmediateRepeats: true });
    assert.equal(separated.status, "hit");
    assert.equal(separated.runs.length, 3);
  });

  t.test("Stimmumfang-Spannen, Level-Grenzen, Richtungswechsel & gesungene Beschriftung", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const appState = getLex("state");
    const spans = getLex("SING_MATCH_VOICE_SPANS");
    const order = getLex("SING_MATCH_VOICE_ORDER");

    // Alle Stimmlagen in Reihenfolge, valide [lo, hi]-Grenzen & Fallback auf mixed
    assert.deepEqual([...order], ["mixed", "soprano", "alto", "tenor", "bass"]);
    for (const id of order) {
      const span = sb.getSingMatchVoiceSpan(id);
      assert.equal(span.length, 2);
      assert.ok(span[0] >= 36 && span[1] <= 84 && span[1] - span[0] >= 12, `${id}: unplausible Spanne ${span}`);
      assert.deepEqual([...span], [...spans[id]]);
    }
    assert.deepEqual([...sb.getSingMatchVoiceSpan("baritone-unknown")], [...spans.mixed]);
    assert.deepEqual([...sb.getSingMatchVoiceSpan("")], [...spans.mixed]);

    // Profil-Stimmlage & hasChosenSingMatchVoice
    appState.profile.singVoiceRange = "";
    assert.equal(sb.hasChosenSingMatchVoice(), false);
    assert.equal(sb.getSingMatchVoiceId(), "mixed");
    appState.profile.singVoiceRange = "alto";
    assert.equal(sb.hasChosenSingMatchVoice(), true);
    assert.equal(sb.getSingMatchVoiceId(), "alto");
    assert.deepEqual([...sb.getSingMatchVoiceSpan()], [...spans.alto]);
    appState.profile.singVoiceRange = "invalid-voice";
    assert.equal(sb.hasChosenSingMatchVoice(), false);
    assert.equal(sb.getSingMatchVoiceId(), "mixed");

    // Level-Labels inkl. Rand-Fallbacks (0, 99) & Modi-Titel/Zusammenfassungen
    const intL1 = sb.getSingIntervalLevelLabel(1);
    for (let lvl = 1; lvl <= 9; lvl++) {
      assert.ok(sb.getSingIntervalLevelLabel(lvl).length > 0, `sing-interval Level ${lvl} leer`);
    }
    assert.equal(sb.getSingIntervalLevelLabel(0), intL1);
    assert.equal(sb.getSingIntervalLevelLabel(99), intL1);

    const degL1 = sb.getSingDegreeLevelLabel(1);
    for (let lvl = 1; lvl <= 6; lvl++) {
      assert.ok(sb.getSingDegreeLevelLabel(lvl).length > 0, `sing-degree Level ${lvl} leer`);
    }
    assert.equal(sb.getSingDegreeLevelLabel(0), degL1);
    assert.equal(sb.getSingDegreeLevelLabel(99), degL1);

    for (const mode of ["sing-interval", "sing-degree", "sing-melody", "sing-sight", "sing-voice"]) {
      assert.ok(sb.getSingMatchModeTitle(mode).length > 0);
      assert.ok(sb.getSingMatchSummaryText(mode, true).includes(sb.getSingMatchModeTitle(mode)));
      assert.ok(sb.getSingMatchSummaryText(mode, false).length > 0);
    }

    // Richtungslogik & Zyklus up → down → mixed → up
    sb.renderUI = () => {};
    sb.stopPlayback = () => {};
    appState.settings.mode = "sing-interval";
    appState.settings.singIntervalDirection = "up";
    assert.equal(sb.getSingIntervalDirectionLabel("up"), sb.getSingIntervalDirectionLabel("unknown"));
    assert.notEqual(sb.getSingIntervalDirectionLabel("down"), sb.getSingIntervalDirectionLabel("up"));
    assert.notEqual(sb.getSingIntervalDirectionLabel("mixed"), sb.getSingIntervalDirectionLabel("up"));

    sb.cycleSingIntervalDirection();
    assert.equal(appState.settings.singIntervalDirection, "down");
    sb.cycleSingIntervalDirection();
    assert.equal(appState.settings.singIntervalDirection, "mixed");
    sb.cycleSingIntervalDirection();
    assert.equal(appState.settings.singIntervalDirection, "up");

    // Hörfenster & Settle-Dauer (Einton vs. Tonfolge)
    const singleEx = { singTask: { kind: "interval", targetMidi: 67 } };
    const seq3Ex = { singTask: { kind: "sequence", targetMidis: [60, 64, 67] } };
    const seq5Ex = { singTask: { kind: "sequence", targetMidis: [60, 62, 64, 65, 67] } };
    assert.equal(sb.getSingMatchListenWindowMs(singleEx), getLex("SING_MATCH_CONFIG").maxListenMs);
    assert.ok(sb.getSingMatchListenWindowMs(seq3Ex) >= 8500);
    assert.ok(sb.getSingMatchListenWindowMs(seq5Ex) > sb.getSingMatchListenWindowMs(seq3Ex));
    assert.equal(sb.getSingMatchSettleMinMs(singleEx), getLex("SING_MATCH_CONFIG").settleMinMs);
    assert.equal(sb.getSingMatchSettleMinMs(seq3Ex), 280);

    // getSingMatchSungLabel: Aufwärts- vs. Abwärts-Intervall, Oktave & Stufen-Silbe
    const intUpEx = { directionSign: 1, singTask: { kind: "interval", refMidi: 60, targetMidi: 67 } };
    const intDownEx = { directionSign: -1, singTask: { kind: "interval", refMidi: 67, targetMidi: 60 } };
    const intOctEx = { directionSign: 1, singTask: { kind: "interval", refMidi: 60, targetMidi: 72 } };
    // G4 über C4 (+7) = Reine Quinte; C4 unter G4 (-7) = ebenfalls Reine Quinte
    assert.equal(sb.getSingMatchSungLabel(intUpEx, { sungMidi: 67 }), sb.getSingMatchSungLabel(intDownEx, { sungMidi: 60 }));
    assert.notEqual(sb.getSingMatchSungLabel(intOctEx, { sungMidi: 72 }), sb.getSingMatchSungLabel(intUpEx, { sungMidi: 60 }));

    const degEx = {
      singTask: {
        kind: "degree",
        refMidi: 60,
        preferFlat: false,
        scaleSteps: [{ semitones: 0, syllable: "Do" }, { semitones: 4, syllable: "Mi" }, { semitones: 7, syllable: "Sol" }]
      }
    };
    assert.equal(sb.getSingMatchSungLabel(degEx, { sungMidi: 67 }), sb.getSolfegeDisplayLabel("Sol"));
    // Nicht-leiterfremder vs. chromatischer Ton (Fis = 66) liefert Tonnamen ohne Oktavziffer
    const chromLabel = sb.getSingMatchSungLabel(degEx, { sungMidi: 66 });
    assert.ok(chromLabel.length > 0 && !/\d/.test(chromLabel), `Unerwartetes Chromatik-Label: ${chromLabel}`);
  });

  t.test("Zustandsmaschine (settle → listen → earlyHit / timeout) & pitch-capture Gate-Hysterese", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const appState = getLex("state");
    const sm = getLex("_singMatch");
    const cfg = getLex("SING_MATCH_CONFIG");
    const pc = getLex("_pitchCapture");
    const pcCfg = getLex("PITCH_CAPTURE_CONFIG");

    try {
      sb.renderUI = () => {};
      appState.settings.mode = "sing-interval";
      appState.settings.singIntervalDifficulty = 1;
      appState.settings.singMatchAutoNext = false;
      sb.generateExercise();
      const ex = appState.currentExercise;
      const target = ex.singTask.targetMidi;

      // 1) Settle-Phase wartet bis settleMinMs UND Pegel < floorDb + settleQuietDb
      sm.ex = ex;
      sm.phase = "settle";
      sm.settleStartAt = 1000;
      // Noch vor settleMinMs (220 ms), selbst bei Stille → bleibt in settle
      sb.onSingMatchFrame({ t: 1150, db: -70, floorDb: -60, voiced: false, midi: null });
      assert.equal(sm.phase, "settle");
      // Nach settleMinMs, aber noch zu laut (-50 >= -60 + 7 = -53) → bleibt in settle
      sb.onSingMatchFrame({ t: 1260, db: -50, floorDb: -60, voiced: false, midi: null });
      assert.equal(sm.phase, "settle");
      // Nach settleMinMs UND leise (-56 < -53) → wechselt zu listen
      sb.onSingMatchFrame({ t: 1290, db: -56, floorDb: -60, voiced: false, midi: null });
      assert.equal(sm.phase, "listen");

      // 2) Early-Hit bei Einton: falscher Ton bricht nicht früh ab, Zielton nach earlyHitMs (650 ms) sofort
      sm.frames = [];
      sm.result = null;
      sm.listenStartAt = 2000;
      for (const f of makeFrames([{ midi: target + 3, ms: 850 }], 2000)) {
        sb.onSingMatchFrame(f);
      }
      assert.equal(sm.phase, "listen", "Falscher gehaltener Ton darf nicht vorzeitig abbrechen");

      // Zielton über earlyHitMs (mit 150 ms Onset-Skip → 825 ms gesamt) löst sofortigen Treffer aus
      sm.frames = [];
      sm.listenStartAt = 3000;
      for (const f of makeFrames([{ midi: target, ms: 900 }], 3000)) {
        sb.onSingMatchFrame(f);
        if (sm.phase === "result") break;
      }
      assert.equal(sm.phase, "result");
      assert.equal(sm.result.status, "hit");
      assert.equal(ex.isSolved, true);

      // 3) maxListenMs erzwingt Abschluss auch ohne Sing-Eingabe
      sm.phase = "listen";
      sm.frames = [];
      sm.result = null;
      sm.listenStartAt = 5000;
      sb.onSingMatchFrame({ t: 5000 + cfg.maxListenMs, db: -70, floorDb: -60, voiced: false, midi: null });
      assert.equal(sm.phase, "result");
      assert.equal(sm.result.status, "none");

      // 4) pitch-capture.js: Gate-Hysterese (+12 dB öffnen, zwischen +8 und +12 dB offen halten, < +8 dB schließen)
      sb.resetPitchCaptureTracking();
      sb.setPitchCaptureFloorFrozen(true);
      pc.floorDb = -60; // Öffnen bei -48 dB, Schließen bei -52 dB
      const captured = [];
      sb.setPitchCaptureListener(f => captured.push(f));
      const sr = 48000;
      const makeSine = (amp) => {
        const buf = new Float32Array(4096);
        for (let i = 0; i < buf.length; i++) buf[i] = amp * Math.sin(2 * Math.PI * 440 * i / sr);
        return buf;
      };
      // -54 dB (rms ≈ 0.0020 → amp ≈ 0.0028) < -48 dB → Gate bleibt zu
      sb.analyzePitchCaptureBuffer(makeSine(0.0028), sr);
      assert.equal(pc.gateOpen, false);
      assert.equal(captured[captured.length - 1].voiced, false);
      // -25 dB (amp = 0.08) >= -48 dB → Gate öffnet
      sb.analyzePitchCaptureBuffer(makeSine(0.08), sr);
      assert.equal(pc.gateOpen, true);
      assert.equal(captured[captured.length - 1].voiced, true);
      // -50 dB (rms ≈ 0.00316 → amp ≈ 0.0045), zwischen -52 dB und -48 dB → Hysterese hält Gate offen
      sb.analyzePitchCaptureBuffer(makeSine(0.0045), sr);
      assert.equal(pc.gateOpen, true, "Hysterese muss pitch-capture Gate zwischen +8 und +12 dB offen halten");
      // -58 dB (amp = 0.0018) < -52 dB → Gate schließt und leert Median-Ring
      sb.analyzePitchCaptureBuffer(makeSine(0.0018), sr);
      assert.equal(pc.gateOpen, false);
      assert.equal(pc.medianRing.length, 0);

      // Floor-Clamping bei ungefrorenem Grundrauschen (untere Grenze floorMinDb = -82)
      sb.setPitchCaptureFloorFrozen(false);
      pc.floorDb = pcCfg.floorMinDb;
      sb.analyzePitchCaptureBuffer(new Float32Array(4096), sr);
      assert.ok(pc.floorDb >= pcCfg.floorMinDb && pc.floorDb <= pcCfg.floorMaxDb);
    } finally {
      sb.stopSingMatchCapture();
      sb.setPitchCaptureListener(null);
      sb.setPitchCaptureFloorFrozen(false);
      sb.resetPitchCaptureTracking();
    }
  });
};
