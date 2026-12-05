/**
 * Lauscher • Übe-Überblick (Phase 1, Schritt 3)
 * - Übe-Kalender im Konto (#spaceOverviewCard) aus achievements.stats.practiceDays / practiceDayCounts
 * - „Gerade knifflig“: die am häufigsten verwechselten Paare aus profile.reviewConfusions
 *   (Startseite #homeTrickyHint, Konto #spaceTrickyList)
 * - Vergleichs-Drill (state.focusDrill): FOCUS_DRILL_TASKS Aufgaben, in denen die beiden Elemente
 *   bevorzugt drankommen. Greift über pickSessionReviewKey() (js/generators.js) in allen Übungen mit Review-Pool.
 * - Schalter „Fortschrittshinweise“ (profile.showProgressHints) blendet die Knifflig-Hinweise aus.
 */
"use strict";

const FOCUS_DRILL_TASKS = 8;
const FOCUS_DRILL_PICK_CHANCE = 0.6;        // Anteil der Aufgaben, die eines der beiden Fokus-Elemente abfragen
const TRICKY_MIN_SCORE = 1.5;                // Summe beider Richtungen (1 = eine frische Verwechslung)
const TRICKY_HOME_MIN_SCORE = 2;             // Startseite nur bei klarem Kandidaten
const PRACTICE_CALENDAR_MAX_MONTHS_BACK = 12;
const PRACTICE_CALENDAR_LEVELS = [5, 15];   // ab 5 bzw. 15 gelösten Aufgaben kräftigerer Punkt

let _practiceCalendarMonthOffset = 0;        // 0 = aktueller Monat, -1 = Vormonat …

// ---------- Übungen, die Knifflig-Hinweise & Drill unterstützen ----------
// mode: zu startende Übung, setting: Stufen-Einstellung, levels: in Frage kommende Stufen,
// pool(lvl): abgefragte Schlüssel dieser Stufe, label(key): kurze Bezeichnung
function makeIntervalFocusConfig(mode) {
  return {
    mode,
    setting: "intervalDifficulty",
    levels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    pool: lvl => getIntervalPoolForLevel(lvl),
    label: key => getLocalizedIntervalDef(key)?.label
  };
}

function makeChordFocusConfig(mode) {
  return {
    mode,
    setting: "chordDifficulty",
    levels: [1, 2, 3, 4],
    pool: lvl => CHORD_LEVEL_POOLS[lvl] || [],
    label: key => getLocalizedChordDef(key)?.label
  };
}

function makeCadenceFocusConfig(mode, isMinor) {
  return {
    mode,
    setting: "difficulty",
    levels: [1, 2, 3, 4],
    pool: lvl => getCadencePoolForLevel(lvl, isMinor),
    label: key => key
  };
}

function makeSolfegeFocusConfig(isMinor) {
  return {
    mode: "solfege",
    setting: "solfegeDifficulty",
    levels: isMinor ? [9, 10, 11, 12, 13, 14, 15, 16] : [1, 2, 3, 4, 5, 6, 7, 8],
    pool: lvl => getSolfegeActiveSteps(getSolfegeLevelConfig(lvl)).map(st => st.key),
    label: key => {
      const step = getSolfegeScaleSteps(isMinor ? "minor" : "major").find(st => st.key === key);
      if (!step) return key;
      return key === "Do_high" ? `${step.syllable} ↑` : step.syllable;
    }
  };
}

function makeChoicesFocusConfig(mode, setting, levelTable, labelOf) {
  return {
    mode,
    setting,
    levels: Object.keys(levelTable).map(Number),
    pool: lvl => levelTable[lvl]?.choices || [],
    label: labelOf
  };
}

