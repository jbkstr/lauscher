// Prüfregeln für Vorlagen von Diktaten und Phrasen. Die App braucht sie nicht, nur die Tests:
// lib/sandbox.js führt diese Datei nach der App im selben Kontext aus, sie nutzt deshalb deren Funktionen und Konstanten.
"use strict";

const TAB_PHRASE_BAR_TICKS = 48;

// Prüft alle musikalischen und technischen Vorgaben für eine Vorlage in einer Tonart.
function validateTwoVoiceTemplate(template, keyCode) {
  const issues = [];
  const score = realizeTwoVoiceScore(template, keyCode);
  const spansByVoice = {};

  for (const id of ["upper", "lower"]) {
    const voice = score.voices[id];
    if (!voice) {
      issues.push(`${template.id}/${keyCode}: missing voice ${id}`);
      continue;
    }
    const { clefId, bars } = voice;
    const spans = getVoiceDictationSpans(score, id);
    spansByVoice[id] = spans;

    const resolvedBars = resolveMelodyDictationBars(score.keySig, bars, { clefId, draftMode: false });
    resolvedBars.forEach((resolved, barIdx) => {
      resolved.forEach((ev, evIdx) => {
        if (ev.kind === "rest") return;
        const step = ev.note.staffStep;
        if (step < -3 || step > 11) {
          issues.push(`${template.id}/${keyCode}/${id} b${barIdx}n${evIdx}: staffStep ${step} out of range`);
        }
        if (Math.abs(ev.note.accidental) > 1) {
          issues.push(`${template.id}/${keyCode}/${id} b${barIdx}n${evIdx}: double accidental ${ev.note.accidental}`);
        }
        if (ev.tiedToNext) {
          const next = evIdx + 1 < resolved.length ? resolved[evIdx + 1] : resolvedBars[barIdx + 1]?.[0];
          if (!next || next.kind !== "note" || next.note.midi !== ev.note.midi || next.note.staffStep !== ev.note.staffStep) {
            issues.push(`${template.id}/${keyCode}/${id} b${barIdx}n${evIdx}: invalid tie`);
          }
        }
      });
    });

    for (let i = 1; i < spans.length; i++) {
      const leap = Math.abs(spans[i].midi - spans[i - 1].midi);
      if (leap > 12 || leap === 6) {
        issues.push(`${template.id}/${keyCode}/${id}: unsingable leap ${leap} semitones at span ${i}`);
      }
      if (leap === 3 && Math.abs(spans[i].staffStep - spans[i - 1].staffStep) === 1) {
        issues.push(`${template.id}/${keyCode}/${id}: augmented second at span ${i}`);
      }
    }
  }

  // Stimmkreuzung, Abstand und offene Quint-/Oktavparallelen über alle Klangzeitpunkte prüfen
  const totalTicks = score.barCount * score.barTicks;
  const noteAt = (id, tick) => (spansByVoice[id] || []).find(s => tick >= s.start && tick < s.end) || null;
  let prevPair = null;
  for (let tick = 0; tick < totalTicks; tick += 3) {
    const low = noteAt("lower", tick);
    const high = noteAt("upper", tick);
    if (!low || !high) continue;
    if (low.midi >= high.midi) {
      issues.push(`${template.id}/${keyCode} @${tick}: voice crossing lower(${low.midi}) >= upper(${high.midi})`);
    }
    const spacing = high.midi - low.midi;
    if (spacing < 3 || spacing > 31) {
      issues.push(`${template.id}/${keyCode} @${tick}: outer spacing ${spacing} out of bounds`);
    }
    const isOnset = low.start === tick || high.start === tick;
    if (isOnset) {
      if (prevPair && prevPair.low !== low.midi && prevPair.high !== high.midi) {
        const dLow = low.midi - prevPair.low;
        const dHigh = high.midi - prevPair.high;
        const prevIv = (prevPair.high - prevPair.low) % 12;
        const curIv = (high.midi - low.midi) % 12;
        if (Math.sign(dLow) === Math.sign(dHigh) && prevIv === curIv && (curIv === 0 || curIv === 7)) {
          issues.push(`${template.id}/${keyCode} @${tick}: parallel ${curIv === 0 ? "octaves" : "fifths"}`);
        }
      }
      prevPair = { low: low.midi, high: high.midi };
    }
  }

  if (template.inputMode === "fixed") {
    for (const id of template.requiredVoices) {
      for (const bar of score.voices[id].bars) {
        if (bar.some(ev => ev.kind !== "note")) {
          issues.push(`${template.id}/${keyCode}/${id}: fixed-grid template must contain notes only`);
        }
      }
    }
  }

  return issues;
}

