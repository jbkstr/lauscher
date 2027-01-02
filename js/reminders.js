/**
 * Lauscher • Lokale Übe-Erinnerungen (native Android- & iOS-App)
 * - Nur sichtbar, wenn das Capacitor-Plugin LocalNotifications vorhanden ist (im Browser ausgeblendet).
 * - Einstellungen in localStorage (lauschebaer_reminder_prefs_v1); werden auch im Profil-Export mitgesichert.
 * - Fragt die Berechtigung erst an, wenn der Nutzer Erinnerungen aktiv einschaltet (Onboarding oder Einstellungen).
 * - Plant konkrete Termine (IDs ab 7101) im Voraus auf dem Gerät, ohne Cloud/Server. Die Texte laden ein statt zu
 *   mahnen, folgen dem Lernstand (Auffrischen, Verwechslungen, sichere Stufen, Wochenziel) und führen beim Antippen
 *   dorthin, wovon sie sprechen. Bleibt die App lange zu, werden sie seltener und hören auf.
 */
"use strict";

const REMINDER_PREFS_STORAGE_KEY = "lauschebaer_reminder_prefs_v1";
const REMINDER_NOTIFICATION_ID_BASE = 7101;
const REMINDER_MAX_SCHEDULED_OCCURRENCES = 21; // IDs 7101–7121 werden vor jedem neuen Plan gelöscht (iOS-Limit 64)
const REMINDER_HORIZON_DAYS = 42;              // bis zu 6 Wochen vorausplanen
const REMINDER_FULL_RHYTHM_DAYS = 14;          // so lange alle gewählten Tage, danach höchstens einmal pro Woche
const REMINDER_MIN_LEAD_MS = 60 * 1000;        // heute nicht planen, wenn Termin < 60 s entfernt
const REMINDER_CONTENT_REFRESH_DEBOUNCE_MS = 1500;
const REMINDER_DEFAULT_DAYS = [1, 3, 5];       // Montag, Mittwoch, Freitag (0 = Sonntag … 6 = Samstag)
const REMINDER_DEFAULT_TIME = "18:30";

let _localReminderPrefs = null;
let _localReminderStatusText = "";
let _localReminderStatusIsError = false;
let _localReminderActionBound = false;
let _localReminderScheduleTimer = null;
let _localReminderContentRefreshTimer = null;
let _localReminderLastSignature = "";
let _localReminderPracticedDay = "";           // nur im Arbeitsspeicher, siehe noteReminderPracticeToday()
let _localReminderSyncGen = 0;
let _localReminderSyncChain = Promise.resolve();

function createDefaultReminderPrefs() {
  return {
    enabled: false,
    days: [...REMINDER_DEFAULT_DAYS],
    time: REMINDER_DEFAULT_TIME
  };
}

function sanitizeReminderTime(raw) {
  const str = typeof raw === "string" ? raw.trim() : "";
  return /^([01]\d|2[0-3]):([0-5]\d)$/.test(str) ? str : REMINDER_DEFAULT_TIME;
}

function sanitizeReminderDays(raw) {
  if (!Array.isArray(raw)) return [...REMINDER_DEFAULT_DAYS];
  const unique = new Set();
  raw.forEach(d => {
    const n = Number(d);
    if (Number.isInteger(n) && n >= 0 && n <= 6) unique.add(n);
  });
  return Array.from(unique).sort((a, b) => a - b);
}

function sanitizeReminderPrefs(raw) {
  if (!raw || typeof raw !== "object") return createDefaultReminderPrefs();
  return {
    enabled: Boolean(raw.enabled),
    days: sanitizeReminderDays(raw.days),
    time: sanitizeReminderTime(raw.time)
  };
}

function parseReminderTime(timeStr) {
  const safe = sanitizeReminderTime(timeStr);
  const parts = safe.split(":");
  return {
    hour: parseInt(parts[0], 10),
    minute: parseInt(parts[1], 10)
  };
}

function formatReminderTime(hour, minute) {
  const h = ((Math.trunc(Number(hour)) % 24) + 24) % 24;
  const m = ((Math.trunc(Number(minute)) % 60) + 60) % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

/**
 * Verändert Stunde (0–23) oder Minute (in 5er-Schritten, 00–55) mit sauberem Überlauf.
 * Ungerade gespeicherte Minuten rasten beim nächsten Tipp sanft aufs nächste 5er-Raster ein.
 */
function stepReminderTime(timeStr, unit, delta) {
  const { hour, minute } = parseReminderTime(timeStr);
  const d = Math.trunc(Number(delta) || 0);
  if (d === 0) return formatReminderTime(hour, minute);
  if (unit === "hour") {
    return formatReminderTime(hour + d, minute);
  }
  if (unit === "minute") {
    const step = Math.max(1, Math.min(30, Math.abs(d)));
    let nextMin;
    if (d > 0) {
      nextMin = (Math.floor(minute / step) + 1) * step;
      if (nextMin >= 60) nextMin = 0;
    } else {
      nextMin = minute % step === 0 ? minute - step : Math.floor(minute / step) * step;
      if (nextMin < 0) nextMin = 60 - step;
    }
    return formatReminderTime(hour, nextMin);
  }
  return formatReminderTime(hour, minute);
}

/**
 * Rechnet JS-Wochentage (0 = Sonntag … 6 = Samstag) in das Capacitor-Format um
 * (1 = Sonntag … 7 = Samstag, entsprechend Java Calendar / iOS NSDateComponents).
 */
function jsWeekdayToCapacitorWeekday(jsDay) {
  const n = Number(jsDay);
  if (!Number.isInteger(n) || n < 0 || n > 6) return null;
  return n + 1;
}

/**
 * Wandelt einen lokalen Kalendertag-Schlüssel ("JJJJ-MM-TT") DST-sicher in eine fortlaufende Tageszahl um.
 */
function parseReminderDayKeyToUtcDay(key) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(key || ""));
  if (!m) return null;
  return Math.floor(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])) / 86400000);
}

function diffReminderDayKeys(laterKey, earlierKey) {
  const a = parseReminderDayKeyToUtcDay(laterKey);
  const b = parseReminderDayKeyToUtcDay(earlierKey);
  if (a == null || b == null) return null;
  return a - b;
}

