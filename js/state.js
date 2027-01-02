/**
 * Lauscher • AppState, AudioEngine-Instanz & Einstellungs-/Theme-/Sprach-Synchronisation
 */

"use strict";

class AppState {
  constructor() {
    this.currentView = "home"; // 'home' | 'category' | 'knowledge' | 'knowledge-detail' | 'space' | 'exercise'
    this.activeCategory = "cadence";
    this.activeCategorySection = null;
    this.activeCategorySectionTitle = "";
    this.activeKnowledgeTab = "theory";
    this.activeKnowledgeDetail = null;
    this.knowledgeTitle = "Wissen";
    this.knowledgeSub = "Theorie & Hörbeispiele";
    this.exerciseReturnView = "home";
    this.pathDayEndShown = false; // nur bis zum nächsten App-Start
    this.pathDayEnd = null;
    this.pathPracticeTime = null;   // Übezeit am Pfadschritt fürs Nachhören, nur im Arbeitsspeicher
    this.pathAfterListening = null; // läuft gerade das Nachhören: { endsAt }
    this.listeningAidShown = {};   // Hörhilfe (js/listening-aid.js) je Paar, nur bis zum nächsten App-Start
    this.listeningAidLog = {};     // je Paar die letzten Aufgaben dazu: true = zuerst verwechselt
    this.listeningAid = null;
    this.majorMinorBreak = null;   // Rat nach vielen Fehlern bei Dur und Moll (js/major-minor-break.js)
    this.answerSelection = null;   // Eigene Antwort-Auswahl { scope, keys } (js/answer-selection.js)
    this.innerHearing = null;      // „Stell dir die Quinte vor“ (js/inner-hearing.js)
    this.endingQuiz = null;        // In der Zugabe selbst heraushören (js/ending-quiz.js)
    this.endingPhrasesHeard = [];  // Phrasen, die seit dem App-Start schon dran waren
    this.pathNextHint = null; // „Schritt geschafft“ mit „Weiter“, siehe repeatLearningPathNextHint

    const initialVisual = loadVisualPrefs();

    this.settings = {
      mode: "cadence", // 'cadence' | 'interval-*' | 'solfege' | 'melody' | 'rhythm-*' | 'prod-tone' | 'prod-eq-noise'
      difficulty: 1,
      cadencePos: "last", // 'last' (Takt 4) | 'random' (zufälliger Takt 1–4)
      modulationLevel: 1,
      cadenceEndingDifficulty: 1, // Schlussarten (cadence-endings / -minor), Stufen 1–4
      intervalDifficulty: 1,
      intervalCustomRoot: "random", // "random" oder Tonklasse "0".."11"
      intervalCustomScale: "ionian", // "ionian" | "aeolian" | "harm_minor" | "mel_minor" | "dorian" | "phrygian" | "lydian" | "mixolydian" | "locrian" | "chromatic"
      intervalCustomScope: "full",   // "triad" | "lower" | "upper" | "full"
      intervalCustomPool: null,      // Optionale manuelle Intervall-Liste (mind. 2 Schlüssel)
      intervalMelodicThenHarmonic: false, // Melodische Intervalle: erst nacheinander, dann zusammen vorspielen
      chordDifficulty: 1,
      chordInversionDifficulty: 1,
      chordTypeInversionDifficulty: 1, // „Akkordtyp + Stellung“ (chord-type-inversion), Stufen 1–4
      chordRoot: "0",            // Akkordübungen: Grundton – Tonklasse 0–11 als String (Standard "0" = C, teils „Automatisch“), "C" oder "random"
      solfegeDifficulty: 1,
      solfegeCustomKey: "C",         // "C", "G", ..., "F" oder "random"
      solfegeCustomTonality: "major",// "major" | "minor"
      solfegeCustomRange: "full",    // "do-fa" | "sol-do" | "full"
      solfegeCustomOctave: "single", // "single" | "multi"
      melodyRange: "do-fa",      // MELODY_RANGE_CONFIG
      melodyKeyMode: "fixed",    // 'fixed' (C-Dur/c-Moll) | 'random' (Zufallstonarten)
      melodyOctaveMode: "single",// 'single' (1 Oktave) | 'multi' (Mehrere Oktaven)
      melodyStyle: "rhythmic",   // 'steady' (gleichlang) | 'rhythmic' (phrasiert) | 'dictation' (Ton + Rhythmus)
      melodyPulse: true,         // Dezenter Takt-Puls beim Melodie-Abspielen
      modesRootPad: true,        // Modi: Bezugsgrundton standardmäßig als Streicher-Fläche unterlegen
      modesRoot: "auto",         // Modi: Grundton – "auto" (je Stufe), "random" oder Tonklasse 0–11 als String
      rhythmTapReadMode: false,  // Rhythmus vom Blatt: Notenbild lesen & zum Metronom tappen (statt nachklopfen)
      phraseErrorLevel: 1,
      phraseFeatureLevel: 1,
      jazzVoicingLevel: 1,
      jazzProgressionLevel: 1,
      auralPulseLevel: 1,
      auralFeatureLevel: 1,
      auralCadenceLevel: 1,
      singVoiceDifficulty: 1,
      jazzPhraseLevel: 1,
      tabReadLevel: 1,
      tabEarLevel: 1,
      tabSymbolsLevel: 1,
      tabChordsLevel: 1,
      tabPlaceLevel: 1,
      tabDictationLevel: 1,
      tabInstrument: "",         // "guitar" | "bass", leer = nach dem Musiker-Profil (getTabInstrument)
      voiceListeningLevel: 1,
      cadenceDictationLevel: 1,
      melodyChordsLevel: 1,
      rhythmMeterDifficulty: 1,
      rhythmDictationDifficulty: 1,
      rhythmDictationGuided: false,
      rhythmTapDifficulty: 1,
      rhythmTapClick: true,
      rhythmTapAutoNext: initialVisual.autoNextAfterCorrect,
      rhythmDictationAutoNext: initialVisual.autoNextAfterCorrect,
      rhythmGrooveDifficulty: 1,
      prodToneDifficulty: 1,
      prodEqNoiseDifficulty: 1,
      prodSoundstageDifficulty: 1,
      prodEqMixDifficulty: 1,
      prodBalanceDifficulty: 1,
      prodReverbDifficulty: 1,
      prodCompDifficulty: 1,
      intonationDifficulty: 1,   // Intonations-Trainer (js/intonation.js), Stufen 1–5
      modesScaleDifficulty: 1,
      modesCharDifficulty: 1,
      modesCadenceDifficulty: 1,
      notationDifficulty: 1,
      notationKeyMode: "none",
      notationKeyTrainerClef: "notation-treble",
      notationKeyTrainerLevel: 2,
      notationListenOnlyPace: 50,
      singIntervalDifficulty: 1,   // „Intervalle treffen“ (gleiche Stufen wie die Intervall-Übungen, ohne „Frei“)
      singIntervalDirection: "up", // "up" | "down" | "mixed"
      singDegreeDifficulty: 1,     // „Stufen treffen“
      singSightDifficulty: 1,
      singMelodyDifficulty: 1,     // „Melodien treffen“
      singMatchAutoNext: initialVisual.autoNextAfterCorrect, // Nach einem Treffer automatisch die nächste Aufgabe vorspielen
      midiIntervalDifficulty: 1,   // „Intervalle spielen“ (MIDI)
      midiIntervalDirection: "up", // "up" | "down" | "mixed"
      midiChordDifficulty: 1,      // „Akkorde greifen“ (MIDI)
      midiScaleDifficulty: 1,      // „Tonleitern & Modi spielen“ (MIDI)
      keyMode: "fixed",
      timeSig: "4/4",
      defaultBpm: 90,
      bpm: CADENCE_DEFAULT_BPM,
      randomBpm: false,
      loop: false,
      autoNextAfterCorrect: initialVisual.autoNextAfterCorrect,
      playCorrectAnswerAudio: initialVisual.playCorrectAnswerAudio !== false,
      playWrongAnswerCompare: initialVisual.playWrongAnswerCompare !== false,
      solfegeAutoNext: initialVisual.autoNextAfterCorrect,
      melodyAutoNext: initialVisual.autoNextAfterCorrect,
      appearance: initialVisual.appearance,
      theme: initialVisual.theme,
      language: initialVisual.language,
      onboardingDone: initialVisual.onboardingDone !== false,
      explorerMode: initialVisual.explorerMode === true,
      explorerPinHash: initialVisual.explorerPinHash || ""
    };

    this.master = {
      volume: typeof loadMasterVolume === "function" ? loadMasterVolume() : 0.85,
      muted: false
    };

    this.currentKey = "C";
    this.solfegeSessionKey = "G";
    this.activeTimeSig = "4/4";
    this.activeBpm = CADENCE_DEFAULT_BPM;
    this.hasManualExerciseBpm = false;
    this.currentExercise = null;
    this.isPlaying = false;
    this.solfegeAnswered = false;
    this.melodyCompleted = false;
    this.rhythmDictationCompleted = false;
    this.rhythmTapSession = null;
    this.exerciseSolved = false;
    this.listenOnly = {
      active: false,
      token: 0,
      timerId: null,
      phase: "idle"
    };
    this.warmupReturnView = "category";
    this.warmup = {
      presetId: "full-5min",
      voiceRange: "mixed",
      soundMode: "piano-voice",
      bpm: WARMUP_DEFAULT_BPM,
      status: "idle", // 'idle' | 'running' | 'paused' | 'completed'
      stepIndex: 0,
      keyOffsetIndex: 0,
      transposeShift: 0,
      token: 0,
      timerId: null,
      tickIntervalId: null,
      singleRound: false,
      roundBpm: null,
      patternIndex: -1,
      roundStartedWallMs: 0,
      currentTonicMidi: 60,
      activeMidis: [],
      breathCueKey: "idle",
      breathCueText: "",
      vowelLabel: "",
      hintText: ""
    };
    this.metronomeReturnView = "tools";
    this.tunerReturnView = "tools";
    this.freeplayReturnView = "tools";
    this.fretboardReturnView = "tools";
    this.tunerStream = null;
    this.metronome = {
      bpm: METRONOME_DEFAULT_BPM,
      beats: getDefaultMeterBeats(4),
      subdivision: 1,
      running: false,
      activeProfileId: "metro_default_4_4",
      mix: sanitizeMetronomeMix(DEFAULT_METRONOME_MIX),
      sound: DEFAULT_METRONOME_SOUND
    };
    this.lastAnswerWasWrong = false;
    this.wrongAnswerData = null;
    this.streakState = { count: 0, activeNoticeMilestone: 0, scopeKey: null };
    this.currentQuoteIndex = -1;
    this.heroQuoteContext = null;
    this.heroQuoteRemaining = [];
    this.waveAnimFrame = null;
    this.waveResume = null;
    this.waveResizeObserver = null;
    this.circleOfFifthsState = { idx: 0, ringMode: "major", tab: "chords" };
    this.capoState = { keyIdx: 0, mode: "major", fret: 0 };
    this.capoReturnView = "tools";
    this.droneState = { pc: 0, octave: 3, voicing: "fifth", timbre: "strings", volume: 0.65 };
    this.droneReturnView = "tools";
    this.transposeState = { instrumentId: "bb-trumpet", concertKeyIdx: 0, mode: "major", keyInputSide: "concert", selectedNotePc: 0, noteDirection: "concert-to-written" };
    this.transposeReturnView = "tools";
    this.pianoGuideState = { tab: "chords", rootPc: 0, rootLetter: null, qualityId: "maj", inversion: 0, scaleId: "major", labelMode: "notes", reverseMidis: [] };
    this.pianoGuideReturnView = "tools";
    this.nashvilleState = { keyIdx: 0, mode: "major" };
    this.nashvilleReturnView = "tools";
    this.wavePaused = false;

    this.profile = loadUserProfile();
    // Klangwahl (mixer, customMixer, activePreset), siehe js/instrument-mix.js
    Object.assign(this, readInstrumentMixState(this.profile));
    this.metronome.mix = sanitizeMetronomeMix(this.profile.metronomeMix);
    this.metronome.sound = normalizeMetronomeSoundProfile(this.profile.metronomeSound);
    const initLangCfg = typeof getLanguageConfig === "function" ? getLanguageConfig(this.settings.language) : null;
    if (!this.profile.notationManual) {
      this.profile.notation = initLangCfg ? initLangCfg.defaultNotation : (this.settings.language === "en" ? "intl" : "de");
    }
    if (!this.profile.intervalNotationManual) {
      this.profile.intervalNotation = initLangCfg ? initLangCfg.defaultIntervalNotation : (this.settings.language === "en" ? "intl" : "de");
    }
    this.customThemeEditor = {
      open: false,
      slotIndex: 0,
      name: "",
      colors: sanitizeCustomThemeColors(CUSTOM_THEME_TEMPLATES["waldlichtung-light"]),
      activeRole: null,
      pickerHsv: rgbToHsv(parseCssColorToRgba("#FAF7F2")),
      livePreview: true
    };
    this.breakReminder = {
      elapsedSec: 0,
      intervalId: null,
      lastActivityWallMs: Date.now(),
      hiddenSinceWallMs: null,
      promptOpen: false,
      pausedOnBreak: false
    };
    this.resetConfirmArmed = false;
    this.appResetConfirmArmed = false;

    this.examSetupCategory = "interval";
    this.examSetupReturnCategory = null;
    this.examResultReturnView = "exam-setup";
    this.activeExamResultId = null;
    this.activeExamResultObj = null;
    this.examResultReviewFilter = "all";
    this.examHistoryShowAll = false;
    this.examHistoryClearArmed = false;
    this.examConfig = { count: 10, feedbackMode: "blind", maxReplays: 2 };
    this.exam = null;
  }

  setMode(mode) {
    this.settings.mode = mode;
    this.updateHeaderSubtext();
    this.updateQuickStartLabel();
  }

  setDifficulty(level) {
    this.settings.difficulty = parseInt(level, 10);
    this.updateHeaderSubtext();
    this.updateQuickStartLabel();
  }

  setCadenceEndingDifficulty(level) {
    const lvl = parseInt(level, 10);
    this.settings.cadenceEndingDifficulty = getExerciseModeSpec("cadence-endings").levels.includes(lvl) ? lvl : 1;
    this.updateHeaderSubtext();
    this.updateQuickStartLabel();
  }

