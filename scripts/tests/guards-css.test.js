// CSS- & A11y-Regelwächter (statisch, Tier „fast“): prüft die Grundregeln aus AGENTS.md direkt an css/*.css
// und an den Schrift-Angaben in JS/HTML – ohne Browser.
//  • :hover nur innerhalb von @media (hover: hover)
//  • font-family nur Lauscher Sans / Lauscher Display (+ RTL-Rückfall Noto Naskh Arabic, inherit, var(--font-display))
//  • color-mix() hat davor eine einfache Rückfallfarbe für dieselbe Eigenschaft
//  • WCAG-Kontrast (≥ 4,5:1) von --status-*-text und den Grundtext-Tokens auf den Grundflächen sowie --*-strong auf --sage/--peach/--lilac
//    in allen Themes (hell & dunkel); --status-ok/-warn/-err als Fläche/Symbol ≥ 3:1 auf Seitengrund & Karte
//  • Themes für Farbsehschwächen (css/color-vision.css): Richtig und Falsch bleiben unter der jeweiligen Simulation getrennt
//  • outline: none in :focus-Regeln nur mit sichtbarem Ersatz (Rahmen, Schatten, Fläche, SVG-Strich)
//  • Hochkontrast (css/forced-colors.css): Farbvariablen vollständig, Zustände abgedeckt, nur Systemfarben
//  • keine Überschriften oder verschachtelten Bedienelemente in <button> (index.html)
//  • ein-/ausblendende Ansichten ohne Hintergrundfläche, Animationsdauer passend zum Rückfall in js/navigation.js
// Bestandsverstöße stehen bewusst sichtbar in den Allowlists unten (mit Begründung) – neue Verstöße lassen den Test scheitern.
"use strict";

const cssLib = require("./lib/css.js");
const { simulateColorVision, deltaE2000 } = require("./lib/color-vision.js");

// ── Allowlists ────────────────────────────────────────────────────────────────────────────────────────────────
// color-mix() ohne vorherige Rückfallfarbe. Schlüssel: Selektor (erste Zeile) + Eigenschaft. Ohne color-mix-Unterstützung
// (Safari < 16.2, Chrome < 111) fällt hier nur ein zarter Rahmen/Hintergrund weg; Text bleibt lesbar.
const COLOR_MIX_FALLBACK_ALLOWLIST = new Map([]);

// @container exstage ohne wörtliche Entsprechung: Jede Bühnenart braucht einen Rückfall für Browser ohne Container
// Queries (Safari 15.4–15.x, app.js setzt :root.no-container-queries) – oder einen Grund, warum keiner nötig ist.
// Prüfen mit runLauscherSmoke({ emulateNoContainerQueries: true }) (scripts/browser-smoke.js). Gruppen nach dem
// ersten Selektor des Blocks (classifyExstageBlock); eine neue Bühnenart lässt den Test scheitern.
const NO_CONTAINER_QUERY_FALLBACKS = new Map([
  ["standard", "Rückfall: :root.no-container-queries #viewExercise.fit-1 … fit-4 .central-stage (Ende der Übungs-Verdichtung)"],
  ["coach", "Rückfall: :root.no-container-queries #viewExercise.fit-2/3 … Tutorial-Coach (Abschnitt „Tutorial-Coach“)"],
  ["theme", "Analog-Studio mit eigenem Rückfall; Mitternacht-Signatur ist reine Deko ohne Einfluss auf die Höhe"],
  ["sing", "kein eigener Rückfall: die .fit-Stufen fangen die Höhe ab (Smoke ohne Container Queries 231/231 grün, 16.12.); es fehlt nur die feinere Verdichtung (kleinerer Sticker, gekürzte Beschreibung)"],
  ["soundstage", "kein eigener Rückfall: die .fit-Stufen fangen die Höhe ab (Smoke ohne Container Queries grün, 16.12.)"],
  ["interval-visual", "kein eigener Rückfall: die .fit-Stufen fangen die Höhe ab (Smoke ohne Container Queries mit Abstandshilfe grün, 16.12.)"],
  ["warmup", "Rückfall über die Fensterhöhe (#viewWarmup hat keine .fit-Stufen): @media (max-height: 395px / 331px) im Querformat-Block"],
]);

// Schriftangaben in JS/HTML ohne Lauscher-Schrift. Schlüssel: Datei|Zeileninhalt-Ausschnitt.
const FONT_FAMILY_JS_ALLOWLIST = [
  { file: "js/freeplay.js", match: 'font-family="serif"', reason: "Rückfall-Notenschlüssel (𝄞/𝄢) nur ohne getNotationClefGlyphSVG – notation.js lädt immer vorher, Pfad praktisch tot; Lauscher Sans hat keine Notenschlüssel-Glyphen" },
];

// Kontrast-Paare, die (noch) unter 4,5:1 liegen dürfen. Schlüssel: theme|appearance|text|fläche.
const CONTRAST_ALLOWLIST = new Map([]);

// :focus-Regeln mit outline: none ohne sichtbaren Ersatz. Schlüssel: Selektor. Nur Elemente, die den Fokus ausschließlich
// programmatisch bekommen (kein Bedienelement) – Bedienelemente brauchen immer einen Ersatzring.
const FOCUS_OUTLINE_ALLOWLIST = new Map([
  [".modal-dialog:focus", "Dialog-Container bekommt den Fokus nur programmatisch beim Öffnen (Bildschirmleser), kein Bedienelement"],
  ['.welcome-onboarding [tabindex="-1"]:focus', "Schritt-Überschriften bekommen den Fokus nur programmatisch (focusWelcomeStep)"],
  [".input-prompt:focus", "Prüfungsfrage bekommt den Fokus nur programmatisch beim Fragewechsel (focusExamQuestion), kein Bedienelement"],
  ["main:focus", "Ansicht bekommt den Fokus nur programmatisch beim Seitenwechsel (focusViewStart); sichtbar wird er am unterstrichenen Titel der Kopfzeile"],
  ["#exerciseTutorialCard:focus", "Karte der Einführung bekommt den Fokus nur programmatisch zu Beginn eines Schritts (focusViewStart); sichtbar wird er am unterstrichenen Titel"],
  [".exam-result-title:focus", "Überschrift der Ergebnisseite bekommt den Fokus nur programmatisch (openExamResultView), kein Bedienelement"],
]);

