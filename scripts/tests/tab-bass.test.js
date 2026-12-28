// Bass in „Tabs lesen“ und „Tab nach Gehör“: Auswahl, vier Saiten, eigene Phrasen, Klang, Fehlergedächtnis, Links und Mixe.
"use strict";

const { checkMarkup } = require("./lib/svg");

module.exports = t => {
  const { assert, sb, getLex } = t;
  const LEVELS = [1, 2, 3, 4];
  // Unabhängig vom Code: Leersaiten des Basses als MIDI, tiefste zuerst
  const OPEN = [28, 33, 38, 43];
  const NAMES = ["E", "A", "D", "G"];
  const CHROMATIC = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  const noteOf = ({ s, f }) => CHROMATIC[(OPEN[s] + f) % 12];
  const midiOf = beat => OPEN[beat.notes[0].s] + beat.notes[0].f;
  const placeOf = beat => `${beat.notes[0].s}-${beat.notes[0].f}`;
  const soundOf = beats => Array.from(beats, beat => `${midiOf(beat)}:${beat.dur}`).join(" ");
  const phrases = level => Array.from(sb.getTabPhrasesForLevel(level, "bass"));
  const allSets = phrase => Array.from(sb.listTabOptionSets(phrase)).flatMap(group => Array.from(group.sets));

  t.suite("tab-bass");

  function setup(ctx, mode, level = 2, instrument = "bass") {
    const state = ctx.resetAppState();
    ctx.dom();
    sb.stopExerciseTutorial({ keepPlayback: true, refreshExercise: false });
    ctx.useFakeTimers();
    sb.prepareAudioNonBlocking = () => {};
    state.currentView = "exercise";
    state.settings.tabInstrument = instrument;
    sb.applyModeAndLevelFromConfig({ mode, level });
    state.settings.playCorrectAnswerAudio = false;
    state.settings.autoNextAfterCorrect = false;
    state.currentExercise = null;
    sb.generateExercise();
    return { state, ex: state.currentExercise };
  }

  t.test("Startwert aus dem Musiker-Profil, danach gilt die eigene Wahl und übersteht einen Neustart", { tier: "fast" }, ctx => {
    const state = ctx.resetAppState();
    sb.applyPracticeProgressToSettings({}); // wie beim Start: merkt sich die App-Standards
    for (const [instruments, expected] of [[[], "guitar"], [["Bass"], "bass"], [["Gitarre", "Bass"], "guitar"], [["Klavier", "Bass"], "bass"], [["Gitarre"], "guitar"]]) {
      state.profile.instruments = instruments;
      assert.equal(sb.getTabInstrument(), expected, instruments.join("+"));
    }
    state.settings.tabInstrument = "bass";
    assert.equal(sb.getTabInstrument(), "bass");
    sb.rememberPracticeProgress();
    assert.equal(state.profile.practice.tabInstrument, "bass");
    state.settings.tabInstrument = "";
    sb.applyPracticeProgressToSettings();
    assert.equal(sb.getTabInstrument(), "bass");
    // Konto zurücksetzen: wieder nach dem Profil
    state.profile.instruments = [];
    sb.applyPracticeProgressToSettings({}, { resetMissing: true });
    assert.equal(sb.getTabInstrument(), "guitar");
    assert.equal(sb.sanitizePracticeProgress({ tabInstrument: "banjo" }).tabInstrument, undefined);
  });

  t.test("Lesen: 16, 11, 20 und 20 Griffstellen, jede mit genau einer richtigen Antwort", { tier: "fast" }, ctx => {
    ctx.resetAppState();
    assert.deepEqual(LEVELS.map(level => sb.getTabReadPlaces(level, "bass").length), [16, 11, 20, 20]);
    for (const level of LEVELS) {
      for (const place of Array.from(sb.getTabReadPlaces(level, "bass"))) {
        const ex = sb.buildTabReadExercise(level, [place], "bass");
        const right = level === 1 ? String(place.s) : String(CHROMATIC.indexOf(noteOf(place)));
        assert.equal(ex.targetItem.key, right, `Stufe ${level}: ${place.s}-${place.f}`);
        if (level === 1) assert.deepEqual(Array.from(ex.choices), ["3", "2", "1", "0"]);
        if (level === 2 || level === 4) assert.equal(noteOf(place).length, 1);
      }
    }
  });

  t.test("Lesen: Hinweis, Erklärung und Vorlesetext passen zu vier Saiten und verraten die Lösung nicht", { tier: "fast" }, ctx => {
    ctx.resetAppState();
    for (const level of LEVELS) {
      for (const place of Array.from(sb.getTabReadPlaces(level, "bass"))) {
        const ex = sb.buildTabReadExercise(level, sb.fillTabReadQueue([place], level, "bass"), "bass");
        const spoken = sb.describeTabReadPlace(ex);
        const hint = sb.getTabReadHint(ex);
        if (level === 1) {
          assert.equal(spoken, `Linie ${4 - place.s} von oben, Zahl ${place.f}`);
          assert.equal(sb.explainTabReadPlace(ex), "Zähle die Linien von oben: G D A E.");
        } else {
          assert.ok(spoken.startsWith(`Saite ${4 - place.s} (${NAMES[place.s]})`), spoken);
          assert.ok(!hint.includes(` ${ex.targetItem.short}.`), hint);
        }
        // Beim Bass klingt der 5. Bund immer wie die nächste leere Saite, die höchste hat keine
        if (level === 4) {
          assert.equal(hint, place.s === 3 ? "Im 12. Bund beginnt der Name der Saite von vorn." : `Der 5. Bund klingt wie die leere ${NAMES[place.s + 1]}-Saite.`);
          assert.equal((OPEN[place.s] + 5) % 12, OPEN[place.s + 1] === undefined ? 0 : OPEN[place.s + 1] % 12);
        }
      }
    }
    // Die Gitarre behält ihren Sonderfall auf der G-Saite
    const guitar = sb.buildTabReadExercise(4, [{ s: 3, f: 7 }]);
    assert.equal(sb.getTabReadHint(guitar), "Der 4. Bund klingt wie die leere H-Saite.");
  });

  t.test("Lesen: vier Linien im Bild, Basston beim Abspielen, neue Reihe nach dem Wechsel des Instruments", ctx => {
    const { state, ex } = setup(ctx, "tab-read", 2);
    assert.equal(ex.instrument, "bass");
    assert.ok(Array.from(ex.tabQueue).every(place => place.s <= 3));
    sb.renderTabReadPanel(ex);
    const panel = sb.document.getElementById("barsGrid").innerHTML;
    assert.deepEqual(checkMarkup(panel, "Reihe"), []);
    assert.deepEqual([...panel.matchAll(/class="tab-string-name"[^>]*>([^<]+)</g)].map(([, name]) => name).sort(), ["A", "A", "D", "D", "E", "E", "G", "G"]);
    const played = [];
    sb.playTab = (beats, options) => { played.push(options.instrument); return 1000; };
    sb.playTabReadNote(ex);
    assert.deepEqual(played, ["bass"]);
    state.settings.tabInstrument = "guitar";
    const old = Array.from(ex.tabQueue).slice(1);
    sb.generateExercise();
    assert.equal(state.currentExercise.instrument, "guitar");
    assert.ok(!old.includes(state.currentExercise.tabQueue[0]), "Reihe vom Bass übernommen");
  });

  t.test("36 eigene Bassphrasen, 12 je Stufe, jede besteht validateTabPhrase, keine wie eine andere", { tier: "fast" }, () => {
    const bass = Array.from(getLex("TAB_BASS_PHRASES"));
    const guitar = Array.from(getLex("TAB_PHRASES"));
    assert.deepEqual([1, 2, 3].map(level => phrases(level).length), [12, 12, 12]);
    assert.deepEqual(phrases(4), phrases(2));
    assert.equal(new Set([...bass, ...guitar].map(({ id }) => id)).size, 72);
    for (const phrase of bass) {
      assert.deepEqual(Array.from(sb.validateTabPhrase(phrase)), [], phrase.id);
      assert.equal(sb.getTabPhrase(phrase.id), phrase);
    }
    const written = ({ beats }) => Array.from(beats, beat => `${placeOf(beat)}:${beat.dur}`).join(" ");
    assert.equal(new Set([...bass, ...guitar].map(written)).size, 72);
    // Kaum tiefe E-Saite: Sie geht auf Handylautsprechern fast unter
    const low = bass.flatMap(({ beats }) => Array.from(beats)).filter(beat => beat.notes[0].s === 0).length;
    assert.ok(low <= 4, String(low));
    assert.ok(sb.validateTabPhrase(sb.parseTabPhrase("x", 1, "B0 B1 B3", "bass")).length > 0, "B-Saite gibt es beim Bass nicht");
  });

  t.test("Hören: In jeder möglichen Aufgabe klingen alle Tabs verschieden, beginnen gleich und bleiben auf vier Saiten", () => {
    let checked = 0;
    for (const level of [1, 2, 3]) {
      for (const phrase of phrases(level)) {
        for (const set of allSets(phrase)) {
          assert.equal(new Set(set.map(({ beats }) => soundOf(beats))).size, 3, phrase.id);
          assert.equal(new Set(set.map(({ beats }) => placeOf(beats[0]))).size, 1, phrase.id);
          assert.ok(set.every(({ beats }) => beats.every(beat => OPEN[beat.notes[0].s] && beat.notes[0].f >= 0)), phrase.id);
          checked++;
        }
      }
    }
    assert.ok(checked > 1000, String(checked));
    for (const phrase of phrases(2)) {
      for (const { beats, errors: [error] } of Array.from(sb.listTabMistakes(phrase))) {
        const i = error.marks[0];
        assert.ok(i > 0 && beats[i].notes[0].s <= 3, phrase.id);
        assert.notEqual(midiOf(beats[i]), midiOf(phrase.beats[i]), phrase.id);
      }
    }
  });

  t.test("Hören: Vergleichen allein verrät die Lösung nicht", () => {
    for (const level of [1, 2, 3]) {
      let hits = 0;
      const runs = 3000;
      const list = phrases(level).map(phrase => [phrase, sb.listTabOptionSets(phrase)]);
      for (let run = 0; run < runs; run++) {
        const set = Array.from(sb.pickTabOptionSet(...list[run % list.length]));
        const cells = option => option.beats.map(beat => `${placeOf(beat)}:${beat.dur}`);
        const score = set.map((option, i) => set.reduce((sum, other, k) => (
          i === k ? sum : sum + cells(option).filter((cell, at) => cell === cells(other)[at]).length), 0));
        const best = score.flatMap((value, i) => (value === Math.max(...score) ? [i] : []));
        if (best.includes(0)) hits += 1 / best.length;
      }
      assert.ok(hits / runs > 0.24 && hits / runs < 0.45, `Stufe ${level}: ${(hits / runs).toFixed(2)}`);
    }
  });

  t.test("Hören: Aufgabe, Karten, Startton, Phrase und Hörpaar gehören zum Bass", { lex: ["playTab"] }, ctx => {
    for (const level of LEVELS) {
      const { ex } = setup(ctx, "tab-ear", level);
      assert.ok(ex.phraseId.startsWith("bass-"));
      const played = [];
      sb.playTab = (beats, options) => { played.push(options.instrument); return 1000; };
      sb.playTabEarButton(ex, false);
      sb.playTabEarButton(ex, true);
      sb.handleAnswer(ex.choices.find(key => key !== ex.targetItem.key), null);
      sb.playTabEarButton(ex, false);
      sb.playTabEarButton(ex, true);
      assert.deepEqual(played, ["bass", "bass", "bass", "bass"], `Stufe ${level}`);
      const root = sb.document.getElementById(level === 4 ? "barsGrid" : "degreeButtonsGrid");
      if (level === 4) sb.renderTabEarPanel(ex);
      else sb.renderTabEarAnswer({ ex, btnGrid: root });
      assert.deepEqual(checkMarkup(root.innerHTML, `Stufe ${level}`), []);
      const spoken = [...root.innerHTML.matchAll(/Saite (\d) \(([A-Ge])\)/g)];
      assert.ok(spoken.length > 0);
      for (const [, n, name] of spoken) assert.equal(name, NAMES[4 - Number(n)]);
    }
  });

  t.test("Fehler merken sich beide Instrumente getrennt, der Fortschritt zählt gemeinsam", ctx => {
    for (const [mode, level, scopes] of [["tab-read", 1, ["tab-read:string", "tab-read:bass:string"]], ["tab-read", 3, ["tab-read", "tab-read:bass"]],
      ["tab-ear", 2, ["tab-ear", "tab-ear:bass"]], ["tab-ear", 4, ["tab-ear:error", "tab-ear:bass:error"]]]) {
      ["guitar", "bass"].forEach((instrument, i) => {
        const { state, ex } = setup(ctx, mode, level, instrument);
        assert.equal(ex.reviewScope, scopes[i]);
        sb.handleAnswer(ex.targetItem.key, null);
        assert.ok(state.profile.levelStats[`${mode}:${level}`], `${mode}:${level} mit ${instrument}`);
        assert.deepEqual(Object.keys(state.profile.levelStats).filter(key => key.includes("bass")), []);
      });
    }
  });

  t.test("Links, gemerkte Übungen und Mixe geben das Instrument mit, ohne Angabe bleibt es die Gitarre", ctx => {
    const { state } = setup(ctx, "tab-ear", 3);
    const link = sb.encodeHomeworkHash(sb.buildHomeworkPayloadFromCurrentExercise());
    assert.ok(link.includes("ti=bass"), link);
    const homework = sb.parseHomeworkHash(link);
    assert.deepEqual([homework.mode, homework.level, homework.tabInstrument], ["tab-ear", 3, "bass"]);
    assert.ok(Array.from(sb.formatHomeworkSummaryChips(homework)).includes("Bass"));
    const { entry } = sb.saveExerciseToProfile(homework);
    assert.equal(entry.tabInstrument, "bass");
    assert.equal(sb.saveExerciseToProfile({ mode: "tab-ear", level: 3 }).alreadyExists, false, "gleiche Stufe für Gitarre ist eine eigene Übung");
    assert.equal(sb.sanitizeMixStep({ ...entry, limitType: "tasks", limitValue: 5 }).tabInstrument, "bass");
    // Nur wo es das Instrument gibt, und nur gültige Werte
    assert.equal(sb.sanitizeExerciseConfig({ mode: "tab-chords", level: 1, tabInstrument: "bass" }).tabInstrument, undefined);
    assert.equal(sb.parseHomeworkHash("#hw=m=tab-read&l=1&ti=banjo")?.tabInstrument, undefined);

    sb.applyFullExerciseConfigToState({ mode: "tab-ear", level: 3 });
    assert.equal(sb.getTabInstrument(), "guitar");
    sb.applyFullExerciseConfigToState(entry);
    assert.equal(sb.getTabInstrument(), "bass");
    // Eine Übung ohne Instrument ändert die Wahl nicht
    sb.applyFullExerciseConfigToState({ mode: "tab-chords", level: 1 });
    assert.equal(state.settings.tabInstrument, "bass");
    // Mixe stellen die eigene Wahl danach wieder her
    assert.equal(sb.snapshotPracticeMixSettings().tabInstrument, "bass");
  });

  t.test("Tabulatur-Seite: Auswahl und Kopfhörer-Hinweis nur bei „Lesen“, „Hören“, „Setzen“ und „Diktat“", { tier: "fast" }, ctx => {
    const state = ctx.resetAppState();
    for (const instrument of ["guitar", "bass"]) {
      state.settings.tabInstrument = instrument;
      for (const [page, hasChoice] of [["tab-read", true], ["tab-ear", true], ["tab-place", true], ["tab-dictation", true], ["tab-symbols", false], ["tab-chords", false]]) {
        state.settings.mode = page;
        const html = sb.renderTablaturePageHtml();
        assert.equal(html.includes("data-tab-instrument-choice"), hasChoice, page);
        assert.equal(html.includes(`data-tab-instrument-choice="${instrument}" aria-pressed="true"`), hasChoice);
        assert.equal(html.includes("Kopfhörern"), hasChoice && instrument === "bass", `${page}, ${instrument}`);
      }
    }
  });

  t.test("Tabulatur-Seite: „Zeichen“ und „Akkorde“ zeigen nur Gitarre und sagen das, sobald Bass gewählt ist", { tier: "fast" }, ctx => {
    const state = ctx.resetAppState();
    for (const [page, rest] of [["tab-symbols", "Die meisten Zeichen gelten auch für den Bass."], ["tab-chords", "Auf dem Bass spielt man meist einzelne Töne."]]) {
      state.settings.mode = page;
      state.settings.tabInstrument = "bass";
      assert.ok(sb.renderTablaturePageHtml().includes(`<p class="tab-instrument-tip">Hier siehst und hörst du eine Gitarre. ${rest}</p>`), page);
      state.settings.tabInstrument = "guitar";
      assert.ok(!sb.renderTablaturePageHtml().includes("tab-instrument-"), page);
    }
    // Im Lernpfad gilt die Auswahl für alle Schritte, dort nennt der Hinweis die beiden Übungen
    state.settings.tabInstrument = "bass";
    assert.ok(sb.renderTabInstrumentSwitchHtml().includes("„Spielzeichen“ und „Akkorde im Tab“ zeigen eine Gitarre."));
  });

  t.test("Einführung: Bild, Text und Klang folgen dem Instrument", { tier: "fast" }, ctx => {
    const state = ctx.resetAppState();
    const played = [];
    sb.playTab = (beats, options = {}) => { played.push(options.instrument); return 1000; };
    for (const [instrument, lines] of [["guitar", "Sechs Linien, sechs Saiten"], ["bass", "Vier Linien, vier Saiten"]]) {
      state.settings.tabInstrument = instrument;
      const { lens } = getLex("TAB_READ_TUTORIAL");
      assert.equal(lens.ideaTitle(), lines);
      assert.equal(/Gitarre/.test(lens.ideaText()), instrument === "guitar");
      assert.ok(lens.tricks()[2].endsWith(instrument === "bass" ? "1 bis 4." : "1 bis 6."));
      const ear = getLex("TAB_EAR_TUTORIAL");
      assert.equal(/Kopfhörer/.test(ear.lens.ideaMascotNote()), instrument === "bass");
      for (const option of [...lens.contrastOptions(), ...ear.lens.contrastOptions()]) option.play();
      assert.ok(played.splice(0).every(value => value === instrument));
      for (const level of LEVELS) {
        assert.equal(ear.buildCuratedExample({ level }).instrument, instrument);
        assert.equal(getLex("TAB_READ_TUTORIAL").buildCuratedExample({ level }).instrument, instrument);
      }
    }
  });

  t.test("Anleitungen haben die Bass-Zeilen in allen zwölf Sprachen", { tier: "fast" }, () => {
    // Fehlende Zeilen innerhalb eines Sprachtextes meldet knowledge-batch.py nicht
    const fs = require("fs");
    const path = require("path");
    const languages = ["de", "en", "fr", "es", "it", "nl", "da", "no", "pl", "tr", "uk", "ur", "ar", "sv", "el", "fi", "pt", "ja", "cs", "ko", "hu"];
    for (const [file, bass, guitar] of [["11-tablature.js", 2, 2], ["12-tablature-ear.js", 1, 0]]) {
      const source = fs.readFileSync(path.join(__dirname, "../../knowledge/guides", file), "utf8");
      const blocks = source.split(/^ {4}([a-z]{2}): `$/m);
      const texts = {};
      for (let i = 1; i < blocks.length; i += 2) texts[blocks[i]] = blocks[i + 1];
      for (const lang of languages) {
        const count = name => (texts[lang] || "").split(`data-tab-instrument="${name}"`).length - 1;
        assert.equal(count("bass"), bass, `${file}, ${lang}: bass`);
        assert.equal(count("guitar"), guitar, `${file}, ${lang}: guitar`);
      }
    }
  });
};