  setCadencePos(pos) {
    this.settings.cadencePos = pos === "random" ? "random" : "last";
    this.updateHeaderSubtext();
    this.updateQuickStartLabel();
  }

  setSingMatchLevel(mode, level) {
    const key = (typeof getExerciseModeLevelSettingKey === "function" && getExerciseModeLevelSettingKey(mode))
      || (mode === "sing-degree" ? "singDegreeDifficulty" : (mode === "sing-melody" ? "singMelodyDifficulty" : "singIntervalDifficulty"));
    const levels = SING_MATCH_MODE_CATALOG[mode]?.levels || [1];
    const lvl = parseInt(level, 10);
    this.settings[key] = levels.includes(lvl) ? lvl : levels[0];
    this.updateHeaderSubtext();
    this.updateQuickStartLabel();
  }

  setMidiPlayLevel(mode, level) {
    const key = mode === "midi-chord"
      ? "midiChordDifficulty"
      : (mode === "midi-scale" ? "midiScaleDifficulty" : "midiIntervalDifficulty");
    const levels = MIDI_PLAY_MODE_CATALOG[mode]?.levels || [1];
    const lvl = parseInt(level, 10);
    this.settings[key] = levels.includes(lvl) ? lvl : levels[0];
    this.updateHeaderSubtext();
    this.updateQuickStartLabel();
  }

  setIntervalDifficulty(level) {
    this.settings.intervalDifficulty = parseInt(level, 10);
    this.updateHeaderSubtext();
    this.updateQuickStartLabel();
  }

  setChordDifficulty(level) {
    this.settings.chordDifficulty = parseInt(level, 10);
    this.updateHeaderSubtext();
    this.updateQuickStartLabel();
  }

  setChordInversionDifficulty(level) {
    this.settings.chordInversionDifficulty = parseInt(level, 10);
    this.updateHeaderSubtext();
    this.updateQuickStartLabel();
  }

  setChordTypeInversionDifficulty(level) {
    const lvl = parseInt(level, 10);
    this.settings.chordTypeInversionDifficulty = getExerciseModeSpec("chord-type-inversion").levels.includes(lvl) ? lvl : 1;
    this.updateHeaderSubtext();
    this.updateQuickStartLabel();
  }

  setSolfegeDifficulty(level) {
    this.settings.solfegeDifficulty = parseInt(level, 10) || 1;
    // Für die Stufen „Feste Zufallstonart“ (Dur 4/6, Moll 12/14): Zufällige Nicht-C-Tonart einmal würfeln und festhalten
    const cfg = getSolfegeLevelConfig(this.settings.solfegeDifficulty);
    if (cfg.keyMode === "session") {
      this.solfegeSessionKey = pickRandomNonCKey(this.solfegeSessionKey);
    }
    this.updateHeaderSubtext();
    this.updateQuickStartLabel();
  }

  setMelodyConfig(range, keyMode, octaveMode, style = null, pulse = null) {
    this.settings.melodyRange = MELODY_RANGE_CONFIG[range] ? range : "do-fa";
    this.settings.melodyKeyMode = keyMode === "random" ? "random" : "fixed";
    this.settings.melodyOctaveMode = octaveMode === "multi" ? "multi" : "single";
    if (["steady", "rhythmic", "dictation"].includes(style)) {
      this.settings.melodyStyle = style;
    }
    if (typeof pulse === "boolean") {
      this.settings.melodyPulse = pulse;
    }
    this.updateHeaderSubtext();
    this.updateQuickStartLabel();
  }

  setRhythmLevel(subMode, level, readMode = false) {
    const lvl = parseInt(level, 10) || 1;
    this.settings.mode = subMode;
    this.settings.rhythmTapReadMode = subMode === "rhythm-tap" && Boolean(readMode);
    if (subMode === "rhythm-meter") this.settings.rhythmMeterDifficulty = lvl;
    else if (subMode === "rhythm-dictation") this.settings.rhythmDictationDifficulty = lvl;
    else if (subMode === "rhythm-tap") this.settings.rhythmTapDifficulty = lvl;
    else if (subMode === "rhythm-groove") this.settings.rhythmGrooveDifficulty = lvl;
    this.updateHeaderSubtext();
    this.updateQuickStartLabel();
  }

  setIntonationLevel(level) {
    const max = typeof INTONATION_MAX_LEVEL === "number" ? INTONATION_MAX_LEVEL : 5;
    this.settings.mode = "intonation";
    this.settings.intonationDifficulty = Math.max(1, Math.min(max, parseInt(level, 10) || 1));
    this.updateHeaderSubtext();
    this.updateQuickStartLabel();
  }

  setProdLevel(subMode, level) {
    const isBandProd = typeof isBandProductionMode === "function"
      ? isBandProductionMode(subMode)
      : subMode === "prod-soundstage";
    const maxLvl = isBandProd ? 4 : 3;
    const lvl = Math.max(1, Math.min(maxLvl, parseInt(level, 10) || 1));
    this.settings.mode = subMode;
    const settingKey = typeof getExerciseModeLevelSettingKey === "function"
      ? getExerciseModeLevelSettingKey(subMode)
      : null;
    if (settingKey) this.settings[settingKey] = lvl;
    else if (subMode === "prod-tone") this.settings.prodToneDifficulty = lvl;
    else if (subMode === "prod-eq-noise") this.settings.prodEqNoiseDifficulty = lvl;
    else if (subMode === "prod-soundstage") this.settings.prodSoundstageDifficulty = lvl;
    if (isBandProd && !this.exam?.active && !this.listenOnly?.active) {
      this.settings.loop = true;
      if (typeof document !== "undefined") {
        document.getElementById("loopToggleBtn")?.classList.add("btn-active");
      }
    }
    this.updateHeaderSubtext();
    this.updateQuickStartLabel();
  }

  setModesLevel(subMode, level) {
    const maxLvl = subMode === "modes-cadence" ? 2 : 3;
    const lvl = Math.max(1, Math.min(maxLvl, parseInt(level, 10) || 1));
    this.settings.mode = subMode;
    if (subMode === "modes-scale") this.settings.modesScaleDifficulty = lvl;
    else if (subMode === "modes-char") this.settings.modesCharDifficulty = lvl;
    else if (subMode === "modes-cadence") this.settings.modesCadenceDifficulty = lvl;
    this.updateHeaderSubtext();
    this.updateQuickStartLabel();
  }

  setNotationLevel(subModeOrLevel, maybeLevel, maybeKeyMode = undefined) {
    let validMode = isNotationMode(this.settings.mode) ? this.settings.mode : "notation-treble";
    let rawLevel = maybeLevel;
    let resolvedKeyMode = maybeKeyMode;
    if (isNotationMode(subModeOrLevel)) {
      validMode = subModeOrLevel;
    } else {
      rawLevel = subModeOrLevel;
      if (resolvedKeyMode === undefined && typeof maybeLevel === "string") {
        resolvedKeyMode = maybeLevel;
      }
    }
    const maxLvl = getNotationMaxLevel(validMode);
    const lvl = Math.max(1, Math.min(maxLvl, parseInt(rawLevel, 10) || 1));
    this.settings.mode = validMode;
    this.settings[getExerciseModeLevelSettingKey(validMode)] = lvl;
    if (resolvedKeyMode !== undefined) {
      this.settings.notationKeyMode = normalizeNotationKeyMode(resolvedKeyMode);
    }
    this.updateHeaderSubtext();
    this.updateQuickStartLabel();
  }

  setNotationKeyMode(nextKeyMode) {
    this.settings.notationKeyMode = normalizeNotationKeyMode(nextKeyMode);
    this.updateHeaderSubtext();
    this.updateQuickStartLabel();
  }

  getModeSummaryText(includeCategory = true) {
    return joinJapaneseText(this.buildModeSummaryText(includeCategory));
  }

