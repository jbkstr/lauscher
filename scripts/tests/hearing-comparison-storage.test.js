/** Hörvergleich · Profilgrenzen, Abbruch, Speicherfehler, Sicherung und Wiederherstellung. */
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  t.suite("hearing-comparison");
  const key = getLex("PERSONAL_PROFILE_STORAGE_KEY");
  const plain = value => JSON.parse(JSON.stringify(value));
  const baseline = {
    day: 20808, planVersion: 1, variant: "A", order: [7, 3, 0, 10, 4, 9, 1, 8, 6, 11, 5, 2],
    answers: ["major", "minor", "minor", "major", "minor", "major", "minor", "minor", "minor", "major", "major", "minor"]
  };
  const followUp = { ...baseline, variant: "B", day: 20815, order: [...baseline.order].reverse() };
  const pair = { baseline, followUp };
  const stored = () => JSON.parse(sb.localStorage.getItem(key) || "{}").hearingComparisons;
  const answers = () => Array(12).fill("minor");

  function setup(ctx, series = null) {
    const state = ctx.resetAppState();
    ctx.clock.set(new Date(2026, 11, 21, 12).getTime());
    if (series) state.profile.hearingComparisons.majorMinor = plain(series);
    assert.ok(sb.saveUserProfile(state.profile));
    return state;
  }

  function blockWrite(blocked, fn) {
    const original = sb.localStorage.setItem;
    sb.localStorage.setItem = (k, value) => {
      if (k === blocked) throw new Error("QuotaExceededError");
      original(k, value);
    };
    try { return fn(); } finally { sb.localStorage.setItem = original; }
  }

  t.test("Nur vollständige, gültige und vergleichbare Reihen bleiben im Profil", { tier: "fast" }, ctx => {
    setup(ctx);
    const clean = data => plain(sb.sanitizeHearingComparisons(data));
    const extra = { ...baseline, score: 12, dayTime: 123, recording: "data:", mistakes: [7] };
    const raw = { other: pair, majorMinor: { baseline: extra, followUp, history: [pair] } };
    const result = sb.sanitizeHearingComparisons(raw);
    assert.deepStrictEqual(plain(result), { majorMinor: pair });
    assert.equal(sb.evaluateHearingComparison(result.majorMinor.baseline).score, 7);
    result.majorMinor.baseline.order[0] = 77;
    result.majorMinor.followUp.answers[0] = "minor";
    assert.equal(baseline.order[0], 7);
    assert.equal(followUp.answers[0], "major");
    for (const bad of [null, [], {}, ...[0, -1, 1.5, 1e12, "20808", NaN].map(day => ({ ...baseline, day })),
      { ...baseline, planVersion: 2 }, { ...baseline, variant: "X" },
      { ...baseline, order: Array(12).fill(1) }, { ...baseline, answers: answers().slice(1) },
      { ...baseline, answers: [...answers().slice(1), "__proto__"] }]) {
      assert.deepStrictEqual(clean({ majorMinor: { baseline: bad, followUp } }), {});
      assert.deepStrictEqual(clean({ majorMinor: { baseline, followUp: bad } }), { majorMinor: { baseline } });
    }
    for (const patch of [{ day: 20814 }, { variant: "A" }, { order: baseline.order }, { planVersion: 99 }]) {
      assert.deepStrictEqual(clean({ majorMinor: { baseline, followUp: { ...followUp, ...patch } } }), { majorMinor: { baseline } });
    }
    const future = sb.prepareProfileImport(JSON.stringify({
      schemaVersion: 12, name: "Test", hearingComparisons: { majorMinor: { baseline, followUp: { ...followUp, planVersion: 2 } } }
    }));
    assert.ok(future.meta.isNewer);
    assert.deepStrictEqual(plain(future.profile.hearingComparisons), { majorMinor: { baseline } });
  });

  t.test("Neustart ohne Teilstand, Abschlusstag nach Mitternacht, Tag 6/7 und spätere Rückkehr", { tier: "fast" }, ctx => {
    const state = setup(ctx);
    const before = plain(state.profile);
    const status = () => sb.getHearingComparisonStatus(state.profile.hearingComparisons.majorMinor);
    assert.equal(status().phase, "empty");
    assert.equal(sb.beginHearingComparisonAttempt("followUp"), null);
    assert.equal(sb.beginHearingComparisonAttempt("replace"), null);
    const partial = sb.beginHearingComparisonAttempt("baseline");
    assert.equal(partial.finish(answers().slice(1)).error, "invalid");
    partial.cancel();
    assert.equal(partial.finish(answers()).error, "stale");
    assert.deepStrictEqual(stored(), {});
    const first = sb.beginHearingComparisonAttempt("baseline");
    ctx.clock.set(new Date(2026, 11, 31, 23, 59).getTime());
    ctx.clock.advance(120000);
    assert.ok(first.finish(answers()).ok);
    assert.equal(first.finish(answers()).error, "stale");
    assert.equal(sb.beginHearingComparisonAttempt("baseline"), null);
    const day = sb.getLocalCalendarDayIndex(new Date(2027, 0, 1, 12).getTime());
    const series = state.profile.hearingComparisons.majorMinor;
    assert.equal(series.baseline.day, day);
    assert.equal(status().dueDay, day + 7);
    for (const d of [-2, 0, 6]) {
      ctx.clock.set(new Date(2027, 0, 1 + d, 23, 59).getTime());
      assert.equal(status().phase, "waiting");
      assert.equal(sb.beginHearingComparisonAttempt("followUp"), null);
      assert.deepStrictEqual(plain(sb.loadUserProfile().hearingComparisons.majorMinor), plain(series));
    }
    ctx.clock.set(new Date(2027, 0, 8, 0, 0).getTime());
    assert.equal(status().phase, "ready");
    const rolledBack = sb.beginHearingComparisonAttempt("followUp");
    ctx.clock.advance(-60000);
    assert.equal(rolledBack.finish(answers()).error, "invalid");
    assert.ok(!stored().majorMinor.followUp);
    ctx.clock.set(new Date(2027, 7, 8, 12).getTime());
    const second = sb.beginHearingComparisonAttempt("followUp");
    assert.notEqual(first.plan.variant, second.plan.variant);
    assert.ok(second.finish(answers()).ok);
    assert.equal(status().phase, "complete");
    assert.equal(sb.beginHearingComparisonAttempt("followUp"), null);
    assert.equal(stored().majorMinor.followUp.day, sb.getLocalCalendarDayIndex());
    assert.deepStrictEqual(plain(sb.loadUserProfile().hearingComparisons), stored());
    assert.deepStrictEqual(plain({ ...state.profile, hearingComparisons: {} }), before);
  });

  t.test("Speicherfehler behalten das Paar, Wiederholen übernimmt nur das ursprüngliche Ergebnis", { tier: "standard" }, ctx => {
    const state = setup(ctx, pair);
    const original = sb.localStorage.getItem(key);
    const notices = [];
    let undo;
    sb.showUndoToast = (_, action) => { undo = action; };
    const replacement = sb.beginHearingComparisonAttempt("replace", event => notices.push(event));
    const replies = answers();
    const failure = blockWrite(key, () => replacement.finish(replies));
    assert.equal(failure.error, "storage");
    assert.equal(undo, undefined);
    assert.equal(sb.localStorage.getItem(key), original);
    assert.deepStrictEqual(plain(state.profile.hearingComparisons.majorMinor), pair);
    replies[0] = "major";
    failure.run.answers[1] = "major";
    state.profile.name = "Mira";
    sb.saveUserProfile(state.profile);
    assert.deepStrictEqual(stored(), { majorMinor: pair });
    ctx.clock.advance(86400000);
    assert.equal(sb.runWithoutProfilePersist(failure.retry).error, "storage");
    assert.ok(failure.retry().ok);
    assert.equal(failure.retry().error, "stale");
    const replacementData = stored();
    assert.deepStrictEqual(replacementData.majorMinor.baseline.answers, answers());
    assert.equal(replacementData.majorMinor.baseline.day, 20808);
    assert.equal(replacementData.majorMinor.followUp, undefined);
    state.profile.name = "Ada";
    const failedUndo = blockWrite(key, undo);
    assert.equal(failedUndo.error, "storage");
    assert.deepStrictEqual(plain(state.profile.hearingComparisons), replacementData);
    assert.deepStrictEqual(stored(), replacementData);
    assert.ok(failedUndo.retry().restored);
    assert.deepStrictEqual(stored(), { majorMinor: pair });
    assert.equal(sb.loadUserProfile().name, "Ada");
    assert.equal(undo().error, "stale");
    assert.deepStrictEqual(notices.map(e => e.error || (e.restored ? "undo" : "saved")), ["storage", "storage", "saved", "storage", "undo"]);
  });

  t.test("Abbruch, Wechsel der Reihe und Profilwechsel entwerten ausstehende Aktionen", { tier: "standard" }, ctx => {
    const state = setup(ctx, pair);
    let undo;
    sb.showUndoToast = (_, fn) => { undo = fn; };
    const canceled = sb.beginHearingComparisonAttempt("replace");
    const failed = blockWrite(key, () => canceled.finish(answers()));
    canceled.cancel();
    assert.equal(failed.retry().error, "stale");
    assert.deepStrictEqual(stored(), { majorMinor: pair });
    const outdated = sb.beginHearingComparisonAttempt("replace");
    assert.ok(sb.beginHearingComparisonAttempt("replace").finish(answers()).ok);
    const undo1 = undo;
    assert.equal(outdated.finish(answers()).error, "stale");
    assert.ok(sb.beginHearingComparisonAttempt("replace").finish(answers()).ok);
    assert.equal(undo1().error, "stale");
    const inPlace = sb.beginHearingComparisonAttempt("replace");
    state.profile.hearingComparisons.majorMinor.baseline.day++;
    assert.equal(inPlace.finish(answers()).error, "stale");
    assert.equal(undo().error, "stale");
    const pending = sb.beginHearingComparisonAttempt("replace");
    state.profile = plain(state.profile);
    assert.equal(pending.finish(answers()).error, "stale");
  });

  t.test("Profil- und App-Reset, Import und Rollback trennen laufende Vergleiche", { tier: "standard" }, ctx => {
    const state = setup(ctx, pair);
    const backup = sb.exportUserProfileJSON();
    assert.equal(JSON.parse(backup).version, 2);
    assert.deepStrictEqual(JSON.parse(backup).profile.hearingComparisons, { majorMinor: pair });
    const pending = sb.beginHearingComparisonAttempt("replace");
    sb.resetUserProfile();
    assert.equal(pending.finish(answers()).error, "stale");
    assert.deepStrictEqual(stored(), {});
    assert.ok(sb.importUserProfileJSON(backup).ok);
    assert.deepStrictEqual(stored(), { majorMinor: pair });
    const legacy = JSON.parse(backup);
    legacy.profile.schemaVersion = 11;
    const currentProfile = state.profile;
    const original = sb.localStorage.getItem(key);
    let undo;
    sb.showUndoToast = (_, fn) => { undo = fn; };
    const attempt = sb.beginHearingComparisonAttempt("replace");
    const prepared = sb.prepareProfileImport(JSON.stringify(legacy));
    assert.deepStrictEqual(plain(prepared.profile.hearingComparisons), {}, "Kein Vergleich aus einem alten Schema");
    const rolledBack = blockWrite(getLex("CUSTOM_THEMES_STORAGE_KEY"), () => sb.commitProfileImport(prepared));
    assert.equal(rolledBack.error, "storage");
    assert.strictEqual(state.profile, currentProfile);
    assert.equal(sb.localStorage.getItem(key), original);
    assert.ok(attempt.finish(answers()).ok);
    const stale = sb.beginHearingComparisonAttempt("replace");
    assert.ok(sb.commitProfileImport(prepared).ok);
    assert.equal(undo().error, "stale");
    assert.equal(stale.finish(answers()).error, "stale");
    assert.deepStrictEqual(stored(), {});
    assert.ok(sb.importUserProfileJSON(backup).ok);
    const aborted = sb.beginHearingComparisonAttempt("replace");
    sb.performFullAppReset();
    assert.deepStrictEqual(plain(state.profile.hearingComparisons), {});
    assert.deepStrictEqual(plain(sb.loadUserProfile().hearingComparisons), {});
    assert.equal(aborted.finish(answers()).error, "stale");
  });

  t.test("Native Spiegelung enthält nur bestätigte Durchgänge und folgt Rückgängig", { tier: "standard" }, ctx => {
    const state = setup(ctx, { baseline });
    const timers = ctx.useFakeTimers();
    const writes = [];
    sb.getNativeMirrorFilesystem = () => ({
      writeFile: entry => writes.push(JSON.parse(JSON.parse(entry.data).profile).hearingComparisons)
    });
    ctx.clock.set(new Date(2026, 11, 28, 12).getTime());
    const attempt = sb.beginHearingComparisonAttempt("followUp");
    const failed = blockWrite(key, () => attempt.finish(answers()));
    assert.equal(failed.error, "storage");
    assert.deepStrictEqual(plain(state.profile.hearingComparisons), { majorMinor: { baseline } });
    timers.advance(250);
    assert.equal(writes.length, 0);
    assert.ok(failed.retry().ok);
    timers.advance(250);
    const complete = stored();
    assert.deepStrictEqual(writes.at(-1), complete);
    assert.ok(complete.majorMinor.followUp);
    let undo;
    sb.showUndoToast = (_, fn) => { undo = fn; };
    assert.ok(sb.beginHearingComparisonAttempt("replace").finish(answers()).ok);
    timers.advance(250);
    assert.equal(writes.at(-1).majorMinor.followUp, undefined);
    assert.ok(undo().ok);
    timers.advance(250);
    assert.deepStrictEqual(writes.at(-1), complete);
  });

  t.test("Zweites Thema (minorMajorThird) speichert, ersetzt und importiert unabhängig von Dur/Moll", { tier: "standard" }, ctx => {
    const state = setup(ctx, pair);
    let undoThirds = null;
    sb.showUndoToast = (_, fn) => { undoThirds = fn; };

    const firstThird = sb.beginHearingComparisonAttempt("baseline", null, "minorMajorThird");
    assert.ok(firstThird);
    assert.equal(firstThird.finish(Array(12).fill("major")).error, "invalid", "Dur/Moll-Antworten abgelehnt");
    assert.ok(firstThird.finish(Array(12).fill("minor3")).ok);
    assert.deepStrictEqual(plain(stored().majorMinor), pair, "Dur/Moll bleibt unberührt");
    assert.equal(stored().minorMajorThird.baseline.answers[0], "minor3");

    // 7 Tage später Folgeprobe für Terzen
    ctx.clock.advance(7 * 86400000);
    const secondThird = sb.beginHearingComparisonAttempt("followUp", null, "minorMajorThird");
    assert.ok(secondThird && secondThird.plan.variant !== firstThird.plan.variant);
    assert.ok(secondThird.finish(Array(12).fill("major3")).ok);
    const bothSaved = plain(stored());
    assert.ok(bothSaved.majorMinor.followUp && bothSaved.minorMajorThird.followUp);

    // Ersetzen + Rückgängig auf Terzen lässt Dur/Moll unberührt
    const rep = sb.beginHearingComparisonAttempt("replace", null, "minorMajorThird");
    assert.ok(rep.finish(Array(12).fill("minor3")).ok);
    assert.equal(stored().minorMajorThird.followUp, undefined);
    assert.deepStrictEqual(plain(stored().majorMinor), pair);
    assert.ok(undoThirds().restored);
    assert.deepStrictEqual(plain(stored()), bothSaved);

    // Export/Import und Warnung bei neuerer Planversion in minorMajorThird
    const backup = sb.exportUserProfileJSON();
    sb.resetUserProfile();
    assert.deepStrictEqual(stored(), {});
    assert.ok(sb.importUserProfileJSON(backup).ok);
    assert.deepStrictEqual(plain(stored()), bothSaved);
    const future = sb.prepareProfileImport(JSON.stringify({
      schemaVersion: 15, name: "Test",
      hearingComparisons: { minorMajorThird: { baseline: { ...bothSaved.minorMajorThird.baseline, planVersion: 2 } } }
    }));
    assert.ok(future.meta.isNewer);
    assert.deepStrictEqual(plain(future.profile.hearingComparisons), {});
  });
};
