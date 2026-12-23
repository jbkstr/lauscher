// Lokale Übe-Erinnerungen (Paket 2): Planungs-Invarianten über zufällige Einstellungen, Zeitpunkte und
// Übungsverläufe – IDs 7101 ff. lückenlos, Termine streng aufsteigend in der Zukunft, nur gewählte Wochentage zur
// gewählten Uhrzeit, heute übersprungen nach heutigem Üben, Texte ohne Platzhalter und ohne direkte Wiederholung.
// Sanitizing, Capacitor-Wochentage und Beispielplan prüft der Bestandstest, die Serialisierung paralleler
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
        for (let d = 0; d <= HORIZON && n < MAX; d++) {
          const at = new Date(now.getFullYear(), now.getMonth(), now.getDate() + d, hh, mm);
          if (!days.includes(at.getDay())) continue;
          if (d === 0 && (at.getTime() <= now.getTime() + LEAD || pattern === "today")) continue;
          n++;
        }
        return n;
      })();
      if (list.length !== expectedCount) problems.push(`${label}: ${list.length} Termine statt ${expectedCount}`);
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
    assert.ok(bodies.size > 40, `nur ${bodies.size} verschiedene Texte`);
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
};
