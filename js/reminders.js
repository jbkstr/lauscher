/**
 * Lauscher • Lokale Übe-Erinnerungen (Phase 1, Schritt 7b – nur native Android-App)
 * - Nur sichtbar, wenn das Capacitor-Plugin LocalNotifications vorhanden ist (im Browser ausgeblendet).
 * - Gerätespezifische Einstellungen in localStorage (lauschebaer_reminder_prefs_v1, bewusst nicht im Profil-Export).
 * - Fragt die Berechtigung erst an, wenn der Nutzer Erinnerungen aktiv einschaltet (Onboarding oder Einstellungen).
 * - Plant abwechslungsreiche, ggf. standabhängige Benachrichtigungen (IDs 7101–7107) ohne Cloud/Server.
 */
"use strict";

const REMINDER_PREFS_STORAGE_KEY = "lauschebaer_reminder_prefs_v1";
const REMINDER_NOTIFICATION_ID_BASE = 7101;
const REMINDER_DEFAULT_DAYS = [1, 3, 5]; // Montag, Mittwoch, Freitag (0 = Sonntag … 6 = Samstag)
const REMINDER_DEFAULT_TIME = "18:30";

let _localReminderPrefs = null;
let _localReminderStatusText = "";
let _localReminderStatusIsError = false;
let _localReminderActionBound = false;
let _localReminderScheduleTimer = null;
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
 * Ordnet einen Übungsmodus dem kurzen, lokalisierten Kategorienamen zu (z. B. „Intervalle“, „Akkorde“),
 * damit standabhängige Erinnerungen natürlich klingen.
 */
function getReminderTopicCategoryKey(mode) {
  const m = String(mode || "");
  if (!m) return "";
  if (m === "interval-chords" || m.startsWith("chord-")) return "home.catChords";
  if (m.startsWith("interval-") || m === "midi-interval" || m === "intonation") return "home.catIntervals";
  if (m === "cadence" || m === "cadence-minor") return "home.catCadences";
  if (m === "solfege") return "home.catSolfege";
  if (m === "melody") return "home.catMelodies";
  if (m.startsWith("modes-") || m === "midi-scale") return "home.catModes";
  if (m.startsWith("rhythm-")) return "home.catRhythm";
  if (m.startsWith("notation-")) return "home.catNotation";
  if (m.startsWith("sing-") || m === "warmup") return "home.catWarmup";
  if (m.startsWith("prod-")) return "home.catProduction";
  if (m === "midi-chord") return "home.catChords";
  return "";
}

function getReminderCurrentTopicLabel() {
  if (!state?.profile || state.profile.hasPracticed === false) return "";
  const lastMode = state.profile.practice?.mode || state.settings?.mode || "";
  const i18nKey = getReminderTopicCategoryKey(lastMode);
  if (!i18nKey) return "";
  return (typeof getStaticI18nText === "function" && getStaticI18nText(i18nKey)) || "";
}

function getReminderTrickyPairText() {
  if (typeof isProgressHintsEnabled === "function" && !isProgressHintsEnabled()) return "";
  if (typeof getTrickySpots !== "function" || typeof getTrickySpotLabels !== "function") return "";
  const spot = getTrickySpots(1)[0];
  const labels = spot ? getTrickySpotLabels(spot) : null;
  if (!labels) return "";
  return typeof getTrickySpotPairText === "function" ? getTrickySpotPairText(labels) : `${labels.a} ↔ ${labels.b}`;
}

function getCurrentReminderContext() {
  const hintsOn = typeof isProgressHintsEnabled === "function" ? isProgressHintsEnabled() : true;
  const topicLabel = getReminderCurrentTopicLabel();
  const trickyPair = getReminderTrickyPairText();
  const hasWeeklyGoal = hintsOn && typeof getWeeklyGoalDays === "function" && getWeeklyGoalDays() > 0;
  const dayOffset = Math.floor(Date.now() / 86400000);
  return { topicLabel, trickyPair, hasWeeklyGoal, rotationOffset: dayOffset };
}

/**
 * Erzeugt eine abwechslungsreiche Liste lokaler Benachrichtigungstexte:
 * mischt bis zu 3 standabhängige Hinweise (aktuelles Thema, kniffliges Paar, Wochenziel)
 * mit einem Pool aus 6 freundlichen, druckfreien Tagesrunden-Impulsen.
 */
