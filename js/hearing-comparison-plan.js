/** Mein Hörvergleich · Dur/Moll. Aufgaben und Auswertung ohne Profil- oder Audiozugriff. */
"use strict";

// Version 1 legt auch den Klang fest: Flügel (mf), 1,2 s Haltedauer, 0,42 s Ausklang.
// Die ID ist der Halbtonabstand zu C3, unabhängig von der Position im Durchgang.
const HEARING_COMPARISON_PLAN_VERSION = 1;
const HEARING_COMPARISON_SIZE = 12;
const HEARING_COMPARISON_MAJOR_IDS_A = Object.freeze([0, 3, 5, 7, 8, 10]);

function isHearingComparisonVariant(plan) {
  return plan?.planVersion === HEARING_COMPARISON_PLAN_VERSION
    && (plan.variant === "A" || plan.variant === "B");
}

function isHearingComparisonPlan(plan) {
  if (!isHearingComparisonVariant(plan) || !Array.isArray(plan.order)
      || plan.order.length !== HEARING_COMPARISON_SIZE) return false;
  const seen = new Set();
  for (const id of plan.order) {
    if (!Number.isInteger(id) || id < 0 || id >= HEARING_COMPARISON_SIZE || seen.has(id)) return false;
    seen.add(id);
  }
  return true;
}

/** Nur die Variante und die Reihenfolge der Basis bestimmen den Folgeplan. */
function createHearingComparisonPlan(baseline = null, random = Math.random) {
  if (baseline !== null && !isHearingComparisonPlan(baseline)) return null;
  const useA = baseline ? baseline.variant === "B" : random() < 0.5;
  const order = Array.from({ length: HEARING_COMPARISON_SIZE }, (_, id) => id);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  // Auch bei identischer Ziehung bleibt die zweite Reihenfolge verschieden.
  if (baseline && order.every((id, i) => id === baseline.order[i])) {
    [order[0], order[1]] = [order[1], order[0]];
  }
  return { planVersion: HEARING_COMPARISON_PLAN_VERSION, variant: useA ? "A" : "B", order };
}

function getHearingComparisonTask(plan, id) {
  if (!isHearingComparisonVariant(plan) || !Number.isInteger(id)
      || id < 0 || id >= HEARING_COMPARISON_SIZE) return null;
  const root = 48 + id;
  const major = HEARING_COMPARISON_MAJOR_IDS_A.includes(id) === (plan.variant === "A");
  return { id, quality: major ? "major" : "minor", midis: [root, root + (major ? 4 : 3), root + 7] };
}

function isCompleteHearingComparison(run) {
  if (!isHearingComparisonPlan(run) || !Array.isArray(run.answers)
      || run.answers.length !== HEARING_COMPARISON_SIZE) return false;
  for (const answer of run.answers) {
    if (answer !== "major" && answer !== "minor") return false;
  }
  return true;
}

/** Antworten folgen der Spielreihenfolge. Fehler für den Rückblick aus dem Originalplan ableiten. */
function evaluateHearingComparison(run) {
  if (!isCompleteHearingComparison(run)) return null;
  const mistakes = [];
  for (const [index, id] of run.order.entries()) {
    const answer = run.answers[index];
    const task = getHearingComparisonTask(run, id);
    if (answer !== task.quality) mistakes.push({ ...task, index, answer });
  }
  return { score: HEARING_COMPARISON_SIZE - mistakes.length, mistakes };
}
