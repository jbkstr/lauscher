// Navigation, Modals & Layout-Verdichtung (Paket 2): Barrierefreiheit der Modals (inert, aria-hidden, Fokus),
// die Rangfolge der Android-„Zurück“-Taste, die Rückwege aller Unteransichten, das Aufräumen beim Verlassen von
// Ansichten mit Klang-/Mikrofon-Sitzung, die Animation beim Ansichtswechsel und fitExerciseLayout (innerhalb einer
// Aufgabe nur verdichten, nie zurück).
// Die statische Deckung (index.html ↔ MODAL_BACKDROP_IDS ↔ getOpenModalName, Popover-Listen) prüft guards-architecture.
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex, fs, path, vm, ROOT, createStubElement } = t;

  const NAV_SRC = () => fs.readFileSync(path.join(ROOT, "js/navigation.js"), "utf8");

  function functionBody(src, name) {
    const start = src.indexOf(`function ${name}(`);
    assert.ok(start >= 0, `function ${name} nicht gefunden`);
    const open = src.indexOf("{", src.indexOf(")", start));
    let depth = 0;
    for (let i = open; i < src.length; i++) {
      if (src[i] === "{") depth++;
      else if (src[i] === "}" && --depth === 0) return src.slice(open, i + 1);
    }
    throw new Error(`Ende von ${name} nicht gefunden`);
  }

  function focusable(extra = {}) {
    const el = createStubElement();
    el.isConnected = true;
    el.focusCalls = 0;
    el.focus = () => { el.focusCalls++; };
    el.closest = () => null;
    return Object.assign(el, extra);
  }

  // Stub mit den DOM-Methoden, die Layout-Code beim Umhängen nutzt
  function looseEl(depth = 0) {
    const el = createStubElement();
    el.prepend = el.append = el.before = el.after = el.remove = () => {};
    el.insertAdjacentHTML = el.insertAdjacentElement = () => {};
    el.cloneNode = () => looseEl(depth);
    if (depth < 3) {
      const kids = new Map();
      el.querySelector = (sel) => {
        if (!kids.has(sel)) kids.set(sel, looseEl(depth + 1));
        return kids.get(sel);
      };
    }
    return el;
  }

  function spy(name, impl = () => undefined) {
    const calls = [];
    sb[name] = (...args) => { calls.push(args); return impl(...args); };
    return calls;
  }

  function setupDom(ctx) {
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    const dom = ctx.dom();
    const shell = createStubElement();
    const bySelector = new Map([[".app-shell", shell]]);
    sb.document.querySelector = (sel) => {
      if (!bySelector.has(sel)) bySelector.set(sel, looseEl());
      return bySelector.get(sel);
    };
    sb.document.querySelectorAll = () => [];
    sb.document.createElement = () => looseEl(); // per JS gebaute Knöpfe (z. B. Atem-Legende im Einsingen)
    sb.document.activeElement = sb.document.body;
    // Ausgangslage: kein Modal offen, Onboarding verborgen, keine Pillen-Fenster
    sb.setModalVisibility(null);
    dom.el("welcomeOnboarding").classList.add("hidden");
    dom.el("examAbortConfirmBanner").classList.add("hidden");
    for (const id of ["inlineBpmPopover", "inlineKeyPopover", "inlineNotationKeyPopover", "inlineNotationPacePopover",
      "inlineTimeSigPopover", "inlineIntervalHelpPopover", "inlineModesRootPopover", "inlineModesPadPopover", "inlineAnswerSelectionPopover",
      "droneMixStrip", "inlineSingVoicePopover",
      "inlineMidiPopover", "singAlongHint", "warmupVoicePopover", "warmupSoundPopover", "warmupBpmPopover", "categoryProgressResetPopover"]) {
      dom.el(id).classList.add("hidden");
    }
    return { state, timers, dom, shell };
  }

  t.suite("navigation");

  const staffState = ["homeStaffMotif", "homeStaffFrame", "homeStaffHeights", "homeStaffObserver", "homeStaffArrival",
    "homeStaffReflectionMs", "homeStaffScrollUntil",
    "homeStaffTimer", "homeStaffElapsed", "homeStaffVisibilityObserver", "homeStaffInView", "homeStaffUnits", "homeStaffMidnight"];

  t.test("Startseite: Motive wechseln nur beim Blättern, Impuls endet und berücksichtigt reduzierte Bewegung",
    { tier: "fast", lex: staffState }, ctx => {
      const { state, dom } = setupDom(ctx);
      state.currentView = "home";
      const notes = dom.el("heroStaffNotes").children;
      for (let i = 0; i < 4; i++) notes.push(createStubElement());
      const path = () => dom.el("heroStaffCurve").getAttribute("d");
      let step;
      sb.requestAnimationFrame = fn => { step = fn; return 42; };
      sb.window.matchMedia = () => ({ matches: false });
      sb.renderHomeStaff();
      const initial = path();
      assert.ok(initial.startsWith("M0 "));
      sb.renderHomeStaff();
      assert.equal(path(), initial);
      assert.equal(step, undefined);
      sb.renderHomeStaff(true);
      step(sb.performance.now() + 900);
      const middle = path();
      assert.notEqual(middle, initial);
      step(sb.performance.now() + 2300);
      assert.notEqual(path(), middle);
      assert.notEqual(path(), initial);
      assert.equal(getLex("homeStaffFrame"), 0);
      const last = path();
      sb.window.matchMedia = () => ({ matches: true });
      sb.document.documentElement.dir = "rtl";
      sb.renderHomeStaff(true);
      assert.notEqual(path(), last);
      assert.equal(getLex("homeStaffFrame"), 0);
      assert.match(notes[0].getAttribute("transform"), /scale\(-1 1\)/);
    });

  t.test("Startseite: Noten fließen am selben Platz weiter, Impulse und Sichtbarkeit steuern nur einen Taktgeber",
    { tier: "fast", lex: staffState }, ctx => {
      const { state, timers, dom, shell } = setupDom(ctx);
      state.currentView = "home";
      sb.performance = { now: () => ctx.clock.now() };
      const notes = dom.el("heroStaffNotes").children;
      for (let i = 0; i < 4; i++) notes.push(createStubElement());
      const path = () => dom.el("heroStaffCurve").getAttribute("d");
      const position = () => notes[0].getAttribute("transform").match(/translate\((\d+) ([\d.]+)/);
      let show, changeMotion, changeInert;
      const motion = { matches: false, addEventListener(type, fn) { changeMotion = fn; } };
      sb.window.matchMedia = () => motion;
      dom.el("heroStaff").closest = selector => selector === ".app-shell" || shell.inert ? shell : null;
      sb.IntersectionObserver = class { constructor(fn) { show = value => fn([{ isIntersecting: value }]); } observe() {} };
      sb.MutationObserver = class { constructor(fn) { changeInert = fn; } observe() {} };
      sb.renderHomeStaff();
      show(true);
      const start = path();
      const [, x, y] = position();
      const motif = getLex("homeStaffMotif");
      timers.advance(5000);
      assert.notEqual(path(), start);
      assert.equal(position()[1], x);
      assert.notEqual(position()[2], y);
      assert.equal(getLex("homeStaffMotif"), motif);
      sb.renderHomeStaff(true);
      timers.advance(800);
      const during = path();
      sb.renderHomeStaff(true);
      assert.equal(path(), during, "erneutes Tippen setzt am sichtbaren Bild an");
      timers.advance(2300);
      assert.equal(getLex("homeStaffFrame"), 0);
      const after = path();
      timers.advance(500);
      assert.notEqual(path(), after);
      show(false);
      const paused = path();
      timers.advance(3000);
      assert.equal(path(), paused);
      assert.equal(getLex("homeStaffTimer"), 0);
      show(true);
      assert.equal(path(), paused);
      shell.inert = true;
      changeInert();
      assert.equal(getLex("homeStaffTimer"), 0);
      shell.inert = false;
      changeInert();
      sb.renderHomeStaff(true);
      motion.matches = true;
      changeMotion();
      assert.equal(getLex("homeStaffFrame"), 0);
      assert.equal(getLex("homeStaffTimer"), 0);
      const still = path();
      timers.advance(1000);
      assert.equal(path(), still);
      motion.matches = false;
      changeMotion();
      assert.ok(getLex("homeStaffTimer"));
      state.currentView = "tools";
      timers.advance(100);
      assert.equal(getLex("homeStaffTimer"), 0);
    });

  t.test("Startseite: Lichtreflex zählt sichtbare Ruhezeit, pausiert beim Scrollen und weicht dem Tippimpuls",
    { tier: "fast", lex: staffState }, ctx => {
      const { state, timers, dom } = setupDom(ctx);
      state.currentView = "home";
      sb.performance = { now: () => ctx.clock.now() };
      const notes = dom.el("heroStaffNotes").children;
      for (let i = 0; i < 4; i++) notes.push(createStubElement());
      const reflection = dom.el("heroStaffReflection");
      reflection.setAttribute("display", "none");
      const visible = () => reflection.getAttribute("display") !== "none";
      const position = () => dom.el("heroStaffWindow").getAttribute("transform");
      const elapsed = () => getLex("homeStaffReflectionMs");
      let scroll, show;
      dom.el("viewHome").addEventListener = (name, fn) => { if (name === "scroll") scroll = fn; };
      dom.el("heroStaff").closest = () => null;
      sb.IntersectionObserver = class { constructor(fn) { show = value => fn([{ isIntersecting: value }]); } observe() {} };
      sb.window.matchMedia = () => ({ matches: false, addEventListener() {} });
      getLex("homeStaffReflectionMs = null");
      sb.renderHomeStaff();
      show(true);
      const wait = -elapsed();
      assert.ok(wait >= 12000 && wait <= 20000);
      timers.advance(11500);
      assert.ok(!visible());
      show(false);
      timers.advance(90000);
      assert.equal(elapsed(), 11500 - wait);
      show(true);
      timers.advance(Math.ceil(wait) - 11500 + 3000);
      assert.ok(visible());
      const halfway = position();
      scroll();
      timers.advance(200);
      assert.equal(position(), halfway);
      timers.advance(300);
      assert.notEqual(position(), halfway);
      assert.equal(getLex("homeStaffFrame"), 0, "kein zusätzlicher Animationslauf");
      timers.advance(2800);
      assert.ok(!visible());
      assert.ok(-elapsed() >= 59800 && -elapsed() <= 90000);
      timers.advance(Math.ceil(-elapsed()) + 2900);
      assert.ok(visible());
      sb.renderHomeStaff(true);
      assert.ok(!visible());
      assert.ok(-elapsed() >= 60000 && -elapsed() <= 90000);
      sb.window.matchMedia = () => ({ matches: true });
      sb.renderHomeStaff();
      assert.equal(elapsed(), null);
      assert.ok(!visible());
    });

  t.test("Startseite: Eigene Wellen für die vier Bonusdesigns, sonst bleibt die Originalkurve",
    { tier: "fast" }, () => {
      const standard = sb.homeStaffMotion("waldlichtung");
      const concert = sb.homeStaffMotion("konzertsaal");
      const studio = sb.homeStaffMotion("analogstudio");
      for (const id of getLex("ALL_VALID_THEMES")) {
        if (!["konzertsaal", "analogstudio", "mitternacht", "klangkosmos"].includes(id)) {
          assert.equal(sb.homeStaffMotion(id), standard, id);
        }
      }
      const motif = { span: 220, crest: 135 };
      for (const ms of [0, 1750, 12400, 48000]) {
        const phase = 2 * Math.PI * (220 - motif.crest) / motif.span;
        const original = 106 - 4 * (0.78 * Math.cos(phase - 2 * Math.PI * ms / 20000)
          + 0.22 * Math.cos(phase / 1.6 - 2 * Math.PI * ms / 37000));
        assert.equal(sb.homeStaffHeight(motif, 220, sb.homeStaffWave(standard, ms)), original);
      }
      const beat = 60000 / 72;
      assert.equal(sb.homeStaffWave(studio, beat / 4).amplitude, 1.025);
      assert.equal(sb.homeStaffWave(studio, 3 * beat / 4).amplitude, 0.975);
      assert.equal(sb.homeStaffWave(studio, 5 * beat / 4).amplitude, 1.025);
      assert.equal(sb.homeStaffWave(studio, 0).span, 0.8);
      assert.equal(sb.homeStaffWave(concert, 0).span, 1.4);
      assert.ok(sb.homeStaffWave(concert, 3250).primary > 2 * Math.PI * 3250 / 28000);
      assert.ok(sb.homeStaffWave(concert, 9750).primary < 2 * Math.PI * 9750 / 28000);
      const echo = sb.homeStaffTap(studio, 360, 0.61);
      assert.ok(echo(180) > 0.20 && echo(180) < 0.25);
      assert.ok(echo(180) > echo(220) && echo(180) < echo(280));
      assert.ok(sb.homeStaffTap(concert, 360, 0.5)(240) > sb.homeStaffTap(standard, 360, 0.5)(240));
    });

  t.test("Startseite: Jazz gleitet im Swing, der Klangkosmos hebt und senkt sich über 80 Sekunden",
    { tier: "fast" }, () => {
      const jazz = sb.homeStaffMotion("mitternacht");
      const cosmos = sb.homeStaffMotion("klangkosmos");
      assert.equal(jazz.span, 1.15);
      assert.equal(cosmos.span, 1.6);
      assert.ok(sb.homeStaffSwing(875) > 875 && sb.homeStaffSwing(2625) < 2625);
      assert.equal(sb.homeStaffSwing(7000), 7000);
      for (let ms = 50; ms <= 7000; ms += 50) {
        const step = sb.homeStaffSwing(ms) - sb.homeStaffSwing(ms - 50);
        assert.ok(step > 47 && step < 53, "Swing bleibt innerhalb von 6 %");
        assert.equal(sb.homeStaffWave(jazz, ms).amplitude, 1);
      }
      const center = t => sb.homeStaffTap(jazz, 360, t)(180);
      assert.ok(center(0.34) > 0.85 && center(0.61) < 0.05);
      assert.ok(center(0.79) > 0.4 && center(0.79) < 0.5);
      assert.ok(sb.homeStaffWave(cosmos, 20000).amplitude > 1.07);
      assert.ok(sb.homeStaffWave(cosmos, 60000).amplitude < 0.81);
      assert.equal(sb.homeStaffWave(cosmos, 80000).amplitude, sb.homeStaffWave(cosmos, 0).amplitude);
      assert.ok(sb.homeStaffTap(cosmos, 360, 0.5)(260) > 0.4);
    });

  t.test("Startseite: Reflex, Tipp und Fortschrittsnote folgen dem Design und stoppen bei reduzierter Bewegung",
    { tier: "fast", lex: staffState }, ctx => {
      const { state, timers, dom } = setupDom(ctx);
      state.currentView = "home";
      sb.performance = { now: () => ctx.clock.now() };
      const motion = { matches: false };
      sb.window.matchMedia = () => motion;
      sb.storePracticeStatsChoice(true);
      getLex("homeStaffVisibilityObserver = {}");
      getLex("homeStaffInView = true");
      const notes = dom.el("heroStaffNotes").children;
      for (let i = 0; i < 4; i++) notes.push(createStubElement());
      const halos = dom.el("heroStaffHalos").children;
      for (let i = 0; i < 3; i++) halos.push(createStubElement());
      const cool = dom.el("heroStaffCoolHalos").children;
      for (let i = 0; i < 3; i++) cool.push(createStubElement());
      for (const [theme, tap, duration, band, ink] of [
        ["konzertsaal", 3000, 8000, "Band", "Ink"], ["analogstudio", 2000, 5000, "Trail", "Ink"],
        ["mitternacht", 2700, 7000, "Band", "Honey"], ["klangkosmos", 4000, 10000, "Band", "Aurora"],
        ["waldlichtung", 2200, 6000, "Band", "Ink"]
      ]) {
        sb.document.documentElement.dataset.theme = theme;
        motion.matches = false;
        const stats = state.profile.achievements.stats;
        stats.practiceDaySeconds[sb.getLocalDateKey()] = 0;
        getLex("homeStaffReflectionMs = -100");
        sb.refreshHomeStaff();
        assert.equal(dom.el("heroStaffWindow").getAttribute("fill"), "url(#heroStaff" + band + ")");
        assert.equal(dom.el("heroStaffReflectionLines").getAttribute("stroke"), "url(#heroStaff" + ink + ")");
        timers.advance(duration);
        assert.equal(dom.el("heroStaffReflection").getAttribute("display"), null);
        timers.advance(150);
        assert.equal(dom.el("heroStaffReflection").getAttribute("display"), "none");
        sb.renderHomeStaff(true);
        timers.advance(tap - 50);
        assert.ok(getLex("homeStaffFrame"));
        timers.advance(100);
        assert.equal(getLex("homeStaffFrame"), 0);
        sb.addPracticeDaySeconds(stats, 60);
        timers.advance(2000);
        const opacity = Number(notes[1].getAttribute("opacity"));
        assert.ok(theme === "konzertsaal" ? opacity < 0.4 : opacity === 0.5);
        const glow = Number(halos[0].getAttribute("opacity"));
        if (theme === "klangkosmos") {
          assert.ok(glow < 0.2 && Number(cool[0].getAttribute("opacity")) > 0.8);
          timers.advance(800);
          assert.equal(Number(cool[0].getAttribute("opacity")), 0);
          assert.ok(Number(halos[0].getAttribute("opacity")) > 0.8);
        } else {
          assert.equal(Number(cool[0].getAttribute("opacity")), 0);
          assert.ok(["analogstudio", "mitternacht"].includes(theme) ? glow > 0 && glow < 0.8 : glow === 1);
        }
        motion.matches = true;
        sb.refreshHomeStaff();
        assert.equal(getLex("homeStaffFrame"), 0);
        assert.equal(getLex("homeStaffTimer"), 0);
        assert.equal(notes[1].getAttribute("opacity"), "1");
        assert.equal(dom.el("heroStaffLight").getAttribute("opacity"), "0");
      }
    });

  t.test("Klangkosmos: Mehrere neue Noten wechseln nacheinander von Eisblau zu Sternengold",
    { tier: "fast" }, ctx => {
      const { dom } = setupDom(ctx);
      const gold = dom.el("heroStaffHalos").children;
      const ice = dom.el("heroStaffCoolHalos").children;
      for (let i = 0; i < 3; i++) {
        gold.push(createStubElement());
        ice.push(createStubElement());
      }
      const arrival = { first: 1, last: 3, elapsed: 2450 };
      const light = sb.createHomeStaffLight(arrival, 100, sb.homeStaffMotion("klangkosmos"));
      for (let i = 1; i <= 3; i++) light.noteGrowth(i, 180 + i * 100, 106);
      const opacity = el => Number(el.getAttribute("opacity"));
      assert.ok(opacity(gold[0]) > opacity(ice[0]));
      assert.ok(opacity(gold[1]) < opacity(ice[1]));
      assert.equal(opacity(gold[2]), 0);
      assert.ok(opacity(ice[2]) > 0);
      assert.equal(ice[2].getAttribute("transform"), gold[2].getAttribute("transform"));
    });

  t.test("Startseite: Notenlinien füllen breite Ansichten, das Handy bleibt bei 360 Einheiten",
    { tier: "fast", lex: staffState }, ctx => {
      const { state, dom } = setupDom(ctx);
      state.currentView = "home";
      const notes = dom.el("heroStaffNotes").children;
      for (let i = 0; i < 4; i++) notes.push(createStubElement());
      let resize;
      getLex("homeStaffObserver = null"); // andere Tests öffnen die Startseite schon vorher
      const original = sb.ResizeObserver;
      sb.ResizeObserver = class { constructor(fn) { resize = width => fn([{ contentRect: { width } }]); } observe() {} };
      try {
        sb.renderHomeStaff();
        const viewBox = () => dom.el("heroStaff").getAttribute("viewBox");
        const end = () => Number(dom.el("heroStaffCurve").getAttribute("d").match(/ T(\d+) /)[1]);
        const phone = dom.el("heroStaffCurve").getAttribute("d");
        for (const width of [0, 220, 363, 380]) {
          resize(width);
          assert.equal(viewBox(), "0 0 360 120", width + " px");
          assert.equal(dom.el("heroStaffCurve").getAttribute("d"), phone);
        }
        for (const width of [420, 560, 677, 900]) {
          resize(width);
          const units = Number(viewBox().split(" ")[2]);
          assert.equal(units, Math.round(width * 360 / 380));
          assert.ok(end() >= units, "Linie endet vor dem Rand bei " + width + " px");
          for (const note of notes) {
            if (note.getAttribute("opacity") !== "1") continue;
            const x = Number(note.getAttribute("transform").match(/translate\((\d+) /)[1]);
            assert.ok(x <= units - 60, "Note zu nah am Rand bei " + width + " px");
          }
        }
        resize(363);
        assert.equal(dom.el("heroStaffCurve").getAttribute("d"), phone);
      } finally {
        sb.ResizeObserver = original;
      }
    });

  t.test("Startseite: ein Lichtimpuls für neue Noten, auch nach mehreren Schwellen und einer Pause",
    { tier: "fast", lex: staffState }, ctx => {
      const { state, timers, dom } = setupDom(ctx);
      sb.performance = { now: () => ctx.clock.now() };
      sb.window.matchMedia = () => ({ matches: false });
      sb.storePracticeStatsChoice(true);
      const stats = state.profile.achievements.stats;
      const notes = dom.el("heroStaffNotes").children;
      const halos = dom.el("heroStaffHalos").children;
      for (let i = 0; i < 4; i++) notes.push(createStubElement());
      for (let i = 0; i < 3; i++) halos.push(createStubElement());
      const alpha = el => Number(el.getAttribute("opacity"));
      const light = dom.el("heroStaffLight");
      const sweep = dom.el("heroStaffSweep");
      getLex("homeStaffVisibilityObserver = {}");
      getLex("homeStaffInView = false");
      state.currentView = "exercise";
      sb.addPracticeDaySeconds(stats, 59);
      assert.equal(getLex("homeStaffArrival"), null);
      sb.addPracticeDaySeconds(stats, 1);
      timers.advance(5000);
      state.currentView = "home";
      sb.renderHomeStaff();
      assert.equal(alpha(notes[1]), 0);
      assert.equal(getLex("homeStaffFrame"), 0);
      getLex("homeStaffInView = true");
      sb.refreshHomeStaff();
      const reflection = dom.el("heroStaffReflection");
      const wait = -getLex("homeStaffReflectionMs");
      assert.ok(wait >= 60000 && wait <= 90000);
      timers.advance(400);
      assert.equal(getLex("homeStaffReflectionMs"), -wait);
      assert.equal(reflection.getAttribute("display"), "none");
      assert.equal(alpha(sweep), 0);
      timers.advance(650);
      assert.ok(alpha(sweep) > 0);
      assert.equal(alpha(notes[1]), 0);
      timers.advance(950);
      assert.ok(alpha(notes[1]) > 0.45 && alpha(notes[1]) < 0.55);
      assert.match(notes[1].getAttribute("transform"), /scale\(0\./);
      assert.ok(alpha(halos[0]) > 0.9);
      sb.clearHomeStaffAnimation();
      timers.advance(5000);
      sb.refreshHomeStaff();
      assert.ok(alpha(notes[1]) > 0.45 && alpha(notes[1]) < 0.55);
      timers.advance(1000);
      assert.equal(alpha(notes[1]), 1);
      assert.ok(alpha(halos[0]) > 0 && alpha(halos[0]) < 1);
      timers.advance(1100);
      assert.equal(alpha(light), 0);
      assert.equal(getLex("homeStaffArrival"), null);
      sb.refreshHomeStaff();
      assert.equal(alpha(light), 0);
      assert.equal(alpha(notes[1]), 1);
      state.currentView = "exercise";
      sb.addPracticeDaySeconds(stats, 240);
      sb.addPracticeDaySeconds(stats, 600);
      state.currentView = "home";
      sb.refreshHomeStaff();
      timers.advance(1600);
      assert.equal(alpha(notes[1]), 1);
      assert.ok(alpha(notes[2]) > 0);
      assert.equal(alpha(notes[3]), 0);
      timers.advance(3000);
      assert.equal(alpha(light), 0);
      assert.ok(notes.every(note => alpha(note) === 1));
    });

  t.test("Startseite: keine Lichtimpulse nach Import, bei reduzierter Bewegung oder ohne Fortschrittshinweise",
    { tier: "fast", lex: staffState }, ctx => {
      const { state, dom } = setupDom(ctx);
      state.currentView = "home";
      sb.storePracticeStatsChoice(true);
      const stats = state.profile.achievements.stats;
      const notes = dom.el("heroStaffNotes").children;
      for (let i = 0; i < 4; i++) notes.push(createStubElement());
      stats.practiceDaySeconds[sb.getLocalDateKey()] = 60;
      sb.renderHomeStaff();
      assert.equal(notes[1].getAttribute("opacity"), "1");
      assert.equal(getLex("homeStaffArrival"), null);
      sb.window.matchMedia = () => ({ matches: true });
      sb.addPracticeDaySeconds(stats, 240);
      assert.equal(notes[2].getAttribute("opacity"), "1");
      assert.equal(getLex("homeStaffArrival"), null);
      sb.window.matchMedia = () => ({ matches: false });
      state.profile.showProgressHints = false;
      sb.addPracticeDaySeconds(stats, 600);
      assert.equal(getLex("homeStaffArrival"), null);
    });

  t.test("Notenzahl: aktive Minuten heute, keine alten Daten bei ausgeschalteter Statistik, Wechsel um Mitternacht",
    { tier: "fast", lex: staffState }, ctx => {
      const { state, dom, timers } = setupDom(ctx);
      state.currentView = "home";
      state.profile.showProgressHints = true;
      ctx.clock.set(new Date(2026, 9, 25, 23, 59, 59).getTime());
      const day = sb.getLocalDateKey(ctx.clock.now());
      const stats = state.profile.achievements.stats;
      stats.practiceDaySeconds[day] = 900;
      const staff = dom.el("heroStaff");
      const notes = dom.el("heroStaffNotes").children;
      for (let i = 0; i < 4; i++) notes.push(createStubElement());
      const visible = () => notes.filter(note => note.getAttribute("opacity") === "1").length;
      sb.renderHomeStaff();
      assert.equal(visible(), getLex("homeStaffMotif").count);
      assert.equal(staff.getAttribute("aria-label"), null);
      sb.storePracticeStatsChoice(true);
      for (const [seconds, count] of [[0, 1], [59, 1], [60, 2], [299, 2], [300, 3], [899, 3], [900, 4], [5000, 4]]) {
        stats.practiceDaySeconds[day] = seconds;
        sb.refreshHomeStaff();
        assert.equal(visible(), count, seconds + " Sekunden");
        assert.equal(staff.getAttribute("aria-hidden"), count === 1 ? "true" : null);
        if (count > 1) assert.ok(staff.getAttribute("aria-label").includes(["eine Minute", "5 Minuten", "15 Minuten"][count - 2]));
      }
      state.settings.language = "ar";
      for (const [seconds, time] of [[60, "دقيقة واحدة"], [300, "5 دقائق"], [900, "15 دقيقة"]]) {
        stats.practiceDaySeconds[day] = seconds;
        sb.refreshHomeStaff();
        assert.ok(staff.getAttribute("aria-label").includes(time));
      }
      state.profile.showProgressHints = false;
      sb.refreshHomeStaff();
      assert.equal(visible(), getLex("homeStaffMotif").count);
      assert.equal(staff.getAttribute("aria-label"), null);
      state.profile.showProgressHints = true;
      sb.refreshHomeStaff();
      assert.equal(visible(), 4);
      timers.advance(1100);
      assert.equal(visible(), 1);
      assert.equal(staff.getAttribute("aria-label"), null);
      assert.deepEqual(Object.keys(stats.practiceDaySeconds), [day]);
    });

  t.test("Barrierefreiheit: Ansagen ziehen in den offenen Dialog um, Toast und Ergebnis verdrängen sich nicht",
    { tier: "fast", lex: ["_appToastFadeTimer", "_appToastHideTimer"] }, (ctx) => {
      // .app-shell ist bei offenem Dialog inert: Beide Bereiche müssen direkt im body stehen
      const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8")
        .replace(/<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>/gi, "");
      const parentTag = (id) => {
        const stack = [];
        for (const [tag, close, name] of html.matchAll(/<(\/?)([a-z][\w-]*)\b[^>]*>/gi)) {
          if (tag.includes(`id="${id}"`)) return stack[stack.length - 1];
          if (close) stack.length = Math.max(0, stack.lastIndexOf(name));
          else if (!tag.endsWith("/>") && !/^(input|br|img|hr|meta|link|source)$/.test(name)) stack.push(name);
        }
        return null;
      };
      for (const id of ["a11yAnnouncer", "a11yToastAnnouncer", "a11yMomentAnnouncer", "a11yNotationAnnouncer"]) assert.strictEqual(parentTag(id), "body", `#${id} liegt nicht direkt im body`);
      // Der Umzug erkennt offene Dialoge an genau diesen Attributen auf dem Element, das verborgen wird
      for (const id of Object.values(getLex("MODAL_BACKDROP_IDS"))) {
        assert.match((html.match(new RegExp(`<div id="${id}"[^>]*>`)) || [""])[0], /role="dialog" aria-modal="true"/, `#${id}: role/aria-modal fehlt`);
      }

      const { dom, timers } = setupDom(ctx);
      const host = () => {
        const el = createStubElement();
        el.appendChild = (child) => { child.parentElement = el; return child; };
        return el;
      };
      const body = host();
      const dialog = host();
      let openDialogs = [];
      sb.document.body = body;
      sb.document.querySelectorAll = (sel) => (sel.includes('[aria-modal="true"]') ? openDialogs : []);
      const result = dom.el("a11yAnnouncer");
      const toast = dom.el("a11yToastAnnouncer");
      result.parentElement = toast.parentElement = body;

      sb.announceForScreenReader("Richtig: V");
      sb.showAppToast("Block geschafft");
      timers.advance(60);
      assert.deepStrictEqual([result.textContent, toast.textContent], ["Richtig: V", "Block geschafft"], "Ergebnis und Toast gleichzeitig");
      sb.announceForScreenReader("Richtig: V");
      assert.strictEqual(result.textContent, "", "gleiche Ansage wird erst geleert, sonst liest sie niemand erneut vor");
      sb.announceForScreenReader("Noch nicht: IV");
      timers.advance(60);
      assert.strictEqual(result.textContent, "Noch nicht: IV", "die letzte Ansage gewinnt");

      openDialogs = [host(), dialog];
      sb.showAppToast("Kopiert");
      timers.advance(60);
      assert.deepStrictEqual([toast.parentElement === dialog, toast.textContent], [true, ""], "Umzug in den obersten offenen Dialog, dort kurz warten");
      timers.advance(180);
      assert.strictEqual(toast.textContent, "Kopiert");
      // Derselbe Klick schließt den Dialog erst nach dem Toast (z. B. gesperrter Hausaufgaben-Link)
      sb.showAppToast("Gelöscht", "success", 3400, { actionLabel: "Rückgängig", onAction() {} });
      openDialogs = [];
      timers.advance(240);
      assert.deepStrictEqual([toast.parentElement === body, toast.textContent], [true, "Gelöscht Rückgängig"], "zurück im body, mit Aktion");
      timers.advance(9000);
      assert.strictEqual(toast.textContent, "", "ausgeblendeter Toast bleibt nicht im Bereich stehen");
    });

  t.test("Modals: jedes Fenster öffnet exklusiv, sperrt den Hintergrund (inert, aria-hidden), fokussiert den Dialog und gibt den Fokus zurück",
    { tier: "fast", lex: ["_modalA11yOpenName", "_modalReturnFocusEl"] }, (ctx) => {
      const { dom, shell } = setupDom(ctx);
      const ids = getLex("MODAL_BACKDROP_IDS");
      const names = Object.keys(ids);
      assert.ok(names.length >= 12, `nur ${names.length} Modals`);
      const problems = [];
      names.forEach((name, i) => {
        const trigger = focusable();
        sb.document.activeElement = trigger;
        sb.setModalVisibility(name);
        if (sb.getOpenModalName() !== name) problems.push(`${name}: getOpenModalName() = ${sb.getOpenModalName()}`);
        for (const [key, id] of Object.entries(ids)) {
          const backdrop = dom.el(id);
          const open = !backdrop.classList.contains("modal-hidden");
          if (open !== (key === name)) problems.push(`${name}: ${id} ${open ? "offen" : "verborgen"}`);
          if (backdrop.getAttribute("aria-hidden") !== (key === name ? "false" : "true")) problems.push(`${name}: ${id} aria-hidden=${backdrop.getAttribute("aria-hidden")}`);
        }
        if (shell.inert !== true) problems.push(`${name}: .app-shell nicht inert`);
        if (dom.el("appBottomBar").inert !== true) problems.push(`${name}: untere Leiste nicht inert`);
        const dialog = dom.el(ids[name]).querySelector(".modal-dialog");
        if (dialog.getAttribute("tabindex") !== "-1") problems.push(`${name}: Dialog ohne tabindex=-1`);

        // Modal → Modal: der Fokus kehrt am Ende trotzdem zum ursprünglichen Auslöser zurück
        const other = names[(i + 1) % names.length];
        sb.document.activeElement = dialog;
        sb.setModalVisibility(other);
        if (sb.getOpenModalName() !== other) problems.push(`${name} → ${other}: Wechsel fehlgeschlagen`);
        sb.setModalVisibility(null);
        if (sb.getOpenModalName() !== null) problems.push(`${name}: nach Schließen noch ${sb.getOpenModalName()} offen`);
        if (shell.inert !== false || dom.el("appBottomBar").inert !== false) problems.push(`${name}: Hintergrund bleibt inert`);
        if (trigger.focusCalls !== 1) problems.push(`${name}: Fokus ${trigger.focusCalls}× an den Auslöser zurückgegeben`);
        if (Object.values(ids).some(id => dom.el(id).getAttribute("aria-hidden") !== "true")) problems.push(`${name}: aria-hidden nach Schließen nicht überall true`);
      });

      // Verborgener oder entfernter Auslöser bekommt den Fokus nicht zurück
      const hiddenTrigger = focusable({ closest: (sel) => (/\.hidden|\.modal-hidden|\[inert\]/.test(sel) ? createStubElement() : null) });
      sb.document.activeElement = hiddenTrigger;
      sb.setModalVisibility("about");
      sb.setModalVisibility(null);
      const detached = focusable({ isConnected: false });
      sb.document.activeElement = detached;
      sb.setModalVisibility("settings");
      sb.setModalVisibility(null);
      if (hiddenTrigger.focusCalls || detached.focusCalls) problems.push("verborgener/entfernter Auslöser bekam den Fokus zurück");
      assert.deepStrictEqual(problems, [], problems.join("\n"));
    });

  t.test("Android-„Zurück“: Onboarding → Modal (Unter-Ansicht zuerst) → Pillen-Fenster → Tutorial → Prüfungs-Abbruch → Rückweg → App minimieren",
    { tier: "fast", lex: ["_modalA11yOpenName", "_modalReturnFocusEl"] }, (ctx) => {
      const scenarios = [];
      const run = (label, arrange, expectFn) => scenarios.push({ label, arrange, expectFn });

      run("Onboarding mit offenem Lade-Fenster → nur Fenster zu", ({ dom }) => {
        dom.el("welcomeOnboarding").classList.remove("hidden");
        getLex("_welcomeOnboardingState").currentStep = 2;
        sb.setModalVisibility("profileImport");
      }, ({ dom, calls }) => {
        assert.strictEqual(sb.getOpenModalName(), null);
        assert.ok(!dom.el("welcomeOnboarding").classList.contains("hidden"), "Assistent bleibt offen");
        assert.strictEqual(calls.goToWelcomeStep.length, 0);
      });
      run("Onboarding Schritt 2 → Schritt 1", ({ dom }) => {
        dom.el("welcomeOnboarding").classList.remove("hidden");
        getLex("_welcomeOnboardingState").currentStep = 2;
      }, ({ calls }) => assert.deepStrictEqual(calls.goToWelcomeStep.map(a => a[0]), [1]));
      run("Onboarding Schritt 0 → App minimieren", ({ dom }) => {
        dom.el("welcomeOnboarding").classList.remove("hidden");
        getLex("_welcomeOnboardingState").currentStep = 0;
      }, ({ calls }) => assert.strictEqual(calls.minimize.length, 1));
      run("Einstellungen mit Unter-Ansicht → nur Unter-Ansicht zu", () => {
        sb.setModalVisibility("settings");
        sb.isSettingsSubViewOpen = () => true;
      }, ({ calls }) => {
        assert.strictEqual(calls.closeSettingsSubView.length, 1);
        assert.strictEqual(sb.getOpenModalName(), "settings", "Einstellungen bleiben offen");
      });
      run("Über-Fenster mit Rechtstext → nur Unterseite zu", () => {
        sb.setModalVisibility("about");
        sb.isAboutSubPaneOpen = () => true;
      }, ({ calls }) => {
        assert.strictEqual(calls.closeAboutSubPane.length, 1);
        assert.strictEqual(sb.getOpenModalName(), "about");
      });
      run("Modal offen → Modal zu, Ansicht bleibt", ({ state }) => {
        state.currentView = "space";
        sb.setModalVisibility("accountSheet");
      }, ({ state, calls }) => {
        assert.strictEqual(sb.getOpenModalName(), null);
        assert.strictEqual(state.currentView, "space");
        assert.strictEqual(calls.switchView.length, 0);
      });
      run("Pillen-Fenster offen → zu, Übung bleibt", ({ state, dom }) => {
        state.currentView = "exercise";
        dom.el("inlineBpmPopover").classList.remove("hidden");
      }, ({ dom, calls }) => {
        assert.ok(dom.el("inlineBpmPopover").classList.contains("hidden"));
        assert.strictEqual(calls.switchView.length, 0);
        assert.strictEqual(calls.requestExamAbort.length, 0);
      });
      run("Übungs-Tutorial offen → Tutorial zu", ({ state }) => {
        state.currentView = "exercise";
        sb.dismissExerciseTutorialByUser = () => { calls_.tutorial++; return true; };
      }, ({ calls }) => {
        assert.strictEqual(calls_.tutorial, 1);
        assert.strictEqual(calls.switchView.length, 0);
      });
      run("Abbruch-Banner der Prüfung offen → Abbruch zurücknehmen", ({ state, dom }) => {
        state.currentView = "exercise";
        state.exam = { active: true };
        dom.el("examAbortConfirmBanner").classList.remove("hidden");
      }, ({ calls }) => {
        assert.strictEqual(calls.cancelExamAbort.length, 1);
        assert.strictEqual(calls.requestExamAbort.length, 0);
      });
      run("laufende Prüfung → Abbruch anfragen statt verlassen", ({ state }) => {
        state.currentView = "exercise";
        state.exam = { active: true };
      }, ({ calls }) => {
        assert.strictEqual(calls.requestExamAbort.length, 1);
        assert.strictEqual(calls.switchView.length, 0);
      });
      run("Metronom (aus Übung geöffnet) → zurück in die Übung", ({ state }) => {
        state.currentView = "metronome";
        state.metronomeReturnView = "exercise";
      }, ({ calls }) => assert.deepStrictEqual(calls.switchView.map(a => a[0]), ["exercise"]));
      run("Startseite → App minimieren", ({ state }) => {
        state.currentView = "home";
      }, ({ calls }) => {
        assert.strictEqual(calls.minimize.length, 1);
        assert.strictEqual(calls.switchView.length, 0);
      });

      const calls_ = { tutorial: 0 };
      const welcomeState = getLex("_welcomeOnboardingState"); // const-Objekt: Schritt von Hand zurücksetzen
      const savedStep = welcomeState.currentStep;
      for (const sc of scenarios) {
        welcomeState.currentStep = savedStep;
        ctx.isolate(() => {
          const env = setupDom(ctx);
          calls_.tutorial = 0;
          const calls = {
            goToWelcomeStep: spy("goToWelcomeStep"),
            closeSettingsSubView: spy("closeSettingsSubView"),
            closeAboutSubPane: spy("closeAboutSubPane"),
            switchView: spy("switchView"),
            cancelExamAbort: spy("cancelExamAbort"),
            requestExamAbort: spy("requestExamAbort"),
            minimize: []
          };
          sb.isSettingsSubViewOpen = () => false;
          sb.isAboutSubPaneOpen = () => false;
          sb.dismissExerciseTutorialByUser = () => false;
          sb.window.Capacitor = { Plugins: { App: { minimizeApp: () => { calls.minimize.push(1); return Promise.resolve(); } } } };
          sc.arrange(env);
          let handled;
          try { handled = sb.handleNativeBackButton(); } catch (err) { throw new Error(`${sc.label}: ${err.message}`); }
          assert.strictEqual(handled, true, `${sc.label}: Rückgabe ${handled}`);
          try { sc.expectFn({ ...env, calls }); } catch (err) { err.message = `${sc.label}: ${err.message}`; throw err; }
        });
      }
      welcomeState.currentStep = savedStep;
    });

  t.test("Rückwege: jede Unteransicht mit eigener Rücksprung-Ansicht wird von navigateBackFromUI beachtet (mit Standard-Rückfall)", { tier: "fast" }, (ctx) => {
    const src = NAV_SRC();
    const body = functionBody(src, "navigateBackFromUI");
    const pairs = [];
    const re = /state\.currentView === "([\w-]+)"\) \{\s*(?:\/\/[^\n]*\s*)*switchView\(state\.(\w+ReturnView) \|\| "([\w-]+)"/g;
    let m;
    while ((m = re.exec(body)) !== null) pairs.push({ view: m[1], prop: m[2], fallback: m[3] });
    // Jede im Code genutzte Rücksprung-Eigenschaft muss im Rückweg vorkommen
    const used = new Set();
    for (const f of fs.readdirSync(path.join(ROOT, "js"))) {
      if (!f.endsWith(".js")) continue;
      for (const mm of fs.readFileSync(path.join(ROOT, "js", f), "utf8").matchAll(/state\.(\w+ReturnView)\b/g)) used.add(mm[1]);
    }
    const covered = new Set(pairs.map(p => p.prop));
    const missing = [...used].filter(p => !covered.has(p) && p !== "exerciseReturnView").concat(covered.has("exerciseReturnView") ? [] : ["exerciseReturnView"]);
    assert.deepStrictEqual(missing, [], `Rücksprung-Eigenschaften ohne Rückweg: ${missing.join(", ")}`);
    assert.ok(pairs.length >= 13, `nur ${pairs.length} Rückwege erkannt`);

    const problems = [];
    for (const { view, prop, fallback } of pairs) {
      ctx.isolate(() => {
        const { state } = setupDom(ctx);
        const calls = spy("switchView");
        state.currentView = view;
        const sentinel = fallback === "knowledge" ? "space" : "knowledge";
        state[prop] = sentinel;
        sb.navigateBackFromUI();
        const call = calls[0];
        if (!call || call[0] !== sentinel || !call[1] || call[1].skipHistoryPush !== true) problems.push(`${view}: ${JSON.stringify(call)} statt ${sentinel}`);
        if (view === "knowledge-detail" && call && call[1].preserveBpm !== false) problems.push("knowledge-detail: preserveBpm bei Rückkehr ins Wissen");
        calls.length = 0;
        state[prop] = null;
        sb.navigateBackFromUI();
        if (!calls[0] || calls[0][0] !== fallback) problems.push(`${view}: ohne ${prop} → ${calls[0] && calls[0][0]} statt ${fallback}`);
        if (view === "knowledge-detail") {
          calls.length = 0;
          state[prop] = "exercise";
          sb.navigateBackFromUI();
          if (!calls[0] || calls[0][1].preserveBpm !== true) problems.push("knowledge-detail → Übung: Tempo wird zurückgesetzt");
        }
      });
    }
    assert.deepStrictEqual(problems, [], problems.join("\n"));
  });

  t.test("Kombi-Prüfungen: Zurück (Knopf, Geste/Verlauf & ohne Verlauf) führt erst zur vorherigen Prüfungsübersicht, dann zur Kategorie",
    { tier: "fast" }, (ctx) => {
      const { state, dom } = setupDom(ctx);
      const histState = getLex("appHistoryState");
      const savedHist = { idx: histState.idx, isApplying: histState.isApplying };
      try {
      const historyStack = [];
      let historyPos = -1;
      const pushOrReplace = (snap, replace) => {
        if (replace && historyPos >= 0) historyStack[historyPos] = snap;
        else {
          historyStack.splice(historyPos + 1);
          historyStack.push(snap);
          historyPos = historyStack.length - 1;
        }
        sb.window.history.state = historyStack[historyPos];
      };
      sb.window.history = {
        state: null,
        pushState(snap) { pushOrReplace(snap, false); },
        replaceState(snap) { pushOrReplace(snap, true); },
        back() {
          if (historyPos <= 0) return;
          historyPos -= 1;
          sb.window.history.state = historyStack[historyPos];
          sb.applyHistorySnapshot(historyStack[historyPos]);
        },
        forward() {
          if (historyPos >= historyStack.length - 1) return;
          historyPos += 1;
          sb.window.history.state = historyStack[historyPos];
          sb.applyHistorySnapshot(historyStack[historyPos]);
        }
      };
      histState.idx = 0;
      histState.isApplying = false;
      sb.replaceAppHistory(null);

      // Echter Weg: Startseite → Kategorie (Intervalle) → Prüfungsübersicht (Intervalle) → Kombi-Prüfungen
      const catCalls = spy("openCategoryPage", (cat) => {
        state.activeCategory = cat;
        state.activeCategorySection = null;
        sb.switchView("category", { skipHistoryPush: true });
      });
      state.activeCategory = "interval";
      sb.switchView("category");
      sb.openExamSetupPage("interval");
      const viewExam = dom.el("viewExamSetup");
      viewExam.scrollTop = 340;
      sb.openExamSetupPage("mixed");

      assert.strictEqual(state.currentView, "exam-setup");
      assert.strictEqual(state.examSetupCategory, "mixed");
      assert.strictEqual(state.examSetupReturnCategory, "interval");
      assert.strictEqual(viewExam.scrollTop, 0, "Wechsel zu Kombi-Prüfungen beginnt oben");
      assert.strictEqual(historyStack.length, 4, "Kombi-Prüfungen legt eigenen Verlaufseintrag an");
      assert.strictEqual(historyStack[2].examSetupCategory, "interval");
      assert.strictEqual(historyStack[3].examSetupCategory, "mixed");
      assert.strictEqual(historyStack[3].examSetupReturnCategory, "interval");

      // 1. Zurück (Kopfzeilen-Knopf / Android-Zurück-Taste) → vorherige Prüfungsübersicht (Intervalle), nicht Kategorie
      assert.strictEqual(sb.handleNativeBackButton(), true);
      assert.strictEqual(state.currentView, "exam-setup");
      assert.strictEqual(state.examSetupCategory, "interval");
      assert.strictEqual(state.examSetupReturnCategory, null);
      assert.strictEqual(catCalls.length, 0, "erster Schritt zurück darf nicht direkt in die Übungsübersicht springen");

      // Vorwärts im Browserverlauf → wieder Kombi-Prüfungen
      sb.window.history.forward();
      assert.strictEqual(state.currentView, "exam-setup");
      assert.strictEqual(state.examSetupCategory, "mixed");
      assert.strictEqual(state.examSetupReturnCategory, "interval");

      // Zurück über navigateBackFromUI → wieder Prüfungsübersicht (Intervalle), zweites Zurück → Kategorie
      sb.navigateBackFromUI();
      assert.strictEqual(state.currentView, "exam-setup");
      assert.strictEqual(state.examSetupCategory, "interval");
      sb.navigateBackFromUI();
      assert.strictEqual(catCalls.length, 1);
      assert.strictEqual(catCalls[0][0], "interval");

      // Rückfall ohne History-API: erst zur gemerkten Prüfungsübersicht, ohne Herkunft auf die Startseite
      sb.window.history = null;
      histState.idx = 0;
      catCalls.length = 0;
      sb.openExamSetupPage("chords");
      sb.openExamSetupPage("mixed");
      assert.strictEqual(state.examSetupReturnCategory, "chords");
      sb.navigateBackFromUI();
      assert.strictEqual(state.currentView, "exam-setup");
      assert.strictEqual(state.examSetupCategory, "chords");
      assert.strictEqual(state.examSetupReturnCategory, null);
      sb.navigateBackFromUI();
      assert.strictEqual(catCalls.length, 1);
      assert.strictEqual(catCalls[0][0], "chords");

      // Direkt ohne vorherige Prüfungsübersicht geöffnete Kombi-Prüfungen fallen ohne Verlauf weiter auf Startseite zurück
      sb.switchView("home", { skipHistoryPush: true });
      sb.openExamSetupPage("mixed");
      assert.strictEqual(state.examSetupReturnCategory, null);
      sb.navigateBackFromUI();
      assert.strictEqual(state.currentView, "home");
      } finally {
        histState.idx = savedHist.idx;
        histState.isApplying = savedHist.isApplying;
      }
    });

  t.test("Nachgeladene Ansichten: erst nach Erfolg freigeben, Fehler vor Ort wiederholen, späte Antwort ignorieren",
    { tier: "fast" }, async (ctx) => {
      const { state, dom } = setupDom(ctx);
      state.currentView = "home";
      const pending = [];
      spy("isLazyModuleLoaded", () => false);
      const loads = spy("ensureLazyModuleLoaded", () => new Promise(resolve => pending.push(resolve)));
      const renders = spy("renderLazyViewAfterLoad");
      let retry;
      sb.document.createElement = tag => {
        const el = looseEl();
        if (tag === "button") {
          el.matches = () => false;
          el.addEventListener = (name, fn) => { if (name === "click") retry = fn; };
        }
        return el;
      };
      spy("focusViewStart");
      const view = dom.el("viewFretboard");
      sb.switchView("fretboard", { animate: false });
      assert.equal(loads[0][0], "freeplay");
      assert.ok(view.classList.contains("lazy-view-pending"));
      pending.shift()(false);
      await new Promise(setImmediate);
      assert.ok(view.classList.contains("lazy-view-pending"));
      assert.equal(renders.length, 0);
      assert.equal(typeof retry, "function");
      retry();
      pending.shift()(true);
      await new Promise(setImmediate);
      assert.ok(!view.classList.contains("lazy-view-pending"));
      assert.deepEqual(renders, [["fretboard"]]);

      sb.switchView("metronome", { animate: false });
      assert.ok(dom.el("viewMetronome").classList.contains("lazy-view-pending"));
      sb.switchView("home", { animate: false });
      pending.shift()(true);
      await new Promise(setImmediate);
      assert.equal(state.currentView, "home");
      assert.equal(renders.length, 1);
    });

  t.test("switchView: jede Ansicht exklusiv sichtbar; Verlassen stoppt die Sitzung der Ansicht genau einmal, Neuzeichnen nicht",
    { tier: "standard" }, (ctx) => {
      const body = functionBody(NAV_SRC(), "switchView");
      // Ansichten-Tabelle und Stopp-Zuordnung direkt aus switchView lesen
      const viewMap = {};
      for (const mm of body.matchAll(/"?([\w-]+)"?: document\.getElementById\("(view\w+)"\)/g)) viewMap[mm[1]] = mm[2];
      const stoppers = [];
      for (const mm of body.matchAll(/prevView === "([\w-]+)" && targetView !== "\1"((?: && [^)]*?)?) && typeof (\w+) === "function"\) \{\s*\3\(/g)) {
        // Bedingte Aufräumer (laufende Tagesrunde, scharf geschaltete Bestätigung …) prüft Teil c gezielt
        if (/state\./.test(mm[2])) continue;
        stoppers.push({ view: mm[1], fn: mm[3] });
      }
      assert.ok(Object.keys(viewMap).length >= 23, `nur ${Object.keys(viewMap).length} Ansichten erkannt`);
      for (const v of ["metronome", "tuner", "drone", "freeplay", "fretboard", "piano-guide", "warmup"]) {
        assert.ok(stoppers.some(s => s.view === v), `kein Stopp beim Verlassen von ${v} erkannt`);
      }

      const problems = [];
      // a) Sichtbarkeit: genau die Ziel-Ansicht ohne .hidden
      ctx.isolate(() => {
        const { state, dom } = setupDom(ctx);
        state.currentView = "home";
        for (const view of Object.keys(viewMap)) {
          try { sb.switchView(view, { animate: false }); } catch (err) { problems.push(`switchView(${view}): ${err.message}`); continue; }
          if (state.currentView !== view) problems.push(`${view}: currentView = ${state.currentView}`);
          const visible = Object.entries(viewMap).filter(([, id]) => !dom.el(id).classList.contains("hidden")).map(([k]) => k);
          if (visible.length !== 1 || visible[0] !== view) problems.push(`${view}: sichtbar ${visible.join(", ")}`);
          const dockVisible = !dom.el("exerciseDockBar").classList.contains("hidden");
          if (dockVisible !== (view === "exercise")) problems.push(`${view}: Übungs-Leiste ${dockVisible ? "sichtbar" : "verborgen"}`);
        }
      });
      // b) Verlassen stoppt genau die Sitzung der Ansicht
      for (const { view, fn } of stoppers) {
        ctx.isolate(() => {
          const { state } = setupDom(ctx);
          const stopCalls = spy(fn);
          const playbackStops = spy("stopPlayback");
          state.currentView = view;
          sb.switchView(view, { animate: false, refreshOnly: true });
          // Die Übung selbst räumt beim Aufbau einer neuen Aufgabe ebenfalls auf – dort zählt nur das Verlassen
          if (stopCalls.length && view !== "exercise") problems.push(`${view}: Neuzeichnen ruft ${fn}`);
          const before = stopCalls.length;
          sb.switchView("home", { animate: false });
          if (stopCalls.length - before !== 1) problems.push(`${view} → home: ${fn} ${stopCalls.length - before}×`);
          if (!playbackStops.length) problems.push(`${view} → home: stopPlayback fehlt`);
        });
      }
      // c) Übung verlassen beendet Tagesrunde, Übe-Mix und Prüfung (Einstellungen zurück)
      ctx.isolate(() => {
        const { state } = setupDom(ctx);
        const ends = { daily: spy("endDailyRound"), mix: spy("endPracticeMix"), exam: spy("cleanupActiveExamState") };
        state.currentView = "exercise";
        state.dailyRound = { active: true };
        state.practiceMix = { active: true };
        state.exam = { active: true };
        sb.switchView("category", { animate: false });
        if (ends.daily.length !== 1 || ends.daily[0][0].reason !== "left") problems.push(`Tagesrunde: ${JSON.stringify(ends.daily)}`);
        if (ends.mix.length !== 1 || ends.mix[0][0].reason !== "left") problems.push(`Übe-Mix: ${JSON.stringify(ends.mix)}`);
        if (ends.exam.length !== 1 || ends.exam[0][0].restoreSettings !== true) problems.push(`Prüfung: ${JSON.stringify(ends.exam)}`);
      });
      assert.deepStrictEqual(problems, [], problems.join("\n"));
    });

  // ---------- Ansichtswechsel (Animation) ----------
  // Stubs kennen keine Animationen: endAnimation() meldet „animationend“ an die Zuhörer des Elements.
  function animatable(el) {
    const listeners = new Set();
    el.addEventListener = (type, fn) => { if (type === "animationend") listeners.add(fn); };
    el.removeEventListener = (type, fn) => { if (type === "animationend") listeners.delete(fn); };
    el.endAnimation = (target = el) => { for (const fn of [...listeners]) fn({ target }); };
    el.waiting = () => listeners.size;
    return el;
  }
  const VIEW_ANIM_CLASSES = ["view-leaving", "view-leave-to-left", "view-leave-to-right",
    "view-enter-from-right", "view-enter-from-left", "view-enter-after-leave", "hidden"];
  const viewAnimClasses = (el) => VIEW_ANIM_CLASSES.filter(c => el.classList.contains(c)).join(" ");
  function setupViewAnimations(ctx) {
    const env = setupDom(ctx);
    const el = Object.fromEntries(["Home", "Tools", "Knowledge", "Space"].map(k => [k.toLowerCase(), animatable(env.dom.el(`view${k}`))]));
    for (const [view, node] of Object.entries(el)) node.classList.toggle("hidden", view !== "home");
    env.state.currentView = "home";
    return { ...env, ...el };
  }

  t.test("Ansichtswechsel: Aus- und Einblenden laufen bis zu ihrem eigenen Ende, kein Timer schneidet sie ab; danach ist aufgeräumt",
    { tier: "standard", lex: ["activeViewLeaveState"] }, (ctx) => {
      const fallbackMs = getLex("VIEW_ANIM_FALLBACK_MS");
      const { timers, home, tools, knowledge } = setupViewAnimations(ctx);
      sb.switchView("tools");
      const leaving = "view-leaving view-leave-to-left";
      const entering = "view-enter-from-right view-enter-after-leave";
      assert.deepStrictEqual([viewAnimClasses(home), viewAnimClasses(tools)], [leaving, entering]);

      // Langsames Gerät: Das Zeichnen der neuen Ansicht dauert, die Animation beginnt erst danach
      timers.advance(fallbackMs / 2);
      assert.deepStrictEqual([viewAnimClasses(home), viewAnimClasses(tools)], [leaving, entering], "Timer bricht die Animation ab");
      // Animationen von Kindern (Karten, Lauschebär) steigen als Ereignis auf und zählen nicht
      home.endAnimation(createStubElement());
      tools.endAnimation(createStubElement());
      assert.deepStrictEqual([viewAnimClasses(home), viewAnimClasses(tools)], [leaving, entering], "Animation eines Kindes beendet den Wechsel");

      home.endAnimation();
      assert.deepStrictEqual([viewAnimClasses(home), viewAnimClasses(tools)], ["hidden", entering]);
      tools.endAnimation();
      assert.strictEqual(viewAnimClasses(tools), "");
      assert.strictEqual(home.waiting() + tools.waiting(), 0, "Zuhörer bleiben hängen");

      // Bleibt „animationend“ aus (App im Hintergrund), räumt der Rückfall auf – auch rückwärts
      sb.switchView("home");
      assert.deepStrictEqual([viewAnimClasses(tools), viewAnimClasses(home)],
        ["view-leaving view-leave-to-right", "view-enter-from-left view-enter-after-leave"]);
      timers.advance(fallbackMs);
      assert.deepStrictEqual([viewAnimClasses(tools), viewAnimClasses(home)], ["hidden", ""]);
      assert.strictEqual(home.waiting() + tools.waiting(), 0, "Zuhörer bleiben nach dem Rückfall hängen");

      // Arabisch & Urdu gespiegelt
      sb.document.documentElement.dir = "rtl";
      sb.switchView("knowledge");
      assert.deepStrictEqual([viewAnimClasses(home), viewAnimClasses(knowledge)],
        ["view-leaving view-leave-to-right", "view-enter-from-left view-enter-after-leave"]);
    });

  t.test("Ansichtswechsel: schnelles Weitertippen blendet aus der jetzigen Deckkraft aus und lässt nur die letzte Ansicht stehen",
    { tier: "standard", lex: ["activeViewLeaveState"] }, (ctx) => {
      const { timers, home, tools, knowledge, space } = setupViewAnimations(ctx);
      const opacity = new Map([[home, "1"], [tools, "0.4"]]);
      const neutral = sb.getComputedStyle;
      sb.getComputedStyle = (el) => ({ ...neutral(el), opacity: opacity.get(el) || "1" });
      const leaveFrom = (el) => el.style.getPropertyValue("--view-leave-from");

      sb.switchView("tools");
      assert.strictEqual(leaveFrom(home), "", "ruhende Ansicht blendet aus voller Deckkraft aus");
      sb.switchView("knowledge"); // „Werkzeuge“ ist erst zu 40 % eingeblendet
      assert.deepStrictEqual([home, tools, knowledge].map(viewAnimClasses),
        ["hidden", "view-leaving view-leave-to-left", "view-enter-from-right view-enter-after-leave"]);
      assert.strictEqual(leaveFrom(tools), "0.4", "Ansicht blitzt beim Weitertippen voll auf");
      tools.endAnimation();
      assert.deepStrictEqual([viewAnimClasses(tools), leaveFrom(tools)], ["hidden", ""], "Start-Deckkraft bleibt hängen");

      for (const view of ["space", "home", "tools", "space"]) sb.switchView(view);
      timers.advance(getLex("VIEW_ANIM_FALLBACK_MS"));
      assert.deepStrictEqual([home, tools, knowledge, space].map(viewAnimClasses), ["hidden", "hidden", "hidden", ""]);
      assert.deepStrictEqual([home, tools, knowledge, space].map(leaveFrom), ["", "", "", ""]);
      // Mitten im Einblenden ohne Animation weiter: Die halb eingeblendete Ansicht behält keine Klassen
      sb.switchView("tools");
      sb.switchView("home", { animate: false });
      assert.deepStrictEqual([home, tools, knowledge, space].map(viewAnimClasses), ["", "hidden", "hidden", "hidden"]);
      assert.strictEqual([home, tools, knowledge, space].reduce((n, el) => n + el.waiting(), 0), 0, "Zuhörer bleiben hängen");
    });

  t.test("Ansichtswechsel: reduzierte Bewegung schaltet ohne Animation um; Wissens-Reiter räumen beim Weitertippen auf",
    { tier: "standard", lex: ["activeViewLeaveState"] }, (ctx) => {
      ctx.isolate(() => {
        const { home, tools } = setupViewAnimations(ctx);
        sb.window.matchMedia = (query) => ({ matches: /prefers-reduced-motion/.test(query), addEventListener() {}, removeEventListener() {} });
        sb.switchView("tools");
        assert.deepStrictEqual([viewAnimClasses(home), viewAnimClasses(tools)], ["hidden", ""]);
        assert.strictEqual(home.waiting() + tools.waiting(), 0);
      });
      const { state, dom } = setupViewAnimations(ctx);
      const tabs = ["Theory", "Articles", "Instruments"].map(k => animatable(dom.el(`knowledgeTab${k}`)));
      state.currentView = "knowledge";
      state.activeKnowledgeTab = "theory";
      sb.setKnowledgeTab("articles");
      assert.deepStrictEqual(tabs.map(viewAnimClasses), ["hidden", "view-enter-from-right", "hidden"]);
      sb.setKnowledgeTab("instruments");
      assert.deepStrictEqual(tabs.map(viewAnimClasses), ["hidden", "hidden", "view-enter-from-right"]);
      sb.setKnowledgeTab("theory");
      assert.deepStrictEqual(tabs.map(viewAnimClasses), ["view-enter-from-left", "hidden", "hidden"]);
      tabs[0].endAnimation();
      assert.deepStrictEqual([viewAnimClasses(tabs[0]), ...tabs.map(el => el.waiting())], ["", 0, 0, 0]);
    });

  // ---------- fitExerciseLayout ----------
  // Modell: Inhalt ist `content` px höher als das Fenster; jede Stufe spart LEVEL_SAVINGS[l] px. Die Bühne ist 120 px hoch,
  // in fit-4 darf sie bis EXERCISE_MIN_STAGE_PX_FIT4 schrumpfen. Offene Pillen-Fenster würden +200 px kosten,
  // wenn sie bei der Messung nicht ausgeblendet wären.
  const LEVEL_SAVINGS = [0, 30, 60, 90, 130];
  function installFitModel(ctx) {
    const { state, dom } = setupDom(ctx);
    state.currentView = "exercise";
    const view = dom.el("viewExercise");
    const card = dom.el("exerciseModuleCard");
    const model = { content: 0, popovers: [] };
    const level = () => {
      if (view.classList.contains("fit-4")) return view.classList.contains("fit-3") ? 4 : -1;
      for (let l = 3; l >= 1; l--) if (view.classList.contains(`fit-${l}`)) return l;
      return 0;
    };
    const popoverCost = () => model.popovers.filter(p => !p.classList.contains("hidden") && p.style.display !== "none").length * 200;
    view.classList.remove("hidden");
    Object.defineProperty(view, "clientHeight", { get: () => 600, configurable: true });
    Object.defineProperty(view, "scrollHeight", { get: () => 600 + Math.max(0, model.content - LEVEL_SAVINGS[Math.max(0, level())]) + popoverCost(), configurable: true });
    const stageWrap = looseEl();
    stageWrap.querySelector = () => null;
    const dock = looseEl();
    view.querySelector = (sel) => (/stage-wrapper/.test(sel) ? stageWrap : /bottom-dock/.test(sel) ? dock : null);
    card.querySelectorAll = (sel) => (/module-inline-popover/.test(sel) ? model.popovers.filter(p => !/:not\(\.hidden\)/.test(sel) || !p.classList.contains("hidden")) : []);
    card.querySelector = () => null;
    dom.el("exerciseTutorialCard").classList.add("hidden");
    dom.el("exerciseTutorialBackdrop").classList.add("hidden");
    dom.el("degreeButtonsGrid").querySelector = () => null;
    return { view, model, level, stageWrap };
  }
  // Kleinste Stufe ≥ floor, bei der alles passt (sonst höchste Stufe); fits() toleriert 1 px Rundung
  const expectedLevel = (content, floor) => {
    for (let l = floor; l < LEVEL_SAVINGS.length; l++) if (content <= LEVEL_SAVINGS[l] + 1) return l;
    return LEVEL_SAVINGS.length - 1;
  };

  t.test("fitExerciseLayout: neue Aufgabe misst neu, innerhalb der Aufgabe wird nur weiter verdichtet; fit-4 nur mit fit-3; Pillen-Fenster zählen nicht", { tier: "fast" }, (ctx) => {
    const { view, model, level } = installFitModel(ctx);
    sb.fitExerciseLayout(true);
    assert.strictEqual(level(), 0, "ohne Überlauf keine Verdichtung");
    model.content = 50; // Fehler-Karte erscheint
    sb.fitExerciseLayout(false);
    assert.strictEqual(level(), 2);
    assert.strictEqual(view.dataset.fitLevel, "2");
    model.content = 0; // Karte verschwindet wieder – innerhalb der Aufgabe nicht zurück
    sb.fitExerciseLayout(false);
    assert.strictEqual(level(), 2, "innerhalb einer Aufgabe nie zurück");
    sb.fitExerciseLayout(true); // nächste Aufgabe
    assert.strictEqual(level(), 0, "neue Aufgabe misst von vorn");
    model.content = 110;
    sb.fitExerciseLayout(true);
    assert.strictEqual(level(), 4);
    assert.ok(view.classList.contains("fit-3") && view.classList.contains("fit-4"), "fit-4 nur zusammen mit fit-3");
    assert.ok(!view.classList.contains("fit-overflow"));
    model.content = 500;
    sb.fitExerciseLayout(true);
    assert.strictEqual(level(), 4);
    assert.ok(view.classList.contains("fit-overflow"), "Notreserve erschöpft → fit-overflow");
    // Offenes Pillen-Fenster (z. B. Mitsing-Hinweis) verfälscht die Messung nicht und bleibt danach sichtbar
    model.content = 0;
    const pop = createStubElement();
    model.popovers.push(pop);
    sb.fitExerciseLayout(true);
    assert.strictEqual(level(), 0, "Pillen-Fenster darf keine Verdichtung auslösen");
    assert.strictEqual(pop.style.display, "", "Pillen-Fenster nach der Messung wieder sichtbar");
    // Verborgene Übung: Reset setzt alles zurück
    model.content = 110;
    sb.fitExerciseLayout(true);
    view.classList.add("hidden");
    sb.fitExerciseLayout(true);
    assert.strictEqual(view.dataset.fitLevel, "0");
    assert.ok(![1, 2, 3, 4].some(l => view.classList.contains(`fit-${l}`)) && !view.classList.contains("fit-overflow"));
  });

  t.test("fitExerciseLayout (Fuzz): zufällige Abfolgen aus Aufgabenwechseln & Inhaltsänderungen – Stufe = kleinste passende ≥ Untergrenze", { tier: "standard" }, (ctx) => {
    const { model, level } = installFitModel(ctx);
    const steps = ctx.iterations({ fast: 40, standard: 400, deep: 4000 });
    let floor = 0;
    for (let i = 0; i < steps; i++) {
      const newTask = ctx.rng() < 0.3;
      const r = ctx.rng();
      model.content = r < 0.15 ? ctx.rng.int(140, 400)
        : r < 0.35 ? ctx.rng.pick(LEVEL_SAVINGS) + ctx.rng.int(-1, 2) // Grenzen ±1 px (Rundungstoleranz)
          : ctx.rng.int(0, 135);
      sb.fitExerciseLayout(newTask);
      const want = expectedLevel(model.content, newTask ? 0 : floor);
      assert.strictEqual(level(), want, `Schritt ${i} (${newTask ? "neue Aufgabe" : "gleiche Aufgabe"}, Inhalt +${model.content}, Untergrenze ${floor}): Stufe ${level()} statt ${want}`);
      floor = want;
    }
  });

  t.test("queueFitExerciseLayout: mehrere Anfragen → eine Messung; ein Reset in der Warteschlange gewinnt", { tier: "fast", lex: ["exerciseFitQueued", "exerciseFitTimerId"] }, (ctx) => {
    const { model, level } = installFitModel(ctx);
    const timers = ctx.useFakeTimers();
    model.content = 50;
    sb.fitExerciseLayout(true);
    assert.strictEqual(level(), 2);
    model.content = 0;
    sb.queueFitExerciseLayout(false);
    sb.queueFitExerciseLayout(false);
    assert.strictEqual(timers.pending(), 1, "nur ein Timer für mehrere Anfragen");
    timers.runAll();
    assert.strictEqual(level(), 2, "ohne Reset bleibt die Verdichtung");
    sb.queueFitExerciseLayout(false);
    sb.queueFitExerciseLayout(true);
    sb.queueFitExerciseLayout(false);
    assert.strictEqual(timers.pending(), 1);
    timers.runAll();
    assert.strictEqual(level(), 0, "Reset in der Warteschlange gewinnt");
    // Direkter Aufruf verwirft eine wartende Messung
    sb.queueFitExerciseLayout(true);
    sb.fitExerciseLayout(false);
    assert.strictEqual(timers.pending(), 0, "fitExerciseLayout räumt den wartenden Timer ab");
  });

  t.test("Willkommens-Assistent: App inert, Name & Fokus je Schritt, „Sicherung laden“ darüber, nach Abschluss frei", { tier: "standard" }, (ctx) => {
    const { dom, shell, timers } = setupDom(ctx);
    const overlay = dom.el("welcomeOnboarding");
    const bottomBar = dom.el("appBottomBar");
    const heading = (id) => {
      const el = dom.el(id);
      el.focusCalls = 0;
      el.focus = () => { el.focusCalls++; };
      return el;
    };
    const langTitle = heading("welcomeLangTitle");
    const soundTitle = heading("welcomeFirstSoundTitle");
    sb.switchView = () => {};
    sb.saveVisualPrefs = () => {};
    sb.consumePendingHomeworkIfAny = () => false;

    assert.ok(sb.openFirstRunOnboarding(), "Assistent öffnet");
    assert.strictEqual(shell.inert, true, ".app-shell inert, solange der Assistent offen ist");
    assert.strictEqual(bottomBar.inert, true, "untere Leiste inert");
    assert.strictEqual(overlay.getAttribute("aria-labelledby"), "welcomeLangTitle", "Name = Überschrift von Schritt 1");
    assert.ok(langTitle.focusCalls > 0, "Fokus auf die Schritt-Überschrift");
    assert.strictEqual(langTitle.getAttribute("tabindex"), "-1", "Überschrift programmatisch fokussierbar");

    sb.goToWelcomeStep(1, { immediate: true });
    assert.strictEqual(overlay.getAttribute("aria-labelledby"), "welcomeFirstSoundTitle", "Name folgt dem Schritt");
    assert.ok(soundTitle.focusCalls > 0, "Fokus wandert mit");

    sb.setModalVisibility("profileImport");
    assert.strictEqual(overlay.inert, true, "Lade-Fenster darüber: Assistent inert");
    assert.strictEqual(shell.inert, true);
    sb.setModalVisibility(null);
    assert.strictEqual(overlay.inert, false, "Lade-Fenster zu: Assistent wieder bedienbar");
    assert.strictEqual(shell.inert, true, "App bleibt inert, solange der Assistent offen ist");
    assert.strictEqual(bottomBar.inert, true);

    sb.completeWelcomeOnboarding();
    timers.runAll();
    assert.ok(overlay.classList.contains("hidden"), "Assistent verborgen");
    assert.strictEqual(shell.inert, false, "nach Abschluss ist die App frei");
    assert.strictEqual(bottomBar.inert, false);
  });

  t.test("Barrierefreiheit: Pillen melden aria-expanded, Escape gibt den Fokus an die Pille zurück, Reiter mit Pfeiltasten, Segmente mit aria-pressed",
    { tier: "fast" }, (ctx) => {
    const { dom, state } = setupDom(ctx);
    const pairs = getLex("PILL_POPOVER_PAIRS").map(p => [...p]);
    const problems = [];

    // aria-expanded folgt der Sichtbarkeit; das Ziel-Badge nur, solange es ein Knopf ist
    for (const [popId, btnId] of pairs) {
      const btn = dom.el(btnId);
      btn.tagName = btnId === "targetBarBadge" ? "SPAN" : "BUTTON";
      dom.el(popId).classList.add("hidden");
    }
    const [firstPop, firstBtn] = pairs[0];
    dom.el(firstPop).classList.remove("hidden");
    sb.syncPillPopoverExpanded();
    for (const [popId, btnId] of pairs) {
      const btn = dom.el(btnId);
      if (btnId === "targetBarBadge") {
        if (btn.getAttribute("aria-expanded") !== null || btn.getAttribute("aria-controls") !== null) problems.push("Ziel-Badge ohne Knopf-Rolle trägt aria-expanded/aria-controls");
        continue;
      }
      const want = popId === firstPop ? "true" : "false";
      if (btn.getAttribute("aria-expanded") !== want) problems.push(`#${btnId}: aria-expanded=${btn.getAttribute("aria-expanded")} statt ${want}`);
      if (btn.getAttribute("aria-controls") !== popId) problems.push(`#${btnId}: aria-controls=${btn.getAttribute("aria-controls")}`);
    }
    const badge = dom.el("targetBarBadge");
    badge.setAttribute("role", "button");
    sb.syncPillPopoverExpanded();
    if (badge.getAttribute("aria-controls") !== "inlineModesRootPopover" || badge.getAttribute("aria-expanded") !== "false") problems.push("Ziel-Badge als Knopf ohne aria-controls/aria-expanded");

    // Escape: Fokus im Fenster → Fenster zu, Fokus auf die Pille; Fokus woanders → kein Sprung
    const pill = dom.el(firstBtn);
    pill.focusCalls = 0;
    pill.focus = () => { pill.focusCalls++; };
    const pop = dom.el(firstPop);
    const inside = createStubElement();
    pop.contains = (el) => el === inside;
    sb.document.activeElement = inside;
    sb.closeTransientPopoversFromKeyboard();
    if (!pop.classList.contains("hidden")) problems.push("Escape schließt das Pillen-Fenster nicht");
    if (pill.focusCalls !== 1) problems.push(`Fokus ${pill.focusCalls}× zurück auf die Pille`);
    pop.classList.remove("hidden");
    sb.document.activeElement = createStubElement();
    sb.closeTransientPopoversFromKeyboard();
    if (pill.focusCalls !== 1) problems.push("Fokus sprang auf die Pille, obwohl er woanders lag");
    if (sb.hasOpenTransientPopover()) problems.push("nach Escape noch ein Pillen-Fenster offen");

    // Reiter: nur der gewählte ist per Tab erreichbar; ←/→ (RTL gespiegelt), Pos1/Ende wechseln & aktivieren
    function makeTabs(n, selected) {
      const list = createStubElement();
      const tabs = Array.from({ length: n }, (_, i) => {
        const tab = createStubElement();
        tab.setAttribute("role", "tab");
        tab.setAttribute("aria-selected", String(i === selected));
        tab.clicks = 0;
        tab.focusCalls = 0;
        tab.focus = () => { tab.focusCalls++; };
        tab.click = () => { tab.clicks++; tabs.forEach(t => t.setAttribute("aria-selected", String(t === tab))); };
        tab.closest = (sel) => (sel === '[role="tab"]' ? tab : sel === '[role="tablist"]' ? list : null);
        return tab;
      });
      list.querySelectorAll = (sel) => (sel === '[role="tab"]' ? tabs : []);
      return { list, tabs };
    }
    const key = (target, k) => {
      let prevented = false;
      sb.handleRovingTabKeydown({ key: k, target, preventDefault: () => { prevented = true; } });
      return prevented;
    };
    const { list, tabs } = makeTabs(3, 0);
    sb.syncRovingTabs(list);
    if (tabs.map(t => t.getAttribute("tabindex")).join() !== "0,-1,-1") problems.push(`tabindex ${tabs.map(t => t.getAttribute("tabindex")).join()}`);
    if (!key(tabs[0], "ArrowRight") || tabs[1].clicks !== 1 || tabs[1].focusCalls !== 1) problems.push("→ aktiviert den nächsten Reiter nicht");
    if (tabs.map(t => t.getAttribute("tabindex")).join() !== "-1,0,-1") problems.push("tabindex folgt dem neuen Reiter nicht");
    key(tabs[1], "End");
    if (tabs[2].getAttribute("aria-selected") !== "true") problems.push("Ende springt nicht zum letzten Reiter");
    key(tabs[2], "ArrowRight");
    if (tabs[0].getAttribute("aria-selected") !== "true") problems.push("→ am Ende läuft nicht zum Anfang");
    sb.document.documentElement.setAttribute("dir", "rtl");
    key(tabs[0], "ArrowLeft");
    if (tabs[1].getAttribute("aria-selected") !== "true") problems.push("RTL: ← führt nicht zum nächsten Reiter");
    sb.document.documentElement.setAttribute("dir", "ltr");
    if (key(tabs[1], "a")) problems.push("andere Tasten werden abgefangen");

    // Einstellungs-Segmente melden die Wahl per aria-pressed
    const segBtns = [["notation", "de"], ["notation", "intl"], ["intervalNotation", "de"], ["intervalNotation", "intl"], ["solfegeLabels", "syllables"], ["solfegeLabels", "numbers"]].map(([k, v]) => {
      const b = createStubElement();
      b.dataset[k] = v;
      return { b, k, v };
    });
    const attrOf = { notation: "[data-notation]", intervalNotation: "[data-interval-notation]", solfegeLabels: "[data-solfege-labels]" };
    const prevQsa = sb.document.querySelectorAll;
    sb.document.querySelectorAll = (sel) => {
      const k = Object.keys(attrOf).find(key => attrOf[key] === sel);
      return k ? segBtns.filter(x => x.k === k).map(x => x.b) : prevQsa(sel);
    };
    state.profile.notation = "intl";
    state.profile.intervalNotation = "de";
    state.profile.solfegeLabels = "numbers";
    try { sb.renderProfileAccountView(); } catch (_err) { /* andere Teile der Ansicht brauchen mehr DOM */ }
    for (const { b, k, v } of segBtns) {
      const want = String(state.profile[k] === v || (k === "intervalNotation" && v === "de" && state.profile[k] !== "intl"));
      if (b.getAttribute("aria-pressed") !== want) problems.push(`Segment ${k}=${v}: aria-pressed=${b.getAttribute("aria-pressed")} statt ${want}`);
    }
    sb.document.querySelectorAll = prevQsa;
    assert.deepStrictEqual(problems, [], problems.join("\n"));
  });

  t.test("Escape & „Zurück“: Pillen-Fenster in einer ausgeblendeten Ansicht oder hinter einem Dialog zählen nicht; Escape schließt die automatische Mitsing-Einführung",
    { tier: "fast" }, (ctx) => {
    const { dom, state, shell } = setupDom(ctx);
    const hint = dom.el("singAlongHint");
    const chip = dom.el("singAlongChipBtn");
    chip.tagName = "BUTTON";
    const ex = { type: "solfege", singIntroShown: true };
    state.currentView = "exercise";
    state.currentExercise = ex;
    state.singAlongExpanded = false;
    hint.classList.remove("hidden");

    hint.getClientRects = () => [];
    assert.strictEqual(sb.hasOpenTransientPopover(), false, "Fenster einer ausgeblendeten Ansicht zählt als offen");
    hint.getClientRects = () => [{}];
    hint.closest = (sel) => (sel === "[inert]" ? shell : null);
    assert.strictEqual(sb.hasOpenTransientPopover(), false, "Fenster hinter einem Dialog zählt als offen");
    sb.syncPillPopoverExpanded();
    assert.strictEqual(chip.getAttribute("aria-expanded"), "true", "aria-expanded folgt weiter der Sichtbarkeits-Klasse");

    hint.closest = () => null;
    assert.strictEqual(sb.hasOpenTransientPopover(), true, "sichtbares Fenster zählt nicht als offen");
    sb.closeTransientPopoversFromKeyboard();
    assert.ok(hint.classList.contains("hidden"), "Escape schließt die automatische Einführung nicht");
    assert.strictEqual(ex.singIntroShown, false);
    assert.strictEqual(sb.hasOpenTransientPopover(), false);
  });

  t.test("Einstellungen: aus einer Unter-Ansicht zurück an dieselbe Stelle mit Fokus auf der geöffneten Zeile; beim Schließen des Fensters springt nichts",
    { tier: "fast", lex: ["_activeSettingsSubView", "_settingsMainScrollTop", "_modalA11yOpenName", "_modalReturnFocusEl"] }, (ctx) => {
    const { dom } = setupDom(ctx);
    const dialog = focusable();
    const query = sb.document.querySelector;
    sb.document.querySelector = (sel) => (sel === "#settingsBackdrop .modal-dialog" ? dialog : query(sel));
    const rows = { language: focusable(), midi: focusable(), "explorer-pin": focusable({ closest: (sel) => (sel === ".hidden" ? createStubElement() : null) }) };
    dom.el("settingsMainPane").querySelector = (sel) => rows[sel.match(/data-settings-sub-open="([\w-]+)"/)[1]] || null;
    const panel = createStubElement();
    dom.el("settingsSubPane").querySelector = () => panel;
    dom.el("settingsSubPane").querySelectorAll = () => [panel];
    const body = dom.el("settingsModalBody");
    for (const fn of ["renderSettingsLanguageDropdown", "syncMidiSettingsUI", "syncExplorerModeUI"]) sb[fn] = () => {};

    sb.setModalVisibility("settings");
    dialog.focusCalls = 0;
    body.scrollTop = 420;
    sb.openSettingsSubView("language");
    assert.strictEqual(body.scrollTop, 0, "Unter-Ansicht beginnt oben");
    sb.closeSettingsSubView();
    assert.strictEqual(body.scrollTop, 420, "Übersicht springt an eine andere Stelle");
    assert.deepStrictEqual([rows.language.focusCalls, rows.midi.focusCalls, dialog.focusCalls], [1, 0, 0]);

    // Die Zeile gibt es nicht mehr (Entdecker-Modus aus) → Fokus bleibt im Fenster
    sb.openSettingsSubView("explorer-pin");
    sb.closeSettingsSubView();
    assert.deepStrictEqual([rows["explorer-pin"].focusCalls, dialog.focusCalls], [0, 1]);

    // Fenster ganz geschlossen: Fokus geht an den Auslöser des Fensters, nicht an die Zeile
    sb.openSettingsSubView("midi");
    sb.setModalVisibility(null);
    assert.strictEqual(rows.midi.focusCalls, 0);
    assert.strictEqual(sb.isSettingsSubViewOpen(), false);

    // „Keyboard verbinden …“ in den Übungen: gleich die MIDI-Unter-Ansicht, „Zurück“ zeigt die Zeile in der Übersicht
    let shown = 0;
    rows.midi.scrollIntoView = () => { shown++; };
    sb.openSettingsModal("midi");
    assert.strictEqual(sb.getOpenModalName(), "settings");
    assert.strictEqual(sb.isSettingsSubViewOpen(), true, "openSettingsModal(\"midi\") bleibt in der Übersicht");
    assert.ok(dom.el("settingsMainPane").classList.contains("hidden"));
    sb.closeSettingsSubView();
    assert.deepStrictEqual([rows.midi.focusCalls, shown], [1, 1]);
    sb.setModalVisibility(null);
    sb.openSettingsModal();
    assert.strictEqual(sb.isSettingsSubViewOpen(), false, "Einstellungen öffnen sich nicht in der Übersicht");
  });

  t.test("Semantik: Schieberegler haben einen Namen, Lautstärken werden in Prozent angesagt", { tier: "fast" }, (ctx) => {
    const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    const sliders = [...html.matchAll(/<input[^>]*type="range"[^>]*>/g)].map(m => m[0]);
    assert.ok(sliders.length >= 10, `nur ${sliders.length} Schieberegler gefunden`);
    const nameless = sliders.filter(tag => {
      const id = (tag.match(/\bid="([\w-]+)"/) || [])[1];
      return !/\baria-label(?:ledby)?="[^"]+"/.test(tag) && !(id && html.includes(`for="${id}"`));
    });
    assert.deepStrictEqual(nameless, [], `Schieberegler ohne Namen:\n${nameless.join("\n")}`);

    const { dom, state } = setupDom(ctx);
    Object.assign(state.mixer, { piano: 0.9, guitar: 0, strings: 0.55 });
    sb.syncMixerSliders();
    const shown = ["Piano", "Guitar", "Strings"].map(ch => [
      dom.el(`mix${ch}`).getAttribute("aria-valuetext"), dom.el(`val${ch}`).textContent, dom.el(`val${ch}`).classList.contains("is-zero")
    ]);
    assert.deepStrictEqual(shown, [["90%", "90%", false], ["0%", "0%", true], ["55%", "55%", false]]);
  });

  t.test("Semantik: Reiter-Leisten in index.html steuern echte Bereiche, Filter & Segmente sind keine Reiter", { tier: "fast", isolate: false }, () => {
    const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    const problems = [];
    const lists = [...html.matchAll(/<div[^>]*role="tablist"[^>]*>([\s\S]*?)<\/div>/g)];
    assert.ok(lists.length >= 4, `nur ${lists.length} Reiter-Leisten gefunden`);
    for (const [, inner] of lists) {
      const buttons = [...inner.matchAll(/<button[^>]*>/g)].map(m => m[0]);
      for (const b of buttons) {
        if (!/role="tab"/.test(b)) { problems.push(`Knopf ohne role="tab" in Reiter-Leiste: ${b.slice(0, 80)}`); continue; }
        const id = (b.match(/\bid="([\w-]+)"/) || [])[1];
        const ctrl = (b.match(/aria-controls="([\w-]+)"/) || [])[1];
        if (!id || !ctrl) { problems.push(`Reiter ohne id/aria-controls: ${b.slice(0, 80)}`); continue; }
        const panel = (html.match(new RegExp(`<[a-z]+[^>]*\\bid="${ctrl}"[^>]*>`)) || [""])[0];
        if (!/role="tabpanel"/.test(panel) || !panel.includes(`aria-labelledby="${id}"`)) problems.push(`#${ctrl}: kein tabpanel mit aria-labelledby="${id}"`);
      }
    }
    // Per JS gebaute Leisten sind Filter/Segmente → role="group" + aria-pressed, nie role="tablist"
    for (const f of fs.readdirSync(path.join(ROOT, "js")).filter(n => n.endsWith(".js"))) {
      const src = fs.readFileSync(path.join(ROOT, "js", f), "utf8");
      if (/<[a-z][\w-]*\b[^<>]*\srole="tab(?:list)?"/.test(src)) problems.push(`js/${f}: role="tablist"/"tab" – Segmente als role="group" mit aria-pressed bauen (oder echte Reiter in index.html)`);
    }
    assert.deepStrictEqual(problems, [], problems.join("\n"));
  });

  t.test("N-03: AudioContext 'interrupted' stoppt alle Dauer- & Mikrofon-Sitzungen und re-armt Unlock-Listener; appStateChange re-armt bei gesperrtem Audio", { tier: "fast", lex: ["audioUnlockListenersBound"] }, (ctx) => {
    const { state } = setupDom(ctx);
    const engine = getLex("audioEngine");
    const calls = [];
    const spies = [
      "interruptHearingComparison", "stopMusicalEncore", "interruptListeningPause",
      "stopPlayback", "stopMetronome", "stopRhythmWheel", "pauseWarmupSession",
      "stopTunerSession", "stopDroneSession", "stopSingMatchCapture", "onMidiAppBackground"
    ];
    for (const name of spies) sb[name] = () => calls.push(name);
    sb.stopClosingMusic = () => () => calls.push("stopClosingMusic");
    sb.setListenOnlyMode = (v) => { calls.push(`listenOnly:${v}`); state.listenOnly.active = v; };
    state.listenOnly = { active: true };

    const addedEvents = [];
    sb.document.visibilityState = "visible";
    sb.document.addEventListener = (evt) => addedEvents.push(evt);
    sb.disarmAudioUnlockListeners();

    // 1) "interrupted" stoppt alle aktiven Dauer-/Mikrofon-Sitzungen, aber kein onMidiAppBackground (Seite sichtbar)
    sb.handleAudioSessionInterrupted("interrupted");
    for (const expected of [
      "interruptHearingComparison", "stopMusicalEncore", "stopClosingMusic", "interruptListeningPause",
      "stopPlayback", "stopMetronome", "stopRhythmWheel", "pauseWarmupSession",
      "stopTunerSession", "stopDroneSession", "stopSingMatchCapture", "listenOnly:false"
    ]) {
      assert.ok(calls.includes(expected), `Bei 'interrupted' fehlt Aufruf: ${expected}`);
    }
    assert.ok(!calls.includes("onMidiAppBackground"), "Bei sichtbarer Unterbrechung kein onMidiAppBackground()");
    assert.ok(addedEvents.includes("touchstart") && addedEvents.includes("pointerdown"), "Unlock-Listener wurden neu scharf gestellt");

    // 2) "suspended" stoppt nur Hörvergleich & Zugabe (keine Dauer-Sitzungen)
    calls.length = 0;
    sb.handleAudioSessionInterrupted("suspended");
    assert.ok(calls.includes("interruptHearingComparison") && calls.includes("stopMusicalEncore"));
    assert.ok(!calls.includes("stopMetronome") && !calls.includes("stopTunerSession"));

    // 3) appStateChange({ isActive: true }) re-armt Unlock-Listener, wenn Audio gesperrt ist
    const prevCap = sb.window.Capacitor;
    const prevBound = sb.initCapacitorNativeBridge._bound;
    const prevIsUnlocked = engine.isAudioUnlocked;
    const prevMarkInt = engine.markAudioSessionInterrupted;
    let appStateCb = null;
    let markedInterrupted = 0;
    try {
      sb.initCapacitorNativeBridge._bound = false;
      sb.window.Capacitor = {
        isNativePlatform: () => true,
        Plugins: {
          App: {
            addListener: (name, cb) => { if (name === "appStateChange") appStateCb = cb; }
          }
        }
      };
      engine.isAudioUnlocked = () => false;
      engine.markAudioSessionInterrupted = () => { markedInterrupted++; };
      addedEvents.length = 0;
      sb.disarmAudioUnlockListeners();

      sb.initCapacitorNativeBridge();
      assert.ok(typeof appStateCb === "function", "appStateChange-Listener registriert");
      appStateCb({ isActive: true });
      assert.equal(markedInterrupted, 1, "markAudioSessionInterrupted() bei Rückkehr mit gesperrtem Audio");
      assert.ok(addedEvents.includes("pointerdown"), "Unlock-Listener nach appStateChange({ isActive: true }) aktiv");
    } finally {
      sb.window.Capacitor = prevCap;
      sb.initCapacitorNativeBridge._bound = prevBound;
      engine.isAudioUnlocked = prevIsUnlocked;
      engine.markAudioSessionInterrupted = prevMarkInt;
    }
  });

  t.test("N-04: iOS-Rand-Zurück-Geste wird auf dem interaktiven Tab-Griffbrett (.tab-input / -board / -cell) blockiert", { tier: "fast" }, () => {
    for (const cls of ["tab-input", "tab-input-board", "tab-input-cell"]) {
      const node = createStubElement();
      node.classList.add(cls);
      assert.equal(sb.isIosEdgeBackBlockedTarget(node), true, `.${cls} muss Rand-Zurück blockieren`);
    }
    const html = sb.buildTabInputHTML({ instrument: "guitar", from: 0, label: "Griffbrett" });
    assert.ok(html.includes('data-no-edge-back="true"'), "buildTabInputHTML muss data-no-edge-back='true' setzen");
  });

  t.test("Konto: Karten werden erst beim Öffnen gezeichnet und zeigen dann den neuesten Stand", { tier: "fast" }, (ctx) => {
    const { dom, state } = setupDom(ctx);
    const cards = ["renderSpaceAchievementsCard", "renderSpaceOverviewCard", "renderSpaceLearningPathSection"];
    const drawn = [];
    for (const name of cards) {
      const real = sb[name];
      sb[name] = (...args) => { drawn.push(name); return real(...args); };
    }
    state.currentView = "home";
    sb.renderProfileAccountView();
    assert.deepStrictEqual(drawn, [], "Auf der Startseite sieht sie niemand");
    assert.equal(dom.el("spaceGreetingTitle").textContent, "Dein Musiker-Profil");

    const path = Array.from(getLex("LEARNING_PATHS"))[0];
    state.profile.learningPath = { activeId: path.id, startedDay: 0 };
    state.profile.name = "Mira";
    sb.renderProfileAccountView();
    assert.equal(dom.el("spaceGreetingTitle").textContent, "Hallo, Mira!", "Felder der Blätter bleiben überall aktuell");
    assert.deepStrictEqual(drawn, []);

    sb.switchView("space", { animate: false });
    assert.deepStrictEqual([...drawn].sort(), [...cards].sort());
    assert.ok(dom.el("spaceLearningPathList").innerHTML.includes(`data-lp-open="${path.id}"`), "Der neue Lernpfad steht im Konto");
    state.profile.learningPath = { activeId: "", startedDay: 0 };
    sb.renderProfileAccountView();
    assert.ok(!dom.el("spaceLearningPathList").innerHTML.includes("data-lp-open"), "Im offenen Konto gilt jede Änderung sofort");
  });

  t.test("N-11: Zurück-Taste und iOS-Rand-Zurück schließen im Konto-/Mix-Sheet zuerst offene Dropdowns statt des gesamten Sheets", { tier: "fast", lex: ["_openProfileDropdownKey"] }, (ctx) => {
    setupDom(ctx);
    let closedModal = 0;
    let renderedProfile = 0;
    let renderedMix = 0;
    sb.getOpenModalName = () => "accountSheet";
    sb.closeActiveModal = () => { closedModal++; };
    sb.renderProfileAccountView = () => { renderedProfile++; };
    sb.renderMixCreatorDropdowns = () => { renderedMix++; };
    sb.canTriggerIosEdgeBack = () => true;

    const firstProfileKey = Array.from(getLex("PROFILE_EDIT_DROPDOWN_KEYS"))[0];
    assert.ok(firstProfileKey, "PROFILE_EDIT_DROPDOWN_KEYS darf nicht leer sein");

    // 1) Android Back mit offenem Profil-Dropdown
    vm.runInContext("_openProfileDropdownKey = " + JSON.stringify(firstProfileKey), sb);
    assert.equal(sb.handleNativeBackButton(), true);
    assert.equal(getLex("_openProfileDropdownKey"), null, "Profil-Dropdown muss geschlossen sein");
    assert.equal(renderedProfile, 1, "Profil-Ansicht wurde neu gerendert");
    assert.equal(closedModal, 0, "Sheet darf beim ersten Zurück noch nicht schließen");

    // 2) Zweites Back ohne offenes Dropdown schließt dann das Sheet
    assert.equal(sb.handleNativeBackButton(), true);
    assert.equal(closedModal, 1);

    // 3) iOS-Rand-Zurück mit offenem Mix-Dropdown
    vm.runInContext('_openProfileDropdownKey = "mix-mode-0"', sb);
    assert.equal(sb.handleIosEdgeBack(), true);
    assert.equal(getLex("_openProfileDropdownKey"), null, "Mix-Dropdown muss geschlossen sein");
    assert.equal(renderedMix, 1, "Mix-Dropdowns wurden neu gerendert");
    assert.equal(closedModal, 1, "Sheet bleibt nach Schließen des Mix-Dropdowns offen");
  });

  t.test("Auswahlfelder: Dropdowns im App-Stil statt <select>, „Zurück“ schließt zuerst die offene Liste", { tier: "fast", lex: ["_openProfileDropdownKey"] }, (ctx) => {
    const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    const view = html.slice(html.indexOf('id="viewFretboard"')).split("</main>")[0];
    assert.ok(!/<select/.test(view), "#viewFretboard enthält wieder ein natives <select>");
    for (const id of ["fbTuning", "fbReverseTuning", "fbScaleTuning", "fbBass"]) {
      assert.ok(view.includes(`id="${id}Dropdown"`) && view.includes(`id="${id}Label"`), `#${id}Dropdown oder #${id}Label fehlt`);
    }

    // App-weit: <select> nur noch unsichtbar als Wertspeicher
    const nativeFields = [...html.matchAll(/<select[^>]*>/g)].map(m => m[0]).filter(tag => !/class="[^"]*\bhidden\b/.test(tag));
    assert.deepStrictEqual(nativeFields, [], "Sichtbares natives <select> in index.html, stattdessen renderFieldDropdown nutzen");
    for (const f of fs.readdirSync(path.join(ROOT, "js")).filter(n => n.endsWith(".js"))) {
      assert.ok(!/<select[^>]*(?:class|data-|id)=/.test(fs.readFileSync(path.join(ROOT, "js", f), "utf8")), `js/${f} baut ein natives <select>`);
    }

    setupDom(ctx);
    let redrawn = 0;
    let renderedProfile = 0;
    sb.getOpenModalName = () => null;
    sb.renderFieldDropdowns = () => { redrawn++; };
    sb.renderProfileAccountView = () => { renderedProfile++; };
    vm.runInContext('_openProfileDropdownKey = "field-fbTuning"', sb);
    assert.equal(sb.handleNativeBackButton(), true);
    assert.equal(getLex("_openProfileDropdownKey"), null, "Liste muss geschlossen sein");
    assert.equal(redrawn, 1, "Auswahlfelder wurden neu gezeichnet");
    assert.equal(renderedProfile, 0, "Das Konto wird dafür nicht neu gezeichnet");
    assert.equal(sb.closeFieldDropdown(), false, "Ohne offene Liste gibt es nichts zu schließen");

    // Im Farbdesigner schließt „Zurück“ die Liste, das Fenster bleibt offen
    sb.getOpenModalName = () => "accountSheet";
    sb.closeActiveModal = () => { throw new Error("Fenster darf noch nicht schließen"); };
    vm.runInContext('_openProfileDropdownKey = "field-theme-template"', sb);
    assert.equal(sb.handleNativeBackButton(), true);
    assert.equal(getLex("_openProfileDropdownKey"), null, "Vorlagen-Liste muss geschlossen sein");
  });

  t.test("N-15: stopAllAudioSessionsForBackground() stoppt Auto-Advance & Balken auf welcomeStepGreet im Hintergrund", { tier: "fast" }, (ctx) => {
    const { dom } = setupDom(ctx);
    const timers = ctx.useFakeTimers();
    const onboarding = getLex("_welcomeOnboardingState");
    const prevStep = onboarding.currentStep;
    const prevExiting = onboarding.exiting;
    const prevAuto = onboarding.autoTimer;
    let completed = 0;
    let fadedOut = 0;
    try {
      const overlay = dom.el("welcomeOnboarding");
      overlay.classList.remove("hidden");
      const fill = dom.el("welcomeAutoFill");
      fill.classList.add("is-counting");

      const steps = sb.getActiveWelcomeWizardSteps();
      onboarding.currentStep = steps.indexOf("welcomeStepGreet");
      onboarding.exiting = false;
      sb.fadeOutWelcomeMusic = () => { fadedOut++; };
      sb.completeWelcomeOnboarding = () => { completed++; };

      onboarding.autoTimer = setTimeout(() => sb.completeWelcomeOnboarding(), 9000);
      sb.stopAllAudioSessionsForBackground();

      assert.equal(onboarding.autoTimer, null, "autoTimer muss im Hintergrund gelöscht werden");
      assert.equal(fill.classList.contains("is-counting"), false, "Fortschrittsbalken-Animation muss gestoppt werden");
      assert.equal(fadedOut, 1, "Begrüßungsmusik wird sauber ausgeblendet");

      timers.advance(15000);
      assert.equal(completed, 0, "Onboarding darf im Hintergrund nicht automatisch abschließen");
    } finally {
      if (onboarding.autoTimer) clearTimeout(onboarding.autoTimer);
      onboarding.currentStep = prevStep;
      onboarding.exiting = prevExiting;
      onboarding.autoTimer = prevAuto;
    }
  });

  t.test("bindOutsideDismiss: Outside-Click, Escape-Varianten & sauberes Abmelden", { tier: "fast" }, () => {
    const origAdd = sb.document.addEventListener;
    const origRemove = sb.document.removeEventListener;
    const handlers = { click: [], keydown: [] };
    try {
      sb.document.addEventListener = (type, fn) => {
        if (handlers[type]) handlers[type].push(fn);
      };
      sb.document.removeEventListener = (type, fn) => {
        if (!handlers[type]) return;
        const idx = handlers[type].indexOf(fn);
        if (idx >= 0) handlers[type].splice(idx, 1);
      };

      assert.throws(() => sb.bindOutsideDismiss({}), /Funktionen/);

      let open = false;
      let dismissed = 0;
      const unbind1 = sb.bindOutsideDismiss({
        isOpen: () => open,
        isInside: (ev) => Boolean(ev.inside),
        onDismiss: () => { dismissed++; },
        closeOnEscape: true
      });
      assert.equal(handlers.click.length, 1);
      assert.equal(handlers.keydown.length, 1);

      // Geschlossen → weder Klick noch Escape tun etwas
      handlers.click[0]({ inside: false });
      handlers.keydown[0]({ key: "Escape" });
      assert.equal(dismissed, 0);

      // Offen + Klick innen → bleibt offen; andere Taste → bleibt offen
      open = true;
      handlers.click[0]({ inside: true });
      handlers.keydown[0]({ key: "Enter" });
      assert.equal(dismissed, 0);

      // Offen + Klick außen → schließt
      handlers.click[0]({ inside: false });
      assert.equal(dismissed, 1);

      // Offen + Escape → schließt
      handlers.keydown[0]({ key: "Escape" });
      assert.equal(dismissed, 2);

      // Abmelden entfernt beide Listener
      unbind1();
      assert.equal(handlers.click.length, 0);
      assert.equal(handlers.keydown.length, 0);

      // Benutzerdefinierter onEscape-Handler hat Vorrang vor onDismiss
      let escapeCalls = 0;
      const unbind2 = sb.bindOutsideDismiss({
        isOpen: () => true,
        isInside: () => false,
        onDismiss: () => { dismissed++; },
        onEscape: () => { escapeCalls++; }
      });
      handlers.keydown[0]({ key: "Escape" });
      assert.equal(escapeCalls, 1);
      assert.equal(dismissed, 2, "onEscape ersetzt onDismiss bei Escape");
      unbind2();
      assert.equal(handlers.click.length, 0);
      assert.equal(handlers.keydown.length, 0);
    } finally {
      sb.document.addEventListener = origAdd;
      sb.document.removeEventListener = origRemove;
    }
  });

  // Übungs-Skripte, die erst nach dem Start laden (js/lazy-modules.js)
  const GROUP_RE = /<script\b[^>]*\sdata-lazy-group="exercises"[^>]*\sdata-lazy-src="([^"]+)"/g;
  const readRoot = (rel) => t.fs.readFileSync(t.path.join(t.ROOT, rel), "utf8");
  const settle = async () => { for (let i = 0; i < 30; i += 1) await Promise.resolve(); };

  /** App ohne Übungs-Skripte. Das Nachladen läuft über nachgebildete Platzhalter, respond(art, adresse) entscheidet über Erfolg. */
  function coldApp(respond = () => true) {
    const app = t.loadAppSandbox({ lazyModules: [], exerciseScripts: false });
    const log = [];
    const timers = [];
    let holders = ["js/a.js", "js/b.js"].map((src) => {
      const el = { getAttribute: () => src, remove: () => { holders = holders.filter((other) => other !== el); } };
      return el;
    });
    app.document.querySelectorAll = (sel) => (sel.includes("data-lazy-group") ? holders : []);
    app.document.querySelector = (sel) => (sel.includes("data-lazy-group") ? holders[0] || null : null);
    app.document.createElement = (tag) => ({ tag, relList: { supports: () => true }, remove() {} });
    app.document.head.appendChild = (el) => {
      const url = el.src || el.href;
      log.push(`${el.tag} ${url}`);
      if (el.tag === "script") assert.equal(el.async, false, "ohne async = false ist die Reihenfolge offen");
      Promise.resolve().then(() => (respond(el.tag, url) ? el.onload() : el.onerror()));
    };
    app.setTimeout = (fn, ms) => { timers.push({ fn, ms }); return timers.length; };
    app.clearTimeout = (id) => { if (timers[id - 1]) timers[id - 1].fn = () => {}; };
    const runTimers = async (max = Infinity) => {
      for (let i = 0; i < 20; i += 1) {
        await settle();
        timers.splice(0).forEach((timer) => { if (timer.ms <= max) timer.fn(); else timers.push(timer); });
      }
    };
    return { app, log, runTimers, run: (code) => t.vm.runInContext(code, app) };
  }

  t.test("Übungs-Skripte: App lädt ohne sie, und offline gehören sie zur App-Hülle", { tier: "fast" }, () => {
    const group = [...readRoot("index.html").matchAll(GROUP_RE)].map((m) => m[1]);
    assert.ok(group.length > 30, "Gruppe in index.html nicht gefunden");
    const sw = readRoot("sw.js");
    const precache = sw.slice(sw.indexOf("const PRECACHE_URLS"), sw.indexOf("];", sw.indexOf("const PRECACHE_URLS")));
    group.forEach((src) => assert.ok(precache.includes(`"./${src}"`), `${src} fehlt im Precache, die Übung ginge offline nicht`));
    // Braucht eine sofort geladene Datei schon beim Laden etwas aus der Gruppe, bricht das hier ab
    const { app, run } = coldApp();
    assert.equal(app.areExerciseScriptsReady(), false);
    assert.equal(typeof run("getExerciseModeHandler(state.settings.mode, 'generate')"), "function", "Standard-Übung muss sofort da sein");
  });

  t.test("Übungs-Skripte: Fenster öffnen und schließen klappt auch, bevor sie geladen sind", { tier: "fast" }, () => {
    const { run } = coldApp();
    ["settings", "about", "accountSheet", "dailyRound", null].forEach((name) => run(`setModalVisibility(${JSON.stringify(name)})`));
  });

  t.test("Übungs-Skripte: Start wartet nur bei Link, laufender Prüfung oder später Übungsart (auch in der nativen App sofort)", { tier: "fast" }, () => {
    const { app, run } = coldApp();
    assert.equal(app.needsExerciseScriptsAtStart(), false);
    app.window.Capacitor = {};
    assert.equal(app.needsExerciseScriptsAtStart(), false, "native App darf beim normalen Start nicht auf alle Übungs-Skripte warten");
    delete app.window.Capacitor;
    app.window.location.hash = "#hw=m=cadence&l=1";
    assert.equal(app.needsExerciseScriptsAtStart(), true);
    app.window.location.hash = "";
    app.sessionStorage.setItem(run("EXAM_SESSION_STORAGE_KEY"), "{}");
    assert.equal(app.needsExerciseScriptsAtStart(), true);
    app.sessionStorage.removeItem(run("EXAM_SESSION_STORAGE_KEY"));
    const late = run("Object.keys(EXERCISE_MODE_REGISTRY).find((mode) => typeof getExerciseModeHandler(mode, 'generate') !== 'function')");
    assert.ok(late);
    run(`state.settings.mode = ${JSON.stringify(late)}`);
    assert.equal(app.needsExerciseScriptsAtStart(), true);
  });

  t.test("Lazy-Module: Geschwister-Abhängigkeiten laden parallel statt seriell", { tier: "fast" }, async () => {
    const { app, run } = coldApp();
    const pending = [];
    const loaded = new Set();
    app.document.querySelector = (sel) => {
      const m = /data-lazy-module="([^"]+)"/.exec(sel);
      return m ? { getAttribute: () => `js/${m[1]}.js` } : null;
    };
    app.document.createElement = () => ({ src: "", async: false, remove() {} });
    app.document.head.appendChild = (node) => { pending.push(node); };
    run(`
      LAZY_MODULE_SPECS._pBase = { check: () => globalThis.__pBase === true };
      LAZY_MODULE_SPECS._pA = { deps: ["_pBase"], check: () => globalThis.__pA === true };
      LAZY_MODULE_SPECS._pB = { deps: ["_pBase"], check: () => globalThis.__pB === true };
      LAZY_MODULE_SPECS._pRoot = { deps: ["_pA", "_pB"], check: () => globalThis.__pRoot === true };
    `);
    const p = app.ensureLazyModuleLoaded("_pRoot");
    await Promise.resolve();
    assert.deepEqual(pending.map(n => n.src), ["js/_pBase.js"], "erst gemeinsame Basis laden");
    app.__pBase = true;
    pending.splice(0).forEach(n => n.onload());
    await new Promise(r => setTimeout(r, 0));
    assert.deepEqual(pending.map(n => n.src).sort(), ["js/_pA.js", "js/_pB.js"], "Geschwister laden parallel");
    app.__pA = true;
    app.__pB = true;
    pending.splice(0).forEach(n => n.onload());
    await new Promise(r => setTimeout(r, 0));
    assert.deepEqual(pending.map(n => n.src), ["js/_pRoot.js"]);
    app.__pRoot = true;
    pending.splice(0).forEach(n => n.onload());
    assert.equal(await p, true);
  });

  t.test("Übungs-Skripte: erst alle holen, dann in Reihenfolge ausführen; neuer Versuch unter neuer Adresse", { tier: "fast" }, async () => {
    let fails = 1;
    const { app, log, runTimers } = coldApp((tag, url) => !(tag === "link" && url.startsWith("js/a.js") && fails-- > 0));
    let called = 0;
    app.whenExerciseScriptsReady(() => { called += 1; });
    const load = app.loadExerciseScripts();
    assert.equal(app.loadExerciseScripts(), load, "zweiter Aufruf lädt nicht doppelt");
    await runTimers();
    assert.equal(await load, true);
    assert.deepEqual(log, ["link js/a.js", "link js/b.js", "link js/a.js?retry=1", "script js/a.js?retry=1", "script js/b.js"]);
    assert.equal(called, 1);
    assert.equal(app.areExerciseScriptsReady(), true);
  });

  t.test("Übungs-Skripte: früher Tipp gibt den Ton frei, wartet und wird nachgeholt, auch auf einem Symbol", { tier: "fast" }, async () => {
    let online = false;
    const { app, runTimers } = coldApp(() => online);
    let unlocked = 0;
    const toasts = [];
    app.unlockWebAudioSync = () => { unlocked += 1; };
    app.showAppToast = (text, variant) => toasts.push(variant || "info");
    const clicks = [];
    const button = (name) => ({ isConnected: true, closest: () => null, click: () => clicks.push(name) });
    const tap = (target) => {
      const ev = { target, stopped: false, preventDefault() {}, stopImmediatePropagation() { ev.stopped = true; } };
      app.holdClickForExerciseScripts(ev);
      return ev.stopped;
    };
    assert.equal(tap({ closest: () => ({}) }), false, "Sprachwahl und Links gehen sofort durch");
    assert.equal(tap(button("erster")), true);
    await runTimers();
    assert.deepEqual(toasts, ["info", "error"], "ohne Netz kommt eine Meldung statt Stille");
    assert.deepEqual(clicks, []);
    online = true;
    tap(button("zweiter"));
    const owner = button("Knopf um das Symbol");
    tap({ isConnected: true, closest: (sel) => (sel === "svg" ? { parentElement: owner } : null) });
    await runTimers();
    assert.deepEqual(clicks, ["Knopf um das Symbol"], "der letzte Tipp zählt");
    assert.equal(unlocked, 3);
    assert.equal(tap(button("danach")), false);
  });

  t.test("Fuzzing: Session-, Modal-, Übungs- & Navigations-Chaos hinterlässt keine hängenden Modals, Timer oder Audio-Sitzungen", { tier: "standard" }, (ctx) => {
    const { state, timers, dom, shell } = setupDom(ctx);
    const body = functionBody(NAV_SRC(), "switchView");
    const viewMap = {};
    for (const mm of body.matchAll(/"?([\w-]+)"?: document\.getElementById\("(view\w+)"\)/g)) viewMap[mm[1]] = mm[2];
    const views = Object.keys(viewMap);
    const modalNames = Object.keys(getLex("MODAL_BACKDROP_IDS"));
    const modes = Object.entries(getLex("EXERCISE_MODE_REGISTRY"));
    const hasActiveSession = getLex("hasActiveRegisteredSession");
    const steps = ctx.iterations({ fast: 25, standard: 120, deep: 500 });
    const history = [];

    const setModeLevel = (mode, level) => {
      state.settings.mode = mode;
      const key = getLex("getExerciseModeLevelSettingKey")(mode);
      if (key) state.settings[key] = level;
    };

    for (let i = 0; i < steps; i++) {
      const r = ctx.rng();
      let action = "";
      if (r < 0.24) {
        const view = ctx.rng.pick(views);
        action = `switchView(${view})`;
        history.push(action);
        sb.switchView(view, { animate: false });
        assert.strictEqual(state.currentView, view, `Schritt ${i} (${action}): currentView`);
        const visible = views.filter(v => !dom.el(viewMap[v]).classList.contains("hidden"));
        assert.deepStrictEqual(visible, [view], `Schritt ${i} (${action}): exklusiv sichtbar`);
        if (view !== "exercise") assert.strictEqual(state.isPlaying, false, `Schritt ${i} (${action}): kein laufender Ton`);
      } else if (r < 0.46) {
        const [mode, spec] = ctx.rng.pick(modes);
        const level = ctx.rng.pick(spec.levels);
        action = `exercise(${mode}@L${level})`;
        history.push(action);
        setModeLevel(mode, level);
        sb.switchView("exercise", { animate: false });
        sb.generateExercise();
        assert.ok(state.currentExercise && typeof state.currentExercise === "object", `Schritt ${i} (${action}): Aufgabe fehlt`);
        assert.strictEqual(state.currentView, "exercise");
      } else if (r < 0.64) {
        action = "doubleAnswer";
        history.push(action);
        if (state.currentView !== "exercise" || !state.currentExercise) {
          const [mode, spec] = ctx.rng.pick(modes.filter(([, s]) => s.kind === "mix"));
          setModeLevel(mode, ctx.rng.pick(spec.levels));
          sb.switchView("exercise", { animate: false });
          sb.generateExercise();
        }
        const ex = state.currentExercise;
        if (Array.isArray(ex?.choices) && ex.choices.length > 0 && typeof sb.handleAnswer === "function") {
          const taps = ctx.rng.int(1, 3);
          for (let k = 0; k < taps; k++) {
            const pick = ctx.rng.pick(ex.choices);
            sb.handleAnswer(pick);
            if (ctx.rng() < 0.5) timers.advance(ctx.rng.int(5, 80));
          }
        }
      } else if (r < 0.78) {
        const open = ctx.rng() < 0.65 ? ctx.rng.pick(modalNames) : null;
        action = `modal(${open})`;
        history.push(action);
        sb.setModalVisibility(open);
        assert.strictEqual(sb.getOpenModalName(), open, `Schritt ${i} (${action}): getOpenModalName`);
        assert.strictEqual(Boolean(shell.inert), Boolean(open), `Schritt ${i} (${action}): shell.inert`);
      } else if (r < 0.88) {
        const useNative = ctx.rng() < 0.6;
        action = useNative ? "nativeBack" : "uiBack";
        history.push(action);
        if (useNative) sb.handleNativeBackButton();
        else sb.navigateBackFromUI();
        assert.ok(views.includes(state.currentView), `Schritt ${i} (${action}): ungültige Ansicht ${state.currentView}`);
      } else if (r < 0.95) {
        const interrupted = ctx.rng() < 0.5;
        action = interrupted ? "interrupt" : "backgroundStop";
        history.push(action);
        if (interrupted) sb.handleAudioSessionInterrupted("interrupted");
        else sb.stopAllAudioSessionsForBackground();
        assert.strictEqual(state.isPlaying, false, `Schritt ${i} (${action}): isPlaying nach Stopp`);
      } else if (r < 0.98) {
        // Sprache/Theme oder laufende Tagesrunde/Prüfung mitten im Zustand wechseln bzw. abbrechen
        const sub = ctx.rng.int(0, 2);
        if (sub === 0) {
          const lang = ctx.rng.pick(["de", "en", "fr"]);
          action = `lang(${lang})`;
          history.push(action);
          state.settings.language = lang;
          if (typeof sb.applyLanguage === "function") sb.applyLanguage();
        } else if (sub === 1) {
          action = "startAndAbortSession";
          history.push(action);
          if (ctx.rng() < 0.5 && typeof sb.startDailyRound === "function") {
            sb.startDailyRound();
          } else {
            sb.switchView("exercise", { animate: false });
            state.exam = { active: true, categoryKey: "intervals", questions: [], index: 0 };
          }
          sb.switchView("home", { animate: false });
          assert.strictEqual(Boolean(state.dailyRound?.active), false, `Schritt ${i}: Tagesrunde beendet`);
          assert.strictEqual(Boolean(state.exam?.active), false, `Schritt ${i}: Prüfung beendet`);
        } else {
          const theme = ctx.rng.pick(["klassik", "nacht", "wald"]);
          action = `theme(${theme})`;
          history.push(action);
          state.settings.theme = theme;
          if (typeof sb.applyTheme === "function") sb.applyTheme();
        }
      } else {
        const dt = ctx.rng.int(10, 400);
        action = `advance(${dt}ms)`;
        history.push(action);
        timers.advance(dt);
      }
      assert.ok(timers.pending() < 200, `Schritt ${i} (${action}, Seed ${ctx.seed}): zu viele offene Timer (${timers.pending()}); letzte Aktionen: ${history.slice(-8).join(" → ")}`);
    }

    // Sauberes Aufräumen: alles schließt, Ruhe auf der Startseite
    sb.setModalVisibility(null);
    sb.stopAllAudioSessionsForBackground();
    sb.switchView("home", { animate: false });
    timers.advance(5000);
    assert.strictEqual(state.currentView, "home");
    assert.strictEqual(sb.getOpenModalName(), null);
    assert.strictEqual(Boolean(shell.inert), false);
    assert.strictEqual(state.isPlaying, false);
    assert.strictEqual(hasActiveSession(), false);
  });
};
