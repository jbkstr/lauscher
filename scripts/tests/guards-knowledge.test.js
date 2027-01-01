// Wissens- & Katalog-Integrität (statisch, Tier „fast“): Datenfehler, die beim Lesen nicht auffallen, aber zu toten
// Knöpfen, falschen Hörbeispielen oder unsichtbaren Artikeln führen.
//  • INSTRUMENT_MODULES_DATA: Tonumfang rangeMidi plausibel (21 ≤ min < max ≤ 108), Demo-Noten lesbar, Übersetzungen
//    ändern keine Zahlen
//  • Artikel: KNOWLEDGE_ARTICLE_ORDER, KNOWLEDGE_ARTICLE_GROUPS und KNOWLEDGE_ARTICLES decken sich exakt
//  • Querverweise (data-jump-ref, toolLinks, data-open-tool, „Jetzt im Gehör trainieren“) zeigen auf echte Ziele
//  • Hörknöpfe in Wissenstexten (data-notes, data-play-freqs …) enthalten gültige Töne/Frequenzen
"use strict";

const KNOWLEDGE_LANG_FILES = ["en", "fr", "es", "it", "nl", "da", "no", "pl", "tr", "uk", "ur", "ar", "sv", "el", "fi", "pt", "ja", "cs", "ko", "hu"];