  buildModeSummaryText(includeCategory) {
    if (isCadenceEndingMode(this.settings.mode)) {
      const minorTag = isMinorCadenceEndingMode(this.settings.mode) ? ` • ${tr("Moll", "Minor")}` : "";
      const lvl = getExerciseModeCurrentLevel(this.settings.mode, this.settings);
      const names = getCadenceEndingLevelShortLabels();
      const diffText = `${formatLevelName(lvl)} (${names[lvl] || names[1]})`;
      return includeCategory
        ? `${tr("Kadenzen", "Cadences")} • ${tr("Schlussarten", "Cadence Endings")}${minorTag} • ${diffText}`
        : `${tr("Schlussarten", "Cadence Endings")} • ${diffText}${minorTag}`;
    }
    if (isCadenceMode(this.settings.mode)) {
      const minorTag = isMinorCadenceMode(this.settings.mode) ? ` • ${tr("Moll", "Minor")}` : "";
      const posShort = this.settings.cadencePos === "random"
        ? tr("Zufallstakt", "Random Bar")
        : tr("Takt 4", "Bar 4");
      const diffText = `${formatLevelName(this.settings.difficulty)} (${getCadenceLevelTag(this.settings.difficulty)})`;
      return includeCategory
        ? `${tr("Kadenzen", "Cadences")}${minorTag} • ${diffText} • ${posShort}`
        : `${posShort} • ${diffText}${minorTag}`;
    }
    if (isAuralMode(this.settings.mode) || isTabMode(this.settings.mode) || isPhraseListeningMode(this.settings.mode) || this.settings.mode === "jazz-voicings" || this.settings.mode === "jazz-progressions" || this.settings.mode === "jazz-phrases" || this.settings.mode === "melody-chords" || this.settings.mode === "cadence-dictation" || this.settings.mode === "voice-listening") {
      return getLocalizedMixModeLabel(this.settings.mode) + " · " + tf("Stufe {lvl}", "Level {lvl}", { lvl: getExerciseModeCurrentLevel(this.settings.mode, this.settings) });
    }
    if (this.settings.mode === "melody") {
      const rangeInfo = getLocalizedMelodyRange(this.settings.melodyRange || "do-fa");
      const keyLabel = this.settings.melodyKeyMode === "random" ? tr("Zufallstonart", "Random Keys") : getKeyDisplayName("C", rangeInfo.tonality);
      const octLabel = this.settings.melodyOctaveMode === "multi" ? tr("Mehrere Okt.", "Multi-Octave") : tr("1 Oktave", "1 Octave");
      const styleTag = getMelodyStyleLabel(this.settings.melodyStyle);
      if (rangeInfo.longPhrase && !includeCategory) return `${styleTag} • ${rangeInfo.label}`;
      return includeCategory
        ? `${tr("Melodien", "Melodies")} • ${styleTag} • ${rangeInfo.label} (${keyLabel}, ${octLabel})`
        : `${styleTag} • ${rangeInfo.label} • ${keyLabel}, ${octLabel}`;
    }
    if (this.settings.mode === "intonation" && typeof getIntonationSummaryText === "function") {
      return getIntonationSummaryText(includeCategory);
    }
    if (isSingMatchMode(this.settings.mode) && typeof getSingMatchSummaryText === "function") {
      return getSingMatchSummaryText(this.settings.mode, includeCategory);
    }
    if (isMidiPlayMode(this.settings.mode) && typeof getMidiPlaySummaryText === "function") {
      return getMidiPlaySummaryText(this.settings.mode, includeCategory);
    }
    if (this.settings.mode === "solfege") {
      const lvl = parseInt(this.settings.solfegeDifficulty, 10) || 1;
      const lvlText = getSolfegeLevelSummaryLabel(lvl);
      return includeCategory ? `Solfège • ${lvlText}` : lvlText;
    }
    if (this.settings.mode === "rhythm-meter") {
      const lvl = this.settings.rhythmMeterDifficulty || 1;
      const prefix = includeCategory ? tr("Rhythmus: Taktart", "Rhythm: Meter") : tr("Taktart", "Meter");
      return `${prefix} • ${formatLevelName(lvl)} (${getRhythmLevelTag("rhythm-meter", lvl) || tr("Basis", "Basics")})`;
    }
    if (this.settings.mode === "rhythm-dictation") {
      const lvl = getExerciseModeCurrentLevel("rhythm-dictation", this.settings);
      const prefix = includeCategory ? tr("Rhythmus: Diktat", "Rhythm: Dictation") : tr("Diktat", "Dictation");
      return `${prefix} • ${formatLevelName(lvl)} (${getRhythmLevelTag("rhythm-dictation", lvl) || tr("Basis", "Basics")})`;
    }
    if (this.settings.mode === "rhythm-tap") {
      const lvl = this.settings.rhythmTapDifficulty || 1;
      const lvlObj = getLocalizedRhythmTapLevel(lvl);
      const isRead = Boolean(this.settings.rhythmTapReadMode);
      const prefix = isRead
        ? (includeCategory ? tr("Rhythmus: Vom Blatt tappen", "Rhythm: Tap from Notation") : tr("Vom Blatt tappen", "Tap from Notation"))
        : (includeCategory ? tr("Rhythmus: Nachklopfen", "Rhythm: Rhythm Tap") : tr("Nachklopfen", "Rhythm Tap"));
      return `${prefix} • ${formatLevelName(lvl)} (${lvlObj?.label || tr("Puls-Anker", "Pulse Anchor")})`;
    }
    if (this.settings.mode === "rhythm-groove") {
      const lvl = this.settings.rhythmGrooveDifficulty || 1;
      const prefix = includeCategory ? tr("Rhythmus: Groove & Timing", "Rhythm: Groove & Timing") : tr("Groove & Timing", "Groove & Timing");
      return `${prefix} • ${formatLevelName(lvl)} (${getRhythmLevelTag("rhythm-groove", lvl) || tr("Basis", "Basics")})`;
    }
    if (this.settings.mode === "prod-tone") {
      const lvl = this.settings.prodToneDifficulty || 1;
      const prefix = includeCategory ? tr("Produktion: Frequenzen", "Production: Frequencies") : tr("Frequenzen", "Frequencies");
      return `${prefix} • ${formatLevelName(lvl)} (${getLocalizedProdLevelLabel("tone", lvl)})`;
    }
    if (this.settings.mode === "prod-eq-noise") {
      const names = {
        1: tr("Breiter EQ (+10 dB)", "Wide EQ (+10 dB)"),
        2: tr("Oktav-EQ (+8,5 dB)", "Octave EQ (+8.5 dB)"),
        3: tr("Chirurgisch (+7 dB)", "Surgical (+7 dB)")
      };
      const lvl = this.settings.prodEqNoiseDifficulty || 1;
      const prefix = includeCategory ? tr("Produktion: EQ im Noise", "Production: Pink Noise EQ") : tr("EQ im Noise", "Pink Noise EQ");
      return `${prefix} • ${formatLevelName(lvl)} (${names[lvl] || tr("Breiter EQ", "Wide EQ")})`;
    }
    if (this.settings.mode === "prod-soundstage") {
      const names = {
        1: tr("5 Zonen", "5 Zones"),
        2: tr("7 Zonen (Nuancen)", "7 Zones (Nuanced)"),
        3: tr("Stufenlos (Profi)", "Continuous (Pro)"),
        4: tr("3 Instrumente", "3 Instruments")
      };
      const lvl = this.settings.prodSoundstageDifficulty || 1;
      const prefix = includeCategory ? tr("Stereobild & Panorama", "Soundstage & Panorama") : tr("Stereobild & Panorama", "Soundstage & Panorama");
      return `${prefix} • ${formatLevelName(lvl)} (${names[lvl] || tr("5 Zonen", "5 Zones")})`;
    }
    if (this.settings.mode === "prod-eq-mix") {
      const lvl = this.settings.prodEqMixDifficulty || 1;
      const prefix = includeCategory ? tr("Produktion: EQ im Band-Mix", "Production: EQ in Band Mix") : tr("EQ im Band-Mix", "EQ in Band Mix");
      const lbl = typeof getProdEqMixLevelLabel === "function" ? getProdEqMixLevelLabel(lvl) : "";
      return `${prefix} • ${formatLevelName(lvl)}${lbl ? ` (${lbl})` : ""}`;
    }
    if (this.settings.mode === "prod-balance") {
      const lvl = this.settings.prodBalanceDifficulty || 1;
      const prefix = includeCategory ? tr("Produktion: Lautstärke-Balance", "Production: Volume Balance") : tr("Lautstärke-Balance", "Volume Balance");
      const lbl = typeof getProdBalanceLevelLabel === "function" ? getProdBalanceLevelLabel(lvl) : "";
      return `${prefix} • ${formatLevelName(lvl)}${lbl ? ` (${lbl})` : ""}`;
    }
    if (this.settings.mode === "prod-reverb") {
      const lvl = this.settings.prodReverbDifficulty || 1;
      const prefix = includeCategory ? tr("Produktion: Halltiefe & Raum", "Production: Reverb Depth & Space") : tr("Halltiefe & Raum", "Reverb Depth & Space");
      const lbl = typeof getProdReverbLevelLabel === "function" ? getProdReverbLevelLabel(lvl) : "";
      return `${prefix} • ${formatLevelName(lvl)}${lbl ? ` (${lbl})` : ""}`;
    }
    if (this.settings.mode === "prod-comp") {
      const lvl = this.settings.prodCompDifficulty || 1;
      const prefix = includeCategory ? tr("Produktion: Kompression & Dynamik", "Production: Compression & Dynamics") : tr("Kompression & Dynamik", "Compression & Dynamics");
      const lbl = typeof getProdCompLevelLabel === "function" ? getProdCompLevelLabel(lvl) : "";
      return `${prefix} • ${formatLevelName(lvl)}${lbl ? ` (${lbl})` : ""}`;
    }
    if (this.settings.mode === "modes-scale") {
      const lvl = this.settings.modesScaleDifficulty || 1;
      const prefix = includeCategory ? tr("Modi: Tonleitern", "Modes: Scales") : tr("Tonleitern", "Scales");
      return `${prefix} • ${formatLevelName(lvl)} (${getLocalizedModeLevelLabel("scale", lvl)})`;
    }
    if (this.settings.mode === "modes-char") {
      const lvl = this.settings.modesCharDifficulty || 1;
      const prefix = includeCategory ? tr("Modi: Charakterton", "Modes: Color Note") : tr("Charakterton", "Color Note");
      return `${prefix} • ${formatLevelName(lvl)} (${getLocalizedModeLevelLabel("char", lvl)})`;
    }
    if (this.settings.mode === "modes-cadence") {
      const lvl = this.settings.modesCadenceDifficulty || 1;
      const prefix = includeCategory ? tr("Modi: Kadenzen", "Modes: Chord Loops") : tr("Kadenzen & Akkordpendel", "Modal Chord Loops");
      return `${prefix} • ${formatLevelName(lvl)} (${getLocalizedModeLevelLabel("cadence", lvl)})`;
    }
    if (isNotationMode(this.settings.mode)) {
      if (isNotationTheoryMode(this.settings.mode)) {
        const mode = this.settings.mode;
        const level = getExerciseModeCurrentLevel(mode, this.settings);
        return (includeCategory ? getLocalizedMixModeLabel(mode) : notationTheoryTitle(mode)) + " · " + tf("Stufe {lvl}", "Level {lvl}", { lvl: level });
      }
      const isSym = isNotationSymbolsMode(this.settings.mode);
      const isStaffInterval = isNotationIntervalMode(this.settings.mode) || isNotationBuildMode(this.settings.mode);
      const maxLvl = getNotationMaxLevel(this.settings.mode);
      const lvl = Math.max(1, Math.min(maxLvl, parseInt(getExerciseModeCurrentLevel(this.settings.mode, this.settings), 10) || 1));
      const clefNames = {
        "notation-treble":  tr("Violinschlüssel", "Treble Clef"),
        "notation-bass":    tr("Bassschlüssel", "Bass Clef"),
        "notation-tenor":   getLocalizedNotationClefName("tenor"),
        "notation-alto":    tr("Altschlüssel", "Alto Clef"),
        "notation-mixed":   tr("Alle Schlüssel gemischt", "Mixed Clefs"),
        "notation-grand":   tr("Doppelsystem", "Grand Staff"),
        "notation-chord-build": chordEntryTitle(),
        "notation-scale-build": scaleEntryTitle(),
        "notation-melody-entry": melodyEntryTitle(),
        "notation-rhythm-entry": rhythmEntryTitle(),
        "notation-melody-dictation": melodyDictationTitle(),
        "notation-two-voice": twoVoiceDictationTitle(),
        "notation-chords":  tr("Akkorde lesen", "Chord Reading"),
        "notation-symbols": tr("Symbole & Spielanweisungen", "Symbols & Markings")
      };
      const lvlNames = {
        1: tr("5 Linien", "On Staff"),
        2: tr("±2 Hilfslinien", "±2 Ledgers"),
        3: tr("±3 Hilfslinien", "±3 Ledgers"),
        4: tr("3 Hilfsl. + ♯/♭", "3 Ledgers + ♯/♭")
      };
      const clefText = isStaffInterval ? getLocalizedMixModeLabel(this.settings.mode)
        : clefNames[this.settings.mode] || tr("Violinschlüssel", "Treble Clef");
      const prefix = includeCategory ? `${tr("Notation", "Notation")}: ${clefText}` : clefText;
      const keyMode = !isNotationStaffMode(this.settings.mode) ? "none" : normalizeNotationKeyMode(this.settings.notationKeyMode);
      const keyTag = keyMode !== "none" ? ` • ${getLocalizedExerciseNotationKeyLabel(this.settings.mode, lvl, keyMode, true)}` : "";
      const modeLvlLabel = getExerciseModeLevelLabel(this.settings.mode, lvl);
      const lvlText = modeLvlLabel
        || (this.settings.mode === "notation-chord-build" ? chordEntryLevelLabel(lvl) : isStaffInterval ? getNotationIntervalLevelLabel(lvl) : isSym
        ? (typeof getNotationSymbolsLevelLabel === "function" ? getNotationSymbolsLevelLabel(lvl) : String(lvl))
        : this.settings.mode === "notation-chords"
          ? getNotationChordLevelTag(lvl)
          : (this.settings.mode === "notation-grand" && typeof getNotationGrandLevelTag === "function"
            ? getNotationGrandLevelTag(lvl)
            : (lvlNames[lvl] || String(lvl))));
      return `${prefix} • ${formatLevelName(lvl)} (${lvlText})${keyTag}`;
    }
    if (isChordQualityMode(this.settings.mode)) {
      const chordDiffNames = getChordQualityLevelShortLabels();
      const chordTypeLabels = {
        "chord-arp-up":   tr("Arpeggio (Aufwärts ↗)", "Arpeggio (Ascending ↗)"),
        "chord-arp-down": tr("Arpeggio (Abwärts ↘)", "Arpeggio (Descending ↘)"),
        "interval-chords": tr("Gleichzeitiger Klang", "Simultaneous")
      };
      const lvl = this.settings.chordDifficulty || 1;
      const chordTypeLabel = includeCategory ? getLocalizedMixModeLabel(this.settings.mode) : chordTypeLabels[this.settings.mode].replace(/ (?=[↗↘])/, "\u00a0");
      if (isExerciseEntryLevel(this.settings.mode, lvl)) return `${chordTypeLabel} • ${getLevelDisplayForMix(this.settings.mode, lvl)}`;
      return `${chordTypeLabel} • ${formatLevelName(lvl)} (${chordDiffNames[lvl] || tr("Dreiklänge", "Triads")})`;
    }
    if (this.settings.mode === "chord-inversions") {
      const invDiffNames = getChordInversionLevelShortLabels();
      const lvl = this.settings.chordInversionDifficulty || 1;
      const prefix = includeCategory ? getLocalizedMixModeLabel("chord-inversions") : tr("Umkehrungen", "Inversions");
      return `${prefix} • ${formatLevelName(lvl)} (${invDiffNames[lvl] || tr("Dur-Dreiklang", "Major Triad")})`;
    }
    if (this.settings.mode === "chord-type-inversion") {
      const names = getChordTypeInversionLevelShortLabels();
      const lvl = getExerciseModeCurrentLevel("chord-type-inversion", this.settings);
      const prefix = includeCategory ? getLocalizedMixModeLabel("chord-type-inversion") : tr("Typ + Stellung", "Quality + inversion");
      return `${prefix} • ${formatLevelName(lvl)} (${names[lvl] || names[1]})`;
    }
    const intLvl = parseInt(this.settings.intervalDifficulty, 10) || 1;
    const intDiffNames = {
      1: `${formatLevelName(1)} (${tr("Einsteiger", "Beginner")})`,
      2: `${formatLevelName(2)} (${tr("Dur 1–4", "Major 1–4")})`,
      3: `${formatLevelName(3)} (${tr("Dur 5–8", "Major 5–8")})`,
      4: `${formatLevelName(4)} (${tr("Alle Dur-Intervalle", "All Major Intervals")})`,
      5: `${formatLevelName(5)} (${tr("Alle Intervalle", "All Intervals")})`,
      6: `${tr("Moll", "Minor")} 1 (${tr("Einsteiger", "Beginner")})`,
      7: `${tr("Moll", "Minor")} 2 (${tr("Moll 1–4", "Minor 1–4")})`,
      8: `${tr("Moll", "Minor")} 3 (${tr("Moll 5–8", "Minor 5–8")})`,
      9: `${tr("Moll", "Minor")} 4 (${tr("Alle Moll-Intervalle", "All Minor Intervals")})`,
      10: typeof getIntervalCustomSummaryLabel === "function"
        ? getIntervalCustomSummaryLabel(this.settings.mode)
        : tr("Eigene Tonart & Modus", "Custom Key & Mode"),
      11: tr("Bis zur Quinte", "Up to the fifth"),
      12: tr("Bis zur Oktave", "Up to the octave"),
      13: tr("Bis zur Oktave mit Tritonus", "Up to the octave with tritone")
    };
    const isMelodicMode = this.settings.mode === "interval-melodic" || this.settings.mode === "interval-melodic-down";
    const isComboActive = isMelodicMode
      && Boolean(this.settings.intervalMelodicThenHarmonic)
      && !(typeof isExplorerModeEnabled === "function" && isExplorerModeEnabled());
    const typeLabels = {
      "interval-melodic": tr("Melodisch (Aufwärts)", "Melodic (Ascending)"),
      "interval-melodic-down": tr("Melodisch (Abwärts)", "Melodic (Descending)"),
      "interval-harmonic": tr("Harmonisch", "Harmonic"),
      "interval-drone": tr("Grundton-Fläche", "Root Pad")
    };
    const baseTypeLabel = includeCategory && MIX_MODE_CATALOG[this.settings.mode]
      ? getLocalizedMixModeLabel(this.settings.mode)
      : typeLabels[this.settings.mode] || tr("Intervalle", "Intervals");
    const typeLabel = isComboActive ? `${baseTypeLabel} + ${tr("zusammen", "together")}` : baseTypeLabel;
    return `${typeLabel} • ${intDiffNames[intLvl] || intDiffNames[1]}`;
  }

