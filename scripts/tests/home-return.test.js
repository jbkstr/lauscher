// Begrüßung und drei leichte Aufgaben nach einer langen Pause (js/home-return.js).
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  t.suite("home-return");

  const DAY = 86400000;

  /** Profil mit Übungstagen vor der Pause. levels: { Stufe: [Tage her, sicher] } */
  function setup(ctx, levels) {
    const state = ctx.resetAppState();
    ctx.useFakeTimers();
    const dom = ctx.dom();
    getLex("_homeReturnFor = \"\"");
    state.profile.hasPracticed = true;
    state.currentView = "home";
    const today = sb.getLevelStatsDay();
    state.profile.levelStats = Object.fromEntries(Object.entries(levels).map(([key, [ago, mastered]]) =>
      [key, [20, mastered ? 0xFFFFF : 0, today - ago, 2, mastered ? 1 : 0, 0, 0, 0]]));
    let saves = 0;
    sb.saveUserProfile = () => { saves++; };
    const stats = state.profile.achievements.stats;
    const visible = () => { sb.renderHomeReturnRow(); return !dom.el("homeReturnBtn").classList.contains("hidden"); };
    const restart = () => getLex("_homeReturnFor = \"\"");
    return { state, dom, stats, visible, restart, saves: () => saves };
  }

  t.test("Rückkehr: ab sieben Tagen Pause, vorher nicht und nie ohne erste Übung", { tier: "fast" }, (ctx) => {
    const { state, visible, stats } = setup(ctx, { "interval-melodic:1": [6, true] });
    assert.equal(visible(), false, "nach sechs Tagen noch nicht");
    assert.equal(stats.returnGreetedFor, "");
    ctx.clock.advance(DAY);
    state.profile.hasPracticed = false;
    assert.equal(visible(), false);
    state.profile.hasPracticed = true;
    state.currentView = "exercise";
    assert.equal(visible(), false, "ein geöffneter Übungslink verbraucht die Begrüßung nicht");
    state.currentView = "home";
    assert.equal(visible(), true);
    state.profile.levelStats = {};
    assert.equal(visible(), false, "ohne bekannten Übungstag");
  });

  t.test("Rückkehr: einmal je Pause, gespeichert wird nur der letzte Übungstag davor", {}, (ctx) => {
    const { stats, visible, restart, saves } = setup(ctx, { "interval-melodic:1": [10, true] });
    const lastDay = sb.getLastPracticeDay(sb.getLocalDateKey(Date.now()));
    assert.equal(visible(), true);
    assert.equal(visible(), true, "bleibt bis zum nächsten Start stehen");
    assert.equal(saves(), 1);
    assert.equal(stats.returnGreetedFor, sb.formatDailyRoundDayKey(sb.getLevelStatsDay() - 10));
    assert.equal(stats.returnGreetedFor, lastDay);
    restart();
    ctx.clock.advance(DAY);
    assert.equal(visible(), false, "beim nächsten Start nicht noch einmal");
    assert.equal(sb.sanitizeAchievementsData({ stats: { returnGreetedFor: lastDay } }).stats.returnGreetedFor, lastDay);
    assert.equal(sb.sanitizeAchievementsData({ stats: { returnGreetedFor: "<b>" } }).stats.returnGreetedFor, "");
    // Nach neuem Üben und neuer Pause wieder
    sb.recordPracticeNodeResult(true, "interval-melodic:1");
    assert.equal(visible(), false);
    ctx.clock.advance(8 * DAY);
    assert.equal(visible(), true);
    sb.recordPracticeNodeResult(true, "interval-melodic:1");
    assert.equal(visible(), false, "mit der ersten Aufgabe ist die Begrüßung vorbei");
  });

  t.test("Rückkehr: Begrüßung in der Sprechblase nennt keine Pause und weicht dem nächsten Gedanken", {}, (ctx) => {
    const { dom } = setup(ctx, { "interval-melodic:1": [30, true] });
    sb.renderHomeStaff = () => {};
    sb.rotateMascotSlot = () => {};
    sb.renderHeroQuote("interval-melodic", false);
    const text = dom.el("heroQuoteText").textContent;
    assert.match(text, /wieder da/);
    assert.doesNotMatch(text, /\d|Tage|Woche/);
    sb.renderHeroQuote("interval-melodic", false);
    assert.equal(dom.el("heroQuoteText").textContent, text);
    sb.renderHeroQuote("interval-melodic", false, true);
    assert.notEqual(dom.el("heroQuoteText").textContent, text);
    sb.renderHeroQuote("interval-melodic", false);
    assert.notEqual(dom.el("heroQuoteText").textContent, text);
  });

  t.test("Rückkehr: drei Aufgaben aus der zuletzt geübten sicheren Stufe, sonst der Einstieg", {}, (ctx) => {
    const { state } = setup(ctx, { "chord-arp-up:2": [20, true], "interval-melodic:1": [12, true], "interval-harmonic:3": [9, false] });
    let plan = sb.buildHomeReturnPlan();
    assert.equal(plan.length, 3);
    assert.equal(plan.blocks.length, 1);
    assert.equal(plan.blocks[0].quota, 3);
    assert.equal(plan.blocks[0].nodeKey, "interval-melodic:1");
    state.profile.levelStats = { "interval-harmonic:3": state.profile.levelStats["interval-harmonic:3"] };
    plan = sb.buildHomeReturnPlan();
    assert.equal(plan.blocks[0].mode, "interval-harmonic");
    assert.equal(plan.blocks[0].level, sb.getDailyRoundAllowedLevels("interval-harmonic")[0]);
    state.profile.levelStats = {};
    state.settings.mode = "warmup";
    assert.equal(sb.buildHomeReturnPlan().blocks[0].mode, "interval-melodic");
  });

  t.test("Rückkehr: zählt nicht als Tagesrunde, Rückblick ohne Lob für Leichtes", { practiceStats: true }, (ctx) => {
    const { state, stats } = setup(ctx, { "interval-melodic:1": [12, true] });
    const plan = sb.buildHomeReturnPlan();
    const round = { active: true, plan, blockIdx: 0, done: 3, solved: 3, firstTry: 3, results: {}, blockStats: [{ done: 3, firstTry: 3 }] };
    sb.recordDailyRoundCompletion(round);
    assert.equal(stats.lastDailyRoundDay, "");
    assert.equal(stats.dailyRoundsCompleted, 0);
    const summary = sb.buildDailyRoundSummary(round, { completed: true });
    assert.equal(summary.isReturn, true);
    assert.ok(summary.notes.every(note => !/auf Anhieb/.test(note)), summary.notes.join());
    state.dailyRound = { ...round, done: 0 };
    assert.equal(sb.getDailyRoundHeaderText(), "Zum Ankommen • 1 / 3");
    assert.equal(sb.getListeningPauseBlocks(plan).length, 0);
  });
};
