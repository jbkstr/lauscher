/**
 * Lauscher • Karte „Für deine Stunde“
 * Nach einer Hausaufgabe mit Umfang (js/homework.js) zeigt der Rückblick, was geübt wurde und was noch schwerfällt.
 * - Während der Hausaufgabe steht alles nur im Arbeitsspeicher (state.practiceMix.lessonLog).
 * - Gespeichert wird erst mit „Für die Stunde merken“: eine Karte je Gerät (`lauschebaer_lesson_card_v1`), ohne Datum und
 *   ohne Übezeit. Sie steht weder im Profil noch in der Sicherung und wird nirgendwohin geschickt.
 * - Verwechslungen stehen als Übungs- und Antwort-Schlüssel darin, die Namen entstehen beim Anzeigen (Sprache, Notennamen).
 */
"use strict";

const LESSON_CARD_STORAGE_KEY = "lauschebaer_lesson_card_v1";
const LESSON_CARD_TRICKY_MAX = 3;      // so viele knifflige Stellen nennt die Karte höchstens
const LESSON_CARD_SETTLED_HITS = 2;    // zweimal in Folge auf Anhieb richtig: nicht mehr knifflig

let _shownLessonCard = null;    // Karte im Rückblick, solange sie dort steht
let _replacedLessonCard = null; // Karte, die beim Merken ersetzt wurde (für „Rückgängig“)

// ---------- Mitschreiben während der Hausaufgabe ----------
/** Erste Antwort auf eine Aufgabe. Aufruf nur aus noteSessionReviewAnswer und noteNotationReviewAnswer (js/review-memory.js). */
function noteLessonAnswer(scope, key, isCorrect, chosenKey = null) {
  const r = state?.practiceMix;
  if (!r?.active || !r.homework || !scope || key == null) return;
  const log = r.lessonLog || (r.lessonLog = new Map());
  const id = `${scope}>${key}`;
  let entry = log.get(id);
  if (isCorrect) {
    if (entry) entry.hits += 1;
    return;
  }
  if (!entry) log.set(id, entry = { scope, key: String(key), misses: 0, hits: 0, chosen: new Map() });
  entry.misses += 1;
  entry.hits = 0;
  const chosen = chosenKey == null ? "" : String(chosenKey);
  if (chosen && chosen !== entry.key) entry.chosen.set(chosen, (entry.chosen.get(chosen) || 0) + 1);
}

/** Name einer Antwort oder einer gelesenen Note, "" wenn es keinen gibt (dann fehlt die Stelle auf der Karte). */
function getLessonAnswerLabel(scope, key) {
  try {
    const cfg = getFocusScopeConfig(scope);
    if (cfg) return String(cfg.label(key) || "");
    // Notenlesen: Schlüssel aus getNotationReviewKey
    const [first, second, third, fourth] = key.split("|");
    if (first === "chord") return fourth || "";
    if (!Object.hasOwn(NOTATION_CLEFS, first) || !/^-?\d+$/.test(second)) return "";
    return getNotationNoteFromStaffStep(first, Number(second), Number(third) || 0, fourth).octaveName;
  } catch (_) {
    return "";
  }
}

/** Was noch schwerfällt: häufigste zuerst, beide Richtungen eines Paars zusammen. Was zuletzt zweimal saß, fehlt. */
function collectLessonTrickySpots(log) {
  const spots = new Map();
  const add = (scope, keys, count) => {
    if (!keys.every(key => getLessonAnswerLabel(scope, key))) return false;
    const id = `${scope}>${[...keys].sort().join(">")}`;
    const spot = spots.get(id) || { scope, keys, count: 0 };
    spot.count += count;
    spots.set(id, spot);
    return true;
  };
  for (const { scope, key, misses, hits, chosen } of log?.values() || []) {
    if (hits >= LESSON_CARD_SETTLED_HITS) continue;
    const paired = [...chosen].filter(([other, count]) => add(scope, [key, other], count));
    if (!paired.length) add(scope, [key], misses);
  }
  const list = [...spots.values()];
  return list
    .filter(spot => spot.keys.length > 1 || !list.some(other => other.keys.length > 1 && other.scope === spot.scope && other.keys.includes(spot.keys[0])))
    .sort((a, b) => b.count - a.count)
    .slice(0, LESSON_CARD_TRICKY_MAX);
}

