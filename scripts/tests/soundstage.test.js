/** Bestandstests für soundstage (aus scripts/run-tests.js überführt). */
"use strict";

const { stylesheetPaths, readStylesheets } = require("./lib/css.js");

module.exports = (t) => {
  const { assert, sb, getLex, fs, path, vm, ROOT, createStubElement, loadAppSandbox } = t;
  const appState = getLex("state");
  let _tier = "standard";
  const runTest = (name, fn) => t.test(name, { tier: _tier, isolate: false, realTime: true }, fn);
  const runAsyncTest = (name, fn) => t.test(name, { tier: _tier, isolate: false, realTime: true }, fn);

  _tier = "standard";
  t.suite("soundstage");
  runTest("Stereobild & Panorama (prod-soundstage): Generator über alle 4 Stufen & Arrangements", () => {
    const prevMode = appState.settings.mode;
    const prevLvl = appState.settings.prodSoundstageDifficulty;
    try {
      for (let lvl = 1; lvl <= 4; lvl++) {
        appState.setProdLevel("prod-soundstage", lvl);
        sb.generateProdSoundstageExercise();
        const ex = appState.currentExercise;
        assert.equal(ex.type, "prod-soundstage");
        assert.equal(ex.level, lvl);
        assert.ok(ex.arrangement && Array.isArray(ex.arrangement.tracks) && ex.arrangement.tracks.length >= 4, `Stufe ${lvl}: mindestens 4 Spuren`);
        ex.arrangement.tracks.forEach(t => {
          assert.ok(t.pan >= -1 && t.pan <= 1, `Pan im Bereich [-1, 1] für ${t.id}`);
          assert.ok(Array.isArray(t.events) && t.events.length > 0, `Events vorhanden für ${t.id}`);
        });
        if (lvl === 1) assert.equal(ex.choices.length, 5);
        if (lvl === 2) assert.equal(ex.choices.length, 7);
        if (lvl === 3) {
          assert.ok(ex.targetItem.pct >= -100 && ex.targetItem.pct <= 100);
          assert.equal(Math.abs(ex.targetItem.pct) % 5, 0);
        }
        if (lvl === 4) {
          assert.equal(ex.targetTracks.length, 3);
          assert.equal(ex.choices.length, 7);
        }
        const svg = sb.buildSoundstageVisualSVG(ex);
        assert.ok(svg.includes("<svg") && svg.includes("ss-stage-svg"), `SVG-Bühne für Stufe ${lvl}`);
      }
    } finally {
      appState.settings.mode = prevMode;
      appState.settings.prodSoundstageDifficulty = prevLvl;
    }
  });

  _tier = "standard";
  t.suite("soundstage");
  runTest("Soundstage-Feinschliff: Bühne, Tutorial-Gruppe, Auto-Weiter & Kachelbreite im Fit-Layout", () => {
    const st = appState;
    const prevEx = st.currentExercise;
    const prevView = st.currentView;
    const prevExam = st.exam;
    const prevLoop = st.settings.loop;
    const prevAutoNext = st.settings.autoNextAfterCorrect;
    const prevDiff = st.settings.prodSoundstageDifficulty;
    const prevGetById = sb.document.getElementById;
    const stubs = {
      centralStageCard: createStubElement(),
      stageSubtext: createStubElement(),
      stageMainText: createStubElement(),
      stageFunctionText: createStubElement(),
      stageBurstLayer: createStubElement(),
      stageSoundstageVisual: createStubElement(),
      feedbackContainer: createStubElement(),
      soundstageControlWrap: createStubElement()
    };
    sb.document.getElementById = (id) => stubs[id] || prevGetById.call(sb.document, id);
    try {
      st.settings.prodSoundstageDifficulty = 1;
      sb.generateProdSoundstageExercise();
      const ex = st.currentExercise;
      st.currentView = "exercise";
      st.exam = { active: false };

      // 1) setCentralStageMode behält is-soundstage bei jedem Statuswechsel
      const stageEl = stubs.centralStageCard;
      sb.setCentralStageMode("stage-target");
      assert.ok(stageEl.className.includes("is-soundstage"), "setCentralStageMode muss is-soundstage behalten");
      sb.setCentralStageMode("stage-playing");
      assert.ok(stageEl.className.includes("is-soundstage"), "stage-playing muss is-soundstage behalten");

      // 2) resetCentralStage & showAwaitingAnswerStage schreiben niemals 'Bereit' oder 'Wo sitzt:'
      const expectedInst = sb.getSoundstageInstrumentLabel(ex.targetInstrumentId);
      sb.resetCentralStage();
      assert.equal(stubs.stageMainText.textContent, expectedInst);
      assert.notEqual(stubs.stageMainText.textContent, "Bereit");
      sb.showAwaitingAnswerStage(ex);
      assert.equal(stubs.stageMainText.textContent, expectedInst);
      assert.ok(stageEl.className.includes("is-soundstage"));

      // 3) Dedizierte Tutorial-Gruppe 'soundstage' für alle 4 Stufen
      assert.equal(sb.getTutorialGroupId(ex), "soundstage");
      for (const lvl of [1, 2, 3, 4]) {
        st.settings.prodSoundstageDifficulty = lvl;
        sb.generateProdSoundstageExercise();
        const lvlEx = st.currentExercise;
        const meta = sb.getTutorialMeta("soundstage", lvlEx);
        assert.ok(meta.title.includes("Stereobild") && meta.intro.length > 20 && meta.listen.length > 15);
        const lbl = sb.getTutorialTargetDisplayLabel(lvlEx, "soundstage");
        assert.ok(lbl && lbl.length > 0 && meta.answerPrompt(lbl).length > 15);
      }
      st.currentExercise = ex;

      // 4) finalizeSoundstageCorrect stoppt erst Playback und registriert danach Auto-Weiter-Timer
      const engine = getLex("audioEngine");
      let stopCalls = 0;
      let scheduledFn = null;
      let scheduledDelay = 0;
      const prevStop = engine.stopPlayback.bind(engine);
      const prevReg = engine.registerTimer.bind(engine);
      const prevGen = sb.generateExercise;
      const prevPlay = sb.playSequence;
      let advancedGen = 0;
      let advancedPlay = 0;
      try {
        engine.stopPlayback = () => { stopCalls += 1; engine.playbackId += 1; };
        engine.registerTimer = (fn, ms) => { scheduledFn = fn; scheduledDelay = ms; };
        sb.generateExercise = () => { advancedGen += 1; };
        sb.playSequence = () => { advancedPlay += 1; };
        st.settings.loop = true;
        st.settings.autoNextAfterCorrect = false;
        sb.finalizeSoundstageCorrect(ex);
        assert.equal(stopCalls, 1, "finalizeSoundstageCorrect muss aktives Playback vor dem Timer stoppen");
        assert.ok(typeof scheduledFn === "function" && scheduledDelay >= 1000, "Auto-Weiter-Timer muss registriert werden");
        scheduledFn();
        assert.equal(advancedGen, 1, "Auto-Weiter muss nächste Aufgabe generieren");
        assert.equal(advancedPlay, 1, "Auto-Weiter mit Loop muss nächste Aufgabe direkt abspielen");
      } finally {
        engine.stopPlayback = prevStop;
        engine.registerTimer = prevReg;
        sb.generateExercise = prevGen;
        sb.playSequence = prevPlay;
      }

      // 5) CSS-Guard: .fit-1..fit-4 halten .degree-btn.ss-zone-btn auf voller Kachelbreite (keine Pillen)
      const css = readStylesheets(ROOT).map(s => s.text).join("\n");
      assert.ok(css.includes("#viewExercise.fit-1 .degree-btn.ss-zone-btn") && css.includes("width: 100%"));
    } finally {
      st.currentExercise = prevEx;
      st.currentView = prevView;
      st.exam = prevExam;
      st.settings.loop = prevLoop;
      st.settings.autoNextAfterCorrect = prevAutoNext;
      st.settings.prodSoundstageDifficulty = prevDiff;
      sb.document.getElementById = prevGetById;
    }
  });
};
