/**
 * Lauscher • Android-Homescreen-Widgets (native Android-App)
 * - Nur aktiv, wenn das Capacitor-Plugin LauscherWidgets vorhanden ist (im Browser und auf iOS inaktiv).
 * - Baut einen lokalisierten JSON-Snapshot (Texte, Fortschritt, aufgelöste Theme-Farben) aus dem bestehenden
 *   App-Stand und schiebt ihn entprellt ans native Android-Plugin (SharedPreferences + AppWidgetManager).
 * - Empfängt Antipp-Ziele (Kaltstart via consumePendingAction, Warmstart via Event „widgetAction“) und
 *   navigiert dorthin, ohne laufende Runden, Prüfungen, Audio- oder Mikrofon-Sitzungen abzubrechen.
 */
"use strict";

const ANDROID_WIDGETS_ENABLED = true;
const ANDROID_WIDGET_PLUGIN_NAME = "LauscherWidgets";
const ANDROID_WIDGET_SNAPSHOT_SCHEMA = 1;
const ANDROID_WIDGET_SYNC_DEBOUNCE_MS = 600;
const ANDROID_WIDGET_RECENT_WEEKS = 4;
const ANDROID_WIDGET_RTL_LANGS = new Set(["ar", "he", "ur", "fa"]);

const ANDROID_WIDGET_DEFAULT_PALETTE_LIGHT = Object.freeze({
  surfaceCard: "#FFFFFF",
  surfaceWarm: "#F3EFE6",
  borderSoft: "#1C3D405B",
  inkPrimary: "#3D405B",
  inkSecondary: "#5E6278",
  inkMuted: "#66697E",
  btnPrimaryBg: "#3D405B",
  btnPrimaryFg: "#FFFFFF",
  sage: "#B8E0C8",
  sageSoft: "#E5F4EB",
  sageStrong: "#2A6648",
  lilacSoft: "#F2EEFF",
  lilacStrong: "#4A3B8C",
  peachSoft: "#FFF0E5",
  peachStrong: "#9C4A1A",
  calLvl1: "#D6ECDF",
  calLvl2: "#92CFAF",
  calLvl3: "#2A6648",
  examDot: "#9C4A1A"
});

const ANDROID_WIDGET_DEFAULT_PALETTE_DARK = Object.freeze({
  surfaceCard: "#232730",
  surfaceWarm: "#2C313D",
  borderSoft: "#26ECEDF3",
  inkPrimary: "#ECEDF3",
  inkSecondary: "#C5C8D4",
  inkMuted: "#9FA4B5",
  btnPrimaryBg: "#8FD7B0",
  btnPrimaryFg: "#191C21",
  sage: "#385E4C",
  sageSoft: "#263B32",
  sageStrong: "#8FD7B0",
  lilacSoft: "#2E2942",
  lilacStrong: "#CABEFF",
  peachSoft: "#3E2C24",
  peachStrong: "#FFC099",
  calLvl1: "#2A4438",
  calLvl2: "#3E6B55",
  calLvl3: "#8FD7B0",
  examDot: "#FFC099"
});

let _androidWidgetSyncTimer = null;
let _androidWidgetLastSignature = "";
let _androidWidgetListenerBound = false;
let _androidWidgetPendingCheckDone = false;

// ---------- FARB- & THEME-AUFLÖSUNG ----------

function clampWidgetByte(n) {
  return Math.max(0, Math.min(255, Math.round(Number(n) || 0)));
}

function byteToWidgetHex(n) {
  return clampWidgetByte(n).toString(16).padStart(2, "0").toUpperCase();
}

/** Wandelt CSS-Farben (#RGB, #RRGGBB, #RRGGBBAA, rgb(), rgba()) in Android-Hex (#RRGGBB oder #AARRGGBB) um. */
function normalizeAndroidWidgetColor(raw, fallback) {
  const str = typeof raw === "string" ? raw.trim() : "";
  if (!str) return fallback;

  const hex3 = /^#([0-9a-fA-F]{3})$/.exec(str);
  if (hex3) {
    const [r, g, b] = hex3[1].split("").map(c => (c + c).toUpperCase());
    return `#${r}${g}${b}`;
  }
  const hex6 = /^#([0-9a-fA-F]{6})$/.exec(str);
  if (hex6) return `#${hex6[1].toUpperCase()}`;

  const hex8 = /^#([0-9a-fA-F]{8})$/.exec(str);
  if (hex8) {
    // CSS nutzt #RRGGBBAA, Android Color.parseColor erwartet #AARRGGBB
    const h = hex8[1].toUpperCase();
    return `#${h.slice(6, 8)}${h.slice(0, 6)}`;
  }

  const rgbMatch = /^rgba?\(\s*([0-9.]+)\s*[,\s]\s*([0-9.]+)\s*[,\s]\s*([0-9.]+)(?:\s*[,/]\s*([0-9.]+%?))?\s*\)$/i.exec(str);
  if (rgbMatch) {
    const r = byteToWidgetHex(parseFloat(rgbMatch[1]));
    const g = byteToWidgetHex(parseFloat(rgbMatch[2]));
    const b = byteToWidgetHex(parseFloat(rgbMatch[3]));
    if (rgbMatch[4] === undefined) return `#${r}${g}${b}`;
    const rawAlpha = rgbMatch[4];
    const alphaFloat = rawAlpha.endsWith("%") ? parseFloat(rawAlpha) / 100 : parseFloat(rawAlpha);
    const a = byteToWidgetHex(Math.max(0, Math.min(1, Number.isFinite(alphaFloat) ? alphaFloat : 1)) * 255);
    return a === "FF" ? `#${r}${g}${b}` : `#${a}${r}${g}${b}`;
  }
  return fallback;
}

