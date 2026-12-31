/**
 * Lauscher • Momente auf der Übungs-Bühne: Wird eine Stufe sicher, besteht sie eine Auffrischung oder sitzt sie dauerhaft,
 * nennt die Bühne sie kurz beim Namen. Es öffnet sich kein Fenster, die nächste Aufgabe folgt danach von selbst. Wer etwas
 * zuvor Verwechseltes erkennt, liest in der dritten Zeile „Vorhin verwechselt, jetzt erkannt“.
 * Reine Rückmeldung ohne Speicherung. Die Anlässe melden recordPracticeNodeResult (js/categories.js) und
 * noteSessionReviewAnswer (js/review-memory.js).
 */
"use strict";

const STAGE_MOMENTS_ENABLED = true;

const STAGE_MOMENT_DELAY_MS = 450;     // zuerst ist „RICHTIG!“ zu sehen, dann wechselt die Bühne
const STAGE_MOMENT_MS = 3200;          // von der Antwort bis zur nächsten Aufgabe, mit Musik rund 4,5 s
const STAGE_MOMENT_READ_MS = 700;      // war er kürzer zu sehen, steht er danach im Toast
const STAGE_MOMENT_LINGER_MS = 300;    // überdauert die Wartezeit knapp, damit vor der nächsten Aufgabe kein alter Text aufblitzt
const STAGE_MOMENT_MAX_EXTRA_MS = 2000; // so viel länger bleibt er, wenn Musik dazu klingt oder die Übung selbst länger wartet
const STAGE_COMEBACK_MS = 1850;        // Lesezeit für „Vorhin verwechselt …“ ohne Klang, so lang wie bei der Abstandshilfe
const STAGE_MOMENT_SAY_DELAY_MS = 450; // Bildschirmleser sagen zuerst „Richtig: …“
const LEVEL_CHANGE_TOAST_MS = 5200;

const STAGE_MOMENT_LINE_IDS = Object.freeze(["stageMomentKicker", "stageMomentName", "stageMomentLevel"]);

let stageMoment = null;                // laufender Moment: { change, until, timers, isShown, unreadUntil, isAutoNext, advance, afterwards }
let stageComebackUntil = 0;

// ---------- Wechsel im Stand einer Stufe ----------

/**
 * Jeder Wechsel ("mastered", "refreshed", "lasting") wird an genau einer Stelle gewürdigt: Tagesrunde, Übe-Mix und
 * Vergleichs-Drill nennen ihn in ihrem Rückblick, sonst nennt ihn die Bühne. Liefert true, wenn ihn die Bühne zeigt.
 */
function noteLevelChange(nodeKey, kind) {
  const change = { nodeKey, kind, ...describePracticeNode(nodeKey) };
  const { dailyRound, practiceMix, focusDrill } = state;
  if (dailyRound?.active) {
    (dailyRound.levelChanges ||= []).push(change);
  } else if (practiceMix?.active) {
    change.title = getSavedExerciseDisplayTitle(practiceMix.steps[practiceMix.stepIdx]) || change.title;
    (practiceMix.levelChanges ||= []).push(change);
  } else if (focusDrill && focusDrill.nodeKey === nodeKey) {
    (focusDrill.levelChanges ||= []).push(change);
  } else {
    return startStageMoment(change);
  }
  return false;
}

function formatLevelChangeLine({ kind, title, level }) {
  const name = [title, level].filter(Boolean).join(" · ");
  if (kind === "lasting") return tf("Sitzt dauerhaft: {name}", "Mastered for good: {name}", { name });
  if (kind === "refreshed") return tf("Aufgefrischt – sitzt weiter sicher: {name}", "Refreshed – still mastered: {name}", { name });
  return tf("Sitzt jetzt sicher: {name}", "Now mastered: {name}", { name });
}

