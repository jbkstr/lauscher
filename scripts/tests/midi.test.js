/** Bestandstests für midi (aus scripts/run-tests.js überführt). */
"use strict";

const { scanValue } = require("./lib/invariants.js");

module.exports = (t) => {
  const { assert, sb, getLex, fs, path, vm, ROOT, createStubElement, loadAppSandbox } = t;
  const appState = getLex("state");
  let _tier = "standard";
  const runTest = (name, fn) => t.test(name, { tier: _tier, isolate: false, realTime: true }, fn);
  const runAsyncTest = (name, fn) => t.test(name, { tier: _tier, isolate: false, realTime: true }, fn);

  _tier = "standard";
  t.suite("midi");
  runTest("MIDI: Protokoll-Parser (NoteOn, Vel0-Off, Running Status, Sustain, Realtime-Filter)", () => {
    const ev1 = sb.parseMidiMessageBytes([0x90, 60, 96]);
    assert.equal(ev1.length, 1);
    assert.equal(ev1[0].type, "noteon");
    assert.equal(ev1[0].midi, 60);
    assert.equal(ev1[0].velocity, 96);

    // Note-On mit Velocity 0 muss als Note-Off erkannt werden
    const ev2 = sb.parseMidiMessageBytes([0x90, 60, 0]);
    assert.equal(ev2.length, 1);
    assert.equal(ev2[0].type, "noteoff");
    assert.equal(ev2[0].midi, 60);

    // Running Status + Clock (0xF8) + Active Sensing (0xFE) dazwischen + Sustain CC 64
    const ev3 = sb.parseMidiMessageBytes([0xF8, 0x90, 60, 80, 0xFE, 64, 75, 0xB0, 64, 127]);
    assert.equal(ev3.length, 3);
    assert.equal(ev3[0].midi, 60);
    assert.equal(ev3[1].type, "noteon");
    assert.equal(ev3[1].midi, 64);
    assert.equal(ev3[2].type, "cc");
    assert.equal(ev3[2].cc, 64);
    assert.equal(ev3[2].value, 127);

    // SysEx wird übersprungen
    const ev4 = sb.parseMidiMessageBytes([0xF0, 0x7E, 0x7F, 0x06, 0x01, 0xF7, 0x80, 64, 0]);
    assert.equal(ev4.length, 1);
    assert.equal(ev4[0].type, "noteoff");
    assert.equal(ev4[0].midi, 64);
  });

  runTest("MIDI: Realtime-Bytes zwischen Datenbytes & Statusbyte-Resync (A-16)", () => {
    // MIDI-Clock (0xF8) und Active Sensing (0xFE) mitten in einem Note-On
    const evInterleaved = sb.parseMidiMessageBytes([0x90, 0xF8, 60, 0xFE, 100]);
    assert.equal(evInterleaved.length, 1);
    assert.deepEqual({ ...evInterleaved[0] }, { type: "noteon", midi: 60, velocity: 100, channel: 0 });

    // Running Status bleibt über Realtime-Bytes erhalten (auch mitten in Datenbytes)
    const evRunning = sb.parseMidiMessageBytes([0x90, 60, 80, 0xF8, 64, 0xFE, 75]);
    assert.equal(evRunning.length, 2);
    assert.deepEqual({ ...evRunning[0] }, { type: "noteon", midi: 60, velocity: 80, channel: 0 });
    assert.deepEqual({ ...evRunning[1] }, { type: "noteon", midi: 64, velocity: 75, channel: 0 });

    // Unerwartetes Statusbyte in Datenbyte-Position bricht aktuelle Nachricht ab und resynchronisiert
    const evResync = sb.parseMidiMessageBytes([0x90, 60, 0x80, 60, 0]);
    assert.equal(evResync.length, 1);
    assert.deepEqual({ ...evResync[0] }, { type: "noteoff", midi: 60, velocity: 0, channel: 0 });

    // 1-Byte Channel Message (Program Change 0xC0) mit Realtime-Byte vor Datenbyte
    const evProg = sb.parseMidiMessageBytes([0xC0, 0xF8, 12, 0x90, 69, 95]);
    assert.equal(evProg.length, 1);
    assert.deepEqual({ ...evProg[0] }, { type: "noteon", midi: 69, velocity: 95, channel: 0 });

    // System Common (0xF2 Song Position) mit Realtime-Byte dazwischen
    const evSysCommon = sb.parseMidiMessageBytes([0xF2, 0xF8, 1, 2, 0x90, 62, 90]);
    assert.equal(evSysCommon.length, 1);
    assert.deepEqual({ ...evSysCommon[0] }, { type: "noteon", midi: 62, velocity: 90, channel: 0 });

    // SysEx mit Realtime-Byte dazwischen sowie SysEx-Abbruch durch Non-Realtime-Statusbyte
    const evSysExRt = sb.parseMidiMessageBytes([0xF0, 0x7E, 0xF8, 0x01, 0xF7, 0x90, 65, 85]);
    assert.equal(evSysExRt.length, 1);
    assert.deepEqual({ ...evSysExRt[0] }, { type: "noteon", midi: 65, velocity: 85, channel: 0 });

    const evSysExAbort = sb.parseMidiMessageBytes([0xF0, 0x7E, 0x90, 67, 88]);
    assert.equal(evSysExAbort.length, 1);
    assert.deepEqual({ ...evSysExAbort[0] }, { type: "noteon", midi: 67, velocity: 88, channel: 0 });
  });

  runTest("MIDI: Geräteauswahl übersteht geänderte IDs und blockiert nie still", () => {
    const devices = [
      { id: "3Kb9+/Zq7w==", name: "Digital Piano", hasInput: true },
      { id: "x1", name: "Pad Controller", hasInput: true }
    ];
    assert.equal(sb.resolveMidiDeviceSelection("all", "", devices), "all");
    assert.equal(sb.resolveMidiDeviceSelection("x1", "Pad Controller", devices), "x1");
    // Firefox vergibt nach Neustart eine neue ID → per Name wiederfinden
    assert.equal(sb.resolveMidiDeviceSelection("alteID==", "Digital Piano", devices), "3Kb9+/Zq7w==");
    // Unbekannte ID ohne passenden Namen → alle Geräte statt Stille
    assert.equal(sb.resolveMidiDeviceSelection("alteID==", "", devices), "all");
    assert.equal(sb.resolveMidiDeviceSelection("alteID==", "Anderes Gerät", devices), "all");
    assert.equal(sb.resolveMidiDeviceSelection("x1", "Pad Controller", []), "all");
  });

  runTest("MIDI: Notenlesen verlangt exakte Oktave & erkennt Oktav-Abweichung", () => {
    const target = { midi: 48, pc: 0 }; // C3
    const hit = sb.evaluateMidiNotationMatch(target, 48, { exactOctave: true });
    assert.equal(hit.ok, true);
    assert.equal(hit.status, "correct");

    const octHigh = sb.evaluateMidiNotationMatch(target, 60, { exactOctave: true });
    assert.equal(octHigh.ok, false);
    assert.equal(octHigh.status, "wrong-octave");
    assert.equal(octHigh.octaveDiff, 1);

    const octLow = sb.evaluateMidiNotationMatch(target, 36, { exactOctave: true });
    assert.equal(octLow.ok, false);
    assert.equal(octLow.status, "wrong-octave");
    assert.equal(octLow.octaveDiff, -1);

    const tolerant = sb.evaluateMidiNotationMatch(target, 60, { exactOctave: false });
    assert.equal(tolerant.ok, true);
    assert.equal(tolerant.status, "correct");

    const wrong = sb.evaluateMidiNotationMatch(target, 50, { exactOctave: true });
    assert.equal(wrong.ok, false);
    assert.equal(wrong.status, "wrong");
  });

  runTest("MIDI: Akkord-, Umkehrungs- & Tonleiter-Auswertung (Phase 2)", () => {
    // Exakter Akkord (C-Dur in 1. Umkehrung: E4-G4-C5)
    const chordTask = { targetMidis: [64, 67, 72], requireBassPc: 4 };
    assert.equal(sb.evaluateMidiChordAttempt(chordTask, [64, 67, 72]).ok, true);
    // Gleiche Töne, aber C im Bass statt E -> wrong-bass
    const badBass = sb.evaluateMidiChordAttempt(chordTask, [60, 64, 67]);
    assert.equal(badBass.ok, false);
    assert.equal(badBass.status, "wrong-bass");
    // Falscher Ton dabei (F# statt G) -> wrong-notes
    assert.equal(sb.evaluateMidiChordAttempt(chordTask, [64, 66, 72]).status, "wrong-notes");
    // Noch unvollständig -> incomplete
    assert.equal(sb.evaluateMidiChordAttempt(chordTask, [64, 67]).status, "incomplete");

    // Tonleiter-Schritte: Schritt 0 verankert Oktave (z. B. C3 = 48), danach aufwärts
    const scaleTask = { rootMidi: 60, rootPc: 0, scaleIntervals: [0, 2, 4, 5, 7, 9, 11, 12] };
    const s0 = sb.evaluateMidiScaleStep(scaleTask, 0, 48, null);
    assert.equal(s0.ok, true);
    assert.equal(s0.nextAnchorMidi, 48);
    const s1 = sb.evaluateMidiScaleStep(scaleTask, 1, 50, s0.nextAnchorMidi);
    assert.equal(s1.ok, true);
    const s1WrongOct = sb.evaluateMidiScaleStep(scaleTask, 1, 62, s0.nextAnchorMidi);
    assert.equal(s1WrongOct.ok, false);
    assert.equal(s1WrongOct.status, "wrong-octave");

    // Intervall spielen: C4 -> E4 (M3)
    const intTask = { rootMidi: 60, targetMidi: 64 };
    assert.equal(sb.evaluateMidiIntervalAttempt(intTask, 64).ok, true);
    assert.equal(sb.evaluateMidiIntervalAttempt(intTask, 76).status, "wrong-octave");
    const m3 = sb.evaluateMidiIntervalAttempt(intTask, 63);
    assert.equal(m3.ok, false);
    assert.equal(m3.playedSemis, 3);
  });

  runTest("MIDI: Nach einem falschen Ton nennt „Intervalle spielen“ das gespielte Intervall mit Richtung", () => {
    const played = { 1: "Kleine Sekunde ↗", 3: "Kleine Terz ↗", [-3]: "Kleine Terz ↘", 6: "Tritonus ↗", [-10]: "Kleine Septime ↘", 12: "Reine Oktave ↗",
      14: "Große None ↗", 16: "Große Dezime ↗", 20: "20 Halbtöne ↗", 0: "Gleicher Ton" };
    for (const [semis, text] of Object.entries(played)) {
      assert.equal(sb.describePlayedIntervalFromSemis(Number(semis)).replace(/\u00a0/g, " "), text);
    }
  });

  runTest("MIDI: Phase-2 Generatoren erzeugen gültige Aufgaben (Intervalle, Akkorde, Tonleitern)", () => {
    sb.renderUI = () => {};
    appState.settings.mode = "midi-interval";
    for (const lvl of [1, 5, 9]) {
      appState.settings.midiIntervalDifficulty = lvl;
      for (const dir of ["up", "down", "mixed"]) {
        appState.settings.midiIntervalDirection = dir;
        sb.generateExercise();
        const ex = appState.currentExercise;
        assert.equal(ex.type, "midi-interval");
        assert.ok(ex.midiTask && Number.isFinite(ex.midiTask.targetMidi));
        if (dir === "up") assert.ok(ex.midiTask.targetMidi >= ex.midiTask.rootMidi);
        if (dir === "down") assert.ok(ex.midiTask.targetMidi <= ex.midiTask.rootMidi);
      }
    }
    appState.settings.mode = "midi-chord";
    for (const lvl of [1, 2, 3, 4]) {
      appState.settings.midiChordDifficulty = lvl;
      sb.generateExercise();
      const ex = appState.currentExercise;
      assert.equal(ex.type, "midi-chord");
      assert.ok(ex.midiTask.targetMidis.length >= (lvl === 4 ? 4 : 3));
      if (lvl === 3) assert.notEqual(ex.midiTask.requireBassPc, null);
    }
    appState.settings.mode = "midi-scale";
    for (const lvl of [1, 2, 3]) {
      appState.settings.midiScaleDifficulty = lvl;
      sb.generateExercise();
      const ex = appState.currentExercise;
      assert.equal(ex.type, "midi-scale");
      assert.ok(ex.midiTask.scaleIntervals.length >= 6);
      assert.equal(ex.midiTask.scaleMidis.length, ex.midiTask.scaleIntervals.length);
    }
  });

  runTest("MIDI: Bildschirm-Klaviatur deckt jede Aufgabe ab & Tonleiter-Start ist dort exakt", () => {
    sb.renderUI = () => {};
    const isWhite = (m) => [0, 2, 4, 5, 7, 9, 11].includes(((m % 12) + 12) % 12);
    const checkRange = (ex, needed) => {
      const r = sb.getMidiPlayFallbackRange(ex);
      assert.ok(r, "Bereich fehlt");
      needed.forEach(m => assert.ok(m >= r.lo && m <= r.hi, `Ton ${m} außerhalb ${r.lo}–${r.hi}`));
      assert.ok(isWhite(r.firstWhite) && isWhite(r.lastWhite));
      assert.ok(r.firstWhite <= r.lo && r.lastWhite >= r.hi);
      // Bei Intervall & Tonleiter rastet das Fenster sauber auf C oder F ein (12–15 weiße Tasten)
      if (ex.type === "midi-interval" || ex.type === "midi-scale") {
        const startPc = ((r.firstWhite % 12) + 12) % 12;
        assert.ok(startPc === 0 || startPc === 5, `Unerwarteter Fenster-Anker pc=${startPc}`);
      }
      // höchstens gut zwei Oktaven, damit die Tasten auf dem Handy tippbar bleiben
      assert.ok(r.lastWhite - r.firstWhite <= 26, `Bereich zu groß: ${r.lastWhite - r.firstWhite}`);
      return r;
    };
    for (const [mode, key, levels] of [
      ["midi-interval", "midiIntervalDifficulty", [1, 5, 9]],
      ["midi-chord", "midiChordDifficulty", [1, 2, 3, 4]],
      ["midi-scale", "midiScaleDifficulty", [1, 2, 3]]
    ]) {
      appState.settings.mode = mode;
      for (const lvl of levels) {
        appState.settings[key] = lvl;
        for (const dir of ["up", "down"]) {
          appState.settings.midiIntervalDirection = dir;
          for (let i = 0; i < 12; i++) {
            sb.generateExercise();
            const ex = appState.currentExercise;
            const t = ex.midiTask;
            if (mode === "midi-interval") checkRange(ex, [t.rootMidi, t.targetMidi]);
            else if (mode === "midi-chord") {
              const r = checkRange(ex, t.targetMidis);
              // Umkehrungen: eine falsche Lage (Basston eine Oktave höher oder Oberton eine Oktave tiefer) muss greifbar sein
              if (t.inversion > 0) {
                const bassUp = t.targetMidis[0] + 12;
                const topDown = t.targetMidis[t.targetMidis.length - 1] - 12;
                assert.ok(bassUp <= r.hi || topDown >= r.lo, "Keine andere Lage greifbar");
              }
            }
            else checkRange(ex, t.scaleMidis);
          }
        }
      }
    }

    // Hysterese: zwei aufeinanderfolgende Aufgaben im selben C/F-Block halten die Klaviatur stabil
    const ex1 = { type: "midi-interval", choices: ["P8"], midiTask: { rootMidi: 62, targetMidi: 74, directionSign: 1 } }; // D4..D5
    const r1 = sb.getMidiPlayFallbackRange(ex1, null);
    assert.equal(r1.firstWhite, 60); // C4..G5
    assert.equal(r1.lastWhite, 79);
    const ex2 = { type: "midi-interval", choices: ["P8"], midiTask: { rootMidi: 67, targetMidi: 79, directionSign: 1 } }; // G4..G5
    const r2 = sb.getMidiPlayFallbackRange(ex2, { type: "midi-interval", firstWhite: r1.firstWhite, lastWhite: r1.lastWhite });
    assert.equal(r2.firstWhite, r1.firstWhite, "Klaviatur sollte bei passender Folgeaufgabe nicht springen");
    assert.equal(r2.lastWhite, r1.lastWhite);

    // Bildschirm: Tonleiter muss auf dem angezeigten Grundton starten (nicht eine Oktave höher)
    const scaleTask = { rootMidi: 60, rootPc: 0, scaleIntervals: [0, 2, 4, 5, 7, 9, 11, 12] };
    const topStart = sb.evaluateMidiScaleStep(scaleTask, 0, 72, null, { exactRoot: true });
    assert.equal(topStart.ok, false);
    assert.equal(topStart.status, "wrong-octave");
    assert.equal(sb.evaluateMidiScaleStep(scaleTask, 0, 60, null, { exactRoot: true }).ok, true);
    // Ohne exactRoot (MIDI) darf jede Oktave starten
    assert.equal(sb.evaluateMidiScaleStep(scaleTask, 0, 72, null).ok, true);
  });

  runTest("MIDI: Gerätelisten-Vergleich verhindert statechange-Schleifen", () => {
    const d1 = { id: "a", name: "Casio PX-S", hasInput: true, hasOutput: true };
    const d2 = { id: "b", name: "Roland FP-30X", hasInput: true, hasOutput: false };
    assert.equal(sb.haveMidiDeviceListsChanged([d1, d2], [d2, d1]), false);
    assert.equal(sb.haveMidiDeviceListsChanged([d1], [d1]), false);
    assert.equal(sb.haveMidiDeviceListsChanged([d1], [d1, d2]), true);
    assert.equal(sb.haveMidiDeviceListsChanged([], [d1]), true);
    assert.equal(sb.haveMidiDeviceListsChanged([d1], []), true);
  });

  runTest("MIDI-Prüfungen: Tonleiter-Durchspiel-Wertung (anteilig) & Prüfungs-Presets", () => {
    const cMajor = { rootMidi: 60, rootPc: 0, scaleIntervals: [0, 2, 4, 5, 7, 9, 11, 12] };

    // 1) Perfekter Durchlauf (auch eine Oktave tiefer am MIDI-Keyboard gestartet)
    const perfect = sb.evaluateMidiScaleExamRun(cMajor, [48, 50, 52, 53, 55, 57, 59, 60]);
    assert.equal(perfect.status, "correct");
    assert.equal(perfect.score, 1);
    assert.equal(perfect.correctCount, 8);
    assert.equal(perfect.wrongSteps.length, 0);

    // 2) Anteiliger Durchlauf: 7 von 8 richtig (Stufe 4 Fis statt F)
    const partial = sb.evaluateMidiScaleExamRun(cMajor, [60, 62, 64, 66, 67, 69, 71, 72]);
    assert.equal(partial.status, "partial");
    assert.equal(partial.correctCount, 7);
    assert.equal(partial.score, 0.88);
    assert.equal(partial.wrongSteps.length, 1);
    assert.equal(partial.wrongSteps[0].stepNumber, 4);
    assert.equal(partial.wrongSteps[0].expectedMidi, 65);
    assert.equal(partial.wrongSteps[0].playedMidi, 66);

    // 3) Falscher Startton fällt sauber auf erwartete Start-Oktave zurück, Rest wird weiter bewertet
    const wrongStart = sb.evaluateMidiScaleExamRun(cMajor, [61, 62, 64, 65, 67, 69, 71, 72]);
    assert.equal(wrongStart.status, "partial");
    assert.equal(wrongStart.correctCount, 7);
    assert.equal(wrongStart.wrongSteps[0].stepNumber, 1);

    // 3b) Falscher Startton in Oktave 3 (88-Tasten-Klavier): Rest zählt in Oktave 3 weiter als richtig
    const wrongStartLow = sb.evaluateMidiScaleExamRun(cMajor, [49, 50, 52, 53, 55, 57, 59, 60]);
    assert.equal(wrongStartLow.correctCount, 7);
    assert.equal(wrongStartLow.anchorMidi, 48);
    assert.equal(wrongStartLow.wrongSteps[0].stepNumber, 1);
    assert.equal(wrongStartLow.wrongSteps[0].expectedMidi, 48);

    // 4) Bildschirm-Klaviatur (exactRoot: true) verlangt die angezeigte Oktave auf Schritt 0
    const wrongOctScreen = sb.evaluateMidiScaleExamRun(cMajor, [72, 62, 64, 65, 67, 69, 71, 72], { exactRoot: true });
    assert.equal(wrongOctScreen.steps[0].ok, false);
    assert.equal(wrongOctScreen.steps[0].wrongOctave, true);
    assert.equal(wrongOctScreen.correctCount, 7);

    // 5) Alle 3 Spiel-Prüfungskategorien enthalten sauber getrennte examGroup:"play"-Presets
    const cats = getLex("EXAM_CATEGORY_LEVELS");
    for (const [catKey, modeName, minCount] of [
      ["interval", "midi-interval", 3],
      ["chords", "midi-chord", 4],
      ["modes", "midi-scale", 3]
    ]) {
      const playPresets = (cats[catKey]?.presets || []).filter(p => p.examGroup === "play");
      assert.ok(playPresets.length >= minCount, `Zu wenige Play-Presets in ${catKey}`);
      playPresets.forEach(p => {
        assert.deepEqual(Array.from(p.modes), [modeName]);
        assert.ok(p.apply && Object.keys(p.apply).length > 0, `apply fehlt in ${p.id}`);
      });
    }
  });

  runAsyncTest("MIDI: Nativer Apple-CoreMIDI-Transport (Picker-Modus, Local Control, Vordergrund-Sync)", async () => {
    const midiState = getLex("_midi");
    const prevCapacitor = sb.window.Capacitor;
    const prevTransport = midiState.transport;
    const prevPlatform = midiState.nativePlatform;
    const prevBleMode = midiState.nativeBluetoothMode;
    const prevListenersBound = midiState.nativeListenersBound;
    const prevDevices = midiState.devices;
    const prevStatus = midiState.status;
    const prevPrefs = { ...midiState.prefs };
    const prevLocalApplied = midiState.localControlApplied;
    const prevBleStatus = midiState.bleStatusText;

    const listeners = {};
    const sentMessages = [];
    let pickerCalls = 0;
    let pickerShouldDeny = false;
    let currentDevices = [
      { id: "dev:101", name: "Roland FP-30X", manufacturer: "Roland", type: "bluetooth", hasInput: true, hasOutput: true }
    ];

    sb.window.Capacitor = {
      isNativePlatform: () => true,
      getPlatform: () => "ios",
      Plugins: {
        MidiInput: {
          addListener: (eventName, cb) => {
            listeners[eventName] = cb;
            return Promise.resolve({ remove: () => {} });
          },
          isSupported: async () => ({
            supported: true,
            bluetoothSupported: true,
            bluetoothMode: "picker",
            platform: "macos"
          }),
          start: async () => ({
            started: true,
            devices: currentDevices,
            bluetoothSupported: true,
            bluetoothMode: "picker",
            platform: "macos"
          }),
          getDevices: async () => ({ devices: currentDevices }),
          sendMessage: async (args) => {
            sentMessages.push(args);
            return { sent: 1 };
          },
          openBluetoothPicker: async () => {
            pickerCalls++;
            if (pickerShouldDeny) {
              const err = new Error("Bluetooth permission denied");
              err.code = "PERMISSION_DENIED";
              throw err;
            }
            return { opened: true, scanning: false, devices: currentDevices };
          },
          stop: async () => ({ stopped: true })
        }
      }
    };

    try {
      midiState.nativeListenersBound = false;
      midiState.localControlApplied = false;
      midiState.devices = [];
      midiState.inBackground = false; // andere Suiten schicken die App in den Hintergrund
      midiState.prefs = { ...getLex("DEFAULT_MIDI_PREFS"), enabled: false, appSound: true, localControlOff: true };

      assert.equal(sb.detectMidiTransport(), "native");
      const ok = await sb.enableMidiInput(true);
      assert.equal(ok, true);
      assert.equal(midiState.nativeBluetoothMode, "picker");
      assert.equal(midiState.nativePlatform, "macos");
      assert.equal(midiState.status, "connected");
      assert.equal(midiState.devices.length, 1);
      // Local Control Off (CC 122 = 0) wurde auf nativem Transport kompakt als ein 48-Byte-Batch (16 Kanäle) gesendet (N-16)
      assert.equal(sentMessages.length, 1);
      assert.equal(sentMessages[0].data.length, 48);
      for (let ch = 0; ch < 16; ch++) {
        assert.deepEqual(Array.from(sentMessages[0].data.slice(ch * 3, ch * 3 + 3)), [0xB0 | ch, 122, 0]);
      }

      // Unveränderte Geräteliste über midiDevicesChanged darf kein zweites CC-122-Gewitter auslösen
      listeners.midiDevicesChanged({ devices: currentDevices });
      assert.equal(sentMessages.length, 1);

      // Bluetooth-Picker öffnen statt Android-Scan
      await sb.startNativeBleScan();
      assert.equal(pickerCalls, 1);
      assert.equal(midiState.bleScanning, false);

      // Verweigerte Bluetooth-Berechtigung meldet Systemeinstellungen (nicht Android-Einstellungen)
      pickerShouldDeny = true;
      await sb.startNativeBleScan();
      assert.equal(pickerCalls, 2);
      assert.ok(/Systemeinstellungen|system settings/i.test(midiState.bleStatusText), `Unerwartete Meldung: ${midiState.bleStatusText}`);
      assert.ok(!/Android/i.test(midiState.bleStatusText), `Android-Text unter Apple: ${midiState.bleStatusText}`);
      pickerShouldDeny = false;

      // Gerät getrennt -> localControlApplied zurückgesetzt, macOS-Hinweis enthält Audio-MIDI-Setup
      currentDevices = [];
      listeners.midiDevicesChanged({ devices: [] });
      assert.equal(midiState.status, "ready");
      assert.equal(midiState.localControlApplied, false);
      const macWaitingText = sb.getMidiStatusSummaryText();
      assert.ok(/Audio-MIDI-Setup|Audio MIDI Setup/i.test(macWaitingText), `macOS-Wartehinweis fehlt: ${macWaitingText}`);

      // Rückkehr in den Vordergrund lädt neu angeschlossenes Gerät via getDevices() nach
      currentDevices = [{ id: "dev:202", name: "Yamaha P-125", manufacturer: "Yamaha", type: "usb", hasInput: true, hasOutput: true }];
      sb.onMidiAppForeground();
      await new Promise(resolve => setTimeout(resolve, 10));
      assert.equal(midiState.status, "connected");
      assert.equal(midiState.devices[0].name, "Yamaha P-125");
      assert.equal(midiState.localControlApplied, true);

      // Ausschalten sendet CC 122 = 127 (Local Control On) als einen 48-Byte-Batch und stoppt Plugin
      const beforeDisable = sentMessages.length;
      await sb.disableMidiInput();
      assert.equal(midiState.status, "idle");
      assert.equal(sentMessages.length - beforeDisable, 1);
      assert.equal(sentMessages[beforeDisable].data.length, 48);
      for (let ch = 0; ch < 16; ch++) {
        assert.deepEqual(Array.from(sentMessages[beforeDisable].data.slice(ch * 3, ch * 3 + 3)), [0xB0 | ch, 122, 127]);
      }
    } finally {
      sb.window.Capacitor = prevCapacitor;
      midiState.transport = prevTransport;
      midiState.nativePlatform = prevPlatform;
      midiState.nativeBluetoothMode = prevBleMode;
      midiState.nativeListenersBound = prevListenersBound;
      midiState.devices = prevDevices;
      midiState.status = prevStatus;
      midiState.prefs = prevPrefs;
      midiState.localControlApplied = prevLocalApplied;
      midiState.bleStatusText = prevBleStatus;
    }
  });

  t.test("N-16: Web MIDI sendet CC 122 weiterhin einzeln pro Kanal (16×3 Bytes), nativer Transport kompakt (1×48 Bytes)", { tier: "fast" }, () => {
    const midiState = getLex("_midi");
    const prevTransport = midiState.transport;
    const prevDevices = midiState.devices;
    const prevWebAccess = midiState.webAccess;
    const prevApplied = midiState.localControlApplied;
    const webSent = [];
    try {
      midiState.transport = "web";
      midiState.devices = [{ id: "out-1", name: "USB Piano", hasInput: true, hasOutput: true }];
      midiState.webAccess = {
        outputs: new Map([["out-1", { id: "out-1", name: "USB Piano", state: "connected", connection: "open", send: (bytes) => webSent.push(Array.from(bytes)) }]])
      };
      sb.applyMidiLocalControl(true);
      assert.equal(webSent.length, 16);
      assert.deepEqual(webSent[0], [0xB0, 122, 0]);
      assert.deepEqual(webSent[15], [0xBF, 122, 0]);
    } finally {
      midiState.transport = prevTransport;
      midiState.devices = prevDevices;
      midiState.webAccess = prevWebAccess;
      midiState.localControlApplied = prevApplied;
    }
  });

  t.test("Hintergrund: MIDI-Anschläge bleiben nach dem Verlassen der App still, nach der Rückkehr klingt alles wieder", { tier: "fast" }, () => {
    const midiState = getLex("_midi");
    const prevVisibility = sb.document.visibilityState;
    const prevView = appState.currentView;
    const engine = getLex("audioEngine");
    const prevPlayStep = engine.playStep;
    const sent = [];
    let tones = 0;
    const device = { id: "dev:1", name: "Casio", type: "usb", hasInput: true, hasOutput: true };
    const localControlValues = () => [...new Set(sent.splice(0).map(m => m.data[2]))];
    const strike = (midi) => {
      midiState.lastNoteAt.clear();
      sb.handleParsedMidiEvent({ type: "noteon", midi, velocity: 90 }, "dev:1", "Casio");
    };
    const release = (midi) => sb.handleParsedMidiEvent({ type: "noteoff", midi }, "dev:1", "Casio");
    const prevCapacitor = sb.window.Capacitor;
    try {
      sb.window.Capacitor = {
        isNativePlatform: () => true, getPlatform: () => "android",
        Plugins: { MidiInput: { start: async () => ({ devices: [device] }), sendMessage: async (m) => { sent.push(m); }, getDevices: async () => ({ devices: [device] }) } }
      };
      sb.document.visibilityState = "visible";
      engine.playStep = () => { tones++; };
      Object.assign(midiState, { transport: "native", status: "connected", devices: [device], inBackground: false, localControlApplied: true });
      midiState.prefs = { ...getLex("DEFAULT_MIDI_PREFS"), enabled: true };
      appState.currentView = "home";

      strike(60);
      assert.equal(tones, 1, "Im Vordergrund klingt die Taste");

      // App verlassen (Android: appStateChange, die Seite selbst gilt evtl. noch als sichtbar)
      sb.onMidiAppBackground();
      assert.deepEqual(localControlValues(), [127], "Eigenklang des Keyboards wieder an");
      strike(62);
      sb.handleParsedMidiEvent({ type: "cc", cc: 64, value: 127 }, "dev:1", "Casio");
      assert.equal(tones, 1, "Im Hintergrund kein App-Ton");
      assert.deepEqual([...sb.getMidiHeldNotesArray()], []);
      assert.equal(midiState.sustainDown, false);

      // Ein im Hintergrund neu erkanntes Gerät darf nicht stummgeschaltet werden
      sb.updateNativeDeviceList([device, { ...device, id: "dev:2" }]);
      assert.deepEqual(localControlValues(), [], "Kein Local Control Off im Hintergrund");
      release(62);

      sb.onMidiAppForeground();
      assert.deepEqual(localControlValues(), [0], "Nach der Rückkehr Eigenklang wieder aus");
      strike(64);
      assert.equal(tones, 2, "Nach der Rückkehr klingt die Taste wieder");
      release(64);

      // Verdeckter Browser-Tab, auch wenn die Seite schon verdeckt geladen wurde
      sb.document.visibilityState = "hidden";
      strike(65);
      assert.equal(tones, 2, "Verdeckter Tab bleibt still");
      sb.document.visibilityState = "visible";
      strike(65);
      assert.equal(tones, 3);
    } finally {
      sb.window.Capacitor = prevCapacitor;
      sb.document.visibilityState = prevVisibility;
      engine.playStep = prevPlayStep;
      appState.currentView = prevView;
    }
  });

  t.test("parseMidiMessageBytes: alle 16 Kanäle, Pedal/CC, übrige Statusbytes, abgeschnittene Frames & Uint8Array", { tier: "fast" }, () => {
    // Kanal-Maskierung über alle 16 Kanäle (0..15) für Note-On, Note-Off und CC
    for (let ch = 0; ch < 16; ch++) {
      const ev = sb.parseMidiMessageBytes([0x90 | ch, 60, 100, 0x80 | ch, 60, 64, 0xB0 | ch, 64, ch < 8 ? 0 : 127]);
      assert.equal(ev.length, 3);
      assert.deepEqual({ ...ev[0] }, { type: "noteon", midi: 60, velocity: 100, channel: ch });
      assert.deepEqual({ ...ev[1] }, { type: "noteoff", midi: 60, velocity: 64, channel: ch });
      assert.deepEqual({ ...ev[2] }, { type: "cc", cc: 64, value: ch < 8 ? 0 : 127, channel: ch });
    }

    // Uint8Array-Eingabe identisch zu Array, inkl. Pedal loslassen (CC 64 = 0) & Mod-Wheel (CC 1)
    const u8 = new Uint8Array([0xB2, 64, 0, 1, 88]);
    const ccEv = sb.parseMidiMessageBytes(u8);
    assert.equal(ccEv.length, 2);
    assert.deepEqual({ ...ccEv[0] }, { type: "cc", cc: 64, value: 0, channel: 2 });
    assert.deepEqual({ ...ccEv[1] }, { type: "cc", cc: 1, value: 88, channel: 2 });

    // Ignorierte Kanal-Nachrichten (Poly-Aftertouch 0xA0, Channel-Pressure 0xD0, Pitch-Bend 0xE0)
    // verschlucken keine nachfolgenden Events
    const mixed = sb.parseMidiMessageBytes([
      0xA1, 60, 50,
      0xD1, 40,
      0xE1, 0x00, 0x40,
      0x91, 67, 110
    ]);
    assert.equal(mixed.length, 1);
    assert.deepEqual({ ...mixed[0] }, { type: "noteon", midi: 67, velocity: 110, channel: 1 });

    // System Common (0xF1 MTC, 0xF3 Song Select, 0xF6 Tune Request) löschen Running Status
    const afterCommon = sb.parseMidiMessageBytes([0x90, 60, 90, 0xF6, 64, 80, 0xF1, 12, 0xF3, 5, 0x90, 67, 85]);
    assert.equal(afterCommon.length, 2);
    assert.equal(afterCommon[0].midi, 60);
    assert.equal(afterCommon[1].midi, 67);

    // Kurze, unvollständige, leere oder ungültige Frames liefern sauber [] ohne Fehler
    for (const bad of [null, undefined, [], [0x90], [0x90, 60], [0x80, 60], [0xB0, 64], [60, 100], [0xF0, 0x7E, 0x01]]) {
      assert.deepEqual([...sb.parseMidiMessageBytes(bad)], [], `Erwartete leeres Ergebnis für ${JSON.stringify(bad)}`);
    }
  });

  t.test("evaluateMidiNotationMatch & evaluateMidiChordMatch: Enharmonik, Oktav-Bindung, Verdopplung & Umkehrungen", { tier: "fast" }, () => {
    // Notation: ungültige Eingaben & fehlende/implizite Felder
    assert.equal(sb.evaluateMidiNotationMatch(null, 60).status, "wrong");
    assert.equal(sb.evaluateMidiNotationMatch({ midi: 60 }, -1).status, "wrong");
    assert.equal(sb.evaluateMidiNotationMatch({ midi: 60 }, 128).status, "wrong");
    assert.equal(sb.evaluateMidiNotationMatch({ midi: 60 }, NaN).status, "wrong");

    // Enharmonik (Cis4/Des4 = MIDI 61, pc = 1) & Mehrfach-Oktavabstand
    const enh = sb.evaluateMidiNotationMatch({ midi: 61 }, 37, { exactOctave: true });
    assert.equal(enh.ok, false);
    assert.equal(enh.status, "wrong-octave");
    assert.equal(enh.octaveDiff, -2);
    // Oktav-frei liefert ok: true und trotzdem den Oktavversatz
    const enhFree = sb.evaluateMidiNotationMatch({ midi: 61 }, 85, { exactOctave: false });
    assert.equal(enhFree.ok, true);
    assert.equal(enhFree.octaveDiff, 2);
    // Ziel nur mit pc (ohne midi oder midi: null) akzeptiert jede Oktave auch bei exactOctave: true;
    // Ziel mit pc: null leitet Tonklasse aus midi ab
    assert.equal(sb.evaluateMidiNotationMatch({ pc: 6 }, 42, { exactOctave: true }).ok, true);
    assert.equal(sb.evaluateMidiNotationMatch({ midi: null, pc: 6 }, 78, { exactOctave: true }).ok, true);
    assert.equal(sb.evaluateMidiNotationMatch({ midi: 66, pc: null }, 66, { exactOctave: true }).ok, true);

    // Akkord-Prüfung mit exakten MIDI-Noten (requireExactMidis: true)
    assert.equal(sb.evaluateMidiChordMatch([], [60, 64, 67]).status, "incomplete");
    const exactOk = sb.evaluateMidiChordMatch([60, 64, 67], [67, 60, 64, 60], { requireExactMidis: true });
    assert.equal(exactOk.ok, true);
    assert.equal(exactOk.matchedCount, 3);
    // Alle Tonklassen richtig, aber eine Oktave tiefer → wrong-octave
    const exactOct = sb.evaluateMidiChordMatch([60, 64, 67], [48, 52, 55], { requireExactMidis: true });
    assert.equal(exactOct.ok, false);
    assert.equal(exactOct.status, "wrong-octave");
    // Zusätzlicher fremder Ton neben allen Zieltönen → wrong-notes mit extraMidis
    const exactExtra = sb.evaluateMidiChordMatch([60, 64, 67], [60, 64, 66, 67], { requireExactMidis: true });
    assert.equal(exactExtra.ok, false);
    assert.equal(exactExtra.status, "wrong-notes");
    assert.deepEqual([...exactExtra.extraMidis], [66]);
    // Fehlender Ton → incomplete mit missingMidis
    const exactMissing = sb.evaluateMidiChordMatch([60, 64, 67], [60, 67], { requireExactMidis: true });
    assert.equal(exactMissing.status, "incomplete");
    assert.deepEqual([...exactMissing.missingMidis], [64]);

    // Akkord-Prüfung oktavfrei (requireExactMidis: false): weites Voicing + Verdopplung + 3. Umkehrung (Septime im Bass)
    const c7Target = [58, 60, 64, 67]; // C7 mit Bb im Bass (pc 10)
    const c7Wide = sb.evaluateMidiChordMatch(c7Target, [46, 60, 64, 67, 72], { requireExactMidis: false, requireBassPc: 10 });
    assert.equal(c7Wide.ok, true);
    const c7WrongBass = sb.evaluateMidiChordMatch(c7Target, [48, 58, 64, 67], { requireExactMidis: false, requireBassPc: 10 });
    assert.equal(c7WrongBass.status, "wrong-bass");
    assert.equal(c7WrongBass.playedBassPc, 0);
    assert.equal(c7WrongBass.expectedBassPc, 10);
  });

  t.test("Spielübungs-Auswertung: Abwärts-Intervalle, leere/abgebrochene Läufe & Richtungsfehler", { tier: "fast" }, () => {
    // Intervalle abwärts (G4 → C4 = -7 Halbtöne) & Fehlerpfade
    const downInt = { rootMidi: 67, targetMidi: 60 };
    const downHit = sb.evaluateMidiIntervalAttempt(downInt, 60);
    assert.equal(downHit.ok, true);
    assert.equal(downHit.playedSemis, -7);
    // Falsche Richtung (aufwärts Quinte D5 statt abwärts C4) → wrong mit +7
    const wrongDir = sb.evaluateMidiIntervalAttempt(downInt, 74);
    assert.equal(wrongDir.ok, false);
    assert.equal(wrongDir.status, "wrong");
    assert.equal(wrongDir.playedSemis, 7);
    // Oktave zu tief (C3 = 48) → wrong-octave mit octaveDiff -1
    const downOct = sb.evaluateMidiIntervalAttempt(downInt, 48);
    assert.equal(downOct.status, "wrong-octave");
    assert.equal(downOct.octaveDiff, -1);
    // Ungültige Eingaben
    assert.equal(sb.evaluateMidiIntervalAttempt(null, 60).status, "wrong");
    assert.equal(sb.evaluateMidiIntervalAttempt(downInt, -5).status, "wrong");
    assert.equal(sb.evaluateMidiIntervalAttempt(downInt, 140).status, "wrong");

    // evaluateMidiChordAttempt mit leerer Aufgabe
    assert.equal(sb.evaluateMidiChordAttempt(null, [60, 64, 67]).status, "incomplete");
    assert.equal(sb.evaluateMidiChordAttempt({ targetMidis: [] }, [60]).status, "incomplete");

    // evaluateMidiScaleStep: Bereichsgrenzen, fehlender Anker & abwärts geführte Intervalle
    const descScale = { rootMidi: 72, rootPc: 0, scaleIntervals: [0, -1, -3, -5, -7, -8, -10, -12] };
    assert.equal(sb.evaluateMidiScaleStep(descScale, -1, 72, null).status, "wrong");
    assert.equal(sb.evaluateMidiScaleStep(descScale, 8, 60, 72).status, "wrong");
    const wrongRoot = sb.evaluateMidiScaleStep(descScale, 0, 73, null);
    assert.equal(wrongRoot.ok, false);
    assert.equal(wrongRoot.nextAnchorMidi, null);
    const d0 = sb.evaluateMidiScaleStep(descScale, 0, 60, null);
    assert.equal(d0.ok, true);
    assert.equal(d0.nextAnchorMidi, 60);
    const d1 = sb.evaluateMidiScaleStep(descScale, 1, 59, d0.nextAnchorMidi);
    assert.equal(d1.ok, true);
    assert.equal(d1.expectedMidi, 59);
    // Fehlender anchorMidi auf step > 0 fällt auf task.rootMidi zurück
    const fallbackAnchor = sb.evaluateMidiScaleStep(descScale, 1, 71, null);
    assert.equal(fallbackAnchor.ok, true);
    assert.equal(fallbackAnchor.nextAnchorMidi, 72);

    // evaluateMidiScaleExamRun: vorzeitiger Abbruch (3 von 8 Tönen), leerer Lauf, Extra-Töne & abwärts
    const cMajor = { rootMidi: 60, rootPc: 0, scaleIntervals: [0, 2, 4, 5, 7, 9, 11, 12] };
    const aborted = sb.evaluateMidiScaleExamRun(cMajor, [60, 62, 64]);
    assert.equal(aborted.status, "partial");
    assert.equal(aborted.correctCount, 3);
    assert.equal(aborted.score, 0.38);
    assert.equal(aborted.wrongSteps.length, 5);
    assert.equal(aborted.steps[3].playedMidi, null);

    const emptyRun = sb.evaluateMidiScaleExamRun(cMajor, []);
    assert.equal(emptyRun.status, "wrong");
    assert.equal(emptyRun.correctCount, 0);
    assert.equal(emptyRun.score, 0);

    // Zusätzliche Töne nach Abschluss der Leiter werden ignoriert
    const withExtras = sb.evaluateMidiScaleExamRun(cMajor, [60, 62, 64, 65, 67, 69, 71, 72, 74, 76]);
    assert.equal(withExtras.status, "correct");
    assert.equal(withExtras.score, 1);

    // Abwärts-Tonleiter im Exam-Run
    const descRun = sb.evaluateMidiScaleExamRun(descScale, [72, 71, 69, 67, 65, 64, 62, 60]);
    assert.equal(descRun.status, "correct");
    assert.equal(descRun.score, 1);
    assert.equal(sb.evaluateMidiScaleExamRun(null, [60]).total, 0);
  });

  t.test("resolveMidiDeviceSelection (Output-only) & detectMidiTransport (native / web / none)", { tier: "fast" }, () => {
    // Output-only-Geräte dürfen nie als aktiver MIDI-Eingang gewählt werden
    const devs = [
      { id: "out-only", name: "Synth", hasInput: false, hasOutput: true },
      { id: "in-2", name: "Synth", hasInput: true, hasOutput: false }
    ];
    assert.equal(sb.resolveMidiDeviceSelection("out-only", "Synth", devs), "in-2");
    assert.equal(sb.resolveMidiDeviceSelection("out-only", "", devs), "all");
    assert.equal(sb.resolveMidiDeviceSelection("", "Synth", devs), "all");
    assert.equal(sb.resolveMidiDeviceSelection("in-2", "Synth", null), "all");

    const prevCap = sb.window.Capacitor;
    const prevReq = sb.navigator.requestMIDIAccess;
    try {
      // 1) Nativ hat Vorrang vor Web MIDI
      sb.window.Capacitor = { isNativePlatform: () => true, Plugins: { MidiInput: { start: () => {} } } };
      sb.navigator.requestMIDIAccess = () => Promise.resolve({});
      assert.equal(sb.detectMidiTransport(), "native");

      // 2) Nativ ohne start()-Methode fällt sauber auf Web MIDI zurück
      sb.window.Capacitor = { isNativePlatform: () => true, Plugins: { MidiInput: {} } };
      assert.equal(sb.detectMidiTransport(), "web");

      // 3) Weder nativ noch Web MIDI → "none"
      sb.window.Capacitor = undefined;
      sb.navigator.requestMIDIAccess = undefined;
      assert.equal(sb.detectMidiTransport(), "none");
    } finally {
      sb.window.Capacitor = prevCap;
      sb.navigator.requestMIDIAccess = prevReq;
    }
  });

  t.test("Fuzzing: beliebige MIDI-Byteströme & pathologische Auswertungs-Eingaben werfen nie und liefern gültige Werte", { tier: "fast" }, (ctx) => {
    const runs = ctx.iterations({ fast: 80, standard: 400, deep: 2000 });
    const validTypes = new Set(["noteon", "noteoff", "cc"]);

    // 1) Bytestrom-Fuzzing für parseMidiMessageBytes (Arrays & Uint8Array, inkl. SysEx, Realtime, Running Status, abgeschnittene Frames)
    for (let i = 0; i < runs; i++) {
      const len = ctx.rng.int(0, 48);
      const raw = new Array(len);
      for (let j = 0; j < len; j++) {
        const r = ctx.rng();
        if (r < 0.25) raw[j] = ctx.rng.pick([0x80, 0x90, 0xA0, 0xB0, 0xC0, 0xD0, 0xE0]) | ctx.rng.int(0, 15);
        else if (r < 0.35) raw[j] = ctx.rng.pick([0xF0, 0xF1, 0xF2, 0xF3, 0xF6, 0xF7, 0xF8, 0xFA, 0xFB, 0xFC, 0xFE, 0xFF]);
        else if (r < 0.92) raw[j] = ctx.rng.int(0, 127);
        else raw[j] = ctx.rng.int(0, 255);
      }
      const input = i % 2 === 0 ? new Uint8Array(raw) : raw;
      const events = [...sb.parseMidiMessageBytes(input)];
      for (let eIdx = 0; eIdx < events.length; eIdx++) {
        const ev = events[eIdx];
        const label = `MIDI #${i}[${eIdx}]`;
        assert.ok(validTypes.has(ev.type), `${label}: unbekannter Typ ${ev.type}`);
        assert.ok(Number.isInteger(ev.channel) && ev.channel >= 0 && ev.channel <= 15, `${label}: channel=${ev.channel}`);
        if (ev.type === "cc") {
          assert.ok(Number.isInteger(ev.cc) && ev.cc >= 0 && ev.cc <= 127, `${label}: cc=${ev.cc}`);
          assert.ok(Number.isInteger(ev.value) && ev.value >= 0 && ev.value <= 127, `${label}: value=${ev.value}`);
        } else {
          assert.ok(Number.isInteger(ev.midi) && ev.midi >= 0 && ev.midi <= 127, `${label}: midi=${ev.midi}`);
          assert.ok(Number.isInteger(ev.velocity) && ev.velocity >= 0 && ev.velocity <= 127, `${label}: velocity=${ev.velocity}`);
        }
      }
    }

    // 2) Evaluator-Fuzzing mit zufälligen & pathologischen Werten (nie Exception, kein NaN)
    const randMidi = () => ctx.rng.pick([-50, -1, 0, 21, 60, 64, 67, 72, 127, 128, 999, NaN, Infinity, null, undefined, ctx.rng.int(0, 127)]);
    const randMidiArr = (max) => Array.from({ length: ctx.rng.int(0, max) }, randMidi);
    const evalRuns = ctx.iterations({ fast: 40, standard: 200, deep: 1000 });

    for (let i = 0; i < evalRuns; i++) {
      const targetNote = ctx.rng() < 0.15 ? null : { midi: randMidi(), pc: ctx.rng() < 0.5 ? ctx.rng.int(0, 11) : null };
      const r1 = sb.evaluateMidiNotationMatch(targetNote, randMidi(), { exactOctave: ctx.rng() < 0.5 });
      assert.strictEqual(typeof r1.status, "string");
      assert.deepStrictEqual(scanValue(r1, { label: `notation #${i}` }), []);

      const targetMidis = randMidiArr(6);
      const playedMidis = randMidiArr(8);
      const r2 = sb.evaluateMidiChordMatch(targetMidis, playedMidis, {
        requireExactMidis: ctx.rng() < 0.5,
        requireBassPc: ctx.rng() < 0.5 ? ctx.rng.int(0, 11) : null
      });
      assert.strictEqual(typeof r2.status, "string");
      assert.deepStrictEqual(scanValue(r2, { label: `chord #${i}` }), []);

      const r3 = sb.evaluateMidiIntervalAttempt(ctx.rng() < 0.15 ? null : { rootMidi: randMidi(), targetMidi: randMidi() }, randMidi());
      assert.strictEqual(typeof r3.status, "string");
      assert.deepStrictEqual(scanValue(r3, { label: `interval #${i}` }), []);

      const scaleLen = ctx.rng.int(0, 9);
      const scaleIntervals = Array.from({ length: scaleLen }, (_, k) => k * ctx.rng.pick([-2, -1, 1, 2]));
      const scaleTask = ctx.rng() < 0.15 ? null : { rootMidi: ctx.rng.int(36, 84), rootPc: ctx.rng.int(0, 11), scaleIntervals };
      const r4 = sb.evaluateMidiScaleStep(scaleTask, ctx.rng.int(-2, scaleLen + 2), randMidi(), ctx.rng() < 0.5 ? null : randMidi());
      assert.strictEqual(typeof r4.status, "string");
      assert.deepStrictEqual(scanValue(r4, { label: `scaleStep #${i}` }), []);

      const r5 = sb.evaluateMidiScaleExamRun(scaleTask, randMidiArr(12));
      assert.strictEqual(typeof r5.status, "string");
      assert.ok(Number.isFinite(r5.score) && r5.score >= 0 && r5.score <= 1, `scaleExam #${i}: score=${r5.score}`);
      assert.deepStrictEqual(scanValue(r5, { label: `scaleExam #${i}` }), []);
    }
  });
};