function parseHexToRgb(hex) {
  const m = /^#(?:[0-9a-fA-F]{2})?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/.exec(String(hex || ""));
  if (!m) return null;
  return [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)];
}

function mixWidgetHex(hexA, hexB, weightB, fallback) {
  const a = parseHexToRgb(hexA);
  const b = parseHexToRgb(hexB);
  if (!a || !b) return fallback;
  const w = Math.max(0, Math.min(1, Number(weightB) || 0));
  const r = byteToWidgetHex(a[0] * (1 - w) + b[0] * w);
  const g = byteToWidgetHex(a[1] * (1 - w) + b[1] * w);
  const bl = byteToWidgetHex(a[2] * (1 - w) + b[2] * w);
  return `#${r}${g}${bl}`;
}

function withWidgetAlpha(hex, alpha, fallback) {
  const rgb = parseHexToRgb(hex);
  if (!rgb) return fallback;
  const a = byteToWidgetHex(Math.max(0, Math.min(1, Number(alpha) || 0)) * 255);
  return `#${a}${byteToWidgetHex(rgb[0])}${byteToWidgetHex(rgb[1])}${byteToWidgetHex(rgb[2])}`;
}

function deriveWidgetPaletteFromMeta(meta, isDark) {
  const base = isDark ? ANDROID_WIDGET_DEFAULT_PALETTE_DARK : ANDROID_WIDGET_DEFAULT_PALETTE_LIGHT;
  if (!meta || typeof meta !== "object") return { ...base };
  const swatches = Array.isArray(meta.swatches) ? meta.swatches : [];
  const bg = normalizeAndroidWidgetColor(meta.bg, isDark ? "#191C21" : "#FAF7F2");
  const surfaceCard = isDark ? mixWidgetHex(bg, "#FFFFFF", 0.06, base.surfaceCard) : "#FFFFFF";
  const surfaceWarm = isDark ? mixWidgetHex(bg, "#FFFFFF", 0.11, base.surfaceWarm) : mixWidgetHex(bg, "#000000", 0.04, base.surfaceWarm);
  const inkPrimary = normalizeAndroidWidgetColor(meta.track3Label, base.inkPrimary);
  const inkSecondary = mixWidgetHex(inkPrimary, surfaceCard, 0.22, base.inkSecondary);
  const inkMuted = mixWidgetHex(inkPrimary, surfaceCard, 0.34, base.inkMuted);
  const borderSoft = withWidgetAlpha(inkPrimary, isDark ? 0.16 : 0.11, base.borderSoft);

  const sage = normalizeAndroidWidgetColor(swatches[1], base.sage);
  const peach = normalizeAndroidWidgetColor(swatches[2], base.peachSoft);
  const lilac = normalizeAndroidWidgetColor(swatches[3], base.lilacSoft);
  const sageStrong = normalizeAndroidWidgetColor(meta.track1Label, base.sageStrong);
  const peachStrong = normalizeAndroidWidgetColor(meta.track2Label, base.peachStrong);
  const lilacStrong = isDark
    ? mixWidgetHex(lilac, "#FFFFFF", 0.55, base.lilacStrong)
    : mixWidgetHex(lilac, "#1A1633", 0.58, base.lilacStrong);

  const sageSoft = isDark ? mixWidgetHex(surfaceCard, sage, 0.45, base.sageSoft) : mixWidgetHex(surfaceCard, sage, 0.35, base.sageSoft);
  const lilacSoft = isDark ? mixWidgetHex(surfaceCard, lilac, 0.45, base.lilacSoft) : mixWidgetHex(surfaceCard, lilac, 0.38, base.lilacSoft);
  const peachSoft = isDark ? mixWidgetHex(surfaceCard, peach, 0.45, base.peachSoft) : mixWidgetHex(surfaceCard, peach, 0.38, base.peachSoft);

  const btnPrimaryBg = isDark ? sageStrong : inkPrimary;
  const btnPrimaryFg = isDark ? bg : "#FFFFFF";

  return {
    surfaceCard,
    surfaceWarm,
    borderSoft,
    inkPrimary,
    inkSecondary,
    inkMuted,
    btnPrimaryBg,
    btnPrimaryFg,
    sage,
    sageSoft,
    sageStrong,
    lilacSoft,
    lilacStrong,
    peachSoft,
    peachStrong,
    calLvl1: isDark ? mixWidgetHex(surfaceCard, sageStrong, 0.25, base.calLvl1) : mixWidgetHex(surfaceCard, sage, 0.55, base.calLvl1),
    calLvl2: isDark ? mixWidgetHex(surfaceCard, sageStrong, 0.55, base.calLvl2) : mixWidgetHex(sage, sageStrong, 0.35, base.calLvl2),
    calLvl3: sageStrong,
    examDot: peachStrong
  };
}