/** Zeilen für den Rückblick: jede Stufe einmal und nur, wenn sie am Ende noch sicher ist */
function getLevelChangeLines(session) {
  const latest = new Map((session?.levelChanges || []).map(change => [change.nodeKey, change]));
  return [...latest.values()]
    .filter(change => getPracticeNodeStatus(change.nodeKey) === "mastered")
    .map(formatLevelChangeLine);
}

/** Für Runden, die ohne Rückblick enden. Liefert false, wenn es keinen Wechsel zu nennen gibt. */
function showLevelChangesToast(session) {
  const lines = isProgressHintsEnabled() ? getLevelChangeLines(session) : [];
  if (lines.length) showAppToast(lines.join(" · "), "success", LEVEL_CHANGE_TOAST_MS);
  return lines.length > 0;
}

// ---------- „Sitzt jetzt sicher“ auf der Bühne ----------

function canShowStageMoment() {
  return STAGE_MOMENTS_ENABLED && isProgressHintsEnabled() && state.currentView === "exercise"
    && !state.exam?.active && !state.listenOnly?.active;
}

function startStageMoment(change) {
  if (!canShowStageMoment()) return false;
  endStageMoment();
  stageMoment = {
    change,
    until: Date.now() + STAGE_MOMENT_MS,
    timers: [
      setTimeout(showStageMoment, STAGE_MOMENT_DELAY_MS),
      setTimeout(endStageMoment, STAGE_MOMENT_MS + STAGE_MOMENT_LINGER_MS)
    ],
    isShown: false,
    unreadUntil: Infinity,
    isAutoNext: false,
    advance: null,
    afterwards: null
  };
  return true;
}

/** Wechsel, den die Bühne gerade würdigt (js/musical-moments-mastery.js spielt Musik dazu), sonst null */
function getStageMomentChange() {
  return stageMoment?.change || null;
}

function showStageMoment() {
  if (!stageMoment) return;
  const { change } = stageMoment;
  stageMoment.isShown = true;
  if (fillStageMomentLines(change)) {
    stageMoment.unreadUntil = Date.now() + STAGE_MOMENT_READ_MS;
    fadeInStageMomentLines();
    announceForScreenReader(formatLevelChangeLine(change), { regionId: "a11yMomentAnnouncer", delayMs: STAGE_MOMENT_SAY_DELAY_MS });
  } else {
    stageMoment.unreadUntil = 0;
    showStageMomentToast(change);
  }
}

/** Ersatz, wenn die Bühne den Wechsel nicht zeigen kann. „Schritt geschafft“ mit „Weiter“ (Lernpfad) würdigt ihn schon. */
function showStageMomentToast(change) {
  if (document.querySelector("#appToast.has-action")) return;
  showAppToast(formatLevelChangeLine(change), "success", LEVEL_CHANGE_TOAST_MS);
}

/** Im Querformat fehlen je nach Übung einzelne Zeilen oder die ganze Bühne, oder ihr bleiben nur ein paar Pixel. */
function isStageLineRendered(el) {
  if (!el?.getClientRects().length) return false;
  const stage = el.closest(".stage-wrapper");
  return !stage || el.getBoundingClientRect().bottom < stage.getBoundingClientRect().bottom + 8;
}

/**
 * Ist der Text gekürzt? scrollWidth zeigt das nicht sicher: Die Auslassungspunkte stehen schon, sobald er in den Innenabstand
 * ragt, der dem Sticker gehört. 8 px: Unterlängen ragen auch ohne weitere Zeile etwas über die Höhe hinaus.
 */
function isStageLineCut(el) {
  const { paddingLeft, paddingRight } = getComputedStyle(el);
  const range = document.createRange();
  range.selectNodeContents(el);
  const room = el.getBoundingClientRect().width - parseFloat(paddingLeft) - parseFloat(paddingRight);
  return range.getBoundingClientRect().width > room + 0.5 || el.scrollHeight - el.clientHeight >= 8;
}

