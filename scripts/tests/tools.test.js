// Werkzeuge & Darstellung (Paket 2): Tonarten-Katalog (Nashville/Kapodaster/Transponieren), transponierende
// Instrumente inkl. Vorzeichen-Delta & Oktav-Hinweis, Timing-Funktionen über den ganzen BPM-Bereich, Bordun-Cue mit
// expliziter 0-ms-Verzögerung, Klaviatur-Namen deutsch vs. international, „Warum?“-Karten für jede falsche Antwort
// und Wohlgeformtheit aller SVG-Renderer (Notensystem, Rhythmus, Symbole, Mini-Klaviatur, Icons, QR).
// Grundwerte (Konzert↔Notiert-Rundlauf, Bordun-Frequenzen, Klaviatur-Voicings) prüfen die Bestandstests.
"use strict";

const { checkMarkup } = require("./lib/svg.js");

module.exports = (t) => {
  const { assert, sb, getLex } = t;

  const LETTER_PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const notePc = (name) => {
    const m = /^([A-G])([♯♭#b]*)$/.exec(String(name));
    assert.ok(m, `Tonname ${name}`);
    const acc = [...m[2]].reduce((s, c) => s + (c === "♯" || c === "#" ? 1 : -1), 0);
    return (LETTER_PC[m[1]] + acc + 12) % 12;
  };
  // "0" → [0], "3♯" → [3], "2♭" → [-2], "6♯/6♭" → [6, -6] (enharmonisch gleichwertig, Fis-/Ges-Dur)
  const sigOptions = (sig) => String(sig).split("/").map(part => {
    if (part === "0") return 0;
    const m = /^(\d)([♯♭])$/.exec(part);
    assert.ok(m, `Vorzeichen-Angabe ${sig}`);
    return Number(m[1]) * (m[2] === "♯" ? 1 : -1);
  });
  const sigFifths = (sig) => sigOptions(sig)[0]; // für Rechnungen mod 12 genügt eine Schreibweise
  const accidentalsOf = (scale) => scale.map(n => (n.includes("♯") ? 1 : n.includes("♭") ? -1 : 0));

  t.suite("tools");

  t.test("Bordun als erstes Werkzeug liest und speichert den Kammerton ohne Stimmgerät", { tier: "fast" }, () => {
    const app = t.loadAppSandbox({ lazyModules: ["freeplay", "drone"] });
    const state = t.vm.runInContext("state", app);
    assert.equal(app.isLazyModuleLoaded("tuner"), false);
    assert.equal(app.getDroneA4Hz(), 440);
    state.profile.tuner = { a4: 443, instrument: "guitar", displayMode: "strobe" };
    assert.equal(app.getDroneA4Hz(), 443);
    app.stepDroneA4Hz(1);
    const saved = app.loadUserProfile().tuner;
    assert.equal(saved.a4, 444);
    assert.equal(saved.instrument, "guitar");
    assert.equal(saved.displayMode, "strobe");
    assert.equal(app.getIntonationA4Hz(), 444);
    app.stepDroneA4Hz(-1);
    assert.equal(app.loadUserProfile().tuner.a4, 443);
  });

  t.test("Tonarten-Katalog (NNS_KEYS): 12 Tonarten, Dur & natürliches Moll korrekt buchstabiert, Vorzeichen passen", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const keys = getLex("NNS_KEYS");
    const problems = [];
    assert.deepStrictEqual([...keys.map(k => k.pc)].sort((a, b) => a - b), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], "jede Tonart genau einmal");
    const MAJOR = [0, 2, 4, 5, 7, 9, 11];
    const MINOR = [0, 2, 3, 5, 7, 8, 10];
    for (const k of keys) {
      if (k.rootMidi % 12 !== k.pc) problems.push(`${k.id}: rootMidi ${k.rootMidi} passt nicht zu pc ${k.pc}`);
      for (const [mode, scale, steps, sig] of [["Dur", k.majorScale, MAJOR, k.sig], ["Moll", k.minorScale, MINOR, k.minorSig]]) {
        const letters = scale.map(n => n[0]);
        if (new Set(letters).size !== 7) problems.push(`${k.id}-${mode}: Buchstaben doppelt (${scale.join(" ")})`);
        // Leitereigene Buchstaben in Reihenfolge (jede Stufe ein Buchstabe weiter)
        const order = "CDEFGAB";
        letters.forEach((l, i) => {
          if (i && order[(order.indexOf(letters[0]) + i) % 7] !== l) problems.push(`${k.id}-${mode}: Stufe ${i + 1} heißt ${scale[i]}`);
        });
        scale.forEach((n, i) => {
          if (notePc(n) !== (k.pc + steps[i]) % 12) problems.push(`${k.id}-${mode}: Stufe ${i + 1} ${n} klingt falsch`);
        });
        const acc = accidentalsOf(scale);
        if (acc.some(a => a > 0) && acc.some(a => a < 0)) problems.push(`${k.id}-${mode}: ♯ und ♭ gemischt (${scale.join(" ")})`);
        const count = acc.reduce((s, a) => s + a, 0);
        if (!sigOptions(sig).includes(count)) problems.push(`${k.id}-${mode}: Vorzeichen ${sig}, Leiter hat ${count}`);
      }
      // Paralleltonart: Moll hat 3 Vorzeichen mehr Richtung ♭ (Dur-Quintenzirkel minus 3), enharmonisch gleich
      if (((sigFifths(k.sig) - 3 - sigFifths(k.minorSig)) % 12 + 12) % 12 !== 0) problems.push(`${k.id}: Moll-Vorzeichen ${k.minorSig} passt nicht zu Dur ${k.sig}`);
    }
    assert.deepStrictEqual(problems, [], problems.join("\n"));
  });

  t.test("Transponierende Instrumente: Vorzeichen-Delta aus dem Quintenzirkel, Stimmungs-Kürzel, Oktav-Hinweis & notierte Tonarten", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    state.settings.language = "de";
    const insts = getLex("TRANSPOSE_INSTRUMENTS");
    const keys = getLex("NNS_KEYS");
    const problems = [];
    for (const inst of insts) {
      const off = inst.writtenOffsetPc;
      if (((off + inst.soundingSemitonesFromWritten) % 12 + 12) % 12 !== 0) problems.push(`${inst.id}: Versatz ${off} passt nicht zu klingend ${inst.soundingSemitonesFromWritten}`);
      if (inst.soundingSemitonesFromWritten >= 0 || inst.soundingSemitonesFromWritten < -24) problems.push(`${inst.id}: unplausible Transposition ${inst.soundingSemitonesFromWritten}`);
      // Stimmungs-Kürzel = Klang des notierten C
      if (notePc(inst.pitchBadge) !== sb.writtenToConcertPc(0, inst)) problems.push(`${inst.id}: Kürzel ${inst.pitchBadge}, notiertes C klingt pc ${sb.writtenToConcertPc(0, inst)}`);
      // Vorzeichen-Delta: n Halbtöne höher = (7·n mod 12) Quinten, im Bereich −5…+6
      let fifths = (off * 7) % 12;
      if (fifths > 6) fifths -= 12;
      const want = fifths >= 0 ? `+${fifths}♯` : `−${-fifths}♯ / +${-fifths}♭`;
      if (inst.keySigDelta !== want) problems.push(`${inst.id}: keySigDelta "${inst.keySigDelta}" statt "${want}"`);
      // Notierte Tonart: Vorzeichen-Differenz entspricht dem Delta (enharmonisch, also mod 12)
      for (const k of keys) {
        const written = sb.getNnsKeyByPc(sb.concertToWrittenPc(k.pc, inst));
        for (const [mode, sigKey] of [["Dur", "sig"], ["Moll", "minorSig"]]) {
          const d = ((sigFifths(written[sigKey]) - sigFifths(k[sigKey]) - fifths) % 12 + 12) % 12;
          if (d !== 0) problems.push(`${inst.id}: ${k.id}-${mode} (${k[sigKey]}) → ${written.id}-${mode} (${written[sigKey]}) passt nicht zu ${inst.keySigDelta}`);
        }
      }
      // Oktav-Hinweis: mehr als eine Oktave → „Oktave“ + Restintervall, sonst Klang des notierten C
      const hint = sb.getTransposeOctaveHint(inst);
      if (inst.soundingSemitonesFromWritten < -12) {
        const rest = -inst.soundingSemitonesFromWritten - 12;
        const restName = { 2: "gr. Sekunde", 9: "gr. Sexte" }[rest];
        if (!restName) problems.push(`${inst.id}: kein Oktav-Hinweis für ${inst.soundingSemitonesFromWritten} Halbtöne vorgesehen`);
        else if (!hint.includes("Oktave") || !hint.includes(restName)) problems.push(`${inst.id}: Oktav-Hinweis „${hint}“`);
      } else if (!hint.includes(sb.formatTransposePcLabel(sb.writtenToConcertPc(0, inst)))) {
        problems.push(`${inst.id}: Hinweis „${hint}“ nennt den Klang des notierten C nicht`);
      }
    }
    assert.deepStrictEqual(problems, [], problems.join("\n"));
  });

  t.test("Timing über den BPM-Bereich: endlich, positiv, mit steigendem Tempo nie langsamer; Bordun-Ton beginnt vor Flächenende", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    const problems = [];
    const finitePositive = (label, obj) => {
      for (const [k, v] of Object.entries(obj)) {
        if (typeof v === "number" && !(Number.isFinite(v) && v > 0)) problems.push(`${label}: ${k} = ${v}`);
      }
    };
    const bpms = [];
    for (let b = 30; b <= 240; b += 5) bpms.push(b);
    const junk = [0, -10, NaN, undefined, null, "abc", Infinity, 1e6];
    const timeSigs = ["4/4", "3/4", "6/8", "odd", undefined];
    const series = (label, fn, keysToCheck) => {
      let prev = null;
      for (const bpm of bpms) {
        const r = fn(bpm);
        finitePositive(`${label} @${bpm}`, r);
        if (prev) for (const key of keysToCheck) if (r[key] > prev[key] + 1e-9) problems.push(`${label}: ${key} wird bei ${bpm} BPM länger (${prev[key]} → ${r[key]})`);
        prev = r;
      }
      for (const bad of junk) finitePositive(`${label} @${String(bad)}`, fn(bad));
    };
    series("Melodisches Intervall", (b) => sb.getMelodicIntervalTiming(b), ["stepMs", "cycleMs"]);
    series("Bordun-Intervall", (b) => sb.getDroneIntervalTiming(b), ["delayMs", "padDurSec", "cycleMs"]);
    for (const ts of timeSigs) series(`Kadenz ${ts}`, (b) => sb.getCadenceStepTiming(b, ts), ["stepMs", "finalHoldMs"]);
    for (const n of [1, 3, 4, 5]) {
      series(`Arpeggio (${n})`, (b) => sb.getChordArpeggioTiming(n, b), ["stepMs", "nextExerciseDelayMs"]);
      series(`Arpeggio-Vorspiel (${n})`, (b) => sb.getChordArpeggioPromptTiming(n, b), ["stepMs", "cycleMs"]);
    }
    for (const bpm of bpms) {
      const d = sb.getDroneIntervalTiming(bpm);
      if (d.delayMs >= d.padDurSec * 1000) problems.push(`Bordun @${bpm}: Klavier (${d.delayMs} ms) erst nach Flächenende (${d.padDurSec} s)`);
      if (d.cycleMs < d.padDurSec * 1000) problems.push(`Bordun @${bpm}: Zyklus kürzer als Fläche`);
      const c = sb.getCadenceStepTiming(bpm, "4/4");
      if (c.stepDurSec * 1000 < c.stepMs * 0.95) problems.push(`Kadenz @${bpm}: Akkord (${c.stepDurSec} s) kürzer als Schritt (${c.stepMs} ms) – Lücke`);
      for (const meter of Object.keys(getLex("RHYTHM_METERS"))) {
        const r = sb.getRhythmMeterTiming(meter, bpm);
        if (!(r.stepMs > 0 && Number.isFinite(r.barMs) && Math.abs(r.barMs - r.def.beats * r.stepMs) < 1e-6)) problems.push(`Taktart ${meter} @${bpm}: ${JSON.stringify(r)}`);
      }
    }
    state.activeBpm = 90;
    assert.deepStrictEqual(problems, [], problems.slice(0, 20).join("\n"));
  });

  t.test("Bordun-Cue: explizite Verzögerung 0 ms gilt (kein Rückfall auf 1100), Standard 1100, negative → 0; Stopp verhindert den Zielton", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    const engine = getLex("audioEngine");
    engine.isInitialized = true;
    const played = [];
    engine.playInstrumentSample = (inst, notes) => { played.push(`${inst}:${[...notes].join(",")}`); };
    const run = (options, label) => {
      played.length = 0;
      const targetStarts = [];
      engine.playDroneIntervalCue(["C3", "C4"], ["E4"], { ...options, onTargetStart: () => targetStarts.push(1) });
      assert.deepStrictEqual(played, ["strings:C3,C4"], `${label}: Fläche sofort`);
      return { delays: [...timers.pendingDelays()], targetStarts };
    };
    let r = run({ delayMs: 0 }, "0 ms");
    assert.deepStrictEqual(r.delays, [0], "delayMs: 0 muss 0 bleiben (?? statt ||)");
    timers.advance(0);
    assert.deepStrictEqual(played, ["strings:C3,C4", "piano:E4"]);
    assert.strictEqual(r.targetStarts.length, 1);
    r = run({}, "Standard");
    assert.deepStrictEqual(r.delays, [1100]);
    timers.runAll();
    r = run({ delayMs: null }, "null");
    assert.deepStrictEqual(r.delays, [1100], "null fällt auf den Standard zurück");
    timers.runAll();
    r = run({ delayMs: -250 }, "negativ");
    assert.deepStrictEqual(r.delays, [0]);
    timers.runAll();
    r = run({ delayMs: 650.4 }, "gebrochen");
    assert.deepStrictEqual(r.delays, [650]);
    engine.stopPlayback();
    timers.runAll();
    assert.deepStrictEqual(played, ["strings:C3,C4"], "nach stopPlayback kein Zielton mehr");
    assert.strictEqual(r.targetStarts.length, 0);
    // Ohne Fläche passiert nichts, ohne Zielton nur die Fläche
    played.length = 0;
    engine.playDroneIntervalCue([], ["E4"], { delayMs: 0 });
    engine.playDroneIntervalCue(["C3"], [], { delayMs: 0 });
    timers.runAll();
    assert.deepStrictEqual(played, ["strings:C3"]);
  });

  t.test("Klaviatur & Werkzeug-Notennamen: deutsch (H, B, Cis, Es) vs. international (B, B♭, C♯, E♭) folgen der Einstellung", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    const problems = [];
    const label = pc => sb.formatFreeplayNote(pc);
    state.settings.language = "de";
    state.profile.notation = "de";
    const de = { b: label(11), bb: label(10), cs: label(1), eb: label(3) };
    state.profile.notation = "intl";
    const intl = { b: label(11), bb: label(10), cs: label(1), eb: label(3) };
    if (de.b !== "H") problems.push(`deutsch: pc 11 = ${de.b}`);
    if (de.bb !== "B") problems.push(`deutsch: pc 10 (♭) = ${de.bb}`);
    if (intl.b !== "B") problems.push(`international: pc 11 = ${intl.b}`);
    if (!/^B[♭b]$/.test(intl.bb)) problems.push(`international: pc 10 (♭) = ${intl.bb}`);
    if (!/^C[♯#]$/.test(intl.cs)) problems.push(`international: pc 1 (♯) = ${intl.cs}`);
    // Akkord-Rückwärtssuche benennt in beiden Schreibweisen denselben Akkord (G-Dur: G H D bzw. G B D)
    for (const notation of ["de", "intl"]) {
      state.profile.notation = notation;
      const found = sb.identifyPianoChordsFromMidis([55, 59, 62]);
      const list = Array.isArray(found) ? found : (found && found.matches) || [];
      if (!list.length) problems.push(`${notation}: G-Dur nicht erkannt`);
      const voicing = sb.computePianoChordVoicing(11, "maj", 0); // H-Dur / B major
      const name = String(voicing.slashSymbol || voicing.symbol || "");
      if (notation === "de" && !name.startsWith("H")) problems.push(`deutsch: H-Dur heißt ${name}`);
      if (notation === "intl" && !name.startsWith("B")) problems.push(`international: B major heißt ${name}`);
    }
    // Mit H und B heißen alle Tasten auf Klaviatur, im Nashville-Werkzeug, am Quintenzirkel und beim MIDI-Keyboard gleich
    const wheel = getLex("CIRCLE_OF_FIFTHS_WHEEL");
    for (const language of ["de", "da", "no", "pl", "cs", "fi", "hu"]) {
      state.settings.language = language;
      state.profile.notation = "de";
      for (const [pc, name] of [[1, "C♯"], [3, "E♭"], [6, "F♯"], [8, "A♭"], [10, "B♭"], [11, "B"]]) {
        const midi = sb.formatMidiNoteDisplay(60 + pc).slice(0, -1);
        if (sb.formatNnsPitch(name) !== label(pc) || midi !== label(pc)) {
          problems.push(`${language}: Nashville ${sb.formatNnsPitch(name)}, MIDI ${midi}, Klaviatur ${label(pc)}`);
        }
      }
      for (const entry of wheel) for (const ring of ["major", "minor"]) {
        const mixed = sb.getCircleScaleAndChords(entry, ring).chords.map(c => c.symbol).filter(s => /^[A-GH][#♯b♭]/.test(s));
        if (mixed.length) problems.push(`${language}: Quintenzirkel nennt ${mixed.join(", ")}`);
      }
    }
    assert.deepStrictEqual(problems, [], problems.join("\n"));
  });

  t.test("Klaviatur: Dur und Moll unterscheiden sich in jeder Umkehrung nur in der Terz, auch nach vielen Wechseln", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    for (let root = 0; root < 12; root++) for (let inv = 0; inv < 3; inv++) {
      const [maj, min] = ["maj", "min"].map(id => sb.computePianoChordVoicing(root, id, inv));
      const diffs = maj.midis.map((m, i) => m - min.midis[i]).filter(Boolean);
      assert.deepEqual([...diffs], [1], `Grundton ${root}, Umkehrung ${inv}: ${maj.midis} / ${min.midis}`);
    }
    const pg = sb.getPianoGuideState();
    Object.assign(pg, { tab: "chords", rootPc: 8, qualityId: "maj", inversion: 1, compare: null });
    assert.equal(sb.getPianoGuideComparison(pg), null, "ohne Wechsel kein Vergleich");
    const start = [...sb.computePianoChordVoicing(8, "maj", 1).midis];
    sb.setPianoGuideQuality(pg, "min");
    for (let i = 0; i < 10; i++) {
      pg.qualityId = pg.compare[i % 2 ? "now" : "before"];
      const cmp = sb.getPianoGuideComparison(pg);
      assert.equal(cmp.side, i % 2 ? "now" : "before");
      assert.deepEqual([...cmp.before.midis], start);
      assert.equal(cmp.from.midi - cmp.to.midi, 1);
      assert.equal(cmp.changed, i % 2 ? cmp.to : cmp.from);
    }
    assert.equal(pg.inversion, 1, "die Umkehrung bleibt");
  });

  t.test("Klaviatur: „Vorher“ und „Jetzt“ folgen dem letzten Wechsel, jeder andere Akkordtyp beendet den Vergleich", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    const { el } = ctx.dom();
    state.settings.language = "de";
    state.profile.notation = "de";
    const pg = sb.getPianoGuideState();
    Object.assign(pg, { tab: "chords", rootPc: 0, rootLetter: null, qualityId: "maj", inversion: 0, compare: null });
    const show = () => {
      sb.renderPianoGuideComparison(sb.getPianoGuideComparison(pg));
      return el("pgCompareText").textContent;
    };
    assert.equal(show(), "");
    assert.ok(el("pgCompareBtns").classList.contains("hidden"));
    sb.setPianoGuideQuality(pg, "min");
    assert.equal(show(), "E wird zu Es. C und G bleiben liegen.");
    assert.ok(!el("pgCompareBtns").classList.contains("hidden"));
    assert.deepEqual([el("pgCompareBeforeChord").textContent, el("pgCompareNowChord").textContent], ["C", "Cm"]);
    pg.qualityId = pg.compare.before;
    assert.equal(show(), "E wird zu Es. C und G bleiben liegen.", "der Satz bleibt beim Umschalten stehen");
    state.settings.language = "ar";
    state.profile.notation = "intl";
    assert.ok(show().includes("\u2066E♭\u2069"), "Arabisch: Vorzeichen bleibt hinter dem Tonnamen");
    state.settings.language = "de";
    state.profile.notation = "de";
    sb.setPianoGuideQuality(pg, "maj");
    assert.deepEqual({ ...pg.compare }, { before: "maj", now: "min" }, "derselbe Akkord noch einmal");
    pg.qualityId = "min";
    sb.setPianoGuideQuality(pg, "maj");
    assert.equal(show(), "Es wird zu E. C und G bleiben liegen.");
    pg.tab = "scales";
    assert.equal(show(), "", "nur im Akkord-Reiter");
    pg.tab = "chords";
    pg.inversion = 2;
    sb.setPianoGuideQuality(pg, "7");
    assert.equal(pg.compare, null);
    assert.equal(pg.inversion, 0);
    sb.setPianoGuideQuality(pg, "min");
    assert.equal(pg.compare, null, "von C7 nach Cm ändert sich mehr als ein Ton");
  });

  t.test("„Warum?“-Karten: für jede mögliche falsche Antwort aller Übungen mit „Warum?“ vollständig (de & en), Hörbeispiele spielen", { tier: "standard" }, (ctx) => {
    const state = ctx.resetAppState();
    ctx.useFakeTimers();
    ctx.dom();
    sb.renderUI = () => {};
    const registry = getLex("EXERCISE_MODE_REGISTRY");
    const engine = getLex("audioEngine");
    const played = [];
    for (const name of ["playStep", "playRhythmSequence", "playProductionTone", "playProductionNoiseEQ", "playSoundstageMix", "playStudioMix"]) {
      engine[name] = (...args) => { played.push([name, ...args]); };
    }
    engine.registerTimer = (fn) => { fn(); };
    // Übungen ohne Hörpaar-Karte melden gesuchte und gewählte Antwort selbst
    const getPairs = (ex) => {
      if (ex.type === "solfege") return sb.getSolfegeScaleSteps(ex.tonality, ex.scale).map(s => ({ targetKey: ex.targetItem.key, chosenKey: s.key }));
      if (ex.type === "rhythm-dictation") return ex.rhythmSlots.flatMap((slot, index) => ex.choices.map(c => ({ targetKey: slot.cellKey, chosenKey: c.key ?? c, index })));
      if (ex.type === "prod-soundstage") {
        if (ex.level === 3) return [-100, -45, -12, 0, 12, 45, 100].map(pct => ({ targetKey: String(ex.targetItem.pct), chosenKey: String(pct) }));
        const zones = sb.getSoundstageZonesForLevel(ex.level);
        const tracks = ex.level === 4 ? ex.targetTracks : [{ zoneKey: ex.targetItem.key }];
        return tracks.flatMap(t => zones.map(z => ({ targetKey: t.zoneKey, chosenKey: z.key, trackId: t.id })));
      }
      if (ex.type === "prod-balance" && ex.level >= 3) {
        return ["-6", "-3", "0", "+3", "+6"].map(k => ({ targetKey: "0", chosenKey: k, trackId: ex.targetInstrumentId }));
      }
      if (ex.type === "prod-reverb" && ex.level === 4) {
        return ex.targetTracks.flatMap(t => ["close", "mid", "far"].map(k => ({ targetKey: t.reverbKey, chosenKey: k, trackId: t.id })));
      }
      return null;
    };
    const problems = [];
    let cards = 0;
    const kinds = new Set();
    const rounds = ctx.iterations({ fast: 1, standard: 3, deep: 12 });
    for (const lang of ["de", "en"]) {
      state.settings.language = lang;
      for (const [mode, spec] of Object.entries(registry)) {
        if (spec.kind !== "mix") continue;
        for (const level of spec.levels) {
          state.settings.mode = mode;
          const key = getLex("getExerciseModeLevelSettingKey")(mode);
          if (key) state.settings[key] = level;
          for (let r = 0; r < rounds; r++) {
            try { sb.generateExercise(); } catch (err) { problems.push(`${mode} L${level}: ${err.message}`); continue; }
            const ex = state.currentExercise;
            const kind = sb.getWhySoundKind(ex);
            const pairs = kind && getPairs(ex);
            if (!kind || !ex.targetItem || (!pairs && !Array.isArray(ex.choices))) continue;
            for (const choice of pairs || ex.choices) {
              if (pairs) ex.whySoundPick = choice;
              else state.wrongAnswerData = { chosen: { key: choice && (choice.key ?? choice) } };
              const pick = sb.getWhySoundPick(ex);
              if (!pick) continue;
              kinds.add(pick.kind);
              for (const [role, key] of [["gesucht", pick.targetKey], ["gewählt", pick.chosenKey]]) {
                const lbl = `${lang} ${mode} L${level} ${role} ${key}`;
                const card = sb.buildWhySoundCard(pick.kind, key, ex);
                if (!card) { problems.push(`${lbl}: keine Karte`); continue; }
                if (!String(card.title || "").trim()) problems.push(`${lbl}: ohne Titel`);
                const html = `<div>${card.title}${card.body}${card.play || ""}</div>`;
                const markup = checkMarkup(html, lbl);
                if (markup.length) problems.push(...markup);
                if (pick.kind === "interval" && !Number.isFinite(card.semitones)) problems.push(`${lbl}: Halbtöne ${card.semitones}`);
                if (!card.hasExample) continue;
                if (!/why-sound-count|why-sound-char">[^<]{20}/.test(card.body.replace(/<\/?strong>/g, ""))) problems.push(`${lbl}: ohne Erklärung`);
                played.length = 0;
                sb.playWhySoundExample(pick.kind, ex, key);
                if (!played.length || /NaN|undefined/.test(JSON.stringify(played, (_, v) => Number.isNaN(v) ? "NaN" : v))) problems.push(`${lbl}: Hörbeispiel ${JSON.stringify(played).slice(0, 120)}`);
              }
              if (pick.kind !== "interval" && !["chord", "mode", "cadence", "cadence-ending"].includes(pick.kind)) {
                const diff = sb.getWhySoundDiffText(pick.kind, ex, pick.targetKey, pick.chosenKey);
                if (!diff || /NaN|undefined|\{/.test(diff)) problems.push(`${lang} ${mode} L${level} ${pick.targetKey}/${pick.chosenKey}: Unterschied „${diff}“`);
              }
              cards++;
            }
          }
        }
      }
    }
    assert.deepStrictEqual([...kinds].sort(), [
      "cadence", "cadence-ending", "cell", "chord", "frequency", "groove", "interval", "inversion", "meter", "mode", "pan", "solfege", "studio-balance", "studio-comp", "studio-eq", "studio-reverb"
    ], "alle „Warum?“-Arten erreicht");
    assert.ok(cards >= 300, `nur ${cards} Kartenpaare geprüft`);
    assert.deepStrictEqual([...new Set(problems)].slice(0, 25), [], [...new Set(problems)].slice(0, 25).join("\n"));
  });

  t.test("„Warum?“-Hörbeispiele: Klang, Lage und Phrasierung wie in der Übung, neue Aufgabe ohne alten Fehler", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    ctx.useFakeTimers();
    ctx.dom();
    sb.renderUI = () => {};
    const engine = getLex("audioEngine");
    const steps = [];
    engine.playStep = (notes, dur, bass, mode, opts) => { steps.push({ notes: [...notes], dur, mode, opts }); };
    engine.registerTimer = (fn) => { fn(); };

    // Umkehrung: exakt die Noten der Aufgabe, ohne eigene Lautstärke (sonst entfällt die Phrasierung)
    state.settings.mode = "chord-inversions";
    sb.generateExercise();
    let ex = state.currentExercise;
    sb.playWhySoundExample("inversion", ex, ex.targetItem.key);
    assert.equal(JSON.stringify(steps[0].notes), JSON.stringify([...ex.targetItem.notes]));
    assert.ok(sb.planStepPhrasing(steps[0].mode, steps[0].dur, steps[0].opts || {}), "Akkord ist phrasiert");

    // Solfège: Tonika, danach die Stufe in der gehörten Lage
    state.settings.mode = "solfege";
    sb.generateExercise();
    ex = state.currentExercise;
    steps.length = 0;
    sb.playWhySoundExample("solfege", ex, ex.targetItem.key);
    assert.ok(steps[0].notes.length >= 3 && sb.planStepPhrasing(steps[0].mode, steps[0].dur, steps[0].opts || {}), "Tonika ist phrasiert");
    assert.equal(steps[1].notes[0], ex.targetItem.noteName);
    assert.equal(sb.noteToMidi ? sb.noteToMidi(steps[1].notes[0]) : ex.targetItem.playedMidi, ex.targetItem.playedMidi);

    const other = sb.getSolfegeScaleSteps(ex.tonality, ex.scale).find(s => s.key !== ex.targetItem.key && s.syllable !== ex.targetItem.syllable);
    sb.noteWhySoundPick(ex, { targetKey: ex.targetItem.key, chosenKey: other.key });
    assert.equal(sb.canShowWhySound(ex), true);
    sb.clearTransientExerciseWrongMarks();
    assert.equal(sb.canShowWhySound(ex), false, "Nochmal hören räumt den Fehler weg");
    sb.noteWhySoundPick(ex, { targetKey: ex.targetItem.key, chosenKey: other.key });
    sb.generateExercise();
    assert.equal(sb.canShowWhySound(state.currentExercise), false);
  });

  t.test("SVG-Renderer wohlgeformt (keine NaN/undefined, Tags geschlossen): Notensystem & Doppelsystem aller Notenlese-Stufen, Rhythmus, Symbole, Flussdiagramme, Mini-Klaviatur/-Griffbrett, Rhythmus-Rad, Icons, QR",
    { tier: "standard" }, (ctx) => {
      const state = ctx.resetAppState();
      ctx.useFakeTimers();
      ctx.dom();
      sb.renderUI = () => {};
      const problems = [];
      const check = (label, markup) => { problems.push(...checkMarkup(markup, label)); };
      const registry = getLex("EXERCISE_MODE_REGISTRY");
      const rounds = ctx.iterations({ fast: 2, standard: 6, deep: 30 });
      let staffs = 0;
      for (const [mode, spec] of Object.entries(registry)) {
        if (!mode.startsWith("notation-") || mode === "notation-symbols") continue;
        for (const level of spec.levels) {
          state.settings.mode = mode;
          const key = getLex("getExerciseModeLevelSettingKey")(mode);
          if (key) state.settings[key] = level;
          for (let r = 0; r < rounds; r++) {
            sb.generateExercise();
            const ex = state.currentExercise;
            const target = ex.notationQueue && ex.notationQueue[0];
            const clefId = (target && target.clefId) || ex.baseClefId || "treble";
            const keySignatureId = sb.normalizeNotationKeySigId(ex.keySignatureId || (target && target.keySignatureId) || "none");
            const svg = sb.isNotationTheoryMode(mode) ? sb.buildNotationTheorySVG(ex) : ex.isGrandStaff
              ? sb.buildNotationGrandStaffSVG(ex.notationQueue, { keySignatureId, highlightFirst: true })
              : sb.buildNotationStaffSVG(ex.notationQueue, { clefId, keySignatureId, level: ex.level || 1, highlightFirst: true, showChangeClefs: Boolean(ex.isMixedClef), isChordStaff: Boolean(ex.isChordReading) });
            check(`${mode} L${level}`, svg);
            staffs++;
          }
        }
      }
      assert.ok(staffs >= 20, `nur ${staffs} Notensysteme`);
      // Leeres System (Kategorie-Vorschau), Wissens-System mit allen Schlüsseln & Vorzeichen
      for (const clefId of Object.keys(getLex("NOTATION_CLEFS"))) {
        check(`leeres System ${clefId}`, sb.buildNotationStaffSVG([], { clefId, keySignatureId: "none" }));
        for (const keySignatureId of Object.keys(getLex("NOTATION_KEY_SIGNATURES"))) {
          check(`Wissen ${clefId}/${keySignatureId}`, sb.buildNotationKnowledgeStaffSVG(clefId, [0, 2, 4, { step: 6, accidental: 1 }, { step: 8, accidental: -1 }], { keySignatureId }));
        }
      }
      for (const cell of Object.keys(getLex("RHYTHM_DICTATION_CELLS"))) check(`Rhythmus-Zelle ${cell}`, sb.getRhythmCellSVG(cell, 40, 22));
      for (const value of getLex("MELODY_RHYTHM_ORDER")) check(`Notenwert ${value}`, sb.getMelodyNoteValueSVG(value));
      check("Pause", sb.getMelodyRestSVG());
      for (const term of getLex("NOTATION_TERMS_CATALOG")) {
        if (!term.svgKey) continue;
        check(`Symbol ${term.svgKey}`, sb.buildNotationSymbolSVG(term.svgKey));
        check(`Symbol kompakt ${term.svgKey}`, sb.buildNotationSymbolSVG(term.svgKey, { compact: true }));
      }
      for (const sc of getLex("NOTATION_FLOW_SCENARIOS")) check(`Flussdiagramm ${sc.id}`, sb.buildNotationFlowDiagramSVG(sc.id));
      for (const fig of getLex("RHYTHM_WHEEL_FIGURES")) check(`Rhythmus-Rad ${fig.id}`, `<svg viewBox="0 0 68 40">${sb.buildRhythmWheelNotationSvg(fig.id)}</svg>`);
      for (const id of Object.keys(getLex("LAUSCHER_ICON_PATHS"))) check(`Icon ${id}`, sb.getLauscherIconSVG(id, { size: 24 }));
      // Mini-Klaviatur & -Griffbrett: alle Intervalle auf/ab über den Tonumfang, alle Varianten
      for (let i = 0; i < ctx.iterations({ fast: 30, standard: 200, deep: 1500 }); i++) {
        const rootMidi = ctx.rng.int(40, 76);
        const semis = ctx.rng.int(0, 24);
        const directionSign = ctx.rng() < 0.5 ? 1 : -1;
        const params = {
          rootMidi, endMidi: rootMidi + directionSign * semis, directionSign,
          rootLabel: ctx.rng.pick(["C", "Fis", "E♭"]), endLabel: ctx.rng.pick(["Ces", "Heses", "A♯"]),
          variant: ctx.rng.pick(["reveal", "anchor", "compare"]), badgeText: "M3 · 4",
          showArrow: ctx.rng() < 0.7, isAnchorOnly: ctx.rng() < 0.15, isCompareMystery: ctx.rng() < 0.15
        };
        check(`Mini-Klaviatur ${JSON.stringify(params)}`, sb.buildIntervalMiniKeyboardSVG(params));
        check(`Mini-Griffbrett ${JSON.stringify(params)}`, sb.buildIntervalMiniFretboardSVG(params));
        const offsets = [0, ctx.rng.int(3, 4), 7, ...(ctx.rng() < 0.5 ? [ctx.rng.int(10, 11)] : [])];
        check(`Akkord-Klaviatur ${rootMidi} ${offsets}`, sb.buildChordMiniKeyboardSVG({ rootMidi, offsets, noteNames: offsets.map(o => sb.midiToGermanNote(rootMidi + o)), variant: ctx.rng.pick(["reveal", "compare"]), badgeText: "maj7", isCompareMystery: ctx.rng() < 0.2 }));
      }
      for (const text of ["#hw=abc", "x".repeat(100), "äöü€ Lauscher", "#hw=" + "A".repeat(200)]) check(`QR ${text.length}`, sb.renderQrCodeSvg(text));
      const unique = [...new Set(problems)];
      assert.deepStrictEqual(unique.slice(0, 25), [], `${unique.length} Befunde:\n${unique.slice(0, 25).join("\n")}`);
    });

  t.test("SVG-Prüfer (Selbsttest): erkennt NaN, undefined, offene/vertauschte Tags, kaputte viewBox; lässt gültiges Markup durch", { tier: "fast", isolate: false }, () => {
    const ok = [
      '<svg viewBox="0 0 10 10" width="10"><g transform="translate(1,2)"><path d="M0 0L5 5Z"/></g><text x="1" y="2">C♯ &lt; D</text></svg>',
      '<div class="x"><br><span data-a="1">Hallo</span></div>'
    ];
    for (const m of ok) assert.deepStrictEqual(checkMarkup(m, "ok"), [], m);
    const bad = {
      nan: '<svg viewBox="0 0 10 10"><circle cx="NaN" cy="1" r="2"/></svg>',
      undef: '<svg viewBox="0 0 10 10"><rect x="undefined" y="0" width="1" height="1"/></svg>',
      open: '<svg viewBox="0 0 10 10"><g><path d="M0 0"/></svg>',
      swapped: '<svg viewBox="0 0 10 10"><g><text></g></text></svg>',
      viewBox: '<svg viewBox="0 0 NaN 10"></svg>',
      text: '<svg viewBox="0 0 10 10"><text>undefined</text></svg>',
      unquoted: '<svg viewBox="0 0 10 10"><rect x=1 y="0" width="1" height="1"/></svg>',
      infinity: '<svg viewBox="0 0 10 10"><path d="M0 Infinity"/></svg>'
    };
    for (const [name, m] of Object.entries(bad)) assert.ok(checkMarkup(m, name).length > 0, `${name} nicht erkannt`);
  });

  t.test("registerExerciseMode: entkoppelte Hooks für Modi, Validierung & Dispatch-Auflösung", { tier: "fast" }, () => {
    for (const mode of ["intonation", "prod-soundstage", "modulation", "phrase-errors", "phrase-features", "voice-listening"]) {
      const h = sb.getExerciseModeHandlers(mode);
      assert.ok(h, `${mode}: Handler fehlen`);
      assert.equal(typeof h.generate, "function", `${mode}: generate fehlt`);
      assert.equal(typeof h.play, "function", `${mode}: play fehlt`);
      assert.ok(h.tutorialGroup, `${mode}: tutorialGroup fehlt`);
      assert.equal(typeof h.refreshLabels, "function", `${mode}: refreshLabels fehlt`);
    }
    assert.throws(() => sb.registerExerciseMode("nonexistent-mode", { generate: () => {} }), /EXERCISE_MODE_REGISTRY/);
    assert.throws(() => sb.registerExerciseMode("intonation", { bogusHook: () => {} }), /unbekannter Hook/);
    assert.equal(sb.getTutorialGroupId({ type: "prod-soundstage" }), "soundstage");
    assert.equal(sb.getTutorialGroupId({ type: "intonation" }), "intonation");
    assert.equal(sb.getTutorialGroupId({ type: "modulation" }), "modulation");
    assert.equal(sb.getTutorialGroupId({ type: "phrase-errors" }), "phrase-errors");
    assert.equal(sb.getFocusScopeConfig("intonation")?.mode, "intonation");
    assert.equal(sb.getFocusScopeConfig("modulation")?.mode, "modulation");
    assert.equal(sb.getFocusScopeConfig("phrase-features")?.mode, "phrase-features");
    assert.ok(sb.getDiagBassButtonLabel({ type: "intonation" }).length > 0);
    assert.ok(sb.getDiagBassButtonLabel({ type: "prod-soundstage" }).length > 0);
    const prevIntonation = { ...sb.getExerciseModeHandlers("intonation") };
    const fakeRecipe = { groupId: "test-custom-group", title: "Test" };
    try {
      sb.registerExerciseMode("intonation", { tutorialGroup: "test-custom-group", tutorialRecipe: fakeRecipe });
      assert.strictEqual(sb.getTutorialRecipe("test-custom-group"), fakeRecipe);
    } finally {
      sb.registerExerciseMode("intonation", {
        tutorialGroup: prevIntonation.tutorialGroup,
        tutorialRecipe: prevIntonation.tutorialRecipe
      });
    }
  });
};
