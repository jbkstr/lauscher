// =====================================================
// MELODIEN TREFFEN (C2): ECHO-SINGEN VON TONFOLGEN (js/sing-melody.js)
// Unterübung unter „Melodie“ (sing-melody): Lauscher spielt 3–5 langsame, gut getrennte
// Töne in bequemer Stimmlage vor; du singst die Phrase nach und erhältst pro Ton Rückmeldung.
// Nutzt die gemeinsame Mikrofon-Sitzung und Auswertung (evaluateSungSequence) in js/sing-match.js.
// =====================================================
"use strict";

const SING_MELODY_SCALES = Object.freeze({
  major: Object.freeze([0, 2, 4, 5, 7, 9, 11, 12]),
  naturalMinor: Object.freeze([0, 2, 3, 5, 7, 8, 10, 12]),
  harmonicMinor: Object.freeze([0, 2, 3, 5, 7, 8, 11, 12])
});

const SING_MELODY_LEVELS = Object.freeze({
  1: Object.freeze({
    noteCount: 3,
    tonalities: Object.freeze(["major"]),
    scaleMaxIdx: 4,            // Do–Sol (5 Stufen)
    startIndices: Object.freeze([0, 2, 4]),
    maxStepDegree: 1,          // reine Sekundschritte
    maxLeapCount: 0,
    maxAmbitusSemis: 7
  }),
  2: Object.freeze({
    noteCount: 4,
    tonalities: Object.freeze(["major"]),
    scaleMaxIdx: 5,            // Do–La (6 Stufen)
    startIndices: Object.freeze([0, 2, 4]),
    maxStepDegree: 2,          // Schritte + höchstens ein Terzsprung
    maxLeapCount: 1,
    maxAmbitusSemis: 9
  }),
  3: Object.freeze({
    noteCount: 4,
    tonalities: Object.freeze(["major"]),
    scaleMaxIdx: 7,            // ganze Dur-Oktave (Do–Do')
    startIndices: Object.freeze([0, 2, 4, 7]),
    maxStepDegree: 4,          // bis Quinte
    maxLeapCount: 2,
    requireLeap: true,
    maxAmbitusSemis: 12
  }),
  4: Object.freeze({
    noteCount: 4,
    tonalities: Object.freeze(["naturalMinor", "harmonicMinor"]),
    scaleMaxIdx: 7,            // ganze Moll-Oktave
    startIndices: Object.freeze([0, 2, 4]),
    maxStepDegree: 4,
    maxLeapCount: 2,
    maxAmbitusSemis: 12
  }),
  5: Object.freeze({
    noteCount: 5,
    tonalities: Object.freeze(["major", "naturalMinor", "harmonicMinor"]),
    scaleMaxIdx: 7,
    startIndices: Object.freeze([0, 2, 4, 7]),
    maxStepDegree: 5,          // bis Sexte
    maxLeapCount: 3,
    maxAmbitusSemis: 12
  })
});

const singMelodyHistory = { last: "" };

function getSingMelodyLevelConfig(level = state?.settings?.singMelodyDifficulty) {
  const lvl = parseInt(level, 10);
  return SING_MELODY_LEVELS[lvl] || SING_MELODY_LEVELS[1];
}

function getSingMelodyLevelLabel(level) {
  const lvl = parseInt(level, 10) || 1;
  const labels = {
    1: tr("3 Töne · Dur-Schritte", "3 Notes · Major Steps"),
    2: tr("4 Töne · Dur-Schritte", "4 Notes · Major Steps"),
    3: tr("4 Töne · Dur mit Sprüngen", "4 Notes · Major with Leaps"),
    4: tr("4 Töne · Moll", "4 Notes · Minor"),
    5: tr("5 Töne · Dur & Moll", "5 Notes · Major & Minor")
  };
  return labels[lvl] || labels[1];
}

