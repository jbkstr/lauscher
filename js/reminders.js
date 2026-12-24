/**
 * Lauscher • Lokale Übe-Erinnerungen (native Android- & iOS-App)
 * - Nur sichtbar, wenn das Capacitor-Plugin LocalNotifications vorhanden ist (im Browser ausgeblendet).
 * - Einstellungen in localStorage (lauschebaer_reminder_prefs_v1); werden auch im Profil-Export mitgesichert.
 * - Fragt die Berechtigung erst an, wenn der Nutzer Erinnerungen aktiv einschaltet (Onboarding oder Einstellungen).
 * - Koppelt die Erinnerungen an das App-interne Übungs-Tracking (Übungstage, Tagesleistung, Serie, Wochenziel,
 *   sichere Stufen, Auffrisch-Bedarf, knifflige Paare, Meilensteine & Profilname) und plant konkrete kommende
 *   Termine (IDs 7101–7121) in der warmen, druckfreien Lauscher-Stimme – ohne Cloud/Server.
 */
"use strict";

const REMINDER_PREFS_STORAGE_KEY = "lauschebaer_reminder_prefs_v1";
const REMINDER_NOTIFICATION_ID_BASE = 7101;
const REMINDER_MAX_SCHEDULED_OCCURRENCES = 21; // IDs 7101–7121 (sicher unter iOS-Limit 64; bei 3 Tagen/Woche = 7 Wochen)
const REMINDER_HORIZON_DAYS = 42;              // bis zu 6 Wochen vorausplanen
const REMINDER_MIN_LEAD_MS = 60 * 1000;        // heute nicht planen, wenn Termin < 60 s entfernt
const REMINDER_INTENSE_DAY_TASKS = 10;         // ab 10 Aufgaben (oder Tagesrunde / Prüfung) = „fleißig geübt“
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

/**
 * Rundet die Gesamtanzahl gelöster Aufgaben für „Mehr als {n} Aufgaben…“ ab,
 * sodass der Wert immer ehrlich stimmt und die Signatur nur an Meilensteinen wechselt.
 */
function getReminderSolvedMilestone(totalSolved) {
  const n = Math.floor(Number(totalSolved) || 0);
  if (n <= 25) return 0;
  if (n <= 100) return Math.floor((n - 1) / 25) * 25;
  if (n <= 500) return Math.floor((n - 1) / 50) * 50;
  if (n <= 1000) return Math.floor((n - 1) / 100) * 100;
  return Math.floor((n - 1) / 250) * 250;
}

/**
 * Ordnet einen Übungsmodus dem kurzen, lokalisierten Kategorienamen zu (z. B. „Intervalle“, „Akkorde“),
 * damit standabhängige Erinnerungen natürlich klingen.
 */
function getReminderTopicCategoryKey(mode) {
  const m = String(mode || "");
  if (!m) return "";
  if (m === "interval-chords" || m.startsWith("chord-") || m === "midi-chord") return "home.catChords";
  if (m.startsWith("interval-") || m === "midi-interval" || m === "intonation") return "home.catIntervals";
  if (m === "cadence" || m === "cadence-minor") return "home.catCadences";
  if (m === "solfege") return "home.catSolfege";
  if (m === "melody") return "home.catMelodies";
  if (m.startsWith("modes-") || m === "midi-scale") return "home.catModes";
  if (m.startsWith("rhythm-")) return "home.catRhythm";
  if (m.startsWith("notation-") || isTabMode(m)) return "home.catNotation";
  if (m.startsWith("sing-") || m === "warmup") return "home.catWarmup";
  if (m.startsWith("prod-")) return "home.catProduction";
  return "";
}

function getReminderCategoryLabelByKey(catKey) {
  const map = {
    interval: "home.catIntervals",
    chords: "home.catChords",
    cadence: "home.catCadences",
    solfege: "home.catSolfege",
    melody: "home.catMelodies",
    modes: "home.catModes",
    rhythm: "home.catRhythm",
    notation: "home.catNotation",
    warmup: "home.catWarmup",
    production: "home.catProduction"
  };
  const i18nKey = map[String(catKey || "")];
  if (i18nKey && typeof getStaticI18nText === "function") {
    const label = getStaticI18nText(i18nKey);
    if (label) return label;
  }
  if (typeof getCategoryTitle === "function" && catKey) return getCategoryTitle(catKey);
  return "";
}

function getReminderTopicLabelForMode(mode) {
  const i18nKey = getReminderTopicCategoryKey(mode);
  if (!i18nKey) return "";
  return (typeof getStaticI18nText === "function" && getStaticI18nText(i18nKey)) || "";
}

function getReminderCurrentTopicLabel() {
  if (!state?.profile || state.profile.hasPracticed === false) return "";
  const lastMode = state.profile.practice?.mode || state.settings?.mode || "";
  return getReminderTopicLabelForMode(lastMode);
}

function getReminderTrickyPairText() {
  if (typeof isProgressHintsEnabled === "function" && !isProgressHintsEnabled()) return "";
  if (typeof getTrickySpots !== "function" || typeof getTrickySpotLabels !== "function") return "";
  const spot = getTrickySpots(1)[0];
  const labels = spot ? getTrickySpotLabels(spot) : null;
  if (!labels) return "";
  return typeof getTrickySpotPairText === "function" ? getTrickySpotPairText(labels) : `${labels.a} ↔ ${labels.b}`;
}

