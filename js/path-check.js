/**
 * Lauscher • „Kannst du das schon?“: Kurztest je Etappe eines Lernpfads.
 *
 * Prüft die offenen Pflichtübungen einer Etappe mit wenigen Aufgaben und hakt ab, was auf Anhieb gelingt. Der Ablauf ist
 * ein Übe-Mix (state.practiceMix mit `check`, js/practice-mix.js), hier stehen Aufgabenplan, Wertung und Ergebnisseite.
 * Gespeichert wird je Stufe nur ein Eintrag in profile.pathChecks (Format: js/profile-schema.js). Testaufgaben zählen nicht für
 * den Stand der Stufe: „Sitzt sicher“ gibt es nur fürs Üben.
 */
"use strict";

const PATH_CHECK_ENABLED = true;

// Aufgaben je Übung und erlaubte Fehler. Bei nur zwei Antworten mehr Aufgaben, damit Raten selten reicht.
const PATH_CHECK_RULES = Object.freeze({
  normal: Object.freeze({ tasks: 6, maxErrors: 1 }),
  twoAnswers: Object.freeze({ tasks: 8, maxErrors: 1 }),
  dictation: Object.freeze({ tasks: 3, maxErrors: 0 })
});
const PATH_CHECK_TWO_ANSWER_KEYS = new Set([
  "cadence-endings:1", "cadence-endings-minor:1", "chord-arp-up:6", "jazz-voicings:3", "modulation:1", "notation-scales:1",
  "phrase-errors:1", "phrase-errors:2", "phrase-features:2", "rhythm-meter:1"
]);
// Diktate über mehrere Takte: Eine Aufgabe dauert lange und fragt viele Töne oder Schläge ab
const PATH_CHECK_DICTATION_RE = /^(melody:.*:dictation|rhythm-dictation:.*|notation-melody-dictation:.*|jazz-phrases:[2-4])$/;

function getPathCheckRule(nodeKey) {
  if (PATH_CHECK_TWO_ANSWER_KEYS.has(nodeKey)) return PATH_CHECK_RULES.twoAnswers;
  return PATH_CHECK_DICTATION_RE.test(nodeKey) ? PATH_CHECK_RULES.dictation : PATH_CHECK_RULES.normal;
}

// ---------- 1. STAND (profile.pathChecks) ----------

function getPathChecks() {
  return state?.profile?.pathChecks || {};
}

function isPathCheckPassed(nodeKey) {
  return getPathChecks()[nodeKey]?.[1] > 0;
}

function isPathCheckTriedToday(nodeKey) {
  const rec = getPathChecks()[nodeKey];
  return Boolean(rec) && rec[1] === 0 && rec[0] === getLevelStatsDay();
}

function savePathCheckResult(nodeKey, passed) {
  if (!state?.profile || !LEVEL_STATS_KEY_RE.test(nodeKey)) return;
  const today = getLevelStatsDay();
  // Ein nicht bestandener Test zählt nur für seinen Tag
  const kept = Object.entries(getPathChecks()).filter(([, rec]) => rec[1] > 0 || rec[0] === today);
  state.profile.pathChecks = { ...Object.fromEntries(kept), [nodeKey]: [today, passed ? LEVEL_STATS_WINDOW : 0] };
  saveUserProfile(state.profile);
}

/**
 * Nach jeder geübten Aufgabe: Sind seit dem Test 20 Aufgaben gelöst, gilt wieder das Üben. Dann bleibt der Haken nur, solange
 * genug davon auf Anhieb richtig sind (gleiche Grenze wie bei sicheren Stufen). Wird die Stufe sicher, ist er nicht mehr nötig.
 */
function notePathCheckPractice(nodeKey) {
  if (!isPathCheckPassed(nodeKey)) return;
  const [day, left] = getPathChecks()[nodeKey];
  const stats = getPracticeNodeStats(nodeKey);
  const isBelowKeep = left <= 1 && stats.recentFirstTry < NODE_MASTERED_KEEP_FIRST_TRY;
  if (stats.mastered || isBelowKeep) delete state.profile.pathChecks[nodeKey];
  else state.profile.pathChecks[nodeKey] = [day, Math.max(1, left - 1)];
}