function buildLessonCard(r) {
  if (!r?.homework || !r.done) return null;
  return sanitizeLessonCard({
    homework: r.homework,
    done: r.done,
    firstTry: r.firstTry,
    // Ohne Fortschrittshinweise nennt Lauscher nirgends knifflige Paare, auch hier nicht
    tricky: isProgressHintsEnabled() ? collectLessonTrickySpots(r.lessonLog) : []
  });
}

// ---------- Speicher ----------
function sanitizeLessonCard(raw) {
  if (!raw || typeof raw !== "object") return null;
  const homework = sanitizeHomeworkPayload(raw.homework);
  if (!homework?.limitValue) return null;
  const { done, firstTry } = raw;
  if (!Number.isInteger(done) || !Number.isInteger(firstTry) || done < 1 || firstTry < 0 || firstTry > done) return null;
  const isKey = value => typeof value === "string" && value.length > 0 && value.length <= 80;
  const tricky = (Array.isArray(raw.tricky) ? raw.tricky : [])
    .filter(spot => isKey(spot?.scope) && Array.isArray(spot.keys) && [1, 2].includes(spot.keys.length) && spot.keys.every(isKey)
      && Number.isInteger(spot.count) && spot.count > 0)
    .slice(0, LESSON_CARD_TRICKY_MAX)
    .map(({ scope, keys, count }) => ({ scope, keys: [...keys], count }));
  return { homework, done, firstTry, tricky };
}

function loadLessonCard() {
  try {
    return sanitizeLessonCard(JSON.parse(localStorage.getItem(LESSON_CARD_STORAGE_KEY)));
  } catch (_) {
    return null;
  }
}

/** Karte speichern, mit null löschen. Rückgabe false: Der Speicher ist gesperrt oder voll. */
function storeLessonCard(card) {
  let ok = true;
  try {
    if (card) localStorage.setItem(LESSON_CARD_STORAGE_KEY, JSON.stringify(card));
    else localStorage.removeItem(LESSON_CARD_STORAGE_KEY);
  } catch (_) {
    ok = false;
  }
  renderHomeLessonRow();
  return ok;
}

function isLessonCardSaved(card) {
  return Boolean(card) && JSON.stringify(loadLessonCard()) === JSON.stringify(card);
}

// ---------- Anzeige ----------
function getLessonFirstTryText(card) {
  return tf("Auf Anhieb richtig: {first} von {done}", "Right on the first try: {first} of {done}", { first: card.firstTry, done: card.done });
}

/** Titel und Hinweise können aus einem fremden Link stammen: alles nur über escapeHtml. */
function buildLessonCardHtml(card) {
  const hw = card.homework;
  const chips = [...formatHomeworkSummaryChips(hw), formatMixStepLimit(hw)];
  const spots = card.tricky.map(({ scope, keys, count }) => {
    const labels = keys.map(key => getLessonAnswerLabel(scope, key));
    if (labels.some(label => !label)) return "";
    const name = labels.length > 1 ? getTrickySpotPairText({ a: labels[0], b: labels[1] }) : labels[0];
    return `<li>${escapeHtml(count > 1 ? `${name} · ${count}×` : name)}</li>`;
  }).join("");
  return `
    ${hw.title ? `<span class="homework-custom-title">${escapeHtml(hw.title)}</span>` : ""}
    <strong class="homework-summary-title">${escapeHtml(getHomeworkSummaryTitle(hw))}</strong>
    <div class="homework-chips is-centered">${chips.map(chip => `<span class="homework-chip">${escapeHtml(chip)}</span>`).join("")}</div>
    <p class="lesson-card-result">${escapeHtml(getLessonFirstTryText(card))}</p>
    ${spots ? `<div class="homework-note">
      <span class="homework-note-label">${escapeHtml(tr("Noch knifflig", "Still tricky"))}</span>
      <ul class="lesson-card-tricky">${spots}</ul>
    </div>` : ""}`;
}

