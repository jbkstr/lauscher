/** Mikrofon der Singübungen: Es schließt von selbst, egal wie eine Runde endet, und sofort, wenn die Seite verdeckt wird. */
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex, fs, path, ROOT } = t;
  t.suite("sing");

  const flush = async () => { for (let i = 0; i < 20; i++) await Promise.resolve(); };

  /** Übungsansicht mit nachgebautem Mikrofon. `mic.hold = true` lässt den Start warten (Berechtigungsdialog). */
  function setup(ctx, mode = "sing-interval") {
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    ctx.dom();
    state.profile.exerciseTutorials = false;
    sb.stopExerciseTutorial({ keepPlayback: true, refreshExercise: false });
    sb.prepareAudioNonBlocking = () => {};
    sb.startSingMatchTraceLoop = () => {};
    const engine = getLex("audioEngine");
    engine.playStep = () => {};
    engine.stemLevels = { piano: 1 };
    const mic = { open: false, hold: false, starts: 0, gen: 0, release: null };
    sb.isPitchCaptureRunning = () => mic.open;
    sb.stopPitchCapture = () => { mic.gen++; mic.open = false; };
    sb.startPitchCapture = () => new Promise(resolve => {
      mic.starts++;
      const gen = mic.gen;
      mic.release = () => {
        mic.open = gen === mic.gen;
        resolve(mic.open ? { ok: true } : { ok: false, reason: "cancelled" });
      };
      if (!mic.hold) mic.release();
    });
    state.currentView = "exercise";
    state.settings.mode = mode;
    state.settings.singMatchAutoNext = false;
    sb.generateExercise();
    const session = getLex("_singMatch");
    return { state, timers, engine, mic, session };
  }

  function cleanup(session) {
    sb.stopSingMatchCapture();
    session.ex = null;
    session.phase = "idle";
    session.result = null;
  }

  const limitMs = () => getLex("SING_MATCH_CONFIG").idleMicCloseMs;

  async function startListening({ timers, session }, options = { withPrompt: false }) {
    sb.startSingMatchRound(options);
    await flush();
    if (options.withPrompt) timers.advance(sb.getSingMatchPromptPlan(session.ex).totalMs + 5);
    timers.advance(getLex("SING_MATCH_CONFIG").settleMaxMs + 5);
    assert.equal(session.phase, "listen");
  }

  // Jeder Weg endet mit offenem Mikrofon und ohne laufende Runde
  const endings = {
    "fertig gesungen": async env => {
      await startListening(env);
      sb.finishSingMatchListening();
      assert.equal(env.session.phase, "result");
    },
    "Stopp beim Vorspielen": async env => {
      sb.startSingMatchRound({ withPrompt: true });
      await flush();
      assert.equal(env.session.phase, "prompt");
      sb.stopPlayback();
    },
    "Stopp beim Zuhören": async env => {
      await startListening(env, { withPrompt: true });
      sb.stopPlayback();
    },
    "Weiter beim Zuhören": async env => {
      await startListening(env);
      sb.generateExercise();
    },
    "Stopp beim Mikrofonstart": async env => {
      env.mic.hold = true;
      sb.startSingMatchRound({ withPrompt: true });
      await flush();
      assert.equal(env.session.phase, "starting");
      sb.stopPlayback();
      env.mic.release();
      await flush();
    },
    "Weiter beim Mikrofonstart": async env => {
      env.mic.hold = true;
      sb.startSingMatchRound({ withPrompt: true });
      await flush();
      sb.generateExercise();
      env.mic.release();
      await flush();
    }
  };

  t.test("iOS-App: Das Rohmikrofon gehört dem Stimmgerät, nach einem Fehlschlag gilt getUserMedia", { tier: "fast" }, async ctx => {
    const state = ctx.resetAppState();
    ctx.dom();
    let starts = 0;
    const mediaDevices = sb.navigator.mediaDevices;
    sb.navigator.mediaDevices = { getUserMedia: async () => null };
    const plugin = { start: async () => { starts++; throw Object.assign(new Error("x"), { code: "NO_SIGNAL" }); }, readBuffer: async () => ({}), stop: async () => {} };
    sb.getNativeRawAudioTunerPlugin = () => plugin;
    sb.isNativeIOSProfileApp = () => true;
    sb.requestRawTunerMediaStream = async () => { throw new Error("kein Mikrofon im Test"); };
    assert.equal(sb.getPitchCaptureNativePlugin(), null);
    assert.equal(sb.getTunerRawMicPlugin(), plugin);
    state.currentView = "tuner";
    await sb.startTunerSession();
    await sb.startTunerSession();
    sb.navigator.mediaDevices = mediaDevices;
    assert.equal(starts, 1, "der zweite Tipp geht gleich an getUserMedia");
    assert.equal(sb.getTunerRawMicPlugin(), null);
    sb.isNativeIOSProfileApp = () => false;
    assert.equal(sb.getTunerRawMicPlugin(), plugin, "Android versucht es jedes Mal");
    assert.equal(sb.getPitchCaptureNativePlugin(), plugin);
  });

  t.test("Native Aufnahme: Nachzügler der vorigen Sitzung beenden die neue nicht", { tier: "fast" }, async ctx => {
    ctx.useFakeTimers();
    const starts = [];
    const reads = [];
    let stops = 0;
    sb.getNativeRawAudioTunerPlugin = () => ({
      start: () => new Promise(resolve => starts.push(() => resolve({ sampleRate: 48000, bufferSize: 4096 }))),
      readBuffer: () => new Promise(resolve => reads.push(resolve)),
      stop: async () => { stops++; }
    });
    const capture = getLex("_pitchCapture");
    // Abgebrochener Start, direkt danach ein neuer
    const first = sb.startPitchCapture();
    await flush();
    sb.stopPitchCapture();
    const second = sb.startPitchCapture();
    await flush();
    starts[0]();
    assert.equal((await first).reason, "cancelled");
    assert.equal(stops, 0, "der alte Start darf die neue Aufnahme nicht beenden");
    starts[1]();
    assert.equal((await second).ok, true);
    // Späte Antwort „läuft nicht mehr“ der vorigen Aufnahme
    sb.pitchCaptureTick();
    sb.stopPitchCapture();
    const third = sb.startPitchCapture();
    await flush();
    starts[2]();
    await third;
    sb.pitchCaptureTick();
    reads[0]({ running: false });
    await flush();
    assert.deepEqual([capture.running, capture.nativePending], [true, true]);
    let reason = "";
    sb.setPitchCaptureStoppedListener(r => { reason = r; });
    reads[1]({ running: false });
    await flush();
    assert.deepEqual([capture.running, reason], [false, "native-stopped"]);
    sb.setPitchCaptureStoppedListener(null);
    // Bricht niemand neu an, schließt der abgebrochene Start das Mikrofon selbst
    stops = 0;
    const last = sb.startPitchCapture();
    await flush();
    sb.stopPitchCapture();
    starts[3]();
    await last;
    assert.equal(stops, 1);
  });

  for (const [name, run] of Object.entries(endings)) {
    t.test(`Mikrofon schließt nach der Pause von selbst: ${name}`, { tier: "fast" }, async ctx => {
      const env = setup(ctx);
      await run(env);
      assert.ok(["idle", "result"].includes(env.session.phase), `Runde läuft noch (${env.session.phase})`);
      assert.equal(env.mic.open, true, "Mikrofon bleibt für die nächste Runde kurz offen");
      env.timers.advance(limitMs());
      assert.equal(env.mic.open, false, `Mikrofon nach ${limitMs() / 1000} s Pause noch offen`);
      cleanup(env.session);
    });
  }

  t.test("Mikrofon-Zeitlimit: neue Runde stellt es neu, Abbruch und Referenzton verlängern es nicht", { tier: "fast" }, async ctx => {
    const env = setup(ctx);
    const { timers, mic, session } = env;
    await startListening(env);
    sb.finishSingMatchListening();
    timers.advance(limitMs() - 1000);
    assert.equal(mic.open, true);
    await startListening(env);
    assert.equal(mic.starts, 1, "offenes Mikrofon wird weiterbenutzt");
    timers.advance(limitMs() / 2);
    assert.equal(mic.open, true, "laufende Runde darf das alte Zeitlimit nicht treffen");
    sb.stopPlayback();
    for (let i = 0; i < 6; i++) { timers.advance(limitMs() / 12); sb.abortSingMatchRound(); }
    assert.equal(mic.open, false, "wiederholtes Abbrechen hält das Mikrofon offen");
    cleanup(session);
  });

  t.test("Mikrofon-Zeitlimit: hängendes Vorspiel (fremder Engine-Stopp) endet und gibt die Übung wieder frei", { tier: "fast" }, async ctx => {
    const env = setup(ctx);
    sb.startSingMatchRound({ withPrompt: true });
    await flush();
    env.engine.stopPlayback();
    env.timers.advance(limitMs());
    assert.equal(env.mic.open, false);
    assert.equal(env.session.phase, "idle");
    assert.equal(env.state.isPlaying, false);
    cleanup(env.session);
  });

  t.test("Übungswechsel während des Mikrofonstarts: außerhalb der Singübungen bleibt das Mikrofon zu", { tier: "fast" }, async ctx => {
    const env = setup(ctx);
    env.mic.hold = true;
    sb.startSingMatchRound({ withPrompt: true });
    await flush();
    sb.stopPlayback();
    env.state.settings.mode = "interval-melodic";
    sb.generateExercise();
    env.mic.release();
    await flush();
    assert.equal(env.mic.open, false);
    cleanup(env.session);
  });

  t.test("Zeitlimit ist länger als jeder Abschnitt einer Runde (alle Singübungen & Stufen)", { tier: "fast" }, ctx => {
    const env = setup(ctx);
    const cfg = getLex("SING_MATCH_CONFIG");
    const registry = getLex("EXERCISE_MODE_REGISTRY");
    let checked = 0;
    for (const [mode, spec] of Object.entries(registry)) {
      if (!sb.isSingMatchMode(mode)) continue;
      for (const level of spec.levels) {
        sb.applyFullExerciseConfigToState({ mode, level });
        for (let i = 0; i < 5; i++) {
          sb.generateExercise();
          const ex = env.state.currentExercise;
          const promptMs = sb.getSingMatchPromptPlan(ex).totalMs + cfg.settleMaxMs;
          const listenMs = sb.getSingMatchListenWindowMs(ex);
          assert.ok(promptMs < cfg.idleMicCloseMs, `${mode} ${level}: Vorspiel ${promptMs} ms`);
          assert.ok(listenMs < cfg.idleMicCloseMs, `${mode} ${level}: Zuhören ${listenMs} ms`);
          checked++;
        }
      }
    }
    assert.ok(checked >= 25, `zu wenige Fälle (${checked})`);
    cleanup(env.session);
  });

  t.test("Seite verdeckt: Mikrofon schließt in jeder Phase sofort, auch ein wartender Start", { tier: "fast" }, async ctx => {
    const hide = () => sb.closeSingMatchMicUnattended();

    let env = setup(ctx);
    await startListening(env, { withPrompt: true });
    hide();
    assert.equal(env.mic.open, false, "beim Zuhören");
    assert.equal(env.session.phase, "idle");
    assert.equal(env.state.isPlaying, false);
    cleanup(env.session);

    env = setup(ctx);
    sb.startSingMatchRound({ withPrompt: true });
    await flush();
    hide();
    assert.equal(env.mic.open, false, "beim Vorspielen");
    env.timers.advance(20000);
    assert.equal(env.session.phase, "idle", "Vorspiel geht nach dem Verdecken nicht ins Zuhören über");
    cleanup(env.session);

    for (const stopFirst of [false, true]) {
      env = setup(ctx);
      env.mic.hold = true;
      sb.startSingMatchRound({ withPrompt: true });
      await flush();
      if (stopFirst) sb.stopPlayback();
      hide();
      env.mic.release();
      await flush();
      assert.equal(env.mic.open, false, `beim Mikrofonstart (vorher gestoppt: ${stopFirst})`);
      assert.equal(env.session.phase, "idle");
      cleanup(env.session);
    }
  });

  t.test("Seite nach einem Treffer verdeckt: Ergebnis bleibt, „Automatisch weiter“ öffnet das Mikrofon nicht erneut", { tier: "fast" }, async ctx => {
    const env = setup(ctx);
    env.state.settings.singMatchAutoNext = true;
    await startListening(env);
    const ex = env.state.currentExercise;
    const start = env.session.listenStartAt;
    env.session.frames = Array.from({ length: 40 }, (_, i) => ({
      t: start + i * 25, voiced: true, midi: ex.singTask.targetMidi, db: -24, floorDb: -60
    }));
    sb.finishSingMatchListening();
    assert.equal(env.session.result.status, "hit");
    const sub = sb.document.getElementById("singPadSub");
    assert.match(sub.textContent, /^Die nächste Aufgabe kommt gleich/);
    sb.closeSingMatchMicUnattended();
    assert.equal(env.mic.open, false);
    assert.equal(env.session.phase, "result", "Ergebnis bleibt stehen");
    assert.equal(sub.textContent, "Tippe für die nächste Aufgabe.", "keine Ankündigung ohne Automatik");
    env.timers.advance(10000);
    await flush();
    assert.equal(env.state.currentExercise, ex);
    assert.equal(env.mic.open, false);
    cleanup(env.session);
  });

  t.test("app.js schließt das Sing-Mikrofon beim Verdecken auf jeder Plattform, nicht nur auf iOS", { tier: "fast", isolate: false }, () => {
    const src = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
    const hidden = src.slice(src.indexOf('else if (document.visibilityState === "hidden")'));
    const general = hidden.slice(0, hidden.indexOf("if (isIOSLikeDevice()"));
    assert.ok(general.length > 0 && general.length < 1500, "Zweig für die verdeckte Seite nicht gefunden");
    assert.match(general, /closeSingMatchMicUnattended\(\)/);
  });

  t.test("N-08: Unerwarteter nativer Stopp (frame.running === false) meldet onStopped und holt sing-match sofort aus listen", { tier: "fast" }, async ctx => {
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    ctx.dom();
    state.profile.exerciseTutorials = false;
    sb.stopExerciseTutorial({ keepPlayback: true, refreshExercise: false });
    sb.prepareAudioNonBlocking = () => {};
    sb.startSingMatchTraceLoop = () => {};
    const engine = getLex("audioEngine");
    engine.playStep = () => {};
    engine.stemLevels = { piano: 1 };

    let nativeRunning = true;
    sb.getNativeRawAudioTunerPlugin = () => ({
      start: async () => ({ sampleRate: 48000, bufferSize: 4096, bluetoothMic: false }),
      readBuffer: async () => (nativeRunning ? { running: true, unchanged: true, seq: 0 } : { running: false }),
      stop: async () => { nativeRunning = false; }
    });

    const session = getLex("_singMatch");
    try {
      state.currentView = "exercise";
      state.settings.mode = "sing-interval";
      state.settings.singMatchAutoNext = false;
      sb.generateExercise();

      sb.startSingMatchRound({ withPrompt: false });
      await flush();
      timers.advance(getLex("SING_MATCH_CONFIG").settleMaxMs + 5);
      await flush();
      assert.equal(session.phase, "listen");
      assert.equal(sb.isPitchCaptureRunning(), true);

      // Android entzieht das Mikrofon (Anruf/Assistent) → nächster readBuffer liefert running: false
      nativeRunning = false;
      timers.advance(getLex("PITCH_CAPTURE_CONFIG").hopMs + 5);
      await flush();

      assert.equal(sb.isPitchCaptureRunning(), false, "pitch-capture muss gestoppt sein");
      assert.equal(session.phase, "idle", "sing-match darf nicht bis zum 45s-Timer in listen hängen");
      assert.equal(session.idleTimer, 0, "Idle-Timer muss geleert sein");
    } finally {
      cleanup(session);
    }
  });
};
