/** Hörvergleich · Einstiege, Ergebnisansicht, Nachhören, Fokus-Rückgabe und Trennung vom Lernfortschritt. */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

module.exports = t => {
  const { assert, sb, getLex } = t;
  t.suite("hearing-comparison");
  const opts = {
    tier: "standard",
    lex: ["hearingComparisonSession", "_modalA11yOpenName", "_modalReturnFocusEl"]
  };
  const session = () => getLex("hearingComparisonSession");

  function setup(ctx) {
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    const dom = ctx.dom();
    const { el } = dom;
    sb.canUseHistory = () => false;
    el("welcomeOnboarding").classList.add("hidden");
    sb.setModalVisibility(null);
    const audio = { currentTime: 0, state: "running", outputLatency: 0.08 };
    const engine = getLex("audioEngine");
    engine.rawCtx = audio;
    engine.demoPianoBufferMap = {};
    engine.isInitialized = true;
    engine.isAudioUnlocked = () => audio.state === "running";
    engine.stopPlayback = () => { engine.playbackId++; };
    const played = [];
    let unlocks = 0;
    sb.prepareAudioNonBlocking = () => { unlocks++; };
    engine.playReferencePianoTriad = midis => {
      assert.ok(unlocks > played.length, "Audio direkt im Tipp freigeben");
      played.push([...midis]);
      return { startAt: audio.currentTime + 0.03, endAt: audio.currentTime + 1.65 };
    };
    const finishSound = () => {
      audio.currentTime += 2;
      timers.advance(200);
    };
    return { state, timers, dom, el, audio, engine, played, finishSound };
  }

  function makeRun(variant, day, targetScore, order = [7, 3, 0, 10, 4, 9, 1, 8, 6, 11, 5, 2]) {
    const plan = { planVersion: 1, variant, order: [...order] };
    const answers = plan.order.map((id, idx) => {
      const task = sb.getHearingComparisonTask(plan, id);
      return idx < targetScore ? task.quality : (task.quality === "major" ? "minor" : "major");
    });
    return { ...plan, day, answers };
  }

  t.test("Beide Einstiege zeigen identischen Status für leer, Tag 6, Tag 7, spätere Rückkehr und Paar", opts, ctx => {
    const { state, el } = setup(ctx);
    state.settings.language = "de";
    const today = sb.getLocalCalendarDayIndex();

    // 1. Ohne Ergebnis
    state.currentView = "space";
    sb.renderSpaceOverviewCard();
    const emptyState = sb.getHearingComparisonEntryState();
    assert.equal(emptyState.phase, "empty");
    assert.equal(emptyState.kind, "baseline");
    assert.equal(el("spaceHearingComparisonWrap").classList.contains("hidden"), false);
    assert.match(el("spaceHearingComparisonTitle").textContent, /Mein Hörvergleich/);
    assert.match(el("spaceHearingComparisonSub").textContent, /Dur und Moll/);
    const pathHtmlEmpty = sb.buildLearningPathHearingComparisonHtml();
    assert.ok(pathHtmlEmpty.includes(emptyState.prompt));
    assert.ok(pathHtmlEmpty.includes(emptyState.actionLabel));

    // 2. Tag 6 nach Basis: frühester Folgetermin sichtbar, Einzelwert auf Wunsch einsehbar, kein vorzeitiger zweiter Start
    const baseRun = makeRun("A", today - 6, 7);
    state.profile.hearingComparisons = { majorMinor: { baseline: baseRun } };
    sb.renderSpaceOverviewCard();
    const day6 = sb.getHearingComparisonEntryState();
    assert.equal(day6.phase, "waiting");
    assert.equal(day6.kind, "view");
    assert.ok(day6.prompt.includes(sb.formatHearingComparisonDay(today + 1)));
    assert.equal(el("spaceHearingComparisonSub").textContent, day6.spaceSub);
    assert.equal(sb.openHearingComparison("followUp"), false, "Kein vorzeitiger zweiter Start an Tag 6");
    assert.ok(sb.openHearingComparisonResult());
    assert.match(el("hearingComparisonHeading").textContent, /7 von 12/);
    assert.ok(el("hearingComparisonCards").innerHTML.includes(sb.formatHearingComparisonDay(today - 6)));
    assert.ok(!el("hearingComparisonCards").innerHTML.includes("Heute"), "Heute nur am Abschlusstag");
    sb.closeActiveModal();

    // 3. Tag 7: zweite Probe primär, erster Wert komplett verborgen (auch in Karten, Vorlesetexten & openResult)
    state.profile.hearingComparisons = { majorMinor: { baseline: makeRun("A", today - 7, 7) } };
    sb.renderSpaceOverviewCard();
    const day7 = sb.getHearingComparisonEntryState();
    assert.equal(day7.phase, "ready");
    assert.equal(day7.kind, "followUp");
    assert.equal(day7.hideBaseline, true);
    assert.ok(!day7.prompt.includes("7"));
    assert.ok(!day7.sub.includes("7"));
    assert.ok(!day7.spaceSub.includes("7"));
    assert.ok(!el("spaceHearingComparisonSub").textContent.includes("7"));
    const pathHtmlReady = sb.buildLearningPathHearingComparisonHtml();
    assert.ok(!pathHtmlReady.includes("7 von 12") && !pathHtmlReady.includes("7"));
    assert.equal(sb.openHearingComparisonResult(), false, "Basis-Ergebnis ab Tag 7 gesperrt");

    // 4. Spätere Rückkehr (z. B. 120 Tage später): kein Verfallsdatum
    state.profile.hearingComparisons = { majorMinor: { baseline: makeRun("A", today - 120, 7) } };
    const day120 = sb.getHearingComparisonEntryState();
    assert.equal(day120.phase, "ready");
    assert.equal(day120.kind, "followUp");

    // 5. Rückkehr in die App über Mitternacht schließt offene Basis-Ansicht sobald Tag 7 erreicht ist
    state.profile.hearingComparisons = { majorMinor: { baseline: makeRun("A", today - 6, 7) } };
    assert.ok(sb.openHearingComparisonResult());
    ctx.clock.advance(86400000);
    sb.onHearingComparisonForeground();
    assert.equal(session(), null, "Basis-Ansicht schließt bei Fälligkeit");
    assert.equal(sb.getOpenModalName(), null);
    assert.equal(sb.getHearingComparisonEntryState().phase, "ready");

    // 6. Vollständiges Paar: erneut öffnen zeigt dieselben Daten, keine automatische dritte Runde
    const nowDay = sb.getLocalCalendarDayIndex();
    const base = makeRun("A", nowDay - 10, 7);
    const follow = makeRun("B", nowDay - 2, 10, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
    state.profile.hearingComparisons = { majorMinor: { baseline: base, followUp: follow } };
    sb.renderSpaceOverviewCard();
    const completeState = sb.getHearingComparisonEntryState();
    assert.equal(completeState.phase, "complete");
    assert.equal(completeState.kind, "view");
    assert.equal(sb.openHearingComparison("followUp"), false, "Keine dritte Runde");
    assert.ok(sb.openHearingComparisonResult());
    const firstHtml = el("hearingComparisonCards").innerHTML;
    assert.ok(firstHtml.includes("7 von 12") && firstHtml.includes("10 von 12"));
    assert.ok(!firstHtml.includes("Heute"));
    sb.closeActiveModal();
    assert.ok(sb.openHearingComparisonResult());
    assert.equal(el("hearingComparisonCards").innerHTML, firstHtml);
    sb.closeActiveModal();
  });

  t.test("Alle Ergebnisfälle (DE/EN) inkl. 0/12, Singular, Plural, 12→12, 12→8 und Heute-Regel", opts, ctx => {
    const { state, el } = setup(ctx);
    const today = sb.getLocalCalendarDayIndex();

    state.settings.language = "de";
    assert.equal(sb.getHearingComparisonSummaryCopy(7, 10), "Beim zweiten Mal hast du 3 Akkorde mehr erkannt.");
    assert.equal(sb.getHearingComparisonSummaryCopy(7, 8), "Beim zweiten Mal hast du einen Akkord mehr erkannt.");
    assert.equal(sb.getHearingComparisonSummaryCopy(9, 9), "An beiden Tagen hast du 9 von 12 erkannt.");
    assert.equal(sb.getHearingComparisonSummaryCopy(0, 0), "An beiden Tagen war noch kein Akkord richtig.");
    assert.equal(sb.getHearingComparisonSummaryCopy(10, 8), "Beim zweiten Mal waren es 8 von 12.");
    assert.equal(sb.getHearingComparisonSummaryCopy(12, 12), "Beide Durchgänge waren vollständig richtig.");
    assert.equal(sb.getHearingComparisonSummaryCopy(12, 8), "Beim zweiten Mal waren es 8 von 12.");
    assert.equal(sb.getHearingComparisonSummaryCopy(5, 0), "Beim zweiten Mal war kein Akkord richtig.");
    assert.equal(sb.getHearingComparisonSummaryCopy(0, 1), "Beim zweiten Mal hast du einen Akkord mehr erkannt.");

    state.settings.language = "en";
    assert.equal(sb.getHearingComparisonSummaryCopy(7, 10), "The second time you recognized 3 more chords.");
    assert.equal(sb.getHearingComparisonSummaryCopy(7, 8), "The second time you recognized one more chord.");
    assert.equal(sb.getHearingComparisonSummaryCopy(9, 9), "On both days you recognized 9 of 12.");
    assert.equal(sb.getHearingComparisonSummaryCopy(0, 0), "Neither round had a correct chord yet.");
    assert.equal(sb.getHearingComparisonSummaryCopy(10, 8), "The second time it was 8 of 12.");
    assert.equal(sb.getHearingComparisonSummaryCopy(12, 12), "Both rounds were completely right.");
    assert.equal(sb.getHearingComparisonSummaryCopy(12, 8), "The second time it was 8 of 12.");
    assert.equal(sb.getHearingComparisonSummaryCopy(5, 0), "The second time none of the chords were right.");

    // „Heute“ nur am tatsächlichen Abschlusstag
    state.settings.language = "de";
    assert.equal(sb.formatHearingComparisonDateLabel(today, today), "Heute");
    assert.equal(sb.formatHearingComparisonDateLabel(today - 1, today), sb.formatHearingComparisonDay(today - 1));

    // Unvereinbare Planversionen: keine Differenz, sachliche Anzeige, „Neu beginnen“
    state.profile.hearingComparisons = {
      majorMinor: {
        baseline: { ...makeRun("A", today - 14, 7), planVersion: 0 },
        followUp: makeRun("B", today, 10, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11])
      }
    };
    assert.equal(sb.getHearingComparisonEntryState().phase, "incompatible");
    assert.ok(sb.openHearingComparisonResult());
    assert.match(el("hearingComparisonHeading").textContent, /Früheres Ergebnis/);
    assert.ok(!el("hearingComparisonHeading").textContent.includes("mehr"));
    assert.equal(el("hearingComparisonAction").textContent, "Neu beginnen");
    sb.closeActiveModal();
  });

  t.test("Nachhören rekonstruiert ersten Fehler aus Originalplan, verdeckt Lösung und vergleicht auf demselben Grundton", opts, ctx => {
    const { state, el, played, finishSound } = setup(ctx);
    state.settings.language = "de";
    const today = sb.getLocalCalendarDayIndex();
    // Beispielprofil aus stage-3.md: Plan A, order [7, 3, 0, ...], erster Fehler ist Index 1 -> ID 3 (Es-Dur: 51, 55, 58), damals als minor beantwortet
    const base = {
      planVersion: 1, variant: "A", day: today - 10,
      order: [7, 3, 0, 10, 4, 9, 1, 8, 6, 11, 5, 2],
      answers: ["major", "minor", "minor", "major", "minor", "major", "minor", "minor", "minor", "major", "major", "minor"]
    };
    const follow = makeRun("B", today, 10, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
    state.profile.hearingComparisons = { majorMinor: { baseline: base, followUp: follow } };
    const savedPairBefore = JSON.stringify(state.profile.hearingComparisons);

    assert.ok(sb.openHearingComparisonResult());
    assert.equal(el("hearingComparisonAction").textContent, "Früheren Akkord noch einmal hören");

    // Nachhören starten -> spielt exakt [51, 55, 58]
    assert.ok(sb.startHearingComparisonReview());
    assert.equal(session().phase, "review-playing");
    assert.deepStrictEqual(played[0], [51, 55, 58]);
    assert.equal(el("hearingComparisonMajor").disabled, true);
    assert.equal(el("hearingComparisonReveal").innerHTML, "", "Vor Wahl keine Auflösung im DOM");
    assert.equal(el("hearingComparisonReveal").classList.contains("hidden"), true);

    // Unterbrechung während Nachhören stoppt nur Klang, kein automatischer Neustart, Paar unverändert
    sb.interruptHearingComparison();
    assert.equal(session().phase, "review-paused");
    assert.equal(JSON.stringify(state.profile.hearingComparisons), savedPairBefore);
    assert.equal(el("hearingComparisonReveal").innerHTML, "");

    // Erneut abspielen und ausklingen lassen
    sb.playHearingComparisonReviewChord();
    assert.equal(session().phase, "review-playing");
    assert.deepStrictEqual(played[1], [51, 55, 58]);
    finishSound();
    assert.equal(session().phase, "review-answer");
    assert.equal(el("hearingComparisonMajor").disabled, false);

    // Vor der Wahl: weder frühere Antwort („Moll“) noch Lösung („Dur“) irgendwo als Auflösung verraten
    assert.equal(el("hearingComparisonReveal").innerHTML, "");
    assert.ok(!el("hearingComparisonHeading").textContent.includes("Dur") && !el("hearingComparisonHeading").textContent.includes("Moll"));

    // Antwort wählen + sofortigen Doppeltipp abblocken
    sb.answerHearingComparison("major");
    sb.answerHearingComparison("minor");
    assert.equal(session().phase, "review-compare");
    assert.equal(session().review.currentAnswer, "major", "Doppeltipp ändert Antwort nicht");

    // Jetzt werden frühere Antwort (Moll), jetzige Antwort (Dur) und Lösung (Dur) gezeigt
    const reveal = el("hearingComparisonReveal").innerHTML;
    assert.ok(reveal.includes("Moll") && reveal.includes("Dur"));
    assert.match(reveal, /Damals/);
    assert.match(reveal, /Gerade gewählt/);
    assert.match(reveal, /Dieser Akkord/);

    // Freier Vergleich auf exakt demselben Grundton 51 (Es-Dur und Es-Moll)
    sb.playHearingComparisonCompare("major");
    assert.deepStrictEqual(played[2], [51, 55, 58]);
    sb.playHearingComparisonCompare("minor");
    assert.deepStrictEqual(played[3], [51, 54, 58]);
    sb.interruptHearingComparison();
    assert.equal(session().phase, "review-compare");
    assert.equal(session().playback, null);
    assert.equal(JSON.stringify(state.profile.hearingComparisons), savedPairBefore);

    // Zurück zum Ergebnis
    sb.backToHearingComparisonResult();
    assert.equal(session().phase, "result");
    sb.closeActiveModal();
  });

  t.test("Fehlerfreie Basis (12→12 und 12→8) bietet freie Klangwahl ohne Fehlerbehauptung", opts, ctx => {
    const { state, el, played } = setup(ctx);
    state.settings.language = "de";
    const today = sb.getLocalCalendarDayIndex();
    const base = makeRun("A", today - 9, 12);
    const follow = makeRun("B", today, 8, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
    state.profile.hearingComparisons = { majorMinor: { baseline: base, followUp: follow } };

    assert.ok(sb.openHearingComparisonResult());
    assert.equal(el("hearingComparisonHeading").textContent, "Beim zweiten Mal waren es 8 von 12.");
    assert.equal(el("hearingComparisonAction").textContent, "Dur und Moll frei vergleichen");
    assert.ok(sb.startHearingComparisonReview());
    assert.equal(session().phase, "free-compare");
    assert.ok(!el("hearingComparisonMessage").textContent.includes("Fehler"));
    sb.playHearingComparisonCompare("major");
    assert.deepStrictEqual(played[0], [48, 52, 55]);
    sb.cycleHearingComparisonFreeRoot();
    sb.playHearingComparisonCompare("minor");
    assert.deepStrictEqual(played[1], [49, 52, 56]);
    sb.closeActiveModal();
  });

  t.test("Lernpfad-Einstieg, Zugabe-Regel, Weiterüben, Neu beginnen mit Abbruch/Rückgängig und Fokus-Rückgabe", opts, ctx => {
    const { state, el, finishSound } = setup(ctx);
    state.settings.language = "de";
    const today = sb.getLocalCalendarDayIndex();
    const base = makeRun("A", today - 10, 7);
    const follow = makeRun("B", today, 10, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
    state.profile.hearingComparisons = { majorMinor: { baseline: base, followUp: follow } };

    // Im Konto keine Zugabe (falsche Rücknavigation „Zurück zum Lernpfad“), im Lernpfad schon
    state.currentView = "space";
    assert.ok(sb.openHearingComparisonResult());
    assert.equal(el("hearingComparisonEncore").classList.contains("hidden"), true);
    sb.closeActiveModal();

    state.currentView = "path-detail";
    state.learningPathViewId = "songs-by-ear";
    assert.ok(sb.openHearingComparisonResult());
    assert.equal(el("hearingComparisonEncore").classList.contains("hidden"), false);

    // „Neu beginnen“ erklärt vorab, dass erst 12 Antworten ersetzen; Abbruch behält altes Paar
    const beforeReplace = JSON.stringify(state.profile.hearingComparisons);
    assert.ok(sb.restartHearingComparisonFromResult());
    assert.equal(session().kind, "replace");
    assert.equal(session().phase, "intro");
    assert.match(el("hearingComparisonMessage").textContent, /zwölf vollständigen Antworten/);
    sb.closeActiveModal();
    assert.equal(JSON.stringify(state.profile.hearingComparisons), beforeReplace);

    // Fokus-Rückgabe an auslösenden Einstieg, auch wenn das ursprüngliche Element ersetzt wurde
    let focusedReplacement = false;
    const oldTrigger = {
      id: "pathHearingComparisonBtn",
      dataset: { hcEntry: "path" },
      isConnected: false,
      focus() {}
    };
    const newTrigger = {
      id: "pathHearingComparisonBtn",
      dataset: { hcEntry: "path" },
      isConnected: true,
      closest: () => null,
      focus() { focusedReplacement = true; }
    };
    const origGetById = sb.document.getElementById;
    sb.document.activeElement = oldTrigger;
    assert.ok(sb.openHearingComparisonResult());
    sb.document.getElementById = id => (id === "pathHearingComparisonBtn" ? newTrigger : origGetById(id));
    sb.closeActiveModal();
    sb.document.getElementById = origGetById;
    assert.equal(focusedReplacement, true, "Fokus kehrt nach Karten-Aktualisierung zum Einstieg zurück");

    // Nach Schließen im Toast ausgelöstes Rückgängig aktualisiert die Einstiegszeile im Konto
    let undoFn = null;
    sb.showUndoToast = (_, action) => { undoFn = action; };
    state.currentView = "space";
    sb.renderSpaceOverviewCard();
    assert.ok(sb.openHearingComparison("replace"));
    sb.startHearingComparison();
    for (let i = 0; i < 12; i++) {
      finishSound();
      sb.answerHearingComparison("major");
    }
    assert.equal(session().phase, "result");
    assert.match(el("spaceHearingComparisonSub").textContent, /Zweiter Durchgang ab/);
    sb.closeActiveModal();
    assert.ok(typeof undoFn === "function");
    undoFn();
    assert.deepStrictEqual(JSON.parse(JSON.stringify(state.profile.hearingComparisons)), JSON.parse(beforeReplace));
    assert.equal(el("spaceHearingComparisonSub").textContent, sb.getHearingComparisonEntryState().spaceSub);

    // Weiterüben startet eine reguläre Übung
    assert.ok(sb.openHearingComparisonResult());
    assert.ok(sb.continuePracticeFromHearingComparison());
    assert.equal(state.currentView, "exercise");
    assert.equal(state.settings.mode, "interval-chords");
    sb.switchView("home");
  });

  t.test("Dur/Moll: „Weiterüben“ beginnt beim Einstieg „Dur oder Moll“, wer weiter ist, übt Stufe 1", opts, ctx => {
    const { state, el } = setup(ctx);
    state.settings.language = "de";
    const today = sb.getLocalCalendarDayIndex();
    const mastered = [30, 0xFFFFF, sb.getLevelStatsDay(), 3, 1, 0, 0, 0];
    const started = [5, 0b11111, sb.getLevelStatsDay(), 1, 0, 0, 0, 0];
    /** Öffnet das Ergebnis in dieser Ansicht und tippt „Weiterüben“ → [Hinweistext, gestartete Übung, Stufe] */
    const goOn = (view, levelStats, series) => {
      state.profile.levelStats = levelStats;
      state.profile.hearingComparisons = { majorMinor: series };
      state.learningPathRun = null;
      state.currentView = view;
      state.learningPathViewId = "songs-by-ear";
      assert.ok(sb.openHearingComparisonResult());
      const note = el("hearingComparisonNote").textContent;
      assert.ok(sb.continuePracticeFromHearingComparison());
      assert.equal(state.currentView, "exercise");
      return [note, state.settings.mode, Number(state.settings.chordDifficulty)];
    };
    const entryNote = /„Weiterüben“ öffnet den Einstieg „Dur oder Moll“\.$/;
    const levelNote = /„Weiterüben“ öffnet „Akkorde gleichzeitig“ \(Stufe 1\)/;
    const check = ([note, mode, level], expectedNote, expectedMode, expectedLevel) => {
      assert.match(note, expectedNote);
      assert.deepEqual([mode, level], [expectedMode, expectedLevel]);
    };

    const afterFirst = { baseline: makeRun("A", today, 7), followUp: null };
    const afterSecond = { baseline: makeRun("A", today - 10, 7), followUp: makeRun("B", today, 10) };
    for (const series of [afterFirst, afterSecond]) {
      // Aus dem Konto: gleichzeitiger Klang wie im Hörvergleich
      check(goOn("space", {}, series), entryNote, "interval-chords", 6);
      assert.equal(state.exerciseReturnView, "space");
      check(goOn("space", { "interval-chords:6": started }, series), entryNote, "interval-chords", 6);
      check(goOn("space", { "interval-chords:6": mastered }, series), levelNote, "interval-chords", 1);
      check(goOn("space", { "interval-chords:1": started }, series), levelNote, "interval-chords", 1);

      // Aus dem Lernpfad: sein erster Schritt, danach der mit gleichzeitigem Klang
      check(goOn("path-detail", {}, series), entryNote, "chord-arp-up", 6);
      assert.equal(state.learningPathRun.stepKey, "chord-arp-up:6");
      check(goOn("path-detail", { "chord-arp-up:6": mastered }, series), levelNote, "interval-chords", 1);
      assert.equal(state.learningPathRun.stepKey, "interval-chords:1");
    }
    sb.switchView("home");
  });

  t.test("Strikte Trennung: vollständiger Vergleich samt Nachhören lässt alle regulären Lern- und Profilwerte unverändert", opts, ctx => {
    const { state, finishSound } = setup(ctx);
    // Realistische reguläre Lernwerte vorbefüllen
    state.profile.levelStats = {
      "interval-chords:1": { attempts: 18, firstTry: 14, lastDay: "2026-12-18", recent: [1, 1, 0, 1], mastered: false, nextReviewDay: "2026-12-24" }
    };
    state.profile.weakItems = { "interval-chords:min": { weight: 3.2, lastSeen: 20805 } };
    state.profile.learningPath = { activeId: "songs-by-ear", startedDay: "2026-12-10" };
    state.profile.achievements = {
      unlocked: { first_step: "2026-12-10" },
      stats: {
        totalCorrect: 42,
        currentStreak: 4,
        bestStreak: 6,
        practiceDays: ["2026-12-18", "2026-12-19", "2026-12-20"],
        dailyCounts: { "2026-12-20": 15 },
        practiceSeconds: 980,
        dailyRoundsCompleted: 3
      }
    };
    state.profile.examHistory = [{ category: "chords", preset: "chords_l1", pct: 85, day: "2026-12-19" }];
    sb.saveUserProfile(state.profile);

    const snapshotRegular = () => {
      const copy = JSON.parse(JSON.stringify(state.profile));
      delete copy.hearingComparisons;
      return JSON.stringify({
        profile: copy,
        stats: state.stats,
        learningPathRun: state.learningPathRun,
        dailyRound: state.dailyRound
      });
    };
    const before = snapshotRegular();

    // Durchgang 1 (absichtlich mit Fehlern, damit Nachhören greift)
    state.currentView = "space";
    assert.ok(sb.openHearingComparison("baseline"));
    sb.startHearingComparison();
    for (let i = 0; i < 12; i++) {
      finishSound();
      sb.answerHearingComparison("minor");
    }
    assert.equal(session().phase, "result");
    sb.closeActiveModal();
    assert.equal(snapshotRegular(), before, "Nach Durchgang 1 reguläre Daten unverändert");

    // 8 Tage später: Durchgang 2 + Nachhören + freier Vergleich
    ctx.clock.advance(8 * 86400000);
    assert.ok(sb.openHearingComparison("followUp"));
    sb.startHearingComparison();
    for (let i = 0; i < 12; i++) {
      finishSound();
      sb.answerHearingComparison("major");
    }
    assert.equal(session().phase, "result");
    const pairSnapshot = JSON.stringify(state.profile.hearingComparisons);

    assert.ok(sb.startHearingComparisonReview());
    finishSound();
    assert.equal(session().phase, "review-answer");
    sb.answerHearingComparison("major");
    assert.equal(session().phase, "review-compare");
    sb.playHearingComparisonCompare("major");
    finishSound();
    sb.playHearingComparisonCompare("minor");
    finishSound();
    sb.closeActiveModal();

    assert.equal(JSON.stringify(state.profile.hearingComparisons), pairSnapshot, "Nachhören verändert gespeichertes Paar nicht");
    assert.equal(snapshotRegular(), before, "Nach vollständigem Vergleich + Nachhören alle regulären Lernwerte unverändert");
  });

  t.test("Deaktivierte Schalter blenden Einstiege bzw. Zugabe aus und erhalten vorhandene Daten", { tier: "standard" }, () => {
    const src = fs.readFileSync(path.join(__dirname, "../../js/hearing-comparison.js"), "utf8")
      .replace("const HEARING_COMPARISON_ENABLED = true;", "const HEARING_COMPARISON_ENABLED = false;");
    const hiddenClasses = new Set();
    const wrap = {
      classList: { toggle(cls, flag) { if (flag) hiddenClasses.add(cls); else hiddenClasses.delete(cls); } }
    };
    const existingData = { majorMinor: { baseline: { day: 20808, planVersion: 1, variant: "A", order: [0,1,2,3,4,5,6,7,8,9,10,11], answers: Array(12).fill("major") } } };
    const box = vm.createContext({
      state: { currentView: "path-detail", profile: { hearingComparisons: existingData } },
      document: { getElementById: id => (id === "spaceHearingComparisonWrap" ? wrap : null) },
      tr: de => de, tf: de => de, escapeHtml: s => s,
      getLocalCalendarDayIndex: () => 20808,
      MUSICAL_ENCORE_ENABLED: false,
      openMusicalEncore: () => {}
    });
    vm.runInContext(src, box);
    assert.equal(box.getHearingComparisonEntryState().enabled, false);
    assert.equal(box.buildLearningPathHearingComparisonHtml(), "");
    box.renderSpaceHearingComparison();
    assert.equal(hiddenClasses.has("hidden"), true);
    assert.equal(box.openHearingComparison("baseline"), false);
    assert.equal(box.openHearingComparisonResult(), false);
    assert.equal(box.canOfferHearingComparisonEncore(), false);
    assert.deepStrictEqual(box.state.profile.hearingComparisons, existingData, "Vorhandene Daten bleiben erhalten");
  });

  t.test("Wechsel zur Fälligkeit bei geöffneter App schließt Basis-Ergebnis, aktualisiert beide Einstiege und schützt Fokus & History", opts, ctx => {
    const { state, timers, el, finishSound } = setup(ctx);
    state.settings.language = "de";
    state.currentView = "path-detail";
    state.learningPathViewId = "songs-by-ear";
    // Abschluss am 21.12.2026: bis 27.12. gesperrt, ab 28.12. offen
    ctx.clock.set(new Date(2026, 11, 21, 12, 0).getTime());
    sb.renderSpaceOverviewCard();
    assert.ok(sb.openHearingComparisonFromEntry());
    sb.startHearingComparison();
    for (let i = 0; i < 12; i++) {
      finishSound();
      sb.answerHearingComparison("major");
    }
    assert.equal(session().kind, "baseline");
    assert.equal(session().phase, "result");
    assert.match(el("hearingComparisonHeading").textContent, /6 von 12/);

    // Bis einschließlich 27.12. 23:59 bleibt die Basis-Ansicht zulässig und die Folge gesperrt
    ctx.clock.set(new Date(2026, 11, 27, 23, 59, 50).getTime());
    sb.onHearingComparisonForeground();
    assert.equal(session().phase, "result");
    assert.equal(sb.getHearingComparisonEntryState().phase, "waiting");
    assert.ok(sb.getHearingComparisonEntryState().prompt.includes("28."));

    // Mitternacht bei geöffneter App (ohne Hintergrundwechsel): Timer schließt offene Basis-Ansicht (auch kind="baseline"!)
    timers.advance(15000);
    assert.equal(session(), null, "Offene Basis-Ansicht schließt pünktlich zur Fälligkeit bei geöffneter App");
    assert.equal(sb.getOpenModalName(), null);
    assert.equal(sb.getHearingComparisonEntryState().phase, "ready");
    assert.equal(el("spaceHearingComparisonSub").textContent, sb.getHearingComparisonEntryState().spaceSub);
    assert.ok(!el("spaceHearingComparisonSub").textContent.includes("6"));

    // Start über den anderen Einstieg (space) -> „Später“ lässt normales Üben sofort zu
    state.currentView = "space";
    assert.ok(sb.openHearingComparisonFromEntry());
    assert.equal(session().kind, "followUp");
    assert.equal(session().phase, "intro");
    sb.closeActiveModal();
    assert.equal(session(), null);
    assert.equal(sb.getHearingComparisonEntryState().phase, "ready");

    // Zweiten Durchgang über space abschließen -> im Ergebnis auf „Neu beginnen“ behält Fokus im Dialog
    assert.ok(sb.openHearingComparisonFromEntry());
    sb.startHearingComparison();
    for (let i = 0; i < 12; i++) {
      finishSound();
      sb.answerHearingComparison("minor");
    }
    assert.equal(session().phase, "result");
    const statusEl = el("hearingComparisonStatus");
    let statusFocused = false;
    statusEl.focus = () => { statusFocused = true; };
    sb.document.activeElement = sb.document.body;
    assert.ok(sb.restartHearingComparisonFromResult());
    assert.equal(session().phase, "intro");
    assert.equal(statusFocused, true, "Fokus bleibt beim Wechsel zu „Neu beginnen“ im Dialog");
    sb.closeActiveModal();

    // History-Bereinigung bei Übergang zu Weiterüben und Zugabe
    const replaced = [];
    const origReplace = sb.replaceAppHistory;
    const origHist = sb.window.history;
    sb.replaceAppHistory = m => replaced.push(m);
    sb.window.history = { state: { modal: "hearingComparison" } };
    try {
      state.currentView = "path-detail";
      state.learningPathViewId = "other-path";
      assert.equal(sb.canOfferHearingComparisonEncore(), false, "Zugabe nur in songs-by-ear");
      state.learningPathViewId = "songs-by-ear";
      assert.ok(sb.openHearingComparisonResult());
      assert.ok(sb.openEncoreFromHearingComparison());
      assert.deepStrictEqual(replaced, ["dailyRound"]);
      sb.setModalVisibility(null);

      replaced.length = 0;
      state.currentView = "space";
      assert.ok(sb.openHearingComparisonResult());
      assert.ok(sb.continuePracticeFromHearingComparison());
      assert.deepStrictEqual(replaced, [null]);
      sb.switchView("home");
    } finally {
      sb.replaceAppHistory = origReplace;
      sb.window.history = origHist;
    }
  });

  t.test("Nachhören mit Plan B, Notations-Einstellung intl/de, später Rückgängig-Toast und vollständige Abschaltbarkeit", opts, ctx => {
    const { state, el, played, finishSound } = setup(ctx);
    state.settings.language = "de";
    const today = sb.getLocalCalendarDayIndex();
    // Basis in Plan B: erster Fehler bei Index 2 -> ID 5 (F3 = 53; Plan B: ID 5 ist Moll -> [53, 56, 60])
    const orderB = [0, 1, 5, 2, 3, 4, 6, 7, 8, 9, 10, 11];
    const planB = { planVersion: 1, variant: "B", order: orderB };
    const answersB = orderB.map((id, idx) => {
      const q = sb.getHearingComparisonTask(planB, id).quality;
      return idx === 2 ? (q === "major" ? "minor" : "major") : q;
    });
    const baseB = { ...planB, day: today - 10, answers: answersB };
    const followA = makeRun("A", today, 10, [11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0]);
    state.profile.hearingComparisons = { majorMinor: { baseline: baseB, followUp: followA } };
    const expectedMistake = sb.getHearingComparisonTask(planB, 5);
    assert.equal(expectedMistake.quality, "minor");
    assert.deepStrictEqual([...expectedMistake.midis], [53, 56, 60]);

    assert.ok(sb.openHearingComparisonResult());
    assert.ok(sb.startHearingComparisonReview());
    assert.deepStrictEqual(played[0], [53, 56, 60], "Exakte MIDI-Töne des ersten Fehlers aus Plan B");
    finishSound();
    sb.answerHearingComparison("minor");
    sb.playHearingComparisonCompare("major");
    assert.deepStrictEqual(played[1], [53, 57, 60], "Dur auf demselben Grundton F3");
    sb.playHearingComparisonCompare("minor");
    assert.deepStrictEqual(played[2], [53, 56, 60], "Moll auf demselben Grundton F3");
    sb.closeActiveModal();

    // Notations-Einstellung bei freier Klangwahl (DE vs. International)
    state.profile.notation = "de";
    assert.equal(sb.formatHearingComparisonRootName(11), "H");
    assert.equal(sb.formatHearingComparisonRootName(10), "B");
    state.profile.notation = "intl";
    assert.equal(sb.formatHearingComparisonRootName(11), "B");
    assert.equal(sb.formatHearingComparisonRootName(10), "B♭");
    state.profile.notation = "de";

    // Rückgängig aus Toast einer geschlossenen replace-Session aktualisiert ein zwischenzeitlich neu geöffnetes Ergebnisfenster
    let undoFn = null;
    sb.showUndoToast = (_, fn) => { undoFn = fn; };
    state.currentView = "space";
    assert.ok(sb.openHearingComparison("replace"));
    sb.startHearingComparison();
    for (let i = 0; i < 12; i++) {
      finishSound();
      sb.answerHearingComparison("major");
    }
    sb.closeActiveModal();
    assert.ok(sb.openHearingComparisonResult());
    assert.equal(session().phase, "result");
    undoFn();
    assert.equal(session().phase, "restored", "Neu geöffnetes Modal übernimmt Wiederherstellung aus Toast");
    assert.deepStrictEqual(JSON.parse(JSON.stringify(state.profile.hearingComparisons.majorMinor.baseline)), baseB);
    sb.closeActiveModal();

    // Abschaltbarkeit: showProgressHints = false lässt beide Hörvergleich-Einstiege intakt
    state.profile.showProgressHints = false;
    sb.renderSpaceOverviewCard();
    assert.equal(el("spaceHearingComparisonWrap").classList.contains("hidden"), false);
    assert.ok(sb.buildLearningPathHearingComparisonHtml().includes("pathHearingComparisonBtn"));
    state.profile.showProgressHints = true;

    // Abschaltbarkeit mit gespeichertem Paar: deaktivieren -> Profil sichern/reaktivieren -> Paar bleibt intakt
    const pairSnapshot = JSON.parse(JSON.stringify(state.profile.hearingComparisons));
    const disabledSrc = fs.readFileSync(path.join(__dirname, "../../js/hearing-comparison.js"), "utf8")
      .replace("const HEARING_COMPARISON_ENABLED = true;", "const HEARING_COMPARISON_ENABLED = false;");
    const hiddenClasses = new Set();
    const wrap = { classList: { toggle(cls, flag) { if (flag) hiddenClasses.add(cls); else hiddenClasses.delete(cls); } } };
    const box = vm.createContext({
      state: { currentView: "path-detail", learningPathViewId: "songs-by-ear", profile: { hearingComparisons: JSON.parse(JSON.stringify(pairSnapshot)) } },
      document: { getElementById: id => (id === "spaceHearingComparisonWrap" ? wrap : null) },
      tr: de => de, tf: de => de, escapeHtml: s => s,
      getLocalCalendarDayIndex: () => today,
      MUSICAL_ENCORE_ENABLED: true,
      openMusicalEncore: () => {}
    });
    vm.runInContext(disabledSrc, box);
    assert.equal(box.getHearingComparisonEntryState().enabled, false);
    assert.equal(box.buildLearningPathHearingComparisonHtml(), "");
    box.renderSpaceHearingComparison();
    assert.equal(hiddenClasses.has("hidden"), true);
    assert.deepStrictEqual(box.state.profile.hearingComparisons, pairSnapshot);
    // Nach Reaktivierung + regulärem Speichern ist das gespeicherte Paar weiter vollständig vorhanden
    assert.ok(sb.saveUserProfile(state.profile));
    assert.deepStrictEqual(JSON.parse(JSON.stringify(sb.loadUserProfile().hearingComparisons)), pairSnapshot);
    assert.equal(sb.getHearingComparisonEntryState().phase, "complete");
  });

  t.test("Zweites Thema (Kleine und große Terz): Einstiege, Aufwärts-Wiedergabe, Nachhören, Weiterüben und Einzel-Abschaltbarkeit", opts, ctx => {
    const { state, timers, el, audio, engine } = setup(ctx);
    state.settings.language = "de";
    const playedIntervals = [];
    engine.playReferencePianoInterval = midis => {
      playedIntervals.push([...midis]);
      return { startAt: audio.currentTime + 0.03, endAt: audio.currentTime + 2.05 };
    };
    const finishIntervalSound = () => {
      audio.currentTime += 2.5;
      timers.advance(250);
    };
    const today = sb.getLocalCalendarDayIndex();
    state.currentView = "space";
    sb.renderSpaceOverviewCard();

    // Beide Einstiege zeigen das zweite Thema
    assert.equal(el("spaceHearingComparisonThirdsBtn").classList.contains("hidden"), false);
    assert.match(el("spaceHearingComparisonThirdsTitle").textContent, /Kleine und große Terz/);
    const pathThirdsHtml = sb.buildLearningPathHearingComparisonHtml("minorMajorThird");
    assert.ok(pathThirdsHtml.includes("pathHearingComparisonThirdsBtn"));
    assert.ok(pathThirdsHtml.includes("data-hc-topic=\"minorMajorThird\""));

    // Durchgang 1 über minorMajorThird (spielt ausschließlich playReferencePianoInterval)
    assert.ok(sb.openHearingComparisonFromEntry(null, "minorMajorThird"));
    assert.equal(session().topic, "minorMajorThird");
    assert.equal(el("hearingComparisonMajor").textContent, "Kleine Terz");
    assert.equal(el("hearingComparisonMinor").textContent, "Große Terz");
    sb.startHearingComparison();
    for (let i = 0; i < 12; i++) {
      finishIntervalSound();
      assert.equal(session().phase, "answer");
      sb.answerHearingComparison("minor3");
    }
    assert.equal(session().phase, "result");
    assert.equal(playedIntervals.length, 12);
    assert.ok(playedIntervals.every(m => m.length === 2 && m[1] > m[0] && (m[1] - m[0] === 3 || m[1] - m[0] === 4)));
    assert.equal(state.profile.hearingComparisons.majorMinor, undefined, "Dur/Moll bleibt unberührt");
    sb.closeActiveModal();

    // 7 Tage später: Durchgang 2 + Nachhören + freier Vergleich auf demselben Startton
    ctx.clock.advance(7 * 86400000);
    assert.equal(sb.getHearingComparisonEntryState(undefined, undefined, "minorMajorThird").phase, "ready");
    assert.ok(sb.openHearingComparisonFromEntry(null, "minorMajorThird"));
    sb.startHearingComparison();
    for (let i = 0; i < 12; i++) {
      finishIntervalSound();
      sb.answerHearingComparison("major3");
    }
    assert.equal(session().phase, "result");
    const baseThirds = state.profile.hearingComparisons.minorMajorThird.baseline;
    const expectedMistake = sb.evaluateHearingComparison(baseThirds, "minorMajorThird").mistakes[0];
    assert.ok(expectedMistake);
    const beforeReview = playedIntervals.length;
    assert.ok(sb.startHearingComparisonReview());
    assert.deepStrictEqual(playedIntervals[beforeReview], [...expectedMistake.midis], "Exaktes erstes verwechseltes Intervall aufwärts");
    finishIntervalSound();
    assert.equal(session().phase, "review-answer");
    assert.equal(el("hearingComparisonReveal").innerHTML, "", "Vor Antwort keine Lösung im DOM");
    sb.answerHearingComparison("major3");
    assert.equal(session().phase, "review-compare");
    assert.match(el("hearingComparisonReveal").innerHTML, /Dieses Intervall/);

    const root = expectedMistake.midis[0];
    const c1 = playedIntervals.length;
    sb.playHearingComparisonCompare("minor3");
    assert.deepStrictEqual(playedIntervals[c1], [root, root + 3]);
    const c2 = playedIntervals.length;
    sb.playHearingComparisonCompare("major3");
    assert.deepStrictEqual(playedIntervals[c2], [root, root + 4]);

    // Zugabe nur in theory-ear-1, Weiterüben startet interval-melodic Stufe 11
    sb.backToHearingComparisonResult();
    state.currentView = "path-detail";
    state.learningPathViewId = "songs-by-ear";
    assert.equal(sb.canOfferHearingComparisonEncore("minorMajorThird"), false);
    state.learningPathViewId = "theory-ear-1";
    assert.equal(sb.canOfferHearingComparisonEncore("minorMajorThird"), true);
    assert.ok(sb.continuePracticeFromHearingComparison());
    assert.equal(state.currentView, "exercise");
    assert.equal(state.settings.mode, "interval-melodic");
    assert.equal(Number(state.settings.intervalDifficulty), 11);
    sb.switchView("home");

    // Einzel-Abschaltbarkeit über HEARING_COMPARISON_THIRDS_ENABLED = false lässt Dur/Moll aktiv und erhält Terz-Daten
    const thirdsOffSrc = fs.readFileSync(path.join(__dirname, "../../js/hearing-comparison.js"), "utf8")
      .replace("const HEARING_COMPARISON_THIRDS_ENABLED = true;", "const HEARING_COMPARISON_THIRDS_ENABLED = false;");
    const box = vm.createContext({
      state: { currentView: "space", profile: { hearingComparisons: JSON.parse(JSON.stringify(state.profile.hearingComparisons)) } },
      document: { getElementById: () => null },
      tr: de => de, tf: de => de, escapeHtml: s => s,
      getLocalCalendarDayIndex: () => today,
      getHearingComparisonStatus: sb.getHearingComparisonStatus,
      isCompleteHearingComparison: sb.isCompleteHearingComparison
    });
    vm.runInContext(thirdsOffSrc, box);
    assert.equal(box.getHearingComparisonEntryState(undefined, today, "majorMinor").enabled, true);
    assert.equal(box.getHearingComparisonEntryState(undefined, today, "minorMajorThird").enabled, false);
    assert.equal(box.buildLearningPathHearingComparisonHtml("minorMajorThird"), "");
    assert.ok(box.state.profile.hearingComparisons.minorMajorThird.followUp, "Terz-Daten bleiben erhalten");
  });
};