function readComputedWidgetPaletteOverlay(basePalette, isDark) {
  if (typeof document === "undefined" || !document.documentElement || typeof getComputedStyle !== "function") {
    return basePalette;
  }
  let cs;
  try {
    cs = getComputedStyle(document.documentElement);
  } catch (_) {
    return basePalette;
  }
  if (!cs || typeof cs.getPropertyValue !== "function") return basePalette;
  const pick = (cssVar, fallback) => {
    const val = cs.getPropertyValue(cssVar);
    return val ? normalizeAndroidWidgetColor(val, fallback) : fallback;
  };
  const surfaceCard = pick("--surface-card", basePalette.surfaceCard);
  const sage = pick("--sage", basePalette.sage);
  const sageStrong = pick("--sage-strong", basePalette.sageStrong);
  const peachStrong = pick("--peach-strong", basePalette.peachStrong);
  return {
    surfaceCard,
    surfaceWarm: pick("--surface-warm", basePalette.surfaceWarm),
    borderSoft: pick("--border-soft", basePalette.borderSoft),
    inkPrimary: pick("--raccoon-dark", basePalette.inkPrimary),
    inkSecondary: pick("--raccoon-mid", basePalette.inkSecondary),
    inkMuted: pick("--raccoon-muted", basePalette.inkMuted),
    btnPrimaryBg: pick("--btn-primary-bg", basePalette.btnPrimaryBg),
    btnPrimaryFg: pick("--btn-primary-fg", basePalette.btnPrimaryFg),
    sage,
    sageSoft: pick("--sage-soft", basePalette.sageSoft),
    sageStrong,
    lilacSoft: pick("--lilac-soft", basePalette.lilacSoft),
    lilacStrong: pick("--lilac-strong", basePalette.lilacStrong),
    peachSoft: pick("--peach-soft", basePalette.peachSoft),
    peachStrong,
    calLvl1: isDark ? mixWidgetHex(surfaceCard, sageStrong, 0.25, basePalette.calLvl1) : mixWidgetHex(surfaceCard, sage, 0.55, basePalette.calLvl1),
    calLvl2: isDark ? mixWidgetHex(surfaceCard, sageStrong, 0.55, basePalette.calLvl2) : mixWidgetHex(sage, sageStrong, 0.35, basePalette.calLvl2),
    calLvl3: sageStrong,
    examDot: peachStrong
  };
}

