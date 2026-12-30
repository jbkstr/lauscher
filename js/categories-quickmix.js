/**
 * Lauscher • Automatischer Schnellstart („Als Nächstes“ + Einsteiger-Fallback)
 *
 * Berechnet priorisierte Übungsvorschläge aus profile.levelStats und startet sie
 * direkt aus Startseite oder Konto. Wird nach js/categories.js geladen.
 */

"use strict";

// ---------- AUTOMATISCHER SCHNELLSTART („ALS NÄCHSTES“ + EINSTEIGER-FALLBACK) ----------
// Spiegelt exakt die „Als Nächstes“-Logik aus markExerciseNodeProgress() über alle Kategorien:
// je Abschnitt (.subpage-nodes-grid) die erste nicht sichere Stufe nach der höchsten sicheren,
// sofern sie nicht gleichzeitig eine Einsteiger-„Start“-Stufe ist.
// Priorisierung (max. 3): Fokus-Kategorien zuerst, dann Aktualität des Übungsgebiets/Übungstyps
// (lastDay + Einfüge-Reihenfolge in profile.levelStats), mit sanfter Kategorie-Streuung.
// Solange noch keine Stufe „Sitzt sicher“ ist, greift der Einsteiger-Fallback mit „Start“-Übungen.
const AUTO_QUICK_MIX_MAX = 3;
const AUTO_QUICK_MIX_CATEGORY_ORDER = [
  "interval", "chords", "cadence", "rhythm", "solfege", "melody", "notation", "modes", "production"
];