function getReminderRefreshTopicLabel() {
  if (typeof isProgressHintsEnabled === "function" && !isProgressHintsEnabled()) return "";
  if (typeof getPracticeNodesNeedingRefresh !== "function") return "";
  const explorerOn = typeof isExplorerModeEnabled === "function" && isExplorerModeEnabled();
  const focused = typeof getFocusedHomeCategories === "function" ? getFocusedHomeCategories(state?.profile) : new Set();
  const due = getPracticeNodesNeedingRefresh(nodeKey => {
    const mode = String(nodeKey || "").split(":")[0];
    if (explorerOn && typeof isModeAllowedInExplorerMix === "function" && !isModeAllowedInExplorerMix(mode)) {
      return false;
    }
    if (focused.size > 0 && typeof getCategoryForMode === "function") {
      const cat = getCategoryForMode(mode);
      if (!cat || !focused.has(cat)) return false;
    }
    return true;
  });
  if (!due.length) return "";
  const mode = String(due[0].nodeKey || "").split(":")[0];
  return getReminderTopicLabelForMode(mode);
}

function getReminderMasteredLevelsCount() {
  if (typeof isProgressHintsEnabled === "function" && !isProgressHintsEnabled()) return 0;
  const all = state?.profile?.levelStats;
  if (!all || typeof all !== "object") return 0;
  let count = 0;
  for (const rec of Object.values(all)) {
    if (Array.isArray(rec) && rec[4] === 1) count += 1;
  }
  return count;
}

/**
 * Sammelt alle Übungstage ("JJJJ-MM-TT") bis einschließlich todayKey aus der Übungsstatistik (Tages-Liste,
 * Tages-Zähler, Tages-Protokoll), sortiert und eindeutig. Prüfungen zählen nicht: Aus ihnen ließe sich sonst
 * eine Serie für Zeiten ableiten, in denen die Statistik aus war.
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
 * Erinnerungen auch ohne Übungsstatistik: kein „erste Runde“ für Geübte und keine am Tag einer Übung.
 */
function getReminderLastProgressDay(stats, examHistory, todayKey) {
  const days = [
    stats?.lastDailyRoundDay,
    ...Object.values(state?.profile?.levelStats || {}).map(rec => Array.isArray(rec) ? formatDailyRoundDayKey(rec[2]) : ""),
    ...(Array.isArray(examHistory) ? examHistory : []).map(entry => entry?.completedAt ? getLocalDateKey(entry.completedAt) : "")
  ].filter(day => /^\d{4}-\d{2}-\d{2}$/.test(day || "") && day <= todayKey);
  return days.sort().pop() || "";
}

/**
 * Zählt aufeinanderfolgende Übungstage bis zum letzten bekannten Übungstag.
 */
function computeReminderDayStreak(sortedDays) {
  if (!Array.isArray(sortedDays) || sortedDays.length === 0) return 0;
  let streak = 1;
  for (let i = sortedDays.length - 1; i > 0; i--) {
    if (diffReminderDayKeys(sortedDays[i], sortedDays[i - 1]) === 1) {
      streak += 1;
    } else {
      break;
    }
  }
  return streak;
}

/**
 * Ermittelt, was am letzten Übungstag gemacht wurde (Aufgabenanzahl, Tagesrunde, Prüfung, Hauptthema).
 */
function getReminderLastPracticeSummary(lastDay, stats, examHistory) {
  if (!lastDay) {
    return {
      tasks: 0,
      dailyRound: false,
      hadExam: false,
      wasIntense: false,
      topicLabel: ""
    };
  }
  const dayCount = Number(stats?.practiceDayCounts?.[lastDay]) || 0;
  const log = stats?.practiceDayLog && typeof stats.practiceDayLog === "object" ? stats.practiceDayLog[lastDay] : null;
  const modes = log?.modes && typeof log.modes === "object" ? log.modes : {};
  let logSolved = 0;
  let topMode = "";
  let topModeSolved = 0;
  for (const [modeKey, pair] of Object.entries(modes)) {
    if (!Array.isArray(pair)) continue;
    const solved = Number(pair[0]) || 0;
    if (solved < 1) continue;
    logSolved += solved;
    if (solved > topModeSolved) {
      topModeSolved = solved;
      topMode = modeKey;
    }
  }

  const dayExams = Array.isArray(examHistory)
    ? examHistory.filter(e => e?.completedAt && (typeof getLocalDateKey === "function" ? getLocalDateKey(e.completedAt) : formatReminderLocalDateKey(new Date(e.completedAt))) === lastDay)
    : [];
  const examQuestions = dayExams.reduce((sum, e) => sum + (Number(e.totalQuestions) || 0), 0);
  const tasks = Math.max(dayCount, logSolved + examQuestions);
  const dailyRound = Boolean(log?.dailyRound) || stats?.lastDailyRoundDay === lastDay;
  const hadExam = dayExams.length > 0;
  const wasIntense = tasks >= REMINDER_INTENSE_DAY_TASKS || dailyRound || hadExam;

  let topicLabel = topMode ? getReminderTopicLabelForMode(topMode) : "";
  if (!topicLabel && dayExams.length > 0 && dayExams[0].categoryKey) {
    topicLabel = getReminderCategoryLabelByKey(dayExams[0].categoryKey);
  }
  return { tasks, dailyRound, hadExam, wasIntense, topicLabel };
}