function formatReminderLocalDateKey(dateObj) {
  if (typeof getLocalDateKey === "function") return getLocalDateKey(dateObj.getTime());
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

// ---------- STAND DER ÜBENDEN ----------

/** Kategorie einer Übung, z. B. "interval" ("" = unbekannt oder im Entdecker-Modus ausgeblendet) */
function getReminderCategory(modeOrNodeKey) {
  const rawMode = String(modeOrNodeKey || "").split(":")[0];
  const mode = rawMode === "rhythm-tap-read" ? "rhythm-tap" : rawMode;
  return isModeAllowedInExplorerMix(mode) ? MODE_CATEGORY_MAP[mode] || "" : "";
}

/** Kategorie der zuletzt gestarteten Übung */
function getReminderCurrentCategory() {
  if (!state?.profile || state.profile.hasPracticed === false) return "";
  return getReminderCategory(state.profile.practice?.mode || state.settings?.mode);
}

/**
 * „Gerade knifflig“ mit derselben Schwelle wie auf der Startseite. Verwechslungen klingen ab, deshalb sagt
 * daysValid, wie viele Tage der Hinweis dort noch zu sehen ist.
 */
function getReminderTrickyPair() {
  const spot = isProgressHintsEnabled() ? getTrickySpots(1, TRICKY_HOME_MIN_SCORE)[0] : null;
  const labels = spot ? getTrickySpotLabels(spot) : null;
  if (!labels) return null;
  return {
    text: getTrickySpotPairText(labels),
    daysValid: Math.floor(REVIEW_WEIGHT_HALF_LIFE_DAYS * Math.log2(spot.score / TRICKY_HOME_MIN_SCORE))
  };
}

/**
 * Ab welchem Tag je Kategorie eine sichere Stufe zum Auffrischen ansteht, frühester zuerst: [{ category, day }].
 * Auch künftige Tage, damit eine Wochen vorher geplante Erinnerung zum richtigen Zeitpunkt darauf hinweist.
 */
function getReminderRefreshPlan(today) {
  const all = state?.profile?.levelStats;
  if (!all || !isProgressHintsEnabled()) return [];
  const focused = getFocusedHomeCategories(state.profile);
  const firstDays = new Map();
  for (const [nodeKey, rec] of Object.entries(all)) {
    if (!Array.isArray(rec) || rec[4] !== 1 || !(rec[6] > 0)) continue;
    const category = getReminderCategory(nodeKey);
    if (!category || (focused.size > 0 && !focused.has(category))) continue;
    if (isPracticeNodeSuperseded(nodeKey, all, today)) continue;
    // Gleiche Bedingung wie isNodeRefreshNeeded()
    const day = rec[7] > 0 ? rec[6] : Math.max(rec[6], rec[2] + NODE_REFRESH_IDLE_DAYS);
    if (!(firstDays.get(category) <= day)) firstDays.set(category, day);
  }
  return [...firstDays].map(([category, day]) => ({ category, day })).sort((a, b) => a.day - b.day);
}

/** Kategorien mit den meisten sicheren Stufen: [{ category, count }]. Zählt wie die Meilensteine. */
function getReminderMasteredTopics() {
  if (!isProgressHintsEnabled()) return [];
  const counts = new Map();
  getMasteredLevels().forEach(({ mode }) => {
    const category = getReminderCategory(mode);
    if (category) counts.set(category, (counts.get(category) || 0) + 1);
  });
  return [...counts].map(([category, count]) => ({ category, count })).sort((a, b) => b.count - a.count).slice(0, 3);
}

/**
 * Sammelt alle Übungstage ("JJJJ-MM-TT") bis einschließlich todayKey aus der Übungsstatistik (Tages-Liste,
 * Tages-Zähler, Tages-Protokoll), sortiert und eindeutig. Prüfungen zählen nicht: Aus ihnen ließen sich sonst
 * Übungstage für Zeiten ableiten, in denen die Statistik aus war.
 */
function getReminderPracticeDays(stats, todayKey) {
  const set = new Set();
  const addKey = (k) => {
    if (typeof k === "string" && /^\d{4}-\d{2}-\d{2}$/.test(k) && (!todayKey || k <= todayKey)) {
      set.add(k);
    }
  };
  if (Array.isArray(stats?.practiceDays)) {
    stats.practiceDays.forEach(addKey);
  }
  if (stats?.practiceDayCounts && typeof stats.practiceDayCounts === "object") {
    for (const [k, cnt] of Object.entries(stats.practiceDayCounts)) {
      if ((Number(cnt) || 0) > 0) addKey(k);
    }
  }
  if (stats?.practiceDayLog && typeof stats.practiceDayLog === "object") {
    Object.keys(stats.practiceDayLog).forEach(addKey);
  }
  return Array.from(set).sort();
}

/**
 * Letzter Tag mit Übung, abgelesen am Lernfortschritt (Stand je Stufe, letzte Tagesrunde, Prüfungen). Damit passen
 * Erinnerungen auch ohne Übungsstatistik und kommen nicht am Tag einer Übung.
 */
function getReminderLastProgressDay(stats, examHistory, todayKey) {
  const days = [
    stats?.lastDailyRoundDay,
    ...Object.values(state?.profile?.levelStats || {}).map(rec => Array.isArray(rec) ? formatDailyRoundDayKey(rec[2]) : ""),
    ...(Array.isArray(examHistory) ? examHistory : []).map(entry => entry?.completedAt ? getLocalDateKey(entry.completedAt) : "")
  ].filter(day => /^\d{4}-\d{2}-\d{2}$/.test(day || "") && day <= todayKey);
  return days.sort().pop() || "";
}

/** Kategorie, in der an diesem Tag wirklich geübt wurde ("" = nicht feststellbar) */
function getReminderCategoryOfDay(dayKey) {
  const day = parseReminderDayKeyToUtcDay(dayKey);
  if (day === null) return "";
  const categories = Object.entries(state?.profile?.levelStats || {})
    .filter(([, rec]) => Array.isArray(rec) && rec[2] === day)
    .map(([nodeKey]) => getReminderCategory(nodeKey))
    .filter(Boolean);
  const current = getReminderCurrentCategory();
  return categories.includes(current) ? current : categories[0] || "";
}

/**
 * Merkt sich nur im Arbeitsspeicher, dass heute geübt wurde. Einsingen, „Heute nur hören“ und Übungen ohne Stufe
 * hinterlassen ohne Übungsstatistik keinen Tag im Profil, die Erinnerung am Abend soll trotzdem ausbleiben.
 */
function noteReminderPracticeToday() {
  const todayKey = getLocalDateKey(Date.now());
  if (_localReminderPracticedDay === todayKey) return;
  _localReminderPracticedDay = todayKey;
  scheduleLocalRemindersContentRefresh();
}

/** Ausgeschaltete Übungsstatistik: Was früher gespeichert wurde, ist nicht mehr aktuell und bleibt außen vor */
function getReminderStats() {
  const savedStats = state?.profile?.achievements?.stats || {};
  return isPracticeStatsEnabled() ? savedStats : { lastDailyRoundDay: savedStats.lastDailyRoundDay };
}

/** Letzter Tag mit Übung ("" = keiner bekannt), auch für die Begrüßung nach einer Pause (js/home-return.js) */
function getLastPracticeDay(todayKey) {
  const stats = getReminderStats();
  return [
    getReminderPracticeDays(stats, todayKey).pop() || "",
    getReminderLastProgressDay(stats, state?.profile?.examHistory, todayKey),
    _localReminderPracticedDay === todayKey ? todayKey : ""
  ].sort().pop();
}

function getCurrentReminderContext(nowDate = new Date()) {
  const todayKey = formatReminderLocalDateKey(nowDate);
  const stats = getReminderStats();
  const examHistory = Array.isArray(state?.profile?.examHistory) ? state.profile.examHistory : [];

  const practiceDays = getReminderPracticeDays(stats, todayKey);
  const lastPracticeDay = getLastPracticeDay(todayKey);
  // Nur bestandene Prüfungen nennen: Lob ohne Grundlage hilft nicht. Kombi-Prüfungen haben kein eigenes Thema.
  const passedExam = examHistory.find(entry => entry?.completedAt && getLocalDateKey(entry.completedAt) === lastPracticeDay
    && isExamPassed(entry.percent) && entry.categoryKey !== "mixed");

  const week = getCurrentWeekPracticeStats(nowDate, practiceDays);
  return {
    nowDate,
    todayKey,
    userName: getProfileUserName(true),
    hasPracticed: state?.profile?.hasPracticed !== false,
    practicedToday: lastPracticeDay === todayKey,
    lastPracticeDay,
    lastPracticeCategory: getReminderCategoryOfDay(lastPracticeDay),
    passedExamCategory: passedExam?.categoryKey || "",
    currentCategory: getReminderCurrentCategory(),
    trickyPair: getReminderTrickyPair(),
    refreshPlan: getReminderRefreshPlan(parseReminderDayKeyToUtcDay(todayKey)),
    masteredTopics: getReminderMasteredTopics(),
    weeklyGoal: isProgressHintsEnabled() ? getWeeklyGoalDays() : 0,
    weekDone: week.practicedCount,
    weekStartKey: week.days[0].key,
    roundMinutes: getDailyRoundMinutes(getDailyRoundLength())
  };
}

// ---------- TEXTE ----------
// Leitlinien (Einzelheiten: .claude/rules/native-apps.md):
// - Einladen statt mahnen: Niemand wartet, nichts geht verloren, es gibt nichts aufzuholen.
// - Rückmeldung nennt Können (sichere Stufen, bestandene Prüfung), nie Mengen oder Tage in Folge.
// - Nur behaupten, was der gespeicherte Stand hergibt. Der Text wird bis zu sechs Wochen vorher geschrieben.
// - Der Tipp führt dorthin, wovon der Text spricht: "home", "round" (Tagesrunde) oder "category:<schlüssel>".

function createReminderMessage(text, target = "round") {
  return { text, target };
}

function createReminderCategoryMessage(category, buildText) {
  return createReminderMessage(buildText(getCategoryTitle(category)), `category:${category}`);
}

/** Vor der ersten Aufgabe: kleinster Schritt, Fehler gehören dazu */
function buildReminderFirstMessages() {
  return [
    createReminderMessage(tr(
      "Deine erste Hörrunde darf winzig sein: Play tippen, zuhören, raten. Fehler gehören dazu.",
      "Your first listening round can be tiny: tap Play, listen, take a guess. Mistakes are part of it."
    ), "home"),
    createReminderMessage(tr(
      "Neugierig, was du schon hörst? Probier eine einzige Aufgabe, mehr muss es nicht sein.",
      "Curious what you can already hear? Try a single task, that's all it takes."
    ), "home")
  ];
}

/** Am Tag nach dem Üben: Erinnern mit Abstand festigt mehr als sofortiges Wiederholen */
function buildReminderNextDayMessages(ctx) {
  const list = [createReminderMessage(tr(
    "Gestern geübt, heute kurz wiederholt: Mit etwas Abstand bleibt Gehörtes besser hängen.",
    "Practiced yesterday, a short repeat today: with a little space in between, sounds stick better."
  ))];
  if (ctx.lastPracticeCategory) {
    list.unshift(createReminderCategoryMessage(ctx.lastPracticeCategory, topic => tf(
      "Eine Nacht später: Was ist von „{topic}“ hängen geblieben? Ein paar Aufgaben zeigen es dir.",
      "One night later: how much of “{topic}” has stuck? A few tasks will tell you.",
      { topic }
    )));
  }
  return list;
}

function buildReminderExamMessage(category) {
  return createReminderMessage(tf(
    "Gestern hast du die Prüfung „{topic}“ bestanden. Heute darf es etwas Leichtes sein, zum Beispiel „Heute nur hören“.",
    "You passed the “{topic}” exam yesterday. Today can be something light, like “Just listening today”.",
    { topic: getCategoryTitle(category) }
  ));
}

/** Eine sichere Stufe steht zum Auffrischen an (wachsende Abstände, js/categories.js) */
function buildReminderRefreshMessage(category) {
  return createReminderCategoryMessage(category, topic => tf(
    "Bei „{topic}“ ist eine sichere Stufe wieder dran. {n} Aufgaben genügen zum Auffrischen.",
    "A mastered level in “{topic}” is due again. {n} tasks are enough to refresh it.",
    { topic, n: NODE_REFRESH_CHECK_TASKS }
  ));
}

/** Nach einer Woche und mehr: Wiedereinstieg ohne Aufholen */
function buildReminderComebackMessages() {
  return [
    createReminderMessage(tr(
      "Du musst nichts aufholen. Fang einfach mit etwas Vertrautem an.",
      "There's nothing to catch up on. Just start with something familiar."
    )),
    createReminderMessage(tr(
      "Länger nicht geübt? Vieles kommt schneller zurück, als du denkst. Eine kurze Runde reicht zum Ankommen.",
      "Been a while? Much of it comes back faster than you'd think. One short round is enough to settle in."
    ))
  ];
}

/** Letzte Erinnerung des Plans: sagt offen, dass es jetzt still wird */
function buildReminderFarewellMessage() {
  return createReminderMessage(tr(
    "Das ist vorerst meine letzte Erinnerung. Wenn du Lauscher wieder öffnest, melde ich mich an deinen Tagen zurück.",
    "This is my last reminder for now. Open Lauscher again and I'll be back on your chosen days."
  ), "home");
}

/** Wochenziel: Stand der Woche, in der die Erinnerung erscheint. Ist es nicht mehr zu schaffen, bleibt es unerwähnt. */
function getReminderWeeklyGoalMessage(ctx, slot) {
  const goal = ctx.weeklyGoal;
  const daysIntoPlan = goal > 0 ? diffReminderDayKeys(slot.dateKey, ctx.weekStartKey) : null;
  if (daysIntoPlan === null || daysIntoPlan < 0) return null;
  const weekday = daysIntoPlan % 7;
  // In späteren Wochen wurde bis dahin nicht geübt, sonst wäre der Plan neu geschrieben
  const done = daysIntoPlan < 7 ? ctx.weekDone : 0;
  if (done >= goal) {
    return createReminderMessage(tf(
      "Dein Wochenziel ({goal} Tage) ist geschafft. Alles Weitere ist Zugabe.",
      "You've reached your weekly goal ({goal} days). Anything more is an encore.",
      { goal }
    ));
  }
  if (goal - done > 7 - weekday) return null;
  if (done > 0) {
    return createReminderMessage(tf(
      "Dein Wochenziel steht bei {done} von {goal} Tagen. Passt heute eine kurze Runde?",
      "Your weekly goal stands at {done} of {goal} days. Would a short round fit in today?",
      { done, goal }
    ));
  }
  return weekday <= 2 ? createReminderMessage(tf(
    "Neue Woche, neuer Anfang: {goal} Übungstage hast du dir vorgenommen. Verteil sie, wie es dir passt.",
    "New week, fresh start: you're aiming for {goal} practice days. Spread them however it suits you.",
    { goal }
  )) : null;
}

function buildReminderProgressMessages(ctx, slot) {
  const mastered = ctx.masteredTopics.map(({ category, count }) => createReminderCategoryMessage(category, topic => count === 1
    ? tf(
        "Bei „{topic}“ hast du eine Stufe sicher im Ohr. Worauf hast du als Nächstes Lust?",
        "You've mastered a level in “{topic}”. What would you like to try next?",
        { topic }
      )
    : tf(
        "Sichere Stufen bei „{topic}“: {n}. Worauf hast du als Nächstes Lust?",
        "Mastered levels in “{topic}”: {n}. What would you like to try next?",
        { topic, n: count }
      )));
  return [getReminderWeeklyGoalMessage(ctx, slot), ...mastered].filter(Boolean);
}

/** Passend zum eigenen Lernstand: gestern Geübtes, fälliges Auffrischen, Verwechslungen, aktuelles Thema */
function buildReminderLearningMessages(ctx, slot) {
  const list = slot.daysSinceLastPractice === 1 ? buildReminderNextDayMessages(ctx) : [];
  ctx.refreshPlan.filter(({ day }) => day <= slot.day).forEach(({ category }) => list.push(buildReminderRefreshMessage(category)));
  if (ctx.trickyPair && slot.daysFromNow <= ctx.trickyPair.daysValid) {
    list.push(createReminderMessage(tf(
      "Zum Verwechseln ähnlich: {pair}. Ein kurzer Vergleich hilft beim Unterscheiden.",
      "Easy to mix up: {pair}. A quick comparison helps you tell them apart.",
      { pair: ctx.trickyPair.text }
    ), "home"));
  }
  if (ctx.currentCategory) {
    list.push(createReminderCategoryMessage(ctx.currentCategory, topic => tf(
      "Lust auf eine kurze Runde „{topic}“?",
      "Fancy a short round of “{topic}”?",
      { topic }
    )));
  }
  return list;
}

/** Kleine Höraufgaben, die schon beim Lesen wirken, auch wenn die App zu bleibt */
function buildReminderListeningPrompts() {
  return [
    createReminderMessage(tr(
      "Kleine Höraufgabe: Welcher Klang um dich herum ist gerade der tiefste?",
      "A little listening task: which sound around you is the lowest right now?"
    )),
    createReminderMessage(tr(
      "Welches Lied hast du im Kopf? Summ die letzte Zeile: Kommt sie zur Ruhe oder bleibt sie offen?",
      "Which song is in your head? Hum its last line: does it come to rest or stay open?"
    )),
    createReminderMessage(tr(
      "Klopf einen ruhigen Puls und zähl bis acht. Bleibt er gleichmäßig?",
      "Tap a calm pulse and count to eight. Does it stay even?"
    )),
    createReminderMessage(tr(
      "Achte auf das nächste Geräusch: Steigt es, fällt es oder bleibt es gleich hoch?",
      "Listen for the next sound you hear: does it rise, fall or stay at the same pitch?"
    ))
  ];
}

/** Einladungen mit ehrlicher Dauer, freier Wahl und einem festen Platz im Alltag */
function buildReminderInvitations(ctx) {
  const list = [
    createReminderMessage(tf(
      "Deine Tagesrunde dauert rund {n} Minuten. Passt sie gerade?",
      "Your daily round takes about {n} minutes. Does it fit right now?",
      { n: ctx.roundMinutes }
    )),
    createReminderMessage(tr(
      "Etwas Vertrautes oder etwas Neues? Heute entscheidest du.",
      "Something familiar or something new? It's your call today."
    ), "home"),
    createReminderMessage(tr(
      "Tipp: Häng deine Tagesrunde an etwas Festes, etwa nach dem Frühstück oder vor dem Instrument. So wird sie leichter zur Gewohnheit.",
      "Tip: link your daily round to something fixed, like after breakfast or before you play. That makes it easier to become a habit."
    )),
    createReminderMessage(tr(
      "Gerade unpassend? Such dir einen Moment, der heute ohnehin kommt, zum Beispiel nach dem Essen.",
      "Not a good time? Pick a moment that's coming up today anyway, like after your next meal."
    )),
    createReminderMessage(tr(
      "Kurz und öfter hilft deinem Gehör mehr als lang und selten. Heute eine kurze Runde?",
      "Short and often helps your ear more than long and rarely. A short round today?"
    ))
  ];
  if (LISTENING_PAUSE_ENABLED) {
    list.push(createReminderMessage(tr(
      "Keine Lust auf Aufgaben? In der Tagesrunde gibt es auch „Heute nur hören“.",
      "Not in the mood for tasks? The daily round also offers “Just listening today”."
    )));
  }
  return list;
}

/** Setzt den Profilnamen vor die Nachricht. Nur gelegentlich nutzen, sonst nutzt er sich ab. */
function applyReminderPersonalGreeting(message, userName, seed = 0) {
  const msg = String(message || "").trim();
  const name = String(userName || "").trim();
  if (!msg || !name) return msg;
  return Math.trunc(seed) % 2 === 0
    ? tf("Hey {name}! {msg}", "Hey {name}! {msg}", { name, msg })
    : tf("Hallo {name}! {msg}", "Hi {name}! {msg}", { name, msg });
}

// ---------- PLAN ----------

/**
 * Die nächsten Termine ab nowDate. Heute entfällt, wenn schon geübt wurde oder die Uhrzeit vorbei ist.
 * Öffnet niemand die App, werden die Termine nach zwei Wochen seltener (höchstens einer je Woche) und enden nach
 * sechs Wochen. Jedes Öffnen schreibt den Plan neu und beginnt wieder mit allen gewählten Tagen.
 */
function buildReminderUpcomingSlots(prefs, ctx, nowDate = ctx.nowDate) {
  const safe = sanitizeReminderPrefs(prefs);
  if (!safe.enabled || safe.days.length === 0) return [];
  const { hour, minute } = parseReminderTime(safe.time);
  const slots = [];
  let lastOffset = -Infinity;
  for (let dayOffset = 0; dayOffset <= REMINDER_HORIZON_DAYS; dayOffset++) {
    const date = new Date(nowDate.getFullYear(), nowDate.getMonth(), nowDate.getDate() + dayOffset, hour, minute, 0, 0);
    if (!safe.days.includes(date.getDay())) continue;
    if (dayOffset === 0 && (ctx.practicedToday || date.getTime() <= nowDate.getTime() + REMINDER_MIN_LEAD_MS)) continue;
    if (dayOffset > REMINDER_FULL_RHYTHM_DAYS && dayOffset - lastOffset < 7) continue;
    lastOffset = dayOffset;
    const dateKey = formatReminderLocalDateKey(date);
    slots.push({
      date,
      dateKey,
      day: parseReminderDayKeyToUtcDay(dateKey),
      daysFromNow: dayOffset,
      daysSinceLastPractice: ctx.lastPracticeDay ? diffReminderDayKeys(dateKey, ctx.lastPracticeDay) : null
    });
  }
  return slots;
}

/** Tageszahl des gewählten Wochentags davor */
function getPreviousReminderDay(slot, days) {
  for (let back = 1; back < 7; back++) {
    if (days.includes((slot.date.getDay() - back + 7) % 7)) return slot.day - back;
  }
  return slot.day - 7;
}

/** Nachrichten für einen Termin, wichtigste Gruppe zuerst. Aus der Gruppe kommt die erste noch ungenutzte. */
function getReminderMessageGroups(ctx, slot, { isLast, previousDay, hadComeback }) {
  if (isLast) return [[buildReminderFarewellMessage()]];
  if (!ctx.hasPracticed) return [buildReminderFirstMessages(), rotateReminderArray(buildReminderListeningPrompts(), slot.day)];

  const groups = [];
  if (slot.daysSinceLastPractice === 1 && ctx.passedExamCategory) groups.push([buildReminderExamMessage(ctx.passedExamCategory)]);
  // Auffrischen genau dann nennen, wenn es ansteht. Danach reiht es sich in den Wechsel ein.
  const newlyDue = ctx.refreshPlan.filter(({ day }) => day <= slot.day && day > previousDay);
  if (newlyDue.length) groups.push(newlyDue.map(({ category }) => buildReminderRefreshMessage(category)));
  if (slot.daysSinceLastPractice >= 7 && !hadComeback) groups.push(rotateReminderArray(buildReminderComebackMessages(), slot.day));

  // Der Wechsel hängt am Kalendertag: So bringt auch ein täglich neu geschriebener Plan jeden Tag eine andere Art
  const kinds = [
    buildReminderLearningMessages(ctx, slot),
    buildReminderListeningPrompts(),
    buildReminderProgressMessages(ctx, slot),
    buildReminderInvitations(ctx)
  ].filter(list => list.length > 0);
  const round = Math.floor(slot.day / kinds.length);
  groups.push(...rotateReminderArray(kinds, slot.day).map(list => rotateReminderArray(list, round)));
  return groups;
}

function buildLocalReminderNotifications(prefs, ctx = getCurrentReminderContext(), { nowDate = ctx.nowDate } = {}) {
  const { days } = sanitizeReminderPrefs(prefs);
  const slots = buildReminderUpcomingSlots(prefs, ctx, nowDate);
  const comebackTexts = buildReminderComebackMessages().map(message => message.text);
  const used = new Set();
  let previousText = "";
  return slots.map((slot, idx) => {
    const groups = getReminderMessageGroups(ctx, slot, {
      isLast: idx > 0 && idx === slots.length - 1,
      previousDay: idx > 0 ? slots[idx - 1].day : getPreviousReminderDay(slot, days),
      hadComeback: comebackTexts.some(text => used.has(text))
    });
    const candidates = groups.flat();
    let message = candidates.find(({ text }) => !used.has(text));
    if (!message) {
      used.clear();
      message = candidates.find(({ text }) => text !== previousText) || candidates[0];
    }
    used.add(message.text);
    previousText = message.text;
    return {
      id: REMINDER_NOTIFICATION_ID_BASE + idx,
      title: "Lauscher",
      body: slot.day % 3 === 0 ? applyReminderPersonalGreeting(message.text, ctx.userName, slot.day / 3) : message.text,
      extra: { target: message.target },
      schedule: { at: slot.date, allowWhileIdle: true }
    };
  });
}

function rotateReminderArray(arr, offset) {
  const shift = arr.length ? offset % arr.length : 0;
  return [...arr.slice(shift), ...arr.slice(0, shift)];
}

// ---------- ANTIPPEN ----------

/** Führt nach dem Antippen dorthin, wovon die Nachricht spricht. Startet nichts von selbst. */
function openReminderTarget(target) {
  // Eine laufende Runde, Prüfung, Musik- oder Mikrofon-Sitzung nicht abbrechen
  if (state.exam?.active || state.dailyRound?.active || state.practiceMix?.active) return;
  if (isWelcomeOnboardingOpen() || isListeningPauseActive() || isClosingMusicActive()) return;
  if (typeof _tuner !== "undefined" && (_tuner.running || _tuner.starting)) return;
  if (typeof isPitchCaptureRunning === "function" && isPitchCaptureRunning()) return;
  if (typeof audioEngine !== "undefined" && typeof audioEngine.isDroneGeneratorRunning === "function" && audioEngine.isDroneGeneratorRunning()) return;
  if (state.metronome?.running) return;
  if (state.listenOnly?.active) return;
  if (typeof isExerciseTutorialActive === "function" && isExerciseTutorialActive()) return;
  // Ein liegen gebliebener Rückblick darf weg, in anderen Fenstern könnte noch Unfertiges stehen
  const openModal = getOpenModalName();
  if (openModal && openModal !== "dailyRound") return;
  if (openModal) {
    setModalVisibility(null);
    replaceAppHistory(null);
  }
  const [kind, category] = String(target || "home").split(":");
  if (kind === "category" && CATEGORY_PAGE_BUILDERS[category]) {
    openCategoryPage(category);
    return;
  }
  switchView("home", { animate: false });
  if (kind === "round" && state.profile?.hasPracticed !== false) openDailyRoundStart();
}

// ---------- EINSTELLUNGEN & PLANUNG AUF DEM GERÄT ----------

function getLocalNotificationsPlugin() {
  if (typeof getCapacitorNativePlugin !== "function") return null;
  return getCapacitorNativePlugin("LocalNotifications");
}

function loadReminderPrefs() {
  try {
    if (typeof localStorage !== "undefined") {
      const raw = localStorage.getItem(REMINDER_PREFS_STORAGE_KEY);
      if (raw) return sanitizeReminderPrefs(JSON.parse(raw));
    }
  } catch (_) {
    // Auf eingeschränkten WebViews Standardwerte nutzen
  }
  return createDefaultReminderPrefs();
}

function saveReminderPrefs(prefs) {
  const safe = sanitizeReminderPrefs(prefs);
  _localReminderPrefs = safe;
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(REMINDER_PREFS_STORAGE_KEY, JSON.stringify(safe));
    }
  } catch (_) {
    // Speicherfehler ignorieren
  }
  if (typeof syncNativeStorageMirror === "function") syncNativeStorageMirror();
  return safe;
}

