// Lokale Übe-Erinnerungen: Planungs-Invarianten über zufällige Einstellungen, Zeitpunkte und
// Übungsverläufe – IDs 7101 ff. lückenlos, Termine streng aufsteigend in der Zukunft, nur gewählte Wochentage zur
// gewählten Uhrzeit, heute übersprungen nach heutigem Üben, Texte ohne Platzhalter und ohne direkte Wiederholung,
// nach zwei Wochen seltener. Dazu Inhalt der Texte (Auffrischen, Prüfung, Wochenziel, Pause) und Antipp-Ziele.
// Sanitizing, Capacitor-Wochentage und Terminbau prüft der Bestandstest, die Serialisierung paralleler
// syncLocalRemindersSchedule-Aufrufe der Audit-Test A-22.
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex } = t;

  t.suite("reminders");

  t.test("Erinnerungs-Plan (Fuzz): IDs lückenlos, Termine aufsteigend & in der Zukunft, nur gewählte Tage/Uhrzeit, Texte vollständig", { practiceStats: true, tier: "standard" }, (ctx) => {
    const state = ctx.resetAppState();
    const ID_BASE = getLex("REMINDER_NOTIFICATION_ID_BASE");
    const MAX = getLex("REMINDER_MAX_SCHEDULED_OCCURRENCES");
    const HORIZON = getLex("REMINDER_HORIZON_DAYS");
    const FULL = getLex("REMINDER_FULL_RHYTHM_DAYS");
    const LEAD = getLex("REMINDER_MIN_LEAD_MS");
    const problems = [];
    const runs = ctx.iterations({ fast: 15, standard: 150, deep: 1500 });
    let scheduled = 0;
    const bodies = new Set();
    for (let i = 0; i < runs; i++) {
      const lang = ctx.rng.pick(["de", "en", "fr", "pl"]);
      state.settings.language = lang;
      // Zeitpunkt über das Jahr inkl. Sommerzeit-Wochenenden, beliebige Uhrzeit
      const now = new Date(2026, ctx.rng.int(0, 11), ctx.rng.int(1, 28), ctx.rng.int(0, 23), ctx.rng.int(0, 59), ctx.rng.int(0, 59));
      ctx.clock.set(now.getTime());
      const days = [0, 1, 2, 3, 4, 5, 6].filter(() => ctx.rng() < 0.45);
      const time = `${String(ctx.rng.int(0, 23)).padStart(2, "0")}:${String(ctx.rng.int(0, 11) * 5).padStart(2, "0")}`;
      const prefs = { enabled: true, days, time };
      // Übungsverlauf: nie, gestern, heute, vor Wochen – mit/ohne Namen
      const stats = state.profile.achievements.stats;
      stats.practiceDays = [];
      const pattern = ctx.rng.pick(["never", "today", "yesterday", "weeksAgo", "streak"]);
      const keyFor = (offset) => sb.getLocalDateKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - offset, 12).getTime());
      if (pattern === "today") stats.practiceDays = [keyFor(0)];
      if (pattern === "yesterday") stats.practiceDays = [keyFor(1)];
      if (pattern === "weeksAgo") stats.practiceDays = [keyFor(ctx.rng.int(8, 40))];
      if (pattern === "streak") stats.practiceDays = [5, 4, 3, 2, 1].map(keyFor);
      state.profile.hasPracticed = pattern !== "never";
      state.profile.name = ctx.rng() < 0.5 ? ctx.rng.pick(["Mira", "Jo", "Ana-Lena"]) : "";
      const label = `#${i} ${lang} ${now.toString().slice(0, 21)} Tage [${days}] ${time} ${pattern}`;
      let list;
      try {
        list = sb.buildLocalReminderNotifications(prefs, sb.getCurrentReminderContext(now), { nowDate: now });
      } catch (err) {
        problems.push(`${label}: ${err.message}`);
        continue;
      }
      if (!days.length) {
        if (list.length) problems.push(`${label}: Termine ohne gewählte Tage`);
        continue;
      }
      const [hh, mm] = time.split(":").map(Number);
      const expectedCount = (() => {
        let n = 0;
        let last = -Infinity;
        for (let d = 0; d <= HORIZON; d++) {
          const at = new Date(now.getFullYear(), now.getMonth(), now.getDate() + d, hh, mm);
          if (!days.includes(at.getDay())) continue;
          if (d === 0 && (at.getTime() <= now.getTime() + LEAD || pattern === "today")) continue;
          if (d > FULL && d - last < 7) continue;
          last = d;
          n++;
        }
        return n;
      })();
      if (list.length !== expectedCount) problems.push(`${label}: ${list.length} Termine statt ${expectedCount}`);
      if (list.length > MAX) problems.push(`${label}: ${list.length} Termine, nur ${MAX} IDs werden gelöscht`);
      let prevAt = now.getTime();
      let prevBody = null;
      list.forEach((n, idx) => {
        const at = n.schedule && n.schedule.at;
        if (n.id !== ID_BASE + idx) problems.push(`${label}: ID ${n.id} an Position ${idx}`);
        if (!(at instanceof sb.Date || Object.prototype.toString.call(at) === "[object Date]")) { problems.push(`${label}: Termin ${idx} ohne Datum`); return; }
        if (!(at.getTime() > prevAt)) problems.push(`${label}: Termin ${idx} (${at}) nicht nach ${new Date(prevAt)}`);
        if (idx === 0 && at.getTime() <= now.getTime() + LEAD) problems.push(`${label}: erster Termin zu knapp`);
        if (!days.includes(at.getDay())) problems.push(`${label}: Termin an Wochentag ${at.getDay()}`);
        // Sommerzeit-Lücke (z. B. 02:30 am Umstellungstag) darf eine Stunde später liegen, sonst exakt
        const minutesOff = (at.getHours() * 60 + at.getMinutes()) - (hh * 60 + mm);
        if (minutesOff !== 0 && minutesOff !== 60) problems.push(`${label}: Termin ${idx} um ${at.getHours()}:${at.getMinutes()}`);
        if (pattern === "today" && sb.getLocalDateKey(at.getTime()) === keyFor(0)) problems.push(`${label}: heute geübt, trotzdem Erinnerung heute`);
        if (Math.round((at.getTime() - now.getTime()) / 86400000) > HORIZON + 1) problems.push(`${label}: Termin ${idx} jenseits des Horizonts`);
        if (typeof n.body !== "string" || !n.body.trim()) problems.push(`${label}: Termin ${idx} ohne Text`);
        else if (/\{[a-zA-Z]+\}|undefined|NaN|null/.test(n.body)) problems.push(`${label}: Platzhalter in „${n.body}“`);
        if (list.length > 2 && n.body === prevBody) problems.push(`${label}: gleicher Text zweimal hintereinander (${idx})`);
        if (n.schedule.allowWhileIdle !== true) problems.push(`${label}: allowWhileIdle fehlt`);
        prevAt = at.getTime();
        prevBody = n.body;
        scheduled++;
        bodies.add(n.body);
      });
      if (problems.length > 20) break;
    }
    assert.ok(scheduled > runs * 5, `nur ${scheduled} Termine geplant`);
    assert.ok(bodies.size > 30, `nur ${bodies.size} verschiedene Texte`);
    assert.deepStrictEqual(problems.slice(0, 20), [], problems.slice(0, 20).join("\n"));
  });

  t.test("Erinnerungen planen nur ungefähre Alarme (keine Berechtigung für exakte Alarme nötig)", { tier: "fast" }, async (ctx) => {
    ctx.resetAppState();
    ctx.dom();
    ctx.clock.set(new Date(2026, 11, 23, 12).getTime());
    const planned = [];
    sb.getLocalNotificationsPlugin = () => ({
      checkPermissions: async () => ({ display: "granted" }),
      schedule: async ({ notifications }) => { planned.push(...notifications); }
    });
    sb.saveReminderPrefs({ enabled: true, days: [1, 3, 5], time: "17:00" });
    const result = await sb.syncLocalRemindersSchedule();
    assert.strictEqual(result.ok, true);
    assert.ok(planned.length > 0);
    assert.ok(planned.every(n => n.isExactNotification === false && n.schedule.at instanceof Date));
  });

  const PREFS = { enabled: true, days: [1, 3, 5], time: "18:30" };
  const MONDAY = new Date(2026, 11, 7, 15); // Montag, 07.12.2026, 15:00
  const EVERY_DAY = { ...PREFS, days: [0, 1, 2, 3, 4, 5, 6] };
  const day = (date) => sb.getLevelStatsDay(date.getTime());
  const shift = (date, days) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days, 15);
  /** Geübtes Profil. levels: { stufe: [zuletzt geübt vor n Tagen, sicher, fällig in n Tagen] } */
  const practisedState = (ctx, levels = {}, now = MONDAY) => {
    const state = ctx.resetAppState();
    ctx.useFakeTimers();
    ctx.clock.set(now.getTime());
    state.settings.language = "de";
    state.profile.hasPracticed = true;
    state.profile.practice = { mode: "interval-melodic" };
    for (const [key, [ago, mastered, due]] of Object.entries(levels)) {
      state.profile.levelStats[key] = [24, 0xfffff, day(now) - ago, 2, mastered ? 1 : 0, 0, mastered ? day(now) + due : 0, 0];
    }
    return state;
  };
  const plan = (prefs = PREFS, now = MONDAY) => sb.buildLocalReminderNotifications(prefs, sb.getCurrentReminderContext(now));
  const allTexts = (now = MONDAY) => plan(EVERY_DAY, now).map(n => n.body);

  t.test("Erinnerungen werden nach zwei Wochen seltener und enden mit einem Abschied", { tier: "fast" }, (ctx) => {
    practisedState(ctx);
    const list = plan(EVERY_DAY);
    const offsets = list.map(n => day(n.schedule.at) - day(MONDAY));
    assert.deepEqual([...offsets], [...Array(15).keys(), 21, 28, 35, 42]);
    assert.match(list[list.length - 1].body, /vorerst meine letzte Erinnerung/);
    assert.equal(list.filter(n => /letzte Erinnerung/.test(n.body)).length, 1);
  });

  t.test("Auffrischen steht genau am ersten Termin nach dem Fällig-Tag im Text", { tier: "fast" }, (ctx) => {
    // Fällig am Donnerstag in 10 Tagen, gewählte Tage Mo/Mi/Fr: Freitag nennt es, vorher keiner
    practisedState(ctx, { "chord-arp-up:1": [4, true, 10] });
    const list = plan();
    const first = list.findIndex(n => /sichere Stufe wieder dran/.test(n.body));
    assert.equal(list[first].schedule.at.getDate(), 18);
    assert.match(list[first].body, /„Akkorde“ .* 3 Aufgaben/);
    assert.equal(list[first].extra.target, "category:chords");
    // Frisch geübt ruht die Stufe zwei Wochen, auch wenn der Termin schon da ist (wie in der App)
    practisedState(ctx, { "chord-arp-up:1": [0, true, 0] });
    assert.ok(plan(EVERY_DAY).filter(n => day(n.schedule.at) - day(MONDAY) < 14).every(n => !/wieder dran/.test(n.body)));
    // Ausgeschaltete Fortschrittshinweise gelten auch hier
    const state = practisedState(ctx, { "chord-arp-up:1": [20, true, -2] });
    assert.ok(allTexts().some(text => /wieder dran/.test(text)));
    state.profile.showProgressHints = false;
    assert.ok(allTexts().every(text => !/wieder dran|[Ss]ichere Stufe|Verwechseln/.test(text)));
  });

  t.test("Lob nur mit Grundlage: nicht bestandene Prüfungen bleiben unerwähnt", { tier: "fast" }, (ctx) => {
    const exam = (percent) => [{ id: "e", completedAt: shift(MONDAY, -1).getTime(), percent, totalQuestions: 10, categoryKey: "interval" }];
    const state = practisedState(ctx);
    state.profile.examHistory = exam(90);
    assert.match(plan()[0].body, /Prüfung „Intervalle“ bestanden/);
    state.profile.examHistory = exam(50);
    assert.ok(allTexts().every(text => !/Prüfung/.test(text)));
  });

  t.test("Keine Serien, Mengen oder Mahnungen in den Texten", { practiceStats: true, tier: "fast" }, (ctx) => {
    const state = practisedState(ctx, { "interval-melodic:1": [1, true, 13], "interval-melodic:2": [1, true, 13] });
    Object.assign(state.profile.achievements.stats, {
      solvedCount: 500, dailyRoundsCompleted: 40,
      practiceDays: [5, 4, 3, 2, 1].map(d => sb.getLocalDateKey(shift(MONDAY, -d).getTime()))
    });
    state.profile.weeklyGoalDays = 3;
    const seen = new Set();
    for (const lang of ["de", "en", "fr", "es", "it", "nl", "da", "no", "pl", "tr", "uk", "ur", "ar", "sv", "el", "fi", "pt", "ja", "cs", "ko", "hu"]) {
      state.settings.language = lang;
      for (let d = 0; d < 28; d++) allTexts(shift(MONDAY, d)).forEach(text => seen.add(text));
    }
    assert.ok(seen.size > 30, `nur ${seen.size} Texte`);
    for (const text of seen) {
      assert.ok(!/am Stück|in Folge|in a row|streak|500|\b40\b|wartet|waiting|nur noch|vermisst|miss(ed)? you/i.test(text), text);
      assert.ok(text.length <= 150, `zu lang für eine Mitteilung (${text.length}): ${text}`);
    }
  });

  t.test("Wochenziel: nur erreichbar genannt, geschafft wird es zur Zugabe", { practiceStats: true, tier: "fast" }, (ctx) => {
    const state = practisedState(ctx);
    state.profile.weeklyGoalDays = 4;
    const text = (weekDone, daysFromMonday) => {
      const info = { ...sb.getCurrentReminderContext(MONDAY), weekDone };
      return sb.getReminderWeeklyGoalMessage(info, { dateKey: sb.getLocalDateKey(shift(MONDAY, daysFromMonday).getTime()) })?.text;
    };
    assert.match(text(0, 0), /Neue Woche.*4 Übungstage/);
    assert.match(text(2, 4), /2 von 4 Tagen/);
    assert.equal(text(2, 6), undefined, "am Sonntag sind zwei fehlende Tage nicht mehr zu schaffen");
    assert.match(text(4, 6), /geschafft/);
    assert.match(text(4, 8), /Neue Woche/, "nächste Woche beginnt bei null");
  });

  t.test("Nach einer Pause: kein Aufholen, je Plan nur ein Wiedereinstieg", { tier: "fast" }, (ctx) => {
    practisedState(ctx, { "interval-melodic:1": [20, false, 0] });
    const list = plan();
    assert.match(list[0].body, /nichts aufholen|Länger nicht geübt/);
    assert.equal(list.filter(n => /nichts aufholen|Länger nicht geübt/.test(n.body)).length, 1);
    assert.ok(list.every(n => !/gestern|eine nacht/i.test(n.body)));
  });

  t.test("Wer täglich übt, bekommt jeden Tag eine andere Art von Text", { tier: "fast" }, (ctx) => {
    const seen = [];
    for (let d = 0; d < 12; d++) {
      const now = shift(MONDAY, d);
      practisedState(ctx, { "interval-melodic:1": [1, false, 0] }, now);
      seen.push(plan(EVERY_DAY, now)[0].body);
    }
    seen.forEach((text, i) => assert.notEqual(text, seen[i - 1]));
    assert.ok(new Set(seen).size >= 9, `nur ${new Set(seen).size} verschiedene Texte an 12 Tagen`);
  });

  t.test("Üben ohne Stufe und ohne Statistik (Einsingen, nur hören) lässt die Erinnerung heute aus", { tier: "fast" }, (ctx) => {
    for (const type of ["warmup-finished", "listening-session", "exercise-solved"]) {
      const state = practisedState(ctx);
      assert.equal(sb.getCurrentReminderContext(MONDAY).practicedToday, false);
      sb.recordAchievementEvent({ type });
      assert.equal(sb.getCurrentReminderContext(MONDAY).practicedToday, true, type);
      assert.equal(plan()[0].schedule.at.getDate(), 9);
      assert.ok(!JSON.stringify(state.profile).includes("2026-12-07"), "der Tag steht nicht im Profil");
      assert.equal(sb.getCurrentReminderContext(shift(MONDAY, 1)).practicedToday, false);
    }
  });

  t.test("Antippen führt zum Thema der Nachricht und bricht nichts Laufendes ab", { tier: "fast" }, (ctx) => {
    const state = practisedState(ctx);
    ctx.dom();
    const calls = [];
    sb.switchView = (view) => calls.push(view);
    sb.openCategoryPage = (category) => calls.push(`category:${category}`);
    sb.openDailyRoundStart = () => calls.push("round");
    sb.getOpenModalName = () => null;
    sb.isWelcomeOnboardingOpen = () => false;
    const open = (target) => { calls.length = 0; sb.openReminderTarget(target); return calls.join(" "); };
    assert.equal(open("round"), "home round");
    assert.equal(open("category:chords"), "category:chords");
    assert.equal(open("home"), "home");
    assert.equal(open(undefined), "home", "vor dem Update geplante Erinnerungen haben kein Ziel");
    assert.equal(open("category:gibtsnicht"), "home");
    state.profile.hasPracticed = false;
    assert.equal(open("round"), "home", "vor der ersten Aufgabe gibt es keine Tagesrunde");
    state.profile.hasPracticed = true;
    for (const key of ["exam", "dailyRound", "practiceMix"]) {
      state[key] = { active: true };
      assert.equal(open("round"), "", key);
      state[key] = null;
    }
    sb.getOpenModalName = () => "accountSheet";
    assert.equal(open("round"), "", "offene Fenster können Unfertiges enthalten");
    sb.getOpenModalName = () => null;

    // N-12: Laufende Mikrofon-, Audio- und Hilfs-Sitzungen nicht durch Deep-Link abbrechen
    const tuner = getLex("_tuner");
    const engine = getLex("audioEngine");
    const prevTunerRunning = tuner.running;
    const prevTunerStarting = tuner.starting;
    const prevDroneRunning = engine.isDroneGeneratorRunning;
    try {
      tuner.running = true;
      assert.equal(open("home"), "", "laufender Tuner geschützt");
      tuner.running = false;

      tuner.starting = true;
      assert.equal(open("home"), "", "startender Tuner geschützt");
      tuner.starting = false;

      sb.isPitchCaptureRunning = () => true;
      assert.equal(open("home"), "", "Sing-Mikrofon geschützt");
      sb.isPitchCaptureRunning = () => false;

      engine.isDroneGeneratorRunning = () => true;
      assert.equal(open("home"), "", "Bordun geschützt");
      engine.isDroneGeneratorRunning = () => false;

      state.metronome = { running: true };
      assert.equal(open("home"), "", "Metronom geschützt");
      state.metronome = { running: false };

      state.listenOnly = { active: true };
      assert.equal(open("home"), "", "Nur-Hören geschützt");
      state.listenOnly = { active: false };

      sb.isExerciseTutorialActive = () => true;
      assert.equal(open("home"), "", "Übungs-Tutorial geschützt");
      sb.isExerciseTutorialActive = () => false;

      assert.equal(open("home"), "home", "ohne aktive Sitzung öffnet das Ziel wieder normal");
    } finally {
      tuner.running = prevTunerRunning;
      tuner.starting = prevTunerStarting;
      engine.isDroneGeneratorRunning = prevDroneRunning;
    }
    // Jedes geplante Ziel ist bekannt
    practisedState(ctx, { "interval-melodic:1": [20, true, -2] });
    for (const n of plan(EVERY_DAY)) assert.match(n.extra.target, /^(home|round|category:[a-z]+)$/);
  });
};
