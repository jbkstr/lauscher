// Grafiken zu Intervallen, Solfège und Modi: Bild, Ton und Text zeigen dasselbe
"use strict";

const { checkMarkup } = require("./lib/svg");

module.exports = t => {
  const { assert, sb, getLex } = t;
  const list = value => Array.from(value);
  const figure = id => getLex("KNOWLEDGE_FIGURES")[id];
  const marks = html => [...html.matchAll(/kf-mark-text[^>]*>([^<]+)</g)].map(m => m[1]);
  const useLang = (ctx, lang, notation = lang === "de" ? "german" : "intl") => {
    const state = ctx.resetAppState();
    state.settings.language = lang;
    state.profile.language = lang;
    state.profile.notation = notation;
  };
  const PAGES = { intervals: ["renderIntervalsReferenceHTML", 3], solfege: ["renderSolfegeReferenceHTML", 2], modes: ["renderModesReferenceHTML", 3] };

  t.suite("knowledge-figures-scales");

  t.test("Intervalle: Reihenfolge der Kürzel, Halbtöne, Kategorien und Zahlenverhältnis passen zum Lexikon", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const keys = list(getLex("SCALE_FIGURE_INTERVALS"));
    const entries = list(sb.getLocalizedIntervalEncyclopedia());
    assert.deepEqual(entries.map(entry => entry.key), keys);
    entries.forEach((entry, semi) => {
      assert.equal(entry.semitones, semi);
      // Das genannte Verhältnis liegt nah am gleichstufigen Abstand
      const [upper, lower] = entry.ratio.match(/\d+/g).map(Number);
      assert.ok(Math.abs(12 * Math.log2(upper / lower) - semi) < 0.2, `${entry.key}: ${entry.ratio}`);
    });
    const offered = list(figure("interval-lexicon").controls({})).flatMap(group => list(group.options).map(opt => opt.value));
    assert.deepEqual(offered.sort(), [...keys].sort());
  });

  t.test("Intervalle: Wellenberge treffen sich nach so vielen Schwingungen, wie das Verhältnis sagt", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const meets = key => (figure("interval-lexicon").stage({ interval: key }).html.match(/kf-ghost/g) || []).length;
    assert.deepEqual(["P1", "P8", "P5", "P4", "M3", "m3", "TT", "m2"].map(meets), [10, 10, 5, 4, 3, 2, 1, 1]);
  });

  t.test("Intervalle: Namen und Umkehrungen zeigen die richtigen Tasten", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const names = number => marks(figure("interval-names").stage({ number }).html);
    assert.deepEqual(names("3"), ["C", "D", "Es", "E"]);
    assert.deepEqual(names("5"), ["C", "D", "E", "F", "G"]);
    assert.deepEqual(names("1"), ["C"]);
    assert.deepEqual(names("9").slice(-2), ["Des", "D"]);
    assert.ok(figure("interval-names").caption({ number: "TT" }).includes("C–Ges"));
    const labels = list(figure("interval-inversion").controls({})[0].options).map(opt => opt.label);
    assert.deepEqual(labels, ["k2 + G7", "G2 + k7", "k3 + G6", "G3 + k6", "P4 + P5", "TT + TT"]);
    assert.ok(figure("interval-inversion").caption({ interval: "M3" }).includes("4 + 8 = 12"));
  });

  t.test("Solfège: Treppe und Auflösungsweg stimmen mit den Silben im Text überein", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    for (const tonality of ["major", "minor"]) {
      const steps = list(sb.getSolfegeFigureSteps(tonality));
      assert.equal(steps.length, 8);
      list(sb.getSolfegeFigureEntries(tonality)).forEach((entry, degree) => {
        const path = list(entry.resolvePath).map(semi => steps.findIndex(step => step.semitones === semi));
        assert.ok(path.every(col => col >= 0) && path[0] === degree, `${tonality} ${entry.syllable}`);
        const written = entry.resolveDesc.split(": ")[1];
        if (path.length > 1) assert.equal(path.map(col => steps[col].name).join(" → "), written, tonality);
        const html = figure("solfege-steps").stage({ tonality, degree }).html;
        assert.equal((html.match(/kf-route/g) || []).length, path.length - 1);
      });
    }
    assert.deepEqual(list(sb.getSolfegeFigureSteps("minor")).map(step => step.degree), ["1", "2", "♭3", "4", "5", "♭6", "♭7", "8"]);
    const keys = root => [...figure("solfege-movable").stage({ root }).label.matchAll(/\(([^)]+)\)/g)].map(m => m[1]).join(" ");
    assert.deepEqual([keys(1), keys(2)], ["D E Fis G A H Cis D", "F G A B C D E F"]);
  });

  t.test("Modi: Formel, Töne, Schrittfolge und Helligkeit gehören zusammen", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const major = list(getLex("SCALE_FIGURE_C_MAJOR"));
    const size = { G: 2, H: 1, "1½": 3 };
    const sums = {};
    for (const mode of list(sb.getLocalizedModesEncyclopedia())) {
      const midis = list(sb.parseKnowledgeNoteList(mode.notes)).map(sb.noteToMidi);
      const fromFormula = list(sb.getModeFigureDegrees(mode.id)).map((degree, i) => 60 + major[i] + (degree[0] === "♭" ? -1 : degree[0] === "♯" ? 1 : 0));
      assert.deepEqual([...fromFormula, 72], midis, mode.id);
      assert.deepEqual(mode.steps.split("–").map(step => size[step.trim()]), midis.slice(1).map((midi, i) => midi - midis[i]), mode.id);
      for (const degree of list(getLex("MODE_FIGURE_COLOR_DEGREES")[mode.id])) {
        assert.ok(list(sb.getModeFigureDegrees(mode.id)).includes(degree), `${mode.id}: ${degree}`);
        assert.ok(mode.charNote.includes(degree), `${mode.id}: ${degree} fehlt im Text`);
      }
      sums[mode.id] = midis.reduce((a, b) => a + b);
    }
    // Von hell nach dunkel sinkt je genau ein Ton um einen Halbton, und zwar in Quintenreihenfolge
    const order = list(getLex("MODE_FIGURE_ORDER"));
    const fifths = list(getLex("MODE_FIGURE_FIFTHS"));
    order.slice(1).forEach((id, i) => {
      assert.equal(sums[order[i]] - sums[id], 1, id);
      const before = list(sb.getModeFigureDegrees(order[i]));
      const changed = list(sb.getModeFigureDegrees(id)).findIndex((degree, d) => degree !== before[d]) + 1;
      assert.equal(changed, fifths[i], id);
    });
  });

  t.test("Modi auf weißen Tasten: gleiche Schritte wie im Lexikon", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    list(getLex("MODE_FIGURE_STARTS")).forEach(([id], start) => {
      const notes = list(sb.parseKnowledgeNoteList(sb.getModeFigureEntry(id).notes)).map(sb.noteToMidi);
      const scale = list(sb.getModeFigureScale(start));
      assert.deepEqual(scale.map(midi => midi - scale[0]), notes.map(midi => midi - notes[0]), id);
      assert.ok(marks(figure("mode-relative").stage({ start }).html).every(name => /^[A-H]$/.test(name)), id);
    });
    assert.ok(figure("mode-relative").caption({ start: 1 }).includes("2–3 und 6–7"));
  });

  t.test("Akkordpendel: gleiche Akkorde wie im Lexikon, der Charakterton steckt nur im zweiten", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const pitches = midis => [...new Set(midis.map(midi => midi % 12))].sort((a, b) => a - b);
    for (const [id, vamp] of Object.entries(getLex("MODE_FIGURE_VAMPS"))) {
      const chords = list(vamp.chords).map(chord => list(chord).map(tone => tone[0]));
      const lexicon = list(sb.getModeFigureEntry(id).vampChords).map(chord => list(chord).map(sb.noteToMidi));
      assert.deepEqual(chords.map(pitches), lexicon.map(pitches), id);
      assert.ok(chords[1].includes(vamp.color) && !pitches(chords[0]).includes(vamp.color % 12), id);
      const [first, second] = list(sb.getModeVampColumns(id, "move"));
      const written = /\((.+)\)/.exec(sb.getModeFigureEntry(id).vamp)[1];
      assert.equal(`${first.label} – ${second.label}`, written, id);
      assert.ok(sb.getModeVampSound(id, "hold").split("|").every(step => step.startsWith("48:")));
    }
  });

  t.test("Suche findet auch Texte, die erst nach einem Tipp erscheinen", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const words = {
      intervals: ["Der weiße Hai", "Naturseptime", "Powerchords", "verminderte Quinte", "Umkehrintervall"],
      solfege: ["Leitton", "Me ist die kleine Terz", "harmonisches Moll", "Do-basiertes", "parallelen Moll-Tonart"],
      modes: ["Björk", "Phrygisch-Dominant", "Film-Noir", "Orgelpunkt", "Tritonus-Falle"]
    };
    for (const [key, wanted] of Object.entries(words)) {
      const text = sb.extractRefBodyTextForSearch(key);
      for (const word of wanted) assert.ok(text.includes(word), `${key}: ${word}`);
    }
  });

  t.test("Seiten und alle Zustände: gültiges Markup, keine Lücken, in jeder Sprache", ctx => {
    const own = ["interval-names", "interval-lexicon", "interval-inversion", "solfege-steps", "solfege-movable", "mode-relative", "mode-lexicon", "mode-vamp"];
    for (const lang of Object.keys(getLex("APP_LANGUAGES"))) {
      useLang(ctx, lang);
      for (const [render, count] of Object.values(PAGES)) {
        const html = sb[render]();
        assert.deepEqual(checkMarkup(html, `${lang} ${render}`), []);
        assert.equal((html.match(/data-k-figure=/g) || []).length, count, `${lang} ${render}`);
        assert.ok(!/undefined|NaN|\{\w+\}/.test(html), `${lang} ${render}`);
      }
      for (const id of own) {
        const def = figure(id);
        const first = def.initial();
        for (const group of list(def.controls(first))) {
          for (const option of list(group.options)) {
            const figState = { ...first, [group.key]: String(option.value) };
            def.select?.(figState, group.key);
            const at = `${lang} ${id} ${option.value}`;
            const stage = def.stage(figState);
            assert.deepEqual(checkMarkup(stage.html, at), []);
            assert.ok(stage.label && option.label, at);
            assert.ok(!/undefined|NaN|\{\w+\}/.test(stage.label + def.caption(figState)), at);
          }
        }
      }
    }
  });
};
