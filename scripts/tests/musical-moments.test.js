// Klingende Antwort (js/musical-moments.js): Der Tonsatz wird über alle Intervalle, Grundtöne, Richtungen, Tonarten, Spielweisen
// und Serienstände geprüft (Aufgabentöne zuerst, am Ende ein vollständiger Heimat-Akkord ohne fremde Töne, spielbarer Umfang),
// dazu die Abwechslung: Spielweisen pausieren, das zweite Zuhause kommt erst bei vertrauten Intervallen. Der Schluss bleibt ruhig:
// Nach dem Schlussakkord wird es nie schneller, eine Serie füllt den Klang statt ihn zu beschleunigen, und alles klingt gemeinsam
// sanft aus. Und der Ablauf nach einer richtigen Antwort: Stille vor der nächsten Aufgabe, höchstens 1,1 s länger als ohne Klang,
// Tipp geht sofort weiter, Verlassen der Übung lässt nichts nachlaufen, und Prüfung, ausgeschalteter oder stummer Ton bleiben wie
// bisher. In „Nur hören“ ist die klingende Antwort die Lösung für alle, die nicht aufs Display schauen.
"use strict";

const { installAudioSpy } = require("./lib/audio-spy.js");

const SILENT_ADVANCE_MS = 1050;      // Wartezeit ohne klingende Antwort (handleDefaultAnswer)
const HELP_ADVANCE_MS = 1850;        // mit Abstandshilfe
const MAX_EXTRA_MS = 1100;
const FADE_MS = 600;                 // so lange ist der gemeinsame Ausklang hörbar (gemessen bis -40 dB)
const MIN_SILENCE_MS = 400;          // danach Ruhe, damit der Nachklang die nächste Aufgabe nicht färbt
const ROOM_EXTRA_MS = 400;           // mit viel Hall dauert das Ausklingen länger

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  const LEX = { lex: ["successEchoSession", "recentEchoStyles", "echoPlays"] };
  const pcOf = midi => ((midi % 12) + 12) % 12;

  t.suite("musical-moments");

  const MODES = {
    "interval-melodic": { roots: [53, 64], sign: 1 },
    "interval-melodic-down": { roots: [66, 77], sign: -1 },
    "interval-harmonic": { roots: [55, 72], sign: 1 },
    "interval-drone": { roots: [53, 64], sign: 1 }
  };

  const homesOf = key => getLex("INTERVAL_ECHO_HOMES")[key];
  const styleOf = id => getLex("ECHO_STYLES").find(style => style.id === id);
  const semitonesOf = key => getLex("HARMONIC_DATA").intervals[key].semitones;
  const buildEcho = (ex, options) => sb.getExerciseModeHandler("interval-melodic", "successEcho")(ex, options);
  /** Feste Wahl statt Zufall: Zuhause 0 = vertraut, 1 = das zweite */
  const fixedPick = (styleId, home = 0) => key => ({ style: styleOf(styleId), context: homesOf(key)[home] });
  const LETTERS = "CDEFGAH"; // Stammtöne: Index = Buchstabe
  const exampleOf = (key, root, sign = 1) => {
    const refLetter = sb.pickIntervalRootLetter(root, [key], sign);
    return {
      type: "interval-melodic", effectiveRootMidi: root, targetMidi: root + sign * semitonesOf(key),
      refLetter, targetLetter: sb.getIntervalTargetLetter(key, root, refLetter, sign),
      targetItem: { key, label: key }
    };
  };

  function eachIntervalEcho(visit) {
    const seen = new Set();
    for (const [type, { roots, sign }] of Object.entries(MODES)) {
      const build = sb.getExerciseModeHandler(type, "successEcho");
      assert.equal(typeof build, "function", `${type} ohne Hook successEcho`);
      for (const key of Object.keys(getLex("HARMONIC_DATA").intervals)) for (let root = roots[0]; root <= roots[1]; root++) {
        const ex = { ...exampleOf(key, root, sign), type };
        const target = ex.targetMidi;
        if (seen.has(`${key}|${root}|${target}`)) continue; // in einer anderen Übung schon geprüft
        seen.add(`${key}|${root}|${target}`);
        homesOf(key).forEach((home, h) => getLex("ECHO_STYLES").forEach(style => {
          for (const fullness of [0, 1, 2, 3]) {
            const echo = build(ex, { fullness, pick: () => ({ style, context: home }) });
            visit({ key, root, target, home, style, fullness, echo, id: `${key} ${root}→${target}, Zuhause ${h}, ${style.id}, Stufe ${fullness}` });
          }
        }));
      }
    }
  }

  t.test("Intervalle: Aufgabentöne zuerst, dann vollständiger Heimat-Akkord im spielbaren Umfang", () => {
    const end = getLex("ECHO_END_SEC");
    const problems = [];
    let cases = 0;
    eachIntervalEcho(({ root, target, home, echo, id }) => {
      cases++;
      const fail = msg => problems.push(`${id}: ${msg}`);
      const tonic = pcOf(Math.min(root, target) + home.tonic);
      const chord = [tonic, pcOf(tonic + (home.minor ? 3 : 4)), pcOf(tonic + 7)];
      const [first, ...rest] = echo.events;
      if (first.at !== 0 || first.notes.join() !== String(root)) fail(`erster Ton ${first.notes} statt ${root}`);
      const second = rest.find(ev => ev.at > 0);
      if (second.at > 0.361 || second.notes.join() !== String(target)) fail(`zweiter Ton ${second.notes} statt ${target}`);
      const all = echo.events.flatMap(ev => ev.notes);
      if (Math.min(...all) < 35 || Math.max(...all) > 88) fail(`Umfang ${Math.min(...all)}–${Math.max(...all)}`);
      if (echo.events.some(ev => !(ev.velocity > 0.4 && ev.velocity < 0.95))) fail("Anschlag außerhalb der mittleren Klangstufe");
      if (echo.events.some(ev => !(ev.dur > 0.14))) fail("Dauer");
      if (Math.max(...echo.events.map(ev => ev.at)) > 0.901) fail("letzter Einsatz zu spät, er hat keine Zeit zum Klingen");
      // Was am Schluss klingt, ist der ganze Heimat-Akkord und nichts anderes; alles verklingt sanft und gemeinsam
      const last = echo.events.filter(ev => ev.at + ev.dur > end - 0.001);
      if (last.some(ev => ev.releaseSec < 0.9 || Math.abs(ev.at + ev.dur + ev.releaseSec - end - getLex("ECHO_FADE_SEC")) > 1e-6)) fail("Ausklang");
      if (echo.events.some(ev => !last.includes(ev) && !(ev.releaseSec >= 0.1 && ev.releaseSec <= 0.2))) fail("Akkordwechsel zu hart oder verwaschen");
      const ringing = [...new Set(last.flatMap(ev => ev.notes))].sort((a, b) => a - b);
      const pcs = new Set(ringing.map(pcOf));
      if (chord.some(pc => !pcs.has(pc))) fail(`Akkord unvollständig: ${ringing}`);
      if (ringing.some(m => !chord.includes(pcOf(m)))) fail(`fremder Ton: ${ringing}`);
      if (pcOf(ringing[0]) !== tonic) fail(`Bass ist nicht der Grundton: ${ringing}`);
      if (ringing.some((m, i) => i > 0 && m < 55 && m - ringing[i - 1] < 5)) fail(`tiefe Lage zu eng: ${ringing}`);
      // Kein Ton schlägt zweimal zugleich oder dicht hintereinander an
      const lastHit = new Map();
      echo.events.forEach(ev => ev.notes.forEach(note => {
        if (ev.at - (lastHit.get(note) ?? -1) < 0.2) fail(`Ton ${note} klopft bei ${ev.at.toFixed(2)} s`);
        lastHit.set(note, ev.at);
      }));
    });
    assert.ok(cases > 25000, `nur ${cases} Fälle`);
    assert.deepEqual(problems.slice(0, 8), [], `${problems.length} Verstöße`);
  });

  t.test("Jedes Intervall ist in Dur und in Moll zu Hause, das vertraute Zuhause steht vorn", () => {
    for (const key of Object.keys(getLex("HARMONIC_DATA").intervals)) {
      const minor = [...homesOf(key)].map(home => Boolean(home.minor));
      assert.deepEqual(minor, ["m3", "m10"].includes(key) ? [true, false] : [false, true], key);
    }
  });

  t.test("Tritonus löst sich auf, Leitton und Septime gehen ihren Weg, mit der Serie wird es nur voller", () => {
    const echoOf = (key, root, { fullness = 0, home = 0, style = "roll" } = {}) => buildEcho(exampleOf(key, root), { fullness, pick: fixedPick(style, home) });
    const at = (echo, sec) => echo.events.filter(ev => Math.abs(ev.at - sec) < 1e-6).flatMap(ev => ev.notes);

    const tritone = echoOf("TT", 65);                                        // F–H über G → E–C über C
    assert.ok(at(tritone, 0.24).includes(71) && at(tritone, 0.24).some(m => m < 60 && pcOf(m) === 7));
    assert.ok([64, 72].every(m => at(tritone, 0.48).includes(m)));
    assert.ok([63, 72].every(m => at(echoOf("TT", 65, { home: 1 }), 0.48).includes(m)), "in Moll: F–H → Es–C");
    for (const { id, chord } of getLex("ECHO_STYLES")) {
      const bass = echoOf("TT", 65, { style: id }).events.find(ev => ev.notes.some(m => m < 60));
      assert.ok(pcOf(bass.notes[0]) === 7 && chord * 0.12 - bass.at > 0.239, `${id}: Dominante zu kurz`);
    }
    assert.ok(at(echoOf("M7", 60), 0.48).includes(72), "Leitton steigt zur Oktave");
    assert.ok(at(echoOf("m7", 55), 0.48).includes(64), "Septime fällt zur Terz");
    assert.ok(at(echoOf("M2", 60), 0.48).includes(64), "re geht zu mi weiter");
    assert.ok(at(echoOf("m2", 67, { home: 1 }), 0.48).includes(67), "die kleine Sexte fällt in Moll zur Quinte zurück");

    for (const { id } of getLex("ECHO_STYLES")) {
      const sizes = [0, 1, 2, 3].map(fullness => echoOf("M3", 60, { fullness, style: id }).events.flatMap(ev => ev.notes).length);
      assert.ok(sizes.every((n, i) => !i || n > sizes[i - 1]), `${id}: Tonzahl je Stufe ${sizes}`);
    }
    assert.deepEqual([0, 2, 3, 4, 5, 9, 10, 40].map(sb.getSuccessEchoFullness), [0, 0, 1, 1, 2, 2, 3, 3]);
  });

  t.test("Sechs Spielweisen mit eigenem Rhythmus und vier verschiedenen Anfängen", () => {
    const rhythms = [...getLex("ECHO_STYLES")].map(({ id }) =>
      [...new Set(buildEcho(exampleOf("M3", 60), { pick: fixedPick(id) }).events.map(ev => ev.at.toFixed(2)))]);
    assert.equal(rhythms.length, 6);
    assert.equal(new Set(rhythms.map(r => r.join(" "))).size, 6);
    assert.equal(new Set(rhythms.map(r => r.slice(0, 3).join(" "))).size, 4);
  });

  t.test("Ruhiger Schluss: nach dem Akkord mindestens Achtel, nie schneller werdend, eine Serie bringt keine weiteren Einsätze", () => {
    const problems = [];
    const counts = new Map();
    eachIntervalEcho(({ key, style, fullness, echo, id }) => {
      const onsets = [...new Set(echo.events.map(ev => ev.at))].sort((a, b) => a - b);
      // Ein gebrochener Akkord zählt als ein Einsatz: so dicht, dass er als Griff wirkt, und nach kurzer Zeit steht er
      const starts = onsets.filter((at, i) => !i || at - onsets[i - 1] > 0.0601);
      const spread = Math.max(...starts.map((at, i) => Math.max(...onsets.filter(o => o >= at && o < (starts[i + 1] ?? Infinity))) - at));
      if (spread > 0.226) problems.push(`${id}: gebrochener Akkord dauert ${spread.toFixed(2)} s`);
      const gaps = starts.map((at, i) => at - starts[i - 1]).slice(starts.findIndex(at => at >= style.chord * 0.12 - 1e-6) + 1);
      if (gaps.some((gap, i) => gap < 0.239 || (i && gap < gaps[i - 1] - 1e-6))) problems.push(`${id}: Einsätze ${starts.map(at => at.toFixed(2))}`);
      const known = `${key}|${style.id}`;
      if (!fullness) counts.set(known, starts.length);
      else if (starts.length > counts.get(known)) problems.push(`${id}: ${starts.length} statt ${counts.get(known)} Einsätze`);
    });
    assert.deepEqual(problems.slice(0, 8), [], `${problems.length} Verstöße`);
  });

  t.test("playStep gibt den Ausklang je Ton weiter, auch an den Ersatzklang; ohne Angabe bleibt die Hüllkurve", (ctx) => {
    ctx.resetAppState();
    const engine = getLex("new AudioEngine()");
    engine.isInitialized = true;
    engine.rawCtx = { state: "running", currentTime: 1 };
    engine.stemLevels = { piano: 1 };
    const envs = [];
    engine.piano = { triggerAttackRelease(...args) { envs.push(args[4]); } };
    [{ releaseSec: 1, velocity: 0.5, legato: false }, { releaseSec: undefined, velocity: 0.5 }, {}].forEach(opts => engine.playStep(["C4"], 0.5, null, "success-echo", opts));
    assert.equal(envs[0].releaseSec, 1);
    assert.equal(envs[0].legatoGroup, undefined);
    assert.equal("releaseSec" in envs[1], false);
    assert.equal(envs[2], null);

    const ramps = [];
    const param = { value: 0, setValueAtTime() {}, linearRampToValueAtTime(v, at) { ramps.push(at); }, exponentialRampToValueAtTime() {} };
    const node = () => ({ gain: param, frequency: param, detune: param, connect() {}, start() {}, stop() {} });
    const synth = getLex("EarLabNativeSynth");
    const endOf = env => {
      ramps.length = 0;
      new synth({ currentTime: 0, createGain: node, createOscillator: node }, node(), { release: 0.5 }).triggerAttackRelease(["C4"], 0.5, 1, 0.5, env);
      return Math.max(...ramps);
    };
    assert.ok(Math.abs(endOf({ releaseSec: 1 }) - 2.5) < 0.001 && Math.abs(endOf(null) - 2) < 0.001 && Math.abs(endOf({ releaseSec: 0.06 }) - 1.56) < 0.001);
  });

  t.test("Auswahl: Jede Spielweise pausiert drei Antworten, je Aufgabe kommen erst alle sechs dran", LEX, () => {
    // Eigener Schlüssel: Andere Suiten haben im selben Lauf schon Intervalle gelöst, und das zählt mit
    const alone = Array.from({ length: 60 }, () => sb.pickSuccessEchoScene("Probe", [{}]).style.id);
    alone.forEach((id, i) => assert.ok(!alone.slice(Math.max(0, i - 3), i).includes(id), `${id} kehrt zu früh wieder`));
    for (let i = 0; i < alone.length; i += 6) assert.equal(new Set(alone.slice(i, i + 6)).size, 6, `ab Antwort ${i}: ${alone.slice(i, i + 6)}`);
  });

  t.test("Das zweite Zuhause kommt erst dazu, wenn das Intervall vertraut ist und die Tonart zu den Notennamen passt", LEX, (ctx) => {
    const state = ctx.resetAppState();
    const heard = (key, root, levelStats) => {
      state.profile.levelStats = levelStats;
      return [...new Set(Array.from({ length: 40 }, () => buildEcho(exampleOf(key, root)).caption.replace(/^.* (in|nach) /, "")))].sort();
    };
    assert.deepEqual(heard("M3", 60, {}), ["C-Dur"]);
    assert.deepEqual(heard("M3", 60, { "interval-melodic:1": [19, 0, 0] }), ["C-Dur"], "19 Aufgaben auf vier Intervalle");
    assert.deepEqual(heard("M3", 60, { "interval-melodic:1": [20, 0, 0] }), ["C-Dur", "a-Moll"]);
    assert.deepEqual(heard("M3", 60, { "interval-drone:1": [12, 0, 0], "interval-harmonic:4": [16, 0, 0] }), ["C-Dur", "a-Moll"], "Übungen zählen zusammen");
    assert.deepEqual(heard("M3", 60, { "interval-melodic:3": [500, 0, 0], "sing-interval:1": [500, 0, 0] }), ["C-Dur"], "kommt dort nicht vor oder ist eine andere Übung");
    assert.deepEqual(heard("TT", 60, { "interval-melodic:13": [60, 0, 0] }), ["G-Dur", "g-Moll"]);
    assert.deepEqual(heard("P5", 66, { "interval-melodic:1": [20, 0, 0] }), ["Fis-Dur", "fis-Moll"]);
    assert.deepEqual(heard("P1", 66, { "interval-melodic:1": [20, 0, 0] }), ["Fis-Dur"], "Fis heißt in es-Moll Ges");
  });

  t.test("Mit vertrauten Intervallen klingt in 20 Aufgaben kaum etwas zweimal gleich", LEX, (ctx) => {
    const state = ctx.resetAppState();
    state.settings.mode = "interval-melodic";
    state.settings.intervalDifficulty = 1;
    state.profile.levelStats = { "interval-melodic:1": [20, 0, 0] };
    const sessions = Array.from({ length: 30 }, () => {
      const kinds = new Set();
      for (let i = 0; i < 20; i++) {
        sb.generateExercise();
        const ex = state.currentExercise;
        const low = Math.min(ex.effectiveRootMidi, ex.targetMidi);
        const echo = buildEcho(ex);
        // Tonhöhe herausgerechnet: Das Ohr erkennt vor allem das Muster
        kinds.add(`${ex.targetItem.key} ${echo.caption.slice(-4)} ${echo.events.map(ev => `${ev.at.toFixed(2)}:${ev.notes.map(m => pcOf(m - low))}`).join(" ")}`);
      }
      return kinds.size;
    });
    const mean = sessions.reduce((sum, n) => sum + n, 0) / sessions.length;
    assert.ok(mean >= 18, `im Schnitt nur ${mean.toFixed(1)} verschiedene Nachklänge`);
  });

  t.test("Tonart im Text nur, wenn die gezeigten Notennamen dazu passen", (ctx) => {
    ctx.resetAppState();
    const name = (root, target, tonicPc, minor, letters) => sb.getIntervalEchoKeyName({
      effectiveRootMidi: root, targetMidi: target, refLetter: LETTERS.indexOf(letters[0]), targetLetter: LETTERS.indexOf(letters[1])
    }, tonicPc, minor);
    assert.equal(name(60, 64, 0, false, "CE"), "C-Dur");
    assert.equal(name(61, 65, 1, false, "DF"), "Des-Dur");
    assert.equal(name(64, 67, 4, true, "EG"), "e-Moll");
    assert.equal(name(61, 64, 1, true, "CE"), "cis-Moll");
    assert.equal(name(61, 64, 1, true, "DF"), "", "„Des – Fes“ neben cis-Moll");
    assert.equal(name(63, 64, 4, false, "EF"), "", "„Es – Fes“ neben E-Dur");
    assert.equal(name(66, 73, 6, false, "FC"), "Fis-Dur");
    assert.equal(name(66, 70, 6, false, "FA"), "Fis-Dur", "Fis – Ais");
    assert.equal(name(61, 66, 6, false, "DG"), "Ges-Dur");
    assert.equal(name(65, 66, 6, false, "FG"), "Ges-Dur", "F–Ges");
    assert.equal(name(65, 66, 6, false, "FF"), "", "F heißt in Fis-Dur Eis");
    assert.equal(name(60, 66, 7, true, "CF"), "g-Moll", "C–Fis: Der Leitton steht mit Kreuz");
    assert.equal(name(60, 66, 7, true, "CG"), "", "„Ges“ neben g-Moll");
    assert.equal(name(68, 71, 8, true, "GH"), "gis-Moll");
  });

  t.test("Text nennt die Tonart in jeder Sprache; in Urdu und Arabisch bleibt das Vorzeichen am Notennamen", (ctx) => {
    const state = ctx.resetAppState();
    state.profile.notation = "intl";
    const caption = (key, root, target, letters) => buildEcho({
      type: "interval-melodic", effectiveRootMidi: root, targetMidi: target, targetItem: { key, label: "Name" },
      refLetter: LETTERS.indexOf(letters[0]), targetLetter: LETTERS.indexOf(letters[1])
    }, { pick: fixedPick("roll") }).caption;
    for (const lang of ["de", "en", "fr", "es", "it", "nl", "da", "no", "pl", "tr", "uk", "ur", "ar", "sv", "el", "fi", "pt", "ja", "cs", "ko", "hu"]) {
      state.settings.language = lang;
      const texts = [["Db", caption("M3", 61, 65, "DF")], ["Db", caption("TT", 54, 60, "GC")], ["Gb", caption("P5", 54, 61, "GD")]];
      for (const [key, text] of texts) {
        const keyName = key === "Gb" ? sb.getLocalizedNotationKeySigName("Gb") : sb.getKeyDisplayName(key);
        assert.ok(text.startsWith("Name\u00a0• ") && text.includes(keyName) && !text.includes("{"), `${lang}: ${text}`);
        assert.equal(/\u2066[DG]♭\u2069/.test(text), ["ur", "ar"].includes(lang), `${lang}: ${text}`);
      }
      assert.equal(/^\u2066B♭\u2069 /.test(sb.getKeyDisplayName("Bb", "minor")), ["ur", "ar"].includes(lang), `${lang}: Moll`);
    }
  });

  function setup(ctx, { mode = "interval-melodic", level = 1, autoNext = true, help = "off" } = {}) {
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    const dom = ctx.dom();
    dom.el("welcomeOnboarding").classList.add("hidden");
    sb.ensureAudioReady = () => Promise.resolve();
    sb.prepareAudioNonBlocking = () => {};
    const engine = getLex("audioEngine");
    engine.activeTimers = [];
    engine.isInitialized = true;
    engine.instrumentReverbMix = { ...engine.instrumentReverbMix, piano: 0.06 }; // Standard: trockenes Klavier
    const spy = installAudioSpy(engine, { now: () => ctx.clock.now() });
    state.currentView = "exercise";
    state.settings.autoNextAfterCorrect = autoNext;
    state.settings.loop = false;
    state.settings.playCorrectAnswerAudio = true;
    state.profile.intervalDistanceHelp = help;
    state.settings.mode = mode;
    const levelKey = getLex("getExerciseModeLevelSettingKey")(mode);
    if (levelKey) state.settings[levelKey] = level;
    sb.generateExercise();
    const echoCalls = () => spy.calls.filter(c => c.name === "playStep" && c.args[3] === "success-echo");
    const answer = () => sb.handleAnswer(state.currentExercise.targetItem.key, t.createStubElement());
    /** Zeit bis zur nächsten Aufgabe in ms (Schritte von 5 ms) */
    const msUntilNext = (max = 4000) => {
      const ex = state.currentExercise;
      let ms = 0;
      while (state.currentExercise === ex && ms < max) { timers.advance(5); ms += 5; }
      return state.currentExercise === ex ? Infinity : ms;
    };
    return { state, timers, dom, engine, spy, echoCalls, answer, msUntilNext };
  }

  t.test("Richtige Antwort klingt nach, nennt die Tonart und lässt vor der nächsten Aufgabe Stille", LEX, async (ctx) => {
    for (const mode of Object.keys(MODES)) {
      const { state, dom, echoCalls, answer, msUntilNext, spy, engine } = setup(ctx, { mode, level: 13 });
      state.profile.levelStats = { [`${mode}:13`]: [200, 0, 0] };          // vertraut: beide Tonarten kommen vor
      for (let round = 0; round < 12; round++) {
        const ex = state.currentExercise;
        spy.reset();
        answer();
        const calls = echoCalls();
        assert.ok(calls.length >= 4, `${mode}: keine klingende Antwort`);
        const played = calls.flatMap(c => c.args[0]).map(sb.noteToMidi);
        assert.ok([ex.effectiveRootMidi, ex.targetMidi].every(m => played.includes(m)), `${mode} ${ex.targetItem.key}: Aufgabentöne fehlen`);
        const text = dom.el("stageFunctionText").textContent;
        const label = ex.targetItem.label;
        assert.ok(text === label || new RegExp(`^${label}\u00a0• (hier in|führt nach) .+-(Dur|Moll)$`).test(text), text);
        const ms = msUntilNext();
        assert.ok(ms > SILENT_ADVANCE_MS && ms <= SILENT_ADVANCE_MS + MAX_EXTRA_MS, `${mode}: nächste Aufgabe nach ${ms} ms`);
        const start = Math.min(...calls.map(c => c.args[4].atTime));
        const fadeStart = Math.max(...calls.map(c => c.args[4].atTime + c.args[1])) - start;
        assert.ok(ms - fadeStart * 1000 >= FADE_MS + MIN_SILENCE_MS, `${mode}: nur ${Math.round(ms - fadeStart * 1000)} ms zwischen Ausklang und nächster Aufgabe`);
        const silent = Math.max(...calls.map(c => c.args[4].atTime + c.args[1] + c.args[4].releaseSec)) - start;
        assert.ok(silent > fadeStart + 0.9 && silent * 1000 < ms, `${mode}: Ausklang bis ${silent.toFixed(2)} s, nächste Aufgabe nach ${ms} ms`);
        await Promise.resolve();
      }
      engine.stopPlayback();
    }
  });

  t.test("Mit viel Hall kommt die nächste Aufgabe entsprechend später", LEX, (ctx) => {
    const waits = [["piano", 0.06], ["piano", 0.24], ["guitar", 0.28], ["strings", 0.34], ["piano", 0.48], ["voice", 0.74]].map(([stem, reverb]) => {
      const { engine, answer, msUntilNext } = setup(ctx);
      engine.stemLevels = { piano: 0, guitar: 0, strings: 0, brass: 0, voice: 0, bass: 0, [stem]: 0.8 };
      engine.instrumentReverbMix = { ...engine.instrumentReverbMix, [stem]: reverb };
      answer();
      return msUntilNext();
    });
    assert.deepEqual(waits.map(ms => ms - waits[0]), [0, 0, 0, ROOM_EXTRA_MS, ROOM_EXTRA_MS, ROOM_EXTRA_MS]);
  });

  t.test("Mit Abstandshilfe bleibt der Erklärtext wie bisher und mindestens so lange stehen", LEX, (ctx) => {
    const { state, dom, answer, msUntilNext, echoCalls } = setup(ctx, { help: "keys" });
    const ex = state.currentExercise;
    const helpShown = sb.formatIntervalRevealDescription(ex);
    sb.renderStageIntervalVisual = () => true;
    answer();
    assert.ok(echoCalls().length > 0);
    assert.equal(dom.el("stageFunctionText").textContent, helpShown);
    assert.notEqual(helpShown, ex.targetItem.label);
    const ms = msUntilNext();
    assert.ok(ms >= HELP_ADVANCE_MS && ms <= SILENT_ADVANCE_MS + MAX_EXTRA_MS, `nächste Aufgabe nach ${ms} ms`);
  });

  t.test("Ausgeschaltet, stumm, ohne Akkordklang oder ohne Hook: still und so schnell wie bisher", LEX, (ctx) => {
    const cases = {
      "Schalter aus": ({ state }) => { state.settings.playCorrectAnswerAudio = false; },
      "stumm": ({ state }) => { state.master.muted = true; },
      "Lautstärke 0": ({ state }) => { state.master.volume = 0; },
      "Mixer aus": ({ engine }) => { engine.stemLevels = { piano: 0, guitar: 0, strings: 0, brass: 0, voice: 0, bass: 0.8 }; },
      "Ton noch nie gestartet": ({ engine }) => { engine.isInitialized = false; }
    };
    for (const [name, prepare] of Object.entries(cases)) {
      const env = setup(ctx);
      prepare(env);
      const label = env.state.currentExercise.targetItem.label;
      env.answer();
      assert.equal(env.echoCalls().length, 0, name);
      assert.equal(env.dom.el("stageFunctionText").textContent, label, name);
      assert.equal(sb.isSuccessEchoActive(), false, name);
      assert.equal(env.msUntilNext(), SILENT_ADVANCE_MS, name);
    }
    const other = setup(ctx, { mode: "rhythm-meter" });
    other.engine.stemLevels = { piano: 0.8, guitar: 0, strings: 0, brass: 0, voice: 0, bass: 0 };
    const getHandler = sb.getExerciseModeHandler;
    sb.getExerciseModeHandler = (mode, hook) => (hook === "successEcho" ? null : getHandler(mode, hook));
    other.answer();
    assert.equal(other.echoCalls().length, 0);
    assert.equal(other.msUntilNext(), SILENT_ADVANCE_MS);
  });

  t.test("Prüfung bleibt ohne klingende Antwort", LEX, (ctx) => {
    const exam = setup(ctx);
    exam.state.exam = { active: true };
    assert.equal(sb.prepareSuccessEcho(exam.state.currentExercise, 0), null);
  });

  /** Löst die Aufgabe wie „Nur hören“ auf. Danach soll msUntilNext() die Zeit bis zur nächsten Aufgabe messen */
  function setupListenOnlyReveal(ctx, options) {
    const env = setup(ctx, options);
    sb.playSequence = async () => {};
    env.state.listenOnly = { active: true, token: 1, timerId: null, phase: "think" };
    env.spy.reset();
    return { ...env, reveal: () => sb.revealListenOnlyAnswer(env.state.listenOnly.token) };
  }

  t.test("Nur hören: Die Lösung klingt in jeder Übung mit klingender Antwort, danach Ruhe vor der nächsten Aufgabe", LEX, (ctx) => {
    const modes = [...Object.keys(MODES), "cadence", "cadence-endings", "modulation", "modes-scale", "melody", "phrase-errors",
      "phrase-features", "rhythm-meter", "rhythm-dictation", "rhythm-tap", "rhythm-groove"];
    for (const mode of modes) {
      const { state, reveal, echoCalls, msUntilNext } = setupListenOnlyReveal(ctx, { mode });
      const streak = state.streakState?.count || 0;
      reveal();
      const calls = echoCalls();
      assert.ok(calls.length > 0, `${mode}: Lösung bleibt stumm`);
      assert.equal(state.streakState?.count || 0, streak, `${mode}: zählt nicht`);
      const lastStart = Math.max(...calls.map(c => c.args[4].atTime)) * 1000 - ctx.clock.now();
      const ms = msUntilNext(20000);
      assert.ok(ms < 20000 && ms >= lastStart + getLex("LISTEN_ONLY_SOUND_REST_MS"), `${mode}: nächste Aufgabe nach ${ms} ms, letzter Einsatz ${lastStart} ms`);
    }
  });

  t.test("Nur hören: Eigene Intervalle, Intonation und Jazz-Voicings lassen die Lösung auf ihre Art hören", LEX, (ctx) => {
    for (const mode of ["interval-custom", "intonation", "jazz-voicings"]) {
      const { state, reveal, spy, msUntilNext } = setupListenOnlyReveal(ctx, { mode });
      for (const cents of mode === "intonation" ? [0, 20] : [null]) {
        if (cents !== null) state.currentExercise.cents = cents;
        spy.reset();
        reveal();
        const ms = msUntilNext(20000);
        assert.ok(spy.soundCalls().length > 0, `${mode} ${cents ?? ""}: Lösung bleibt stumm`);
        assert.ok(ms > 2000 && ms < 20000, `${mode}: nächste Aufgabe nach ${ms} ms`);
        state.listenOnly.phase = "think";
      }
    }
  });

  t.test("Nur hören: Tipp überspringt den Nachklang, Beenden lässt nichts nachlaufen, der Schalter gilt auch hier", LEX, (ctx) => {
    for (const mode of ["interval-melodic", "melody"]) {
      const env = setupListenOnlyReveal(ctx, { mode });
      const ex = env.state.currentExercise;
      env.reveal();
      env.timers.advance(700);
      assert.equal(sb.skipSuccessEcho(), true);
      const next = env.state.currentExercise;
      assert.notEqual(next, ex, `${mode}: gleich weiter`);
      env.timers.advance(20000);
      assert.equal(env.state.currentExercise, next, `${mode}: der alte Timer schaltet nicht noch einmal weiter`);
      env.state.listenOnly.phase = "think";
      env.reveal();
      sb.setListenOnlyMode(false);
      env.timers.advance(20000);
      assert.equal(env.state.currentExercise, next, `${mode}: beendet`);

      const off = setupListenOnlyReveal(ctx, { mode });
      off.state.settings.playCorrectAnswerAudio = false;
      off.reveal();
      assert.equal(off.echoCalls().length, 0);
      assert.ok(off.msUntilNext(5000) < 5000);
    }
  });

  t.test("Ein Tipp geht sofort weiter, ein Doppeltipp nicht; danach läuft nichts nach", LEX, (ctx) => {
    const { state, timers, spy, engine, answer, echoCalls } = setup(ctx, { autoNext: false });
    const ex = state.currentExercise;
    answer();
    timers.advance(150);
    answer();
    assert.equal(state.currentExercise, ex, "Doppeltipp darf den Klang nicht überspringen");
    assert.equal(sb.isSuccessEchoActive(), true);
    timers.advance(300);
    const id = engine.playbackId;
    answer();
    const next = state.currentExercise;
    assert.notEqual(next, ex, "Tipp während des Nachklangs geht weiter");
    assert.ok(engine.playbackId > id, "geplante Töne zurückgenommen");
    assert.equal(sb.isSuccessEchoActive(), false);
    spy.reset();
    timers.advance(4000);
    assert.equal(state.currentExercise, next, "der alte Timer darf nicht noch einmal weiterschalten");
    assert.equal(echoCalls().length, 0);
    assert.equal(sb.skipSuccessEcho(), false, "ohne Nachklang passiert nichts");
  });

  t.test("Übung verlassen oder App im Hintergrund: Klang und Weiterschalten enden", LEX, (ctx) => {
    for (const stop of ["stopPlayback", "stopAllAudioSessionsForBackground"]) {
      const { state, timers, engine, answer } = setup(ctx);
      const ex = state.currentExercise;
      answer();
      timers.advance(400);
      assert.equal(sb.isSuccessEchoActive(), true);
      sb[stop]();
      assert.equal(sb.isSuccessEchoActive(), false, stop);
      assert.equal(engine.activeTimers.length, 0, stop);
      timers.advance(4000);
      assert.equal(state.currentExercise, ex, `${stop}: es darf nichts nachlaufen`);
    }
  });

  t.test("Antwort, während der Klang der Aufgabe noch lädt: kein verspäteter Start, es geht normal weiter", LEX, async (ctx) => {
    for (const sound of [true, false]) {
      const { state, spy, answer, msUntilNext } = setup(ctx);
      state.settings.playCorrectAnswerAudio = sound;
      let finishLoading = null;
      sb.ensureAudioReady = () => new Promise(resolve => { finishLoading = resolve; });
      const pending = sb.playSequence();
      sb.ensureAudioReady = () => Promise.resolve();
      answer();
      finishLoading();
      await pending;
      assert.equal(state.isPlaying, false);
      assert.equal(spy.calls.filter(c => c.name === "playStep" && c.args[3] !== "success-echo").length, 0);
      assert.ok(msUntilNext() <= SILENT_ADVANCE_MS + MAX_EXTRA_MS, `Klang ${sound ? "an" : "aus"}: hängt nach der Antwort`);
    }
  });
};