let _focusScopeConfig = null;
function getFocusScopeConfig(scope) {
  if (!_focusScopeConfig) {
    const modeLabel = key => {
      const def = getLocalizedModeDef(key);
      return def?.baseRoman || def?.roman || key;
    };
    _focusScopeConfig = {
      "interval-melodic": makeIntervalFocusConfig("interval-melodic"),
      "interval-melodic-down": makeIntervalFocusConfig("interval-melodic-down"),
      "interval-harmonic": makeIntervalFocusConfig("interval-harmonic"),
      "interval-drone": makeIntervalFocusConfig("interval-drone"),
      "chord-arp-up": makeChordFocusConfig("chord-arp-up"),
      "chord-arp-down": makeChordFocusConfig("chord-arp-down"),
      "interval-chords": makeChordFocusConfig("interval-chords"),
      "chord-inversions": makeChoicesFocusConfig("chord-inversions", "chordInversionDifficulty", CHORD_INVERSION_LEVELS,
        key => getLocalizedChordInversionDef(key)?.short),
      "cadence": makeCadenceFocusConfig("cadence", false),
      "cadence-minor": makeCadenceFocusConfig("cadence-minor", true),
      "solfege": makeSolfegeFocusConfig(false),
      "solfege-minor": makeSolfegeFocusConfig(true),
      "rhythm-meter": {
        mode: "rhythm-meter",
        setting: "rhythmMeterDifficulty",
        levels: Object.keys(RHYTHM_METER_LEVELS).map(Number),
        pool: lvl => RHYTHM_METER_LEVELS[lvl] || [],
        label: key => getLocalizedRhythmMeter(key)?.symbol || key
      },
      "intonation": makeChoicesFocusConfig("intonation", "intonationDifficulty", INTONATION_LEVELS,
        key => getIntonationChoiceItem(key)?.short || key),
      "prod-tone": makeChoicesFocusConfig("prod-tone", "prodToneDifficulty", PROD_TONE_LEVELS,
        key => getLocalizedProdFreq(key)?.symbol || key),
      "prod-eq-noise": makeChoicesFocusConfig("prod-eq-noise", "prodEqNoiseDifficulty", PROD_EQ_NOISE_LEVELS,
        key => getLocalizedProdFreq(key)?.symbol || key),
      "modes-scale": makeChoicesFocusConfig("modes-scale", "modesScaleDifficulty", MODE_SCALE_LEVELS, modeLabel),
      "modes-char": makeChoicesFocusConfig("modes-char", "modesCharDifficulty", MODE_CHAR_LEVELS, modeLabel),
      "modes-cadence": makeChoicesFocusConfig("modes-cadence", "modesCadenceDifficulty", MODE_CADENCE_LEVELS, modeLabel)
    };
  }
  return _focusScopeConfig[scope] || null;
}

function isProgressHintsEnabled() {
  return state?.profile?.showProgressHints !== false;
}

function getFocusScopeAllowedLevels(cfg) {
  if (!cfg || !Array.isArray(cfg.levels)) return [];
  if (typeof isExplorerModeEnabled === "function" && isExplorerModeEnabled()) {
    if (typeof isModeAllowedInExplorerMix === "function" && !isModeAllowedInExplorerMix(cfg.mode)) {
      return [];
    }
    const maxLvl = typeof EXPLORER_MODE_POLICY === "object"
      ? EXPLORER_MODE_POLICY.maxLevelsByMode?.[cfg.mode]
      : null;
    if (typeof maxLvl !== "number") return [];
    const filtered = typeof getExplorerAllowedLevelsForMix === "function"
      ? getExplorerAllowedLevelsForMix(cfg.mode, cfg.levels)
      : cfg.levels;
    return filtered.filter(lvl => Number(lvl) <= maxLvl);
  }
  return cfg.levels;
}

// ---------- „Gerade knifflig“ ----------
/**
 * Die stärksten Verwechslungs-Paare (beide Richtungen zusammengezählt), höchstes zuerst:
 * [{ scope, keys: [a, b], score }]. Nur Paare, deren beide Elemente noch in einer Stufe gemeinsam vorkommen.
 */
function getTrickySpots(limit = 3, minScore = TRICKY_MIN_SCORE) {
  const all = state?.profile?.reviewConfusions;
  if (!all || typeof all !== "object") return [];
  const today = getReviewWeightDay();
  const spots = [];
  Object.keys(all).forEach(scope => {
    const cfg = getFocusScopeConfig(scope);
    const bucket = all[scope];
    if (!cfg || !bucket || typeof bucket !== "object") return;
    if (!getFocusScopeAllowedLevels(cfg).length) return;
    const pairs = new Map();
    Object.keys(bucket).forEach(pairKey => {
      const [target, chosen] = pairKey.split(">");
      if (!target || !chosen) return;
      const keys = [target, chosen].sort();
      const id = keys.join("|");
      const score = getEffectiveReviewWeight(bucket[pairKey], today);
      const entry = pairs.get(id) || { scope, keys, score: 0, lead: target, leadScore: -1 };
      entry.score += score;
      // Zuerst nennen: das Element, das häufiger gesucht und verfehlt wurde
      if (score > entry.leadScore) {
        entry.lead = target;
        entry.leadScore = score;
      }
      pairs.set(id, entry);
    });
    pairs.forEach(entry => {
      if (entry.score < minScore) return;
      if (getFocusDrillLevel(scope, entry.keys) == null) return;
      const other = entry.keys.find(k => k !== entry.lead) ?? entry.keys[1];
      spots.push({ scope, keys: [entry.lead, other], score: Math.round(entry.score * 100) / 100 });
    });
  });
  spots.sort((a, b) => b.score - a.score);
  return spots.slice(0, Math.max(0, limit));
}

