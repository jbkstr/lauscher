/**
 * Zwei Profile zusammenführen (js/profile-merge.js): Beide Stände bleiben erhalten, und die Übungsstatistik zählt Geräte
 * zusammen, ohne etwas doppelt zu zählen, egal wie oft und in welcher Richtung Sicherungen geladen werden.
 */
"use strict";

const { scanValue } = require("./lib/invariants.js");

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  const plain = value => JSON.parse(JSON.stringify(value));
  const DAY = "2026-03-17";
  const stats = (profile) => profile.achievements.stats;
  const day = (profile, key = DAY) => [stats(profile).practiceDayCounts[key] || 0, stats(profile).practiceDaySeconds[key] || 0];

  t.suite("profile-merge");

  /** Gerät mit eigenem Speicher: use() macht es zum aktiven, damit Export und Import den echten Weg gehen */
  function createDevices(ctx, names) {
    const state = ctx.resetAppState();
    ctx.useFakeTimers();
    ctx.clock.set(`${DAY}T12:00:00`);
    sb.storePracticeStatsChoice(true);
    const key = getLex("PERSONAL_PROFILE_STORAGE_KEY");
    const stored = Object.fromEntries(names.map(n => [n, null]));
    let active = null;
    const use = (name) => {
      if (active) stored[active] = sb.localStorage.getItem(key);
      active = name;
      sb.notePersistedProfileRaw(null);
      if (stored[name]) sb.localStorage.setItem(key, stored[name]);
      else sb.localStorage.removeItem(key);
      state.profile = sb.loadUserProfile();
      return state.profile;
    };
    return {
      state,
      use,
      practise(name, tasks, ts = Date.parse(`${DAY}T12:00:00`)) {
        const s = stats(use(name));
        for (let i = 0; i < tasks; i++) {
          sb.addPracticeDayCount(s, 1, ts);
          sb.addPracticeDayLogEntry(s, { mode: "solfege", firstTry: i % 2 === 0 }, ts);
          s.solvedCount += 1;
        }
        sb.addPracticeDay(s, ts);
        sb.addPracticeDaySeconds(s, tasks * 10, ts);
        assert.ok(sb.saveUserProfile(state.profile));
      },
      backup(name) {
        use(name);
        return sb.exportUserProfileJSON();
      },
      load(name, json, merge = true) {
        use(name);
        const prepared = sb.prepareProfileImport(json);
        prepared.merge = merge;
        const result = sb.commitProfileImport(prepared);
        assert.equal(result.ok, true);
        return state.profile;
      },
      reload(name) {
        use(names.find(n => n !== name));
        return use(name);
      }
    };
  }

  t.test("Statistik: zwei Geräte zählen zusammen, wiederholtes Laden ändert nichts", { tier: "fast" }, (ctx) => {
    const d = createDevices(ctx, ["handy", "tablet"]);
    d.practise("handy", 10);
    d.practise("tablet", 15);
    const fromTablet = d.backup("tablet");
    assert.deepEqual(day(d.load("handy", fromTablet)), [25, 250]);
    assert.deepEqual(day(d.load("handy", fromTablet)), [25, 250], "dieselbe Datei noch einmal");
    // Hin und zurück: Das Tablet bekommt seinen eigenen Anteil nicht doppelt
    assert.deepEqual(day(d.load("tablet", d.backup("handy"))), [25, 250]);
    d.practise("tablet", 5);
    d.practise("handy", 1);
    assert.deepEqual(day(d.load("handy", d.backup("tablet"))), [31, 310]);
    assert.deepEqual(day(d.load("tablet", d.backup("handy"))), [31, 310]);
    const merged = d.reload("tablet");
    assert.equal(stats(merged).solvedCount, 31);
    assert.equal(stats(merged).bestPracticeDaySeconds, 310);
    assert.equal(stats(merged).practiceDayLog[DAY].modes.solfege[0], 31);
    assert.deepEqual(plain(stats(merged).practiceDays), [DAY]);
  });

  t.test("Statistik: drei Geräte über Umwege", { tier: "fast" }, (ctx) => {
    const d = createDevices(ctx, ["a", "b", "c"]);
    d.practise("a", 3);
    d.practise("b", 4);
    d.practise("c", 5);
    d.load("b", d.backup("a"));
    d.load("c", d.backup("b"));
    d.load("c", d.backup("a"));
    d.load("a", d.backup("c"));
    d.load("b", d.backup("c"));
    for (const name of ["a", "b", "c"]) assert.equal(day(d.use(name))[0], 12, name);
  });

  t.test("Statistik: nach „Ersetzen“ gehört der Stand dem anderen Gerät", { tier: "fast" }, (ctx) => {
    const d = createDevices(ctx, ["alt", "neu"]);
    d.practise("alt", 10);
    const first = d.backup("alt");
    d.load("neu", first, false);
    d.practise("neu", 4);
    assert.equal(day(d.load("alt", d.backup("neu")))[0], 14);
    // Eigene ältere Sicherung zurückladen, weiterüben und mit dem anderen Gerät zusammenführen
    d.load("alt", first, false);
    d.practise("alt", 2);
    assert.equal(day(d.load("alt", d.backup("neu")))[0], 16);
    assert.equal(day(d.load("neu", d.backup("alt")))[0], 16);
  });

  t.test("Statistik von vor Schema 35: gemeinsame Vergangenheit zählt einmal", { tier: "fast" }, (ctx) => {
    const d = createDevices(ctx, ["handy", "tablet"]);
    const old = (count) => JSON.stringify({ app: "Lauschebaer", version: 2, profile: { schemaVersion: 34, name: "Mira",
      achievements: { unlocked: {}, stats: { practiceDays: [DAY], practiceDayCounts: { [DAY]: count }, solvedCount: count } } } });
    d.load("handy", old(20), false);
    d.load("tablet", old(12), false);
    d.practise("handy", 3);
    d.practise("tablet", 5);
    assert.equal(day(d.load("handy", d.backup("tablet")))[0], 28);
    assert.equal(stats(d.load("tablet", d.backup("handy"))).solvedCount, 28);
    assert.equal(day(d.load("tablet", old(12)))[0], 28, "alte Datei ohne Herkunft");
  });

  t.test("Ohne Übungsstatistik: nichts davon kommt dazu, der Lernstand schon", { tier: "fast" }, (ctx) => {
    const d = createDevices(ctx, ["handy", "tablet"]);
    d.practise("tablet", 15);
    d.state.profile.levelStats = { "solfege:1": [20, 1023, 20500, 2, 1, 0, 20514, 0] };
    sb.saveUserProfile(d.state.profile);
    const json = d.backup("tablet");
    sb.storePracticeStatsChoice(false);
    const merged = d.load("handy", json);
    assert.deepEqual(day(merged), [0, 0]);
    assert.deepEqual(plain(merged.practiceShares), { id: "", devices: {} });
    assert.equal(merged.levelStats["solfege:1"][4], 1);
  });

  t.test("Löschen der Statistik entfernt auch ihre Herkunft, „Rückgängig“ bringt beides zurück", { tier: "fast" }, (ctx) => {
    const d = createDevices(ctx, ["handy", "tablet"]);
    d.practise("handy", 10);
    d.practise("tablet", 15);
    const json = d.backup("tablet");
    d.load("handy", json);
    d.backup("handy");
    const before = plain(d.state.profile.practiceShares);
    assert.ok(before.id && Object.keys(before.devices).length === 1);
    let undo = null;
    sb.showUndoToast = (_msg, fn) => { undo = fn; };
    sb.deletePracticeStats();
    assert.deepEqual(plain(d.state.profile.practiceShares), { id: "", devices: {} });
    undo();
    assert.deepEqual(plain(d.state.profile.practiceShares), before);
    assert.equal(day(d.load("handy", json))[0], 25);
  });

  t.test("Zwei Tabs: Lädt einer eine Sicherung, zählt der andere sie nicht als eigene Übung", { tier: "fast" }, (ctx) => {
    const d = createDevices(ctx, ["handy", "tablet"]);
    d.practise("handy", 10);
    d.practise("tablet", 15);
    const json = d.backup("tablet");
    const stale = plain(d.use("handy"));
    const merged = plain(d.load("handy", json));
    const tab = sb.mergeExternalProfileChanges(stale, merged);
    assert.equal(stats(tab).solvedCount, 25);
    assert.equal(sb.getOwnPracticeShare(tab).counts[DAY], 10);
  });

  t.test("Lernstand: bessere Stufe, alle Prüfungen in richtiger Reihenfolge, Hinweise und Wiederholungen", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const exam = (id, at) => ({ id, completedAt: at, categoryKey: Object.keys(getLex("EXAM_CATEGORY_LEVELS"))[0], levelId: "", percent: 90, totalQuestions: 10, correctCount: 9 });
    const base = Date.parse("2026-01-01T12:00:00");
    const local = { ...sb.createDefaultProfile(), name: "Mira", hasPracticed: true, modesRootHintSeen: true,
      levelStats: { "solfege:1": [20, 1023, 20500, 2, 1, 0, 20514, 0], "solfege:2": [3, 1, 20500, 1, 0, 0, 0, 0] },
      examHistory: Array.from({ length: 20 }, (_, i) => exam(`l${i}`, base + (40 - 2 * i) * 1000)),
      reviewWeights: { solfege: { do: [2, sb.getLevelStatsDay()] } } };
    const remote = { ...sb.createDefaultProfile(), name: "Anders", hasPracticed: true, chordRootHintSeen: true, notation: "intl",
      levelStats: { "solfege:1": [30, 1, 20600, 1, 0, 0, 0, 0], "solfege:2": [20, 1023, 20400, 2, 1, 0, 20414, 0], "melody:steps": [1, 1, 20400, 1, 0, 0, 0, 0] },
      examHistory: Array.from({ length: 20 }, (_, i) => exam(`r${i}`, base + (41 - 2 * i) * 1000)),
      reviewWeights: { solfege: { re: [1, sb.getLevelStatsDay()] } } };
    const before = plain([local, remote]);
    const { profile, skipped } = sb.mergeProfiles(local, remote);
    assert.deepEqual(plain([local, remote]), before, "beide Ausgangsprofile unverändert");
    assert.equal(skipped, 0);
    assert.equal(profile.name, "Mira");
    assert.equal(profile.notation, "de", "Einstellungen bleiben");
    assert.equal(profile.levelStats["solfege:1"][4], 1);
    assert.equal(profile.levelStats["solfege:2"][4], 1);
    assert.equal(profile.examHistory.length, 25);
    const times = Array.from(profile.examHistory, e => e.completedAt);
    assert.deepEqual(times, times.slice().sort((a, b) => b - a));
    assert.equal(profile.examHistory[0].id, "r0");
    assert.ok(profile.modesRootHintSeen && profile.chordRootHintSeen);
    assert.deepEqual(Object.keys(profile.reviewWeights.solfege).sort(), ["do", "re"]);
  });

  t.test("Mixe: spätere Änderung gilt, Gelöschtes aus der Vorgabe bleibt weg, Volles wird gemeldet", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const mix = (id, title, updatedAt) => ({ id, title, steps: [{ mode: "solfege", level: 1, limitType: "tasks", limitValue: 5 }], ...(updatedAt ? { updatedAt } : {}) });
    const profile = mixes => ({ ...sb.createDefaultProfile(), mixes });
    const titles = (a, b) => {
      const res = sb.mergeProfiles(profile(a), profile(b));
      return [Array.from(res.profile.mixes, m => m.title), res.skipped];
    };
    assert.deepEqual(titles([mix("m1", "Alt", 5)], [mix("m1", "Neu", 9), mix("m2", "Zweiter")]), [["Neu", "Zweiter"], 0]);
    assert.deepEqual(titles([mix("m1", "Neu", 9)], [mix("m1", "Alt", 5)]), [["Neu"], 0]);
    assert.deepEqual(titles([mix("m1", "Hier")], [mix("m1", "Dort")]), [["Hier", "Dort"], 0], "ohne Zeit bleiben beide");
    assert.deepEqual(titles([mix("m1", "Gleich")], [mix("m9", "Gleich")]), [["Gleich"], 0]);
    assert.deepEqual(titles([mix("m1", "Meiner")], sb.createDefaultMixes()), [["Meiner"], 0]);
    const full = Array.from({ length: getLex("MIXES_MAX") }, (_, i) => mix(`f${i}`, `Mix ${i}`));
    assert.equal(titles(full, [mix("m1", "Zu viel")])[1], 1);

    const both = sb.mergeProfiles(profile([mix("m1", "Hier")]), profile([mix("m1", "Dort")])).profile;
    assert.equal(sb.mergeProfiles(both, profile([mix("m1", "Dort")])).profile.mixes.length, 2, "wiederholt wächst nichts");
    assert.equal(sb.mergeProfiles(sb.createDefaultProfile(), sb.createDefaultProfile()).profile.metronomeProfiles.length, 3);
  });

  t.test("Eigene Themes: freier Platz, gleicher Name, voll", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const theme = (name, bgBase, updatedAt = 5) => ({ name, colors: { bgBase }, updatedAt });
    const withThemes = (...list) => ({ ...sb.createDefaultProfile(), customThemes: [0, 1, 2].map(i => list[i] || null) });
    const merge = (a, b) => {
      const res = sb.mergeProfiles(a, b);
      return [Array.from(res.profile.customThemes, x => x && x.name), res.skipped];
    };
    assert.deepEqual(merge(withThemes(theme("Meer", "#aaccee")), withThemes(theme("Wald", "#aaccaa"))), [["Meer", "Wald", null], 0]);
    assert.deepEqual(merge(withThemes(theme("Meer", "#aaccee")), withThemes(theme("Meer", "#aaccee"))), [["Meer", null, null], 0]);
    for (const name of ["Eigenes Theme 1", "1. saját téma"]) {
      assert.deepEqual(merge(withThemes(theme(name, "#aaccee")), withThemes(theme(name, "#aaccaa", 9))), [[name, name, null], 0], "Vorgabe-Name: beide bleiben");
    }
    assert.deepEqual(merge(withThemes(theme("A", "#aaccee"), theme("B", "#aaccee"), theme("C", "#aaccee")), withThemes(theme("D", "#aaccaa"))),
      [["A", "B", "C"], 1]);
  });

  t.test("Laden: Zusammenführen lässt Darstellung und Erinnerungen stehen und überlebt den Neustart", { tier: "fast" }, (ctx) => {
    const d = createDevices(ctx, ["handy", "tablet"]);
    d.practise("tablet", 2);
    d.state.settings.theme = "nacht";
    const json = JSON.parse(d.backup("tablet"));
    json.display = { ...json.display, language: "en", appearance: "dark" };
    json.reminders = { enabled: true, days: [1], time: "08:00" };
    d.practise("handy", 1);
    const visual = sb.localStorage.getItem(getLex("VISUAL_PREFS_STORAGE_KEY"));
    const reminders = sb.localStorage.getItem(getLex("REMINDER_PREFS_STORAGE_KEY"));
    const language = d.state.settings.language;
    d.load("handy", JSON.stringify(json));
    assert.equal(d.state.settings.language, language);
    assert.equal(sb.localStorage.getItem(getLex("VISUAL_PREFS_STORAGE_KEY")), visual);
    assert.equal(sb.localStorage.getItem(getLex("REMINDER_PREFS_STORAGE_KEY")), reminders);
    assert.equal(day(d.reload("handy"))[0], 3);
  });

  t.test("Lade-Fenster: Vorauswahl nach eigenem Stand, und die Wahl entscheidet", { tier: "fast" }, (ctx) => {
    const d = createDevices(ctx, ["handy", "tablet"]);
    const dom = ctx.dom();
    dom.el("welcomeOnboarding").classList.add("hidden");
    const merge = dom.el("profileImportModeMerge");
    d.practise("tablet", 15);
    const json = d.backup("tablet");
    d.use("handy");
    sb.openProfileImportConfirm(sb.prepareProfileImport(json));
    assert.equal(merge.checked, false, "ohne eigenen Stand");
    sb.cancelPendingProfileImport();
    d.practise("handy", 10);
    sb.openProfileImportConfirm({ ...sb.prepareProfileImport(json), fromRescueCopy: true });
    assert.equal(merge.checked, false, "Kopie eines beschädigten Profils");
    sb.cancelPendingProfileImport();
    sb.openProfileImportConfirm(sb.prepareProfileImport(json));
    assert.equal(merge.checked, true);
    sb.confirmPendingProfileImport();
    assert.equal(day(d.state.profile)[0], 25);
    sb.openProfileImportConfirm(sb.prepareProfileImport(json));
    sb.setProfileImportMode(false);
    sb.confirmPendingProfileImport();
    assert.equal(day(d.state.profile)[0], 15);
  });

  t.test("Fuzzing: 3 Geräte mit zufälligen Übungen, Sicherungen & Zusammenführen – keine Doppelzählung, Konvergenz, Idempotenz", { tier: "standard" }, (ctx) => {
    const names = ["a", "b", "c"];
    const days = ["2026-03-15", "2026-03-16", "2026-03-17"];
    const examCategory = Object.keys(getLex("EXAM_CATEGORY_LEVELS"))[0];
    const rounds = ctx.iterations({ fast: 2, standard: 8, deep: 35 });

    for (let round = 0; round < rounds; round++) {
      const d = createDevices(ctx, names);
      const backups = [];
      const expectedByDay = Object.fromEntries(days.map(k => [k, 0]));
      let expectedTotal = 0;
      let stamp = 1000;
      let seq = 0;

      const steps = ctx.rng.int(10, 22);
      for (let step = 0; step < steps; step++) {
        const who = ctx.rng.pick(names);
        const action = ctx.rng();
        if (action < 0.42) {
          const dayKey = ctx.rng.pick(days);
          const count = ctx.rng.int(1, 5);
          d.practise(who, count, Date.parse(`${dayKey}T12:00:00`));
          expectedByDay[dayKey] += count;
          expectedTotal += count;
        } else if (action < 0.62) {
          const profile = d.use(who);
          stamp += 100;
          seq += 1;
          const kind = ctx.rng.int(0, 3);
          if (kind === 0 && profile.mixes.length < getLex("MIXES_MAX")) {
            profile.mixes.push(sb.sanitizeMixEntry({
              id: `fuzz_${who}_${seq}`,
              title: `Mix ${who} ${seq}`,
              updatedAt: stamp,
              steps: [{ mode: "solfege", level: 1, limitType: "tasks", limitValue: 5 }]
            }));
          } else if (kind === 1) {
            const slot = ctx.rng.int(0, 2);
            if (!profile.customThemes[slot]) {
              profile.customThemes[slot] = sb.sanitizeCustomThemeEntry({
                name: `Theme ${who} ${seq}`,
                colors: { bgBase: `#${(0x224466 + seq * 17).toString(16).slice(0, 6)}` },
                updatedAt: stamp
              }, slot);
            }
          } else if (kind === 2) {
            const node = ctx.rng.pick(["solfege:1", "solfege:2", "interval-melodic:1"]);
            const mastered = ctx.rng() < 0.5 ? 1 : 0;
            profile.levelStats[node] = [10 + seq, 511, 20500, 1 + mastered, mastered, 0, mastered ? 20514 : 0, 0];
          } else {
            const next = { id: `ex_${who}_${seq}`, categoryKey: examCategory, levelId: "", completedAt: Date.parse("2026-03-17T12:00:00") + stamp, percent: ctx.rng.int(50, 100), totalQuestions: 10, correctCount: 8 };
            profile.examHistory = sb.sanitizeExamHistoryArray([next, ...profile.examHistory]);
          }
          assert.ok(sb.saveUserProfile(profile));
        } else if (action < 0.78) {
          backups.push(d.backup(who));
        } else if (backups.length > 0) {
          const snap = ctx.rng.pick(backups);
          d.load(who, snap, true);
        } else {
          const other = ctx.rng.pick(names.filter(n => n !== who));
          d.load(who, d.backup(other), true);
        }
      }

      // Vollständige Verteilung: alle Geräte führen ihre Stände zusammen
      for (let pass = 0; pass < 2; pass++) {
        for (const from of names) {
          const snap = d.backup(from);
          for (const to of names) {
            if (to !== from) d.load(to, snap, true);
          }
        }
      }

      const finalProfiles = names.map(name => plain(d.reload(name)));
      for (let i = 0; i < names.length; i++) {
        const p = finalProfiles[i];
        const label = `Runde ${round} (${names[i]}, Seed ${ctx.seed})`;
        assert.deepStrictEqual(scanValue(p, { label }), [], label);
        assert.equal(stats(p).solvedCount, expectedTotal, `${label}: solvedCount`);
        for (const dayKey of days) {
          assert.deepEqual(day(p, dayKey), [expectedByDay[dayKey], expectedByDay[dayKey] * 10], `${label}: ${dayKey}`);
          assert.equal(stats(p).practiceDayLog[dayKey]?.modes?.solfege?.[0] || 0, expectedByDay[dayKey], `${label}: log ${dayKey}`);
        }
        // Idempotenz & Unveränderlichkeit der Ausgangsprofile
        const beforeSelf = plain(p);
        const selfMerged = sb.mergeProfiles(p, p);
        assert.deepEqual(plain(p), beforeSelf, `${label}: Ausgangsprofil unverändert`);
        assert.equal(stats(selfMerged.profile).solvedCount, expectedTotal, `${label}: Idempotenz solvedCount`);
        assert.equal(selfMerged.profile.mixes.length, p.mixes.length, `${label}: Idempotenz mixes`);
        assert.equal(selfMerged.profile.examHistory.length, p.examHistory.length, `${label}: Idempotenz exams`);
      }

      // Konvergenz zwischen den Geräten: Statistik, Prüfungen und mastered-Level stimmen überall überein
      const refExams = finalProfiles[0].examHistory.map(e => e.id);
      const refMastered = Object.entries(finalProfiles[0].levelStats).filter(([, v]) => v[4] === 1).map(([k]) => k).sort();
      for (let i = 1; i < names.length; i++) {
        assert.deepEqual(finalProfiles[i].examHistory.map(e => e.id), refExams, `Runde ${round}: examHistory Konvergenz`);
        assert.deepEqual(Object.entries(finalProfiles[i].levelStats).filter(([, v]) => v[4] === 1).map(([k]) => k).sort(), refMastered, `Runde ${round}: mastered Konvergenz`);
      }
    }
  });
};