// ── Hilfen ────────────────────────────────────────────────────────────────────────────────────────────────────
const ALLOWED_FONT_NAMES = ["Lauscher Sans", "Lauscher Display"];
// Arabische Schrift-Kette (ui-design.md: „Für Urdu/Arabisch bleibt … die arabische Schrift-Kette“) – nur in ur/ar-Regeln
const RTL_LEAD_FONTS = ["Noto Naskh Arabic", "Noto Nastaliq Urdu", "Geeza Pro", "Noto Sans Arabic"];

// Regel: Die erste Schrift der Liste ist Lauscher Sans/Display (oder var(--font-…)); danach dürfen System-Rückfälle folgen,
// die nur greifen, solange die eingebettete Schrift noch lädt. In RTL-Regeln ([data-lang="ur"|"ar"]) führt die arabische Kette.
function familyListAllowed(value, opts = {}) {
  const v = String(value || "").trim().replace(/\s*!important$/, "");
  if (!v) return true;
  if (/^(inherit|initial|unset|revert)$/i.test(v)) return true;
  const families = cssLib.splitTopLevel(v).map(f => f.trim().replace(/^['"]|['"]$/g, ""));
  const first = families[0];
  if (/^var\(--font-[\w-]+\)$/.test(first)) return true;
  if (ALLOWED_FONT_NAMES.includes(first)) return true;
  if (opts.rtl && RTL_LEAD_FONTS.includes(first)) return true;
  return false;
}

const isRtlScopedRule = (node) => (node.selectors || []).length > 0 && node.selectors.every(s => /data-lang="(?:ur|ar)"|\[dir="rtl"\]/.test(s));

// Variablen in :root ohne Farbe für SVG/Canvas (Schrift, Radien, Schatten, Kanten, Abdunkelung hinter Dialogen)
const HC_NON_COLOR_TOKENS = /^--(?:font-|radius-|shadow-|tactile-|backdrop-scrim$)/;

module.exports = (t) => {
  const { assert, fs, path, ROOT, getLex } = t;
  const sheets = cssLib.readStylesheets(ROOT);
  let treeCache = null;
  function tree() {
    if (!treeCache) {
      // Jede Datei separat parsen, die Regeln für dateiübergreifende Prüfungen in Link-Reihenfolge sammeln.
      treeCache = { type: "root", children: [] };
      for (const sheet of sheets) {
        sheet.tree = cssLib.parseCss(sheet.text);
        cssLib.walk(sheet.tree, node => { node.file = sheet.file; });
        treeCache.children.push(...sheet.tree.children);
      }
    }
    return treeCache;
  }

  t.suite("guards-css");

  t.test("CSS-Parser liest alle Stylesheets aus index.html genau einmal und vollständig", { tier: "fast", isolate: false }, () => {
    const files = fs.readdirSync(path.join(ROOT, "css")).filter(f => f.endsWith(".css")).map(f => "css/" + f);
    assert.deepStrictEqual(sheets.map(s => s.file).sort(), files.sort(), "Fehlender oder doppelter Stylesheet-Link");
    assert.equal(sheets[0].file, "css/tokens-themes.css");
    assert.deepStrictEqual(sheets.slice(-2).map(s => s.file), ["css/exercise-fit-touch.css", "css/forced-colors.css"]);
    let rules = 0, decls = 0;
    cssLib.walk(tree(), (node) => {
      if (node.type === "rule") rules++;
      decls += (node.decls || []).length;
    });
    assert.ok(rules > 1000, `zu wenige Regeln erkannt (${rules}) – Parser kaputt?`);
    assert.ok(decls > rules, "Deklarationen fehlen");
    for (const sheet of sheets) {
      const lastLine = sheet.text.split("\n").length;
      let maxLine = 0;
      cssLib.walk(sheet.tree, node => { maxLine = Math.max(maxLine, node.line); });
      assert.ok(maxLine > lastLine * 0.95, `${sheet.file}: Parser endet bei Zeile ${maxLine} von ${lastLine} – unbalancierte Klammer?`);
    }
  });

  t.test("Touch-Tippflächen für kleine Knöpfe und Tipp-Blase sind mindestens 44 × 44 px groß", { tier: "fast", isolate: false }, () => {
    let positioned, expanded, bubbleFound = false;
    cssLib.walk(tree(), (node, ancestors) => {
      if (node.type !== "rule" || !ancestors.some(a => a.name === "media" && /\(\s*pointer:\s*coarse\s*\)/.test(a.prelude))) return;
      const anchor = /^:where\(([\s\S]+)\)$/.exec(node.selector);
      if (anchor && anchor[1].includes(".icon-btn") && node.decls.some(d => d.prop === "position" && d.value === "relative")) {
        positioned = cssLib.splitTopLevel(anchor[1]).sort();
      }
      const buttons = /^:is\(([\s\S]+)\)::before$/.exec(node.selector);
      const bubble = node.selector === ".modes-root-hint-bubble::after";
      if (bubble) bubbleFound = true;
      else if (buttons && buttons[1].includes(".icon-btn")) expanded = cssLib.splitTopLevel(buttons[1]).sort();
      else return;
      const props = Object.fromEntries(node.decls.map(d => [d.prop, d.value.replace(/\s/g, "")]));
      assert.equal(props.position, "absolute", `${node.file}:${node.line} position`);
      for (const key of ["width", "height"]) {
        const size = /^max\(100%,([\d.]+)px\)$/.exec(props[key]);
        assert.ok(size && Number(size[1]) >= 44, `${node.file}:${node.line} ${key}`);
      }
    });
    assert.ok(bubbleFound && expanded, "Touch-Tippflächen fehlen");
    assert.deepStrictEqual(expanded, positioned, "Die beiden Listen für Touch-Tippflächen müssen übereinstimmen");
  });

  t.test(":hover-Regeln stehen nur in @media (hover: hover)", { tier: "fast", isolate: false }, () => {
    const bad = [];
    cssLib.walk(tree(), (node, ancestors) => {
      if (node.type !== "rule") return;
      if (!node.selectors.some(s => /:hover\b/.test(s))) return;
      const guarded = ancestors.some(a => a.type === "at" && a.name === "media" && /\(\s*hover\s*:\s*hover\s*\)/.test(a.prelude));
      if (!guarded) bad.push(`${node.file}:${node.line} ${node.selectors.join(", ").slice(0, 100)}`);
    });
    assert.deepStrictEqual(bad, [], `:hover außerhalb von @media (hover: hover):\n  ${bad.join("\n  ")}`);
  });

  t.test("font-family in css/*.css nur Lauscher Sans / Display (RTL-Rückfall erlaubt)", { tier: "fast", isolate: false }, () => {
    const bad = [];
    cssLib.walk(tree(), (node) => {
      for (const d of node.decls || []) {
        const rtl = isRtlScopedRule(node);
        if (d.prop === "font-family" && !familyListAllowed(d.value, { rtl })) bad.push(`${node.file}:${d.line} font-family: ${d.value}`);
        if (d.prop === "font" && /,|['"]/.test(d.value)) {
          // Kurzschreibweise: Familienliste steht am Ende (nach der Größe)
          const m = /\d(?:px|rem|em|%)?(?:\/[\d.]+\w*)?\s+(.+)$/.exec(d.value);
          if (m && !familyListAllowed(m[1], { rtl })) bad.push(`${node.file}:${d.line} font: ${d.value}`);
        }
        if (/^--font-/.test(d.prop) && !familyListAllowed(d.value, { rtl })) bad.push(`${node.file}:${d.line} ${d.prop}: ${d.value}`);
      }
    });
    assert.deepStrictEqual(bad, [], `Unerlaubte Schriften:\n  ${bad.join("\n  ")}`);
  });

  t.test("font-family/ctx.font in JS & HTML nennen eine Lauscher-Schrift (SVG/Canvas)", { tier: "fast", isolate: false }, () => {
    const files = ["index.html", "app.js", "audio.js", "knowledge.js", "i18n.js"]
      .concat(fs.readdirSync(path.join(ROOT, "js")).filter(f => f.endsWith(".js")).map(f => "js/" + f));
    const patterns = [
      /font-family\s*=\s*(["'])(.*?)\1/g,           // SVG-Attribut font-family="…"
      /font-family\s*:\s*([^;"`}<]+)/g,             // Inline-Style in Template-Strings
      /\.font\s*=\s*(["'`])(.*?)\1/g,               // Canvas ctx.font = "…"
      /fontFamily\s*=\s*(["'`])(.*?)\1/g,
    ];
    const bad = [];
    const usedAllow = new Set();
    for (const rel of files) {
      const text = fs.readFileSync(path.join(ROOT, rel), "utf8");
      const lines = text.split("\n");
      lines.forEach((line, i) => {
        for (const re of patterns) {
          re.lastIndex = 0;
          let m;
          while ((m = re.exec(line))) {
            let value = (m.length > 2 ? m[2] : m[1]).trim();
            if (re === patterns[2] || re === patterns[3]) value = value.replace(/^.*?(?:\d|\})(?:px|rem|em)\s+/, "");   // „700 ${n}px 'Lauscher Sans'“
            if (/^\$\{[^}]*\}$/.test(value)) continue;                                        // komplett dynamisch (z. B. aus CSS-Variable gelesen)
            value = value.replace(/&quot;|&#39;/g, "'");
            if (familyListAllowed(value)) continue;
            const allow = FONT_FAMILY_JS_ALLOWLIST.find(a => a.file === rel && line.includes(a.match));
            if (allow) { usedAllow.add(allow); continue; }
            bad.push(`${rel}:${i + 1} ${m[0].slice(0, 90)}`);
          }
        }
      });
    }
    assert.deepStrictEqual(bad, [], `Schriftangaben ohne Lauscher-Schrift:\n  ${bad.join("\n  ")}`);
    const stale = FONT_FAMILY_JS_ALLOWLIST.filter(a => !usedAllow.has(a));
    assert.deepStrictEqual(stale.map(a => a.file + " " + a.match), [], "Veraltete Einträge in FONT_FAMILY_JS_ALLOWLIST – bitte entfernen");
  });

  t.test("@container exstage: jede Bühnenart hat einen Rückfall ohne Container Queries (oder einen Grund)", { tier: "fast", isolate: false }, () => {
    const stripNot = (sel) => sel.replace(/:not\((?:[^()]|\([^()]*\))*\)/g, "");
    const classifyExstageBlock = (sel) => {
      const s = stripNot(sel);
      if (/data-theme=/.test(s)) return "theme";
      if (/coach|scaffold|lupe/.test(s)) return "coach";
      if (/#viewWarmup|warmup-/.test(s) && !/#viewExercise/.test(s)) return "warmup";
      if (/is-sing-match|sing-trace/.test(s)) return "sing";
      if (/is-soundstage|\.ss-/.test(s)) return "soundstage";
      if (/has-interval-visual|interval-visual/.test(s)) return "interval-visual";
      if (/central-stage|#centralStageCard|stage-/.test(s)) return "standard";
      return null;
    };
    const unknown = [];
    const used = new Set();
    let blocks = 0;
    cssLib.walk(tree(), (node) => {
      if (node.type !== "at" || node.name !== "container" || !/^exstage\b/.test(node.prelude)) return;
      blocks++;
      let first = null;
      cssLib.walk(node, (n) => { if (!first && n.type === "rule") first = n.selectors[0]; });
      const group = first ? classifyExstageBlock(first) : null;
      if (!group || !NO_CONTAINER_QUERY_FALLBACKS.has(group)) unknown.push(`${node.file}:${node.line} @container ${node.prelude} – ${first || "(leer)"} → ${group || "unbekannte Bühnenart"}`);
      else used.add(group);
    });
    assert.ok(blocks >= 30, `nur ${blocks} @container-exstage-Blöcke gefunden`);
    assert.deepStrictEqual(unknown, [], "Neue Bühnenart mit @container exstage: Rückfall unter :root.no-container-queries anlegen (bzw. Grund) und in NO_CONTAINER_QUERY_FALLBACKS eintragen");
    const stale = [...NO_CONTAINER_QUERY_FALLBACKS.keys()].filter(k => !used.has(k));
    assert.deepStrictEqual(stale, [], "Veraltete Gruppen in NO_CONTAINER_QUERY_FALLBACKS");
    // Die Einsing-Rückfälle hängen an der Fensterhöhe – ohne sie läuft die Bühne im Querformat über (gemessen 16.12.)
    const css = sheets.map(s => s.text).join("\n");
    assert.ok(/@media \(max-height: 395px\)[\s\S]{0,400}:where\(:root\.no-container-queries\) #viewWarmup/.test(css), "Einsing-Rückfall (Bühne ≤ 300 px) fehlt");
    assert.ok(/@media \(max-height: 331px\)[\s\S]{0,400}:where\(:root\.no-container-queries\) #viewWarmup/.test(css), "Einsing-Rückfall (Bühne ≤ 236 px) fehlt");
  });

  t.test("color-mix() hat eine einfache Rückfallfarbe (Bestand in Allowlist)", { tier: "fast", isolate: false }, () => {
    const bad = [];
    const usedAllow = new Set();
    cssLib.walk(tree(), (node) => {
      const decls = node.decls || [];
      decls.forEach((d, i) => {
        if (!/color-mix\(/.test(d.value)) return;
        if (d.prop.startsWith("--")) return; // Custom Properties: Rückfall muss beim Verbraucher liegen (dort geprüft, wenn direkt)
        const hasFallback = decls.slice(0, i).some(p => p.prop === d.prop && !/color-mix\(/.test(p.value));
        if (hasFallback) return;
        const key = `${(node.selectors && node.selectors[0] || "").trim()}|${d.prop}`;
        if (COLOR_MIX_FALLBACK_ALLOWLIST.has(key)) { usedAllow.add(key); return; }
        bad.push(`${node.file}:${d.line} ${key}  (${d.value.slice(0, 70)})`);
      });
    });
    assert.deepStrictEqual(bad, [], "color-mix() ohne vorherige Rückfallfarbe (vorher z. B. `background: var(--surface-warm);` setzen):\n  " + bad.join("\n  "));
    const stale = [...COLOR_MIX_FALLBACK_ALLOWLIST.keys()].filter(k => !usedAllow.has(k));
    assert.deepStrictEqual(stale, [], "Veraltete Einträge in COLOR_MIX_FALLBACK_ALLOWLIST – Rückfall ist inzwischen da, Eintrag entfernen");
  });

  t.test("WCAG-Kontrast ≥ 4,5:1 für Status- & Grundtext-Tokens sowie Akzent auf Pastell, Statusflächen ≥ 3:1 in allen Themes (hell & dunkel)", { tier: "fast", isolate: false }, () => {
    const themes = getLex("VALID_THEMES").slice();
    assert.ok(themes.length >= 9, "VALID_THEMES nicht lesbar");
    const tokenSets = buildRootTokenResolver(tree());
    const darkOnly = new Set(["metal", "mitternacht", "klangkosmos"]);
    const TEXT_TOKENS = ["--status-ok-text", "--status-warn-text", "--status-err-text", "--raccoon-dark", "--raccoon-muted", "--text-muted"];
    const SURFACES = ["--bg-base", "--surface-white", "--surface-card", "--surface-warm"];
    const failures = [];
    const unresolved = [];
    let checked = 0;
    for (const theme of themes) {
      for (const appearance of darkOnly.has(theme) ? ["dark"] : ["light", "dark"]) {
        const tokens = tokenSets(theme, appearance);
        for (const fgName of TEXT_TOKENS) {
          for (const bgName of SURFACES) {
            const fg = tokens.resolve(`var(${fgName})`);
            const bg = tokens.resolve(`var(${bgName})`);
            if (!fg || !bg) { unresolved.push(`${theme}/${appearance} ${fgName} auf ${bgName}`); continue; }
            const ratio = cssLib.contrastRatio(cssLib.compositeOver(fg, bg), bg);
            checked++;
            const key = `${theme}|${appearance}|${fgName}|${bgName}`;
            if (ratio < 4.5 && !CONTRAST_ALLOWLIST.has(key)) failures.push(`${theme}/${appearance}: ${fgName} auf ${bgName} = ${ratio.toFixed(2)}:1`);
          }
        }
      }
    }
    // Akzent-Schrift auf voller Pastell-Fläche (Zieltags, gedrückte Chips, Tastenbeschriftungen)
    for (const theme of themes) {
      for (const appearance of darkOnly.has(theme) ? ["dark"] : ["light", "dark"]) {
        const tokens = tokenSets(theme, appearance);
        for (const accent of ["sage", "peach", "lilac"]) {
          const fg = tokens.resolve(`var(--${accent}-strong)`);
          const bg = tokens.resolve(`var(--${accent})`);
          if (!fg || !bg) { unresolved.push(`${theme}/${appearance} --${accent}-strong auf --${accent}`); continue; }
          const ratio = cssLib.contrastRatio(cssLib.compositeOver(fg, bg), bg);
          checked++;
          if (ratio < 4.5) failures.push(`${theme}/${appearance}: --${accent}-strong auf --${accent} = ${ratio.toFixed(2)}:1`);
        }
        // Statusfarben als Fläche/Rahmen/Symbol: Nicht-Text-Kontrast ≥ 3:1 (WCAG 1.4.11)
        for (const status of ["--status-ok", "--status-warn", "--status-err"]) {
          for (const surface of ["--bg-base", "--surface-card"]) {
            const fg = tokens.resolve(`var(${status})`);
            const bg = tokens.resolve(`var(${surface})`);
            if (!fg || !bg) { unresolved.push(`${theme}/${appearance} ${status} auf ${surface}`); continue; }
            const ratio = cssLib.contrastRatio(cssLib.compositeOver(fg, bg), bg);
            checked++;
            if (ratio < 3) failures.push(`${theme}/${appearance}: ${status} auf ${surface} = ${ratio.toFixed(2)}:1 (Ziel 3:1)`);
          }
        }
      }
    }
    assert.deepStrictEqual(unresolved, [], "Tokens nicht auflösbar:\n  " + unresolved.join("\n  "));
    assert.ok(checked >= 300, `zu wenige Kontrastpaare geprüft (${checked})`);
    assert.deepStrictEqual(failures, [], "Kontrast unter 4,5:1:\n  " + failures.join("\n  "));
  });

  t.test("Themes für Farbsehschwächen: Richtig und Falsch bleiben mit der jeweiligen Farbsehschwäche unterscheidbar (hell & dunkel)", { tier: "fast", isolate: false }, () => {
    const tokenSets = buildRootTokenResolver(tree());
    // Paare, die allein eine Antwort als richtig oder falsch zeigen: Kachel, Rahmen/Schrift, Symbol, Klaviertaste
    const PAIRS = [["--sage", "--peach"], ["--sage-strong", "--peach-strong"], ["--status-ok", "--status-err"], ["--sage", "--key-wrong-bg"]];
    // Mindestabstand (CIEDE2000). Ohne Farben trägt allein die Helligkeit, die auch die Schrift auf der Fläche begrenzt.
    const MIN = { protan: 30, deutan: 30, tritan: 30, achromat: 15 };
    const smallest = (theme, appearance, kind) => {
      const tokens = tokenSets(theme, appearance);
      return PAIRS.map(([a, b]) => {
        const [ca, cb] = [a, b].map(name => tokens.resolve(`var(${name})`));
        assert.ok(ca && cb, `${theme}/${appearance}: ${a} oder ${b} nicht auflösbar`);
        return { pair: `${a} ↔ ${b}`, distance: deltaE2000(simulateColorVision(ca, kind), simulateColorVision(cb, kind)) };
      }).sort((x, y) => x.distance - y.distance)[0];
    };

    // Gegenprobe: Reines Rot und Grün rücken zusammen, Grau bleibt Grau, das Standard-Theme fällt durch
    const [red, green, gray] = ["#C00000", "#7A7A00", "#808080"].map(cssLib.parseColor);
    assert.ok(deltaE2000(simulateColorVision(red, "deutan"), simulateColorVision(green, "deutan")) < deltaE2000(red, green) / 2, "Simulation wirkungslos");
    for (const kind of Object.keys(MIN)) assert.ok(deltaE2000(simulateColorVision(gray, kind), gray) < 1, `Grau verfärbt sich (${kind})`);
    assert.ok(smallest("waldlichtung", "light", "protan").distance < 10, "Der Wächter erkennt Grün neben Pfirsich nicht mehr als verwechselbar");

    const ids = [...getLex("COLOR_VISION_THEMES")].map(item => item.id);
    assert.deepStrictEqual(ids, Object.keys(MIN).map(kind => `cvd-${kind}`));
    const failures = [];
    for (const id of ids) {
      const kind = id.replace("cvd-", "");
      for (const appearance of ["light", "dark"]) {
        const { pair, distance } = smallest(id, appearance, kind);
        if (distance < MIN[kind]) failures.push(`${id}/${appearance}: ${pair} = ${distance.toFixed(1)} (Ziel ${MIN[kind]})`);
      }
    }
    assert.deepStrictEqual(failures, [], "Unter der Simulation zu ähnlich:\n  " + failures.join("\n  "));

    // Heller und dunkler Block setzen dieselben Variablen, sonst bleibt im Dunkelmodus ein heller Wert stehen
    const sheet = sheets.find(s => s.file === "css/color-vision.css").tree.children.filter(n => n.type === "rule");
    for (const id of ids) {
      const [light, dark] = [`:root[data-theme="${id}"]`, `:root[data-theme="${id}"][data-appearance="dark"]`]
        .map(sel => sheet.filter(n => n.selectors.join() === sel).flatMap(n => n.decls.map(d => d.prop)).sort());
      assert.ok(light.length > 40, `${id}: Farbblock nicht gefunden`);
      assert.deepStrictEqual(dark, light, `${id}: heller und dunkler Block setzen verschiedene Variablen`);
    }

    // Vorschau-Tupfer und Statusleisten-Farbe (JS, Kopfskript) passen zu den Variablen im CSS
    const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    const palette = getLex("THEME_PALETTE_META");
    for (const id of ids) {
      for (const appearance of ["light", "dark"]) {
        const { tokens } = tokenSets(id, appearance);
        const meta = palette[id][appearance];
        assert.deepStrictEqual([meta.bg, ...meta.swatches], ["--bg-base", "--bg-base", "--sage", "--peach", "--lilac"].map(name => tokens.get(name).value), `THEME_PALETTE_META ${id}/${appearance}`);
      }
      assert.ok(html.includes(`"${id}": { light: "${palette[id].light.bg}", dark: "${palette[id].dark.bg}" }`), `metaColors im Kopfskript: ${id}`);
    }
  });

  t.test("var(--x) ohne Rückfall verweist nur auf definierte Custom Properties (CSS oder per JS gesetzt)", { tier: "fast", isolate: false }, () => {
    // Undefinierte Variable ohne Rückfall macht die Deklaration ungültig: Rahmen-Kurzschreibweisen verschwinden ganz,
    // Farben erben nur zufällig etwas Passendes.
    const declared = new Set();
    cssLib.walk(tree(), (node) => {
      for (const d of node.decls || []) if (d.prop.startsWith("--")) declared.add(d.prop);
    });
    const jsFiles = ["index.html", "app.js"].concat(fs.readdirSync(path.join(ROOT, "js")).filter(f => f.endsWith(".js")).map(f => "js/" + f));
    for (const rel of jsFiles) {
      const text = fs.readFileSync(path.join(ROOT, rel), "utf8");
      for (const m of text.matchAll(/["'`](--[\w-]+)["'`]/g)) declared.add(m[1]);
    }
    const bad = [];
    cssLib.walk(tree(), (node) => {
      for (const d of node.decls || []) {
        for (const m of String(d.value).matchAll(/var\(\s*(--[\w-]+)\s*(,)?/g)) {
          if (!m[2] && !declared.has(m[1])) bad.push(`${node.file}:${d.line} ${d.prop}: ${d.value.slice(0, 60)}`);
        }
      }
    });
    assert.deepStrictEqual(bad, [], "Undefinierte Custom Properties ohne Rückfall:\n  " + bad.join("\n  "));
  });

  t.test("Hochkontrast: css/forced-colors.css wirkt nur dort, setzt sich durch und kennt alle Farbvariablen und Zustände", { tier: "fast", isolate: false }, () => {
    const sheet = sheets.find(s => s.file === "css/forced-colors.css");
    const media = sheet.tree.children;
    assert.equal(media.length, 1, "Alles gehört in einen @media-Block");
    assert.match(media[0].prelude, /^\(forced-colors: active\)$/);
    assert.deepStrictEqual(media[0].children.map(n => n.name), ["layer"], "Alles gehört in @layer forced-colors (schlägt sonst fremdes !important nicht)");
    const rules = [];
    cssLib.walk(media[0], (node) => { if (node.type === "rule") rules.push(node); });
    const weak = [];
    const literal = [];
    for (const node of rules) {
      for (const d of node.decls) {
        if (!d.important) weak.push(`${node.file}:${d.line} ${d.prop}`);
        if (/#[0-9a-f]{3,8}\b|\b(?:rgb|hsl|color-mix)a?\(/i.test(d.value)) literal.push(`${node.file}:${d.line} ${d.prop}: ${d.value}`);
      }
    }
    assert.deepStrictEqual(weak, [], "Ohne !important verliert eine Regel in @layer gegen alle übrigen:\n  " + weak.join("\n  "));
    assert.deepStrictEqual(literal, [], "Nur Systemfarben oder --hc-*:\n  " + literal.join("\n  "));

    // SVG und Canvas behalten im Hochkontrast ihre Farben – jede Farbvariable der App braucht deshalb eine Systemfarbe
    const palette = new Set(rules.filter(n => n.selectors.join() === "svg,canvas").flatMap(n => n.decls.map(d => d.prop)));
    const root = sheets.find(s => s.file === "css/tokens-themes.css").tree.children.find(n => n.type === "rule" && n.selectors.join() === ":root");
    const missing = root.decls.filter(d => d.prop.startsWith("--") && !HC_NON_COLOR_TOKENS.test(d.prop) && !palette.has(d.prop)).map(d => d.prop);
    assert.deepStrictEqual([...new Set(missing)], [], "Farbvariablen fehlen im Abschnitt „SVG & Canvas“ von css/forced-colors.css: " + missing.join(", "));

    // Kleine Klaviatur der Übungshilfe: gefüllt sind nur Grundton und Zieltöne, alle anderen Tasten bleiben leer
    const colors = new Map(rules.filter(n => n.selectors.join() === "svg,canvas").flatMap(n => n.decls.map(d => [d.prop, d.value])));
    const fills = new Map();
    cssLib.walk(sheets.find(s => s.file === "css/input-landscape-tools.css").tree, (node) => {
      if (node.type !== "rule") return;
      for (const sel of node.selectors.filter(s => s.startsWith(".ikb-"))) fills.set(sel, colors.get((node.decls.find(d => d.prop === "fill")?.value || "").slice(4, -1)));
    });
    for (const sel of [".ikb-white", ".ikb-black"]) {
      assert.equal(fills.get(sel), "var(--hc-paper)", sel);
      assert.equal(fills.get(`${sel}.is-root`), "var(--hc-accent)", `${sel}.is-root`);
      assert.equal(fills.get(`${sel}.is-end.is-reveal`), "var(--hc-accent)", `${sel}.is-end`);
    }

    const all = rules.flatMap(n => n.selectors).join("\n");
    for (const state of ['[aria-pressed="true"]', '[aria-checked="true"]', '[aria-selected="true"]', "[aria-current]", '[aria-invalid="true"]',
      ".active", ".is-active", ".is-selected", ".bar-active", ".btn-correct", ".btn-wrong", ".key-correct", ".key-wrong", ".is-wrong", ":focus-visible"]) {
      assert.ok(all.includes(state), `Zustand ${state} ist im Hochkontrast nicht erkennbar`);
    }
  });

  t.test("outline: none in :focus-Regeln nur mit sichtbarem Ersatz-Fokusring (Bestand in Allowlist)", { tier: "fast", isolate: false }, () => {
    const REPLACEMENT = /^(box-shadow|border(-[a-z-]+)?|background(-color)?|outline-color|stroke(-width)?|text-decoration(-[a-z-]+)?)$/;
    const rules = [];
    cssLib.walk(tree(), (node) => { if (node.type === "rule") rules.push(node); });
    const bad = [];
    const used = new Set();
    for (const node of rules) {
      if (!(node.decls || []).some(d => d.prop === "outline" && /^(none|0)\b/.test(d.value))) continue;
      if ((node.decls || []).some(d => REPLACEMENT.test(d.prop))) continue;
      for (const sel of node.selectors) {
        const s = sel.trim();
        if (!/:focus/.test(s)) continue;
        // :focus:not(:focus-visible) unterdrückt nur den Maus-Fokus – die Tastatur behält ihren Ring
        if (/:focus:not\(:focus-visible\)/.test(s)) continue;
        if (FOCUS_OUTLINE_ALLOWLIST.has(s)) { used.add(s); continue; }
        // Ersatz an einem Kind-Element derselben Fokus-Regel (z. B. SVG-Strich der Trefferfläche)
        const childFix = rules.some(r => r !== node && r.selectors.some(o => o.trim().startsWith(s + " ") || o.trim().startsWith(s + ">"))
          && (r.decls || []).some(d => REPLACEMENT.test(d.prop) || (d.prop === "outline" && !/^(none|0)\b/.test(d.value))));
        if (!childFix) bad.push(`${node.file}:${node.line} ${s}`);
      }
    }
    const stale = [...FOCUS_OUTLINE_ALLOWLIST.keys()].filter(k => !used.has(k));
    assert.deepStrictEqual(bad, [], `outline: none ohne Ersatz-Fokusring (Rahmen/Schatten/Fläche ergänzen):\n  ${bad.join("\n  ")}`);
    assert.deepStrictEqual(stale, [], `Veraltete Einträge in FOCUS_OUTLINE_ALLOWLIST:\n  ${stale.join("\n  ")}`);
  });

  t.test("<button> in index.html enthält keine Überschriften oder Bedienelemente (Überschriften-Navigation, gültiges HTML)", { tier: "fast", isolate: false }, () => {
    const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    const re = /<button\b[^>]*>([\s\S]*?)<\/button>/g;
    const bad = [];
    let count = 0;
    let m;
    while ((m = re.exec(html))) {
      count++;
      const inner = m[1].replace(/<svg\b[\s\S]*?<\/svg>/g, "");
      const hit = inner.match(/<(h[1-6]|button|a|input|select|textarea)\b/);
      if (hit) bad.push(`index.html:${html.slice(0, m.index).split("\n").length} <${hit[1]}>`);
    }
    assert.ok(count > 100, `zu wenige <button> erkannt (${count})`);
    assert.deepStrictEqual(bad, [], `Überschrift/Bedienelement in <button> (Titel als <span>, vgl. .cat-title):\n  ${bad.join("\n  ")}`);
  });

  t.test("Ansichtswechsel: animierte Ansichten ohne Hintergrundfläche; Dauer deutlich unter dem JS-Rückfall", { tier: "fast", isolate: false }, () => {
    const painted = [];
    const animations = [];
    let delay = null;
    let order = 0;
    const firstMs = (value) => {
      const m = /(?:^|\s)(\d*\.?\d+)(ms|s)\b/.exec(value);
      return m ? Number(m[1]) * (m[2] === "s" ? 1000 : 1) : NaN;
    };
    cssLib.walk(tree(), (node, ancestors) => {
      if (node.type !== "rule") return;
      order++;
      const name = node.selectors.map(sel => (/\.view-(?:enter-|leave-|leaving)[\w-]*/.exec(sel) || [])[0]).find(Boolean);
      const inKeyframes = ancestors.some(a => a.type === "at" && a.name === "keyframes" && /^view(?:SlideFrom|LeaveTo)/.test(a.prelude));
      if (!name && !inKeyframes) return;
      const reduced = ancestors.some(a => a.type === "at" && /prefers-reduced-motion/.test(a.prelude));
      for (const d of node.decls) {
        if (/^background(?:-color|-image)?$/.test(d.prop) && !/^(?:none|transparent)$/.test(d.value)) painted.push(`${node.file}:${d.line} ${d.prop}: ${d.value}`);
        if (d.prop === "animation" && !reduced) animations.push({ name, order, ms: firstMs(d.value) });
        if (d.prop === "animation-delay" && !reduced) delay = { name, order, ms: firstMs(d.value) };
      }
    });
    const enter = animations.filter(a => a.name.startsWith(".view-enter-from-"));
    const leave = animations.filter(a => a.name.startsWith(".view-leave-to-"));
    assert.deepStrictEqual([enter.length, leave.length, delay?.name], [2, 2, ".view-enter-after-leave"], "Klassen des Ansichtswechsels umbenannt? Wächter anpassen");

    // Verlauf, Raster, Ziegel & Sterne der Themes liegen auf dem body. Eine Fläche auf der animierten Ansicht verdeckt sie
    // als Kasten und verschwindet am Ende schlagartig.
    assert.deepStrictEqual(painted, [], `Hintergrundfläche auf einer animierten Ansicht:\n  ${painted.join("\n  ")}`);
    // Die Kurzschreibweise „animation“ setzt die Verzögerung zurück: Bei gleicher Spezifität gewinnt die spätere Regel
    assert.ok(enter.every(a => a.order < delay.order), ".view-enter-after-leave muss nach .view-enter-from-* stehen, sonst wirkt die Verzögerung nicht");
    const longest = Math.max(...enter.map(a => a.ms + delay.ms), ...leave.map(a => a.ms));
    const fallbackMs = getLex("VIEW_ANIM_FALLBACK_MS");
    assert.ok(longest * 2 <= fallbackMs, `Animation ${longest} ms, Rückfall ${fallbackMs} ms: Auf langsamen Geräten schneidet der Rückfall sie ab`);
  });

  t.test("Glas-Kapsel unten: gleiche Maße für Menü und Übungen, Übungen enden darüber, Weichzeichner abschaltbar", { tier: "fast", isolate: false }, () => {
    const css = fs.readFileSync(path.join(ROOT, "css/exercise-fit-touch.css"), "utf8");
    const rule = (re, what) => {
      const m = re.exec(css);
      assert.ok(m, `${what} fehlt oder umbenannt? Wächter anpassen`);
      return m[1];
    };
    // Eine gemeinsame Regel, sonst springt die Kapsel beim Wechsel zwischen Menü und Übung
    const shared = rule(/#appBottomBar > #bottomNav\.bottom-nav,\s*#appBottomBar > \.dock-bar \{([^}]*)\}/, "Gemeinsame Kapsel-Regel");
    for (const prop of ["max-width", "height", "padding", "border-radius", "background"]) assert.match(shared, new RegExp(`(?:^|\\s)${prop}:`), `${prop} gehört in die gemeinsame Regel`);
    assert.match(rule(/#viewExercise,\s*#viewWarmup \{([^}]*)\}/, "Abstand der Übungen"), /margin-bottom:\s*var\(--bottom-bar-h\)/, "Übungen müssen über der Kapsel enden");
    assert.match(rule(/\.app-shell\.has-bottom-bar \.view-container::after \{([^}]*)\}/, "Platz am Ende scrollender Ansichten"), /var\(--bottom-bar-h\)/);
    // Ältere Safari-Versionen lösen var() hier nicht zuverlässig auf
    const blurs = [...css.matchAll(/^\s*(?:-webkit-)?backdrop-filter:\s*([^;]+);/gm)].map(m => m[1]);
    assert.ok(blurs.length >= 4 && blurs.every(v => !v.includes("var(")), "backdrop-filter der Kapsel nur mit festen Werten");
    // Nur unter der Navigation bewegt sich Inhalt. Weder Schalter noch Systemvorgabe
    // dürfen eine der beiden Ebenen (Lichtbrechung und Tönung) übrig lassen.
    for (const layer of ["before", "after"]) {
      assert.ok(css.includes(`:root:not([data-transparency="reduced"]) #bottomNav::${layer}`));
    }
    assert.match(css, /:root:not\(\[data-transparency="reduced"\]\) #bottomNav\.has-capsule-lens::before \{[^}]*filter: url\(#capsuleLens\)/);
    assert.match(css, /@media \(prefers-reduced-transparency: reduce\), \(prefers-contrast: more\)[\s\S]*?#bottomNav::before, #bottomNav::after \{\s*content: none !important;/);
  });

  t.test("Dark-only-Themes sind an allen Stellen gleich definiert (index.html-Kopfskript, state.js, a11y-smoke.js)", { tier: "fast", isolate: false }, () => {
    const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    const state = fs.readFileSync(path.join(ROOT, "js/state.js"), "utf8");
    const darkSets = [];
    const re = /\(\s*((?:\w+\s*===\s*"[\w-]+"\s*(?:\|\|\s*)?)+)\)\s*\?\s*"dark"|if\s*\(\s*((?:\w+\s*===\s*"[\w-]+"\s*(?:\|\|\s*)?)+)\)\s*effective\s*=\s*"dark"/g;
    for (const [name, text] of [["index.html", html], ["js/state.js", state]]) {
      let m;
      re.lastIndex = 0;
      while ((m = re.exec(text))) {
        const ids = [...(m[1] || m[2]).matchAll(/"([\w-]+)"/g)].map(x => x[1]).sort();
        darkSets.push({ where: `${name}:${text.slice(0, m.index).split("\n").length}`, ids: ids.join(",") });
      }
    }
    const smoke = fs.readFileSync(path.join(ROOT, "scripts/a11y-smoke.js"), "utf8").match(/DARK_ONLY_THEMES = \[([^\]]*)\]/);
    assert.ok(smoke, "DARK_ONLY_THEMES fehlt in scripts/a11y-smoke.js");
    darkSets.push({ where: "scripts/a11y-smoke.js", ids: [...smoke[1].matchAll(/"([\w-]+)"/g)].map(x => x[1]).sort().join(",") });
    assert.ok(darkSets.length >= 4, `Dark-only-Abfragen nicht gefunden (${darkSets.length})`);
    const distinct = [...new Set(darkSets.map(d => d.ids))];
    assert.strictEqual(distinct.length, 1, "Unterschiedliche Dark-only-Listen:\n  " + darkSets.map(d => `${d.where}: ${d.ids}`).join("\n  "));
    // Jedes eingebaute Theme steht im Kopfskript von index.html (sonst springt es beim Start auf das Standard-Theme)
    const palette = getLex("THEME_PALETTE_META");
    for (const theme of getLex("VALID_THEMES")) {
      assert.ok(html.includes(`prefs.theme === "${theme}"`), `index.html-Kopfskript kennt Theme „${theme}“ nicht`);
      assert.ok(palette && palette[theme], `THEME_PALETTE_META fehlt für „${theme}“`);
      if (!distinct[0].split(",").includes(theme)) {
        assert.ok(palette[theme].light && palette[theme].dark, `THEME_PALETTE_META.${theme} braucht light & dark`);
      }
    }
  });

  t.test("Bühnen-Sticker liegt über #exerciseModuleCard, Popovers und Hinweis-Blasen darüber", { tier: "fast", isolate: false }, () => {
    const moduleCardZ = [];
    let stageWrapperZ = null;
    let popoverZ = null;
    let hintBubbleZ = null;
    cssLib.walk(tree(), (node) => {
      if (node.type !== "rule") return;
      const zDecl = (node.decls || []).find(d => d.prop === "z-index");
      if (!zDecl) return;
      const val = parseInt(zDecl.value, 10);
      for (const rawSel of node.selectors) {
        const sel = rawSel.trim();
        // #exerciseModuleCard als Ziel-Element (nicht Nachfahre danach, kein .tutorial-spotlight)
        if (/#exerciseModuleCard(?:[:.[#][^\s>+~]*)?$/.test(sel) && !/\.tutorial-spotlight\b/.test(sel)) {
          if (zDecl.value.trim() !== "auto") moduleCardZ.push(`${node.file}:${zDecl.line} ${sel} { z-index: ${zDecl.value} }`);
        }
        if (/#viewExercise\s*>\s*\.stage-wrapper:has\([^)]*#centralStageCard/.test(sel) && Number.isFinite(val)) {
          stageWrapperZ = val;
        }
        if (/^#exerciseModuleCard\s*>\s*\.module-inline-popover$/.test(sel) && Number.isFinite(val)) {
          popoverZ = val;
        }
        if (/^\.modes-root-hint-bubble$/.test(sel) && Number.isFinite(val)) {
          hintBubbleZ = val;
        }
      }
    });
    assert.deepStrictEqual(
      moduleCardZ,
      [],
      "#exerciseModuleCard darf keinen eigenen z-index (Stacking Context) bekommen, sonst schneidet es den Bühnen-Sticker ab:\n  " + moduleCardZ.join("\n  ")
    );
    assert.ok(Number.isFinite(stageWrapperZ) && stageWrapperZ > 0, "Sticker-Ebene (.stage-wrapper) braucht positiven z-index");
    assert.ok(Number.isFinite(popoverZ) && popoverZ > stageWrapperZ, `Popovers (${popoverZ}) müssen über dem Sticker (${stageWrapperZ}) liegen`);
    assert.ok(Number.isFinite(hintBubbleZ) && hintBubbleZ > stageWrapperZ, `Hinweis-Blasen (${hintBubbleZ}) müssen über dem Sticker (${stageWrapperZ}) liegen`);
  });
};

// Liest alle Top-Level-Regeln der Form :root, :root[data-theme="x"], :root[data-appearance="dark"] (und Kombinationen) und
// löst Custom Properties für ein Theme/Erscheinungsbild nach Spezifität und Quellreihenfolge auf (wie der Browser).
// Regeln in @media/@supports bleiben außen vor (z. B. prefers-contrast) – geprüft wird der Normalzustand.
function buildRootTokenResolver(tree) {
  const ROOT_SEL = /^:root((?:\[data-(?:theme|appearance)="[\w-]+"\])*)$/;
  const decls = [];
  let order = 0;
  for (const node of tree.children || []) {
    if (node.type !== "rule") continue;
    const parsed = node.selectors.map(s => {
      const m = ROOT_SEL.exec(s.trim());
      if (!m) return null;
      const theme = /data-theme="([\w-]+)"/.exec(m[1]);
      const app = /data-appearance="([\w-]+)"/.exec(m[1]);
      return { theme: theme ? theme[1] : null, appearance: app ? app[1] : null };
    });
    if (parsed.some(p => !p)) continue;
    for (const d of node.decls) if (d.prop.startsWith("--")) decls.push({ prop: d.prop, value: d.value, sels: parsed, order: order++ });
  }
  return (theme, appearance) => {
    const best = new Map();
    for (const d of decls) {
      for (const s of d.sels) {
        if (s.theme && s.theme !== theme) continue;
        if (s.appearance && s.appearance !== appearance) continue;
        const spec = 1 + (s.theme ? 1 : 0) + (s.appearance ? 1 : 0);
        const cur = best.get(d.prop);
        if (!cur || spec > cur.spec || (spec === cur.spec && d.order >= cur.order)) best.set(d.prop, { spec, order: d.order, value: d.value });
      }
    }
    const resolve = (value, depth = 0) => {
      if (depth > 24) return null;
      value = String(value).trim().replace(/\s*!important$/, "");
      const v = /^var\(\s*(--[\w-]+)\s*(?:,\s*(.+))?\)$/.exec(value);
      if (v) {
        const tok = best.get(v[1]);
        if (tok) return resolve(tok.value, depth + 1);
        return v[2] ? resolve(v[2], depth + 1) : null;
      }
      const cm = /^color-mix\(\s*in\s+srgb\s*,\s*(.+)\)$/.exec(value);
      if (cm) {
        const parts = cssLib.splitTopLevel(cm[1]);
        if (parts.length !== 2) return null;
        const split = (s) => { const m = /^(.*?)\s+([\d.]+)%$/.exec(s.trim()); return m ? { c: m[1], p: parseFloat(m[2]) / 100 } : { c: s.trim(), p: null }; };
        const a = split(parts[0]);
        const b = split(parts[1]);
        const ca = resolve(a.c, depth + 1);
        const cb = resolve(b.c, depth + 1);
        if (!ca || !cb) return null;
        const pa = a.p != null ? a.p : (b.p != null ? 1 - b.p : 0.5);
        return cssLib.mixColors(ca, pa, cb);
      }
      return cssLib.parseColor(value);
    };
    return { resolve, tokens: best };
  };
}