function getTrickySpotLabels(spot) {
  const cfg = getFocusScopeConfig(spot?.scope);
  if (!cfg) return null;
  const labelOf = key => {
    try {
      return String(cfg.label(key) || key);
    } catch (_) {
      return String(key);
    }
  };
  let exerciseLabel = "";
  try {
    exerciseLabel = getLocalizedMixModeLabel(cfg.mode) || "";
  } catch (_) {
    exerciseLabel = "";
  }
  if (spot.scope === "solfege-minor") exerciseLabel = `${exerciseLabel} (${tr("Moll", "Minor")})`;
  return {
    a: labelOf(spot.keys[0]),
    b: labelOf(spot.keys[1]),
    exercise: exerciseLabel
  };
}

function getTrickySpotPairText(labels) {
  return `${labels.a} ↔ ${labels.b}`;
}

// ---------- Vergleichs-Drill ----------
/** Stufe, auf der beide Elemente abgefragt werden: die aktuelle, sonst die niedrigste passende (null = keine) */
function getFocusDrillLevel(scope, keys) {
  const cfg = getFocusScopeConfig(scope);
  if (!cfg || !Array.isArray(keys) || keys.length !== 2) return null;
  const allowedLevels = getFocusScopeAllowedLevels(cfg);
  if (!allowedLevels.length) return null;
  const hasBoth = lvl => {
    try {
      const pool = cfg.pool(lvl) || [];
      return keys.every(k => pool.includes(k));
    } catch (_) {
      return false;
    }
  };
  const current = parseInt(state?.settings?.[cfg.setting], 10);
  const isSameMode = state?.settings?.mode === cfg.mode;
  if (isSameMode && allowedLevels.includes(current) && hasBoth(current)) return current;
  const found = allowedLevels.find(hasBoth);
  return found ?? null;
}

function cancelFocusDrill() {
  state.focusDrill = null;
}

function startFocusDrill(spot) {
  if (!spot || state.exam?.active) return false;
  const cfg = getFocusScopeConfig(spot.scope);
  const level = getFocusDrillLevel(spot.scope, spot.keys);
  if (!cfg || level == null) return false;

  const labels = getTrickySpotLabels(spot);
  state.settings[cfg.setting] = level;
  state.setMode(cfg.mode);
  state.focusDrill = {
    scope: spot.scope,
    keys: [...spot.keys],
    remaining: FOCUS_DRILL_TASKS,
    lastKey: null
  };
  state.exerciseReturnView = state.currentView === "space" ? "space" : "home";
  switchView("exercise");
  if (labels && typeof showAppToast === "function") {
    showAppToast(tf("Vergleich: {pair}", "Comparison: {pair}", { pair: getTrickySpotPairText(labels) }), "success");
  }
  return true;
}

/** Aufruf aus pickSessionReviewKey(): Schlüssel des Drills oder null (= normale Auswahl) */
function pickFocusDrillKey(scope, pool, lastKey = null) {
  const drill = state?.focusDrill;
  if (!drill || drill.scope !== scope || state.exam?.active || state.listenOnly?.active) return null;
  const present = drill.keys.filter(k => pool.includes(k));
  if (!present.length) return null;
  if (Math.random() >= FOCUS_DRILL_PICK_CHANCE) return null;
  const fresh = present.filter(k => k !== lastKey);
  const options = fresh.length ? fresh : present;
  const key = options[Math.floor(Math.random() * options.length)];
  drill.lastKey = key;
  return key;
}

