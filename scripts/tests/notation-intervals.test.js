/** Notenbild, Auswertung und Tonartwechsel beim Intervalllesen. */
"use strict";

const { installAudioSpy } = require("./lib/audio-spy");

module.exports = t => {
  const { assert, sb, getLex } = t;
  t.suite("notation");

  t.test("Intervalllesen: korrekte Schreibweisen in allen Tonarten und Schlüsseln", { tier: "standard" }, ctx => {
    ctx.resetAppState();
    const distances = { m2: 1, M2: 2, A2: 3, d3: 2, m3: 3, M3: 4, P4: 5, TT: 6, A4: 6, d5: 6,
      P5: 7, m6: 8, M6: 9, m7: 10, M7: 11, P8: 12, m9: 13, M9: 14, m10: 15, M10: 16 };
    for (const sig of Object.keys(getLex("NOTATION_KEY_SIGNATURES"))) {
      for (let level = 1; level <= 8; level++) {
        for (const clef of level >= 6 ? ["treble", "bass", "alto"] : [level === 5 ? "bass" : "treble"]) {
          const candidates = sb.getNotationIntervalCandidates(clef, sig, level);
          assert.deepEqual([...candidates.keys()], [...sb.getNotationIntervalPool(level)], [clef, sig, level].join("/"));
          for (const [key, pairs] of candidates) {
            for (const [a, b] of pairs) {
              const number = b.staffStep - a.staffStep + 1;
              if (key === "TT") assert.ok(number === 4 || number === 5);
              else assert.equal(number, Number(key.slice(1)));
              if (level > 2) assert.equal(b.midi - a.midi, distances[key], key);
              for (const n of [a, b]) {
                assert.equal(n.clefId, clef);
                assert.equal(n.keySignatureId, sig);
                if (level <= 3) assert.equal(n.shownAccidental, 0);
                const acc = n.shownAccidental === "nat" ? 0 : n.shownAccidental || sb.getKeySignatureAccidentalForLetter(sig, n.letter);
                assert.equal(acc, n.accidental);
              }
            }
          }
        }
      }
    }
  });

  t.test("Intervalllesen: D–F in G-Dur, Auflösungszeichen und Tonarthinweis", { tier: "standard" }, ctx => {
    const st = ctx.resetAppState();
    const dom = ctx.dom();
    st.profile.notation = "de";
    const pairs = sb.getNotationIntervalCandidates("treble", "G", 4);
    const fromD = key => pairs.get(key).find(([a]) => a.staffStep === -1 && !a.shownAccidental);
    const major = fromD("M3"), minor = fromD("m3");
    assert.equal(major[1].shortName, "Fis");
    assert.equal(major[1].shownAccidental, 0);
    assert.equal(minor[1].shortName, "F");
    assert.equal(minor[1].shownAccidental, "nat");
    let highlight;
    sb.renderNotationStaffPanel = (ex, shift, grid, letter) => { highlight = letter; };
    sb.showNotationIntervalMistake({ targetItem: { tones: major } }, "m3");
    assert.equal(highlight, "F");
    assert.ok(dom.el("stageFunctionText").textContent.includes("Fis"));
    sb.showNotationIntervalMistake({ targetItem: { tones: minor } }, "M3");
    assert.ok(dom.el("stageFunctionText").textContent.includes("♮"));
  });

  t.test("Intervalllesen: falscher Versuch, Rückmeldung und Wechsel nach acht Paaren", { tier: "standard" }, async ctx => {
    const st = ctx.resetAppState();
    const timers = ctx.useFakeTimers();
    ctx.dom();
    sb.prepareAudioNonBlocking = () => {};
    st.currentView = "exercise";
    st.setNotationLevel("notation-interval-mixed", 7, "hard");
    sb.generateNotationExercise();
    const ex = st.currentExercise;
    const initial = ex.keySignatureId;
    for (let i = 0; i < 8; i++) {
      const item = ex.targetItem;
      assert.equal(item.keySignatureId, initial);
      assert.equal(ex.keySignaturePhraseProgress, i);
      assert.equal(ex.notationQueue.length, item.melodic ? 2 : 1);
      const wrong = ex.choices.find(k => k !== item.key);
      await sb.handleAnswer(wrong, null);
      assert.equal(ex.targetItem, item);
      assert.equal(ex.reviewMissed, true);
      await sb.handleAnswer(item.key, null);
      await sb.handleAnswer(item.key, null);
      assert.equal(ex.notationSolvedCount, i + 1);
      timers.advance(800);
      assert.notEqual(ex.targetItem, item);
      assert.equal(ex.reviewMissed, false);
    }
    assert.notEqual(ex.keySignatureId, initial);
    assert.equal(ex.keySignaturePhraseProgress, 0);
    assert.equal(sb.getPracticeNodeStats("notation-interval-mixed:7:hard").solved, 8);
    assert.equal(sb.getPracticeNodeStats("notation-interval-mixed:7:hard").recentFirstTry, 0);
  });

  t.test("Intervalllesen: Tonreihenfolge, Aufnahme in Prüfung und Hausaufgaben", { tier: "standard" }, ctx => {
    const st = ctx.resetAppState();
    ctx.dom();
    const spy = installAudioSpy(getLex("audioEngine"));
    const directions = new Set();
    for (const mode of getLex("NOTATION_INTERVAL_MODES")) {
      st.setNotationLevel(mode, 8, "Gb");
      st.currentView = "exercise";
      sb.generateNotationExercise();
      const ex = st.currentExercise;
      const hw = sb.parseHomeworkHash(sb.encodeHomeworkHash(sb.buildHomeworkPayloadFromCurrentExercise()));
      assert.equal(hw.mode, mode);
      assert.equal(hw.level, 8);
      assert.equal(hw.notationKeyMode, "Gb");
      assert.equal(sb.getPracticeNodeKeyFromSettings(st.settings), mode + ":8:hard");
      for (let i = 0; i < 32; i++) {
        sb.populateNotationInterval(ex);
        const item = ex.targetItem;
        if (mode.endsWith("melodic")) assert.ok(item.melodic);
        if (mode.endsWith("harmonic")) assert.ok(!item.melodic);
        if (mode.endsWith("mixed")) directions.add(item.melodic ? Math.sign(item.tones[1].midi - item.tones[0].midi) : 0);
        const snapshot = sb.sanitizeExamAudioSnapshot(sb.getNotationPairSnapshot(ex));
        const svg = sb.buildNotationMiniStaffSVG(snapshot);
        assert.equal((svg.match(/<ellipse/g) || []).length, 2);
        assert.equal((svg.match(/notation-note-group/g) || []).length, item.melodic ? 2 : 1);
        spy.reset();
        sb.playNotationInterval(snapshot.targetNotes, snapshot.melodic);
        const steps = spy.calls.filter(c => c.name === "playStep");
        assert.equal(steps.length, item.melodic ? 2 : 1);
        assert.deepEqual(steps.flatMap(c => [...c.args[0]]), [...item.playNotes]);
        if (item.melodic) assert.equal(steps[1].args[4].atTime - steps[0].args[4].atTime, 0.5);
      }
    }
    assert.equal(directions.size, 3);
  });
};
