/** Bestandstests für audit (aus scripts/run-tests.js überführt). */
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex, fs, path, vm, ROOT, createStubElement, loadAppSandbox } = t;
  const appState = getLex("state");
  let _tier = "standard";
  const runTest = (name, fn) => t.test(name, { tier: _tier, isolate: false, realTime: true }, fn);
  const runAsyncTest = (name, fn) => t.test(name, { tier: _tier, isolate: false, realTime: true }, fn);

  _tier = "standard";
  t.suite("audit");
  runTest("Audit-Regressionen (Paket 0.2): Auto-Weiter, Mix-Undo-Titel, Erinnerungs-Thema & Null-Button", () => {
    const prevSettings = { ...appState.settings };
    const prevProfile = appState.profile;
    const prevExam = appState.exam;
    const prevEx = appState.currentExercise;
    const prevLastWrong = appState.lastAnswerWasWrong;
    const origShowUndoToast = sb.showUndoToast;
    const origGetById = sb.document.getElementById;
    try {
      // 1. setAutoNextPreference synchronisiert auch singMatchAutoNext
      sb.setAutoNextPreference(false);
      assert.equal(appState.settings.singMatchAutoNext, false, "singMatchAutoNext muss bei Auto-Weiter=Aus ebenfalls false sein");
      sb.setAutoNextPreference(true);
      assert.equal(appState.settings.singMatchAutoNext, true, "singMatchAutoNext muss bei Auto-Weiter=An ebenfalls true sein");

      // 2. deleteProfileMix nutzt removed.title statt removed.name im Undo-Toast
      let capturedToastMsg = "";
      sb.showUndoToast = (msg) => { capturedToastMsg = String(msg || ""); };
      appState.profile = sb.createDefaultProfile();
      appState.profile.mixes = [sb.sanitizeMixEntry({ id: "mix_undo_test", title: "Konzert-Mix", mode: "cadence", level: 2 })];
      sb.deleteProfileMix("mix_undo_test");
      assert.ok(capturedToastMsg.includes("Konzert-Mix"), `Undo-Toast muss Mix-Titel enthalten, war: ${capturedToastMsg}`);

      // 3. getReminderCurrentCategory liest profile.practice.mode (nicht lastMode)
      appState.profile.hasPracticed = true;
      appState.profile.practice = { mode: "rhythm-meter" };
      appState.settings.mode = "cadence";
      assert.equal(sb.getReminderCurrentCategory(), "rhythm", "Erinnerungsthema muss aus practice.mode kommen");

      // 4. handleAnswer darf bei btnElement === null und falscher Antwort nicht werfen
      appState.exam = null;
      appState.lastAnswerWasWrong = false;
      appState.settings.mode = "interval-melodic";
      appState.settings.intervalDifficulty = 1;
      sb.generateExercise();
      const ex = appState.currentExercise;
      const wrongChoice = (ex.choices || []).find(k => k !== ex.targetItem?.key);
      assert.ok(wrongChoice, "Braucht mindestens eine falsche Auswahlmöglichkeit");
      const stubEls = new Map();
      sb.document.getElementById = (id) => {
        if (typeof id === "string" && id.startsWith("barCard_")) return null;
        if (!stubEls.has(id)) {
          const el = createStubElement();
          el.id = id;
          el.remove = () => {};
          stubEls.set(id, el);
        }
        return stubEls.get(id);
      };
      assert.doesNotThrow(() => sb.handleAnswer(wrongChoice, null));
      assert.equal(appState.lastAnswerWasWrong, true, "Falsche Antwort ohne Button muss trotzdem gewertet werden");
    } finally {
      sb.document.getElementById = origGetById;
      sb.showUndoToast = origShowUndoToast;
      appState.profile = prevProfile;
      Object.assign(appState.settings, prevSettings);
      appState.exam = prevExam;
      appState.currentExercise = prevEx;
      appState.lastAnswerWasWrong = prevLastWrong;
      sb.saveUserProfile(appState.profile);
    }
  });

  // =====================================================
  runTest("Audit-Regressionen (Paket 0.3): Entdecker-Modus in Tagesrunde & „Gerade knifflig“", () => {
    const prevSettings = { ...appState.settings };
    const prevProfile = appState.profile;
    const prevExam = appState.exam;
    const prevDrill = appState.focusDrill;
    try {
      const policy = getLex("EXPLORER_MODE_POLICY");
      const today = sb.getReviewWeightDay();
      const statDay = sb.getLevelStatsDay();
      appState.exam = null;
      appState.profile = sb.createDefaultProfile();
      appState.settings.explorerMode = true;
      appState.settings.mode = "interval-melodic";
      appState.settings.intervalDifficulty = 7;

      // 1. Versteckte Modi und zu hohe Stufen in levelStats werden ausgefiltert
      appState.profile.levelStats = {
        "intonation:2": { recent: [1, 1, 1, 1, 1], lastDay: statDay, mastered: true },
        "interval-drone:1": { recent: [1, 1, 1, 1, 1], lastDay: statDay, mastered: true },
        "chord-inversions:1": { recent: [1, 1, 1, 1, 1], lastDay: statDay, mastered: true },
        "prod-tone:1": { recent: [1, 1, 1, 1, 1], lastDay: statDay, mastered: true },
        "modes-scale:1": { recent: [1, 1, 1, 1, 1], lastDay: statDay, mastered: true },
        "interval-melodic:7": { recent: [1, 1, 1, 1, 1], lastDay: statDay, mastered: false },
        "solfege:11": { recent: [1, 1, 1, 1, 1], lastDay: statDay, mastered: false },
        "cadence:4:last": { recent: [1, 1, 1, 1, 1], lastDay: statDay, mastered: false },
        "rhythm-dictation:3": { recent: [1, 1, 1, 1, 1], lastDay: statDay, mastered: false }
      };

      assert.equal(sb.parseDailyRoundNodeKey("intonation:2"), null, "intonation im Entdecker-Modus gesperrt");
      assert.equal(sb.parseDailyRoundNodeKey("interval-drone:1"), null, "interval-drone im Entdecker-Modus gesperrt");
      assert.equal(sb.parseDailyRoundNodeKey("chord-inversions:1"), null, "chord-inversions im Entdecker-Modus gesperrt");
      assert.equal(sb.parseDailyRoundNodeKey("prod-tone:1"), null, "prod-tone im Entdecker-Modus gesperrt");
      assert.equal(sb.parseDailyRoundNodeKey("interval-melodic:7"), null, "Intervalle Stufe 7 über Entdecker-Limit");
      assert.equal(sb.parseDailyRoundNodeKey("solfege:11"), null, "Moll-Solfège über Entdecker-Limit");
      assert.equal(sb.parseDailyRoundNodeKey("cadence:4:last"), null, "Kadenz Stufe 4 über Entdecker-Limit");
      assert.equal(sb.parseDailyRoundNodeKey("rhythm-dictation:3"), null, "Rhythmus-Diktat Stufe 3 über Entdecker-Limit");
      assert.deepEqual({ ...sb.parseDailyRoundNodeKey("interval-melodic:3") }, { mode: "interval-melodic", level: 3 });
      assert.deepEqual({ ...sb.parseDailyRoundNodeKey("solfege:4") }, { mode: "solfege", level: 4 });
      assert.deepEqual({ ...sb.parseDailyRoundNodeKey("cadence:2:last") }, { mode: "cadence", level: 2 });

      // 2. reviewConfusions & reviewWeights mit versteckten Modi und Profi-Paaren
      appState.profile.reviewWeights = {
        "intonation": { "flat": [4, today] },
        "prod-tone": { "250": [4, today] },
        "interval-drone": { "P1": [4, today] },
        "chord-inversions": { "root": [4, today] }
      };
      appState.profile.reviewConfusions = {
        "intonation": { "flat>clean": [4, today] },
        "prod-tone": { "250>500": [4, today] },
        "modes-scale": { "dorian>aeolian": [4, today] },
        "chord-inversions": { "root>inv1": [4, today] },
        "interval-drone": { "P1>M3": [4, today] },
        "solfege-minor": { "Me>Le": [4, today] },
        "cadence": { "V7>V/V": [4, today] },
        "interval-melodic": { "M6>m6": [4, today], "P1>M3": [2.5, today] }
      };

      const spots = sb.getTrickySpots(10, 1);
      assert.equal(spots.length, 1, `Im Entdecker-Modus darf nur das erlaubte Paar P1/M3 übrig bleiben, war: ${JSON.stringify(spots)}`);
      assert.equal(spots[0].scope, "interval-melodic");
      assert.deepEqual([...spots[0].keys].sort(), ["M3", "P1"]);

      // 3. getFocusDrillLevel & startFocusDrill respektieren Entdecker-Limits
      assert.equal(sb.getFocusDrillLevel("interval-melodic", ["P1", "M3"]), 1, "Aktuelle Stufe 7 darf im Entdecker-Modus nicht übernommen werden");
      assert.equal(sb.getFocusDrillLevel("interval-melodic", ["M6", "m6"]), null, "Paar erst ab Stufe 5 → im Entdecker-Modus null");
      assert.equal(sb.getFocusDrillLevel("solfege-minor", ["Me", "Le"]), null, "Moll-Solfège im Entdecker-Modus gesperrt");
      assert.equal(sb.getFocusDrillLevel("intonation", ["flat", "clean"]), null, "Intonation im Entdecker-Modus gesperrt");
      assert.equal(sb.startFocusDrill({ scope: "prod-tone", keys: ["250", "500"], score: 4 }), false);
      assert.equal(sb.startFocusDrill({ scope: "solfege-minor", keys: ["Me", "Le"], score: 4 }), false);

      // 4. buildDailyRoundPlan liefert ausschließlich erlaubte Modi & Stufen
      const plan = sb.buildDailyRoundPlan(12);
      assert.ok(plan.blocks.length >= 1, "Tagesrunde hat mindestens einen Block");
      for (const block of plan.blocks) {
        assert.equal(sb.isModeAllowedInExplorerMix(block.mode), true, `Block-Modus ${block.mode} im Entdecker-Modus nicht erlaubt`);
        const maxLvl = policy.maxLevelsByMode[block.mode];
        assert.ok(typeof maxLvl === "number" && (block.level <= maxLvl || sb.isExerciseEntryLevel(block.mode, block.level)), `Block ${block.mode}:${block.level} überschreitet Entdecker-Limit ${maxLvl}`);
      }

      // 5. Bei deaktiviertem Entdecker-Modus sind Profi-Stufen wieder normal verfügbar
      appState.settings.explorerMode = false;
      assert.equal(sb.getFocusDrillLevel("solfege-minor", ["Me", "Le"]), 11);
      assert.equal(sb.getFocusDrillLevel("interval-melodic", ["M6", "m6"]), 5);
      assert.deepEqual({ ...sb.parseDailyRoundNodeKey("interval-melodic:7") }, { mode: "interval-melodic", level: 7 });
    } finally {
      appState.profile = prevProfile;
      Object.assign(appState.settings, prevSettings);
      appState.exam = prevExam;
      appState.focusDrill = prevDrill;
      sb.saveUserProfile(appState.profile);
    }
  });

  // =====================================================
  runTest("Audit-Regressionen (Paket 1.1): Soundstage-Bus-Cleanup, Hall-Return, Metronom-Abbruch & Fisher-Yates", () => {
    const makeAudioParam = (v = 0) => ({
      value: v,
      setValueAtTime(val) { this.value = val; },
      linearRampToValueAtTime(val) { this.value = val; },
      setTargetAtTime(val) { this.value = val; },
      cancelScheduledValues() {}
    });
    const makeMockNode = () => ({
      gain: makeAudioParam(1),
      pan: makeAudioParam(0),
      connectedTo: [],
      disconnected: false,
      stopped: false,
      connect(dest) { this.connectedTo.push(dest); return dest; },
      disconnect() { this.disconnected = true; },
      stop() { this.stopped = true; }
    });

    // 1. A-03 & A-20: Soundstage-Bus-Cleanup & Hall-Return bei 0 % Mixer-Hall
    const eng = getLex("new AudioEngine()");
    const mockCtx = {
      state: "running",
      currentTime: 10.0,
      createGain: () => makeMockNode(),
      createStereoPanner: () => makeMockNode(),
      createBufferSource: () => makeMockNode()
    };
    eng.isInitialized = true;
    eng.rawCtx = mockCtx;
    eng.masterGain = makeMockNode();
    eng.stemReverbBusGain = makeMockNode();
    eng.pianoReverbReturn = makeMockNode();
    eng.instrumentReverbMix = { piano: 0, guitar: 0, strings: 0, brass: 0, voice: 0, bass: 0 };
    eng.piano = { triggerAttackRelease() {} };

    assert.equal(eng.hasAnyActiveReverb(), false, "Bei 0 % Mixer-Hall ohne Bordun/Soundstage kein aktiver Hall");

    // Bordun (Streicher/Tanpura vs. Sinus)
    eng.activeDroneSession = { options: { timbre: "strings" } };
    assert.equal(eng.hasAnyActiveReverb(), true, "Streicher-Bordun muss Hall-Return aktiv halten");
    eng.activeDroneSession = { options: { timbre: "tanpura" } };
    assert.equal(eng.hasAnyActiveReverb(), true, "Tanpura-Bordun muss Hall-Return aktiv halten");
    eng.activeDroneSession = { options: { timbre: "sine" } };
    assert.equal(eng.hasAnyActiveReverb(), false, "Sinus-Bordun braucht keinen Hall-Return");
    eng.activeDroneSession = null;

    // Soundstage-Mix erzeugt Busse, aktiviert Hall-Return und räumt sie nach Ablauf auf
    const timers = [];
    eng.registerTimer = (cb, delayMs) => {
      timers.push({ cb, delayMs });
      return timers.length;
    };
    const arrangement = {
      bpm: 120,
      durationSec: 2.0,
      tracks: [
        { id: "piano", stem: "piano", pan: -0.6, gain: 0.8, reverbSend: 0.15, events: [{ beat: 0, durBeats: 1, notes: ["C4"] }] },
        { id: "guitar", stem: "piano", pan: 0.6, gain: 0.8, reverbSend: 0.15, events: [{ beat: 1, durBeats: 1, notes: ["E4"] }] }
      ]
    };
    const totalMs = eng.playSoundstageMix(arrangement, {});
    assert.equal(eng.activeDemoNodes.length, 2, "2 Soundstage-Busse angelegt");
    assert.equal(eng.hasAnyActiveReverb(), true, "Aktiver Soundstage-Bus mit Reverb-Send muss Hall-Return aktiv halten");
    assert.ok(eng.pianoReverbReturn.gain.value > 0, "syncReverbReturnState muss Hall-Return öffnen");

    const cleanupTimers = timers.filter(t => t.delayMs === totalMs + 450);
    assert.equal(cleanupTimers.length, 1, "Cleanup-Timer bei totalMs + 450 ms geplant");
    cleanupTimers[0].cb();
    assert.equal(eng.activeDemoNodes.length, 0, "Soundstage-Busse müssen nach Ablauf aus activeDemoNodes entfernt sein");
    assert.equal(eng.hasAnyActiveReverb(), false, "Nach Bus-Ende darf Hall-Return bei 0 % Mixer-Hall wieder schließen");

    // 2. A-31: cancelPendingPercussion bricht nur zukünftige Metronom-Klicks ab
    const pastSrc = makeMockNode();
    const futureMetroSrc = makeMockNode();
    const futureOtherSrc = makeMockNode();
    eng.registerScheduledPercNode(pastSrc, makeMockNode(), 9.9, "metronome");
    eng.registerScheduledPercNode(futureMetroSrc, makeMockNode(), 10.08, "metronome");
    eng.registerScheduledPercNode(futureOtherSrc, makeMockNode(), 10.08, "exercise");
    eng.cancelPendingPercussion("metronome");
    assert.equal(pastSrc.stopped, false, "Bereits gestarteter Klick bleibt unberührt");
    assert.equal(futureMetroSrc.stopped, true, "Vorausgeplanter Metronom-Klick muss gestoppt werden");
    assert.equal(futureOtherSrc.stopped, false, "Anderer Tag darf nicht abgebrochen werden");

    // Metronom-Reschedule leert visuelle Timer & ruft cancelPendingPercussion("metronome")
    const origRunning = appState.metronome.running;
    const origBpm = appState.metronome.bpm;
    const origBeats = appState.metronome.beats.slice();
    const realAudio = getLex("audioEngine");
    const origCancelPerc = realAudio.cancelPendingPercussion;
    let cancelCalls = 0;
    try {
      realAudio.cancelPendingPercussion = (tag) => { if (tag === "metronome") cancelCalls += 1; };
      appState.metronome.running = true;
      const rt = getLex("_metroRuntime");
      rt.visualTimers.push(setTimeout(() => {}, 5000));
      rt.nextNoteTime = realAudio.getAudioTime() + 5;
      sb.setMetronomeBpm(140, { reschedule: true });
      assert.ok(cancelCalls >= 1, "setMetronomeBpm(reschedule) muss cancelPendingPercussion('metronome') aufrufen");
      // Beim Zurücknehmen des Lookaheads darf der erste noch ausstehende
      // Schlag nicht verloren gehen (auch wenn er stumm geschaltet ist).
      rt.pendingSteps = [{ time: realAudio.getAudioTime() + 0.09, beat: 1, sub: 0 }];
      rt.currentBeatIndex = 2;
      sb.resetMetronomePendingSchedule();
      assert.equal(rt.currentBeatIndex, 1);
      assert.equal(rt.pendingSteps.length, 0);
      sb.applyMetronomeMeterPreset(3);
      assert.ok(cancelCalls >= 2, "Taktwechsel muss ausstehende Metronom-Klicks abbrechen");
    } finally {
      sb.stopMetronome();
      realAudio.cancelPendingPercussion = origCancelPerc;
      appState.metronome.running = origRunning;
      appState.metronome.bpm = origBpm;
      appState.metronome.beats = origBeats;
    }

    // 3. A-32: Fisher-Yates-Helper in soundstage.js erhält alle Elemente & mutiert Eingabe nicht
    const srcList = [1, 2, 3, 4, 5, 6, 7];
    const shuffled = sb.shuffleSoundstageList(srcList);
    assert.deepEqual(srcList, [1, 2, 3, 4, 5, 6, 7], "Original-Array darf nicht mutiert werden");
    assert.deepEqual(shuffled.slice().sort((a, b) => a - b), srcList, "Permutation muss exakt dieselben Elemente enthalten");
  });

  // =====================================================
  runAsyncTest("Audit-Regressionen (Paket 1.1): Sample-Decode-Teilfehler & Velocity-Layer-Retry", async () => {
    const eng = getLex("new AudioEngine()");
    eng.rawCtx = { createBufferSource: () => ({}) };
    eng.liteReverb = false;
    eng.yieldToMainThread = async () => {};
    eng.findLeadingSilenceOffsetSec = () => 0;
    eng.base64ToArrayBuffer = (b64) => ({ tag: b64 });

    const origWarn = console.warn;
    console.warn = () => {};
    try {
      // 1. 1 fehlerhaftes von 3 Samples darf die anderen 2 nicht verwerfen
      eng.decodeAudioBufferCompat = async (buf) => {
        if (buf.tag === "BAD") throw new Error("decode timeout");
        return { duration: 1.0, sampleRate: 44100 };
      };
      const partial = await eng.decodeSamplePackBuffers({ notes: { C4: "OK1", D4: "BAD", E4: "OK2" } }, true, false);
      assert.ok(partial && partial.bufferMap, "Teil-Decode muss gültige Puffer behalten");
      assert.equal(Object.keys(partial.bufferMap).length, 2, "2 von 3 gültigen Samples müssen erhalten bleiben");
      assert.ok(partial.bufferMap.C4 && partial.bufferMap.E4 && !partial.bufferMap.D4);

      // 2. 0 gültige Samples liefert null statt Exception
      eng.decodeAudioBufferCompat = async () => { throw new Error("all bad"); };
      const none = await eng.decodeSamplePackBuffers({ notes: { C4: "BAD1", D4: "BAD2" } }, true, false);
      assert.equal(none, null, "Bei 0 gültigen Samples muss null zurückgegeben werden");

      // 3. Velocity-Layer gibt store.loading[name] nach Fehler wieder frei (Retry möglich)
      let attempt = 0;
      eng.decodeSamplePackBuffers = async () => {
        attempt += 1;
        if (attempt === 1) throw new Error("transient decode error");
        return { bufferMap: { C4: { buffer: { duration: 1.0 }, trimOffsetSec: 0 } }, rawCtx: eng.rawCtx };
      };
      const store = eng.createVelocityLayerStore("piano", {
        velocityLayers: { soft: { maxDynamic: 0.45, notes: { C4: "AAA" } } }
      });
      assert.equal(store.pick(0.3), null);
      await new Promise(r => setTimeout(r, 10));
      assert.equal(store.loading.soft, undefined, "loading-Flag muss nach Fehler gelöscht werden");
      assert.equal(store.pick(0.3), null, "Zweiter Aufruf startet Retry");
      await new Promise(r => setTimeout(r, 10));
      assert.ok(Array.isArray(store.samples.soft) && store.samples.soft.length === 1, "Retry muss Velocity-Layer laden");
    } finally {
      console.warn = origWarn;
    }
  });

  // =====================================================
  runAsyncTest("Audit-Regressionen (Paket 1.2): Playback-, Tuner- & Erinnerungs-Race-Conditions", async () => {
    const prevView = appState.currentView;
    const prevEx = appState.currentExercise;
    const prevExam = appState.exam;
    const prevPlaying = appState.isPlaying;
    const prevSettings = { ...appState.settings };
    const origEnsureAudioReady = sb.ensureAudioReady;
    const origAudioStop = getLex("audioEngine").stopPlayback;
    const origPlayInterval = getLex("audioEngine").playInterval;
    const origPlayChord = getLex("audioEngine").playChord;
    const origPlayNotes = getLex("audioEngine").playNoteSequence;
    const origNativePlugin = sb.getNativeRawAudioTunerPlugin;
    const origReminderPlugin = sb.getLocalNotificationsPlugin;
    const origCap = sb.window.Capacitor;
    const eng = getLex("audioEngine");

    try {
      // 1. A-14a: Verlassen der Übung während ensureAudioReady() verhindert Audio-Start & Replay-Verbrauch
      let resolveAudio1;
      sb.ensureAudioReady = () => new Promise(res => { resolveAudio1 = res; });
      let engineStopCalls = 0;
      eng.stopPlayback = () => { engineStopCalls += 1; eng.playbackId += 1; };
      appState.currentView = "exercise";
      appState.settings.mode = "interval-melodic";
      appState.settings.intervalDifficulty = 1;
      appState.exam = null;
      sb.generateExercise();
      appState.exam = { active: true, plan: ["interval-melodic"], currentAnswered: false, currentPromptPlayedOnce: true, currentReplaysUsed: 0, maxReplays: 2, feedbackMode: "instant", totalQuestions: 5, currentIdx: 0 };
      appState.isPlaying = false;

      const pLeave = sb.playSequence();
      appState.currentView = "home";
      resolveAudio1();
      await pLeave;
      assert.equal(appState.isPlaying, false, "Nach View-Wechsel darf playSequence nicht starten");
      assert.equal(appState.exam.currentReplaysUsed, 0, "Nach abgebrochenem Start darf kein Exam-Replay verbraucht werden");
      assert.equal(engineStopCalls, 0, "Abgebrochenes playSequence darf audioEngine.stopPlayback nicht nachziehen");

      // 1b. A-14b: Doppeltipp während ensureAudioReady() im Prüfungsmodus verbraucht genau 1 Replay
      const resolvers = [];
      sb.ensureAudioReady = () => new Promise(res => resolvers.push(res));
      appState.currentView = "exercise";
      appState.exam = { active: true, plan: ["interval-melodic"], currentAnswered: false, currentPromptPlayedOnce: true, currentReplaysUsed: 0, maxReplays: 3, feedbackMode: "instant", totalQuestions: 5, currentIdx: 0 };
      eng.playInterval = () => 100;
      eng.playChord = () => 100;
      eng.playNoteSequence = () => 100;

      const pTap1 = sb.playSequence();
      const pTap2 = sb.playSequence();
      assert.equal(appState.exam.currentReplaysUsed, 0, "Replay darf erst nach dem Guard abgebucht werden");
      resolvers.forEach(r => r());
      await Promise.all([pTap1, pTap2]);
      assert.equal(appState.exam.currentReplaysUsed, 1, "Doppeltipp während ensureAudioReady() darf nur 1 Replay verbrauchen");

      // 1c. A-14c: repeatMelodySlotTone bei Doppeltipp während ensureAudioReady()
      const melResolvers = [];
      sb.ensureAudioReady = () => new Promise(res => melResolvers.push(res));
      appState.currentExercise = {
        type: "melody",
        melodyStep: 0,
        melodyStyle: "steady",
        melodySlots: [{ note: "C4", syllable: "Do", germanNote: "C", solved: false, pitchSolved: false }]
      };
      appState.exam = { active: true, plan: ["melody"], currentAnswered: false, currentPromptPlayedOnce: true, currentReplaysUsed: 0, maxReplays: 3, feedbackMode: "instant", totalQuestions: 5, currentIdx: 0 };
      const pMel1 = sb.repeatMelodySlotTone(0);
      const pMel2 = sb.repeatMelodySlotTone(0);
      melResolvers.forEach(r => r());
      await Promise.all([pMel1, pMel2]);
      assert.equal(appState.exam.currentReplaysUsed, 1, "Doppeltipp bei repeatMelodySlotTone darf nur 1 Replay verbrauchen");

      // 2. A-15: stopTunerSession() während laufendem nativePlugin.start() bricht Start ab & ruft stop()
      const tuner = getLex("_tuner");
      appState.currentView = "tuner";
      let resolveNativeStart;
      let nativeStopCount = 0;
      sb.getNativeRawAudioTunerPlugin = () => ({
        start: () => new Promise(res => { resolveNativeStart = res; }),
        stop: async () => { nativeStopCount += 1; }
      });
      const pTuner = sb.startTunerSession();
      assert.equal(tuner.starting, true, "Tuner muss während des Starts starting=true melden");
      sb.stopTunerSession();
      assert.equal(tuner.starting, false, "stopTunerSession muss starting zurücksetzen");
      resolveNativeStart({ sampleRate: 48000, bufferSize: 4096, source: "unprocessed" });
      await pTuner;
      assert.equal(tuner.running, false, "Abgebrochener Tuner-Start darf nicht nachträglich running=true setzen");
      assert.equal(nativeStopCount, 1, "Abgebrochener nativer Tuner-Start muss nativePlugin.stop() aufrufen");

      // 3. A-22: Parallele syncLocalRemindersSchedule()-Aufrufe werden serialisiert; nur der letzte Stand plant
      let releaseFirstCancel;
      let cancelCount = 0;
      const scheduledBatches = [];
      const mockRemPlugin = {
        cancel: () => {
          cancelCount += 1;
          if (cancelCount === 1) {
            return new Promise(res => { releaseFirstCancel = res; });
          }
          return Promise.resolve();
        },
        checkPermissions: async () => ({ display: "granted" }),
        schedule: async ({ notifications }) => {
          scheduledBatches.push(Array.from(new Set(notifications.map(n => n.schedule?.at?.getDay()))).sort((a, b) => a - b));
        }
      };
      sb.getLocalNotificationsPlugin = () => mockRemPlugin;
      sb.saveReminderPrefs({ enabled: true, days: [1], time: "18:30" });
      const s1 = sb.syncLocalRemindersSchedule();
      sb.saveReminderPrefs({ enabled: true, days: [1, 2], time: "18:30" });
      const s2 = sb.syncLocalRemindersSchedule();
      sb.saveReminderPrefs({ enabled: true, days: [1, 2, 4], time: "18:30" });
      const s3 = sb.syncLocalRemindersSchedule();

      await new Promise(r => setTimeout(r, 10));
      releaseFirstCancel();
      const [r1, r2, r3] = await Promise.all([s1, s2, s3]);
      assert.equal(r1.skipped, true, "Überholter 1. Sync-Aufruf muss vor schedule() abbrechen");
      assert.equal(r2.skipped, true, "Überholter 2. Sync-Aufruf muss übersprungen werden");
      assert.equal(r3.ok, true);
      assert.ok(r3.scheduled >= 9 && r3.scheduled <= 21, "Letzter Sync-Aufruf muss konkrete kommende Termine planen");
      assert.equal(scheduledBatches.length, 1, "plugin.schedule() darf nur einmal für den finalen Stand laufen");
      assert.deepEqual([...scheduledBatches[0]], [1, 2, 4], "Finale Wochentage (Mo=1, Di=2, Do=4) müssen exakt passen");
    } finally {
      sb.ensureAudioReady = origEnsureAudioReady;
      eng.stopPlayback = origAudioStop;
      eng.playInterval = origPlayInterval;
      eng.playChord = origPlayChord;
      eng.playNoteSequence = origPlayNotes;
      sb.getNativeRawAudioTunerPlugin = origNativePlugin;
      sb.getLocalNotificationsPlugin = origReminderPlugin;
      sb.window.Capacitor = origCap;
      appState.currentView = prevView;
      appState.currentExercise = prevEx;
      appState.exam = prevExam;
      appState.isPlaying = prevPlaying;
      Object.assign(appState.settings, prevSettings);
    }
  });

  // =====================================================
  runTest("Audit-Regressionen (Paket 1.3): Soundstage-Prüfung & Sing-Match-Farbcache", () => {
    const prevExam = appState.exam;
    const prevEx = appState.currentExercise;
    const prevSettings = { ...appState.settings };
    const origGetById = sb.document.getElementById;
    const origGetComputedStyle = sb.getComputedStyle;
    try {
      // 1. A-09: Soundstage im Prüfungsmodus (Sofort-Feedback) setzt ex.solved, markiert Zonen & rendert Bühne
      const stubEls = new Map();
      sb.document.getElementById = (id) => {
        if (typeof id === "string" && id.startsWith("barCard_")) return null;
        if (!stubEls.has(id)) {
          const el = createStubElement();
          el.id = id;
          stubEls.set(id, el);
        }
        return stubEls.get(id);
      };
      appState.settings.mode = "prod-soundstage";
      appState.settings.prodSoundstageDifficulty = 1;
      appState.exam = null;
      sb.generateProdSoundstageExercise();
      const ex = appState.currentExercise;
      const wrongZone = (ex.choices || []).find(z => z !== ex.targetItem.key);
      assert.ok(wrongZone, "Braucht eine falsche Zone");

      appState.exam = {
        active: true,
        plan: ["prod-soundstage"],
        questions: [],
        currentAnswered: false,
        currentPromptPlayedOnce: true,
        currentReplaysUsed: 0,
        maxReplays: 2,
        feedbackMode: "instant",
        totalQuestions: 5,
        currentIdx: 0
      };
      sb.handleSoundstageZoneAnswer(wrongZone, createStubElement());
      assert.equal(ex.solved, true, "Soundstage-Prüfung (Sofort-Feedback) muss ex.solved=true setzen");
      assert.ok(Array.isArray(ex.wrongZoneKeys) && ex.wrongZoneKeys.includes(wrongZone), "Falsche Zone muss in ex.wrongZoneKeys vermerkt werden");
      const wrapHtml = stubEls.get("soundstageControlWrap")?.innerHTML || "";
      assert.ok(wrapHtml.includes("btn-correct"), "Richtige Soundstage-Zone muss mit btn-correct gerendert werden");
      assert.ok(wrapHtml.includes("btn-wrong"), "Falsch gewählte Soundstage-Zone muss mit btn-wrong gerendert werden");
      assert.ok(wrapHtml.includes("disabled"), "Soundstage-Zonen-Knöpfe müssen nach Antwort gesperrt sein");
      const stageHtml = stubEls.get("stageSoundstageVisual")?.innerHTML || "";
      assert.ok(stageHtml.includes("<svg"), "Soundstage-Bühne muss nach Antwort aktualisiert/aufgedeckt werden");

      // 2. A-24: readSingMatchColors cacht bis invalidateSingMatchColors / applyThemeAndAppearance
      let styleCalls = 0;
      let themeColor = "#112233";
      sb.getComputedStyle = () => {
        styleCalls += 1;
        return { getPropertyValue: (name) => (name === "--raccoon-dark" ? themeColor : "") };
      };
      sb.invalidateSingMatchColors();
      const dummyStage = createStubElement();
      const c1 = sb.readSingMatchColors(dummyStage);
      const c2 = sb.readSingMatchColors(dummyStage);
      const c3 = sb.readSingMatchColors(dummyStage);
      assert.equal(styleCalls, 1, "readSingMatchColors darf getComputedStyle() im Render-Loop nicht wiederholt aufrufen");
      assert.equal(c1.line, "#112233");
      assert.strictEqual(c1, c2);
      assert.strictEqual(c2, c3);

      themeColor = "#445566";
      sb.applyThemeAndAppearance();
      const c4 = sb.readSingMatchColors(dummyStage);
      assert.equal(styleCalls, 2, "Theme-Wechsel muss den Sing-Match-Farbcache invalidieren");
      assert.equal(c4.line, "#445566");
    } finally {
      sb.document.getElementById = origGetById;
      sb.getComputedStyle = origGetComputedStyle;
      sb.invalidateSingMatchColors();
      appState.exam = prevExam;
      appState.currentExercise = prevEx;
      Object.assign(appState.settings, prevSettings);
    }
  });

  // =====================================================
  runTest("Audit-Regressionen (Paket 3.3): Lokale Kalendertage (A-23) & atomarer Profil-Import (A-26)", () => {
    // 1. A-23: getLevelStatsDay wechselt exakt um lokale Mitternacht (nicht UTC)
    const localMorning = new Date(2026, 6, 15, 0, 15, 0).getTime();   // 15.07.2026 00:15 lokal
    const localNoon = new Date(2026, 6, 15, 12, 0, 0).getTime();      // 15.07.2026 12:00 lokal
    const localLate = new Date(2026, 6, 15, 23, 55, 0).getTime();     // 15.07.2026 23:55 lokal
    const localNextDay = new Date(2026, 6, 16, 0, 5, 0).getTime();    // 16.07.2026 00:05 lokal
    assert.equal(sb.getLevelStatsDay(localMorning), sb.getLevelStatsDay(localNoon), "00:15 und 12:00 desselben lokalen Tages müssen denselben Tages-Integer liefern");
    assert.equal(sb.getLevelStatsDay(localNoon), sb.getLevelStatsDay(localLate), "12:00 und 23:55 desselben lokalen Tages müssen denselben Tages-Integer liefern");
    assert.equal(sb.getLevelStatsDay(localNextDay), sb.getLevelStatsDay(localLate) + 1, "Nach lokaler Mitternacht muss der Tages-Integer genau um +1 steigen");
    // Sommer-/Winterzeitumstellung (23h-/25h-Tag) bleibt exakt +1 pro Kalendertag
    const dstSpringBefore = new Date(2026, 2, 28, 12, 0, 0).getTime();
    const dstSpringDay = new Date(2026, 2, 29, 12, 0, 0).getTime();
    const dstSpringAfter = new Date(2026, 2, 30, 12, 0, 0).getTime();
    assert.equal(sb.getLevelStatsDay(dstSpringDay) - sb.getLevelStatsDay(dstSpringBefore), 1);
    assert.equal(sb.getLevelStatsDay(dstSpringAfter) - sb.getLevelStatsDay(dstSpringDay), 1);

    // 2. A-26: Profil-Import rollt bei Quota-Fehler auf Schlüssel 2 oder 3 alle 3 localStorage-Schlüssel zurück
    const prevProfile = appState.profile;
    const prevSettings = { ...appState.settings };
    const ls = sb.localStorage;
    const PROFILE_KEY = getLex("PERSONAL_PROFILE_STORAGE_KEY");
    const THEMES_KEY = getLex("CUSTOM_THEMES_STORAGE_KEY");
    const VISUAL_KEY = getLex("VISUAL_PREFS_STORAGE_KEY");
    const origSetItem = ls.setItem;

    try {
      appState.profile = sb.createDefaultProfile();
      appState.profile.name = "Bestand";
      appState.settings.theme = "waldlichtung";
      appState.settings.appearance = "light";
      appState.settings.language = "de";
      sb.saveUserProfile(appState.profile);
      sb.saveVisualPrefs("light", "waldlichtung", "de");

      const beforeProfileRaw = ls.getItem(PROFILE_KEY);
      const beforeThemesRaw = ls.getItem(THEMES_KEY);
      const beforeVisualRaw = ls.getItem(VISUAL_KEY);

      const backupObj = JSON.parse(sb.exportUserProfileJSON());
      backupObj.profile.name = "Importiert";
      backupObj.display = {
        ...(backupObj.display || {}),
        appearance: "dark",
        theme: "nachthimmel",
        language: "en"
      };
      const backupJson = JSON.stringify(backupObj);

      // Fall A: Quota-Fehler beim Schreiben von CUSTOM_THEMES_STORAGE_KEY (2. Schlüssel)
      ls.setItem = (k, v) => {
        if (k === THEMES_KEY) throw new Error("QuotaExceededError");
        return origSetItem(k, v);
      };
      const resThemesFail = sb.importUserProfileJSON(backupJson);
      ls.setItem = origSetItem;
      assert.equal(resThemesFail.ok, false);
      assert.equal(resThemesFail.error, "storage");
      assert.equal(appState.profile.name, "Bestand", "Profilname muss nach Fehler auf Themes-Key zurückgerollt sein");
      assert.equal(ls.getItem(PROFILE_KEY), beforeProfileRaw, "Profil-Key muss zurückgerollt sein");
      assert.equal(ls.getItem(THEMES_KEY), beforeThemesRaw, "Themes-Key muss unverändert bleiben");
      assert.equal(ls.getItem(VISUAL_KEY), beforeVisualRaw, "Visual-Key muss unverändert bleiben");

      // Fall B: Quota-Fehler beim Schreiben von VISUAL_PREFS_STORAGE_KEY (3. Schlüssel)
      ls.setItem = (k, v) => {
        if (k === VISUAL_KEY) throw new Error("QuotaExceededError");
        return origSetItem(k, v);
      };
      const resVisualFail = sb.importUserProfileJSON(backupJson);
      ls.setItem = origSetItem;
      assert.equal(resVisualFail.ok, false);
      assert.equal(resVisualFail.error, "storage");
      assert.equal(appState.profile.name, "Bestand", "Profilname muss nach Fehler auf Visual-Key zurückgerollt sein");
      assert.equal(appState.settings.theme, "waldlichtung", "Theme muss nach Fehler auf Visual-Key zurückgerollt sein");
      assert.equal(appState.settings.appearance, "light", "Appearance muss nach Fehler auf Visual-Key zurückgerollt sein");
      assert.equal(ls.getItem(PROFILE_KEY), beforeProfileRaw, "Profil-Key muss nach Fehler auf Visual-Key zurückgerollt sein");
      assert.equal(ls.getItem(THEMES_KEY), beforeThemesRaw, "Themes-Key muss nach Fehler auf Visual-Key zurückgerollt sein");
      assert.equal(ls.getItem(VISUAL_KEY), beforeVisualRaw, "Visual-Key muss unverändert bleiben");
    } finally {
      ls.setItem = origSetItem;
      appState.profile = prevProfile;
      Object.assign(appState.settings, prevSettings);
    }
  });

  // =====================================================

  _tier = "standard";
  t.suite("audit");
  runTest("Audit-Regressionen (Paket 4.1): Metal-Maskottchen-Bundle wird lazy geladen (A-11)", () => {
    const indexHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    assert.ok(
      !indexHtml.includes('<script src="samples/mascot-metal-bundle.js"></script>'),
      "mascot-metal-bundle.js darf nicht mehr synchron in index.html geladen werden"
    );
    assert.ok(
      indexHtml.includes('data-lazy-mascot="metal" data-lazy-src="samples/mascot-metal-bundle.js"'),
      "mascot-metal-bundle.js muss als lazy Platzhalter in index.html stehen"
    );

    // Selektoren für metal & hd sind sauber getrennt; nur Metal-Theme löst Nachladen aus
    const origQuery = sb.document.querySelector;
    const origCreate = sb.document.createElement;
    const origAppend = sb.document.head.appendChild;
    const prevSettings = { ...appState.settings };
    const prevDataTheme = sb.document.documentElement.getAttribute("data-theme");
    const prevMetalGlobal = sb.LAUSCHER_MASCOT_METAL_VARIANTS;
    const prevStdGlobal = sb.LAUSCHER_MASCOT_VARIANTS;
    const appendedSrcs = [];

    try {
      sb.LAUSCHER_MASCOT_METAL_VARIANTS = undefined;
      sb.LAUSCHER_MASCOT_VARIANTS = { idle: ["data:image/png;base64,STD"] };
      sb.document.querySelector = (sel) => {
        if (sel === 'script[data-lazy-mascot="metal"][data-lazy-src]') {
          return { getAttribute: (k) => (k === "data-lazy-src" ? "samples/mascot-metal-bundle.js" : null) };
        }
        if (sel === 'script[data-lazy-mascot="hd"][data-lazy-src]') {
          return { getAttribute: (k) => (k === "data-lazy-src" ? "samples/mascot-hd-bundle.js" : null) };
        }
        return null;
      };
      sb.document.createElement = () => ({ src: "", async: false, onload: null, onerror: null });
      sb.document.head.appendChild = (el) => {
        appendedSrcs.push(el.src);
        return el;
      };

      // Standard-Theme lädt kein Metal-Bundle nach
      appState.settings.theme = "waldlichtung";
      sb.applyThemeAndAppearance();
      assert.deepEqual(appendedSrcs, [], "Standard-Theme darf mascot-metal-bundle.js nicht nachladen");

      // Im Metal-Theme ohne geladenes Bundle greift sofort der Standard-Fallback + Nachladen startet
      sb.document.documentElement.setAttribute("data-theme", "metal");
      const fallbackVariants = sb.getMascotVariantsForMood("idle");
      assert.equal(fallbackVariants[0], "data:image/png;base64,STD", "Ohne geladenes Metal-Bundle muss Standard-Pose als Fallback dienen");
      sb.loadMascotMetalBundle();
      assert.deepEqual(appendedSrcs, ["samples/mascot-metal-bundle.js"], "loadMascotMetalBundle muss gezielt das Metal-Bundle laden");

      // Metal-HD ist vom Standard-HD-Bundle getrennt und lädt nur im Metal-Theme
      assert.ok(
        indexHtml.includes('data-lazy-mascot="metal-hd" data-lazy-src="samples/mascot-metal-hd-bundle.js"'),
        "mascot-metal-hd-bundle.js muss als lazy Platzhalter in index.html stehen"
      );
      assert.ok(
        indexHtml.includes('data-lazy-module="legal" data-lazy-src="legal.js"'),
        "legal.js muss als lazy Platzhalter in index.html stehen"
      );
    } finally {
      sb.document.querySelector = origQuery;
      sb.document.createElement = origCreate;
      sb.document.head.appendChild = origAppend;
      sb.LAUSCHER_MASCOT_METAL_VARIANTS = prevMetalGlobal;
      sb.LAUSCHER_MASCOT_VARIANTS = prevStdGlobal;
      if (prevDataTheme === null) sb.document.documentElement.removeAttribute("data-theme");
      else sb.document.documentElement.setAttribute("data-theme", prevDataTheme);
      Object.assign(appState.settings, prevSettings);
      // Promise-Cache zurücksetzen
      vm.runInContext("_mascotMetalBundleLoad = null; _mascotHdBundleLoad = null; _mascotMetalHdBundleLoad = null;", sb);
    }
  });

  runTest("Performance-Audit 2026-12-25: Sample-Retry, Metal-HD-Split & PWA-Update-Sperren", async () => {
    const origQuery = sb.document.querySelector;
    const origCreate = sb.document.createElement;
    const origAppend = sb.document.head.appendChild;
    const origGetById = sb.document.getElementById;
    const prevTheme = sb.document.documentElement.getAttribute("data-theme");
    const prevView = appState.currentView;
    const prevListenOnly = appState.listenOnly ? { ...appState.listenOnly } : null;
    const created = [];

    try {
      // 1. Sample-Bundle-Loader gibt bei Netzwerkfehler (offline) den Cache frei, sodass ein zweiter Versuch lädt
      vm.runInContext('delete window.EARLAB_SAMPLE_PACKS.guitar; delete _samplePackBundleLoads.guitar; delete _samplePackBundleTries.guitar;', sb);
      sb.document.querySelector = (sel) => {
        if (sel === 'script[data-lazy-sample="guitar"][data-lazy-src]') {
          return { getAttribute: (k) => (k === "data-lazy-src" ? "samples/guitar-bundle.js" : null) };
        }
        if (sel === 'script[data-lazy-mascot="hd"][data-lazy-src]') {
          return { getAttribute: (k) => (k === "data-lazy-src" ? "samples/mascot-hd-bundle.js" : null) };
        }
        if (sel === 'script[data-lazy-mascot="metal-hd"][data-lazy-src]') {
          return { getAttribute: (k) => (k === "data-lazy-src" ? "samples/mascot-metal-hd-bundle.js" : null) };
        }
        return null;
      };
      sb.document.createElement = () => {
        const el = { src: "", async: false, onload: null, onerror: null, removed: false, remove() { this.removed = true; } };
        created.push(el);
        return el;
      };
      sb.document.head.appendChild = (el) => el;

      const p1 = sb.ensureSamplePackBundleLoaded("guitar");
      assert.equal(created.length, 1);
      assert.equal(created[0].src, "samples/guitar-bundle.js");
      created[0].onerror();
      assert.equal(await p1, false, "Fehlgeschlagener Sample-Load liefert false");
      assert.equal(created[0].removed, true, "Fehlgeschlagenes <script> wird entfernt");

      const p2 = sb.ensureSamplePackBundleLoaded("guitar");
      assert.equal(created.length, 2, "Nach onerror muss ein erneuter Abruf starten");
      assert.equal(created[1].src, "samples/guitar-bundle.js?retry=1", "eigene Adresse, sonst meldet Chrome das gescheiterte Vorladen");
      vm.runInContext('window.EARLAB_SAMPLE_PACKS.guitar = { notes: {} };', sb);
      created[1].onload();
      assert.equal(await p2, true, "Zweiter Versuch nach Wiederherstellung liefert true");

      // 2. Metal-HD-Split: Standard-Theme lädt nur Standard-HD, Metal-Theme nur Metal-HD
      created.length = 0;
      vm.runInContext("_mascotHdBundleLoad = null; _mascotMetalHdBundleLoad = null;", sb);
      sb.document.documentElement.setAttribute("data-theme", "waldlichtung");
      sb.loadMascotHdBundle();
      assert.deepEqual(created.map(s => s.src), ["samples/mascot-hd-bundle.js"], "Standard-Theme lädt nur mascot-hd-bundle.js");

      created.length = 0;
      sb.document.documentElement.setAttribute("data-theme", "metal");
      sb.loadMascotHdBundle();
      assert.deepEqual(created.map(s => s.src), ["samples/mascot-metal-hd-bundle.js"], "Metal-Theme lädt mascot-metal-hd-bundle.js");

      // 3. canApplyPwaUpdateNow() sperrt bei aktivem Undo-Toast und Nur-Hören-Modus
      appState.currentView = "home";
      sb.document.querySelector = () => null;
      sb.document.getElementById = (id) => {
        if (id === "appToast") {
          return { classList: { contains: (c) => c === "is-visible" || c === "has-action" } };
        }
        return null;
      };
      assert.equal(sb.canApplyPwaUpdateNow(), false, "Aktiver Rückgängig-Toast muss PWA-Update sperren");

      sb.document.getElementById = () => null;
      if (appState.listenOnly) appState.listenOnly.active = true;
      assert.equal(sb.canApplyPwaUpdateNow(), false, "Nur-Hören-Modus muss PWA-Update sperren");
      if (appState.listenOnly) appState.listenOnly.active = false;
      assert.equal(sb.canApplyPwaUpdateNow(), true, "Auf ruhiger Startseite darf PWA-Update laufen");
    } finally {
      sb.document.querySelector = origQuery;
      sb.document.createElement = origCreate;
      sb.document.head.appendChild = origAppend;
      sb.document.getElementById = origGetById;
      if (prevTheme === null) sb.document.documentElement.removeAttribute("data-theme");
      else sb.document.documentElement.setAttribute("data-theme", prevTheme);
      appState.currentView = prevView;
      if (appState.listenOnly && prevListenOnly) Object.assign(appState.listenOnly, prevListenOnly);
      vm.runInContext('delete window.EARLAB_SAMPLE_PACKS.guitar; delete _samplePackBundleLoads.guitar; delete _samplePackBundleTries.guitar; _mascotHdBundleLoad = null; _mascotMetalHdBundleLoad = null;', sb);
    }
  });

  t.test("Audit B-05: MIDI-Lösungs-Vorspielen nutzt registrierte Timer und bricht bei Hintergrund-Stopp & Doppeltipp ab", (ctx) => {
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    const eng = getLex("audioEngine");
    const played = [];
    const origPlayStep = eng.playStep;
    eng.playStep = (notes) => { played.push([...notes]); };
    try {
      state.currentView = "exercise";
      state.settings.mode = "midi-scale";
      state.settings.midiScaleDifficulty = 1;
      sb.generateExercise();
      const ex = state.currentExercise;
      assert.ok(ex.midiTask?.scaleMidis?.length >= 5);

      // 1) Hintergrund-Stopp nach dem ersten Ton verhindert alle restlichen Töne
      sb.playMidiPlaySolution(ex);
      assert.equal(played.length, 1, "Erster Ton klingt sofort");
      eng.stopPlayback();
      timers.runAll();
      assert.equal(played.length, 1, "Nach stopPlayback() dürfen keine verzögerten Töne nachklingen");

      // 2) Doppeltipp spielt die Tonleiter genau einmal statt doppelt
      played.length = 0;
      sb.playMidiPlaySolution(ex);
      sb.playMidiPlaySolution(ex);
      timers.runAll();
      assert.equal(played.length, ex.midiTask.scaleMidis.length + 1, "Nur 1 sofortiger Ton aus erstem Tipp + vollständige zweite Leiter");
    } finally {
      eng.playStep = origPlayStep;
    }
  });

  t.test("Audit B-08/B-09/B-10: ensureAudioReadyFor schützt Solfège-Loop, Kadenz-Replay, Doppeltipp und Diagnose-Fehler", async (ctx) => {
    const state = ctx.resetAppState();
    const eng = getLex("audioEngine");
    const played = [];
    eng.playStep = (notes) => { played.push([...notes]); };
    eng.isInitialized = false;

    // 1) B-08: Verlassen der Übung während startSolfegeTargetLoop setzt weder isPlaying noch spielt Ton
    let resolveSolfege;
    sb.ensureAudioReady = () => new Promise(res => { resolveSolfege = res; });
    state.currentView = "exercise";
    state.settings.mode = "solfege";
    state.settings.solfegeDifficulty = 1;
    state.settings.loop = true;
    sb.generateExercise();
    state.isPlaying = false;
    const pLoop = sb.startSolfegeTargetLoop(true);
    state.currentView = "home";
    resolveSolfege();
    await pLoop;
    assert.equal(state.isPlaying, false, "Solfège-Loop darf nach Ansichtswechsel isPlaying nicht auf true setzen");
    assert.equal(played.length, 0, "Solfège-Loop darf nach Ansichtswechsel keinen Ton spielen");

    // 2) B-09: Doppeltipp auf repeatCadenceTargetChord während ensureAudioReady() verbraucht höchstens 1 Replay
    const cadResolvers = [];
    sb.ensureAudioReady = () => new Promise(res => cadResolvers.push(res));
    state.currentView = "exercise";
    state.settings.mode = "cadence";
    state.settings.difficulty = 1;
    sb.generateExercise();
    state.exam = { active: true, plan: ["cadence"], currentAnswered: false, currentPromptPlayedOnce: true, currentReplaysUsed: 0, maxReplays: 3, feedbackMode: "instant", totalQuestions: 5, currentIdx: 0 };
    const pCad1 = sb.repeatCadenceTargetChord();
    const pCad2 = sb.repeatCadenceTargetChord();
    assert.equal(state.exam.currentReplaysUsed, 0, "Replay erst nach ensureAudioReady abziehen");
    cadResolvers.forEach(r => r());
    await Promise.all([pCad1, pCad2]);
    assert.equal(state.exam.currentReplaysUsed, 1, "Doppeltipp bei repeatCadenceTargetChord darf nur 1 Replay verbrauchen");

    // 3) B-09: Doppeltipp auf repeatSolfegeTargetTone während ensureAudioReady() verbraucht höchstens 1 Replay
    const solResolvers = [];
    sb.ensureAudioReady = () => new Promise(res => solResolvers.push(res));
    state.settings.mode = "solfege";
    state.settings.loop = false;
    sb.generateExercise();
    state.exam = { active: true, plan: ["solfege"], currentAnswered: false, currentPromptPlayedOnce: true, currentReplaysUsed: 0, maxReplays: 3, feedbackMode: "instant", totalQuestions: 5, currentIdx: 0 };
    const pSol1 = sb.repeatSolfegeTargetTone();
    const pSol2 = sb.repeatSolfegeTargetTone();
    assert.equal(state.exam.currentReplaysUsed, 0, "Solfège-Replay erst nach ensureAudioReady abziehen");
    solResolvers.forEach(r => r());
    await Promise.all([pSol1, pSol2]);
    assert.equal(state.exam.currentReplaysUsed, 1, "Doppeltipp bei repeatSolfegeTargetTone darf nur 1 Replay verbrauchen");

    // 4) B-10: ensureAudioReadyFor mit requireWrongAnswer bricht ab, wenn wrongAnswerData verschwindet
    let resolveDiag;
    sb.ensureAudioReady = () => new Promise(res => { resolveDiag = res; });
    state.wrongAnswerData = { target: { bass: "C2" } };
    const pDiag = sb.ensureAudioReadyFor({ view: "exercise", exercise: state.currentExercise, requireWrongAnswer: true });
    state.wrongAnswerData = null;
    resolveDiag();
    assert.equal(await pDiag, false, "Veraltetes wrongAnswerData muss false liefern");
  });

  t.test("Audit B-11: stopPitchCapture() gefolgt von sofortigem startPitchCapture() teilt keinen abgebrochenen Start", async (ctx) => {
    ctx.resetAppState();
    let calls = 0;
    const resolvers = [];
    sb.getNativeRawAudioTunerPlugin = () => ({
      start: () => new Promise(res => {
        calls += 1;
        resolvers.push(res);
      }),
      stop: async () => {}
    });
    const p1 = sb.startPitchCapture();
    assert.equal(calls, 1);
    sb.stopPitchCapture();
    const p2 = sb.startPitchCapture();
    assert.equal(calls, 2, "Nach Stopp muss sofort ein neuer Start beginnen");
    assert.notEqual(p1, p2, "Neustart darf nicht das abgebrochene Promise erhalten");
    resolvers[0]({ sampleRate: 48000, bufferSize: 4096 });
    resolvers[1]({ sampleRate: 48000, bufferSize: 4096 });
    const [r1, r2] = await Promise.all([p1, p2]);
    assert.deepEqual({ ...r1 }, { ok: false, reason: "cancelled" });
    assert.deepEqual({ ...r2 }, { ok: true });
    sb.stopPitchCapture();
  });

  t.test("Audit B-15/B-16: Sichere Stufen & stärkste Schwächen-Scopes werden bei Überlauf zuletzt verdrängt", (ctx) => {
    ctx.resetAppState();
    const maxLevels = getLex("LEVEL_STATS_MAX_ENTRIES");
    const rawStats = { "interval-melodic:1": [25, 0xFFFFF, 19000, 4, 1, 2, 19090, 0] };
    for (let i = 0; i < maxLevels + 5; i++) {
      rawStats[`solfege:${i}`] = [3, 0b111, 20000 + i, 1, 0, 0, 0, 0];
    }
    const cleanStats = sb.sanitizeLevelStats(rawStats);
    assert.equal(Object.keys(cleanStats).length, maxLevels);
    assert.ok(cleanStats["interval-melodic:1"], "Sichere Stufe mit älterem Tag darf nicht von jüngeren unsicheren verdrängt werden");

    const maxScopes = getLex("REVIEW_WEIGHTS_MAX_SCOPES");
    const today = Math.floor(Date.now() / 86400000);
    const rawWeights = {};
    for (let i = 0; i < maxScopes + 5; i++) {
      rawWeights[`scope-${i}`] = { k: [0.5, today] };
    }
    rawWeights["prod-soundstage:1"] = { left: [3.8, today] };
    const cleanWeights = sb.sanitizeReviewWeights(rawWeights);
    assert.equal(Object.keys(cleanWeights).length, maxScopes);
    assert.ok(cleanWeights["prod-soundstage:1"], "Stärkster Scope bleibt trotz später Objektposition erhalten");
  });

  t.test("Audit B-19: Multi-Tab-Schutz übernimmt fremde Änderungen und führt Fortschritte beim Speichern zusammen", (ctx) => {
    const state = ctx.resetAppState();
    const key = getLex("PERSONAL_PROFILE_STORAGE_KEY");
    const today = sb.getLevelStatsDay();
    state.profile.name = "Tab1";
    state.profile.levelStats = { "interval-melodic:1": [10, 0x3FF, today, 2, 0, 0, 0, 0] };
    assert.equal(sb.saveUserProfile(state.profile, { forceOverwrite: true }), true);

    // Ein zweiter Tab schreibt inzwischen neuen Fortschritt in den localStorage
    const tab2 = sb.sanitizeUserProfile(JSON.parse(sb.localStorage.getItem(key)));
    tab2.levelStats["cadence:1:last"] = [22, 0xFFFFF, today, 3, 1, 0, today + 14, 0];
    const tab2Raw = JSON.stringify(sb.buildPersistedUserProfile(tab2).persisted);
    sb.localStorage.setItem(key, tab2Raw);

    // Tab 1 speichert ohne forceOverwrite → Fortschritt aus Tab 2 bleibt erhalten!
    state.profile.levelStats["interval-melodic:2"] = [5, 0b11111, today, 1, 0, 0, 0, 0];
    assert.equal(sb.saveUserProfile(state.profile), true);
    const saved = JSON.parse(sb.localStorage.getItem(key));
    assert.ok(saved.levelStats["interval-melodic:2"], "Eigener Fortschritt aus Tab 1 gespeichert");
    assert.ok(saved.levelStats["cadence:1:last"], "Fremder Fortschritt aus Tab 2 nicht überschrieben");

    // storage-Event im Leerlauf übernimmt das Profil aus dem anderen Tab
    const tab2Next = sb.sanitizeUserProfile(saved);
    tab2Next.name = "Tab2Updated";
    const tab2NextRaw = JSON.stringify(sb.buildPersistedUserProfile(tab2Next).persisted);
    sb.localStorage.setItem(key, tab2NextRaw);
    assert.equal(sb.handleExternalProfileStorageChange(tab2NextRaw), true);
    assert.equal(state.profile.name, "Tab2Updated");
  });

  t.test("In einem anderen Tab zurückgesetzt: dieser lädt neu und schreibt nichts zurück", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    const key = getLex("PERSONAL_PROFILE_STORAGE_KEY");
    const depth = getLex("_profilePersistSuspendDepth");
    let onStorage = null;
    let reloads = 0;
    getLex("_crossTabSyncBound = false");
    sb.window.addEventListener = (type, fn) => { if (type === "storage") onStorage = fn; };
    sb.window.location = { reload: () => { reloads++; } };
    sb.initCrossTabProfileSync();
    sb.saveUserProfile(state.profile, { forceOverwrite: true });
    sb.localStorage.removeItem(key);
    try {
      onStorage({ key: "etwas_anderes", newValue: null });
      assert.equal(reloads, 0);
      onStorage({ key, newValue: null });
      assert.equal(reloads, 1);
      sb.saveUserProfile(state.profile);
      assert.equal(sb.localStorage.getItem(key), null);
    } finally {
      getLex(`_profilePersistSuspendDepth = ${depth}`);
    }
  });

  t.test("Audit B-24: Wissenssuche-Highlighting zerstört weder <mark>-Tags noch HTML-Entities", () => {
    const html1 = sb.buildKnowledgeSearchSnippet({ body: "Dur & Moll mit markantem Klang" }, ["moll", "mark"]);
    assert.ok(!/<mark>[^<]*<mark>/.test(html1), `Verschachtelte <mark>-Tags: ${html1}`);
    assert.ok(html1.includes("<mark>Moll</mark>") && html1.includes("<mark>mark</mark>"), `Erwartete Treffer fehlen: ${html1}`);
    assert.ok(html1.includes("&amp;") && !html1.includes("&<mark>amp</mark>;"), `Entity zerstört: ${html1}`);

    const html2 = sb.buildKnowledgeSearchSnippet({ body: "Hören & Verstehen (Amp-Simulation)" }, ["amp"]);
    assert.ok(html2.includes("Hören &amp; Verstehen (<mark>Amp</mark>-Simulation)"), `amp in &amp; darf nicht markiert werden: ${html2}`);
  });

  t.test("Audit N-10: applyRestoredNativeAppState() zieht Sprache, Wissen, Erinnerungen und Übungsstatistik nach", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    ctx.dom();
    const called = [];
    sb.loadVisualPrefs = () => ({
      appearance: "light", theme: "forest", language: "fr",
      autoNextAfterCorrect: true, playCorrectAnswerAudio: true,
      onboardingDone: true, explorerMode: false, explorerPinHash: ""
    });
    sb.requestI18nLanguage = (lang) => called.push(`i18n:${lang}`);
    sb.requestKnowledgeLanguage = (lang) => called.push(`knowledge:${lang}`);
    sb.reloadReminderPrefsFromStorage = () => called.push("reloadReminders");
    sb.rescheduleLocalRemindersIfEnabled = () => called.push("rescheduleReminders");
    sb.refreshPracticeStatsViews = () => called.push("refreshStats");

    sb.applyRestoredNativeAppState();

    assert.equal(state.settings.language, "fr");
    assert.ok(called.includes("i18n:fr"), "Sprachpaket nach Spiegel-Restore laden");
    assert.ok(called.includes("knowledge:fr"), "Wissenspaket nach Spiegel-Restore laden");
    assert.ok(called.includes("reloadReminders"), "Erinnerungseinstellungen neu laden");
    assert.ok(called.includes("rescheduleReminders"), "Erinnerungen nach Spiegel-Restore neu planen");
    assert.ok(called.includes("refreshStats"), "Übungsstatistik-UI nach Spiegel-Restore aktualisieren");
  });

  t.test("Audit Native-Verträge (N-02, N-04, N-05, N-08, N-09, N-13, N-18): Manifeste, Plugins und CSS abgesichert", { tier: "fast", isolate: false }, () => {
    const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");

    // N-02: Kein ACCESS_FINE_LOCATION / bluetoothLegacy, BLUETOOTH_SCAN mit tools:targetApi="s", legal.js aktualisiert
    const syncAndroid = read("scripts/sync-android.sh");
    assert.ok(syncAndroid.includes('tools:targetApi="s"'), "sync-android.sh muss tools:targetApi='s' an BLUETOOTH_SCAN setzen");
    assert.ok(!syncAndroid.includes('android:maxSdkVersion="30" />\n    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION"') &&
      !syncAndroid.includes('<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION"'),
      "sync-android.sh darf ACCESS_FINE_LOCATION nicht mehr ins Manifest eintragen");
    const midiJava = read("scripts/android/MidiInputPlugin.java");
    assert.ok(!midiJava.includes("ACCESS_FINE_LOCATION") && !midiJava.includes("bluetoothLegacy"),
      "MidiInputPlugin.java darf kein ACCESS_FINE_LOCATION oder bluetoothLegacy mehr enthalten");
    const legalJs = read("legal.js");
    assert.ok(!legalJs.includes("Standort (nur bis Android 11)") && !legalJs.includes("Location (up to Android 11 only)"),
      "legal.js Abschnitt 7 darf keine Standort-Zeile in der Android-Tabelle mehr führen");

    // N-04 & N-05: Tab-Touch-Action & Querformat-Safe-Area
    const tabCss = read("css/tablature.css");
    assert.match(tabCss, /\.tab-input\s*\{[^}]*touch-action:\s*pan-x pan-y;/);
    assert.match(tabCss, /\.tab-input-cell\s*\{[^}]*touch-action:\s*pan-x pan-y;/);
    const fitCss = read("css/exercise-fit-touch.css");
    assert.match(fitCss, /body:has\(#viewExercise:not\(\.hidden\) \.tab-place-grid\) #appBottomBar\.app-bottom-bar\s*\{[^}]*padding-inline-end:\s*0;/);
    assert.match(fitCss, /body:has\(#viewExercise:not\(\.hidden\) \.tab-dict-grid\) #appBottomBar\.app-bottom-bar\s*\{[^}]*padding-inline-end:\s*0;/);

    // N-08: RawAudioTunerPlugin.java non-blocking handleOnPause + API 29 AudioRecordingCallback + Busy-Spin-Schutz
    const rawTunerJava = read("scripts/android/RawAudioTunerPlugin.java");
    assert.ok(rawTunerJava.includes("AudioRecordingCallback") && rawTunerJava.includes("isClientSilenced"),
      "RawAudioTunerPlugin.java braucht AudioRecordingCallback + isClientSilenced");
    assert.ok(rawTunerJava.includes("newSingleThreadExecutor") && rawTunerJava.includes("MAX_ZERO_READ_STREAK"),
      "RawAudioTunerPlugin.java braucht asynchronen Lifecycle-Executor und Busy-Spin-Schutz");
    const pauseIdx = rawTunerJava.indexOf("protected void handleOnPause()");
    const pauseBody = rawTunerJava.slice(pauseIdx, pauseIdx + 350);
    assert.ok(pauseBody.includes("activeSessionGen.set(0)") && !pauseBody.includes("stopCaptureInternal()"),
      "handleOnPause() darf nicht synchron auf lifecycleLock/join blockieren");

    // N-09: MidiInputPlugin.java Pro-Port-Framer, handleOnPause, didSendLocalControlOff, non-daemon, startScan try/catch, Identitätscheck
    assert.ok(midiJava.includes("class MidiPortFramer") && midiJava.includes("pendingData1") && midiJava.includes("inSysEx"),
      "MidiInputPlugin.java braucht Pro-Port-Framer");
    assert.ok(midiJava.includes("protected void handleOnPause()") && midiJava.includes("didSendLocalControlOff"),
      "MidiInputPlugin.java braucht handleOnPause() und didSendLocalControlOff-Tracking");
    assert.ok(midiJava.includes("closer.setDaemon(false)"), "closeConnections() darf keinen Daemon-Thread für den BLE-Flush nutzen");
    assert.ok(midiJava.includes("connections.get(id) == conn"), "openMidiDeviceInfo() braucht Identitätscheck beim remove");
    assert.match(midiJava, /try\s*\{\s*scanner\.startScan\(/, "scanner.startScan() muss in try/catch stehen");

    // N-13 & N-18: PrivacyInfo.xcprivacy & CoreMIDI-Härtung
    const syncIos = read("scripts/sync-ios.sh");
    assert.ok(syncIos.includes("PrivacyInfo.xcprivacy") && syncIos.includes("NSPrivacyTracking") && syncIos.includes("PBXResourcesBuildPhase"),
      "sync-ios.sh muss PrivacyInfo.xcprivacy erzeugen und in project.pbxproj (Resources) einbinden");
    const midiSwift = read("scripts/ios/MidiInputPlugin.swift");
    assert.ok(midiSwift.includes("didEnterBackgroundNotification") && midiSwift.includes("beginBackgroundTask"),
      "MidiInputPlugin.swift braucht didEnterBackgroundNotification + beginBackgroundTask für CC-122-Restore");
    assert.ok(midiSwift.includes("class LauscherBridgeViewController: CAPBridgeViewController"),
      "LauscherBridgeViewController muss direkt in MidiInputPlugin.swift definiert sein");
    assert.ok(!syncIos.includes("class LauscherBridgeViewController: CAPBridgeViewController"),
      "sync-ios.sh darf LauscherBridgeViewController nicht doppelt in SceneDelegate.swift definieren");
  });

  t.test("Native Syncs übernehmen jeden Schriftordner aus css/fonts", { tier: "fast", isolate: false }, () => {
    for (const rel of ["scripts/sync-android.sh", "scripts/sync-ios.sh"]) {
      const script = fs.readFileSync(path.join(ROOT, rel), "utf8");
      assert.ok(script.includes('for font_dir in "$REPO_ROOT"/css/fonts/*/; do') &&
        script.includes('cp "$font_dir"*.woff2 "$WWW_DIR/css/fonts/$font_name/"'),
        `${rel} muss alle Ordner unter css/fonts kopieren, sonst fehlen neue Schriften in der App`);
    }
  });

  t.test("Generischer Lazy-Modul-Loader: Deduplizierung, Fehler-Retry, Abhängigkeiten & Idempotenz", { tier: "fast" }, async () => {
    const indexHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    const specs = getLex("LAZY_MODULE_SPECS");
    for (const key of Object.keys(specs)) {
      assert.ok(
        new RegExp(`data-lazy-module="${key}"\\s+data-lazy-src="[^"]+\\.js"`).test(indexHtml),
        `LAZY_MODULE_SPECS["${key}"] braucht einen data-lazy-module-Platzhalter in index.html`
      );
    }
    assert.ok(
      indexHtml.includes('data-lazy-module="tutorial-recipes" data-lazy-src="js/tutorial-recipes.js"'),
      "js/tutorial-recipes.js muss als data-lazy-module-Platzhalter in index.html stehen"
    );

    const origQuery = sb.document.querySelector;
    const origCreate = sb.document.createElement;
    const origAppend = sb.document.head.appendChild;
    const created = [];
    let depLoaded = false;
    let mainLoaded = false;
    let initCalls = 0;

    try {
      vm.runInContext(`
        LAZY_MODULE_SPECS["__test_dep"] = { check: () => globalThis.__testDepLoaded === true };
        LAZY_MODULE_SPECS["__test_main"] = {
          deps: ["__test_dep"],
          check: () => globalThis.__testMainLoaded === true,
          init: () => { globalThis.__testInitCalls = (globalThis.__testInitCalls || 0) + 1; }
        };
        _lazyModuleLoads.delete("__test_dep");
        _lazyModuleLoads.delete("__test_main");
        _lazyModuleInited.delete("__test_dep");
        _lazyModuleInited.delete("__test_main");
      `, sb);
      sb.__testDepLoaded = false;
      sb.__testMainLoaded = false;
      sb.__testInitCalls = 0;

      sb.document.querySelector = (sel) => {
        if (sel === 'script[data-lazy-module="__test_dep"][data-lazy-src]') {
          return { getAttribute: (k) => (k === "data-lazy-src" ? "js/__test_dep.js" : null) };
        }
        if (sel === 'script[data-lazy-module="__test_main"][data-lazy-src]') {
          return { getAttribute: (k) => (k === "data-lazy-src" ? "js/__test_main.js" : null) };
        }
        return null;
      };
      sb.document.createElement = () => {
        const el = { src: "", async: false, onload: null, onerror: null, removed: false, remove() { this.removed = true; } };
        created.push(el);
        return el;
      };
      sb.document.head.appendChild = (el) => el;

      // 1. In-Flight-Deduplizierung & Fehler-Retry
      const pFail1 = sb.ensureLazyModuleLoaded("__test_main");
      const pFail2 = sb.ensureLazyModuleLoaded("__test_main");
      assert.strictEqual(pFail1, pFail2, "Parallele Aufrufe teilen sich dasselbe In-Flight-Promise");
      await Promise.resolve();
      assert.strictEqual(created.length, 1, "Abhängigkeit wird zuerst einzeln geladen");
      assert.strictEqual(created[0].src, "js/__test_dep.js");
      created[0].onerror();
      assert.strictEqual(await pFail1, false, "Fehlgeschlagene Abhängigkeit bricht Ladevorgang mit false ab");
      assert.strictEqual(created[0].removed, true, "Fehlgeschlagenes <script> wird entfernt");

      // 2. Zweiter Versuch nach Fehler lädt sequenziell erst dep, dann main, und ruft init() genau einmal auf
      const pOk = sb.ensureLazyModuleLoaded("__test_main");
      await Promise.resolve();
      assert.strictEqual(created.length, 2, "Nach Fehler ist ein erneuter Versuch möglich");
      assert.strictEqual(created[1].src, "js/__test_dep.js");
      sb.__testDepLoaded = true;
      depLoaded = true;
      created[1].onload();
      await new Promise((r) => setTimeout(r, 0));
      assert.strictEqual(created.length, 3, "Nach erfolgreicher Abhängigkeit wird das Zielmodul geladen");
      assert.strictEqual(created[2].src, "js/__test_main.js");
      sb.__testMainLoaded = true;
      mainLoaded = true;
      created[2].onload();
      assert.strictEqual(await pOk, true, "Erfolgreiche Abhängigkeitskette liefert true");
      initCalls = sb.__testInitCalls;
      assert.strictEqual(initCalls, 1, "init() wird beim ersten Laden genau einmal aufgerufen");

      // 3. Bereits geladenes Modul (wie im Mobile-Bundle) liefert sofort true ohne neues <script> und ohne Doppel-Init
      assert.strictEqual(await sb.ensureLazyModuleLoaded("__test_main"), true);
      assert.strictEqual(created.length, 3, "Kein weiteres <script> bei bereits geladenem Modul");
      assert.strictEqual(sb.__testInitCalls, 1, "init() ist idempotent");
      assert.ok(depLoaded && mainLoaded);
    } finally {
      sb.document.querySelector = origQuery;
      sb.document.createElement = origCreate;
      sb.document.head.appendChild = origAppend;
      vm.runInContext(`
        delete LAZY_MODULE_SPECS["__test_dep"];
        delete LAZY_MODULE_SPECS["__test_main"];
        delete globalThis.__testDepLoaded;
        delete globalThis.__testMainLoaded;
        delete globalThis.__testInitCalls;
        _lazyModuleLoads.delete("__test_dep");
        _lazyModuleLoads.delete("__test_main");
        _lazyModuleInited.delete("__test_dep");
        _lazyModuleInited.delete("__test_main");
      `, sb);
    }
  });

  // =====================================================
};
