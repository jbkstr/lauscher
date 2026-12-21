/** Mein Hörvergleich · Dur/Moll sowie kleine/große Terz. Aufgaben und Auswertung ohne Profil- oder Audiozugriff. */
"use strict";

// Version 1 legt auch den Klang fest: Flügel (mf), 0,42 s Ausklang.
// Dur/Moll: Grundton C3–H3 (48–59), Dreiklang gleichzeitig (1,2 s).
// Kleine/große Terz: Grundton C4–H4 (60–71), melodisch aufwärts (0,62 s + 0,95 s bei 0,65 s Abstand).
// Die ID ist der Halbtonabstand zum Basis-Grundton, unabhängig von der Position im Durchgang.
const HEARING_COMPARISON_PLAN_VERSION = 1;
const HEARING_COMPARISON_SIZE = 12;
const HEARING_COMPARISON_DEFAULT_TOPIC = "majorMinor";
const HEARING_COMPARISON_MAJOR_IDS_A = Object.freeze([0, 3, 5, 7, 8, 10]);
const HEARING_COMPARISON_THIRD_MAJOR_IDS_A = Object.freeze([0, 2, 5, 7, 9, 10]);

const HEARING_COMPARISON_TOPICS = Object.freeze({
  majorMinor: Object.freeze({
    id: "majorMinor",
    kind: "triad",
    rootBase: 48,
    majorIdsA: HEARING_COMPARISON_MAJOR_IDS_A,
    majorAnswer: "major",
    minorAnswer: "minor"
  }),
  minorMajorThird: Object.freeze({
    id: "minorMajorThird",
    kind: "interval-up",
    rootBase: 60,
    majorIdsA: HEARING_COMPARISON_THIRD_MAJOR_IDS_A,
    majorAnswer: "major3",
    minorAnswer: "minor3"
  })
});

function isHearingComparisonTopic(topic) {
  return typeof topic === "string" && Object.prototype.hasOwnProperty.call(HEARING_COMPARISON_TOPICS, topic);
}

function getHearingComparisonTopicSpec(topic = HEARING_COMPARISON_DEFAULT_TOPIC) {
  return isHearingComparisonTopic(topic) ? HEARING_COMPARISON_TOPICS[topic] : null;
}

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
function createHearingComparisonPlan(baseline = null, random = Math.random, topic = HEARING_COMPARISON_DEFAULT_TOPIC) {
  if (!isHearingComparisonTopic(topic)) return null;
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

function getHearingComparisonTask(plan, id, topic = HEARING_COMPARISON_DEFAULT_TOPIC) {
  const spec = getHearingComparisonTopicSpec(topic);
  if (!spec || !isHearingComparisonVariant(plan) || !Number.isInteger(id)
      || id < 0 || id >= HEARING_COMPARISON_SIZE) return null;
  const root = spec.rootBase + id;
  const major = spec.majorIdsA.includes(id) === (plan.variant === "A");
  const quality = major ? spec.majorAnswer : spec.minorAnswer;
  const midis = spec.kind === "interval-up"
    ? [root, root + (major ? 4 : 3)]
    : [root, root + (major ? 4 : 3), root + 7];
  return { id, quality, midis };
}

function isCompleteHearingComparison(run, topic = HEARING_COMPARISON_DEFAULT_TOPIC) {
  const spec = getHearingComparisonTopicSpec(topic);
  if (!spec || !isHearingComparisonPlan(run) || !Array.isArray(run.answers)
      || run.answers.length !== HEARING_COMPARISON_SIZE) return false;
  for (const answer of run.answers) {
    if (answer !== spec.majorAnswer && answer !== spec.minorAnswer) return false;
  }
  return true;
}

/** Antworten folgen der Spielreihenfolge. Fehler für den Rückblick aus dem Originalplan ableiten. */
function evaluateHearingComparison(run, topic = HEARING_COMPARISON_DEFAULT_TOPIC) {
  if (!isCompleteHearingComparison(run, topic)) return null;
  const mistakes = [];
  for (const [index, id] of run.order.entries()) {
    const answer = run.answers[index];
    const task = getHearingComparisonTask(run, id, topic);
    if (answer !== task.quality) mistakes.push({ ...task, index, answer });
  }
  return { score: HEARING_COMPARISON_SIZE - mistakes.length, mistakes };
}