function getSingMelodyLevelDesc(level) {
  const lvl = parseInt(level, 10) || 1;
  const descs = {
    1: tr("3 langsame Töne in kleinen Dur-Schritten (Do–Sol)", "3 slow notes in gentle major steps (Do–Sol)"),
    2: tr("4 Töne in Dur, vorwiegend in kleinen Schritten", "4 notes in major, mostly stepwise"),
    3: tr("4 Töne in Dur mit Dreiklangs- und Quartsprüngen", "4 notes in major with triad and fourth leaps"),
    4: tr("4 Töne in Natürlich und Harmonisch Moll", "4 notes in Natural and Harmonic Minor"),
    5: tr("5 Töne in Dur und Moll mit Schritten und Sprüngen", "5 notes in major and minor with steps and leaps")
  };
  return descs[lvl] || descs[1];
}

/**
 * Erzeugt eine musikalische, gut singbare Stufenfolge ohne unmittelbare Tonwiederholungen.
 * Gibt Indizes 0..scaleMaxIdx in der gewählten Skala zurück.
 */
function buildSingMelodyDegreeIndices(cfg, scaleKind, history = singMelodyHistory) {
  const scale = SING_MELODY_SCALES[scaleKind] || SING_MELODY_SCALES.major;
  const count = cfg.noteCount;
  const maxIdx = Math.min(cfg.scaleMaxIdx, scale.length - 1);
  const startPool = cfg.startIndices.filter(i => i <= maxIdx);

  for (let attempt = 0; attempt < 48; attempt++) {
    const start = startPool[Math.floor(Math.random() * startPool.length)] ?? 0;
    const indices = [start];
    let leapCount = 0;
    let prevDir = 0;
    let failed = false;

    for (let pos = 1; pos < count; pos++) {
      const prev = indices[pos - 1];
      const isLast = pos === count - 1;
      const candidates = [];

      for (let cand = 0; cand <= maxIdx; cand++) {
        if (cand === prev) continue; // Keine unmittelbaren Tonwiederholungen (C2-Regel)
        const dist = Math.abs(cand - prev);
        if (dist > cfg.maxStepDegree) continue;
        const isLeap = dist >= 2;
        if (isLeap && leapCount >= cfg.maxLeapCount) continue;

        // Übermäßige Sekunde (Le → Ti) in Harmonisch Moll vermeiden: Leitton nur von/zu Tonika (Do') oder Sol
        if (scaleKind === "harmonicMinor" && ((prev === 5 && cand === 6) || (prev === 6 && cand === 5))) continue;

        const dir = cand > prev ? 1 : -1;
        // Nach einem größeren Sprung (≥ Terz) Gegenbewegung oder kleinen Schritt bevorzugen
        if (pos >= 2 && Math.abs(prev - indices[pos - 2]) >= 3 && dir === prevDir && dist >= 2) continue;

        const nextMin = Math.min(...indices, cand);
        const nextMax = Math.max(...indices, cand);
        if (scale[nextMax] - scale[nextMin] > cfg.maxAmbitusSemis) continue;

        // Musikalische Gewichtung: Schritte & klare Dreiklangssprünge bevorzugen, am Ende Ruheton
        let weight = isLeap ? (dist === 2 ? 3 : (dist === 3 || dist === 4 ? 2 : 1)) : 5;
        if (isLast && (cand === 0 || cand === 2 || cand === 4 || cand === 7)) weight += 3;
        if (scaleKind === "harmonicMinor" && prev === 6 && cand === 7) weight += 6;
        if (prevDir !== 0 && dir !== prevDir && pos >= 2) weight += 1;
        candidates.push({ cand, isLeap, dir, weight });
      }

      if (!candidates.length) {
        failed = true;
        break;
      }
      const totalWeight = candidates.reduce((s, c) => s + c.weight, 0);
      let pick = Math.random() * totalWeight;
      let chosen = candidates[candidates.length - 1];
      for (const c of candidates) {
        pick -= c.weight;
        if (pick <= 0) {
          chosen = c;
          break;
        }
      }
      indices.push(chosen.cand);
      if (chosen.isLeap) leapCount++;
      prevDir = chosen.dir;
    }

    if (failed) continue;
    if (cfg.requireLeap && leapCount === 0) continue;
    // In Harmonisch Moll mindestens einmal den erhöhten Leitton (Stufe 7 / Index 6) einbinden, wenn möglich
    if (scaleKind === "harmonicMinor" && attempt < 24 && !indices.includes(6)) continue;
    const sig = `${scaleKind}:${indices.join(",")}`;
    if (sig === history.last && attempt < 36) continue;
    history.last = sig;
    return indices;
  }

  // Sicherer musikalischer Rückfall ohne Wiederholung
  if (cfg.fallback) return cfg.fallback.slice();
  if (count === 3) return [0, 1, 2];
  if (count === 5) return [0, 2, 4, 2, 0];
  return cfg.requireLeap ? [0, 2, 4, 3] : [0, 1, 2, 1];
}

