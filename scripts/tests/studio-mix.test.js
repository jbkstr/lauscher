/** Tests für das gemeinsame Fundament der Studio-Übungen auf Band-Loops (Etappe 1). */
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  const appState = getLex("state");

  function makeParam(initial = 1) {
    return {
      value: initial,
      cancelScheduledValues() {},
      setValueAtTime(v) { this.value = v; },
      linearRampToValueAtTime(v) { this.value = v; },
      exponentialRampToValueAtTime(v) { this.value = v; },
      setTargetAtTime(v) { this.value = v; }
    };
  }

  function createStudioMockCtx() {
    const createdNodes = [];
    const register = (node) => {
      node.disconnected = false;
      node.connections = [];
      node.connect = (dest) => { node.connections.push(dest); return dest; };
      node.disconnect = () => { node.disconnected = true; };
      createdNodes.push(node);
      return node;
    };
    const ctx = {
      currentTime: 10.0,
      sampleRate: 44100,
      state: "running",
      createdNodes,
      createGain() {
        return register({ kind: "gain", gain: makeParam(1) });
      },
      createStereoPanner() {
        return register({ kind: "panner", pan: makeParam(0) });
      },
      createBiquadFilter() {
        return register({
          kind: "biquad",
          type: "peaking",
          frequency: makeParam(1000),
          Q: makeParam(1),
          gain: makeParam(0)
        });
      },
      createDelay(maxDelayTime = 1) {
        return register({ kind: "delay", maxDelayTime, delayTime: makeParam(0) });
      },
      createDynamicsCompressor() {
        return register({
          kind: "compressor",
          threshold: makeParam(-24),
          knee: makeParam(6),
          ratio: makeParam(6),
          attack: makeParam(0.01),
          release: makeParam(0.12),
          reduction: -7.2
        });
      },
      createConvolver() {
        return register({ kind: "convolver", normalize: true, buffer: null });
      },
      createBuffer(channels, length, sampleRate) {
        const data = Array.from({ length: channels }, () => new Float32Array(length));
        return {
          numberOfChannels: channels,
          length,
          sampleRate,
          duration: length / sampleRate,
          getChannelData(ch) { return data[ch]; }
        };
      }
    };
    return ctx;
  }

  t.suite("studio-mix");

  t.test("Studio: Übungskopf, Stil, Stufe und Aufgabe statt Intervallfrage in allen 16 Stufen", { tier: "fast" }, () => {
    const previous = sb.document.getElementById;
    const prevLang = appState.settings.language;
    const nodes = { moduleTitleText: t.createStubElement(), targetBarBadge: t.createStubElement(), inputPromptText: t.createStubElement() };
    try {
      sb.document.getElementById = id => nodes[id] || null;
      for (const lang of ["de", "en"]) {
        appState.settings.language = lang;
        for (const type of getLex("STUDIO_BAND_MODES")) {
          for (const level of [1, 2, 3, 4]) {
            const ex = { type, level, keyName: "Jazz", allowCut: level > 1 };
            const grid = t.createStubElement();
            const flags = sb.buildExerciseRenderFlags(ex);
            sb.syncExerciseModuleTitlesAndPrompts(ex, flags, grid);
            sb.renderExerciseBarsGridContent(ex, flags, grid);
            assert.equal(nodes.moduleTitleText.textContent, sb.getLocalizedExamModeName(type));
            assert.equal(nodes.targetBarBadge.textContent, `Jazz • ${lang === "de" ? "Stufe" : "Level"} ${level}`);
            assert.ok(grid.classList.contains("hidden"));
            const prompt = nodes.inputPromptText.textContent;
            assert.ok(prompt && !/intervall?/i.test(prompt), `${type} ${level}: ${prompt}`);
            assert.equal(prompt, sb.getStudioBandPrompt(ex));
          }
        }
      }
    } finally {
      sb.document.getElementById = previous;
      appState.settings.language = prevLang;
    }
  });

  t.test("Band-Arrangements: neutralBalance ohne Panning-Boost & dynamicAccent spreizt Dynamik", { tier: "fast" }, () => {
    const std = sb.buildSoundstageArrangement("soul-funk", 0, {}, ["guitar"]);
    const neutral = sb.buildSoundstageArrangement("soul-funk", 0, {}, ["guitar"], { neutralBalance: true });
    const stdGtr = std.tracks.find(tr => tr.id === "guitar");
    const neuGtr = neutral.tracks.find(tr => tr.id === "guitar");
    const stdPno = std.tracks.find(tr => tr.id === "piano");
    const neuPno = neutral.tracks.find(tr => tr.id === "piano");

    assert.ok(stdGtr.gain > neuGtr.gain, "Standard-Soundstage hebt Zielspur an");
    assert.ok(stdPno.gain < neuPno.gain, "Standard-Soundstage senkt Begleitspuren leicht ab");
    assert.equal(neuGtr.gain, 0.86, "neutralBalance bewahrt ungefärbten Basis-Gain");
    assert.equal(neuPno.gain, 0.84, "neutralBalance bewahrt Basis-Gain aller Spuren");

    const dyn = sb.buildSoundstageArrangement("soul-funk", 0, {}, [], { neutralBalance: true, dynamicAccent: true });
    const neuKick = neutral.tracks.find(tr => tr.id === "drums").events[0].vel;
    const dynKick = dyn.tracks.find(tr => tr.id === "drums").events[0].vel;
    const neuShaker = neutral.tracks.find(tr => tr.id === "perc").events[1].vel;
    const dynShaker = dyn.tracks.find(tr => tr.id === "perc").events[1].vel;
    assert.ok(dynKick > neuKick && dynKick <= 1.0, "dynamicAccent hebt laute Akzente an");
    assert.ok(dynShaker < neuShaker && dynShaker >= 0.28, "dynamicAccent senkt leise Ghost-Notes ab");
  });

  t.test("Studio-Reverb-IRs: 3 gestaffelte L2-normierte Räume mit Cache & liteReverb-Deckel", { tier: "fast" }, () => {
    const eng = getLex("new AudioEngine()");
    const ctx = createStudioMockCtx();
    eng.rawCtx = ctx;
    eng.liteReverb = false;

    const irs = eng.ensureStudioReverbIRs();
    assert.ok(irs.room && irs.plate && irs.hall, "Alle 3 Studio-Räume werden erzeugt");
    assert.ok(irs.room.length < irs.plate.length && irs.plate.length < irs.hall.length, "Abklinglängen staffeln sich sauber");
    assert.strictEqual(eng.ensureStudioReverbIRs(), irs, "IR-Puffer werden je AudioContext gecacht");

    const engLite = getLex("new AudioEngine()");
    engLite.rawCtx = ctx;
    engLite.liteReverb = true;
    const liteIrs = engLite.ensureStudioReverbIRs();
    assert.ok(liteIrs.hall.length < irs.hall.length, "liteReverb deckelt maximale Hall-Länge");
  });

  t.test("AudioEngine.playStudioMix: Headroom, Master-EQ, paralleler Kompressor, Live-A/B, Live-Fader & Teardown", { tier: "fast" }, () => {
    const eng = getLex("new AudioEngine()");
    const ctx = createStudioMockCtx();
    eng.rawCtx = ctx;
    eng.isInitialized = true;
    eng.masterGain = ctx.createGain();
    const dummyInst = { triggerAttackRelease() {} };
    ["piano", "guitar", "bass", "strings", "brass", "voice"].forEach(k => { eng[k] = dummyInst; });
    eng.triggerPercussion = () => {};

    const origSetTimeout = sb.setTimeout;
    const origClearTimeout = sb.clearTimeout;
    const scheduled = [];
    let nextId = 500;
    try {
      sb.setTimeout = (fn) => { scheduled.push(fn); return ++nextId; };
      sb.clearTimeout = () => {};

      const arr = sb.buildSoundstageArrangement("soul-funk", 0, {}, [], { neutralBalance: true });
      const totalMs = eng.playStudioMix(arr, {
        headroomDb: -5,
        bypassed: false,
        masterEq: { freqHz: 1000, q: 1.5, gainDb: 8, makeupGain: 0.85 },
        masterComp: { preGain: 1.2, threshold: -22, knee: 6, ratio: 6, attack: 0.012, release: 0.12, makeupGain: 1.4 },
        trackFx: {
          guitar: {
            eq: { freqHz: 2000, q: 1.8, gainDb: -7, makeupGain: 1.08 },
            deltaDb: 3,
            reverb: { space: "hall", wet: 0.7, dry: 0.65, preDelaySec: 0.008, airShelfDb: -1.5 }
          }
        }
      });

      assert.ok(totalMs > 4000, "Mix-Laufzeit wird in ms zurückgegeben");
      const sess = eng.activeStudioMixSession;
      assert.ok(sess && sess.studioMixSession && !sess.stopped, "Aktive Studio-Sitzung ist registriert");
      assert.ok(Math.abs(sess.headroomGain.gain.value - Math.pow(10, -5 / 20)) < 1e-4, "Headroom-Reserve aktiv");
      assert.equal(sess.masterEq.eqFilter.gain.value, 8);
      assert.equal(sess.masterComp.cleanBranchGain.gain.value, 0);
      assert.equal(sess.masterComp.compBranchGain.gain.value, 1);
      assert.ok(eng.getStudioCompressorReductionDb() < -5, "Gain-Reduction im aktiven Kompressor lesbar");

      const gtr = sess.tracks.get("guitar");
      assert.ok(gtr && gtr.eqFilter && gtr.deltaGain && gtr.dryGain && gtr.wetSendGain && gtr.airShelfFilter);
      assert.ok(Math.abs(gtr.deltaGain.gain.value - Math.pow(10, 3 / 20)) < 1e-4, "Initiales Spur-Delta in dB aktiv");

      // Live-Fader verschieben während Mix läuft
      assert.equal(eng.setStudioMixTrackDeltaDb("guitar", -4.5), true);
      assert.ok(Math.abs(gtr.deltaGain.gain.value - Math.pow(10, -4.5 / 20)) < 1e-4, "Live-Fader greift sofort");

      // Live-A/B auf Neutral schalten
      assert.equal(eng.setStudioMixBypass(true), true);
      assert.equal(sess.masterEq.eqFilter.gain.value, 0, "Master-EQ im Bypass auf 0 dB");
      assert.equal(sess.masterEq.eqMakeup.gain.value, 1, "Master-EQ-Makeup im Bypass auf 1");
      assert.equal(sess.masterComp.cleanBranchGain.gain.value, 1, "Clean-Pfad im Bypass aktiv");
      assert.equal(sess.masterComp.compBranchGain.gain.value, 0, "Kompressor-Pfad im Bypass stumm");
      assert.equal(eng.getStudioCompressorReductionDb(), 0, "GR-Meter im Bypass 0");
      assert.equal(gtr.eqFilter.gain.value, 0, "Spur-EQ im Bypass 0 dB");
      assert.equal(gtr.deltaGain.gain.value, 1, "Spur-Delta im Bypass auf Referenz (0 dB)");
      assert.equal(gtr.wetSendGain.gain.value, 0, "Spur-Hall im Bypass trocken");
      assert.equal(gtr.dryGain.gain.value, 1, "Spur-Dry im Bypass voll");
      assert.equal(gtr.airShelfFilter.gain.value, 0, "Luftdämpfung im Bypass 0 dB");

      // Zurück auf Bearbeitet schalten übernimmt den aktuellen Live-Fader-Wert (-4,5 dB)
      assert.equal(eng.setStudioMixBypass(false), true);
      assert.equal(sess.masterEq.eqFilter.gain.value, 8);
      assert.ok(Math.abs(gtr.deltaGain.gain.value - Math.pow(10, -4.5 / 20)) < 1e-4, "Rückschalten hält Fader-Wert");

      // PWA-Update-Guard blockiert bei aktiver Studio-Sitzung
      const realEngine = getLex("audioEngine");
      const prevSess = realEngine.activeStudioMixSession;
      const prevView = appState.currentView;
      try {
        appState.currentView = "home";
        realEngine.activeStudioMixSession = sess;
        assert.equal(sb.canApplyPwaUpdateNow(), false, "Aktive Studio-Sitzung sperrt PWA-Auto-Reload");
      } finally {
        realEngine.activeStudioMixSession = prevSess;
        appState.currentView = prevView;
      }

      // stopPlayback() räumt Studio-Sitzung sauber auf und trennt alle Knoten
      const beforeDisconnectIdx = scheduled.length;
      eng.stopPlayback();
      assert.equal(sess.stopped, true);
      assert.equal(eng.activeStudioMixSession, null);
      scheduled.slice(beforeDisconnectIdx).forEach(fn => fn());
      assert.ok(sess.allNodes.every(n => n.disconnected), "Alle Session-Knoten nach Fadeout getrennt");
    } finally {
      sb.setTimeout = origSetTimeout;
      sb.clearTimeout = origClearTimeout;
    }
  });

  t.test("studio-shared.js: Modus-Helfer, dB-Formatierung, EQ-Makeup & Cast-/Compare-HTML", { tier: "fast" }, () => {
    const prevLang = appState.settings.language;
    try {
      assert.equal(sb.isStudioBandMode("prod-eq-mix"), true);
      assert.equal(sb.isStudioBandMode("prod-balance"), true);
      assert.equal(sb.isStudioBandMode("prod-reverb"), true);
      assert.equal(sb.isStudioBandMode("prod-comp"), true);
      assert.equal(sb.isStudioBandMode("prod-soundstage"), false);
      assert.equal(sb.isBandProductionMode("prod-soundstage"), true);
      assert.equal(sb.isBandProductionMode("prod-eq-mix"), true);
      assert.equal(sb.isBandProductionMode("prod-tone"), false);

      appState.settings.language = "de";
      assert.equal(sb.formatStudioDb(0), "0\u00A0dB");
      assert.equal(sb.formatStudioDb(3), "+3\u00A0dB");
      assert.equal(sb.formatStudioDb(-1.5), "\u22121,5\u00A0dB");
      appState.settings.language = "en";
      assert.equal(sb.formatStudioDb(-1.5), "\u22121.5\u00A0dB");

      const boostMakeup = sb.computeStudioEqMakeupGain(8, 1.5);
      const cutMakeup = sb.computeStudioEqMakeupGain(-8, 1.5);
      assert.ok(boostMakeup < 1 && boostMakeup >= 0.76, "Boost wird sanft pegelausgeglichen");
      assert.ok(cutMakeup > 1 && cutMakeup <= 1.18, "Cut wird sanft angehoben");
      assert.equal(sb.computeStudioEqMakeupGain(0, 1.6), 1.0);

      const { styleId, arrangement } = sb.createStudioBandArrangement({ prevStyleId: "soul-funk", prefetch: false });
      assert.notEqual(styleId, "soul-funk", "Stil wechselt gegenüber vorherigem Stil");
      assert.ok(arrangement.tracks.length >= 5);

      const castHtml = sb.buildStudioCastRowHtml(arrangement, { targetIds: ["piano"], badgesByTrackId: { piano: "+3\u00A0dB" } });
      assert.ok(castHtml.includes("is-target") && castHtml.includes("+3\u00A0dB"));

      const compareHtml = sb.buildStudioCompareBarHtml([
        { id: "mix", label: "Mit EQ" },
        { id: "neutral", label: "Neutral" },
        { id: "solo", label: "Solo" }
      ], "mix");
      assert.ok(compareHtml.includes("is-count-3") && compareHtml.includes('aria-pressed="true"') && compareHtml.includes('data-studio-compare="neutral"'));
    } finally {
      appState.settings.language = prevLang;
    }
  });

  t.test("prod-eq-mix: Generator über alle 4 Stufen, EQ-SVG, Teil-Feedback, Warum-Karte & Tutorial", { tier: "standard" }, () => {
    const prevMode = appState.settings.mode;
    const prevLvl = appState.settings.prodEqMixDifficulty;
    const prevEx = appState.currentExercise;
    const prevExam = appState.exam;
    const prevView = appState.currentView;
    const prevGetById = sb.document.getElementById;
    const stubs = {
      centralStageCard: t.createStubElement(),
      stageSubtext: t.createStubElement(),
      stageMainText: t.createStubElement(),
      stageFunctionText: t.createStubElement(),
      stageBurstLayer: t.createStubElement(),
      stageSoundstageVisual: t.createStubElement(),
      feedbackContainer: t.createStubElement(),
      soundstageControlWrap: t.createStubElement(),
      tonicRefBtn: t.createStubElement(),
      tonicRefLabel: t.createStubElement()
    };
    sb.document.getElementById = (id) => stubs[id] || prevGetById.call(sb.document, id);
    try {
      appState.exam = { active: false };
      appState.currentView = "exercise";

      for (let lvl = 1; lvl <= 4; lvl++) {
        appState.setProdLevel("prod-eq-mix", lvl);
        sb.generateProdEqMixExercise();
        const ex = appState.currentExercise;
        assert.equal(ex.type, "prod-eq-mix");
        assert.equal(ex.level, lvl);
        assert.ok(ex.arrangement && ex.arrangement.tracks.length >= 5, `Stufe ${lvl}: Band-Arrangement vorhanden`);
        assert.ok(ex.bandChoices.includes(ex.bandKey), `Stufe ${lvl}: Zielband in Bandauswahl`);
        assert.ok(ex.choices.includes(ex.targetItem.key), `Stufe ${lvl}: Ziel-Schlüssel in choices`);
        assert.ok(ex.makeupGain >= 0.76 && ex.makeupGain <= 1.18, `Stufe ${lvl}: EQ-Makeup im Bereich`);

        if (lvl === 1) {
          assert.equal(ex.allowCut, false);
          assert.equal(ex.direction, "boost");
          assert.equal(ex.bandChoices.length, 5);
          assert.equal(ex.choices.length, 5);
          assert.ok(ex.gainDb > 0);
        }
        if (lvl === 2) {
          assert.equal(ex.allowCut, true);
          assert.equal(ex.bandChoices.length, 5);
          assert.equal(ex.choices.length, 10);
        }
        if (lvl === 3) {
          assert.equal(ex.allowCut, true);
          assert.equal(ex.bandChoices.length, 7);
          assert.equal(ex.choices.length, 14);
        }
        if (lvl === 4) {
          assert.equal(ex.eqScope, "track");
          const instBands = getLex("STUDIO_INST_EQ_BANDS");
          assert.ok(ex.targetInstrumentId && instBands[ex.targetInstrumentId].includes(ex.bandKey));
        }

        const svgBefore = sb.buildProdEqMixVisualSVG(ex);
        assert.ok(svgBefore.includes("studio-eq-svg") && svgBefore.includes("st-eq-mystery"), `SVG vor Lösung Stufe ${lvl}`);
        ex.solved = true;
        const svgSolved = sb.buildProdEqMixVisualSVG(ex);
        assert.ok(svgSolved.includes("st-eq-curve") && svgSolved.includes("st-eq-dot"), `SVG nach Lösung Stufe ${lvl}`);
        ex.solved = false;

        assert.equal(sb.getTutorialGroupId(ex), "studio-eq");
      }

      // Stufe 4 sucht nur Bänder, in denen das Instrument im Mix zu hören ist
      const masked = getLex("STUDIO_EQ_MASKED_BANDS");
      const seen = new Set();
      for (let i = 0; i < 200; i++) {
        sb.generateProdEqMixExercise();
        const ex = appState.currentExercise;
        seen.add(ex.targetInstrumentId);
        assert.ok(!(masked[ex.styleId]?.[ex.targetInstrumentId] || []).includes(ex.bandKey), `${ex.styleId}: ${ex.targetItem.label} geht im Mix unter`);
        assert.equal(ex.choices.length, ex.bandChoices.length * 2);
        // Der Lautheitsausgleich gilt nur für den ganzen Mix
        assert.equal(sb.buildProdEqMixOptions(ex).trackFx[ex.targetInstrumentId].eq.makeupGain, 1);
      }
      assert.deepEqual([...seen].sort(), ["bass", "brass", "guitar", "perc", "piano", "strings"]);
      for (const [style, tracks] of Object.entries(masked)) {
        for (const [inst, bands] of Object.entries(tracks)) {
          const all = getLex("STUDIO_INST_EQ_BANDS")[inst];
          assert.ok(all.filter(b => !bands.includes(b)).length >= 2, `${style}: ${inst} behält mindestens zwei Bänder`);
        }
      }

      // Teil-Feedback in Stufe 2: Band richtig, Richtung falsch → Band bleibt gesichert
      appState.setProdLevel("prod-eq-mix", 2);
      sb.generateProdEqMixExercise();
      const ex2 = appState.currentExercise;
      const wrongDir = ex2.direction === "cut" ? "boost" : "cut";
      sb.evaluateProdEqMixPick(ex2, wrongDir, ex2.bandKey, null);
      assert.equal(ex2.solved, undefined, "Bei falscher Richtung noch nicht gelöst");
      assert.equal(ex2.lockedBandKey, ex2.bandKey, "Richtiges Band bleibt gesichert");
      assert.equal(ex2.wrongDirection, wrongDir);

      // Warum-Karten für studio-eq funktionieren und enthalten Hörbeispiel-Flag
      assert.equal(sb.getWhySoundKind(ex2), "studio-eq");
      const whyCard = sb.buildWhySoundCard("studio-eq", ex2.targetItem.key, ex2);
      assert.ok(whyCard && whyCard.hasExample === true && whyCard.title.includes(sb.getLocalizedProdFreq(ex2.bandKey).symbol));

      // Danach richtige Richtung wählen → gelöst!
      sb.handleProdEqMixDirectionPick(ex2.direction, null);
      assert.equal(ex2.solved, true, "Nach Korrektur der Richtung gelöst");
    } finally {
      appState.settings.mode = prevMode;
      appState.settings.prodEqMixDifficulty = prevLvl;
      appState.currentExercise = prevEx;
      appState.exam = prevExam;
      appState.currentView = prevView;
      sb.document.getElementById = prevGetById;
    }
  });

  t.test("prod-balance: alle 4 Stufen, Kanalzug-SVG, 1-Spur- & 2-Spur-Live-Fader mit Teil-Feedback, Warum? & Tutorial", { tier: "standard" }, () => {
    const prevMode = appState.settings.mode;
    const prevLvl = appState.settings.prodBalanceDifficulty;
    const prevEx = appState.currentExercise;
    const prevExam = appState.exam;
    const prevView = appState.currentView;
    const prevGetById = sb.document.getElementById;
    const stubs = {
      centralStageCard: t.createStubElement(),
      stageSubtext: t.createStubElement(),
      stageMainText: t.createStubElement(),
      stageFunctionText: t.createStubElement(),
      stageBurstLayer: t.createStubElement(),
      stageSoundstageVisual: t.createStubElement(),
      feedbackContainer: t.createStubElement(),
      soundstageControlWrap: t.createStubElement(),
      tonicRefBtn: t.createStubElement(),
      tonicRefLabel: t.createStubElement(),
      studioBalSubmitBtn: t.createStubElement()
    };
    sb.document.getElementById = (id) => stubs[id] || prevGetById.call(sb.document, id);
    try {
      appState.exam = { active: false };
      appState.currentView = "exercise";

      for (let lvl = 1; lvl <= 4; lvl++) {
        appState.setProdLevel("prod-balance", lvl);
        sb.generateProdBalanceExercise();
        const ex = appState.currentExercise;
        assert.equal(ex.type, "prod-balance");
        assert.equal(ex.level, lvl);
        assert.ok(ex.arrangement && ex.arrangement.tracks.length >= 5, `Stufe ${lvl}: Band-Arrangement vorhanden`);

        if (lvl === 1) assert.equal(ex.choices.length, 5);
        if (lvl === 2) assert.equal(ex.choices.length, 7);
        if (lvl === 3) {
          assert.equal(ex.choices.length, 0);
          assert.equal(ex.targetTracks.length, 1);
          assert.ok(Math.abs(ex.targetTracks[0].targetFaderDb) >= 3);
          assert.equal(ex.faderValues[ex.targetTracks[0].id], 0);
        }
        if (lvl === 4) {
          assert.equal(ex.choices.length, 0);
          assert.equal(ex.targetTracks.length, 2);
          assert.notEqual(ex.targetTracks[0].id, ex.targetTracks[1].id, "2 verschiedene Zielspuren");
          assert.ok(ex.targetTracks[0].targetFaderDb * ex.targetTracks[1].targetFaderDb < 0, "Eine Spur zu laut, eine zu leise");
        }

        const svgBefore = sb.buildProdBalanceVisualSVG(ex);
        assert.ok(svgBefore.includes("studio-bal-svg"), `Kanalzug-SVG Stufe ${lvl}`);
        assert.equal(sb.getTutorialGroupId(ex), "studio-balance");
      }

      // Stufe 4: 2-Spur-Fader-Abgleich mit Teil-Feedback (Spur 1 stimmt, Spur 2 noch daneben)
      appState.setProdLevel("prod-balance", 4);
      sb.generateProdBalanceExercise();
      const ex4 = appState.currentExercise;
      const [t0, t1] = ex4.targetTracks;
      ex4.faderValues[t0.id] = t0.targetFaderDb; // exakt getroffen
      ex4.faderValues[t1.id] = 0;                // >= 3 dB daneben
      sb.handleProdBalanceFaderSubmit();
      assert.equal(ex4.solved, undefined, "Bei nur 1 von 2 Spuren noch nicht gelöst");
      assert.equal(ex4.faderEval[t0.id], "ok", "Spur 1 wird als passend markiert");
      assert.equal(ex4.faderEval[t1.id], "wrong", "Spur 2 wird als falsch markiert");

      // Spur 2 innerhalb ±1,5 dB angleichen → gelöst!
      ex4.faderValues[t1.id] = t1.targetFaderDb - 1.0;
      sb.handleProdBalanceFaderSubmit();
      assert.equal(ex4.solved, true, "Beide Spuren innerhalb ±1,5 dB → gelöst");
      assert.equal(ex4.faderEval[t0.id], "ok");
      assert.equal(ex4.faderEval[t1.id], "ok");

      // Warum-Karte für studio-balance
      assert.equal(sb.getWhySoundKind(ex4), "studio-balance");
      const card = sb.buildWhySoundCard("studio-balance", "+3", ex4);
      assert.ok(card && card.hasExample === true && card.title.includes("+3"));
    } finally {
      appState.settings.mode = prevMode;
      appState.settings.prodBalanceDifficulty = prevLvl;
      appState.currentExercise = prevEx;
      appState.exam = prevExam;
      appState.currentView = prevView;
      sb.document.getElementById = prevGetById;
    }
  });

  t.test("prod-reverb: alle 4 Stufen, Raum- & Hallfahnen-SVG, 3-Instrumenten-Tiefenstaffelung, Warum? & Tutorial", { tier: "standard" }, () => {
    const prevMode = appState.settings.mode;
    const prevLvl = appState.settings.prodReverbDifficulty;
    const prevEx = appState.currentExercise;
    const prevExam = appState.exam;
    const prevView = appState.currentView;
    const prevGetById = sb.document.getElementById;
    const stubs = {
      centralStageCard: t.createStubElement(),
      stageSubtext: t.createStubElement(),
      stageMainText: t.createStubElement(),
      stageFunctionText: t.createStubElement(),
      stageBurstLayer: t.createStubElement(),
      stageSoundstageVisual: t.createStubElement(),
      feedbackContainer: t.createStubElement(),
      soundstageControlWrap: t.createStubElement(),
      tonicRefBtn: t.createStubElement(),
      tonicRefLabel: t.createStubElement(),
      studioRevMultiSubmitBtn: t.createStubElement()
    };
    sb.document.getElementById = (id) => stubs[id] || prevGetById.call(sb.document, id);
    try {
      appState.exam = { active: false };
      appState.currentView = "exercise";

      for (let lvl = 1; lvl <= 4; lvl++) {
        appState.setProdLevel("prod-reverb", lvl);
        sb.generateProdReverbExercise();
        const ex = appState.currentExercise;
        assert.equal(ex.type, "prod-reverb");
        assert.equal(ex.level, lvl);
        assert.ok(ex.arrangement && ex.arrangement.tracks.length >= 5);

        if (lvl === 1) assert.equal(ex.choices.length, 3);
        if (lvl === 2) assert.equal(ex.choices.length, 4);
        if (lvl === 3) {
          assert.equal(ex.choices.length, 4);
          assert.ok(ex.arrangement.tracks.every(tr => tr.reverbSend === 0), "Begleitspuren bleiben trocken für klare Hallfahne");
        }
        if (lvl === 4) {
          assert.equal(ex.targetTracks.length, 3);
          const keys = new Set(ex.targetTracks.map(tr => tr.reverbKey));
          assert.equal(keys.size, 3, "Stufe 4 verteilt alle 3 Tiefen-Ebenen eindeutig");
        }

        const svgBefore = sb.buildProdReverbVisualSVG(ex);
        assert.ok(svgBefore.includes("studio-rev-svg"), `Reverb-SVG Stufe ${lvl}`);
        ex.solved = true;
        const svgSolved = sb.buildProdReverbVisualSVG(ex);
        assert.ok(svgSolved.includes("studio-rev-svg"));
        ex.solved = false;
        assert.equal(sb.getTutorialGroupId(ex), "studio-reverb");
      }

      // Stufe 4: 3-Instrumenten-Tiefenstaffelung mit Teil-Feedback
      appState.setProdLevel("prod-reverb", 4);
      sb.generateProdReverbExercise();
      const ex4 = appState.currentExercise;
      const [a, b, c] = ex4.targetTracks;
      ex4.multiAssignments = { [a.id]: a.reverbKey, [b.id]: c.reverbKey, [c.id]: b.reverbKey };
      sb.handleProdReverbMultiSubmit();
      assert.equal(ex4.solved, undefined);
      assert.equal(ex4.multiEval[a.id], "ok");
      assert.equal(ex4.multiEval[b.id], "wrong");
      assert.equal(ex4.multiEval[c.id], "wrong");

      // Korrigieren → gelöst!
      ex4.multiAssignments = { [a.id]: a.reverbKey, [b.id]: b.reverbKey, [c.id]: c.reverbKey };
      sb.handleProdReverbMultiSubmit();
      assert.equal(ex4.solved, true);

      // Warum-Karte für studio-reverb
      assert.equal(sb.getWhySoundKind(ex4), "studio-reverb");
      const card = sb.buildWhySoundCard("studio-reverb", "far", ex4);
      assert.ok(card && card.hasExample === true && card.title.length > 0);
    } finally {
      appState.settings.mode = prevMode;
      appState.settings.prodReverbDifficulty = prevLvl;
      appState.currentExercise = prevEx;
      appState.exam = prevExam;
      appState.currentView = prevView;
      sb.document.getElementById = prevGetById;
    }
  });

  t.test("prod-comp: alle 4 Stufen, A/B-Umschaltung, Kennlinien- & GR-SVG, Warum?, Tutorial und Prüfungs-Replay (prod_l5/prod_l6)", { tier: "fast" }, () => {
    const appState = getLex("state");
    const prevMode = appState.settings.mode;
    const prevLvl = appState.settings.prodCompDifficulty;
    const prevEx = appState.currentExercise;
    const prevExam = appState.exam;
    const prevView = appState.currentView;
    const prevGetById = sb.document.getElementById;

    try {
      appState.exam = { active: false };
      appState.currentView = "exercise";
      appState.settings.mode = "prod-comp";
      sb.document.getElementById = () => null;

      for (const lvl of [1, 2, 3, 4]) {
        appState.setProdLevel("prod-comp", lvl);
        sb.generateProdCompExercise();
        const ex = appState.currentExercise;
        assert.equal(ex.type, "prod-comp");
        assert.equal(ex.level, lvl);
        assert.ok(ex.arrangement && ex.arrangement.tracks.length >= 5);
        assert.ok(ex.choices.includes(ex.targetItem.key), `Ziel ${ex.targetItem.key} in choices (Stufe ${lvl})`);

        if (lvl === 1) {
          assert.deepStrictEqual([...ex.choices], ["A", "B"]);
          assert.equal(ex.abListeningSlot, "A");
          assert.equal(ex.studioBypassed, ex.targetItem.key !== "A");
          sb.switchProdCompAbSlot(ex, "B");
          assert.equal(ex.abListeningSlot, "B");
          assert.equal(ex.studioBypassed, ex.targetItem.key !== "B");
        }
        if (lvl === 2) assert.deepStrictEqual([...ex.choices], ["off", "medium", "heavy"]);
        if (lvl === 3) {
          assert.deepStrictEqual([...ex.choices], ["off", "fast", "slow"]);
          assert.ok(getLex("STUDIO_COMP_TRANSIENT_STYLES").includes(ex.styleId), "Stufe 3 nutzt transientenreiche Stile");
        }
        if (lvl === 4) assert.deepStrictEqual([...ex.choices], ["punchy", "smooth", "pumping"]);

        const svgBefore = sb.buildProdCompVisualSVG(ex);
        assert.ok(svgBefore.includes("studio-comp-svg"), `Comp-SVG Stufe ${lvl}`);
        ex.solved = true;
        const svgSolved = sb.buildProdCompVisualSVG(ex);
        assert.ok(svgSolved.includes("studioCompGrBar"));
        ex.solved = false;
        assert.equal(sb.getTutorialGroupId(ex), "studio-comp");
      }

      // Warum-Karte & Prüfungs-Presets prod_l5 / prod_l6
      appState.setProdLevel("prod-comp", 2);
      sb.generateProdCompExercise();
      const ex2 = appState.currentExercise;
      assert.equal(sb.getWhySoundKind(ex2), "studio-comp");
      const card = sb.buildWhySoundCard("studio-comp", "heavy", ex2);
      assert.ok(card && card.hasExample === true && card.title.length > 0);

      const prodPresets = getLex("EXAM_CATEGORY_LEVELS").production.presets;
      const l5 = prodPresets.find(p => p.id === "prod_l5");
      const l6 = prodPresets.find(p => p.id === "prod_l6");
      assert.ok(l5 && l5.modes.includes("prod-eq-mix") && l5.modes.includes("prod-balance"), "prod_l5 vorhanden");
      assert.ok(l6 && l6.modes.includes("prod-reverb") && l6.modes.includes("prod-comp"), "prod_l6 vorhanden");

      // Exam-Snapshot + Replay für prod-comp
      const snap = sb.buildExamChoiceSnapshot(ex2, "off", ex2.targetItem.key);
      assert.equal(snap.type, "prod-comp");
      const engine = getLex("audioEngine");
      const origPlay = engine.playStudioMix;
      const calls = [];
      engine.playStudioMix = (arr, opts) => { calls.push({ arr, opts }); return 2400; };
      try {
        const ms = sb.playSingleExamReviewSnapshot(snap, "target");
        assert.ok(ms > 0 && calls.length === 1, "Exam-Replay spielt Studio-Mix ab");
      } finally {
        engine.playStudioMix = origPlay;
      }
    } finally {
      appState.settings.mode = prevMode;
      appState.settings.prodCompDifficulty = prevLvl;
      appState.currentExercise = prevEx;
      appState.exam = prevExam;
      appState.currentView = prevView;
      sb.document.getElementById = prevGetById;
    }
  });
};
