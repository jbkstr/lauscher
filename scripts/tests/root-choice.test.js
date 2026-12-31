// Auswahl von Grundton, Tonart und Umfang im Fenster am Badge (renderModesRootPopover).
"use strict";

const { setupPlayback } = require("./lib/playback-setup.js");

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  t.suite("root-choice");

  function open(ctx, mode, settings = {}) {
    const env = setupPlayback(t, ctx);
    Object.assign(env.state.settings, { mode }, settings);
    const levelKey = getLex("getExerciseModeLevelSettingKey")(mode);
    if (levelKey && !(levelKey in settings)) env.state.settings[levelKey] = 1;
    sb.generateExercise();
    const pop = env.dom.el("inlineModesRootPopover");
    let buttons = [];
    // Die Stubs lesen kein innerHTML: Knöpfe daraus bauen, damit sich die Auswahl antippen lässt
    pop.querySelectorAll = (selector) => {
      const attr = selector.match(/^\[data-([\w-]+)\]$/)[1];
      const found = [...pop.innerHTML.matchAll(new RegExp(`<button[^>]*data-${attr}="([^"]*)" aria-pressed="(true|false)">([^<]*)<`, "g"))]
        .map(([, value, pressed, label]) => {
          const name = attr.replace(/-(\w)/g, (_, c) => c.toUpperCase());
          const btn = { attr, value, pressed: pressed === "true", label, dataset: { [name]: value }, addEventListener: (_, fn) => { btn.click = () => fn({ stopPropagation() {} }); } };
          return btn;
        });
      buttons = buttons.filter(b => b.attr !== attr).concat(found);
      return found;
    };
    sb.renderModesRootPopover();
    const list = (attr) => buttons.filter(b => b.attr === attr);
    return { ...env, pop, list, active: (attr) => list(attr).filter(b => b.pressed).map(b => b.value),
      tap: (attr, value) => list(attr).find(b => b.value === value).click() };
  }

  t.test("Akkorde: Automatisch, festes C, alle Grundtöne und Zufall, die Wahl gilt sofort", (ctx) => {
    const env = open(ctx, "chord-arp-up");
    assert.deepEqual(env.list("chord-root").map(b => b.value), ["0", getLex("CHORD_ROOT_FIXED_C"), ...Array.from({ length: 11 }, (_, i) => String(i + 1)), "random"]);
    assert.deepEqual(env.active("chord-root"), ["0"]);
    env.list("chord-root").forEach(b => assert.ok(b.label.trim(), b.value));
    const before = env.state.currentExercise;
    env.pop.classList.remove("hidden");
    env.tap("chord-root", "3");
    assert.equal(env.state.settings.chordRoot, "3");
    assert.notEqual(env.state.currentExercise, before);
    assert.equal(env.state.currentExercise.rootKey, "Eb");
    assert.ok(env.pop.classList.contains("hidden"), "schließt nach der Wahl");
    sb.renderModesRootPopover();
    assert.deepEqual(env.active("chord-root"), ["3"]);
  });

  t.test("Tonleitern: Automatisch, zwölf Grundtöne und Zufall", (ctx) => {
    const env = open(ctx, "modes-scale");
    assert.deepEqual(env.list("modes-root").map(b => b.value), ["auto", ...Array.from({ length: 12 }, (_, i) => String(i)), "random"]);
    assert.deepEqual(env.active("modes-root"), ["auto"]);
    env.tap("modes-root", "7");
    assert.equal(env.state.settings.modesRoot, "7");
    assert.match(env.state.currentExercise.targetItem.anchorBass || env.state.currentExercise.anchorBass, /^G\d$/);
    sb.renderModesRootPopover();
    assert.deepEqual(env.active("modes-root"), ["7"]);
  });

  t.test("Eigenes Solfège: Tongeschlecht, Tonart, Tonraum und Oktave bleiben offen zum Weiterwählen", (ctx) => {
    const env = open(ctx, "solfege", { solfegeDifficulty: 17 });
    env.pop.classList.remove("hidden");
    for (const [attr, value, key] of [
      ["solf-pop-tonality", "minor", "solfegeCustomTonality"],
      ["solf-pop-key", "Eb", "solfegeCustomKey"],
      ["solf-pop-range", "do-fa", "solfegeCustomRange"],
      ["solf-pop-oct", "multi", "solfegeCustomOctave"]
    ]) {
      const before = env.state.currentExercise;
      env.tap(attr, value);
      assert.equal(env.state.settings[key], value);
      assert.deepEqual(env.active(attr), [value], `${attr}: Auswahl wird sofort angezeigt`);
      assert.notEqual(env.state.currentExercise, before, attr);
      assert.equal(env.pop.classList.contains("hidden"), false, attr);
    }
  });

  t.test("Eigene Intervalle: Eine neue Tonleiter oder ein neuer Umfang ersetzt die eigene Auswahl", (ctx) => {
    const env = open(ctx, "interval-melodic", { intervalDifficulty: 10, intervalCustomPool: ["m3", "M3"] });
    assert.deepEqual(env.active("int-pop-scope"), [], "eigene Auswahl: kein Umfang aktiv");
    env.tap("int-pop-root", "5");
    assert.equal(env.state.settings.intervalCustomRoot, "5");
    assert.deepEqual([...env.state.settings.intervalCustomPool], ["m3", "M3"], "der Grundton ändert die Auswahl nicht");
    const scale = env.list("int-pop-scale").map(b => b.value).find(v => v !== "ionian");
    env.tap("int-pop-scale", scale);
    assert.equal(env.state.settings.intervalCustomScale, scale);
    assert.equal(env.state.settings.intervalCustomPool, null);
    const scopes = env.list("int-pop-scope").map(b => b.value);
    assert.deepEqual(scopes, [...sb.getIntervalCustomScopeIds(scale)]);
    env.tap("int-pop-scope", scopes.at(-1));
    assert.deepEqual(env.active("int-pop-scope"), [scopes.at(-1)]);
  });

  t.test("Läuft „Nur hören“, startet nach der Wahl die neue Aufgabe", (ctx) => {
    const env = open(ctx, "modes-scale");
    let started = 0;
    sb.startListenOnlyCycle = () => { started += 1; };
    env.tap("modes-root", "2");
    assert.equal(started, 0);
    env.state.listenOnly.active = true;
    env.tap("modes-root", "3");
    assert.equal(started, 1);
  });
};
