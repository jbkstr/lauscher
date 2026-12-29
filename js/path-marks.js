"use strict";

/**
 * „So bekommst du Häkchen“: Fenster der Lernpfade (#pathMarksBackdrop), das zeigt, wann ein Schritt als geschafft zählt.
 * Bilder statt Regeltext: zwei Übungstage aus Aufgaben-Punkten, dazu Prüfung, Artikel und Abkürzungen. Alle Zahlen
 * kommen aus den Konstanten der Wertung. Die Bilder sind für Bildschirmleser ausgeblendet, die Texte daneben sagen dasselbe.
 */

// Gegenstück zu NODE_MASTERED_CHECK_SVG für einen Fehler
const PATH_MARKS_MISS_SVG = `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>`;
const PATH_MARKS_DONE_HTML = `<span class="node-progress-mark is-mastered" aria-hidden="true">${NODE_MASTERED_CHECK_SVG}</span>`;

/** Zeile am Ende der Pfad-Seite, öffnet das Fenster */
function buildPathMarksRowHtml() {
  return `
      <button type="button" class="category-footer-row" data-lp-marks="1" aria-haspopup="dialog">
        <span class="category-footer-tile t-sage" aria-hidden="true">${getLauscherIconSVG("goal-mastered", { size: 20 })}</span>
        <span class="category-type-body">
          <span class="category-type-title">${escapeHtml(tr("So bekommst du Häkchen", "How to earn checkmarks"))}</span>
        </span>
        ${CATEGORY_CHEVRON_SVG}
      </button>`;
}

/** Ein Punkt je Aufgabe: Häkchen für „auf Anhieb richtig“, Kreuz für einen Fehler */
function buildPathMarksDots(results) {
  return `<span class="pm-dots" aria-hidden="true">${results.map(isRight =>
    `<span class="pm-dot${isRight ? " is-right" : ""}">${isRight ? NODE_MASTERED_CHECK_SVG : PATH_MARKS_MISS_SVG}</span>`).join("")}</span>`;
}

/** Beispiel: die nötigen Aufgaben gleichmäßig auf die Übungstage verteilt, mit so vielen Fehlern, wie erlaubt sind */
function getPathMarksExampleDays() {
  const total = LEVEL_STATS_WINDOW;
  const misses = total - NODE_MASTERED_MIN_FIRST_TRY;
  const missed = new Set(Array.from({ length: misses }, (_, i) => Math.floor((i + 0.3) * total / misses)));
  const results = Array.from({ length: total }, (_, i) => !missed.has(i));
  const perDay = Math.ceil(total / NODE_MASTERED_MIN_DAYS);
  return Array.from({ length: NODE_MASTERED_MIN_DAYS }, (_, day) => results.slice(day * perDay, (day + 1) * perDay));
}

function buildPathMarksDaysHtml() {
  const days = getPathMarksExampleDays();
  let solved = 0;
  let recentFirstTry = 0;
  return `<div class="pm-days" aria-hidden="true">${days.map((results, idx) => {
    solved += results.length;
    recentFirstTry += results.filter(Boolean).length;
    // Derselbe Ring wie in der Liste: Er füllt sich, am letzten Tag wird er zum Häkchen
    const mark = idx === days.length - 1
      ? PATH_MARKS_DONE_HTML
      : `<span class="node-progress-mark is-started" style="--node-progress: ${getNodeMasteryProgress({ solved, recentFirstTry, days: idx + 1 }).pct}%"></span>`;
    return `
      <div class="pm-day">
        <span class="pm-day-head"><span>${escapeHtml(tf("Tag {n}", "Day {n}", { n: idx + 1 }))}</span>${mark}</span>
        ${buildPathMarksDots(results)}
      </div>`;
  }).join("")}</div>`;
}

function buildPathMarksRow({ tile, icon, title, sub, visual = "", mark = PATH_MARKS_DONE_HTML }) {
  return `
    <li class="pm-row">
      <span class="pm-tile ${tile}" aria-hidden="true">${icon}</span>
      <span class="pm-row-body">
        <span class="pm-row-title">${escapeHtml(title)}</span>
        <span class="pm-row-sub">${escapeHtml(sub)}</span>
        ${visual}
      </span>
      ${mark}
    </li>`;
}