function generateSingMelodyExercise() {
  const levels = SING_MATCH_MODE_CATALOG["sing-melody"].levels;
  const lvlRaw = parseInt(state.settings.singMelodyDifficulty, 10);
  const lvl = levels.includes(lvlRaw) ? lvlRaw : 1;
  const cfg = getSingMelodyLevelConfig(lvl);
  const scaleKind = cfg.tonalities[Math.floor(Math.random() * cfg.tonalities.length)] || "major";
  const tonality = scaleKind === "major" ? "major" : "minor";
  const scale = SING_MELODY_SCALES[scaleKind] || SING_MELODY_SCALES.major;

  const degreeIndices = buildSingMelodyDegreeIndices(cfg, scaleKind);
  const minOffset = Math.min(...degreeIndices.map(i => scale[i]));
  const maxOffset = Math.max(...degreeIndices.map(i => scale[i]));

  const [voiceLo, voiceHi] = getSingMatchVoiceSpan();
  const minTonic = voiceLo - minOffset;
  const maxTonic = Math.max(minTonic, voiceHi - maxOffset);
  const tonicMidi = typeof pickSingMatchRootMidi === "function"
    ? pickSingMatchRootMidi(minTonic, maxTonic)
    : Math.round((minTonic + maxTonic) / 2);

  const keyInfo = typeof getWarmupKeyNameFromMidi === "function"
    ? getWarmupKeyNameFromMidi(tonicMidi, tonality)
    : { keyCode: "C", keyName: tonality === "minor" ? tr("c-Moll", "C Minor") : tr("C-Dur", "C Major"), preferFlat: false };

  const targetMidis = degreeIndices.map(i => tonicMidi + scale[i]);
  const targetLabels = degreeIndices.map((degIdx, pos) =>
    getKeyNoteName({ keyCode: keyInfo.keyCode, tonality }, targetMidis[pos], degIdx, true));

  state.currentKey = keyInfo.keyCode;

  return makeSingPhrase("sing-melody", lvl, getSingMelodyLevelLabel(lvl), tonicMidi, scaleKind, keyInfo, targetMidis, targetLabels);
}

function makeSingPhrase(type, lvl, levelLabel, tonicMidi, scaleKind, keyInfo, targetMidis, targetLabels) {
  const tonality = scaleKind === "major" ? "major" : "minor";
  const bars = targetMidis.map((midi, idx) => ({
    symbol: targetLabels[idx],
    label: tf("Ton {n}", "Note {n}", { n: idx + 1 }),
    short: targetLabels[idx],
    notes: [midiToNote(midi)],
    bass: null,
    midi
  }));

  const countLabel = tf("{n} Töne", "{n} Notes", { n: targetMidis.length });

  return {
    type,
    isSingMatch: true,
    isSolved: false,
    level: lvl,
    levelLabel,
    rootMidi: tonicMidi,
    targetMidi: targetMidis[targetMidis.length - 1],
    tonality,
    scaleKind,
    keyCode: keyInfo.keyCode,
    keyName: keyInfo.keyName,
    targetIndex: -1,
    targetItem: {
      key: `${type}-${lvl}`,
      label: levelLabel,
      displayMain: targetLabels.join(" – "),
      targetMidis,
      targetLabels,
      notes: targetMidis.map(midiToNote)
    },
    bars,
    choices: [],
    reviewScope: type,
    reviewKey: `L${lvl}`,
    singTask: {
      kind: "sequence",
      refMidi: targetMidis[0],
      targetMidi: targetMidis[targetMidis.length - 1],
      targetMidis,
      targetLabels,
      allowImmediateRepeats: false,
      taskMain: countLabel,
      taskLabel: levelLabel
    }
  };
}