function buildAndroidWidgetThemePalettes() {
  const themeId = typeof state !== "undefined" && state?.settings?.theme ? state.settings.theme : "waldlichtung";
  const rawAppearance = typeof state !== "undefined" && state?.settings?.appearance ? state.settings.appearance : "system";
  const customEntry = typeof getCustomThemeEntry === "function" ? getCustomThemeEntry(themeId) : null;
  const darkOnly = themeId === "metal" || themeId === "mitternacht" || themeId === "klangkosmos";
  const effectiveAppearance = customEntry
    ? (customEntry.isDark ? "dark" : "light")
    : (darkOnly ? "dark" : (typeof resolveEffectiveAppearance === "function" ? resolveEffectiveAppearance(rawAppearance) : "light"));

  const appearancePref = customEntry
    ? (customEntry.isDark ? "dark" : "light")
    : (darkOnly ? "dark" : (rawAppearance === "light" || rawAppearance === "dark" ? rawAppearance : "system"));

  const themeEntry = (typeof THEME_PALETTE_META !== "undefined" && THEME_PALETTE_META[themeId])
    || (typeof THEME_PALETTE_META !== "undefined" && THEME_PALETTE_META.waldlichtung)
    || null;

  let paletteLight = customEntry
    ? deriveWidgetPaletteFromMeta(customEntry.paletteMeta, Boolean(customEntry.isDark))
    : deriveWidgetPaletteFromMeta(themeEntry?.light || themeEntry?.dark, darkOnly);
  let paletteDark = customEntry
    ? deriveWidgetPaletteFromMeta(customEntry.paletteMeta, Boolean(customEntry.isDark))
    : deriveWidgetPaletteFromMeta(themeEntry?.dark || themeEntry?.light, true);

  const domAppearance = typeof document !== "undefined" ? document.documentElement?.getAttribute?.("data-appearance") : null;
  const domTheme = typeof document !== "undefined" ? document.documentElement?.getAttribute?.("data-theme") : null;
  if (domTheme === themeId && (domAppearance === "light" || domAppearance === "dark")) {
    if (customEntry) {
      const overlaid = readComputedWidgetPaletteOverlay(customEntry.isDark ? paletteDark : paletteLight, Boolean(customEntry.isDark));
      paletteLight = overlaid;
      paletteDark = overlaid;
    } else if (darkOnly) {
      const overlaid = readComputedWidgetPaletteOverlay(paletteDark, true);
      paletteLight = overlaid;
      paletteDark = overlaid;
    } else if (domAppearance === "dark") {
      paletteDark = readComputedWidgetPaletteOverlay(paletteDark, true);
    } else {
      paletteLight = readComputedWidgetPaletteOverlay(paletteLight, false);
    }
  }

  return {
    theme: themeId,
    appearancePref,
    effectiveAppearance,
    paletteLight,
    paletteDark
  };
}

// ---------- SNAPSHOT-AUFBAU FÜR ALLE 5 WIDGETS ----------

function getWidgetStaticText(key, deFallback, enFallback) {
  const val = typeof getStaticI18nText === "function" ? getStaticI18nText(key) : null;
  if (val) return val;
  const lang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
  return lang === "de" ? deFallback : (enFallback || deFallback);
}

function buildWidgetContinueSection() {
  const isFirstStart = state?.profile?.hasPracticed === false;
  const kicker = getWidgetStaticText(
    isFirstStart ? "home.firstStartKicker" : "home.continueKicker",
    isFirstStart ? "Dein Einstieg" : "Weiter mit",
    isFirstStart ? "Your first step" : "Continue with"
  );
  const rawCta = getWidgetStaticText(
    isFirstStart ? "home.firstStart" : "home.continue",
    isFirstStart ? "Loslegen" : "Weiterüben",
    isFirstStart ? "Start" : "Continue"
  );
  const cta = String(rawCta || "").replace(/^[▶▸\s]+/, "").trim() || getWidgetStaticText("home.continue", "Weiterüben", "Continue");

  let title = "";
  let sub = "";
  try {
    const pathStep = typeof getHomeFirstPathStep === "function" ? getHomeFirstPathStep()?.step : null;
    if (pathStep && typeof getLearningPathStepTitle === "function") {
      title = getLearningPathStepTitle(pathStep) || "";
      sub = typeof getLearningPathStepSub === "function" ? (getLearningPathStepSub(pathStep) || "") : "";
    } else if (state?.settings?.mode) {
      const cat = typeof getCategoryForMode === "function" ? getCategoryForMode(state.settings.mode) : null;
      title = (cat && typeof getCategoryTitle === "function" ? getCategoryTitle(cat) : "") || "";
      sub = typeof state.getModeSummaryText === "function" ? (state.getModeSummaryText(false) || "") : "";
    }
  } catch (_) {
    // Kataloge noch nicht bereit → sauberer Rückfall
  }
  if (!title) title = "Lauscher";

  return {
    kicker,
    title,
    sub,
    cta,
    isFirstStart,
    target: "continue"
  };
}

function buildWidgetLearningPathSection() {
  const active = typeof getActiveLearningPath === "function" ? getActiveLearningPath() : null;
  const hasPaths = typeof getAvailableLearningPaths === "function" ? getAvailableLearningPaths().length > 0 : false;
  const fallbackTitle = tr("Lernpfad wählen", "Choose a learning path");
  const fallbackSub = tr("Geführte Wege zu einem Ziel – in Etappen.", "Guided routes to a goal – in stages.");

  if (!active || typeof getLearningPathProgress !== "function") {
    return {
      visibleInHome: false,
      hasActive: false,
      hasPaths,
      complete: false,
      pathId: "",
      title: fallbackTitle,
      sub: fallbackSub,
      pct: 0,
      target: "paths"
    };
  }

  const progress = getLearningPathProgress(active);
  const title = typeof active.title === "function" ? active.title() : String(active.id || "");
  const sub = progress.complete
    ? tr("Geschafft! Lust auf einen neuen Pfad?", "Done! Fancy a new path?")
    : `${formatLearningPathStageLine(progress)} · ${tf("Weiter: {step}", "Next: {step}", { step: getLearningPathStepTitle(progress.next.step) })}`;

  return {
    visibleInHome: true,
    hasActive: true,
    hasPaths,
    complete: Boolean(progress.complete),
    pathId: String(active.id || ""),
    title,
    sub,
    pct: Math.max(0, Math.min(100, Math.round(Number(progress.pct) || 0))),
    target: `path:${active.id}`
  };
}