/** Aufruf aus recordExerciseStreakSuccess() (js/exercise-stage.js): einmal pro gelöster Aufgabe */
function noteFocusDrillSolved(ex) {
  const drill = state?.focusDrill;
  if (!drill || state.exam?.active) return;
  // Andere Übung gewählt: Drill endet still
  if (!ex || ex.reviewScope !== drill.scope) {
    cancelFocusDrill();
    return;
  }
  drill.remaining -= 1;
  if (drill.remaining > 0) return;
  cancelFocusDrill();
  // Drill als Teil der Tagesrunde: kein eigener Abschluss-Hinweis
  if (drill.silent) return;
  if (typeof showAppToast === "function") {
    showAppToast(tr("Vergleich geschafft – weiter wie gewohnt.", "Comparison done – back to normal practice."), "success");
  }
}

// ---------- Startseite: eine kompakte Zeile in der Hero-Karte ----------
function renderHomeTrickyHint() {
  const btn = document.getElementById("homeTrickyHint");
  if (!btn) return;
  const spot = isProgressHintsEnabled() && !state.exam?.active
    ? getTrickySpots(1, TRICKY_HOME_MIN_SCORE)[0]
    : null;
  const labels = spot ? getTrickySpotLabels(spot) : null;
  btn.classList.toggle("hidden", !labels);
  if (!labels) {
    btn._trickySpot = null;
    return;
  }
  btn._trickySpot = spot;
  const pairEl = document.getElementById("homeTrickyPair");
  const contextEl = document.getElementById("homeTrickyContext");
  const actionEl = document.getElementById("homeTrickyAction");
  const kicker = getStaticI18nText("space.trickyTitle") || tr("Gerade knifflig", "Tricky right now");
  const action = tr("Vergleichen", "Compare");
  if (pairEl) pairEl.textContent = getTrickySpotPairText(labels);
  if (contextEl) contextEl.textContent = labels.exercise ? `${kicker} · ${labels.exercise}` : kicker;
  if (actionEl) actionEl.textContent = action;
  btn.setAttribute("aria-label", [action, getTrickySpotPairText(labels), labels.exercise].filter(Boolean).join(" – "));
}

// ---------- Konto: Übe-Überblick ----------
function getPracticeCalendarLocale() {
  const lang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
  return lang || "de";
}

/** Erster Wochentag (0 = Sonntag … 6 = Samstag) nach Sprache, Rückfall Montag */
function getPracticeCalendarFirstWeekday(locale) {
  try {
    const loc = new Intl.Locale(locale);
    const info = typeof loc.getWeekInfo === "function" ? loc.getWeekInfo() : loc.weekInfo;
    const first = Number(info?.firstDay);
    if (first >= 1 && first <= 7) return first % 7;
  } catch (_) {
    // ältere Browser: Montag
  }
  return 1;
}

function formatPracticeCalendarDate(date, options) {
  try {
    return new Intl.DateTimeFormat(getPracticeCalendarLocale(), options).format(date);
  } catch (_) {
    return date.toDateString();
  }
}

function getPracticeDayLevel(count) {
  if (count >= PRACTICE_CALENDAR_LEVELS[1]) return 3;
  if (count >= PRACTICE_CALENDAR_LEVELS[0]) return 2;
  return 1;
}