// Prüft alle musikalischen und pädagogischen Anforderungen für eine Vorlage in einer Tonart.
function validateVoiceListeningTemplate(template, keyCode, targetVoiceId) {
  const issues = [];
  const score = realizeVoiceListeningScore(template, keyCode);
  const voiceIds = Object.keys(score.voices);
  const spansByVoice = {};

  // 1. Tonumfang, Hilfslinien und singbare Sprünge pro Stimme prüfen
  for (const id of voiceIds) {
    const { clefId, bars } = score.voices[id];
    const spans = getVoiceDictationSpans(score, id);
    spansByVoice[id] = spans;
    bars.forEach((bar, barIdx) => {
      const resolved = resolveMelodyDictationBar(score.keySig, bar, { clefId, draftMode: false });
      resolved.forEach((ev, evIdx) => {
        const step = ev.note.staffStep;
        if (step < -3 || step > 11) {
          issues.push(`${template.id}/${keyCode}/${id} b${barIdx}n${evIdx}: staffStep ${step} out of range`);
        }
      });
    });
    for (let i = 1; i < spans.length; i++) {
      const leap = Math.abs(spans[i].midi - spans[i - 1].midi);
      if (leap > 12 || leap === 6) {
        issues.push(`${template.id}/${keyCode}/${id}: unsingable leap ${leap} semitones at span ${i}`);
      }
    }
  }

  // 2. Stimmkreuzungen, Abstand und offene Quint-/Oktavparallelen zwischen Außenstimmen prüfen
  const totalTicks = score.barCount * score.barTicks;
  const order = voiceIds.includes("middle") ? ["lower", "middle", "upper"] : ["lower", "upper"];
  const noteAt = (id, tick) => spansByVoice[id].find(s => tick >= s.start && tick < s.end) || null;
  let prevOuter = null;
  for (let tick = 0; tick < totalTicks; tick += 3) {
    const sounding = order.map(id => ({ id, span: noteAt(id, tick) }));
    if (sounding.some(entry => !entry.span)) continue;
    for (let i = 0; i < sounding.length - 1; i++) {
      if (sounding[i].span.midi >= sounding[i + 1].span.midi) {
        issues.push(`${template.id}/${keyCode} @${tick}: voice crossing ${sounding[i].id}(${sounding[i].span.midi}) >= ${sounding[i + 1].id}(${sounding[i + 1].span.midi})`);
      }
    }
    const lowMidi = sounding[0].span.midi;
    const highMidi = sounding[sounding.length - 1].span.midi;
    if (highMidi - lowMidi < 3 || highMidi - lowMidi > 31) {
      issues.push(`${template.id}/${keyCode} @${tick}: outer spacing ${highMidi - lowMidi} out of bounds`);
    }
    const isOnset = sounding[0].span.start === tick || sounding[sounding.length - 1].span.start === tick;
    if (isOnset) {
      if (prevOuter && (prevOuter.low !== lowMidi && prevOuter.high !== highMidi)) {
        const dLow = lowMidi - prevOuter.low;
        const dHigh = highMidi - prevOuter.high;
        const prevIv = (prevOuter.high - prevOuter.low) % 12;
        const curIv = (highMidi - lowMidi) % 12;
        if (Math.sign(dLow) === Math.sign(dHigh) && prevIv === curIv && (curIv === 0 || curIv === 7)) {
          issues.push(`${template.id}/${keyCode} @${tick}: parallel ${curIv === 0 ? "octaves" : "fifths"}`);
        }
      }
      prevOuter = { low: lowMidi, high: highMidi };
    }
  }

  // 3. Alternativen auf gleichen Rhythmus, lesbaren Umfang und eindeutige Lösung prüfen
  const targetVoice = score.voices[targetVoiceId];
  const rawDistractors = template.distractors?.[targetVoiceId] || [];
  if (rawDistractors.length !== 2) {
    issues.push(`${template.id}/${keyCode}/${targetVoiceId}: expected 2 distractors, got ${rawDistractors.length}`);
    return issues;
  }
  const notationKey = getMelodyNotationKey({ keyCode, tonality: template.tonality });
  const targetSig = getVoiceListeningMidiSignature(score, targetVoice.clefId, targetVoice.bars);
  const targetRhythmSig = targetVoice.bars.map(b => b.map(e => `${e.ticks}:${e.tiedToNext ? 1 : 0}`).join(",")).join("/");
  const seenSigs = new Set([targetSig]);

  rawDistractors.forEach((rawBars, idx) => {
    const realized = realizeVoiceListeningBars(rawBars, {
      keyCode,
      tonality: template.tonality,
      clefId: targetVoice.clefId,
      notationKey
    });
    const rhythmSig = realized.map(b => b.map(e => `${e.ticks}:${e.tiedToNext ? 1 : 0}`).join(",")).join("/");
    if (rhythmSig !== targetRhythmSig) {
      issues.push(`${template.id}/${keyCode}/${targetVoiceId} distractor ${idx}: rhythm mismatch`);
    }
    realized.forEach((bar, barIdx) => {
      if (getRhythmBarTotalTicks(bar) !== score.barTicks) {
        issues.push(`${template.id}/${keyCode}/${targetVoiceId} distractor ${idx} b${barIdx}: invalid bar length`);
      }
      const resolved = resolveMelodyDictationBar(score.keySig, bar, { clefId: targetVoice.clefId, draftMode: false });
      resolved.forEach((ev, evIdx) => {
        if (ev.note.staffStep < -3 || ev.note.staffStep > 11) {
          issues.push(`${template.id}/${keyCode}/${targetVoiceId} distractor ${idx} b${barIdx}n${evIdx}: staffStep ${ev.note.staffStep} out of range`);
        }
      });
    });
    const sig = getVoiceListeningMidiSignature(score, targetVoice.clefId, realized);
    if (seenSigs.has(sig)) {
      issues.push(`${template.id}/${keyCode}/${targetVoiceId} distractor ${idx}: duplicate pitch contour`);
    }
    seenSigs.add(sig);
  });

  return issues;
}