function buildAutoQuickMixSequences() {
  const seqs = [];
  const pushLevels = (category, sectionId, mode, levels, extra = null) => {
    const nodes = levels.map(lvl => {
      if (mode === "cadence" || mode === "cadence-minor") {
        const pos = extra?.cadencePos === "random" ? "random" : "last";
        const key = `${mode}:${lvl}:${pos}`;
        return { key, baseKey: key, mode, level: lvl, cadencePos: pos };
      }
      if (mode === "rhythm-tap" && extra?.rhythmRead) {
        const key = `rhythm-tap-read:${lvl}`;
        return { key, baseKey: key, mode, level: lvl, rhythmRead: true };
      }
      const key = `${mode}:${lvl}`;
      return { key, baseKey: key, mode, level: lvl };
    });
    seqs.push({ category, sectionId, mode, nodes });
  };

  // Intervalle: je Spielart separate Abschnitte für Dur (1–4), Moll (6–9) und Umfang (11–13)
  ["interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone"].forEach(mode => {
    pushLevels("interval", mode, mode, [1, 2, 3, 4]);
    pushLevels("interval", mode, mode, [6, 7, 8, 9]);
    pushLevels("interval", mode, mode, [11, 12, 13]);
  });
  pushLevels("interval", "intonation", "intonation", [1, 2, 3, 4, 5]);

  // Akkorde
  ["chord-arp-up", "chord-arp-down", "interval-chords"].forEach(mode => {
    pushLevels("chords", mode, mode, [CHORD_ENTRY_LEVEL, 1, 2, 3, 4]);
    pushLevels("chords", mode, mode, [5]);
  });
  pushLevels("chords", "chord-inversions", "chord-inversions", [1, 2, 3]);
  pushLevels("chords", "chord-inversions", "chord-inversions", [4, 5, 6]);
  pushLevels("chords", "jazz-voicings", "jazz-voicings", getExerciseModeSpec("jazz-voicings").levels);
  pushLevels("chords", "chord-type-inversion", "chord-type-inversion", [1, 2, 3, 4]);
  pushLevels("chords", "midi-chord", "midi-chord", [1, 2, 3, 4]);

  // Kadenzen
  pushLevels("cadence", "major-last", "cadence", [1, 2, 3, 4], { cadencePos: "last" });
  pushLevels("cadence", "major-random", "cadence", [1, 2, 3, 4], { cadencePos: "random" });
  pushLevels("cadence", "minor-last", "cadence-minor", [1, 2, 3, 4], { cadencePos: "last" });
  pushLevels("cadence", "minor-random", "cadence-minor", [1, 2, 3, 4], { cadencePos: "random" });
  pushLevels("cadence", "major-last", "cadence", [5], { cadencePos: "last" });
  pushLevels("cadence", "major-random", "cadence", [5], { cadencePos: "random" });
  pushLevels("cadence", "minor-last", "cadence-minor", [5], { cadencePos: "last" });
  pushLevels("cadence", "minor-random", "cadence-minor", [5], { cadencePos: "random" });
  pushLevels("cadence", "modulation", "modulation", getExerciseModeSpec("modulation").levels);
  pushLevels("cadence", "major-endings", "cadence-endings", [1, 2, 3, 4]);
  pushLevels("cadence", "minor-endings", "cadence-endings-minor", [1, 2, 3, 4]);
  pushLevels("cadence", "melody-chords", "melody-chords", getExerciseModeSpec("melody-chords").levels);
  pushLevels("cadence", "jazz-progressions", "jazz-progressions", getExerciseModeSpec("jazz-progressions").levels);
  pushLevels("cadence", "cadence-dictation", "cadence-dictation", getExerciseModeSpec("cadence-dictation").levels);

  // Rhythmus
  pushLevels("rhythm", "rhythm-meter", "rhythm-meter", [1, 2, 3]);
  pushLevels("rhythm", "rhythm-dictation", "rhythm-dictation", getExerciseModeSpec("rhythm-dictation").levels);
  pushLevels("rhythm", "rhythm-tap", "rhythm-tap", [1, 2, 3, 4]);
  pushLevels("rhythm", "rhythm-tap-read", "rhythm-tap", [1, 2, 3, 4], { rhythmRead: true });
  pushLevels("rhythm", "rhythm-groove", "rhythm-groove", [1, 2, 3, 4]);

  // Solfège: Dur (1–8) & Moll (9–16)
  pushLevels("solfege", "major", "solfege", [1, 2, 3, 4, 5, 6, 7, 8]);
  pushLevels("solfege", "minor", "solfege", [9, 10, 11, 12, 13, 14, 15, 16, 18]);

  // Melodien: je Stil (steady, rhythmic, dictation) × Tonraum
  const melVariants = [
    { keyMode: "fixed", octave: "single" },
    { keyMode: "random", octave: "single" },
    { keyMode: "fixed", octave: "multi" },
    { keyMode: "random", octave: "multi" }
  ];
  ["rhythmic", "steady", "dictation"].forEach(style => {
    getExerciseModeSpec("melody").levels.forEach(range => {
      seqs.push({
        category: "melody",
        sectionId: style,
        mode: "melody",
        nodes: melVariants.map(v => {
          const baseKey = `melody:${range}:${v.keyMode}:${v.octave}`;
          return {
            key: `${baseKey}:${style}`,
            baseKey,
            mode: "melody",
            level: range,
            melodyRange: range,
            melodyKeyMode: v.keyMode,
            melodyOctaveMode: v.octave,
            melodyStyle: style
          };
        })
      });
    });
  });

  MELODY_LISTENING_MODES.forEach(mode => pushLevels("melody", mode, mode, getExerciseModeSpec(mode).levels));
  pushLevels("rhythm", "aural-pulse", "aural-pulse", getExerciseModeSpec("aural-pulse").levels);
  pushLevels("melody", "aural-features", "aural-features", getExerciseModeSpec("aural-features").levels);
  pushLevels("cadence", "aural-cadence", "aural-cadence", getExerciseModeSpec("aural-cadence").levels);
  pushLevels("melody", "jazz-phrases", "jazz-phrases", getExerciseModeSpec("jazz-phrases").levels);

  // Notenlesen & Symbole
  // (wie renderNotationCategoryPage; nur ohne Generalvorzeichen, der Schnellstart setzt die Tonart auf „ohne“)
  ["notation-treble", "notation-bass", "notation-alto", "notation-tenor", ...NOTATION_THEORY_MODES, "notation-mixed", "notation-grand", "notation-chords", "notation-chord-build", "notation-scale-build", "notation-melody-entry", "notation-symbols"].forEach(mode => {
    pushLevels("notation", mode, mode, EXERCISE_MODE_REGISTRY[mode]?.levels || [1, 2, 3, 4]);
  });

  NOTATION_BUILD_MODES.forEach(mode => {
    pushLevels("notation", "notation-build", mode, getExerciseModeSpec(mode).levels);
  });
  NOTATION_INTERVAL_MODES.forEach(mode => {
    pushLevels("notation", "notation-intervals", mode, getExerciseModeSpec(mode).levels);
  });

  // Tonleitern & Modi
  pushLevels("modes", "modes-scale", "modes-scale", [1, 2, 3]);
  pushLevels("modes", "modes-char", "modes-char", [1, 2, 3]);
  pushLevels("modes", "modes-cadence", "modes-cadence", [1, 2]);
  pushLevels("modes", "midi-scale", "midi-scale", [1, 2, 3]);

  // Produktion
  pushLevels("production", "prod-tone", "prod-tone", [1, 2, 3]);
  pushLevels("production", "prod-eq-noise", "prod-eq-noise", [1, 2, 3]);
  pushLevels("production", "prod-soundstage", "prod-soundstage", [1, 2, 3, 4]);
  pushLevels("production", "prod-eq-mix", "prod-eq-mix", [1, 2, 3, 4]);
  pushLevels("production", "prod-balance", "prod-balance", [1, 2, 3, 4]);
  pushLevels("production", "prod-reverb", "prod-reverb", [1, 2, 3, 4]);
  pushLevels("production", "prod-comp", "prod-comp", [1, 2, 3, 4]);

  return seqs;
}

