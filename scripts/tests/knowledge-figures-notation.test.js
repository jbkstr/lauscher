// Grafiken im Wissen zu Rhythmus, Notenschrift, Vortragszeichen und Tabulatur: Bild, Ton und Text zeigen dasselbe
"use strict";

module.exports = t => {
  const { assert, sb, getLex } = t;
  const list = value => Array.from(value);
  const figure = id => getLex("KNOWLEDGE_FIGURES")[id];
  const count = (html, pattern) => (html.match(pattern) || []).length;
  const staffLabels = html => [...html.matchAll(/kf-staff-label[^>]*>([^<]+)</g)].map(m => m[1]);
  const steps = html => new Set([...html.matchAll(/data-kf-step="(\d+)"/g)].map(m => Number(m[1])));
  const useLang = (ctx, lang, notation = "german") => {
    const state = ctx.resetAppState();
    state.settings.language = lang;
    state.profile.language = lang;
    state.profile.notation = notation;
    return state;
  };
  // Fängt ab, was ein Hörknopf spielen würde
  const catchPlay = (names, run) => {
    const calls = [];
    const keep = names.map(name => sb[name]);
    names.forEach(name => { sb[name] = (...args) => calls.push([name, ...args]); });
    try { run(); } finally { names.forEach((name, i) => { sb[name] = keep[i]; }); }
    return calls;
  };

  t.suite("knowledge-figures-notation");

  t.test("Rhythmus: jeder Schlag im Bild klingt, die Gruppen füllen den Takt", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const patterns = getLex("RHYTHM_KNOWLEDGE_PATTERNS");
    for (const [meter, groups] of Object.entries(getLex("RHYTHM_FIGURE_METERS"))) {
      const html = figure("rhythm-meter").stage({ meter }).html;
      const perBar = Number(meter[0]);
      assert.equal(list(groups).reduce((a, b) => a + b), perBar, meter);
      assert.equal(count(html, /<circle class="kf-hit/g), patterns[`meter-${meter}`].length, meter);
      assert.equal(count(html, /kf-hit is-strong/g), patterns[`meter-${meter}`].length / perBar, `${meter}: eine Eins je Takt`);
    }
    for (const [value, perBeat] of Object.entries(getLex("RHYTHM_FIGURE_VALUES"))) {
      const html = figure("rhythm-values").stage({ value }).html;
      assert.equal(count(html, /kf-note-bar is-on/g), 4 * perBeat, value);
      assert.equal(steps(html).size, 4 * perBeat, value);
    }
  });

  t.test("Grooves: Raster und Muster haben dieselben Schläge, hervorgehoben sind die genannten", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const accents = groove => list(sb.getRhythmGrooveRows(groove)).flatMap(row => list(row.hits).filter(hit => hit.isAccent).map(hit => `${row.kind} ${(hit.at + 1).toFixed(2)}`));
    assert.deepEqual(accents("march"), ["snare 1.00", "snare 3.00"]);
    assert.deepEqual(accents("backbeat"), ["snare 2.00", "snare 4.00"]);
    assert.deepEqual(accents("syncopation"), ["clave 2.50", "kick 3.50"]);
    assert.deepEqual(accents("swing"), ["hat 2.66", "hat 4.66"]);
    for (const [groove, { beatMs }] of Object.entries(getLex("RHYTHM_FIGURE_GROOVES"))) {
      const bar = getLex("RHYTHM_KNOWLEDGE_PATTERNS")[`beat-${groove}`].filter(([ms]) => ms < 4 * beatMs);
      assert.equal(list(sb.getRhythmGrooveRows(groove)).reduce((sum, row) => sum + row.hits.length, 0), bar.length, groove);
    }
  });

  t.test("Notenschrift: Ankertöne, Bojen und Generalvorzeichen stehen so im Bild wie im Text", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const anchors = { treble: ["g'", "2."], bass: ["f", "4."], alto: ["c'", "3."], tenor: ["c'", "4."] };
    for (const [clef, [anchor, line]] of Object.entries(anchors)) {
      const at = { clef, view: "lines" };
      assert.ok(staffLabels(figure("notation-clefs").stage(at).html).map(s => s.replace(/&#0?39;/g, "'")).includes(anchor), clef);
      const text = figure("notation-clefs").caption(at);
      assert.ok(text.includes(`<strong>${anchor}</strong>`) && text.includes(line), `${clef}: ${text}`);
      assert.equal(sb.getNotationClefNotes(clef, "middle")[0].midi, 60, clef);
    }
    const midis = key => list(sb.getNotationKeySignatureNotes(key)).map(note => note.midi % 12);
    assert.deepEqual(midis("D"), [6, 1, 6, 5]);
    assert.deepEqual(midis("Eb"), [10, 3, 8, 9]);
    for (const kind of ["sharp", "flat", "both"]) {
      const [from, to] = list(sb.getNotationAccidentalNotes(kind)).map(note => note.midi);
      assert.equal(to - from, { sharp: 1, flat: -1, both: 0 }[kind], kind);
    }
    const buoys = list(sb.getNotationLedgerNotes("treble")).filter(note => note.role).map(note => note.label);
    assert.deepEqual(buoys, ["a", "c'", "a''", "c'''"]);
  });

  t.test("Oktaven: Name, Bereich und Tasten passen zusammen, die tiefste hat nur zwei weiße Tasten", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const text = octave => figure("notation-octaves").caption({ octave: String(octave) });
    for (const [octave, name, range] of [[0, "Subkontraoktave", "A₂ – H₂"], [2, "Große Oktave", "C – H"], [4, "Eingestrichene Oktave", "c' – h'"]]) {
      assert.ok(text(octave).includes(name) && text(octave).includes(range), text(octave));
    }
    assert.deepEqual([0, 4, 7].map(octave => sb.getNotationOctaveKeys(octave).length), [2, 7, 7]);
    useLang(ctx, "en", "intl");
    assert.ok(text(4).includes("C4 – B4") && !text(4).includes("(C4"), text(4));
  });

  t.test("Vortragszeichen: jeder Begriff steht genau einmal zur Auswahl, das Tonbild zeigt jeden Anschlag", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const catalog = list(getLex("NOTATION_TERMS_CATALOG"));
    for (const group of ["dynamics", "tempo", "articulation", "navigation"]) {
      const def = figure(`marks-${group}`);
      const rows = list(def.controls(def.initial()));
      assert.ok(rows.every(row => row.label && row.options.length), group);
      const ids = rows.flatMap(row => list(row.options).map(option => option.value));
      assert.deepEqual([...ids].sort(), catalog.filter(entry => entry.group === group).map(entry => entry.id).sort(), group);
      for (const { id, audioDemo } of catalog.filter(entry => entry.group === group)) {
        const { html } = def.stage({ term: id });
        const starts = audioDemo ? new Set(list(sb.getNotationTermDemoEvents(audioDemo)).map(ev => ev.t)).size : 0;
        assert.equal(steps(html).size, starts, id);
        assert.equal(def.actions({ term: id }).some(action => action.id === "play"), Boolean(audioDemo), id);
      }
    }
    // Lauter heißt im Bild höher
    const loud = ["ppp", "pp", "p", "mp", "mf", "f", "ff", "fff"].map(term =>
      Number(figure("marks-dynamics").stage({ term }).html.match(/kf-loud-bar"[^>]* height="([\d.]+)"/)[1]));
    assert.ok(loud.every((h, i) => !i || h > loud[i - 1]), loud.join(" "));
  });

  t.test("Ablauf: das Bild leuchtet in der genannten Reihenfolge auf und jeder Abschnitt klingt", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    for (const { id, correctOrder } of list(getLex("NOTATION_FLOW_SCENARIOS"))) {
      const order = correctOrder.split(" → ");
      const shown = [];
      const [[, seq, , onStep]] = catchPlay(["playKnowledgeChordSequence"], () =>
        figure("marks-flow").play({ scenario: id, pos: -1 }, "play", () => {}, patch => shown.push(patch)));
      assert.equal(seq.split("|").length, order.length, id);
      assert.ok(!seq.includes("undefined"), id);
      order.forEach((part, pos) => {
        onStep(pos);
        const { html } = figure("marks-flow").stage({ scenario: id, ...shown[shown.length - 1] });
        assert.ok(html.includes(`data-flow-part="${part}" class="is-playing"`), `${id} ${pos}`);
      });
      onStep(-1);
      assert.deepEqual([shown[shown.length - 2].pos, shown[shown.length - 1]], [-1, null], id);
    }
  });

  t.test("Ablauf: kurze Beschriftungen bleiben in jeder Sprache eindeutig", ctx => {
    for (const lang of Object.keys(getLex("APP_LANGUAGES"))) {
      useLang(ctx, lang, "intl");
      const labels = list(figure("marks-flow").controls()[0].options).map(option => option.label);
      assert.equal(new Set(labels).size, 6, `${lang}: ${labels.join(" | ")}`);
    }
  });

  t.test("Vortragszeichen: ohne Suche Grafiken, mit Suche Karten zu den Treffern", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const browse = sb.renderNotationSymbolsReferenceHTML("all", "");
    assert.deepEqual([count(browse, /data-k-figure=/g), count(browse, /class="nts-card"/g)], [5, 0]);
    const found = sb.renderNotationSymbolsReferenceHTML("all", "fermate");
    assert.equal(count(found, /data-k-figure=/g), 0);
    assert.ok(count(found, /class="nts-card"/g) >= 1);
    assert.equal(count(sb.renderNotationSymbolsReferenceHTML("tempo", ""), /data-k-figure=/g), 1);
  });

  t.test("Tabulatur: Griffbrett und Tab zeigen dieselben Stellen, jeder Schlag lässt sich hervorheben", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const { riff, bass } = getLex("TABLATURE_EXAMPLES");
    for (const [id, { beats }] of [["tab-riff", riff], ["tab-bass", bass]]) {
      const html = figure(id).stage({}).html;
      assert.equal(steps(html).size, beats.length, id);
      const spots = new Set(list(beats).flatMap(beat => list(beat.notes).map(({ s, f }) => `${s}:${f}`)));
      assert.equal(count(html, /kf-neck-dot/g), spots.size, id);
    }
    const html = figure("tab-numbers").stage({ kind: "stack" }).html;
    assert.deepEqual([...html.matchAll(/class="tab-digit"[^>]*>(\w+)</g)].map(m => m[1]), ["3", "2", "0", "1", "0"]);
  });

  t.test("Tabulatur: Drop D klingt wie der Griff in Standardstimmung, der Kapo hebt alles um zwei Halbtöne", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const open = list(getLex("TAB_INSTRUMENTS").guitar.strings);
    const sound = (beats, tuning) => list(beats).map(beat => list(beat.notes).map(({ s, f }) => tuning[s] + f));
    const { standard, dropD } = getLex("TAB_FIGURE_TUNINGS");
    assert.deepEqual(sound(dropD, [open[0] - 2, ...open.slice(1)]), sound(standard, open));
    const played = capo => sound(catchPlay(["playTab"], () => figure("tab-capo").play({ capo }, "play", () => {}))[0][1], open).flat();
    assert.deepEqual(played("fret2"), played("none").map(midi => midi + 2));
    const digits = capo => [...figure("tab-capo").stage({ capo }).html.matchAll(/class="tab-digit"[^>]*>(\w+)</g)].map(m => m[1]);
    assert.deepEqual(digits("fret2"), digits("none"));
  });

  t.test("Spielzeichen: ein Punkt je Zupfen, gebundene Töne haben keinen", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const { signs } = getLex("TABLATURE_EXAMPLES");
    assert.deepEqual(Object.keys(getLex("TAB_FIGURE_SIGNS")), Object.keys(signs));
    const plucks = Object.fromEntries(Object.keys(signs).map(sign => [sign, count(sb.buildTabSignCurveSVG(signs[sign]), /kf-hit is-accent/g)]));
    assert.deepEqual(plucks, { hammer: 1, pull: 1, slide: 2, bend: 1, vibrato: 1, palm: 3, mute: 0 });
  });

  t.test("Vergleich Tab, Griffbild, Noten und H/B-Tabelle: jede Zeile hat ihren Text", { tier: "fast" }, ctx => {
    for (const lang of ["de", "en"]) {
      useLang(ctx, lang);
      const copy = sb.getLocalizedTablatureReferenceCopy();
      assert.equal(copy.sec3Table.length, getLex("TABLATURE_COMPARISON").length, lang);
      assert.equal(sb.getLocalizedNotationReferenceCopy().sec5NamesLangs.length, getLex("NOTATION_HB_NAMES").length, lang);
    }
  });

  t.test("Alle Grafiken der vier Seiten sind angemeldet, die Suche findet Texte hinter einem Tipp", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const pages = { rhythm: sb.renderRhythmReferenceHTML(), notation: sb.renderNotationReferenceHTML(), tablature: sb.renderTablatureReferenceHTML() };
    assert.deepEqual(Object.values(pages).map(html => count(html, /data-k-figure=/g)), [5, 7, 9]);
    for (const [page, html] of Object.entries(pages)) assert.ok(!/undefined|NaN|\{\w+\}/.test(html), page);
    const words = {
      rhythm: ["Take Five", "Billie Jean", "Piano Man", "1-er-lei", "Offbeat", "Shuffle", "Backbeat", "Quinte"],
      notation: ["Subkontraoktave", "Königin der Nacht", "Eine Gans Hat Dicke Füße", "Gehört Hans", "Alle Clowns", "Bratsche", "Tenorschlüssel", "Terz", "Enharmonische", "Reihenfolge der Be"],
      "notation-symbols": ["Sforzando", "Rubato", "Pizzicato", "Dal Segno", "Fermate"],
      tablature: ["Hammer-on", "Palm Mute", "Drop D", "Ukulele", "abgedämpft", "Kapodaster"]
    };
    for (const [page, want] of Object.entries(words)) {
      const text = sb.extractRefBodyTextForSearch(page).toLowerCase();
      for (const word of want) assert.ok(text.includes(word.toLowerCase()), `${page}: ${word}`);
    }
  });
};
