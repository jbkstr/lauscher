/**
 * Lauscher • Freundliche Rückkehr nach einer langen Pause
 * - Ab HOME_RETURN_MIN_DAYS Tagen ohne Übung begrüßt Lauschebär einmal auf der Startseite und bietet drei leichte
 *   Aufgaben aus einer vertrauten Stufe an. Kein Hinweis auf die Länge der Pause, keine verlorene Serie.
 * - „Einmal“: `achievements.stats.returnGreetedFor` merkt sich den letzten Übungstag vor der begrüßten Pause. Er steht
 *   ohnehin im Übungsstand. Wann die App geöffnet wurde, speichert sie nicht.
 * - Die drei Aufgaben laufen als kurze Tagesrunde (`plan.isReturn`, js/daily-round.js), zählen aber nicht als Tagesrunde.
 */
"use strict";

const HOME_RETURN_ENABLED = true;
const HOME_RETURN_MIN_DAYS = 7;         // wie die Erinnerung nach längerer Pause (js/reminders.js)
const HOME_RETURN_TASKS = 3;

let _homeReturnFor = "";                // letzter Übungstag vor der Pause, zu der die Begrüßung gerade steht
let _homeReturnQuote = "";              // "" = noch nicht gezeigt, "shown" = steht in der Sprechblase, "done" = weitergeblättert

/** true, solange die Begrüßung gilt: bis zur ersten Aufgabe oder zum nächsten App-Start */
function isHomeReturnActive() {
  if (!HOME_RETURN_ENABLED || !state?.profile || state.profile.hasPracticed === false || state.exam?.active) return false;
  const todayKey = getLocalDateKey(Date.now());
  const lastDay = getLastPracticeDay(todayKey);
  if (!lastDay || diffReminderDayKeys(todayKey, lastDay) < HOME_RETURN_MIN_DAYS) return false;
  if (_homeReturnFor === lastDay) return true;
  const stats = ensureProfileAchievements().stats;
  if (stats.returnGreetedFor === lastDay || state.currentView !== "home") return false;
  _homeReturnFor = lastDay;
  _homeReturnQuote = "";
  stats.returnGreetedFor = lastDay;
  saveUserProfile(state.profile);
  return true;
}

/** Vertraute Stufe: die zuletzt geübte sichere, sonst eine, die gut lief, sonst der Einstieg der letzten Übung */
function pickHomeReturnTarget() {
  const entries = getDailyRoundStatsEntries().sort((a, b) => b.stats.lastDay - a.stats.lastDay);
  const known = entries.find(e => e.stats.mastered) || entries.find(e => isDailyRoundLevelGoingWell(e.stats));
  if (known) return makeDailyRoundTarget(known.mode, known.level);
  const mode = entries[0]?.mode || state.settings.mode;
  return makeDailyRoundTarget(mode, getDailyRoundAllowedLevels(mode)[0])
    || makeDailyRoundTarget("interval-melodic", getDailyRoundAllowedLevels("interval-melodic")[0]);
}

function buildHomeReturnPlan() {
  const target = pickHomeReturnTarget();
  return target && { length: HOME_RETURN_TASKS, isReturn: true, blocks: [{ kind: "return", ...target, quota: HOME_RETURN_TASKS }] };
}

/** Begrüßung in der Sprechblase, solange niemand weiterblättert. true = sie steht dort. */
function renderHomeReturnQuote(advance) {
  if (!isHomeReturnActive()) return false;
  if (advance) _homeReturnQuote = "done";
  if (_homeReturnQuote === "done") return false;
  if (!_homeReturnQuote) rotateMascotSlot("heroMascotSvg", "happy", { slot: "hero", forceRotate: true });
  _homeReturnQuote = "shown";
  const welcome = LAUSCHEBAER_QUOTES.findIndex(quote => quote.badge === "hero.welcome");
  document.getElementById("quoteCategoryBadge").textContent = getLocalizedQuote(welcome).cat;
  document.getElementById("heroQuoteText").textContent = tr(
    "Schön, dass du wieder da bist! Du musst nichts aufholen.",
    "It’s good to have you back! There’s nothing to catch up on."
  );
  return true;
}

function renderHomeReturnRow() {
  const btn = document.getElementById("homeReturnBtn");
  if (!btn) return;
  const plan = isHomeReturnActive() ? buildHomeReturnPlan() : null;
  btn.classList.toggle("hidden", !plan);
  if (plan) {
    document.getElementById("homeReturnSub").textContent = tf("Zum Ankommen · {title}", "To ease back in · {title}", {
      title: describeDailyRoundTarget(plan.blocks[0]).title
    });
  }
}

function initHomeReturn() {
  document.getElementById("homeReturnBtn")?.addEventListener("click", () => startDailyRound(buildHomeReturnPlan()));
  // Die App bleibt auf dem Handy oft tagelang im Hintergrund offen
  document.addEventListener("visibilitychange", () => {
    if (document.hidden || state.currentView !== "home" || !isHomeReturnActive()) return;
    state.updateQuickStartLabel();
    renderHomeReturnRow();
  });
}