const AUTO_QUICK_MIX_SEQUENCES = buildAutoQuickMixSequences();

// Einsteiger-Startpunkte (je Kategorie die primäre „Start“-Übung aus BEGINNER_EXERCISES)
const AUTO_QUICK_MIX_STARTERS = [
  { category: "interval",   sectionId: "interval-melodic", key: "interval-melodic:1", baseKey: "interval-melodic:1", mode: "interval-melodic", level: 1 },
  { category: "chords",     sectionId: "chord-arp-up",     key: `chord-arp-up:${CHORD_ENTRY_LEVEL}`, baseKey: `chord-arp-up:${CHORD_ENTRY_LEVEL}`, mode: "chord-arp-up", level: CHORD_ENTRY_LEVEL },
  { category: "cadence",    sectionId: "major-last",       key: "cadence:1:last",     baseKey: "cadence:1:last",     mode: "cadence",          level: 1, cadencePos: "last" },
  { category: "rhythm",     sectionId: "rhythm-meter",     key: "rhythm-meter:1",     baseKey: "rhythm-meter:1",     mode: "rhythm-meter",     level: 1 },
  { category: "solfege",    sectionId: "major",            key: "solfege:1",          baseKey: "solfege:1",          mode: "solfege",          level: 1 },
  { category: "melody",     sectionId: "rhythmic",         key: "melody:do-fa:fixed:single:rhythmic", baseKey: "melody:do-fa:fixed:single", mode: "melody", level: "do-fa", melodyRange: "do-fa", melodyKeyMode: "fixed", melodyOctaveMode: "single", melodyStyle: "rhythmic" },
  { category: "notation",   sectionId: "notation-treble",  key: "notation-treble:1",  baseKey: "notation-treble:1",  mode: "notation-treble",  level: 1 },
  // Nur als Fokus-Fallback, falls der Nutzer explizit Modi oder Produktion als Fokus gewählt hat
  { category: "modes",      sectionId: "modes-scale",      key: "modes-scale:1",      baseKey: "modes-scale:1",      mode: "modes-scale",      level: 1, focusOnly: true },
  { category: "production", sectionId: "prod-tone",        key: "prod-tone:1",        baseKey: "prod-tone:1",        mode: "prod-tone",        level: 1, focusOnly: true }
];

function isAutoQuickMixAllowedInExplorer(category, sectionId, node) {
  if (typeof isExplorerModeEnabled !== "function" || !isExplorerModeEnabled()) return true;
  if (typeof EXPLORER_MODE_POLICY !== "object" || !EXPLORER_MODE_POLICY) return true;
  if (EXPLORER_MODE_POLICY.hiddenCategories?.includes(category)) return false;
  const allowedSecs = EXPLORER_MODE_POLICY.allowedSections?.[category];
  if (Array.isArray(allowedSecs) && sectionId && !allowedSecs.includes(sectionId)) return false;
  if (node.mode === "melody") {
    return EXPLORER_MODE_POLICY.allowedMelodyRanges?.includes(node.melodyRange || node.level)
      && node.melodyOctaveMode !== "multi";
  }
  return isLevelWithinExplorerLimit(node.mode, node.level);
}