/**
 * Formatiert eine freundliche, konkrete Phrasen-Rückmeldung (ohne Cent-Zahlen).
 * Gibt { sub, main, desc, announce } zurück.
 */
function formatSingSequenceFeedback(ex, res) {
  const total = res.totalTargets || ex?.singTask?.targetMidis?.length || 0;
  const hits = res.hitCount || 0;
  const labels = ex?.singTask?.targetLabels || [];

  if (res.status === "hit") {
    const slight = (res.notes || []).find(n => n.direction === "high" || n.direction === "low");
    const desc = slight
      ? (slight.direction === "high"
          ? tf("Ton {n} war ein Hauch zu hoch – insgesamt sauber!", "Note {n} was a touch sharp — overall spot on!", { n: slight.index + 1 })
          : tf("Ton {n} war ein Hauch zu tief – insgesamt sauber!", "Note {n} was a touch flat — overall spot on!", { n: slight.index + 1 }))
      : tr("Alle Töne sauber getroffen!", "All notes right on pitch!");
    const main = labels.join(" · ");
    return {
      sub: getPersonalizedCorrectStageSubtext(tr("GETROFFEN!", "SPOT ON!")),
      main,
      desc,
      announce: `${tr("Getroffen!", "Spot on!")} ${desc}`
    };
  }

  if (res.status === "none") {
    const main = tr("Ich habe dich nicht gehört", "I didn’t hear you");
    const desc = tr(
      "Sing etwas lauter oder näher am Gerät – und halte jeden Ton kurz.",
      "Sing a little louder or closer to the device — and hold each note briefly."
    );
    return {
      sub: tr("NICHTS GEHÖRT", "NOTHING HEARD"),
      main,
      desc,
      announce: `${main}. ${desc}`
    };
  }

  if (hits === total && res.majorExtraCount > 0) {
    const main = tr("Zusätzlicher Ton gehört", "Extra note heard");
    const desc = res.majorExtraCount === 1
      ? tf("Alle {n} Zieltöne waren da, plus 1 zusätzlicher Ton – sing nur die {n} Töne.", "All {n} target notes were there, plus 1 extra note — sing only the {n} notes.", { n: total })
      : tf("Alle {n} Zieltöne waren da, plus {k} zusätzliche Töne – sing nur die {n} Töne.", "All {n} target notes were there, plus {k} extra notes — sing only the {n} notes.", { n: total, k: res.majorExtraCount });
    return {
      sub: tr("NOCH NICHT GANZ", "NOT QUITE"),
      main,
      desc,
      announce: `${main}. ${desc}`
    };
  }

  const firstProblem = (res.notes || []).find(n => n.status !== "hit");
  const countHeadline = tf("{hits} von {total} Tönen getroffen", "{hits} of {total} notes hit", { hits, total });
  let detail = tr("Die Zielbänder helfen dir beim nächsten Versuch.", "The target bands will guide your next try.");
  if (firstProblem) {
    const idx = firstProblem.index + 1;
    if (firstProblem.status === "missing") {
      detail = tf("Ton {n} wurde ausgelassen – sing alle {total} Töne der Reihe nach.", "Note {n} was missed — sing all {total} notes in order.", { n: idx, total });
    } else if (firstProblem.nearMiss) {
      detail = firstProblem.deviation < 0
        ? tf("Ton {n} war knapp zu tief – ziele dort etwas höher.", "Note {n} was slightly too low — aim a bit higher there.", { n: idx })
        : tf("Ton {n} war knapp zu hoch – ziele dort etwas tiefer.", "Note {n} was slightly too high — aim a bit lower there.", { n: idx });
    } else {
      detail = firstProblem.deviation < 0
        ? tf("Ton {n} war zu tief – die Melodie liegt dort höher.", "Note {n} was too low — the melody sits higher there.", { n: idx })
        : tf("Ton {n} war zu hoch – die Melodie liegt dort tiefer.", "Note {n} was too high — the melody sits lower there.", { n: idx });
    }
  }
  const allClose = res.status === "partial" && hits >= Math.max(1, total - 1);
  return {
    sub: allClose ? tr("NOCH NICHT GANZ", "NOT QUITE") : tr("NOCH NICHT GANZ", "NOT QUITE"),
    main: ex.singTask?.promptKind === "start-note" ? tf("{hits}/{total} getroffen", "{hits}/{total} correct", { hits, total }) : countHeadline,
    desc: detail,
    announce: `${countHeadline}. ${detail}`
  };
}