// ---------- 2. PLAN ----------

/** Enthält eine Übung den Stoff einer anderen, kommt sie zuerst: Gelingt sie, entfällt die andere. */
function sortPathCheckKeys(keys) {
  const sorted = [];
  const visit = (key) => {
    if (sorted.includes(key)) return;
    keys.filter(other => doesPathLevelInclude(other, key)).forEach(visit);
    sorted.push(key);
  };
  keys.forEach(visit);
  return sorted;
}

/** Offene Pflichtübungen einer Etappe: `open` lässt sich jetzt testen, `tried` wurde heute schon getestet */
function getPathCheckState(path, stageIdx, progress = getLearningPathProgress(path)) {
  const entries = progress.entries.filter(entry => entry.stageIdx === stageIdx && !entry.optional
    && entry.step.kind === "practice" && entry.status !== "done");
  const isTried = entry => isPathCheckTriedToday(getLearningPathStepKey(entry.step));
  return { open: entries.filter(entry => !isTried(entry)), tried: entries.filter(isTried) };
}

function buildPathCheckSteps(path, stageIdx) {
  const steps = new Map(getPathCheckState(path, stageIdx).open.map(({ step }) => [getLearningPathStepKey(step), step]));
  return sortPathCheckKeys([...steps.keys()]).map(nodeKey => {
    const step = steps.get(nodeKey);
    const { tasks, maxErrors } = getPathCheckRule(nodeKey);
    // Mehrere Stufen derselben Übung: Der Hinweis zu jedem Teil nennt auch die Stufe
    const title = [getLearningPathStepTitle(step), Number.isInteger(step.level) ? tf("Stufe {lvl}", "Level {lvl}", { lvl: step.level }) : ""].filter(Boolean).join(" · ");
    return { ...getLearningPathRunConfig(step), title, limitType: "tasks", limitValue: tasks, maxErrors, nodeKey };
  });
}

// ---------- 3. ABLAUF ----------

function isPathCheckActive() {
  return Boolean(state?.practiceMix?.active && state.practiceMix.check);
}

function startPathCheck(pathId, stageIdx) {
  const path = getLearningPathById(pathId);
  if (!path || !PATH_CHECK_ENABLED || isExplorerModeEnabled()) return false;
  const steps = buildPathCheckSteps(path, stageIdx);
  if (!steps.length) return false;
  clearLearningPathRun();
  state.learningPathViewId = pathId;
  return startPracticeMix({ title: tr("Kurztest", "Quick test"), steps, check: { pathId, stageIdx, results: [] } }, "path-detail");
}

/** Steht nach dieser Aufgabe fest, dass die Übung nicht bestanden ist? */
function hasTooManyPathCheckErrors(r) {
  const step = r.steps[r.stepIdx];
  const { done, firstTry } = r.stepStats[r.stepIdx];
  return done - firstTry > step.maxErrors;
}

/** Übung gewertet: merken und bei Erfolg alles streichen, was sie schon enthält */
function finishPathCheckStep(r) {
  const { nodeKey, limitValue } = r.steps[r.stepIdx];
  const passed = !hasTooManyPathCheckErrors(r);
  r.check.results.push({ nodeKey, firstTry: r.stepStats[r.stepIdx].firstTry, tasks: limitValue, passed });
  savePathCheckResult(nodeKey, passed);
  if (!passed) return;
  for (let i = r.steps.length - 1; i > r.stepIdx; i -= 1) {
    const included = r.steps[i].nodeKey;
    if (!doesPathLevelInclude(nodeKey, included)) continue;
    r.steps.splice(i, 1);
    r.stepStats.splice(i, 1);
    r.check.results.push({ nodeKey: included, passed: true });
  }
}