function reloadReminderPrefsFromStorage() {
  _localReminderPrefs = loadReminderPrefs();
  return _localReminderPrefs;
}

function applyImportedReminderPrefs(rawPrefs) {
  if (_localReminderScheduleTimer) {
    clearTimeout(_localReminderScheduleTimer);
    _localReminderScheduleTimer = null;
  }
  cancelPendingReminderContentRefresh();
  const safe = sanitizeReminderPrefs(rawPrefs);
  _localReminderPrefs = safe;
  _localReminderStatusText = "";
  _localReminderStatusIsError = false;
  _localReminderLastSignature = "";
  renderLocalReminderSettingsUI();
  if (getLocalNotificationsPlugin()) {
    syncLocalRemindersSchedule({ requestPermission: Boolean(safe.enabled), showToast: false });
  }
  return safe;
}

function getReminderPrefs() {
  if (!_localReminderPrefs) _localReminderPrefs = loadReminderPrefs();
  return _localReminderPrefs;
}

/** Erkennt, ob sich am Plan auf dem Gerät etwas ändern würde */
function getReminderPlanSignature(notifications) {
  return JSON.stringify(notifications.map(({ body, extra, schedule }) => [schedule.at.getTime(), body, extra.target]));
}

function setLocalReminderStatus(text, isError = false) {
  _localReminderStatusText = String(text || "");
  _localReminderStatusIsError = Boolean(isError);
  ["localReminderStatusNote", "welcomeReminderStatusNote"].forEach(id => {
    const noteEl = document.getElementById(id);
    if (!noteEl) return;
    noteEl.textContent = _localReminderStatusText;
    noteEl.classList.toggle("hidden", !_localReminderStatusText);
    noteEl.classList.toggle("is-error", _localReminderStatusIsError);
  });
}