  updateHeaderSubtext() {
    const el = document.getElementById("subHeaderInfo");
    const mainTitle = document.getElementById("headerMainTitle");
    if (!el || !mainTitle) return;
    // Hauptreiter (Übungen, Werkzeuge, Wissen, Konto) bekommen einen großen Titel;
    // Unterseiten und Übungen behalten die kompakte Größe für lange Titel.
    mainTitle.classList.toggle("is-main-tab-title", ["home", "tools", "knowledge", "space"].includes(this.currentView));

    if (this.currentView === "home") {
      // Startseite trägt den Markennamen
      mainTitle.textContent = "Lauscher";
      el.textContent = typeof getStaticI18nText === "function"
        ? (getStaticI18nText("app.tagline") || tr("Genauer hinhören.", "Listen a little closer."))
        : tr("Genauer hinhören.", "Listen a little closer.");
    } else if (this.currentView === "tools") {
      mainTitle.textContent = tr("Werkzeuge", "Tools");
      el.textContent = tr("Üben & Stimmen, Instrumente, Theorie-Helfer", "Practice & tuning, instruments, theory helpers");
    } else if (this.currentView === "knowledge") {
      mainTitle.textContent = tr("Wissen", "Knowledge");
      if (this.activeKnowledgeTab === "instruments") {
        el.textContent = tr("Instrumentenkunde, Besetzungen & Klangfarben", "Instrument Families, Ensembles & Timbres");
      } else if (this.activeKnowledgeTab === "articles") {
        el.textContent = tr("Hintergründe, Musikpsychologie & Praxiswissen", "Insights, Music Psychology & Practical Essays");
      } else {
        el.textContent = tr("Referenzen, Quintenzirkel, Gesang & Klang-Physik", "References, Circle of Fifths, Voice & Acoustics");
      }
    } else if (this.currentView === "knowledge-detail") {
      mainTitle.textContent = this.knowledgeTitle;
      el.textContent = this.knowledgeSub;
    } else if (this.currentView === "space") {
      mainTitle.textContent = tr("Mein Konto", "My Account");
      el.textContent = tr("Profil, Mixe & Vorlieben", "Profile, Mixes & Preferences");
    } else if (this.currentView === "category" || this.currentView === "category-help") {
      if (this.currentView === "category" && this.activeCategorySection) {
        // Pfeil nicht allein in die nächste Zeile rutschen lassen
        mainTitle.textContent = (this.activeCategorySectionTitle || getCategoryTitle(this.activeCategory)).replace(/ ([↗↘]\))/, "\u00A0$1");
        el.textContent = `${getCategoryTitle(this.activeCategory)} • ${tr("Schwierigkeitsgrad wählen", "Choose difficulty")}`;
      } else {
        mainTitle.textContent = getCategoryTitle(this.activeCategory);
        el.textContent = this.currentView === "category-help"
          ? tr("So funktioniert’s • Anleitung & Aufgaben", "How It Works • Guide & Levels")
          : (this.activeCategory === "warmup"
              ? tr("Wähle Programm & Tonumfang", "Choose routine & vocal range")
              : tr("Wähle einen Aufgabentyp", "Choose an exercise type"));
      }
    } else if (this.currentView === "paths") {
      mainTitle.textContent = tr("Lernpfade", "Learning paths");
      el.textContent = tr("Geführte Wege zu einem Ziel", "Guided routes to a goal");
    } else if (this.currentView === "path-detail" && typeof getLearningPathDetailHeader === "function") {
      const head = getLearningPathDetailHeader();
      mainTitle.textContent = head.title;
      el.textContent = head.sub;
    } else if (this.currentView === "exam-setup") {
      mainTitle.textContent = tf("{cat} • Prüfung", "{cat} • Exam", {
        cat: getCategoryTitle(this.examSetupCategory || this.activeCategory)
      });
      el.textContent = tr("Schwierigkeitsstufe & Optionen wählen", "Choose level & exam options");
    } else if (this.currentView === "exam-result") {
      const resCat = this.activeExamResultObj?.categoryKey || this.examSetupCategory || this.activeCategory;
      mainTitle.textContent = tr("Ergebnis", "Result");
      el.textContent = getCategoryTitle(resCat);
    } else if (this.currentView === "warmup") {
      const range = typeof getLocalizedWarmupVoiceRange === "function"
        ? getLocalizedWarmupVoiceRange(this.warmup?.voiceRange || "mixed")
        : null;
      mainTitle.textContent = getCategoryTitle("warmup");
      el.textContent = range ? `${range.label} · ${range.sub}` : tr("Chor-Mitte", "Choir Mid");
    } else if (this.currentView === "metronome") {
      const metro = this.metronome || {};
      const beatLen = Array.isArray(metro.beats) ? metro.beats.length : 4;
      mainTitle.textContent = tr("Metronom", "Metronome");
      // Das Tempo steht groß direkt darunter in der Kopfkarte – im Header nur die Zählzeiten
      el.textContent = tf("{n} Zählzeiten", "{n} beats", { n: beatLen });
    } else if (this.currentView === "tuner") {
      mainTitle.textContent = tr("Stimmgerät", "Tuner");
      const tp = typeof getTunerPrefs === "function" ? getTunerPrefs() : null;
      const tInst = tp ? TUNER_INSTRUMENTS[tp.instrument] : null;
      const tTun = tInst?.tunings ? tInst.tunings[tp.tuning] : null;
      el.textContent = tInst
        ? `${tr(tInst.de, tInst.en)}${tTun ? ` • ${tr(tTun.de, tTun.en)}` : ""}`
        : tr("Chromatische Tonhöhen-Anzeige", "Chromatic tuner & pitch meter");
    } else if (this.currentView === "freeplay") {
      mainTitle.textContent = tr("Freies Spiel", "Free Play");
      el.textContent = tr("Freies Ausprobieren mit Klaviatur & Klängen", "Explore notes & sounds freely");
    } else if (this.currentView === "fretboard") {
      mainTitle.textContent = tr("Griffbrett", "Fretboard");
      el.textContent = tr("Gitarren-Akkorde, Umkehrsuche & Tonleitern", "Guitar chords, reverse finder & scales");
    } else if (this.currentView === "piano-guide") {
      mainTitle.textContent = tr("Klaviatur", "Piano Guide", {
        fr: "Clavier", es: "Teclado", it: "Tastiera", nl: "Klavier", da: "Klaviatur", no: "Klaviatur", pl: "Klawiatura", cs: "Klaviatura",
        tr: "Klavye Rehberi", uk: "Клавіатура", ur: "پیانو کی بورڈ", ar: "مرجع البيانو", sv: "Klaviatur", el: "Πλήκτρα πιάνου", fi: "Koskettimisto", pt: "Teclado", ja: "ピアノガイド", ko: "건반", hu: "Billentyűzet"
      });
      el.textContent = tr("Klavier-Akkorde, Umkehrungen, Tonleitern & Rückwärtssuche", "Piano chords, inversions, scales & reverse chord finder", {
        fr: "Accords au piano, renversements, gammes & recherche inverse",
        es: "Acordes de piano, inversiones, escalas y buscador inverso",
        it: "Accordi al piano, rivolti, scale e ricerca inversa", nl: "Pianoakkoorden, omkeringen, toonladders & omgekeerd zoeken",
        da: "Klaverakkorder, omvendinger, skalaer & omvendt søg",
        no: "Pianoakkorder, omvendinger, skalaer & omvendt søk",
        pl: "Akordy fortepianowe, przewroty, skale i wyszukiwarka akordów",
        cs: "Klavírní akordy, obraty, stupnice a zpětné hledání",
        tr: "Piyano akorları, çevrimler, gamlar ve ters akor arama",
        uk: "Фортепіанні акорди, обернення, гами й пошук акорду",
        ur: "پیانو کورڈز، انورژنز، اسکیلز اور الٹا کورڈ تلاش کنندہ",
        ar: "تآلفات البيانو والانقلابات والسلالم والتعرّف العكسي",
        sv: "Pianoackord, omvändningar, skalor och omvänd ackordsökning",
        el: "Συγχορδίες πιάνου, αναστροφές, κλίμακες και αντίστροφη αναζήτηση",
        fi: "Pianosoinnut, käännökset, asteikot ja sointujen tunnistus",
        pt: "Acordes de piano, inversões, escalas e identificador de acordes",
        ja: "ピアノコード、転回形、音階、コードの逆引き",
        ko: "피아노 코드, 자리바꿈, 음계, 코드 찾기",
        hu: "Zongoraakkordok, fordítások, skálák és akkordkereső"
      });
    } else if (this.currentView === "circle") {
      mainTitle.textContent = tr("Quintenzirkel", "Circle of Fifths");
      el.textContent = tr("Interaktives Klangrad, Akkorde, Vorzeichen & Modulation", "Interactive key wheel, chords, key signatures & modulation");
    } else if (this.currentView === "capo") {
      mainTitle.textContent = tr("Kapodaster-Übersetzer", "Capo Translator");
      el.textContent = tr("Klingende Tonart, Kapo-Bund & Greif-Formen direkt umrechnen", "Convert sounding key, capo fret & chord shapes instantly");
    } else if (this.currentView === "drone") {
      mainTitle.textContent = tr("Bordun & Stimmton", "Drone & Reference Tone", {
        fr: "Bourdon & Diapason", es: "Bordón y Tono de referencia", it: "Bordone e Nota di riferimento", nl: "Bourdon & stemtoon", da: "Bordun & referencetone", no: "Bordun & referansetone",
        pl: "Burdon i Kamerton",
        cs: "Bordun a ladicí tón", tr: "Dem Sesi & Referans Ton", uk: "Бурдон і Камертон",
        ur: "ڈرون اور حوالہ سُر", ar: "البوردون والنغمة المرجعية", sv: "Bordun och stämton", el: "Ισοκράτης και τόνος αναφοράς", fi: "Borduna ja viritysääni", pt: "Bordão e nota de referência", ja: "ドローンと基準音", ko: "지속음과 기준음", hu: "Bordun és hangolóhang"
      });
      el.textContent = tr("Dauerhafter Grundton, reine Quinte & Kammerton zum Üben", "Continuous root drone, pure fifth & A4 tuning reference for practice", {
        fr: "Fondamentale continue, quinte juste & diapason A4 pour pratiquer",
        es: "Tónica continua, quinta justa y afinación La4 para practicar",
        it: "Fondamentale continua, quinta giusta e diapason La4 per esercitarti", nl: "Doorlopende grondtoon, reine kwint & kamertoon om te oefenen",
        da: "Vedvarende grundtone, ren kvint & kammertone A4 til øvning",
        no: "Vedvarende grunntone, ren kvint & kammertone A4 til øving",
        pl: "Ciągły dźwięk podstawowy, czysta kwinta i strój A4 do ćwiczeń",
        cs: "Trvalý základní tón, čistá kvinta a komorní a ke cvičení",
        tr: "Çalışma için kesintisiz kök ses, tam beşli ve A4 referans ayarı",
        uk: "Безперервний основний тон, чиста квінта й камертон A4 для занять",
        ur: "مشق کے لیے مسلسل بنیادی سُر، خالص ففتھ اور A4 حوالہ پِچ",
        ar: "نغمة أساسية مستمرة وخامسة نقية وتردد A4 للتدريب والعزف",
        sv: "Ihållande grundton, ren kvint och kammarton A4 för övning",
        el: "Συνεχής θεμέλιος, καθαρή πέμπτη και Λα4 αναφοράς για εξάσκηση",
        fi: "Jatkuva perussävel, puhdas kvintti ja viritysääni A4 harjoittelun tueksi",
        pt: "Tônica contínua, quinta justa e Lá (A4) de referência para praticar",
        ja: "主音のドローン、純正5度、A4の基準音で練習をサポート",
        ko: "연습할 때 쓰는 으뜸음 지속음, 순정5도, 기준음",
        hu: "Folyamatos alaphang, tiszta kvint és kamarahang a gyakorláshoz"
      });
    } else if (this.currentView === "transpose") {
      mainTitle.textContent = tr("Transponierende Instrumente", "Transposing Instruments", {
        fr: "Instruments transpositeurs", es: "Instrumentos transpositores", it: "Strumenti traspositori", nl: "Transponerende instrumenten", da: "Transponerende instrumenter", no: "Transponerende instrumenter",
        pl: "Instrumenty transponujące",
        cs: "Transponující nástroje", tr: "Transpoze Enstrümanlar", uk: "Транспонуючі інструменти",
        ur: "ٹرانسپوزنگ ساز", ar: "الآلات المحوِّلة للمقام", sv: "Transponerande instrument", el: "Μεταφερόμενα όργανα", fi: "Transponoivat soittimet", pt: "Instrumentos transpositores", ja: "移調楽器", ko: "이조 악기", hu: "Transzponáló hangszerek"
      });
      el.textContent = tr("Konzert- & Noten-Tonart für B-, Es-, F-, A- & G-Instrumente", "Concert & written keys for B♭, E♭, F, A & G instruments", {
        fr: "Tonalité réelle & écrite pour instruments en Si♭, Mi♭, Fa, La & Sol",
        es: "Tonalidad real y escrita para instrumentos en Si♭, Mi♭, Fa, La y Sol",
        it: "Tonalità reale e scritta per strumenti in Si♭, Mi♭, Fa, La e Sol", nl: "Klinkende & genoteerde toonsoort voor B♭-, E♭-, F-, A- & G-instrumenten",
        da: "Klingende & noteret toneart for B-, Es-, F-, A- & G-instrumenter",
        no: "Klingende & notert toneart for B-, Ess-, F-, A- & G-instrumenter",
        pl: "Tonacja koncertowa i zapisana dla instrumentów B, Es, F, A i G",
        cs: "Znějící a psaná tónina pro nástroje in B, Es, F, A a G",
        tr: "Si♭, Mi♭, Fa, La ve Sol enstrümanlar için konser & yazılı ton çevirici",
        uk: "Концертна й нотна тональність для інструментів B♭, E♭, F, A та G",
        ur: "B♭، E♭، F، A اور G سازوں کے لیے کنسرٹ اور لکھی گئی کی",
        ar: "تحويل المقام الفعلي والمكتوب لآلات Si♭ وMi♭ وFa وLa وSol",
        sv: "Klingande och noterad tonart för instrument i B♭, E♭, F, A och G",
        el: "Πραγματική και γραμμένη τονικότητα για όργανα σε Σι♭, Μι♭, Φα, Λα και Σολ",
        fi: "Soiva ja kirjoitettu sävellaji B-, Es-, F-, A- ja G-vireisille soittimille",
        pt: "Tonalidade real e escrita para instrumentos em Si♭, Mi♭, Fá, Lá e Sol",
        ja: "B♭、E♭、F、A、G管の実音の調と記譜の調",
        ko: "B♭, E♭, F, A, G조 악기의 실음 조성과 기보 조성",
        hu: "Hangzó és írott hangnem B-, Esz-, F-, A- és G-hangszerekhez"
      });
    } else if (this.currentView === "nashville") {
      mainTitle.textContent = tr("Nashville-Zahlensystem", "Nashville Number System");
      el.textContent = tr("Tonarten-Diagramm & 12-Tonarten-Matrix", "Key diagram & 12-key matrix");
    } else if (this.currentView === "exercise" && this.exam?.active) {
      const curQ = Math.min((this.exam.currentIdx || 0) + 1, this.exam.totalQuestions || 1);
      const presetMeta = typeof getExamPresetById === "function" ? getExamPresetById(this.exam.categoryKey, this.exam.levelId) : null;
      const levelLbl = presetMeta ? (getExamPresetTitleText(presetMeta)) : "";
      mainTitle.textContent = this.exam.isMixed
        ? getLocalizedExamModeName(this.exam.plan[this.exam.currentIdx] || this.settings.mode)
        : tf("Prüfung: {cat}", "Exam: {cat}", { cat: getCategoryTitle(this.exam.categoryKey) });
      el.textContent = `${levelLbl ? `${levelLbl} • ` : ""}${tf("Frage {n} / {tot}", "Question {n} / {tot}", { n: curQ, tot: this.exam.totalQuestions })}`;
    } else if (this.currentView === "exercise" && this.dailyRound?.active && typeof getDailyRoundHeaderText === "function") {
      // Tagesrunde: Teil & Fortschritt statt der Stufen-Zusammenfassung
      mainTitle.textContent = getCategoryTitle(getCategoryForMode(this.settings.mode));
      el.textContent = getDailyRoundHeaderText();
    } else if (this.currentView === "exercise" && this.practiceMix?.active && typeof getPracticeMixHeaderText === "function") {
      // Eigener Übe-Mix: Schritt & Aufgaben/Restzeit
      mainTitle.textContent = getCategoryTitle(getCategoryForMode(this.settings.mode));
      el.textContent = getPracticeMixHeaderText();
    } else if (this.currentView === "exercise" && typeof getLearningPathHeaderText === "function" && getLearningPathHeaderText()) {
      // Lernpfad-Schritt: Pfad, Etappe & Schritt statt der Stufen-Zusammenfassung
      mainTitle.textContent = getCategoryTitle(getCategoryForMode(this.settings.mode));
      el.textContent = getLearningPathHeaderText();
    } else {
      mainTitle.textContent = getCategoryTitle(getCategoryForMode(this.settings.mode));
      el.textContent = this.getModeSummaryText(false);
    }
    // Fenstertitel, Name der Ansicht & Fokus nach einem Seitenwechsel (js/a11y-focus.js)
    if (typeof syncPageIdentity === "function") syncPageIdentity();
  }

  // Weiterüben-Zeile der Startseite (#quickStartBtn): nennt die Übung, mit der es weitergeht.
  // Vor der ersten Übung heißt sie „Dein Einstieg“ und zeigt den ersten Schritt des aktiven Lernpfads (getHomeFirstPathStep
  // in js/learning-paths.js), ohne Pfad den Startpunkt aus applyHomeFreshStartSuggestion (js/profile.js).
  updateQuickStartLabel({ nextQuote = false } = {}) {
    if (typeof document === "undefined") return;
    const isFirstStart = this.profile?.hasPracticed === false;
    const setStaticText = (el, key) => {
      if (!el) return "";
      el.setAttribute("data-i18n", key);
      const text = typeof getStaticI18nText === "function" ? getStaticI18nText(key) : null;
      if (text) el.textContent = text;
      return el.textContent || "";
    };
    const labelText = setStaticText(document.getElementById("quickStartLabel"), isFirstStart ? "home.firstStart" : "home.continue");
    setStaticText(document.getElementById("quickStartKicker"), isFirstStart ? "home.firstStartKicker" : "home.continueKicker");

    const titleEl = document.getElementById("quickStartTitle");
    const subEl = document.getElementById("quickStartSub");
    if (!titleEl || !subEl) return;
    let title = "";
    let sub = "";
    let pathStep;
    try {
      pathStep = getHomeFirstPathStep()?.step;
      title = pathStep ? getLearningPathStepTitle(pathStep) : getCategoryTitle(getCategoryForMode(this.settings.mode));
      sub = pathStep ? getLearningPathStepSub(pathStep) : this.getModeSummaryText(false);
    } catch (_) {
      // Übungs-Kataloge noch nicht geladen: Zeile bleibt bis zum nächsten Aufruf unverändert
      return;
    }
    const firstText = getHomeFirstStepText(pathStep);
    if (firstText) [title, sub] = firstText;
    // Bei Artikel oder Prüfung gibt es keinen Übungsmodus für den Hörtipp.
    if (this.currentView === "home" && typeof renderHeroQuote === "function") {
      renderHeroQuote(pathStep ? pathStep.mode || "" : this.settings.mode, isFirstStart, nextQuote);
    }
    titleEl.textContent = title;
    subEl.textContent = sub;
    subEl.classList.toggle("hidden", !sub);
    const btn = document.getElementById("quickStartBtn");
    if (btn) {
      const action = labelText.replace(/^[▶\s]+/, "").trim();
      const kicker = document.getElementById("quickStartKicker")?.textContent;
      btn.setAttribute("aria-label", [kicker, title, sub, action].filter(Boolean).join(" – "));
    }
    if (typeof scheduleAndroidWidgetSync === "function") scheduleAndroidWidgetSync();
  }
}

