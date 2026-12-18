// Die Formbuchstaben müssen zu den tatsächlich gespielten Abschnitten passen.
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  t.suite("knowledge");

  t.test("Formenlehre: Taktgrenzen, Refrain und rhythmische Variation", { tier: "standard" }, () => {
    const examples = getLex("MUSICAL_FORM_EXAMPLES");
    const lengthMs = 8 * getLex("FORM_PART_EIGHTH_MS");
    const phrase = part => sb.buildMusicalFormSteps([part]);
    for (const parts of Object.values(examples)) {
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
  });

  t.test("Formenlehre: Hörfolgen und Querverweise in allen Sprachen", { tier: "standard" }, ctx => {
    const state = ctx.resetAppState();
    for (const lang of getLex("VALID_LANGUAGES")) {
      state.settings.language = lang;
      const article = sb.getLocalizedKnowledgeArticles().find(a => a.id === "art-musical-form");
      const html = article.render();
      assert.ok(html.includes('data-jump-ref="melody"'), lang);
      assert.ok(sb.renderMelodyReferenceHTML().includes(article.title), lang);
      for (const [key, parts] of Object.entries(getLex("MUSICAL_FORM_EXAMPLES"))) {
        const button = html.split(`data-play-melody-demo="form-${key}"`)[1].split("</button>")[0];
        const shown = [...button.matchAll(/class="form-part [^"]+">([^<]+)</g)].map(m => m[1]);
        assert.deepStrictEqual(shown, [...parts], lang + " " + key);
      }
    }
  });
};
