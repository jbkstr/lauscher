/**
 * Lauscher • Eigene Antwort-Auswahl (js/answer-selection.js)
 *
 * Pille „Auswahl“ in den Hörübungen: nur zwei, drei oder mehr selbst gewählte Antworten der Stufe üben. Abgefragt und
 * angezeigt werden dann nur diese, jede gleich oft. Nach einem Fehler startet „Nur diese beiden üben“ im Fenster „Warum
 * klingt das so?“ dieselbe Auswahl mit dem verwechselten Paar.
 *
 * - Die Generatoren holen ihre Antworten über limitAnswerPool(). Danach trägt die Aufgabe ex.answerPool (alle Antworten
 *   der Stufe) und ex.answerSelection (die gewählten, sonst null).
 * - Der Vergleich aus „Gerade knifflig“ (js/practice-insights.js) beginnt ebenso nur mit dem Paar (getFocusDrillPairKeys),
 *   auch im Entdecker-Modus. Wer dabei selbst auswählt, beendet ihn.
 * - state.answerSelection wird nicht gespeichert. Es gehört zu einer Übung und Stufe und endet, sobald die Übung neu
 *   geöffnet wird.
 * - Weniger Antworten sind leichter. Solche Aufgaben zählen deshalb nicht für „Sitzt sicher“, und ein Treffer baut nur
 *   Verwechslungen zwischen den gewählten Antworten ab (noteSessionReviewAnswer).
 */
"use strict";

const ANSWER_SELECTION_ENABLED = true;
const ANSWER_SELECTION_MIN = 2;          // eine einzige Antwort wäre keine Frage mehr
const ANSWER_SELECTION_PAIRS = 2;        // so viele verwechselte Paare schlägt das Fenster vor
const ANSWER_SELECTION_PAIR_SCORE = 0.5; // schon eine frische Verwechslung zählt

let _fullAnswerPool = null; // alle Antworten der Aufgabe, die gerade entsteht (generateExercise)

/** Nicht dort, wo alle dieselben Aufgaben bekommen sollen (Prüfung, Kurztest) oder die App den Ablauf vorgibt */
function isAnswerSelectionAllowed() {
  return ANSWER_SELECTION_ENABLED && !state.exam?.active && !state.dailyRound?.active && !state.practiceMix?.active
    && !isExplorerModeEnabled();
}

function getAnswerSelectionScope() {
  return getPracticeNodeKeyFromSettings() || String(state.settings.mode);
}

/** Im Fenster angetippte Antworten in der Reihenfolge der Stufe, auch wenn es erst eine ist. Im Vergleichs-Drill zuerst das Paar. */
function getMarkedAnswers(pool) {
  const drillPair = getFocusDrillPairKeys();
  if (drillPair) return pool.filter(key => drillPair.includes(key));
  const selection = state.answerSelection;
  if (!selection || !isAnswerSelectionAllowed() || selection.scope !== getAnswerSelectionScope()) return [];
  return pool.filter(key => selection.keys.includes(key));
}

/** Gewählte Antworten, null solange alle drankommen */
function getSelectedAnswers(pool) {
  const marked = getMarkedAnswers(pool);
  return marked.length >= ANSWER_SELECTION_MIN && marked.length < pool.length ? marked : null;
}

// ---------- Aufrufe beim Erzeugen einer Aufgabe (js/generators.js u. a.) ----------

function clearAnswerPool() {
  _fullAnswerPool = null;
}

/** pool: alle Antworten, die auf dieser Stufe gefragt werden. Liefert die gewählten, ohne Auswahl den Pool selbst. */
function limitAnswerPool(pool) {
  _fullAnswerPool = [...pool];
  return getSelectedAnswers(_fullAnswerPool) || pool;
}

/** Mit eigener Auswahl kommt jede Antwort gleich oft und auch zweimal hintereinander, sonst ließe sie sich erraten. */
function isAnswerSelectionDraw() {
  return Boolean(_fullAnswerPool && getSelectedAnswers(_fullAnswerPool));
}

function attachAnswerSelection(ex) {
  const pool = _fullAnswerPool;
  clearAnswerPool();
  if (!ex || !pool || pool.length <= ANSWER_SELECTION_MIN) return;
  ex.answerPool = pool;
  ex.answerSelection = getSelectedAnswers(pool);
}

// ---------- Auswahl ändern ----------

function setAnswerSelection(keys) {
  const ex = state.currentExercise;
  if (!ex?.answerPool || !isAnswerSelectionAllowed()) return;
  const before = String(ex.answerSelection);
  if (getFocusDrillPairKeys()) cancelFocusDrill(); // ab jetzt gilt die eigene Wahl
  state.answerSelection = keys.length ? { scope: getAnswerSelectionScope(), keys: [...keys] } : null;
  if (before === String(getSelectedAnswers(ex.answerPool))) {
    syncAnswerSelectionUI(ex);
    return;
  }
  if (state.focusDrill) cancelFocusDrill();
  cancelListenOnlyTimers();
  stopPlayback();
  generateExercise();
  if (state.listenOnly.active) startListenOnlyCycle();
}

