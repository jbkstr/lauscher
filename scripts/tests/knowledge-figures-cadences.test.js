// Grafiken im Wissen „Kadenzen“: Stimmen, Akkorde und Texte zeigen dasselbe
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
  const columns = id => list(sb.getCadenceFigureColumns(id)).map(col => ({ ...col, tones: list(col.tones) }));

  t.suite("knowledge-figures-cadences");

  t.test("Jede Folge hat Stimmen, und jeder Akkord besteht genau aus seinen Tönen", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const entries = list(sb.getLocalizedCadenceEncyclopedia());
    assert.deepEqual(Object.keys(getLex("CADENCE_FIGURE_VOICES")).sort(), entries.map(entry => entry.id).sort());
    const { degrees } = getLex("HARMONIC_DATA");
    for (const entry of entries) {
      const cols = columns(entry.id);
      assert.equal(cols.length, entry.bars.length, entry.id);
      cols.forEach((col, i) => {
        const at = `${entry.id} ${i + 1}: ${col.label}`;
        const { chordNotes, bassNote } = sb.buildChordNotes(60, degrees[entry.bars[i]]);
        const pcs = notes => [...new Set(notes.map(midi => midi % 12))].sort((a, b) => a - b);
        const sounding = pcs(col.tones.map(tone => tone.midi));
        const wanted = pcs(list(chordNotes).map(note => sb.noteToMidi(note)));
        // Nur die Quinte darf fehlen, wie in vollen Septakkorden üblich
        const root = degrees[entry.bars[i]].semitones % 12;
        assert.ok(sounding.every(pc => wanted.includes(pc)), `${at} hat fremde Töne`);
        assert.deepEqual(wanted.filter(pc => !sounding.includes(pc) && pc !== (root + 7) % 12), [], `${at} ist unvollständig`);
        assert.equal(col.tones[0].midi % 12, sb.noteToMidi(bassNote) % 12, `${at} hat den falschen Bass`);
        const midis = col.tones.map(tone => tone.midi);
        assert.deepEqual(midis, [...midis].sort((a, b) => a - b), `${at}: Stimmen kreuzen sich`);
        assert.ok(midis.slice(1).every((midi, v) => midi - midis[v] >= 3), `${at}: Marken überdecken sich`);
      });
    }
  });

  t.test("Kräftige Linie: dieselben Töne wie im Text", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    const line = id => columns(id).map(col => col.tones.find(tone => tone.focus)?.name).join(" ");
    const wanted = {
      authentic: "C C H C", pachelbel: "C G A E F C F G", "minor-plagal": "G A As G", "creep-chromatic": "G Gis A As",
      "sus4-resolve": "C C C H C", deceptive: "C F G A", "mario-cadence": "C As B C", andalusian: "A G F E", jazz251: "D G C C", tritonesub: "D Des C C"
    };
    for (const [id, names] of Object.entries(wanted)) assert.equal(line(id), names, id);
    // „beide teilen sich zwei von drei Tönen“, „exakt denselben Tritonus (F und H / Ces)“
    const [first, second] = columns("doowop").map(col => col.tones.slice(1).map(tone => tone.midi));
    assert.equal(first.filter((midi, v) => midi === second[v]).length, 2);
    const sub = columns("tritonesub")[1].tones.map(tone => tone.name);
    assert.ok(sub.includes("F") && sub.includes("Ces"));
  });

  t.test("Lexikon: Wechsel der Gruppe wählt deren erste Folge, alle Folgen sind erreichbar", { tier: "fast" }, ctx => {
    useLang(ctx, "en", "intl");
    const figure = getLex("KNOWLEDGE_FIGURES")["cadence-lexicon"];
    const seen = list(list(figure.controls(figure.initial()))[0].options).map(option => option.value).flatMap(group => {
      const figState = { ...figure.initial(), group };
      figure.select(figState, "group");
      const ids = list(list(figure.controls(figState))[1].options).map(option => option.value);
      assert.equal(figState.cadence, ids[0]);
      return ids;
    });
    assert.deepEqual(seen.sort(), list(sb.getLocalizedCadenceEncyclopedia()).map(entry => entry.id).sort());
    for (const cadence of seen) {
      const text = figure.stage({ cadence }).label + figure.caption({ cadence });
      assert.ok(!/undefined|NaN|null/.test(text), cadence);
    }
  });

  t.test("Seite und Suche: drei Grafiken, das ganze Lexikon ist zu finden", { tier: "fast" }, ctx => {
    useLang(ctx, "de");
    assert.equal((sb.renderCadencesReferenceHTML().match(/data-k-figure=/g) || []).length, 3);
    const text = sb.extractRefBodyTextForSearch("cadences");
    for (const word of ["Trugschluss", "Doppelpunkt", "Radiohead", "Tritonussubstitution", "Moll-Parallele", "Autumn Leaves"]) assert.ok(text.includes(word), word);
  });
};