function getCurrentReminderContext(nowDate = new Date()) {
  const ref = nowDate instanceof Date && !Number.isNaN(nowDate.getTime()) ? nowDate : new Date();
  const todayKey = formatReminderLocalDateKey(ref);
  const hintsOn = typeof isProgressHintsEnabled === "function" ? isProgressHintsEnabled() : true;
  const achievementsOn = state?.profile?.showAchievements !== false;
  const userName = typeof getProfileUserName === "function" ? getProfileUserName(true) : "";
  const savedStats = state?.profile?.achievements?.stats || {};
  // Ausgeschaltete Übungsstatistik: Was früher gespeichert wurde, ist nicht mehr aktuell und bleibt außen vor
  const stats = isPracticeStatsEnabled() ? savedStats : { lastDailyRoundDay: savedStats.lastDailyRoundDay };
  const examHistory = Array.isArray(state?.profile?.examHistory) ? state.profile.examHistory : [];

  const allPracticeDays = getReminderPracticeDays(stats, todayKey);
  const lastStatsDay = allPracticeDays[allPracticeDays.length - 1] || "";
  const lastProgressDay = getReminderLastProgressDay(stats, examHistory, todayKey);
  const lastPracticeDay = lastStatsDay > lastProgressDay ? lastStatsDay : lastProgressDay;
  const practicedToday = lastPracticeDay === todayKey;
  const recentDayStreak = lastStatsDay === lastPracticeDay ? computeReminderDayStreak(allPracticeDays) : 0;
  const totalPracticeDays = allPracticeDays.length;
  const totalSolved = Number(stats.solvedCount) || 0;
  const dailyRoundsCompleted = Number(stats.dailyRoundsCompleted) || 0;
  const unlockedAchievementsCount = achievementsOn && typeof getUnlockedAchievementCount === "function"
    ? getUnlockedAchievementCount()
    : 0;
  const hasPracticed = Boolean(
    state?.profile?.hasPracticed !== false &&
    (lastPracticeDay || totalSolved > 0 || examHistory.length > 0)
  );

  const lastSummary = getReminderLastPracticeSummary(lastPracticeDay, stats, examHistory);
  const topicLabel = getReminderCurrentTopicLabel();
  const lastPracticeTopicLabel = lastSummary.topicLabel || topicLabel;
  const trickyPair = getReminderTrickyPairText();
  const refreshTopicLabel = getReminderRefreshTopicLabel();
  const masteredLevelsCount = getReminderMasteredLevelsCount();

  const weeklyGoal = hintsOn && typeof getWeeklyGoalDays === "function" ? getWeeklyGoalDays() : 0;
  const hasWeeklyGoal = weeklyGoal > 0;
  let weekDone = 0;
  let weekStartKey = "";
  let weekEndKey = "";
  if (typeof getCurrentWeekPracticeStats === "function") {
    const week = getCurrentWeekPracticeStats(ref, allPracticeDays);
    weekDone = Number(week.practicedCount) || 0;
    if (Array.isArray(week.days) && week.days.length === 7) {
      weekStartKey = week.days[0].key;
      weekEndKey = week.days[6].key;
    }
  }

  const rotationOffset = typeof getLevelStatsDay === "function"
    ? getLevelStatsDay(ref.getTime())
    : (parseReminderDayKeyToUtcDay(todayKey) || 0);

  return {
    nowDate: ref,
    todayKey,
    userName,
    hintsOn,
    achievementsOn,
    hasPracticed,
    practicedToday,
    lastPracticeDay,
    lastPracticeTasks: lastSummary.tasks,
    lastPracticeWasIntense: lastSummary.wasIntense,
    lastPracticeDailyRound: lastSummary.dailyRound,
    lastPracticeHadExam: lastSummary.hadExam,
    lastPracticeTopicLabel,
    recentDayStreak,
    totalPracticeDays,
    totalSolved,
    dailyRoundsCompleted,
    unlockedAchievementsCount,
    masteredLevelsCount,
    topicLabel,
    trickyPair,
    refreshTopicLabel,
    weeklyGoal,
    hasWeeklyGoal,
    weekDone,
    weekStartKey,
    weekEndKey,
    rotationOffset
  };
}

/**
 * Webt den Profilnamen gelegentlich (ca. jede 3. Erinnerung) warm und grammatikalisch
 * sauber vor die Nachricht – nie aufdringlich und nie bei bereits personalisierten Texten.
 */
function applyReminderPersonalGreeting(message, userName, seed = 0) {
  const msg = String(message || "").trim();
  const name = String(userName || "").trim();
  if (!msg || !name) return msg;
  if (msg.toLowerCase().includes(name.toLowerCase())) return msg;
  const idx = Math.abs(Math.trunc(Number(seed) || 0)) % 3;
  if (idx === 0) {
    return tf("Hey {name}! {msg}", "Hey {name}! {msg}", { name, msg });
  }
  if (idx === 1) {
    return tf("Hallo {name}! {msg}", "Hi {name}! {msg}", { name, msg });
  }
  return tf("Na, {name}? {msg}", "Ready, {name}? {msg}", { name, msg });
}

/**
 * Erzeugt standabhängige Texte passend zum genauen Abstand seit dem letzten Übungstag
 * (1 = gestern, 2–3 = neulich, 4–6 = kurze Pause, 7+ = längere Pause, null = allererste Runde).
 */
