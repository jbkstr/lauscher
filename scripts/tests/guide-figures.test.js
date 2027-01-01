// Anleitungen „So funktioniert’s“: Bild, Klang, Text und App sagen dasselbe
"use strict";

const { checkMarkup } = require("./lib/svg");

module.exports = t => {
  const { assert, sb, getLex } = t;
  const list = value => Array.from(value);
  const figures = () => getLex("KNOWLEDGE_FIGURES");
  const useLang = (ctx, lang) => {
    const state = ctx.resetAppState();
    state.settings.language = lang;
    state.profile.language = lang;
    state.profile.notation = lang === "de" ? "german" : "intl";
    return state;
  };
  const plain = html => html.replace(/<[^>]+>/g, "");
  const QUIZZES = ["guide-interval-quiz", "guide-cadence-quiz", "guide-tab-quiz", "guide-chord-quiz", "guide-solfege-quiz", "guide-mode-quiz"];

  t.suite("guide-figures");

  t.test("Jede Anleitung mit Grafiken hat Aufbau, Skript und vollständige Texte in jeder Sprache und für beide Instrumente", ctx => {
    const layouts = getLex("GUIDE_LAYOUTS");
    const modules = getLex("GUIDE_FIGURE_MODULES");
    assert.deepEqual(Object.keys(layouts).sort(), Object.keys(modules).sort());
    for (const module of Object.values(modules)) assert.ok(getLex("LAZY_MODULE_SPECS")[module], module);
    for (const lang of Object.keys(getLex("APP_LANGUAGES"))) {
      for (const instrument of ["guitar", "bass"]) {
        useLang(ctx, lang).settings.tabInstrument = instrument;
        for (const key of Object.keys(layouts)) {
          const at = `${lang} ${instrument} ${key}`;
          const html = sb.renderGuideBodyHTML(key);
          assert.deepEqual(checkMarkup(html, at), []);
          assert.ok(!/undefined|NaN|\{[^{}]+\}/.test(html), at);
          for (const block of list(layouts[key]())) if (block.figure) assert.ok(figures()[block.figure], `${at}: ${block.figure}`);
        }
      }
    }
  });

  t.test("Anleitungen haben entweder einen Aufbau mit Grafiken oder Abschnitte als Text", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const layouts = getLex("GUIDE_LAYOUTS");
    for (const key of Object.keys(sb.CATEGORY_HELP_GUIDES || getLex("CATEGORY_HELP_GUIDES"))) {
      assert.equal(Boolean(sb.getLocalizedCategoryHelpGuide(key).sections), !layouts[key], key);
    }
  });

  t.test("Probe-Aufgaben: genau eine Antwort stimmt, das Bild verrät sie erst danach", { tier: "fast" }, ctx => {
    for (const lang of ["de", "en"]) {
      useLang(ctx, lang);
      for (const id of QUIZZES) {
        const def = figures()[id];
        for (const { value: task } of list(def.controls(def.initial())[0].options)) {
          const at = `${lang} ${id} ${task}`;
          const open = { task, answer: null };
          const before = def.stage(open);
          const options = list(def.answers(open)[0].options);
          assert.ok(options.length >= 3, at);
          const results = options.map(({ value }) => {
            const figState = { task, answer: value };
            const picked = list(def.answers(figState)[0].options).find(option => option.value === value);
            assert.deepEqual(checkMarkup(def.stage(figState).html, at), []);
            const caption = plain(def.caption(figState));
            assert.ok(caption && !/undefined|NaN|\{[^{}]+\}/.test(caption), `${at} ${value}: ${caption}`);
            if (picked.cls === "is-wrong") assert.equal(def.stage(figState).html, before.html, `${at}: falsche Antwort verrät die Lösung`);
            return picked.cls;
          });
          assert.equal(results.filter(cls => cls === "is-right").length, 1, at);
          const right = { task, answer: options[results.indexOf("is-right")].value };
          assert.notEqual(def.stage(right).html, before.html, at);
          assert.notEqual(def.stage(right).label, before.label, at);
        }
      }
    }
  });

  t.test("Probe-Aufgaben: gelöste Texte nennen die richtige Antwort", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const solved = (id, task, answer) => plain(figures()[id].caption({ task, answer }));
    for (const [task, { right }] of Object.entries(getLex("GUIDE_INTERVAL_TASKS"))) {
      const name = sb.getLocalizedIntervalDef(right).label.split(" ").pop();
      assert.ok(solved("guide-interval-quiz", task, right).includes(name), `${task}: ${name}`);
    }
    assert.match(solved("guide-cadence-quiz", "last", "V"), /V/);
    assert.match(solved("guide-cadence-quiz", "random", "vi"), /vi/);
    assert.match(solved("guide-cadence-quiz", "ending", "half"), /Halbschluss/);
    assert.match(solved("guide-cadence-quiz", "key", "G"), /G-Dur/);
    assert.match(solved("guide-tab-quiz", "note", "0"), /C: A – Ais – H – C/);
    assert.equal(sb.getGuideTabNames()[2], "D");
  });

  t.test("Kadenzen: gespielte Akkorde tragen die gezeigten Stufen, Modulation teilt Takte mit der alten Tonart", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const pcs = bar => [...new Set(list(bar.chordNotes).map(note => sb.noteToMidi(note) % 12))].sort((a, b) => a - b).join(",");
    const bars = list(sb.getGuideCadenceBars("key", "G"));
    assert.equal(bars.length, 8);
    assert.equal(pcs(bars[7]), "2,7,11");
    assert.equal(pcs(list(sb.getGuideCadenceBars("key", "F"))[7]), "0,5,9");
    assert.equal(pcs(list(sb.getGuideCadenceBars("key", "Am"))[7]), "0,4,9");
    for (const [ending, want] of Object.entries({ authentic: "0,4,7", half: "2,7,11", deceptive: "0,4,9", plagal: "0,4,7" })) {
      assert.equal(pcs(list(sb.getGuideCadenceBars("ending", ending)).pop()), want, ending);
    }
  });

  t.test("Stufen zeigen genau die Auswahl der Übung, Akkordnamen passen zu den Tönen", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    for (const tonality of ["major", "minor"]) {
      const seen = new Set();
      for (let level = 1; level <= 5; level++) {
        const chords = list(sb.getGuideCadenceLevel({ tonality, level }));
        assert.deepEqual(chords.map(chord => chord.degree), list(sb.getCadencePoolForLevel(level, tonality === "minor")));
        assert.ok(chords.some(chord => chord.isNew), `${tonality} ${level} bringt nichts Neues`);
        for (const chord of chords) {
          assert.equal(chord.isNew, !seen.has(chord.degree), `${tonality} ${level} ${chord.degree}`);
          const { bassNote, chordNotes } = sb.buildChordNotes(tonality === "minor" ? 57 : 60, getLex("HARMONIC_DATA").degrees[chord.degree]);
          const toPc = name => ({ C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, H: 11, B: 10 })[name[0]] + (/is/.test(name) ? 1 : 0) - (/^[AE]s/.test(name) || /^[CDFG]es/.test(name) ? 1 : 0);
          const [, root, , bass] = chord.chord.match(/^([A-H](?:is|es|s)?)([^/]*)(?:\/(.+))?$/);
          assert.equal(toPc(bass || root), sb.noteToMidi(bassNote) % 12, `${chord.degree}: ${chord.chord}, Bass`);
          assert.ok(list(chordNotes).some(note => sb.noteToMidi(note) % 12 === (toPc(root) + 12) % 12), `${chord.degree}: ${chord.chord}`);
        }
        chords.forEach(chord => seen.add(chord.degree));
      }
    }
    for (const [kind, scopes] of Object.entries(getLex("GUIDE_INTERVAL_LEVELS"))) {
      for (const [scope, level] of Object.entries(scopes)) {
        assert.deepEqual(list(sb.getGuideIntervalTones({ kind, scope })).map(tone => tone.id), list(sb.getIntervalPoolForLevel(level)), `${kind} ${scope}`);
      }
    }
  });

  t.test("Akkorde, Solfège und Modi: Bild, Klang und Auswahl sind die der Übung", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const names = (task, answer) => list(sb.getGuideChordTones(task, answer)).map(tone => tone.name).join(" ");
    assert.deepEqual([names("up", "min"), names("down", "maj"), names("together", "dim"), names("inversion", "inv1")], ["C Es G", "C E G", "C Es Ges", "E G C"]);
    const pools = getLex("CHORD_LEVEL_POOLS");
    for (const [level, pool] of Object.entries({ entry: getLex("CHORD_ENTRY_LEVEL"), 1: 1, 2: 2, 3: 3, 4: 4, 5: 5 })) {
      const types = list(sb.getGuideChordTypes(level));
      assert.deepEqual(types.map(type => type.key), list(pools[pool]), level);
      assert.ok(types.some(type => type.isNew), `Akkordtypen ${level}`);
    }
    for (const [level, cfg] of Object.entries(getLex("CHORD_INVERSION_LEVELS"))) {
      const columns = list(sb.getGuideInversionColumns(level));
      assert.equal(columns.length, cfg.choices.length);
      const bass = columns.map(col => col.tones[0].midi);
      assert.deepEqual(bass, [...bass].sort((a, b) => a - b), `Stufe ${level}: der Bass steigt`);
      if (level === "5") for (const { tones } of columns) assert.equal(list(tones).filter(tone => tone.name === tones[0].name).length, 2, "enge Lage verdoppelt den Basston");
    }
    for (const [task, { right, tonality, choices }] of Object.entries(getLex("GUIDE_SOLFEGE_TASKS"))) {
      assert.ok(choices.includes(right));
      const steps = list(sb.getSolfegeScaleSteps(tonality));
      for (const choice of choices) assert.ok(steps.some(step => step.syllable === choice.replace("_high", "")), `${task} ${choice}`);
    }
    const solfege = (tonality, level) => list(sb.getGuideSolfegeLevel({ tonality, level }).tones).map(tone => tone.name).join(" ");
    assert.equal(solfege("major", "1"), "Do Re Mi Fa");
    assert.equal(solfege("minor", "2"), "Sol Le Te Do");
    assert.equal(solfege("harmonic", "1"), "Do Re Me Fa Sol Le Ti Do");
    const kinds = { scale: "MODE_SCALE_LEVELS", char: "MODE_CHAR_LEVELS", vamp: "MODE_CADENCE_LEVELS" };
    for (const [kind, name] of Object.entries(kinds)) {
      for (const [level, { choices }] of Object.entries(getLex(name))) {
        assert.deepEqual(list(sb.getGuideModeLevel(kind, level)).map(tile => tile.key), list(choices), `${kind} ${level}`);
      }
    }
    // Jeder Ton der kurzen Wendung liegt in der gezeigten Leiter, sonst bliebe die Hervorhebung stehen
    for (const mode of Object.keys(getLex("MODES_TRAINING_DATA"))) assert.ok(list(sb.getGuideModeSteps("char", mode)).every(step => step.step >= 0), mode);
    assert.equal(list(sb.getGuideModeVampSymbols("dorian")).join(" "), "i IV");
  });

  t.test("Stufentexte nennen nur Akkorde, die neu dazukommen, und „Tabs lesen“ zeigt auf dem Bass vier Saiten", { tier: "fast" }, ctx => {
    const state = useLang(ctx, "de");
    for (const tonality of ["major", "minor"]) {
      for (let level = 2; level <= 5; level++) {
        const caption = figures()["guide-cadence-levels"].caption({ tonality, level: String(level) });
        assert.ok(!/\{[^{}]+\}/.test(caption), caption);
        const added = list(sb.getGuideCadenceLevel({ tonality, level })).filter(chord => chord.isNew).map(chord => chord.symbol);
        const named = [...caption.matchAll(/<strong><bdi>([^<]+)</g)].map(match => match[1]);
        assert.ok(!named.length || named.some(symbol => added.includes(symbol)), `${tonality} ${level}: ${named} statt ${added}`);
      }
    }
    for (const [instrument, strings] of [["guitar", 6], ["bass", 4]]) {
      state.settings.tabInstrument = instrument;
      const quiz = figures()["guide-tab-quiz"];
      const open = { task: "string", answer: null };
      assert.equal(list(quiz.answers(open)[0].options).length, strings);
      assert.equal((quiz.stage(open).html.match(/kf-row-label/g) || []).length, strings);
      assert.match(plain(quiz.caption({ task: "string", answer: "2" })), /D-Saite/);
    }
  });

  t.test("Übungen heißen wie ihre Kacheln, und keine fehlt", { tier: "fast" }, ctx => {
    const original = sb.renderCategoryTypeMenu;
    try {
      for (const lang of ["de", "en"]) {
        useLang(ctx, lang);
        for (const category of ["interval", "cadence", "chords", "solfege", "modes"]) {
          let tiles = [];
          sb.renderCategoryTypeMenu = (container, key, items) => { tiles = list(items); };
          getLex("CATEGORY_PAGE_BUILDERS")[category](sb.document.createElement("div"), null, category);
          assert.ok(tiles.length > 2, `${lang} ${category}: keine Kacheln`);
          const listed = list(getLex("GUIDE_LAYOUTS")[category]()).flatMap(block => list(block.list || []));
          for (const item of listed) {
            const tile = tiles.find(entry => entry.id === item.section);
            assert.ok(tile, `${category} ${item.section}: keine solche Kachel`);
            assert.ok((tile.plainTitle || tile.title).startsWith(item.name), `${lang} ${item.section}: „${item.name}“ statt „${tile.title}“`);
            assert.ok(item.text, `${lang} ${item.section}: Text fehlt`);
          }
          // Was die Probe-Aufgabe schon zeigt, steht nicht noch einmal in der Liste
          const inQuiz = { interval: ["interval", "interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone"], cadence: ["major-last", "major-random", "major-endings", "modulation"],
            chords: ["chord-arp-up", "chord-arp-down", "interval-chords", "chord-inversions"], solfege: ["major"], modes: ["modes-scale", "modes-char", "modes-cadence"] }[category];
          const missing = tiles.map(tile => tile.id).filter(id => !inQuiz.includes(id) && !listed.some(item => item.section === id));
          assert.deepEqual(missing, [], `${lang} ${category}`);
        }
      }
    } finally {
      sb.renderCategoryTypeMenu = original;
    }
  });
};