async function cancelAllLocalReminders(plugin) {
  if (!plugin || typeof plugin.cancel !== "function") return;
  const notifications = Array.from({ length: REMINDER_MAX_SCHEDULED_OCCURRENCES }, (_, i) => ({
    id: REMINDER_NOTIFICATION_ID_BASE + i
  }));
  try {
    await plugin.cancel({ notifications });
  } catch (_) {
    // Ignorieren, falls nichts geplant war
  }
}

function cancelPendingReminderContentRefresh() {
  if (_localReminderContentRefreshTimer) {
    clearTimeout(_localReminderContentRefreshTimer);
    _localReminderContentRefreshTimer = null;
  }
}

function syncLocalRemindersSchedule(options = {}) {
  cancelPendingReminderContentRefresh();
  const syncGen = ++_localReminderSyncGen;
  const run = async () => {
    if (syncGen !== _localReminderSyncGen) {
      return { ok: true, skipped: true };
    }
    return syncLocalRemindersScheduleNow(options, syncGen);
  };
  const next = _localReminderSyncChain.then(run, run);
  _localReminderSyncChain = next.catch(() => {});
  return next;
}

async function syncLocalRemindersScheduleNow(options = {}, syncGen = _localReminderSyncGen) {
  const plugin = getLocalNotificationsPlugin();
  if (!plugin) return { ok: false, reason: "no-plugin" };
  const prefs = getReminderPrefs();

  await cancelAllLocalReminders(plugin);
  if (syncGen !== _localReminderSyncGen) {
    return { ok: true, skipped: true };
  }

  if (!prefs.enabled) {
    _localReminderLastSignature = "";
    setLocalReminderStatus("");
    if (options.showToast && typeof showAppToast === "function") {
      showAppToast(tr("Übe-Erinnerung ausgeschaltet.", "Practice reminder turned off."), "success");
    }
    return { ok: true, scheduled: 0 };
  }

  if (prefs.days.length === 0) {
    setLocalReminderStatus(tr("Wähle mindestens einen Wochentag aus.", "Pick at least one weekday."), false);
    return { ok: false, reason: "no-days" };
  }

  try {
    let perm = typeof plugin.checkPermissions === "function"
      ? await plugin.checkPermissions()
      : { display: "granted" };
    if (syncGen !== _localReminderSyncGen) {
      return { ok: true, skipped: true };
    }
    if (perm?.display !== "granted" && options.requestPermission && typeof plugin.requestPermissions === "function") {
      perm = await plugin.requestPermissions();
      if (syncGen !== _localReminderSyncGen) {
        return { ok: true, skipped: true };
      }
    }
    if (perm?.display !== "granted") {
      saveReminderPrefs({ ...prefs, enabled: false });
      renderLocalReminderSettingsUI();
      const deniedMsg = tr(
        "Benachrichtigungen sind deaktiviert. Du kannst sie jederzeit in den Geräte-Einstellungen erlauben.",
        "Notifications are disabled. You can allow them anytime in your device settings."
      );
      setLocalReminderStatus(deniedMsg, true);
      return { ok: false, reason: "denied" };
    }

    const notifications = buildLocalReminderNotifications(prefs);
    if (syncGen !== _localReminderSyncGen) {
      return { ok: true, skipped: true };
    }
    if (typeof plugin.schedule === "function" && notifications.length > 0) {
      // Nur ungefähre Alarme: Android darf eine Erinnerung etwas später zeigen, dafür braucht die App keine
      // Berechtigung für exakte Alarme (sync-android.sh entfernt sie) und öffnet keine Systemseite.
      await plugin.schedule({ notifications: notifications.map(n => ({ ...n, isExactNotification: false })) });
    }
    if (syncGen !== _localReminderSyncGen) {
      return { ok: true, skipped: true };
    }
    _localReminderLastSignature = getReminderPlanSignature(notifications);
    setLocalReminderStatus("");
    if (options.showToast && typeof showAppToast === "function") {
      showAppToast(tr("Übe-Erinnerung gespeichert.", "Practice reminder saved."), "success");
    }
    return { ok: true, scheduled: notifications.length };
  } catch (_) {
    if (syncGen !== _localReminderSyncGen) {
      return { ok: true, skipped: true };
    }
    const errMsg = tr("Erinnerung konnte nicht geplant werden.", "Could not schedule reminder.");
    setLocalReminderStatus(errMsg, true);
    if (options.showToast && typeof showAppToast === "function") showAppToast(errMsg, "error");
    return { ok: false, reason: "error" };
  }
}