function buildReminderRecencyMessages(ctx = {}, daysSinceLastPractice = null) {
  const list = [];
  const topic = String(ctx.lastPracticeTopicLabel || ctx.topicLabel || "").trim();
  const streak = Math.max(0, Math.trunc(Number(ctx.recentDayStreak) || 0));

  if (daysSinceLastPractice === null || ctx.hasPracticed === false) {
    list.push(
      tr(
        "Bereit für deine erste kleine Hörrunde? Kein Druck, einfach mal reinlauschen. 🎧",
        "Ready for your very first short listening round? No pressure, just have a listen. 🎧"
      ),
      tr(
        "Meine Waschbär-Ohren warten auf unsere erste Runde – 5 Minuten reichen zum Kennenlernen. 🎧",
        "My raccoon ears are ready for our first round — 5 minutes is plenty to get started. 🎧"
      ),
      tr(
        "Lust auf die ersten paar Klänge? Einfach auf Play tippen und entdecken, wie’s klingt. 🎧",
        "Ready for your first few sounds? Just tap Play and discover how they feel. 🎧"
      )
    );
    return list;
  }

  if (daysSinceLastPractice === 1) {
    if (ctx.lastPracticeWasIntense) {
      list.push(tr(
        "Du hast gestern fleißig geübt – warum nicht auch heute eine kleine Runde? 🎧",
        "You practised so well yesterday — why not a quick round today too? 🎧"
      ));
    }
    if (streak >= 2) {
      list.push(tf(
        "Schon {n} Tage am Stück geübt – warum nicht auch heute kurz reinlauschen? 🎧",
        "{n} days of practice in a row already — why not tune in for a bit today too? 🎧",
        { n: streak }
      ));
      list.push(tf(
        "{n} Übungstage in Folge – deine Ohren sind im Schwung! Heute wieder 5 Minuten? 🎧",
        "{n} practice days in a row — your ears are on a roll! Up for 5 minutes today? 🎧",
        { n: streak }
      ));
    }
    if (ctx.lastPracticeHadExam) {
      list.push(tr(
        "Stark, dass du gestern eine Prüfung gemeistert hast! Heute ganz entspannt ein paar Klänge? 🎧",
        "Awesome job taking on an exam yesterday! Ready for a few relaxed sounds today? 🎧"
      ));
    }
    if (ctx.lastPracticeDailyRound) {
      list.push(tr(
        "Deine Tagesrunde gestern war klasse – Lust, auch heute kurz die Ohren zu spitzen? 🎧",
        "Great daily round yesterday — ready to tune your ears in for a few minutes today too? 🎧"
      ));
    }
    if (ctx.lastPracticeWasIntense) {
      if (topic) {
        list.push(tf(
          "Gestern lief’s rund bei „{topic}“ – heute Lust auf eine kleine Zugabe? 🎧",
          "“{topic}” went great yesterday — fancy a short encore today? 🎧",
          { topic }
        ));
      }
      list.push(tr(
        "Gestern warst du richtig im Hör-Flow! Lust, heute noch ein paar Klänge dranzuhängen? 🎧",
        "You were really in the listening flow yesterday! Up for a few more sounds today? 🎧"
      ));
    } else {
      list.push(tr(
        "Schön, dass du gestern kurz reingehört hast – Lust auf die nächste kleine Runde heute? 🎧",
        "Nice that you tuned in yesterday — up for the next short round today? 🎧"
      ));
      if (topic) {
        list.push(tf(
          "Gestern kurz bei „{topic}“ reingelauscht – Lust, heute entspannt weiterzumachen? 🎧",
          "You dipped into “{topic}” yesterday — fancy continuing calmly today? 🎧",
          { topic }
        ));
      }
      list.push(tr(
        "Gestern ein paar Töne, heute wieder ein paar – so lernt dein Gehör am liebsten. 🎧",
        "A few notes yesterday, a few more today — that’s how your ear learns best. 🎧"
      ));
    }
    return list;
  }

  if (daysSinceLastPractice >= 2 && daysSinceLastPractice <= 3) {
    list.push(tr(
      "Deine Ohren hatten kurz Verschnaufpause – Lust auf eine kleine Runde heute? 🎧",
      "Your ears had a short breather — up for a quick round today? 🎧"
    ));
    if (topic) {
      list.push(tf(
        "Neulich lief „{topic}“ bei dir – Lust, heute gemütlich anzuknüpfen? 🎧",
        "You worked on “{topic}” recently — ready to pick up calmly today? 🎧",
        { topic }
      ));
    }
    list.push(tr(
      "Ein kurzer Hör-Impuls zwischendurch? Deine Ohren merken sich mehr, als du denkst. 🎧",
      "A short listening spark in between? Your ears remember more than you think. 🎧"
    ));
    return list;
  }

  if (daysSinceLastPractice >= 4 && daysSinceLastPractice <= 6) {
    list.push(tr(
      "Ein paar ruhige Tage gehören dazu! Lust, heute wieder kurz reinzulauschen? 🎧",
      "A few quiet days are part of the journey! Up for a short listen again today? 🎧"
    ));
    list.push(tr(
      "Kein Druck, kein Aufholen – 5 entspannte Minuten reichen, und deine Ohren sind wieder da. 🎧",
      "No pressure, nothing to catch up on — 5 calm minutes and your ears are right back in it. 🎧"
    ));
    if (topic) {
      list.push(tf(
        "Wie wär’s nach ein paar ruhigen Tagen mit einer gemütlichen Runde „{topic}“? 🎧",
        "After a few quiet days, how about a cozy round of “{topic}”? 🎧",
        { topic }
      ));
    }
    list.push(tr(
      "Pause tut dem Gehör oft richtig gut – Lust zu hören, was sich gesetzt hat? 🎧",
      "A break often does your ear wonders — curious to hear what has settled in? 🎧"
    ));
    return list;
  }

  // 7+ Tage Pause (oder fallback bei 0)
  list.push(
    tr(
      "Meine Waschbär-Ohren sind hellwach – Lust auf ein ganz entspanntes Wiederhören? 🎧",
      "My raccoon ears are wide awake — up for a totally relaxed comeback session? 🎧"
    ),
    tr(
      "Auch nach einer längeren Pause finden deine Ohren schnell wieder rein – 3 Minuten reichen. 🎧",
      "Even after a longer break, your ears settle right back in — 3 minutes is plenty. 🎧"
    ),
    tr(
      "Kein Punktestand, kein Stress: Einfach Play drücken und ein paar vertrauten Klängen lauschen. 🎧",
      "No scores, no stress: just hit Play and listen to a few familiar sounds. 🎧"
    ),
    tr(
      "Schön, wenn du mal wieder reinschaust – deine Tagesrunde wartet ganz geduldig auf dich. 🎧",
      "Always lovely when you drop back in — your daily round is waiting patiently for you. 🎧"
    )
  );
  return list;
}

