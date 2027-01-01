// Grafiken im Wissen: Bild, Ton und Text zeigen dasselbe
"use strict";

const { checkMarkup } = require("./lib/svg");

module.exports = t => {
  const { assert, sb, getLex } = t;
  const list = value => Array.from(value);
  const midis = step => step.split(":").pop().split(",").map(Number);
  const marks = html => [...html.matchAll(/kf-mark-text[^>]*>([^<]+)</g)].map(m => m[1]);
  const useLang = (ctx, lang, notation = "german") => {
    const state = ctx.resetAppState();
    state.settings.language = lang;
    state.profile.language = lang;
    state.profile.notation = notation;
  };

  t.suite("knowledge-figures");

  t.test("Lexikon: Tonnamen der Klaviatur stimmen mit dem Text überein, jeder Akkord hat ein Symbol", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const figure = getLex("KNOWLEDGE_FIGURES")["chord-lexicon"];
    const symbols = getLex("CHORD_LEXICON_SYMBOLS");
    const entries = list(sb.getLocalizedChordsEncyclopedia());
    assert.deepEqual(Object.keys(symbols).sort(), entries.map(entry => entry.id).sort());
    for (const entry of entries) {
      const want = entry.notesC.replace(/\(A\)/, "").split("·").map(name => name.replace(/[()]/g, "").trim());
      assert.deepEqual(marks(figure.stage({ chord: entry.id }).html), want, entry.id);
      assert.ok(entry.name.includes(symbols[entry.id]), `${entry.id}: ${symbols[entry.id]} steht nicht im Namen`);
    }
  });

  t.test("Umkehrungen: Bild und Klang haben dieselben Töne, der tiefste steht im Bass", { tier: "fast" }, () => {
    for (const { tones, sound } of list(getLex("CHORD_FIGURE_INVERSIONS"))) {
      const first = sound.split("|")[0];
      assert.deepEqual(list(tones).map(tone => tone[0]), midis(first));
      assert.equal(Number(first.split(":")[0]) % 12, tones[0][0] % 12);
    }
    const walk = getLex("CHORD_FIGURE_WALKDOWN");
    assert.deepEqual(list(walk.bass).map(tone => tone[0]), walk.sound.split("|").map(step => Number(step.split(":")[0])));
  });

  t.test("Stufenakkorde: Dur, Moll und vermindert passen zu den Tönen, alle liegen auf weißen Tasten", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const figure = getLex("KNOWLEDGE_FIGURES")["chord-degrees"];
    const quality = { "is-major": [4, 7], "is-minor": [3, 7], "is-dim": [3, 6] };
    for (const key of ["major", "minor"]) {
      list(sb.getChordFigureDegrees(key)).forEach((item, degree) => {
        const notes = midis(item.seq);
        assert.deepEqual(notes.slice(1).map(midi => midi - notes[0]), quality[item.cls], `${key} ${item.roman}`);
        assert.ok(marks(figure.stage({ key, degree }).html).every(name => /^[A-H]$/.test(name)), `${key} ${item.roman}`);
      });
    }
  });

  t.test("Stimmführung: gleiche Akkorde, genannte Wege, liegende Töne als breite Linie", { tier: "fast" }, () => {
    const [jumpy, smooth] = ["jumpy", "smooth"].map(mode => list(sb.getChordVoiceLeadingColumns(mode)));
    const names = columns => columns.map(col => list(col.tones).map(tone => tone.name).sort().join(""));
    assert.deepEqual(names(jumpy), names(smooth));
    assert.deepEqual([jumpy, smooth].map(columns => sb.sumFigureVoiceSteps(columns)), [42, 12]);
    const held = mode => (getLex("KNOWLEDGE_FIGURES")["chord-voice-leading"].stage({ mode }).html.match(/is-held/g) || []).length;
    assert.deepEqual([held("jumpy"), held("smooth")], [0, 5]);
  });

  t.test("Suche findet auch Texte, die erst nach einem Tipp erscheinen", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const text = sb.extractRefBodyTextForSearch("chords");
    for (const word of ["Hendrix", "Sekundakkord", "Generalbass", "Tritonus", "Tredezime", "Leitton", "Guide Tones"]) assert.ok(text.includes(word), word);
  });

  t.test("Alle Grafiken: gültiges SVG, Beschreibung und Texte in jeder Sprache", ctx => {
    const figures = getLex("KNOWLEDGE_FIGURES");
    const langs = Object.keys(getLex("APP_LANGUAGES"));
    assert.ok(langs.length >= 21);
    let checked = 0;
    for (const lang of langs) {
      useLang(ctx, lang, lang === "de" ? "german" : "intl");
      for (const [id, def] of Object.entries(figures)) {
        assert.deepEqual(checkMarkup(sb.renderKnowledgeFigureHTML(id), `${lang} ${id}`), []);
        const first = def.initial?.() || {};
        for (const group of list(def.controls?.(first) || [])) {
          for (const option of list(group.options)) {
            const figState = { ...first, [group.key]: String(option.value) };
            def.select?.(figState, group.key);
            const stage = def.stage(figState);
            const at = `${lang} ${id} ${option.value}`;
            assert.ok(stage.label && option.label, `${at}: Beschreibung oder Beschriftung fehlt`);
            assert.ok(!/undefined|NaN|\{\w+\}/.test(stage.label + (def.caption?.(figState) || "")), at);
            assert.deepEqual(checkMarkup(stage.html, at), []);
            checked++;
          }
        }
      }
      // Jede Grafik der Seite ist angemeldet, sonst bliebe dort eine Lücke
      assert.equal((sb.renderChordsReferenceHTML().match(/data-k-figure=/g) || []).length, 6, lang);
    }
    assert.ok(checked > 700);
  });
};