/** Bereich im Rückblick (js/daily-round.js), ohne Karte ausgeblendet */
function renderLessonCardInSummary(card) {
  _shownLessonCard = card || null;
  _replacedLessonCard = null;
  document.getElementById("lessonSummary")?.classList.toggle("hidden", !card);
  if (!card) return;
  document.getElementById("lessonSummaryCard").innerHTML = buildLessonCardHtml(card);
  syncLessonSaveButton();
}

function syncLessonSaveButton() {
  const btn = document.getElementById("lessonSaveBtn");
  if (!btn || !_shownLessonCard) return;
  const saved = isLessonCardSaved(_shownLessonCard);
  btn.setAttribute("aria-pressed", String(saved));
  btn.textContent = `${saved ? "✓ " : ""}${getStaticI18nText("lessonCard.saveBtn")}`;
}

/** Merken und wieder zurücknehmen. Eine frühere Karte wird ersetzt und kommt beim Zurücknehmen wieder. */
function toggleLessonCardSaved() {
  const card = _shownLessonCard;
  if (!card) return;
  if (isLessonCardSaved(card)) {
    storeLessonCard(_replacedLessonCard);
    _replacedLessonCard = null;
    syncLessonSaveButton();
    return;
  }
  const previous = loadLessonCard();
  if (!storeLessonCard(card)) {
    showAppToast(tr("Merken ging nicht: Auf diesem Gerät lässt sich gerade nichts speichern.", "Could not save it: nothing can be saved on this device right now."), "error");
    return;
  }
  _replacedLessonCard = previous;
  syncLessonSaveButton();
  if (previous) {
    showUndoToast(tr("Gemerkt. Die vorige Karte ist ersetzt.", "Saved. Your previous card has been replaced."), () => {
      storeLessonCard(previous);
      _replacedLessonCard = null;
      syncLessonSaveButton();
    });
  } else {
    showAppToast(tr("Gemerkt. Du findest die Karte auf der Startseite.", "Saved. You’ll find the card on the home screen."), "success");
  }
}

function renderHomeLessonRow() {
  const btn = document.getElementById("homeLessonRow");
  if (!btn) return;
  const card = loadLessonCard();
  btn.classList.toggle("hidden", !card);
  if (!card) return;
  const sub = `${card.homework.title || getHomeworkSummaryTitle(card.homework)} · ${getLessonFirstTryText(card)}`;
  document.getElementById("homeLessonSub").textContent = sub;
  btn.setAttribute("aria-label", `${getStaticI18nText("lessonCard.title")} – ${sub}`);
}

function openLessonCard() {
  const card = loadLessonCard();
  if (!card) {
    renderHomeLessonRow(); // in einem anderen Tab gelöscht
    return;
  }
  document.getElementById("lessonCardContent").innerHTML = buildLessonCardHtml(card);
  setModalVisibility("lessonCard");
  pushAppHistory("lessonCard");
}

function deleteLessonCard() {
  const card = loadLessonCard();
  if (card && !storeLessonCard(null)) return;
  closeActiveModal();
  if (card) showUndoToast(tr("Karte gelöscht", "Card deleted"), () => storeLessonCard(card));
}

/** Profil- und App-Reset */
function clearLessonCard() {
  renderLessonCardInSummary(null);
  storeLessonCard(null);
}

function initLessonCard() {
  document.getElementById("lessonSaveBtn")?.addEventListener("click", toggleLessonCardSaved);
  document.getElementById("homeLessonRow")?.addEventListener("click", openLessonCard);
  document.getElementById("deleteLessonCardBtn")?.addEventListener("click", deleteLessonCard);
  document.getElementById("closeLessonCardBtn")?.addEventListener("click", closeActiveModal);
  const backdrop = document.getElementById("lessonCardBackdrop");
  backdrop?.addEventListener("click", (e) => {
    if (e.target === backdrop) closeActiveModal();
  });
  renderHomeLessonRow();
}