// ---------- TUTORIAL-REZEPT (MELODIEN TREFFEN) ----------

function buildTutorialSingMelodySvg(activeKind = "overview") {
  const promptHi = activeKind === "prompt";
  const answerHi = activeKind === "answer";
  const anyHi = promptHi || answerHi;
  const pts = [
    { x: 52, y: 82, lbl: "1" },
    { x: 132, y: 58, lbl: "2" },
    { x: 212, y: 34, lbl: "3" }
  ];
  return `
    <svg class="ex-lens-svg" viewBox="0 0 264 116" role="img" aria-hidden="true" dir="ltr">
      ${pts.map(p => `
        <rect x="${p.x - 28}" y="${p.y - 11}" width="56" height="22" rx="8"
              fill="var(--sage-soft)" stroke="var(--sage-strong)" stroke-width="${answerHi ? 2 : 1.2}"
              opacity="${promptHi ? 0.3 : 0.92}"/>
      `).join("")}
      <path d="M52 82 C88 82, 96 58, 132 58 C168 58, 176 34, 212 34"
            fill="none" stroke="${promptHi ? "var(--lilac-strong)" : "var(--sage-strong)"}"
            stroke-width="3" stroke-linecap="round" opacity="${anyHi && !answerHi && !promptHi ? 0.45 : 1}"/>
      ${pts.map(p => `
        <g opacity="${anyHi && !promptHi && !answerHi ? 0.45 : 1}">
          <circle cx="${p.x}" cy="${p.y}" r="${promptHi || answerHi ? 10 : 8.5}" fill="${promptHi ? "var(--lilac-strong)" : "var(--sage-strong)"}"/>
          <text x="${p.x}" y="${p.y + 3.5}" text-anchor="middle" fill="var(--on-strong-accent)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${p.lbl}</text>
        </g>
      `).join("")}
      <text x="132" y="106" text-anchor="middle" fill="var(--raccoon-muted)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${escapeHtml(promptHi ? tr("1. Lauscher: 3 Töne", "1. Lauscher: 3 notes") : tr("2. Du singst alle 3 nach", "2. You echo all 3 notes"))}</text>
    </svg>
  `;
}

function buildCuratedSingMelodyDemoExercise() {
  const [voiceLo, voiceHi] = getSingMatchVoiceSpan();
  const baseMidi = Math.max(voiceLo, Math.min(voiceHi - 4, 60));
  const targetMidis = [baseMidi, baseMidi + 2, baseMidi + 4];
  const keyInfo = typeof getWarmupKeyNameFromMidi === "function"
    ? getWarmupKeyNameFromMidi(baseMidi, "major")
    : { keyCode: "C", keyName: tr("C-Dur", "C Major"), preferFlat: false };
  const targetLabels = targetMidis.map((m, degIdx) => getKeyNoteName({ keyCode: keyInfo.keyCode, tonality: "major" }, m, degIdx, true));
  const bars = targetMidis.map((midi, idx) => ({
    symbol: targetLabels[idx],
    label: tf("Ton {n}", "Note {n}", { n: idx + 1 }),
    short: targetLabels[idx],
    notes: [midiToNote(midi)],
    bass: null,
    midi
  }));
  return {
    type: "sing-melody",
    isSingMatch: true,
    isTutorialDemo: true,
    isSolved: false,
    singReplay: false,
    level: 1,
    levelLabel: getSingMelodyLevelLabel(1),
    rootMidi: baseMidi,
    targetMidi: targetMidis[2],
    tonality: "major",
    scaleKind: "major",
    keyCode: keyInfo.keyCode,
    keyName: keyInfo.keyName,
    targetIndex: -1,
    targetItem: {
      key: "sing-melody-demo",
      label: getSingMelodyLevelLabel(1),
      displayMain: targetLabels.join(" – "),
      targetMidis,
      targetLabels,
      notes: targetMidis.map(midiToNote)
    },
    bars,
    choices: [],
    reviewScope: "sing-melody",
    reviewKey: "L1",
    singTask: {
      kind: "sequence",
      refMidi: targetMidis[0],
      targetMidi: targetMidis[2],
      targetMidis,
      targetLabels,
      allowImmediateRepeats: false,
      taskMain: tf("{n} Töne", "{n} Notes", { n: 3 }),
      taskLabel: getSingMelodyLevelLabel(1)
    }
  };
}