const state = new AppState();

function getCustomThemeEntry(themeId) {
  if (!CUSTOM_THEME_SLOT_IDS.includes(themeId)) return null;
  const slots = typeof state !== "undefined" ? state?.profile?.customThemes : null;
  if (!Array.isArray(slots)) return null;
  return slots.find(item => item && item.id === themeId) || null;
}

function getActivePaletteMeta() {
  const theme = ALL_VALID_THEMES.includes(state.settings.theme) ? state.settings.theme : "waldlichtung";
  const customEntry = getCustomThemeEntry(theme);
  if (customEntry?.paletteMeta) {
    return customEntry.paletteMeta;
  }
  const effective = (theme === "metal" || theme === "mitternacht" || theme === "klangkosmos") ? "dark" : resolveEffectiveAppearance(state.settings.appearance);
  const entry = THEME_PALETTE_META[theme] || THEME_PALETTE_META.waldlichtung;
  return entry[effective] || entry.light;
}

/** Zeile „Themes für Farbsehschwächen“ in den App-Einstellungen: nennt das aktive Theme, sonst die Kurzbeschreibung. */
function syncColorVisionSettingsRow(theme) {
  if (typeof document === "undefined") return;
  const active = COLOR_VISION_THEMES.find(item => item.id === theme);
  const activeEl = document.getElementById("settingsColorVisionActive");
  if (activeEl) {
    activeEl.textContent = active ? tf("Aktiv: {name}", "Active: {name}", { name: getStaticI18nText(active.nameKey) || "" }) : "";
    activeEl.classList?.toggle("hidden", !active);
  }
  document.getElementById("settingsColorVisionSub")?.classList?.toggle("hidden", Boolean(active));
  document.getElementById("settingsColorVisionRow")?.classList?.toggle("is-theme-active", Boolean(active));
}

function applyThemeAndAppearance() {
  const appearance = VALID_APPEARANCES.includes(state.settings.appearance) ? state.settings.appearance : "system";
  let theme = ALL_VALID_THEMES.includes(state.settings.theme) ? state.settings.theme : "waldlichtung";
  let customEntry = getCustomThemeEntry(theme);
  if (CUSTOM_THEME_SLOT_IDS.includes(theme) && !customEntry) {
    theme = "waldlichtung";
    saveVisualPrefs(appearance, theme, state.settings.language);
  }
  if (typeof isThemeAllowedInExplorer === "function" && !isThemeAllowedInExplorer(theme)) {
    theme = "waldlichtung";
    saveVisualPrefs(appearance, theme, state.settings.language);
  }
  if (typeof getBonusThemeLockInfo === "function") {
    const activeBonus = getBonusThemeLockInfo(theme);
    if (activeBonus.isBonus && !activeBonus.unlocked) {
      theme = "waldlichtung";
      saveVisualPrefs(appearance, theme, state.settings.language);
    }
  }
  const effective = customEntry
    ? (customEntry.isDark ? "dark" : "light")
    : ((theme === "metal" || theme === "mitternacht" || theme === "klangkosmos") ? "dark" : resolveEffectiveAppearance(appearance));

  state.settings.appearance = appearance;
  state.settings.theme = theme;

  if (customEntry) {
    applyCustomThemeCssVars(customEntry);
  } else {
    clearCustomThemeCssVars();
  }

  if (typeof document !== "undefined" && document.documentElement) {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.setAttribute("data-appearance", effective);
    if (theme.startsWith("cvd-")) {
      const cvdLink = document.querySelector?.('link[rel="stylesheet"][data-theme-css="cvd"]');
      if (cvdLink && cvdLink.media !== "all") cvdLink.media = "all";
    } else if (theme === "tuttifrutti") {
      const tfLink = document.querySelector?.('link[rel="stylesheet"][data-theme-css="tuttifrutti"]');
      if (tfLink && tfLink.media !== "all") tfLink.media = "all";
    }
  }
  if (theme === "metal" && typeof loadMascotMetalBundle === "function") {
    loadMascotMetalBundle();
  }
  if (typeof refreshAllVisibleMascotsForTheme === "function") {
    refreshAllVisibleMascotsForTheme();
  }
  if (typeof invalidateSingMatchColors === "function") {
    invalidateSingMatchColors();
    if (state.currentView === "exercise" && typeof isSingMatchExercise === "function" && isSingMatchExercise(state.currentExercise) && typeof drawSingMatchTrace === "function") {
      drawSingMatchTrace();
    }
  }

  if (state.wavePaused) state.waveResume?.();
  const activeMeta = customEntry?.paletteMeta || (THEME_PALETTE_META[theme] || THEME_PALETTE_META.waldlichtung)[effective];
  const metaEl = typeof document !== "undefined" ? document.getElementById("metaThemeColor") : null;
  if (metaEl && activeMeta) {
    metaEl.setAttribute("content", activeMeta.bg);
  }
  if (typeof syncNativeSystemBars === "function") {
    syncNativeSystemBars(effective);
  }

  if (typeof document !== "undefined" && typeof document.querySelectorAll === "function") {
    document.querySelectorAll("button[data-appearance]").forEach(btn => {
      const btnVal = btn.dataset?.appearance
        || btn.getAttribute?.("data-appearance");
      const isSelected = btnVal === appearance;
      btn.classList?.toggle("active", isSelected);
      btn.setAttribute?.("aria-pressed", String(isSelected));
    });

    const builtInEffective = resolveEffectiveAppearance(appearance);
    document.querySelectorAll("[data-theme-choice]").forEach(card => {
      const cardTheme = card.dataset?.themeChoice;
      const bonusInfo = typeof getBonusThemeLockInfo === "function" ? getBonusThemeLockInfo(cardTheme) : { isBonus: false, unlocked: true };
      const isLocked = Boolean(bonusInfo.isBonus && !bonusInfo.unlocked);
      const isSelected = !isLocked && cardTheme === theme;
      card.classList?.toggle("active", isSelected);
      card.classList?.toggle("is-bonus-locked", isLocked);
      card.setAttribute?.("aria-pressed", String(isSelected));
      if (isLocked) {
        card.setAttribute?.("aria-disabled", "true");
      } else {
        card.removeAttribute?.("aria-disabled");
      }

      const statusEl = typeof card.querySelector === "function" ? card.querySelector(".theme-status") : null;
      if (statusEl) {
        if (isLocked) {
          statusEl.textContent = bonusInfo.lockText;
        } else {
          statusEl.textContent = isSelected ? tr("Aktiv", "Active") : "";
        }
      }

      const customCard = getCustomThemeEntry(cardTheme);
      const cardPalette = customCard?.paletteMeta || (THEME_PALETTE_META[cardTheme] || THEME_PALETTE_META.waldlichtung)[(cardTheme === "metal" || cardTheme === "mitternacht" || cardTheme === "klangkosmos") ? "dark" : builtInEffective];
      if (cardPalette && typeof card.querySelectorAll === "function") {
        card.querySelectorAll("[data-swatch]").forEach(dot => {
          const idx = parseInt(dot.dataset?.swatch, 10);
          if (!Number.isNaN(idx) && cardPalette.swatches[idx] && dot.style) {
            dot.style.backgroundColor = cardPalette.swatches[idx];
          }
        });
      }
    });
  }

  syncColorVisionSettingsRow(theme);
  if (typeof renderCustomThemeSlots === "function") {
    renderCustomThemeSlots();
  }
  if (typeof renderSettingsCustomThemes === "function") {
    renderSettingsCustomThemes();
  }
  if (typeof scheduleAndroidWidgetSync === "function") {
    scheduleAndroidWidgetSync();
  }
}

function setAppearancePreference(nextAppearance) {
  state.settings.appearance = VALID_APPEARANCES.includes(nextAppearance) ? nextAppearance : "system";
  if (CUSTOM_THEME_SLOT_IDS.includes(state.settings.theme)) {
    state.settings.theme = "waldlichtung";
  }
  saveVisualPrefs(state.settings.appearance, state.settings.theme, state.settings.language);
  applyThemeAndAppearance();
}

function setThemePreference(nextTheme) {
  if (typeof isThemeAllowedInExplorer === "function" && !isThemeAllowedInExplorer(nextTheme)) {
    return;
  }
  if (typeof getBonusThemeLockInfo === "function") {
    const bonusInfo = getBonusThemeLockInfo(nextTheme);
    if (bonusInfo.isBonus && !bonusInfo.unlocked) {
      if (typeof showAppToast === "function") {
        showAppToast(bonusInfo.needMoreText, "info", 3200);
      }
      return;
    }
  }
  const valid = ALL_VALID_THEMES.includes(nextTheme)
    && (!CUSTOM_THEME_SLOT_IDS.includes(nextTheme) || Boolean(getCustomThemeEntry(nextTheme)));
  state.settings.theme = valid ? nextTheme : "waldlichtung";
  saveVisualPrefs(state.settings.appearance, state.settings.theme, state.settings.language);
  applyThemeAndAppearance();
}

function syncLanguageControls(lang = state?.settings?.language || "de") {
  const active = typeof normalizeAppLanguage === "function" ? normalizeAppLanguage(lang) : "de";
  if (typeof syncLanguageSelectOptions === "function") {
    syncLanguageSelectOptions(active);
  } else {
    const selectEl = document.getElementById("languageSelect");
    if (selectEl && selectEl.value !== active) {
      selectEl.value = active;
    }
  }
  if (typeof renderSettingsLanguageDropdown === "function") {
    renderSettingsLanguageDropdown(active);
  }
}

