/** Noten-Editoren (Diktate): Fokus nach dem Neuaufbau, Pfeiltasten, ✓/✗-Marken und Ansagen (WCAG 1.4.1, 2.1.1, 2.4.3, 4.1.2). */
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { checkMarkup } = require("./lib/svg");

const ROOT = path.resolve(__dirname, "../..");

module.exports = t => {
  const { assert, sb, getLex } = t;
  t.suite("entry-editor");

  function setup(ctx, mode, level) {
    const st = ctx.resetAppState();
    ctx.dom();
    sb.prepareAudioNonBlocking = () => {};
    const said = [];
    sb.announceForScreenReader = text => { if (text) said.push(text); };
    st.currentView = "exercise";
    Object.assign(st.settings, { autoNextAfterCorrect: false, playCorrectAnswerAudio: false, rhythmDictationGuided: false, bpm: 100 });
    st.activeBpm = 100;
    sb.applyModeAndLevelFromConfig({ mode, level });
    sb.generateExercise();
    assert.equal(st.currentExercise.type, mode);
    return { st, ex: st.currentExercise, said, last: () => said[said.length - 1] };
  }

  const note = (base, staffStep = 0, extra = {}) => ({
    kind: "note", base, dotted: false, ticks: { half: 24, quarter: 12, eighth: 6 }[base], tiedToNext: false, staffStep, sign: 0, accidental: null, ...extra
  });
  // Lösung als Eingabe, in den genannten Takten mit einem verschobenen Ton
  const toDraft = (bars, sig, clefId, wrong = []) => bars.map((bar, i) => {
    const draft = sb.resolveMelodyDictationBar(sig, bar, { clefId, draftMode: false }).map(ev => ({
      ...sb.cloneMelodyDictBars([[ev]])[0][0], sign: ev.kind === "note" ? (ev.note.shownAccidental || 0) : 0, accidental: null
    }));
    if (wrong.includes(i)) draft.find(ev => ev.kind === "note").staffStep += 1;
    return draft;
  });
  const markClasses = svg => [...svg.matchAll(/class="entry-status-mark is-(correct|wrong)"/g)].map(m => m[1]);

  // ---------- Fokus ----------
  // Kleines DOM: Container mit Knöpfen, die der Neuaufbau durch neue Objekte ersetzt
  function focusStage() {
    const doc = sb.document;
    doc.activeElement = doc.body;
    const row = {};
    const container = {
      items: [],
      contains: el => container.items.includes(el),
      querySelectorAll: () => container.items,
      querySelector: sel => container.items.find(el => sel === `[${el.attributes[0]?.name}="${el.attributes[0]?.value}"]`) || null,
      build(specs) {
        container.items.forEach(el => { el.isConnected = false; });
        if (container.items.includes(doc.activeElement)) doc.activeElement = doc.body;
        container.items = specs.map(([name, value, extra = {}]) => ({
          tagName: "BUTTON", id: "", attributes: name ? [{ name, value }] : [], parentElement: row, isConnected: true, disabled: false, ring: true,
          matches() { return this.ring; },
          focus(opts) { doc.activeElement = this; this.focusOpts = opts; },
          ...extra
        }));
      }
    };
    const focused = () => { const a = doc.activeElement?.attributes?.[0]; return a ? `${a.name}=${a.value}` : "body"; };
    return { doc, container, focused };
  }

  t.test("Fokus: bleibt nach dem Neuaufbau auf demselben Knopf, sonst Rückfall, sonst Nachbar", { tier: "fast" }, () => {
    const { doc, container, focused } = focusStage();
    const specs = [["data-val", "add"], ["data-val", "undo"], ["data-val", "delete"], ["data-bar", "0"], ["data-bar", "1"]];
    const rebuild = (from, change, options) => {
      container.build(specs);
      container.items[from].focus();
      const restore = sb.rememberControlFocus(container, options);
      container.build(change(specs.map(spec => [...spec])));
      const result = restore();
      return [focused(), result];
    };
    const disable = (...idx) => list => list.map((spec, i) => idx.includes(i) ? [spec[0], spec[1], { disabled: true }] : spec);
    assert.deepEqual(rebuild(1, list => list), ["data-val=undo", true]);
    // Eigenes Ziel gesperrt: Rückfall vor dem Nachbarn, damit gehaltenes Enter nicht zwischen Löschen und Rückgängig pendelt
    assert.deepEqual(rebuild(1, disable(1), { fallback: ['[data-bar="1"]'] }), ["data-bar=1", true]);
    assert.deepEqual(rebuild(1, disable(1)), ["data-val=add", true]);
    assert.deepEqual(rebuild(1, disable(1, 4), { fallback: ['[data-bar="1"]', '[data-bar="0"]'] }), ["data-bar=0", true]);
    assert.deepEqual(rebuild(4, list => list.slice(0, 4)), ["data-bar=0", true]);
    assert.deepEqual(rebuild(0, () => []), ["body", false]);

    // Nach Maus oder Tippen kein Fokusring, nach Tastendruck schon
    container.build(specs);
    container.items[0].ring = false;
    container.items[0].focus();
    let restore = sb.rememberControlFocus(container);
    container.build(specs);
    restore();
    assert.equal(doc.activeElement.focusOpts.focusVisible, false);
    restore = sb.rememberControlFocus(container);
    container.build(specs);
    restore();
    assert.equal(doc.activeElement.focusOpts.focusVisible, undefined);
  });

  t.test("Fokus: der Helfer nimmt niemandem den Fokus weg und holt keinen, der nicht im Bereich lag", { tier: "fast" }, () => {
    const { doc, container, focused } = focusStage();
    const specs = [["data-val", "add"], ["data-val", "undo"]];
    container.build(specs);
    let restore = sb.rememberControlFocus(container);
    container.build(specs);
    assert.equal(restore(), false);
    assert.equal(focused(), "body");

    container.items[0].focus();
    restore = sb.rememberControlFocus(container);
    container.build(specs);
    const dialogButton = { attributes: [{ name: "data-dialog", value: "ok" }], isConnected: true };
    doc.activeElement = dialogButton;
    assert.equal(restore(), false);
    assert.equal(doc.activeElement, dialogButton);
    assert.equal(sb.rememberControlFocus(null)(), false);
  });

  t.test("Fokus: jeder Editor stellt ihn nach dem Leeren des Antwortbereichs wieder her", { tier: "fast" }, () => {
    for (const file of ["notation-melody-dictation", "notation-rhythm-entry", "notation-two-voice", "cadence-dictation", "jazz-phrases"]) {
      const src = fs.readFileSync(path.join(ROOT, `js/${file}.js`), "utf8");
      const clears = src.split('btnGrid.innerHTML = "";').length - 1;
      assert.ok(clears > 0, file);
      const remembered = src.match(/rememberControlFocus\(btnGrid,[\s\S]{0,420}?btnGrid\.innerHTML = "";/g) || [];
      assert.equal(remembered.length, clears, `${file}: rememberControlFocus(btnGrid) fehlt vor btnGrid.innerHTML = ""`);
      assert.match(src, /restoreFocus\(\);/, file);
      assert.doesNotMatch(src, /aria-invalid/, `${file}: aria-invalid ist für Knöpfe nicht vorgesehen, formatEntryStatusLabel nutzen`);
    }
  });

  // ---------- Pfeile und Tasten ----------
  t.test("Pfeil links/rechts: Note für Note, am Taktende in den Nachbartakt, leere Takte als Takt", { tier: "fast" }, () => {
    const bars = [["a", "b", "c"], [], ["d", "e"]];
    const walk = (bar, event, dir, steps) => Array.from({ length: steps }, () => {
      const next = sb.stepEntrySelection(bars, bar, event, dir);
      bar = next.bar;
      event = next.event;
      return event == null ? `${bar}:-` : `${bar}:${bars[bar][event]}`;
    });
    assert.deepEqual(walk(0, 0, 1, 7), ["0:b", "0:c", "1:-", "2:d", "2:e", "0:a", "0:b"]);
    assert.deepEqual(walk(0, 1, -1, 6), ["0:a", "2:e", "2:d", "1:-", "0:c", "0:b"]);
    assert.deepEqual(walk(0, -1, 1, 1), ["0:a"], "Einfügestelle am Taktanfang");
    assert.deepEqual({ ...sb.stepEntrySelection([["a"]], 0, 0, 1) }, { bar: 0, event: 0 });
  });

  t.test("Tasten: Strg/Cmd+Z nimmt zurück, andere Kombinationen bleiben beim Browser", { tier: "fast" }, () => {
    const calls = [];
    const handler = sb.createEntryKeyHandler({
      step: dir => calls.push(`step${dir}`), nudge: dir => calls.push(`nudge${dir}`), remove: () => calls.push("remove"), undo: () => calls.push("undo"),
      extra: key => key === "v" && Boolean(calls.push("voice"))
    });
    const press = (key, mods = {}) => {
      calls.length = 0;
      const ev = { prevented: false, key, ...mods, preventDefault() { ev.prevented = true; } };
      handler(ev);
      return [calls.join(), ev.prevented];
    };
    for (const [key, call] of Object.entries({
      ArrowLeft: "step-1", ArrowRight: "step1", ArrowUp: "nudge1", ArrowDown: "nudge-1", Backspace: "remove", Delete: "remove", v: "voice", V: "voice"
    })) {
      assert.deepEqual(press(key), [call, true], key);
      for (const mod of ["ctrlKey", "metaKey", "altKey"]) assert.deepEqual(press(key, { [mod]: true }), ["", false], `${mod} + ${key}`);
    }
    assert.deepEqual(press("z", { ctrlKey: true }), ["undo", true]);
    assert.deepEqual(press("Z", { metaKey: true }), ["undo", true]);
    for (const mods of [{}, { ctrlKey: true, shiftKey: true }, { ctrlKey: true, altKey: true }]) assert.deepEqual(press("z", mods), ["", false]);
    for (const key of ["Enter", " ", "Tab", "a"]) assert.deepEqual(press(key), ["", false], key);
  });

  t.test("Melodiediktat: erste von drei Noten per Pfeil ändern, ohne die folgenden zu löschen", ctx => {
    const { ex, last } = setup(ctx, "notation-melody-dictation", 3);
    ex.draftBars = [[note("quarter", 0), note("quarter", 1), note("quarter", 2)], [], [], [note("half", 4)]];
    ex.selectedEventIndex = 2;
    sb.moveMelodyDictationSelection(ex, -1);
    assert.match(last(), /2 von 3 · Takt 1$/);
    sb.moveMelodyDictationSelection(ex, -1);
    assert.equal(ex.selectedEventIndex, 0);
    sb.nudgeMelodyDictationPitch(ex, 1);
    assert.deepEqual([...ex.draftBars[0].map(ev => ev.staffStep)], [1, 1, 2]);
    sb.moveMelodyDictationSelection(ex, -1);
    assert.deepEqual([ex.activeBar, ex.selectedEventIndex], [3, 0]);
    sb.moveMelodyDictationSelection(ex, 1);
    sb.moveMelodyDictationSelection(ex, 1);
    assert.deepEqual([ex.activeBar, ex.selectedEventIndex], [0, 1]);
  });

  t.test("Zweistimmdiktat und Jazzphrasen: Pfeile wählen Note für Note, auch im festen Raster und bei Lücken", ctx => {
    for (const level of [3, 5]) {
      const { ex } = setup(ctx, "notation-two-voice", level);
      const voice = ex.editor.activeId;
      if (level === 5) ex.editor.drafts[voice][0] = [note("quarter", 0), note("quarter", 1)];
      sb.selectTwoVoiceEvent(ex, voice, 0, 0);
      const sel = () => [ex.editor.bar, sb.getTwoVoiceSelectedEvent(ex, voice).index];
      sb.moveTwoVoiceSelection(ex, 1);
      assert.deepEqual(sel(), [0, 1], `Stufe ${level}`);
      sb.moveTwoVoiceSelection(ex, -1);
      assert.deepEqual(sel(), [0, 0], `Stufe ${level}`);
      if (level === 5) {
        sb.moveTwoVoiceSelection(ex, -1);
        assert.equal(ex.editor.bar, ex.barCount - 1);
      }
      assert.equal(ex.editor.activeId, voice);
    }
    const { ex: gaps } = setup(ctx, "jazz-phrases", 2);
    sb.moveJazzPhraseSelection(gaps, 1);
    assert.equal(gaps.activeGap, 1);
    const { ex, last } = setup(ctx, "jazz-phrases", 3);
    ex.draftBars[0] = [note("quarter", 0), note("quarter", 1)];
    ex.activeBar = 0;
    ex.selectedEventIndex = 1;
    sb.moveJazzPhraseSelection(ex, -1);
    assert.equal(ex.selectedEventIndex, 0);
    assert.match(last(), /1 von 2 · Takt 1$/);
    sb.moveJazzPhraseSelection(ex, -1);
    assert.equal(ex.activeBar, ex.draftBars.length - 1);
  });

  t.test("Rhythmusdiktat: Einzelauswahl, Einfügen hinter der Auswahl, Löschen, Triole im Ganzen, Haltebogen und Rückgängig", ctx => {
    const { ex, last } = setup(ctx, "notation-rhythm-entry", 2);
    const r = base => ({ kind: "note", base, dotted: false, ticks: { half: 24, quarter: 12, eighth: 6 }[base], tiedToNext: false });
    const shape = () => ex.draftBars[0].map(ev => `${ev.kind[0]}${ev.ticks}${ev.tiedToNext ? "~" : ""}`).join(" ");
    ex.meterKey = "4/4";
    ex.barTicks = 48;
    ex.activeBar = 0;
    ex.draftBars[0] = [r("quarter"), r("half")];
    ex.selectedEventIndex = null;
    assert.equal(sb.getRhythmEntrySelectedIndex(ex), 1, "ohne Auswahl gilt das letzte Element");
    sb.moveRhythmEntrySelection(ex, -1);
    assert.equal(sb.getRhythmEntrySelectedIndex(ex), 0);
    assert.equal(last(), "Viertel, 1 von 2 · Takt 1");

    // Einfügen landet hinter der Auswahl, die neue Note ist markiert
    sb.insertRhythmEntryEvents(ex, [r("eighth")]);
    assert.equal(shape(), "n12 n6 n24");
    assert.equal(ex.selectedEventIndex, 1);
    sb.toggleRhythmEntryTie(ex);
    assert.equal(shape(), "n12 n6~ n24");
    sb.undoRhythmEntry(ex);
    assert.equal(shape(), "n12 n6 n24");
    assert.equal(ex.selectedEventIndex, 1, "Rückgängig stellt auch die Auswahl wieder her");

    // Löschen nimmt das markierte Element, danach ist das davor markiert
    sb.deleteLastRhythmEntryEvent(ex);
    assert.equal(shape(), "n12 n24");
    assert.equal(ex.selectedEventIndex, 0);
    sb.deleteLastRhythmEntryEvent(ex);
    assert.equal(shape(), "n24");
    assert.equal(ex.selectedEventIndex, -1);
    assert.match(last(), /Eingabe am Taktanfang$/);
    const svg = sb.buildRhythmLineSVG(ex);
    assert.match(svg, /class="rhythm-entry-caret"/);
    assert.deepEqual(checkMarkup(svg), []);
    sb.insertRhythmEntryEvents(ex, [r("quarter")]);
    assert.equal(shape(), "n12 n24", "Eingabe am Taktanfang");

    // Eine Triole ist eine Einheit: weder mittendrin einfügen noch einzeln löschen
    const triplet = () => ({ ...r("eighth"), tuplet: 3, ticks: 4 });
    ex.draftBars[0] = [triplet(), triplet(), triplet(), triplet(), triplet(), triplet()];
    ex.selectedEventIndex = 1;
    sb.insertRhythmEntryEvents(ex, [r("quarter")]);
    assert.equal(shape(), "n4 n4 n4 n12 n4 n4 n4");
    ex.selectedEventIndex = 5;
    sb.deleteLastRhythmEntryEvent(ex);
    assert.equal(shape(), "n4 n4 n4 n12");
    assert.equal(ex.selectedEventIndex, 3);
  });

  // ---------- Richtig und falsch ----------
  t.test("Melodiediktat mit Fehlern in Takt 2 und 4: Bühne, Ansage, Marken und Namen nennen beide", ctx => {
    const { ex, last } = setup(ctx, "notation-melody-dictation", 3);
    ex.draftBars = toDraft(ex.targetBars, ex.keySignatureId, ex.melodyClef, [1, 3]);
    sb.finishMelodyDictation(ex);
    assert.deepEqual([...ex.wrongBars], [1, 3]);
    assert.match(last(), /^Prüfe Takte 2, 4\. Takt 2 · /);
    sb.renderMelodyDictationView({ ex });
    assert.equal(sb.document.getElementById("stageMainText").textContent, "Prüfe Takte 2, 4");
    const svg = sb.buildMelodyDictationSVG(ex);
    assert.deepEqual(markClasses(svg), ["correct", "wrong", "correct", "wrong"]);
    assert.deepEqual(checkMarkup(svg), []);
    assert.deepEqual([0, 1, 2, 3].map(b => sb.getMelodyDictBarLabel(ex, b)), ["Takt 1, richtig", "Takt 2, falsch", "Takt 3, richtig", "Takt 4, falsch"]);

    // Die nächste Eingabe entwertet das Urteil: Ansage und Marken verschwinden
    ex.selectedEventIndex = ex.draftBars[1].findIndex(ev => ev.kind === "note");
    sb.nudgeMelodyDictationPitch(ex, 1);
    assert.deepEqual(markClasses(sb.buildMelodyDictationSVG(ex)), []);
    assert.doesNotMatch(sb.getMelodyDictBarLabel(ex, 1), /falsch|richtig/);
  });

  t.test("Rhythmus- und Zweistimmdiktat: Marken im Notensystem und Zustand im Namen", ctx => {
    const { ex: rhythm, last } = setup(ctx, "notation-rhythm-entry", 3);
    rhythm.draftBars = sb.cloneRhythmBars(rhythm.targetBars);
    for (const b of [1, 3]) rhythm.draftBars[b].forEach(ev => { ev.kind = ev.kind === "note" ? "rest" : "note"; ev.tiedToNext = false; });
    sb.finishRhythmEntry(rhythm);
    assert.equal(last(), "Prüfe Takte 2, 4");
    assert.deepEqual(markClasses(sb.buildRhythmLineSVG(rhythm)), ["correct", "wrong", "correct", "wrong"]);
    assert.deepEqual([0, 1].map(b => sb.getRhythmEntryBarLabel(rhythm, b)), ["Takt 1, richtig", "Takt 2, falsch"]);

    const { ex: voices } = setup(ctx, "notation-two-voice", 5);
    for (const id of voices.requiredVoices) {
      voices.editor.drafts[id] = toDraft(voices.score.voices[id].bars, voices.keySignatureId, voices.score.voices[id].clefId, id === "lower" ? [1] : []);
    }
    sb.finishTwoVoiceDictation(voices);
    assert.equal(sb.getTwoVoiceStatus(voices, "upper"), "correct");
    assert.equal(sb.getTwoVoiceStatus(voices, "lower"), "wrong");
    assert.deepEqual([0, 1].map(b => sb.getTwoVoiceBarLabel(voices, "lower", b)), ["Takt 1, richtig", "Takt 2, falsch"]);
    const svg = sb.buildTwoVoiceDictationSVG(voices);
    assert.deepEqual(markClasses(svg), ["correct", "wrong"]);
    assert.deepEqual(checkMarkup(svg), []);
  });

  t.test("Zweistimmdiktat: „Nächster Fehler“ erreicht bei drei Fehlern jede Stelle", ctx => {
    const { ex } = setup(ctx, "notation-two-voice", 5);
    for (const id of ex.requiredVoices) {
      ex.editor.drafts[id] = toDraft(ex.score.voices[id].bars, ex.keySignatureId, ex.score.voices[id].clefId, id === "lower" ? [0, 1] : [1]);
    }
    sb.finishTwoVoiceDictation(ex);
    assert.equal(ex.errorItems.length, 3);
    const seen = new Set();
    for (let i = 0; i < 3; i++) {
      seen.add(`${ex.editor.activeId}:${ex.editor.bar}`);
      const btnGrid = sb.document.createElement("div");
      const clicks = [];
      const create = sb.document.createElement;
      sb.document.createElement = tag => {
        const el = create(tag);
        el.addEventListener = (type, fn) => { if (type === "click") clicks.push([el, fn]); };
        return el;
      };
      sb.renderTwoVoiceDictationControls({ ex, btnGrid });
      sb.document.createElement = create;
      clicks.find(([el]) => el.dataset.tvErrorJump)[1]();
    }
    assert.equal(seen.size, 3);
  });

  t.test("Akkordfolgen-Diktat: Zustand je Feld, Position und Abschnitt; eine Eingabe entwertet nur ihr Feld", ctx => {
    const { ex } = setup(ctx, "cadence-dictation", 5);
    ex.degrees.forEach((deg, i) => { ex.draftSymbols[i] = deg; });
    for (const id of ex.requiredVoices) {
      ex.editor.drafts[id] = toDraft(ex.score.voices[id].bars, ex.keySignatureId, ex.score.voices[id].clefId, id === "lower" ? [0] : []);
    }
    const other = sb.getCadenceDictationPool(ex.level, ex.tonality).find(deg => deg !== ex.degrees[1]);
    ex.draftSymbols[1] = other;
    sb.finishCadenceDictation(ex);
    const status = pos => sb.getCadenceDictationPosStatus(ex, pos);
    assert.deepEqual([0, 1, 2].map(status), ["wrong", "wrong", "correct"]);
    assert.deepEqual([0, 1, 2].map(sec => sb.getCadenceDictationSectionStatus(ex, sec)), ["wrong", "correct", "correct"]);
    assert.match(sb.getCadenceDictationPosLabel(ex, 1), /^Akkord 2: .+, falsch$/);
    assert.match(sb.getCadenceDictationPosLabel(ex, 2), /^Akkord 3: .+, richtig$/);
    const errors = ex.errorItems.length;
    sb.setCadenceDictationSymbol(ex, 1, ex.degrees[1]);
    assert.equal(status(1), "", "geändertes Feld ist unbewertet");
    assert.equal(status(0), "wrong", "andere Fehler bleiben stehen");
    assert.equal(ex.errorItems.length, errors - 1);
    sb.undoCadenceDictationEdit(ex);
    assert.equal(status(1), "", "zurückgenommen ist nicht neu geprüft");
    sb.finishCadenceDictation(ex);
    assert.equal(status(1), "wrong");
  });

  t.test("Jazzphrasen: eine richtige Lücke im falschen Takt heißt nicht „falsch“; mehrere falsche Takte werden alle genannt", ctx => {
    const templates = getLex("JAZZ_PHRASE_TEMPLATES").filter(tpl => tpl.level === 2 && tpl.gaps.some((g, i) => tpl.gaps.some((h, j) => j > i && h.bar === g.bar)));
    assert.ok(templates.length > 0);
    const { st } = setup(ctx, "jazz-phrases", 2);
    const ex = sb.buildJazzPhraseExerciseFromSpec(templates[0], "C", { shuffleOptions: false });
    st.currentExercise = ex;
    const pair = ex.gapList.filter(slot => ex.gapList.filter(s => s.bar === slot.bar).length > 1).slice(0, 2);
    ex.draftBars = toDraft(ex.targetBars, ex.keySignatureId, "treble");
    ex.draftBars[pair[1].bar][pair[1].index].staffStep += 2;
    ex.wrongBars = [pair[0].bar];
    assert.equal(sb.getJazzPhraseGapStatus(ex, pair[0]), "correct");
    assert.equal(sb.getJazzPhraseGapStatus(ex, pair[1]), "wrong");

    const { ex: free, last } = setup(ctx, "jazz-phrases", 3);
    free.draftBars = toDraft(free.targetBars, free.keySignatureId, "treble", [0, 1]);
    sb.finishJazzPhrase(free);
    assert.match(last(), /^Prüfe Takte 1, 2\. Takt 1 · /);
    const svg = sb.buildJazzPhraseDictationSVG(free);
    assert.deepEqual(markClasses(svg), ["wrong", "wrong"]);
    assert.deepEqual(checkMarkup(svg), []);
  });
};
