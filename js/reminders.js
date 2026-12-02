/**
 * Lauscher • Lokale Übe-Erinnerungen (Phase 1, Schritt 7b – nur native Android-App)
 * - Nur sichtbar, wenn das Capacitor-Plugin LocalNotifications vorhanden ist (im Browser ausgeblendet).
 * - Gerätespezifische Einstellungen in localStorage (lauschebaer_reminder_prefs_v1, bewusst nicht im Profil-Export).
 * - Fragt die Berechtigung erst an, wenn der Nutzer Erinnerungen aktiv einschaltet.
 * - Plant wiederkehrende lokale Benachrichtigungen (IDs 7101–7107) ohne exakte Alarme und ohne Cloud/Server.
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

/**
 * Rechnet JS-Wochentage (0 = Sonntag … 6 = Samstag) in das Capacitor-Format um
 * (1 = Sonntag … 7 = Samstag, entsprechend Java Calendar / iOS NSDateComponents).
 */
function jsWeekdayToCapacitorWeekday(jsDay) {
  const n = Number(jsDay);
  if (!Number.isInteger(n) || n < 0 || n > 6) return null;
  return n + 1;
}

function getLocalReminderMessageText() {
  return tr("Zeit für deine Tagesrunde? 🎧 5 Minuten reichen.", "Time for your daily round? 🎧 5 minutes is enough.");
}

function buildLocalReminderNotifications(prefs, messageText) {
  const safe = sanitizeReminderPrefs(prefs);
  if (!safe.enabled || safe.days.length === 0) return [];
  const { hour, minute } = parseReminderTime(safe.time);
  const body = String(messageText || getLocalReminderMessageText());
  return safe.days.map(day => ({
    id: REMINDER_NOTIFICATION_ID_BASE + day,
    title: "Lauscher",
    body,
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

function setLocalReminderStatus(text, isError = false) {
  _localReminderStatusText = String(text || "");
  _localReminderStatusIsError = Boolean(isError);
  const noteEl = document.getElementById("localReminderStatusNote");
  if (!noteEl) return;
  noteEl.textContent = _localReminderStatusText;
  noteEl.classList.toggle("hidden", !_localReminderStatusText);
  noteEl.classList.toggle("is-error", _localReminderStatusIsError);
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

async function syncLocalRemindersSchedule(options = {}) {
  const plugin = getLocalNotificationsPlugin();
  if (!plugin) return { ok: false, reason: "no-plugin" };
  const prefs = getReminderPrefs();

  await cancelAllLocalReminders(plugin);

  if (!prefs.enabled) {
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
    if (perm?.display !== "granted" && options.requestPermission && typeof plugin.requestPermissions === "function") {
      perm = await plugin.requestPermissions();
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

    const notifications = buildLocalReminderNotifications(prefs, getLocalReminderMessageText());
    if (typeof plugin.schedule === "function" && notifications.length > 0) {
      await plugin.schedule({ notifications });
    }
    setLocalReminderStatus("");
    if (options.showToast && typeof showAppToast === "function") {
      showAppToast(tr("Übe-Erinnerung gespeichert.", "Practice reminder saved."), "success");
    }
    return { ok: true, scheduled: notifications.length };
  } catch (_) {
    const errMsg = tr("Erinnerung konnte nicht geplant werden.", "Could not schedule reminder.");
    setLocalReminderStatus(errMsg, true);
    if (typeof showAppToast === "function") showAppToast(errMsg, "error");
    return { ok: false, reason: "error" };
  }
}

function renderLocalReminderSettingsUI() {
  const section = document.getElementById("localReminderSettingsSection");
  if (!section) return;
  const plugin = getLocalNotificationsPlugin();
  section.classList.toggle("hidden", !plugin);
  if (!plugin) return;

  const prefs = getReminderPrefs();
  section.querySelectorAll("[data-local-reminder-enabled]").forEach(btn => {
    const active = (btn.dataset.localReminderEnabled === "on") === prefs.enabled;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  const configWrap = document.getElementById("localReminderConfigWrap");
  if (configWrap) configWrap.classList.toggle("hidden", !prefs.enabled);

  const daysGroup = document.getElementById("localReminderDaysGroup");
  if (daysGroup) {
    const locale = typeof getPracticeCalendarLocale === "function" ? getPracticeCalendarLocale() : "de";
    const firstWeekday = typeof getPracticeCalendarFirstWeekday === "function" ? getPracticeCalendarFirstWeekday(locale) : 1;
    const refSunday = new Date(2024, 0, 7); // ein Sonntag
    const activeSet = new Set(prefs.days);
    daysGroup.innerHTML = Array.from({ length: 7 }, (_, i) => {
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

  const timeInput = document.getElementById("localReminderTimeInput");
  if (timeInput && timeInput.value !== prefs.time) {
    timeInput.value = prefs.time;
  }

  setLocalReminderStatus(_localReminderStatusText, _localReminderStatusIsError);
}

function setLocalReminderEnabled(enabled) {
  const prev = getReminderPrefs();
  const nextDays = enabled && prev.days.length === 0 ? [...REMINDER_DEFAULT_DAYS] : prev.days;
  saveReminderPrefs({ ...prev, enabled: Boolean(enabled), days: nextDays });
  renderLocalReminderSettingsUI();
  syncLocalRemindersSchedule({ requestPermission: Boolean(enabled), showToast: true });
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

function setLocalReminderTime(timeStr) {
  const prev = getReminderPrefs();
  saveReminderPrefs({ ...prev, time: sanitizeReminderTime(timeStr) });
  renderLocalReminderSettingsUI();
  if (getReminderPrefs().enabled) {
    syncLocalRemindersSchedule({ requestPermission: false, showToast: true });
  }
}

function rescheduleLocalRemindersIfEnabled() {
  renderLocalReminderSettingsUI();
  if (getLocalNotificationsPlugin() && getReminderPrefs().enabled) {
    syncLocalRemindersSchedule({ requestPermission: false, showToast: false });
  }
}

function resetLocalRemindersForAppReset() {
  _localReminderPrefs = createDefaultReminderPrefs();
  _localReminderStatusText = "";
  _localReminderStatusIsError = false;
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

function initLocalReminders() {
  _localReminderPrefs = loadReminderPrefs();
  const section = document.getElementById("localReminderSettingsSection");
  if (section && section.dataset.reminderBound !== "1") {
    section.dataset.reminderBound = "1";
    section.querySelectorAll("[data-local-reminder-enabled]").forEach(btn => {
      btn.addEventListener("click", () => setLocalReminderEnabled(btn.dataset.localReminderEnabled === "on"));
    });
    const daysGroup = document.getElementById("localReminderDaysGroup");
    daysGroup?.addEventListener("click", (e) => {
      const btn = e?.target?.closest?.("[data-reminder-day]");
      if (!btn) return;
      toggleLocalReminderDay(Number(btn.dataset.reminderDay));
    });
    const timeInput = document.getElementById("localReminderTimeInput");
    timeInput?.addEventListener("change", (e) => {
      setLocalReminderTime(e?.target?.value);
    });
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
}