/**
 * Zeichnet die Ansichten neu, die Wissenstexte zeigen – nach dem Nachladen einer Wissens-Sprache
 * (ensureKnowledgeLanguageLoaded in knowledge.js). Nur wenn die Sprache noch aktiv ist.
 */
function refreshKnowledgeDependentViews(loadedLang) {
  if (loadedLang && state.settings.language !== loadedLang) return;
  if (typeof renderKnowledgeHub === "function") renderKnowledgeHub();
  if (state.currentView === "category-help") {
    openCategoryHelpPage(state.activeCategory, { refreshOnly: true });
  } else if (state.currentView === "path-detail" && typeof renderLearningPathDetailView === "function") {
    // Artikel-Titel der Schritte kommen aus dem Wissens-Paket der Sprache
    renderLearningPathDetailView();
  } else if (state.currentView === "circle" && typeof renderCircleOfFifthsView === "function") {
    renderCircleOfFifthsView();
  } else if (state.currentView === "knowledge-detail" && state.activeKnowledgeDetail) {
    if (state.activeKnowledgeDetail.kind === "article") {
      openKnowledgeArticle(state.activeKnowledgeDetail.id, { refreshOnly: true });
    } else {
      openKnowledgeRef(state.activeKnowledgeDetail.key, { refreshOnly: true });
    }
    // Das Wissenspaket kann erst nach dem UI-Paket eintreffen. Der Titel
    // stammt dann noch aus der englischen Ersatzfassung.
    state.updateHeaderSubtext();
  }
}

function requestKnowledgeLanguage(lang) {
  if (typeof ensureKnowledgeLanguageLoaded === "function") {
    ensureKnowledgeLanguageLoaded(lang, refreshKnowledgeDependentViews);
  }
}

function requestI18nLanguage(lang) {
  if (typeof ensureI18nLanguageLoaded === "function") {
    ensureI18nLanguageLoaded(lang, (loadedLang) => {
      if (state.settings.language === loadedLang) {
        refreshLanguageDependentUI(loadedLang);
      }
    });
  }
}

function refreshLanguageDependentUI(lang) {
  if (typeof applyStaticDomLanguage === "function") {
    applyStaticDomLanguage(lang);
  }
  syncLanguageControls(lang);
  syncAnswerSoundToggleUI();
  syncBreakReminderControls();
  if (typeof rescheduleLocalRemindersIfEnabled === "function") rescheduleLocalRemindersIfEnabled();
  syncPianoSoundControls();
  if (typeof syncAllMidiUI === "function") syncAllMidiUI();
  applyThemeAndAppearance();

  const muteBtn = document.getElementById("masterMuteToggle");
  if (muteBtn) {
    muteBtn.textContent = state.master.muted ? tr("Stumm", "Muted") : tr("An", "On");
    muteBtn.title = state.master.muted ? tr("Ton einschalten", "Unmute Audio") : tr("Stummschalten", "Mute Audio");
  }

  if (typeof refreshTempoDisplays === "function") refreshTempoDisplays();
  if (state.settings.randomBpm) {
    const inlineBpmVal = document.getElementById("inlineBpmVal");
    if (inlineBpmVal) inlineBpmVal.textContent = tr("Zufall", "Random");
  }

  renderHomeProfileGreeting();
  // Willkommens-Assistent: per JS erzeugte Texte (Fortschritt, Instrumente, Schwerpunkte, Lernpfade) nach dem
  // Nachladen des Sprachpakets neu beschriften
  if (typeof isWelcomeOnboardingOpen === "function" && isWelcomeOnboardingOpen()) {
    if (typeof renderWelcomeProgress === "function") renderWelcomeProgress();
    if (typeof renderWelcomeProfileStep === "function") renderWelcomeProfileStep();
    if (typeof renderWelcomeFocusStep === "function") renderWelcomeFocusStep();
    renderWelcomeSharedStep();
    renderWelcomeHomeworkStep();
  }
  refreshSharedSettingsUI();
  renderDeviceSync();
  renderHomeQuickMixBar();
  state.updateQuickStartLabel();
  if (typeof renderKnowledgeHub === "function") renderKnowledgeHub();
  renderProfileAccountView();
  populateMixCreatorControls({ forceRepopulate: true });

  if (state.currentView === "category") {
    openCategoryPage(state.activeCategory, { sectionId: state.activeCategorySection, refreshOnly: true });
  } else if (state.currentView === "category-help") {
    openCategoryHelpPage(state.activeCategory, { refreshOnly: true });
  } else if ((state.currentView === "paths" || state.currentView === "path-detail") && typeof refreshLearningPathSurfaces === "function") {
    refreshLearningPathSurfaces();
  } else if (state.currentView === "exam-setup") {
    openExamSetupPage(state.examSetupCategory, { refreshOnly: true });
  } else if (state.currentView === "exam-result" && typeof renderExamResultView === "function") {
    renderExamResultView();
  } else if (state.currentView === "circle" && typeof renderCircleOfFifthsView === "function") {
    renderCircleOfFifthsView();
  } else if (state.currentView === "capo" && typeof renderCapoView === "function") {
    renderCapoView();
  } else if (state.currentView === "drone" && typeof renderDroneView === "function") {
    renderDroneView();
  } else if (state.currentView === "transpose" && typeof renderTransposeView === "function") {
    renderTransposeView();
  } else if (state.currentView === "piano-guide" && typeof renderPianoGuideView === "function") {
    renderPianoGuideView();
  } else if (state.currentView === "nashville" && typeof renderNashvilleView === "function") {
    renderNashvilleView();
  } else if (state.currentView === "knowledge-detail" && state.activeKnowledgeDetail) {
    if (state.activeKnowledgeDetail.kind === "article") {
      openKnowledgeArticle(state.activeKnowledgeDetail.id, { refreshOnly: true });
    } else {
      openKnowledgeRef(state.activeKnowledgeDetail.key, { refreshOnly: true });
    }
  }

  if (state.currentExercise) {
    refreshExerciseLocalization(state.currentExercise);
    if (state.currentView === "exercise") {
      renderUI();
    }
  } else {
    updatePlayButtonUI(state.isPlaying);
    if (typeof renderStageStreakUI === "function") renderStageStreakUI();
  }

  if (state.exam?.active && state.currentView === "exercise") {
    renderExamStatusBar();
  }

  if (typeof renderWarmupView === "function" && state.currentView === "warmup") {
    renderWarmupView();
  }
  if (typeof renderMetronomeView === "function" && state.currentView === "metronome") {
    renderMetronomeView();
  }
  if (typeof renderTunerPreviewView === "function" && state.currentView === "tuner") {
    renderTunerPreviewView();
  }

  if (typeof syncSettingsSubViewTitle === "function") syncSettingsSubViewTitle();
  if (typeof syncMasterVolumeControls === "function") syncMasterVolumeControls();
  if (typeof syncIntervalHelpSettingsUI === "function") syncIntervalHelpSettingsUI();
  state.updateHeaderSubtext();
}

function setLanguagePreference(nextLang) {
  const lang = typeof normalizeAppLanguage === "function" ? normalizeAppLanguage(nextLang) : (nextLang === "en" ? "en" : "de");
  const langCfg = typeof getLanguageConfig === "function" ? getLanguageConfig(lang) : null;
  state.settings.language = lang;
  saveVisualPrefs(state.settings.appearance, state.settings.theme, lang);
  requestI18nLanguage(lang);
  requestKnowledgeLanguage(lang);

  if (state.profile) {
    let profileUpdated = false;
    if (!state.profile.notationManual) {
      state.profile.notation = langCfg ? langCfg.defaultNotation : (lang === "en" ? "intl" : "de");
      profileUpdated = true;
    }
    if (!state.profile.intervalNotationManual) {
      state.profile.intervalNotation = langCfg ? langCfg.defaultIntervalNotation : (lang === "en" ? "intl" : "de");
      profileUpdated = true;
    }
    if (profileUpdated) {
      saveUserProfile(state.profile);
      if (state.currentExercise) {
        applyProfileDisplayChanges();
      }
    }
  }

  refreshLanguageDependentUI(lang);
}

function syncAutoNextControls() {
  const enabled = state.settings.autoNextAfterCorrect !== false;
  document.querySelectorAll("[data-auto-next]").forEach(btn => {
    const rawVal = btn.dataset?.autoNext !== undefined ? btn.dataset.autoNext : btn.dataset?.welcomeAutonext;
    const isMatch = (rawVal !== "off") === enabled;
    btn.classList?.toggle("active", isMatch);
    btn.setAttribute?.("aria-pressed", String(isMatch));
  });
  document.querySelectorAll("[data-auto-next-switch]").forEach(btn => {
    btn.setAttribute?.("aria-checked", String(enabled));
  });
  const loopBtn = document.getElementById("loopToggleBtn");
  if (loopBtn) {
    const modeAutoNextMap = {
      melody: state.settings.melodyAutoNext,
      "rhythm-dictation": state.settings.rhythmDictationAutoNext,
      "rhythm-tap": state.settings.rhythmTapAutoNext,
      "sing-interval": state.settings.singMatchAutoNext,
      "sing-degree": state.settings.singMatchAutoNext
    };
    if (typeof isSingMatchMode === "function" && isSingMatchMode(state.settings.mode)) {
      loopBtn.classList.toggle("btn-active", Boolean(state.settings.singMatchAutoNext));
    } else if (Object.prototype.hasOwnProperty.call(modeAutoNextMap, state.settings.mode)) {
      loopBtn.classList.toggle("btn-active", Boolean(modeAutoNextMap[state.settings.mode]));
    } else {
      loopBtn.classList.toggle("btn-active", Boolean(state.settings.loop));
    }
  }
}

function shouldPlayCorrectAnswerAudio() {
  return state?.settings?.playCorrectAnswerAudio !== false;
}

/** Übungen mit dem Schalter „Notenton“: Note oder Zahl lesen, danach klingt der Ton */
function hasAnswerSoundToggle(mode) {
  return isNotationStaffMode(mode) || isScaleBuildMode(mode) || mode === "tab-read";
}

function syncAnswerSoundToggleUI() {
  const btn = document.getElementById("answerSoundToggleBtn");
  const lbl = document.getElementById("answerSoundBtnLabel");
  const enabled = shouldPlayCorrectAnswerAudio();
  const isNotationPractice = hasAnswerSoundToggle(state?.currentExercise?.type) && !state?.exam?.active;
  if (btn) {
    btn.classList.toggle("hidden", !isNotationPractice);
    btn.classList.toggle("is-muted", !enabled);
    btn.setAttribute("aria-pressed", enabled ? "true" : "false");
    btn.title = tr(
      "Abspielen der richtigen Note ein-/ausschalten (Aus = stumm zur nächsten Note)",
      "Toggle playing the correct note sound (Off = move silently to next note)"
    );
  }
  if (lbl) {
    lbl.textContent = enabled
      ? tr("Notenton: An", "Note Audio: On")
      : tr("Notenton: Aus", "Note Audio: Off");
  }
  // Derselbe Schalter in den Einstellungen gilt auch für die klingende Antwort (js/musical-moments.js)
  document.querySelectorAll("[data-answer-sound-switch]").forEach(sw => {
    sw.setAttribute?.("aria-checked", String(enabled));
  });
  document.getElementById("wrongCompareSwitch")?.setAttribute("aria-checked", String(shouldPlayWrongAnswerCompare()));
}

function setPlayCorrectAnswerAudioPreference(nextEnabled) {
  const enabled = nextEnabled !== false && nextEnabled !== "off";
  state.settings.playCorrectAnswerAudio = enabled;
  saveVisualPrefs(
    state.settings.appearance,
    state.settings.theme,
    state.settings.language,
    state.settings.autoNextAfterCorrect,
    enabled
  );
  syncAnswerSoundToggleUI();
}

/** „Vergleich nach Fehlern abspielen“ (autoPlayWrongAnswerCompare in js/playback.js), anfangs an */
function shouldPlayWrongAnswerCompare() {
  return state?.settings?.playWrongAnswerCompare !== false;
}

function setWrongAnswerComparePreference(enabled) {
  state.settings.playWrongAnswerCompare = enabled === true;
  saveVisualPrefs(state.settings.appearance, state.settings.theme, state.settings.language);
  syncAnswerSoundToggleUI();
}

// ---------- ÜBUNGSSTAND (profile.practice, Prüfung in js/profile-schema.js) ----------
// Merkt sich die zuletzt gestartete Übung samt Stufen & Optionen, damit Neustart, Handywechsel
// (Profil-Sicherung) und „Weiterüben“ dort weitermachen. Prüfungen ändern den Übungsstand nicht.
let _practiceDefaultSettings = null;

function getPracticeProgressKeys() {
  return ["mode", ...Object.keys(PRACTICE_LEVEL_KEYS), "notationKeyTrainerLevel", ...Object.keys(PRACTICE_OPTION_RULES), "intervalCustomPool"];
}

function snapshotPracticeSettings(settings = state.settings) {
  const raw = {};
  getPracticeProgressKeys().forEach(key => {
    if (settings[key] !== undefined) raw[key] = settings[key];
  });
  return sanitizePracticeProgress(raw);
}

function rememberPracticeProgress() {
  // Prüfung, Tagesrunde & Übe-Mix stellen eigene Stufen ein – der Übungsstand bleibt davon unberührt
  if (typeof state === "undefined" || !state?.profile || state.exam?.active || state.dailyRound?.active || state.practiceMix?.active) return;
  if (!_practiceDefaultSettings) _practiceDefaultSettings = snapshotPracticeSettings();
  const snap = snapshotPracticeSettings();
  const prev = state.profile.practice || {};
  if (JSON.stringify(snap) === JSON.stringify(prev)) return;
  state.profile.practice = snap;
  saveUserProfile(state.profile);
}

/**
 * Übernimmt einen gespeicherten Übungsstand in state.settings (Start, Profil laden).
 * resetMissing: Schlüssel ohne gespeicherten Wert auf die App-Standards zurücksetzen (Konto zurücksetzen).
 */
