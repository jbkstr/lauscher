// Artikel „Klavier nach Akkorden begleiten“: Griffe, Muster, Bilder und Wiedergabe
"use strict";

const { checkMarkup } = require("./lib/svg");

module.exports = t => {
  const { assert, sb, getLex } = t;
  const chords = () => getLex("PIANO_COMPING_CHORDS");
  const patterns = () => getLex("PIANO_COMPING_PATTERNS");
  const WHITE = [0, 2, 4, 5, 7, 9, 11];
  const step = midi => Math.floor(midi / 12) * 7 + WHITE.indexOf(midi % 12);
  const TONES = { C: [0, 4, 7], G: [7, 11, 2], Am: [9, 0, 4], F: [5, 9, 0] };

  t.suite("piano-comping");

  t.test("Griffe: richtige Akkordtöne, Grundton im Bass, rechts höchstens eine Taste weiter", { tier: "fast" }, () => {
    const list = Array.from(chords());
    for (const chord of list) {
      const pcs = midis => [...new Set(Array.from(midis, midi => midi % 12))].sort();
      const want = [...TONES[chord.name]].sort();
      for (const field of ["right", "root", "low"]) assert.deepEqual(pcs(chord[field]), want, `${chord.name} ${field}`);
      const root = TONES[chord.name][0];
      for (const midi of [chord.bass, chord.oct[0], chord.oct[2], chord.root[0], chord.low[0]]) assert.equal(midi % 12, root, chord.name);
      assert.equal(chord.oct[1] - chord.oct[0], 7);
      assert.equal(chord.oct[2] - chord.oct[0], 12);
    }
    // Der Artikel verspricht: kein Ton rückt weiter als eine weiße Taste, auch nicht zurück zum C
    list.forEach((chord, i) => {
      const next = list[(i + 1) % list.length];
      chord.right.forEach((midi, tone) => assert.ok(Math.abs(step(next.right[tone]) - step(midi)) <= 1, `${chord.name} → ${next.name}`));
    });
  });

  t.test("Muster: Schläge liegen im Takt, Hände teilen sich keine Taste, Melodie beginnt auf Akkordtönen", { tier: "fast" }, () => {
    for (const [key, pattern] of Object.entries(patterns())) {
      const eighths = pattern.eighths || 8;
      Array.from(chords()).forEach((chord, i) => {
        const hits = Array.from(sb.getPianoCompingHits(key, i));
        for (const hit of hits) {
          assert.ok(hit.start >= 0 && hit.start + hit.dur <= eighths, `${key} ${chord.name}`);
          for (const midi of hit.midis) assert.ok(WHITE.includes(midi % 12), `${key}: ${midi}`);
        }
        const hand = name => hits.filter(hit => hit.hand === name).flatMap(hit => Array.from(hit.midis));
        assert.ok(Math.max(...hand("left")) < Math.min(...hand("right")), `${key} ${chord.name}: Hände überschneiden sich`);
        assert.equal(Math.min(...hand("left")) % 12, TONES[chord.name][0], `${key} ${chord.name}: Bass`);
        if (pattern.rightByChord) assert.ok(TONES[chord.name].includes(hits[0].midis[0] % 12));
      });
    }
  });

  t.test("Artikel in allen Sprachen: Bilder, Hörknöpfe und Links gehören zu etwas, das es gibt", { tier: "fast" }, ctx => {
    const state = ctx.resetAppState();
    for (const lang of ["de", "en", "fr", "es", "it", "nl", "pl", "tr", "uk", "ur", "ar"]) {
      state.settings.language = lang;
      state.profile.language = lang;
      const article = sb.getLocalizedKnowledgeArticles().find(item => item.id === "art-piano-comping");
      assert.ok(article, lang);
      const html = article.render();
      assert.deepEqual(checkMarkup(html, lang), []);
      const examples = html.split("comping-example").slice(1);
      assert.equal(examples.length, 11, lang);
      for (const example of examples) {
        const figure = /data-comping-figure="(\w+)"/.exec(example)?.[1];
        assert.ok(patterns()[figure], `${lang}: ${figure}`);
        const sounds = [...example.matchAll(/data-play-comping="([\w,]+)"/g)].map(match => match[1]);
        assert.ok(sounds.length > 0 && sounds.some(keys => keys.split(",")[0] === figure), lang);
        for (const key of sounds.flatMap(keys => keys.split(","))) assert.ok(patterns()[key], `${lang}: ${key}`);
        const bar = sb.buildPianoCompingBarHTML(figure, 1);
        assert.deepEqual(checkMarkup(bar, figure), []);
        assert.match(bar, /aria-label="[^"]{20,}"/);
      }
      assert.ok(html.includes('data-open-tool="piano-guide"') && html.includes('data-jump-ref="sing-and-play"'));
    }
  });

  t.test("Bild nennt Töne wie eingestellt: H auf Deutsch, B international", { tier: "fast" }, ctx => {
    const state = ctx.resetAppState();
    state.profile.notation = "german";
    assert.match(sb.buildPianoCompingBarHTML("hold", 1), />H D G</);
    state.profile.notation = "intl";
    assert.match(sb.buildPianoCompingBarHTML("hold", 1), />B D G</);
  });

  t.test("Wiedergabe: Töne kommen im Raster, die Markierung läuft mit, ein neuer Start beendet den alten genau einmal", { tier: "fast" }, () => {
    const engine = getLex("audioEngine");
    const stubs = {
      playbackId: 1, stopPlayback() { this.playbackId++; }, getAudioTime: () => 10, getScheduleLookaheadSec: () => 1,
      registerTimer: fn => fn(), playInstrumentSample: (sound, notes, dur, _, gain, { atTime }) => calls.push([sound, notes.join(" "), Math.round((atTime - 11) * 100)])
    };
    const keep = Object.fromEntries(Object.keys(stubs).map(key => [key, Object.getOwnPropertyDescriptor(engine, key)]));
    const globals = { getAudibleAudioClockSec: sb.getAudibleAudioClockSec, requestAnimationFrame: sb.requestAnimationFrame, prepareAudioNonBlocking: sb.prepareAudioNonBlocking };
    const calls = [];
    let clock = 11;
    let frame = null;
    try {
      Object.assign(engine, stubs);
      Object.assign(sb, { getAudibleAudioClockSec: () => clock, requestAnimationFrame: fn => { frame = fn; }, prepareAudioNonBlocking() {} });
      const marks = [];
      let ended = 0;
      // Dreivierteltakt bei 104: ein Achtel dauert 30 / 104 s
      sb.playPianoComping([{ key: "waltz", chord: 1 }, { key: "waltz", chord: 0, isFinal: true }], {
        onEighth: (bar, eighth) => marks.push(`${bar.key}:${bar.chord}:${eighth}`), onEnd: () => ended++
      });
      assert.deepEqual(calls, [
        ["piano", "B3 D4 G4", 58], ["piano", "B3 D4 G4", 115], ["piano", "G2", 0],
        ["piano", "C4 E4 G4", 173], ["piano", "C3", 173]
      ]);
      while (!ended) { clock += 30 / 104; frame(); }
      assert.deepEqual(marks.slice(0, 7), [0, 1, 2, 3, 4, 5].map(i => `waltz:1:${i}`).concat("hold:0:0"));
      assert.equal(ended, 1);

      clock = 11;
      let first = 0;
      let second = 0;
      sb.playPianoComping([{ key: "hold", chord: 0 }], { onEighth() {}, onEnd: () => first++ });
      const oldFrame = frame;
      sb.playPianoComping([{ key: "hold", chord: 1 }], { onEighth() {}, onEnd: () => second++ });
      oldFrame();
      assert.deepEqual([first, second], [1, 0]);
      engine.stopPlayback();
      frame();
      assert.deepEqual([first, second], [1, 1]);
    } finally {
      for (const [key, desc] of Object.entries(keep)) { if (desc) Object.defineProperty(engine, key, desc); else delete engine[key]; }
      Object.assign(sb, globals);
    }
  });
};