function formatPathCheckDone({ results }) {
  return tf("{done} von {total} Übungen erledigt", "{done} of {total} exercises done", {
    done: results.filter(result => result.passed).length,
    total: results.length
  });
}

/** Alle Übungen getestet: Die Pfad-Seite zeigt gleich das Ergebnis */
function completePathCheck(r) {
  state.pathCheckResult = r.check;
  announceForScreenReader(`${formatPathCheckDone(r.check)}. ${getPathCheckResultText(r.check)}`);
}

/** Vorzeitig verlassen: Was fertig getestet ist, zählt */
function showPathCheckAbortedToast(r) {
  const ended = tr("Kurztest beendet", "Quick test ended");
  showAppToast(r.check.results.length ? `${ended} · ${formatPathCheckDone(r.check)}` : ended, "success");
}

// ---------- 4. ANSICHTEN ----------

const PATH_CHECK_CHEVRON_SVG = `<svg class="lp-check-chevron" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>`;

// Fester Wortlaut je Etappe: Auf einer Pfad-Seite wiederholt sich keiner, und er bleibt bei jedem Besuch gleich.
// Jeder nennt das Testen, damit der Link auch für sich allein verständlich ist.
const PATH_CHECK_LINK_LABELS = Object.freeze([
  () => tr("Kannst du das schon? Kurz testen", "Know this already? Take a quick test"),
  () => tr("Kommt dir das bekannt vor? Teste dich", "Does this look familiar? Test yourself"),
  () => tr("Sitzt das schon? Zum Kurztest", "Got this down? Go to the quick test"),
  () => tr("Schon mal geübt? Probier den Kurztest", "Practiced this before? Try the quick test"),
  () => tr("Fühlst du dich hier sicher? Teste dich", "Feel confident here? Test yourself"),
  () => tr("Ist das leicht für dich? Kurz testen", "Is this easy for you? Take a quick test"),
  () => tr("Vorwissen? Zeig es im Kurztest", "Have a head start? Show it in the quick test"),
  () => tr("Möchtest du abkürzen? Zum Kurztest", "Want a shortcut? Go to the quick test")
]);

/** Unter jeder Etappe mit offenen Pflichtübungen */
function buildPathCheckEntryHtml(path, stageIdx, progress) {
  if (!PATH_CHECK_ENABLED || isExplorerModeEnabled()) return "";
  const { open, tried } = getPathCheckState(path, stageIdx, progress);
  if (open.length) {
    const label = PATH_CHECK_LINK_LABELS[stageIdx % PATH_CHECK_LINK_LABELS.length]();
    return `<button type="button" class="account-text-link lp-check-link" data-lp-check="${stageIdx}" aria-label="${escapeHtml(`${label} · ${tf("Etappe {n}", "Stage {n}", { n: stageIdx + 1 })}`)}">${escapeHtml(label)}${PATH_CHECK_CHEVRON_SVG}</button>`;
  }
  if (!tried.length) return "";
  return `<p class="lp-check-note">${escapeHtml(tr(
    "Heute schon getestet. Morgen kannst du es noch einmal versuchen.",
    "Already tested today. You can try again tomorrow."
  ))}</p>`;
}

function clearPathCheckResult() {
  state.pathCheckResult = null;
}

/** Vom Ergebnis zurück zur Pfad-Seite, an der getesteten Etappe */
function closePathCheckResult() {
  const { stageIdx } = state.pathCheckResult;
  clearPathCheckResult();
  renderLearningPathDetailView();
  document.querySelector(`#pathDetailContent [data-lp-stage="${stageIdx}"]`)?.scrollIntoView({ block: "start" });
}

/** Ergebnis des letzten Kurztests, solange die Pfad-Seite dieses Pfads es zeigt */
function getShownPathCheckResult() {
  const result = state.pathCheckResult;
  return result && result.pathId === state.learningPathViewId ? result : null;
}

