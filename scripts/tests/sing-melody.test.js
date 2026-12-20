/** Tests für Phase 4b / C2 „Melodien treffen“ (Generator, Sitzung, Feedback & Integration). */
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  t.suite("sing");
  const test = (name, fn) => t.test(name, { tier: "fast" }, fn);

  function synthFrames(segments, startT = 1000) {
    const out = [];
    let tMs = startT;
    for (const { midi, ms = 500 } of segments) {
      const count = Math.round(ms / 25);
      for (let i = 0; i < count; i++) {
        const voiced = midi !== null;
        out.push({
          t: tMs,
          voiced,
          midi: voiced ? midi : null,
          db: voiced ? -24 : -64,
          floorDb: -60
        });
        tMs += 25;
      }
    }
    return out;
  }

  test("Melodien treffen: Generator-Fuzzing über alle 5 Stufen und alle 5 Stimmlagen", () => {
    const appState = getLex("state");
    const voiceSpans = getLex("SING_MATCH_VOICE_SPANS");
    const expectedCounts = { 1: 3, 2: 4, 3: 4, 4: 4, 5: 5 };
    const prevMode = appState.settings.mode;
    const prevLvl = appState.settings.singMelodyDifficulty;
    const prevVoice = appState.profile?.singVoiceRange;

    try {
      appState.settings.mode = "sing-melody";
      for (const [voiceId, [lo, hi]] of Object.entries(voiceSpans)) {
        appState.profile.singVoiceRange = voiceId;
        for (const lvl of [1, 2, 3, 4, 5]) {
          appState.settings.singMelodyDifficulty = lvl;
          for (let run = 0; run < 12; run++) {
            const ex = sb.generateSingMelodyExercise();
            assert.equal(ex.type, "sing-melody");
            assert.equal(ex.level, lvl);
            assert.equal(ex.singTask.kind, "sequence");
            const midis = ex.singTask.targetMidis;
            assert.equal(midis.length, expectedCounts[lvl], `Stufe ${lvl} muss ${expectedCounts[lvl]} Töne haben`);
            assert.equal(ex.bars.length, expectedCounts[lvl]);
            assert.equal(ex.singTask.targetLabels.length, expectedCounts[lvl]);
            assert.equal(ex.singTask.allowImmediateRepeats, false);
            for (let i = 0; i < midis.length; i++) {
              assert.ok(midis[i] >= lo && midis[i] <= hi, `Ton ${midis[i]} außerhalb von ${voiceId} [${lo}, ${hi}]`);
              assert.ok(ex.singTask.targetLabels[i].length > 0);
              if (i > 0) assert.notEqual(midis[i], midis[i - 1], "Keine unmittelbare Tonwiederholung in C2");
            }
            const ambitus = Math.max(...midis) - Math.min(...midis);
            assert.ok(ambitus <= 12, `Ambitus ${ambitus} > 12 Halbtöne`);
            if (lvl <= 3) assert.equal(ex.tonality, "major");
            if (lvl === 4) assert.equal(ex.tonality, "minor");
            if (ex.scaleKind === "harmonicMinor") {
              for (let i = 1; i < midis.length; i++) {
                const diff = Math.abs(midis[i] - midis[i - 1]);
                const p0 = ((midis[i - 1] - ex.rootMidi) % 12 + 12) % 12;
                const p1 = ((midis[i] - ex.rootMidi) % 12 + 12) % 12;
                assert.ok(!(diff === 3 && ((p0 === 8 && p1 === 11) || (p0 === 11 && p1 === 8))), "Keine übermäßige Sekunde Le↔Ti");
              }
            }
          }
        }
      }
    } finally {
      appState.settings.mode = prevMode;
      appState.settings.singMelodyDifficulty = prevLvl;
      if (appState.profile) appState.profile.singVoiceRange = prevVoice;
    }
  });

  test("Melodien treffen: kein Früh-Abbruch beim 1. Ton, Atempause läuft weiter, Abschluss nach N Tönen + Stille", () => {
    const appState = getLex("state");
    const sm = getLex("_singMatch");
    const prevMode = appState.settings.mode;
    const prevLvl = appState.settings.singMelodyDifficulty;
    const prevAutoNext = appState.settings.singMatchAutoNext;

    try {
      appState.settings.mode = "sing-melody";
      appState.settings.singMelodyDifficulty = 1;
      appState.settings.singMatchAutoNext = false;
      sb.generateExercise();
      const ex = appState.currentExercise;
      const targets = ex.singTask.targetMidis;
      assert.equal(targets.length, 3);

      // Zuhören manuell simulieren (ohne echtes Mikrofon)
      sm.ex = ex;
      sm.phase = "listen";
      sm.frames = [];
      sm.result = null;
      sm.listenStartAt = 1000;

      // 1. Ton lang halten (> earlyHitMs = 650 ms) → darf NICHT abbrechen!
      for (const f of synthFrames([{ midi: targets[0], ms: 900 }], 1000)) {
        sb.onSingMatchFrame(f);
      }
      assert.equal(sm.phase, "listen", "Erster getroffener Ton darf Phrasenaufnahme nicht beenden");

      // Kurze Atempause (650 ms Stille) → darf NICHT abbrechen!
      for (const f of synthFrames([{ midi: null, ms: 650 }], 1900)) {
        sb.onSingMatchFrame(f);
      }
      assert.equal(sm.phase, "listen", "Kurze Atempause darf Phrasenaufnahme nicht beenden");

      // Töne 2 und 3 singen (eine Oktave tiefer!), dann 1200 ms Stille → automatischer Abschluss & Treffer!
      const restFrames = synthFrames([
        { midi: targets[1], ms: 500 },
        { midi: targets[2], ms: 500 },
        { midi: null, ms: 1200 }
      ], 2550);
      for (const f of restFrames) sb.onSingMatchFrame(f);

      assert.equal(sm.phase, "result", "Nach allen N Tönen + Stille muss automatisch ausgewertet werden");
      assert.equal(sm.result.status, "hit");
      assert.equal(ex.isSolved, true);
      assert.equal(appState.exerciseSolved, true);
    } finally {
      sb.stopSingMatchCapture();
      appState.settings.mode = prevMode;
      appState.settings.singMelodyDifficulty = prevLvl;
      appState.settings.singMatchAutoNext = prevAutoNext;
    }
  });

  test("Melodien treffen: Stille bleibt ohne Fehlwertung, Teiltreffer aktiviert Zielhilfe ohne Cent-Angaben", () => {
    const appState = getLex("state");
    const sm = getLex("_singMatch");
    const prevMode = appState.settings.mode;
    const prevLvl = appState.settings.singMelodyDifficulty;
    const prevAutoNext = appState.settings.singMatchAutoNext;

    try {
      appState.settings.mode = "sing-melody";
      appState.settings.singMelodyDifficulty = 1;
      appState.settings.singMatchAutoNext = false;
      sb.generateExercise();
      const ex = appState.currentExercise;
      const targets = ex.singTask.targetMidis;
      const streakBefore = appState.streakState?.count || 0;

      // 1) Stille → status === "none", keine Fehlwertung, kein showGuide
      sm.ex = ex;
      sm.phase = "listen";
      sm.frames = synthFrames([{ midi: null, ms: 1200 }], 1000);
      sm.listenStartAt = 1000;
      sb.handleSingMatchPadTap(); // ausdrückliches Ende am Sing-Pad
      assert.equal(sm.phase, "result");
      assert.equal(sm.result.status, "none");
      assert.equal(ex.isSolved, false);
      assert.equal(Boolean(ex.hadWrongAttempt), false, "Stille darf nicht als Fehlversuch zählen");
      assert.equal(sm.showGuide, false);
      assert.equal(appState.streakState?.count || 0, streakBefore);

      // 2) Ausgelassener Mittelton → partial, showGuide = true, Feedback ohne Cent-Zahlen
      sm.phase = "listen";
      sm.frames = synthFrames([
        { midi: targets[0], ms: 500 },
        { midi: targets[2], ms: 500 }
      ], 1000);
      sb.finishSingMatchListening();
      assert.equal(sm.result.status, "partial");
      assert.equal(ex.isSolved, false);
      assert.equal(sm.showGuide, true);
      const fb = sb.formatSingSequenceFeedback(ex, sm.result);
      assert.ok(fb.main && fb.desc);
      assert.ok(!/cent|\bct\b/i.test(`${fb.sub} ${fb.main} ${fb.desc}`), "Feedback darf nie Cent-Zahlen nennen");

      // 3) Zusatzton nach allen Treffern → partial mit Zusatzton-Hinweis
      const extraRes = sb.evaluateSungSequence(
        synthFrames([
          { midi: targets[0], ms: 500 },
          { midi: targets[1], ms: 500 },
          { midi: targets[2], ms: 500 },
          { midi: targets[2] + 5, ms: 600 }
        ]),
        targets,
        { allowImmediateRepeats: false }
      );
      assert.equal(extraRes.status, "partial");
      const extraFb = sb.formatSingSequenceFeedback(ex, extraRes);
      assert.ok(/zusätz|extra/i.test(`${extraFb.main} ${extraFb.desc}`));
    } finally {
      sb.stopSingMatchCapture();
      appState.settings.mode = prevMode;
      appState.settings.singMelodyDifficulty = prevLvl;
      appState.settings.singMatchAutoNext = prevAutoNext;
    }
  });

  test("Melodien treffen: Registry, Fortschrittsschlüssel, Entdecker-Ausschluss, Hausaufgaben & Tutorial", () => {
    const appState = getLex("state");
    const reg = getLex("EXERCISE_MODE_REGISTRY");
    const spec = reg["sing-melody"];
    assert.ok(spec, "sing-melody fehlt in EXERCISE_MODE_REGISTRY");
    assert.equal(spec.category, "melody");
    assert.equal(spec.kind, "sing");
    assert.equal(spec.explorerMaxLevel, null, "sing-melody darf nicht im Entdecker-Modus sein");
    assert.equal(spec.dailyRoundLevels, null);
    assert.deepEqual(Array.from(spec.levels), [1, 2, 3, 4, 5]);
    assert.equal(sb.isSingMatchMode("sing-melody"), true);

    // Fortschrittsschlüssel-Parität (Kategorieknopf ↔ Settings)
    for (const lvl of spec.levels) {
      const btnKey = sb.getExerciseNodeKey({ dataset: { launchSingMelody: String(lvl) } });
      const settingsKey = sb.getPracticeNodeKeyFromSettings({ mode: "sing-melody", singMelodyDifficulty: lvl });
      assert.equal(btnKey, `sing-melody:${lvl}`);
      assert.equal(settingsKey, btnKey);
    }

    // Entdecker-Modus sperrt sing-melody
    assert.equal(sb.isExplorerCategoryNodeAllowed({ dataset: { launchSingMelody: "1" } }, "melody"), false);

    // Hausaufgaben-Link Roundtrip
    const clean = sb.sanitizeExerciseConfig({ mode: "sing-melody", level: 4 });
    assert.equal(clean.mode, "sing-melody");
    assert.equal(clean.level, 4);
    const hash = sb.encodeHomeworkHash({ mode: "sing-melody", level: 3 });
    const decoded = sb.parseHomeworkHash(hash);
    assert.equal(decoded.mode, "sing-melody");
    assert.equal(decoded.level, 3);

    // Tutorial-Zuordnung & Rezept
    assert.equal(sb.getTutorialGroupId({ type: "sing-melody" }), "sing-melody");
    const recipe = sb.getTutorialRecipe("sing-melody");
    assert.ok(recipe, "Tutorial-Rezept für sing-melody fehlt");
    assert.equal(recipe.guided.mode, "sing-demo");
    assert.ok(recipe.guided.actSkipAction, "Skip-Option ohne Mikro muss vorhanden sein");
    const demo = recipe.buildCuratedExample();
    assert.equal(demo.type, "sing-melody");
    assert.equal(demo.isTutorialDemo, true);
    assert.equal(demo.singTask.targetMidis.length, 3);
    assert.equal(appState.settings.singMelodyDifficulty >= 1, true);
  });
};
