// Griffe setzen: Töne und ihre Stellen, Regel für eigene Griffe, Texte ohne Verrat, Auswertung, Griffbrett-Baustein und Einbindung.
"use strict";

module.exports = t => {
  const { assert, sb, getLex } = t;
  const mode = "tab-place";
  const LEVELS = [1, 2, 3, 4, 5];
  const CHORD_LEVELS = [3, 4, 5];
  // Eigene Tonvorräte, damit der Test nicht mit denselben Daten rechnet wie die App
  const STRINGS = { guitar: [40, 45, 50, 55, 59, 64], bass: [28, 33, 38, 43] };
  const INTERVALS = { maj: [0, 4, 7], min: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], 5: [0, 7] };
  const windowsOf = level => Array.from(sb.getTabPlaceConfig(level).windows);
  const chordsOf = level => Array.from(sb.getTabPlaceConfig(level).chords);
  const gripsOf = (key, level) => Array.from(sb.listTabPlaceGrips(key, level), ({ frets, from }) => ({ frets: Array.from(frets), from }));
  const pcOf = (instrument, s, f) => (STRINGS[instrument][s] + f) % 12;
  const text = id => sb.document.getElementById(id).textContent;
  const html = id => sb.document.getElementById(id).innerHTML;
  const kindOf = (key, frets) => sb.checkTabPlaceGrip(key, frets).kind;

  t.suite(mode);

  function setup(ctx, level = 1, { instrument = "guitar" } = {}) {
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
      sb.renderTabPlaceAnswer({ ex, btnGrid: sb.document.getElementById("degreeButtonsGrid") });
      sb.resetCentralStage();
      sb.renderTabPlaceExercise({ ex });
    };
    const played = [];
    sb.playTab = (beats, options = {}) => { played.push({ beats, options }); return 1000; };
    sb.generateExercise();
    return { state, timers, played, ex: state.currentExercise };
  }

  /** Bestimmte Aufgabe statt der gezogenen */
  function use(state, ex) {
    state.currentExercise = ex;
    sb.renderUI();
    return ex;
  }

  const placeGrip = frets => frets.forEach((f, s) => { if (f >= 0) sb.handleAnswer(`${s}-${f}`, null); });
  const wrongSpotOf = ex => {
    for (let s = 0; s < STRINGS[ex.instrument].length; s++) {
      for (let f = ex.from; f < ex.from + 5; f++) if (String(pcOf(ex.instrument, s, f)) !== ex.targetItem.key) return `${s}-${f}`;
    }
    return null;
  };

  t.test("Töne: jede Stelle ist richtig und keine fehlt, für Gitarre und Bass in jedem Ausschnitt", { tier: "fast" }, ctx => {
    ctx.resetAppState();
    assert.deepEqual(Array.from(sb.getTabPlaceNoteKeys(1)), ["0", "2", "4", "5", "7", "9", "11"]);
    assert.equal(sb.getTabPlaceNoteKeys(2).length, 12);
    for (const level of [1, 2]) {
      for (const instrument of ["guitar", "bass"]) {
        for (const from of windowsOf(level)) {
          for (const key of sb.getTabPlaceNoteKeys(level)) {
            const spots = Array.from(sb.getTabPlaceSpots(Number(key), from, instrument), ({ s, f }) => `${s}-${f}`);
            const expected = STRINGS[instrument].flatMap((_, s) => [0, 1, 2, 3, 4].map(i => [s, from + i]))
              .filter(([s, f]) => String(pcOf(instrument, s, f)) === key).map(([s, f]) => `${s}-${f}`);
            assert.deepEqual(spots, expected);
            assert.ok(spots.length >= 1, `${instrument}, Ton ${key} ab Bund ${from} hat keine Stelle`);
          }
        }
      }
    }
    assert.deepEqual(windowsOf(2), [0, 5, 8]);
  });

  t.test("Akkorde wie in „Akkorde im Tab“, jeder übliche Griff passt in fünf Bünde und besteht die eigene Regel", { tier: "fast" }, ctx => {
    ctx.resetAppState();
    assert.deepEqual(chordsOf(3), Array.from(sb.getTabChordKeys(1)));
    assert.deepEqual(chordsOf(4), Array.from(sb.getTabChordKeys(2)));
    assert.deepEqual(chordsOf(5), Array.from(sb.getTabChordKeys(4)));
    for (const level of CHORD_LEVELS) {
      const used = new Set();
      for (const key of chordsOf(level)) {
        const grips = gripsOf(key, level);
        assert.ok(grips.length, `Stufe ${level}: ${key} ist in keinem Ausschnitt zu sehen`);
        for (const { frets, from } of grips) {
          used.add(from);
          assert.ok(frets.every(f => f < 0 || (f >= from && f < from + 5)));
          assert.equal(kindOf(key, frets), "ok", `${key}: ${frets}`);
        }
      }
      assert.deepEqual([...used].sort((a, b) => a - b), windowsOf(level));
    }
  });

  t.test("Regel für eigene Griffe: gegen eine zweite Rechnung über alle Kombinationen auf vier benachbarten Saiten", ctx => {
    ctx.resetAppState();
    let accepted = 0;
    for (const key of [...chordsOf(3), ...chordsOf(4)]) {
      const [root, quality] = key.split(":");
      const tones = INTERVALS[quality].map(i => (Number(root) + i) % 12);
      const check = frets => {
        const played = frets.map((f, s) => (f < 0 ? null : pcOf("guitar", s, f))).filter(pc => pc !== null);
        const { kind } = sb.checkTabPlaceGrip(key, frets);
        const needed = tones.filter((_, i) => !(tones.length === 4 && i === 2));
        const expected = played.some(pc => !tones.includes(pc)) ? "foreign"
          : needed.some(pc => !played.includes(pc)) ? "missing"
            : played[0] !== Number(root) ? "bass" : null;
        if (expected) assert.equal(kind, expected, `${key}: ${frets}`);
        else assert.ok(kind === "ok" || kind === "fingers", `${key}: ${frets} ${kind}`);
        if (kind === "ok") accepted += 1;
      };
      // Vier benachbarte Saiten, jede stumm oder in einem der fünf Bünde
      for (let low = 0; low <= 2; low++) {
        for (let code = 0; code < 6 ** 4; code++) {
          const frets = [-1, -1, -1, -1, -1, -1];
          for (let i = 0, rest = code; i < 4; i++, rest = Math.floor(rest / 6)) frets[low + i] = (rest % 6) - 1;
          if (frets.some(f => f >= 0)) check(frets);
        }
      }
    }
    assert.equal(accepted, 73);
  });

  t.test("Regel für eigene Griffe: Beispiele", { tier: "fast" }, ctx => {
    ctx.resetAppState();
    const x = -1;
    assert.equal(kindOf("0:maj", [x, 3, 2, 0, 1, 0]), "ok");
    assert.equal(kindOf("0:maj", [x, 3, 2, 0, x, x]), "ok", "drei Saiten genügen");
    assert.equal(kindOf("0:maj", [x, 3, x, x, x, x]), "missing");
    assert.equal(kindOf("0:maj", [0, 3, 2, 0, 1, 0]), "bass");
    assert.equal(kindOf("0:7", [x, 3, 2, 3, 1, 0]), "ok", "C7 ohne Quinte ist der übliche Griff");
    assert.equal(kindOf("0:maj", [x, 3, 2, 3, 1, 0]), "foreign");
    assert.deepEqual(Array.from(sb.checkTabPlaceGrip("0:maj", [x, 3, 2, 3, 1, 0]).strings), [3]);
    assert.deepEqual(Array.from(sb.checkTabPlaceGrip("0:7", [x, 3, 2, 0, 1, 0]).intervals), [10]);
    assert.equal(kindOf("9:5", [5, 7, x, x, x, x]), "ok", "Powerchord auf zwei Saiten");
    assert.equal(kindOf("9:5", [5, 7, 7, 6, 5, 5]), "foreign");
    // Töne stimmen, aber fünf einzelne Finger nötig
    const hard = [];
    for (let code = 0; code < 5 ** 5; code++) {
      const frets = [x];
      for (let i = 0, rest = code; i < 5; i++, rest = Math.floor(rest / 5)) frets.push(rest % 5);
      if (kindOf("0:maj", frets) === "fingers") hard.push(frets);
    }
    for (const frets of hard) assert.ok(frets.filter(f => f > 0).length > 3, String(frets));
  });

  t.test("Vor dem Prüfen verrät nichts die Lösung: keine Tonnamen auf Feldern, im Vorlesetext oder im Hinweis", ctx => {
    for (const instrument of ["guitar", "bass"]) {
      for (const level of instrument === "bass" ? [1, 2] : LEVELS) {
        const { state, ex } = setup(ctx, level, { instrument });
        assert.equal(ex.instrument, instrument);
        const board = html("degreeButtonsGrid");
        assert.equal((board.match(/data-tab-cell=/g) || []).length, STRINGS[instrument].length * 5);
        assert.equal((board.match(/data-tab-cell="[^"]+" tabindex="0"/g) || []).length, 1, "ein Tab-Stopp");
        assert.ok(!/tab-input-dot|aria-pressed="true"|is-hint/.test(board));
        // Vorlesetexte nennen nur Saite und Bund und sind für jede Aufgabe der Stufe gleich
        const labels = [...board.matchAll(/data-tab-cell="(\d)-(\d+)"[\s\S]*?aria-label="([^"]+)"/g)];
        for (const [, s, f, label] of labels) {
          const n = STRINGS[instrument].length - Number(s);
          assert.match(label, f === "0" ? new RegExp(`^Saite ${n} \\([A-Ha-h]\\), Bund 0, leer$`) : new RegExp(`^Saite ${n} \\([A-Ha-h]\\), ${f}\\. Bund$`));
        }
        assert.ok(!sb.getTabPlaceHint(ex).split(/[ .]/).includes(ex.targetItem.short));
        const recipe = sb.getTutorialRecipe(sb.getTutorialGroupId(ex));
        assert.ok(!/\d|Saite \(|Bund/.test(recipe.scaffold.anchorText(ex)));
        assert.equal(state.exerciseSolved, false);
      }
    }
    // Ein gesetzter Akkordton zeigt nur seinen Bund
    const { ex } = setup(ctx, 3);
    sb.handleAnswer(`${1}-${3}`, null);
    assert.ok(html("degreeButtonsGrid"));
    assert.deepEqual(JSON.parse(JSON.stringify(sb.getTabPlaceMarks(ex)))["1-3"].kind, "set");
    assert.equal(sb.buildTabInputDot({ s: 1, f: 3 }, sb.getTabPlaceMarks(ex)["1-3"]), '<span class="tab-input-dot is-set">3</span>');
    assert.equal(sb.getTabInputCellLabel({ s: 1, f: 3 }, "guitar", sb.getTabPlaceMarks(ex)["1-3"]), "Saite 5 (A), 3. Bund");
    assert.equal(sb.describeTabPlaceBoard(ex), "Griffbrett, Leersaite bis Bund 4. Gesetzt: Saite 5 (A) Bund 3");
  });

  t.test("Ein Ton: falsch zählt sofort und nennt den getippten Ton, eine richtige Stelle genügt, dann geht es weiter", ctx => {
    const { state, timers, played } = setup(ctx, 1);
    const ex = use(state, sb.buildTabPlaceExercise(1, "7"));
    assert.equal(text("stageMainText"), "Setze ein G");
    sb.handleAnswer("3-2", null);
    assert.equal(played.length, 1, "jeder Tipp klingt");
    assert.equal(text("stageMainText"), "Das ist A");
    sb.handleAnswer("3-2", null);
    assert.equal(ex.wrongSpots.length, 1, "dieselbe Stelle zählt nicht doppelt");
    const explained = text("stageMainText");
    sb.stopPlayback();
    assert.equal(text("stageMainText"), explained, "ein Stopp löscht die Erklärung nicht");
    assert.deepEqual(Object.keys(sb.getTabPlaceMarks(ex)), ["3-2"], "die gesuchte Stelle bleibt offen");
    sb.handleAnswer("0-3", null);
    assert.equal(ex.isSolved, true);
    assert.equal(text("stageMainText"), "G");
    const kinds = Object.fromEntries(Object.entries(sb.getTabPlaceMarks(ex)).map(([key, mark]) => [key, mark.kind]));
    assert.deepEqual(kinds, { "0-3": "ok", "3-0": "more", "5-3": "more", "3-2": "err" });
    assert.equal(state.profile.levelStats[`${mode}:1`][0], 1);
    timers.advance(1200);
    assert.equal(state.currentExercise, ex);
    timers.advance(6000);
    assert.notEqual(state.currentExercise, ex);
    // Ohne „Automatisch weiter“ bleibt die Aufgabe stehen
    state.settings.autoNextAfterCorrect = false;
    const next = state.currentExercise;
    const { s, f } = next.spots[0];
    sb.handleAnswer(`${s}-${f}`, null);
    timers.advance(15000);
    assert.equal(state.currentExercise, next);
    sb.skipTabPlace();
    assert.notEqual(state.currentExercise, next);
  });

  t.test("Alle Stellen: die Zahl steht da, gelöst ist erst mit der letzten", ctx => {
    for (const instrument of ["guitar", "bass"]) {
      const { state } = setup(ctx, 2, { instrument });
      const ex = use(state, sb.buildTabPlaceExercise(2, "9", { instrument }));
      const spots = Array.from(ex.spots, ({ s, f }) => `${s}-${f}`);
      assert.equal(text("stageMainText"), "Setze alle A");
      spots.forEach((spot, i) => {
        assert.equal(text("stageFunctionText"), `Gefunden: ${i} von ${spots.length}`);
        assert.equal(ex.isSolved, false);
        sb.handleAnswer(spot, null);
      });
      assert.equal(ex.isSolved, true);
      assert.equal(ex.instrument, instrument);
      assert.ok(Object.values(sb.getTabPlaceMarks(ex)).every(mark => mark.kind === "ok"));
    }
  });

  t.test("Alle Stellen: gibt es nur eine, sagen Frage, Hinweis und Auflösung das auch", ctx => {
    const single = { guitar: 0, bass: 0 };
    for (const instrument of Object.keys(single)) {
      const { state } = setup(ctx, 2, { instrument });
      for (const from of windowsOf(2)) {
        for (let pc = 0; pc < 12; pc++) {
          const ex = use(state, sb.buildTabPlaceExercise(2, String(pc), { instrument, from }));
          if (ex.spots.length > 1) {
            assert.equal(text("stageMainText"), `Setze alle ${ex.targetItem.short}`);
            assert.equal(sb.getTabPlaceHint(ex), "Derselbe Ton liegt auf mehreren Saiten.");
            continue;
          }
          single[instrument]++;
          assert.equal(text("stageMainText"), `Setze ein ${ex.targetItem.short}`);
          assert.equal(text("stageFunctionText"), "In diesem Ausschnitt gibt es nur eine Stelle.");
          assert.equal(sb.getTabPlaceHint(ex), text("stageFunctionText"));
          assert.equal(sb.getTabPlaceSolvedText({ ...ex, isSkipped: true }), "Hier ist das die einzige Stelle.");
          sb.handleAnswer(`${ex.spots[0].s}-${ex.spots[0].f}`, null);
          assert.equal(ex.isSolved, true);
          assert.equal(text("stageFunctionText"), "Hier ist das die einzige Stelle.");
        }
      }
    }
    // Auf vier Saiten liegen in fünf Bünden 20 Felder, also für vier der zwölf Töne nur eins
    assert.deepEqual(single, { guitar: 0, bass: 12 });
  });

  t.test("Akkorde: setzen, verschieben, entfernen und leeren, gewertet wird erst mit „Prüfen“", ctx => {
    const { state, played } = setup(ctx, 3);
    const ex = use(state, sb.buildTabPlaceExercise(3, "0:maj", { grip: [-1, 3, 2, 0, 1, 0] }));
    sb.handleAnswer("check", null);
    assert.ok(!ex.hasMissed, "ein leerer Griff zählt nicht als Fehler");
    sb.handleAnswer("1-2", null);
    sb.handleAnswer("1-3", null);
    assert.deepEqual(Array.from(ex.frets), [-1, 3, -1, -1, -1, -1], "ein anderer Bund verschiebt");
    const before = played.length;
    const kindAt = key => sb.getTabPlaceMarks(ex)[key]?.kind;
    sb.handleAnswer("1-3", null);
    assert.deepEqual(Array.from(ex.frets), [-1, -1, -1, -1, -1, -1]);
    assert.equal(kindAt("1-3"), "mute", "der zweite Tipp macht ein X");
    sb.handleAnswer("check", null);
    assert.ok(!ex.hasMissed, "nur X zählt wie ein leerer Griff");
    sb.handleAnswer("1-3", null);
    assert.equal(kindAt("1-3"), undefined, "der dritte Tipp leert das Feld");
    assert.equal(played.length, before, "X und Entfernen klingen nicht");
    ["1-3", "1-3", "1-2"].forEach(key => sb.handleAnswer(key, null));
    assert.deepEqual([kindAt("1-3"), kindAt("1-2")], [undefined, "set"], "ein anderer Bund ersetzt das X");
    sb.handleAnswer("1-2", null);
    sb.clearTabPlaceStrings(ex, [1]);
    assert.equal(kindAt("1-2"), undefined, "Entf nimmt auch das X weg");
    placeGrip([-1, 3, 2, 3, 1, 0]);
    assert.equal(ex.hasMissed, false);
    sb.clearTabPlaceStrings(ex, [5]);
    assert.equal(ex.frets[5], -1);
    sb.clearTabPlaceStrings(ex);
    assert.ok(ex.frets.every(f => f < 0));
  });

  t.test("X heißt nicht gespielt: zählt wie eine unberührte Saite, bleibt von der leeren Saite unterscheidbar", ctx => {
    const { state } = setup(ctx, 3);
    const ex = use(state, sb.buildTabPlaceExercise(3, "0:maj", { grip: [-1, 3, 2, 0, 1, 0] }));
    placeGrip([0, 3, 2, 0, 1, -1]);
    const board = () => sb.buildTabInputHTML(sb.getTabPlaceBoardView(ex));
    const labelOf = key => board().match(new RegExp(`data-tab-cell="${key}"[\\s\\S]*?aria-label="([^"]+)"`))[1];
    assert.equal(labelOf("0-0"), "Saite 6 (E), Bund 0, leer");
    sb.handleAnswer("0-0", null);
    assert.equal(labelOf("0-0"), "Saite 6 (E), Bund 0, leer, X, nicht gespielt");
    assert.match(sb.describeTabPlaceBoard(ex), /Nicht gespielt: E$/);
    assert.equal((board().match(/tab-input-row[^"]* is-muted/g) || []).length, 1);
    // Auch auf die hohe e-Saite ein X: Der übliche Griff spielt sie, dort liegt nach der Lösung der Ring
    ["5-3", "5-3"].forEach(key => sb.handleAnswer(key, null));
    sb.handleAnswer("check", null);
    assert.equal(ex.isSolved, true);
    const kinds = Object.fromEntries(Object.entries(sb.getTabPlaceMarks(ex)).map(([key, mark]) => [key, mark.kind]));
    assert.deepEqual(kinds, { "0-0": "mute", "1-3": "ok", "2-2": "ok", "3-0": "ok", "4-1": "ok", "5-0": "more" });
  });

  t.test("Akkorde: Fehler markiert nur, was nicht passt, C7 statt C kommt später zum Vergleich, der eigene Griff klingt", ctx => {
    const { state, played } = setup(ctx, 3);
    const ex = use(state, sb.buildTabPlaceExercise(3, "0:maj", { grip: [-1, 3, 2, 0, 1, 0] }));
    sb.playTabPlaceTarget(ex);
    assert.equal(played.length, 0, "„Gesucht“ gibt es erst nach einem Fehler");
    placeGrip([-1, 3, 2, 3, 1, 0]);
    assert.equal(sb.findTabPlaceOtherChord(ex), "0:7");
    sb.handleAnswer("check", null);
    assert.equal(text("stageMainText"), "B gehört nicht zu C");
    assert.equal(text("stageFunctionText"), "Die anderen Töne passen.");
    const kinds = () => Object.fromEntries(Object.entries(sb.getTabPlaceMarks(ex)).map(([key, mark]) => [key, mark.kind]));
    assert.deepEqual(kinds(), { "1-3": "set", "2-2": "set", "3-3": "err", "4-1": "set", "5-0": "set" });
    sb.playTabPlaceTarget(ex);
    assert.deepEqual([...new Set(played.at(-1).beats.flatMap(beat => Array.from(beat.notes, ({ s, f }) => `${s}-${f}`)))], ["1-3", "2-2", "3-0", "4-1", "5-0"]);
    // Die Stelle ändern: Die Markierung verschwindet, die Frage steht wieder da
    sb.handleAnswer("3-0", null);
    assert.equal(kinds()["3-0"], "set");
    assert.equal(text("stageMainText"), "Setze den Akkord C");
    sb.handleAnswer("check", null);
    assert.equal(ex.isSolved, true);
    assert.equal(text("stageFunctionText"), "Dur: C – E – G");
    const strum = played.at(-1).beats.flatMap(beat => Array.from(beat.notes, ({ s, f }) => `${s}-${f}`));
    assert.deepEqual([...new Set(strum)], ["1-3", "2-2", "3-0", "4-1", "5-0"]);
  });

  t.test("Akkorde: jedes Problem hat eine eigene Erklärung, die keine Stelle nennt", ctx => {
    const cases = [
      ["0:maj", [0, 3, 2, 0, 1, 0], "Unten klingt E"],
      ["0:maj", [-1, 3, 2, -1, -1, -1], "Es fehlt noch: G"],
      ["0:7", [-1, 3, 2, 0, 1, 0], "Es fehlt noch: B"],
      ["0:maj", [-1, 2, 2, 2, 1, 0], "Das passt nicht zu C"]
    ];
    for (const [key, frets, title] of cases) {
      const { state } = setup(ctx, key.endsWith("7") ? 4 : 3);
      const ex = use(state, sb.buildTabPlaceExercise(key.endsWith("7") ? 4 : 3, key, { grip: [-1, 3, 2, 0, 1, 0] }));
      placeGrip(frets);
      sb.handleAnswer("check", null);
      assert.equal(text("stageMainText"), title);
      assert.ok(!/Bund|Saite/.test(text("stageFunctionText")), text("stageFunctionText"));
      assert.equal(ex.isSolved, false);
    }
    const { ex } = setup(ctx, 3);
    assert.equal(sb.explainTabPlaceGrip(ex, { kind: "fingers", strings: [] })[0], "Kaum zu greifen");
  });

  t.test("Teil des üblichen Griffs: Ringe zeigen die übrigen Saiten, bei einem anderen Griff nicht", ctx => {
    const { state } = setup(ctx, 3);
    const grip = [-1, 3, 2, 0, 1, 0];
    const solve = frets => {
      const ex = use(state, sb.buildTabPlaceExercise(3, "0:maj", { grip }));
      placeGrip(frets);
      sb.handleAnswer("check", null);
      assert.equal(ex.isSolved, true, String(frets));
      return ex;
    };
    const part = solve([-1, 3, 2, 0, -1, -1]);
    assert.deepEqual(Array.from(sb.listTabPlaceExtraNotes(part), ({ s, f }) => `${s}-${f}`), ["4-1", "5-0"]);
    assert.ok(text("stageFunctionText").endsWith("Die Ringe passen auch dazu."));
    const other = solve([-1, 3, 2, 0, 1, 3]);
    assert.equal(sb.listTabPlaceExtraNotes(other).length, 0);
  });

  t.test("Überspringen löst erst auf, zählt nicht als gelöst, der zweite Tipp geht weiter", ctx => {
    for (const level of LEVELS) {
      const { state, ex } = setup(ctx, level);
      sb.skipTabPlace();
      assert.equal(state.currentExercise, ex);
      assert.equal(text("stageMainText"), ex.targetItem.short);
      assert.ok(Object.values(sb.getTabPlaceMarks(ex)).every(mark => mark.kind === "show"));
      assert.equal(state.profile.levelStats[`${mode}:${level}`]?.[0] || 0, 0);
      sb.skipTabPlace();
      assert.notEqual(state.currentExercise, ex);
    }
  });

  t.test("Klang: startet still, der Hauptknopf verrät nichts, „Gesucht“ lässt keine Saite schwingen", ctx => {
    assert.equal(sb.startsExerciseSilently(mode), true);
    for (const instrument of ["guitar", "bass"]) {
      const { played } = setup(ctx, 1, { instrument });
      // Immer dieselbe Oktave: zwölf Töne lückenlos, unabhängig vom Ausschnitt
      const midis = Array.from({ length: 12 }, (_, pc) => {
        const [{ notes: [{ s, f }] }] = sb.buildTabPlaceToneBeats({ instrument, targetItem: { key: String(pc) } });
        return STRINGS[instrument][s] + f;
      });
      assert.deepEqual(midis, Array.from({ length: 12 }, (_, pc) => (instrument === "bass" ? 36 : 48) + pc));
      assert.equal(played.length, 0);
    }
    const { state, played } = setup(ctx, 3);
    const ex = use(state, sb.buildTabPlaceExercise(3, "0:maj", { grip: [-1, 3, 2, 0, 1, 0] }));
    sb.playTabPlaceExercise({ ex });
    assert.equal(played.length, 0, "ohne eigenen Griff klingt nichts");
    assert.equal(text("stageFunctionText"), "Tippe zuerst auf Saiten und Bünde.");
    const plucked = [];
    const { pluckTabInput } = sb;
    sb.pluckTabInput = place => plucked.push(place);
    try {
      placeGrip([-1, 3, 2, 2, -1, -1]);
      plucked.length = 0;
      sb.playTabPlaceExercise({ ex });
      played.at(-1).beats.forEach((_, i) => played.at(-1).options.onBeat(i));
      assert.deepEqual([...new Set(plucked.map(({ s, f }) => `${s}-${f}`))], ["1-3", "2-2", "3-2"], "der eigene Griff schwingt mit");
      sb.handleAnswer("check", null);
      plucked.length = 0;
      sb.playTabPlaceTarget(ex);
      played.at(-1).beats.forEach((_, i) => played.at(-1).options.onBeat(i));
      assert.equal(plucked.length, 0);
    } finally {
      sb.pluckTabInput = pluckTabInput;
    }
  });

  t.test("Loop wiederholt den eigenen Griff oder den Ton, nie „Gesucht“, und endet mit der Lösung", ctx => {
    const { state } = setup(ctx, 3);
    const ex = use(state, sb.buildTabPlaceExercise(3, "0:maj", { grip: [-1, 3, 2, 0, 1, 0] }));
    const audioEngine = getLex("audioEngine");
    const { registerTimer } = audioEngine;
    const { playSequence } = sb;
    let restarts = 0;
    audioEngine.registerTimer = run => run();
    sb.playSequence = () => { restarts += 1; };
    try {
      const count = run => { restarts = 0; run(); return restarts; };
      placeGrip([-1, 3, 2, 2, -1, -1]);
      assert.equal(count(() => sb.playTabPlaceExercise({ ex })), 0, "ohne Loop einmal");
      assert.equal(state.isPlaying, false);
      state.settings.loop = true;
      assert.equal(count(() => sb.playTabPlaceExercise({ ex })), 1);
      assert.equal(state.isPlaying, true, "in der Pause bleibt „Stopp“ stehen");
      sb.handleAnswer("check", null);
      assert.equal(count(() => sb.playTabPlaceTarget(ex)), 0);
      ex.isSolved = true;
      assert.equal(count(() => sb.playTabPlaceExercise({ ex })), 0);
    } finally {
      state.settings.loop = false;
      audioEngine.registerTimer = registerTimer;
      sb.playSequence = playSequence;
    }
  });

  t.test("Ein Fehler kommt bald wieder, nichts zweimal hintereinander, die Fehlergedächtnisse sind getrennt", ctx => {
    for (const level of LEVELS) {
      const { state, ex } = setup(ctx, level);
      const solve = current => {
        if (current.isChord) { placeGrip(current.grip); sb.handleAnswer("check", null); }
        else current.spots.slice(0, level === 1 ? 1 : undefined).forEach(({ s, f }) => sb.handleAnswer(`${s}-${f}`, null));
        assert.equal(current.isSolved, true);
      };
      if (ex.isChord) { sb.handleAnswer(`${0}-${ex.from + 1}`, null); sb.handleAnswer("check", null); assert.ok(ex.hasMissed); sb.clearTabPlaceStrings(ex); }
      else sb.handleAnswer(wrongSpotOf(ex), null);
      solve(ex);
      let foundAt = 0;
      let last = ex.reviewKey;
      for (let i = 1; i <= 40; i++) {
        sb.generateExercise();
        const next = state.currentExercise;
        assert.notEqual(next.reviewKey, last);
        last = next.reviewKey;
        if (!foundAt && last === ex.reviewKey) foundAt = i;
        solve(next);
      }
      assert.ok(foundAt >= 2 && foundAt <= 6, `Stufe ${level}: nach ${foundAt}`);
    }
    const scopes = [[1, "guitar"], [1, "bass"], [3, "guitar"], [4, "guitar"], [5, "guitar"]].map(([level, instrument]) => sb.getTabPlaceReviewScope(level, instrument));
    assert.deepEqual(scopes, ["tab-place", "tab-place:bass", "tab-place:chord", "tab-place:chord", "tab-place:movable"]);
    assert.ok(scopes.every(scope => !scope.startsWith("tab-chords")));
  });

  t.test("Pfeile, Entf und Ziffern: Ziffern nur mit eingeschalteten Tastaturkürzeln, gehaltenes Enter setzt nicht im Wechsel", { tier: "fast" }, () => {
    const cells = {};
    const focused = [];
    const cellOf = key => (cells[key] ||= { dataset: { tabCell: key }, closest: () => cellOf(key), focus: () => focused.push(key) });
    const board = { dataset: { tabInputFrom: "0" }, querySelector: sel => { const [, key] = sel.match(/="(.+)"/); const [s, f] = key.split("-").map(Number); return s >= 0 && s < 6 && f >= 0 && f < 5 ? cellOf(key) : null; } };
    const taps = [];
    const cleared = [];
    const press = (key, extra = {}) => {
      let isPrevented = false;
      sb.handleTabInputKey({ key, target: cellOf("3-2"), preventDefault: () => { isPrevented = true; }, ...extra }, board, { onTap: ({ s, f }) => taps.push(`${s}-${f}`), onClear: s => cleared.push(s) });
      return isPrevented;
    };
    ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].forEach(key => assert.ok(press(key), key));
    assert.deepEqual(focused, ["3-1", "3-3", "4-2", "2-2", "3-0", "3-4"]);
    press("Delete");
    press("Backspace");
    assert.deepEqual(cleared, [3, 3]);
    assert.equal(press("Enter"), false, "Enter bleibt ein gewöhnlicher Knopfdruck");
    assert.equal(press("Enter", { repeat: true }), true);
    const wasEnabled = sb.areKeyShortcutsEnabled();
    try {
      sb.setKeyShortcutsEnabled(false);
      press("4");
      assert.deepEqual(taps, []);
      sb.setKeyShortcutsEnabled(true);
      press("4");
      press("7");
      press("4", { repeat: true });
      press("4", { metaKey: true });
      assert.deepEqual(taps, ["3-4"]);
    } finally {
      sb.setKeyShortcutsEnabled(wasEnabled);
    }
  });

  t.test("Namen folgen der Einstellung H oder B, Akkordtöne sind buchstabengenau", { tier: "fast" }, ctx => {
    const state = ctx.resetAppState();
    const c7 = sb.buildTabPlaceExercise(4, "0:7", { grip: [-1, 3, 2, 3, 1, 0] });
    assert.equal(sb.getTabPlaceToneName(c7, { s: 3, f: 3 }), "B");
    assert.equal(sb.getTabPlacePcShortName(11), "H");
    assert.equal(sb.getTabInputPlaceName({ s: 4, f: 2 }, "guitar"), "Saite 2 (H), 2. Bund");
    state.profile.notation = "intl";
    assert.equal(sb.getTabPlaceToneName(c7, { s: 3, f: 3 }), "B♭");
    assert.equal(sb.getTabPlacePcShortName(11), "B");
    assert.equal(sb.getTabInputPlaceName({ s: 4, f: 2 }, "guitar"), "Saite 2 (B), 2. Bund");
    for (const lang of ["ur", "ar"]) {
      state.settings.language = lang;
      assert.ok(sb.buildTabInputHTML({}).includes('class="tab-input" dir="ltr"'));
    }
  });

  t.test("Bass nur in den Tonstufen, auch in Links, Mixen und gemerkten Übungen", ctx => {
    const state = ctx.resetAppState();
    assert.deepEqual(LEVELS.map(level => sb.hasTabInstrumentChoice(mode, level)), [true, true, false, false, false]);
    assert.equal(sb.hasTabInstrumentChoice("tab-read", 4), true);
    assert.equal(sb.hasTabInstrumentChoice("tab-chords", 1), false);
    for (const [level, expected] of [[2, "bass"], [4, undefined]]) {
      const { entry } = sb.saveExerciseToProfile({ mode, level, tabInstrument: "bass" });
      assert.equal(entry.tabInstrument, expected);
      const homework = sb.parseHomeworkHash(sb.encodeHomeworkHash(sb.buildHomeworkPayloadFromSavedExercise(entry)));
      assert.deepEqual([homework.mode, homework.level, homework.tabInstrument], [mode, level, expected]);
    }
    for (const level of CHORD_LEVELS) assert.equal(setup(ctx, level, { instrument: "bass" }).ex.instrument, "guitar");
    state.settings.mode = mode;
    state.settings.tabInstrument = "bass";
    assert.ok(sb.renderTablaturePageHtml().includes("Die Stufen 3 bis 5 gibt es nur für Gitarre."));
    assert.deepEqual(LEVELS.filter(level => !sb.hasTabInstrumentChoice(mode, level)), [3, 4, 5], "Der Hinweis nennt die richtigen Stufen");
    state.settings.tabInstrument = "guitar";
    assert.ok(!sb.renderTablaturePageHtml().includes("nur für Gitarre"));
  });

  t.test("Eingebunden in Mixe, aber nicht in Startseite, Tagesrunde, Prüfung und Entdecker-Modus", ctx => {
    const state = ctx.resetAppState();
    assert.equal(sb.isTabMode(mode), true);
    assert.equal(sb.doesExerciseModeSupportBpm(mode), false);
    assert.equal(sb.isListenOnlyUnavailable({ type: mode }), true);
    assert.ok(getLex("MIX_MODE_CATALOG")[mode]);
    sb.applyModeAndLevelFromConfig({ mode, level: 99 });
    assert.equal(state.settings.tabPlaceLevel, 1);
    assert.equal(getLex("DAILY_ROUND_MODE_LEVELS")[mode], undefined);
    assert.ok(!JSON.stringify(getLex("EXAM_CATEGORY_LEVELS")).includes(mode));
    assert.ok(!JSON.stringify([getLex("AUTO_QUICK_MIX_STARTERS"), getLex("AUTO_QUICK_MIX_SEQUENCES")]).includes(mode));
    state.settings.explorerMode = true;
    assert.equal(sb.isModeAllowedInExplorerMix(mode), false);
  });

  t.test("Einführung: die markierten Felder lösen das Beispiel jeder Stufe, ohne dass etwas zählt", ctx => {
    for (const level of LEVELS) {
      const { state } = setup(ctx, level);
      const recipe = sb.getTutorialRecipe(level > 2 ? "tab-place-chords" : mode);
      const ex = recipe.buildCuratedExample({ level, instrument: "guitar" });
      assert.ok(ex.isTutorialDemo);
      const hints = Array.from(sb.getTabPlaceBoardView(ex).hints);
      assert.ok(hints.length >= 1);
      if (ex.isChord) {
        const frets = ex.grip.map(() => -1);
        hints.forEach(key => { const [s, f] = key.split("-").map(Number); frets[s] = f; });
        assert.equal(kindOf(ex.targetItem.key, frets), "ok", `Stufe ${level}`);
      } else {
        for (const key of hints) assert.equal(String(pcOf("guitar", ...key.split("-").map(Number))), ex.targetItem.key);
        // Auch wenn nur ein Feld leuchtet, zählen alle Stellen, sonst hieße es fälschlich „die einzige Stelle“
        assert.equal(ex.spots.length, sb.getTabPlaceSpots(Number(ex.targetItem.key), ex.from, "guitar").length);
      }
      assert.deepEqual(Object.keys(state.profile.levelStats), []);
      assert.equal(recipe.lens.contrastOptions().length, 2);
    }
    // Der Vergleich bei Akkorden zeigt den richtigen und den falschen Bass
    const { root, low } = getLex("TAB_PLACE_CHORD_DEMO");
    assert.equal(kindOf("0:maj", Array.from(root)), "ok");
    assert.equal(kindOf("0:maj", Array.from(low)), "bass");
    assert.ok(sb.getLocalizedCategoryHelpGuide("tablature-place").sections.includes("Stufe 5"));
  });
};