function buildWidgetDailyRoundSection(refDate, todayKey) {
  const hasPracticed = Boolean(state?.profile) && state.profile.hasPracticed !== false;
  const title = getWidgetStaticText("home.dailyRoundTitle", "Tagesrunde", "Daily round");
  const stats = state?.profile?.achievements?.stats || {};
  const lastDoneDay = typeof stats.lastDailyRoundDay === "string" ? stats.lastDailyRoundDay : "";
  const doneToday = Boolean(lastDoneDay && lastDoneDay === todayKey);

  const minutes = typeof getDailyRoundMinutes === "function" && typeof getDailyRoundLength === "function"
    ? getDailyRoundMinutes(getDailyRoundLength())
    : 5;
  const hasRefresh = typeof buildDailyRoundPlan === "function"
    ? buildDailyRoundPlan().blocks.some(b => b.kind === "refresh")
    : false;
  const baseSub = hasRefresh
    ? tf("Auffrischen, Feinschliff & Neues · ≈ {n}\u00A0Min.", "Refresher, fine-tuning & something new · ≈ {n}\u00A0min", { n: minutes })
    : tf("Aufwärmen, Feinschliff & Neues · ≈ {n}\u00A0Min.", "Warm-up, fine-tuning & something new · ≈ {n}\u00A0min", { n: minutes });
  const doneText = tr("Heute geschafft ✓ · Lust auf noch eine?", "Done for today ✓ · Fancy another?");

  let subToday = doneToday ? doneText : baseSub;
  const hintsOn = typeof isProgressHintsEnabled === "function" ? isProgressHintsEnabled() : true;
  const goal = typeof getWeeklyGoalDays === "function" ? getWeeklyGoalDays() : 0;
  if (hasPracticed && hintsOn && goal > 0 && typeof getCurrentWeekPracticeStats === "function") {
    const week = getCurrentWeekPracticeStats(refDate);
    const goalPart = week.practicedCount >= goal
      ? tr("Wochenziel ✓", "Weekly goal ✓")
      : tf("Woche: {done}/{goal}", "Week: {done}/{goal}", { done: week.practicedCount, goal });
    subToday = `${goalPart} · ${subToday}`;
  }

  return {
    visibleInHome: hasPracticed,
    hasPracticed,
    title,
    doneToday,
    lastDoneDay,
    subToday: hasPracticed ? subToday : baseSub,
    subNextDay: baseSub,
    target: hasPracticed ? "round" : "continue"
  };
}

function buildWidgetTrickySection() {
  const hintsOn = typeof isProgressHintsEnabled === "function" ? isProgressHintsEnabled() : true;
  const spot = hintsOn && typeof getTrickySpots === "function" && typeof TRICKY_HOME_MIN_SCORE !== "undefined"
    ? getTrickySpots(1, TRICKY_HOME_MIN_SCORE)[0]
    : null;
  const labels = spot && typeof getTrickySpotLabels === "function" ? getTrickySpotLabels(spot) : null;
  if (!labels) {
    return {
      visibleInHome: false,
      context: "",
      pair: "",
      action: "",
      target: "home"
    };
  }
  const kicker = getWidgetStaticText("space.trickyTitle", "Gerade knifflig", "Tricky right now");
  return {
    visibleInHome: true,
    context: labels.exercise ? `${kicker} · ${labels.exercise}` : kicker,
    pair: typeof getTrickySpotPairText === "function" ? getTrickySpotPairText(labels) : "",
    action: tr("Vergleichen", "Compare"),
    target: "tricky"
  };
}