function getCategoryForPracticeNodeKey(nodeKey) {
  const mode = String(nodeKey || "").split(":")[0].replace(/-read$/, "");
  if (typeof MODE_CATEGORY_MAP !== "undefined" && MODE_CATEGORY_MAP[mode]) {
    return MODE_CATEGORY_MAP[mode];
  }
  return null;
}

function buildAutoQuickMixRecencyIndex(levelStats) {
  const byCategory = Object.create(null);
  const byMode = Object.create(null);
  const byKeyOrder = Object.create(null);
  if (!levelStats || typeof levelStats !== "object") {
    return { byCategory, byMode, byKeyOrder };
  }
  const keys = Object.keys(levelStats);
  keys.forEach((key, orderIdx) => {
    const rec = levelStats[key];
    if (!Array.isArray(rec) || !(rec[0] >= 1)) return;
    const lastDay = Number.isInteger(rec[2]) ? rec[2] : 0;
    const rank = { lastDay, orderIdx };
    byKeyOrder[key] = rank;
    const mode = String(key).split(":")[0].replace(/-read$/, "");
    const prevMode = byMode[mode];
    if (!prevMode || lastDay > prevMode.lastDay || (lastDay === prevMode.lastDay && orderIdx > prevMode.orderIdx)) {
      byMode[mode] = rank;
    }
    const cat = getCategoryForPracticeNodeKey(key);
    if (cat) {
      const prevCat = byCategory[cat];
      if (!prevCat || lastDay > prevCat.lastDay || (lastDay === prevCat.lastDay && orderIdx > prevCat.orderIdx)) {
        byCategory[cat] = rank;
      }
    }
  });
  return { byCategory, byMode, byKeyOrder };
}

function compareAutoQuickMixCandidates(a, b) {
  // 1. Fokus-Kategorien zuerst
  if (a.isFocused !== b.isFocused) return b.isFocused - a.isFocused;
  // 2. Aktualität: kürzlich genutztes Übungsgebiet / Übungstyp zuerst (Tag, dann zeitliche Reihenfolge)
  if (a.recencyDay !== b.recencyDay) return b.recencyDay - a.recencyDay;
  if (a.modeDay !== b.modeDay) return b.modeDay - a.modeDay;
  if (a.seqOrder !== b.seqOrder) return b.seqOrder - a.seqOrder;
  if (a.modeOrder !== b.modeOrder) return b.modeOrder - a.modeOrder;
  if (a.catOrder !== b.catOrder) return b.catOrder - a.catOrder;
  // 3. Stabile Lern-Reihenfolge der Kategorien und Abschnitte
  if (a.catRank !== b.catRank) return a.catRank - b.catRank;
  return a.seqIndex - b.seqIndex;
}

/**
 * Ermittelt bis zu maxCount (Standard: 3) automatisch vorgeschlagene Schnellstart-Übungen.
 * - Primär: Übungen, die in ihrer Kategorie mit „Als Nächstes“ markiert sind.
 * - Fallback (wenn noch keine Stufe „Sitzt sicher“ ist): „Start“-Übungen für den direkten Einstieg.
 * - Sortierung: Fokus-Kategorien bevorzugt; bei mehreren Kandidaten zusätzlich zeitlich nach
 *   zuletzt genutztem Übungsgebiet & Übungstyp (mit sanfter Streuung über Kategorien).
 */
