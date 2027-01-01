// Grafiken im Wissen „Arrangieren“: Spuren im Bild, Klang und Text stimmen überein
"use strict";

module.exports = t => {
  const { assert, sb, getLex } = t;
  const list = value => Array.from(value);
  const useGerman = ctx => {
    const state = ctx.resetAppState();
    state.settings.language = "de";
    state.profile.language = "de";
    state.profile.notation = "german";
  };
  const pitchClass = note => sb.noteToMidi(note) % 12;

  t.suite("knowledge-figures-arranging");

  t.test("Vier Arrangements: dieselbe Melodie, und jeder Basston ist Grundton des Akkords", { tier: "fast" }, () => {
    const melody = getLex("ARRANGING_MELODY");
    const roots = { 0: 0, 2: 7, 4: 9, 6: 5, 8: 0 };
    for (const [style, { bpm, tracks }] of Object.entries(getLex("ARRANGING_STYLES"))) {
      assert.ok(bpm >= 60 && bpm <= 160, style);
      assert.equal(list(tracks).filter(track => track.notes === melody).length, 1, `${style}: Melodie`);
      const low = list(tracks).filter(track => track.notes && track.notes !== melody).flatMap(track => list(track.notes).map(list));
      for (const [beat, root] of Object.entries(roots)) {
        const heard = low.filter(([, at]) => at === Number(beat)).flatMap(([notes]) => notes.split(" "));
        assert.equal(pitchClass(heard.sort((a, b) => sb.noteToMidi(a) - sb.noteToMidi(b))[0]), root, `${style}, Schlag ${beat}`);
      }
    }
  });

  t.test("Spannungsbogen: Strophe 2 ist ausgedünnt, der letzte Refrain voll, das Bild zeigt genau das Gehörte", { tier: "fast" }, ctx => {
    useGerman(ctx);
    const rows = list(getLex("ARRANGING_FORM_ROWS"));
    const counts = Array.from({ length: 7 }, (_, i) => rows.filter(row => row.on[i] === "1").length);
    assert.ok(counts[3] < counts[2] && counts[5] < counts[4] && counts[6] === rows.length, counts.join(" "));
    for (const track of list(sb.buildArrangingForm("arc").tracks)) {
      const heard = new Set(list(track.events).map(event => Math.floor(event.beat / 4)));
      assert.deepEqual([...heard].sort(), [...track.on].flatMap((on, i) => on === "1" ? [i] : []), track.id);
    }
  });

  t.test("Register: enge Lage im Bass reibt sich, offene Lage nicht", { tier: "fast" }, () => {
    const midis = id => list(getLex("ARRANGING_REGISTERS")[id]).map(tone => tone[0]);
    const clashes = id => list(sb.getFigureClashes(midis(id))).filter(Boolean).length;
    assert.ok(clashes("muddy") >= 3);
    assert.equal(clashes("open"), 0);
    // Unter c nur der Grundton
    assert.deepEqual(midis("open").filter(midi => midi < 48), [36]);
  });

  t.test("Reharmonisation: Jeder Melodieton ist die genannte Stufe seines Akkords, auch im Klang", { tier: "fast" }, ctx => {
    useGerman(ctx);
    const melody = list(getLex("ARRANGING_REHARM_MELODY")).map(tone => tone[0]);
    for (const [mode, { sound, chords }] of Object.entries(getLex("ARRANGING_REHARM"))) {
      const steps = list(sb.getArrangingReharm(mode));
      sound.split("|").forEach((step, i) => {
        const [bass, upper] = step.split(":");
        const notes = upper.split(",").map(Number);
        const tones = list(steps[i].tones);
        const allowed = tones.map(tone => tone.midi % 12);
        const at = `${mode} ${steps[i].chord}`;
        assert.equal(Math.max(...notes), melody[i], `${at}: Melodie oben`);
        assert.equal(Number(bass) % 12, chords[i].root[0] % 12, `${at}: Bass`);
        assert.ok(notes.every(midi => allowed.includes(midi % 12)), `${at}: fremder Ton`);
        assert.equal(tones.find(tone => tone.degree === steps[i].melody).midi % 12, melody[i] % 12, `${at}: Stufe`);
      });
    }
    assert.deepEqual(list(sb.getArrangingReharm("rich")).map(step => step.chord), ["Fmaj7", "Fm6", "Am9"]);
  });

  t.test("Dialog: Die Antwort spielt nur in den Pausen, die Gegenstimme läuft gegen die Melodie", { tier: "fast" }, ctx => {
    useGerman(ctx);
    const track = (kind, id) => list(list(sb.buildArrangingDialog(kind).tracks).find(item => item.id === id).events);
    const voice = track("call", "voice");
    for (const answer of track("call", "answer")) {
      assert.ok(voice.every(event => event.beat + event.durBeats <= answer.beat || event.beat >= answer.beat + answer.durBeats), `Schlag ${answer.beat}`);
    }
    const line = id => track("counter", id).map(event => sb.noteToMidi(event.notes[0]));
    const [up, down] = [line("main"), line("counter")];
    assert.ok(up.slice(1).every((midi, i) => midi > up[i]) && down.slice(1).every((midi, i) => midi < down[i]));
  });

  t.test("Suche findet auch Texte, die erst nach einem Tipp erscheinen", { tier: "fast" }, ctx => {
    useGerman(ctx);
    const text = sb.extractRefBodyTextForSearch("arranging");
    for (const word of ["Brass Stabs", "Ear Candy", "Low-Interval-Limit", "Call &", "Mollterz"]) assert.ok(text.includes(word), word);
  });
};
