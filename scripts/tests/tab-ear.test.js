// Tab nach Gehör: eigene Phrasen, Regeln für falsche Antworten, Auswertung, Hörpaar, Wiederholung und Einbindung.
"use strict";

const { checkMarkup } = require("./lib/svg");

module.exports = t => {
  const { assert, sb, getLex } = t;
  const mode = "tab-ear";
  const LEVELS = [1, 2, 3, 4];
  // Unabhängig vom Code: Töne der Leersaiten als MIDI
  const OPEN = [40, 45, 50, 55, 59, 64];
  const midiOf = beat => OPEN[beat.notes[0].s] + beat.notes[0].f;
  const soundOf = beats => Array.from(beats, beat => `${midiOf(beat)}:${beat.dur}`).join(" ");
  const placeOf = beat => `${beat.notes[0].s}-${beat.notes[0].f}`;
  const phrases = level => Array.from(getLex("TAB_PHRASES")).filter(phrase => phrase.level === level);
  const allSets = phrase => Array.from(sb.listTabOptionSets(phrase)).flatMap(group => Array.from(group.sets));

  t.suite(mode);

  function setup(ctx, level = 2) {
    const state = ctx.resetAppState();
    ctx.dom();
    sb.stopExerciseTutorial({ keepPlayback: true, refreshExercise: false });
    const timers = ctx.useFakeTimers();
    sb.prepareAudioNonBlocking = () => {};
    state.currentView = "exercise";
    sb.applyModeAndLevelFromConfig({ mode, level });
    state.settings.playCorrectAnswerAudio = false;
    state.settings.autoNextAfterCorrect = false;
    state.settings.loop = false;
    state.currentExercise = null;
    // Nur die eigenen Teile zeichnen, der Rest der Übungsansicht braucht ein echtes DOM
    sb.renderUI = () => {
      const { currentExercise: ex } = state;
      sb.renderTabEarAnswer({ ex, btnGrid: sb.document.getElementById("degreeButtonsGrid") });
      sb.resetCentralStage();
      sb.renderTabEarExercise({ ex });
    };
    sb.generateExercise();
    return { state, timers, ex: state.currentExercise };
  }

  const text = id => sb.document.getElementById(id).textContent;
  const wrongKeyOf = ex => ex.choices.find(key => key !== ex.targetItem.key);

  t.test("36 eigene Phrasen, 12 je Stufe, jede besteht validateTabPhrase, keine Tonfolge doppelt", { tier: "fast" }, () => {
    const all = Array.from(getLex("TAB_PHRASES"));
    assert.deepEqual([1, 2, 3].map(level => phrases(level).length), [12, 12, 12]);
    assert.equal(new Set(all.map(phrase => phrase.id)).size, 36);
    for (const phrase of all) assert.deepEqual(Array.from(sb.validateTabPhrase(phrase)), [], phrase.id);
    // Auch transponiert gibt es keine Dublette: verglichen werden Tonschritte samt Rhythmus
    const shapes = all.map(({ beats }) => beats.map((beat, i) => `${i ? midiOf(beat) - midiOf(beats[i - 1]) : 0}:${beat.dur}`).join(" "));
    assert.equal(new Set(shapes).size, 36);
    assert.deepEqual(Array.from(sb.getTabPhrasesForLevel(4)), Array.from(sb.getTabPhrasesForLevel(2)));
  });

  t.test("validateTabPhrase meldet unspielbare, falsch gezählte und mehrdeutige Phrasen", { tier: "fast" }, () => {
    const bad = {
      "zu weit gegriffen": [3, "A1 A4/ A3/ D6 A3"], "falscher Takt": [3, "A0 D0 A3/ D0/"], "einzelne Achtel": [3, "A0/ D0 A3/ E3 A0"],
      "Ton doppelt": [2, "A0 A0 A3 D0 D2"], "zu kurz": [2, "A0 A3"], "drei Saiten": [1, "A0 D0 G0"], "Rhythmus zu früh": [2, "A0/ A3/ D0 D2 G0"],
      "Bund zu hoch": [2, "A0 A3 D0 D2 G5"], "keine Saite": [1, "X0 A2 A3"], "keine Stufe": [7, "A0 A2 A3"]
    };
    for (const [name, [level, source]] of Object.entries(bad)) {
      assert.ok(sb.validateTabPhrase(sb.parseTabPhrase("x", level, source)).length > 0, name);
    }
  });

  t.test("In jeder möglichen Aufgabe klingen alle drei Tabs verschieden, beginnen gleich und bleiben spielbar", () => {
    let checked = 0;
    for (const level of [1, 2, 3]) {
      for (const phrase of phrases(level)) {
        for (const set of allSets(phrase)) {
          const label = `${phrase.id}: ${set.map(option => Array.from(option.beats, placeOf).join(" ")).join(" | ")}`;
          assert.equal(new Set(set.map(option => soundOf(option.beats))).size, 3, label);
          assert.equal(new Set(set.map(option => placeOf(option.beats[0]))).size, 1, label);
          assert.equal(set.filter(option => !option.errors.length).length, 1, label);
          assert.equal(soundOf(set[0].beats), soundOf(phrase.beats), label);
          for (const { beats } of set) {
            const frets = beats.map(beat => beat.notes[0].f).filter(Boolean);
            assert.ok(Math.max(...frets) - Math.min(...frets) <= 3, label);
            assert.equal(beats.reduce((sum, beat) => sum + beat.dur, 0), phrase.beats.reduce((sum, beat) => sum + beat.dur, 0), label);
          }
          checked++;
        }
      }
    }
    assert.ok(checked > 1000, String(checked));
  });

  t.test("Regeln je Stufe: Verlauf, Bund oder Tausch, Rhythmus oder Zahl", () => {
    const steps = beats => beats.slice(1).map((beat, i) => Math.sign(midiOf(beat) - midiOf(beats[i]))).join();
    for (const phrase of phrases(1)) {
      for (const set of allSets(phrase)) assert.equal(new Set(set.map(option => steps(option.beats))).size, 3, phrase.id);
    }
    const kindsOf = level => new Set(phrases(level).flatMap(phrase => allSets(phrase).flatMap(set => set.flatMap(option => option.errors.map(error => error.kind)))));
    assert.deepEqual([...kindsOf(2)].sort(), ["fret", "swap"]);
    assert.deepEqual([...kindsOf(3)].sort(), ["fret", "rhythm"]);
    for (const phrase of [...phrases(2), ...phrases(3)]) {
      for (const error of Array.from(sb.listTabFretErrors(phrase))) {
        const i = error.marks[0];
        assert.ok(i > 0);
        assert.equal(error.notes[i].s, phrase.beats[i].notes[0].s);
        assert.ok([1, 2].includes(Math.abs(error.notes[i].f - phrase.beats[i].notes[0].f)));
      }
    }
    for (const phrase of phrases(3)) {
      for (const error of Array.from(sb.listTabRhythmErrors(phrase))) {
        assert.equal(error.durations.reduce((a, b) => a + b, 0), 48);
        assert.notDeepEqual(Array.from(error.durations), phrase.beats.map(beat => beat.dur));
      }
    }
  });

  t.test("Vergleichen allein verrät die Lösung nicht: Die Mehrheit je Stelle trifft nur so oft wie Raten", () => {
    for (const level of [1, 2, 3]) {
      let hits = 0;
      const runs = 3000;
      const list = phrases(level).map(phrase => [phrase, sb.listTabOptionSets(phrase)]);
      for (let run = 0; run < runs; run++) {
        const set = Array.from(sb.pickTabOptionSet(...list[run % list.length]));
        const cells = option => option.beats.map(beat => `${placeOf(beat)}:${beat.dur}`);
        // Wer den Tab nimmt, der den beiden anderen am ähnlichsten ist (bei Gleichstand zufällig)
        const score = set.map((option, i) => set.reduce((sum, other, k) => (
          i === k ? sum : sum + cells(option).filter((cell, at) => cell === cells(other)[at]).length), 0));
        const best = score.flatMap((value, i) => (value === Math.max(...score) ? [i] : []));
        if (best.includes(0)) hits += 1 / best.length;
      }
      assert.ok(hits / runs > 0.24 && hits / runs < 0.45, `Stufe ${level}: ${(hits / runs).toFixed(2)}`);
    }
  });

  t.test("Richtige Antwort verteilt sich gleichmäßig auf A, B und C, in Stufe 4 auf Ton 2 bis 5", () => {
    for (const level of LEVELS) {
      const counts = {};
      const runs = 1200;
      const list = Array.from(sb.getTabPhrasesForLevel(level));
      for (let i = 0; i < runs; i++) {
        const key = sb.buildTabEarExercise(level, list[i % list.length]).targetItem.key;
        counts[key] = (counts[key] || 0) + 1;
      }
      const keys = level === 4 ? ["2", "3", "4", "5"] : ["A", "B", "C"];
      assert.deepEqual(Object.keys(counts).sort(), keys);
      for (const key of keys) assert.ok(Math.abs(counts[key] / runs - 1 / keys.length) < 0.06, `Stufe ${level}: ${JSON.stringify(counts)}`);
    }
  });

  t.test("Stufe 4: genau eine Zahl im Tab ist falsch, nie die erste, und sie klingt anders", () => {
    const kinds = new Set();
    for (const phrase of phrases(2)) {
      for (const { beats, errors: [error] } of Array.from(sb.listTabMistakes(phrase))) {
        const wrong = Array.from(phrase.beats).flatMap((beat, i) => (placeOf(beat) === placeOf(beats[i]) ? [] : [i]));
        assert.deepEqual(wrong, Array.from(error.marks), phrase.id);
        assert.ok(wrong[0] > 0);
        assert.notEqual(midiOf(beats[wrong[0]]), midiOf(phrase.beats[wrong[0]]));
        kinds.add(error.kind);
      }
    }
    assert.deepEqual([...kinds].sort(), ["fret", "string"]);
  });

  t.test("Falsch: Zahl umrahmt, Hörpaar statt Startton und Phrase, Aufgabe bleibt. Richtig: zählt einmal, dann weiter", ctx => {
    for (const level of LEVELS) {
      const { state, timers, ex } = setup(ctx, level);
      assert.deepEqual([text("tonicRefLabel"), sb.document.getElementById("tonicRefBtn").title], ["Startton", "Ersten Ton anhören"]);
      const wrong = wrongKeyOf(ex);
      sb.handleAnswer(wrong, null);
      assert.equal(state.currentExercise, ex);
      assert.equal(ex.isSolved, false);
      assert.equal(text("tonicRefLabel"), level === 4 ? "Wie im Tab" : "Deine Wahl");
      assert.equal(text("stageSubtext"), "NOCH NICHT GANZ");
      const grid = sb.document.getElementById("degreeButtonsGrid").innerHTML;
      if (level === 4) assert.equal(text("stageMainText"), `Ton ${wrong} stimmt`);
      else assert.ok(grid.includes('class="tab-ring"'), `Stufe ${level}: kein Rahmen`);
      assert.ok(grid.includes("falsch"), "Zustand fehlt im Namen");
      sb.stopPlayback();
      assert.equal(text("stageSubtext"), "NOCH NICHT GANZ", "Stopp löscht die Erklärung");
      sb.handleAnswer(wrong, null); // dieselbe falsche Antwort zählt nicht noch einmal
      assert.equal(ex.wrongKeys.length, 1);
      sb.handleAnswer(ex.targetItem.key, null);
      assert.equal(ex.isSolved, true);
      assert.equal(text("stageSubtext"), "RICHTIG!");
      const solved = Array.from(state.profile.levelStats[`${mode}:${level}`]);
      sb.handleAnswer(ex.targetItem.key, null); // Doppeltipp
      assert.equal(state.currentExercise, ex);
      assert.deepEqual(Array.from(state.profile.levelStats[`${mode}:${level}`]), solved);
      timers.runAll({ maxMs: 5000 });
      assert.notEqual(state.currentExercise, ex);
      assert.equal(text("tonicRefLabel"), "Startton", "Hörpaar bleibt in der nächsten Aufgabe stehen");
    }
  });

  t.test("Erklärung nennt die Richtung richtig und verrät keine Zahl", ctx => {
    ctx.resetAppState();
    const seen = new Set();
    for (const level of [1, 2, 3]) {
      for (const phrase of phrases(level)) {
        for (const set of allSets(phrase).slice(0, 12)) {
          const ex = { level, beats: phrase.beats };
          set.slice(1).forEach(({ beats, errors }) => {
            const [main, desc] = sb.explainTabEarChoice(ex, { key: "B", beats, errors });
            seen.add(main.replace(/\d/g, "#"));
            assert.ok(!/Bund|Saite/.test(main + desc), desc);
            const only = errors.length === 1 && errors[0].marks.length === 1 && !errors[0].durations ? errors[0].marks[0] : null;
            if (only !== null) {
              assert.equal(main, `Vergleiche Ton ${only + 1}`);
              assert.ok(desc.startsWith(midiOf(phrase.beats[only]) > midiOf(beats[only]) ? "Er klingt höher" : "Er klingt tiefer"), desc);
            }
          });
        }
      }
    }
    assert.ok(seen.has("Achte auf den Rhythmus") && seen.has("Achte auf Rhythmus und Ton #") && seen.has("Vergleiche Ton # und #"));
  });

  t.test("Klang: Phrase, Startton und Hörpaar spielen die richtigen Töne, Stufe 3 zählt vier Schläge vor", { lex: ["playTab"] }, ctx => {
    const calls = [];
    for (const level of LEVELS) {
      const { state, ex } = setup(ctx, level);
      sb.playTab = (beats, options) => { calls.push({ sound: soundOf(beats), countIn: options.countIn || 0 }); return 1000; };
      const last = () => calls[calls.length - 1];
      const countIn = level === 3 ? 4 : 0;
      sb.playTabEarButton(ex, false);
      assert.deepEqual(last(), { sound: `${midiOf(ex.beats[0])}:12`, countIn: 0 });
      sb.playTabEarButton(ex, true);
      assert.deepEqual(last(), { sound: soundOf(ex.beats), countIn });
      const wrong = wrongKeyOf(ex);
      sb.handleAnswer(wrong, null);
      sb.playTabEarButton(ex, false);
      const picked = level === 4 ? ex.shownBeats : ex.options.find(option => option.key === wrong).beats;
      assert.deepEqual(last(), { sound: soundOf(picked), countIn });
      sb.playTabEarButton(ex, true);
      assert.deepEqual(last(), { sound: soundOf(ex.beats), countIn });
      state.settings.playCorrectAnswerAudio = true;
      const before = calls.length;
      sb.handleAnswer(ex.targetItem.key, null);
      assert.equal(calls.length, before + 1, "nach dem Treffer klingt die Phrase noch einmal");
      assert.deepEqual(last(), { sound: soundOf(ex.beats), countIn: 0 });
      // Nach der Lösung noch einmal hören: Die Aufgabe bleibt stehen, bis man weitergeht
      sb.playTabEarButton(ex, true);
      assert.equal(ex.advanceTimer, null);
    }
  });

  t.test("Überspringen löst erst auf, zählt nicht als gelöst und geht beim zweiten Tipp weiter", ctx => {
    const { state, timers, ex } = setup(ctx, 1);
    sb.skipTabEar();
    assert.equal(state.currentExercise, ex);
    assert.equal(text("stageMainText"), `Tab ${ex.targetItem.key}`);
    assert.equal(state.profile.levelStats[`${mode}:1`], undefined);
    sb.skipTabEar();
    assert.notEqual(state.currentExercise, ex);
    const second = state.currentExercise;
    timers.runAll({ maxMs: 5000 });
    assert.equal(state.currentExercise, second, "alter Zeitgeber geht ein zweites Mal weiter");
  });

  t.test("Ein Fehler bringt dieselbe Phrase bald wieder, direkt hintereinander kommt keine zweimal", ctx => {
    for (const level of LEVELS) {
      const { state, ex } = setup(ctx, level);
      sb.handleAnswer(wrongKeyOf(ex), null);
      sb.handleAnswer(ex.targetItem.key, null);
      let foundAt = 0;
      let last = ex.phraseId;
      for (let i = 1; i <= 8; i++) {
        sb.generateExercise();
        assert.notEqual(state.currentExercise.phraseId, last);
        last = state.currentExercise.phraseId;
        if (!foundAt && last === ex.phraseId) foundAt = i;
        sb.handleAnswer(state.currentExercise.targetItem.key, null);
      }
      assert.ok(foundAt >= 2 && foundAt <= 6, `Stufe ${level}: nach ${foundAt}`);
    }
  });

  t.test("Bild und Vorlesetext: jede Karte nennt ihre Saiten und Bünde, keine nennt die Lösung", ctx => {
    for (const level of LEVELS) {
      const { ex } = setup(ctx, level);
      const html = sb.document.getElementById("degreeButtonsGrid").innerHTML;
      assert.deepEqual(checkMarkup(html, `Stufe ${level}`), []);
      assert.ok(!/richtig|falsch|btn-correct/.test(html));
      if (level === 4) {
        const panel = sb.document.getElementById("barsGrid").innerHTML;
        assert.deepEqual(checkMarkup(panel, "Tab"), []);
        assert.equal((panel.match(/class="tab-beat-number"/g) || []).length, 10);
        assert.ok(!panel.includes("tab-ring"));
        assert.ok(panel.includes(sb.describeTab(ex.shownBeats, sb.getTabStringNames())));
      } else {
        const labels = [...html.matchAll(/aria-label="([^"]+)"/g)].map(([, label]) => label);
        assert.equal(new Set(labels.map(label => label.replace(/^Tab .: /, ""))).size, 3);
        assert.ok(labels.every((label, i) => label.startsWith(`Tab ${"ABC"[i]}: Saite `)), labels[0]);
        assert.equal(/Achtel/.test(html), level === 3);
      }
    }
  });

  t.test("Stufe 4 gelöst: Ein Häkchen an der berichtigten Zahl, nirgends sonst, und es ist nicht die Laufmarkierung", ctx => {
    const { ex } = setup(ctx, 4);
    const checks = () => (sb.document.getElementById("barsGrid").innerHTML.match(/class="tab-check"/g) || []).length;
    sb.handleAnswer(wrongKeyOf(ex), null);
    assert.equal(checks(), 0, "vor der Lösung verrät nichts die Stelle");
    sb.handleAnswer(ex.targetItem.key, null);
    assert.equal(checks(), 2, "je eines in der breiten und der flachen Fassung");
    const panel = sb.document.getElementById("barsGrid").innerHTML;
    assert.equal((panel.match(new RegExp(`is-ok" data-tab-beat="${ex.mistake.marks[0]}"><rect class="tab-beat-mark"[^>]+><path class="tab-check"`, "g")) || []).length, 2);
  });

  t.test("Eingebunden in Mixe, gemerkte Übungen und Hausaufgaben, aber nicht in Startseite, Tagesrunde, Prüfung und Entdecker-Modus", ctx => {
    const state = ctx.resetAppState();
    assert.equal(sb.isTabMode(mode), true);
    assert.equal(sb.isNotationMode(mode), false);
    assert.equal(sb.startsExerciseSilently(mode), false);
    assert.equal(sb.doesExerciseModeSupportBpm(mode), true);
    assert.ok(getLex("MIX_MODE_CATALOG")[mode]);
    const { entry } = sb.saveExerciseToProfile({ mode, level: 3 });
    const homework = sb.parseHomeworkHash(sb.encodeHomeworkHash(sb.buildHomeworkPayloadFromSavedExercise(entry)));
    assert.deepEqual([homework.mode, homework.level], [mode, 3]);
    sb.applyModeAndLevelFromConfig({ mode, level: 99 });
    assert.equal(state.settings.tabEarLevel, 1);
    const home = JSON.stringify([getLex("AUTO_QUICK_MIX_SEQUENCES"), getLex("AUTO_QUICK_MIX_STARTERS"), [...getLex("BEGINNER_EXERCISES")]]);
    assert.ok(!home.includes("tab-"));
    assert.equal(getLex("DAILY_ROUND_MODE_LEVELS")[mode], undefined);
    assert.ok(!JSON.stringify(getLex("EXAM_CATEGORY_LEVELS")).includes(mode));
    state.settings.explorerMode = true;
    assert.equal(sb.isModeAllowedInExplorerMix(mode), false);
  });

  t.test("Tabulatur-Seite: „Lesen“ und „Hören“ zeigen je vier Stufen, „Akkorde“ auch, „Zeichen“ drei, „Setzen“ fünf, „Diktat“ vier, offen ist die zuletzt gestartete Übung", { tier: "fast" }, ctx => {
    const state = ctx.resetAppState();
    const launches = html => [...html.matchAll(/data-launch-notation="([^"]+)" data-notation-lvl="(\d)"/g)].map(([, m, lvl]) => `${m}:${lvl}`);
    for (const [page, levels] of [["tab-ear", LEVELS], ["tab-read", LEVELS], ["tab-symbols", [1, 2, 3]], ["tab-chords", LEVELS], ["tab-place", [1, 2, 3, 4, 5]], ["tab-dictation", LEVELS]]) {
      state.settings.mode = page;
      const html = sb.renderTablaturePageHtml();
      assert.deepEqual(launches(html), levels.map(level => `${page}:${level}`));
      assert.ok(html.includes(`data-tablature-page="${page}" aria-pressed="true"`));
      assert.equal((html.match(/data-tablature-page="[^"]+" aria-pressed="false"/g) || []).length, 5);
    }
  });
};
