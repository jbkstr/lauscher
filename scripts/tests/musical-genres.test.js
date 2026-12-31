// Gattungen: Beispiele, Hörvergleiche und Sprachwechsel im offenen Artikel.
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  t.suite("knowledge");

  t.test("Musikalische Gattungen: Werktipps, Hörknöpfe und Querverweise in allen Sprachen", { tier: "standard" }, ctx => {
    const state = ctx.resetAppState();
    const entries = Object.values(getLex("MUSICAL_GENRE_GROUPS")).flat();
    const demos = entries.filter(e => sb.buildMusicalGenreSteps(e.key).length).map(e => e.key);
    assert.equal(demos.length, 8);
    for (const lang of getLex("VALID_LANGUAGES")) {
      state.settings.language = lang;
      const articles = sb.getLocalizedKnowledgeArticles();
      const genres = articles.find(a => a.id === "art-musical-genres");
      const html = genres.render();
      for (const { work, workDe } of entries) {
        const tip = lang === "de" && workDe || work; // deutsche Namensform nur auf Deutsch
        assert.ok(html.includes(sb.escapeHtml(tip)), lang + " " + tip);
      }
      assert.deepStrictEqual([...html.matchAll(/data-play-melody-demo="genre-([^"]+)"/g)].map(m => m[1]), demos, lang);
      assert.ok(html.includes('data-jump-ref="ensembles"'), lang);
      for (const id of ["art-musical-form", "art-music-history"]) {
        const related = articles.find(a => a.id === id);
        assert.ok(related.render().includes(sb.escapeHtml(genres.title)), lang);
        assert.ok(html.includes(sb.escapeHtml(related.title)), lang);
      }
    }
  });

  t.test("Gattungsvergleiche: gleiche Eröffnung, andere Besetzung und gleicher Tonverlauf im Zweier- und Dreiertakt", { tier: "standard" }, () => {
    const score = sb.buildMusicalGenreSteps;
    const instruments = new Set(["violin", "viola", "cello", "piano", "strings", "brass", "choir"]);
    for (const { key } of Object.values(getLex("MUSICAL_GENRE_GROUPS")).flat()) {
      score(key).forEach((s, i, steps) => {
        assert.ok(instruments.has(s.instrument), key);
        assert.ok(s.notes.length && s.notes.every(n => Number.isInteger(sb.noteToMidi(n))), key);
        assert.ok(i === 0 ? s.ms === 0 : s.ms >= steps[i - 1].ms, key);
        assert.ok(s.gain > 0 && s.gain <= 1 && s.dur > 0 && s.ms + s.dur * 1000 < 10000, key);
      });
    }
    const tutti = score("symphony");
    const solo = score("concerto");
    const entry = solo.find(s => s.instrument === "piano").ms;
    assert.deepStrictEqual(tutti.filter(s => s.ms < entry), solo.filter(s => s.ms < entry));
    assert.ok(!tutti.some(s => s.instrument === "piano"));
    assert.equal(solo.at(-1).instrument, "brass");
    const tune = key => score(key).filter(s => sb.noteToMidi(s.notes[0]) >= 60);
    const march = tune("march");
    const waltz = tune("waltz");
    assert.deepStrictEqual(march.map(s => s.notes), waltz.map(s => s.notes));
    assert.deepStrictEqual(march.map(s => 3 * s.ms), waltz.map(s => 2 * s.ms));
  });

  t.test("Nachgeladenes Wissenspaket ersetzt auch den englischen Ersatztitel", { tier: "standard" }, ctx => {
    const state = ctx.resetAppState();
    const { el } = ctx.dom();
    state.settings.language = "ar";
    state.currentView = "knowledge-detail";
    state.activeKnowledgeDetail = { kind: "article", id: "art-musical-genres" };
    const article = sb.getLocalizedKnowledgeArticles().find(a => a.id === state.activeKnowledgeDetail.id);
    el("subHeaderInfo").textContent = "Musical Genres";
    sb.renderKnowledgeHub = () => {};
    sb.refreshKnowledgeDependentViews("fr");
    assert.equal(el("subHeaderInfo").textContent, "Musical Genres");
    sb.refreshKnowledgeDependentViews("ar");
    assert.equal(el("headerMainTitle").textContent, article.tag);
    assert.equal(el("subHeaderInfo").textContent, article.title);
  });
};
