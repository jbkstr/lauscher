// Artikel „Klavier: vom Akkordblatt zum Song“: Griffe, Muster, Bilder und Wiedergabe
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

  t.test("Griffe: Akkordtöne, liegendes G, kein doppeltes H, höchstens eine Taste Bewegung", { tier: "fast" }, () => {
    const list = Array.from(chords());
    for (const chord of list) {
      const pcs = midis => [...new Set([].concat(midis).map(midi => midi % 12))].sort();
      const want = [...TONES[chord.name]].sort();
      for (const field of ["close", "big"]) assert.ok(want.every(pc => pcs(Array.from(chord[field])).includes(pc)), `${chord.name} ${field}`);
      assert.equal(chord.root % 12, TONES[chord.name][0]);
      assert.ok(TONES[chord.name].includes(chord.line % 12), `${chord.name}: Basslinie`);
      assert.equal(chord.octave[1] - chord.octave[0], 12);
      // Der Artikel verspricht: das G liegt überall, und der Bass wird rechts nicht verdoppelt, wenn er die Terz spielt
      const open = [chord.thumb, ...chord.upper];
      assert.ok(open.includes(67), `${chord.name}: G`);
      if (chord.line % 12 !== TONES[chord.name][0]) assert.ok(!open.some(midi => midi % 12 === chord.line % 12), chord.name);
    }
    assert.deepEqual(list.map(chord => chord.line % 12), [0, 11, 9, 5]);
    assert.deepEqual(list.map(chord => chord.upper[1] % 12), [0, 2, 0, 0]);
    list.forEach((chord, i) => {
      const next = list[(i + 1) % list.length];
      [chord.thumb, ...chord.upper].forEach((midi, tone) => {
        assert.ok(Math.abs(step([next.thumb, ...next.upper][tone]) - step(midi)) <= 1, `${chord.name} → ${next.name}`);
      });
    });
  });

  t.test("Muster: Schläge liegen im Takt, Hände teilen sich keine Taste, Vorzieher zeigen den nächsten Akkord", { tier: "fast" }, () => {
    for (const [key, pattern] of Object.entries(patterns())) {
      const steps = pattern.steps || 16;
      const bars = Array.from(chords()).map((_, i) => Array.from(sb.getPianoCompingHits(key, i)));
      bars.forEach((hits, i) => {
        const at = `${key} Takt ${i + 1}`;
        const taken = new Set();
        for (const hit of hits) {
          assert.ok(hit.start >= 0 && hit.start + hit.dur <= steps, at);
          assert.ok(getLex("PIANO_COMPING_GAIN")[hit.role || hit.hand] > 0, `${at}: Rolle ${hit.role}`);
          for (const midi of hit.midis) {
            assert.ok(WHITE.includes(midi % 12), `${at}: ${midi}`);
            for (let s = hit.start; s < hit.start + hit.dur; s++) {
              assert.ok(!taken.has(`${midi}:${s}`), `${at}: Taste ${midi} doppelt auf ${s}`);
              taken.add(`${midi}:${s}`);
            }
          }
        }
        const hand = name => hits.filter(hit => hit.hand === name).flatMap(hit => Array.from(hit.midis));
        assert.ok(Math.max(...hand("left")) < Math.min(...hand("right")), `${at}: Hände überschneiden sich`);
        const push = hits.find(hit => hit.role === "push");
        const tie = bars[(i + 1) % 4].find(hit => hit.role === "tie");
        assert.equal(Boolean(push), Boolean(tie), at);
        if (push) assert.deepEqual(Array.from(push.midis), Array.from(tie.midis), at);
        for (const hit of hits.filter(item => item.role === "fill")) assert.ok([0, 2, 4, 7, 9].includes(hit.midis[0] % 12), at);
      });
    }
    // Spruch zum Klopfen: „beide, Daumen, oben, beide, beide, Daumen, oben, Daumen“
    const groove = Array.from(sb.getPianoCompingHits("groove", 0));
    const spoken = [0, 2, 4, 6, 8, 10, 12, 14].map(start => {
      const now = groove.filter(hit => hit.start === start);
      return now.some(hit => hit.hand === "left") ? "beide" : (now[0].role === "thumb" ? "Daumen" : "oben");
    });
    assert.deepEqual(spoken, ["beide", "Daumen", "oben", "beide", "beide", "Daumen", "oben", "Daumen"]);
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
    assert.match(sb.buildPianoCompingBarHTML("bass", 1), /Akkord G\/H\..*Linke Hand: H auf 1, H auf 2\+, H auf 3\./);
    state.profile.notation = "intl";
    assert.match(sb.buildPianoCompingBarHTML("bass", 1), /Akkord G\/B\..*Linke Hand: B auf 1/);
  });

  t.test("Plan: vorgezogene Akkorde klingen über die 1, werden dort nicht neu angeschlagen, ein einzelner Takt beginnt mit Akkord", { tier: "fast" }, () => {
    const at = (plan, sec) => Array.from(plan.sounds).filter(sound => Math.abs(sound.atSec - sec) < 0.001).map(sound => Array.from(sound.midis).join(" "));
    const bar = 3; // 80 BPM: ein Takt dauert 3 s
    const plan = sb.planPianoCompingBars([{ key: "push", chord: 0 }, { key: "push", chord: 1 }, { key: "push", chord: 0, isFinal: true }]);
    assert.deepEqual(at(plan, 0), ["64 67 72", "48"]);
    assert.deepEqual(at(plan, bar * 14 / 16), ["62 67 74"]);
    assert.deepEqual(at(plan, bar), ["47"], "auf der 1 nur der Bass");
    assert.deepEqual(at(plan, bar * 2), ["48"], "Schluss: Akkord liegt schon");
    assert.ok(plan.sounds.filter(sound => Math.abs(sound.atSec - bar * 14 / 16) < 0.001).every(sound => sound.durSec > bar * 2 / 16));
    assert.equal(plan.endSec, bar * 3);
    assert.deepEqual(at(sb.planPianoCompingBars([{ key: "push", chord: 1 }]), 0), ["62 67 74", "47"]);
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
      // Sechsachteltakt bei 84: ein Sechzehntel dauert 15 / 84 s
      sb.playPianoComping([{ key: "six", chord: 1 }, { key: "six", chord: 0, isFinal: true }], {
        onStep: (bar, step) => marks.push(`${bar.key}:${bar.chord}:${step}`), onEnd: () => ended++
      });
      assert.equal(calls.length, 9);
      assert.deepEqual(calls.slice(0, 3), [["piano", "D4", 36], ["piano", "G4", 71], ["piano", "D5", 107]]);
      assert.deepEqual(calls.slice(-2), [["piano", "C3", 214], ["piano", "E4 G4 C5", 214]]);
      while (!ended) { clock += 15 / 84; frame(); }
      assert.deepEqual(marks.slice(0, 13), Array.from({ length: 12 }, (_, i) => `six:1:${i}`).concat("six:0:0"));
      assert.equal(ended, 1);

      clock = 11;
      let first = 0;
      let second = 0;
      sb.playPianoComping([{ key: "sheet", chord: 0 }], { onStep() {}, onEnd: () => first++ });
      const oldFrame = frame;
      sb.playPianoComping([{ key: "sheet", chord: 1 }], { onStep() {}, onEnd: () => second++ });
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