function getJazzPhraseMidiSignature(score, bars) {
  return bars.map(bar => {
    const resolved = resolveMelodyDictationBar(score.keySig, bar, { clefId: "treble", draftMode: false });
    return melodyBarToSoundSpans(resolved).spans.map(s => `${s.start}-${s.end}:${s.midi}`).join(",");
  }).join("|");
}

function getJazzPhraseRhythmSignature(bars) {
  return bars.map(bar => bar.map(ev => `${ev.kind}:${ev.base}:${ev.dotted ? 1 : 0}:${ev.ticks}:${ev.tiedToNext ? 1 : 0}`).join(",")).join("|");
}

function validateJazzPhraseTemplate(template) {
  const errors = [];
  if (!template || !template.id) errors.push("missing id");
  if (!Number.isInteger(template.level) || template.level < 1 || template.level > JAZZ_PHRASES_MAX_LEVEL) {
    errors.push(`invalid level: ${template.level}`);
  }
  const expectedBars = template.level === 1 ? 1 : 2;
  if (!Array.isArray(template.bars) || template.bars.length !== expectedBars) {
    errors.push(`expected ${expectedBars} bars, got ${template.bars?.length}`);
  }
  const keys = Array.isArray(template.keys) && template.keys.length ? template.keys : JAZZ_PHRASES_KEYS;
  for (const keyCode of keys) {
    const score = realizeJazzPhraseScore(template, keyCode);
    const melodyBars = score.voices.melody.bars;
    melodyBars.forEach((bar, bIdx) => {
      const total = getRhythmBarTotalTicks(bar);
      if (total !== score.barTicks) errors.push(`${template.id}[${keyCode}] bar ${bIdx} ticks=${total}`);
      const resolved = resolveMelodyDictationBar(score.keySig, bar, { clefId: "treble", draftMode: false });
      resolved.forEach((ev, eIdx) => {
        if (ev.kind !== "note") return;
        if (ev.note.staffStep < -3 || ev.note.staffStep > 10) {
          errors.push(`${template.id}[${keyCode}] b${bIdx}e${eIdx} out of range step=${ev.note.staffStep}`);
        }
        if (Math.abs(ev.note.accidental) > 1) {
          errors.push(`${template.id}[${keyCode}] b${bIdx}e${eIdx} double accidental=${ev.note.accidental}`);
        }
      });
    });

    if (template.level === 1) {
      const dists = template.distractors || [];
      if (dists.length !== 2) {
        errors.push(`${template.id} requires 2 distractors`);
      } else {
        const targetRhythm = getJazzPhraseRhythmSignature(melodyBars);
        const targetFirstMidi = resolveMelodyDictationBar(score.keySig, melodyBars[0], { clefId: "treble", draftMode: false })
          .find(ev => ev.kind === "note")?.note?.midi;
        const sigs = new Set([getJazzPhraseMidiSignature(score, melodyBars)]);
        dists.forEach((distBarsRaw, dIdx) => {
          const distScore = realizeJazzPhraseScore(template, keyCode, { barsOverride: distBarsRaw });
          const distBars = distScore.voices.melody.bars;
          if (getJazzPhraseRhythmSignature(distBars) !== targetRhythm) {
            errors.push(`${template.id}[${keyCode}] distractor ${dIdx} rhythm mismatch`);
          }
          const distFirstMidi = resolveMelodyDictationBar(distScore.keySig, distBars[0], { clefId: "treble", draftMode: false })
            .find(ev => ev.kind === "note")?.note?.midi;
          if (distFirstMidi !== targetFirstMidi) {
            errors.push(`${template.id}[${keyCode}] distractor ${dIdx} start pitch mismatch`);
          }
          sigs.add(getJazzPhraseMidiSignature(distScore, distBars));
        });
        if (sigs.size !== 3) errors.push(`${template.id}[${keyCode}] duplicate choice signature`);
      }
    }

    if (template.level === 2) {
      const gaps = template.gaps || [];
      if (gaps.length < 2) errors.push(`${template.id} needs >= 2 gaps`);
      gaps.forEach((g, gIdx) => {
        const ev = melodyBars[g.bar]?.[g.index];
        if (!ev || ev.kind !== "note") errors.push(`${template.id} gap ${gIdx} not a note`);
        if (g.bar === 0 && g.index === 0) errors.push(`${template.id} gap ${gIdx} hides starting note`);
        if (ev?.tiedToNext) errors.push(`${template.id} gap ${gIdx} is tied`);
      });
    }

    if (template.level === 4) {
      const straightSteps = planVoiceDictationPlayback(score, { includeAccompaniment: false, feel: "straight" });
      const swingSteps = planVoiceDictationPlayback(score, { includeAccompaniment: false, feel: "swing" });
      const hasSwingShift = swingSteps.some((st, i) => straightSteps[i] && (st.start !== straightSteps[i].start || st.end !== straightSteps[i].end));
      if (!hasSwingShift) errors.push(`${template.id}[${keyCode}] level 4 has no swung eighth pair`);
    }
  }
  return errors;
}