function renderPracticeCalendar() {
  const host = document.getElementById("spacePracticeCalendar");
  if (!host) return;
  const stats = state?.profile?.achievements?.stats || {};
  const days = new Set(Array.isArray(stats.practiceDays) ? stats.practiceDays : []);
  const counts = stats.practiceDayCounts && typeof stats.practiceDayCounts === "object" ? stats.practiceDayCounts : {};

  const now = new Date();
  const todayKey = getLocalDateKey(now.getTime());
  _practiceCalendarMonthOffset = Math.max(-PRACTICE_CALENDAR_MAX_MONTHS_BACK, Math.min(0, _practiceCalendarMonthOffset));
  const monthStart = new Date(now.getFullYear(), now.getMonth() + _practiceCalendarMonthOffset, 1);
  const year = monthStart.getFullYear();
  const month = monthStart.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const locale = getPracticeCalendarLocale();
  const firstWeekday = getPracticeCalendarFirstWeekday(locale);
  const leading = (monthStart.getDay() - firstWeekday + 7) % 7;

  const monthLabel = formatPracticeCalendarDate(monthStart, { month: "long", year: "numeric" });
  let practicedInMonth = 0;
  let tasksInMonth = 0;
  const cells = [];
  for (let i = 0; i < leading; i++) cells.push(`<span class="practice-cal-day is-empty" aria-hidden="true"></span>`);
  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(year, month, d);
    const key = getLocalDateKey(date.getTime());
    const isFuture = key > todayKey;
    const practiced = days.has(key);
    const count = Number(counts[key]) || 0;
    if (practiced) practicedInMonth += 1;
    tasksInMonth += count;
    const level = practiced ? getPracticeDayLevel(count) : 0;
    const dateLabel = formatPracticeCalendarDate(date, { weekday: "long", day: "numeric", month: "long" });
    const detail = practiced
      ? (count > 0 ? tf("Gelöste Aufgaben: {n}", "Solved tasks: {n}", { n: count }) : tr("Geübt", "Practised"))
      : tr("Nicht geübt", "Not practised");
    const cls = [
      "practice-cal-day",
      level ? `is-practiced lvl-${level}` : "",
      key === todayKey ? "is-today" : "",
      isFuture ? "is-future" : ""
    ].filter(Boolean).join(" ");
    const aria = isFuture ? dateLabel : `${dateLabel}: ${detail}`;
    cells.push(`<span class="${cls}" role="gridcell" aria-label="${escapeHtml(aria)}" title="${escapeHtml(aria)}"><span class="practice-cal-num" aria-hidden="true">${d}</span></span>`);
  }

  // Wochentags-Köpfe (schmal) ab dem ersten Wochentag der Sprache
  const refSunday = new Date(2024, 0, 7); // ein Sonntag
  const heads = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(refSunday);
    date.setDate(refSunday.getDate() + ((firstWeekday + i) % 7));
    const narrow = formatPracticeCalendarDate(date, { weekday: "narrow" });
    const long = formatPracticeCalendarDate(date, { weekday: "long" });
    return `<span class="practice-cal-head" role="columnheader" aria-label="${escapeHtml(long)}">${escapeHtml(narrow)}</span>`;
  }).join("");

  const isCurrentMonth = _practiceCalendarMonthOffset === 0;
  const isOldest = _practiceCalendarMonthOffset <= -PRACTICE_CALENDAR_MAX_MONTHS_BACK;
  // Kopf: Monat + Zusammenfassung links, Blätter-Knöpfe rechts
  const summary = tasksInMonth > 0
    ? tf("Übungstage: {days} · Aufgaben: {tasks}", "Practice days: {days} · Tasks: {tasks}", { days: practicedInMonth, tasks: tasksInMonth })
    : tf("Übungstage: {n}", "Practice days: {n}", { n: practicedInMonth });
  const chevron = (dir) => `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${dir < 0 ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"}"/></svg>`;
  host.innerHTML = `
    <div class="practice-cal-nav">
      <span class="practice-cal-titles" aria-live="polite">
        <span class="practice-cal-month">${escapeHtml(monthLabel)}</span>
        <span class="practice-cal-summary">${escapeHtml(summary)}</span>
      </span>
      <button type="button" class="practice-cal-nav-btn" data-practice-cal-step="-1" aria-label="${escapeHtml(tr("Vorheriger Monat", "Previous month"))}"${isOldest ? " disabled" : ""}>${chevron(-1)}</button>
      <button type="button" class="practice-cal-nav-btn" data-practice-cal-step="1" aria-label="${escapeHtml(tr("Nächster Monat", "Next month"))}"${isCurrentMonth ? " disabled" : ""}>${chevron(1)}</button>
    </div>
    <div class="practice-cal-grid" role="grid" aria-label="${escapeHtml(monthLabel)}">
      <div class="practice-cal-row" role="row">${heads}</div>
      <div class="practice-cal-row practice-cal-days" role="row">${cells.join("")}</div>
    </div>`;

  host.querySelectorAll("[data-practice-cal-step]").forEach(btn => {
    btn.addEventListener("click", () => {
      _practiceCalendarMonthOffset += Number(btn.dataset.practiceCalStep) || 0;
      renderPracticeCalendar();
      host.querySelector(`[data-practice-cal-step="${btn.dataset.practiceCalStep}"]:not([disabled])`)?.focus();
    });
  });
}