function buildWidgetOverviewSection(refDate, todayKey) {
  const title = getWidgetStaticText("space.overviewTitle", "Dein Übe-Überblick", "Your practice overview");
  const statsEnabled = typeof isPracticeStatsEnabled === "function" ? isPracticeStatsEnabled() : false;
  const hasStoredStats = typeof hasStoredPracticeStats === "function" ? hasStoredPracticeStats() : false;
  const showCalendar = statsEnabled || hasStoredStats;

  const stats = state?.profile?.achievements?.stats || {};
  const daySet = new Set(Array.isArray(stats.practiceDays) ? stats.practiceDays : []);
  const counts = stats.practiceDayCounts && typeof stats.practiceDayCounts === "object" ? stats.practiceDayCounts : {};
  const daySeconds = stats.practiceDaySeconds && typeof stats.practiceDaySeconds === "object" ? stats.practiceDaySeconds : {};
  const examDays = typeof getPracticeCalendarExamDays === "function" ? getPracticeCalendarExamDays() : new Set();

  const locale = typeof getPracticeCalendarLocale === "function" ? getPracticeCalendarLocale() : (state?.settings?.language || "de");
  const firstWeekday = typeof getPracticeCalendarFirstWeekday === "function" ? getPracticeCalendarFirstWeekday(locale) : 1;

  const refSunday = new Date(2024, 0, 7);
  const weekWeekdayLabels = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(refSunday);
    d.setDate(refSunday.getDate() + ((firstWeekday + i) % 7));
    if (typeof formatPracticeCalendarDate === "function") {
      return formatPracticeCalendarDate(d, { weekday: "narrow" });
    }
    return String(i + 1);
  });

  let weeklyGoal = 0;
  let weekStartDay = "";
  let weekEndDay = "";
  let weekPracticedCount = 0;
  let weekDayPracticed = [0, 0, 0, 0, 0, 0, 0];
  let weekGoalLabel = "";
  let weekGoalEmptyLabel = "";
  let weekGoalReached = false;
  let weekGoalReachedLabel = "";

  if (typeof getCurrentWeekPracticeStats === "function") {
    const week = getCurrentWeekPracticeStats(refDate);
    weekStartDay = week.days[0]?.key || "";
    weekEndDay = week.days[6]?.key || "";
    if (statsEnabled) {
      weeklyGoal = typeof getWeeklyGoalDays === "function" ? getWeeklyGoalDays() : 0;
      weekPracticedCount = week.practicedCount;
      weekDayPracticed = week.days.map(d => (d.practiced ? 1 : 0));
      if (weeklyGoal > 0) {
        weekGoalReached = weekPracticedCount >= weeklyGoal;
        weekGoalLabel = tf("Diese Woche: {done} von {goal} Tagen", "This week: {done} of {goal}\u00A0days", {
          done: weekPracticedCount,
          goal: weeklyGoal
        });
        weekGoalEmptyLabel = tf("Diese Woche: {done} von {goal} Tagen", "This week: {done} of {goal}\u00A0days", {
          done: 0,
          goal: weeklyGoal
        });
        weekGoalReachedLabel = tr("Wochenziel erreicht ✓", "Weekly goal reached ✓");
      }
    }
  }

  // Letzte 4 volle Kalenderwochen (28 Tage), endend am letzten Tag der laufenden Woche
  const recentDays = [];
  let monthPracticedDays = 0;
  if (showCalendar) {
    const offsetInWeek = (refDate.getDay() - firstWeekday + 7) % 7;
    const currentWeekStart = new Date(refDate.getFullYear(), refDate.getMonth(), refDate.getDate() - offsetInWeek);
    const gridStart = new Date(currentWeekStart.getFullYear(), currentWeekStart.getMonth(), currentWeekStart.getDate() - (ANDROID_WIDGET_RECENT_WEEKS - 1) * 7);
    const totalCells = ANDROID_WIDGET_RECENT_WEEKS * 7;
    for (let i = 0; i < totalCells; i++) {
      const cellDate = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + i);
      const key = getLocalDateKey(cellDate.getTime());
      const practiced = daySet.has(key);
      const count = Number(counts[key]) || 0;
      const lvl = practiced && typeof getPracticeDayLevel === "function"
        ? getPracticeDayLevel(daySeconds[key], count)
        : (practiced ? 1 : 0);
      recentDays.push({
        day: key,
        lvl,
        exam: examDays.has(key)
      });
    }

    const monthPrefix = todayKey.slice(0, 7);
    daySet.forEach(key => {
      if (typeof key === "string" && key.startsWith(monthPrefix)) monthPracticedDays += 1;
    });
  }

  const monthSummary = showCalendar
    ? tf("Übungstage: {n}", "Practice days: {n}", { n: monthPracticedDays })
    : "";

  const masteredCount = typeof getMasteredLevels === "function" ? getMasteredLevels().size : 0;
  const noStatsTitle = getWidgetStaticText("space.statsOffTitle", "Übungsstatistik ist ausgeschaltet", "Practice statistics are turned off");
  const noStatsSub = getWidgetStaticText(
    "space.statsOffSub",
    "Dein Lernfortschritt wird trotzdem gespeichert. Ändern kannst du das in den Einstellungen.",
    "Your learning progress is still saved. You can change this in Settings."
  );

  return {
    title,
    statsEnabled,
    showCalendar,
    weeklyGoal,
    weekStartDay,
    weekEndDay,
    firstWeekday,
    weekPracticedCount,
    weekDayPracticed,
    weekWeekdayLabels,
    weekGoalLabel,
    weekGoalEmptyLabel,
    weekGoalReached,
    weekGoalReachedLabel,
    recentDays,
    monthSummary,
    masteredCount,
    noStatsTitle,
    noStatsSub,
    target: "space:overview"
  };
}