/** Prüft eine Phrase samt aller falschen Antworten. Rückgabe: Liste der Probleme, leer = in Ordnung */
function validateTabPhrase(phrase) {
  const problems = [];
  const rules = TAB_PHRASE_RULES[phrase?.level];
  if (!rules || !Array.isArray(phrase.beats) || !phrase.beats.length) return ["Stufe oder Schläge fehlen"];
  const { strings } = TAB_INSTRUMENTS[phrase.instrument];
  let at = 0;
  phrase.beats.forEach((beat, i) => {
    const { s, f } = beat.notes?.[0] || {};
    if (beat.notes?.length !== 1) problems.push(`Schlag ${i + 1}: nicht genau ein Ton`);
    if (!Number.isInteger(s) || !strings[s]) problems.push(`Schlag ${i + 1}: Saite ${s}`);
    if (!Number.isInteger(f) || f < 0 || f > 9) problems.push(`Schlag ${i + 1}: Bund ${f}`);
    if (beat.at !== at) problems.push(`Schlag ${i + 1}: beginnt bei ${beat.at} statt ${at}`);
    if (beat.dur !== 6 && beat.dur !== 12) problems.push(`Schlag ${i + 1}: Dauer ${beat.dur}`);
    at += beat.dur;
  });
  if (problems.length) return problems;

  const [min, max] = rules.notes;
  if (phrase.beats.length < min || phrase.beats.length > max) problems.push(`${phrase.beats.length} Töne statt ${min} bis ${max}`);
  if (!isPlausibleTab(phrase.beats)) problems.push("mehr als vier Bünde oder ein Ton zweimal nacheinander");
  const [from, to] = getTabFretWindow(phrase);
  if (phrase.beats.some(({ notes: [{ f }] }) => f < from || f > to)) problems.push(`Bünde außerhalb von ${from} bis ${to}`);
  if (phrase.level === 1 && new Set(phrase.beats.map(beat => beat.notes[0].s)).size > 2) problems.push("mehr als zwei Saiten");
  if (phrase.level < 3 && phrase.beats.some(beat => beat.dur !== 12)) problems.push("Rhythmus vor Stufe 3");
  if (phrase.level === 3) {
    if (at !== TAB_PHRASE_BAR_TICKS) problems.push(`Takt dauert ${at} statt ${TAB_PHRASE_BAR_TICKS}`);
    let ticks = 0;
    phrase.beats.forEach((beat, i) => {
      if (beat.dur === 6 && ticks % 12 === 0 && phrase.beats[i + 1]?.dur !== 6) problems.push(`Schlag ${i + 1}: einzelne Achtel`);
      ticks += beat.dur;
    });
  }

  if (problems.length) return problems;

  const startKey = JSON.stringify(phrase.beats[0].notes[0]);
  listTabOptionSets(phrase).forEach(({ sets }, i) => {
    if (!sets.length) problems.push(`Gruppe ${i + 1}: keine falschen Antworten`);
    sets.forEach(set => {
      if (set.some(({ beats }) => JSON.stringify(beats[0].notes[0]) !== startKey)) problems.push(`Gruppe ${i + 1}: anderer Startton`);
      if (new Set(set.map(({ beats }) => getTabSoundKey(beats))).size !== 3) problems.push(`Gruppe ${i + 1}: zwei Antworten klingen gleich`);
    });
  });
  if (phrase.level === 2) {
    const spots = new Set(listTabMistakes(phrase).map(({ errors: [{ marks: [i] }] }) => i));
    for (let i = 1; i < phrase.beats.length; i++) if (!spots.has(i)) problems.push(`Ton ${i + 1}: kein Fehler für Stufe 4`);
  }
  return [...new Set(problems)];
}