function applyPracticeProgressToSettings(practice = state?.profile?.practice, { resetMissing = false } = {}) {
  if (typeof state === "undefined" || !state?.settings || state.exam?.active || state.dailyRound?.active || state.practiceMix?.active) return false;
  if (!_practiceDefaultSettings) _practiceDefaultSettings = snapshotPracticeSettings();
  const saved = sanitizePracticeProgress(practice);
  const next = resetMissing ? { ..._practiceDefaultSettings, ...saved } : saved;
  if (resetMissing && !Object.prototype.hasOwnProperty.call(saved, "intervalCustomPool")) {
    next.intervalCustomPool = null;
  }
  if (!Object.keys(next).length) return false;

  // Feinprüfung gegen die Musik-Kataloge (erst jetzt geladen)
  if (typeof INTERVAL_SCALE_PRESETS === "object" && next.intervalCustomScale && !INTERVAL_SCALE_PRESETS[next.intervalCustomScale]) {
    delete next.intervalCustomScale;
  }
  if (Array.isArray(next.intervalCustomPool) && typeof HARMONIC_DATA === "object") {
    const pool = next.intervalCustomPool.filter(k => Object.prototype.hasOwnProperty.call(HARMONIC_DATA.intervals, k));
    next.intervalCustomPool = pool.length >= 2 && pool.length <= 8 ? pool : null;
  }
  if (typeof MELODY_RANGE_CONFIG === "object" && next.melodyRange && !MELODY_RANGE_CONFIG[next.melodyRange]) {
    delete next.melodyRange;
  }
  if (next.notationKeyMode !== undefined && typeof normalizeNotationKeyMode === "function") {
    next.notationKeyMode = normalizeNotationKeyMode(next.notationKeyMode);
  }
  if (next.notationKeyTrainerClef !== undefined && typeof isNotationStaffMode === "function" && !isNotationStaffMode(next.notationKeyTrainerClef)) {
    delete next.notationKeyTrainerClef;
  }
  const nextMode = next.mode || state.settings.mode;
  if (isNotationMode(nextMode) && next.notationDifficulty > getNotationMaxLevel(nextMode)) {
    next.notationDifficulty = getNotationMaxLevel(nextMode);
  }

  const solfegeLevel = next.solfegeDifficulty;
  delete next.solfegeDifficulty;
  Object.assign(state.settings, next);
  // Solfège über den Setter, damit Stufen mit „fester Zufallstonart“ ihre Sitzungstonart würfeln
  if (solfegeLevel !== undefined && typeof state.setSolfegeDifficulty === "function") {
    state.setSolfegeDifficulty(solfegeLevel);
  }
  if (typeof state.updateHeaderSubtext === "function") state.updateHeaderSubtext();
  return true;
}

function setAutoNextPreference(nextEnabled) {
  const enabled = nextEnabled !== false && nextEnabled !== "off";
  state.settings.autoNextAfterCorrect = enabled;
  state.settings.solfegeAutoNext = enabled;
  state.settings.melodyAutoNext = enabled;
  state.settings.rhythmDictationAutoNext = enabled;
  state.settings.rhythmTapAutoNext = enabled;
  state.settings.singMatchAutoNext = enabled;
  saveVisualPrefs(
    state.settings.appearance,
    state.settings.theme,
    state.settings.language,
    enabled
  );
  syncAutoNextControls();
  if (state.currentExercise && state.currentView === "exercise") {
    renderUI();
  }
}

let _activeMixerTab = "levels";

const REVERB_DOM_MAP = Object.freeze({
  piano:   ["pianoReverbSlider", "pianoReverbDisplay"],
  guitar:  ["reverbGuitarSlider", "reverbGuitarDisplay"],
  strings: ["reverbStringsSlider", "reverbStringsDisplay"],
  brass:   ["reverbBrassSlider", "reverbBrassDisplay"],
  voice:   ["reverbVoiceSlider", "reverbVoiceDisplay"],
  bass:    ["reverbBassSlider", "reverbBassDisplay"]
});

const REVERB_PREVIEW_PROBES = Object.freeze({
  piano:   { style: "piano",   notes: ["C3", "G3", "D4", "E4", "B4"], dur: 1.55, gain: 0.95 },
  guitar:  { style: "guitar",  notes: ["C3", "G3", "D4", "E4"],       dur: 1.45, gain: 0.92 },
  strings: { style: "strings", notes: ["C3", "G3", "D4", "B4"],       dur: 1.85, gain: 0.90 },
  brass:   { style: "brass",   notes: ["C3", "G3", "C4", "E4"],       dur: 1.45, gain: 0.90 },
  voice:   { style: "choir",   notes: ["C4", "E4", "G4"],             dur: 1.65, gain: 0.90 },
  bass:    { style: "ebass",   notes: ["C2", "G2", "C3"],             dur: 1.15, gain: 0.95 }
});

function switchMixerTab(tabKey = "levels") {
  const nextTab = tabKey === "reverb" ? "reverb" : "levels";
  _activeMixerTab = nextTab;
  const levelsBtn = document.getElementById("mixerTabLevelsBtn");
  const reverbBtn = document.getElementById("mixerTabReverbBtn");
  const levelsPanel = document.getElementById("mixerTabLevels");
  const reverbPanel = document.getElementById("mixerTabReverb");
  levelsBtn?.classList.toggle("active", nextTab === "levels");
  reverbBtn?.classList.toggle("active", nextTab === "reverb");
  levelsBtn?.setAttribute("aria-selected", String(nextTab === "levels"));
  reverbBtn?.setAttribute("aria-selected", String(nextTab === "reverb"));
  levelsPanel?.classList.toggle("hidden", nextTab !== "levels");
  reverbPanel?.classList.toggle("hidden", nextTab !== "reverb");
}

function previewInstrumentReverbSound(instKey = "piano") {
  prepareAudioNonBlocking();
  audioEngine.stopPlayback();
  if (instKey === "piano") {
    // Dieselbe kurze Phrase über den Solo-Bus, auch bei heruntergeregelter Klavierspur.
    const atTime = audioEngine.getAudioTime() + audioEngine.getScheduleLookaheadSec();
    audioEngine.playInstrumentSample("piano", ["C4", "G4"], 0.42, 500, 0.9, { atTime });
    audioEngine.playInstrumentSample("piano", ["C4", "E4", "G4"], 0.85, 0, 0.9, { atTime: atTime + 1.15 });
    return;
  }
  const probe = REVERB_PREVIEW_PROBES[instKey] || REVERB_PREVIEW_PROBES.piano;
  audioEngine.playInstrumentSample(probe.style, probe.notes, probe.dur, 0, probe.gain);
}

function getActivePianoSoundSettings() {
  return sanitizePianoSound(state?.profile?.pianoSound);
}

function syncPianoSoundControls() {
  const { character, tone, legacyTone, reverb, instruments } = getActivePianoSoundSettings();
  document.querySelectorAll("[data-piano-tone]").forEach(btn => {
    const key = btn.dataset.pianoTone;
    if (key === "dry" || key === "concert") btn.hidden = key !== legacyTone;
    btn.classList.toggle("active", key === tone);
    btn.setAttribute("aria-pressed", String(key === tone));
  });
  document.getElementById("pianoToneGroup")?.classList.toggle("has-legacy", Boolean(legacyTone));
  const hint = document.getElementById("pianoToneHint");
  if (hint) {
    hint.dataset.i18n = tone === legacyTone ? "mixer.toneLegacy" : "mixer.toneHint." + tone;
    hint.textContent = getStaticI18nText(hint.dataset.i18n);
  }

  document.querySelectorAll("[data-piano-char]").forEach(btn => {
    const isMatch = btn.dataset.pianoChar === character;
    btn.classList.toggle("active", isMatch);
    btn.setAttribute("aria-pressed", String(isMatch));
  });

  REVERB_INSTRUMENT_KEYS.forEach(instKey => {
    const [sliderId, displayId] = REVERB_DOM_MAP[instKey] || [];
    const pct = Math.round((instruments?.[instKey] ?? reverb) * 100);
    const slider = sliderId ? document.getElementById(sliderId) : null;
    const display = displayId ? document.getElementById(displayId) : null;
    if (slider) slider.value = String(pct);
    if (display) {
      display.textContent = `${pct}%`;
      display.classList.toggle("is-zero", pct === 0);
    }
  });

  audioEngine?.setPianoSoundProfile?.(character, instruments, tone);
}

function setPianoTonePreference(tone) {
  if (!state.profile) state.profile = createDefaultProfile();
  state.profile.pianoSound = sanitizePianoSound({ ...getActivePianoSoundSettings(), tone });
  saveUserProfile(state.profile);
  syncPianoSoundControls();
}

function setPianoCharacterPreference(character) {
  const validChar = Object.prototype.hasOwnProperty.call(PIANO_REVERB_BY_CHAR, character)
    ? character
    : DEFAULT_PIANO_SOUND.character;
  const presetMap = STEM_REVERB_PRESETS[validChar] || STEM_REVERB_PRESETS.natural;
  if (!state.profile) state.profile = createDefaultProfile();
  state.profile.pianoSound = {
    ...getActivePianoSoundSettings(),
    character: validChar,
    reverb: presetMap.piano,
    instruments: { ...presetMap }
  };
  saveUserProfile(state.profile);
  syncPianoSoundControls();
}

function setInstrumentReverbPreference(instrumentKey, mixNormalized) {
  const key = REVERB_INSTRUMENT_KEYS.includes(instrumentKey) ? instrumentKey : "piano";
  const cur = getActivePianoSoundSettings();
  const nextInstruments = {
    ...cur.instruments,
    [key]: sanitizeMetronomeMixValue(mixNormalized, cur.instruments[key] ?? cur.reverb)
  };
  if (!state.profile) state.profile = createDefaultProfile();
  state.profile.pianoSound = {
    ...cur,
    reverb: nextInstruments.piano,
    instruments: nextInstruments
  };
  saveUserProfile(state.profile);
  syncPianoSoundControls();
}

function getActiveDroneMixSettings() {
  return sanitizeDroneMix(state?.profile?.droneMix);
}

function syncDroneMixControls() {
  const { pad, tone } = getActiveDroneMixSettings();
  const padPct = Math.round(pad * 100);
  const tonePct = Math.round(tone * 100);
  const padSlider = document.getElementById("dronePadVolSlider");
  const padVal = document.getElementById("dronePadVolVal");
  const toneSlider = document.getElementById("droneToneVolSlider");
  const toneVal = document.getElementById("droneToneVolVal");
  if (padSlider) padSlider.value = String(padPct);
  if (padVal) padVal.textContent = `${padPct}%`;
  if (toneSlider) toneSlider.value = String(tonePct);
  if (toneVal) toneVal.textContent = `${tonePct}%`;
  audioEngine?.setDroneIntervalMix?.(pad, tone);
}

function setDroneMixValue(channel, mixNormalized) {
  if (channel !== "pad" && channel !== "tone") return;
  const cur = getActiveDroneMixSettings();
  if (!state.profile) state.profile = createDefaultProfile();
  state.profile.droneMix = {
    ...cur,
    [channel]: sanitizeMetronomeMixValue(mixNormalized, cur[channel])
  };
  saveUserProfile(state.profile);
  syncDroneMixControls();
}

const INTL_KEY_NAMES = {
  "Bb": "Bb-Dur", "Eb": "Eb-Dur", "Ab": "Ab-Dur", "B": "B-Dur", "F#": "F#-Dur", "Db": "Db-Dur"
};
const SOLFEGE_DEGREE_NUMBERS = {
  "Do": "1", "Do_low": "1", "Do_high": "1",
  "Re": "2",
  "Mi": "3", "Me": "♭3",
  "Fa": "4",
  "Sol": "5",
  "La": "6", "Le": "♭6",
  "Ti": "7", "Te": "♭7"
};
/**
 * Japanisch, Koreanisch und Ungarisch singen mit beweglichem Do in eigener Schreibung. In Moll liegt der Grundton
 * wie in den dortigen Lehrplänen auf La (ラ, 라, Lá nach Kodály), intern bleiben Do, Re, Me … die Schlüssel.
 */
const SOLFEGE_NAMES_BY_LANG = {
  ja: {
    major: { Do: "ド", Re: "レ", Mi: "ミ", Fa: "ファ", Sol: "ソ", La: "ラ", Ti: "シ" },
    minor: { Do: "ラ", Re: "シ", Me: "ド", Mi: "ド♯", Fa: "レ", Sol: "ミ", Le: "ファ", La: "ファ♯", Te: "ソ", Ti: "ソ♯" }
  },
  ko: {
    major: { Do: "도", Re: "레", Mi: "미", Fa: "파", Sol: "솔", La: "라", Ti: "시" },
    minor: { Do: "라", Re: "시", Me: "도", Mi: "도♯", Fa: "레", Sol: "미", Le: "파", La: "파♯", Te: "솔", Ti: "솔♯" }
  },
  hu: {
    major: { Do: "Dó", Re: "Ré", Mi: "Mi", Fa: "Fá", Sol: "Szó", La: "Lá", Ti: "Ti" },
    minor: { Do: "Lá", Re: "Ti", Me: "Dó", Mi: "Di", Fa: "Ré", Sol: "Mi", Le: "Fá", La: "Fi", Te: "Szó", Ti: "Szi" }
  }
};
const SOLFEGE_RANGE_DASH_BY_LANG = { ja: "〜", ko: "\u2060~\u2060" };

function getSolfegeLevelConfig(level = state?.settings?.solfegeDifficulty || 1) {
  const lvl = parseInt(level, 10) || 1;
  if (lvl === 17) {
    const customRange = state?.settings?.solfegeCustomRange;
    return {
      level: 17,
      tonality: state?.settings?.solfegeCustomTonality === "minor" ? "minor" : "major",
      range: (customRange === "do-fa" || customRange === "sol-do") ? customRange : "full",
      keyMode: "custom",
      isMultiOctave: state?.settings?.solfegeCustomOctave === "multi",
      isCustom: true
    };
  }
  if (lvl === 18) {
    return { level: lvl, tonality: "minor", scale: "harmonic-minor", range: "full",
      keyMode: "fixed", isMultiOctave: false, isCustom: false };
  }
  const isMinor = lvl >= 9 && lvl <= 16;
  const sub = isMinor ? (lvl - 8) : lvl;
  const map = {
    1: { range: "do-fa",  keyMode: "fixed",   isMultiOctave: false },
    2: { range: "sol-do", keyMode: "fixed",   isMultiOctave: false },
    3: { range: "full",   keyMode: "fixed",   isMultiOctave: false },
    4: { range: "full",   keyMode: "session", isMultiOctave: false },
    5: { range: "full",   keyMode: "fixed",   isMultiOctave: true },
    6: { range: "full",   keyMode: "session", isMultiOctave: true },
    7: { range: "full",   keyMode: "random",  isMultiOctave: false },
    8: { range: "full",   keyMode: "random",  isMultiOctave: true }
  };
  const cfg = map[sub] || map[3];
  return {
    level: lvl,
    tonality: isMinor ? "minor" : "major",
    range: cfg.range,
    keyMode: cfg.keyMode,
    isMultiOctave: cfg.isMultiOctave,
    isCustom: false
  };
}

