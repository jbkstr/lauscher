/** Fokus, Seitentitel, Listentasten, Namen & Zustände (WCAG 2.1.4, 2.2.1, 2.4.2, 2.4.3, 2.5.3, 4.1.2). */
"use strict";

const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "../..");
const read = rel => fs.readFileSync(path.join(ROOT, rel), "utf8");
const JS_FILES = ["app.js", "knowledge.js"]
  .concat(fs.readdirSync(path.join(ROOT, "js")).filter(f => f.endsWith(".js")).map(f => `js/${f}`))
  .concat(fs.readdirSync(path.join(ROOT, "knowledge/references")).filter(f => f.endsWith(".js")).map(f => `knowledge/references/${f}`));

module.exports = t => {
  const { assert, sb, getLex, createStubElement } = t;
  t.suite("a11y-focus");

  // Element, das wie im Browser den Fokus annimmt und abgibt
  function control(name, { parent = null } = {}) {
    const el = createStubElement();
    const listeners = {};
    return Object.assign(el, {
      name,
      isConnected: true,
      parentElement: parent,
      addEventListener: (type, fn) => { (listeners[type] = listeners[type] || []).push(fn); },
      emit: (type, event = {}) => (listeners[type] || []).splice(0).forEach(fn => fn(event)),
      focus(options) {
        sb.document.activeElement?.emit?.("blur");
        sb.document.activeElement = el;
        el.focusOptions = options;
      },
      contains: other => other === el,
      closest: () => null,
      matches: () => false
    });
  }

  function setupPage(ctx) {
    const state = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    const dom = ctx.dom();
    const main = control("main");
    main.id = "viewTools";
    sb.document.querySelector = sel => sel.startsWith("main") ? main : null;
    sb.document.activeElement = sb.document.body;
    const said = [];
    sb.announceForScreenReader = text => said.push(text);
    const goTo = (view, title, extra = {}) => {
      Object.assign(state, { currentView: view }, extra);
      dom.el("headerMainTitle").textContent = title;
      sb.syncPageIdentity();
    };
    getLex("_currentPageKey = null");
    goTo("home", "Lauscher");
    timers.advance(10);
    return { state, timers, dom, main, said, goTo };
  }
  const page = { tier: "fast", lex: ["_currentPageKey", "_pageFocusTimer"] };

  t.test("Name mit sichtbarem Text: steht er nicht im Namen, kommt er nach vorn", { tier: "fast" }, () => {
    const name = sb.nameWithVisibleText;
    assert.equal(name("Dom. 7", "Dominantseptakkord"), "Dom. 7: Dominantseptakkord");
    assert.equal(name(" Tuner \n öffnen ", "Klick"), "Tuner öffnen: Klick");
    assert.equal(name("Hilfe: Bass", "Hilfe: Bassstimme allein anhören"), "Hilfe: Bassstimme allein anhören", "schon enthalten");
    assert.equal(name("▶", "Abspielen"), "Abspielen", "reines Symbol");
    assert.equal(name("F♯", "Fis-Dur"), "F♯: Fis-Dur", "Vorzeichen zählen als Text");
    assert.equal(name("120", ""), "120");
  });

  t.test("setToggleActive setzt Farbe und Ansage gemeinsam", { tier: "fast" }, () => {
    const btn = createStubElement();
    sb.setToggleActive(btn, 1);
    assert.deepEqual([btn.classList.contains("active"), btn.getAttribute("aria-pressed")], [true, "true"]);
    sb.setToggleActive(btn, undefined);
    assert.deepEqual([btn.classList.contains("active"), btn.getAttribute("aria-pressed")], [false, "false"]);
    sb.setToggleActive(null, true);
  });

  t.test("Umschalter mit Klasse active nennen ihren Zustand (aria-pressed, -selected, -checked, -expanded, -current)", { tier: "fast", isolate: false }, () => {
    const STATE = /aria-(pressed|selected|checked|expanded|current)/;
    const bad = [];
    for (const rel of JS_FILES) {
      const lines = read(rel).split("\n");
      lines.forEach((line, i) => {
        if (!/<button[^>]*\? " ?active" : ""/.test(line)) return;
        // MIDI-Fenster: Der Text nennt den Zustand selbst („App-Klang: Ein“)
        if (line.includes("data-midi-pop=")) return;
        if (!STATE.test(line) && !STATE.test(lines[i + 1] || "")) bad.push(`${rel}:${i + 1}`);
      });
    }
    assert.deepEqual(bad, [], `Knopf mit active, aber ohne Zustand:\n  ${bad.join("\n  ")}`);
  });

  t.test("Knopfgruppen sind role=group mit aria-pressed; radiogroup nur für echte Radiofelder mit Pfeiltasten", { tier: "fast", isolate: false }, () => {
    assert.doesNotMatch(read("index.html"), /<button[^>]*role="radio"/);
    for (const rel of JS_FILES) assert.doesNotMatch(read(rel), /<button[^>]*role="radio"|setAttribute\??\.?\("role", "radio"\)/, rel);
  });

  t.test("Bilder mit bedienbaren Teilen sind role=group, nicht role=img", { tier: "fast" }, () => {
    for (const html of [sb.renderCircleOfFifthsToolHTML(0, "major", "chords"), sb.renderCircleOfFifthsToolHTML(7, "minor", "modulation")]) {
      const svg = html.match(/<svg[^>]*cof-wheel-svg[^>]*>/)[0];
      assert.match(svg, /role="group"/);
      assert.equal((html.match(/<g [^>]*aria-pressed="true"/g) || []).length, 1, "genau ein Segment ist gewählt");
    }
  });

  t.test("Namen für Screenreader in index.html folgen der App-Sprache (data-i18n-aria, sonst Allowlist)", { tier: "fast", isolate: false }, () => {
    const html = read("index.html").replace(/<!--[\s\S]*?-->/g, "");
    const languageNeutral = /^[+−-]\d+\sBPM$/;
    const setByScript = new Set(["metroBpmValue"]);
    const open = [...html.matchAll(/<[a-z][^>]*\saria-label="([^"]*)"[^>]*>/g)]
      .filter(([tag, label]) => !tag.includes("data-i18n-aria=") && !languageNeutral.test(label) && !setByScript.has(tag.match(/\sid="([^"]+)"/)?.[1]))
      .map(([tag, label]) => `${label}: ${tag.slice(0, 90)}`);
    assert.deepStrictEqual(open, [], "aria-label bleibt in allen Sprachen deutsch");
  });

  t.test("Seitentitel: Fenstertitel folgt der Kopfzeile, Startseite behält den App-Titel, Ansicht heißt wie ihr Titel", page, (ctx) => {
    const { main, goTo } = setupPage(ctx);
    assert.equal(sb.document.title, sb.getStaticI18nText("app.title"));
    goTo("tools", "Werkzeuge");
    assert.equal(sb.document.title, "Werkzeuge • Lauscher");
    assert.equal(main.getAttribute("aria-labelledby"), "headerMainTitle subHeaderInfo");
    goTo("knowledge-detail", "Wissen", { activeKnowledgeDetail: { kind: "article", id: "a" }, knowledgeSub: "Enharmonik" });
    assert.equal(sb.document.title, "Enharmonik • Lauscher");
  });

  t.test("Seitenwechsel: Ist der Auslöser weg, beginnt der Fokus an der neuen Seite; Ring nur nach Tastatur", page, (ctx) => {
    const { timers, main, said, goTo } = setupPage(ctx);
    const card = control("Karte");
    card.matches = sel => sel === ":focus-visible";
    card.focus();
    goTo("tuner", "Stimmgerät");
    card.isConnected = false;
    timers.advance(1);
    assert.equal(sb.document.activeElement, main);
    assert.equal(main.getAttribute("tabindex"), "-1");
    assert.equal(main.focusOptions.focusVisible, undefined);
    assert.equal(said.length, 0, "der Fokus liest den Namen selbst vor");
    main.emit("blur");
    assert.equal(main.getAttribute("tabindex"), null, "danach nicht mehr fokussierbar");

    sb.document.activeElement = sb.document.body;
    goTo("tools", "Werkzeuge");
    timers.advance(1);
    assert.equal(main.focusOptions.focusVisible, false, "nach Tippen kein Ring");
  });

  t.test("Seitenwechsel: Ein stehender Knopf (Fußleiste) behält den Fokus und die Seite wird angesagt; Neuaufbau derselben Seite schweigt", page, (ctx) => {
    const { state, timers, said, goTo } = setupPage(ctx);
    const tab = control("Reiter");
    tab.focus();
    goTo("tools", "Werkzeuge");
    timers.advance(1);
    assert.equal(sb.document.activeElement, tab);
    assert.deepEqual(said, ["Werkzeuge"]);
    goTo("tools", "Werkzeuge");
    timers.advance(1);
    assert.equal(said.length, 1);
    // Unterseiten derselben Ansicht zählen als neue Seite
    Object.assign(state, { activeCategory: "notation", activeCategorySection: null });
    goTo("category", "Notenlesen");
    timers.advance(1);
    goTo("category", "Tonarten", { activeCategorySection: "keys" });
    timers.advance(1);
    assert.deepEqual(said.slice(1), ["Notenlesen", "Tonarten"]);
  });

  t.test("Aufklapplisten: Pfeile, Pos1, Ende und Escape; Enter öffnet und wählt den aktuellen Eintrag", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    ctx.dom();
    const frame = { querySelector: sel => sel.includes("aria-haspopup") ? trigger : menu };
    const trigger = control("Auslöser", { parent: frame });
    const menu = control("Liste", { parent: frame });
    const options = ["A", "B", "C"].map(name => {
      const opt = control(name, { parent: menu });
      opt.closest = sel => sel === '[role="option"], [role^="menuitem"]' ? opt : (sel === '[role="listbox"], [role="menu"]' ? menu : null);
      return opt;
    });
    options[1].setAttribute("aria-selected", "true");
    menu.querySelectorAll = () => options;
    trigger.closest = sel => sel.includes("aria-haspopup") ? trigger : null;
    trigger.setAttribute("aria-expanded", "false");
    trigger.click = () => trigger.setAttribute("aria-expanded", String(trigger.getAttribute("aria-expanded") !== "true"));
    const press = (key, extra = {}) => {
      const event = { key, target: sb.document.activeElement, prevented: false, preventDefault() { event.prevented = true; }, stopPropagation() {}, ...extra };
      sb.handlePopupListKeys(event);
      return event.prevented;
    };
    const active = () => sb.document.activeElement.name;

    trigger.focus();
    assert.equal(press("x"), false);
    assert.ok(press("ArrowDown"));
    assert.deepEqual([trigger.getAttribute("aria-expanded"), active()], ["true", "B"], "öffnet beim gewählten Eintrag");
    const walk = [["ArrowDown", "C"], ["ArrowDown", "C"], ["Home", "A"], ["ArrowUp", "A"], ["End", "C"]];
    for (const [key, name] of walk) { assert.ok(press(key)); assert.equal(active(), name, key); }
    assert.equal(press("Enter"), false, "Auswählen bleibt dem Knopf selbst überlassen");
    assert.equal(press("ArrowDown", { ctrlKey: true }), false);
    assert.ok(press("Escape"));
    assert.deepEqual([trigger.getAttribute("aria-expanded"), active()], ["false", "Auslöser"]);
    assert.equal(press("Escape"), false, "geschlossene Liste überlässt Escape dem Fenster");
    assert.equal(press("Enter", { repeat: true }), false);
    assert.ok(press("ArrowUp"));
    assert.equal(active(), "C", "↑ öffnet beim letzten Eintrag");
  });

  t.test("Einzeltasten: standardmäßig an, abschaltbar und nur gerätebezogen gespeichert", { tier: "fast", lex: ["_keyShortcutsEnabled"] }, (ctx) => {
    ctx.resetAppState();
    const dom = ctx.dom();
    const key = getLex("KEY_SHORTCUTS_STORAGE_KEY");
    const btn = dom.el("keyShortcutsSwitch");
    const row = dom.el("keyShortcutsRow");
    row.classList.add("hidden");
    let toggle;
    btn.addEventListener = (type, fn) => { if (type === "click") toggle = fn; };
    sb.localStorage.removeItem(key);
    sb.initKeyShortcutsSetting();
    assert.ok(sb.areKeyShortcutsEnabled());
    assert.ok(row.classList.contains("hidden"), "ohne Maus oder Tastatur nicht im Weg");
    toggle();
    assert.deepEqual([sb.areKeyShortcutsEnabled(), btn.getAttribute("aria-checked"), sb.localStorage.getItem(key)], [false, "false", "0"]);
    sb.initKeyShortcutsSetting();
    assert.equal(sb.areKeyShortcutsEnabled(), false, "bleibt nach dem Neustart aus");
    assert.ok(!row.classList.contains("hidden"), "ausgeschaltet immer erreichbar");
    sb.setKeyShortcutsEnabled(true);
    assert.equal(sb.localStorage.getItem(key), null);
  });

  t.test("Rückgängig-Hinweis: läuft nicht ab, solange der Fokus darauf steht, und gibt ihn danach zurück", { tier: "fast", lex: ["_appToastFadeTimer", "_appToastHideTimer", "_appToastReturnFocus"] }, (ctx) => {
    ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    const dom = ctx.dom();
    const toast = dom.el("appToast");
    const action = control("Rückgängig");
    toast.contains = el => el === action;
    toast.appendChild = () => {};
    sb.document.createElement = () => action;
    const before = control("Menü");
    sb.document.querySelector = sel => sel === "#zurueck" ? before : null;
    sb.showUndoToast("Gelöscht", () => {}, { returnFocus: "#zurueck" });
    action.focus();
    timers.advance(30000);
    assert.ok(toast.classList.contains("is-visible"), "bleibt stehen");
    sb.hideAppToast();
    timers.advance(300);
    assert.equal(sb.document.activeElement, before);

    sb.showUndoToast("Gelöscht", () => {});
    timers.advance(6400);
    assert.ok(toast.classList.contains("is-visible"));
    timers.advance(1000);
    assert.ok(!toast.classList.contains("is-visible"), "ohne Fokus läuft die Zeit ab");
  });
};