function getAutoQuickMixSuggestions(maxCount = AUTO_QUICK_MIX_MAX) {
  const limit = Math.max(1, Math.min(AUTO_QUICK_MIX_MAX, Number(maxCount) || AUTO_QUICK_MIX_MAX));
  const profile = state?.profile || null;
  const focusedCats = typeof getFocusedHomeCategories === "function"
    ? getFocusedHomeCategories(profile)
    : new Set();
  const levelStats = profile?.levelStats || {};
  const recency = buildAutoQuickMixRecencyIndex(levelStats);
  const nextCandidates = [];

  AUTO_QUICK_MIX_SEQUENCES.forEach((seq, seqIndex) => {
    const allowedNodes = seq.nodes.filter(n => isAutoQuickMixAllowedInExplorer(seq.category, seq.sectionId, n));
    if (allowedNodes.length === 0) return;

    let lastMastered = -1;
    let seqDay = -1;
    let seqOrder = -1;
    allowedNodes.forEach((node, idx) => {
      const st = getPracticeNodeStats(node.key);
      if (st && st.solved >= 1) {
        const keyRank = recency.byKeyOrder[node.key];
        if (keyRank) {
          if (keyRank.lastDay > seqDay || (keyRank.lastDay === seqDay && keyRank.orderIdx > seqOrder)) {
            seqDay = keyRank.lastDay;
            seqOrder = keyRank.orderIdx;
          }
        }
        if (st.mastered) lastMastered = idx;
      }
    });
    if (lastMastered < 0) return;

    const nextNode = allowedNodes.slice(lastMastered + 1).find(n => {
      const st = getPracticeNodeStats(n.key);
      return !(st && st.solved >= 1 && st.mastered);
    });
    if (!nextNode || BEGINNER_EXERCISES.has(nextNode.baseKey)) return;

    const catRec = recency.byCategory[seq.category];
    const modeRec = recency.byMode[seq.mode];
    const catRankIdx = AUTO_QUICK_MIX_CATEGORY_ORDER.indexOf(seq.category);
    nextCandidates.push({
      ...nextNode,
      category: seq.category,
      sectionId: seq.sectionId,
      badgeKind: "next",
      isFocused: focusedCats.has(seq.category) ? 1 : 0,
      recencyDay: catRec ? catRec.lastDay : seqDay,
      modeDay: Math.max(seqDay, modeRec ? modeRec.lastDay : -1),
      seqOrder,
      modeOrder: modeRec ? modeRec.orderIdx : -1,
      catOrder: catRec ? catRec.orderIdx : -1,
      catRank: catRankIdx >= 0 ? catRankIdx : 99,
      seqIndex
    });
  });

  if (nextCandidates.length > 0) {
    nextCandidates.sort(compareAutoQuickMixCandidates);
    const picked = [];
    const usedCats = new Set();
    // 1. Durchlauf: je Kategorie höchstens 1 Kandidat in priorisierter Reihenfolge (Fokus + Aktualität)
    for (const cand of nextCandidates) {
      if (picked.length >= limit) break;
      if (usedCats.has(cand.category)) continue;
      usedCats.add(cand.category);
      picked.push(cand);
    }
    // 2. Durchlauf: freie Plätze mit den nächstbesten Kandidaten auffüllen
    if (picked.length < limit) {
      const pickedKeys = new Set(picked.map(p => p.key));
      for (const cand of nextCandidates) {
        if (picked.length >= limit) break;
        if (pickedKeys.has(cand.key)) continue;
        pickedKeys.add(cand.key);
        picked.push(cand);
      }
    }
    return {
      kind: "next",
      totalAvailable: nextCandidates.length,
      items: picked
    };
  }

  // Einsteiger-Fallback: noch keine sichere Stufe → passende „Start“-Übungen vorschlagen
  const starterCandidates = [];
  AUTO_QUICK_MIX_STARTERS.forEach((starter, seqIndex) => {
    const isFocused = focusedCats.has(starter.category) ? 1 : 0;
    if (starter.focusOnly && !isFocused) return;
    if (!isAutoQuickMixAllowedInExplorer(starter.category, starter.sectionId, starter)) return;
    const catRec = recency.byCategory[starter.category];
    const modeRec = recency.byMode[starter.mode];
    const keyRec = recency.byKeyOrder[starter.key];
    const catRankIdx = AUTO_QUICK_MIX_CATEGORY_ORDER.indexOf(starter.category);
    starterCandidates.push({
      ...starter,
      badgeKind: "start",
      isFocused,
      recencyDay: catRec ? catRec.lastDay : -1,
      modeDay: modeRec ? modeRec.lastDay : -1,
      seqOrder: keyRec ? keyRec.orderIdx : -1,
      modeOrder: modeRec ? modeRec.orderIdx : -1,
      catOrder: catRec ? catRec.orderIdx : -1,
      catRank: catRankIdx >= 0 ? catRankIdx : 99,
      seqIndex
    });
  });
  starterCandidates.sort(compareAutoQuickMixCandidates);
  return {
    kind: "start",
    totalAvailable: starterCandidates.length,
    items: starterCandidates.slice(0, limit)
  };
}