function getSolfegeCustomBadgeLabel() {
  const tonality = state?.settings?.solfegeCustomTonality === "minor" ? "minor" : "major";
  const keySetting = state?.settings?.solfegeCustomKey || "C";
  const keyText = keySetting === "random"
    ? `${tr("Zufall", "Random")} (${tonality === "minor" ? tr("Moll", "Minor") : tr("Dur", "Major")})`
    : getKeyDisplayName(keySetting, tonality);
  const range = state?.settings?.solfegeCustomRange || "full";
  return `${keyText} • ${getSolfegeRangeName(range, tonality)}`;
}

function getCadenceLevelTag(level) {
  const tags = {
    1: tr("Basis", "Basics"),
    2: tr("Diatonisch", "Diatonic"),
    3: tr("Doppeldom.", "Sec. Dom."),
    4: tr("Jazz & Tritonus", "Jazz & Tritone"),
    5: tr("Umkehrungen", "Inversions")
  };
  return tags[level] || tags[1];
}

/** Kurzer Stufenname für Taktart, Rhythmus-Diktat und Groove; leer, wenn die Übung hier keinen hat */
function getRhythmLevelTag(mode, level) {
  if (mode === "rhythm-dictation" && RHYTHM_BAR_LEVELS[level]) return getRhythmBarLevelLabel(level);
  const tags = {
    "rhythm-meter": {
      1: "3/4, 4/4",
      2: "2/4, 3/4, 4/4, 6/8",
      3: tr("Ungerade Takte", "Odd Meters")
    },
    "rhythm-dictation": {
      1: tr("Puls & Pausen", "Pulse & Rests"),
      2: tr("Achtel & Triolen", "Eighths & Triplets"),
      3: tr("Sechzehntel", "16th Notes"),
      4: tr("Punkt. & Synkopen", "Dotted & Syncopation")
    },
    "rhythm-groove": {
      1: tr("Groove-Stile", "Groove Styles"),
      2: tr("Offbeat-Akzent", "Offbeat Accent"),
      3: tr("Mikro-Timing (Mittel)", "Micro-Timing (Mid)"),
      4: tr("Mikro-Timing (Profi)", "Micro-Timing (Pro)")
    }
  };
  return tags[mode]?.[level] || "";
}

function getMelodyStyleLabel(style) {
  if (style === "dictation") return tr("Kombi-Diktat", "Full Dictation");
  return style === "steady" ? tr("Gleichmäßig", "Steady") : tr("Rhythmisch", "Rhythmic");
}

function getSolfegeLevelSummaryLabel(level = state?.settings?.solfegeDifficulty || 1) {
  const lvl = parseInt(level, 10) || 1;
  const minorWord = tr("Moll", "Minor");
  if (lvl === 18) return tr("Harmonisch Moll", "Harmonic Minor");
  if (lvl === 17) {
    const tonality = state?.settings?.solfegeCustomTonality === "minor" ? "minor" : "major";
    const keySetting = state?.settings?.solfegeCustomKey || "C";
    const keyText = keySetting === "random"
      ? `${tr("Zufall", "Random")} (${tonality === "minor" ? tr("Moll", "Minor") : tr("Dur", "Major")})`
      : getKeyDisplayName(keySetting, tonality);
    const octText = state?.settings?.solfegeCustomOctave === "multi"
      ? tr("mehrere Okt.", "Multi-Oct.")
      : tr("1 Oktave", "1 Octave");
    return `${tr("Eigene Tonart", "Custom Key")} (${keyText}, ${octText})`;
  }
  const labels = {
    1: `${formatLevelName(1)} (${tr("Do–Fa, C-Dur", "Do–Fa, C Major")})`,
    2: `${formatLevelName(2)} (${tr("Sol–Do, C-Dur", "Sol–Do, C Major")})`,
    3: `${formatLevelName(3)} (${tr("C-Dur, 1 Oktave", "C Major, 1 Octave")})`,
    4: `${formatLevelName(4)} (${tr("Feste Zufallstonart, 1 Okt.", "Fixed Random Key, 1 Oct.")})`,
    5: `${formatLevelName(5)} (${tr("C-Dur, mehrere Oktaven", "C Major, Multi-Octave")})`,
    6: `${formatLevelName(6)} (${tr("Feste Zufallstonart, mehrere Okt.", "Fixed Random Key, Multi-Oct.")})`,
    7: `${formatLevelName(7)} (${tr("Tonartwechsel, 1 Oktave", "Changing Keys, 1 Octave")})`,
    8: `${formatLevelName(8)} (${tr("Tonartwechsel, mehrere Okt.", "Changing Keys, Multi-Oct.")})`,
    9: `${minorWord} 1 (${tr("Do–Fa, c-Moll", "Do–Fa, C Minor")})`,
    10: `${minorWord} 2 (${tr("Sol–Do, c-Moll", "Sol–Do, C Minor")})`,
    11: `${minorWord} 3 (${tr("c-Moll, 1 Oktave", "C Minor, 1 Octave")})`,
    12: `${minorWord} 4 (${tr("Feste Zufallstonart, 1 Okt.", "Fixed Random Key, 1 Oct.")})`,
    13: `${minorWord} 5 (${tr("c-Moll, mehrere Oktaven", "C Minor, Multi-Octave")})`,
    14: `${minorWord} 6 (${tr("Feste Zufallstonart, mehrere Okt.", "Fixed Random Key, Multi-Oct.")})`,
    15: `${minorWord} 7 (${tr("Tonartwechsel, 1 Oktave", "Changing Keys, 1 Octave")})`,
    16: `${minorWord} 8 (${tr("Tonartwechsel, mehrere Okt.", "Changing Keys, Multi-Oct.")})`
  };
  return joinJapaneseText(labels[lvl] || labels[3]);
}

function getWhiteNoteLabel(pc) {
  const norm = ((pc % 12) + 12) % 12;
  const useIntl = typeof state !== "undefined" && state?.profile?.notation === "intl";
  return (useIntl ? INTL_WHITE_LABELS[norm] : GERMAN_WHITE_LABELS[norm]) || "";
}

// Moll-Tonartnamen (gleicher Grundton wie die Dur-Tonart; übliche enharmonische Schreibweise)
const MINOR_KEY_NAMES_DE = {
  "C": "c-Moll", "G": "g-Moll", "D": "d-Moll", "F": "f-Moll", "Bb": "b-Moll", "Eb": "es-Moll",
  "Ab": "gis-Moll", "A": "a-Moll", "E": "e-Moll", "B": "h-Moll", "F#": "fis-Moll", "Db": "cis-Moll"
};
const MINOR_KEY_NAMES_INTL = {
  "C": "C-Moll", "G": "G-Moll", "D": "D-Moll", "F": "F-Moll", "Bb": "Bb-Moll", "Eb": "Eb-Moll",
  "Ab": "G#-Moll", "A": "A-Moll", "E": "E-Moll", "B": "B-Moll", "F#": "F#-Moll", "Db": "C#-Moll"
};

/** Urdu/Arabisch: Note samt Vorzeichen als links-nach-rechts isolieren, sonst steht dort „♯F“ statt „F♯“. */
function isolateKeyNameNote(name) {
  return ["ur", "ar"].includes(getAppLanguage()) ? name.replace(/^(?:[A-G][♯♭]|♭\d)/, note => `\u2066${note}\u2069`) : name;
}

function getKeyDisplayName(keyCode, tonality = "major") {
  if (tonality === "minor") {
    if (typeof getLocalizedTableEntry === "function") {
      const localized = getLocalizedTableEntry("minorKeyNames", keyCode);
      if (localized) return isolateKeyNameNote(localized);
    }
    const useIntlMinor = typeof state !== "undefined" && state?.profile?.notation === "intl";
    return (useIntlMinor ? MINOR_KEY_NAMES_INTL[keyCode] : MINOR_KEY_NAMES_DE[keyCode]) || `${keyCode}-Moll`;
  }
  if (typeof getLocalizedKeyName === "function") {
    const localized = getLocalizedKeyName(keyCode);
    if (localized) return isolateKeyNameNote(localized);
  }
  const useIntl = typeof state !== "undefined" && state?.profile?.notation === "intl";
  if (useIntl) {
    return INTL_KEY_NAMES[keyCode] || HARMONIC_DATA.roots[keyCode]?.name || `${keyCode}-Dur`;
  }
  return HARMONIC_DATA.roots[keyCode]?.name || `${keyCode}-Dur`;
}

/** Grundton einer Molltonart, wie man ihn schreibt: „Db“ steht hier für cis-Moll und „Ab“ für gis-Moll */
function getMinorRootKey(keyCode) {
  return { Db: "C#", Ab: "G#" }[keyCode] || keyCode;
}

/** Gesungener Silbenname; ohne `tonality` entscheidet die laufende Übung. */
function getSolfegeSyllableName(syllable, tonality) {
  const names = SOLFEGE_NAMES_BY_LANG[getAppLanguage()];
  if (!names) return syllable;
  const base = String(syllable || "").replace(/_(?:low|high)$/, "");
  const isMinor = ["Me", "Le", "Te"].includes(base)
    || (tonality || (typeof state !== "undefined" ? state?.currentExercise?.tonality : "")) === "minor";
  return names[isMinor ? "minor" : "major"][base] || syllable;
}

function getSolfegeRangeName(range, tonality = "major") {
  const [from, to] = range === "do-fa" ? ["Do", "Fa"] : range === "sol-do" ? ["Sol", "Do"] : ["Do", "Do"];
  const dash = SOLFEGE_RANGE_DASH_BY_LANG[getAppLanguage()] || "–";
  return `${getSolfegeSyllableName(from, tonality)}${dash}${getSolfegeSyllableName(to, tonality)}`;
}

/** Tonvorrat von harmonisch Moll in Silben, ohne den oberen Grundton. */
function getHarmonicMinorSolfegeRow() {
  return ["Do", "Re", "Me", "Fa", "Sol", "Le", "Ti"].map(s => getSolfegeSyllableName(s, "minor")).join(" · ");
}

/** Japanisch, Koreanisch und Ungarisch: Bereichsangaben in übersetzten Texten („ド〜ファ“, „도~파“) für Moll auf La als Grundton umstellen. */
function adaptSolfegeRangeText(text, tonality) {
  if (tonality !== "minor" || !SOLFEGE_NAMES_BY_LANG[getAppLanguage()]) return text;
  return ["do-fa", "sol-do", "full"].reduce(
    (out, range) => out.replace(getSolfegeRangeName(range, "major"), getSolfegeRangeName(range, "minor")), text);
}

function getSolfegeDisplayLabel(syllableOrStep, tonality) {
  const useNums = typeof state !== "undefined" && state?.profile?.solfegeLabels === "numbers";
  if (useNums) {
    const number = SOLFEGE_DEGREE_NUMBERS[syllableOrStep];
    return number ? isolateKeyNameNote(number) : syllableOrStep;
  }
  return getSolfegeSyllableName(syllableOrStep, tonality);
}
const WHITE_PITCH_CLASSES = new Set([0, 2, 4, 5, 7, 9, 11]);
const NON_C_KEYS = ["G", "D", "F", "Bb", "Eb", "Ab", "A", "E", "B", "F#", "Db"];

const ICON_LOOP_SVG = `
  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/>
    <polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>
  </svg>
`;

const ICON_AUTO_NEXT_SVG = `
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <polygon points="3 5 11 12 3 19 3 5"/>
    <polygon points="12 5 20 12 12 19 12 5"/>
    <circle cx="19.5" cy="5.5" r="2.2" fill="currentColor" stroke="none"/>
  </svg>
`;

function isWhiteMidi(midi) {
  return WHITE_PITCH_CLASSES.has(((midi % 12) + 12) % 12);
}

function prevWhiteMidi(midi) {
  if (!Number.isFinite(midi)) return 59;
  let m = midi - 1;
  while (!isWhiteMidi(m)) m--;
  return m;
}

function nextWhiteMidi(midi) {
  if (!Number.isFinite(midi)) return 74;
  let m = midi + 1;
  while (!isWhiteMidi(m)) m++;
  return m;
}

/**
 * Liefert die konsistenten Grenzen der 1-Oktav-Klaviatur für Solfège & Melodie:
 * - Alle aktiven Skalentöne (auch bei schwarzen Tonarten wie Des, Es, Fis, As, B)
 *   sitzen vollständig zwischen gleich breiten regulären weißen Tasten (keine schmalen Rahmentasten).
 */
function getSolfegeKeyboardBounds(rootMidi) {
  const safeRoot = Number.isFinite(rootMidi) ? rootMidi : 60;
  const firstFullWhite = isWhiteMidi(safeRoot) ? safeRoot : prevWhiteMidi(safeRoot);
  const lastFullWhite = isWhiteMidi(safeRoot + 12) ? (safeRoot + 12) : nextWhiteMidi(safeRoot + 12);
  return {
    firstFullWhite,
    lastFullWhite,
    firstWhite: firstFullWhite,
    lastWhite: lastFullWhite
  };
}

function pickRandomNonCKey(excludeKey = null) {
  const pool = NON_C_KEYS.filter(k => k !== excludeKey);
  return pool[Math.floor(Math.random() * pool.length)];
}

function pickRandomAnyKey(excludeKey = null) {
  const allKeys = Object.keys(HARMONIC_DATA.roots);
  const pool = allKeys.filter(k => k !== excludeKey);
  return pool[Math.floor(Math.random() * pool.length)];
}