function toggleAnswerSelectionKey(key) {
  const marked = getMarkedAnswers(state.currentExercise?.answerPool || []);
  setAnswerSelection(marked.includes(key) ? marked.filter(k => k !== key) : [...marked, key]);
}

// ---------- Fenster „Warum klingt das so?“ ----------

/** Lässt sich das verwechselte Paar einzeln üben? Nicht, wenn ohnehin schon nur diese beiden drankommen. */
function canPracticeAnswerPair(ex, pair) {
  return isAnswerSelectionAllowed() && Boolean(ex?.answerPool) && pair.every(key => ex.answerPool.includes(key))
    && !(ex.answerSelection?.length === 2 && pair.every(key => ex.answerSelection.includes(key)));
}

function practiceAnswerPair(pair) {
  const ex = state.currentExercise;
  if (!canPracticeAnswerPair(ex, pair)) return;
  const names = ex.answerPool.filter(key => pair.includes(key)).map(key => getAnswerSelectionItem(ex, key).name);
  const playsOn = !state.listenOnly.active && (state.settings.autoNextAfterCorrect || state.settings.loop);
  if (playsOn) prepareAudioNonBlocking();
  setAnswerSelection(pair);
  showAppToast(tf("Jetzt nur noch: {pair}", "Now just: {pair}", { pair: names.join(" ↔ ") }), "success", 5000, {
    actionLabel: tr("Alle üben", "Practice all"),
    onAction: () => setAnswerSelection([])
  });
  if (playsOn) playNextExercise();
  focusViewStart(document.getElementById("centralStageCard"));
}

// ---------- Pille und Fenster ----------

/** Beschriftung wie auf den Antwortkacheln: symbol groß, short klein darunter. name steht in Paaren und Meldungen. */
function getAnswerSelectionItem(ex, key) {
  if (ex.type === "solfege") {
    const step = getSolfegeScaleSteps(ex.tonality, ex.scale).find(st => st.key === key);
    const symbol = getSolfegeDisplayLabel(step.syllable, ex.tonality) + (key === "Do_high" ? " ↑" : "");
    return { symbol, short: "", name: symbol };
  }
  const item = getChoiceItem(ex.type, key);
  const symbol = item.degreeTag ? item.baseRoman : (item.roman || item.symbol || item.label);
  const short = item.short === symbol ? "" : (item.short || "");
  // Hier ist das Große der Name: Stufe, Taktart, Zählzeit, Tonleiter und Frequenz. „Terz im Bass“ hieße in Kadenzen mehrerlei.
  const isNamedBySymbol = ex.type === "cadence" || /^(rhythm|modes|prod)-/.test(ex.type);
  return { symbol, short, name: isNamedBySymbol ? symbol : (short || symbol) };
}

/** Mindestbreite der Kacheln in rem, damit auch das längste Wort nicht zerbricht (geschätzt nach Schriftgröße) */
function getAnswerSelectionTileMin(items) {
  // Katakana sind doppelt so breit wie lateinische Buchstaben, Kanji dürfen umbrechen und zählen einfach
  const width = word => word.length + (word.match(/[\u30A0-\u30FF]/g) || []).length * 0.95;
  const longest = text => Math.max(...String(text).split(/[\s\u00AD\u200B-]+/).map(width));
  const widest = Math.max(...items.map(item => Math.max(longest(item.symbol) * 0.53, longest(item.short) * 0.42)));
  return Math.min(9, Math.max(4.4, widest + 0.6));
}

/** Zuletzt verwechselte Paare dieser Übung, die auf der Stufe beide vorkommen */
function getAnswerSelectionPairs(ex) {
  if (!ex.reviewScope || !isProgressHintsEnabled()) return [];
  return getTrickySpots(Infinity, ANSWER_SELECTION_PAIR_SCORE)
    .filter(spot => spot.scope === ex.reviewScope && spot.keys.every(key => ex.answerPool.includes(key)))
    .slice(0, ANSWER_SELECTION_PAIRS)
    .map(spot => ex.answerPool.filter(key => spot.keys.includes(key)));
}