/** Erzeugt den vollständigen Snapshot für alle 5 Android-Widgets. */
function buildAndroidWidgetSnapshot(nowDate = new Date()) {
  const ref = nowDate instanceof Date && !Number.isNaN(nowDate.getTime()) ? nowDate : new Date();
  const todayKey = typeof getLocalDateKey === "function" ? getLocalDateKey(ref.getTime()) : ref.toISOString().slice(0, 10);
  const lang = typeof getAppLanguage === "function" ? getAppLanguage() : (state?.settings?.language || "de");
  const dir = ANDROID_WIDGET_RTL_LANGS.has(String(lang || "").toLowerCase()) ? "rtl" : "ltr";
  const themeData = buildAndroidWidgetThemePalettes();

  return {
    schema: ANDROID_WIDGET_SNAPSHOT_SCHEMA,
    generatedDay: todayKey,
    lang,
    dir,
    theme: themeData.theme,
    appearancePref: themeData.appearancePref,
    effectiveAppearance: themeData.effectiveAppearance,
    paletteLight: themeData.paletteLight,
    paletteDark: themeData.paletteDark,
    continueCard: buildWidgetContinueSection(),
    learningPath: buildWidgetLearningPathSection(),
    dailyRound: buildWidgetDailyRoundSection(ref, todayKey),
    tricky: buildWidgetTrickySection(),
    overview: buildWidgetOverviewSection(ref, todayKey)
  };
}

// ---------- ANTIPP-ZIEL & SITZUNGSSCHUTZ ----------

/** Prüft, ob gerade eine laufende Sitzung oder ein offenes Dialogfenster geschützt werden muss. */
function canOpenAndroidWidgetTargetNow() {
  if (state?.exam?.active || state?.dailyRound?.active || state?.practiceMix?.active) return false;
  if (typeof isWelcomeOnboardingOpen === "function" && isWelcomeOnboardingOpen()) return false;
  if (typeof isListeningPauseActive === "function" && isListeningPauseActive()) return false;
  if (typeof isClosingMusicActive === "function" && isClosingMusicActive()) return false;
  if (typeof _tuner !== "undefined" && (_tuner.running || _tuner.starting)) return false;
  if (typeof isPitchCaptureRunning === "function" && isPitchCaptureRunning()) return false;
  if (typeof audioEngine !== "undefined" && typeof audioEngine.isDroneGeneratorRunning === "function" && audioEngine.isDroneGeneratorRunning()) return false;
  if (state?.metronome?.running) return false;
  if (state?.listenOnly?.active) return false;
  if (typeof isExerciseTutorialActive === "function" && isExerciseTutorialActive()) return false;
  const openModal = typeof getOpenModalName === "function" ? getOpenModalName() : null;
  if (openModal && openModal !== "dailyRound") return false;
  return true;
}

/** Öffnet das Ziel eines Android-Widgets in der App, ohne laufende Sitzungen abzubrechen. */
function openAndroidWidgetTarget(rawTarget) {
  if (!ANDROID_WIDGETS_ENABLED) return false;
  if (!canOpenAndroidWidgetTargetNow()) return false;

  const openModal = typeof getOpenModalName === "function" ? getOpenModalName() : null;
  if (openModal === "dailyRound") {
    if (typeof setModalVisibility === "function") setModalVisibility(null);
    if (typeof replaceAppHistory === "function") replaceAppHistory(null);
  }

  const target = String(rawTarget || "home").trim();
  const colonIdx = target.indexOf(":");
  const kind = colonIdx >= 0 ? target.slice(0, colonIdx) : target;
  const arg = colonIdx >= 0 ? target.slice(colonIdx + 1) : "";

  if (kind === "continue") {
    if (typeof launchHomeFirstPathStep === "function" && launchHomeFirstPathStep()) return true;
    state.exerciseReturnView = "home";
    if (typeof switchView === "function") switchView("exercise", { animate: false });
    return true;
  }

  if (kind === "round") {
    if (typeof switchView === "function") switchView("home", { animate: false });
    if (state?.profile?.hasPracticed !== false && typeof openDailyRoundStart === "function") {
      openDailyRoundStart();
    }
    return true;
  }

  if (kind === "path") {
    const available = typeof getAvailableLearningPaths === "function" ? getAvailableLearningPaths() : [];
    const match = arg ? available.find(p => p && p.id === arg) : null;
    if (match && typeof openLearningPathDetail === "function") {
      openLearningPathDetail(match.id);
      return true;
    }
    if (typeof openLearningPathsOverview === "function") {
      openLearningPathsOverview();
      return true;
    }
  }

  if (kind === "paths") {
    if (typeof openLearningPathsOverview === "function") {
      openLearningPathsOverview();
      return true;
    }
  }

  if (kind === "tricky") {
    const hintsOn = typeof isProgressHintsEnabled === "function" ? isProgressHintsEnabled() : true;
    const spot = hintsOn && typeof getTrickySpots === "function" && typeof TRICKY_HOME_MIN_SCORE !== "undefined"
      ? getTrickySpots(1, TRICKY_HOME_MIN_SCORE)[0]
      : null;
    if (spot && typeof startFocusDrill === "function") {
      startFocusDrill(spot);
      return true;
    }
    if (typeof switchView === "function") switchView("home", { animate: false });
    return true;
  }

  if (kind === "space") {
    if (typeof switchView === "function") switchView("space", { animate: false });
    if (arg === "overview" && typeof document !== "undefined") {
      const card = document.getElementById("spaceOverviewCard");
      if (card && typeof card.scrollIntoView === "function") {
        try {
          card.scrollIntoView({ behavior: "auto", block: "start" });
        } catch (_) {
          // Scroll optional
        }
      }
    }
    return true;
  }

  if (typeof switchView === "function") switchView("home", { animate: false });
  return true;
}

