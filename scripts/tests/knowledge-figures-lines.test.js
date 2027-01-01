// Grafiken im Wissen „Melodie“ und „Kontrapunkt“: Was die Texte behaupten, stimmt in Bild und Klang
"use strict";

module.exports = t => {
  const { assert, sb, getLex } = t;
  const list = value => Array.from(value);
  const useLang = (ctx, lang, notation = "german") => {
    const state = ctx.resetAppState();
    state.settings.language = lang;
    state.profile.language = lang;
    state.profile.notation = notation;
  };
  const figure = id => getLex("KNOWLEDGE_FIGURES")[id];
  const voices = (id, show) => list(figure(id).lines(show).voices).map(list);
  const numbers = (id, show) => list(sb.getFigureLineIntervals(voices(id, show)));
  const moves = notes => notes.slice(1).map((note, i) => note.step - notes[i].step);
  const shape = notes => notes.map(note => [note.step - notes[0].step, note.d]);

  t.suite("knowledge-figures-lines");

  t.test("Linien lesen: Beginn, Dauer, Pausen und Tonstufe", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const notes = list(sb.parseFigureLine("C4 B4:2 -:1 Bb3:.5", 2));
    assert.deepEqual(notes.map(({ t: at, d, midi, name }) => [at, d, midi, name]), [[2, 1, 60, "C"], [3, 2, 71, "H"], [6, 0.5, 58, "B"]]);
    assert.equal(notes[1].step - notes[0].step, 6);
  });

  t.test("Melodie: ein Sprung und sonst Schritte, Sequenz je eine Stufe höher, Höhepunkt zuletzt", { tier: "fast" }, () => {
    const steps = moves(voices("melody-steps", "steps")[0]);
    assert.deepEqual(steps.filter(move => Math.abs(move) > 1), [3]);
    assert.ok(steps.slice(steps.indexOf(3) + 1).every(move => move === -1));
    assert.ok(moves(voices("melody-steps", "leaps")[0]).every(move => Math.abs(move) >= 2));
    const sequence = voices("melody-motif", "sequence")[0];
    const thirds = [0, 3, 6].map(from => sequence.slice(from, from + 3));
    assert.deepEqual(thirds.map(shape), [shape(thirds[0]), shape(thirds[0]), shape(thirds[0])]);
    assert.deepEqual(thirds.map(part => part[0].step - thirds[0][0].step), [0, 1, 2]);
    assert.deepEqual(voices("melody-motif", "rhythm")[0].map(note => note.name).join(""), "CDECDECDE");
    const climax = voices("melody-motif", "climax")[0].map(note => note.step);
    assert.equal(climax.indexOf(Math.max(...climax)), climax.length - 1);
  });

  t.test("Kontrapunkt: jede Bewegungsart bewegt sich so, wie sie heißt", { tier: "fast" }, () => {
    const pair = id => voices("cp-motion", id).map(moves);
    const [up, low] = pair("contrary");
    assert.ok(up.every((move, i) => move * low[i] < 0));
    assert.deepEqual(pair("oblique")[1], []);
    const gaps = id => new Set(numbers("cp-motion", id).map(item => item.number));
    assert.equal(gaps("parallel").size, 1);
    assert.deepEqual([...gaps("similar")], [3, 6]);
    const [simUp, simLow] = pair("similar");
    assert.ok(simUp.every((move, i) => move * simLow[i] > 0));
    assert.ok(numbers("cp-parallels", "fifths").every(item => item.number === 5 && !item.dissonant));
    assert.ok(numbers("cp-parallels", "contrary").every(item => !item.dissonant));
  });

  t.test("Gattungen: Dissonanzen nur schrittweise oder als Vorhalt, keine parallelen Quinten und Oktaven", { tier: "fast" }, () => {
    for (const species of ["1", "2", "3", "4", "5"]) {
      const [upper, lower] = voices("cp-species", species);
      const items = numbers("cp-species", species);
      const at = `Gattung ${species}`;
      if (species === "1") assert.ok(items.every(item => !item.dissonant), at);
      else assert.ok(items.some(item => item.dissonant), at);
      for (const { t: when } of items.filter(item => item.dissonant)) {
        const i = upper.findIndex(note => note.t <= when && when < note.t + note.d);
        const held = upper[i].t < when;
        const next = upper[i + 1].step - upper[i].step;
        if (held) assert.equal(next, -1, `${at}, Schlag ${when}: Vorhalt löst sich abwärts`);
        else {
          assert.ok(when % 4 !== 0, `${at}, Schlag ${when}: Dissonanz auf betontem Schlag`);
          assert.ok(Math.abs(next) === 1 && Math.abs(upper[i].step - upper[i - 1].step) === 1, `${at}, Schlag ${when}: Sprung zu oder aus einer Dissonanz`);
        }
      }
      const perfect = number => [1, 5].includes((number - 1) % 7 + 1);
      const check = points => points.slice(1).forEach((item, i) => {
        const moved = lower.some(note => note.t > points[i].t && note.t <= item.t);
        assert.ok(!(moved && perfect(item.number) && item.number === points[i].number), `${at}, Schlag ${item.t}: parallele ${item.number}`);
      });
      check(items);
      check(items.filter(item => item.t % 4 === 0));
      assert.deepEqual(items.slice(-2).map(item => item.number), [6, 8], `${at}: Schluss 6–8`);
    }
  });

  t.test("Kanon, Fuge und Verwandlungen: echte Nachahmung, Quinte, Spiegel, Krebs und doppelte Dauer", { tier: "fast" }, () => {
    const canon = voices("cp-imitation", "canon");
    const theme = canon[0].filter(note => note.t < 8);
    assert.deepEqual(canon[1].slice(0, theme.length).map(note => [note.t - 4, note.d, note.step + 7]), theme.map(note => [note.t, note.d, note.step]));
    const [comes, dux] = voices("cp-imitation", "fugue");
    const subject = dux.filter(note => note.t < 4);
    assert.deepEqual(comes.slice(0, subject.length).map(note => [note.t - 4, note.d, note.midi - 7]), subject.map(note => [note.t, note.d, note.midi]));
    const [original, inversion] = voices("cp-transform", "inversion");
    assert.deepEqual(moves(inversion), moves(original).map(move => -move));
    assert.deepEqual(voices("cp-transform", "retrograde")[1].map(note => note.midi), original.map(note => note.midi).reverse());
    const [, augmentation] = voices("cp-transform", "augmentation");
    assert.deepEqual(augmentation.map(note => [note.midi, note.d]), original.map(note => [note.midi, note.d * 2]));
  });

  t.test("Obertöne: einfache Verhältnisse decken sich öfter, Dissonanzen gar nicht", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const count = key => sb.getSharedOvertones(key).shared.length;
    assert.deepEqual(["P1", "P8", "P5", "P4", "M3", "M6"].map(count), [8, 4, 2, 2, 1, 1]);
    assert.deepEqual(["M2", "TT", "M7"].map(count), [0, 0, 0]);
    for (const [low, high] of sb.getSharedOvertones("P5").shared) assert.equal(low * 2, high * 3);
  });

  t.test("Seiten und Suche: alle Grafiken sind da, Texte hinter einem Tipp werden gefunden", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const count = html => (html.match(/data-k-figure=/g) || []).length;
    assert.equal(count(sb.renderMelodyReferenceHTML()), 6);
    assert.equal(count(sb.renderCounterpointReferenceHTML()), 7);
    const melody = sb.extractRefBodyTextForSearch("melody");
    for (const word of ["Appoggiatura", "synkopisch", "Wechselnote", "Halbschluss", "Yesterday", "Spannungsrampe", "Evergreen"]) assert.ok(melody.includes(word), word);
    const counterpoint = sb.extractRefBodyTextForSearch("counterpoint");
    for (const word of ["motus obliquus", "Kontrasubjekt", "Pachelbels", "Palestrina", "Floridus", "Rückwärts", "Sonderfall"]) assert.ok(counterpoint.includes(word), word);
  });
};