function getPathCheckResultText({ results }) {
  const passed = results.filter(result => result.passed).length;
  if (passed === results.length) return tr("Das konntest du alles schon.", "You already knew all of this.");
  if (passed > 0) return tr("Der Rest bleibt offen. Dort lohnt sich das Üben.", "The rest stays open. That’s where practice pays off.");
  return tr("Diese Übungen lohnen sich. Morgen kannst du dich noch einmal testen.", "These exercises are worth your time. You can test yourself again tomorrow.");
}

function renderPathCheckResult(container, path, check) {
  const progress = getLearningPathProgress(path);
  const byKey = new Map(progress.entries.map(entry => [getLearningPathStepKey(entry.step), entry]));
  const results = new Map(check.results.map(result => [result.nodeKey, result]));
  const next = progress.entries.find(entry => entry.stageIdx === check.stageIdx && !entry.optional && entry.status !== "done") || progress.next;
  // Reihenfolge wie im Pfad, nicht wie im Test
  const rows = [...byKey].filter(([key]) => results.has(key)).map(([key, { step }]) => {
    const { firstTry, tasks, passed } = results.get(key);
    const score = tasks ? tf("{n} von {total}", "{n} of {total}", { n: firstTry, total: tasks }) : "";
    const mark = passed ? `<span class="node-progress-mark is-mastered" aria-hidden="true">${NODE_MASTERED_CHECK_SVG}</span><span class="visually-hidden">, ${escapeHtml(tr("Erledigt", "Done"))}</span>` : "";
    return `
      <button type="button" class="subpage-node-btn lp-step-row lp-check-row${passed ? " is-mastered" : ""}" data-lp-step="${escapeHtml(key)}">
        <span class="node-circle circle-sage node-circle-icon" aria-hidden="true">${LEARNING_PATH_ICONS.practice}</span>
        <span class="node-title">${escapeHtml(getLearningPathStepTitle(step))}</span>
        <span class="node-sub">${escapeHtml(getLearningPathStepSub(step))}</span>
        <span class="lp-row-trail-src">${score ? `<span class="visually-hidden">, </span><span class="lp-count-chip">${escapeHtml(score)}</span>` : ""}${mark}</span>
      </button>`;
  }).join("");

  container.innerHTML = `
    <div class="subpage-section lp-hero">
      <div class="lp-hero-card">
        <h3 class="lp-check-headline">${escapeHtml(formatPathCheckDone(check))}</h3>
        <p class="lp-check-text">${escapeHtml(getPathCheckResultText(check))}</p>
        ${progress.complete ? `<p class="lp-done-note">${escapeHtml(tf("Lernpfad „{title}“ geschafft!", "Learning path “{title}” complete!", { title: path.title() }))}</p>` : ""}
        ${next ? `<button type="button" class="btn-primary-action lp-next-btn" data-lp-step="${escapeHtml(getLearningPathStepKey(next.step))}">▶ ${escapeHtml(tf("Weiter: {step}", "Continue: {step}", { step: getLearningPathStepTitle(next.step) }))}</button>` : ""}
      </div>
    </div>
    <div class="subpage-section">
      <h3 class="subpage-section-title">${escapeHtml(tr("Dein Ergebnis", "Your result"))}</h3>
      <div class="subpage-nodes-grid">${rows}</div>
    </div>
    <div class="subpage-section">
      <div class="subpage-nodes-grid lp-footer-grid">
        <button type="button" class="category-footer-row" data-lp-check-back="1">
          <span class="category-footer-tile t-lilac" aria-hidden="true">${LEARNING_PATH_ICONS.route}</span>
          <span class="category-type-body"><span class="category-type-title">${escapeHtml(tr("Zurück zum Lernpfad", "Back to the learning path"))}</span></span>
          ${CATEGORY_CHEVRON_SVG}
        </button>
      </div>
    </div>`;

  finishLearningPathRows(container);
  container.querySelectorAll("[data-lp-step]").forEach(btn => {
    btn.addEventListener("click", () => launchLearningPathStep(path.id, btn.dataset.lpStep));
  });
  container.querySelector("[data-lp-check-back]")?.addEventListener("click", () => navigateBackFromUI());
  state.updateHeaderSubtext();
}
