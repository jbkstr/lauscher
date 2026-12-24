// Artikel „Stimmt dieser Tab?“ und Lernpfad „Tabs lesen lernen“
"use strict";

const { checkMarkup } = require("./lib/svg");

module.exports = t => {
  const { assert, sb, getLex } = t;
  const LANGS = ["de", "en", "fr", "es", "it", "pl", "tr", "uk", "ur", "ar"];
  const ARTICLE = "art-check-tabs";
  const path = () => sb.getLearningPathById("reading-tabs");
  const steps = () => Array.from(sb.getLearningPathSteps(path()), entry => entry.step);
  const examples = () => getLex("TABLATURE_EXAMPLES");
  const places = beats => Array.from(beats, beat => `${beat.notes[0].s}-${beat.notes[0].f}`);
  const lengths = beats => Array.from(beats, beat => beat.dur);
  const master = (state, list) => {
    for (const step of list) {
      if (step.kind === "article") state.profile.achievements.stats.knowledgeSeen.push(`article:${step.id}`);
      else state.profile.levelStats[sb.getLearningPathStepKey(step)] = [40, 1023, 20500, 3, 1, 0, 0, 0]; // Feld 5 = sicher
    }
  };

  t.suite("tab-path");

  t.test("Beispiele im Artikel: Riff aus der App, genau eine falsche Zahl, Kapo überall gleich, Rhythmus mit denselben Tönen", { tier: "fast" }, ctx => {
    ctx.resetAppState();
    const { checkPlayed, checkWritten, checkCapo, checkRhythm, checkStart } = examples();
    const riff = getLex("TAB_PHRASES").find(phrase => phrase.id === "ear-3-01").beats;
    assert.deepEqual(places(checkPlayed.beats), places(riff));
    assert.deepEqual(lengths(checkPlayed.beats), lengths(riff));

    const wrong = places(checkWritten.beats).map((place, i) => (place === places(checkPlayed.beats)[i] ? null : i)).filter(i => i !== null);
    assert.deepEqual(wrong, [2]);
    assert.deepEqual([places(checkWritten.beats)[2], places(checkPlayed.beats)[2]], ["1-2", "1-3"]); // so steht es in der Auflösung
    assert.deepEqual(lengths(checkWritten.beats), lengths(checkPlayed.beats));

    checkCapo.beats.forEach((beat, i) => {
      assert.equal(beat.notes[0].s, checkPlayed.beats[i].notes[0].s);
      assert.equal(beat.notes[0].f - checkPlayed.beats[i].notes[0].f, 2);
      assert.equal(beat.dur, checkPlayed.beats[i].dur);
    });
    assert.deepEqual(places(checkRhythm.beats), places(checkPlayed.beats));
    assert.notDeepEqual(lengths(checkRhythm.beats), lengths(checkPlayed.beats));
    assert.deepEqual(places(checkStart.beats), places(checkPlayed.beats).slice(0, 1));
  });

  t.test("Artikel in allen Sprachen: Bilder, Hörknöpfe und Links gehören zu etwas, das es gibt", { tier: "fast" }, ctx => {
    const state = ctx.resetAppState();
    for (const lang of LANGS) {
      state.settings.language = lang;
      state.profile.language = lang;
      const article = sb.getLocalizedKnowledgeArticles().find(item => item.id === ARTICLE);
      assert.ok(article, lang);
      const html = article.render();
      assert.deepEqual(checkMarkup(html, lang), []);
      const figures = [...html.matchAll(/data-tab-figure="(\w+)"/g)].map(match => match[1]);
      assert.deepEqual(figures, ["checkWritten", "checkPlayed"], lang);
      for (const key of figures) {
        const svg = sb.buildTablatureExampleSVG(key);
        assert.deepEqual(checkMarkup(svg, key), []);
        assert.match(svg, /aria-label="[^"]{20,}"/);
      }
      const sounds = [...html.matchAll(/data-play-tab="(\w+)"/g)].map(match => match[1]);
      assert.equal(sounds.length, 9, lang);
      for (const key of sounds) assert.ok(examples()[key]?.beats, `${lang}: ${key}`);
      assert.ok(html.includes('data-jump-ref="tablature"'));
      assert.ok(sb.renderTablatureReferenceHTML().includes(`data-open-article-link="${ARTICLE}"`));
    }
  });

  t.test("Pfad: drei Etappen, Akkorde freiwillig, ohne freiwillige Schritte zu schaffen", { tier: "fast" }, ctx => {
    const state = ctx.resetAppState();
    assert.equal(path().stages.length, 3);
    const required = steps().filter(step => !step.optional);
    assert.deepEqual(required.map(step => (step.kind === "article" ? step.id : `${step.mode}:${step.level}`)),
      ["tab-read:1", "tab-read:2", ARTICLE, "tab-ear:1", "tab-ear:2", "tab-symbols:1", "tab-ear:3", "tab-ear:4"]);
    // Pflicht ist nur, was auch mit Bass geht: Akkorde gibt es nur für Gitarre
    assert.ok(steps().find(step => step.mode === "tab-chords").optional);

    state.profile.levelStats = {};
    state.profile.achievements.stats.knowledgeSeen = [];
    required.forEach((step, i) => {
      const progress = sb.getLearningPathProgress(path());
      assert.equal(progress.done, i);
      assert.equal(sb.getLearningPathStepKey(progress.next.step), sb.getLearningPathStepKey(step));
      master(state, [step]);
    });
    assert.equal(sb.getLearningPathProgress(path()).complete, true);
  });

  t.test("Schritte starten mit dem gewählten Instrument, andere Starts ohne Angabe bleiben Gitarre", { tier: "fast" }, ctx => {
    const state = ctx.resetAppState();
    ctx.dom();
    sb.prepareAudioNonBlocking = () => {};
    sb.switchView = view => { state.currentView = view; };
    const start = step => assert.equal(sb.launchLearningPathStep("reading-tabs", sb.getLearningPathStepKey(step)), true);
    for (const instrument of ["bass", "guitar"]) {
      for (const step of steps().filter(item => item.kind === "practice")) {
        state.settings.tabInstrument = instrument;
        start(step);
        assert.equal(state.settings.mode, step.mode);
        assert.equal(sb.getTabInstrument(), instrument, `${step.mode}:${step.level}`);
      }
    }
    // Ohne eigene Wahl entscheidet das Musiker-Profil
    state.settings.tabInstrument = "";
    state.profile.instruments = ["Bass"];
    start(steps()[0]);
    assert.equal(sb.getTabInstrument(), "bass");
    // Der Katalog-Schritt selbst nennt kein Instrument
    assert.equal(sb.getLearningPathStepConfig(steps()[0]).tabInstrument, undefined);
  });

  t.test("Pfadseite: Auswahl nur bei Tab-Schritten, am Ende kein falscher Hinweis auf die Tagesrunde", { tier: "fast" }, ctx => {
    const state = ctx.resetAppState();
    ctx.dom();
    state.updateHeaderSubtext = () => {};
    const render = id => {
      state.learningPathViewId = id;
      sb.renderLearningPathDetailView();
      return sb.document.getElementById("pathDetailContent").innerHTML;
    };
    state.settings.tabInstrument = "bass";
    assert.ok(render("reading-tabs").includes('data-tab-instrument-choice="bass" aria-pressed="true"'));
    for (const { id } of getLex("LEARNING_PATHS")) assert.equal(render(id).includes("data-tab-instrument-choice"), id === "reading-tabs", id);

    state.profile.levelStats = {};
    state.profile.achievements.stats.knowledgeSeen = [];
    master(state, steps());
    assert.match(render("reading-tabs"), /Geschafft! Alle Pflichtschritte sitzen\.</);
  });

  t.test("Tabs bleiben aus Tagesrunde und Entdecker-Modus draußen, auch mit aktivem Pfad", { tier: "fast" }, ctx => {
    const state = ctx.resetAppState();
    state.profile.learningPath = { activeId: "reading-tabs", startedDay: 20500 };
    assert.equal(sb.getActiveLearningPathDailyCandidates(), null);
    assert.ok(!JSON.stringify(sb.buildDailyRoundPlan()).includes("tab-"));
    state.settings.explorerMode = true;
    assert.equal(sb.isExplorerModeEnabled(), true);
    assert.ok(!sb.getAvailableLearningPaths().some(item => item.id === "reading-tabs"));
  });

  t.test("Merkliste für gelesene Seiten ist lang genug für alle Artikel und Module", { tier: "fast" }, ctx => {
    ctx.resetAppState();
    const refs = new Set([...t.fs.readFileSync(t.path.join(t.ROOT, "index.html"), "utf8").matchAll(/data-open-ref="([^"]+)"/g)].map(match => match[1]));
    assert.ok(refs.size > 15);
    assert.ok(refs.size + sb.getLocalizedKnowledgeArticles().length <= 64, "knowledgeSeen merkt sich 64 Einträge (js/achievements.js)");
  });
};