function renderPathMarks() {
  const body = document.getElementById("pathMarksBody");
  if (!body) return;
  const path = getLearningPathById(state.learningPathViewId) || getActiveLearningPath() || LEARNING_PATHS[0];
  const kinds = new Set(getLearningPathProgress(path).entries.map(entry => entry.step.kind));
  document.getElementById("pathMarksTitle").textContent = tr("So bekommst du Häkchen", "How to earn checkmarks");

  const facts = [
    [NODE_MASTERED_MIN_SOLVED, tr("Aufgaben gelöst", "tasks solved")],
    [NODE_MASTERED_MIN_DAYS, tr("Übungstage", "practice days")],
    [NODE_MASTERED_MIN_FIRST_TRY, tf("der letzten {n} auf Anhieb richtig", "of the last {n} right on the first try", { n: LEVEL_STATS_WINDOW })]
  ].map(([value, label]) => `<li class="pm-fact"><strong>${value}</strong> <span>${escapeHtml(label)}</span></li>`).join("");

  // Nur zeigen, was in diesem Pfad vorkommt
  const others = [
    kinds.has("exam") ? buildPathMarksRow({
      tile: "t-peach", icon: LEARNING_PATH_ICONS.exam, title: tr("Prüfung", "Exam"),
      sub: tf("bestanden ab {n} %", "passed from {n} %", { n: EXAM_PASS_PERCENT }),
      visual: `<span class="pm-meter" aria-hidden="true"><span style="width: ${EXAM_PASS_PERCENT}%"></span></span>`
    }) : "",
    kinds.has("article") ? buildPathMarksRow({
      tile: "t-lilac", icon: LEARNING_PATH_ICONS.article, title: tr("Wissensartikel", "Knowledge article"),
      sub: tr("einmal lesen", "read once")
    }) : ""
  ].join("");

  const levelChip = n => `<span class="pm-chip">${NODE_MASTERED_CHECK_SVG}${escapeHtml(formatLevelName(n))}</span>`;
  const { tasks, maxErrors } = PATH_CHECK_RULES.normal;
  const shortcuts = [
    buildPathMarksRow({
      tile: "t-sage", icon: getLauscherIconSVG("goal-foundation", { size: 20 }), title: tr("Höhere Stufe", "Higher level"),
      sub: tr("Enthält sie alles aus einer niedrigeren, zählt die niedrigere mit.", "If it includes everything from a lower level, the lower one counts too."),
      visual: `<span class="pm-chips" aria-hidden="true">${levelChip(3)}${PATH_CHECK_CHEVRON_SVG}${levelChip(2)}</span>`,
      mark: ""
    }),
    PATH_CHECK_ENABLED && !isExplorerModeEnabled() ? buildPathMarksRow({
      tile: "t-sage", icon: getLauscherIconSVG("type-bolt", { size: 20 }), title: tr("Kurztest", "Quick test"),
      sub: tr("Unter einer Etappe. Fast jede Aufgabe muss auf Anhieb stimmen.", "Below a stage. Almost every task has to be right on the first try."),
      visual: buildPathMarksDots(Array.from({ length: tasks }, (_, i) => i < tasks - 1 - maxErrors || i === tasks - 1))
    }) : ""
  ].join("");

  const section = (title, html) => `
    <section class="pm-section">
      <h4 class="pm-heading">${escapeHtml(title)}</h4>
      ${html}
    </section>`;

  // Der Phrasen-Schlüssel „Übungen“ heißt in diesen Sprachen wie der Reiter („Startseite“)
  const exercisesTitle = tr("Übungen", "Exercises", {
    fr: "Exercices", es: "Ejercicios", it: "Esercizi", pl: "Ćwiczenia", uk: "Вправи", ur: "مشقیں"
  });
  body.innerHTML = section(exercisesTitle, `
      <div class="pm-card pm-practice">
        ${buildPathMarksDaysHtml()}
        <p class="pm-need">${escapeHtml(tr("Das brauchst du mindestens:", "What you need at least:"))}</p>
        <ul class="pm-facts" role="list">${facts}</ul>
        <p class="pm-keep">${escapeHtml(tf(
          "Dein Häkchen bleibt, solange {keep} der letzten {n} auf Anhieb stimmen.",
          "You keep your checkmark as long as {keep} of the last {n} are right on the first try.",
          { keep: NODE_MASTERED_KEEP_FIRST_TRY, n: LEVEL_STATS_WINDOW }
        ))}</p>
      </div>`)
    + (others ? section(tr("Weitere Schritte", "Other steps"), `<ul class="pm-card" role="list">${others}</ul>`) : "")
    + section(tr("Abkürzungen", "Shortcuts"), `<ul class="pm-card" role="list">${shortcuts}</ul>`);
}

function openPathMarks() {
  setModalVisibility("pathMarks");
  pushAppHistory("pathMarks");
}

function initPathMarks() {
  document.getElementById("closePathMarksBtn")?.addEventListener("click", closeActiveModal);
  document.getElementById("pathMarksBackdrop")?.addEventListener("click", (e) => {
    if (e.target?.id === "pathMarksBackdrop") closeActiveModal();
  });
}