function buildLocalReminderMessageCandidates(context = {}) {
  const contextual = [];
  const topic = String(context.topicLabel || "").trim();
  const pair = String(context.trickyPair || "").trim();

  if (topic) {
    contextual.push(tf(
      "Na, hast du heute Lust auf eine kleine Runde „{topic}“? 🎧",
      "Fancy a short round of “{topic}” today? 🎧",
      { topic }
    ));
  }
  if (pair) {
    contextual.push(tf(
      "Lust auf einen kurzen Vergleich ({pair})? 5 Minuten reichen. 🎧",
      "Up for a quick comparison ({pair})? 5 minutes is enough. 🎧",
      { pair }
    ));
  }
  if (context.hasWeeklyGoal) {
    contextual.push(tr(
      "Noch ein ruhiger Baustein für dein Wochenziel – deine Tagesrunde wartet. 🎧",
      "One calm step towards your weekly goal — your daily round is ready. 🎧"
    ));
  }

  const general = [
    tr("Zeit für deine Tagesrunde? 🎧 5 Minuten reichen.", "Time for your daily round? 🎧 5 minutes is enough."),
    tr("Kleine Hörpause gefällig? Deine Tagesrunde wartet auf dich. 🎧", "Ready for a short listening break? Your daily round is waiting. 🎧"),
    tr("Ein paar Klänge zwischendurch? Deine Ohren lernen bei jeder kleinen Runde. 🎧", "A few sounds in between? Your ears grow with every short session. 🎧"),
    tr("Lust auf 5 Minuten entspanntes Lauschen? Kein Punktestand, nur Klang. 🎧", "Up for 5 minutes of calm listening? No scores, just sound. 🎧"),
    tr("Ohren spitzen? Eine kurze Tagesrunde hält dein Gehör spielend fit. 🎧", "Ready to tune in? A short daily round keeps your ear sharp with ease. 🎧"),
    tr("Kurzer Klang-Check heute? Ein paar Minuten am Tag machen den Unterschied. 🎧", "Quick sound check today? A few minutes a day make all the difference. 🎧")
  ];

  const offset = Math.abs(Math.trunc(Number(context.rotationOffset) || 0));
  const rotatedGeneral = general.map((_, i) => general[(i + offset) % general.length]);

  // Standabhängige und allgemeine Texte abwechselnd verzahnen (kein Tag doppelt)
  const mixed = [];
  let cIdx = 0;
  let gIdx = 0;
  while (cIdx < contextual.length || gIdx < rotatedGeneral.length) {
    if (cIdx < contextual.length) mixed.push(contextual[cIdx++]);
    if (gIdx < rotatedGeneral.length) mixed.push(rotatedGeneral[gIdx++]);
  }
  return mixed;
}

function getLocalReminderMessageText() {
  return buildLocalReminderMessageCandidates(getCurrentReminderContext())[0];
}

function buildLocalReminderNotifications(prefs, messageTextOrList) {
  const safe = sanitizeReminderPrefs(prefs);
  if (!safe.enabled || safe.days.length === 0) return [];
  const { hour, minute } = parseReminderTime(safe.time);

  let messages;
  if (typeof messageTextOrList === "string" && messageTextOrList.trim()) {
    messages = [messageTextOrList];
  } else if (Array.isArray(messageTextOrList) && messageTextOrList.length > 0) {
    messages = messageTextOrList.map(m => String(m));
  } else {
    messages = buildLocalReminderMessageCandidates(getCurrentReminderContext());
  }

  return safe.days.map((day, idx) => ({
    id: REMINDER_NOTIFICATION_ID_BASE + day,
    title: "Lauscher",
    body: messages[idx % messages.length],
    schedule: {
      on: {
        weekday: jsWeekdayToCapacitorWeekday(day),
        hour,
        minute
      },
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
    ctx.topicLabel || "",
    ctx.trickyPair || "",
    ctx.hasWeeklyGoal ? "1" : "0",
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
  const notifications = Array.from({ length: 7 }, (_, i) => ({ id: REMINDER_NOTIFICATION_ID_BASE + i }));
  try {
    await plugin.cancel({ notifications });
  } catch (_) {
    // Ignorieren, falls nichts geplant war
  }
}

function syncLocalRemindersSchedule(options = {}) {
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
    const messages = buildLocalReminderMessageCandidates(ctx);
    const notifications = buildLocalReminderNotifications(prefs, messages);
    if (syncGen !== _localReminderSyncGen) {
      return { ok: true, skipped: true };
    }
    if (typeof plugin.schedule === "function" && notifications.length > 0) {
      await plugin.schedule({ notifications });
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
 * (ohne Berechtigungsdialog und ohne Toast; nur wenn sich Thema/Tag/Sprache geändert haben).
 */
function refreshLocalRemindersContentIfEnabled() {
  if (!getLocalNotificationsPlugin()) return;
  const prefs = getReminderPrefs();
  if (!prefs.enabled || prefs.days.length === 0) return;
  const sig = computeReminderContentSignature(prefs, getCurrentReminderContext());
  if (sig === _localReminderLastSignature) return;
  syncLocalRemindersSchedule({ requestPermission: false, showToast: false });
}

function resetLocalRemindersForAppReset() {
  if (_localReminderScheduleTimer) {
    clearTimeout(_localReminderScheduleTimer);
    _localReminderScheduleTimer = null;
  }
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