const SING_MELODY_TUTORIAL_RECIPE = {
  groupId: "sing-melody",
  title: () => tr("Melodien treffen verstehen", "Understanding Sing Melodies"),
  lens: {
    ideaTitle: () => tr("Erst die Melodie hören – dann nachsingen!", "Hear the melody first — then echo it!"),
    ideaText: () => tr(
      "Lauscher spielt dir 3 bis 5 langsame Töne vor. Danach hört das Mikrofon zu, während du die ganze Tonfolge der Reihe nach nachsingst oder summst.",
      "Lauscher plays 3 to 5 slow notes. Then the microphone listens as you sing or hum the whole phrase back in order."
    ),
    ideaMascotNote: () => tr(
      "Deine Stimmlage darf gern eine Oktave tiefer oder höher sein – wichtig ist, dass du die ganze Melodie in derselben Oktave singst.",
      "Your voice can be an octave lower or higher — just keep the whole melody in the same octave."
    ),
    ideaSvg: () => buildTutorialSingMelodySvg("overview"),
    contrastTitle: () => tr("So klingt das Echo!", "Hear how the echo works!"),
    contrastHint: () => tr(
      "Hör zuerst die drei Töne von Lauscher und danach, wie dein Echo Schritt für Schritt folgt.",
      "First hear Lauscher’s three notes, then hear how your echo follows step by step."
    ),
    contrastDoneHint: () => tr(
      "Genau so! Halte jeden Ton kurz und ruhig – am Ende tippst du aufs Pad oder wartest einen Moment.",
      "Just like that! Hold each note briefly and steadily — tap the pad or pause briefly when done."
    ),
    contrastSvg: (activeId) => buildTutorialSingMelodySvg(activeId || "overview"),
    contrastOptions: () => [
      {
        id: "prompt",
        tone: "lilac",
        title: tr("1. Lauscher: 3 Töne", "1. Lauscher: 3 notes"),
        sub: tr("ruhig zuhören & merken", "listen & remember the contour"),
        play: () => {
          if (!audioEngine?.isInitialized) return;
          ["C4", "D4", "E4"].forEach((note, idx) => {
            scheduleTutorialTimer(() => audioEngine.playStep([note], 0.56, null, "interval"), idx * 680);
          });
        }
      },
      {
        id: "answer",
        tone: "sage",
        title: tr("2. Dein Echo: 1 – 2 – 3", "2. Your echo: 1 – 2 – 3"),
        sub: tr("jeden Ton kurz halten", "hold each note briefly"),
        play: () => {
          if (!audioEngine?.isInitialized) return;
          ["C4", "D4", "E4"].forEach((note, idx) => {
            scheduleTutorialTimer(() => audioEngine.playStep([note], 0.62, null, "interval"), idx * 720);
          });
        }
      }
    ],
    trickTitle: () => tr("Dein Melodie-Trick", "Your melody trick"),
    tricks: () => [
      tr("Keine Eile beim Atmen: Kurze Atempausen beenden die Aufnahme nicht – tippe aufs Mikrofon-Feld, sobald du fertig bist.", "No rush to breathe: short breaths won’t cut you off — tap the mic pad as soon as you finish."),
      tr("Jeder Ton zählt einzeln: Nach dem Versuch zeigt dir Lauscher direkt pro Ton, ob er saß oder höher bzw. tiefer liegt.", "Every note gets feedback: after your try, Lauscher shows note by note whether it matched or sits higher/lower.")
    ],
    startCta: () => tr("▶ 1× gemeinsam ausprobieren", "▶ Try 1× together")
  },
  buildCuratedExample: buildCuratedSingMelodyDemoExercise,
  guided: {
    mode: "sing-demo",
    playPrompt: (ex) => {
      if (typeof playTutorialSingPromptOnly === "function") playTutorialSingPromptOnly(ex);
    },
    extraListenAction: {
      label: () => tr("Melodie nochmal", "Replay melody"),
      onClick: (ex) => {
        if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
        if (typeof playTutorialSingPromptOnly === "function") playTutorialSingPromptOnly(ex);
      }
    },
    extraActAction: {
      label: () => tr("Melodie vorhören", "Preview melody"),
      onClick: (ex) => {
        if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
        if (typeof playTutorialSingPromptOnly === "function") playTutorialSingPromptOnly(ex);
      }
    },
    actSkipAction: {
      label: () => tr("Ohne Mikro weiter →", "Continue without mic →")
    },
    listenTitle: () => tr("Erst die 3 Töne anhören", "Hear the 3 notes first"),
    listenText: () => tr(
      "Merk dir die kleine Aufwärtsbewegung der drei Töne – gleich singst du sie Schritt für Schritt nach.",
      "Remember the gentle upward motion of the three notes — you’ll echo them step by step next."
    ),
    actTitle: () => tr("Jetzt du – sing alle 3 Töne!", "Your turn — sing all 3 notes!"),
    actText: () => tr(
      "Tippe aufs Mikrofon-Pad, sing die 3 Töne nacheinander in die Zielbänder und tippe am Ende nochmal aufs Pad – oder geh ohne Mikro weiter.",
      "Tap the mic pad, sing all 3 notes into the target bands, and tap the pad when done — or continue without a mic."
    ),
    doneTitle: () => tr("Proberunde geschafft ✓", "Practice run complete ✓"),
    doneText: () => tr(
      "Stark! Gleich starten 2 echte Aufgaben mit kleinen Stützrädern.",
      "Awesome! Next up are 2 real tasks with gentle training wheels."
    )
  },
  scaffold: {
    anchorText: () => tr("Erst zuhören, dann jeden Ton kurz halten – am Ende aufs Pad tippen oder kurz pausieren.", "Listen first, hold each note briefly — tap the pad or pause briefly when done."),
    compareAction: {
      label: () => tr("Startton", "Starting Note"),
      onClick: (ex) => {
        if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
        if (Number.isFinite(ex?.singTask?.refMidi) && audioEngine?.isInitialized) {
          audioEngine.playStep([midiToNote(ex.singTask.refMidi)], 0.95, null, "interval");
        }
      }
    },
    tipText: (ex) => tf(
      "Tipp: Sing die {n} Töne in Ruhe auf „la“ oder „mm“ und achte auf die Richtung jedes Schritts.",
      "Tip: Sing the {n} notes calmly on “la” or “mm” and follow the direction of each step.",
      { n: ex?.singTask?.targetMidis?.length || 3 }
    ),
    ahaText: () => tr("Super gesungen! Du hast die ganze Melodie sauber getroffen.", "Nicely sung! You nailed the whole melody.")
  }
};

