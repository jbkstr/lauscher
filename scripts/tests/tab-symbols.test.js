// Spielzeichen: Katalog, Antworten ohne zweite Lösung, Texte ohne Verrat, Auswertung, Hinweis, Klang, Stufe „Nach Gehör“,
// Wiederholung und Einbindung.
"use strict";

const { checkMarkup } = require("./lib/svg");

module.exports = t => {
  const { assert, sb, getLex } = t;
  const mode = "tab-symbols";
  const catalog = () => getLex("TAB_SYMBOL_CATALOG");
  const keysOf = level => Array.from(sb.getTabSymbolKeys(level));

  t.suite(mode);

  function setup(ctx, level = 1) {
    const state = ctx.resetAppState();
    ctx.dom();
    sb.stopExerciseTutorial({ keepPlayback: true, refreshExercise: false });
    const timers = ctx.useFakeTimers();
    state.currentView = "exercise";
    sb.applyModeAndLevelFromConfig({ mode, level });
    state.settings.autoNextAfterCorrect = false;
    state.currentExercise = null;
    // Nur die eigenen Teile zeichnen, der Rest der Übungsansicht braucht ein echtes DOM
    sb.renderUI = () => {
      const { currentExercise: ex } = state;
      sb.renderTabSymbolsAnswer({ ex, btnGrid: sb.document.getElementById("degreeButtonsGrid") });
      sb.resetCentralStage();
      sb.renderTabSymbolsExercise({ ex });
    };
    sb.generateExercise();
    return { state, timers, ex: state.currentExercise };
  }

  const text = id => sb.document.getElementById(id).textContent;
  const html = id => sb.document.getElementById(id).innerHTML;
  const wrongKeyOf = ex => ex.choices.find(key => key !== ex.targetItem.key && !ex.wrongKeys.includes(key));

  t.test("Katalog: acht Zeichen in Stufe 1, elf in Stufe 2, Bedeutungen und Namen eindeutig", { tier: "fast" }, ctx => {
    ctx.resetAppState();
    assert.deepEqual([keysOf(1).length, keysOf(2).length], [8, 11]);
    const all = Object.values(catalog());
    for (const field of ["name", "meaning"]) assert.equal(new Set(all.map(symbol => symbol[field]())).size, 19, field);
    for (const pair of [...getLex("TAB_SYMBOL_CONFLICTS"), ...getLex("TAB_SYMBOL_GROUPS")]) {
      assert.ok(pair.every(key => catalog()[key]), `unbekanntes Zeichen in ${pair}`);
    }
  });

  t.test("Kein Bild enthält nebenbei ein anderes Zeichen des Katalogs", { tier: "fast" }, () => {
    for (const [key, { beats }] of Object.entries(catalog())) {
      const notes = beats.flatMap(beat => beat.notes);
      assert.equal(notes.some(({ f }) => f === 0), key === "open", `${key}: 0`);
      assert.equal(notes.some(({ f }) => f === "x"), key === "muted", `${key}: x`);
      assert.equal(beats.some(beat => beat.notes.length > 1), key === "stacked", `${key}: Zahlen übereinander`);
      assert.equal(notes.some(({ f }) => String(f).startsWith("(")), ["bracket", "trill"].includes(key), `${key}: Klammern`);
    }
  });

  t.test("Vier verschiedene Antworten, nie zwei vertretbare, Verwechselbares zuerst", { tier: "fast" }, () => {
    const never = [["bend", "bendHalf"], ["bend", "bendFull"], ["bend", "release"], ["release", "bendFull"], ["bracket", "letRing"],
      ["bracket", "harmonic"], ["bracket", "trill"], ["up", "vibrato"], ["trill", "hammer"], ["trill", "pull"]];
    for (const level of [1, 2]) {
      for (const target of keysOf(level)) {
        const places = [0, 0, 0, 0];
        for (let i = 0; i < 200; i++) {
          const choices = Array.from(sb.pickTabSymbolChoices(target, level));
          const label = `${target}: ${choices}`;
          assert.equal(new Set(choices).size, 4, label);
          assert.ok(choices.includes(target), label);
          assert.ok(choices.every(key => catalog()[key].level <= level), label);
          assert.ok(!never.some(pair => pair.every(key => choices.includes(key))), label);
          // Gleiche Schreibweise im Internet-Tab wäre nicht zu unterscheiden
          assert.equal(new Set(choices.map(key => catalog()[key].web.join())).size, 4, label);
          const isRelated = key => key !== target && getLex("TAB_SYMBOL_GROUPS").some(group => group.includes(target) && group.includes(key));
          if (target !== "bracket") assert.ok(choices.some(isRelated), label);
          places[choices.indexOf(target)]++;
        }
        assert.ok(places.every(n => n > 20), `${target}: Platz ${places}`);
      }
    }
  });

  t.test("Bild, Beschriftung und Vorlesetext nennen vor der Antwort weder Namen noch Lösung", ctx => {
    const visible = markup => markup.replace(/<[^>]+>/g, " ") + [...markup.matchAll(/(?:aria-label|title)="([^"]*)"/g)].map(([, label]) => label).join(" ");
    for (const level of [1, 2]) {
      const { state } = setup(ctx, level);
      for (const key of keysOf(level)) {
        for (const asksSign of [false, true]) {
          state.currentExercise = sb.buildTabSymbolsExercise(level, key, asksSign);
          sb.renderUI();
          const panel = html("barsGrid");
          const cards = html("degreeButtonsGrid");
          assert.deepEqual([...checkMarkup(panel, "Tab"), ...checkMarkup(cards, "Karten")], [], key);
          assert.ok(!/btn-correct|btn-wrong|is-status/.test(cards), key);
          const { meaning, name, web } = catalog()[key];
          // „Zahl in Klammern“, „Zahlen übereinander“ und „let ring“ beschreiben sich selbst, sonst ist der Name tabu
          const seen = visible(asksSign ? cards : panel).toLowerCase();
          assert.ok(!seen.includes(meaning().toLowerCase()), `${key}: Bedeutung steht beim Zeichen`);
          if (!["letRing"].includes(key)) assert.ok(!seen.includes(name().toLowerCase()), `${key}: Name steht beim Zeichen`);
          const stage = [text("stageSubtext"), text("stageMainText"), text("stageFunctionText")].join(" ");
          assert.ok(![name(), meaning()].some(word => stage.includes(word)), `${key}: Bühne verrät die Lösung`);
          if (!asksSign) assert.ok(panel.replace(/<\/?span>/g, "").includes(sb.escapeHtml(web.join("\n"))), `${key}: Internet-Form fehlt`);
          const labels = [...cards.matchAll(/<button[^>]*aria-label="([^"]+)"/g)].map(([, label]) => label);
          assert.equal(new Set(labels).size, 4, `${key}: gleiche Vorlesetexte`);
        }
      }
    }
  });

  t.test("Hinweis hilft, ohne Namen oder Bedeutung zu nennen, und zählt nicht als Fehler", ctx => {
    for (const level of [1, 2]) {
      const { state } = setup(ctx, level);
      for (const key of keysOf(level)) {
        const ex = state.currentExercise = sb.buildTabSymbolsExercise(level, key, false);
        sb.playSequence();
        const hint = text("stageMainText");
        assert.ok(hint.length > 20, key);
        assert.ok(!hint.includes(catalog()[key].name()) && !hint.includes(catalog()[key].meaning()), `${key}: ${hint}`);
        assert.equal(state.currentExercise, ex);
        assert.deepEqual([ex.isSolved, ex.wrongKeys.length, Boolean(ex.reviewMissed)], [false, 0, false]);
      }
    }
  });

  t.test("Falsch: nennt das gewählte Zeichen und lässt weiter raten. Richtig: nennt den Namen, zählt einmal, dann weiter", ctx => {
    for (const asksSign of [false, true]) {
      const { state } = setup(ctx, 1);
      const ex = state.currentExercise = sb.buildTabSymbolsExercise(1, "hammer", asksSign);
      sb.renderUI();
      const wrong = wrongKeyOf(ex);
      sb.handleAnswer(wrong, null);
      assert.ok(text("stageMainText").includes(catalog()[wrong].name()));
      assert.ok(html("degreeButtonsGrid").includes(`btn-wrong`) && !html("degreeButtonsGrid").includes("btn-correct"));
      sb.handleAnswer(wrong, null);
      assert.equal(ex.wrongKeys.length, 1, "dieselbe falsche Antwort zählt nicht doppelt");
      // Ein Stopp im Hintergrund löscht die Erklärung nicht
      sb.stopPlayback();
      assert.ok(text("stageMainText").includes(catalog()[wrong].name()));
      sb.handleAnswer("hammer", null);
      assert.equal(text("stageMainText"), "Hammer-on");
      assert.ok(text("stageFunctionText").includes("5h7"));
      assert.ok(html("degreeButtonsGrid").includes("btn-correct"));
      assert.equal(state.profile.levelStats[`${mode}:1`][0], 1);
      sb.playSequence();
      assert.notEqual(state.currentExercise, ex, "„Nächste Frage“ geht weiter");
    }
  });

  t.test("Automatisch weiter nur mit der Einstellung, Überspringen löst erst auf und zählt nicht", ctx => {
    const { state, timers, ex } = setup(ctx, 2);
    sb.handleAnswer(ex.targetItem.key, null);
    timers.runAll({ maxMs: 10000 });
    assert.equal(state.currentExercise, ex);
    state.settings.autoNextAfterCorrect = true;
    sb.generateExercise();
    const second = state.currentExercise;
    sb.handleAnswer(second.targetItem.key, null);
    timers.advance(1500);
    assert.equal(state.currentExercise, second);
    timers.advance(6000);
    const third = state.currentExercise;
    assert.notEqual(third, second);
    const solved = state.profile.levelStats[`${mode}:2`][0];
    sb.skipTabSymbols();
    assert.equal(state.currentExercise, third);
    assert.equal(text("stageMainText"), third.targetItem.short);
    assert.equal(state.profile.levelStats[`${mode}:2`][0], solved);
    sb.skipTabSymbols();
    assert.notEqual(state.currentExercise, third);
  });

  t.test("Ein verwechseltes Zeichen kommt bald wieder, keines zweimal hintereinander, beide Richtungen kommen vor", ctx => {
    const { state, ex } = setup(ctx, 2);
    sb.handleAnswer(wrongKeyOf(ex), null);
    sb.handleAnswer(ex.targetItem.key, null);
    const directions = new Set();
    let foundAt = 0;
    let last = ex.reviewKey;
    for (let i = 1; i <= 40; i++) {
      sb.generateExercise();
      const next = state.currentExercise;
      assert.notEqual(next.reviewKey, last);
      last = next.reviewKey;
      directions.add(next.asksSign);
      if (!foundAt && last === ex.reviewKey) foundAt = i;
      sb.handleAnswer(next.targetItem.key, null);
    }
    assert.ok(foundAt >= 2 && foundAt <= 6, `nach ${foundAt}`);
    assert.equal(directions.size, 2);
  });

  // ---------- Klang nach der Antwort und Stufe 3 ----------

  /** Zeichnet auf, was playInstrumentSample spielt, mit hörbarem Hauptregler */
  function listen(state) {
    const engine = getLex("audioEngine");
    const calls = [];
    engine.playInstrumentSample = (sound, notes, dur, step, gain, env) => calls.push({ sound, notes: [...notes], env });
    sb.prepareAudioNonBlocking = () => {};
    sb.requestAnimationFrame = () => 0;
    state.profile.playCorrectAnswerAudio = true;
    state.settings.playCorrectAnswerAudio = true;
    state.master.muted = false;
    state.master.volume = 0.8;
    return calls;
  }

  t.test("Stufe 1 und 2: bis zur richtigen Antwort still, dann klingt das Zeichen einmal. Vier bleiben stumm", ctx => {
    const silent = ["bracket", "down", "tapping", "up"];
    assert.deepEqual(Object.keys(catalog()).filter(key => !getLex("TAB_SYMBOL_BPM")[key]).sort(), silent);
    for (const level of [1, 2]) {
      const { state, timers } = setup(ctx, level);
      const calls = listen(state);
      state.settings.autoNextAfterCorrect = true;
      for (const key of keysOf(level)) {
        for (const asksSign of [false, true]) {
          const ex = state.currentExercise = sb.buildTabSymbolsExercise(level, key, asksSign);
          sb.renderUI();
          sb.playSequence();
          sb.handleAnswer(wrongKeyOf(ex), null);
          timers.advance(1500);
          assert.equal(calls.length, 0, `${key}: klingt vor der Lösung`);
          sb.handleAnswer(key, null);
          timers.advance(1800);
          assert.equal(calls.length > 0, !silent.includes(key), key);
          assert.equal(state.currentExercise, ex, `${key}: geht zu früh weiter`);
          timers.advance(2500);
          assert.notEqual(state.currentExercise, ex, `${key}: geht nicht weiter`);
          sb.stopPlayback();
          calls.length = 0;
        }
      }
    }
  });

  t.test("Kein Klang mit ausgeschaltetem „Klang bei richtiger Antwort“, stumm oder beim Überspringen", ctx => {
    const { state, timers } = setup(ctx, 1);
    const calls = listen(state);
    const solve = answer => {
      state.currentExercise = sb.buildTabSymbolsExercise(1, "hammer", true);
      sb.renderUI();
      answer();
      timers.advance(1500);
      return calls.length;
    };
    assert.equal(solve(() => sb.skipTabSymbols()), 0, "übersprungen");
    state.master.muted = true;
    assert.equal(solve(() => sb.handleAnswer("hammer", null)), 0, "stumm");
    state.master.muted = false;
    sb.shouldPlayCorrectAnswerAudio = () => false;
    assert.equal(solve(() => sb.handleAnswer("hammer", null)), 0, "ausgeschaltet");
    sb.shouldPlayCorrectAnswerAudio = () => true;
    assert.equal(solve(() => sb.handleAnswer("hammer", null)), 1);
  });

  const earOptions = () => getLex("TAB_SYMBOL_EAR_OPTIONS");
  const earKeys = () => Object.keys(earOptions());

  t.test("Stufe 3: gleicher Anfang, gleiche Dauer, jede Antwort klingt und schreibt sich anders", { tier: "fast" }, ctx => {
    ctx.resetAppState();
    for (const key of earKeys()) {
      const down = earOptions()[key].group === "down";
      const count = down ? 3 : 4;
      for (const s of getLex("TAB_SYMBOL_EAR_STRINGS")) {
        for (const f of getLex(down ? "TAB_SYMBOL_EAR_DOWN_FRETS" : "TAB_SYMBOL_EAR_FRETS")) {
          const ex = sb.buildTabSymbolsEarExercise(key, { s, f });
          assert.equal(ex.choices.length, count);
          assert.ok(ex.choices.includes(key));
          const tabs = ex.choices.map(choice => earOptions()[choice].beats(ex.at));
          assert.ok(tabs.every(beats => beats[0].notes[0].s === s && beats[0].notes[0].f === f), "gleicher Anfang");
          assert.ok(tabs.flat().every(({ notes }) => notes[0].f <= 9), "nur einstellige Zahlen");
          for (const unique of [tabs.map(beats => JSON.stringify(beats)), ex.choices.map(choice => earOptions()[choice].web(f)), ex.choices.map(choice => sb.describeTabSymbolEarOption(ex, choice))]) {
            assert.equal(new Set(unique).size, count, unique.join(" | "));
          }
          const strings = getLex("TAB_INSTRUMENTS").guitar;
          const sounds = tabs.map(beats => {
            const starts = beats.map((_, i) => i * 0.65);
            const end = beats.reduce((sum, beat) => sum + (beat.dur || 12) / 12 * 0.65, 0);
            return JSON.stringify(sb.planTabHits(beats, starts, end + 0.5, strings, false));
          });
          assert.equal(new Set(sounds).size, count, `${key}: zwei Antworten klingen gleich`);
          // Gleich lang, sonst verriete die Dauer die Lösung
          assert.equal(new Set(tabs.map(beats => beats.reduce((sum, beat) => sum + (beat.dur || 12), 0))).size, 1, key);
        }
      }
    }
  });

  t.test("Abwärts: 18 Aufgaben, gleiche Zielbünde in Tab, Vorlesetext und Hörprobe", { tier: "fast" }, ctx => {
    ctx.resetAppState();
    assert.deepEqual(Array.from(getLex("TAB_SYMBOL_EAR_DOWN_FRETS")), [7, 8, 9]);
    assert.equal(getLex("TAB_SYMBOL_EAR_BPM").down, 92);
    const guitar = getLex("TAB_INSTRUMENTS").guitar;
    for (const s of [3, 4]) for (const f of [7, 8, 9]) {
      for (const [key, sign] of [["pluckDown", " "], ["pull", "p"], ["slideDown", "\\"]]) {
        const ex = sb.buildTabSymbolsEarExercise(key, { s, f });
        assert.deepEqual(Array.from(ex.choices), ["pluckDown", "pull", "slideDown"]);
        const beats = earOptions()[key].beats(ex.at);
        assert.deepEqual(Array.from(beats, b => [b.notes[0].s, b.notes[0].f]), [[s, f], [s, f - 2]]);
        assert.equal(beats[0].tech || " ", sign);
        const web = `${f}${sign}${f - 2}`;
        assert.equal(earOptions()[key].web(f), web);
        const description = sb.describeTabSymbolEarOption(ex, key);
        assert.ok(description.includes(web) && description.split(".")[0].includes(String(f - 2)), description);
        const hits = sb.planTabHits(beats, [0, 60 / 92], 120 / 92 + 0.5, guitar, false);
        if (key === "pluckDown") {
          assert.deepEqual(Array.from(hits, hit => hit.midis[0]), [guitar.strings[s] + f, guitar.strings[s] + f - 2]);
        } else {
          assert.equal(hits.length, 1);
          assert.deepEqual([...new Set(hits[0].env.pitch.map(point => point[1]))], key === "pull" ? [0, -2] : [0, -1, -2]);
        }
      }
    }
  });

  t.test("Stufe 3: Vor der Antwort nennt nichts Namen oder Klang der Lösung, keine Markierung läuft mit", ctx => {
    const { state, timers } = setup(ctx, 3);
    listen(state);
    const marked = [];
    sb.document.querySelectorAll = selector => {
      if (/tab-beat/.test(selector)) marked.push(selector);
      return [];
    };
    for (const key of earKeys()) {
      const ex = state.currentExercise = sb.buildTabSymbolsEarExercise(key, { s: 3, f: 7 });
      sb.renderUI();
      sb.playSequence();
      timers.advance(400);
      const cards = html("degreeButtonsGrid");
      assert.deepEqual(checkMarkup(cards, "Karten"), []);
      const { name, clue } = earOptions()[key];
      const seen = [cards, text("stageSubtext"), text("stageMainText"), text("stageFunctionText"), text("inputPromptText")].join(" ").replace(/data-choice="[^"]*"/g, "").toLowerCase();
      if (key !== "plain") assert.ok(!seen.includes(name().toLowerCase()), `${key}: Name`);
      assert.ok(!seen.includes(clue().toLowerCase()), `${key}: Klangbeschreibung`);
      assert.ok(!/btn-correct|btn-wrong|is-playing/.test(cards), key);
      assert.equal(html("barsGrid"), "", "kein Tab über den Karten");
      assert.deepEqual(marked, [], key);
      assert.equal(ex.isSolved, false);
      sb.stopPlayback();
    }
  });

  t.test("Stufe 3: Abspielen, Fehler mit Hörpaar, richtige Antwort klingt nach, dann beginnt die nächste Aufgabe mit Klang", ctx => {
    const { state, timers } = setup(ctx, 3);
    const calls = listen(state);
    const pitchOf = call => Math.max(0, ...Array.from(call.env.pitch || [[0, 0]], ([, v]) => v));
    const row = sb.document.getElementById("tonicRefRow");
    const isPair = () => row.classList.contains("is-hear-pair") && !row.classList.contains("hidden");
    state.settings.autoNextAfterCorrect = true;
    const ex = state.currentExercise = sb.buildTabSymbolsEarExercise("bendHalf", { s: 4, f: 7 });
    sb.renderUI();
    assert.equal(isPair(), false);
    sb.playTabSymbolsButton(ex, true);
    assert.equal(calls.length, 0, "ohne Fehler gibt es kein Hörpaar");
    sb.playSequence();
    timers.advance(100);
    assert.equal(state.isPlaying, true);
    assert.deepEqual([calls.length, calls[0].notes[0], pitchOf(calls[0])], [1, "F#4", 1]);
    timers.advance(5000);
    assert.deepEqual([state.isPlaying, state.currentExercise], [false, ex], "Hauptknopf spielt nur vor");

    sb.handleAnswer("bendFull", null);
    assert.ok(isPair());
    assert.ok(text("stageMainText").includes(catalog().bendFull.name()));
    assert.ok(![text("stageMainText"), text("stageFunctionText")].join().includes(catalog().bendHalf.name()), "Rückmeldung verrät die Lösung");
    calls.length = 0;
    sb.playTabSymbolsButton(ex, false);
    timers.advance(3000);
    sb.playTabSymbolsButton(ex, true);
    timers.advance(3000);
    assert.deepEqual(calls.map(pitchOf), [2, 1], "erst die eigene Wahl, dann das Gesuchte");

    calls.length = 0;
    sb.handleAnswer("bendHalf", null);
    assert.equal(text("stageMainText"), catalog().bendHalf.name());
    timers.advance(1700);
    assert.deepEqual([calls.length, state.currentExercise], [1, ex]);
    timers.advance(400);
    assert.notEqual(state.currentExercise, ex);
    timers.advance(300);
    assert.ok(calls.length > 1, "nächste Aufgabe spielt sich vor");
  });

  t.test("Abwärts: Hörpaar spielt den gewählten Slide und den gesuchten Pull-off auf derselben Saite", ctx => {
    const { state, timers } = setup(ctx, 3);
    const calls = listen(state);
    const ex = state.currentExercise = sb.buildTabSymbolsEarExercise("pull", { s: 3, f: 7 });
    sb.renderUI();
    sb.handleAnswer("slideDown", null);
    assert.equal(ex.lastWrongKey, "slideDown");
    assert.equal(text("stageFunctionText"), earOptions().slideDown.clue());
    assert.ok(!text("stageMainText").includes(earOptions().pull.name()));
    assert.ok(state.profile.reviewWeights["tab-symbols:ear"].pull);
    for (const second of [false, true]) {
      sb.playTabSymbolsButton(ex, second);
      timers.advance(3000);
    }
    assert.deepEqual(calls.map(call => call.notes[0]), ["D4", "D4"]);
    assert.deepEqual(calls.map(call => call.env.pitch.some(([, step]) => step === -1)), [true, false]);
    sb.handleAnswer("pull", null);
    assert.equal(ex.isSolved, true);
    assert.equal(text("stageMainText"), earOptions().pull.name());
  });

  t.test("Stufe 3: Fehler bleiben von Stufe 1 und 2 getrennt, alle elf Varianten kommen vor, keine zweimal hintereinander", ctx => {
    const { state } = setup(ctx, 3);
    const seen = new Set();
    let last = null;
    for (let i = 0; i < 120; i++) {
      sb.generateExercise();
      const ex = state.currentExercise;
      assert.equal(ex.reviewScope, "tab-symbols:ear");
      assert.ok((earOptions()[ex.reviewKey].group === "down" ? [7, 8, 9] : [5, 6, 7]).includes(ex.at.f));
      assert.notEqual(ex.reviewKey, last);
      last = ex.reviewKey;
      seen.add(last);
    }
    assert.deepEqual([...seen].sort(), earKeys().sort());
    sb.handleAnswer(wrongKeyOf(state.currentExercise), null);
    assert.deepEqual(Object.keys(state.profile.reviewWeights), ["tab-symbols:ear"]);
    assert.deepEqual(Object.keys(sb.sanitizeReviewWeights(state.profile.reviewWeights)), ["tab-symbols:ear"]);
    // Gelesen und gehört sind zweierlei
    assert.equal(sb.doesPracticeNodeCover(`${mode}:3`, `${mode}:1`), false);
    assert.equal(sb.doesPracticeNodeCover(`${mode}:3`, `${mode}:2`), false);
    assert.equal(sb.doesPracticeNodeCover(`${mode}:2`, `${mode}:1`), true);
  });

  t.test("Stufe 3 beginnt mit Klang und hat eine eigene Einführung, Stufe 1 und 2 bleiben still", ctx => {
    const { state } = setup(ctx, 1);
    for (const level of [1, 2, 3]) {
      sb.applyModeAndLevelFromConfig({ mode, level });
      sb.generateExercise();
      const group = sb.getTutorialGroupId(state.currentExercise);
      assert.equal(sb.startsExerciseSilently(mode), level !== 3);
      assert.equal(group, level === 3 ? "tab-symbols-ear" : mode);
      const recipe = sb.getTutorialRecipe(group);
      assert.equal(recipe.groupId, group);
      assert.equal(Boolean(recipe.lens.isSilent), level !== 3);
      assert.equal(recipe.buildCuratedExample(state.currentExercise).level, level);
    }
    // Tab-Zahlen laufen auch auf Arabisch und Urdu von links nach rechts
    const subs = Array.from(sb.getTutorialRecipe("tab-symbols-ear").lens.contrastOptions(), ({ sub }) => sub);
    assert.deepEqual(subs, ["\u20665 7\u2069", "\u20665h7\u2069"]);
    // Kein Tempo im Untertitel gemerkter Übungen, die Übung kennt keines
    assert.ok(!sb.formatMixSubtitle({ mode, level: 3, bpm: 90 }).includes("BPM"));
  });

  t.test("Eingebunden in Mixe, gemerkte Übungen und Hausaufgaben, aber nicht in Startseite, Tagesrunde, Prüfung und Entdecker-Modus", ctx => {
    const state = ctx.resetAppState();
    assert.equal(sb.isTabMode(mode), true);
    assert.equal(sb.isNotationMode(mode), false);
    assert.equal(sb.startsExerciseSilently(mode), true);
    assert.equal(sb.doesExerciseModeSupportBpm(mode), false);
    assert.equal(sb.isListenOnlyUnavailable({ type: mode }), true);
    assert.ok(getLex("MIX_MODE_CATALOG")[mode]);
    const { entry } = sb.saveExerciseToProfile({ mode, level: 2 });
    const homework = sb.parseHomeworkHash(sb.encodeHomeworkHash(sb.buildHomeworkPayloadFromSavedExercise(entry)));
    assert.deepEqual([homework.mode, homework.level], [mode, 2]);
    sb.applyModeAndLevelFromConfig({ mode, level: 99 });
    assert.equal(state.settings.tabSymbolsLevel, 1);
    assert.equal(getLex("DAILY_ROUND_MODE_LEVELS")[mode], undefined);
    assert.ok(!JSON.stringify(getLex("EXAM_CATEGORY_LEVELS")).includes(mode));
    state.settings.explorerMode = true;
    assert.equal(sb.isModeAllowedInExplorerMix(mode), false);
  });

  t.test("Alle Sprachen: Namen und Bedeutungen bleiben eindeutig, Internet-Form in Urdu und Arabisch links nach rechts isoliert", { tier: "fast" }, ctx => {
    const state = ctx.resetAppState();
    for (const lang of ["de", "en", "fr", "es", "it", "nl", "da", "no", "pl", "tr", "uk", "ur", "ar", "sv", "el", "fi", "pt", "ja", "cs", "ko", "hu"]) {
      state.settings.language = lang;
      state.profile.language = lang;
      const items = Object.values(catalog());
      for (const field of ["name", "meaning"]) assert.equal(new Set(items.map(item => item[field]())).size, items.length, `${lang}: ${field} doppelt`);
      assert.equal(sb.getTabSymbolWebText("palm"), ["ur", "ar"].includes(lang) ? "\u2066PM---\u2069" : "PM---", lang);
    }
  });

  t.test("Anleitung nennt alle 19 Zeichen samt Internet-Form", { tier: "fast" }, ctx => {
    ctx.resetAppState();
    const { sections } = sb.getLocalizedCategoryHelpGuide("tablature-symbols");
    const guide = String(sections).replace(/&#92;/g, "\\");
    for (const [key, { name, web }] of Object.entries(catalog())) {
      assert.ok(guide.includes(`<strong>${name()}`), `${key}: Name fehlt`);
      if (web.length === 1) for (const form of web[0].split(" ").filter(part => /\d|[xdu]$|---/.test(part))) assert.ok(guide.includes(sb.escapeHtml(form)), `${key}: ${form} fehlt`);
    }
  });
};
