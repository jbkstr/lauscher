// Artikel „Stimmt dieser Tab?“, Lernpfad „Tabs lesen lernen“ und die Wege zwischen Tabulatur-Seite, Griffbrett und Wissen
"use strict";

const fs = require("fs");
const nodePath = require("path");

const { checkMarkup } = require("./lib/svg");

module.exports = t => {
  const { assert, sb, getLex } = t;
  const LANGS = ["de", "en", "fr", "es", "it", "nl", "da", "no", "pl", "tr", "uk", "ur", "ar", "sv", "el", "fi", "pt", "ja", "cs", "ko", "hu"];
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

  t.test("Pfad: drei Etappen, Pflicht nur für beide Instrumente, ohne freiwillige Schritte zu schaffen", { tier: "fast" }, ctx => {
    const state = ctx.resetAppState();
    assert.equal(path().stages.length, 3);
    const required = steps().filter(step => !step.optional);
    assert.deepEqual(required.map(step => (step.kind === "article" ? step.id : `${step.mode}:${step.level}`)),
      ["tab-read:1", "tab-read:2", ARTICLE, "tab-ear:1", "tab-ear:2", "tab-ear:3", "tab-ear:4"]);
    // Pflicht ist nur, was auch mit Bass geht: Spielzeichen und Akkorde zeigen eine Gitarre
    assert.ok(required.every(step => step.kind === "article" || sb.hasTabInstrumentChoice(step.mode, step.level)));
    // Der Pfad endet freiwillig mit den beiden Übungen, in denen man selbst setzt und schreibt, ebenfalls für beide Instrumente
    const closing = steps().slice(-2);
    assert.deepEqual(closing.map(step => [step.mode, step.level, step.optional]), [["tab-place", 1, true], ["tab-dictation", 1, true]]);
    assert.ok(closing.every(step => sb.hasTabInstrumentChoice(step.mode, step.level)));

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

  t.test("Tabulatur-Seite: jede Übung hat ihren Satz auch ohne „Details“, ähnliche Übungen verweisen aufeinander", { tier: "fast" }, ctx => {
    const state = ctx.resetAppState();
    const read = mode => {
      state.settings.mode = mode;
      const html = sb.renderTablaturePageHtml();
      const sentences = [...html.matchAll(/<p class="subpage-section-desc is-always-shown">([^<]+)<\/p>/g)].map(match => match[1]);
      assert.equal(sentences.length, 1, mode);
      return { sentence: sentences[0], tab: new RegExp(`data-tablature-page="${mode}"[^>]*>([^<]+)<`).exec(html)[1] };
    };
    for (const lang of LANGS) {
      state.settings.language = lang;
      state.profile.language = lang;
      const pages = Object.fromEntries(Array.from(getLex("TABLATURE_PAGE_MODES"), mode => [mode, read(mode)]));
      assert.equal(new Set(Object.values(pages).map(page => page.sentence)).size, 6, lang);
      // Der Verweis nennt den Reiter genau so, wie er oben steht
      assert.ok(pages["tab-ear"].sentence.includes(pages["tab-dictation"].tab), `${lang}: ${pages["tab-ear"].sentence}`);
      assert.ok(pages["tab-dictation"].sentence.includes(pages["tab-ear"].tab), `${lang}: ${pages["tab-dictation"].sentence}`);
    }
    const css = fs.readFileSync(nodePath.join(__dirname, "../../css/account-categories-hubs.css"), "utf8");
    assert.ok(css.includes("#viewCategory:not(.show-category-details) .subpage-section-desc:not(.is-always-shown)"), "„Details“ aus darf den Satz nicht ausblenden");
  });

  t.test("Griffbrett: von der Tabulatur-Seite erreichbar, solange sie Gitarre zeigt, und mit Wegen zu „Griffe setzen“ und ins Wissen", { tier: "fast" }, ctx => {
    const state = ctx.resetAppState();
    ctx.dom();
    const hasLink = (mode, instrument) => {
      Object.assign(state.settings, { mode, tabInstrument: instrument });
      return sb.renderTablaturePageHtml().includes('id="openTablatureFretboardBtn"');
    };
    // Das Griffbrett kennt nur Gitarrenstimmungen
    for (const mode of getLex("TABLATURE_PAGE_MODES")) {
      assert.equal(hasLink(mode, "guitar"), true, mode);
      assert.equal(hasLink(mode, "bass"), !getLex("TAB_INSTRUMENT_MODES").includes(mode), mode);
    }

    const markup = fs.readFileSync(nodePath.join(__dirname, "../../index.html"), "utf8");
    const jumps = [...markup.matchAll(/data-fb-jump-tab="([^"]+)"/g)].map(match => match[1]);
    assert.deepEqual(jumps, ["tab-place"]);
    const opened = [];
    sb.openCategoryPage = (category, options) => opened.push(`${category}/${options.sectionId}`);
    state.settings.mode = "tab-ear"; // zuletzt geübt, der Sprung gewinnt trotzdem
    sb.openTablaturePage(jumps[0]);
    assert.deepEqual(opened, ["notation/tab-read"]);
    assert.equal(sb.getTablaturePageMode(), "tab-place");

    const strip = sb.document.getElementById("fbTabStrip");
    for (const isOn of [true, false]) {
      state.profile.fretboardTab = isOn;
      sb.renderFretboardTab();
      assert.equal(strip.innerHTML.includes("data-fb-tab-theory>Wissen: Tabulatur<"), isOn);
    }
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