/**
 * Erzeugt motivierende Fortschritts-Hinweise (Wochenziel, sichere Stufen, Übungstage,
 * gelöste Aufgaben, Tagesrunden, Meilensteine, Auffrischen & knifflige Paare).
 */
function buildReminderProgressMessages(ctx = {}, options = {}) {
  const list = [];
  const sameWeek = options.sameCalendarWeek !== false;
  const hintsOn = ctx.hintsOn !== false;
  const achievementsOn = ctx.achievementsOn !== false;

  const weeklyGoal = Math.max(0, Math.trunc(Number(ctx.weeklyGoal) || 0));
  const weekDone = Math.max(0, Math.trunc(Number(ctx.weekDone) || 0));
  if (hintsOn && (weeklyGoal > 0 || ctx.hasWeeklyGoal)) {
    if (weeklyGoal > 0 && sameWeek) {
      if (weekDone >= weeklyGoal) {
        list.push(tf(
          "Dein Wochenziel ({goal} Tage) hast du schon geschafft – heute nur ganz nach Lust und Laune? 🎧",
          "You’ve already reached your weekly goal ({goal} days) — today is purely for fun if you feel like it! 🎧",
          { goal: weeklyGoal }
        ));
      } else if (weeklyGoal - weekDone === 1) {
        list.push(tf(
          "Nur noch 1 Tag bis zu deinem Wochenziel ({done}/{goal}) – deine Ohren schaffen das im Vorbeigehen! 🎧",
          "Just 1 more day to reach your weekly goal ({done}/{goal}) — your ears have got this! 🎧",
          { done: weekDone, goal: weeklyGoal }
        ));
      } else if (weekDone > 0) {
        list.push(tf(
          "Diese Woche schon {done} von {goal} Tagen geschafft – noch ein ruhiger Baustein für dein Wochenziel? 🎧",
          "Already {done} of {goal} days done this week — ready for one more calm step toward your goal? 🎧",
          { done: weekDone, goal: weeklyGoal }
        ));
      } else {
        list.push(tf(
          "Frischer Start fürs Wochenziel ({goal} Tage) – wie wär’s heute mit dem ersten kleinen Baustein? 🎧",
          "Fresh start for your weekly goal ({goal} days) — how about the first small step today? 🎧",
          { goal: weeklyGoal }
        ));
      }
    } else {
      list.push(tr(
        "Noch ein ruhiger Baustein für dein Wochenziel – deine Tagesrunde wartet. 🎧",
        "One calm step towards your weekly goal — your daily round is ready. 🎧"
      ));
    }
  }

  const mastered = Math.max(0, Math.trunc(Number(ctx.masteredLevelsCount) || 0));
  if (hintsOn && mastered === 1) {
    list.push(tr(
      "Deine erste Stufe sitzt schon sicher im Ohr – Lust, heute den nächsten Klang zu entdecken? 🎧",
      "Your first level is already solid — ready to explore the next sound today? 🎧"
    ));
  } else if (hintsOn && mastered >= 2) {
    list.push(tf(
      "Schon {n} Stufen sicher im Ohr – dein Fortschritt kann sich hören lassen! Lust auf die nächste Runde? 🎧",
      "Already {n} levels mastered — your progress is really taking shape! Up for the next round? 🎧",
      { n: mastered }
    ));
  }

  const totalDays = Math.max(0, Math.trunc(Number(ctx.totalPracticeDays) || 0));
  if (totalDays >= 3) {
    list.push(tf(
      "Schon {n} Übungstage gesammelt – genau diese kleinen Schritte machen dein Gehör so stark. 🎧",
      "Already {n} practice days collected — those small steps are what build a strong ear. 🎧",
      { n: totalDays }
    ));
  }

  const solvedMilestone = getReminderSolvedMilestone(ctx.totalSolved);
  if (solvedMilestone >= 25) {
    list.push(tf(
      "Mehr als {n} Aufgaben hast du schon gelöst – deine Ohren leisten ganze Arbeit! Lust auf ein paar neue Klänge? 🎧",
      "You’ve already solved over {n} tasks — your ears are doing wonderful work! Up for a few fresh sounds? 🎧",
      { n: solvedMilestone }
    ));
  }

  const dailyRounds = Math.max(0, Math.trunc(Number(ctx.dailyRoundsCompleted) || 0));
  if (dailyRounds >= 3) {
    list.push(tf(
      "Schon {n} Tagesrunden geschafft – deine Ohren lieben diese kleinen Hörpausen. 🎧",
      "Already {n} daily rounds completed — your ears love these short listening breaks. 🎧",
      { n: dailyRounds }
    ));
  }

  const unlockedCount = Math.max(0, Math.trunc(Number(ctx.unlockedAchievementsCount) || 0));
  if (achievementsOn && unlockedCount >= 3) {
    list.push(tf(
      "Schon {n} Meilensteine gesammelt – Lust, heute gemütlich weiterzulauschen? 🎧",
      "Already {n} milestones collected — up for a cozy listening session today? 🎧",
      { n: unlockedCount }
    ));
  }

  const refreshTopic = String(ctx.refreshTopicLabel || "").trim();
  if (hintsOn && refreshTopic) {
    list.push(tf(
      "Eine sichere Stufe bei „{topic}“ freut sich aufs kurze Auffrischen – 5 Minuten reichen. 🎧",
      "A mastered level in “{topic}” is ready for a quick refresh — 5 minutes is plenty. 🎧",
      { topic: refreshTopic }
    ));
  }

  const pair = String(ctx.trickyPair || "").trim();
  if (hintsOn && pair) {
    list.push(tf(
      "Lust auf einen kurzen Vergleich ({pair})? 5 Minuten reichen. 🎧",
      "Up for a quick comparison ({pair})? 5 minutes is enough. 🎧",
      { pair }
    ));
  }

  return list;
}

