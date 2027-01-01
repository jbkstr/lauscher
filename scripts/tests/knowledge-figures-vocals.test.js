// Grafiken im Wissen „Gesang“: Modellklang, Stimmfächer und Chorstimmung stimmen mit Bild und Text überein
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

  t.suite("knowledge-figures-vocals");

  t.test("Vokale: Die Formanten sind die Gipfel im Spektrum, der Grundton bleibt gleich", { tier: "fast" }, () => {
    const hz = getLex("VOICE_FIGURE_A2");
    const vowels = getLex("VOICE_FIGURE_VOWELS");
    for (const [id, formants] of Object.entries(vowels).filter(([, f]) => f)) {
      const db = list(sb.buildFigureVoicePartials({ hz, formants }));
      for (const formant of list(formants).slice(0, 2)) {
        const k = Math.round(formant / hz);
        const around = db.slice(Math.max(0, k - 2), k + 1);
        const raw = list(sb.buildFigureVoicePartials({ hz, formants: null }));
        assert.ok(Math.max(...around) > raw[k - 1], `${id}: kein Gipfel bei ${formant} Hz`);
      }
    }
    // I: erster Formant tief, zweiter hoch. A: beide nah beieinander in der Mitte
    assert.ok(vowels.i[0] < vowels.e[0] && vowels.e[0] < vowels.a[0]);
    assert.ok(vowels.i[1] > vowels.e[1] && vowels.e[1] > vowels.a[1] && vowels.a[1] > vowels.o[1] && vowels.o[1] > vowels.u[1]);
  });

  t.test("Sängerformant: Nur mit ihm liegt die Stimme bei 3 kHz über dem Orchester", { tier: "fast" }, () => {
    const gap = ring => sb.getFigureRingVoiceDb(3000, ring) - sb.getFigureOrchestraDb(3000);
    assert.ok(gap(true) > 6, `mit: ${gap(true)}`);
    assert.ok(gap(false) < -10, `ohne: ${gap(false)}`);
  });

  t.test("Obertöne: Der gewählte Teilton ragt heraus, seine Namen stimmen mit der Teiltonreihe über C überein", { tier: "fast" }, ctx => {
    useGerman(ctx);
    for (const [n] of list(getLex("VOICE_FIGURE_OVERTONES")).map(list)) {
      const db = list(sb.buildFigureOvertonePartials(n));
      assert.equal(db.indexOf(Math.max(...db)) + 1, n);
      const pitchClass = Math.round(12 * Math.log2(n)) % 12;
      assert.equal(sb.getVoiceOvertoneNames(n).note, { 0: "C", 2: "D", 4: "E", 7: "G" }[pitchClass], `Teilton ${n}`);
    }
  });

  t.test("Stimmfächer: Umfang im Bild wie im Text, das Hörbeispiel liegt darin", { tier: "fast" }, ctx => {
    useGerman(ctx);
    const names = { 40: "E", 43: "G", 48: "c", 53: "f", 57: "a", 60: "c¹", 64: "e¹", 67: "g¹", 69: "a¹", 76: "e²", 81: "a²", 84: "c³" };
    const notes = sb.getLocalizedVocalsReferenceCopy().rangeNotes;
    for (const { id, low, high, sound } of list(getLex("VOICE_FIGURE_RANGES"))) {
      const text = notes[id].replace(/<sup>(\d)<\/sup>/g, (_, n) => "⁰¹²³"[n]);
      assert.equal(text, `${names[low]}–${names[high]}`, id);
      for (const note of sound.split(",")) {
        const midi = sb.noteToMidi(note);
        assert.ok(midi >= low && midi <= high, `${id}: ${note}`);
      }
    }
  });

  t.test("Chorstimmung: Terz 14 Cent zu hoch, Quinte 2 zu tief, rein ohne Schwebung", { tier: "fast" }, () => {
    const cents = tuning => list(sb.getVoiceTuning(tuning)).map(part => part.cents);
    assert.deepEqual(cents("piano"), [0, 14, -2, 0]);
    assert.deepEqual(cents("choir").map(Math.abs), [0, 0, 0, 0]);
    assert.ok(Math.abs(sb.getVoiceTuningBeats(sb.getVoiceTuning("piano")) - 5.2) < 0.1);
    assert.ok(sb.getVoiceTuningBeats(sb.getVoiceTuning("choir")) < 0.001);
  });

  t.test("Suche findet auch Texte, die erst nach einem Tipp erscheinen", { tier: "fast" }, ctx => {
    useGerman(ctx);
    const text = sb.extractRefBodyTextForSearch("vocals");
    for (const word of ["Bernoulli", "Falsett", "Belting", "Formanten", "Passaggio", "Countertenor", "Cent"]) assert.ok(text.includes(word), word);
  });
};