/** Immer kürzere Fassungen: „Stufe 2 (Diatonisch) • Zufallstakt“, „Stufe 2 (Diatonisch)“, „Stufe 2“ */
function getLevelNameVariants(level) {
  const lastDetail = / [•·] [^•·()]*$/;
  const names = [level];
  while (lastDetail.test(names[0])) names.unshift(names[0].replace(lastDetail, ""));
  names.unshift(names[0].replace(/ \(.*$/, ""));
  return names.reverse();
}

/** Erster Text, der ganz in die Zeile passt, sonst der letzte */
function setFittingStageLine(el, texts) {
  texts.some(text => {
    el.textContent = text;
    return !isStageLineCut(el);
  });
}

/**
 * Drei eigene Zeilen vor den gewohnten Bühnentexten, die solange ausgeblendet sind (css/exercise-stage.css). Sie tragen
 * deren Klassen und verdichten sich mit: Fehlt aus Platzmangel eine Zeile, rückt der Text auf. Bleibt weniger als zwei
 * Zeilen (z. B. im Querformat mit Abstandshilfe), liefert die Funktion false.
 */
function fillStageMomentLines({ kind, title, level }) {
  const [kicker, name, sub] = STAGE_MOMENT_LINE_IDS.map(id => document.getElementById(id));
  if (!kicker || !name || !sub) return false;
  const headline = kind === "lasting" ? tr("Sitzt dauerhaft", "Mastered for good")
    : (kind === "refreshed" ? tr("Sitzt weiter sicher", "Still mastered") : tr("Sitzt jetzt sicher", "Now mastered"));
  const setHeadline = el => { el.innerHTML = `${NODE_MASTERED_CHECK_SVG}<span>${escapeHtml(headline)}</span>`; };
  const levels = getLevelNameVariants(level);
  setHeadline(kicker);
  name.textContent = title;
  sub.textContent = level;
  [kicker, name, sub].forEach(el => el.classList.remove("hidden"));
  if (!isStageLineRendered(name)) {
    hideStageMomentLines();
    return false;
  }
  const hasKicker = isStageLineRendered(kicker);
  const hasSub = isStageLineRendered(sub);
  if (!hasKicker && !hasSub) {
    hideStageMomentLines();
    return false;
  }
  // Eine fehlende Zeile bleibt weg, auch wenn die Bühne noch wächst. Sonst stünde der aufgerückte Text doppelt da
  if (!hasKicker) {
    kicker.classList.add("hidden");
    setHeadline(name);
    setFittingStageLine(sub, [`${title} · ${level}`, ...levels]);
  } else if (!hasSub) {
    // Die Stufe genügt, die Übung steht im Kopf der Ansicht
    sub.classList.add("hidden");
    setFittingStageLine(name, [...levels, title]);
  } else {
    setFittingStageLine(sub, levels);
  }
  return true;
}

/** Per Skript statt CSS: Fehlt eine Zeile beim Neuvermessen (fitExerciseLayout) kurz, begänne eine CSS-Animation von vorn. */
function fadeInStageMomentLines() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  STAGE_MOMENT_LINE_IDS.forEach(id => {
    document.getElementById(id)?.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 360, easing: "ease-out" });
  });
}

function hideStageMomentLines() {
  STAGE_MOMENT_LINE_IDS.forEach(id => document.getElementById(id)?.classList.add("hidden"));
}

/** Zeit um, neue Aufgabe, falsche Antwort oder Ansicht verlassen */
function endStageMoment() {
  if (!stageMoment) return;
  const { change, timers, unreadUntil, afterwards } = stageMoment;
  stageMoment = null;
  timers.forEach(timer => clearTimeout(timer));
  hideStageMomentLines();
  // Gleich weitergegangen, oder ein Fenster hat ihn verdeckt (z. B. „Bonus-Theme freigeschaltet“): Dann steht er im Toast
  if (Date.now() < unreadUntil) {
    clearScreenReaderAnnouncement("a11yMomentAnnouncer");
    showStageMomentToast(change);
  }
  afterwards?.();
}

