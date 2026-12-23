// Begrüßungsmusik (js/welcome-music.js) auf dem letzten Bildschirm der Einführung: Tonsatz und Vortrag (der eine Ton bleibt, das
// Arpeggio am Schluss ist ausgespielt, bis zum Wechsel zur Startseite ist alles verklungen) und der Ablauf im Assistenten (Musik und
// Balken beginnen gemeinsam, weiches Ausblenden beim Verlassen, Stille bei „Stumm“, kurzes Warten auf die Instrumente).
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex, fs, path, ROOT } = t;
  const perform = () => getLex("performWelcomeMusic")();

  t.suite("onboarding");

  t.test("Begrüßungsmusik: spielbar, sofort da und bis zum Wechsel verklungen", { tier: "fast" }, () => {
    const RANGE = { piano: [40, 84], strings: [36, 72] };
    const notes = perform();
    assert.deepEqual(JSON.parse(JSON.stringify(notes)), JSON.parse(JSON.stringify(perform())), "immer derselbe Vortrag");
    let prev = 0;
    notes.forEach(n => {
      const id = `${n.inst} ${n.midi} auf Schlag ${n.beat}`;
      assert.ok(n.at >= prev, `${id}: nach Zeit sortiert`);
      prev = n.at;
      const [low, high] = RANGE[n.inst];
      assert.ok(n.midi >= low && n.midi <= high, `${id}: Umfang`);
      assert.ok(n.vel > 0.05 && n.vel <= 1, `${id}: Anschlag ${n.vel}`);
      assert.ok(n.dur > 0.05 && n.at + n.dur + n.releaseSec <= 9.8, `${id}: endet rechtzeitig`);
      [n.attackSec, n.shelf, ...(n.swell || []).flat()].forEach(value => assert.ok(Number.isFinite(value), `${id}: gültige Hüllkurve`));
    });
    assert.ok(notes[0].at < 0.3, "die erste Geste kommt sofort");
    const sounding = (at) => notes.filter(n => n.at <= at && n.at + n.dur + n.releaseSec > at);
    notes.forEach(n => assert.ok(sounding(n.at).length <= 28, `höchstens 28 Stimmen wie auf dem Handy (${n.at})`));
    for (let at = 0.3; at < 8; at += 0.1) assert.ok(sounding(at).some(n => n.midi % 12 === 2), `der eine Ton D klingt durch (${at.toFixed(1)} s)`);
  });

  t.test("Begrüßungsmusik: menschlich gespielt, ausgespieltes Arpeggio, ruhiger Schluss", { tier: "fast" }, () => {
    const piano = perform().filter(n => n.inst === "piano");
    const melody = piano.filter(n => n.lead && n.beat < 12);
    const pace = melody.slice(1).map((n, i) => (n.at - melody[i].at) / (n.beat - melody[i].beat));
    const mean = pace.reduce((sum, p) => sum + p, 0) / pace.length;
    const spread = Math.sqrt(pace.reduce((sum, p) => sum + (p - mean) ** 2, 0) / pace.length) / mean;
    assert.ok(spread > 0.04 && spread < 0.2, `das Tempo atmet (${(spread * 100).toFixed(1)} %)`);
    assert.equal(new Set(piano.map(n => n.vel.toFixed(4))).size, piano.length, "jeder Ton hat seinen eigenen Anschlag");

    const chord = piano.filter(n => n.beat === 12);
    assert.equal(chord.map(n => n.midi).join(), "43,50,59,67,74,83", "steigt von G bis zum hohen H");
    chord.slice(1).forEach((n, i) => {
      const gap = n.at - chord[i].at;
      assert.ok(gap > 0.055 && gap < 0.13, `Arpeggio: jeder Ton einzeln hörbar (${Math.round(gap * 1000)} ms)`);
    });
    const after = piano.filter(n => n.beat > 12);
    assert.equal(after.map(n => n.midi).join(), "74", "zuletzt noch einmal der eine Ton");
    assert.ok(after[0].at - chord[5].at > 0.5, "ruhiger Schluss");
  });

  t.test("Begrüßungsmusik: der Balken läuft so lange, wie der Bildschirm stehen bleibt", { tier: "fast" }, () => {
    const css = fs.readFileSync(path.join(ROOT, "css/modals-onboarding.css"), "utf8");
    const seconds = Number(/animation:\s*welcomeAutoProgress\s+([\d.]+)s/.exec(css)?.[1]);
    assert.equal(seconds * 1000, getLex("WELCOME_AUTO_ADVANCE_MS"));
  });

  /** Assistent mit Zeit- und Klang-Attrappen. ready = geladene Instrumente */
  function withWizard(ctx, { ready = ["piano", "strings"] } = {}, run) {
    const welcome = getLex("_welcomeOnboardingState"); // const-Objekt: Felder von Hand zurücksetzen
    const saved = { ...welcome };
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    const dom = ctx.dom();
    const log = { played: [], stops: 0, fades: 0, prefetched: [] };
    const loaded = new Set(ready);
    Object.assign(getLex("audioEngine"), {
      isInitialized: true,
      isClosingMusicReady: stems => stems.every(stem => loaded.has(stem)),
      prefetchClosingMusic: stems => log.prefetched.push([...stems].join()),
      playClosingMusic: (notes, opts) => { log.played.push({ stems: [...new Set(notes.map(n => n.inst))].sort().join(), gain: opts.gain }); return 0.1; },
      stopPlayback: () => { log.stops += 1; },
      fadeOutClosingMusic: () => { log.fades += 1; }
    });
    ["prepareAudioNonBlocking", "switchView", "saveVisualPrefs", "consumePendingHomeworkIfAny"].forEach(name => { sb[name] = () => {}; });
    const isCounting = () => dom.el("welcomeAutoFill").classList.contains("is-counting");
    const goTo = (stepId, options = { immediate: true }) => sb.goToWelcomeStep(sb.getActiveWelcomeWizardSteps().indexOf(stepId), options);
    try {
      sb.openFirstRunOnboarding();
      run({ state, timers, dom, log, loaded, isCounting, goTo });
    } finally {
      sb.clearWelcomeOnboardingTimers();
      Object.assign(welcome, saved);
    }
  }

  t.test("Begrüßungsmusik: beginnt mit dem Balken, nach 9 Sekunden folgt die Startseite", {}, (ctx) => {
    withWizard(ctx, {}, ({ timers, log, isCounting, goTo }) => {
      assert.equal(log.prefetched.length, 0, "vor der Sprachwahl gibt es noch keinen Klang");
      goTo("welcomeStepProfile");
      assert.equal(log.prefetched.join(), "piano,strings", "Instrumente laden schon im zweiten Schritt");
      goTo("welcomeStepFocus");
      assert.equal(log.played.length, 0);
      goTo("welcomeStepGreet", {});
      assert.equal(log.played.length, 0, "erst wenn der Bildschirm erscheint");
      timers.advance(210);
      assert.equal(log.played.length, 1);
      assert.equal(log.played[0].stems, "piano,strings");
      assert.ok(log.played[0].gain > 1 && log.played[0].gain < 2.5, `Pegel ${log.played[0].gain}`);
      assert.ok(isCounting());
      timers.advance(8990);
      assert.ok(sb.isWelcomeOnboardingOpen(), "der Bildschirm bleibt, bis die Musik verklungen ist");
      timers.advance(20);
      assert.ok(!sb.isWelcomeOnboardingOpen());
      assert.equal(log.played.length, 1, "nur einmal");
    });
  });

  t.test("Begrüßungsmusik: blendet bei jedem Verlassen aus und beginnt danach von vorn", {}, (ctx) => {
    withWizard(ctx, {}, ({ timers, log, isCounting, goTo }) => {
      const leaves = (name, leave) => {
        goTo("welcomeStepGreet");
        const { fades, played } = { fades: log.fades, played: log.played.length };
        timers.advance(1500);
        leave();
        assert.equal(log.fades, fades + 1, `${name}: weich ausgeblendet`);
        assert.ok(!isCounting() || !sb.isWelcomeOnboardingOpen(), `${name}: Balken steht`);
        timers.advance(12000);
        assert.equal(log.played.length, played, `${name}: danach bleibt es still`);
      };
      goTo("welcomeStepFocus");
      leaves("Zurück", () => goTo("welcomeStepFocus"));
      leaves("Kurze Einführung", () => { sb.setWelcomeBeginnerIntroOptIn(true); goTo("welcomeStepBeginner1"); });
      leaves("Los geht’s", () => sb.completeWelcomeOnboarding());
      assert.equal(log.played.length, 3);
      assert.ok(log.stops >= 3, "vor jedem Beginn ist Ruhe, auch ein noch laufendes Ausblenden endet");
    });
  });

  t.test("Begrüßungsmusik: wartet kurz auf die Instrumente, sonst Klavier allein oder Stille", {}, (ctx) => {
    withWizard(ctx, { ready: [] }, ({ timers, log, loaded, isCounting, goTo }) => {
      goTo("welcomeStepGreet");
      timers.advance(600);
      assert.ok(!isCounting() && !log.played.length, "Musik und Balken warten gemeinsam");
      loaded.add("piano").add("strings");
      timers.advance(100);
      assert.ok(isCounting() && log.played.length === 1);
      timers.advance(8900);
      assert.ok(sb.isWelcomeOnboardingOpen(), "die 9 Sekunden zählen ab dem ersten Ton");
      goTo("welcomeStepFocus");

      loaded.delete("strings");
      goTo("welcomeStepGreet");
      timers.advance(1600);
      assert.equal(log.played[1]?.stems, "piano", "ohne Streicher spielt das Klavier allein");
      goTo("welcomeStepFocus");

      loaded.clear();
      goTo("welcomeStepGreet");
      timers.advance(1600);
      assert.ok(isCounting(), "ohne Instrumente geht es trotzdem weiter");
      assert.equal(log.played.length, 2);
      timers.advance(9000);
      assert.ok(!sb.isWelcomeOnboardingOpen());
    });
  });

  t.test("Begrüßungsmusik: bleibt still bei „Stumm“, Lautstärke null und verdeckter Seite", {}, (ctx) => {
    withWizard(ctx, { ready: [] }, ({ state, timers, log, loaded, isCounting, goTo }) => {
      const silent = (name, apply, undo) => {
        apply();
        goTo("welcomeStepGreet");
        assert.ok(isCounting(), `${name}: der Balken wartet nicht`);
        loaded.add("piano").add("strings");
        timers.advance(3000);
        assert.equal(log.played.length, 0, name);
        undo();
        goTo("welcomeStepFocus");
      };
      const { master } = state, before = { ...master };
      silent("Stumm", () => { master.muted = true; }, () => { master.muted = before.muted; });
      loaded.clear();
      silent("Lautstärke null", () => { master.volume = 0; }, () => { master.volume = before.volume; });
      loaded.clear();
      silent("Seite verdeckt", () => { sb.document.hidden = true; }, () => { sb.document.hidden = false; });
    });
  });

  t.test("Begrüßungsmusik: Ausblenden der Engine endet mit Stille und stört nichts Neues", {}, (ctx) => {
    const timers = ctx.useFakeTimers();
    const engine = new (getLex("AudioEngine"))();
    const ramps = [];
    const bus = () => ({ soundstageBus: true, outGain: { gain: { cancelScheduledValues() {}, setTargetAtTime: (...args) => ramps.push(args) } } });
    const stopPlayback = engine.stopPlayback;
    let stops = 0;
    engine.stopPlayback = function () { stops += 1; return stopPlayback.call(this); };
    engine.rawCtx = { currentTime: 2 };

    engine.fadeOutClosingMusic(0.6);
    timers.advance(1000);
    assert.equal(stops, 0, "ohne laufende Musik passiert nichts");

    engine.activeDemoNodes = [bus(), bus()];
    engine.fadeOutClosingMusic(0.6);
    assert.deepEqual(ramps.map(r => [...r]), [[0, 2, 0.15], [0, 2, 0.15]], "beide Spuren blenden aus");
    timers.advance(599);
    assert.equal(stops, 0);
    timers.advance(2);
    assert.equal(stops, 1, "danach enden die Stimmen");

    engine.activeDemoNodes = [bus()];
    engine.fadeOutClosingMusic(0.6);
    timers.advance(200);
    engine.stopPlayback(); // so beginnt jede neue Wiedergabe
    timers.advance(2000);
    assert.equal(stops, 2, "das Ausblenden beendet keine neue Wiedergabe");
  });
};
