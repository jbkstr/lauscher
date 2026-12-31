// Epochen-Steckbriefe und die darin beschriebenen Hörmerkmale.
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  t.suite("knowledge");

  t.test("Musikgeschichte: alle Hörbeispiele, Werktipps und Querverweise in jeder Sprache", { tier: "standard" }, ctx => {
    const state = ctx.resetAppState();
    const periods = getLex("MUSIC_HISTORY_PERIODS");
    for (const lang of getLex("VALID_LANGUAGES")) {
      state.settings.language = lang;
      const articles = sb.getLocalizedKnowledgeArticles();
      const history = articles.find(a => a.id === "art-music-history");
      const form = articles.find(a => a.id === "art-musical-form");
      const html = history.render();
      assert.ok(form.render().includes(sb.escapeHtml(history.title)), lang);
      assert.ok(html.includes(sb.escapeHtml(form.title)), lang);
      assert.ok(html.includes('data-open-article-link="art-world-music-cultures"'), lang);
      const keys = [...html.matchAll(/data-play-melody-demo="history-([^"]+)"/g)].map(m => m[1]);
      assert.deepStrictEqual(keys, Array.from(periods, p => p.key), lang);
      for (const { composer, composerDe, work } of periods) {
        const name = lang === "de" && composerDe || composer; // deutsche Namensform nur auf Deutsch
        assert.ok(html.includes(name) && html.includes(work), lang + " " + name);
      }
    }
  });

  t.test("Musikgeschichte: spielbare Töne, Imitation, Chromatik, Akzentgruppen und wachsendes Muster", { tier: "standard" }, () => {
    const score = {};
    for (const { key } of getLex("MUSIC_HISTORY_PERIODS")) {
      const steps = sb.buildMusicHistorySteps(key);
      assert.ok(steps.length && steps[0].ms === 0, key);
      steps.forEach((s, i) => {
        assert.ok(i === 0 || s.ms >= steps[i - 1].ms, key);
        assert.ok(s.dur > 0 && s.ms + s.dur * 1000 < 10000, key);
        assert.ok(s.notes.length && s.notes.every(n => Number.isInteger(sb.noteToMidi(n))), key);
      });
      score[key] = steps;
    }
    const pitch = s => sb.noteToMidi(s.notes[0]);
    const line = score.medieval.map(pitch);
    const upper = score.renaissance.filter(s => pitch(s) >= 72);
    const lower = score.renaissance.filter(s => pitch(s) < 72);
    assert.deepStrictEqual(upper.map(pitch), line);
    assert.deepStrictEqual(lower.map(s => pitch(s) + 12), line);
    assert.ok(lower[0].ms > 0 && lower[0].ms < upper.at(-1).ms);
    const melody = score.romantic.map(pitch).filter(n => n >= 68);
    assert.deepStrictEqual(Array.from(melody, n => n - melody[0]), [0, -1, -2, -3, -4, -3]);
    const accents = Array.from(score.modern, (s, i) => s.velocity === 1 ? i : -1).filter(i => i >= 0);
    assert.deepStrictEqual(accents, [0, 3, 6, 8, 11, 14]);
    const pattern = score.contemporary.slice(-6).map(pitch);
    let start = 0;
    for (const size of [3, 4, 5, 6]) {
      assert.deepStrictEqual(score.contemporary.slice(start, start + size).map(pitch), pattern.slice(0, size));
      start += size;
    }
  });
};