function renderSpaceTrickyList() {
  const wrap = document.getElementById("spaceTrickyWrap");
  const list = document.getElementById("spaceTrickyList");
  if (!wrap || !list) return;
  const spots = isProgressHintsEnabled() ? getTrickySpots(3) : [];
  wrap.classList.toggle("hidden", !spots.length);
  if (!spots.length) {
    list.innerHTML = "";
    return;
  }
  const action = tr("Vergleichen", "Compare");
  const drillHint = tf("Vergleich mit {n} Aufgaben", "Comparison with {n} tasks", { n: FOCUS_DRILL_TASKS });
  list.innerHTML = spots.map((spot, idx) => {
    const labels = getTrickySpotLabels(spot);
    if (!labels) return "";
    const pair = getTrickySpotPairText(labels);
    return `
      <li>
        <button type="button" class="account-row account-tricky-row" data-tricky-idx="${idx}" aria-label="${escapeHtml(`${action}: ${pair}`)}">
          <span class="account-row-tile tile-peach" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h12l-3-3M17 17H5l3 3"/></svg></span>
          <span class="account-row-text">
            <span class="account-row-title">${escapeHtml(pair)}</span>
            <span class="account-row-sub">${escapeHtml(`${labels.exercise} · ${drillHint}`)}</span>
          </span>
          <svg class="account-row-chevron" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
        </button>
      </li>`;
  }).join("");
  list.querySelectorAll("[data-tricky-idx]").forEach(btn => {
    btn.addEventListener("click", () => startFocusDrill(spots[Number(btn.dataset.trickyIdx)]));
  });
}

function renderSpaceOverviewCard() {
  if (!document.getElementById("spaceOverviewCard") || !state?.profile) return;
  renderPracticeCalendar();
  renderSpaceWeeklyGoal();
  renderSpaceTrickyList();
}

// ---------- Flexibles Wochenziel (Phase 1, Schritt 7a) ----------
function getWeeklyGoalDays() {
  const raw = state?.profile?.weeklyGoalDays;
  return typeof sanitizeWeeklyGoalDays === "function" ? sanitizeWeeklyGoalDays(raw) : 0;
}

/**
 * Zählt die Übungstage in der aktuellen Kalenderwoche (Wochenstart nach App-Sprache).
 * Für Tests lassen sich Datum, Übungstage-Liste und Wochenstart direkt übergeben.
 */
function getCurrentWeekPracticeStats(nowDate = new Date(), practiceDaysInput = null, firstWeekdayOverride = null) {
  const ref = nowDate instanceof Date && !Number.isNaN(nowDate.getTime()) ? nowDate : new Date();
  const rawDays = Array.isArray(practiceDaysInput)
    ? practiceDaysInput
    : (Array.isArray(state?.profile?.achievements?.stats?.practiceDays) ? state.profile.achievements.stats.practiceDays : []);
  const daySet = new Set(rawDays);
  const todayKey = getLocalDateKey(ref.getTime());
  const firstWeekday = (typeof firstWeekdayOverride === "number" && firstWeekdayOverride >= 0 && firstWeekdayOverride <= 6)
    ? firstWeekdayOverride
    : getPracticeCalendarFirstWeekday(getPracticeCalendarLocale());
  const offset = (ref.getDay() - firstWeekday + 7) % 7;

  let practicedCount = 0;
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate() - offset + i);
    const key = getLocalDateKey(date.getTime());
    const practiced = daySet.has(key);
    if (practiced) practicedCount += 1;
    return {
      date,
      key,
      practiced,
      isToday: key === todayKey,
      isFuture: key > todayKey
    };
  });
  return { firstWeekday, practicedCount, days, todayKey };
}

function setWeeklyGoalDays(days) {
  if (!state?.profile) return;
  const next = typeof sanitizeWeeklyGoalDays === "function" ? sanitizeWeeklyGoalDays(days) : 0;
  state.profile.weeklyGoalDays = next;
  if (typeof saveUserProfile === "function") saveUserProfile(state.profile);
  renderSpaceWeeklyGoal();
  if (typeof renderHomeDailyRoundRow === "function") renderHomeDailyRoundRow();
  if (typeof renderDailyRoundWeekStrip === "function") renderDailyRoundWeekStrip();
}