function buildReminderGeneralMessages(ctx = {}) {
  const topic = String(ctx.topicLabel || "").trim();
  const list = [];
  if (topic) {
    list.push(tf(
      "Na, hast du heute Lust auf eine kleine Runde „{topic}“? 🎧",
      "Fancy a short round of “{topic}” today? 🎧",
      { topic }
    ));
  }
  list.push(
    tr("Zeit für deine Tagesrunde? 🎧 5 Minuten reichen.", "Time for your daily round? 🎧 5 minutes is enough."),
    tr("Kleine Hörpause gefällig? Deine Tagesrunde wartet auf dich. 🎧", "Ready for a short listening break? Your daily round is waiting. 🎧"),
    tr("Ein paar Klänge zwischendurch? Deine Ohren lernen bei jeder kleinen Runde. 🎧", "A few sounds in between? Your ears grow with every short session. 🎧"),
    tr("Lust auf 5 Minuten entspanntes Lauschen? Kein Punktestand, nur Klang. 🎧", "Up for 5 minutes of calm listening? No scores, just sound. 🎧"),
    tr("Ohren spitzen? Eine kurze Tagesrunde hält dein Gehör spielend fit. 🎧", "Ready to tune in? A short daily round keeps your ear sharp with ease. 🎧"),
    tr("Kurzer Klang-Check heute? Ein paar Minuten am Tag machen den Unterschied. 🎧", "Quick sound check today? A few minutes a day make all the difference. 🎧"),
    tr("Waschbär-Tipp: Schon zwei Minuten genaues Hinhören bringen dein Ohr weiter. 🎧", "Raccoon tip: even two minutes of attentive listening move your ear forward. 🎧"),
    tr("Kurz abschalten und nur dem Klang folgen – deine Tagesrunde steht bereit. 🎧", "Unwind for a moment and just follow the sound — your daily round is ready. 🎧")
  );
  return list;
}

function rotateReminderArray(arr, offset) {
  if (!Array.isArray(arr) || arr.length <= 1) return Array.isArray(arr) ? arr.slice() : [];
  const shift = ((Math.trunc(Number(offset) || 0) % arr.length) + arr.length) % arr.length;
  return arr.map((_, i) => arr[(i + shift) % arr.length]);
}

function pickUnusedReminderMessage(pool, usedSet, offset = 0) {
  if (!Array.isArray(pool) || pool.length === 0) return "";
  const rotated = rotateReminderArray(pool, offset);
  for (const msg of rotated) {
    if (msg && !usedSet.has(msg)) return msg;
  }
  return "";
}

/**
 * Erzeugt eine abwechslungsreiche Liste lokaler Benachrichtigungstexte für einen gegebenen Stand:
 * verzahnt standabhängige Impulse (letzter Übungstag, Fortschritt, Thema, kniffliges Paar, Wochenziel)
 * mit dem allgemeinen Lauscher-Pool.
 */
function buildLocalReminderMessageCandidates(context = {}) {
  const ctx = context && typeof context === "object" ? context : {};
  const offset = Math.abs(Math.trunc(Number(ctx.rotationOffset) || 0));
  const daysSince = typeof ctx.daysSinceLastPractice === "number"
    ? ctx.daysSinceLastPractice
    : (ctx.lastPracticeDay && ctx.todayKey ? diffReminderDayKeys(ctx.todayKey, ctx.lastPracticeDay) : null);

  const recency = daysSince !== null && daysSince >= 1
    ? buildReminderRecencyMessages(ctx, daysSince)
    : (ctx.hasPracticed === false ? buildReminderRecencyMessages(ctx, null) : []);
  const progress = buildReminderProgressMessages(ctx, { sameCalendarWeek: true });
  const general = buildReminderGeneralMessages(ctx);

  const contextual = [...recency, ...progress];
  const rotatedGeneral = rotateReminderArray(general, offset);

  const mixed = [];
  const seen = new Set();
  const pushUnique = (msg) => {
    if (!msg || seen.has(msg)) return;
    seen.add(msg);
    mixed.push(msg);
  };

  let cIdx = 0;
  let gIdx = 0;
  while (cIdx < contextual.length || gIdx < rotatedGeneral.length) {
    if (cIdx < contextual.length) pushUnique(contextual[cIdx++]);
    if (gIdx < rotatedGeneral.length) pushUnique(rotatedGeneral[gIdx++]);
  }
  return mixed;
}

function getLocalReminderMessageText() {
  return buildLocalReminderMessageCandidates(getCurrentReminderContext())[0];
}

