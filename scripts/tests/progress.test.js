/** Bestandstests für progress (aus scripts/run-tests.js überführt). */
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex, fs, path, vm, ROOT, createStubElement, loadAppSandbox } = t;
  const appState = getLex("state");
  let _tier = "standard";
  const runTest = (name, fn) => t.test(name, { tier: _tier, isolate: false, realTime: true }, fn);
  // mit eingeschalteter Übungsstatistik
  const runStatsTest = (name, fn) => t.test(name, { tier: _tier, isolate: false, realTime: true, practiceStats: true }, fn);
  const runAsyncTest = (name, fn) => t.test(name, { tier: _tier, isolate: false, realTime: true }, fn);

  _tier = "standard";
  t.suite("progress");
  runStatsTest("Übungstage: Ringpuffer, Sortierung & Aufgaben pro Tag", () => {
    const DAY = 86400000;
    const base = Date.UTC(2024, 0, 1, 12);
    const stats = sb.createDefaultAchievementsData().stats;
    for (let i = 0; i < 400; i++) sb.addPracticeDay(stats, base + i * DAY);
    assert.equal(stats.practiceDays.length, 400);
    const oldest = stats.practiceDays[0];
    assert.equal(sb.addPracticeDay(stats, base + 500 * DAY), true, "neuer Tag kommt auch bei vollem Speicher dazu");
    assert.equal(stats.practiceDays.length, 400);
    assert.equal(stats.practiceDays.includes(oldest), false, "der älteste Tag fällt heraus");
    assert.equal(sb.addPracticeDay(stats, base - 10 * DAY), false, "ein Tag vor dem Speicherbeginn bleibt draußen");
    assert.deepEqual([...stats.practiceDays], [...stats.practiceDays].sort());

    const clean = sb.sanitizeAchievementsData({ stats: {
      practiceDays: ["2025-02-01", "2025-01-01", "kaputt", "2025-01-01"],
      practiceDayCounts: { "2025-01-01": 3.4, "x": 2, "2025-01-02": 0 }
    } }).stats;
    assert.deepEqual([...clean.practiceDays], ["2025-01-01", "2025-02-01"]);
    assert.deepEqual({ ...clean.practiceDayCounts }, { "2025-01-01": 3 });

    // Tageszähler: nur die jüngsten 120 Tage
    const s2 = sb.createDefaultAchievementsData().stats;
    for (let i = 0; i < 130; i++) sb.addPracticeDayCount(s2, 2, base + i * DAY);
    sb.addPracticeDayCount(s2, 1, base + 129 * DAY);
    assert.equal(Object.keys(s2.practiceDayCounts).length, 120);
    assert.equal(s2.practiceDayCounts[sb.getLocalDateKey(base + 129 * DAY)], 3);
    assert.equal(s2.practiceDayCounts[sb.getLocalDateKey(base)], undefined);
    assert.equal(sb.addPracticeDayCount(s2, 0), false);

    // Gelöste Übungsaufgaben und beantwortete Prüfungsfragen zählen für heute
    const profileBackup = appState.profile;
    appState.profile = sb.createDefaultProfile();
    sb.recordAchievementEvent({ type: "exercise-solved", mode: "solfege" });
    sb.recordAchievementEvent({ type: "exam-completed", categoryKey: "interval", percent: 50, questionCount: 10 });
    assert.equal(appState.profile.achievements.stats.practiceDayCounts[sb.getLocalDateKey()], 11);
    appState.profile = profileBackup;
  });

  runStatsTest("Übe-Überblick: aktive Übezeit mit Pausen-Deckel, strenge Kalender-Stufen & Zeit-Meilensteine", () => {
    const profileBackup = appState.profile;
    const viewBackup = appState.currentView;
    try {
      const noon = new Date();
      noon.setHours(12, 0, 0, 0);
      const base = noon.getTime();
      const key = sb.getLocalDateKey(base);
      // Ausgangslage: etwaige offene Übe-Phase aus vorigen Tests schließen, dann frisches Profil setzen
      appState.currentView = "home";
      sb.endPracticeTimePhase(base - 1000);
      appState.profile = sb.createDefaultProfile();

      appState.currentView = "exercise";
      sb.notePracticeTimeActivity(base);                     // Phase beginnt
      sb.notePracticeTimeActivity(base + 20000);             // +20 s
      sb.notePracticeTimeActivity(base + 20000 + 10 * 60000); // 10 Min. Pause → nur 45 s
      sb.endPracticeTimePhase(base + 20000 + 10 * 60000 + 5000); // +5 s bis zum Verlassen
      const stats = appState.profile.achievements.stats;
      assert.equal(stats.practiceDaySeconds[key], 70, "Pausen zählen höchstens 45 s");

      // Außerhalb der Übe-Ansichten zählt nichts
      appState.currentView = "metronome";
      sb.notePracticeTimeActivity(base + 15 * 60000);
      sb.notePracticeTimeActivity(base + 15 * 60000 + 30000);
      assert.equal(stats.practiceDaySeconds[key], 70);

      // Kalender-Stufen: Zeit (mittel ab 10, voll ab 20 Min.), ältere Tage nur mit Aufgabenzahl streng
      assert.equal(sb.getPracticeDayLevel(9 * 60, 500), 1, "viele schnelle Aufgaben machen den Tag nicht voll");
      assert.equal(sb.getPracticeDayLevel(10 * 60, 0), 2);
      assert.equal(sb.getPracticeDayLevel(20 * 60, 0), 3);
      assert.equal(sb.getPracticeDayLevel(0, 59), 1);
      assert.equal(sb.getPracticeDayLevel(0, 60), 2);
      assert.equal(sb.getPracticeDayLevel(0, 120), 3);

      // Zeit-Meilensteine hängen am längsten Tag
      sb.recordAchievementEvent({ type: "practice-time", seconds: 15 * 60, ts: base });
      const unlocked = appState.profile.achievements.unlocked;
      assert.ok(unlocked["day-time-15"], "15 Minuten an einem Tag");
      assert.ok(!unlocked["day-time-30"]);
      assert.equal(stats.bestPracticeDaySeconds, 15 * 60 + 70);
      // Die gemessenen Minuten erscheinen nirgends als Zahl (nur Balken)
      const timeItems = getLex("ACHIEVEMENTS_CATALOG").filter(item => item.id.startsWith("day-time-"));
      assert.equal(timeItems.length, 4);
      assert.ok(timeItems.every(item => item.hideProgressValue === true), "Zeit-Meilensteine ohne Zahl im Fortschritt");

      // Sanitizer: Tageswerte gerundet & begrenzt, Bestwert bleibt auch ohne Tageseintrag erhalten
      const clean = sb.sanitizeAchievementsData({ stats: {
        practiceDaySeconds: { "2025-01-01": 90.6, "x": 5, "2025-01-02": 0, "2025-01-03": 999999 },
        bestPracticeDaySeconds: 4000
      } }).stats;
      assert.deepEqual({ ...clean.practiceDaySeconds }, { "2025-01-01": 91, "2025-01-03": 86400 });
      assert.equal(clean.bestPracticeDaySeconds, 86400);
      assert.equal(sb.sanitizeAchievementsData({ stats: { bestPracticeDaySeconds: 4000 } }).stats.bestPracticeDaySeconds, 4000);
    } finally {
      appState.profile = profileBackup;
      appState.currentView = viewBackup;
    }
  });

  runTest("Stand pro Stufe: Schlüssel passend zu den Stufen-Knöpfen, zählen & sichern", () => {
    appState.exam = null;
    const profileBackup = appState.profile;
    const settingsBackup = { ...appState.settings };
    appState.profile = sb.createDefaultProfile();
    const keyRe = getLex("LEVEL_STATS_KEY_RE");

    // Für jede Art Stufen-Knopf: gleicher Schlüssel aus dem Knopf und aus den Einstellungen nach dem Klick
    const cases = [
      [{ launchCadence: "1", cadencePos: "last", cadenceTonality: "major" }, s => { s.setMode("cadence"); s.setDifficulty(1); s.setCadencePos("last"); }],
      [{ launchCadence: "2", cadencePos: "random", cadenceTonality: "minor" }, s => { s.setMode("cadence-minor"); s.setDifficulty(2); s.setCadencePos("random"); }],
      [{ launchInt: "interval-drone", intLvl: "6" }, s => { s.setMode("interval-drone"); s.setIntervalDifficulty(6); }],
      [{ launchChord: "chord-arp-down", chordLvl: "3" }, s => { s.setMode("chord-arp-down"); s.setChordDifficulty(3); }],
      [{ launchChord: "chord-inversions", chordLvl: "2" }, s => { s.setMode("chord-inversions"); s.setChordInversionDifficulty(2); }],
      [{ launchChord: "midi-chord", chordLvl: "4" }, s => { s.setMode("midi-chord"); s.setMidiPlayLevel("midi-chord", 4); }],
      [{ launchMelody: "sol-do", melodyKey: "random", melodyOctave: "multi", melodyStyle: "steady" }, s => { s.setMode("melody"); s.setMelodyConfig("sol-do", "random", "multi", "steady"); }],
      [{ launchSolfege: "12" }, s => { s.setMode("solfege"); s.setSolfegeDifficulty(12); }],
      [{ launchSingInt: "4" }, s => { s.setMode("sing-interval"); s.setSingMatchLevel("sing-interval", "4"); }],
      [{ launchSingDegree: "5" }, s => { s.setMode("sing-degree"); s.setSingMatchLevel("sing-degree", 5); }],
      [{ launchRhythm: "rhythm-tap", rhythmRead: "1", rhythmLvl: "3" }, s => s.setRhythmLevel("rhythm-tap", 3, true)],
      [{ launchRhythm: "rhythm-dictation", rhythmLvl: "2" }, s => s.setRhythmLevel("rhythm-dictation", 2, false)],
      [{ launchProd: "prod-soundstage", prodLvl: "4" }, s => s.setProdLevel("prod-soundstage", 4)],
      [{ launchModes: "modes-cadence", modesLvl: "2" }, s => s.setModesLevel("modes-cadence", 2)],
      [{ launchModes: "midi-scale", modesLvl: "3" }, s => { s.setMode("midi-scale"); s.setMidiPlayLevel("midi-scale", 3); }],
      [{ launchNotation: "notation-grand", notationLvl: "5" }, s => { s.setNotationKeyMode("none"); s.setNotationLevel("notation-grand", 5); }],
      // Notenlesen mit Generalvorzeichen: je Tonart-Gruppe, Einzeltonart zählt zu ihrer Gruppe
      [{ launchNotation: "notation-treble", notationLvl: "2", notationKeygroup: "easy" }, s => { s.setNotationKeyMode("D"); s.setNotationLevel("notation-treble", 2); }],
      [{ launchNotation: "notation-chords", notationLvl: "3", notationKeygroup: "hard" }, s => { s.setNotationKeyMode("hard"); s.setNotationLevel("notation-chords", 3); }],
      [{ launchNotationKey: "key_all", notationMode: "notation-bass", notationLvl: "3", notationKeymodeLaunch: "all" }, s => s.setNotationLevel("notation-bass", 3, "all")],
      // Symbole kennen keine Tonart
      [{ launchNotation: "notation-symbols", notationLvl: "4" }, s => { s.setNotationKeyMode("medium"); s.setNotationLevel("notation-symbols", 4); }]
    ];
    for (const [dataset, apply] of cases) {
      apply(appState);
      const expected = sb.getExerciseProgressNodeKey({ dataset });
      assert.ok(expected && keyRe.test(expected), `Knopf-Schlüssel ungültig: ${JSON.stringify(dataset)}`);
      assert.equal(sb.getPracticeNodeKeyFromSettings(appState.settings), expected, JSON.stringify(dataset));
    }

    // Zählen: gelöst gesamt, jüngste 20 Aufgaben, davon auf Anhieb
    appState.setMode("interval-melodic");
    appState.setIntervalDifficulty(3);
    for (let i = 0; i < 25; i++) sb.recordPracticeNodeResult(i !== 3); // der Fehler bei Aufgabe 4 rutscht aus dem Fenster
    let st = sb.getPracticeNodeStats("interval-melodic:3");
    assert.equal(st.solved, 25);
    assert.equal(st.recentTotal, 20);
    assert.equal(st.recentFirstTry, 20);
    sb.recordPracticeNodeResult(false);
    assert.equal(sb.getPracticeNodeStats("interval-melodic:3").recentFirstTry, 19);
    // Prüfungen und Übungen ohne eigenen Stufen-Knopf zählen nicht
    appState.exam = { active: true };
    sb.recordPracticeNodeResult(true);
    appState.exam = null;
    assert.equal(sb.getPracticeNodeStats("interval-melodic:3").solved, 26);
    appState.settings.mode = "interval-custom";
    sb.recordPracticeNodeResult(true);
    assert.equal(Object.keys(appState.profile.levelStats).length, 1);

    // Obergrenze: die zuletzt geübten Stufen bleiben
    const limit = getLex("LEVEL_STATS_MAX_ENTRIES");
    for (let i = 1; i <= limit + 10; i++) sb.recordPracticeNodeResult(true, `solfege:${i}`);
    const kept = appState.profile.levelStats;
    assert.equal(Object.keys(kept).length, limit);
    assert.equal(kept["interval-melodic:3"], undefined);
    assert.equal(kept["solfege:10"], undefined);
    assert.ok(kept["solfege:11"] && kept[`solfege:${limit + 10}`]);

    // Laden: kaputte Einträge raus, nur so viele Ergebnis-Bits wie gelöste Aufgaben
    const today = sb.getLevelStatsDay();
    const loaded = sb.sanitizeLevelStats({
      "interval-melodic:3": [3, 0xFFFFF, today],
      "BAD KEY": [1, 1, today],
      "solfege:2": [0, 0, today],
      "solfege:3": [2, -1, today]
    });
    assert.deepEqual(Object.keys(loaded), ["interval-melodic:3"]);
    assert.equal(loaded["interval-melodic:3"][1], 7);

    // Sicherung: wandert mit; alte Sicherungen ohne Feld behalten den aktuellen Stand
    appState.profile.levelStats = { "interval-melodic:3": [5, 31, today] };
    const json = sb.exportUserProfileJSON();
    appState.profile = sb.createDefaultProfile();
    sb.importUserProfileJSON(json);
    assert.equal(sb.getPracticeNodeStats("interval-melodic:3").solved, 5);
    const oldBackup = JSON.parse(json);
    delete oldBackup.profile.levelStats;
    appState.profile.levelStats = { "solfege:1": [2, 3, today] };
    sb.importUserProfileJSON(JSON.stringify(oldBackup));
    assert.equal(sb.getPracticeNodeStats("solfege:1").solved, 2, "Import ohne Stand pro Stufe löscht den aktuellen");

    appState.profile = profileBackup;
    Object.assign(appState.settings, settingsBackup);
  });

  // =====================================================
  runTest("Stufen-Marker: geübt, sicher ab 17/20 an 2 Tagen, Rückschritt erst unter 15/20", () => {
    appState.exam = null;
    const profileBackup = appState.profile;
    const dayBackup = sb.getLevelStatsDay;
    let day = 20000;
    sb.getLevelStatsDay = () => day;
    const solve = (key, n, firstTry = true) => { for (let i = 0; i < n; i++) sb.recordPracticeNodeResult(firstTry, key); };
    try {
      appState.profile = sb.createDefaultProfile();
      const key = "interval-melodic:2";
      assert.equal(sb.getPracticeNodeStatus(key), null, "nie gelöst");
      solve(key, 1, false);
      assert.equal(sb.getPracticeNodeStatus(key), "started");
      // 20 gelöst, letzte 20: 19 auf Anhieb – aber alles an einem Tag → noch nicht sicher
      solve(key, 19);
      assert.equal(sb.getPracticeNodeStats(key).days, 1);
      assert.equal(sb.getPracticeNodeStatus(key), "started", "2-Tage-Regel");
      // Ring: bis auf den zweiten Übungstag alles erfüllt → knapp vor voll, Text nennt den fehlenden Tag
      const ring = sb.getNodeMasteryProgress(sb.getPracticeNodeStats(key));
      assert.equal(ring.remaining, 0);
      assert.equal(ring.pct, 90);
      // Fünf gelöste, alle auf Anhieb: noch mind. 15 (20 gelöst nötig), Ring zu 25 %
      const early = sb.getNodeMasteryProgress({ solved: 5, recentFirstTry: 5, days: 1 });
      assert.equal(early.remaining, 15);
      assert.equal(early.pct, 25);
      // Volles Fenster mit nur 12 auf Anhieb: noch mind. 5 richtige
      assert.equal(sb.getNodeMasteryProgress({ solved: 30, recentFirstTry: 12, days: 3 }).remaining, 5);
      // Am nächsten Tag reicht eine weitere gelöste Aufgabe
      day += 1;
      solve(key, 1);
      assert.equal(sb.getPracticeNodeStats(key).days, 2);
      assert.equal(sb.getPracticeNodeStatus(key), "mastered");
      // Ein schlechter Tag (4 Fehlversuche → 16/20) nimmt das Häkchen nicht weg …
      solve(key, 4, false);
      assert.equal(sb.getPracticeNodeStatus(key), "mastered");
      // … erst unter 15/20 (6 Fehlversuche unter den letzten 20)
      solve(key, 2, false);
      assert.equal(sb.getPracticeNodeStats(key).recentFirstTry, 14);
      assert.equal(sb.getPracticeNodeStatus(key), "started");
      // Wieder erreichen braucht erneut 17/20: die 6 Fehlversuche müssen erst aus dem Fenster
      solve(key, 16);
      assert.equal(sb.getPracticeNodeStats(key).recentFirstTry, 16);
      assert.equal(sb.getPracticeNodeStatus(key), "started", "16/20 genügt nach Rückschritt nicht");
      solve(key, 1);
      assert.equal(sb.getPracticeNodeStatus(key), "mastered");

      // Erreichen: 16/20 reicht nicht, 17/20 schon (an 2 Tagen)
      const other = "chord-arp-up:1";
      solve(other, 4, false);
      day += 1;
      solve(other, 16);
      assert.equal(sb.getPracticeNodeStats(other).recentFirstTry, 16);
      assert.equal(sb.getPracticeNodeStatus(other), "started");
      solve(other, 1);
      assert.equal(sb.getPracticeNodeStatus(other), "mastered");

      // Format: alte 3er-Einträge laden als 1 Übungstag & nicht sicher, Merker & Tage bleiben beim Sichern
      const loaded = sb.sanitizeLevelStats({
        "solfege:1": [30, 0xFFFFF, day],
        "solfege:2": [30, 0xFFFFF, day, 4, 1],
        "solfege:3": [2, 3, day, 50, 1],
        "solfege:4": [2, 3, day, 1]
      });
      assert.deepEqual([...loaded["solfege:1"]], [30, 0xFFFFF, day, 1, 0, 0, 0, 0]);
      assert.deepEqual([...loaded["solfege:2"]], [30, 0xFFFFF, day, 4, 1, 0, day + 14, 0], "sicher ohne Plan → 14 Tage nach dem letzten Üben fällig");
      assert.equal(loaded["solfege:3"][3], 2, "nie mehr Übungstage als gelöste Aufgaben");
      assert.equal(loaded["solfege:4"], undefined, "unvollständiger Eintrag");

      assert.equal(sb.isProgressHintsEnabled(), true);
      appState.profile.showProgressHints = false;
      assert.equal(sb.isProgressHintsEnabled(), false);
    } finally {
      sb.getLevelStatsDay = dayBackup;
      appState.profile = profileBackup;
    }
  });

  runTest("Auffrischen: 14 → 35 → 90 → 180 Tage mit 3er-Check, sanftem Rückschritt & Abschluss", () => {
    appState.exam = null;
    const profileBackup = appState.profile;
    const dayBackup = sb.getLevelStatsDay;
    let day = 20000;
    sb.getLevelStatsDay = () => day;
    const solve = (key, n, firstTry = true) => { for (let i = 0; i < n; i++) sb.recordPracticeNodeResult(firstTry, key); };
    try {
      appState.profile = sb.createDefaultProfile();
      const key = "interval-melodic:2";
      solve(key, 20);
      assert.equal(sb.getPracticeNodeStats(key).refreshDueDay, 0, "nicht sicher → kein Plan");
      day += 1;
      solve(key, 1);
      let st = sb.getPracticeNodeStats(key);
      assert.equal(st.mastered, true);
      assert.equal(st.refreshStage, 0);
      assert.equal(st.refreshDueDay, 20001 + 14, "erster Abstand: 14 Tage");
      assert.equal(st.needsRefresh, false);

      // Üben vor dem Fällig-Tag verschiebt nichts und startet keinen Check
      day = 20010;
      solve(key, 3);
      st = sb.getPracticeNodeStats(key);
      assert.equal(st.refreshDueDay, 20015);
      assert.equal(st.refreshCheck, 0);
      // Fällig, aber gerade erst geübt → noch keine Erinnerung; erst nach 14 Tagen Pause
      day = 20015;
      assert.equal(sb.getPracticeNodeStats(key).needsRefresh, false);
      day = 20024;
      assert.equal(sb.getPracticeNodeStats(key).needsRefresh, true);
      assert.equal(sb.getPracticeNodesNeedingRefresh()[0].nodeKey, key);

      // Auffrisch-Check: 3 Aufgaben, der Stand bleibt auch zwischendurch erhalten
      solve(key, 2);
      st = sb.getPracticeNodeStats(key);
      assert.equal(st.refreshCheck, 2);
      assert.equal(st.needsRefresh, true, "angefangener Check bleibt dran");
      solve(key, 1);
      st = sb.getPracticeNodeStats(key);
      assert.equal(st.refreshStage, 1);
      assert.equal(st.refreshDueDay, 20024 + 35, "bestanden → 35 Tage");
      assert.equal(st.refreshCheck, 0);
      assert.equal(st.needsRefresh, false);

      // Einmal weiter auf Stufe 2 (90 Tage)
      day = st.refreshDueDay;
      solve(key, 2);
      solve(key, 1, false); // 2 von 3 auf Anhieb reicht
      st = sb.getPracticeNodeStats(key);
      assert.equal(st.refreshStage, 2);
      assert.equal(st.refreshDueDay, day + 90, "2 von 3 auf Anhieb → 90 Tage");

      // Nicht bestanden (1 von 3 auf Anhieb): sanft eine Stufe zurück (Stufe 1 → 35 Tage), Häkchen bleibt
      day = st.refreshDueDay;
      assert.equal(sb.getPracticeNodeStats(key).needsRefresh, true);
      solve(key, 2, false);
      solve(key, 1);
      st = sb.getPracticeNodeStats(key);
      assert.equal(st.refreshStage, 1, "sanft eine Stufe zurück statt Komplett-Reset");
      assert.equal(st.refreshDueDay, day + 35);
      assert.equal(sb.getPracticeNodeStatus(key), "mastered", "Häkchen bleibt nach einem schwachen Check");

      // Bestandene Checks bis zum dauerhaften Abschluss: 90 → 180 → dauerhaft verfestigt (due === 0)
      const seen = [];
      for (let i = 0; i < 3; i++) {
        day = sb.getPracticeNodeStats(key).refreshDueDay;
        assert.equal(sb.getPracticeNodeStats(key).needsRefresh, true, "am Fällig-Tag dran");
        solve(key, 3);
        st = sb.getPracticeNodeStats(key);
        seen.push(st.refreshDone ? 0 : st.refreshDueDay - day);
      }
      assert.deepEqual(seen, [90, 180, 0]);
      assert.equal(st.refreshDone, true);
      assert.equal(st.refreshStage, 4);
      assert.equal(st.refreshDueDay, 0);
      day += 500;
      assert.equal(sb.getPracticeNodeStats(key).needsRefresh, false, "dauerhaft verfestigt meldet sich nicht mehr");
      // Weiterüben lässt dauerhaft verfestigt stabil
      solve(key, 2);
      assert.equal(sb.getPracticeNodeStats(key).refreshDone, true);

      // Häkchen verloren (Rückschritt) → Plan entfällt
      solve(key, 6, false);
      st = sb.getPracticeNodeStats(key);
      assert.equal(st.mastered, false);
      assert.deepEqual([...appState.profile.levelStats[key].slice(5)], [0, 0, 0]);
      assert.equal(sb.getPracticeNodesNeedingRefresh().length, 0);

      // Laden: kaputte Plan-Werte werden repariert, dauerhaft verfestigt & alte Checks sauber übernommen
      const loaded = sb.sanitizeLevelStats({
        "solfege:1": [30, 0xFFFFF, 20000, 3, 1, 9, -4, 7],
        "solfege:2": [30, 0xFFFFF, 20000, 3, 0, 2, 20050, 1],
        "solfege:3": [30, 0xFFFFF, 20000, 3, 1, 3, 20100, 2],
        "solfege:4": [30, 0xFFFFF, 20000, 3, 1, 0],
        "solfege:5": [30, 0xFFFFF, 20000, 3, 1, 4, 0, 0],
        "solfege:6": [30, 0xFFFFF, 20000, 3, 1, 4, 20150, 4]
      });
      assert.deepEqual([...loaded["solfege:1"]], [30, 0xFFFFF, 20000, 3, 1, 0, 20014, 0]);
      assert.deepEqual([...loaded["solfege:2"]], [30, 0xFFFFF, 20000, 3, 0, 0, 0, 0]);
      assert.deepEqual([...loaded["solfege:3"]], [30, 0xFFFFF, 20000, 3, 1, 3, 20100, 2]);
      assert.equal(loaded["solfege:4"], undefined, "unvollständiger Eintrag");
      assert.deepEqual([...loaded["solfege:5"]], [30, 0xFFFFF, 20000, 3, 1, 4, 0, 0], "dauerhaft verfestigt bleibt");
      assert.deepEqual([...loaded["solfege:6"]], [30, 0xFFFFF, 20000, 3, 1, 3, 20150, 2], "altes Maximum & 5er-Check sauber geklemmt");

      // Schema 2 → 3: vorhandene sichere Stufen werden ab morgen über 3 Wochen verteilt, älteste zuerst
      const today = 21000;
      const migrated = sb.migrateLevelStatsRefreshPlan({
        "a:1": [30, 1, 20500, 3, 1],
        "a:2": [30, 1, 20100, 3, 1],
        "a:3": [30, 1, 20999, 3, 1],
        "a:4": [30, 1, 20100, 3, 0]
      }, today);
      assert.equal(migrated["a:2"][6], today + 1, "am längsten nicht geübt → zuerst");
      assert.equal(migrated["a:1"][6], today + 1 + 7);
      assert.equal(migrated["a:3"][6], today + 1 + 14, "über 3 Wochen verteilt");
      assert.equal(sb.migrateLevelStatsRefreshPlan({ "b:1": [30, 1, today - 1, 3, 1] }, today)["b:1"][6], today + 13,
        "gerade geübt → frühestens 14 Tage danach");
      assert.equal(migrated["a:4"].length, 5, "nicht sicher bleibt unverändert");
      const migratedProfile = sb.sanitizeUserProfile(sb.migrateUserProfileSchema({ schemaVersion: 2, levelStats: { "solfege:5": [30, 1, 20100, 3, 1] } }));
      assert.equal(migratedProfile.schemaVersion, getLex("PROFILE_SCHEMA_VERSION"));
      assert.equal(migratedProfile.levelStats["solfege:5"].length, 8);
      assert.ok(migratedProfile.levelStats["solfege:5"][6] > sb.getLocalCalendarDayIndex(), "fällig frühestens ab morgen");
      assert.equal(sb.migrateUserProfileSchema({ schemaVersion: 2 }).levelStats, undefined);
    } finally {
      sb.getLevelStatsDay = dayBackup;
      appState.profile = profileBackup;
    }
  });

  runTest("Auffrischen: Frontier-Prinzip (Überdeckung höherer Stufen) & „Später“-Verschieben", () => {
    appState.exam = null;
    const profileBackup = appState.profile;
    const dayBackup = sb.getLevelStatsDay;
    let day = 20000;
    sb.getLevelStatsDay = () => day;
    const solve = (key, n, firstTry = true) => { for (let i = 0; i < n; i++) sb.recordPracticeNodeResult(firstTry, key); };
    try {
      appState.profile = sb.createDefaultProfile();
      // Abdeckungs-Regeln über verschiedene Kategorien
      assert.equal(sb.doesPracticeNodeCover("interval-melodic:4", "interval-melodic:1"), true);
      assert.equal(sb.doesPracticeNodeCover("interval-melodic:2", "interval-melodic:1"), false, "Dur 1-4 deckt Prime/Quinte/Oktave noch nicht ab");
      assert.equal(sb.doesPracticeNodeCover("interval-melodic:5", "interval-melodic:9"), true, "Chromatisch deckt Moll-Tonleiter ab");
      assert.equal(sb.doesPracticeNodeCover("interval-melodic:4", "interval-harmonic:1"), false, "andere Spielart bleibt eigenständig");
      assert.equal(sb.doesPracticeNodeCover("solfege:4", "solfege:1"), true);
      assert.equal(sb.doesPracticeNodeCover("solfege:4", "solfege:9"), false, "Dur deckt Moll nicht ab");
      assert.equal(sb.doesPracticeNodeCover("cadence:3:random", "cadence:2:last"), true);
      assert.equal(sb.doesPracticeNodeCover("notation-treble:2:easy", "notation-treble:2:none"), true);
      assert.equal(sb.doesPracticeNodeCover("melody:full:random:multi:rhythmic", "melody:do-fa:fixed:single:rhythmic"), true);
      assert.equal(sb.doesPracticeNodeCover("melody:full:random:multi:rhythmic", "melody:do-fa:fixed:single:dictation"), false);
      assert.equal(sb.doesPracticeNodeCover("chord-arp-up:3", "chord-arp-up:1"), true);

      // Stufe 1 und Stufe 4 sicher → nur die höchste (Stufe 4) wird fällig
      solve("interval-melodic:1", 20);
      solve("interval-melodic:4", 20);
      day += 1;
      solve("interval-melodic:1", 1);
      solve("interval-melodic:4", 1);
      day += 20;
      assert.equal(sb.getPracticeNodeStats("interval-melodic:1").needsRefresh, false, "Stufe 1 durch sichere Stufe 4 überdeckt");
      assert.equal(sb.getPracticeNodeStats("interval-melodic:4").needsRefresh, true, "höchste Stufe bleibt an der Spitze");
      assert.deepEqual(sb.getPracticeNodesNeedingRefresh().map(n => n.nodeKey), ["interval-melodic:4"]);

      // Aktives Üben der nächsthöheren Stufe (5 = Chromatisch) unterdrückt Stufe 4 solange aktiv
      solve("interval-melodic:5", 3);
      assert.equal(sb.getPracticeNodeStats("interval-melodic:4").needsRefresh, false, "aktiv geübte Folgestufe überdeckt Vorgänger");
      day += 15;
      assert.equal(sb.getPracticeNodeStats("interval-melodic:4").needsRefresh, true, "nach 14 Tagen Pause auf Stufe 5 greift Stufe 4 wieder");

      // „Später“-Knopf verschiebt um das aktuelle Intervall ohne Druck
      assert.equal(sb.snoozePracticeNodeRefresh("interval-melodic:4"), true);
      assert.equal(sb.getPracticeNodeStats("interval-melodic:4").needsRefresh, false);
      assert.equal(sb.getPracticeNodeStats("interval-melodic:4").refreshDueDay, day + 14);
    } finally {
      sb.getLevelStatsDay = dayBackup;
      appState.profile = profileBackup;
    }
  });

  runTest("Wiederholungsprüfung: bestanden ab 80 %, 60 → 180 Tage → fertig, Frontier & Mit-Auffrischen", () => {
    const profileBackup = appState.profile;
    const dayBackup = sb.getLevelStatsDay;
    let day = 20000;
    sb.getLevelStatsDay = () => day;
    const solve = (key, n, firstTry = true) => { for (let i = 0; i < n; i++) sb.recordPracticeNodeResult(firstTry, key); };
    try {
      appState.profile = sb.createDefaultProfile();
      assert.deepEqual({ ...appState.profile.examRefresh }, {});
      const key = "interval:interval_l1";
      // Nicht bestanden → kein Eintrag; bestanden → fällig nach 60 Tagen
      assert.equal(sb.recordExamRefreshResult("interval", "interval_l1", 79), false);
      assert.equal(appState.profile.examRefresh[key], undefined);
      sb.recordExamRefreshResult("interval", "interval_l1", 80);
      assert.deepEqual([...appState.profile.examRefresh[key]], [0, 20060, 20000]);
      assert.equal(sb.getDueExamRefreshLevels("interval").length, 0);

      // Vor dem Fällig-Tag: bestanden schiebt den Termin, nicht bestanden ändert nichts
      day = 20010;
      sb.recordExamRefreshResult("interval", "interval_l1", 40);
      assert.deepEqual([...appState.profile.examRefresh[key]], [0, 20060, 20000]);
      sb.recordExamRefreshResult("interval", "interval_l1", 90);
      assert.deepEqual([...appState.profile.examRefresh[key]], [0, 20070, 20010]);

      // Fällig: die Karte fragt nach
      day = 20070;
      const due = sb.getDueExamRefreshLevels("interval");
      assert.equal(due.length, 1);
      assert.equal(due[0].preset.id, "interval_l1");
      assert.equal(due[0].daysSincePass, 60);
      appState.profile.showProgressHints = false;
      assert.equal(sb.getDueExamRefreshLevels("interval").length, 0, "Fortschrittshinweise aus");
      appState.profile.showProgressHints = true;

      // Wiederholung bestanden: 180 Tage → danach nicht bestandene fällige Wiederholung geht sanft auf Stufe 0 (60 Tage) zurück
      assert.equal(sb.recordExamRefreshResult("interval", "interval_l1", 80), true, "1. fällige Wiederholung bestanden");
      assert.deepEqual([...appState.profile.examRefresh[key]], [1, 20070 + 180, 20070]);
      day = appState.profile.examRefresh[key][1];
      const passedDay = appState.profile.examRefresh[key][2];
      assert.equal(sb.recordExamRefreshResult("interval", "interval_l1", 50), false);
      assert.deepEqual([...appState.profile.examRefresh[key]], [0, day + 60, passedDay]);

      // Beide Wiederholungen bestanden: 60 → 180 → dauerhaft abgeschlossen ([2, 0, day])
      day = appState.profile.examRefresh[key][1];
      assert.equal(sb.recordExamRefreshResult("interval", "interval_l1", 85), true);
      assert.equal(appState.profile.examRefresh[key][1] - day, 180);
      day = appState.profile.examRefresh[key][1];
      assert.equal(sb.recordExamRefreshResult("interval", "interval_l1", 90), true);
      assert.deepEqual([...appState.profile.examRefresh[key]], [2, 0, day], "nach 180-Tage-Check dauerhaft verfestigt");
      day += 400;
      assert.equal(sb.getDueExamRefreshLevels("interval").length, 0, "abgeschlossene Prüfung fragt nicht mehr nach");

      // Frontier für Prüfungen & automatisches Mit-Auffrischen abgedeckter Übungsstufen
      appState.profile = sb.createDefaultProfile();
      day = 20000;
      solve("interval-melodic:1", 20);
      solve("interval-melodic:4", 20);
      day = 20001;
      solve("interval-melodic:1", 1);
      solve("interval-melodic:4", 1);
      sb.recordExamRefreshResult("interval", "interval_l1", 90);
      day = 20070;
      assert.equal(sb.getDueExamRefreshLevels("interval").length, 1);
      assert.equal(sb.getPracticeNodeStats("interval-melodic:4").needsRefresh, true);
      // Bestehen von Stufe 3 (interval_l2, intervalDifficulty: 4) überdeckt interval_l1 und frischt interval-melodic:4 mit auf
      sb.recordExamRefreshResult("interval", "interval_l2", 90);
      assert.equal(sb.getDueExamRefreshLevels("interval").length, 0, "höhere bestandene Prüfung überdeckt niedrigere");
      assert.equal(sb.getPracticeNodeStats("interval-melodic:4").needsRefresh, false, "bestandene Prüfung frischt Übungsstufe mit auf");
      assert.equal(sb.getPracticeNodeStats("interval-melodic:4").refreshStage, 1, "fällige Übungsstufe rückt eine Stufe weiter");

      // Eigene Auswahl-Prüfungen zählen nicht
      sb.recordExamRefreshResult("interval", "interval_custom", 100);
      assert.equal(appState.profile.examRefresh["interval:interval_custom"], undefined);

      // Laden: nur bekannte, wiederholbare Stufen mit gültigen Werten (inkl. dauerhaft abgeschlossen)
      const clean = sb.sanitizeExamRefresh({
        "interval:interval_l1": [7, 20100, 20000],
        "interval:interval_l2": [2, 0, 20000],
        "interval:interval_l3": [2, 20200, 20000],
        "interval:interval_custom": [0, 20100, 20000],
        "interval:nope": [0, 20100, 20000],
        "rhythm": [0, 20100, 20000],
        "interval:interval_minor_l1": [0, -1, 20000]
      });
      assert.deepEqual(Object.keys(clean).sort(), ["interval:interval_l1", "interval:interval_l2", "interval:interval_l3"]);
      assert.equal(clean["interval:interval_l1"][0], 0, "unbekannte Stufe → 0");
      assert.deepEqual([...clean["interval:interval_l2"]], [2, 0, 20000], "dauerhaft verfestigt bleibt");
      assert.deepEqual([...clean["interval:interval_l3"]], [1, 20200, 20000], "altes Maximum mit Fälligkeit geklemmt");
      assert.equal(JSON.stringify(sb.sanitizeUserProfile({ examRefresh: { "interval:interval_l1": [1, 20100, 20000] } }).examRefresh),
        JSON.stringify({ "interval:interval_l1": [1, 20100, 20000] }));

      // Schema 2 → 3: aus dem Verlauf (letzte bestandene Prüfung je Stufe), verteilt ab morgen
      const today = 21000;
      const ms = (d) => {
        const u = new Date(d * 86400000);
        return new Date(u.getUTCFullYear(), u.getUTCMonth(), u.getUTCDate(), 12, 0, 0).getTime();
      };
      const derived = sb.deriveExamRefreshFromHistory([
        { categoryKey: "interval", levelId: "interval_l1", percent: 80, completedAt: ms(20500) },
        { categoryKey: "interval", levelId: "interval_l1", percent: 95, completedAt: ms(20400) },
        { categoryKey: "interval", levelId: "interval_l2", percent: 79, completedAt: ms(20990) },
        { categoryKey: "interval", levelId: "interval_l2", percent: 81, completedAt: ms(20990) },
        { categoryKey: "interval", levelId: "interval_custom", percent: 100, completedAt: ms(20000) }
      ], today);
      assert.deepEqual(Object.keys(derived).sort(), ["interval:interval_l1", "interval:interval_l2"]);
      assert.deepEqual([...derived["interval:interval_l1"]], [0, today + 1, 20500], "älteste zuerst, ab morgen");
      assert.deepEqual([...derived["interval:interval_l2"]], [0, 20990 + 60, 20990], "frühestens 60 Tage nach dem Bestehen");
      const migrated = sb.migrateUserProfileSchema({
        schemaVersion: 2,
        examHistory: [{ categoryKey: "interval", levelId: "interval_l1", percent: 90, completedAt: ms(20000) }]
      });
      assert.ok(Array.isArray(migrated.examRefresh["interval:interval_l1"]));
      assert.equal(JSON.stringify(sb.migrateUserProfileSchema({ schemaVersion: 2, examRefresh: { a: 1 }, examHistory: [] }).examRefresh), JSON.stringify({ a: 1 }),
        "vorhandener Plan wird nicht überschrieben");
    } finally {
      sb.getLevelStatsDay = dayBackup;
      appState.profile = profileBackup;
    }
  });

  _tier = "standard";
  t.suite("progress");
  runTest("Wochenziel: Sanitizing und Wochenzählung nach Wochenstart (Mo / So / Sa)", () => {
    assert.equal(typeof sb.sanitizeWeeklyGoalDays, "function");
    assert.equal(typeof sb.getCurrentWeekPracticeStats, "function");

    // Sanitizing: 0 (Aus) und 2..7 erlaubt; alles andere -> 0
    assert.equal(sb.sanitizeWeeklyGoalDays(0), 0);
    assert.equal(sb.sanitizeWeeklyGoalDays(2), 2);
    assert.equal(sb.sanitizeWeeklyGoalDays(3), 3);
    assert.equal(sb.sanitizeWeeklyGoalDays(5), 5);
    assert.equal(sb.sanitizeWeeklyGoalDays(7), 7);
    assert.equal(sb.sanitizeWeeklyGoalDays(1), 0);
    assert.equal(sb.sanitizeWeeklyGoalDays(8), 0);
    assert.equal(sb.sanitizeWeeklyGoalDays(-3), 0);
    assert.equal(sb.sanitizeWeeklyGoalDays(3.5), 0);
    assert.equal(sb.sanitizeWeeklyGoalDays("invalid"), 0);
    assert.equal(sb.sanitizeWeeklyGoalDays(undefined), 0);

    // Profil-Sanitizing übernimmt weeklyGoalDays sauber
    const clean = sb.sanitizeUserProfile({ weeklyGoalDays: 4 });
    assert.equal(clean.weeklyGoalDays, 4);
    const bad = sb.sanitizeUserProfile({ weeklyGoalDays: 1 });
    assert.equal(bad.weeklyGoalDays, 0);

    // Referenztag: Sonntag, 2026-12-06
    // Tage in Liste: Sa 2026-12-05, So 2026-12-06, Mo 2026-11-30 (Beginn Mo-Woche), So 2026-11-29 (Vorwoche für Mo, Beginn So-Woche)
    const refSun = new Date(2026, 11, 6, 12, 0, 0);
    const practiceDays = ["2026-11-29", "2026-11-30", "2026-12-05", "2026-12-06"];

    // Wochenstart Montag (1): Woche 2026-11-30 .. 2026-12-06 -> 3 Tage (30.11., 5.12., 6.12.)
    const monWeek = sb.getCurrentWeekPracticeStats(refSun, practiceDays, 1);
    assert.equal(monWeek.days[0].key, "2026-11-30");
    assert.equal(monWeek.days[6].key, "2026-12-06");
    assert.equal(monWeek.practicedCount, 3);

    // Wochenstart Sonntag (0): Woche 2026-12-06 .. 2026-12-12 -> 1 Tag (nur 6.12.)
    const sunWeek = sb.getCurrentWeekPracticeStats(refSun, practiceDays, 0);
    assert.equal(sunWeek.days[0].key, "2026-12-06");
    assert.equal(sunWeek.days[6].key, "2026-12-12");
    assert.equal(sunWeek.practicedCount, 1);

    // Wochenstart Samstag (6): Woche 2026-12-05 .. 2026-12-11 -> 2 Tage (5.12. & 6.12.)
    const satWeek = sb.getCurrentWeekPracticeStats(refSun, practiceDays, 6);
    assert.equal(satWeek.days[0].key, "2026-12-05");
    assert.equal(satWeek.days[6].key, "2026-12-11");
    assert.equal(satWeek.practicedCount, 2);
  });

  _tier = "standard";
  t.suite("progress");
  runStatsTest("practiceDayLog: protokollieren, begrenzen und bereinigen", () => {
    const stats = sb.createDefaultAchievementsData().stats;
    const ts1 = new Date(2026, 11, 6, 10, 30).getTime();
    assert.equal(sb.addPracticeDayLogEntry(stats, { mode: "interval-melodic", firstTry: true }, ts1), true);
    assert.equal(sb.addPracticeDayLogEntry(stats, { mode: "interval-melodic", firstTry: false }, ts1), true);
    assert.equal(sb.addPracticeDayLogEntry(stats, { warmup: true }, ts1), true);
    assert.equal(sb.addPracticeDayLogEntry(stats, { dailyRound: true }, ts1), true);

    const key = sb.getLocalDateKey(ts1);
    assert.deepEqual(Array.from(stats.practiceDayLog[key].modes["interval-melodic"]), [2, 1]);
    assert.equal(stats.practiceDayLog[key].warmups, 1);
    assert.equal(stats.practiceDayLog[key].dailyRound, true);

    // Sanitizer verwirft ungültige Tage/Modi und klemmt firstTry <= solved
    const clean = sb.sanitizePracticeDayLog({
      "invalid": { modes: { cadence: [2, 1] } },
      "2026-12-06": { modes: { cadence: [3, 99], "bad key!": [1, 1], empty: [0, 0] }, warmups: 2, dailyRound: true },
      "2026-12-05": { modes: {}, warmups: 0, dailyRound: false }
    });
    assert.deepEqual(Object.keys(clean), ["2026-12-06"]);
    assert.deepEqual(Object.keys(clean["2026-12-06"].modes), ["cadence"]);
    assert.deepEqual(Array.from(clean["2026-12-06"].modes.cadence), [3, 3]);
    assert.equal(clean["2026-12-06"].warmups, 2);
    assert.equal(clean["2026-12-06"].dailyRound, true);

    // Bruchteile „auf Anhieb“ (Melodie mit einzelnen falschen Tönen) bleiben auf 2 Stellen erhalten
    const partial = sb.sanitizePracticeDayLog({ "2026-12-07": { modes: { melody: [3, 1.6667] } } });
    assert.deepEqual(Array.from(partial["2026-12-07"].modes.melody), [3, 1.67]);
  });

  runStatsTest("Melodie: Teilwertung pro Ton im Tages-Überblick", () => {
    const slots = (n) => Array.from({ length: n }, () => ({}));
    const melody = { type: "melody", melodySlots: slots(4), melodyStep: 0 };
    assert.equal(sb.getExerciseFirstTryCredit(melody), 1);

    // Zweiter Ton zweimal falsch, Rest auf Anhieb → 3 von 4 Tönen
    melody.melodyStep = 1;
    sb.resetExerciseStreakOnAttempt(melody);
    sb.resetExerciseStreakOnAttempt(melody);
    assert.equal(melody.hadWrongAttempt, true);
    assert.equal(sb.getExerciseFirstTryCredit(melody), 0.75);
    melody.melodyStep = 3;
    sb.resetExerciseStreakOnAttempt(melody);
    assert.equal(sb.getExerciseFirstTryCredit(melody), 0.5);

    const dictation = { type: "rhythm-dictation", rhythmSlots: slots(4), rhythmStep: 2 };
    sb.resetExerciseStreakOnAttempt(dictation);
    assert.equal(sb.getExerciseFirstTryCredit(dictation), 0.75);

    // Einteilige Aufgaben bleiben bei 0 nach einem Fehlversuch
    const single = { type: "interval-melodic" };
    sb.resetExerciseStreakOnAttempt(single);
    assert.equal(sb.getExerciseFirstTryCredit(single), 0);

    const stats = sb.createDefaultAchievementsData().stats;
    const ts = new Date(2026, 11, 7, 9, 0).getTime();
    sb.addPracticeDayLogEntry(stats, { mode: "melody", firstTry: false, firstTryCredit: 0.75 }, ts);
    sb.addPracticeDayLogEntry(stats, { mode: "melody", firstTry: true }, ts);
    sb.addPracticeDayLogEntry(stats, { mode: "melody", firstTry: false }, ts);
    assert.deepEqual(Array.from(stats.practiceDayLog[sb.getLocalDateKey(ts)].modes.melody), [3, 1.75]);
  });

  _tier = "standard";
  t.suite("progress");
  runTest("Schnellstart-Automatik: Einsteiger-Fallback, Als-Nächstes, Fokus/Zeit-Sortierung & Migration", () => {
    // 1. Profil-Migration für homeQuickMixMode
    const def = sb.createDefaultProfile();
    assert.equal(def.showHomeQuickMixes, false);
    assert.equal(def.homeQuickMixMode, "auto");
    const legacyEnabled = sb.sanitizeUserProfile({ showHomeQuickMixes: true });
    assert.equal(legacyEnabled.homeQuickMixMode, "custom", "Alt-Profil mit aktivem Schnellstart bleibt bei eigenen Mixen");
    const legacyDisabled = sb.sanitizeUserProfile({ showHomeQuickMixes: false });
    assert.equal(legacyDisabled.homeQuickMixMode, "auto", "Alt-Profil ohne aktiven Schnellstart startet im Auto-Modus");
    const explicitAuto = sb.sanitizeUserProfile({ showHomeQuickMixes: true, homeQuickMixMode: "auto" });
    assert.equal(explicitAuto.homeQuickMixMode, "auto");

    const prevLevelStats = appState.profile.levelStats;
    const prevFocus = appState.profile.focus;
    const prevFocuses = appState.profile.focuses;
    const prevExplorer = appState.settings.explorerMode;
    try {
      appState.settings.explorerMode = false;

      // 2. Einsteiger-Fallback (noch keine sichere Stufe) → 3 Start-Übungen, Fokus zuerst
      appState.profile.levelStats = {};
      appState.profile.focus = "rhythm";
      appState.profile.focuses = ["rhythm", "notation"];
      const starterRes = sb.getAutoQuickMixSuggestions(3);
      assert.equal(starterRes.kind, "start");
      assert.equal(starterRes.items.length, 3);
      assert.ok(starterRes.items.every(it => it.badgeKind === "start"), "Alle Einträge tragen Start-Badge");
      assert.ok(
        new Set(starterRes.items.slice(0, 2).map(it => it.category)).has("rhythm") &&
        new Set(starterRes.items.slice(0, 2).map(it => it.category)).has("notation"),
        "Beide Fokus-Kategorien belegen die ersten beiden Plätze"
      );

      // 3. Echte „Als Nächstes“-Kandidaten (5 Kategorien → max. 3, Fokus + Aktualität nach Zeit)
      const fullBits = (1 << 20) - 1;
      // levelStats in zeitlicher Einfügereihenfolge: älteste zuerst, neueste zuletzt
      appState.profile.levelStats = {
        "notation-treble:1": [20, fullBits, 20010, 3, 1, 0, 0, 0],
        "rhythm-meter:1":    [20, fullBits, 20012, 3, 1, 0, 0, 0],
        "chord-arp-up:1":    [20, fullBits, 20015, 3, 1, 0, 0, 0],
        "cadence:1:last":    [20, fullBits, 20018, 3, 1, 0, 0, 0],
        "interval-melodic:1":[20, fullBits, 20020, 3, 1, 0, 0, 0]
      };

      // Ohne speziellen Fokus (allround): die 3 zeitlich aktuellsten Übungsgebiete gewinnen
      appState.profile.focus = "allround";
      appState.profile.focuses = ["allround"];
      const byRecency = sb.getAutoQuickMixSuggestions(3);
      assert.equal(byRecency.kind, "next");
      assert.equal(byRecency.totalAvailable, 5);
      assert.deepEqual(
        Array.from(byRecency.items, it => it.key),
        ["interval-melodic:2", "cadence:2:last", "chord-arp-up:2"],
        "Ohne Fokus gewinnen die 3 zeitlich aktuellsten Als-Nächstes-Übungen"
      );

      // Mit Fokus auf Notenlesen & Rhythmus: Fokus zuerst (nach Zeit geordnet), 3. Platz = aktuellstes übriges Gebiet
      appState.profile.focus = "notation";
      appState.profile.focuses = ["notation", "rhythm"];
      const byFocusAndTime = sb.getAutoQuickMixSuggestions(3);
      assert.equal(byFocusAndTime.kind, "next");
      assert.deepEqual(
        Array.from(byFocusAndTime.items, it => it.key),
        ["rhythm-meter:2", "notation-treble:2", "interval-melodic:2"],
        "Fokus-Kategorien zuerst (nach Zeit), dritter Platz aus aktuellstem übrigen Gebiet"
      );

      // 4. Explorer-Modus blendet versteckte Kategorien (production/modes) & zu hohe Stufen aus
      appState.settings.explorerMode = true;
      appState.profile.focus = "allround";
      appState.profile.focuses = ["allround"];
      appState.profile.levelStats = {
        "prod-tone:1":       [20, fullBits, 20030, 3, 1, 0, 0, 0],
        "modes-scale:1":     [20, fullBits, 20029, 3, 1, 0, 0, 0],
        "cadence:2:last":    [20, fullBits, 20028, 3, 1, 0, 0, 0], // Stufe 3 > Explorer-Limit 2
        "interval-melodic:1":[20, fullBits, 20025, 3, 1, 0, 0, 0]
      };
      const explorerRes = sb.getAutoQuickMixSuggestions(3);
      assert.equal(explorerRes.kind, "next");
      assert.deepEqual(
        Array.from(explorerRes.items, it => it.key),
        ["interval-melodic:2"],
        "Explorer-Modus filtert Produktion, Modi und Stufen über dem Explorer-Limit heraus"
      );
    } finally {
      appState.profile.levelStats = prevLevelStats;
      appState.profile.focus = prevFocus;
      appState.profile.focuses = prevFocuses;
      appState.settings.explorerMode = prevExplorer;
    }
  });

  runTest("Hörvergleich-Übergang: Stufenstand, Auffrischungen, Kalender, Wochenziel und Schnellstart bleiben unverändert", () => {
    const profileBackup = appState.profile;
    try {
      appState.profile = sb.createDefaultProfile();
      appState.profile.weeklyGoalDays = 4;
      const beforeStats = JSON.stringify(appState.profile.levelStats);
      const beforeAch = JSON.stringify(appState.profile.achievements);
      const beforeQuick = JSON.stringify(sb.getAutoQuickMixSuggestions(3));
      const beforeWeek = JSON.stringify(sb.getCurrentWeekPracticeStats());
      const first = sb.beginHearingComparisonAttempt("baseline");
      assert.ok(first.finish(Array(12).fill("major")).ok);
      appState.profile.hearingComparisons.majorMinor.baseline.day -= 8;
      assert.ok(sb.saveUserProfile(appState.profile));
      const second = sb.beginHearingComparisonAttempt("followUp");
      assert.ok(second.finish(Array(12).fill("minor")).ok);
      assert.equal(JSON.stringify(appState.profile.levelStats), beforeStats);
      assert.equal(JSON.stringify(appState.profile.achievements), beforeAch);
      assert.equal(JSON.stringify(sb.getAutoQuickMixSuggestions(3)), beforeQuick);
      assert.equal(JSON.stringify(sb.getCurrentWeekPracticeStats()), beforeWeek);
    } finally {
      appState.profile = profileBackup;
    }
  });

  runTest("Übungsfortschritt zurücksetzen: einzelne Stufe, alle Stufen, Reihenfolge, Neuladen, Rückgängig & Speicherausfall", () => {
    const profileBackup = appState.profile;
    const origSave = sb.saveUserProfile;
    const today = sb.getLevelStatsDay();
    const fullBits = (1 << 20) - 1;
    const makeBtn = ({ dataset, title, sub = "", sectionTitle = "" }) => ({
      dataset,
      querySelector(sel) {
        if (sel === ".node-title") return { textContent: title };
        if (sel === ".node-sub") return sub ? { textContent: sub } : null;
        return null;
      },
      closest(sel) {
        if (sel === ".subpage-section" && sectionTitle) {
          return {
            querySelector(q) {
              if (q === ".subpage-section-title") return { textContent: sectionTitle };
              return null;
            }
          };
        }
        return null;
      }
    });
    const makeContainer = (buttons) => ({
      querySelectorAll(sel) { return sel === ".subpage-node-btn" ? buttons : []; },
      querySelector() { return null; }
    });
    const makeInterval12Container = () => makeContainer([
      makeBtn({ dataset: { launchInt: "interval-melodic", intLvl: "1" }, title: "Stufe 1: Einsteiger", sectionTitle: "Dur-Intervalle" }),
      makeBtn({ dataset: { launchInt: "interval-melodic", intLvl: "2" }, title: "Stufe 2: Dur 1–4", sectionTitle: "Dur-Intervalle" }),
      makeBtn({ dataset: { launchInt: "interval-melodic", intLvl: "3" }, title: "Stufe 3: Dur 5–8", sectionTitle: "Dur-Intervalle" }),
      makeBtn({ dataset: { launchInt: "interval-melodic", intLvl: "4" }, title: "Stufe 4: Dur-Tonleiter", sectionTitle: "Dur-Intervalle" }),
      makeBtn({ dataset: { launchInt: "interval-melodic", intLvl: "6" }, title: "Moll 1: Einsteiger", sectionTitle: "Moll-Intervalle" }),
      makeBtn({ dataset: { launchInt: "interval-melodic", intLvl: "7" }, title: "Moll 2: Moll 1–4", sectionTitle: "Moll-Intervalle" }),
      makeBtn({ dataset: { launchInt: "interval-melodic", intLvl: "8" }, title: "Moll 3: Moll 5–8", sectionTitle: "Moll-Intervalle" }),
      makeBtn({ dataset: { launchInt: "interval-melodic", intLvl: "9" }, title: "Moll 4: Moll-Tonleiter", sectionTitle: "Moll-Intervalle" }),
      makeBtn({ dataset: { launchInt: "interval-melodic", intLvl: "11" }, title: "Umfang 1: Bis zur Quinte", sectionTitle: "Nach Umfang" }),
      makeBtn({ dataset: { launchInt: "interval-melodic", intLvl: "12" }, title: "Umfang 2: Bis zur Oktave", sectionTitle: "Nach Umfang" }),
      makeBtn({ dataset: { launchInt: "interval-melodic", intLvl: "13" }, title: "Umfang 3: Bis zur Oktave + Tritonus", sectionTitle: "Nach Umfang" }),
      makeBtn({ dataset: { launchInt: "interval-melodic", intLvl: "5" }, title: "Stufe 5: Chromatisch", sectionTitle: "Chromatisch" })
    ]);

    try {
      // 1. Ausgangslage: Dur 1 & 2 sicher, Dur 3 geübt, Moll 1 sicher + zweite Übung (Abwärts & Solfège)
      appState.profile = sb.createDefaultProfile();
      appState.profile.achievements.stats.practiceDays = ["2026-12-20"];
      appState.profile.achievements.stats.practiceDaySeconds = { "2026-12-20": 900 };
      appState.profile.achievements.unlocked = { "first-steps": { ts: 1 } };
      appState.profile.examHistory = [{ categoryKey: "interval", levelId: "interval_l1", percent: 90 }];
      appState.profile.levelStats = {
        "interval-melodic:1": [25, fullBits, today - 4, 3, 1, 0, today + 10, 0],
        "interval-melodic-down:1": [20, fullBits, today - 3, 2, 1, 0, today + 11, 0],
        "interval-melodic:2": [22, fullBits, today - 2, 2, 1, 0, today + 12, 0],
        "interval-melodic:3": [6, 0b110111, today - 1, 1, 0, 0, 0, 0],
        "interval-melodic:6": [24, fullBits, today, 2, 1, 0, today + 14, 0],
        "solfege:1": [10, 0b1111111111, today, 1, 0, 0, 0, 0]
      };
      const initialOrder = Object.keys(appState.profile.levelStats);
      const initialDur3 = appState.profile.levelStats["interval-melodic:3"].slice();
      assert.equal(sb.saveUserProfile(appState.profile, { requireWrite: true }), true);

      const container = makeInterval12Container();
      const model = sb.collectCategoryProgressResetModel(container, {
        category: "interval",
        sectionId: "interval-melodic",
        sectionTitle: "Melodische Intervalle (Aufwärts)"
      });
      assert.equal(model.supported, true);
      assert.equal(model.totalCount, 12);
      assert.equal(model.practicedCount, 4);
      assert.deepEqual(
        Array.from(model.practicedItems, i => i.key),
        ["interval-melodic:1", "interval-melodic:2", "interval-melodic:3", "interval-melodic:6"]
      );
      assert.equal(model.practicedItems[2].shortLabel, "Stufe 3");
      assert.equal(model.practicedItems[3].shortLabel, "Moll 1");

      // Dur 3 einzeln zurücksetzen: nur dessen Stand verschwindet
      const singleRes = sb.resetExerciseProgressKeys(["interval-melodic:3"]);
      assert.equal(singleRes.ok, true);
      assert.equal(singleRes.removedCount, 1);
      assert.equal(appState.profile.levelStats["interval-melodic:3"], undefined);
      assert.ok(appState.profile.levelStats["interval-melodic:1"]);
      assert.ok(appState.profile.levelStats["interval-melodic:2"]);
      assert.ok(appState.profile.levelStats["interval-melodic:6"]);
      assert.ok(appState.profile.levelStats["interval-melodic-down:1"]);
      assert.ok(appState.profile.levelStats["solfege:1"]);
      // Übezeit, Kalender, Meilensteine und Prüfungen bleiben unberührt
      assert.deepEqual([...appState.profile.achievements.stats.practiceDays], ["2026-12-20"]);
      assert.equal(appState.profile.achievements.stats.practiceDaySeconds["2026-12-20"], 900);
      assert.ok(appState.profile.achievements.unlocked["first-steps"]);
      assert.equal(appState.profile.examHistory.length, 1);

      // Rückgängig stellt Datensatz und Schlüsselreihenfolge exakt wieder her
      const singleUndo = singleRes.undo();
      assert.equal(singleUndo.ok, true);
      assert.deepEqual(Object.keys(appState.profile.levelStats), initialOrder);
      assert.deepEqual([...appState.profile.levelStats["interval-melodic:3"]], initialDur3);
      // Ein zweiter Undo-Aufruf derselben Aktion greift nicht erneut
      assert.equal(singleRes.undo().ok, false);

      // 2. Alle zwölf Stufen des Beispiels zurücksetzen: nur die 4 geübten dieser Übung verschwinden
      const allRes = sb.resetExerciseProgressKeys(model.allKeys);
      assert.equal(allRes.ok, true);
      assert.equal(allRes.removedCount, 4);
      assert.deepEqual(
        Object.keys(appState.profile.levelStats),
        ["interval-melodic-down:1", "solfege:1"],
        "Abwärts und Solfège bleiben erhalten"
      );

      // Nach Neuladen aus localStorage bleibt der Zustand erhalten
      const reloaded = sb.loadUserProfile();
      assert.deepEqual(Object.keys(reloaded.levelStats).sort(), ["interval-melodic-down:1", "solfege:1"]);

      // Rückgängig für „Alle“ stellt alle 4 Stufen in der exakten Reihenfolge wieder her
      const allUndo = allRes.undo();
      assert.equal(allUndo.ok, true);
      assert.deepEqual(Object.keys(appState.profile.levelStats), initialOrder);

      // 3. Speicherausfall beim Reset → vorheriger Zustand bleibt erhalten, kein Erfolg
      sb.saveUserProfile = () => false;
      const failReset = sb.resetExerciseProgressKeys(["interval-melodic:3"], { silent: true });
      assert.equal(failReset.ok, false);
      assert.equal(failReset.error, "storage");
      assert.deepEqual(Object.keys(appState.profile.levelStats), initialOrder);
      assert.deepEqual([...appState.profile.levelStats["interval-melodic:3"]], initialDur3);

      // 4. Speicherausfall beim Rückgängig → gelöschter Zustand bleibt konsistent, kein Erfolg
      sb.saveUserProfile = origSave;
      const okBeforeFailUndo = sb.resetExerciseProgressKeys(["interval-melodic:3"]);
      assert.equal(okBeforeFailUndo.ok, true);
      sb.saveUserProfile = () => false;
      const failUndo = okBeforeFailUndo.undo();
      assert.equal(failUndo.ok, false);
      assert.equal(failUndo.error, "storage");
      assert.equal(appState.profile.levelStats["interval-melodic:3"], undefined);
      // Sobald Speicher wieder geht, funktioniert derselbe Undo-Versuch noch sauber
      sb.saveUserProfile = origSave;
      const retryUndo = okBeforeFailUndo.undo();
      assert.equal(retryUndo.ok, true);
      assert.deepEqual(Object.keys(appState.profile.levelStats), initialOrder);

      // 5. Zwischenzeitlich neu erspielte Ergebnisse & fremde Änderungen beim Rückgängig bewahren
      const midRes = sb.resetExerciseProgressKeys(["interval-melodic:2", "interval-melodic:3"]);
      assert.equal(midRes.ok, true);
      sb.recordPracticeNodeResult(true, "interval-melodic:3"); // zurückgesetzte Stufe sofort neu geübt
      sb.recordPracticeNodeResult(true, "chord-arp-up:1");     // ganz neue fremde Stufe geübt
      const midUndo = midRes.undo();
      assert.equal(midUndo.ok, true);
      assert.equal(appState.profile.levelStats["interval-melodic:2"][0], 22, "nicht neu geübte Stufe wird wiederhergestellt");
      assert.equal(appState.profile.levelStats["interval-melodic:3"][0], 1, "neu erspieltes Ergebnis bleibt bewahrt");
      assert.equal(appState.profile.levelStats["chord-arp-up:1"][0], 1, "neue fremde Stufe bleibt bewahrt");

      // 6. Profilwechsel / Import verwirft offene Rückgängig-Aktion
      const beforeImport = sb.resetExerciseProgressKeys(["interval-melodic:1"]);
      assert.equal(beforeImport.ok, true);
      const exported = sb.exportUserProfileJSON();
      sb.importUserProfileJSON(exported);
      const staleUndo = beforeImport.undo();
      assert.equal(staleUndo.ok, false);
      assert.equal(staleUndo.error, "stale");
    } finally {
      sb.saveUserProfile = origSave;
      appState.profile = profileBackup;
    }
  });

  runTest("Übungsfortschritt zurücksetzen: Sonderfälle, abgeschaltete Hinweise & saubere Bereichsabgrenzung", () => {
    const profileBackup = appState.profile;
    const today = sb.getLevelStatsDay();
    const makeBtn = ({ dataset, title, sub = "", sectionTitle = "" }) => ({
      dataset,
      querySelector(sel) {
        if (sel === ".node-title") return { textContent: title };
        if (sel === ".node-sub") return sub ? { textContent: sub } : null;
        return null;
      },
      closest(sel) {
        if (sel === ".subpage-section" && sectionTitle) {
          return {
            querySelector(q) {
              if (q === ".subpage-section-title") return { textContent: sectionTitle };
              return null;
            }
          };
        }
        return null;
      }
    });
    const makeContainer = (buttons) => ({
      querySelectorAll(sel) { return sel === ".subpage-node-btn" ? buttons : []; },
      querySelector() { return null; }
    });

    try {
      appState.profile = sb.createDefaultProfile();

      // Keine geübte Stufe → unterstützt, aber practicedCount === 0
      const emptyModel = sb.collectCategoryProgressResetModel(makeContainer([
        makeBtn({ dataset: { launchRhythm: "rhythm-tap", rhythmLvl: "1" }, title: "Stufe 1: Puls-Anker" }),
        makeBtn({ dataset: { launchRhythm: "rhythm-tap", rhythmLvl: "2" }, title: "Stufe 2: Achtel & 3/4" })
      ]), { category: "rhythm", sectionId: "rhythm-tap", sectionTitle: "Rhythmus nachklopfen (Tap-Pad)" });
      assert.equal(emptyModel.supported, true);
      assert.equal(emptyModel.totalCount, 2);
      assert.equal(emptyModel.practicedCount, 0);

      // Nur eine Stufe (z. B. Solfège Eigene Tonart)
      appState.profile.levelStats["solfege:17"] = [4, 0b1111, today, 1, 0, 0, 0, 0];
      const oneModel = sb.collectCategoryProgressResetModel(makeContainer([
        makeBtn({ dataset: { launchSolfege: "17" }, title: "Solfège mit eigener Tonart starten" })
      ]), { category: "solfege", sectionId: "custom", sectionTitle: "Eigene Tonart (Dur & Moll)" });
      assert.equal(oneModel.supported, true);
      assert.equal(oneModel.totalCount, 1);
      assert.equal(oneModel.practicedCount, 1);

      // Doppelte Schlüssel werden dedupliziert
      const dupModel = sb.collectCategoryProgressResetModel(makeContainer([
        makeBtn({ dataset: { launchSolfege: "1" }, title: "Stufe 1: Do–Fa" }),
        makeBtn({ dataset: { launchSolfege: "1" }, title: "Stufe 1: Do–Fa (Duplikat)" }),
        makeBtn({ dataset: { launchSolfege: "2" }, title: "Stufe 2: Sol–Do" })
      ]), { category: "solfege", sectionId: "major", sectionTitle: "Solfège • Dur" });
      assert.deepEqual(Array.from(dupModel.allKeys), ["solfege:1", "solfege:2"]);
      assert.equal(dupModel.totalCount, 2);

      // MIDI-Intervalle zählen jetzt wie Sing-Intervalle je Stufe
      appState.profile.levelStats["midi-interval:1"] = [4, 0b1111, today, 1, 0, 0, 0, 0];
      const midiIntModel = sb.collectCategoryProgressResetModel(makeContainer([
        makeBtn({ dataset: { launchMidiInt: "1" }, title: "Stufe 1: Einsteiger" })
      ]), { category: "interval", sectionId: "midi-interval", sectionTitle: "Intervalle spielen" });
      assert.equal(midiIntModel.supported, true);
      assert.equal(midiIntModel.totalCount, 1);
      assert.equal(midiIntModel.practicedCount, 1);

      // Übungen ohne Schlüssel (z. B. Einsingen) → nicht unterstützt
      const unsupportedModel = sb.collectCategoryProgressResetModel(makeContainer([
        makeBtn({ dataset: { launchWarmup: "breath" }, title: "Atmung" })
      ]), { category: "warmup", sectionId: "warmup", sectionTitle: "Einsingen" });
      assert.equal(unsupportedModel.supported, false);
      assert.equal(unsupportedModel.totalCount, 0);

      // Abgeschaltete Fortschrittshinweise → Reset zählt geübte Stufen trotzdem vollständig
      appState.profile.showProgressHints = false;
      appState.profile.levelStats["rhythm-tap:1"] = [5, 0b11111, today, 1, 0, 0, 0, 0];
      appState.profile.levelStats["rhythm-tap-read:1"] = [3, 0b111, today, 1, 0, 0, 0, 0];
      const hintsOffModel = sb.collectCategoryProgressResetModel(makeContainer([
        makeBtn({ dataset: { launchRhythm: "rhythm-tap", rhythmLvl: "1" }, title: "Stufe 1: Puls-Anker" }),
        makeBtn({ dataset: { launchRhythm: "rhythm-tap", rhythmLvl: "2" }, title: "Stufe 2: Achtel & 3/4" })
      ]), { category: "rhythm", sectionId: "rhythm-tap", sectionTitle: "Rhythmus nachklopfen (Tap-Pad)" });
      assert.equal(hintsOffModel.practicedCount, 1);

      // Abgrenzung Rhythmus-Lesemodus (rhythm-tap vs. rhythm-tap-read)
      const tapReadModel = sb.collectCategoryProgressResetModel(makeContainer([
        makeBtn({ dataset: { launchRhythm: "rhythm-tap", rhythmRead: "1", rhythmLvl: "1" }, title: "Stufe 1: Viertel & Pausen" })
      ]), { category: "rhythm", sectionId: "rhythm-tap-read", sectionTitle: "Rhythmus vom Blatt tappen" });
      assert.deepEqual(Array.from(tapReadModel.allKeys), ["rhythm-tap-read:1"]);
      assert.equal(sb.resetExerciseProgressKeys(hintsOffModel.allKeys).ok, true);
      assert.equal(appState.profile.levelStats["rhythm-tap:1"], undefined);
      assert.ok(appState.profile.levelStats["rhythm-tap-read:1"], "Lesemodus bleibt unberührt");

      // Abgrenzung Melodiestile + eindeutige Beschriftung trotz identischer Button-Titel
      appState.profile.levelStats["melody:harmonic-minor:fixed:single:steady"] = [4, 0b1111, today, 1, 0, 0, 0, 0];
      appState.profile.levelStats["melody:harmonic-minor:fixed:multi:steady"] = [2, 0b11, today, 1, 0, 0, 0, 0];
      appState.profile.levelStats["melody:harmonic-minor:fixed:single:rhythmic"] = [8, 0xFF, today, 1, 0, 0, 0, 0];
      const melSteadyModel = sb.collectCategoryProgressResetModel(makeContainer([
        makeBtn({ dataset: { launchMelody: "harmonic-minor", melodyKey: "fixed", melodyOctave: "single", melodyStyle: "steady" }, title: "c-Moll", sub: "1 Oktave", sectionTitle: "Stufe 4 · Harmonisch Moll" }),
        makeBtn({ dataset: { launchMelody: "harmonic-minor", melodyKey: "fixed", melodyOctave: "multi", melodyStyle: "steady" }, title: "c-Moll", sub: "Mehrere Okt.", sectionTitle: "Stufe 4 · Harmonisch Moll" })
      ]), { category: "melody", sectionId: "steady", sectionTitle: "Gleichmäßig (Basis)" });
      assert.equal(melSteadyModel.practicedCount, 2);
      assert.notEqual(melSteadyModel.practicedItems[0].label, melSteadyModel.practicedItems[1].label, "gleiche Titel in Moll werden eindeutig unterschieden");
      assert.equal(sb.resetExerciseProgressKeys(melSteadyModel.allKeys).ok, true);
      assert.equal(appState.profile.levelStats["melody:harmonic-minor:fixed:single:steady"], undefined);
      assert.ok(appState.profile.levelStats["melody:harmonic-minor:fixed:single:rhythmic"], "Rhythmischer Stil bleibt unberührt");

      // Abgrenzung Notation mit Vorzeichen (ohne vs. leicht) & Scope-Benennung
      appState.profile.levelStats["notation-treble:1"] = [5, 0b11111, today, 1, 0, 0, 0, 0];
      appState.profile.levelStats["notation-treble:1:easy"] = [6, 0b111111, today, 1, 0, 0, 0, 0];
      const notEasyModel = sb.collectCategoryProgressResetModel(makeContainer([
        makeBtn({ dataset: { launchNotation: "notation-treble", notationLvl: "1", notationKeygroup: "easy" }, title: "Stufe 1: Im System" }),
        makeBtn({ dataset: { launchNotation: "notation-treble", notationLvl: "2", notationKeygroup: "easy" }, title: "Stufe 2: ±1–2 Hilfslinien" })
      ]), { category: "notation", sectionId: "notation-treble", sectionTitle: "Violinschlüssel (G-Schlüssel)" });
      assert.ok(notEasyModel.scopeTitle.includes("1–2"), `Tonart-Gruppe im Bereichsnamen erwartet: ${notEasyModel.scopeTitle}`);
      assert.equal(sb.resetExerciseProgressKeys(notEasyModel.allKeys).ok, true);
      assert.equal(appState.profile.levelStats["notation-treble:1:easy"], undefined);
      assert.ok(appState.profile.levelStats["notation-treble:1"], "Notenlesen ohne Vorzeichen bleibt unberührt");

      // Abgrenzung Kadenzpositionen (last vs. random)
      appState.profile.levelStats["cadence:1:last"] = [4, 0b1111, today, 1, 0, 0, 0, 0];
      appState.profile.levelStats["cadence:1:random"] = [7, 0b1111111, today, 1, 0, 0, 0, 0];
      const cadLastModel = sb.collectCategoryProgressResetModel(makeContainer([
        makeBtn({ dataset: { launchCadence: "1", cadencePos: "last", cadenceTonality: "major" }, title: "Stufe 1: Basis" })
      ]), { category: "cadence", sectionId: "major-last", sectionTitle: "Dur • Ziel: Takt 4" });
      assert.equal(sb.resetExerciseProgressKeys(cadLastModel.allKeys).ok, true);
      assert.equal(appState.profile.levelStats["cadence:1:last"], undefined);
      assert.ok(appState.profile.levelStats["cadence:1:random"], "Zufälliger Takt bleibt unberührt");
    } finally {
      appState.profile = profileBackup;
    }
  });

  t.test("Melodien: sechs Stufen je Stil, jede bisherige Variante bleibt über die Umschalter erreichbar", (ctx) => {
    ctx.resetAppState();
    const state = getLex("state");
    const keysFrom = html => [...html.matchAll(/data-launch-melody="([^"]+)"\s+data-melody-key="([^"]+)"\s+data-melody-octave="([^"]+)"\s+data-melody-style="([^"]+)"/g)]
      .map(m => `melody:${m[1]}:${m[2]}:${m[3]}:${m[4]}`);
    const render = style => {
      const container = ctx.dom().el("categoryPageContent");
      sb.renderMelodyCategoryPage(container, style, "melody");
      return container.innerHTML;
    };
    const ranges = Object.keys(getLex("MELODY_RANGE_CONFIG"));
    const all = new Set();
    for (const style of ["steady", "rhythmic", "dictation"]) {
      for (const keyMode of ["fixed", "random"]) {
        for (const octaveMode of ["single", "multi"]) {
          state.setMelodyConfig("do-fa", keyMode, octaveMode, style);
          const html = render(style);
          const keys = keysFrom(html);
          assert.deepEqual(keys, ranges.map(range => `melody:${range}:${keyMode}:${octaveMode}:${style}`));
          assert.ok(html.includes(`data-melody-key-mode="${keyMode}" aria-pressed="true"`));
          assert.ok(html.includes(`data-melody-octave-mode="${octaveMode}" aria-pressed="true"`));
          keys.forEach(key => all.add(key));
        }
      }
    }
    assert.equal(all.size, 72);

    // Entdecker-Modus: nur eine Oktave, auch wenn vorher mehrere eingestellt waren
    state.settings.explorerMode = true;
    assert.equal(sb.isExplorerModeEnabled(), true);
    const html = render("steady");
    assert.ok(keysFrom(html).every(key => key.includes(":single:")));
    assert.ok(!html.includes("data-melody-octave-mode"));
  });

  t.test("Melodien: Fortschritt in anderen Varianten steht an der Stufe", (ctx) => {
    ctx.resetAppState();
    const state = getLex("state");
    const today = sb.getLevelStatsDay();
    const btn = { dataset: { launchMelody: "harmonic-minor", melodyKey: "fixed", melodyOctave: "single", melodyStyle: "steady" } };
    assert.equal(sb.renderMelodyVariantNote(btn), "");
    state.profile.levelStats = {
      "melody:harmonic-minor:fixed:single:steady": [5, 31, today, 1, 0, 0, 0, 0],
      "melody:harmonic-minor:random:single:steady": [25, 0xFFFFF, today, 3, 1, today, 0, 0],
      "melody:harmonic-minor:fixed:multi:steady": [3, 7, today, 1, 0, 0, 0, 0],
      "melody:harmonic-minor:random:multi:rhythmic": [3, 7, today, 1, 0, 0, 0, 0]
    };
    const text = sb.renderMelodyVariantNote(btn).replace(/<[^>]+>/g, "").replace(/\s+/g, " ");
    assert.equal(text, ", Auch geübt: Zufallstonarten, 1 Oktave (Sitzt sicher) c-Moll, Mehrere Oktaven");
    assert.equal(sb.renderMelodyVariantNote({ dataset: { launchSolfege: "1" } }), "");
  });
};