module.exports = (t) => {
  const { assert, fs, path, ROOT, getLex } = t;
  const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");
  const bundles = ["de", ...KNOWLEDGE_LANG_FILES].map(lang => `knowledge/dist/knowledge-${lang}.js`);

  // Gültige Ziele, direkt aus dem Code gelesen (keine handgepflegte Kopie)
  function validRefKeys() {
    const keys = new Set(Object.keys(getLex("KNOWLEDGE_REF_RENDERERS")));
    for (const k of Object.keys(getLex("INSTRUMENT_MODULES_DATA"))) keys.add(k);
    return keys;
  }
  function validViewKeys() {
    const nav = read("js/navigation.js");
    const start = nav.indexOf("const views = {", nav.indexOf("function switchView("));
    const block = nav.slice(start, nav.indexOf("};", start));
    return new Set([...block.matchAll(/^\s*"?([a-z-]+)"?\s*:\s*document\.getElementById/gm)].map(m => m[1]));
  }
  const categoryKeys = () => new Set(Object.keys(getLex("CATEGORY_PAGE_BUILDERS")));

  t.suite("guards-knowledge");

  t.test("Wissenstexte: Vorzeichen vor Stufen stehen als ♭/♯ (♭VII, ♯4) wie auf den Kacheln, nicht als b/#", { tier: "fast", isolate: false }, () => {
    const plain = /(?<![A-Za-zÀ-ÿ0-9&;#'_\-/♭♯\\=])(?:b(?:II7?|III|IV|VII?|V|[2-7]|9|1[13])|#(?:[4579]|11))(?![A-Za-z0-9])/g;
    for (const rel of bundles) {
      const src = read(rel);
      const found = [...src.matchAll(plain)]
        .filter(m => !(src[m.index - 1] === '"' && src[m.index + m[0].length] === '"')) // Schlüssel der Hörbeispiele: "bVII"
        .map(m => src.slice(Math.max(0, m.index - 20), m.index + 12));
      assert.deepEqual(found, [], rel);
    }
  });

  t.test("Wissenspakete: alle Sprachen lazy, Basis-DE + EN-Fallback, Typografie & RTL", { tier: "fast", isolate: false }, () => {
    const vm = require("node:vm");
    const html = read("index.html");
    const tags = [...html.matchAll(/<script [^>]*src="(knowledge[^"]*\.js)"[^>]*><\/script>/g)];
    assert.deepStrictEqual(tags.map(m => m[1]), ["knowledge.js", ...bundles]);
    const requested = [];
    const document = {
      documentElement: { setAttribute() {}, getAttribute() { return null; } },
      getElementById: () => null,
      createElement: () => ({ remove() {} }),
      head: { appendChild: script => requested.push(script) },
      querySelector: selector => {
        const lang = selector.match(/data-lazy-lang="([a-z]{2})"/)?.[1];
        const tag = tags.find(m => m[0].includes(`data-lazy-lang="${lang}"`));
        return tag && { getAttribute: name => name === "data-lazy-src" ? tag[1] : null };
      }
    };
    const ctx = vm.createContext({ document, state: { settings: { language: "de" } } });
    const load = rel => vm.runInContext(read(rel), ctx, { filename: rel });
    load("i18n.js");
    assert.equal(tags[0][0], '<script src="knowledge.js"></script>');
    load("knowledge.js");

    // Vor dem Nachladen sind alle getter null-sicher und alle Sprachen stehen als data-lazy-lang in index.html
    assert.equal(ctx.getLocalizedKnowledgeArticles().length, 0);
    assert.equal(ctx.isKnowledgeBaseLoaded(), false);
    for (const lang of ["de", ...KNOWLEDGE_LANG_FILES]) {
      const file = `knowledge/dist/knowledge-${lang}.js`;
      assert.ok(html.includes(`<script type="text/plain" data-lazy-lang="${lang}" data-lazy-src="${file}"></script>`));
    }

    // DE (Basis) + EN nachladen, danach die weiteren Sprachen inkl. EN-Fallback, Typografie & RTL prüfen
    const done = [];
    assert.equal(ctx.ensureKnowledgeLanguageLoaded("de", l => done.push(l)), true);
    assert.equal(requested.length, 1);
    const deScript = requested.pop();
    assert.equal(deScript.src, "knowledge/dist/knowledge-de.js");
    load(deScript.src);
    deScript.onload();
    assert.equal(ctx.isKnowledgeBaseLoaded(), true);
    assert.equal(done.pop(), "de");

    assert.equal(ctx.ensureKnowledgeLanguageLoaded("en", l => done.push(l)), true);
    const enScript = requested.pop();
    assert.equal(enScript.src, "knowledge/dist/knowledge-en.js");
    load(enScript.src);
    enScript.onload();
    assert.equal(done.pop(), "en");

    const packs = vm.runInContext("LOCALIZED_KNOWLEDGE_BY_LANG", ctx);
    assert.deepStrictEqual(Object.keys(packs), ["de", "en"]);
    for (const lang of KNOWLEDGE_LANG_FILES.slice(1)) {
      const file = `knowledge/dist/knowledge-${lang}.js`;
      ctx.state.settings.language = lang;
      assert.equal(ctx.getLocalizedKnowledgeArticles()[0].title, packs.en.data.knowledgeArticles[0].title);
      assert.equal(ctx.renderPhysicsReferenceHTML(), packs.en.renderers.physics());
      assert.equal(ctx.ensureKnowledgeLanguageLoaded(lang, l => done.push(l)), true);
      assert.equal(ctx.ensureKnowledgeLanguageLoaded(lang), true);
      assert.equal(requested.length, 1);
      const script = requested.pop();
      assert.equal(script.src, file);
      load(script.src);
      script.onload();
      assert.equal(ctx.ensureKnowledgeLanguageLoaded(lang), false);
      assert.equal(done.pop(), lang);
      ctx.applyStaticDomLanguage(lang);
      assert.equal(document.documentElement.dir, ["ur", "ar"].includes(lang) ? "rtl" : "ltr");
      const article = ctx.getLocalizedKnowledgeArticles()[0];
      const raw = packs[lang].data.knowledgeArticles[0];
      const format = s => ctx.applyLanguageTypographyDeep(s, lang);
      assert.equal(article.title, format(raw.title));
      assert.equal(article.render(), format(raw.render()));
      assert.equal(ctx.renderPhysicsReferenceHTML(), format(packs[lang].renderers.physics()));
      // Die Hörbeispiele brauchen auch nach der Übersetzung ihre HTML-Attribute.
      const physics = ctx.renderPhysicsReferenceHTML();
      for (const preset of ["piano", "guitar", "strings"]) {
        const button = physics.match(new RegExp('<button [^>]*data-spec-preset="' + preset + '"[^>]*>'))?.[0];
        assert.ok(button?.includes('class="k-filter-pill"'), lang + ": " + preset);
        assert.ok(button.includes('data-play-inst') && button.includes('data-notes="C4"'), lang + ": " + preset);
      }
      if (lang === "fr") {
        ctx.registerKnowledgeBundle("fr", { data: { probe: "« Bonjour ! »" } });
        assert.equal(ctx.pickLocalizedKnowledgeData("probe"), "«\u202fBonjour\u202f!\u202f»");
      }
    }
  });

  t.test("Instrumente: Tonumfang 21 ≤ min < max ≤ 108, Demos lesbar & im Klavierbereich", { tier: "fast", isolate: false }, () => {
    const data = getLex("INSTRUMENT_MODULES_DATA");
    const noteToMidi = getLex("noteToMidi");
    const problems = [];
    let items = 0, demos = 0;
    for (const [modKey, mod] of Object.entries(data)) {
      assert.ok(mod && typeof mod.title === "string" && mod.title.trim(), `${modKey}: Titel fehlt`);
      for (const [i, item] of (mod.items || []).entries()) {
        const at = `${modKey}.items[${i}] ${item.name || "?"}`;
        if (item.rangeMidi !== undefined) {
          items++;
          const r = item.rangeMidi;
          if (!Array.isArray(r) || r.length !== 2 || !r.every(Number.isInteger)) problems.push(`${at}: rangeMidi kein [min, max]-Paar (${JSON.stringify(r)})`);
          else if (!(r[0] >= 21 && r[0] < r[1] && r[1] <= 108)) problems.push(`${at}: rangeMidi ${r[0]}–${r[1]} außerhalb 21–108 oder vertauscht`);
        }
        for (const [j, demo] of (item.demos || []).entries()) {
          demos++;
          const notes = String(demo.notes || "").split(",").map(s => s.trim()).filter(Boolean);
          if (demo.notes !== undefined && notes.length === 0) problems.push(`${at} Demo ${j}: leere Notenliste`);
          for (const n of notes) {
            const midi = noteToMidi(n);
            if (!Number.isFinite(midi)) problems.push(`${at} Demo ${j}: Ton „${n}“ nicht lesbar`);
            else if (midi < 21 || midi > 108) problems.push(`${at} Demo ${j}: Ton ${n} (${midi}) außerhalb der Klaviatur`);
          }
          // dur > 0; step = Abstand in ms (0 = alle Töne zugleich, js/knowledge-demos.js data-step)
          if (demo.dur !== undefined && !(Number.isFinite(demo.dur) && demo.dur > 0)) problems.push(`${at} Demo ${j}: dur=${demo.dur}`);
          if (demo.step !== undefined && !(Number.isFinite(demo.step) && demo.step >= 0)) problems.push(`${at} Demo ${j}: step=${demo.step}`);
        }
      }
    }
    assert.ok(items >= 20 && demos >= 30, `zu wenige Instrumente/Demos gefunden (${items}/${demos})`);
    assert.deepStrictEqual(problems, [], "Instrumentendaten:\n  " + problems.join("\n  "));
  });

  t.test("Instrumente: Umfangslinie endet auf Tönen, die auch im Text stehen", { tier: "fast", isolate: false }, () => {
    const semis = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 10, H: 11 };
    const octave = { "₂": 0, "₁": 1, "¹": 4, "²": 5, "³": 6, "⁴": 7, "⁵": 8 };
    // Oktavschreibweise der deutschen Texte: C₂ = 12, C = 36, c = 48, c¹ = 60
    const midisIn = text => [...text.matchAll(/(?<![\p{L}\d])([A-Ha-h])(is|es|s)?([₁₂¹²³⁴⁵])?(?![\p{L}\d'])/gu)].map(([, letter, acc, oct]) =>
      ((octave[oct] ?? (letter === letter.toUpperCase() ? 2 : 3)) + 1) * 12 + semis[letter.toUpperCase()] + (acc === "is" ? 1 : acc ? -1 : 0));
    const problems = [];
    let checked = 0;
    for (const mod of Object.values(getLex("INSTRUMENT_MODULES_DATA"))) {
      for (const item of mod.items || []) {
        if (!item.rangeMidi || item.icon === "inst-pipe-organ") continue; // Orgel: Fußlagen statt Tonnamen
        checked++;
        const named = midisIn(item.range);
        if (!item.rangeMidi.every(m => named.includes(m))) problems.push(`${item.name}: Linie ${item.rangeMidi.join("–")}, Text „${item.range}“ (${named.join(", ")})`);
      }
    }
    assert.ok(checked >= 20, `nur ${checked} Instrumente geprüft`);
    assert.deepStrictEqual(problems, [], "Tonumfang in Text und Linie verschieden:\n  " + problems.join("\n  "));
  });

  t.test("Instrumente: Übersetzungen behalten Tonumfang, Demos & Anzahl der Einträge", { tier: "fast", isolate: false }, () => {
    const base = getLex("INSTRUMENT_MODULES_DATA");
    const problems = [];
    let compared = 0;
    for (const lang of KNOWLEDGE_LANG_FILES) {
      const name = `INSTRUMENT_MODULES_DATA_${lang.toUpperCase()}`;
      const loc = getLex("LOCALIZED_KNOWLEDGE_BY_LANG")[lang].data.instrumentModules;
      const helmholtz = getLex("getRangeScaleMarks")(lang)[1] === "c¹";
      for (const [modKey, mod] of Object.entries(loc)) {
        const b = base[modKey];
        if (!b) { problems.push(`${name}.${modKey}: Modul gibt es auf Deutsch nicht`); continue; }
        if (!Array.isArray(mod.items)) continue;
        if (mod.items.length !== (b.items || []).length) problems.push(`${name}.${modKey}: ${mod.items.length} statt ${b.items.length} Instrumente`);
        mod.items.forEach((it, i) => {
          const bi = (b.items || [])[i];
          if (!bi) return;
          compared++;
          if (it.rangeMidi !== undefined && JSON.stringify(it.rangeMidi) !== JSON.stringify(bi.rangeMidi)) problems.push(`${name}.${modKey}[${i}]: rangeMidi ${JSON.stringify(it.rangeMidi)} ≠ ${JSON.stringify(bi.rangeMidi)}`);
          // Oktavnamen wie unter der Umfangslinie: c¹ oder C4
          const marks = /[₁₂¹²³⁴⁵]/.test(it.range || "");
          const numbers = /(?<![\p{L}\d])\p{Lu}\p{L}*[♯♭]?\d(?![\d.,])/u.test(it.range || "");
          if (helmholtz ? numbers && !marks : marks) problems.push(`${name}.${modKey}[${i}]: Oktavnamen anders als unter der Linie: „${it.range}“`);
          (it.demos || []).forEach((d, j) => {
            const bd = (bi.demos || [])[j];
            if (bd && d.notes !== undefined && d.notes !== bd.notes) problems.push(`${name}.${modKey}[${i}] Demo ${j}: andere Noten als Deutsch`);
          });
        });
      }
    }
    assert.ok(compared > 0, "keine übersetzten Instrumentendaten geladen (mind. EN erwartet)");
    assert.deepStrictEqual(problems, [], "Übersetzte Instrumentendaten weichen ab:\n  " + problems.join("\n  "));
  });

  // Zwei gleichnamige globale Funktionen überschreiben einander ohne Fehlermeldung, etwa nach dem Mischen zweier Zweige.
  t.test("Wissen: jede globale Funktion gibt es nur einmal", { tier: "fast", isolate: false }, () => {
    const files = ["knowledge.js", ...fs.readdirSync(path.join(ROOT, "js")).filter(name => /^knowledge-.*\.js$/.test(name)).map(name => `js/${name}`)];
    const names = files.flatMap(file => [...read(file).matchAll(/^(?:async )?function (\w+)/gm)].map(match => match[1]));
    assert.deepStrictEqual(names.filter((name, i) => names.indexOf(name) !== i), [], "doppelte Funktionsnamen");
  });

  t.test("Artikel: Reihenfolge, Gruppen und Artikelliste decken sich exakt", { tier: "fast", isolate: false }, () => {
    const ids = getLex("KNOWLEDGE_ARTICLES").map(a => a.id);
    assert.strictEqual(new Set(ids).size, ids.length, "doppelte Artikel-IDs");
    const order = getLex("KNOWLEDGE_ARTICLE_ORDER");
    assert.strictEqual(new Set(order).size, order.length, "KNOWLEDGE_ARTICLE_ORDER enthält Doppelte");
    assert.deepStrictEqual([...order].sort(), [...ids].sort(), "KNOWLEDGE_ARTICLE_ORDER ≠ KNOWLEDGE_ARTICLES (Artikel unsichtbar oder Geister-Eintrag)");
    const grouped = [...getLex("KNOWLEDGE_ARTICLE_GROUPS").flatMap(g => [...g.ids])]; // Kopie ins Test-Realm (deepStrictEqual vergleicht Prototypen)
    const dupes = grouped.filter((id, i) => grouped.indexOf(id) !== i);
    assert.deepStrictEqual(dupes, [], "Artikel in mehreren Gruppen");
    assert.deepStrictEqual([...grouped].sort(), [...ids].sort(), "KNOWLEDGE_ARTICLE_GROUPS deckt nicht alle Artikel genau einmal ab");
    for (const g of getLex("KNOWLEDGE_ARTICLE_GROUPS")) {
      assert.ok(typeof g.getTitle === "function" && g.getTitle().trim(), `Gruppe ${g.key}: Titel fehlt`);
    }
  });

  t.test("„Jetzt im Gehör trainieren“: Wissensmodule & Artikel zeigen auf echte Kategorien/Übungen", { tier: "fast", isolate: false }, () => {
    const cats = categoryKeys();
    const registry = getLex("EXERCISE_MODE_REGISTRY");
    const refKeys = validRefKeys();
    const articleIds = new Set(getLex("KNOWLEDGE_ARTICLES").map(a => a.id));
    const problems = [];
    const checkTarget = (where, target) => {
      const cat = typeof target === "string" ? target : target && target.category;
      if (!cats.has(cat)) problems.push(`${where}: Kategorie „${cat}“ gibt es nicht`);
      if (target && typeof target === "object" && target.sectionId && !Object.prototype.hasOwnProperty.call(registry, target.sectionId)) {
        problems.push(`${where}: sectionId „${target.sectionId}“ fehlt in EXERCISE_MODE_REGISTRY`);
      }
    };
    for (const [key, target] of Object.entries(getLex("KNOWLEDGE_REF_TRAIN_CATEGORY"))) {
      if (!refKeys.has(key)) problems.push(`KNOWLEDGE_REF_TRAIN_CATEGORY.${key}: kein Wissensmodul dieses Namens`);
      checkTarget(`KNOWLEDGE_REF_TRAIN_CATEGORY.${key}`, target);
    }
    for (const [id, target] of Object.entries(getLex("KNOWLEDGE_ARTICLE_TRAIN_CATEGORY"))) {
      if (!articleIds.has(id)) problems.push(`KNOWLEDGE_ARTICLE_TRAIN_CATEGORY.${id}: Artikel gibt es nicht`);
      checkTarget(`KNOWLEDGE_ARTICLE_TRAIN_CATEGORY.${id}`, target);
    }
    assert.deepStrictEqual(problems, [], problems.join("\n"));
  });

  t.test("Querverweise: data-jump-ref, data-open-tool & toolLinks zeigen auf echte Ziele (alle Sprachen)", { tier: "fast", isolate: false }, () => {
    const refKeys = validRefKeys();
    const views = validViewKeys();
    assert.ok(refKeys.size >= 20 && views.size >= 20, `Ziel-Listen nicht lesbar (${refKeys.size} Module, ${views.size} Ansichten)`);
    const files = ["knowledge.js", ...bundles]
      .concat(fs.readdirSync(path.join(ROOT, "js")).filter(f => f.endsWith(".js")).map(f => `js/${f}`));
    const problems = [];
    let refs = 0;
    for (const rel of files) {
      const text = read(rel).replaceAll('\\"', '"');
      for (const m of text.matchAll(/data-jump-ref="([^"$]+)"/g)) {
        refs++;
        if (!refKeys.has(m[1])) problems.push(`${rel}: data-jump-ref="${m[1]}" – kein Wissensmodul`);
      }
      for (const m of text.matchAll(/data-open-tool="([^"$]+)"/g)) {
        refs++;
        if (!views.has(m[1])) problems.push(`${rel}: data-open-tool="${m[1]}" – keine Ansicht`);
      }
      for (const m of text.matchAll(/\{\s*"?type"?:\s*"(ref|tool)",\s*"?target"?:\s*"([^"]+)"/g)) {
        refs++;
        if (m[1] === "ref" && !refKeys.has(m[2])) problems.push(`${rel}: toolLinks ref „${m[2]}“ – kein Wissensmodul`);
        if (m[1] === "tool" && !views.has(m[2])) problems.push(`${rel}: toolLinks tool „${m[2]}“ – keine Ansicht`);
      }
    }
    assert.ok(refs >= 20, `zu wenige Querverweise gefunden (${refs})`);
    assert.deepStrictEqual(problems, [], "Tote Querverweise:\n  " + problems.join("\n  "));
  });

  t.test("Hörknöpfe in Wissenstexten: Töne lesbar, Frequenzen & Halbtöne endlich (alle Sprachdateien)", { tier: "fast", isolate: false }, () => {
    const noteToMidi = getLex("noteToMidi");
    const files = ["knowledge.js", ...bundles, "js/knowledge-ui.js", "js/knowledge-demos.js", "js/knowledge-bridge.js", "js/why-sound.js", "js/rhythm-wheel.js"];
    const problems = [];
    let checked = 0;
    const noteListAttrs = ["data-notes", "data-play-solo-note"];
    // Feste Werte für den Code: Übersetzt fällt der Knopf still auf Dur bzw. den normalen Akkordsatz zurück.
    const fixedValueAttrs = {
      "data-key-mode": ["major", "minor"],
      "data-chord-play-mode": ["block", "exact", "arp-up", "arp-down", "build"]
    };
    const numberListAttrs = ["data-play-freqs", "data-wave-ratio", "data-wave-semi", "data-play-int-asc", "data-play-int-desc", "data-play-chord-offsets"];
    const intervalKeys = new Set(Object.keys(getLex("HARMONIC_DATA").intervals));
    // data-play-custom="name": jeder Name braucht einen Zweig in playKnowledgeHarmonicCustomDemo / playKnowledgeCultureCustomDemo
    const ui = read("js/knowledge-demos.js");
    const hStart = ui.indexOf("function playKnowledgeCultureCustomDemo(");
    assert.ok(hStart > 0, "Handler für data-play-custom nicht gefunden");
    const hEnd = ui.indexOf("function bindKnowledgeCustomDemoButtons(", hStart);
    assert.ok(hEnd > hStart, "Ende der Custom-Demo-Handler nicht gefunden");
    const customTypes = new Set([...ui.slice(hStart, hEnd).matchAll(/type === "([\w-]+)"/g)].map(m => m[1]));
    for (const rel of files) {
      const text = read(rel).replaceAll('\\"', '"');
      for (const attr of noteListAttrs) {
        for (const m of text.matchAll(new RegExp(`${attr}="([^"]*)"`, "g"))) {
          if (/\$\{/.test(m[1])) continue; // dynamisch erzeugt
          for (const n of m[1].split(/[,\s|]+/).filter(Boolean)) {
            checked++;
            if (!Number.isFinite(noteToMidi(n))) problems.push(`${rel}: ${attr}="${m[1]}" – Ton „${n}“ unlesbar`);
          }
        }
      }
      for (const attr of numberListAttrs) {
        for (const m of text.matchAll(new RegExp(`${attr}="([^"]*)"`, "g"))) {
          if (/\$\{/.test(m[1])) continue;
          for (const x of m[1].split(/[,\s:/|]+/).filter(Boolean)) {
            checked++;
            if (!Number.isFinite(Number(x))) problems.push(`${rel}: ${attr}="${m[1]}" – „${x}“ ist keine Zahl`);
          }
        }
      }
      for (const m of text.matchAll(/data-play-interval-(?:harm|mel)="([^"$]*)"/g)) {
        checked++;
        if (!intervalKeys.has(m[1])) problems.push(`${rel}: Intervall „${m[1]}“ fehlt in HARMONIC_DATA.intervals`);
      }
      for (const [attr, allowed] of Object.entries(fixedValueAttrs)) {
        for (const m of text.matchAll(new RegExp(`${attr}="([^"$]*)"`, "g"))) {
          checked++;
          if (!allowed.includes(m[1])) problems.push(`${rel}: ${attr}="${m[1]}" – erlaubt sind ${allowed.join(", ")}`);
        }
      }
      for (const m of text.matchAll(/data-play-custom="([^"$]*)"/g)) {
        checked++;
        if (!customTypes.has(m[1])) problems.push(`${rel}: data-play-custom="${m[1]}" – kein Zweig im Klick-Handler (knowledge-demos.js)`);
      }
    }
    assert.ok(checked > 100, `zu wenige Hörknopf-Werte gefunden (${checked})`);
    assert.deepStrictEqual(problems, [], "Kaputte Hörknöpfe:\n  " + problems.join("\n  "));
  });

  t.test("Entdecker-Modus: ausgeblendete Artikel, Werkzeuge & Kategorien existieren", { tier: "fast", isolate: false }, () => {
    const policy = getLex("EXPLORER_MODE_POLICY");
    const articleIds = new Set(getLex("KNOWLEDGE_ARTICLES").map(a => a.id));
    const views = validViewKeys();
    const cats = categoryKeys();
    const refKeys = validRefKeys();
    const problems = [];
    for (const id of policy.hiddenKnowledgeArticles || []) if (!articleIds.has(id)) problems.push(`hiddenKnowledgeArticles: „${id}“ gibt es nicht`);
    for (const tool of policy.hiddenTools || []) if (!views.has(tool)) problems.push(`hiddenTools: „${tool}“ ist keine Ansicht`);
    for (const c of policy.hiddenCategories || []) if (!cats.has(c)) problems.push(`hiddenCategories: „${c}“ gibt es nicht`);
    for (const r of policy.hiddenKnowledgeRefs || []) if (!refKeys.has(r)) problems.push(`hiddenKnowledgeRefs: „${r}“ gibt es nicht`);
    for (const c of Object.keys(policy.allowedSections || {})) if (!cats.has(c)) problems.push(`allowedSections: Kategorie „${c}“ gibt es nicht`);
    assert.deepStrictEqual(problems, [], problems.join("\n"));
  });
};