/**
 * Berechnet die nächsten konkreten Erinnerungs-Zeitpunkte ab nowDate.
 * Überspringt den heutigen Termin automatisch, wenn heute bereits geübt wurde oder die Uhrzeit vorbei ist.
 */
function buildReminderUpcomingSlots(prefs, ctx = {}, nowDate = null) {
  const safe = sanitizeReminderPrefs(prefs);
  if (!safe.enabled || safe.days.length === 0) return [];
  const ref = nowDate instanceof Date && !Number.isNaN(nowDate.getTime())
    ? nowDate
    : (ctx.nowDate instanceof Date && !Number.isNaN(ctx.nowDate.getTime()) ? ctx.nowDate : new Date());
  const { hour, minute } = parseReminderTime(safe.time);
  const daySet = new Set(safe.days);
  const slots = [];

  for (let dayOffset = 0; dayOffset <= REMINDER_HORIZON_DAYS && slots.length < REMINDER_MAX_SCHEDULED_OCCURRENCES; dayOffset++) {
    const slotDate = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate() + dayOffset, hour, minute, 0, 0);
    if (!daySet.has(slotDate.getDay())) continue;
    if (dayOffset === 0) {
      if (slotDate.getTime() <= ref.getTime() + REMINDER_MIN_LEAD_MS) continue;
      if (ctx.practicedToday) continue;
    }
    const slotKey = formatReminderLocalDateKey(slotDate);
    const daysSinceLastPractice = ctx.hasPracticed !== false && ctx.lastPracticeDay
      ? diffReminderDayKeys(slotKey, ctx.lastPracticeDay)
      : null;
    const isSameCalendarWeek = Boolean(
      ctx.weekStartKey && ctx.weekEndKey && slotKey >= ctx.weekStartKey && slotKey <= ctx.weekEndKey
    );
    slots.push({
      index: slots.length,
      date: slotDate,
      dateKey: slotKey,
      weekday: slotDate.getDay(),
      daysSinceLastPractice,
      isSameCalendarWeek
    });
  }
  return slots;
}

/**
 * Wählt für einen einzelnen geplanten Termin eine passende, abwechslungsreiche Lauscher-Nachricht:
 * - Slot 0 orientiert sich direkt am aktuellen Übungs-Rhythmus (z. B. „gestern fleißig geübt“).
 * - Hin und wieder (ca. jeder 3. Termin) wird ein Fortschritts-Hinweis eingestreut.
 * - Gelegentlich spricht Lauschebär den Nutzer persönlich mit Namen an.
 * - Keine direkten Wiederholungen über den gesamten Planungszeitraum.
 */
function selectReminderMessageForSlot(ctx, slot, usedBaseMessages, lastBaseRef = null) {
  const offset = Math.abs(Math.trunc(Number(ctx.rotationOffset) || 0));
  const recencyPool = buildReminderRecencyMessages(ctx, slot.daysSinceLastPractice);
  const progressPool = buildReminderProgressMessages(ctx, { sameCalendarWeek: slot.isSameCalendarWeek });
  const generalPool = buildReminderGeneralMessages(ctx);

  let chosen = "";
  const isYesterdaySlot = slot.daysSinceLastPractice === 1;
  const isFirstTimeUser = slot.daysSinceLastPractice === null || ctx.hasPracticed === false;
  const isProgressTurn = !isFirstTimeUser && !isYesterdaySlot && progressPool.length > 0 && (slot.index % 3 === 1);
  const isRecencyTurn = slot.index === 0 || isYesterdaySlot || (slot.index % 3 === 0);

  if (isYesterdaySlot) {
    // Gestern geübt: immer zuerst den passenden Gestern-/Serien-Text wählen
    chosen = pickUnusedReminderMessage(recencyPool, usedBaseMessages, offset + slot.index);
  } else if (isProgressTurn) {
    chosen = pickUnusedReminderMessage(progressPool, usedBaseMessages, offset + Math.floor(slot.index / 3));
  } else if (isRecencyTurn) {
    chosen = pickUnusedReminderMessage(recencyPool, usedBaseMessages, offset + slot.index);
  } else {
    chosen = pickUnusedReminderMessage(generalPool, usedBaseMessages, offset + slot.index);
  }

  // Fallback über die übrigen Pools, falls der gewünschte Pool schon ausgeschöpft ist
  if (!chosen && !isFirstTimeUser) {
    chosen = pickUnusedReminderMessage(progressPool, usedBaseMessages, offset + slot.index);
  }
  if (!chosen) {
    chosen = pickUnusedReminderMessage(generalPool, usedBaseMessages, offset + slot.index);
  }
  if (!chosen) {
    chosen = pickUnusedReminderMessage(recencyPool, usedBaseMessages, offset + slot.index);
  }
  if (!chosen) {
    const prevBase = lastBaseRef?.value || "";
    usedBaseMessages.clear();
    if (prevBase) usedBaseMessages.add(prevBase);
    const fallbackPool = isYesterdaySlot ? recencyPool : generalPool;
    chosen = pickUnusedReminderMessage(fallbackPool, usedBaseMessages, offset + slot.index)
      || rotateReminderArray(fallbackPool, offset + slot.index)[0]
      || generalPool[0]
      || "";
  }

  if (chosen) {
    usedBaseMessages.add(chosen);
    if (lastBaseRef) lastBaseRef.value = chosen;
  }

  // Gelegentliche persönliche Ansprache mit Profilnamen (ca. jede 3. Nachricht, nie zweimal in Folge)
  const shouldPersonalize = Boolean(ctx.userName) && ((slot.index + offset) % 3 === 0);
  if (shouldPersonalize) {
    return applyReminderPersonalGreeting(chosen, ctx.userName, offset + slot.index);
  }
  return chosen;
}

