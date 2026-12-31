// Phase 6 · Hörpfade und gemeinsame Auswertung.
"use strict";

module.exports = t => {
  const { assert, sb, getLex } = t;
  t.suite("aural");

  function setup(ctx, mode, level) {
    const state = ctx.resetAppState();
    ctx.dom();
    state.profile.exerciseTutorials = false;
    sb.stopExerciseTutorial({ keepPlayback: true, refreshExercise: false });
    const timers = ctx.useFakeTimers();
    const engine = getLex("audioEngine");
    sb.prepareAudioNonBlocking = () => {};
    engine.isInitialized = true;
    engine.rawCtx = { state: "running", currentTime: 1 };
    engine.stemLevels = { piano: 1 };
    state.master.volume = 1;
    state.master.muted = false;
    state.currentView = "exercise";
    sb.applyFullExerciseConfigToState({ mode, level });
    state.settings.autoNextAfterCorrect = state.settings.loop = false;
    sb.generateExercise();
    return { state, engine, timers, ex: state.currentExercise };
  }

  function startRound(ex, engine, { start = 0, extra = 0 } = {}) {
    ex.pulseSession = { start, extra, taps: [], id: engine.playbackId, ready: ex.level !== 3, feedback: "",
      score: sb.scoreAuralTaps(ex, [], -Infinity) };
  }

  t.test("Pflichtpfade ohne Mikrofon, Zwischenstand nach vier Etappen, Abschluss ohne freiwillige Schritte", ctx => {
    const state = ctx.resetAppState();
    ctx.dom();
    state.profile.exerciseTutorials = false;
    sb.stopExerciseTutorial({ keepPlayback: true, refreshExercise: false });
    sb.switchView = view => { state.currentView = view; };
    sb.prepareAudioNonBlocking = () => {};
    sb.startPitchCapture = () => assert.fail("Mikrofon gesperrt");
    for (const [id, count, stages] of [["aural-skills", 25, 6], ["jazz-ear", 12, 5]]) {
      const path = sb.getLearningPathById(id);
      const progress = () => sb.getLearningPathProgress(path);
      assert.equal(progress().total, count);
      assert.equal(progress().stageCount, stages);
      assert.equal(progress().done, 0);
      const keys = new Set();
      for (const { step } of progress().entries) {
        const key = sb.getLearningPathStepKey(step);
        assert.ok(!keys.has(key), key);
        keys.add(key);
        if (step.optional) continue;
        assert.equal(sb.isSingMatchMode(step.mode), false);
        assert.equal(sb.getLearningPathStepKey(progress().next.step), key);
        assert.ok(sb.launchLearningPathStep(id, key));
        assert.equal(sb.getPracticeNodeKeyFromSettings(), key);
        sb.generateExercise();
        assert.ok(!state.currentExercise.isSingMatch);
        state.profile.levelStats[key] = [30, 0xFFFFF, sb.getLevelStatsDay(), 3, 1, 0, 0, 0];
        if (id === "aural-skills" && progress().done === 14) assert.equal(progress().stageIdx, 4);
      }
      assert.equal(progress().pct, 100);
      assert.ok(progress().complete);
      assert.equal(progress().optionalDone, 0);
    }
    assert.equal(sb.getLearningPathProgress(sb.getLearningPathById("entrance-ear")).total, 41);
  });

  t.test("Alle Stufen in Kategorie, Profil, Hausaufgabe und Tutorial", ctx => {
    const { state } = setup(ctx, "aural-pulse", 1);
    for (const mode of ["aural-pulse", "aural-cadence", "aural-features", "sing-voice"]) {
      const spec = sb.getExerciseModeSpec(mode);
      assert.equal(spec.dailyRoundLevels, null);
      assert.equal(spec.explorerMaxLevel, null);
      const recipe = sb.getTutorialRecipe(mode);
      const demo = recipe.buildCuratedExample();
      assert.equal(demo.type, mode);
      assert.ok(recipe.guided.actText(sb.getTutorialTargetDisplayLabel(demo, mode), demo));
      for (const level of spec.levels) {
        const key = mode + ":" + level;
        assert.equal(sb.getExerciseProgressNodeKey({ dataset: { launchAural: mode, levelNum: String(level) } }), key);
        const cfg = sb.parseHomeworkHash(sb.encodeHomeworkHash({ mode, level }));
        sb.applyModeAndLevelFromConfig(cfg);
        sb.generateExercise();
        assert.equal(sb.getPracticeNodeKeyFromSettings(), key);
        assert.equal(state.currentExercise.level, level);
        assert.equal(state.currentExercise.type, mode);
        const field = spec.levelSettingKey;
        assert.equal(sb.sanitizeUserProfile({ practice: { mode, [field]: level } }).practice[field], level);
      }
    }
  });

  t.test("Tutorial der reinen Tippstufen erklärt die Felder und startet die Übung statt der Taktfrage", ctx => {
    const { state } = setup(ctx, "aural-pulse", 1);
    const { lens } = sb.getTutorialRecipe("aural-pulse");
    for (const [level, tapOnly] of [[1, true], [2, false], [3, true]]) {
      sb.applyModeAndLevelFromConfig({ mode: "aural-pulse", level });
      sb.generateExercise();
      const ex = state.currentExercise;
      assert.equal(lens.ideaTitle(ex), sb.auralLevelLabel(level, "aural-pulse"));
      assert.equal(lens.ideaText(ex), sb.auralHint("aural-pulse", level));
      assert.equal(lens.startsExercise(ex), tapOnly);
      const subs = lens.contrastOptions(ex).map(option => option.sub);
      if (!tapOnly) continue;
      assert.match(subs[0], level === 1 ? /^8\/8/ : /^10\/10/);
      assert.match(subs[1], level === 1 ? /^0\/8/ : /^[4-8]\/10/);
      assert.equal((lens.ideaSvg(ex).match(/is-hit/g) || []).length, 5);
    }
  });

  t.test("Puls: Acht Treffer füllen die Reihe, egal wann man einsteigt und wie verzögert der Ton ankommt", () => {
    for (const level of [1, 2]) for (const key of sb.auralPool("aural-pulse", level)) for (const motif of [0, 1, 2]) {
      const ex = sb.buildAuralExercise("aural-pulse", level, key, 60, false, motif);
      const { expected, beat } = ex;
      const judge = taps => sb.judgeAuralTaps(ex, taps);
      // Gleiche Länge für alle Taktarten, sonst verriete sie die Antwort
      assert.equal(ex.endMs, 24 * beat);
      assert.equal(ex.startMs, 0);
      for (const join of [0, 1, 5, 14]) for (const offset of [-120, -40, 0, 90, 180]) {
        const taps = expected.slice(join).map(t => t + offset);
        assert.equal(judge(taps.slice(0, 7)), "missing", `${join} ${offset}`);
        assert.equal(judge(taps.slice(0, 8)), "hit", `${join} ${offset}`);
      }
      // Ein verpasster oder doppelter Schlag kostet ein Feld, nicht die Runde
      const taps = expected.slice(1, 12).filter((_, i) => i !== 4);
      assert.equal(sb.scoreAuralTaps(ex, taps.slice(0, 4), expected[5] + 200).count, 3);
      assert.equal(judge(taps), "hit");
      const doubled = [...expected.slice(0, 4), expected[3] + 250];
      assert.equal(sb.scoreAuralTaps(ex, doubled, expected[3] + 250).count, 3);

      assert.equal(judge([]), "empty");
      assert.equal(judge(expected.filter((_, i) => !(i % 2))), "half");
      assert.equal(judge(expected.flatMap(t => [t, t + beat / 2])), "extra");
      assert.equal(judge(expected.map(t => t + beat / 2)), "offset");
      assert.notEqual(judge(Array.from({ length: 26 }, (_, i) => i * beat * 0.9)), "hit");
    }
  });

  t.test("Echo: ein Fehler ist erlaubt, wer nur den Puls tippt, besteht nicht", () => {
    for (const key of sb.auralPool("aural-pulse", 3)) {
      const ex = sb.buildAuralExercise("aural-pulse", 3, key);
      const { expected, beat } = ex;
      const judge = taps => sb.judgeAuralTaps(ex, taps);
      assert.equal(ex.startMs, 8 * beat);
      assert.deepEqual(Array.from(ex.events.filter(e => e.midis[0] >= 60), e => e.time), Array.from(expected));
      for (const offset of [-40, 0, 130]) assert.equal(judge(expected.map(t => t + offset)), "hit");
      assert.equal(judge(expected.slice(1)), "hit");
      assert.equal(judge([...expected, expected[2] + beat * 0.3].sort((a, b) => a - b)), "hit");
      assert.equal(judge(expected.slice(2)), "missing");
      assert.notEqual(judge(Array.from({ length: 8 }, (_, i) => i * beat)), "hit");
      const { slots, count, isDone } = sb.scoreAuralTaps(ex, [expected[1]], expected[1]);
      assert.deepEqual([slots[0], slots[1], slots[2], count, isDone], ["missed", "hit", "", 1, false]);
    }
  });

  t.test("Tippen auf der hörbaren Uhr, genau eine Zusatzkorrektur, Abbruch ohne Wertung", ctx => {
    const { ex, state, engine } = setup(ctx, "aural-pulse", 3);
    startRound(ex, engine, { start: 5, extra: 210 });
    const tapAt = t => {
      sb.getAudibleAudioClockSec = () => 5 + (t + ex.startMs + 210) / 1000;
      sb.auralTap(ex);
    };
    tapAt(-ex.startMs);
    assert.equal(ex.pulseSession.taps.length, 0);
    assert.ok(ex.pulseSession.isEarly);
    const some = ex.expected.slice(0, 6);
    for (const t of some) {
      tapAt(t);
      tapAt(t + 30);
    }
    // + 0 macht aus dem Rundungsergebnis -0 eine 0
    assert.deepEqual(Array.from(ex.pulseSession.taps, tap => Math.round(tap) + 0), Array.from(some));
    sb.stopPlayback();
    assert.equal(ex.pulseSession, null);
    assert.ok(!state.profile.levelStats["aural-pulse:3"]);
  });

  t.test("Puls: Die volle Reihe beendet die Runde sofort und zählt als gelöst", ctx => {
    const { ex, state, engine } = setup(ctx, "aural-pulse", 1);
    startRound(ex, engine);
    ex.expected.slice(3, 11).forEach((t, i) => {
      assert.equal(ex.pulseSession.score.count, i);
      assert.ok(!ex.isSolved);
      sb.getAudibleAudioClockSec = () => t / 1000;
      sb.auralTap(ex);
    });
    assert.equal(ex.pulseSession, null);
    assert.ok(ex.isSolved);
    assert.equal(ex.hadWrongAttempt, undefined);
    assert.equal(sb.document.getElementById("stageMainText").textContent, "Geschafft!");
    assert.equal(sb.document.getElementById("stageSubtext").textContent, "8/8 Treffer");
    assert.equal(state.profile.levelStats["aural-pulse:1"][0], 1);
    assert.equal(sb.isAuralTapLocked(ex), true);
  });

  t.test("Puls mit Taktart: Nach der vollen Reihe folgt erst die Frage nach dem Takt", ctx => {
    const { ex, engine } = setup(ctx, "aural-pulse", 2);
    startRound(ex, engine);
    for (const t of ex.expected.slice(0, 8)) {
      sb.getAudibleAudioClockSec = () => t / 1000;
      sb.auralTap(ex);
    }
    assert.equal(ex.tapResult, "hit");
    assert.ok(!ex.isSolved);
    assert.equal(sb.document.getElementById("stageMainText").textContent, "Welcher Takt?");
    sb.selectAural(ex, ex.answer[0]);
    sb.finishAural(ex);
    assert.ok(ex.isSolved);
  });

  t.test("Puls und Echo: Tippfeld ohne Navigation, Ziel und Stand in jeder Phase", ctx => {
    const { ex, engine } = setup(ctx, "aural-pulse", 3);
    const html = () => {
      const grid = ctx.dom().el("degreeButtonsGrid");
      sb.renderAuralControls({ ex, btnGrid: grid });
      return grid.innerHTML;
    };
    const check = (phase, title, stage) => {
      const out = html();
      assert.match(out, /data-aural-pad/);
      assert.doesNotMatch(out, /data-entry-check/);
      assert.ok(out.includes(title), title);
      assert.equal(sb.getAuralPadContent(ex).phase, phase);
      const { sub, main } = sb.getAuralPulseStage(ex);
      assert.deepEqual([sub, main], stage);
    };
    check("", "Bereit zum Klopfen", ["Ziel: 9/10 Treffer", "Bereit?"]);
    startRound(ex, engine);
    check("is-counting", "Zuhören", ["Ziel: 9/10 Treffer", "Hör zu"]);
    ex.pulseSession.isNext = true;
    check("is-counting", "Gleich bist du dran.", ["Ziel: 9/10 Treffer", "Gleich …"]);
    ex.pulseSession.ready = true;
    check("is-ready", "Jetzt tippen", ["Ziel: 9/10 Treffer", "Jetzt du"]);
    ex.pulseSession = null;
    ex.tapResult = "extra";
    check("", "Noch nicht geschafft", ["Noch nicht geschafft", "0/10"]);
    assert.equal(sb.getAuralPulseStage(ex).text, "Du hast zu oft getippt.");
    ex.tapResult = "hit";
    ex.entryResult = "correct";
    ex.isSolved = true;
    check("is-ready", "Geschafft!", ["0/10 Treffer", "Geschafft!"]);
    ex.tapLockUntil = Date.now() + 5000;
    assert.equal(sb.isAuralTapLocked(ex), true);
  });

  t.test("Zwei unabhängige Merkmale aus derselben Zeitachse, Wiederholung und Kontrast", () => {
    for (const level of [1, 2, 3]) for (const key of sb.auralPool("aural-features", level)) {
      const { answer: [a, b], events } = sb.buildAuralExercise("aural-features", level, key);
      if (level === 1) {
        assert.equal(Math.sign(events[7].velocity - events[0].velocity), { loud: 1, soft: -1, steadyVolume: 0 }[a]);
        assert.equal(events.every(e => e.duration < 200), b === "staccato");
      } else if (level === 2) {
        assert.equal(Math.sign(Math.round(events[7].time - events[6].time - events[1].time)), { fast: -1, slow: 1, steadyTempo: 0 }[a]);
        assert.equal(events[2].midis[0], b === "minor" ? 63 : 64);
      } else {
        const midis = events.map(e => e.midis[0]);
        assert.equal(midis.length, a === "solo" ? 16 : 24);
        assert.equal(midis.slice(0, midis.length / 2).join() === midis.slice(midis.length / 2).join(), b === "AA");
      }
    }
  });

  t.test("Schlussarten, Stellung und Bass in Dur und Moll über zwölf Grundtönen", () => {
    for (const minor of [false, true]) for (const level of [1, 2]) {
      const patterns = sb.auralPool("aural-cadence", level);
      for (let root = 55; root < 67; root++) for (const key of patterns) {
        const ex = sb.buildAuralExercise("aural-cadence", level, key, root, minor);
        assert.ok(ex.answer[0]);
        assert.equal(ex.answer.length, level + 2);
        assert.equal(ex.events.length, ex.answer.length);
        const third = minor ? 3 : 4;
        const sixth = minor ? 8 : 9;
        const bass = { I: 0, I6: third, IV: 5, IV6: sixth, V: 7, V7: 7, V64: 2, vi: sixth };
        ex.answer.slice(1).forEach((symbol, i) => {
          const notes = ex.events[i + 1].midis;
          assert.equal((Math.min(...notes) - root + 24) % 12, bass[symbol]);
          assert.ok(ex.options[i + 1].includes(symbol));
          if (symbol === "V7") assert.equal(new Set(notes.map(n => n % 12)).size, 4);
          if (level === 1) assert.ok(!symbol.includes("6"));
        });
        // Keine zwei Stimmen gehen im Quint- oder Oktavabstand gemeinsam weiter
        ex.events.slice(1, -1).forEach((event, i) => {
          const [from, to] = [event.midis, ex.events[i + 2].midis];
          for (let low = 0; low < 4; low++) for (let high = low + 1; high < 4; high++) {
            const gap = (from[high] - from[low]) % 12;
            const parallel = [0, 7].includes(gap) && (to[high] - to[low]) % 12 === gap && to[low] !== from[low];
            assert.ok(!parallel, `${key}, Akkord ${i + 1}: Stimmen ${low + 1} und ${high + 1}`);
          }
        });
      }
    }
  });

  t.test("Alle C4-Stimmen zusammen transponiert, Zielstimme im gewählten Umfang", () => {
    for (const level of [1, 2, 3]) {
      const pool = sb.singVoiceTemplates(level);
      assert.ok(pool.length >= 2);
      for (const template of pool) for (const span of Object.values(getLex("SING_MATCH_VOICE_SPANS"))) {
        const ex = sb.buildSingVoice(level, template, span);
        const plan = sb.getSingMatchPromptPlan(ex);
        assert.equal(plan.events.length, 4);
        plan.events.forEach((e, i) => {
          const notes = e.notes.map(sb.noteToMidi);
          assert.equal(notes.length, level === 3 ? 3 : 2);
          const target = level === 1 ? Math.max(...notes) : Math.min(...notes);
          assert.equal(target, ex.singTask.targetMidis[i]);
          assert.ok(target >= span[0] && target <= span[1]);
          assert.ok(plan.totalMs > (e.atSec + e.dur) * 1000);
        });
      }
    }
  });

  for (const mode of ["aural-features", "aural-cadence"]) {
    t.test(mode + " · leere Eingabe, zwei Fehler, Korrektur und Doppeltipp zählen zusammen einmal", ctx => {
      const { state, ex } = setup(ctx, mode, 2);
      sb.finishAural(ex);
      assert.ok(!ex.hadWrongAttempt);
      ex.draft = ex.answer.slice();
      for (const i of [0, 1]) ex.draft[i] = ex.options[i].find(k => k !== ex.answer[i]);
      sb.finishAural(ex);
      assert.deepEqual(Array.from(ex.errors), [0, 1]);
      sb.selectAural(ex, ex.answer[0]);
      sb.selectAural(ex, ex.answer[1]);
      sb.finishAural(ex);
      sb.finishAural(ex);
      assert.ok(ex.isSolved && ex.hadWrongAttempt);
      assert.equal(state.profile.levelStats[mode + ":2"][0], 1);
    });
  }

  t.test("Vorspiel und Nachhall bleiben aus der Auswertung, keine Wertung bei Stille oder verweigerter Freigabe", async ctx => {
    const { state, engine, timers, ex } = setup(ctx, "sing-voice", 3);
    const session = getLex("_singMatch");
    sb.isPitchCaptureRunning = () => false;
    sb.startPitchCapture = async () => ({ ok: false, reason: "denied" });
    await sb.startSingMatchRound();
    assert.equal(session.phase, "idle");
    assert.ok(session.micError);
    sb.getAudibleAudioClockSec = () => 10;
    const played = [];
    engine.playStep = (...args) => played.push(args);
    sb.playSingMatchPrompt(ex, session.token);
    const echo = { voiced: true, midi: ex.singTask.targetMidis[0], db: -20, floorDb: -60, t: 1 };
    sb.onSingMatchFrame(echo);
    assert.equal(session.frames.length, 0);
    assert.equal(played.length, 4);
    assert.ok(played.every(([notes, , , , opts]) => notes.length === 3 && opts.exactVoices));
    timers.advance(ex.singTask.ensemble.totalMs + 10);
    assert.equal(session.phase, "settle");
    sb.onSingMatchFrame(echo);
    assert.equal(session.frames.length, 0);
    sb.beginSingMatchListen(session.token);
    sb.finishSingMatchListening();
    assert.ok(!ex.isSolved && !ex.hadWrongAttempt);
    assert.ok(!state.profile.levelStats["sing-voice:3"]);
    sb.stopSingMatchCapture();
  });

  for (const mode of ["aural-pulse", "aural-features", "aural-cadence"]) {
    t.test(mode + " · Übe-Mix mit Überspringen und Zeitlimit", ctx => {
      const { state } = setup(ctx, mode, 1);
      const mix = sb.sanitizeMixEntry({ id: "mix_aural", title: "Test", steps: [
        { mode, level: 1, limitType: "tasks", limitValue: 1 },
        { mode, level: 2, limitType: "minutes", limitValue: 1 }
      ] });
      sb.switchView = view => { state.currentView = view; };
      sb.playSequence = () => {};
      sb.openDailyRoundSummary = () => {};
      sb.getOpenModalName = () => null;
      assert.ok(sb.startPracticeMix(mix, "space"));
      sb.generateExercise();
      const skipped = state.currentExercise;
      sb.finishAural(skipped, true);
      sb.advanceAural(skipped);
      const ex = state.currentExercise;
      assert.equal(ex.level, 2);
      for (let i = 0; i < 60; i++) sb.tickPracticeMix();
      const round = state.practiceMix;
      assert.ok(round.timeUpInStep);
      if (ex.expected) ex.tapResult = "hit";
      ex.draft = ex.answer.slice();
      sb.finishAural(ex);
      sb.advanceAural(ex);
      assert.equal(round.done, 2);
      assert.equal(round.solved, 1);
      assert.ok(!sb.isPracticeMixActive());
    });
  }

  t.test("Fehlerhinweis: nennt, worauf zu hören ist, verrät aber die Lösung nicht", ctx => {
    for (const [mode, levels] of [["aural-features", 3], ["aural-cadence", 3]]) for (let level = 1; level <= levels; level++) {
      const { ex } = setup(ctx, mode, level);
      ex.options.forEach((options, i) => options.filter(key => key !== ex.answer[i]).forEach(key => {
        ex.draft[i] = key;
        const hint = sb.auralMistakeHint(ex, i);
        assert.ok(hint && hint.length < 95, `${mode} ${level}: ${hint}`);
        if (mode === "aural-cadence" && i) assert.ok(!hint.includes(` ${sb.auralLabel(ex.answer[i], ex.minor)}.`), hint);
      }));
    }
  });
};
