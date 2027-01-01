// Grafiken zu „Tonarten“ und „Quintenzirkel“: Bild, Ton und Text zeigen dasselbe
"use strict";

module.exports = t => {
  const { assert, sb, getLex } = t;
  const list = value => Array.from(value);
  const marks = html => [...html.matchAll(/kf-mark-text[^>]*>([^<]+)</g)].map(m => m[1]);
  const figure = id => getLex("KNOWLEDGE_FIGURES")[id];
  const pcs = midis => [...new Set(midis.map(midi => ((midi % 12) + 12) % 12))].sort((a, b) => a - b);
  const chords = sound => sound.split("|").map(step => step.split(":").map(part => part.split(",").map(Number)));
  const useLang = (ctx, lang, notation = "german") => {
    const state = ctx.resetAppState();
    state.settings.language = lang;
    state.profile.language = lang;
    state.profile.notation = notation;
  };

  t.suite("knowledge-figures-keys");

  t.test("Tonarten: berechnete Namen, Töne und Akkorde stimmen mit dem Quintenzirkel-Werkzeug überein", { tier: "fast" }, ctx => {
    const plain = name => name.replace(/♯/g, "#").replace(/♭/g, "b");
    for (const notation of ["german", "intl"]) {
      useLang(ctx, "de", notation);
      for (const entry of list(getLex("CIRCLE_OF_FIFTHS_WHEEL"))) {
        const key = sb.getFigureKey(entry.idx > 6 ? entry.idx - 12 : entry.idx);
        const tool = sb.getCircleScaleAndChords(entry, "major");
        const tones = list(sb.getFigureKeyTones(key.rootMidi, key.letter));
        assert.equal(pcs([key.rootMidi])[0], pcs([entry.rootMidi])[0]);
        assert.equal(pcs([key.minorMidi])[0], pcs([entry.minorMidi])[0]);
        assert.deepEqual(tones.map(tone => plain(tone.name)), list(tool.scaleLabels).slice(0, 7).map(plain), entry.rootKey);
        const triads = list(tool.chords).filter(chord => chord.deg !== "V7").map(chord => plain(chord.symbol));
        assert.deepEqual([1, 2, 3, 4, 5, 6, 7].map(degree => plain(sb.getFigureKeyChord(key, degree))), triads, entry.rootKey);
        // Genau die Töne mit Vorzeichen stehen im Notenbild
        const altered = tones.map(tone => tone.name).filter(name => notation === "intl" ? /[♯♭]/.test(name) : name.length > 1 || name === "B");
        assert.deepEqual(list(key.accidentals).sort(), altered.sort(), entry.rootKey);
      }
    }
    useLang(ctx, "de");
    assert.deepEqual([-6, -1, 0, 6].map(pos => sb.getFigureKey(pos)).map(key => `${key.major} ${key.minor} ${key.count}`),
      ["Ges-Dur es-Moll 6♭", "F-Dur d-Moll 1♭", "C-Dur a-Moll 0", "Fis-Dur dis-Moll 6♯"]);
  });

  t.test("Atlas: Grundton liegt über dem letzten ♯ oder heißt wie das vorletzte ♭, jede Tonart hat einen Tipp", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const tips = list(sb.pickLocalizedKnowledgeData("keysCircleData"));
    const naturals = [0, 2, 4, 5, 7, 9, 11];
    for (let pos = -6; pos <= 6; pos++) {
      const key = sb.getFigureKey(pos);
      const hint = key.accidentals[sb.getKeyAtlasHint(pos)];
      const signature = list(sb.getNotationKeySignatureSteps("treble", key.id));
      const step = getLex("KEY_ATLAS_TONIC_STEPS")[pos];
      // Linie 0 ist E, der Stammton des Grundtons muss auf seiner Linie sitzen
      assert.equal((step + 2) % 7, key.letter, key.major);
      if (pos < -1) {
        assert.equal(hint, key.tonic);
        assert.equal(signature[sb.getKeyAtlasHint(pos)].staffStep % 7, step % 7);
      } else if (pos > 0) {
        const last = signature[pos - 1];
        assert.equal((naturals["CDEFGAB".indexOf(last.letter)] + 2) % 12, pcs([key.rootMidi])[0]);
        assert.equal(last.staffStep + 1, step);
      } else assert.equal(hint, undefined);
      assert.ok(tips.find(tip => tip.pos === (pos === -6 ? 6 : pos))?.instrumentTip, key.major);
      assert.ok(figure("key-atlas").caption({ pos: String(pos) }).includes(key.minor));
    }
  });

  t.test("Tonleitern: Halbtöne zwischen 3–4 und 7–8, weiße Tasten nur ohne Vorzeichen", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    for (const start of ["C", "G", "D", "F"]) {
      const white = list(sb.getKeyScaleTones({ start, mode: "white" })).map(tone => tone.midi);
      const right = list(sb.getKeyScaleTones({ start, mode: "signature" })).map(tone => tone.midi);
      assert.ok(white.every(midi => !sb.isFigureBlackKey(midi)), start);
      assert.deepEqual(right.slice(1).map((midi, i) => midi - right[i]), [2, 2, 1, 2, 2, 2, 1], start);
      assert.equal(white.filter((midi, i) => midi !== right[i]).length, Math.abs(getLex("KEY_SCALE_STARTS")[start].pos));
    }
    const names = form => marks(figure("key-minor-forms").stage({ form }).html).join(" ");
    assert.equal(names("natural"), "A H C D E F G A");
    assert.equal(names("harmonic"), "A H C D E F Gis A");
    assert.equal(names("melodic"), "A H C D E Fis Gis A");
    assert.deepEqual(list(sb.getKeyMinorTones("melodic", true)), list(sb.getKeyMinorTones("natural")));
  });

  t.test("Vorzeichen im Takt gilt nur in seiner Oktave und bis zum Taktstrich", { tier: "fast" }, () => {
    const raised = scope => Array.from({ length: 8 }, (_, i) => sb.isKeyScopeRaised(scope, i) ? 1 : 0).join("");
    assert.equal(raised("signature"), "10111011");
    assert.equal(raised("bar"), "10100000");
  });

  t.test("Gemeinsame Töne: Zahl im Bild stimmt für Verwandtschaften und Abstände", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const count = pair => sb.compareFigureKeys(...pair).count;
    assert.deepEqual(["relative", "fifth", "variant", "mediant", "shift"].map(id => count(sb.getKeyRelationPair(id))), [7, 6, 4, 3, 2]);
    assert.deepEqual([1, 2, 3, 4, 5, 6].map(n => count(sb.getCircleDistancePair(n))), [6, 5, 4, 3, 2, 2]);
    assert.equal(sb.getKeyRelationPair("variant")[1].name, "c-Moll");
    // Der Wechsel endet auf dem Grundton der neuen Tonart, nur die Mediante kehrt danach zu C zurück
    for (const [id, item] of Object.entries(getLex("KEY_RELATIONS"))) {
      const last = chords(item.sound).at(id === "mediant" ? -2 : -1);
      assert.equal(last[0][0] % 12, item.root % 12, id);
      assert.deepEqual(pcs(last[1]), pcs([0, item.minor ? 3 : 4, 7].map(off => item.root + off)), id);
    }
  });

  t.test("Wege im Zirkel: jeder Grundton im Bass liegt auf seinem Feld, der Klang passt zum Akkordnamen", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const shapes = { vi: [0, 3, 7], ii: [0, 3, 7], iii: [0, 3, 7], I: [0, 4, 7], IV: [0, 4, 7], V: [0, 4, 7], V7: [0, 4, 7, 10], "V/V": [0, 4, 7, 10] };
    for (const [id, { romans, steps, sound }] of Object.entries(getLex("CIRCLE_PATHS"))) {
      const played = chords(sound);
      assert.equal(played.length, romans.length, id);
      played.forEach(([[bass], notes], i) => {
        assert.equal(bass % 12, steps[i] * 7 % 12, `${id} ${romans[i]}`);
        assert.deepEqual(pcs(notes), pcs(shapes[romans[i]].map(off => bass + off)), `${id} ${romans[i]}`);
      });
    }
    assert.deepEqual(list(sb.getCirclePathChords("secondary")), ["C", "D7", "G", "C"]);
    assert.match(figure("circle-block").caption({ pos: "1" }), /G–D–Em–C/);
    assert.match(figure("circle-block").caption({ pos: "-2" }), /B–F–Gm–Es/);
  });

  t.test("Transponierende Instrumente: klingender Ton ist der Grundton der genannten Tonart", { tier: "fast" }, () => {
    for (const [id, { shift, pos }] of Object.entries(getLex("KEY_TRANSPOSING"))) {
      assert.equal((72 + shift) % 12, pcs([sb.getFigureKey(pos).rootMidi])[0], id);
    }
  });

  t.test("Seiten: alle Grafiken sind da, keine Platzhalter bleiben stehen, die Suche findet versteckte Texte", { tier: "fast" }, ctx => {
    for (const lang of ["de", "en", "ar"]) {
      useLang(ctx, lang, lang === "de" ? "german" : "intl");
      const keys = sb.renderKeysReferenceHTML();
      const circle = sb.renderCircleOfFifthsReferenceHTML();
      assert.equal((keys.match(/data-k-figure=/g) || []).length, 6, lang);
      assert.equal((circle.match(/data-k-figure=/g) || []).length, 4, lang);
      assert.ok(!/undefined|NaN|\{\w+\}/.test(keys + circle + sb.collectKnowledgeFigureCaptions(keys + circle)), lang);
    }
    useLang(ctx, "de");
    const search = `${sb.extractRefBodyTextForSearch("keys")} ${sb.extractRefBodyTextForSearch("circle-of-fifths")}`;
    for (const word of ["Leitton", "picardische Terz", "Mediante", "Rückung", "Englischhorn", "Eroica", "pythagoreisches Komma",
      "enharmonische Verwechslung", "Quintfallsequenz", "Dominante der Dominante", "Kapodaster", "Tritonus"]) assert.ok(search.includes(word), word);
  });
};