function buildLocalReminderNotifications(prefs, messageTextOrListOrContext, options = {}) {
  const safe = sanitizeReminderPrefs(prefs);
  if (!safe.enabled || safe.days.length === 0) return [];

  const isCustomString = typeof messageTextOrListOrContext === "string" && messageTextOrListOrContext.trim().length > 0;
  const isCustomArray = Array.isArray(messageTextOrListOrContext) && messageTextOrListOrContext.length > 0;
  const ctx = (!isCustomString && !isCustomArray && messageTextOrListOrContext && typeof messageTextOrListOrContext === "object")
    ? messageTextOrListOrContext
    : getCurrentReminderContext(options.nowDate);

  const nowDate = options.nowDate instanceof Date && !Number.isNaN(options.nowDate.getTime())
    ? options.nowDate
    : (ctx.nowDate instanceof Date && !Number.isNaN(ctx.nowDate.getTime()) ? ctx.nowDate : new Date());

  const slots = buildReminderUpcomingSlots(safe, isCustomString || isCustomArray ? { practicedToday: false, nowDate } : ctx, nowDate);
  if (slots.length === 0) return [];

  if (isCustomString) {
    const fixedBody = messageTextOrListOrContext;
    return slots.map((slot, idx) => ({
      id: REMINDER_NOTIFICATION_ID_BASE + idx,
      title: "Lauscher",
      body: fixedBody,
      schedule: {
        at: slot.date,
        allowWhileIdle: true
      }
    }));
  }

  if (isCustomArray) {
    const messages = messageTextOrListOrContext.map(m => String(m));
    return slots.map((slot, idx) => ({
      id: REMINDER_NOTIFICATION_ID_BASE + idx,
      title: "Lauscher",
      body: messages[idx % messages.length],
      schedule: {
        at: slot.date,
        allowWhileIdle: true
      }
    }));
  }

  const usedBaseMessages = new Set();
  const lastBaseRef = { value: "" };
  return slots.map((slot, idx) => ({
    id: REMINDER_NOTIFICATION_ID_BASE + idx,
    title: "Lauscher",
    body: selectReminderMessageForSlot(ctx, slot, usedBaseMessages, lastBaseRef),
    schedule: {
      at: slot.date,
      allowWhileIdle: true
    }
  }));
}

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

function computeReminderContentSignature(prefs, ctx) {
  const lang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
  return [
    lang,
    prefs.enabled ? "1" : "0",
    prefs.time,
    prefs.days.join(","),
    ctx.todayKey || "",
    ctx.userName || "",
    ctx.hintsOn ? "1" : "0",
    ctx.achievementsOn ? "1" : "0",
    ctx.hasPracticed ? "1" : "0",
    ctx.practicedToday ? "1" : "0",
    ctx.lastPracticeDay || "",
    ctx.lastPracticeWasIntense ? "1" : "0",
    ctx.lastPracticeDailyRound ? "1" : "0",
    ctx.lastPracticeHadExam ? "1" : "0",
    ctx.recentDayStreak || 0,
    ctx.lastPracticeTopicLabel || "",
    ctx.topicLabel || "",
    ctx.trickyPair || "",
    ctx.refreshTopicLabel || "",
    ctx.weeklyGoal || 0,
    ctx.weekDone || 0,
    ctx.masteredLevelsCount || 0,
    ctx.totalPracticeDays || 0,
    getReminderSolvedMilestone(ctx.totalSolved),
    ctx.dailyRoundsCompleted || 0,
    ctx.unlockedAchievementsCount || 0,
    ctx.rotationOffset
  ].join("|");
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

    const ctx = getCurrentReminderContext();
    const notifications = buildLocalReminderNotifications(prefs, ctx);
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
    _localReminderLastSignature = computeReminderContentSignature(prefs, ctx);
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
 * (ohne Berechtigungsdialog und ohne Toast; nur wenn sich Tracking-Stand, Tag, Ziel oder Sprache geändert haben).
 */
function refreshLocalRemindersContentIfEnabled() {
  cancelPendingReminderContentRefresh();
  if (!getLocalNotificationsPlugin()) return;
  const prefs = getReminderPrefs();
  if (!prefs.enabled || prefs.days.length === 0) return;
  const sig = computeReminderContentSignature(prefs, getCurrentReminderContext());
  if (sig === _localReminderLastSignature) return;
  syncLocalRemindersSchedule({ requestPermission: false, showToast: false });
}

/**
 * Entprelltes Nachziehen nach Übungs-/Profil-Updates (z. B. nach der ersten Aufgabe heute,
 * beim Erreichen der Tages-Schwelle oder bei geändertem Wochenziel/Profilnamen).
 */
function scheduleLocalRemindersContentRefresh() {
  if (!getLocalNotificationsPlugin()) return;
  const prefs = getReminderPrefs();
  if (!prefs.enabled || prefs.days.length === 0) return;
  const sig = computeReminderContentSignature(prefs, getCurrentReminderContext());
  if (sig === _localReminderLastSignature) return;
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
      plugin.addListener("localNotificationActionPerformed", () => {
        if (!state?.exam?.active && typeof switchView === "function") {
          switchView("home", { animate: false });
        }
      });
    } catch (_) {
      // Listener optional
    }
  }

  renderLocalReminderSettingsUI();
  refreshLocalRemindersContentIfEnabled();
}
