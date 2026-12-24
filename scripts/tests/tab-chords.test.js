// Akkorde im Tab: Griffe, genau eine richtige Antwort über alle Aufgaben, Texte ohne Verrat, Auswertung, Hörpaar und Einbindung.
"use strict";

const { checkMarkup } = require("./lib/svg");

module.exports = t => {
  const { assert, sb, getLex } = t;
  const mode = "tab-chords";
  const LEVELS = [1, 2, 3, 4];
  const STRINGS = [40, 45, 50, 55, 59, 64];
  // Eigene Tonvorräte, damit der Test nicht mit denselben Daten rechnet wie die App
  const INTERVALS = { maj: [0, 4, 7], min: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], 5: [0, 7] };
  const tonesOf = key => { const [root, quality] = key.split(":"); return INTERVALS[quality].map(i => (Number(root) + i) % 12); };
  const keysOf = level => Array.from(sb.getTabChordKeys(level));
  const gripsOf = (key, level) => Array.from(sb.getTabChordGrips(key, level), grip => Array.from(grip));
  const show = frets => frets.map(f => (f < 0 ? "x" : f)).join("");
  const pcsOf = beats => [...new Set(beats.flatMap(beat => beat.notes.map(({ s, f }) => (STRINGS[s] + f) % 12)))];
  const text = id => sb.document.getElementById(id).textContent;
  const html = id => sb.document.getElementById(id).innerHTML;
  const wrongKeyOf = ex => ex.choices.find(key => key !== ex.targetItem.key && !ex.wrongKeys.includes(key));

  t.suite(mode);

  function setup(ctx, level = 1) {
    const state = ctx.resetAppState();
    ctx.dom();
    sb.stopExerciseTutorial({ keepPlayback: true, refreshExercise: false });
    const timers = ctx.useFakeTimers();
    state.currentView = "exercise";
    sb.applyModeAndLevelFromConfig({ mode, level });
    state.currentExercise = null;
    // Nur die eigenen Teile zeichnen, der Rest der Übungsansicht braucht ein echtes DOM
    sb.renderUI = () => {
      const { currentExercise: ex } = state;
      sb.renderTabChordsAnswer({ ex, btnGrid: sb.document.getElementById("degreeButtonsGrid") });
      sb.resetCentralStage();
      sb.renderTabChordsExercise({ ex });
    };
    sb.generateExercise();
    return { state, timers, ex: state.currentExercise };
  }

  /** Jede mögliche Aufgabe: Akkord, Griff und Zupfmuster. Die Kacheln werden je Aufgabe mehrfach gezogen. */
  function forEachTask(level, draws, check) {
    for (const key of keysOf(level)) {
      for (const frets of gripsOf(key, level)) {
        const picks = level === 3 ? Array.from(sb.listTabChordPicks(frets)) : [null];
        for (const pick of picks) {
          for (let i = 0; i < draws; i++) check({ ...sb.buildTabChordsExercise(level, key, frets), pick }, key, frets);
        }
      }
    }
  }

  t.test("Griffe je Stufe wie freigegeben, aus der Griffbibliothek oder als verschiebbare Form", { tier: "fast" }, ctx => {
    ctx.resetAppState();
    const list = level => Object.fromEntries(keysOf(level).map(key => [sb.getTabChordSymbol(key), gripsOf(key, level).map(show).join(" ")]));
    const open = { C: "x32010", D: "xx0232", E: "022100", G: "320003", A: "x02220", Am: "x02210", Dm: "xx0231", Em: "022000" };
    const sevenths = { A7: "x02020", H7: "x21202", C7: "x32310", D7: "xx0212", E7: "020100", G7: "320001", Am7: "x02010", Em7: "020000" };
    assert.deepEqual(list(1), open);
    assert.deepEqual(list(2), sevenths);
    assert.deepEqual(list(3), { ...open, ...sevenths });
    const movable = list(4);
    assert.deepEqual(Object.keys(movable), ["C", "D", "E", "F", "Fis", "G", "A", "B", "H", "Cm", "Dm", "Em", "Fm", "Fism", "Gm", "Am", "Bm", "Hm", "C5", "D5", "E5", "F5", "G5", "A5", "B5", "H5"]);
    assert.equal(movable.F, "133211 x81010108");
    assert.equal(movable.Hm, "799777 x24432");
    assert.deepEqual([movable.Fis, movable.Fism], ["244322", "244222"], "Fis liegt auf der A-Saite erst im 9. Bund");
    assert.deepEqual([movable.B, movable.Bm], ["688766 x13331", "688666 x13321"]);
    assert.equal(movable.F5, "133xxx x81010xx");
    const library = Object.values(getLex("FB_CANONICAL_STANDARD_SHAPES")).flat().map(show);
    for (const level of LEVELS) {
      for (const key of keysOf(level)) {
        const grips = gripsOf(key, level);
        assert.ok(grips.length, key);
        for (const frets of grips) {
          // B und Fis kennt die Bibliothek nicht, das Griffbrett berechnet sie
          if (!/:5$|^(6|10):/.test(key)) assert.ok(library.includes(show(frets)), `${key}: ${show(frets)} fehlt in der Bibliothek`);
          const played = pcsOf([{ notes: sb.getTabChordNotes(frets) }]);
          const label = `${key}: ${show(frets)}`;
          assert.ok(played.every(pc => tonesOf(key).includes(pc)), `${label} hat einen fremden Ton`);
          // Nur die Quinte darf fehlen (offenes C7)
          const missing = INTERVALS[key.split(":")[1]].filter(i => !played.includes((Number(key.split(":")[0]) + i) % 12));
          assert.deepEqual(missing, key === "0:7" ? [7] : [], label);
          const bass = frets.findIndex(f => f >= 0);
          assert.equal((STRINGS[bass] + frets[bass]) % 12, Number(key.split(":")[0]), `${label}: Grundton liegt nicht im Bass`);
          if (level === 4) {
            const used = frets.filter(f => f >= 0);
            assert.ok(Math.min(...used) >= 1 && Math.min(...used) <= 8 && Math.max(...used) - Math.min(...used) <= 2, label);
          }
        }
      }
    }
  });

  t.test("Barrégriffe: dieselben wie in der Griffbibliothek, B und Fis haben dieselbe Form wie ihre Nachbarn", { tier: "fast" }, () => {
    const library = getLex("FB_CANONICAL_STANDARD_SHAPES");
    let compared = 0;
    for (const key of keysOf(4).filter(key => !key.endsWith(":5"))) {
      const [root, quality] = key.split(":").map((part, i) => (i ? part : Number(part)));
      const grips = gripsOf(key, 4).map(show).sort();
      const known = Array.from(library[`${key}:${root}`] || [], frets => Array.from(frets))
        .filter(frets => !frets.includes(0) && frets.filter(f => f >= 0).length >= 5 && Math.min(...frets.filter(f => f >= 0)) <= 8);
      if (known.length) {
        assert.deepEqual(grips, known.map(show).sort(), key);
        compared++;
        continue;
      }
      assert.ok([6, 10].includes(root), `${key} fehlt in der Bibliothek`);
      // Einen Bund tiefer liegt der Griff des Halbtons darunter
      const lower = gripsOf(`${root - 1}:${quality}`, 4).map(show);
      for (const frets of gripsOf(key, 4)) {
        const down = frets.map(f => (f < 0 ? -1 : f - 1));
        assert.ok(down.includes(0) || lower.includes(show(down)), `${key}: ${show(frets)}`);
      }
    }
    assert.equal(compared, 14);
  });

  t.test("Abnahme: Keine Aufgabe hat zwei richtige Antworten", { tier: "fast" }, ctx => {
    ctx.resetAppState();
    const counts = {};
    for (const level of LEVELS) {
      forEachTask(level, level < 3 ? 1 : 20, (ex, key) => {
        counts[level] = (counts[level] || 0) + 1;
        const played = pcsOf(sb.getTabChordsBeats(ex));
        const label = `Stufe ${level}, ${key}, ${show(Array.from(ex.frets))}: ${ex.choices}`;
        assert.equal(ex.choices.length, 8, label);
        assert.equal(new Set(ex.choices).size, 8, label);
        assert.equal(new Set(ex.choices.map(choice => sb.getTabChordSymbol(choice))).size, 8, `${label}: gleiche Namen`);
        // Der einzige Akkord, in dem alle klingenden Töne vorkommen, ist der gesuchte
        assert.deepEqual(Array.from(ex.choices).filter(choice => played.every(pc => tonesOf(choice).includes(pc))), [key], label);
        // Auch untereinander steckt keiner im anderen, sonst verriete schon die Auswahl etwas
        for (const a of ex.choices) for (const b of ex.choices) {
          if (a !== b) assert.ok(!tonesOf(a).every(pc => tonesOf(b).includes(pc)), `${label}: ${a} steckt in ${b}`);
        }
      });
    }
    assert.ok(counts[1] === 8 && counts[2] === 8 && counts[3] === 1440 && counts[4] === 760, JSON.stringify(counts));
  });

  t.test("Zupfmuster: sechs Töne, der Grundton zuerst und nur einmal im Bass, kein Akkordton fehlt, mindestens zwei Muster je Griff", { tier: "fast" }, () => {
    for (const key of keysOf(3)) {
      const [frets] = gripsOf(key, 3);
      const bass = frets.findIndex(f => f >= 0);
      const picks = Array.from(sb.listTabChordPicks(frets), pick => Array.from(pick));
      assert.ok(picks.length >= 2, `${key}: ${picks.length}`);
      for (const strings of picks) {
        assert.equal(strings.length, 6);
        assert.ok(strings.every((s, i) => frets[s] >= 0 && (s === bass) === (i === 0)), `${key}: ${strings}`);
        assert.equal(pcsOf(strings.map(s => ({ notes: [{ s, f: frets[s] }] }))).length, pcsOf([{ notes: sb.getTabChordNotes(frets) }]).length, `${key}: ${strings}`);
      }
    }
  });

  t.test("Falsche Antworten: ähnliche Zahlenbilder stehen dabei, Barré bietet vier Grundtöne in Dur und Moll", { tier: "fast" }, ctx => {
    ctx.resetAppState();
    for (const [key, twin] of [["4:maj", "9:min"], ["9:min", "4:maj"], ["4:7", "9:m7"], ["9:m7", "4:7"], ["2:7", "11:7"]]) {
      for (let i = 0; i < 60; i++) assert.ok(sb.pickTabChordBrokenChoices(key).includes(twin), `${key}: ${twin} fehlt manchmal`);
    }
    forEachTask(4, 10, (ex, key) => {
      const qualities = ex.choices.map(choice => choice.split(":")[1]);
      if (key.endsWith(":5")) { assert.ok(qualities.every(q => q === "5")); return; }
      const roots = q => ex.choices.filter(choice => choice.endsWith(`:${q}`)).map(choice => choice.split(":")[0]).join();
      assert.equal(roots("maj"), roots("min"));
      assert.equal(roots("maj").split(",").length, 4);
      // Derselbe Bund auf der anderen Saite steht immer dabei, etwa B neben F
      const rootString = ex.frets.findIndex(f => f >= 0);
      const twin = (STRINGS[1 - rootString] + ex.frets[rootString]) % 12;
      if (keysOf(4).includes(`${twin}:maj`)) assert.ok(roots("maj").split(",").includes(String(twin)), `${key}: ${twin} fehlt`);
    });
  });

  t.test("Vor der Antwort verrät nichts den Akkord: Bühne und Titel sind je Stufe gleich, der Tab nennt nur Saiten und Bünde", ctx => {
    for (const level of LEVELS) {
      const { state } = setup(ctx, level);
      const seen = new Set();
      forEachTask(level, 1, (ex, key) => {
        state.currentExercise = ex;
        sb.renderUI();
        const panel = html("barsGrid");
        const cards = html("degreeButtonsGrid");
        assert.deepEqual([...checkMarkup(panel, "Tab"), ...checkMarkup(cards, "Kacheln")], [], key);
        assert.ok(!/btn-correct|btn-wrong|is-status/.test(cards), key);
        seen.add(["stageSubtext", "stageMainText", "stageFunctionText", "moduleTitleText", "targetBarBadge", "inputPromptText"].map(text).join("|"));
        for (const [, label] of panel.matchAll(/aria-label="([^"]+)"/g)) {
          const rest = label.replace(/^Erst zusammen, dann einzeln: /, "").replace(/Saite \d \([A-Ha-h]\) (leer|Bund \d+)[,;]? ?/g, "");
          assert.equal(rest, "", `${key}: ${label}`);
        }
        assert.ok(!panel.includes("title="), key);
        assert.equal(sb.document.getElementById("tonicRefRow").classList.contains("hidden"), true);
        const labels = [...cards.matchAll(/<button[^>]*aria-label="([^"]+)"/g)].map(([, label]) => label);
        assert.equal(new Set(labels).size, 8, key);
      });
      assert.equal(seen.size, 1, [...seen].join("\n"));
    }
  });

  t.test("Tab-Bild: Stufe 1 und 2 zusammen und nacheinander, Stufe 3 nur nacheinander, Stufe 4 nur zusammen, Zahlen übereinander berühren sich nicht", ctx => {
    for (const level of LEVELS) {
      const { state } = setup(ctx, level);
      forEachTask(level, 1, (ex, key, frets) => {
        const sizes = Array.from(sb.getTabChordsBeats(ex), beat => beat.notes.length);
        const sounding = frets.filter(f => f >= 0).length;
        assert.deepEqual(sizes, level === 3 ? Array(6).fill(1) : level === 4 ? [sounding] : [sounding, ...Array(sounding).fill(1)], key);
        state.currentExercise = ex;
        sb.renderTabChordsPanel(ex);
        const svgs = html("barsGrid").match(/<svg[\s\S]*?<\/svg>/g);
        assert.equal(svgs.length, 2);
        for (const svg of svgs) {
          const digits = [...svg.matchAll(/<text class="tab-digit" x="([\d.]+)" y="([\d.]+)" font-size="([\d.]+)">(\d+)/g)].map(([, x, y, size, f]) => ({ x: +x, y: +y, size: +size, f }));
          assert.equal(digits.length, sizes.reduce((a, b) => a + b, 0));
          const width = Number(/viewBox="0 0 ([\d.]+)/.exec(svg)[1]);
          digits.forEach((a, i) => digits.slice(i + 1).forEach(b => {
            const dx = Math.abs(a.x - b.x) - (a.f.length + b.f.length) * a.size * 0.33;
            assert.ok(dx > 0 || Math.abs(a.y - b.y) >= a.size * 0.72 + 1.5, `${key}: ${a.f} und ${b.f} berühren sich`);
          }));
          assert.ok(digits.every(d => d.x > 22 && d.x + d.size * 0.6 < width), key);
        }
      });
    }
  });

  t.test("Nach einem Fehler: groß steht, woran man die Wahl erkennt, der gesuchte Akkord bleibt offen", ctx => {
    for (const level of LEVELS) {
      const { state } = setup(ctx, level);
      forEachTask(level, 1, (ex, key) => {
        state.currentExercise = ex;
        for (const choice of ex.choices.filter(c => c !== key)) {
          const [main, sub] = sb.explainTabChordChoice(ex, choice);
          const label = `${key} statt ${choice}: ${main}`;
          assert.ok(main.includes(`${sb.getTabChordSymbol(choice)}:`), label);
          assert.ok(!/undefined|NaN|stumm|-1/.test(main) && main.length <= 28 && sub.length > 10, label);
          assert.ok(!main.includes(`${sb.getTabChordSymbol(key)}:`), label);
          // Die genannte Stelle ist gespielt und wirklich anders
          const spot = /: ([A-Ha-h])-Saite(?: leer|, (\d+)\. Bund)$/.exec(main);
          if (!spot) { assert.match(main, /eine Linie (höher|tiefer)$/, label); continue; }
          const s = Array.from(sb.getTabStringNames("guitar")).indexOf(spot[1]);
          const f = Number(spot[2] || 0);
          assert.ok(ex.frets[s] >= 0 && ex.frets[s] !== f && (!ex.pick || ex.pick.includes(s)), label);
          assert.ok(tonesOf(choice).includes((STRINGS[s] + f) % 12), `${label}: gehört nicht zum gewählten Akkord`);
        }
      });
    }
    const ex = sb.buildTabChordsExercise(1, "4:maj");
    assert.equal(sb.explainTabChordChoice(ex, "9:min")[0], "Am: eine Linie höher");
    assert.equal(sb.explainTabChordChoice(ex, "4:min")[0], "Bei Em: G-Saite leer");
    assert.equal(sb.explainTabChordChoice(sb.buildTabChordsExercise(2, "9:m7"), "4:7")[0], "E7: eine Linie tiefer");
  });

  t.test("Auswertung: falsch zählt einmal und lässt weiter raten, richtig nennt Akkord und Töne, dann geht es weiter", ctx => {
    const { state, timers } = setup(ctx, 2);
    const ex = state.currentExercise = sb.buildTabChordsExercise(2, "0:7");
    sb.renderUI();
    const wrong = wrongKeyOf(ex);
    sb.handleAnswer(wrong, null);
    sb.handleAnswer(wrong, null);
    assert.equal(ex.wrongKeys.length, 1, "dieselbe falsche Antwort zählt nicht doppelt");
    assert.ok(html("degreeButtonsGrid").includes("btn-wrong") && !html("degreeButtonsGrid").includes("btn-correct"));
    const explained = text("stageMainText");
    sb.stopPlayback();
    assert.equal(text("stageMainText"), explained, "ein Stopp löscht die Erklärung nicht");
    sb.handleAnswer("0:7", null);
    assert.equal(text("stageMainText"), "C7");
    assert.equal(text("stageFunctionText"), "Dominantseptakkord: C – E – B");
    assert.ok(html("degreeButtonsGrid").includes("btn-correct"));
    assert.equal(state.profile.levelStats[`${mode}:2`][0], 1);
    timers.advance(1000);
    assert.equal(state.currentExercise, ex);
    timers.advance(6000);
    assert.notEqual(state.currentExercise, ex);
    // Ohne „Automatisch weiter“ bleibt die Aufgabe stehen
    state.settings.autoNextAfterCorrect = false;
    const next = state.currentExercise;
    sb.handleAnswer(next.targetItem.key, null);
    timers.advance(15000);
    assert.equal(state.currentExercise, next);
    sb.skipTabChords();
    assert.notEqual(state.currentExercise, next);
  });

  t.test("Überspringen löst erst auf, zählt nicht als gelöst, der zweite Tipp geht weiter", ctx => {
    const { state, ex } = setup(ctx, 3);
    sb.skipTabChords();
    assert.equal(state.currentExercise, ex);
    assert.equal(text("stageMainText"), ex.targetItem.short);
    assert.equal(state.profile.levelStats[`${mode}:3`]?.[0] || 0, 0);
    sb.skipTabChords();
    assert.notEqual(state.currentExercise, ex);
  });

  t.test("Klang: startet still, spielt auf Tipp den Tab, nach einem Fehler „Deine Wahl“ und „Gesucht“", ctx => {
    for (const level of LEVELS) {
      const { state, ex } = setup(ctx, level);
      const played = [];
      sb.playTab = beats => { played.push(beats); return 1000; };
      const pcs = () => pcsOf(played.at(-1)).sort((a, b) => a - b).join();
      assert.equal(sb.startsExerciseSilently(mode), true);
      sb.playTabChordsButton(ex, true);
      assert.equal(played.length, 0, "vor einem Fehler gibt es kein Hörpaar");
      sb.playTabChordsExercise({ ex });
      assert.deepEqual(Array.from(played.at(-1), beat => beat.notes.length), Array.from(sb.getTabChordsBeats(ex), beat => beat.notes.length));
      const target = pcs();
      for (const wrong of ex.choices.filter(key => key !== ex.targetItem.key)) {
        const before = played.length;
        sb.handleAnswer(wrong, null);
        assert.equal(played.length, before, "nach einem Fehler klingt nichts von selbst");
        sb.playTabChordsButton(ex, false);
        assert.ok(pcsOf(played.at(-1)).every(pc => tonesOf(wrong).includes(pc)), wrong);
        assert.notEqual(pcs(), target);
        sb.playTabChordsButton(ex, true);
        assert.equal(pcs(), target);
      }
      assert.equal(sb.document.getElementById("tonicRefRow").classList.contains("is-hear-pair"), true);
      assert.equal(text("tonicRefLabel"), "Deine Wahl");
      sb.handleAnswer(ex.targetItem.key, null);
      assert.equal(pcs(), target, "nach der richtigen Antwort klingt der Griff");
      assert.equal(state.exerciseSolved, true);
    }
  });

  t.test("Ein verwechselter Akkord kommt bald wieder, keiner zweimal hintereinander", ctx => {
    for (const level of LEVELS) {
      const { state, ex } = setup(ctx, level);
      sb.handleAnswer(wrongKeyOf(ex), null);
      sb.handleAnswer(ex.targetItem.key, null);
      let foundAt = 0;
      let last = ex.reviewKey;
      for (let i = 1; i <= 40; i++) {
        sb.generateExercise();
        const next = state.currentExercise;
        assert.notEqual(next.reviewKey, last);
        last = next.reviewKey;
        if (!foundAt && last === ex.reviewKey) foundAt = i;
        sb.handleAnswer(next.targetItem.key, null);
      }
      assert.ok(foundAt >= 2 && foundAt <= 6, `Stufe ${level}: nach ${foundAt}`);
    }
  });

  t.test("Namen folgen der Einstellung H oder B, Töne sind buchstabengenau, Urdu und Arabisch isolieren links nach rechts", { tier: "fast" }, ctx => {
    const state = ctx.resetAppState();
    const names = () => ["11:7", "10:5", "11:5", "11:min"].map(key => sb.getTabChordSymbol(key));
    assert.deepEqual(names(), ["H7", "B5", "H5", "Hm"]);
    assert.equal(sb.getTabChordToneNames("11:7", [-1, 2, 1, 2, 0, 2]), "H – Dis – Fis – A");
    assert.equal(sb.getTabChordToneNames("6:maj", [2, 4, 4, 3, 2, 2]), "Fis – Ais – Cis");
    assert.equal(sb.getTabChordToneNames("10:min", [-1, 1, 3, 3, 2, 1]), "B – Des – F");
    assert.equal(sb.getTabChordSpokenName("6:min"), "Fism, Moll");
    state.profile.notation = "intl";
    assert.deepEqual(names(), ["B7", "B♭5", "B5", "Bm"]);
    assert.equal(sb.getTabChordToneNames("0:7", [-1, 3, 2, 3, 1, 0]), "C – E – B♭");
    assert.equal(sb.getTabChordToneNames("5:min", [1, 3, 3, 1, 1, 1]), "F – A♭ – C");
    for (const lang of ["ur", "ar"]) {
      state.settings.language = lang;
      assert.equal(sb.getTabChordSymbol("10:5"), "\u2066B♭5\u2069");
      assert.ok(sb.getTabChordToneNames("0:7", [-1, 3, 2, 3, 1, 0]).startsWith("\u2066"));
    }
  });

  t.test("Eingebunden in Mixe, gemerkte Übungen und Hausaufgaben, aber nicht in Startseite, Tagesrunde, Prüfung und Entdecker-Modus", ctx => {
    const state = ctx.resetAppState();
    assert.equal(sb.isTabMode(mode), true);
    assert.equal(sb.isNotationMode(mode), false);
    assert.equal(sb.doesExerciseModeSupportBpm(mode), false);
    assert.equal(sb.isListenOnlyUnavailable({ type: mode }), true);
    assert.ok(getLex("MIX_MODE_CATALOG")[mode]);
    const { entry } = sb.saveExerciseToProfile({ mode, level: 4 });
    const homework = sb.parseHomeworkHash(sb.encodeHomeworkHash(sb.buildHomeworkPayloadFromSavedExercise(entry)));
    assert.deepEqual([homework.mode, homework.level], [mode, 4]);
    sb.applyModeAndLevelFromConfig({ mode, level: 99 });
    assert.equal(state.settings.tabChordsLevel, 1);
    assert.equal(getLex("DAILY_ROUND_MODE_LEVELS")[mode], undefined);
    assert.ok(!JSON.stringify(getLex("EXAM_CATEGORY_LEVELS")).includes(mode));
    assert.ok(!JSON.stringify(getLex("AUTO_QUICK_MIX_STARTERS")).includes(mode));
    state.settings.explorerMode = true;
    assert.equal(sb.isModeAllowedInExplorerMix(mode), false);
  });

  t.test("Einführung: Beispiel je Stufe passt zu den Kacheln, der Vergleich zeigt E und Am", ctx => {
    const recipe = getLex("TAB_CHORDS_TUTORIAL");
    for (const level of LEVELS) {
      setup(ctx, level);
      const ex = recipe.buildCuratedExample({ level });
      assert.ok(ex.isTutorialDemo && ex.choices.includes(ex.targetItem.key), level);
      assert.ok(recipe.guided.actText(null, ex).includes(ex.targetItem.short));
    }
    assert.deepEqual(Array.from(recipe.lens.contrastOptions(), option => option.title), ["E", "Am"]);
    assert.ok(sb.getLocalizedCategoryHelpGuide("tablature-chords").sections.includes("Stufe 4"));
  });
};
