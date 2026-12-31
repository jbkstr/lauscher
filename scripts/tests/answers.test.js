// Antwort-Auswertung über alle Mechaniken (Paket 1): Auswahl-Kacheln (handleAnswer), Melodie (Takt & Diktat mit
// Notenwert-Slots), Rhythmus-Diktat, Solfège-Klaviatur, Notenlesen (Einzelton & Akkord), Notationssymbole und
// Stereobild (Zonen, Regler, Zuordnung). Für jede Mechanik gelten dieselben Regeln:
//   • richtig auf Anhieb → gelöst, Serie +1, Stufen-Statistik „ohne Fehler“
//   • erst falsch, dann richtig → gelöst, Serie 0, hadWrongAttempt
//   • nach dem Lösen ändern weitere Tipps nichts (kein Doppelzählen)
// Teilwertung in Prüfungen (Melodiediktat, Rhythmus-Diktat) steht am Ende.
"use strict";

module.exports = (t) => {
  const { assert, sb, getLex } = t;

  function setup(ctx) {
    const state = ctx.resetAppState();
    ctx.useFakeTimers();
    ctx.dom();
    sb.ensureAudioReady = () => Promise.resolve();
    sb.prepareAudioNonBlocking = () => {};
    state.currentView = "exercise";
    state.settings.autoNextAfterCorrect = false;
    state.settings.loop = false;
    return state;
  }

  function setModeLevel(state, mode, level) {
    state.settings.mode = mode;
    const key = getLex("getExerciseModeLevelSettingKey")(mode);
    if (key) state.settings[key] = level;
  }

  // Notenlesen (Einzelton & Akkord) arbeitet mit einer Warteschlange: nach einem Treffer steht sofort die nächste
  // Note da. „Gelöst“ heißt dort: notationSolvedCount ist gestiegen.
  const isDone = (state, ex, solvedBefore = 0) => Boolean(ex.isSolved || ex.solved || state.melodyCompleted
    || state.rhythmDictationCompleted || state.solfegeAnswered || (ex.notationSolvedCount || 0) > solvedBefore);

  // Je Mechanik: richtig lösen bzw. einmal falsch antworten
  function mechanicFor(ex) {
    const type = ex.type;
    if (type === "melody") {
      const keyDef = (slot) => ({ syllable: slot.syllable, midi: slot.midi });
      return {
        name: `melody/${ex.melodyStyle}`,
        async correct() {
          for (let guard = 0; guard < 16 && !sb.state?.melodyCompleted; guard++) {
            const slot = ex.melodySlots[ex.melodyStep || 0];
            if (!slot) break;
            if (ex.melodyStyle === "dictation") {
              // Reihenfolge abwechselnd: Notenwert zuerst, dann Tonhöhe – und umgekehrt
              if ((ex.melodyStep || 0) % 2 === 0) {
                await sb.handleMelodyRhythmClick(slot.rhythmKey, null);
                await sb.handleMelodyKeyClick(keyDef(slot), t.createStubElement());
              } else {
                await sb.handleMelodyKeyClick(keyDef(slot), t.createStubElement());
                await sb.handleMelodyRhythmClick(slot.rhythmKey, null);
              }
            } else {
              await sb.handleMelodyKeyClick(keyDef(slot), t.createStubElement());
            }
          }
        },
        async wrong() {
          const slot = ex.melodySlots[ex.melodyStep || 0];
          await sb.handleMelodyKeyClick({ syllable: slot.syllable === "Re" ? "Mi" : "Re", midi: slot.midi + 2 }, t.createStubElement());
        },
      };
    }
    if (type === "rhythm-dictation") {
      return {
        name: type,
        async correct() {
          for (let guard = 0; guard < 8 && !getLex("state").rhythmDictationCompleted; guard++) {
            const slot = ex.rhythmSlots[ex.rhythmStep];
            await sb.handleRhythmDictationChoice(slot.cellKey, null);
          }
        },
        async wrong() {
          const slot = ex.rhythmSlots[ex.rhythmStep];
          await sb.handleRhythmDictationChoice(ex.choices.find(k => k !== slot.cellKey), null);
        },
      };
    }
    if (type === "solfege") {
      return {
        name: type,
        async correct() { await sb.handleSolfegeKeyClick({ midi: ex.targetItem.midi, syllable: ex.targetItem.syllable }, null); },
        async wrong() {
          const midi = ex.targetItem.midi + (ex.targetItem.syllable === "Ti" ? -1 : 1);
          await sb.handleSolfegeKeyClick({ midi, syllable: "?" }, null);
        },
      };
    }
    if (ex.isNotationSymbols) {
      return {
        name: type,
        async correct() { sb.handleNotationSymbolChoice(ex.targetItem.key, null); },
        async wrong() { sb.handleNotationSymbolChoice(ex.choices.find(k => k !== ex.targetItem.key), null); },
      };
    }
    if (ex.isMelodyEntry) {
      return {
        name: type,
        correct() {
          ex.entrySlots.forEach(({ index }, i) => {
            const note = ex.targetItem.tones[index];
            sb.selectNotationEntrySlot(ex, i);
            sb.changeNotationEntry(ex, note.staffStep, note.shownAccidental);
          });
          sb.finishNotationBuild(ex, false);
        },
        wrong() {
          sb.changeNotationEntry(ex, -4, 0);
          sb.finishNotationBuild(ex, false);
        }
      };
    }
    if (ex.isChordBuilding) {
      return {
        name: type,
        correct() {
          ex.targetItem.tones.slice(1).reverse().forEach((note, i) => {
            sb.selectNotationEntrySlot(ex, i);
            sb.changeNotationEntry(ex, note.staffStep, note.shownAccidental);
          });
          sb.finishNotationBuild(ex, false);
        },
        wrong() {
          const bass = ex.targetItem.tones[0];
          sb.changeNotationEntry(ex, bass.staffStep, bass.shownAccidental);
          sb.finishNotationBuild(ex, false);
        }
      };
    }
    if (ex.isScaleBuilding) {
      return {
        name: type,
        correct() {
          ex.entrySlots.forEach((slot, i) => {
            sb.selectNotationEntrySlot(ex, i);
            sb.setScaleEntrySign(ex, ex.targetItem.tones[slot.index].accidental);
          });
          sb.finishNotationBuild(ex, false);
        },
        wrong() {
          sb.finishNotationBuild(ex, false);
        }
      };
    }
    if (ex.isNotationEntry) {
      const submit = note => {
        sb.changeNotationEntry(ex, note.staffStep, note.shownAccidental);
        sb.finishNotationBuild(ex, false);
      };
      return { name: type, correct: () => submit(ex.targetItem.tones[1]), wrong: () => submit(ex.targetItem.tones[0]) };
    }
    if (ex.isRhythmEntry) {
      return {
        name: type,
        async correct() {
          ex.draftBars = sb.cloneRhythmBars(ex.targetBars);
          sb.finishRhythmEntry(ex, false);
        },
        async wrong() {
          ex.draftBars = ex.targetBars.map(() => {
            const rest = [];
            let rem = ex.barTicks;
            while (rem >= 12) { rest.push({ kind: "rest", base: "quarter", dotted: false, tuplet: null, ticks: 12, tiedToNext: false }); rem -= 12; }
            while (rem >= 6) { rest.push({ kind: "rest", base: "eighth", dotted: false, tuplet: null, ticks: 6, tiedToNext: false }); rem -= 6; }
            return rest;
          });
          sb.finishRhythmEntry(ex, false);
        },
      };
    }
    if (ex.isMelodyDictation) {
      return {
        name: type,
        async correct() {
          if (ex.selfKeySignature) ex.draftKeySignatureId = ex.keySignatureId;
          ex.draftBars = sb.cloneMelodyDictBars(ex.targetBars);
          sb.finishMelodyDictation(ex, false);
        },
        async wrong() {
          if (ex.selfKeySignature) ex.draftKeySignatureId = ex.keySignatureId === "none" ? "G" : "none";
          ex.draftBars = ex.targetBars.map(() => {
            const rest = [];
            let rem = ex.barTicks;
            while (rem >= 12) { rest.push({ kind: "rest", base: "quarter", dotted: false, ticks: 12, tiedToNext: false, staffStep: null, sign: 0, accidental: null }); rem -= 12; }
            while (rem >= 6) { rest.push({ kind: "rest", base: "eighth", dotted: false, ticks: 6, tiedToNext: false, staffStep: null, sign: 0, accidental: null }); rem -= 6; }
            return rest;
          });
          sb.finishMelodyDictation(ex, false);
        },
      };
    }
    if (ex.isTwoVoiceDictation) {
      return {
        name: type,
        async correct() {
          for (const id of ex.requiredVoices) {
            const { clefId, bars } = ex.score.voices[id];
            ex.editor.drafts[id] = bars.map(bar => {
              const resolved = sb.resolveMelodyDictationBar(ex.keySignatureId, bar, { clefId, draftMode: false });
              return resolved.map(ev => ({
                ...sb.cloneVoiceDictationBar([ev])[0],
                sign: ev.kind === "note" ? (ev.note?.shownAccidental || 0) : 0
              }));
            });
          }
          sb.finishTwoVoiceDictation(ex, false);
        },
        async wrong() {
          for (const id of ex.requiredVoices) {
            const { clefId, bars } = ex.score.voices[id];
            ex.editor.drafts[id] = bars.map(bar => {
              const resolved = sb.resolveMelodyDictationBar(ex.keySignatureId, bar, { clefId, draftMode: false });
              const wrongBar = resolved.map(ev => ({
                ...sb.cloneVoiceDictationBar([ev])[0],
                sign: ev.kind === "note" ? (ev.note?.shownAccidental || 0) : 0
              }));
              const firstNote = wrongBar.find(ev => ev.kind === "note");
              if (firstNote) firstNote.staffStep = firstNote.staffStep >= 8 ? firstNote.staffStep - 2 : firstNote.staffStep + 2;
              return wrongBar;
            });
          }
          sb.finishTwoVoiceDictation(ex, false);
        },
      };
    }
    if (sb.isAuralMode(type)) {
      return {
        name: type,
        async correct() {
          if (ex.expected) ex.tapResult = "hit";
          ex.draft = ex.answer.slice();
          sb.finishAural(ex);
        },
        async wrong() {
          if (ex.expected) ex.tapResult = "missing";
          else ex.draft = ex.options.map((pool, i) => pool.find(k => k !== ex.answer[i]));
          sb.finishAural(ex);
        }
      };
    }
    if (type === "tab-dictation") {
      const write = change => {
        ex.beats.forEach((beat, i) => {
          const { s, f } = beat.notes[0];
          if (sb.isTabDictationOpen(ex, i)) sb.handleAnswer(change && i === ex.beats.length - 1 ? `0-${ex.from + (s === 0 && f === ex.from ? 1 : 0)}` : `${s}-${f}`, null);
        });
        sb.handleAnswer("check", null);
      };
      return { name: type, async correct() { write(false); }, async wrong() { write(true); } };
    }
    if (type === "tab-place") {
      const tap = ({ s, f }) => { if (!ex.isSolved) sb.handleAnswer(`${s}-${f}`, null); };
      return {
        name: type,
        async correct() {
          if (!ex.isChord) { ex.spots.forEach(tap); return; }
          sb.clearTabPlaceStrings(ex);
          ex.grip.forEach((f, s) => { if (f >= 0) tap({ s, f }); });
          sb.handleAnswer("check", null);
        },
        async wrong() {
          if (!ex.isChord) {
            const isSpot = f => ex.spots.some(spot => spot.s === 0 && spot.f === f);
            tap({ s: 0, f: isSpot(ex.from) ? ex.from + 1 : ex.from });
            return;
          }
          // Ein einzelner Ton ist nie ein Akkord
          tap({ s: 0, f: ex.from });
          sb.handleAnswer("check", null);
        }
      };
    }
    if (type === "jazz-progressions") {
      return {
        name: type,
        async correct() {
          for (let i = 0; i < ex.fields; i++) sb.enterJazzProgressionChord(ex, ex.degrees[ex.activePos]);
          sb.finishJazzProgression(ex);
        },
        async wrong() {
          for (let i = 0; i < ex.fields; i++) sb.enterJazzProgressionChord(ex, ex.pool.find(d => d !== ex.degrees[ex.activePos]));
          sb.finishJazzProgression(ex);
        }
      };
    }
    if (type === "melody-chords") {
      const fill = pick => {
        ex.draft = ex.degrees.map((d, i) => (ex.given[i] ? d : pick(d, i)));
        sb.finishMelodyChords(ex);
      };
      return {
        name: type,
        async correct() { fill(d => d); },
        async wrong() { fill((d, i) => ex.pool.find(key => !ex.fits[i].includes(key)) || d); }
      };
    }
    if (type === "jazz-phrases") {
      return {
        name: type,
        async correct() {
          if (ex.level === 1) {
            sb.handleAnswer(ex.correctOptionKey, null);
            return;
          }
          if (ex.level === 2) {
            for (let i = 0; i < ex.gapList.length; i++) {
              sb.selectJazzPhraseGap(ex, i);
              const slot = ex.gapList[i];
              const resolved = sb.resolveMelodyDictationBar(ex.keySignatureId, ex.targetBars[slot.bar], { clefId: "treble", draftMode: false });
              const goal = resolved[slot.index];
              sb.setJazzPhraseGapPitch(ex, goal.note.staffStep, { sign: goal.note.shownAccidental || 0 });
            }
          } else {
            ex.draftBars = ex.targetBars.map(bar => {
              const resolved = sb.resolveMelodyDictationBar(ex.keySignatureId, bar, { clefId: "treble", draftMode: false });
              return resolved.map(ev => ({
                ...sb.cloneJazzPhraseDraftBar([ev])[0],
                sign: ev.kind === "note" ? (ev.note?.shownAccidental || 0) : 0
              }));
            });
          }
          sb.finishJazzPhrase(ex, false);
        },
        async wrong() {
          if (ex.level === 1) {
            sb.handleAnswer(ex.options.find(o => !o.isCorrect).key, null);
            return;
          }
          if (ex.level === 2) {
            for (let i = 0; i < ex.gapList.length; i++) {
              sb.selectJazzPhraseGap(ex, i);
              const slot = ex.gapList[i];
              const resolved = sb.resolveMelodyDictationBar(ex.keySignatureId, ex.targetBars[slot.bar], { clefId: "treble", draftMode: false });
              const goal = resolved[slot.index];
              const badStep = goal.note.staffStep >= 8 ? goal.note.staffStep - 2 : goal.note.staffStep + 2;
              sb.setJazzPhraseGapPitch(ex, badStep, { sign: 0 });
            }
          } else {
            ex.draftBars = ex.targetBars.map(bar => {
              const resolved = sb.resolveMelodyDictationBar(ex.keySignatureId, bar, { clefId: "treble", draftMode: false });
              const wrongBar = resolved.map(ev => ({
                ...sb.cloneJazzPhraseDraftBar([ev])[0],
                sign: ev.kind === "note" ? (ev.note?.shownAccidental || 0) : 0
              }));
              const firstNote = wrongBar.find(ev => ev.kind === "note");
              if (firstNote) firstNote.staffStep = firstNote.staffStep >= 8 ? firstNote.staffStep - 2 : firstNote.staffStep + 2;
              return wrongBar;
            });
          }
          sb.finishJazzPhrase(ex, false);
        }
      };
    }
    if (ex.isCadenceDictation) {
      return {
        name: type,
        async correct() {
          for (let i = 0; i < ex.length; i++) ex.draftSymbols[i] = ex.degrees[i];
          for (const id of ex.requiredVoices) {
            const { clefId, bars } = ex.score.voices[id];
            ex.editor.drafts[id] = bars.map(bar => {
              const resolved = sb.resolveMelodyDictationBar(ex.keySignatureId, bar, { clefId, draftMode: false });
              return resolved.map(ev => ({
                ...sb.cloneVoiceDictationBar([ev])[0],
                sign: ev.kind === "note" ? (ev.note?.shownAccidental || 0) : 0
              }));
            });
          }
          sb.finishCadenceDictation(ex, false);
        },
        async wrong() {
          const pool = sb.getCadenceDictationPool(ex.level, ex.tonality);
          for (let i = 0; i < ex.length; i++) {
            ex.draftSymbols[i] = i === 0 ? (pool.find(k => k !== ex.degrees[0]) || ex.degrees[0]) : ex.degrees[i];
          }
          for (const id of ex.requiredVoices) {
            const { clefId, bars } = ex.score.voices[id];
            ex.editor.drafts[id] = bars.map(bar => {
              const resolved = sb.resolveMelodyDictationBar(ex.keySignatureId, bar, { clefId, draftMode: false });
              return resolved.map(ev => ({
                ...sb.cloneVoiceDictationBar([ev])[0],
                sign: ev.kind === "note" ? (ev.note?.shownAccidental || 0) : 0
              }));
            });
          }
          sb.finishCadenceDictation(ex, false);
        },
      };
    }
    if (ex.isChordReading || ex.isIntervalReading) {
      return {
        name: type,
        queue: true,
        async correct() { await sb.handleNotationTileChoice(ex.targetItem.key, null); },
        async wrong() { await sb.handleNotationTileChoice(ex.choices.find(k => k !== ex.targetItem.key), null); },
      };
    }
    if (getLex("isNotationStaffMode")(type)) {
      const target = ex.targetItem;
      const pcs = target.isChord && Array.isArray(target.pcs) ? target.pcs : [target.pc];
      return {
        name: type,
        queue: true,
        async correct() { for (const pc of pcs) await sb.handleNotationKeyClick({ pc: Number(pc) }, t.createStubElement()); },
        async wrong() {
          let pc = (Number(pcs[0]) + 1) % 12;
          while (pcs.map(Number).includes(pc)) pc = (pc + 1) % 12;
          await sb.handleNotationKeyClick({ pc }, t.createStubElement());
        },
      };
    }
    if (type === "prod-soundstage") {
      if (ex.level === 3) {
        return {
          name: `${type}/regler`,
          async correct() { ex.sliderPct = ex.targetItem.pct; sb.handleSoundstageSliderSubmit(); },
          async wrong() { ex.sliderPct = ex.targetItem.pct > 0 ? -100 : 100; sb.handleSoundstageSliderSubmit(); },
        };
      }
      if (ex.level === 4) {
        return {
          name: `${type}/zuordnung`,
          async correct() {
            ex.multiAssignments = {};
            for (const tr of ex.targetTracks) ex.multiAssignments[tr.id] = tr.zoneKey;
            sb.handleSoundstageMultiSubmit();
          },
          async wrong() {
            ex.multiAssignments = {};
            const zones = ex.targetTracks.map(tr => tr.zoneKey);
            ex.targetTracks.forEach((tr, i) => { ex.multiAssignments[tr.id] = zones[(i + 1) % zones.length]; });
            if (ex.targetTracks.every(tr => ex.multiAssignments[tr.id] === tr.zoneKey)) return false;
            sb.handleSoundstageMultiSubmit();
          },
        };
      }
      return {
        name: `${type}/zonen`,
        async correct() { sb.handleSoundstageZoneAnswer(ex.targetItem.key, null); },
        async wrong() { sb.handleSoundstageZoneAnswer(ex.choices.find(k => k !== ex.targetItem.key), null); },
      };
    }
    if (type === "prod-eq-mix") {
      return {
        name: `${type}/eq`,
        async correct() { sb.evaluateProdEqMixPick(ex, ex.direction, ex.bandKey, null); },
        async wrong() {
          const otherBand = (ex.bandChoices || []).find(b => b !== ex.bandKey) || ex.bandKey;
          const otherDir = ex.allowCut && otherBand === ex.bandKey ? (ex.direction === "cut" ? "boost" : "cut") : ex.direction;
          sb.evaluateProdEqMixPick(ex, otherDir, otherBand, null);
        },
      };
    }
    if (type === "prod-balance") {
      if (ex.level >= 3) {
        return {
          name: `${type}/fader`,
          async correct() {
            ex.faderValues = {};
            for (const tr of ex.targetTracks) ex.faderValues[tr.id] = tr.targetFaderDb;
            sb.handleProdBalanceFaderSubmit();
          },
          async wrong() {
            ex.faderValues = {};
            for (const tr of ex.targetTracks) ex.faderValues[tr.id] = tr.targetFaderDb > 0 ? -9 : 9;
            sb.handleProdBalanceFaderSubmit();
          },
        };
      }
      return {
        name: `${type}/zonen`,
        async correct() { sb.handleProdBalanceZoneAnswer(ex.targetItem.key, null); },
        async wrong() { sb.handleProdBalanceZoneAnswer(ex.choices.find(k => k !== ex.targetItem.key), null); },
      };
    }
    if (type === "prod-reverb") {
      if (ex.level === 4) {
        return {
          name: `${type}/tiefe-multi`,
          async correct() {
            ex.multiAssignments = {};
            for (const tr of ex.targetTracks) ex.multiAssignments[tr.id] = tr.reverbKey;
            sb.handleProdReverbMultiSubmit();
          },
          async wrong() {
            ex.multiAssignments = {};
            const keys = ex.targetTracks.map(tr => tr.reverbKey);
            ex.targetTracks.forEach((tr, i) => { ex.multiAssignments[tr.id] = keys[(i + 1) % keys.length]; });
            if (ex.targetTracks.every(tr => ex.multiAssignments[tr.id] === tr.reverbKey)) return false;
            sb.handleProdReverbMultiSubmit();
          },
        };
      }
      return {
        name: `${type}/tiefe`,
        async correct() { sb.handleProdReverbChoiceAnswer(ex.targetItem.key, null); },
        async wrong() { sb.handleProdReverbChoiceAnswer(ex.choices.find(k => k !== ex.targetItem.key), null); },
      };
    }
    if (type === "prod-comp") {
      return {
        name: `${type}/dynamik`,
        async correct() { sb.handleProdCompAnswer(ex.targetItem.key, null); },
        async wrong() { sb.handleProdCompAnswer(ex.choices.find(k => k !== ex.targetItem.key), null); },
      };
    }
    if (ex.isTabKeyboard) {
      return {
        name: "tab/klaviatur",
        async correct() { sb.handleAnswer(ex.targetItem.key, null); },
        async wrong() { sb.handleAnswer(String((ex.targetItem.pc + 1) % 12), null); },
      };
    }
    if (Array.isArray(ex.choices) && ex.choices.length > 1 && ex.targetItem) {
      return {
        name: `auswahl/${type}`,
        async correct() { sb.handleAnswer(ex.targetItem.key, null); },
        async wrong() { sb.handleAnswer(ex.choices.find(k => k !== ex.targetItem.key), null); },
      };
    }
    return null;
  }

  // Modi mit eigener Mechanik ohne Auswahl (Rhythmus-Tippen: Suite rhythm; Nachsingen/MIDI: Suiten sing/midi)
  const NO_CHOICE_MODES = new Set(["rhythm-tap"]);

  function levelsOf(spec) {
    return [...new Set([spec.levels[0], spec.levels[Math.floor(spec.levels.length / 2)], spec.levels[spec.levels.length - 1]])];
  }

  // Jede Stufe beginnt ohne die Ergebnisse der vorigen. Sonst vergleicht jede Antwort alle Schritte der Lernpfade mit immer
  // mehr geübten Stufen, was hier nichts prüft und die Tests um ein Vielfaches verlangsamt
  const forgetLevels = (state) => { state.profile.levelStats = {}; };

  t.suite("answers");

  t.test("Alle Mechaniken: richtig auf Anhieb → gelöst & Serie +1; danach weitere Tipps wirkungslos", { tier: "standard" }, async (ctx) => {
    const state = setup(ctx);
    const registry = getLex("EXERCISE_MODE_REGISTRY");
    const problems = [];
    const mechanics = new Set();
    for (const [mode, spec] of Object.entries(registry)) {
      if (spec.kind !== "mix" || NO_CHOICE_MODES.has(mode)) continue;
      for (const level of levelsOf(spec)) {
        for (const style of mode === "melody" ? ["rhythmic", "dictation"] : [null]) {
          if (style) state.settings.melodyStyle = style;
          forgetLevels(state);
          setModeLevel(state, mode, level);
          sb.generateExercise();
          const ex = state.currentExercise;
          const mech = mechanicFor(ex);
          const label = `${mode} L${level}${style ? "/" + style : ""}`;
          if (!mech) { problems.push(`${label}: keine Antwort-Mechanik bekannt`); continue; }
          mechanics.add(mech.name);
          state.streakState = { count: 4, activeNoticeMilestone: 0, scopeKey: getLex("getExerciseStreakScopeKey")() };
          const solvedBefore = ex.notationSolvedCount || 0;
          try {
            await mech.correct();
          } catch (err) {
            problems.push(`${label}: ${err && err.stack ? err.stack.split("\n").slice(0, 2).join(" ") : err}`);
            continue;
          }
          if (!isDone(state, ex, solvedBefore)) { problems.push(`${label}: richtige Antwort löst die Aufgabe nicht`); continue; }
          if (ex.hadWrongAttempt) problems.push(`${label}: richtige Antwort gilt als Fehlversuch`);
          if (state.streakState.count !== 5) problems.push(`${label}: Serie ${state.streakState.count} statt 5`);
          // Warteschlange: der nächste Tipp beantwortet bereits die nächste Note – dort gibt es kein „nach dem Lösen“
          if (mech.queue) continue;
          if (!ex.streakCounted) problems.push(`${label}: Erfolg nicht gezählt (streakCounted fehlt)`);
          // Doppeltipp nach dem Lösen
          try {
            await mech.correct();
            await mech.wrong();
          } catch (_) { /* Eingaben nach dem Lösen dürfen ignoriert werden */ }
          if (state.streakState.count !== 5) problems.push(`${label}: Tipps nach dem Lösen verändern die Serie (${state.streakState.count})`);
        }
      }
    }
    assert.ok(mechanics.size >= 10, `zu wenige Mechaniken geprüft: ${[...mechanics].join(", ")}`);
    assert.deepStrictEqual(problems, [], problems.join("\n"));
  });

  t.test("Alle Mechaniken: erst falsch, dann richtig → gelöst, aber Serie 0 und Stufen-Statistik „mit Fehler“", { tier: "standard" }, async (ctx) => {
    const state = setup(ctx);
    const registry = getLex("EXERCISE_MODE_REGISTRY");
    const problems = [];
    for (const [mode, spec] of Object.entries(registry)) {
      if (spec.kind !== "mix" || NO_CHOICE_MODES.has(mode)) continue;
      for (const level of levelsOf(spec)) {
        for (const style of mode === "melody" ? ["rhythmic", "dictation"] : [null]) {
          if (style) state.settings.melodyStyle = style;
          forgetLevels(state);
          setModeLevel(state, mode, level);
          sb.generateExercise();
          const ex = state.currentExercise;
          const mech = mechanicFor(ex);
          if (!mech) continue;
          const label = `${mode} L${level}${style ? "/" + style : ""}`;
          state.streakState = { count: 4, activeNoticeMilestone: 0, scopeKey: getLex("getExerciseStreakScopeKey")() };
          let recorded = null;
          const origRecord = sb.recordPracticeNodeResult;
          sb.recordPracticeNodeResult = (clean) => { recorded = clean; };
          const solvedBefore = ex.notationSolvedCount || 0;
          try {
            const skipped = await mech.wrong();
            if (skipped === false) continue;
            if (isDone(state, ex, solvedBefore)) { problems.push(`${label}: falsche Antwort löst die Aufgabe`); continue; }
            if (!ex.hadWrongAttempt) problems.push(`${label}: Fehlversuch nicht vermerkt`);
            if (state.streakState.count !== 0) problems.push(`${label}: Serie nach Fehler ${state.streakState.count}`);
            await mech.correct();
            if (!isDone(state, ex, solvedBefore)) { problems.push(`${label}: nach Fehler lässt sich die Aufgabe nicht mehr lösen`); continue; }
            if (state.streakState.count !== 0) problems.push(`${label}: Serie nach 2. Versuch ${state.streakState.count} statt 0`);
            if (recorded !== false) problems.push(`${label}: Stufen-Statistik meldet ${recorded} statt „mit Fehler“`);
          } catch (err) {
            problems.push(`${label}: ${err && err.message}`);
          } finally {
            sb.recordPracticeNodeResult = origRecord;
          }
        }
      }
    }
    assert.deepStrictEqual(problems, [], problems.join("\n"));
  });

  t.test("Alle Mechaniken: „Sitzt jetzt sicher“ bleibt stehen, bevor die nächste Aufgabe kommt; ein Tipp geht sofort weiter", { tier: "standard", lex: ["stageMoment", "stageComebackUntil"] }, async (ctx) => {
    const state = setup(ctx);
    const timers = ctx.useFakeTimers();
    const dom = ctx.dom();
    sb.showAppToast = () => {};
    // Ohne Klang: Auflösungen, die der Klang verlängert, würden die Wartezeit der Bühne verdecken
    state.settings.playCorrectAnswerAudio = false;
    ["autoNextAfterCorrect", "melodyAutoNext", "rhythmDictationAutoNext", "solfegeAutoNext"].forEach(key => { state.settings[key] = true; });
    const generate = sb.generateExercise;
    const day = sb.getLevelStatsDay();
    const problems = [];
    const STEP_MS = 150;
    let held = 0;

    /** Löst eine frische Aufgabe und misst, wann die nächste kommt (null: gar nicht von selbst) */
    const solveAndWait = async (mode, level, { withChange, tapAfterMs = null }) => {
      sb.generateExercise = generate;
      state.settings.mode = mode;
      setModeLevel(state, mode, level);
      sb.generateExercise();
      const ex = state.currentExercise;
      const mech = mechanicFor(ex);
      const nodeKey = sb.getPracticeNodeKeyFromSettings();
      if (!mech || !nodeKey) return null;
      forgetLevels(state);
      // Noch weit von „sicher“ entfernt oder genau eine Aufgabe davor
      state.profile.levelStats[nodeKey] = withChange ? [19, 0x7FFFF, day - 1, 1, 0, 0, 0, 0] : [1, 1, day, 1, 0, 0, 0, 0];
      let nextAt = null;
      let skipped = 0;
      const start = ctx.clock.now();
      const noteNext = () => { nextAt ??= ctx.clock.now() - start; };
      sb.generateExercise = noteNext;
      dom.el("skipBtn").click = () => { skipped++; };
      await mech.correct();
      const target = ex.targetItem; // manche Übungen rücken schon beim Lösen Feld für Feld weiter
      let momentAt = null;
      let goneAt = null; // Moment vorbei, während noch auf die nächste Aufgabe gewartet wird
      for (let ms = 0; ms < 9000; ms += STEP_MS) {
        if (momentAt === null && getLex("stageMoment")?.isShown) momentAt = ms;
        if (momentAt !== null && nextAt === null && !getLex("stageMoment")) goneAt ??= ms;
        if (ms === tapAfterMs) sb.skipStageMoment();
        timers.advance(STEP_MS);
        await Promise.resolve();
        if (state.currentExercise === ex && ex.targetItem !== target) noteNext();
        if (nextAt !== null && (!mech.queue || ms > 4000)) break;
      }
      const isOver = getLex("stageMoment") === null;
      sb.resetCentralStage();
      timers.advance(9000);
      return { nextAt, momentAt, goneAt, skipped, isOver, queue: Boolean(mech.queue) };
    };

    for (const [mode, spec] of Object.entries(getLex("EXERCISE_MODE_REGISTRY"))) {
      if (spec.kind !== "mix" || NO_CHOICE_MODES.has(mode)) continue;
      for (const level of levelsOf(spec)) {
        const label = `${mode} L${level}`;
        const plain = await solveAndWait(mode, level, { withChange: false });
        if (!plain) continue;
        const change = await solveAndWait(mode, level, { withChange: true });
        if (plain.momentAt !== null) problems.push(`${label}: Moment ohne Wechsel`);
        if (change.momentAt !== 450) problems.push(`${label}: Moment nach ${change.momentAt} statt 450 ms`);
        if (change.queue) {
          // Notenlesen läuft im eigenen Takt weiter, die Zeile bleibt dabei stehen
          if (change.nextAt !== plain.nextAt || !change.isOver) problems.push(`${label}: Notenlesen ${plain.nextAt} → ${change.nextAt}, vorbei: ${change.isOver}`);
          continue;
        }
        if ((plain.nextAt === null) !== (change.nextAt === null)) { problems.push(`${label}: Weiter ohne Wechsel ${plain.nextAt}, mit ${change.nextAt}`); continue; }
        if (plain.nextAt === null) continue;
        held++;
        if (change.nextAt < 3200 || change.nextAt > Math.max(3200 + STEP_MS, plain.nextAt * 2)) problems.push(`${label}: nächste Aufgabe nach ${change.nextAt} statt ab 3200 ms (sonst ${plain.nextAt})`);
        // Übungen, die selbst etwas länger warten, zeigen den Moment bis zur nächsten Aufgabe
        if (change.goneAt !== null && change.nextAt < 4500) problems.push(`${label}: Moment endet nach ${change.goneAt} ms, die nächste Aufgabe kommt nach ${change.nextAt} ms`);
        const tapped = await solveAndWait(mode, level, { withChange: true, tapAfterMs: 900 });
        const wentOn = tapped.skipped === 1 || (tapped.nextAt !== null && tapped.nextAt <= 900 + STEP_MS);
        if (!wentOn) problems.push(`${label}: Tipp auf die Bühne geht nicht weiter (${JSON.stringify(tapped)})`);
      }
    }
    assert.ok(held > 60, `zu wenige Übungen mit automatischem Weiter geprüft: ${held}`);
    assert.deepStrictEqual(problems, [], problems.join("\n"));
  });

  t.test("Melodiediktat: Notenwert & Tonhöhe getrennt, falscher Notenwert wird gemerkt, Slot erst mit beidem gelöst", { tier: "fast" }, async (ctx) => {
    const state = setup(ctx);
    state.settings.melodyStyle = "dictation";
    setModeLevel(state, "melody", 1);
    sb.generateExercise();
    const ex = state.currentExercise;
    assert.strictEqual(ex.melodyStyle, "dictation");
    const slot = ex.melodySlots[0];
    const wrongRhythm = ["quarter", "half", "eighth", "whole", "dotted-half", "dotted-quarter"].find(k => k !== slot.rhythmKey);
    await sb.handleMelodyRhythmClick(wrongRhythm, null);
    assert.ok(slot.wrongRhythms instanceof getLex("Set") || (slot.wrongRhythms && typeof slot.wrongRhythms.has === "function"), "falscher Notenwert wird gemerkt");
    assert.ok(slot.wrongRhythms.has(wrongRhythm));
    assert.strictEqual(slot.rhythmSolved, false);
    await sb.handleMelodyKeyClick({ syllable: slot.syllable, midi: slot.midi }, t.createStubElement());
    assert.strictEqual(slot.pitchSolved, true, "Tonhöhe gelöst");
    assert.strictEqual(ex.melodyStep || 0, 0, "ohne Notenwert bleibt der Slot offen");
    await sb.handleMelodyRhythmClick(slot.rhythmKey, null);
    assert.strictEqual(slot.rhythmSolved, true);
    assert.strictEqual(ex.melodyStep, 1, "mit beidem geht es zum nächsten Ton");
  });

  t.test("Barrierefreiheit: Klaviatur, MIDI, Klopfen und Singen sagen Fehler, Zwischenstand und Treffer an", { tier: "fast" }, async (ctx) => {
    const state = setup(ctx);
    const said = [];
    sb.announceForScreenReader = (text, options = {}) => { said.push([text, options.delayMs > 60 ? "verzögert" : "sofort"]); };
    const start = (mode, level) => {
      setModeLevel(state, mode, level);
      sb.generateExercise();
      return state.currentExercise;
    };
    const expectSaid = async (label, act, pattern, timing = "sofort") => {
      said.length = 0;
      await act();
      const last = said[said.length - 1] || ["(keine Ansage)"];
      assert.match(last[0], pattern, `${label}: ${last[0]}`);
      assert.strictEqual(last[1], timing, `${label}: ${last[0]}`);
    };

    let mech = mechanicFor(start("solfege", 1));
    await expectSaid("Solfège falsch", mech.wrong, /^Noch nicht ganz\. .+ ist es nicht\./);
    await expectSaid("Solfège richtig", mech.correct, /^Richtig! (Do|Re|Mi|Fa)\.$/);

    mech = mechanicFor(start("notation-treble", 1));
    await expectSaid("Notenlesen falsch", mech.wrong, /^Noch nicht ganz\. .+ ist es nicht\./);
    assert.match(sb.document.getElementById("stageFunctionText").textContent, /^(Genau diese Linie|Auf der \d\. Linie liegt|Beachte das )/);
    const note = state.currentExercise.targetItem.displayName;
    await expectSaid("Notenlesen richtig", mech.correct, /^Richtig gelesen! /);
    assert.ok(said[0][0].includes(note), `nennt die gelesene Note ${note}, nicht schon die nächste: ${said[0][0]}`);
    await expectSaid("Notenlesen übersprungen", () => sb.skipNotationNote(), /^Übersprungen, das war: /);

    state.settings.melodyStyle = "rhythmic";
    const melody = start("melody", 1);
    mech = mechanicFor(melody);
    await expectSaid("Melodie falsch", mech.wrong, /^Ton 1 von \d+, noch nicht\./);
    const first = melody.melodySlots[0];
    await expectSaid("Melodie: ein Ton", () => sb.handleMelodyKeyClick({ syllable: first.syllable, midi: first.midi }, t.createStubElement()), /^Ton 1 richtig\. /, "verzögert");
    await expectSaid("Melodie gelöst", mech.correct, /^Melodie gelöst! /);

    const interval = start("midi-interval", 1).midiTask;
    await expectSaid("MIDI-Intervall falsch", () => sb.handleMidiPlayNoteOn(interval.targetMidi + 1, 90), /^Noch nicht ganz\. /);
    await expectSaid("MIDI-Intervall richtig", () => sb.handleMidiPlayNoteOn(interval.targetMidi, 90), /^Sauber gespielt! [^✓]+\.$/);
    const scale = start("midi-scale", 1).midiTask;
    await expectSaid("MIDI-Tonleiter: ein Ton", () => sb.handleMidiPlayNoteOn(scale.rootMidi, 90, { fromScreen: true }), /^Ton 1 von \d+\. [^✓]+\.$/, "verzögert");

    const tap = (tapsMs) => () => {
      start("rhythm-tap", 1);
      state.rhythmTapSession = { expectedEvents: [{ relMs: 0, beatIdx: 0 }, { relMs: 600, beatIdx: 1 }], tapsMs, beatMs: 600, phase: "tap" };
      sb.finishRhythmTapRound();
    };
    await expectSaid("Klopfen daneben", tap([]), /^Noch nicht ganz\. 0\/2/);
    await expectSaid("Klopfen getroffen", tap([0, 600]), /^Perfekt getroffen! 2\/2\.$/);

    const sung = (res) => () => sb.applySingMatchResult(start("sing-interval", 1), res);
    await expectSaid("Singen: nichts gehört", sung({ status: "none" }), /^Ich habe dich nicht gehört\. /);
    await expectSaid("Singen: fast", sung({ status: "miss", nearMiss: true, deviation: -0.6, sungMidi: 60 }), /^Etwas zu tief\. /);
    await expectSaid("Singen: Treffer", sung({ status: "hit", direction: "center" }), /^Getroffen! Genau in der Mitte\.$/);
  });

  t.test("Prüfung: Melodiediktat und Rhythmus-Diktat werten Teilpunkte je Slot", { tier: "standard" }, async (ctx) => {
    const state = setup(ctx);
    const entries = [];
    sb.recordExamQuestionEntry = (entry) => { entries.push(entry); };

    const startExam = (mode) => {
      state.exam = { active: true, plan: [mode], currentAnswered: false, currentPromptPlayedOnce: true, currentReplaysUsed: 0,
        maxReplays: 2, feedbackMode: "instant", totalQuestions: 1, currentIdx: 0, questions: [] };
    };

    // Melodiediktat: 1. Slot falsche Tonhöhe, Rest richtig
    state.settings.melodyStyle = "dictation";
    setModeLevel(state, "melody", 1);
    state.exam = null;
    sb.generateExercise();
    const mel = state.currentExercise;
    startExam("melody");
    const n = mel.melodySlots.length;
    for (let i = 0; i < n; i++) {
      const slot = mel.melodySlots[mel.melodyStep || 0];
      const pitch = i === 0 ? { syllable: slot.syllable === "Re" ? "Mi" : "Re", midi: slot.midi + 2 } : { syllable: slot.syllable, midi: slot.midi };
      await sb.handleMelodyKeyClick(pitch, t.createStubElement());
      await sb.handleMelodyRhythmClick(slot.rhythmKey, null);
    }
    assert.strictEqual(state.melodyCompleted, true, "Melodie in der Prüfung abgeschlossen");
    const melEntry = entries.find(e => e.mode === "melody");
    assert.ok(melEntry, "Prüfungseintrag für die Melodie");
    assert.strictEqual(melEntry.status, "partial", "ein falscher Ton → Teilpunkte");
    assert.ok(melEntry.score > 0 && melEntry.score < 1, `Teilpunkte zwischen 0 und 1 (${melEntry.score})`);

    // Rhythmus-Diktat: 1 von 4 falsch → 0,75
    state.exam = null;
    state.rhythmDictationCompleted = false;
    setModeLevel(state, "rhythm-dictation", 1);
    sb.generateExercise();
    const rd = state.currentExercise;
    startExam("rhythm-dictation");
    const total = rd.rhythmSlots.length;
    for (let i = 0; i < total; i++) {
      const slot = rd.rhythmSlots[rd.rhythmStep];
      const key = i === 1 ? rd.choices.find(k => k !== slot.cellKey) : slot.cellKey;
      await sb.handleRhythmDictationChoice(key, null);
    }
    const rdEntry = entries.find(e => e.mode === "rhythm-dictation");
    assert.ok(rdEntry, "Prüfungseintrag für das Rhythmus-Diktat");
    assert.strictEqual(rdEntry.status, "partial");
    assert.strictEqual(rdEntry.score, Math.round(((total - 1) / total) * 100) / 100);
    assert.strictEqual(state.exam.currentAnswered, true);
  });
};