// ---------- CAPACITOR-BRÜCKE & SYNC ----------

function getAndroidWidgetsPlugin() {
  if (!ANDROID_WIDGETS_ENABLED) return null;
  if (typeof getCapacitorNativePlugin !== "function") return null;
  return getCapacitorNativePlugin(ANDROID_WIDGET_PLUGIN_NAME);
}

function syncAndroidWidgetsNow({ force = false, nowDate } = {}) {
  if (!ANDROID_WIDGETS_ENABLED) return Promise.resolve(false);
  const plugin = getAndroidWidgetsPlugin();
  if (!plugin || typeof plugin.updateSnapshot !== "function") return Promise.resolve(false);

  let payload = "";
  try {
    const snapshot = buildAndroidWidgetSnapshot(nowDate);
    payload = JSON.stringify(snapshot);
  } catch (_) {
    return Promise.resolve(false);
  }
  if (!force && payload === _androidWidgetLastSignature) return Promise.resolve(false);
  _androidWidgetLastSignature = payload;

  try {
    return Promise.resolve(plugin.updateSnapshot({ payload }))
      .then(() => true)
      .catch(() => false);
  } catch (_) {
    return Promise.resolve(false);
  }
}

function scheduleAndroidWidgetSync({ immediate = false, force = false } = {}) {
  if (!ANDROID_WIDGETS_ENABLED) return;
  if (!getAndroidWidgetsPlugin()) return;
  if (_androidWidgetSyncTimer) {
    clearTimeout(_androidWidgetSyncTimer);
    _androidWidgetSyncTimer = null;
  }
  if (immediate) {
    syncAndroidWidgetsNow({ force });
    return;
  }
  _androidWidgetSyncTimer = setTimeout(() => {
    _androidWidgetSyncTimer = null;
    syncAndroidWidgetsNow({ force });
  }, ANDROID_WIDGET_SYNC_DEBOUNCE_MS);
}

function clearAndroidWidgetSnapshot() {
  if (_androidWidgetSyncTimer) {
    clearTimeout(_androidWidgetSyncTimer);
    _androidWidgetSyncTimer = null;
  }
  _androidWidgetLastSignature = "";
  const plugin = getAndroidWidgetsPlugin();
  if (!plugin || typeof plugin.clearSnapshot !== "function") return;
  try {
    Promise.resolve(plugin.clearSnapshot()).catch(() => {});
  } catch (_) {
    // Ignorieren
  }
}

function initAndroidWidgets() {
  if (!ANDROID_WIDGETS_ENABLED) return;
  const plugin = getAndroidWidgetsPlugin();
  if (!plugin) return;

  if (!_androidWidgetListenerBound && typeof plugin.addListener === "function") {
    _androidWidgetListenerBound = true;
    try {
      plugin.addListener("widgetAction", (event) => {
        if (event && event.target) openAndroidWidgetTarget(event.target);
      });
    } catch (_) {
      // Listener optional
    }
  }

  if (!_androidWidgetPendingCheckDone && typeof plugin.consumePendingAction === "function") {
    _androidWidgetPendingCheckDone = true;
    try {
      Promise.resolve(plugin.consumePendingAction())
        .then((res) => {
          if (res && res.target) openAndroidWidgetTarget(res.target);
        })
        .catch(() => {});
    } catch (_) {
      // Ignorieren
    }
  }

  scheduleAndroidWidgetSync({ immediate: true });
}