function formatAutoQuickMixDisplay(item) {
  if (!item) return { title: "", subtitle: "", category: "" };
  const mode = item.mode;
  let title = "";
  if ((mode === "midi-chord" || mode === "midi-scale") && typeof getMidiPlayModeTitle === "function") {
    title = getMidiPlayModeTitle(mode);
  } else if (typeof getLocalizedMixModeLabel === "function") {
    title = getLocalizedMixModeLabel(mode);
  } else {
    title = mode;
  }

  let subtitle = "";
  if (mode === "melody") {
    const rangeLbl = typeof getLevelDisplayForMix === "function"
      ? getLevelDisplayForMix("melody", item.melodyRange || item.level)
      : String(item.melodyRange || item.level);
    const keyLbl = item.melodyKeyMode === "random"
      ? tr("Zufallstonarten", "Random Keys")
      : getKeyDisplayName("C", getLocalizedMelodyRange(item.melodyRange || item.level)?.tonality);
    const octSuffix = item.melodyOctaveMode === "multi"
      ? ` • ${tr("Mehrere Okt.", "Multi-Octave")}`
      : "";
    subtitle = `${rangeLbl} • ${keyLbl}${octSuffix}`;
  } else {
    subtitle = typeof getLevelDisplayForMix === "function"
      ? getLevelDisplayForMix(mode, item.level)
      : tf("Stufe {lvl}", "Level {lvl}", { lvl: item.level });
    if ((mode === "cadence" || mode === "cadence-minor") && item.cadencePos === "random") {
      subtitle += ` • ${tr("Zufallstakt", "Random Bar")}`;
    }
    if (mode === "rhythm-tap" && item.rhythmRead) {
      subtitle += ` • ${tr("Vom Blatt", "Sight-Reading")}`;
    }
  }

  return {
    title,
    subtitle,
    category: item.category || (typeof MODE_CATEGORY_MAP !== "undefined" ? MODE_CATEGORY_MAP[mode] : "")
  };
}

/** Stufen-Schlüssel aus profile.levelStats → Anzeigename, z. B. { title: "Melodische Intervalle (Aufwärts)", level: "Stufe 3 (Dur 5–8)" } */
function describePracticeNode(nodeKey) {
  const [rawMode, rawLevel, ...options] = String(nodeKey || "").split(":");
  const rhythmRead = rawMode === "rhythm-tap-read";
  const mode = rhythmRead ? "rhythm-tap" : rawMode;
  const title = getExerciseModeLocalizedName(mode);
  if (mode === "melody") {
    const [melodyKeyMode, melodyOctaveMode, melodyStyle] = options;
    const { subtitle } = formatAutoQuickMixDisplay({ mode, melodyRange: rawLevel, melodyKeyMode, melodyOctaveMode });
    return { title, level: `${subtitle} • ${getMelodyStyleLabel(melodyStyle)}` };
  }
  const lvl = parseInt(rawLevel, 10) || 1;
  const level = formatAutoQuickMixDisplay({ mode, level: lvl, rhythmRead }).subtitle;
  const detail = isCadenceMode(mode)
    ? (options[0] === "random" ? tr("Zufallstakt", "Random Bar") : "")
    : (options[0] ? getLocalizedExerciseNotationKeyLabel(mode, lvl, options[0], true) : "");
  return { title, level: [level, detail].filter(Boolean).join(" • ") };
}

function launchAutoQuickMixItem(item, returnView = state.currentView === "home" ? "home" : "space", viewOptions = {}) {
  if (!item || !item.mode) return;
  if (typeof markSessionActivity === "function") markSessionActivity();
  const mode = item.mode;
  if (mode === "midi-chord" || mode === "midi-scale") {
    state.setMode(mode);
    if (typeof state.setMidiPlayLevel === "function") {
      state.setMidiPlayLevel(mode, item.level || 1);
    }
  } else if (mode === "rhythm-tap") {
    state.setMode(mode);
    state.setRhythmLevel(mode, item.level || 1, Boolean(item.rhythmRead));
  } else if (typeof applyModeAndLevelFromConfig === "function") {
    applyModeAndLevelFromConfig({
      mode,
      level: item.level,
      melodyRange: item.melodyRange,
      melodyKeyMode: item.melodyKeyMode,
      melodyOctaveMode: item.melodyOctaveMode,
      melodyStyle: item.melodyStyle,
      notationKeyMode: "none",
      bpm: 0
    });
    if ((mode === "cadence" || mode === "cadence-minor") && typeof state.setCadencePos === "function") {
      state.setCadencePos(item.cadencePos === "random" ? "random" : "last");
    }
  }
  state.exerciseReturnView = returnView;
  switchView("exercise", viewOptions);
}


