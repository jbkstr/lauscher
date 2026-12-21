/** Mein Hörvergleich · lokale Kalendertage, Profilprüfung und Speichern vollständiger Durchgänge. */
"use strict";

const HEARING_COMPARISON_GAP_DAYS = 7;

function isHearingComparisonDay(day) {
  // 1970 bis einschließlich 2199. Eine verstellte Geräteuhr darf gültige Altdaten nicht löschen.
  return Number.isInteger(day) && day > 0 && day < 84006;
}

function sanitizeHearingComparisonRun(raw) {
  if (!isHearingComparisonDay(raw?.day) || !isCompleteHearingComparison(raw)) return null;
  return {
    day: raw.day, planVersion: raw.planVersion, variant: raw.variant,
    order: [...raw.order], answers: [...raw.answers]
  };
}

function isHearingComparisonPair(baseline, followUp) {
  return baseline.planVersion === followUp.planVersion
    && baseline.variant !== followUp.variant
    && followUp.day - baseline.day >= HEARING_COMPARISON_GAP_DAYS
    && followUp.order.some((id, i) => id !== baseline.order[i]);
}

function sanitizeHearingComparisons(raw) {
  const baseline = sanitizeHearingComparisonRun(raw?.majorMinor?.baseline);
  if (!baseline) return {};
  const followUp = sanitizeHearingComparisonRun(raw.majorMinor.followUp);
  const majorMinor = { baseline };
  if (followUp && isHearingComparisonPair(baseline, followUp)) majorMinor.followUp = followUp;
  return { majorMinor };
}

/** Bei jedem Einstieg und nach Rückkehr neu aus dem bereinigten Profil ableiten. */
function getHearingComparisonStatus(series, today = getLocalCalendarDayIndex()) {
  if (!series?.baseline) return { phase: "empty" };
  if (series.followUp) return { phase: "complete" };
  const dueDay = series.baseline.day + HEARING_COMPARISON_GAP_DAYS;
  return { phase: today >= dueDay ? "ready" : "waiting", dueDay };
}

function formatHearingComparisonDay(day) {
  if (!isHearingComparisonDay(day)) return "";
  // Der Index codiert lokale Kalenderbestandteile. Keine zweite Zeitzonenumrechnung.
  const utc = new Date(day * 86400000);
  const local = new Date(utc.getUTCFullYear(), utc.getUTCMonth(), utc.getUTCDate(), 12);
  return formatPracticeCalendarDate(local, { day: "numeric", month: "long", year: "numeric" });
}

/**
 * Bindet den Durchgang an Profil und Ausgangsreihe. Erst finish mit zwölf Antworten
 * schreibt. Ein erneuter Versuch verwendet genau das Ergebnis vom Abschlusstag.
 * onChange informiert auch über einen späteren Klick im Toast.
 */
function beginHearingComparisonAttempt(kind, onChange = null) {
  const profile = state.profile;
  const previous = profile.hearingComparisons?.majorMinor;
  const { phase } = getHearingComparisonStatus(previous);
  const allowed = kind === "baseline" && phase === "empty"
    || kind === "followUp" && phase === "ready"
    || kind === "replace" && phase !== "empty";
  if (!allowed) return null;

  const plan = createHearingComparisonPlan(kind === "followUp" ? previous.baseline : null);
  if (!plan) return null;
  Object.freeze(plan.order);
  Object.freeze(plan);
  let closed = false;
  let completed = null;
  function guardSeries(series) {
    const snapshot = JSON.stringify(series);
    return () => state.profile === profile && profile.hearingComparisons?.majorMinor === series
      && JSON.stringify(series) === snapshot;
  }
  const unchanged = guardSeries(previous);
  const isCurrent = () => !closed && unchanged();
  const notify = result => {
    onChange?.(result);
    return result;
  };

  // Erst nach bestätigtem Schreiben übernehmen, auch bei Rückgängig. Alle anderen
  // Profilfelder (einschließlich zwischenzeitlicher Änderungen) bleiben aktuell.
  function persist(series) {
    const hearingComparisons = { ...profile.hearingComparisons, majorMinor: series };
    const candidate = { ...profile, hearingComparisons };
    if (!saveUserProfile(candidate, { silent: true, requireWrite: true })) return false;
    profile.hearingComparisons = hearingComparisons;
    return true;
  }

  function storageError(run, retry, undo = false) {
    const message = undo
      ? tr("Der frühere Hörvergleich konnte nicht wiederhergestellt werden.", "The previous listening comparison could not be restored.")
      : tr("Hörvergleich nicht gespeichert.", "Listening comparison not saved.");
    showAppToast(message, "error", 6500, {
      actionLabel: tr("Erneut versuchen", "Try again"),
      onAction: retry
    });
    return notify({ ok: false, error: "storage", message, run: sanitizeHearingComparisonRun(run), retry });
  }

  function save() {
    if (!isCurrent()) return { ok: false, error: "stale" };
    const next = kind === "followUp" ? { baseline: previous.baseline, followUp: completed } : { baseline: completed };
    if (!persist(next)) return storageError(completed, save);
    closed = true;

    const canUndo = guardSeries(next);
    function undo() {
      if (!canUndo()) return { ok: false, error: "stale" };
      // Eine eigene Kopie verhindert, dass alte Aktionen nach Rückgängig erneut gültig werden.
      const restored = sanitizeHearingComparisons({ majorMinor: previous }).majorMinor;
      if (!persist(restored)) return storageError(completed, undo, true);
      return notify({ ok: true, restored: true });
    }

    if (kind === "replace") {
      showUndoToast(tr("Neuer Hörvergleich gespeichert.", "New listening comparison saved."), undo);
    }
    return notify({ ok: true, run: sanitizeHearingComparisonRun(completed) });
  }

  function finish(answers) {
    if (!isCurrent() || completed) return { ok: false, error: "stale" };
    const run = sanitizeHearingComparisonRun({ ...plan, day: getLocalCalendarDayIndex(), answers });
    if (!run || (kind === "followUp" && !isHearingComparisonPair(previous.baseline, run))) {
      return { ok: false, error: "invalid" };
    }
    completed = run;
    return save();
  }

  return { plan, isCurrent, finish, cancel() { closed = true; } };
}
