// Feste Übungshöhe (Suite „layout“): Bühnen-Klassen, an denen die Verdichtungsregeln hängen, dürfen bei
// Zustandswechseln der Bühne nicht verloren gehen. Die fitExerciseLayout-Stufen selbst prüfen die Bestandstests
// in run-tests.js und der Browser-Smoke-Test (scripts/browser-smoke.js).
"use strict";

module.exports = (t) => {
  const { assert, sb, createStubElement } = t;

  t.suite("layout");

  t.test("Abstandshilfe: setCentralStageMode behält has-interval-visual, solange die Grafik sichtbar ist", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const dom = ctx.dom();
    const stageClasses = new Set();
    const stage = createStubElement();
    Object.defineProperty(stage, "className", {
      get: () => [...stageClasses].join(" "),
      set: (v) => { stageClasses.clear(); String(v || "").split(/\s+/).filter(Boolean).forEach(c => stageClasses.add(c)); },
      configurable: true
    });
    stage.classList = {
      contains: (c) => stageClasses.has(c),
      add: (...cs) => cs.forEach(c => stageClasses.add(c)),
      remove: (...cs) => cs.forEach(c => stageClasses.delete(c)),
      toggle: (c, f) => { if (f === undefined ? !stageClasses.has(c) : f) stageClasses.add(c); else stageClasses.delete(c); }
    };
    const visual = dom.el("stageIntervalVisual");
    const origGet = sb.document.getElementById;
    sb.document.getElementById = (id) => (id === "centralStageCard" ? stage : origGet(id));
    try {
      const problems = [];
      // Grafik sichtbar: Klasse bleibt über alle Zustandswechsel
      stage.className = "central-stage stage-idle has-interval-visual";
      visual.classList.remove("hidden");
      for (const mode of ["stage-playing", "stage-target", "stage-wrong", "stage-idle"]) {
        sb.setCentralStageMode(mode);
        if (!stageClasses.has("has-interval-visual")) problems.push(`${mode}: has-interval-visual verloren, Grafik aber sichtbar`);
        if (!stageClasses.has(mode)) problems.push(`${mode}: Zustandsklasse fehlt`);
      }
      // Grafik ausgeblendet: keine veraltete Klasse mitschleppen
      visual.classList.add("hidden");
      sb.setCentralStageMode("stage-playing");
      if (stageClasses.has("has-interval-visual")) problems.push("has-interval-visual bleibt, obwohl die Grafik verborgen ist");
      assert.deepStrictEqual(problems, [], problems.join("\n"));
    } finally {
      sb.document.getElementById = origGet;
    }
  });
};