function renderSpaceWeeklyGoal() {
  const wrap = document.getElementById("spaceWeeklyGoalWrap");
  if (!wrap) return;
  const goal = getWeeklyGoalDays();
  const progressEl = document.getElementById("spaceWeeklyGoalProgress");
  const statusEl = document.getElementById("spaceWeeklyGoalStatus");
  const badgeEl = document.getElementById("spaceWeeklyGoalBadge");
  const dotsEl = document.getElementById("spaceWeeklyGoalDots");

  const subEl = document.getElementById("spaceWeeklyGoalSub");
  if (goal > 0) {
    const week = getCurrentWeekPracticeStats();
    const reached = week.practicedCount >= goal;
    if (subEl) subEl.classList.add("hidden");
    if (progressEl) {
      progressEl.classList.remove("hidden");
      progressEl.classList.toggle("is-reached", reached);
    }
    if (statusEl) {
      statusEl.classList.remove("hidden");
      statusEl.textContent = tf("Diese Woche: {done} von {goal} Tagen", "This week: {done} of {goal} days", {
        done: week.practicedCount,
        goal
      });
    }
    if (badgeEl) {
      badgeEl.textContent = reached ? tr("Wochenziel erreicht ✓", "Weekly goal reached ✓") : "";
      badgeEl.classList.toggle("hidden", !reached);
    }
    if (dotsEl) {
      // Sieben Balken für die laufende Woche: geübte Tage gefüllt, heute markiert
      dotsEl.innerHTML = week.days.map(day =>
        `<span class="weekly-goal-day${day.practiced ? " is-done" : ""}${day.isToday ? " is-today" : ""}"></span>`
      ).join("");
    }
  } else {
    if (subEl) subEl.classList.remove("hidden");
    if (progressEl) {
      progressEl.classList.add("hidden");
      progressEl.classList.remove("is-reached");
    }
    if (statusEl) {
      statusEl.textContent = "";
      statusEl.classList.add("hidden");
    }
    if (badgeEl) {
      badgeEl.textContent = "";
      badgeEl.classList.add("hidden");
    }
    if (dotsEl) dotsEl.innerHTML = "";
  }

  wrap.querySelectorAll("[data-weekly-goal]").forEach(btn => {
    const val = Number(btn.dataset.weeklyGoal) || 0;
    const active = val === goal;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
    if (val > 0) {
      btn.setAttribute("aria-label", tf("{n} Tage pro Woche", "{n} days per week", { n: val }));
    }
  });
}

// ---------- Einstellung „Fortschrittshinweise“ ----------
function syncProgressHintsSettingsUI() {
  const enabled = isProgressHintsEnabled();
  document.querySelectorAll("[data-progress-hints]").forEach(btn => {
    const active = (btn.dataset.progressHints === "on") === enabled;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll("[data-progress-hints-switch]").forEach(btn => {
    btn.setAttribute("aria-checked", String(enabled));
  });
}

function setProgressHintsEnabled(enabled) {
  if (!state?.profile) return;
  state.profile.showProgressHints = Boolean(enabled);
  if (typeof saveUserProfile === "function") saveUserProfile(state.profile);
  syncProgressHintsSettingsUI();
  renderHomeTrickyHint();
  renderSpaceTrickyList();
  if (typeof renderHomeDailyRoundRow === "function") renderHomeDailyRoundRow();
  if (typeof refreshCategoryNodeProgress === "function") refreshCategoryNodeProgress();
}

function initPracticeInsights() {
  document.querySelectorAll("[data-progress-hints]").forEach(btn => {
    if (btn.dataset.progressHintsBound === "1") return;
    btn.dataset.progressHintsBound = "1";
    btn.addEventListener("click", () => setProgressHintsEnabled(btn.dataset.progressHints === "on"));
  });
  document.querySelectorAll("[data-progress-hints-switch]").forEach(btn => {
    if (btn.dataset.progressHintsBound === "1") return;
    btn.dataset.progressHintsBound = "1";
    btn.addEventListener("click", () => setProgressHintsEnabled(!isProgressHintsEnabled()));
  });
  document.querySelectorAll("[data-weekly-goal]").forEach(btn => {
    if (btn.dataset.weeklyGoalBound === "1") return;
    btn.dataset.weeklyGoalBound = "1";
    btn.addEventListener("click", () => setWeeklyGoalDays(Number(btn.dataset.weeklyGoal) || 0));
  });
  const homeBtn = document.getElementById("homeTrickyHint");
  if (homeBtn && homeBtn.dataset.trickyBound !== "1") {
    homeBtn.dataset.trickyBound = "1";
    homeBtn.addEventListener("click", () => {
      if (homeBtn._trickySpot) startFocusDrill(homeBtn._trickySpot);
    });
  }
  syncProgressHintsSettingsUI();
  renderHomeTrickyHint();
}
