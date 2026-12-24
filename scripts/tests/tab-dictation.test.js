// Tab-Diktat: Ausschnitt und richtige Stellen, Eingabe, Texte ohne Verrat, Auswertung, Klang, Tab in der Bühne und Einbindung.
"use strict";

module.exports = t => {
  const { assert, sb, getLex } = t;
  const mode = "tab-dictation";
  const LEVELS = [1, 2, 3, 4];
  const INSTRUMENTS = ["guitar", "bass"];
  // Eigene Saitentöne, damit der Test nicht mit denselben Daten rechnet wie die App
  const STRINGS = { guitar: [40, 45, 50, 55, 59, 64], bass: [28, 33, 38, 43] };
  const midiOf = (instrument, { s, f }) => STRINGS[instrument][s] + f;
  const text = id => sb.document.getElementById(id).textContent;
  const stage = () => [text("stageMainText"), text("stageFunctionText")];
  const phrasesOf = (level, instrument) => Array.from(sb.getTabDictationPhrases(level, instrument));
  const targetsOf = ex => Array.from(ex.beats, beat => beat.notes[0]);
  const keyOf = ({ s, f }) => `${s}-${f}`;
  const tap = place => sb.handleAnswer(typeof place === "string" ? place : keyOf(place), null);
  const check = () => sb.handleAnswer("check", null);

  t.suite(mode);

  function setup(ctx, level = 2, { instrument = "guitar" } = {}) {
    const state = ctx.resetAppState();
    ctx.dom();
    sb.stopExerciseTutorial({ keepPlayback: true, refreshExercise: false });
    const timers = ctx.useFakeTimers();
    state.currentView = "exercise";
    sb.applyModeAndLevelFromConfig({ mode, level });
    state.settings.tabInstrument = instrument;
    state.currentExercise = null;
    // Nur die eigenen Teile zeichnen, der Rest der Übungsansicht braucht ein echtes DOM
    sb.renderUI = () => {
      const { currentExercise: ex } = state;
      sb.renderTabDictationAnswer({ ex, btnGrid: sb.document.getElementById("degreeButtonsGrid") });
      sb.resetCentralStage();
      sb.renderTabDictationExercise({ ex });
    };
    const played = [];
    sb.playTab = (beats, options = {}) => { played.push({ beats, options }); return 1000; };
    sb.generateExercise();
    return { state, timers, played, ex: state.currentExercise };
  }

  /** Bestimmte Phrase statt der gezogenen */
  function use(state, id, level = 2) {
    const ex = sb.buildTabDictationExercise(level, sb.getTabPhrase(id));
    state.currentExercise = ex;
    sb.renderUI();
    return ex;
  }

  /** Schreibt alle offenen Töne, change: { Platz: andere Stelle } */
  function write(ex, change = {}) {
    targetsOf(ex).forEach((place, i) => { if (!ex.places[i]) tap(change[i] || place); });
  }

  /** Eine Stelle im Ausschnitt, die anders klingt als gesucht */
  function wrongPlace(ex, i) {
    const wanted = midiOf(ex.instrument, targetsOf(ex)[i]);
    for (let s = 0; s < STRINGS[ex.instrument].length; s++) {
      for (let f = ex.from; f < ex.from + 5; f++) if (midiOf(ex.instrument, { s, f }) !== wanted) return { s, f };
    }
    return null;
  }

  t.test("Jede Phrase passt in die fünf sichtbaren Bünde, Stufe 4 nimmt Melodien und Riffs", { tier: "fast" }, ctx => {
    ctx.resetAppState();
    const used = new Set();
    for (const instrument of INSTRUMENTS) {
      for (const level of LEVELS) {
        const phrases = phrasesOf(level, instrument);
        assert.equal(phrases.length, level === 4 ? 24 : 12, `${instrument}, Stufe ${level}`);
        for (const phrase of phrases) {
          const ex = sb.buildTabDictationExercise(level, phrase);
          assert.ok(targetsOf(ex).every(({ f }) => f >= ex.from && f < ex.from + 5), phrase.id);
          assert.ok(ex.beats.length >= 3 && ex.beats.length <= 6, phrase.id);
          assert.equal(ex.hasRhythm, phrase.level === 3);
          assert.equal(ex.places.filter(Boolean).length, level === 4 ? 0 : 1, "gegeben ist nur der erste Ton");
          used.add(ex.from);
        }
      }
    }
    assert.deepEqual([...used].sort(), [0, 5]);
  });

  t.test("Richtig ist, was gleich klingt, nichts anderes, für jeden Ton jeder Phrase", ctx => {
    ctx.resetAppState();
    let twins = 0;
    for (const instrument of INSTRUMENTS) {
      for (const phrase of [1, 2, 3].flatMap(level => phrasesOf(level, instrument))) {
        const ex = sb.buildTabDictationExercise(1, phrase);
        targetsOf(ex).forEach((target, i) => {
          for (let s = 0; s < STRINGS[instrument].length; s++) {
            for (let f = ex.from; f < ex.from + 5; f++) {
              ex.places[i] = { s, f };
              const isSame = midiOf(instrument, { s, f }) === midiOf(instrument, target);
              assert.equal(sb.isTabDictationRight(ex, i), isSame, `${phrase.id}, Ton ${i + 1}: ${s}-${f}`);
              if (isSame && keyOf({ s, f }) !== keyOf(target)) twins += 1;
            }
          }
          ex.places[i] = target;
        });
      }
    }
    assert.ok(twins > 0, "mindestens ein Ton liegt an zwei Stellen");
  });

  t.test("Vor dem Prüfen verrät nichts die Lösung: weder Bühne noch Vorlesetext, Hinweis oder Griffbrett", ctx => {
    for (const instrument of INSTRUMENTS) {
      for (const level of LEVELS) {
        const { state } = setup(ctx, level, { instrument });
        for (const phrase of phrasesOf(level, instrument)) {
          const ex = use(state, phrase.id, level);
          const shown = JSON.stringify([
            stage(), sb.getTabDictationHint(ex), ex.targetItem.label,
            ex.places.map((_, i) => (i < ex.givenCount ? "" : sb.getTabDictationSlotLabel(ex, i)))
          ]);
          assert.ok(!/Saite|Bund/.test(shown), `${phrase.id}: ${shown}`);
          assert.match(text("targetBarBadge"), /^Stufe \d • (Leersaite bis Bund 4|Bund 5–9)$/, "nur der Ausschnitt");
          const { marks, hints } = sb.getTabDictationBoardView(ex);
          assert.deepEqual(Object.keys(marks), ex.givenCount ? [keyOf(targetsOf(ex)[0])] : []);
          assert.equal(hints.length, 0);
        }
      }
    }
    // Der Rhythmus steht nur bei Riffs im Vorlesetext
    const { state } = setup(ctx, 3);
    assert.match(sb.getTabDictationSlotLabel(use(state, "ear-3-08", 3), 1), /^Ton 2 von 6, noch leer, (Achtel|Viertel)$/);
    assert.equal(sb.getTabDictationSlotLabel(use(state, "ear-2-07"), 1), "Ton 2 von 5, noch leer");
    assert.equal(sb.getTabDictationSlotLabel(state.currentExercise, 0), "Ton 1 von 5, Saite 4 (D) Bund 3, vorgegeben");
  });

  t.test("Schreiben: jeder Tipp klingt und rückt weiter, geprüft wird erst, wenn alles steht", ctx => {
    const { state, played } = setup(ctx, 2);
    const ex = use(state, "ear-2-07");
    const targets = targetsOf(ex);
    assert.deepEqual(stage(), ["Schreibe die Phrase", "Der erste Ton steht schon da."]);
    assert.equal(ex.cursor, 1);
    for (let i = 1; i < targets.length; i++) {
      assert.equal(sb.canCheckTabDictation(ex), false);
      check();
      assert.equal(ex.checkedState, "", "unfertig wird nicht geprüft");
      tap(targets[i]);
      assert.equal(played.length, i, "jeder Tipp klingt");
      assert.equal(ex.shown, i);
      assert.deepEqual(Object.keys(sb.getTabDictationMarks(ex)), [keyOf(targets[i])], "auf dem Griffbrett liegt nur ein Ton");
      if (i < targets.length - 1) assert.deepEqual(stage(), [`Ton ${i + 2} von 5`, "Tippe, was du hörst."]);
    }
    assert.equal(ex.cursor, targets.length - 1, "ohne offenen Platz bleibt die Markierung stehen");
    assert.deepEqual(stage(), ["Alles gesetzt", "Hör noch einmal hin und prüfe dann."]);
    assert.equal(ex.isSolved, false);
    check();
    assert.equal(ex.isSolved, true);
    assert.deepEqual(stage(), ["Stimmt genau", "Fünf von fünf Tönen sitzen."]);
    assert.equal(state.profile.levelStats[`${mode}:2`][0], 1);
  });

  t.test("Fehler: Platz und Richtung stehen da, Richtiges bleibt fest, Prüfen geht erst nach einer Änderung", ctx => {
    const { state } = setup(ctx, 2);
    const ex = use(state, "ear-2-07");
    write(ex, { 3: { s: 4, f: 3 } });
    check();
    assert.deepEqual(stage(), ["Ton 4 ist zu hoch", "Die anderen vier stimmen."]);
    assert.deepEqual(Array.from(ex.checked), [0, 1, 2, 4]);
    assert.equal(ex.cursor, 3);
    assert.equal(sb.canCheckTabDictation(ex), false);
    assert.match(sb.getTabDictationSlotLabel(ex, 3), /falsch/);
    assert.match(sb.getTabDictationSlotLabel(ex, 1), /richtig/);
    assert.equal(sb.getTabDictationMarks(ex)["4-3"].kind, "err");
    sb.stopPlayback();
    assert.equal(stage()[0], "Ton 4 ist zu hoch", "ein Stopp löscht die Erklärung nicht");
    // Ein fester Platz klingt nur, die Markierung bleibt beim offenen
    sb.selectTabDictationPlace(ex, 1);
    assert.deepEqual([ex.cursor, ex.shown], [3, 1]);
    assert.equal(stage()[0], "Ton 4 ist zu hoch", "ein Blick auf andere Töne auch nicht");
    tap({ s: 3, f: 1 });
    assert.equal(stage()[0], "Alles gesetzt");
    assert.equal(sb.isTabDictationWrong(ex, 3), false, "geändert ist nicht mehr als falsch markiert");
    check();
    assert.deepEqual(stage(), ["Ton 4 ist zu tief", "Die anderen vier stimmen."]);
    tap(targetsOf(ex)[3]);
    check();
    assert.equal(ex.isSolved, true);
    const [solved, firstTries] = state.profile.levelStats[`${mode}:2`];
    assert.deepEqual([solved, firstTries], [1, 0], "gelöst, aber nicht auf Anhieb");
  });

  t.test("Mehrere Fehler: der erste wird erklärt, die übrigen werden gezählt, und keine Erklärung nennt eine Stelle", ctx => {
    const { state } = setup(ctx, 2);
    const ex = use(state, "ear-2-07");
    write(ex, { 1: { s: 3, f: 1 }, 3: { s: 4, f: 3 }, 4: { s: 0, f: 0 } });
    check();
    assert.deepEqual(stage(), ["Ton 2 ist zu tief", "Auch noch falsch: Ton 4, 5"]);
    tap(targetsOf(ex)[1]);
    assert.equal(ex.cursor, 3, "weiter geht es beim nächsten falschen Ton");
    for (const instrument of INSTRUMENTS) {
      for (const level of LEVELS) {
        const { state: other } = setup(ctx, level, { instrument });
        for (const phrase of phrasesOf(level, instrument)) {
          const task = use(other, phrase.id, level);
          const last = task.beats.length - 1;
          write(task, { [last]: wrongPlace(task, last) });
          check();
          assert.match(stage()[0], new RegExp(`^Ton ${last + 1} ist zu (hoch|tief)$`));
          assert.match(stage()[1], /^Die anderen (zwei|drei|vier|fünf) stimmen\.$/, phrase.id);
        }
      }
    }
  });

  t.test("Gleicher Ton auf einer anderen Saite zählt, danach zeigt ein Ring die zweite Stelle", ctx => {
    const { state } = setup(ctx, 2);
    const ex = use(state, "ear-2-04");
    const i = targetsOf(ex).findIndex(({ s, f }) => s === 4 && f === 0);
    assert.ok(i > 0);
    write(ex, { [i]: { s: 3, f: 4 } });
    check();
    assert.equal(ex.isSolved, true);
    assert.equal(stage()[1], "Die leere H-Saite klingt genauso.");
    assert.equal(sb.getTabDictationMarks(ex)["4-0"].kind, "more");
  });

  t.test("Löschen: erst der eigene Ton am markierten Platz, sonst der zuletzt gesetzte, nie ein fester", ctx => {
    const { state } = setup(ctx, 2);
    const ex = use(state, "ear-2-07");
    const targets = targetsOf(ex);
    assert.equal(sb.getTabDictationDeleteIndex(ex), -1, "der vorgegebene Ton bleibt");
    tap(targets[1]);
    tap(targets[2]);
    sb.deleteTabDictationNote(ex);
    assert.deepEqual([ex.places[2], ex.cursor], [null, 2]);
    tap(targets[2]);
    sb.selectTabDictationPlace(ex, 1);
    assert.equal(ex.cursor, 1);
    sb.deleteTabDictationNote(ex);
    assert.equal(ex.places[1], null);
    assert.ok(ex.places[2]);
    // Eine Lücke in der Mitte: Der nächste Tipp füllt sie, dann geht es hinten weiter
    tap(targets[1]);
    assert.equal(ex.cursor, 3);
    write(ex, { 3: { s: 4, f: 3 } });
    check();
    sb.deleteTabDictationNote(ex);
    assert.equal(ex.places[3], null);
    assert.equal(sb.getTabDictationDeleteIndex(ex), -1, "Bestätigtes lässt sich nicht löschen");
    sb.deleteTabDictationNote(ex);
    assert.equal(ex.places.filter(Boolean).length, 4);
  });

  t.test("Ohne Startton: alle Plätze leer, auch der erste wird geprüft, Riffs zeigen den Rhythmus", ctx => {
    const { state } = setup(ctx, 4);
    const ex = use(state, "ear-2-07", 4);
    assert.deepEqual(stage(), ["Suche den ersten Ton", "Diesmal steht er nicht da."]);
    assert.deepEqual([ex.cursor, ex.shown], [0, null]);
    write(ex, { 0: { s: 0, f: 0 } });
    check();
    assert.equal(stage()[0], "Ton 1 ist zu tief");
    const riff = use(state, "ear-3-08", 4);
    tap(targetsOf(riff)[0]);
    assert.deepEqual(stage(), ["Ton 2 von 6", "Der Rhythmus steht schon da."]);
  });

  t.test("Überspringen löst erst auf, zählt nicht als gelöst, der zweite Tipp geht weiter", ctx => {
    for (const level of LEVELS) {
      const { state, ex } = setup(ctx, level);
      sb.skipTabDictation();
      assert.equal(state.currentExercise, ex);
      assert.equal(text("stageSubtext"), "ÜBERSPRUNGEN • DAS WAR:");
      assert.deepEqual(Array.from(ex.places, keyOf), targetsOf(ex).map(keyOf));
      assert.equal(state.profile.levelStats[`${mode}:${level}`]?.[0] || 0, 0);
      sb.skipTabDictation();
      assert.notEqual(state.currentExercise, ex);
    }
  });

  t.test("Nach der Lösung geht es von selbst weiter, ein Tipp auf Tab oder Griffbrett hält an", ctx => {
    const { state, timers } = setup(ctx, 1);
    const solve = () => { write(state.currentExercise); check(); return state.currentExercise; };
    let ex = solve();
    assert.equal(ex.isSolved, true);
    timers.advance(1000);
    assert.equal(state.currentExercise, ex);
    timers.advance(6000);
    assert.notEqual(state.currentExercise, ex);
    for (const hold of [() => sb.selectTabDictationPlace(ex, 0), () => tap(targetsOf(ex)[0])]) {
      ex = solve();
      hold();
      timers.advance(15000);
      assert.equal(state.currentExercise, ex);
      check();
      assert.notEqual(state.currentExercise, ex, "„Weiter“ geht trotzdem");
    }
  });

  t.test("Klang: beginnt mit der Phrase, Griffbrett und Saiten zeigen sie erst nach der Lösung", ctx => {
    assert.equal(sb.startsExerciseSilently(mode), false);
    const { state, played } = setup(ctx, 3);
    const ex = use(state, "ear-3-08", 3);
    const plucked = [];
    sb.pluckTabInput = place => plucked.push(keyOf(place));
    const run = () => { plucked.length = 0; played.at(-1).beats.forEach((_, i) => played.at(-1).options.onBeat(i)); played.at(-1).options.onBeat(-1); return plucked.length; };
    sb.playTabDictationExercise({ ex });
    assert.deepEqual(played.at(-1).beats, ex.beats);
    assert.equal(played.at(-1).options.countIn, 4, "ein Riff wird vorgezählt");
    assert.equal(run(), 0, "die gesuchte Phrase bewegt keine Saite");
    assert.equal(ex.playing, null);
    write(ex);
    check();
    assert.equal(played.at(-1).options.countIn, 0, "die Auflösung ohne Vorzähler");
    assert.equal(run(), ex.beats.length);
    // Melodien ohne Vorzähler
    const melody = use(state, "ear-2-07");
    sb.playTabDictationExercise({ ex: melody });
    assert.equal(played.at(-1).options.countIn, 0);
  });

  t.test("„Mein Tab“ spielt nur Geschriebenes im Takt der Phrase, Lücken sind Pausen", ctx => {
    const { state, played } = setup(ctx, 4);
    const ex = use(state, "ear-3-08", 4);
    sb.playTabDictationOwn(ex);
    assert.equal(played.length, 0, "leer klingt nichts");
    const targets = targetsOf(ex);
    tap(targets[0]);
    sb.selectTabDictationPlace(ex, 2);
    tap(wrongPlace(ex, 2));
    sb.playTabDictationOwn(ex);
    const { beats, options } = played.at(-1);
    assert.equal(beats.length, 3, "hinter dem letzten Ton ist Schluss");
    assert.deepEqual(Array.from(beats, ({ notes }) => notes.length), [1, 0, 1]);
    assert.deepEqual(Array.from(beats, ({ dur }) => dur), Array.from(ex.beats, ({ dur }) => dur).slice(0, 3));
    assert.equal(options.countIn, 0);
    // Der Klangplan verträgt leere Schläge
    const hits = Array.from(sb.planTabHits(beats, [0, 1, 2], 3, getLex("TAB_INSTRUMENTS").guitar, false));
    assert.deepEqual(hits.map(({ beat, atSec }) => [beat, atSec]), [[0, 0], [2, 2]]);
  });

  t.test("Loop wiederholt die Phrase, nie „Mein Tab“, und endet mit der Lösung", ctx => {
    const { state, timers, played } = setup(ctx, 2);
    const ex = use(state, "ear-2-07");
    const count = (run, ms = 5200) => { sb.stopPlayback({ preserveStage: true }); played.length = 0; run(); timers.advance(ms); return played.length; };
    const keepPromptLooping = () => state.settings.loop;
    assert.equal(count(() => sb.playTabDictationExercise({ ex, keepPromptLooping })), 1, "ohne Loop einmal");
    assert.equal(state.isPlaying, false);
    state.settings.loop = true;
    assert.ok(count(() => sb.playTabDictationExercise({ ex, keepPromptLooping })) >= 3);
    assert.equal(count(() => sb.playTabDictationOwn(ex)), 1);
    ex.isSolved = true;
    assert.equal(count(() => sb.playTabDictationExercise({ ex, keepPromptLooping })), 1);
    state.settings.loop = false;
  });

  t.test("Ein Fehler kommt bald wieder, nichts zweimal hintereinander, Gitarre und Bass getrennt", ctx => {
    for (const instrument of INSTRUMENTS) {
      for (const level of LEVELS) {
        const { state, ex } = setup(ctx, level, { instrument });
        assert.equal(ex.reviewScope, instrument === "bass" ? `${mode}:bass` : mode);
        const last = ex.beats.length - 1;
        write(ex, { [last]: wrongPlace(ex, last) });
        check();
        tap(targetsOf(ex)[last]);
        check();
        assert.equal(ex.isSolved, true);
        let foundAt = 0;
        let lastKey = ex.reviewKey;
        for (let i = 1; i <= 40; i++) {
          sb.generateExercise();
          const next = state.currentExercise;
          assert.notEqual(next.reviewKey, lastKey);
          assert.equal(next.instrument, instrument);
          lastKey = next.reviewKey;
          if (!foundAt && lastKey === ex.reviewKey) foundAt = i;
          write(next);
          check();
          assert.equal(next.isSolved, true);
        }
        assert.ok(foundAt >= 2 && foundAt <= 6, `${instrument}, Stufe ${level}: nach ${foundAt}`);
      }
    }
  });

  t.test("Tab in der Bühne: passt in jede Höhe, die Zahlen liegen mittig über ihren Knöpfen", { tier: "fast" }, ctx => {
    const { state } = setup(ctx, 3);
    const digits = svg => [...svg.matchAll(/class="tab-digit" x="([\d.]+)"/g)].map(([, x]) => Number(x));
    for (const [id, level] of [["ear-1-01", 1], ["ear-2-07", 2], ["ear-3-08", 3], ["bass-2-02", 2]]) {
      const ex = use(state, id, level);
      ex.places = targetsOf(ex);
      for (const [width, height] of [[313, 60], [252, 76], [248, 112], [343, 136]]) {
        const picture = { innerHTML: "" };
        const sheet = { style: {} };
        const el = { clientWidth: width, clientHeight: height, querySelector: sel => (sel === ".tab-dict-sheet" ? sheet : picture) };
        const { getElementById } = sb.document;
        sb.document.getElementById = name => (name === "stageTabSheet" ? el : getElementById.call(sb.document, name));
        try { sb.drawTabDictationPicture(ex); } finally { sb.document.getElementById = getElementById; }
        const [, , , w, h] = picture.innerHTML.match(/viewBox="([\d.]+) ([\d.]+) ([\d.]+) ([\d.]+)"/) || [];
        const [boxW, boxH] = w && h === undefined ? [] : picture.innerHTML.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).slice(1).map(Number);
        assert.ok(boxH <= height + 0.5, `${id} ${width}×${height}: ${boxH}`);
        assert.equal(boxW, Math.min(width, 330));
        const slot = (boxW - 15) / ex.beats.length;
        const xs = digits(picture.innerHTML);
        assert.equal(xs.length, ex.beats.length);
        xs.forEach((x, i) => assert.ok(Math.abs(x - (15 + slot * (i + 0.5))) < 1, `${id}: Zahl ${i + 1} bei ${x}`));
      }
    }
  });

  t.test("Eingebunden in Mixe, Links und gemerkte Übungen, aber nicht in Startseite, Tagesrunde, Prüfung und Entdecker-Modus", ctx => {
    const state = ctx.resetAppState();
    assert.equal(sb.isTabMode(mode), true);
    assert.equal(sb.doesExerciseModeSupportBpm(mode), true);
    assert.equal(sb.isListenOnlyUnavailable({ type: mode }), true);
    assert.ok(getLex("MIX_MODE_CATALOG")[mode]);
    assert.ok(LEVELS.every(level => sb.hasTabInstrumentChoice(mode, level)));
    sb.applyModeAndLevelFromConfig({ mode, level: 99 });
    assert.equal(state.settings.tabDictationLevel, 1);
    for (const level of LEVELS) {
      const { entry } = sb.saveExerciseToProfile({ mode, level, tabInstrument: "bass" });
      const homework = sb.parseHomeworkHash(sb.encodeHomeworkHash(sb.buildHomeworkPayloadFromSavedExercise(entry)));
      assert.deepEqual([homework.mode, homework.level, homework.tabInstrument], [mode, level, "bass"]);
    }
    assert.equal(getLex("DAILY_ROUND_MODE_LEVELS")[mode], undefined);
    assert.ok(!JSON.stringify(getLex("EXAM_CATEGORY_LEVELS")).includes(mode));
    assert.ok(!JSON.stringify([getLex("AUTO_QUICK_MIX_STARTERS"), getLex("AUTO_QUICK_MIX_SEQUENCES")]).includes(mode));
    state.settings.explorerMode = true;
    assert.equal(sb.isModeAllowedInExplorerMix(mode), false);
  });

  t.test("Einführung: die markierten Felder schreiben das Beispiel jeder Stufe, ohne dass etwas zählt", ctx => {
    for (const instrument of INSTRUMENTS) {
      for (const level of LEVELS) {
        const { state } = setup(ctx, level, { instrument });
        const recipe = sb.getTutorialRecipe(mode);
        const ex = recipe.buildCuratedExample({ level, instrument });
        assert.ok(ex.isTutorialDemo);
        assert.equal(ex.instrument, instrument);
        for (let i = ex.givenCount; i < ex.beats.length; i++) {
          const [hint, ...rest] = Array.from(sb.getTabDictationBoardView(ex).hints);
          assert.equal(rest.length, 0, "immer nur ein Feld");
          sb.writeTabDictationNote(ex, sb.parseTabInputKey(hint));
        }
        assert.equal(sb.getTabDictationBoardView(ex).hints.length, 0);
        assert.ok(ex.places.every((_, i) => sb.isTabDictationRight(ex, i)));
        assert.deepEqual(Object.keys(state.profile.levelStats), []);
        assert.equal(recipe.lens.contrastOptions().length, 2);
        assert.equal(/Kopfhörer/.test(recipe.lens.ideaMascotNote()), instrument === "bass");
      }
    }
    // Beispiel „Schritt oder Sprung“: Saite 2 und 3 heißen auf beiden Instrumenten D und G
    for (const strings of [STRINGS.guitar, STRINGS.bass]) assert.deepEqual([strings[2] % 12, strings[3] % 12], [2, 7]);
    assert.ok(sb.getLocalizedCategoryHelpGuide("tablature-dictation").sections.includes("Stufe 4"));
  });
};
