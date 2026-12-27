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
};
