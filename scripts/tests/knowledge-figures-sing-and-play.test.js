// Grafiken im Wissen „Singen & Spielen“: Spuren im Bild, Klang und Text stimmen überein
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
  const STEPS = ["hand", "speak", "anchor", "simple", "slow"];
  const DRILLS = ["count", "anchor", "open", "early", "hold"];

  t.suite("knowledge-figures-sing-and-play");

  t.test("Übeschritte: Jeder klingende Anschlag steht als kräftiger Pfeil im Bild", { tier: "fast" }, ctx => {
    useGerman(ctx);
    for (const step of STEPS) {
      const { picture, sound } = sb.buildSingPlayStep(step);
      const drawn = list(picture.lanes[1].events).filter(event => !event.air).map(event => event.at);
      const guitar = list(sound.tracks).find(track => track.id === "guitar");
      const heard = [...new Set(list(guitar.events).map(event => Math.floor(event.beat * 2 + 0.01) / 2))].filter(beat => beat < 8);
      assert.deepEqual(drawn, heard, step);
      // Die Hand schwingt durch: auf dem Schlag nach unten, auf „und“ nach oben
      assert.ok(list(picture.lanes[1].events).every(event => event.arrow === (event.at % 1 ? "up" : "down")), step);
    }
  });

  t.test("Treffpunkte: Silbe und Anschlag fallen zusammen, eine davon auf „2 und“", { tier: "fast" }, ctx => {
    useGerman(ctx);
    const { picture } = sb.buildSingPlayStep("anchor");
    const [voice, hand] = list(picture.lanes).map(lane => list(lane.events));
    const links = list(picture.links).map(link => link.at);
    assert.deepEqual(links, [0, 5.5]);
    for (const at of links) {
      assert.ok(voice.some(event => event.at === at && event.tone === "lead"), `Silbe auf ${at}`);
      assert.ok(hand.some(event => event.at === at && !event.air), `Anschlag auf ${at}`);
    }
  });

  t.test("Übungen: Bild und Klang sind gleich lang, Vorziehen beginnt einen halben Schlag vor dem Akkord", { tier: "fast" }, ctx => {
    useGerman(ctx);
    for (const drill of DRILLS) {
      const { picture, sound } = sb.buildSingPlayDrill(drill);
      assert.equal(picture.beats, sound.beats, drill);
      const ends = list(sound.tracks).flatMap(track => list(track.events).map(event => event.beat + event.durBeats));
      assert.ok(Math.max(...ends) <= sound.beats + 0.01, `${drill}: Klang läuft über das Bild hinaus`);
    }
    const early = sb.buildSingPlayDrill("early");
    const sung = list(list(early.sound.tracks).find(track => track.id === "voice").events).map(event => event.beat);
    assert.ok(sung.includes(3.5) && sung.includes(7.5) && !sung.includes(4) && !sung.includes(8));
  });

  t.test("Tonart: Im Original liegt nur der Spitzenton zu hoch, zwei Halbtöne tiefer keiner", { tier: "fast" }, ctx => {
    useGerman(ctx);
    const { high, low } = getLex("SING_PLAY_COMFORT");
    const [original, down] = ["original", "down"].map(key => list(sb.getSingPlayKeyTones(key)));
    assert.deepEqual(original.filter(tone => tone.midi > high).map(tone => tone.name), ["H"]);
    assert.ok(down.every(tone => tone.midi <= high && tone.midi >= low));
    assert.deepEqual(original.map((tone, i) => tone.midi - down[i].midi), [2, 2, 2, 2, 2, 2]);
    assert.deepEqual(down.map(tone => tone.name), ["D", "Es", "F", "F", "G", "A"]);
  });

  t.test("Suche findet auch Texte, die erst nach einem Tipp erscheinen", { tier: "fast" }, ctx => {
    useGerman(ctx);
    const text = sb.extractRefBodyTextForSearch("sing-and-play");
    for (const word of ["Ghost-Singing", "Treffpunkte", "Bordun", "Kapodaster"]) assert.ok(text.includes(word), word);
  });
};