function buildReminderDaysButtonsHtml(activeDays) {
  const locale = typeof getPracticeCalendarLocale === "function" ? getPracticeCalendarLocale() : "de";
  const firstWeekday = typeof getPracticeCalendarFirstWeekday === "function" ? getPracticeCalendarFirstWeekday(locale) : 1;
  const refSunday = new Date(2024, 0, 7); // ein Sonntag
  const activeSet = new Set(activeDays);
  return Array.from({ length: 7 }, (_, i) => {
    const dayIdx = (firstWeekday + i) % 7;
    const date = new Date(refSunday);
    date.setDate(refSunday.getDate() + dayIdx);
    const narrow = typeof formatPracticeCalendarDate === "function"
      ? formatPracticeCalendarDate(date, { weekday: "narrow" })
      : String(dayIdx);
    const long = typeof formatPracticeCalendarDate === "function"
      ? formatPracticeCalendarDate(date, { weekday: "long" })
      : narrow;
    const isSelected = activeSet.has(dayIdx);
    return `<button type="button" class="reminder-day-btn${isSelected ? " active" : ""}" data-reminder-day="${dayIdx}" aria-pressed="${isSelected}" aria-label="${escapeHtml(long)}">${escapeHtml(narrow)}</button>`;
  }).join("");
}