/** Sofort, oder sobald die Bühne die sichere Stufe genannt hat (Meilenstein-Hinweis, js/achievements.js) */
function afterStageMoment(callback) {
  if (stageMoment) stageMoment.afterwards = callback;
  else callback();
}

/**
 * Wartezeit bis zur nächsten Aufgabe, mindestens so lang wie die Lesezeit auf der Bühne. Durch diese Funktion läuft jeder
 * Weiter-Timer nach einer richtigen Antwort; ohne Moment bleibt delayMs unverändert.
 */
function holdForStageMoment(delayMs, advance = null) {
  const now = Date.now();
  const holdMs = Math.max(delayMs, (stageMoment?.until || 0) - now, stageComebackUntil - now);
  if (stageMoment) {
    stageMoment.isAutoNext = true;
    stageMoment.advance = advance;
    // Wartet die Übung selbst etwas länger, bleibt der Moment bis zur nächsten Aufgabe stehen
    if (holdMs - (stageMoment.until - now) < STAGE_MOMENT_MAX_EXTRA_MS) {
      clearTimeout(stageMoment.timers.pop());
      stageMoment.timers.push(setTimeout(endStageMoment, holdMs + STAGE_MOMENT_LINGER_MS));
    }
  }
  return holdMs;
}

/** Tipp auf die Bühne: sofort weiter. Ohne automatisches Weiter und beim Notenlesen verschwindet nur der Moment. */
function skipStageMoment() {
  if (!stageMoment?.isShown) return;
  const { isAutoNext, advance } = stageMoment;
  endStageMoment();
  if (!isAutoNext) return;
  if (advance) {
    audioEngine.stopPlayback();
    advance();
  } else {
    document.getElementById("skipBtn")?.click();
  }
}

// ---------- „Vorhin verwechselt, jetzt erkannt“ ----------

/** Leer, wo der Satz nicht hingehört (Fortschrittshinweise aus, Prüfung …) */
function getStageComebackText() {
  return canShowStageMoment() ? tr("Vorhin verwechselt, jetzt erkannt", "Mixed up earlier, recognized now") : "";
}

/** Einmal je Verwechslung, beim ersten Treffer danach (noteSessionReviewAnswer, noteNotationReviewAnswer) */
function showStageComeback() {
  const text = getStageComebackText();
  if (!text) return;
  stageComebackUntil = Date.now() + STAGE_COMEBACK_MS;
  // Jede Übung schreibt ihre Bühnenzeilen an einer anderen Stelle, erst danach ist die dritte frei
  setTimeout(() => {
    const el = ["stageFunctionText", "stageSubtext"].map(id => document.getElementById(id)).find(isStageLineRendered);
    if (!el) return;
    const usual = el.innerHTML;
    el.classList.add("stage-comeback-line");
    el.textContent = text;
    // Lieber die gewohnte Zeile als ein abgeschnittener Satz
    if (isStageLineCut(el)) el.innerHTML = usual;
  }, 0);
  announceForScreenReader(text, { regionId: "a11yMomentAnnouncer", delayMs: STAGE_MOMENT_DELAY_MS + STAGE_MOMENT_SAY_DELAY_MS });
}

/** Neue Aufgabe oder Bühne geleert (resetCentralStage) */
function clearStageMoments() {
  endStageMoment();
  stageComebackUntil = 0;
  document.querySelectorAll(".stage-comeback-line").forEach(el => el.classList.remove("stage-comeback-line"));
}

/** Übung verlassen (switchView): Was im Vergleichs-Drill sicher wurde, wartet nicht bis zu dessen Ende */
function leaveStageMoments() {
  clearStageMoments();
  if (showLevelChangesToast(state.focusDrill)) state.focusDrill.levelChanges = [];
}

function initStageMoments() {
  document.getElementById("centralStageCard")?.addEventListener("click", ev => {
    if (!ev.target?.closest?.("button, a")) skipStageMoment();
  });
}
