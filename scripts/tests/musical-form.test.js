// Die Formbuchstaben müssen zu den tatsächlich gespielten Abschnitten passen.
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  t.suite("knowledge");

  t.test("Formenlehre: Taktgrenzen, Refrain und rhythmische Variation", { tier: "standard" }, () => {
    const examples = getLex("MUSICAL_FORM_EXAMPLES");
    const lengthMs = 8 * getLex("FORM_PART_EIGHTH_MS");
    const phrase = part => sb.buildMusicalFormSteps([part]);
    const sonata = getLex("SONATA_FORM_EXAMPLES");
    for (const parts of [...Object.values(examples), ...Object.values(sonata)]) {
      const steps = sb.buildMusicalFormSteps(parts);
      parts.forEach((part, i) => {
        const start = i * lengthMs;
        const played = steps.filter(s => s.ms >= start && s.ms < start + lengthMs);
        assert.deepStrictEqual(played.map(s => ({ ...s, ms: s.ms - start })), phrase(part).map(s => ({ ...s })));
        assert.ok(played.every(s => s.dur > 0 && s.ms + s.dur * 1000 <= start + lengthMs));
      });
    }
    assert.equal(examples.rondo.join(""), "ABACA");
    assert.deepStrictEqual(phrase("A′").map(s => s.notes), phrase("A").map(s => s.notes));
    assert.notDeepStrictEqual(phrase("A′").map(s => s.ms), phrase("A").map(s => s.ms));
    assert.ok(phrase("A″").length > phrase("A").length);

    // Zweiteilig endet auf der Tonika, die Bridge in AABA bleibt auf der Dominante offen.
    const ending = part => {
      const steps = phrase(part);
      return [steps.at(-1).notes[0].slice(0, -1), steps.filter(s => s.bass).at(-1).bass.slice(0, -1)];
    };
    assert.equal(examples.aaba.join(""), "AABA");
    assert.deepStrictEqual(ending(examples.binary.at(-1)), ["C", "C"]);
    assert.deepStrictEqual(ending("B"), ["G", "G"]);
  });

  t.test("Sonatenform: Seitensatz erst in G-Dur, dann unverändert in C-Dur", { tier: "standard" }, () => {
    const { exposition, development, recapitulation } = getLex("SONATA_FORM_EXAMPLES");
    const steps = part => sb.buildMusicalFormSteps([part]);
    const midi = part => steps(part).map(s => getLex("EarLabSampledInstrument").noteToMidi(s.notes[0]));
    const rhythm = part => steps(part).map(s => s.ms);
    const bassRoot = part => steps(part).filter(s => s.bass).at(-1).bass.slice(0, -1);
    assert.equal(exposition[0], recapitulation[0]);
    const [inG, inC] = [exposition.at(-1), recapitulation.at(-1)];
    assert.deepStrictEqual(midi(inG).map((note, i) => note - midi(inC)[i]), midi(inC).map(() => 7));
    assert.deepStrictEqual(rhythm(inG), rhythm(inC));
    assert.deepStrictEqual([bassRoot(inG), bassRoot(inC)], ["G", "C"]);
    for (const part of development) assert.deepStrictEqual(rhythm(part), rhythm(exposition[0]));
  });

  t.test("Formenlehre: Hörfolgen und Querverweise in allen Sprachen", { tier: "standard" }, ctx => {
    const state = ctx.resetAppState();
    for (const lang of getLex("VALID_LANGUAGES")) {
      state.settings.language = lang;
      const article = sb.getLocalizedKnowledgeArticles().find(a => a.id === "art-musical-form");
      const html = article.render();
      assert.ok(html.includes('data-jump-ref="melody"'), lang);
      assert.ok(sb.renderMelodyReferenceHTML().includes(article.title), lang);
      const examples = { ...getLex("MUSICAL_FORM_EXAMPLES"), ...getLex("SONATA_FORM_EXAMPLES") };
      for (const [key, parts] of Object.entries(examples)) {
        const button = html.split(`data-play-melody-demo="form-${key}"`)[1].split("</button>")[0];
        const shown = [...button.matchAll(/class="form-part [^"]+">([^<]+)</g)].map(m => m[1]);
        assert.deepStrictEqual(shown, [...parts].map(part => part.split(":")[0]), lang + " " + key);
      }
    }
  });
};