function syncReminderTimeControlsInContainer(root, hourElId, minElId, prefs) {
  if (!root) return;
  const { hour, minute } = parseReminderTime(prefs.time);
  const hourEl = document.getElementById(hourElId);
  const minEl = document.getElementById(minElId);
  if (hourEl) hourEl.textContent = String(hour).padStart(2, "0");
  if (minEl) minEl.textContent = String(minute).padStart(2, "0");
  root.querySelectorAll("[data-reminder-time-preset]").forEach(btn => {
    const active = btn.dataset.reminderTimePreset === prefs.time;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

function renderLocalReminderSettingsUI() {
  const plugin = getLocalNotificationsPlugin();
  const prefs = getReminderPrefs();
  const daysHtml = plugin ? buildReminderDaysButtonsHtml(prefs.days) : "";

  // 1. App-Einstellungen (Hauptzeile + Unter-Ansicht)
  const row = document.getElementById("localReminderRow");
  const rowVal = document.getElementById("localReminderRowVal");
  if (row) {
    row.classList.toggle("hidden", !plugin);
  }
  if (rowVal && plugin) {
    const offTxt = typeof getStaticI18nText === "function" ? getStaticI18nText("settings.autoNextOff") : "Aus";
    rowVal.textContent = prefs.enabled ? prefs.time : (offTxt || "Aus");
    rowVal.classList.toggle("is-ok", Boolean(prefs.enabled));
  }
  const section = document.getElementById("localReminderSettingsSection");
  if (section) {
    if (plugin) {
      section.querySelectorAll("[data-local-reminder-enabled]").forEach(btn => {
        const active = (btn.dataset.localReminderEnabled === "on") === prefs.enabled;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      section.querySelectorAll("[data-local-reminder-switch]").forEach(btn => {
        btn.setAttribute("aria-checked", String(Boolean(prefs.enabled)));
      });
      const configWrap = document.getElementById("localReminderConfigWrap");
      if (configWrap) configWrap.classList.toggle("hidden", !prefs.enabled);
      document.getElementById("localReminderRhythmHint")?.classList.toggle("hidden", !prefs.enabled);
      const daysGroup = document.getElementById("localReminderDaysGroup");
      if (daysGroup) daysGroup.innerHTML = daysHtml;
      syncReminderTimeControlsInContainer(section, "localReminderHourVal", "localReminderMinVal", prefs);
    }
  }

  // 2. Onboarding-Schritt (nur native App)
  const welcomeStep = document.getElementById("welcomeStepReminder");
  if (welcomeStep && plugin) {
    welcomeStep.querySelectorAll("[data-welcome-reminder-enabled]").forEach(btn => {
      const active = (btn.dataset.welcomeReminderEnabled === "on") === prefs.enabled;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    const wConfig = document.getElementById("welcomeReminderConfigWrap");
    if (wConfig) wConfig.classList.toggle("hidden", !prefs.enabled);
    const wDays = document.getElementById("welcomeReminderDaysGroup");
    if (wDays) wDays.innerHTML = daysHtml;
    syncReminderTimeControlsInContainer(welcomeStep, "welcomeReminderHourVal", "welcomeReminderMinVal", prefs);
  }

  setLocalReminderStatus(_localReminderStatusText, _localReminderStatusIsError);
}

function scheduleDebouncedLocalRemindersSync(showToast = true) {
  if (_localReminderScheduleTimer) clearTimeout(_localReminderScheduleTimer);
  _localReminderScheduleTimer = setTimeout(() => {
    _localReminderScheduleTimer = null;
    if (getReminderPrefs().enabled) {
      syncLocalRemindersSchedule({ requestPermission: false, showToast });
    }
  }, 350);
}

function setLocalReminderEnabled(enabled, options = {}) {
  if (_localReminderScheduleTimer) {
    clearTimeout(_localReminderScheduleTimer);
    _localReminderScheduleTimer = null;
  }
  cancelPendingReminderContentRefresh();
  const prev = getReminderPrefs();
  const nextDays = enabled && prev.days.length === 0 ? [...REMINDER_DEFAULT_DAYS] : prev.days;
  saveReminderPrefs({ ...prev, enabled: Boolean(enabled), days: nextDays });
  renderLocalReminderSettingsUI();
  syncLocalRemindersSchedule({
    requestPermission: Boolean(enabled),
    showToast: options.showToast !== false
  });
}

function toggleLocalReminderDay(dayIdx) {
  const n = Number(dayIdx);
  if (!Number.isInteger(n) || n < 0 || n > 6) return;
  const prev = getReminderPrefs();
  const set = new Set(prev.days);
  if (set.has(n)) set.delete(n);
  else set.add(n);
  saveReminderPrefs({ ...prev, days: Array.from(set).sort((a, b) => a - b) });
  renderLocalReminderSettingsUI();
  if (getReminderPrefs().enabled) {
    syncLocalRemindersSchedule({ requestPermission: false, showToast: false });
  }
}

function setLocalReminderTime(timeStr, options = {}) {
  const prev = getReminderPrefs();
  const nextTime = sanitizeReminderTime(timeStr);
  saveReminderPrefs({ ...prev, time: nextTime });
  renderLocalReminderSettingsUI();
  if (getReminderPrefs().enabled) {
    if (options.debounced) {
      scheduleDebouncedLocalRemindersSync(options.showToast !== false);
    } else {
      if (_localReminderScheduleTimer) {
        clearTimeout(_localReminderScheduleTimer);
        _localReminderScheduleTimer = null;
      }
      syncLocalRemindersSchedule({ requestPermission: false, showToast: options.showToast !== false });
    }
  }
}

function rescheduleLocalRemindersIfEnabled() {
  renderLocalReminderSettingsUI();
  if (getLocalNotificationsPlugin() && getReminderPrefs().enabled) {
    syncLocalRemindersSchedule({ requestPermission: false, showToast: false });
  }
}

/**
 * Frischt aktive Erinnerungen still mit dem aktuellen Übungsstand und neuer Tages-Rotation auf
 * (ohne Berechtigungsdialog und ohne Toast; nur wenn sich am Plan etwas ändert).
 */
function refreshLocalRemindersContentIfEnabled() {
  cancelPendingReminderContentRefresh();
  if (!getLocalNotificationsPlugin()) return;
  const prefs = getReminderPrefs();
  if (!prefs.enabled || prefs.days.length === 0) return;
  if (getReminderPlanSignature(buildLocalReminderNotifications(prefs)) === _localReminderLastSignature) return;
  syncLocalRemindersSchedule({ requestPermission: false, showToast: false });
}

/**
 * Entprelltes Nachziehen nach Übungs-/Profil-Updates (z. B. nach der ersten Aufgabe heute,
 * bei einer neuen sicheren Stufe oder bei geändertem Wochenziel/Profilnamen).
 */
function scheduleLocalRemindersContentRefresh() {
  if (!getLocalNotificationsPlugin()) return;
  const prefs = getReminderPrefs();
  if (!prefs.enabled || prefs.days.length === 0) return;
  if (_localReminderContentRefreshTimer) clearTimeout(_localReminderContentRefreshTimer);
  _localReminderContentRefreshTimer = setTimeout(() => {
    _localReminderContentRefreshTimer = null;
    refreshLocalRemindersContentIfEnabled();
  }, REMINDER_CONTENT_REFRESH_DEBOUNCE_MS);
}

function resetLocalRemindersForAppReset() {
  if (_localReminderScheduleTimer) {
    clearTimeout(_localReminderScheduleTimer);
    _localReminderScheduleTimer = null;
  }
  cancelPendingReminderContentRefresh();
  _localReminderPrefs = createDefaultReminderPrefs();
  _localReminderStatusText = "";
  _localReminderStatusIsError = false;
  _localReminderLastSignature = "";
  _localReminderPracticedDay = "";
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.removeItem(REMINDER_PREFS_STORAGE_KEY);
    }
  } catch (_) {
    // Ignorieren
  }
  const plugin = getLocalNotificationsPlugin();
  if (plugin) cancelAllLocalReminders(plugin);
  renderLocalReminderSettingsUI();
}

function bindReminderPickerControls(daysGroupId, pickerId, presetsId, showToastOnChange) {
  document.getElementById(daysGroupId)?.addEventListener("click", (e) => {
    const btn = e?.target?.closest?.("[data-reminder-day]");
    if (!btn) return;
    toggleLocalReminderDay(Number(btn.dataset.reminderDay));
  });
  document.getElementById(pickerId)?.addEventListener("click", (e) => {
    const btn = e?.target?.closest?.("[data-reminder-step]");
    if (!btn) return;
    const nextTime = stepReminderTime(getReminderPrefs().time, btn.dataset.reminderStep, Number(btn.dataset.reminderDelta));
    setLocalReminderTime(nextTime, { debounced: true, showToast: showToastOnChange });
  });
  document.getElementById(presetsId)?.addEventListener("click", (e) => {
    const btn = e?.target?.closest?.("[data-reminder-time-preset]");
    if (!btn) return;
    setLocalReminderTime(btn.dataset.reminderTimePreset, { debounced: false, showToast: showToastOnChange });
  });
}

function initLocalReminders() {
  _localReminderPrefs = loadReminderPrefs();

  const section = document.getElementById("localReminderSettingsSection");
  if (section && section.dataset.reminderBound !== "1") {
    section.dataset.reminderBound = "1";
    section.querySelectorAll("[data-local-reminder-enabled]").forEach(btn => {
      btn.addEventListener("click", () => setLocalReminderEnabled(btn.dataset.localReminderEnabled === "on", { showToast: true }));
    });
    section.querySelectorAll("[data-local-reminder-switch]").forEach(btn => {
      btn.addEventListener("click", () => setLocalReminderEnabled(!getReminderPrefs().enabled, { showToast: true }));
    });
    bindReminderPickerControls("localReminderDaysGroup", "localReminderTimePicker", "localReminderTimePresets", true);
  }

  const welcomeStep = document.getElementById("welcomeStepReminder");
  if (welcomeStep && welcomeStep.dataset.reminderBound !== "1") {
    welcomeStep.dataset.reminderBound = "1";
    welcomeStep.querySelectorAll("[data-welcome-reminder-enabled]").forEach(btn => {
      btn.addEventListener("click", () => setLocalReminderEnabled(btn.dataset.welcomeReminderEnabled === "on", { showToast: false }));
    });
    bindReminderPickerControls("welcomeReminderDaysGroup", "welcomeReminderTimePicker", "welcomeReminderTimePresets", false);
  }

  const plugin = getLocalNotificationsPlugin();
  if (plugin && !_localReminderActionBound && typeof plugin.addListener === "function") {
    _localReminderActionBound = true;
    try {
      plugin.addListener("localNotificationActionPerformed", (action) => {
        const target = action?.notification?.extra?.target;
        const open = () => openReminderTarget(target);
        if (typeof whenExerciseScriptsReady === "function") whenExerciseScriptsReady(open);
        else open();
      });
    } catch (_) {
      // Listener optional
    }
  }

  renderLocalReminderSettingsUI();
  refreshLocalRemindersContentIfEnabled();
}
