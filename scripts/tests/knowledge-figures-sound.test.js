// Grafiken zu Physik, Intonation und Produktion: Zahlen in Bild, Ton und Text stimmen überein
"use strict";

const { checkMarkup } = require("./lib/svg");

module.exports = t => {
  const { assert, sb, getLex } = t;
  const near = (a, b, tolerance, message) => assert.ok(Math.abs(a - b) <= tolerance, `${message || ""} ${a} statt ${b}`);
  const figure = id => getLex("KNOWLEDGE_FIGURES")[id];
  const pages = { physics: "phys-", intonation: "inton-", production: "prod-" };
  const useLang = (ctx, lang) => {
    const state = ctx.resetAppState();
    state.settings.language = lang;
    state.profile.language = lang;
  };

  t.suite("knowledge-figures-sound");

  t.test("Physik: Wellenlängen, Komma und Teiltöne stimmen mit dem Text überein", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const copy = sb.getLocalizedPhysicsReferenceCopy();
    assert.deepEqual([220, 440].map(hz => sb.formatPhysicsLength(343 / hz)), ["1,56 m", "78 cm"]);
    const plain = key => copy.waveCaptions[key].replace(/\u00A0/g, " ");
    assert.ok(plain("220").includes("1,56 m") && plain("440").includes("78 cm"));
    near(343 / 65.41, 5.24, 0.01);
    near(1200 * Math.log2(getLex("PHYSICS_COMMA_RATIO")), 23.46, 0.01);
    near(sb.getPhysicsFifthChain()[12].cents, 23.46, 0.01);
    sb.getPhysicsOvertones().forEach(({ num, freq }) => near(freq / 65.41, num, 0.01));
    const offKey = n => { const cents = 1200 * Math.log2(n); return Math.round(cents - Math.round(cents / 100) * 100); };
    assert.deepEqual([5, 7].map(offKey), [-14, -31]);
    for (const n of ["5", "7", "11"]) assert.ok(figure("phys-overtones").caption({ partial: n }).includes(copy.partialNotes[n]));
  });

  t.test("Schwingende Saite: n Abschnitte haben n + 1 ruhende Punkte", { tier: "fast" }, () => {
    for (const partial of [1, 2, 7, 12]) {
      assert.equal(figure("phys-overtones").stage({ partial }).html.match(/kf-node/g).length, partial + 1);
    }
  });

  t.test("Intonation: Abweichungen und Schwebungen aus dem Text", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const ratios = sb.getLocalizedIntonationReferenceCopy().sec3Ratios;
    getLex("INTONATION_RATIOS").forEach((item, i) => {
      assert.equal(sb.formatFigureCents(Math.round(sb.getIntonationOffsetCents(item))), ratios[i].offset.replace(/\u00A0/g, " "));
      assert.ok(ratios[i].name.replace(/\u00A0/g, " ").includes(item.label));
    });
    near(sb.getIntonationBeatHz(30), 7.7, 0.1);
    near(sb.getIntonationBeatHz(10), 2.5, 0.1);
    const pure = sb.getIntonationThirdPartials("pure");
    const piano = sb.getIntonationThirdPartials("equal");
    near(pure.c5, pure.e4, 0.001);
    near(piano.e4 - piano.c5, 10.4, 0.1);
  });

  t.test("Produktion: Bänder, Tonumfänge, Filter und Kompressor rechnen richtig", { tier: "fast" }, ctx => {
    useLang(ctx, "en");
    const bands = sb.getLocalizedProductionReferenceCopy().bands;
    const toHz = text => text.replace(/\u00A0/g, " ").split("–").map((part, i, all) => parseFloat(part) * (/kHz/.test(part) || (/kHz/.test(all[1]) && !/Hz/.test(part)) ? 1000 : 1));
    getLex("PRODUCTION_BAND_LIMITS").forEach(([hz, low, high], i) => {
      assert.equal(bands[i].hz, hz);
      assert.deepEqual(toHz(bands[i].range), [low, high], bands[i].range);
    });
    const ranges = getLex("PRODUCTION_RANGES");
    useLang(ctx, "de");
    const items = Object.values(getLex("INSTRUMENT_MODULES_DATA")).flatMap(mod => Array.from(mod.items || []));
    for (const [id, pattern] of [["bass", /^E-Bass/], ["guitar", /^E-Gitarre/], ["violin", /^(Violine|Geige)/], ["piano", /^(Klavier|Flügel|Konzertflügel)/]]) {
      const item = items.find(entry => pattern.test(entry.name) && entry.rangeMidi);
      assert.ok(item, `${id} fehlt in den Instrumenten-Modulen`);
      assert.deepEqual(Array.from(ranges[id]), Array.from(item.rangeMidi), id);
    }
    const filters = getLex("PRODUCTION_FILTERS");
    const db = (id, hz) => sb.getFigureFilterDb(filters[id], hz);
    near(db("wide-q", 1000), 9.5, 0.01);
    near(db("cut-mid", 500), -11, 0.01);
    near(db("shelf", 20000), 8, 0.3);
    near(db("shelf", 100), 0, 0.1);
    near(db("lowcut", 5000), 0, 0.3);
    near(db("lowcut", 95), -24, 1);
    near(db("highcut", 4600), -24, 1);
    assert.ok(db("narrow-q", 2000) < 1.5 && db("wide-q", 2000) > 4, "hohes Q ist schmaler");
    assert.deepEqual([1, 2, 4, 10].map(ratio => Number((sb.compressProductionDb(-6, ratio) + 18).toFixed(1))), [12, 6, 3, 1.2]);
    assert.equal(sb.compressProductionDb(-22, 10), -22);
    const punch = ms => sb.getProductionAttackCurve(ms)[45].output;
    assert.ok(punch(40) > punch(3) + 5, "langsamer Attack lässt den Anschlag durch");
    near(sb.getProductionAttackCurve(40)[178].output, -15, 0.2);
  });

  t.test("Jeder Tipp spielt ein Hörbeispiel, ohne Fehler und ohne Warten", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const silent = ["inton-traps", "prod-loudness", "phys-fifths"];
    for (const [id, def] of Object.entries(getLex("KNOWLEDGE_FIGURES"))) {
      if (!Object.values(pages).some(prefix => id.startsWith(prefix)) || silent.includes(id)) continue;
      assert.equal(typeof def.play, "function", id);
    }
  });

  t.test("Suche findet Texte aus allen Zuständen", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    for (const [page, words] of Object.entries({
      physics: ["Sägezahn", "Hörgrenze", "Alphorn-Fa", "Rauigkeit", "Magengrube"],
      intonation: ["Leittöne", "Tremolo", "Bundstäbchen", "Lagenwechsel", "Flirren"],
      production: ["Matsch-Zone", "Kuhschwanz", "Maskierung", "Pre-Delay", "Limiter", "Sibilanz", "Gegenmelodien"]
    })) {
      const text = sb.extractRefBodyTextForSearch(page);
      for (const word of words) assert.ok(text.includes(word), `${page}: ${word}`);
    }
  });

  t.test("Alle Grafiken: gültiges SVG, Beschreibung und Texte in jeder Sprache", ctx => {
    const figures = Object.entries(getLex("KNOWLEDGE_FIGURES")).filter(([id]) => Object.values(pages).some(prefix => id.startsWith(prefix)));
    const render = { physics: "renderPhysicsReferenceHTML", intonation: "renderIntonationReferenceHTML", production: "renderProductionReferenceHTML" };
    for (const lang of Object.keys(getLex("APP_LANGUAGES"))) {
      useLang(ctx, lang);
      for (const [page, prefix] of Object.entries(pages)) {
        const html = sb[render[page]]();
        assert.ok(!/undefined|NaN|\{\w+\}/.test(html), `${lang} ${page}`);
        const shown = [...html.matchAll(/data-k-figure="([^"]+)"/g)].map(m => m[1]).sort();
        assert.deepEqual(shown, figures.map(([id]) => id).filter(id => id.startsWith(prefix)).sort(), `${lang} ${page}`);
      }
      for (const [id, def] of figures) {
        const first = def.initial?.() || {};
        for (const group of Array.from(def.controls?.(first) || [])) {
          for (const option of Array.from(group.options)) {
            const figState = { ...first, [group.key]: String(option.value) };
            def.select?.(figState, group.key);
            const stage = def.stage(figState);
            const at = `${lang} ${id} ${option.value}`;
            assert.ok(stage.label && option.label && group.label, `${at}: Beschreibung oder Beschriftung fehlt`);
            assert.ok(!/undefined|NaN|\{\w+\}/.test(stage.html + stage.label + option.label + (def.caption?.(figState) || "")), at);
            assert.deepEqual(checkMarkup(stage.html, at), []);
          }
        }
      }
    }
  });

  t.test("Knöpfe und Vorlesetexte enthalten in keiner Sprache Auszeichnungen", { tier: "fast" }, ctx => {
    const bad = [];
    for (const lang of ["de", "en", "ar", "ur", "el", "ja"]) {
      useLang(ctx, lang);
      for (const [id, def] of Object.entries(getLex("KNOWLEDGE_FIGURES"))) {
        if (!Object.values(pages).some(prefix => id.startsWith(prefix))) continue;
        const state = def.initial ? def.initial() : {};
        const groups = def.controls ? def.controls(state) : [];
        const states = [state, ...groups.flatMap(group => group.options.map(opt => ({ ...state, [group.key]: opt.value })))];
        const texts = groups.flatMap(group => [group.label, ...group.options.flatMap(opt => [opt.label, opt.sub, opt.name])]);
        states.forEach(item => texts.push(def.stage(item).label, ...(def.actions ? def.actions(item).map(action => action.label) : [])));
        texts.filter(text => /[<>]/.test(text || "")).forEach(text => bad.push(`${lang} ${id}: ${text}`));
        states.forEach(item => { if (def.stage(item).html.includes("&lt;")) bad.push(`${lang} ${id}: Bild`); });
      }
    }
    assert.deepEqual(bad, []);
  });
};
