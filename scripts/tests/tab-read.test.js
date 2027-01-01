// Tabs lesen: Griffstellen je Stufe, wandernde Reihe, Auswertung, Fehler-Wiederholung und Einbindung in die App.
"use strict";

const { checkMarkup } = require("./lib/svg");

module.exports = t => {
  const { assert, sb, getLex } = t;
  const mode = "tab-read";
  const LEVELS = [1, 2, 3, 4];
  // Unabhängig vom Code: Töne der Leersaiten von tief nach hoch und die Halbtonleiter
  const OPEN = ["E", "A", "D", "G", "B", "E"];
  const CHROMATIC = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  const noteOf = ({ s, f }) => CHROMATIC[(CHROMATIC.indexOf(OPEN[s]) + f) % 12];
  const idOf = place => `${place.s}-${place.f}`;
  const queueOf = ex => Array.from(ex.tabQueue, idOf);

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
    state.currentExercise = null;
    sb.generateExercise();
    return { state, timers };
  }

  function useQueue(state, level, places) {
    state.currentExercise = sb.buildTabReadExercise(level, sb.fillTabReadQueue(places, level));
    return state.currentExercise;
  }

  t.test("Stufen haben 6, 17, 30 und 30 Griffstellen, jede mit genau einer richtigen Antwort", { tier: "fast" }, ctx => {
    ctx.resetAppState();
    assert.deepEqual(LEVELS.map(lvl => sb.getTabReadPlaces(lvl).length), [6, 17, 30, 30]);
    for (const level of LEVELS) {
      const places = Array.from(sb.getTabReadPlaces(level));
      assert.equal(new Set(places.map(idOf)).size, places.length);
      for (const place of places) {
        const ex = sb.buildTabReadExercise(level, [place]);
        const answers = level === 1 ? ["0", "1", "2", "3", "4", "5"] : CHROMATIC.map((_, pc) => String(pc));
        const right = level === 1 ? String(place.s) : String(CHROMATIC.indexOf(noteOf(place)));
        assert.deepEqual(answers.filter(key => key === ex.targetItem.key), [right], `Stufe ${level}, ${idOf(place)}`);
        if (level === 2 || level === 4) assert.equal(noteOf(place).length, 1, `Stufe ${level}: ${noteOf(place)} ist kein Stammton`);
      }
    }
  });

  t.test("Die Reihe rückt um eine Zahl nach, bleibt sechs lang und fragt nie zweimal nacheinander dasselbe", { tier: "fast" }, ctx => {
    for (const level of LEVELS) {
      const { state } = setup(ctx, level);
      for (let i = 0; i < 60; i++) {
        const before = queueOf(state.currentExercise);
        assert.equal(before.length, 6);
        const keys = Array.from(state.currentExercise.tabQueue, place => sb.getTabReadReviewKey(place, level));
        assert.ok(keys.every((key, k) => key !== keys[k + 1]), keys.join(" "));
        sb.generateExercise();
        assert.deepEqual(queueOf(state.currentExercise).slice(0, 5), before.slice(1));
      }
      const last = state.currentExercise;
      sb.applyModeAndLevelFromConfig({ mode, level: level === 4 ? 1 : level + 1 });
      sb.generateExercise();
      const allowed = new Set(Array.from(sb.getTabReadPlaces(state.currentExercise.level), idOf));
      assert.notEqual(state.currentExercise.level, last.level);
      assert.ok(queueOf(state.currentExercise).every(id => allowed.has(id)), "Reihe der alten Stufe übernommen");
    }
  });

  t.test("Falsch: Zahl umrahmt, Erklärung auf der Bühne, Aufgabe bleibt. Richtig: zählt einmal und rückt ohne Klang nach", ctx => {
    const { state, timers } = setup(ctx, 2);
    const el = id => sb.document.getElementById(id);
    const ex = useQueue(state, 2, [{ s: 2, f: 2 }]);
    sb.renderUI();
    sb.handleAnswer("0", null);
    assert.equal(state.currentExercise, ex);
    assert.equal(ex.tabMark, "err");
    assert.equal(el("stageMainText").textContent, "C ist es nicht");
    assert.equal(el("stageFunctionText").textContent, "D-Saite leer ist D, 2 Bünde höher liegt E.");
    sb.handleAnswer("4", null);
    assert.equal(ex.tabMark, "ok");
    assert.equal(el("stageMainText").textContent, "E");
    assert.equal(el("stageFunctionText").textContent, "D-Saite, 2. Bund");
    const next = queueOf(ex)[1];
    const solved = Array.from(state.profile.levelStats["tab-read:2"]);
    sb.handleAnswer("4", null); // Doppeltipp
    assert.equal(state.currentExercise, ex);
    assert.deepEqual(Array.from(state.profile.levelStats["tab-read:2"]), solved);
    timers.runAll({ maxMs: 5000 });
    assert.notEqual(state.currentExercise, ex);
    assert.equal(queueOf(state.currentExercise)[0], next);
    assert.equal(Boolean(state.isPlaying), false);
  });

  t.test("Ein Fehler kommt an Platz 3 bis 5 der Reihe wieder, in Stufe 1 als Saite", ctx => {
    for (const [level, place, wrong, right] of [[1, { s: 3, f: 0 }, "2", "3"], [2, { s: 2, f: 2 }, "0", "4"]]) {
      const { state } = setup(ctx, level);
      const others = level === 1 ? [0, 1, 0, 1, 0].map(s => ({ s, f: 0 })) : [0, 1, 0, 1, 0].map(s => ({ s, f: 0 }));
      const ex = useQueue(state, level, [place, ...others]);
      sb.handleAnswer(wrong, null);
      sb.handleAnswer(right, null);
      let foundAt = -1;
      for (let i = 0; i < 12 && foundAt < 0; i++) {
        sb.generateExercise();
        foundAt = Array.from(state.currentExercise.tabQueue, p => sb.getTabReadReviewKey(p, level)).indexOf(ex.reviewKey);
      }
      assert.ok(foundAt >= 2 && foundAt <= 5, `Stufe ${level}: Platz ${foundAt + 1}`);
    }
  });

  t.test("Überspringen löst erst auf, zählt nicht als gelöst und rückt dann nach", ctx => {
    const { state, timers } = setup(ctx, 2);
    const ex = useQueue(state, 2, [{ s: 5, f: 3 }]);
    sb.renderUI();
    sb.skipTabRead();
    assert.equal(state.currentExercise, ex);
    assert.equal(sb.document.getElementById("stageMainText").textContent, "G");
    assert.equal(state.profile.levelStats["tab-read:2"], undefined);
    sb.skipTabRead();
    assert.notEqual(state.currentExercise, ex);
    const second = state.currentExercise;
    timers.runAll({ maxMs: 5000 });
    assert.equal(state.currentExercise, second, "alter Zeitgeber rückt ein zweites Mal weiter");
  });

  t.test("Bild, Vorlesetext und Hinweise verraten die Lösung nicht", { tier: "fast" }, ctx => {
    ctx.resetAppState();
    for (const level of LEVELS) {
      for (const place of Array.from(sb.getTabReadPlaces(level))) {
        const ex = sb.buildTabReadExercise(level, sb.fillTabReadQueue([place], level));
        const spoken = sb.describeTabReadPlace(ex);
        if (level === 1) {
          assert.equal(spoken, `Linie ${6 - place.s} von oben, Zahl ${place.f}`);
          assert.ok(!/Saite/.test(spoken));
          // Leere Saite: Der Ton, der klingt, heißt wie die gesuchte Saite
          assert.equal(sb.getTabReadNoteName(place), sb.getTabReadStringName(place.s).toUpperCase());
        } else {
          assert.ok(!sb.getTabReadHint(ex).includes(` ${ex.targetItem.short}.`), sb.getTabReadHint(ex));
        }
        assert.ok(sb.explainTabReadPlace(ex).length > 10);
      }
    }
    const markedLines = () => [...new Set(Array.from(sb.document.getElementById("barsGrid").innerHTML.matchAll(/<line class="is-marked"[^>]* y1="([\d.]+)"/g), m => m[1]))];
    const first = setup(ctx, 1).state.currentExercise;
    sb.renderTabReadPanel(first);
    assert.equal(markedLines().length, 2, "je Fassung genau eine Linie markiert");
    const { state } = setup(ctx, 4);
    sb.renderTabReadPanel(state.currentExercise);
    assert.equal(markedLines().length, 0, "ab Stufe 2 ist der Ton gefragt, keine Linie");
    const panel = sb.document.getElementById("barsGrid").innerHTML;
    assert.deepEqual(checkMarkup(panel, "Reihe"), []);
    assert.equal((panel.match(/class="tab-digit"/g) || []).length, 6 + 4);
    assert.ok(state.currentExercise.isTabKeyboard);
  });

  t.test("Hinweise zählen in Bünden, beginnen bei der leeren Saite und führen genau zum gesuchten Ton", { tier: "fast" }, ctx => {
    ctx.resetAppState();
    const NAMES = { guitar: ["E", "A", "D", "G", "H", "e"], bass: ["E", "A", "D", "G"] };
    const pcOf = name => CHROMATIC.findIndex((_, pc) => sb.getTabReadPcName(pc) === name);
    for (const [instrument, names] of Object.entries(NAMES)) {
      let counted = 0;
      for (const level of [2, 3, 4]) {
        for (const place of Array.from(sb.getTabReadPlaces(level, instrument))) {
          const ex = sb.buildTabReadExercise(level, sb.fillTabReadQueue([place], level, instrument), instrument);
          const [hint, text] = [sb.getTabReadHint(ex), sb.explainTabReadPlace(ex)];
          const [open, target] = [CHROMATIC.indexOf(OPEN[place.s]), CHROMATIC.indexOf(noteOf(place))];
          assert.ok(!/Halbt/.test(hint + text), hint + text);
          if (level < 4 && place.f > 0) {
            assert.equal(hint, `Zähle ab ${names[place.s].toUpperCase()} für jeden Bund eine Taste, auch die schwarzen.`);
            assert.notEqual(open, target, "der Hinweis nennt den gesuchten Ton");
          }
          const steps = /^(?:.-Saite leer ist|Im (\d+)\. Bund liegt) (.+), (\d) (Bund|Bünde) (höher|tiefer)(?: liegt)? (.+)\.$/.exec(text);
          if (!steps) {
            assert.ok([0, 5, 12].includes(place.f), text);
            continue;
          }
          const [, fret = "0", start, n, unit, direction, note] = steps;
          assert.equal(unit, n === "1" ? "Bund" : "Bünde");
          assert.equal(pcOf(start), (open + Number(fret)) % 12, text);
          assert.equal(pcOf(note), target, text);
          assert.equal((pcOf(start) + (direction === "höher" ? 1 : -1) * Number(n) + 12) % 12, target, text);
          counted++;
        }
      }
      assert.ok(counted > 25, `${instrument}: nur ${counted} Zählwege`);
    }
  });

  t.test("Urdu und Arabisch: Doppelnamen wie „F♯ / G♭“ sind links nach rechts isoliert", { tier: "fast" }, ctx => {
    const state = ctx.resetAppState();
    state.profile.notation = "intl";
    for (const lang of ["ur", "ar", "fr"]) {
      state.settings.language = lang;
      state.profile.language = lang;
      const name = sb.getTabReadPcName(6);
      assert.equal(sb.getAppLanguage(), lang);
      assert.equal(/^\u2066.*\u2069$/.test(name), lang !== "fr", `${lang}: ${JSON.stringify(name)}`);
    }
  });

  t.test("Eingebunden in Mixe, gemerkte Übungen und Hausaufgaben, aber nicht in Startseite, Tagesrunde, Prüfung und Entdecker-Modus", ctx => {
    const state = ctx.resetAppState();
    assert.equal(sb.isTabMode(mode), true);
    assert.equal(sb.isNotationMode(mode), false);
    assert.ok(getLex("MIX_MODE_CATALOG")[mode]);
    assert.equal(sb.doesExerciseModeSupportBpm(mode), false);
    const { entry } = sb.saveExerciseToProfile({ mode, level: 3 });
    assert.equal(entry.mode, mode);
    assert.equal(entry.level, 3);
    const homework = sb.parseHomeworkHash(sb.encodeHomeworkHash(sb.buildHomeworkPayloadFromSavedExercise(entry)));
    assert.equal(homework.mode, mode);
    assert.equal(homework.level, 3);
    sb.applyModeAndLevelFromConfig({ mode, level: 99 });
    assert.equal(state.settings.tabReadLevel, 1);

    const home = JSON.stringify([getLex("AUTO_QUICK_MIX_SEQUENCES"), getLex("AUTO_QUICK_MIX_STARTERS"), [...getLex("BEGINNER_EXERCISES")]]);
    assert.ok(!home.includes("tab-"));
    assert.equal(getLex("DAILY_ROUND_MODE_LEVELS")[mode], undefined);
    assert.ok(!JSON.stringify(getLex("EXAM_CATEGORY_LEVELS")).includes(mode));
    state.settings.explorerMode = true;
    assert.equal(sb.isModeAllowedInExplorerMix(mode), false);
    assert.equal(sb.isTrainEarTargetAvailable("notation", mode), false);
    assert.equal(sb.filterExplorerCategoryItems("notation", [{ id: mode }]).length, 0);
  });
};