function renderAnswerSelectionPopover(ex) {
  const pop = document.getElementById("inlineAnswerSelectionPopover");
  const items = ex.answerPool.map(key => getAnswerSelectionItem(ex, key));
  const tiles = items.map(({ symbol, short }, i) => `<button type="button" class="popover-pill-btn answer-selection-tile" data-answer-key="${escapeHtml(ex.answerPool[i])}">
      <span class="answer-selection-symbol" dir="auto">${escapeHtml(symbol)}</span>${short ? `<span class="answer-selection-name">${escapeHtml(short)}</span>` : ""}
    </button>`);
  const pairs = getAnswerSelectionPairs(ex);
  pop.dataset.answers = String(ex.answerPool);
  pop.innerHTML = `
    <span class="answer-selection-hint" role="status"></span>
    <button type="button" class="popover-pill-btn answer-selection-all">${escapeHtml(tr("Alle", "All"))}</button>
    <div class="answer-selection-grid" role="group" aria-label="${escapeHtml(tr("Antworten auswählen", "Choose answers"))}">${tiles.join("")}</div>
    ${pairs.length ? `<div class="answer-selection-pairs"><span class="popover-label popover-section-label">${escapeHtml(tr("Gerade knifflig", "Tricky right now"))}</span>${pairs.map(pair => `
      <button type="button" class="popover-pill-btn" data-answer-pair="${escapeHtml(pair.join(" "))}">${escapeHtml(pair.map(key => getAnswerSelectionItem(ex, key).name).join(" ↔ "))}</button>`).join("")}</div>` : ""}`;
  pop.querySelector(".answer-selection-grid").style.setProperty("--tile-min", `${getAnswerSelectionTileMin(items)}rem`);
  pop.querySelector(".answer-selection-all").addEventListener("click", () => setAnswerSelection([]));
  pop.querySelectorAll("[data-answer-key]").forEach(btn => {
    btn.addEventListener("click", () => toggleAnswerSelectionKey(btn.dataset.answerKey));
  });
  pop.querySelectorAll("[data-answer-pair]").forEach((btn, i) => btn.addEventListener("click", () => setAnswerSelection(pairs[i])));
}

function getAnswerSelectionHint(marked, total) {
  if (!marked.length || marked.length === total) {
    return tr("Tippe an, was du üben möchtest, zum Beispiel zwei ähnliche Klänge.", "Tap what you want to practice, for example two similar sounds.");
  }
  if (marked.length < ANSWER_SELECTION_MIN) return tr("Noch eine dazu, sonst kommen weiter alle dran.", "Add one more, otherwise all of them keep coming up.");
  return tr("Nur diese kommen jetzt dran. Für „Sitzt sicher“ zählt das nicht.", "Only these come up now. This doesn’t count toward “Mastered”.");
}

/** Aufruf bei jeder neuen Aufgabe und jeder Änderung: Die Kacheln bleiben stehen, damit der Fokus auf der angetippten bleibt. */
function syncAnswerSelectionUI(ex = state.currentExercise) {
  const chip = document.getElementById("answerSelectionChipBtn");
  const pop = document.getElementById("inlineAnswerSelectionPopover");
  if (!chip || !pop) return;
  const isShown = Boolean(ex?.answerPool) && isAnswerSelectionAllowed();
  chip.classList.toggle("hidden", !isShown);
  if (!isShown) {
    pop.classList.add("hidden");
    chip.classList.remove("chip-open");
    return;
  }
  const label = tr("Auswahl", "Answers");
  const count = getSelectedAnswers(ex.answerPool)?.length || 0;
  chip.textContent = count ? tf("{n} von {total}", "{n} of {total}", { n: count, total: ex.answerPool.length }, { ja: "{total}個中{n}個" }) : label;
  if (count) chip.setAttribute("aria-label", `${label}: ${chip.textContent}`);
  else chip.removeAttribute("aria-label");
  chip.title = tr("Antworten auswählen", "Choose answers");
  chip.classList.toggle("is-limited", count > 0);
  if (pop.classList.contains("hidden")) return;
  // Die neue Aufgabe kann die Mitsing-Einführung mitbringen: Sie wartet, bis dieses Fenster zu ist
  deferSingAlongIntroForTutorial(ex);
  if (pop.dataset.answers !== String(ex.answerPool)) renderAnswerSelectionPopover(ex);
  const marked = getMarkedAnswers(ex.answerPool);
  const press = (btn, on) => {
    btn.classList.toggle("active", on);
    btn.setAttribute("aria-pressed", String(on));
  };
  press(pop.querySelector(".answer-selection-all"), !marked.length || marked.length === ex.answerPool.length);
  pop.querySelectorAll("[data-answer-key]").forEach(btn => press(btn, marked.includes(btn.dataset.answerKey) && marked.length < ex.answerPool.length));
  pop.querySelectorAll("[data-answer-pair]").forEach(btn => press(btn, btn.dataset.answerPair === marked.join(" ")));
  const hint = pop.querySelector(".answer-selection-hint");
  const text = getAnswerSelectionHint(marked, ex.answerPool.length);
  if (hint.textContent !== text) hint.textContent = text;
}

function toggleAnswerSelectionPopover() {
  const wasOpen = isPillPopoverOpen("inlineAnswerSelectionPopover");
  closeTransientPopovers();
  closeSingAlongHint({ intro: true });
  const ex = state.currentExercise;
  if (wasOpen || !ex?.answerPool) return;
  document.getElementById("inlineAnswerSelectionPopover").classList.remove("hidden");
  document.getElementById("answerSelectionChipBtn").classList.add("chip-open");
  renderAnswerSelectionPopover(ex);
  syncAnswerSelectionUI(ex);
  positionOpenModulePopovers();
}

function initAnswerSelection() {
  document.getElementById("answerSelectionChipBtn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleAnswerSelectionPopover();
  });
  document.getElementById("inlineAnswerSelectionPopover")?.addEventListener("click", (e) => e.stopPropagation());
}
