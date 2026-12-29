// In der Zugabe selbst heraushören (js/ending-quiz.js): letzter Akkord und erste Terz, Phrasen, Angebot, Ablauf, Abbruch und Rückkehr.
"use strict";

const { installAudioSpy } = require("./lib/audio-spy.js");
const { createRng } = require("./lib/isolation.js");

module.exports = t => {
  const { assert, sb, getLex } = t;
  t.suite("ending-quiz");
  const opts = { tier: "standard", lex: ["encoreSession", "encoreFromPath", "encoreTopic", "encoreIndex", "_modalA11yOpenName", "_modalReturnFocusEl"] };
  const phrases = getLex("ENDING_PHRASES");
  const openings = getLex("OPENING_PHRASES");
  const noteToMidi = getLex("noteToMidi");
  const pitchClass = note => ((note % 12) + 12) % 12;
  const plain = value => JSON.parse(JSON.stringify(value));

  // ---------- Musikalische Prüfung der Phrasen ----------

  t.test("Phrasen: beide Fassungen sind bis auf die Terz des letzten Akkords gleich", { tier: "fast" }, () => {
    assert.ok(phrases.length >= 6 && phrases.length <= 8);
    for (const phrase of phrases) {
      const major = plain(sb.buildEndingPhrase(phrase, "major"));
      const minor = plain(sb.buildEndingPhrase(phrase, "minor"));
      assert.deepEqual(major.slice(0, -1), minor.slice(0, -1), phrase.id);
      const [a, b] = [major.at(-1), minor.at(-1)];
      assert.deepEqual({ ...a, notes: 0 }, { ...b, notes: 0 }, `${phrase.id}: Zeit, Dauer und Anschlag`);
      const changed = a.notes.map((note, i) => [note, b.notes[i]]).filter(([x, y]) => x !== y);
      assert.deepEqual(changed, [[phrase.root + 4, phrase.root + 3]], phrase.id);
      assert.deepEqual([...new Set(a.notes.map(n => pitchClass(n - phrase.root)))].sort((x, y) => x - y), [0, 4, 7]);
      assert.deepEqual([...new Set(b.notes.map(n => pitchClass(n - phrase.root)))].sort((x, y) => x - y), [0, 3, 7]);
    }
  });

  t.test("Phrasen: vor dem Schluss erklingt keine der beiden Terzen, Dur- und Mollfarbe sind im Vorrat gemischt", { tier: "fast" }, () => {
    const triad = (notes, third) => notes.some(root => [0, third, 7].every(step => notes.some(n => pitchClass(n - root - step) === 0)));
    const colors = { major: 0, minor: 0 };
    for (const phrase of phrases) {
      const lead = sb.buildEndingPhrase(phrase, "major").slice(0, -1);
      for (const event of lead) for (const note of event.notes) {
        assert.ok(![3, 4].includes(pitchClass(note - phrase.root)), `${phrase.id}: Ton ${note} nimmt eine Terz vorweg`);
      }
      // Erster vollständiger Dreiklang der Phrase, auch wenn er gebrochen erklingt
      const bars = [];
      for (const [pos, , notes] of phrase.chords) {
        const key = Math.floor(pos / (["waltz", "habanera", "jig"].includes(phrase.id) ? 3 : phrase.id === "lullaby" ? 6 : 2));
        bars[key] = [...(bars[key] || []), ...notes];
      }
      const first = bars.find(notes => notes && (triad(notes, 4) || triad(notes, 3)));
      assert.ok(first, phrase.id);
      colors[triad(first, 4) ? "major" : "minor"]++;
    }
    assert.ok(colors.major >= 3 && colors.minor >= 3, JSON.stringify(colors));
  });

  t.test("Phrasen: Lage, Länge, Anschlag und Überschneidungen bleiben spielbar, jede hat einen eigenen Grundton", { tier: "fast" }, () => {
    assert.equal(new Set(phrases.map(p => p.id)).size, phrases.length);
    assert.equal(new Set(phrases.map(p => pitchClass(p.root))).size, phrases.length);
    for (const phrase of phrases) {
      const events = sb.buildEndingPhrase(phrase, "minor");
      const close = events.at(-1);
      assert.ok(close.at >= 3.5 && close.at <= 6, `${phrase.id}: ${close.at.toFixed(2)} s bis zum Schluss`);
      assert.ok(phrase.root >= 53 && phrase.root <= 67, `${phrase.id}: Terz in der Mittellage`);
      const busy = new Map();
      for (const event of events) {
        assert.ok(event.velocity >= .41 && event.velocity <= .94, `${phrase.id}: Anschlag`);
        assert.ok(event.at + event.dur <= close.at || event === close, `${phrase.id}: nichts klingt in den Schluss hinein`);
        for (const note of event.notes) {
          assert.ok(note >= 40 && note <= 84, `${phrase.id}: Ton ${note}`);
          assert.ok((busy.get(note) ?? -1) <= event.at + 1e-9, `${phrase.id}: Ton ${note} schlägt neu an, während er klingt`);
          busy.set(note, event.at + event.dur);
        }
      }
      // Singbar: keine Sprünge über eine Oktave, ein einziger Melodieton zur Zeit
      phrase.melody.reduce((prev, next) => {
        assert.ok(Math.abs(next[2] - prev[2]) <= 12 && prev[0] + prev[1] <= next[0] + 1e-9, `${phrase.id}: Melodie bei Schlag ${next[0]}`);
        return next;
      });
    }
  });

  t.test("Melodieanfänge: beide Fassungen sind bis auf den zweiten Melodieton gleich, sonst kommt keine der Terzen vor", { tier: "fast" }, () => {
    for (const phrase of openings) {
      const major = plain(sb.buildOpeningPhrase(phrase, "major"));
      const minor = plain(sb.buildOpeningPhrase(phrase, "minor"));
      const without = events => events.map(event => event.isAsked ? { ...event, notes: 0 } : event);
      assert.deepEqual(without(major), without(minor), phrase.id);
      assert.deepEqual(major.filter(e => e.isAsked).map(e => e.notes), [[phrase.root + 4]], phrase.id);
      assert.deepEqual(minor.filter(e => e.isAsked).map(e => e.notes), [[phrase.root + 3]], phrase.id);
      for (const event of major.filter(e => !e.isAsked)) for (const note of event.notes) {
        assert.ok(![3, 4].includes(pitchClass(note - phrase.root)), `${phrase.id}: Ton ${note} gehört zu einer der beiden Terzen`);
      }
      // Bis die Terz verklingt, liegt nur eine leere Quinte darunter
      const asked = major.find(e => e.isAsked);
      const under = major.filter(e => !e.isAsked && e.at < asked.at + asked.dur).flatMap(e => e.notes.map(n => pitchClass(n - phrase.root)));
      assert.ok(under.every(pc => pc === 0 || pc === 7), `${phrase.id}: ${under}`);
      const start = plain(sb.buildOpeningStart(phrase, "minor"));
      assert.ok(start.every(e => e.at + e.dur <= asked.at + Math.max(asked.dur, 1.1) + 1e-9), `${phrase.id}: Der Anfang endet gemeinsam`);
      assert.deepEqual(start.filter(e => e.isAsked).map(e => e.notes), [[phrase.root + 3]]);
    }
  });

  t.test("Melodieanfänge: Lage, Länge und Überschneidungen bleiben spielbar, jeder beginnt auf einem eigenen Ton", { tier: "fast" }, () => {
    assert.ok(openings.length >= 6 && openings.length <= 8);
    assert.equal(new Set([...phrases, ...openings].map(p => p.id)).size, phrases.length + openings.length);
    assert.equal(new Set(openings.map(p => pitchClass(p.root))).size, openings.length);
    const seconds = phrase => phrase.beat * phrase.third[1];
    for (const phrase of openings) for (const quality of ["major", "minor"]) {
      const events = sb.buildOpeningPhrase(phrase, quality);
      const end = Math.max(...events.map(e => e.at + e.dur));
      assert.ok(end >= 4.5 && end <= 6.5, `${phrase.id}: ${end.toFixed(2)} s`);
      assert.ok(seconds(phrase) >= .4, `${phrase.id}: Die Terz klingt ${seconds(phrase)} s`);
      const busy = new Map();
      for (const event of events) for (const note of event.notes) {
        assert.ok(note >= 40 && note <= 84, `${phrase.id}: Ton ${note}`);
        assert.ok((busy.get(note) ?? -1) <= event.at + 1e-9, `${phrase.id}: Ton ${note} schlägt bei ${event.at} neu an, während er klingt`);
        busy.set(note, event.at + event.dur);
      }
      const tune = [[...phrase.first, 0], [...phrase.third, quality === "major" ? 4 : 3], ...phrase.melody];
      tune.reduce((prev, next) => {
        assert.ok(Math.abs(next[2] - prev[2]) <= 12 && prev[0] + prev[1] <= next[0] + 1e-9, `${phrase.id}: Melodie bei Schlag ${next[0]}`);
        return next;
      });
    }
  });

  t.test("Auswahl: erst alle Phrasen, dann neu gemischt, nie zweimal hintereinander. Die Lösung hängt nicht am Stück", { tier: "fast" }, ctx => {
    const state = ctx.resetAppState();
    sb.playEndingPhrase = () => {};
    for (const [topic, list] of [["majorMinor", phrases], ["minorMajorThird", openings]]) for (const seed of [1, 2, 3, 4, 5]) {
      const rng = createRng(seed);
      Math.random = () => rng();
      state.endingPhrasesHeard = [];
      const count = 800;
      const drawn = Array.from({ length: count }, () => {
        sb.startEndingQuestion(topic);
        return [state.endingQuiz.phrase.id, state.endingQuiz.quality];
      });
      assert.equal(new Set(drawn.slice(0, list.length).map(([id]) => id)).size, list.length);
      drawn.reduce((prev, next) => { assert.notEqual(prev[0], next[0]); return next; });
      const major = drawn.filter(([, quality]) => quality === "major").length / count;
      assert.ok(Math.abs(major - .5) < .08, `Startwert ${seed}: Dur ${major}`);
      const repeats = drawn.filter((d, i) => i && d[1] === drawn[i - 1][1]).length / (count - 1);
      assert.ok(Math.abs(repeats - .5) < .08, `Startwert ${seed}: Wiederholung ${repeats}`);
      for (const { id } of list) {
        const own = drawn.filter(d => d[0] === id);
        const share = own.filter(d => d[1] === "major").length / own.length;
        assert.ok(share > .25 && share < .75, `Startwert ${seed}, ${id}: Dur ${share}`);
      }
    }
  });

  // ---------- Angebot und Ablauf ----------

  function setup(ctx, { unlocked = true } = {}) {
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    const dom = ctx.dom();
    // Echte Klick-Handler auf den Platzhalter-Elementen, sichtbar und bedienbar vorausgesetzt
    for (const id of ["encoreQuizBtn", "endingQuizMajor", "endingQuizMinor", "endingQuizPlayMajor", "endingQuizPlayMinor",
      "endingQuizDifference", "endingQuizAgain", "endingQuizNext", "endingQuizBack"]) {
      const button = dom.el(id);
      button.addEventListener = (type, handler) => {
        if (type === "click") button.click = () => { if (!button.disabled) handler({ currentTarget: button }); };
      };
    }
    sb.initEndingQuiz();
    dom.el("welcomeOnboarding").classList.add("hidden");
    sb.canUseHistory = () => false;
    sb.setModalVisibility(null);
    sb.ensureAudioReady = () => Promise.resolve();
    sb.prepareAudioNonBlocking = () => {};
    const engine = getLex("audioEngine");
    engine.isInitialized = true;
    const spy = installAudioSpy(engine, { now: () => ctx.clock.now() });
    engine.getActiveChordStems = () => ["piano"];
    engine.getRawAudioContext = () => ({ get currentTime() { return ctx.clock.now() / 1000; } });
    const real = sb.getLearningPathStepStatus;
    sb.getLearningPathStepStatus = (step, ...rest) =>
      ["interval-chords:1", "interval-melodic:11"].includes(`${step.mode}:${step.level}`) ? (unlocked ? "done" : "started") : real(step, ...rest);
    const hidden = name => dom.el(name).classList.contains("hidden");
    const steps = () => spy.calls.filter(c => c.name === "playStep");
    return { state, timers, dom, el: dom.el, engine, spy, hidden, steps };
  }

  t.test("Angebot: erst nach dem passenden Übungsschritt, je Thema einzeln, nie in Prüfungen", opts, ctx => {
    const locked = setup(ctx, { unlocked: false });
    for (const topic of ["majorMinor", "minorMajorThird"]) {
      sb.renderMusicalEncore(true, topic);
      assert.equal(locked.hidden("encoreQuizBtn"), true);
      sb.openEndingQuiz();
      assert.ok(!locked.state.endingQuiz);
    }

    const env = setup(ctx);
    sb.renderMusicalEncore(true, "majorMinor");
    assert.equal(env.hidden("encoreQuizBtn"), false);
    sb.renderMusicalEncore(true, "minorMajorThird");
    assert.equal(env.hidden("encoreQuizBtn"), false);
    sb.getLearningPathStepStatus = step => step.mode === "interval-chords" ? "done" : "started";
    sb.renderMusicalEncore(true, "minorMajorThird");
    assert.equal(env.hidden("encoreQuizBtn"), true, "Dreiklänge schalten die Terzen nicht frei");
    sb.getLearningPathStepStatus = () => "done";
    env.state.exam = { active: true };
    sb.openEndingQuiz();
    assert.ok(!env.state.endingQuiz);
  });

  t.test("Angebot: der Schritt zählt auch über eine höhere Stufe und den Kurztest", opts, ctx => {
    const state = ctx.resetAppState();
    const key = "interval-chords:1";
    assert.equal(sb.isEndingQuizUnlocked("majorMinor"), false);
    const real = sb.getPracticeNodeStatus;
    sb.getPracticeNodeStatus = k => k === key ? "started" : real(k);
    assert.equal(sb.isEndingQuizUnlocked("majorMinor"), false, "angefangen reicht nicht");
    sb.getPracticeNodeStatus = k => k === key ? "mastered" : real(k);
    assert.equal(sb.isEndingQuizUnlocked("majorMinor"), true);
    sb.getPracticeNodeStatus = real;
    sb.isPathCheckPassed = k => k === key;
    assert.equal(sb.isEndingQuizUnlocked("majorMinor"), true);
    sb.isPathCheckPassed = () => false;
    state.profile.levelStats = { "interval-chords:2": {} };
    sb.getPracticeNodeStatus = k => k === "interval-chords:2" ? "mastered" : null;
    assert.equal(sb.isEndingQuizUnlocked("majorMinor"), true);
  });

  t.test("Ablauf: Antworten erst nach dem letzten Akkord, vorher nichts verraten, danach Schluss, Vergleich, Terz und ganze Phrase", opts, ctx => {
    const { state, timers, el, hidden, steps, spy } = setup(ctx);
    const profile = JSON.stringify(state.profile);
    const settings = JSON.stringify(state.settings);
    sb.renderMusicalEncore(true, "majorMinor");
    sb.openEndingQuiz();
    const quiz = state.endingQuiz;
    quiz.quality = "minor";
    sb.playEndingPhrase();
    assert.equal(hidden("encorePane"), true);
    assert.equal(hidden("endingQuizPane"), false);
    assert.match(el("endingQuizHeading").textContent, /letzte Akkord/);
    assert.equal(el("endingQuizSound").textContent, "");
    assert.equal(hidden("endingQuizCompare"), true);
    assert.equal(el("endingQuizMajor").disabled, true);
    sb.answerEndingQuiz("major");
    assert.equal(quiz.answer, null, "zu früh");

    const phraseMs = quiz.phrase.end * quiz.phrase.beat * 1000;
    timers.advance(phraseMs - 300);
    assert.equal(el("endingQuizMajor").disabled, true);
    timers.advance(700);
    assert.equal(el("endingQuizMajor").disabled, false);
    const last = steps().at(-1);
    assert.deepEqual(plain(last.args[0].map(noteToMidi)), plain(sb.buildEndingClose(quiz.phrase, "minor").notes));

    sb.answerEndingQuiz("major");
    assert.equal(sb.isMusicalEncorePlaying(), false, "die Antwort beendet den Klang");
    assert.equal(hidden("endingQuizChoices"), true);
    assert.equal(hidden("endingQuizReveal"), false);
    assert.equal(el("endingQuizRevealValue").textContent, "Moll");
    sb.answerEndingQuiz("minor");
    assert.equal(quiz.answer, "major", "nur die erste Antwort gilt");

    const root = quiz.phrase.root;
    for (const [button, expected] of [
      ["endingQuizPlayMajor", [sb.buildEndingClose(quiz.phrase, "major").notes]],
      ["endingQuizPlayMinor", [sb.buildEndingClose(quiz.phrase, "minor").notes]],
      ["endingQuizDifference", [[root + 4], [root + 3]]],
      ["endingQuizAgain", sb.buildEndingPhrase(quiz.phrase, "minor").map(e => e.notes)]
    ]) {
      spy.reset();
      el(button).click();
      timers.advance(12000);
      assert.deepEqual(plain(steps().map(c => c.args[0].map(noteToMidi))), plain(expected), button);
      assert.equal(sb.isMusicalEncorePlaying(), false);
    }

    el("endingQuizNext").click();
    assert.notEqual(state.endingQuiz.phrase.id, quiz.phrase.id);
    assert.equal(state.endingQuiz.answer, null);
    assert.equal(el("endingQuizMajor").disabled, true);
    assert.equal(JSON.stringify(state.profile), profile, "nichts im Profil");
    assert.equal(JSON.stringify(state.settings), settings);
  });

  t.test("Ablauf bei den Terzen: Antworten ab dem zweiten Ton, vorher nichts verraten, danach Anfang, Vergleich und ganze Phrase", opts, ctx => {
    const { state, timers, el, hidden, steps, spy } = setup(ctx);
    const profile = JSON.stringify([state.profile, state.settings]);
    for (let round = 0; round < openings.length; round++) {
      sb.renderMusicalEncore(true, "minorMajorThird");
      sb.openEndingQuiz();
      const quiz = state.endingQuiz;
      assert.equal(quiz.topic, "minorMajorThird");
      assert.equal(el("dailyRoundHeading").textContent, "Kleine oder große Terz?");
      assert.match(el("endingQuizHeading").textContent, /^Beginnt die Melodie/);
      assert.equal(el("endingQuizSound").textContent, "");
      timers.advance(quiz.phrase.third[0] * quiz.phrase.beat * 1000 - 50);
      assert.equal(el("endingQuizMinor").disabled, true);
      timers.advance(400);
      assert.equal(el("endingQuizMinor").disabled, false);
      const wrong = quiz.quality === "major" ? "minor" : "major";
      sb.answerEndingQuiz(wrong);
      assert.equal(sb.isMusicalEncorePlaying(), false);
      assert.equal(hidden("endingQuizReveal"), false);
      assert.equal(el("endingQuizRevealLabel").textContent, "Dieses Intervall");
      assert.equal(el("endingQuizRevealValue").textContent, quiz.quality === "major" ? "Große Terz" : "Kleine Terz");
      const { root } = quiz.phrase;
      for (const [button, expected, status] of [
        ["endingQuizPlayMajor", sb.buildOpeningStart(quiz.phrase, "major").map(e => e.notes), /großer Terz/],
        ["endingQuizPlayMinor", sb.buildOpeningStart(quiz.phrase, "minor").map(e => e.notes), /kleiner Terz/],
        ["endingQuizDifference", [[root], [root + 4], [root], [root + 3]], /Zuerst die große/],
        ["endingQuizAgain", sb.buildOpeningPhrase(quiz.phrase, quiz.quality).map(e => e.notes), /^$/]
      ]) {
        spy.reset();
        el(button).click();
        assert.match(el("endingQuizSound").textContent, status);
        timers.advance(12000);
        assert.deepEqual(plain(steps().map(c => c.args[0].map(noteToMidi))), plain(expected), `${quiz.phrase.id} ${button}`);
        assert.equal(sb.isMusicalEncorePlaying(), false);
      }
      el("endingQuizNext").click();
      assert.equal(state.endingQuiz.topic, "minorMajorThird", "das Thema bleibt");
    }
    assert.equal(JSON.stringify([state.profile, state.settings]), profile);
  });

  t.test("Überspringen und Wiederholen: neue Phrase ohne Antwort, nach dem ersten Hören bleibt die Antwort frei", opts, ctx => {
    const { state, timers, el, steps, spy } = setup(ctx);
    sb.renderMusicalEncore(true, "majorMinor");
    sb.openEndingQuiz();
    const first = state.endingQuiz;
    timers.advance(1000);
    el("endingQuizNext").click();
    assert.notEqual(state.endingQuiz, first);
    timers.advance(12000);
    assert.equal(first.heard, false, "die übersprungene Phrase meldet sich nicht mehr");
    assert.equal(state.endingQuiz.heard, true);
    spy.reset();
    el("endingQuizAgain").click();
    timers.advance(200);
    assert.ok(steps().length > 0);
    assert.equal(el("endingQuizMinor").disabled, false);
    sb.answerEndingQuiz(state.endingQuiz.quality);
    assert.match(el("endingQuizHeading").textContent, /^Richtig: /);
    assert.equal(el("endingQuizReveal").classList.contains("hidden"), true);
  });

  t.test("Stummer Mixer: Hinweis statt Klang, danach läuft dieselbe Phrase", opts, ctx => {
    const { state, timers, el, engine, steps } = setup(ctx);
    engine.getActiveChordStems = () => [];
    sb.renderMusicalEncore(true, "majorMinor");
    sb.openEndingQuiz();
    timers.advance(12000);
    assert.equal(steps().length, 0);
    assert.match(el("endingQuizSound").textContent, /Mixer/);
    assert.equal(el("endingQuizMajor").disabled, true);
    const { phrase } = state.endingQuiz;
    engine.getActiveChordStems = () => ["piano"];
    el("endingQuizAgain").click();
    assert.equal(el("endingQuizSound").textContent, "");
    timers.advance(12000);
    assert.equal(state.endingQuiz.phrase, phrase);
    assert.equal(el("endingQuizMajor").disabled, false);
  });

  for (const fromPath of [true, false]) {
    t.test(`Rückkehr: zurück ${fromPath ? "zum Lernpfad" : "zum Rückblick"}, Schließen und App im Hintergrund beenden den Klang`, opts, ctx => {
      const { state, timers, el, hidden, steps, spy } = setup(ctx);
      const open = () => {
        sb.renderMusicalEncore(fromPath, "majorMinor");
        sb.setModalVisibility("dailyRound");
        sb.openEndingQuiz();
        timers.advance(500);
        assert.equal(sb.isMusicalEncorePlaying(), true);
      };
      const assertSilent = label => {
        assert.equal(sb.isMusicalEncorePlaying(), false, label);
        spy.reset();
        timers.advance(12000);
        assert.equal(steps().length, 0, label);
      };
      open();
      assert.equal(el("endingQuizBack").textContent, fromPath ? "Zurück zum Lernpfad" : "Zurück zum Rückblick");
      el("endingQuizBack").click();
      assert.equal(state.endingQuiz, null);
      assert.equal(sb.getOpenModalName(), fromPath ? null : "dailyRound");
      if (!fromPath) assert.equal(hidden("dailyRoundSummaryPane"), false);
      assertSilent("Zurück");
      open();
      sb.setModalVisibility(null);
      assertSilent("Schließen");
      open();
      sb.stopAllAudioSessionsForBackground();
      assertSilent("Hintergrund");
      assert.equal(sb.getOpenModalName(), "dailyRound");
    });
  }
};