registerExerciseMode("sing-melody", {
  generate: generateSingMelodyExercise,
  play: () => {
    if (state.currentExercise?.isSolved) generateExercise();
    startSingMatchRound({ withPrompt: true });
  },
  syncHeader: syncSingMatchExerciseHeader,
  levelLabel: getSingMelodyLevelLabel,
  tutorialGroup: "sing-melody",
  tutorialMeta: () => ({
    title: tr("So funktioniert: Melodien treffen", "How it works: Sing Melodies"),
    intro: tr(
      "Lauscher spielt dir 3 bis 5 langsame Töne vor – danach singst oder summst du die ganze Tonfolge der Reihe nach nach.",
      "Lauscher plays 3 to 5 slow notes — then you sing or hum the whole phrase back in order."
    ),
    listen: tr(
      "Hör dir die Tonfolge ruhig an und merk dir ihren Verlauf.",
      "Listen calmly to the phrase and remember its contour."
    ),
    answerPrompt: () => tr(
      "Sing alle Töne nacheinander über das Mikrofon-Pad – tippe am Ende aufs Pad, wenn du fertig bist.",
      "Sing all notes in order using the microphone pad — tap the pad when you’re done."
    )
  }),
  tutorialRecipe: SING_MELODY_TUTORIAL_RECIPE
});
