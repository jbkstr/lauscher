// Feste Übungshöhe (Suite „layout“): Bühnen-Klassen, an denen die Verdichtungsregeln hängen, dürfen bei
// Zustandswechseln der Bühne nicht verloren gehen. Die fitExerciseLayout-Stufen selbst prüfen die Bestandstests
// in run-tests.js und der Browser-Smoke-Test (scripts/browser-smoke.js).
"use strict";

module.exports = (t) => {
  const { assert, sb, createStubElement } = t;

  t.suite("layout");

  t.test("Rauchglas: Nur der Rand bricht den Hintergrund, alle vier Seiten nach innen", { tier: "fast" }, () => {
    const orig = sb.document.createElement;
    const ctx = {
      createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }),
      putImageData(image) { this.pixels = image.data; }
    };
    try {
      sb.document.createElement = () => ({ getContext: () => ctx, toDataURL: () => "data:map" });
      for (const width of [293, 440]) {
        assert.equal(sb.makeCapsuleLensMap(width, 56), "data:map");
        const pixel = (x, y) => Array.from(ctx.pixels.slice((y * width + x) * 4, (y * width + x + 1) * 4));
        const x = Math.floor(width / 2);
        assert.ok(pixel(0, 27)[0] > 220 && pixel(width - 1, 27)[0] < 35);
        assert.ok(pixel(x, 0)[1] > 220 && pixel(x, 55)[1] < 35);
        assert.ok(pixel(x, 0)[2] > pixel(x, 4)[2] && pixel(x, 4)[2] > pixel(x, 12)[2]);
        const [r, g, a] = pixel(x, 27);
        assert.ok(Math.abs(r - 128) < 2 && Math.abs(g - 128) < 2 && a === 0);
      }
      sb.document.createElement = () => ({ getContext: () => null });
      assert.equal(sb.makeCapsuleLensMap(320, 56), null);
    } finally {
      sb.document.createElement = orig;
    }
  });

  t.test("Kopfzeile: Nur gescrollte Ansichten blenden oben aus, oben angekommen nicht mehr", { tier: "fast" }, () => {
    const classes = new Set(["view-container"]);
    const view = {
      scrollTop: 40,
      classList: { contains: (c) => classes.has(c), toggle: (c, on) => { if (on) classes.add(c); else classes.delete(c); } }
    };
    sb.syncHeadFade(view);
    assert.equal(classes.has("is-scrolled"), true);
    view.scrollTop = 0;
    sb.syncHeadFade(view);
    assert.equal(classes.has("is-scrolled"), false);
    classes.delete("view-container");
    view.scrollTop = 40;
    sb.syncHeadFade(view);
    assert.equal(classes.has("is-scrolled"), false, "Übungen scrollen nicht und bleiben unberührt");
    sb.syncHeadFade(null);
  });

  t.test("Regler: Füllstand folgt Wert und Grenzen und bleibt zwischen 0 und 1", { tier: "fast" }, () => {
    assert.equal(sb.getRangeFillRatio("0", "100", "25"), 0.25);
    assert.equal(sb.getRangeFillRatio("40", "240", "140"), 0.5);
    assert.equal(sb.getRangeFillRatio("-100", "100", "0"), 0.5);
    assert.equal(sb.getRangeFillRatio("", "", "50"), 0.5, "ohne Angabe gelten 0 und 100 wie im Browser");
    assert.equal(sb.getRangeFillRatio("0", "100", "140"), 1);
    assert.equal(sb.getRangeFillRatio("0", "100", "-5"), 0);
    assert.equal(sb.getRangeFillRatio("10", "10", "10"), 0);
    assert.equal(sb.getRangeFillRatio("0", "100", "abc"), 0);
  });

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
