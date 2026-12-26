/** Bestandstests für review (aus scripts/run-tests.js überführt). */
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex, fs, path, vm, ROOT, createStubElement, loadAppSandbox } = t;
  const appState = getLex("state");
  let _tier = "standard";
  const runTest = (name, fn) => t.test(name, { tier: _tier, isolate: false, realTime: true }, fn);
  const runAsyncTest = (name, fn) => t.test(name, { tier: _tier, isolate: false, realTime: true }, fn);

  _tier = "standard";
  t.suite("review");
  runTest("Sitzungs-Gedächtnis: Fehler merken, herunterzählen & erfolgreich abhaken", () => {
    const scope = "__unit_test_scope__";
    sb.rememberSessionMistake(scope, "M3");
    const bucket = sb.getSessionReviewBucket(scope, false);
    assert.ok(bucket && bucket.has("M3"), "Fehlereintrag wurde nicht angelegt");

    // Runterzählen bis überfällig (sicheres Einstreuen)
    for (let i = 0; i < 10; i++) {
      sb.tickSessionReview(scope);
    }
    const picked = sb.pickSessionReviewKey(scope, ["m2", "M2", "m3", "M3"], "m2");
    assert.equal(picked, "M3");

    // Zwei Treffer räumen den Eintrag ab (hitsNeeded = 2)
    sb.recordSessionReviewSuccess(scope, "M3");
    sb.recordSessionReviewSuccess(scope, "M3");
    assert.equal(Boolean(sb.getSessionReviewBucket(scope, false)?.has("M3")), false);
  });

  runTest("Sitzungs-Gedächtnis: Kadenzen, Taktart & Produktion holen Verwechseltes zurück", () => {
    sb.renderUI = () => {};
    const specs = [
      { mode: "cadence",       levelKey: "difficulty",            level: 1, extra: { cadencePos: "end" } },
      { mode: "cadence",       levelKey: "difficulty",            level: 1, extra: { cadencePos: "random" } },
      { mode: "cadence",       levelKey: "difficulty",            level: 3, extra: { cadencePos: "end" } },
      { mode: "cadence-minor", levelKey: "difficulty",            level: 4, extra: { cadencePos: "random" } },
      { mode: "rhythm-meter",  levelKey: "rhythmMeterDifficulty", level: 3 },
      { mode: "prod-tone",     levelKey: "prodToneDifficulty",    level: 3 },
      { mode: "prod-eq-noise", levelKey: "prodEqNoiseDifficulty", level: 3 }
    ];
    const prevCadencePos = appState.settings.cadencePos;
    for (const spec of specs) {
      const label = `${spec.mode} L${spec.level} ${spec.extra?.cadencePos || ""}`.trim();
      appState.settings.mode = spec.mode;
      appState.settings[spec.levelKey] = spec.level;
      Object.assign(appState.settings, spec.extra || {});
      // Mehrere Durchläufe, weil die Auswahl zufällig ist
      for (let run = 0; run < 15; run++) {
        sb.generateExercise();
        const missed = appState.currentExercise;
        sb.getSessionReviewBucket(missed.reviewScope, false)?.clear(); // jeder Durchlauf für sich
        assert.ok(missed.reviewScope && missed.reviewKey != null, `${label}: reviewScope/reviewKey fehlt`);
        assert.equal(missed.reviewKey, missed.targetItem.key, `${label}: reviewKey ≠ Zielantwort`);
        sb.noteSessionReviewAnswer(missed, false);

        let backAt = -1;
        for (let i = 1; i <= 6; i++) {
          sb.generateExercise();
          const ex = appState.currentExercise;
          if (ex.targetItem.key === missed.reviewKey) {
            if (i === 1) assert.fail(`${label}: Verwechseltes kam direkt in der nächsten Aufgabe`);
            backAt = i;
            sb.noteSessionReviewAnswer(ex, true);
            break;
          }
          sb.noteSessionReviewAnswer(ex, true);
        }
        assert.ok(backAt > 1, `${label}: "${missed.reviewKey}" kam in 6 Aufgaben nicht wieder`);
      }
      sb.getSessionReviewBucket(appState.currentExercise.reviewScope, false)?.clear();
    }
    appState.settings.cadencePos = prevCadencePos;
  });

  runTest("Sitzungs-Gedächtnis: einmal pro Aufgabe zählen, Moll-Solfège & nur Erstversuch", () => {
    sb.renderUI = () => {};

    // Notationssymbole: Wartezeit sinkt pro Aufgabe um genau 1
    appState.settings.mode = "notation-symbols";
    appState.settings.notationDifficulty = 2;
    sb.generateExercise();
    const symScope = appState.currentExercise.reviewScope;
    sb.rememberSessionMistake(symScope, "__probe__");
    const probe = sb.getSessionReviewBucket(symScope, false).get("__probe__");
    const waitBefore = probe.wait;
    sb.generateExercise();
    assert.equal(probe.wait, waitBefore - 1, "Notationssymbole zählen die Wartezeit doppelt herunter");
    sb.getSessionReviewBucket(symScope, false).clear();

    // Nur der erste Versuch zählt: falsch, dann richtig → kein Treffer gutgeschrieben
    const ex = appState.currentExercise;
    sb.noteSessionReviewAnswer(ex, false);
    sb.noteSessionReviewAnswer(ex, true);
    assert.equal(sb.getSessionReviewBucket(symScope, false).get(ex.reviewKey).hits, 0);
    sb.getSessionReviewBucket(symScope, false).clear();

    // Moll-Solfège: ein überfälliger Fehler kommt nie direkt nach derselben Stufe
    appState.settings.mode = "solfege";
    appState.settings.solfegeDifficulty = 11;
    for (let run = 0; run < 20; run++) {
      sb.generateExercise();
      const prev = appState.currentExercise;
      assert.equal(prev.reviewScope, "solfege-minor");
      sb.rememberSessionMistake("solfege-minor", prev.reviewKey);
      const entry = sb.getSessionReviewBucket("solfege-minor", false).get(prev.reviewKey);
      entry.wait = -5; // überfällig → würde sicher eingestreut
      sb.generateExercise();
      assert.notEqual(appState.currentExercise.reviewKey, prev.reviewKey, "Moll-Solfège wiederholt die Stufe direkt");
      sb.getSessionReviewBucket("solfege-minor", false)?.clear();
    }

    // Prüfungen zählen die Wartezeit nicht herunter
    sb.rememberSessionMistake("__exam_scope__", "A");
    const examEntry = sb.getSessionReviewBucket("__exam_scope__", false).get("A");
    const examWait = examEntry.wait;
    const prevExam = appState.exam;
    appState.exam = { active: true };
    sb.tickSessionReview("__exam_scope__");
    appState.exam = prevExam;
    assert.equal(examEntry.wait, examWait);
    sb.getSessionReviewBucket("__exam_scope__", false).clear();
  });

  runTest("Sitzungs-Gedächtnis: Kontrast, wachsende Abstände & Platz schaffen", () => {
    appState.exam = null;
    const scope = "__unit_contrast__";
    const ex = { reviewScope: scope, reviewKey: "M6" };
    sb.noteSessionReviewAnswer(ex, false, "m6");
    sb.noteSessionReviewAnswer(ex, false, "P5"); // zweiter Fehlversuch zählt nicht
    const bucket = sb.getSessionReviewBucket(scope, false);
    assert.ok(bucket.has("M6") && bucket.has("m6"), "Ziel und gewählte Antwort fehlen im Gedächtnis");
    assert.equal(bucket.has("P5"), false, "nur der erste Fehlversuch liefert den Kontrast");
    assert.equal(bucket.get("m6").contrast, true);
    assert.ok(bucket.get("M6").wait >= 2 && bucket.get("M6").wait <= 3);

    // Echte Fehler kommen vor Kontrast-Einträgen dran
    bucket.forEach(e => { e.wait = -5; });
    assert.equal(sb.pickSessionReviewKey(scope, ["M6", "m6", "P5", "P4"], null), "M6");

    // Kontrast: ein Treffer genügt
    sb.recordSessionReviewSuccess(scope, "m6");
    assert.equal(bucket.has("m6"), false);

    // Ein Kontrast-Eintrag schwächt einen echten Fehler nicht ab
    sb.rememberSessionMistake(scope, "M6", null, false, { contrast: true });
    assert.equal(bucket.get("M6").contrast, false);

    // Wachsender Abstand: nach dem 1. Treffer 5–8 Aufgaben, mehrfach Verwechseltes braucht 3 Treffer
    sb.rememberSessionMistake(scope, "M6"); // 2. Fehler → misses = 2
    const m6 = bucket.get("M6");
    assert.equal(m6.misses >= 2, true);
    sb.recordSessionReviewSuccess(scope, "M6");
    assert.ok(m6.wait >= 5 && m6.wait <= 8, `Abstand nach 1. Treffer: ${m6.wait}`);
    sb.recordSessionReviewSuccess(scope, "M6");
    assert.ok(bucket.has("M6"), "mehrfach Verwechseltes braucht 3 Treffer");
    assert.ok(m6.wait >= 8 && m6.wait <= 11, `Abstand nach 2. Treffer: ${m6.wait}`);
    sb.recordSessionReviewSuccess(scope, "M6");
    assert.equal(Boolean(sb.getSessionReviewBucket(scope, false)?.has("M6")), false);

    // Platz schaffen: Kontrast und fast Gelerntes gehen vor frischen Fehlern
    ["a", "b", "c", "d", "e"].forEach(k => sb.rememberSessionMistake(scope, k));
    sb.recordSessionReviewSuccess(scope, "b");
    sb.rememberSessionMistake(scope, "x", null, false, { contrast: true });
    sb.rememberSessionMistake(scope, "f"); // 7 Einträge → x (Kontrast) fliegt
    const b2 = sb.getSessionReviewBucket(scope, false);
    assert.equal(b2.has("x"), false);
    sb.rememberSessionMistake(scope, "g"); // → b (schon ein Treffer) fliegt
    assert.equal(b2.has("b"), false);
    assert.ok(["a", "c", "d", "e", "f", "g"].every(k => b2.has(k)));
    sb.clearSessionReviewMemory();

    // Kleiner Pool, alles wartet: nie die vorige Aufgabe
    sb.rememberSessionMistake(scope, "I");
    sb.rememberSessionMistake(scope, "IV");
    sb.rememberSessionMistake(scope, "V");
    const freeKeys = Array.from(sb.filterCoolingSessionReviewKeys(scope, ["I", "IV", "V"], "I"));
    assert.equal(freeKeys.includes("I"), false);
    // Nur zwei Antworten: Beide bleiben möglich, sonst wäre die nächste Lösung vorhersehbar
    assert.deepEqual(Array.from(sb.filterCoolingSessionReviewKeys(scope, ["I", "IV"], "I")), ["I", "IV"]);
    const waiting = sb.getSessionReviewBucket(scope, false);
    waiting.forEach(entry => { entry.wait = -9; });
    assert.equal(sb.pickSessionReviewKey(scope, ["I", "IV"], "I"), null, "nichts erzwungen einstreuen");
    assert.notEqual(sb.pickSessionReviewKey(scope, ["I", "IV", "V"], "I"), null, "ab drei Antworten wie gewohnt");
    sb.clearSessionReviewMemory();
  });

  runTest("Schwächen-Gewichte: lernen, abklingen, gewichtet ziehen & sichern", () => {
    appState.exam = null;
    const profileBackup = appState.profile;
    appState.profile = sb.createDefaultProfile();
    const scope = "interval-melodic";

    sb.noteSessionReviewAnswer({ reviewScope: scope, reviewKey: "M6" }, false, "m6");
    assert.equal(sb.getReviewWeight(scope, "M6"), 1);
    assert.equal(sb.getReviewWeight(scope, "m6"), 0.5);
    sb.noteSessionReviewAnswer({ reviewScope: scope, reviewKey: "m6" }, true);
    assert.equal(sb.getReviewWeight(scope, "m6"), 0, "Treffer auf Anhieb baut die Schwäche ab");
    assert.equal(appState.profile.reviewWeights[scope].m6, undefined);

    // Abklingen: nach 4 Tagen die Hälfte, nach 2 Wochen weg (beim Laden aufgeräumt)
    const today = sb.getReviewWeightDay();
    assert.ok(Math.abs(sb.getEffectiveReviewWeight([2, today - 4], today) - 1) < 1e-9);
    const loaded = sb.sanitizeReviewWeights({
      "interval-melodic": { M6: [2, today - 1], P4: [1, today - 20], "<bad>": "x" },
      "BAD SCOPE": { a: [1, today] },
      "notation-symbols:2": { "term:presto": [9, today] }
    });
    assert.ok(loaded["interval-melodic"].M6);
    assert.equal(loaded["interval-melodic"].P4, undefined);
    assert.equal(loaded["BAD SCOPE"], undefined);
    assert.equal(loaded["notation-symbols:2"]["term:presto"][0], 4, "Gewicht wird auf das Maximum begrenzt");

    // Gewichtete Auswahl: Schwaches kommt deutlich öfter, in Prüfungen gleich verteilt
    appState.profile.reviewWeights = { [scope]: { M6: [4, today] } };
    const pool = ["P1", "M3", "P5", "M6"];
    const count = (n) => { let c = 0; for (let i = 0; i < n; i++) if (sb.pickWeightedReviewItem(scope, pool) === "M6") c++; return c / n; };
    const share = count(4000);
    assert.ok(share > 0.45 && share < 0.65, `Anteil des schwachen Elements: ${share}`); // erwartet 4/7 ≈ 0,57
    appState.exam = { active: true };
    const examShare = count(4000);
    appState.exam = null;
    assert.ok(examShare > 0.18 && examShare < 0.32, `Prüfung nicht gleich verteilt: ${examShare}`);

    // Prüfungsantworten verändern keine Gewichte
    appState.exam = { active: true };
    sb.noteSessionReviewAnswer({ reviewScope: scope, reviewKey: "P1" }, false, "M3");
    appState.exam = null;
    assert.equal(sb.getReviewWeight(scope, "P1"), 0);

    // Sicherung: Gewichte wandern mit; alte Sicherungen ohne Feld behalten die aktuellen
    const json = sb.exportUserProfileJSON();
    assert.ok(JSON.parse(json).profile.reviewWeights[scope].M6);
    appState.profile = sb.createDefaultProfile();
    sb.importUserProfileJSON(json);
    assert.ok(sb.getReviewWeight(scope, "M6") > 3.9);
    const oldBackup = JSON.parse(json);
    delete oldBackup.profile.reviewWeights;
    sb.importUserProfileJSON(JSON.stringify(oldBackup));
    assert.ok(sb.getReviewWeight(scope, "M6") > 3.9, "Import ohne Gewichte löscht die aktuellen");

    // Konto zurücksetzen leert Gewichte und Sitzungs-Gedächtnis
    sb.rememberSessionMistake(scope, "M6");
    sb.resetUserProfile();
    assert.equal(sb.getReviewWeight(scope, "M6"), 0);
    assert.equal(sb.getSessionReviewBucket(scope, false), null);

    appState.profile = profileBackup;
    sb.clearSessionReviewMemory();
  });

  runTest("Verwechslungen: Paare merken, abbauen, prüfen & sichern", () => {
    appState.exam = null;
    const profileBackup = appState.profile;
    const settingsBackup = { ...appState.settings };
    appState.profile = sb.createDefaultProfile();
    const scope = "interval-melodic";

    sb.noteSessionReviewAnswer({ reviewScope: scope, reviewKey: "M6" }, false, "m6");
    assert.equal(sb.getReviewConfusion(scope, "M6", "m6"), 1);
    assert.equal(sb.getReviewConfusion(scope, "m6", "M6"), 0, "Richtung bleibt erhalten");
    // Nur der erste Fehlversuch einer Aufgabe zählt
    const ex = { reviewScope: scope, reviewKey: "P4" };
    sb.noteSessionReviewAnswer(ex, false, "P5");
    sb.noteSessionReviewAnswer(ex, false, "P5");
    assert.equal(sb.getReviewConfusion(scope, "P4", "P5"), 1);
    // Treffer auf Anhieb beim Gesuchten baut seine Paare ab
    sb.noteSessionReviewAnswer({ reviewScope: scope, reviewKey: "M6" }, true);
    assert.equal(sb.getReviewConfusion(scope, "M6", "m6"), 0.5);
    // Prüfungen ändern nichts
    appState.exam = { active: true };
    sb.noteSessionReviewAnswer({ reviewScope: scope, reviewKey: "M3" }, false, "m3");
    appState.exam = null;
    assert.equal(sb.getReviewConfusion(scope, "M3", "m3"), 0);

    // Ungültige Paare werden weder gebildet noch geladen
    assert.equal(sb.getReviewConfusionPairKey("a>b", "c"), null);
    assert.equal(sb.getReviewConfusionPairKey("a", "a"), null);
    const today = sb.getReviewWeightDay();
    const loaded = sb.sanitizeReviewConfusions({
      [scope]: { "M6>m6": [2, today], "kaputt": [1, today], "a>a": [1, today], "P4>P5": [1, today - 30] }
    });
    assert.deepEqual(Object.keys(loaded[scope]), ["M6>m6"]);

    // Sicherung: Paare wandern mit; alte Sicherungen ohne Feld behalten die aktuellen
    const json = sb.exportUserProfileJSON();
    assert.ok(JSON.parse(json).profile.reviewConfusions[scope]["M6>m6"]);
    appState.profile = sb.createDefaultProfile();
    sb.importUserProfileJSON(json);
    assert.equal(sb.getReviewConfusion(scope, "M6", "m6"), 0.5);
    const oldBackup = JSON.parse(json);
    delete oldBackup.profile.reviewConfusions;
    sb.importUserProfileJSON(JSON.stringify(oldBackup));
    assert.equal(sb.getReviewConfusion(scope, "M6", "m6"), 0.5, "Import ohne Verwechslungen löscht die aktuellen");
    sb.resetUserProfile();
    assert.equal(sb.getReviewConfusion(scope, "M6", "m6"), 0);

    appState.profile = profileBackup;
    Object.assign(appState.settings, settingsBackup);
    sb.clearSessionReviewMemory();
  });

  _tier = "standard";
  t.suite("review");
  runTest("Gerade knifflig & Vergleichs-Drill", () => {
    appState.exam = null;
    const profileBackup = appState.profile;
    const settingsBackup = { ...appState.settings };
    const toastBackup = sb.showAppToast;
    const randomBackup = Math.random;
    const toasts = [];
    sb.showAppToast = (msg) => toasts.push(msg);
    try {
      appState.profile = sb.createDefaultProfile();
      const scope = "interval-melodic";
      const today = sb.getReviewWeightDay();
      appState.profile.reviewConfusions = {
        [scope]: { "M6>m6": [1.5, today], "m6>M6": [1, today], "P4>P5": [1, today] },
        "chord-inversions": { "inv0>inv9": [3, today] },      // nicht in einer Stufe → kein Hinweis
        "sing-interval": { "M6>m6": [3, today] }               // Nachsingen: in v1 ohne Hinweis
      };
      const spots = sb.getTrickySpots(3);
      assert.equal(spots.length, 1, "nur Paare ab der Mindest-Summe und mit gemeinsamer Stufe");
      assert.equal(spots[0].scope, scope);
      assert.deepEqual([...spots[0].keys], ["M6", "m6"], "häufiger verfehltes Element zuerst");
      assert.equal(spots[0].score, 2.5);
      assert.equal(sb.getTrickySpots(3, 3).length, 0);
      const labels = sb.getTrickySpotLabels(spots[0]);
      assert.ok(labels.a && labels.a !== "M6" && labels.exercise, "lesbare Bezeichnungen");

      // Stufe: aktuelle, falls beide drin sind – sonst die niedrigste passende
      appState.settings.mode = scope;
      appState.settings.intervalDifficulty = 3;
      assert.equal(sb.getFocusDrillLevel(scope, ["M6", "m6"]), 5);
      assert.equal(sb.getFocusDrillLevel(scope, ["P1", "M3"]), 1);
      appState.settings.intervalDifficulty = 4;
      assert.equal(sb.getFocusDrillLevel(scope, ["P1", "M3"]), 4);
      assert.equal(sb.getFocusDrillLevel("solfege-minor", ["Me", "Le"]), 11, "Moll-Solfège nur auf Moll-Stufen");
      assert.equal(sb.getFocusDrillLevel("cadence", ["V7", "V/V"]), 3);

      // Auswahl: bevorzugt ein Fokus-Element, nicht zweimal dasselbe hintereinander
      appState.focusDrill = { scope, keys: ["M6", "m6"], remaining: 2, lastKey: null };
      const pool = ["P1", "M3", "M6", "m6", "P5"];
      Math.random = () => 0;
      assert.equal(sb.pickFocusDrillKey(scope, pool, "M6"), "m6");
      assert.equal(sb.pickFocusDrillKey(scope, ["M6", "m6"], "M6"), "M6", "bei nur zwei Antworten auch die vorige");
      assert.equal(sb.pickFocusDrillKey("interval-harmonic", pool, null), null, "anderer Scope");
      assert.equal(sb.pickFocusDrillKey(scope, ["P1", "P5"], null), null, "nicht im Pool");
      assert.ok(["M6", "m6"].includes(sb.pickSessionReviewKey(scope, pool, null)), "greift über pickSessionReviewKey");
      Math.random = () => 0.99;
      assert.equal(sb.pickFocusDrillKey(scope, pool, null), null, "sonst normale Auswahl");
      appState.exam = { active: true };
      Math.random = () => 0;
      assert.equal(sb.pickFocusDrillKey(scope, pool, null), null, "nie in Prüfungen");
      appState.exam = null;

      // Ende nach der festgelegten Zahl gelöster Aufgaben, still bei Übungswechsel
      sb.noteFocusDrillSolved({ reviewScope: scope });
      assert.equal(appState.focusDrill.remaining, 1);
      sb.noteFocusDrillSolved({ reviewScope: scope });
      assert.equal(appState.focusDrill, null);
      assert.equal(toasts.length, 1);
      appState.focusDrill = { scope, keys: ["M6", "m6"], remaining: 5, lastKey: null };
      sb.noteFocusDrillSolved({ reviewScope: "chord-arp-up" });
      assert.equal(appState.focusDrill, null);
      assert.equal(toasts.length, 1);

      // Schalter „Fortschrittshinweise“ im Profil
      assert.equal(sb.createDefaultProfile().showProgressHints, true);
      assert.equal(sb.sanitizeUserProfile({ showProgressHints: false }).showProgressHints, false);
      assert.equal(sb.sanitizeUserProfile({}).showProgressHints, true);

      // Schalter „Beschreibungen auf Auswahlseiten“ (Standard: kompakt/aus) & kompakte Meta-Kürzung
      assert.equal(sb.createDefaultProfile().showCategoryDetails, false);
      assert.equal(sb.sanitizeUserProfile({ showCategoryDetails: true }).showCategoryDetails, true);
      assert.equal(sb.sanitizeUserProfile({ showCategoryDetails: "yes" }).showCategoryDetails, false);
      assert.equal(sb.sanitizeUserProfile({}).showCategoryDetails, false);
      assert.equal(sb.getCompactCategoryMeta("9 Stufen • Dur, Moll & Chromatisch"), "9 Stufen");
      assert.equal(sb.getCompactCategoryMeta("4 Stufen"), "4 Stufen");
      assert.equal(sb.getCompactCategoryMeta("Frei wählbar · alle 4 Spielarten"), "Frei wählbar");
      assert.equal(sb.getCompactCategoryMeta(""), "");
    } finally {
      Math.random = randomBackup;
      sb.showAppToast = toastBackup;
      appState.focusDrill = null;
      appState.profile = profileBackup;
      Object.assign(appState.settings, settingsBackup);
      sb.clearSessionReviewMemory();
    }
  });

  runTest("Hörvergleich-Übergang: Sitzungs-Gedächtnis, Schwächen-Gewichte und Verwechslungen bleiben unverändert", () => {
    const profileBackup = appState.profile;
    try {
      appState.profile = sb.createDefaultProfile();
      sb.clearSessionReviewMemory();
      const beforeWeak = JSON.stringify(appState.profile.weakItems);
      const beforeConf = JSON.stringify(appState.profile.confusions || {});
      const beforeTricky = JSON.stringify(sb.getTrickySpots());
      const first = sb.beginHearingComparisonAttempt("baseline");
      assert.ok(first.finish(Array(12).fill("minor")).ok);
      appState.profile.hearingComparisons.majorMinor.baseline.day -= 9;
      assert.ok(sb.saveUserProfile(appState.profile));
      const second = sb.beginHearingComparisonAttempt("followUp");
      assert.ok(second.finish(Array(12).fill("major")).ok);
      assert.equal(JSON.stringify(appState.profile.weakItems), beforeWeak);
      assert.equal(JSON.stringify(appState.profile.confusions || {}), beforeConf);
      assert.equal(JSON.stringify(sb.getTrickySpots()), beforeTricky);
    } finally {
      sb.clearSessionReviewMemory();
      appState.profile = profileBackup;
    }
  });

  runTest("Vergleichs-Drill: persönliche Rückmeldung nach Rangfolge, Überspringen-Schutz und Schalter", () => {
    const profileBackup = JSON.parse(JSON.stringify(appState.profile));
    const settingsBackup = { ...appState.settings };
    const toastBackup = sb.showAppToast;
    const toasts = [];
    sb.showAppToast = (msg) => toasts.push(msg);
    try {
      appState.profile = sb.createDefaultProfile();
      appState.settings.language = "de";
      const scope = "interval-melodic";

      // 1. Erst verwechselt, dann zweimal auf Anhieb erkannt (Rang 2)
      appState.focusDrill = {
        scope, keys: ["M6", "m6"], remaining: 3, total: 3, lastKey: null,
        solved: 0, firstTry: 0, pairSolved: 0, pairFirstTry: 0, results: {}, nodeKey: "interval-melodic:5"
      };
      sb.noteFocusDrillSolved({ reviewScope: scope, reviewKey: "m6", hadWrongAttempt: true });
      sb.noteFocusDrillSolved({ reviewScope: scope, reviewKey: "m6", hadWrongAttempt: false });
      sb.noteFocusDrillSolved({ reviewScope: scope, reviewKey: "m6", hadWrongAttempt: false });
      assert.match(toasts.at(-1), /zweimal auf Anhieb erkannt/);

      // 2. Überspringen unterbricht die Trefferfolge -> fällt auf sachliche Trefferbilanz zurück
      appState.focusDrill = {
        scope, keys: ["M6", "m6"], remaining: 2, total: 2, lastKey: null,
        solved: 0, firstTry: 0, pairSolved: 0, pairFirstTry: 0, results: {}, nodeKey: "interval-melodic:5"
      };
      sb.noteFocusDrillSolved({ reviewScope: scope, reviewKey: "m6", hadWrongAttempt: true });
      sb.noteFocusDrillSkipped({ reviewScope: scope, reviewKey: "m6" });
      sb.noteFocusDrillSolved({ reviewScope: scope, reviewKey: "m6", hadWrongAttempt: false });
      assert.ok(!/zweimal auf Anhieb/.test(toasts.at(-1)));
      assert.match(toasts.at(-1), /Auf Anhieb richtig: 1 von 2/);

      // 3. Alle Ziel-Paar-Aufgaben auf Anhieb (Rang 3)
      appState.focusDrill = {
        scope, keys: ["M6", "m6"], remaining: 3, total: 3, lastKey: null,
        solved: 0, firstTry: 0, pairSolved: 0, pairFirstTry: 0, results: {}, nodeKey: "interval-melodic:5"
      };
      sb.noteFocusDrillSolved({ reviewScope: scope, reviewKey: "M6", hadWrongAttempt: false });
      sb.noteFocusDrillSolved({ reviewScope: scope, reviewKey: "m6", hadWrongAttempt: false });
      sb.noteFocusDrillSolved({ reviewScope: scope, reviewKey: "M6", hadWrongAttempt: false });
      assert.match(toasts.at(-1), /alle 3 Aufgaben auf Anhieb gelöst/);

      // 4. Neu sichere Stufe im Drill (Rang 1) schlägt alle übrigen Ränge
      const fullBits = (1 << 20) - 1;
      const day = sb.getLevelStatsDay();
      const drillOn = nodeKey => ({
        scope, keys: ["M6", "m6"], remaining: 1, total: 1, lastKey: null,
        solved: 0, firstTry: 0, pairSolved: 0, pairFirstTry: 0, results: {}, nodeKey
      });
      const solveDrillTask = () => {
        sb.recordPracticeNodeResult(true, "interval-melodic:5");
        sb.noteFocusDrillSolved({ reviewScope: scope, reviewKey: "M6", hadWrongAttempt: false });
      };
      appState.profile.levelStats["interval-melodic:5"] = [19, fullBits >> 1, day - 1, 1, 0, 0, 0, 0];
      appState.focusDrill = drillOn("interval-melodic:5");
      const beforeChange = toasts.length;
      solveDrillTask();
      assert.match(toasts.at(-1), /Sitzt jetzt sicher: .*Aufwärts.* · /);
      assert.equal(toasts.length, beforeChange + 1, "der Wechsel steht nur im Abschluss-Hinweis");
      // Auffrischung im Drill bestanden; abgebrochen wird sie trotzdem genannt, einmal
      appState.profile.levelStats["interval-melodic:5"] = [22, fullBits, day, 2, 1, 0, day, 2];
      appState.focusDrill = drillOn("interval-melodic:5");
      sb.recordPracticeNodeResult(true, "interval-melodic:5");
      assert.equal(toasts.length, beforeChange + 1);
      sb.cancelFocusDrill();
      sb.cancelFocusDrill();
      assert.match(toasts.at(-1), /Aufgefrischt – sitzt weiter sicher/);
      assert.equal(toasts.length, beforeChange + 2);

      // 5. Schwieriger Drill ohne Ersttreffer -> respektvoller Standard-Hinweis
      appState.focusDrill = {
        scope, keys: ["M6", "m6"], remaining: 2, total: 2, lastKey: null,
        solved: 0, firstTry: 0, pairSolved: 0, pairFirstTry: 0, results: {}, nodeKey: ""
      };
      sb.noteFocusDrillSolved({ reviewScope: scope, reviewKey: "M6", hadWrongAttempt: true });
      sb.noteFocusDrillSolved({ reviewScope: scope, reviewKey: "m6", hadWrongAttempt: true });
      assert.equal(toasts.at(-1), "Vergleich geschafft – weiter wie gewohnt.");

      // 6. Fortschrittshinweise aus -> immer sachlicher Standard-Hinweis
      appState.profile.showProgressHints = false;
      const msgOff = sb.buildFocusDrillCompletionFeedback({
        scope, keys: ["M6", "m6"], solved: 4, firstTry: 4, pairSolved: 4, pairFirstTry: 4, results: {}
      });
      assert.equal(msgOff, "Vergleich geschafft – weiter wie gewohnt.");
      appState.profile.showProgressHints = true;

      // 7. Stiller Drill (Teil der Tagesrunde) zeigt keinen eigenen Toast
      const countBefore = toasts.length;
      appState.focusDrill = {
        scope, keys: ["M6", "m6"], remaining: 1, total: 1, silent: true, lastKey: null,
        solved: 0, firstTry: 0, pairSolved: 0, pairFirstTry: 0, results: {}, nodeKey: ""
      };
      sb.noteFocusDrillSolved({ reviewScope: scope, reviewKey: "M6", hadWrongAttempt: false });
      assert.equal(toasts.length, countBefore);
    } finally {
      appState.focusDrill = null;
      sb.showAppToast = toastBackup;
      appState.profile = profileBackup;
      Object.assign(appState.settings, settingsBackup);
    }
  });

  // 3. Rhythmus-Auswertung & Notations-/Akkord-Helfer
  // =====================================================
};
