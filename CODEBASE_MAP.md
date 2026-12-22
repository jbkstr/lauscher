# Lauscher • Codebase-Map (automatisch erzeugt)

Kompakter Zeilen-Wegweiser für schnelle, token-sparende Orientierung. **Nicht von Hand bearbeiten** – neu erzeugen mit `python3 scripts/build-map.py` (läuft bei `scripts/finish.py` automatisch mit).

## `css/tokens-themes.css` (1130 Zeilen)

- `L1–66` SCHRIFT: Lauscher Sans (SIL Open Font License 1.1, siehe fonts/LauscherSans/OFL.txt)
- `L67–1130` ÜBERSCHRIFTEN-SCHRIFT: Lauscher Display (SIL OFL 1.1, fonts/LauscherDisplay/OFL.txt)

## `css/base-nav-views.css` (3047 Zeilen)

- `L2–371` TOP APP BAR
- `L372–1431` BÜHNE & SCROLLBARE ANSICHTEN (HOME, KATEGORIE, WISSEN)
- `L1432–1757` UNTERSEITE EINES ÜBUNGSTYPS (#viewCategory)
- `L1758–2430` PERSÖNLICHE STARTSEITEN-BEGRÜSSUNG & KONTO (#viewSpace)
- `L2431–3047` WISSENS-BEREICH (HUB & DETAIL-UNTERSEITEN)

## `css/exercise-stage.css` (1600 Zeilen)

- `L2–870` AKTIVE ÜBUNGS-BÜHNE (#viewExercise)
- `L871–1547` SOLFÈGE KLAVIATUR (H bis D)
- `L1548–1600` FESTE UNTERE REITER-LEISTE (4 Icons, kein Text)

## `css/modals-onboarding.css` (1757 Zeilen)

- `L2–750` MODALS & DIALOGE
- `L751–914` STARTUP SPLASH ANIMATION (LAUSCHEBÄR LOGO)
- `L915–1573` ERSTSTART-ONBOARDING (SPRACHAUSWAHL & BEGRÜSSUNG)
- `L1574–1757` THEME & DARK-MODE KONTRAST-ANPASSUNGEN

## `css/rhythm-home-exams.css` (5929 Zeilen)

- `L2–1340` RHYTHMUS-ÜBUNGEN: NOTATION & TAP-PAD
- `L1341–3117` STARTSEITE: gruppierte Aktions-Karte (Weiterüben · Tagesrunde · Gerade knifflig)
- `L3118–3874` EINSING-HELFER / VOCAL WARMUP (#viewWarmup)
- `L3875–4104` TAKTILES 3D-GEFÜHL, SOFORT-JUICE & STREAK-HINWEISE
- `L4105–4209` GEZEICHNETE EFFEKTE AM LAUSCHEBÄR & ERFOLG „RESONANZ“ (js/mascot-fx.js)
- `L4210–5217` PRÜFUNGSMODUS (#viewExamSetup, #examStatusBar, #viewExamResult, #spaceExamHistoryCard)
- `L5218–5377` MELODIE: RHYTHMISCHE PHRASEN & KOMBI-DIKTAT
- `L5378–5929` NOTATION (NOTENLESEN): GROẞES OBERES NOTENSYSTEM,

## `css/tools-exercise-layout.css` (5996 Zeilen)

- `L2–21` WERKZEUGE (#viewTools) & WERKZEUG-HINWEISE (#viewTuner)
- `L22–922` METRONOM-ANSICHT (#viewMetronome)
- `L923–1039` RTL-UNTERSTÜTZUNG & ARABISCH/URDU-TYPOGRAFIE ([dir="rtl"] / [data-lang="ur"] / [data-…
- `L1040–1606` ÜBER LAUSCHEBÄR MODAL (#aboutBackdrop)
- `L1607–2339` FESTE ÜBUNGSHÖHE (vor allem mobil)
- `L2340–2430` MELODIE IM NOTENSYSTEM
- `L2431–3520` CHROMATISCHER TUNER (#viewTuner)
- `L3521–4098` FREIES SPIEL / KLANG-LABOR (#viewFreeplay)
- `L4099–5229` WERKZEUG: GITARREN-GRIFFBRETT (#viewFretboard)
- `L5230–5996` WERKZEUG: NASHVILLE NUMBER SYSTEM (#viewNashville)

## `css/tutorials-notation-themes.css` (4276 Zeilen)

- `L2–1560` VORMACHEN-DEMO / INTERAKTIVES ÜBUNGS-TUTORIAL
- `L1561–1989` NOTATION: SYMBOLE, SPIELANWEISUNGEN & ABLAUF (Übung + Wissensmodul)
- `L1990–2382` WISSENSMODUL: VORTRAGSZEICHEN, BEGRIFFE & SYMBOLE
- `L2383–2685` Meilensteine (lokal, optional & unaufdringlich im Konto) + Bonus-Themes
- `L2686–2736` MEILENSTEIN-THEMES: VEREDELTE AUSWAHLKARTEN
- `L2737–3007` SIGNATURE-THEME 2 (10 MEILENSTEINE): MITTERNACHTS-JAZZ
- `L3008–4276` BONUS-THEMES „KONZERTSAAL“, „ANALOG-STUDIO“ & „KLANGKOSMOS“ (Neufassung Dez. 2026)

## `css/input-landscape-tools.css` (6091 Zeilen)

- `L2–391` „… TREFFEN“: NACHSINGEN MIT RÜCKMELDUNG (js/sing-match.js)
- `L392–822` MIDI-EINGABE, EINSTELLUNGEN & MIDI-SPIELÜBUNGEN
- `L823–940` BARRIEREFREIHEIT: ZOOM & EINGABEFELDER
- `L941–1947` HAUSAUFGABEN-LINKS & OFFLINE-QR-CODE
- `L1948–3396` QUERFORMAT-UNTERSTÜTZUNG (KLAVIERPULT, TABLET, DESKTOP & SMARTPHONE)
- `L3397–3803` ENTDECKER-MODUS (KINDER & EINSTEIGER) & ELTERN-PIN
- `L3804–3941` PROFIL LADEN: BESTÄTIGUNG (#profileImportBackdrop)
- `L3942–4783` INTERVALL-ABSTANDSHILFE & MINI-VISUALISIERUNG
- `L4784–5314` STEREOBILD & PANORAMA (SOUNDSTAGE-TRAINER)
- `L5315–5627` WERKZEUG: TRANSPONIERENDE INSTRUMENTE (#viewTranspose)
- `L5628–5922` WERKZEUG: BORDUN & STIMMTON (#viewDrone)
- `L5923–6091` WERKZEUG: KLAVIATUR (#viewPianoGuide)

## `css/account-categories-hubs.css` (5602 Zeilen)

- `L2–1810` KONTO „CLEAN“ (#viewSpace, Dez. 2026)
- `L1811–2524` APP-EINSTELLUNGEN „CLEAN“ (#settingsBackdrop)
- `L2525–3411` ÜBUNGSAUSWAHL „CLEAN“ (#viewCategory, alle 10 Kategorien)
- `L3412–3600` LERNPFADE (#viewPaths, #viewPathDetail, js/learning-paths.js)
- `L3601–4502` WISSEN „CLEAN“ (#viewKnowledge, #viewKnowledgeDetail, #viewCategoryHelp)
- `L4503–5602` WERKZEUGE „CLEAN“ (#viewTools + alle 10 Werkzeug-Unteransichten)

## `css/exercise-fit-touch.css` (5964 Zeilen)

- `L2–1678` ÜBUNGEN „CLEAN“ (#viewExercise, #viewWarmup, #viewExamResult & #whySoundBackdrop)
- `L1679–2645` PRÜFUNGEN „CLEAN“ (#viewExamSetup, #viewExamResult & Prüfungsverlauf im Konto-Blatt)
- `L2646–3083` ÜBE-ÜBERBLICK: ANKLICKBARE TAGE, TAGES-BLATT & KONTO-RESET-BESTÄTIGUNG
- `L3084–3502` LAUTSTÄRKE & MIXER „CLEAN“ (#mixerBackdrop)
- `L3503–3859` Interaktives Rhythmus-Rad (Wissensreiter „Rhythmus & Takte“, Punkt 3)
- `L3860–5964` BARRIEREFREIHEIT: TIPPFLÄCHEN ≥ 44 × 44 PX

## `index.html` (4716 Zeilen) – Views, Modals & Haupt-Container

- **Views:** `#viewHome` (L534), `#viewCategory` (L790), `#viewPaths` (L797), `#viewPathDetail` (L800), `#viewCategoryHelp` (L807), `#viewExamSetup` (L814), `#viewTools` (L821), `#viewKnowledge` (L970), `#viewKnowledgeDetail` (L1408), `#viewSpace` (L1415), `#viewExercise` (L1625), `#viewExamResult` (L1907), `#viewWarmup` (L1914), `#viewMetronome` (L2015), `#viewTuner` (L2150), `#viewFreeplay` (L2238), `#viewFretboard` (L2340), `#viewCircle` (L2510), `#viewCapo` (L2517), `#viewNashville` (L2524), `#viewDrone` (L2545), `#viewTranspose` (L2644), `#viewPianoGuide` (L2651)
- **Modals:** `#exerciseTutorialBackdrop` (L1885), `#mixerBackdrop` (L2851), `#settingsBackdrop` (L3001), `#breakReminderBackdrop` (L3715), `#themeUnlockBackdrop` (L3732), `#homeworkShareBackdrop` (L3751), `#homeworkStartBackdrop` (L3795), `#whySoundBackdrop` (L3819), `#hearingComparisonBackdrop` (L3838), `#dailyRoundBackdrop` (L3879), `#explorerPinBackdrop` (L3935), `#accountSheetBackdrop` (L3975), `#profileImportBackdrop` (L4268), `#aboutBackdrop` (L4312)
- **Kern-Anker:** `#startupSplash` (L141), `#welcomeOnboarding` (L184), `#a11yAnnouncer` (L1624), `#exerciseModuleCard` (L1652), `#bottomNav` (L2784)
- **Skript-Ladeliste:** ab `L153` (115 `<script>`-Tags)

## App-Skripte (Lade-Reihenfolge aus `index.html`)

- **`js/mascot-fx.js`** (481 Z.): `MASCOT_FX_ANCHORS` (L27), `getMascotFxPoseKey` (L456), `getMascotFxAnchor` (L460), `renderMascotFx` (L465), `renderSplashMascotFx` (L470), `playMascotFxResonance` (L475), `playMascotFxNod` (L479)
- **`js/icons.js`** (367 Z.): `LAUSCHER_ICON_PATHS` (L22), `getLauscherIconSVG` (L332), `hydrateLauscherIcons` (L342)
- **`audio.js`** (5137 Z.): `triRand01` (L19), `isIOSLikeDevice` (L51), `setWebAudioSessionType` (L64), `buildNativeReverbIR` (L164), `buildLoopedPinkNoiseBuffer` (L222), `buildWhiteNoiseBuffer` (L267), `startSamplePackBundleLoading` (L5105)
- **`i18n.js`** (876 Z.): `registerLanguageBundle` (L165), `registerColocatedStatic` (L202), `registerColocatedQuotes` (L221), `registerColocatedTables` (L244), `registerColocatedPhrases` (L265), `applyFrenchTypography` (L286), `applyFrenchTypographyDeep` (L300)
- **`knowledge.js`** (1865 Z.): `registerKnowledgeBundle` (L9), `pickLocalizedKnowledgeData` (L63), `renderRelatedArticleLink` (L78), `renderMusicalFormArticle` (L85), `renderMusicHistoryArticle` (L127), `renderMusicalGenresArticle` (L160), `renderPhysicsReferenceHTML` (L197)
- **`version.js`** (17 Z.): `LAUSCHER_VERSION` (L13)
- **`legal.js`** (739 Z.): `LAUSCHER_LEGAL_DRAFT` (L26), `LAUSCHER_PRIVACY_URL` (L27), `LAUSCHER_TERMS_URL` (L28), `LAUSCHER_LICENSES_URL` (L29), `LAUSCHER_LEGAL_URLS` (L30), `LAUSCHER_MIT_BODY` (L36), `getLegalDocument` (L726)
- **`js/music-utils.js`** (171 Z.): `normalizePitchClass` (L20), `midiToFreq` (L26), `freqToMidi` (L31), `midiToNote` (L38), `noteToMidi` (L49), `midiToGermanNote` (L63), `formatPitchClassDisplay` (L73)
- **`js/themes-mascot.js`** (1516 Z.): `loadMascotMetalBundle` (L81), `loadMascotHdBundle` (L127), `pickNextMascotVariantIndex` (L173), `startMascotAmbientRotation` (L306), `renderSplashMascotInto` (L349), `pickReadableInk` (L735), `buildDerivedCustomThemeVars` (L776)
- **`js/hearing-comparison-plan.js`** (107 Z.): `isHearingComparisonTopic` (L33), `getHearingComparisonTopicSpec` (L37), `isHearingComparisonVariant` (L41), `isHearingComparisonPlan` (L46), `createHearingComparisonPlan` (L58), `getHearingComparisonTask` (L74), `evaluateHearingComparison` (L98)
- **`js/hearing-comparison-storage.js`** (145 Z.): `isHearingComparisonDay` (L6), `sanitizeHearingComparisonRun` (L11), `isHearingComparisonPair` (L19), `sanitizeHearingComparisons` (L26), `getHearingComparisonStatus` (L42), `formatHearingComparisonDay` (L49), `beginHearingComparisonAttempt` (L62)
- **`js/catalogs.js`** (3188 Z.): `getExerciseModeSpec` (L540), `registerExerciseMode` (L572), `getExerciseModeHandlers` (L599), `getExerciseModeHandler` (L606), `getExerciseModeLevelLabel` (L620), `getExerciseModeLevelSettingKey` (L636), `getExerciseModeCurrentLevel` (L640)
- **`js/achievements.js`** (1792 Z.): `pickAchievementLang` (L566), `playBonusThemeJingle` (L889), `openBonusThemeUnlockModal` (L900), `applyRevealedBonusTheme` (L928), `initBonusThemeUnlockModal` (L939), `evaluateAchievementUnlocks` (L960), `syncRetroactiveAchievements` (L1079)
- **`js/tuner-dsp.js`** (959 Z.): `tunerNoteToMidi` (L293), `tunerMidiToFreq` (L300), `tunerFreqToMidiFloat` (L304), `tunerRmsToDb` (L308), `getTunerDspProfile` (L312), `getTunerTranspositionSemis` (L317), `getTunerRailsbackOffset` (L325)
- **`js/state.js`** (1770 Z.): `applyThemeAndAppearance` (L901), `syncLanguageControls` (L1043), `syncAutoNextControls` (L1227), `syncAnswerSoundToggleUI` (L1261), `applyPracticeProgressToSettings` (L1331), `switchMixerTab` (L1414), `syncPianoSoundControls` (L1447)
- **`js/notation.js`** (2722 Z.): `pickRandomNotationNoteItem` (L375), `buildNotationNoteGlyph` (L516), `buildNotationGrandStaffSVG` (L601), `buildNotationNoteLabelSVG` (L703), `buildNotationStaffSVG` (L713), `buildNotationMiniStaffSVG` (L855), `buildNotationKnowledgeStaffSVG` (L897)
- **`js/notation-theory.js`** (156 Z.): `notationTheoryTitle` (L4), `notationTheoryHint` (L10), `notationTheoryPrompt` (L16), `notationTheoryLevelLabel` (L23), `notationKeyTonic` (L40), `notationKeyLabel` (L48), `buildNotationTheorySVG` (L146)
- **`js/modulation.js`** (98 Z.): `modulationRelationName` (L9), `modulationLevelLabel` (L15), `modulationDestination` (L23), `modulationChoice` (L29), `modulationChords` (L36), `generateModulation` (L51), `playModulationExample` (L70)
- **`js/phrase-listening.js`** (246 Z.): `isPhraseListeningMode` (L5), `renderPhraseLevels` (L102), `generatePhraseListening` (L122), `syncPhraseHeader` (L182), `buildPhrasePanel` (L188), `playPhraseExample` (L200), `playPhraseSequence` (L220)
- **`js/interval-help.js`** (1264 Z.): `syncIntervalHelpSettingsUI` (L69), `syncIntervalHelpChipUI` (L262), `buildIntervalAnchorMarkerSvgMarkup` (L302), `buildIntervalArcSvgMarkup` (L315), `buildIntervalMiniKeyboardSVG` (L355), `buildIntervalMiniFretboardSVG` (L533), `renderStageIntervalVisual` (L671)
- **`js/tempo-display.js`** (124 Z.): `isTempoBpmDisplayEnabled` (L14), `getTempoStepWord` (L22), `syncTempoPopoverUI` (L59), `syncExerciseTempoUI` (L68), `syncWarmupTempoUI` (L79), `syncTempoDisplaySettingsUI` (L95), `initTempoDisplayControls` (L118)
- **`js/notation-terms.js`** (1342 Z.): `pickNotationTermLang` (L162), `buildNotationMiniStaffLinesSVG` (L222), `buildSegnoGlyphInner` (L231), `buildCodaGlyphInner` (L245), `buildNotationSymbolSVG` (L255), `buildNotationFlowDiagramSVG` (L607), `playNotationTermDemo` (L755)
- **`js/navigation.js`** (2443 Z.): `stopWaveAnimation` (L7), `renderAboutModalContent` (L69), `openAboutHelp` (L107), `closeAboutHelp` (L119), `closeAboutSubPane` (L127), `openAboutLegal` (L139), `closeAboutLegal` (L196)
- **`js/knowledge-ui.js`** (3289 Z.): `buildKnowledgeSearchSnippet` (L211), `initKnowledgeSearch` (L443), `renderKnowledgeHub` (L468), `openKnowledgeRef` (L598), `openKnowledgeArticle` (L1278), `openCircleOfFifthsView` (L1309), `renderCircleOfFifthsView` (L1314)
- **`js/rhythm-wheel.js`** (843 Z.): `getRhythmWheelCurrentLang` (L200), `getRhythmWheelDefaultLabelMode` (L205), `buildRhythmWheelNotationSvg` (L237), `renderRhythmWheelSvg` (L376), `renderRhythmWheelInfoStrip` (L493), `startRhythmWheel` (L666), `stopRhythmWheel` (L701)
- **`js/categories-notation.js`** (684 Z.): `getNotationIntervalMenuItem` (L7), `renderNotationCategoryPage` (L18)
- **`js/categories.js`** (4665 Z.): `renderNodeRefreshHint` (L544), `closeCategoryProgressResetPopover` (L947), `renderCategoryProgressResetDropdown` (L967), `closeCategoryProgressResetDropdown` (L992), `renderCategoryProgressResetPopover` (L1023), `syncCategoryProgressResetButton` (L1062), `openCategoryProgressResetPopover` (L1089)
- **`js/generators.js`** (4040 Z.): `pickDueSessionReviewEntry` (L129), `pickSessionReviewKey` (L145), `pickTargetKeyWithSessionReview` (L171), `noteReviewConfusion` (L249), `pickWeightedReviewItem` (L286), `noteSessionReviewAnswer` (L310), `noteNotationReviewAnswer` (L344)
- **`js/notation-intervals.js`** (187 Z.): `isNotationIntervalMode` (L4), `getNotationIntervalVariant` (L8), `getNotationIntervalTitle` (L13), `getNotationIntervalPrompt` (L17), `getNotationIntervalHint` (L21), `getNotationIntervalLevelLabel` (L25), `playNotationInterval` (L178)
- **`js/notation-entry.js`** (426 Z.): `notationBuildTitle` (L4), `evaluateNotationEntry` (L61), `renderNotationBuildStage` (L148), `syncNotationEntryControls` (L207), `syncNotationEntrySlots` (L253), `renderNotationEntryControls` (L268), `playNotationEntrySolution` (L412)
- **`js/notation-chord-entry.js`** (100 Z.): `chordEntryTitle` (L4), `chordEntryHint` (L8), `chordEntryLevelLabel` (L13), `chordEntryPool` (L23), `chordEntryTones` (L32), `populateChordEntry` (L40), `evaluateChordEntry` (L85)
- **`js/exercises.js`** (3185 Z.): `applyPianoKeyboardGeometry` (L16), `renderNotationKeyboard` (L53), `renderSolfegeKeyboard` (L134), `buildMelodySlotRhythmHTML` (L276), `syncMelodyHeaderAndPromptUI` (L296), `pickMelodyClef` (L387), `buildMelodyRestGlyphSVG` (L445)
- **`js/exercise-stage.js`** (1179 Z.): `syncExerciseLandscapeDock` (L42), `fitExerciseLayout` (L176), `initExerciseFitObserver` (L308), `announceForScreenReader` (L356), `initAnswerFeedbackAnnouncer` (L374), `renderStageStreakUI` (L433), `syncExerciseStreakScope` (L541)
- **`js/exercise-notation.js`** (1304 Z.): `renderInlineNotationKeyPopover` (L30), `applyInlineNotationKeyMode` (L101), `syncNotationPaceUI` (L185), `syncNotationPaceVisibility` (L207), `syncNotationHeaderUI` (L228), `renderNotationStaffPanel` (L363), `handleNotationTileChoice` (L516)
- **`js/playback.js`** (3692 Z.): `handleAnswer` (L7), `handleDefaultAnswer` (L20), `playMelodicIntervalPair` (L280), `playWrongAnswerCompareSide` (L308), `handleRhythmDictationChoice` (L476), `loadTapLatencyExtraMs` (L725), `saveTapLatencyExtraMs` (L739)
- **`js/musical-moments.js`** (302 Z.): `getHighestMidiOfPc` (L79), `buildIntervalEchoVoicing` (L84), `getIntervalEchoKeyName` (L125), `buildIntervalSuccessEcho` (L148), `pickSuccessEchoScene` (L231), `playSuccessEcho` (L269), `initSuccessEcho` (L298)
- **`js/tutorial-recipes.js`** (3266 Z.): `buildTaperedQuadArcPath` (L12), `buildTutorialStairSvg` (L63), `buildTutorialJourneySvg` (L173), `buildTutorialPulseSvg` (L223), `buildCuratedIntervalDemoExercise` (L270), `buildCuratedCadenceDemoExercise` (L389), `buildCuratedRhythmTapDemoExercise` (L427)
- **`js/notation-melody-entry.js`** (263 Z.): `melodyEntryTitle` (L4), `melodyEntryPrompt` (L8), `melodyEntryHint` (L12), `melodyEntryKeyHint` (L17), `evaluateMelodyEntry` (L115), `renderMelodyEntryStage` (L179), `playMelodyEntry` (L195)
- **`js/notation-rhythm-entry.js`** (1640 Z.): `evaluateRhythmEntry` (L313), `pickRhythmEntryLevelBars` (L361), `generateRhythmEntryExercise` (L432), `playRhythmEntry` (L841), `playRhythmEntrySingleBar` (L912), `playRhythmEntryMetronome` (L924), `buildRhythmRestSvg` (L963)
- **`js/notation-melody-dictation.js`** (2263 Z.): `buildMelodyDictationIntroCadence` (L260), `evaluateMelodyDictation` (L386), `generateWideMelodyDictationDegrees` (L505), `buildMelodyDictationTargetBars` (L551), `pickMelodyDictationExerciseData` (L629), `generateMelodyDictationExercise` (L781), `playMelodyDictation` (L1384)
- **`js/voice-dictation.js`** (448 Z.): `getVoiceDictationMeter` (L10), `interpretMelodyBarForPlayback` (L17), `createVoiceDictationScore` (L104), `createVoiceCadenceScore` (L121), `getVoiceDictationSpans` (L151), `evaluateVoiceDictation` (L238), `playVoiceDictation` (L358)
- **`js/jazz-harmony.js`** (55 Z.): `JAZZ_VOICING_LEVELS` (L4), `buildJazzVoicing` (L12), `buildJazzVoicingChoices` (L30), `validateJazzVoicings` (L37), `jazzVoicingScore` (L47)
- **`js/jazz-voicings.js`** (269 Z.): `renderJazzVoicingLevels` (L24), `buildJazzExercise` (L49), `generateJazzExercise` (L61), `renderJazzTones` (L77), `renderJazzExercise` (L96), `playJazzVoicing` (L139), `evaluateJazzAnswer` (L163)
- **`js/jazz-progressions.js`** (429 Z.): `buildJazzProgression` (L62), `generateJazzProgression` (L81), `playJazzExample` (L98), `playJazzProgression` (L116), `renderJazzProgressionLevels` (L225), `syncJazzProgression` (L244), `renderJazzProgression` (L261)
- **`js/voice-listening.js`** (1508 Z.): `buildVoiceListeningExerciseFromSpec` (L867), `generateVoiceListeningExercise` (L931), `buildVoiceListeningChoiceSVG` (L946), `handleVoiceListeningPlaybackStatus` (L1019), `playVoiceListeningPassage` (L1079), `playVoiceListeningCompare` (L1101), `playVoiceListeningTonic` (L1121)
- **`js/jazz-phrases.js`** (2558 Z.): `buildJazzPhraseAccompanimentChord` (L514), `buildJazzPhraseExerciseFromSpec` (L786), `generateJazzPhraseExercise` (L912), `playJazzPhrase` (L977), `playJazzPhraseStartNote` (L1022), `playJazzPhraseArticleExample` (L1035), `evaluateJazzPhraseDraft` (L1450)
- **`js/notation-two-voice.js`** (2308 Z.): `buildTwoVoiceEmptyFixedGrid` (L674), `generateTwoVoiceDictationExercise` (L766), `syncTwoVoiceUI` (L809), `switchTwoVoiceActiveVoice` (L816), `handleTwoVoicePlaybackStatus` (L1373), `playTwoVoicePassage` (L1396), `playTwoVoiceActiveVoiceHelp` (L1424)
- **`js/cadence-dictation.js`** (2035 Z.): `evaluateCadenceDictationSymbol` (L325), `evaluateCadenceDictationVoicePositions` (L373), `evaluateCadenceDictation` (L435), `pickCadenceDictationTemplate` (L571), `generateCadenceDictationExercise` (L640), `syncCadenceDictationEditorCursor` (L651), `handleCadenceDictationPlaybackStatus` (L968)
- **`js/tutorial.js`** (3216 Z.): `pickNextGraduatedScaffoldText` (L42), `syncTutorialSettingsControls` (L103), `syncSingAlongForTutorial` (L664), `renderTutorialCardActions` (L710), `syncExerciseDemoButtonUI` (L798), `stopExerciseTutorial` (L806), `openExerciseTutorialIntro` (L907)
- **`js/profile.js`** (3792 Z.): `syncMixerSliders` (L7), `applyModeAndLevelFromConfig` (L166), `openQuickMixSettingsFromHome` (L280), `renderHomeQuickMixBar` (L287), `syncHomeQuickMixToggle` (L408), `syncHomeFocusHighlights` (L435), `applyHomeFreshStartSuggestion` (L517)
- **`app.js`** (1881 Z.): `PWA_UPDATE_TOAST_ENABLED` (L17), `PWA_UPDATE_TOAST_KEY` (L18), `canApplyPwaUpdateNow` (L32), `tryActivatePendingPwaUpdate` (L62), `showPendingPwaUpdatedNotice` (L84), `initPwaServiceWorker` (L121), `initKeyboardFocusVisibility` (L204)
- **`js/warmup.js`** (1993 Z.): `syncWarmupBreathLegendActive` (L777), `renderWarmupBreathLegend` (L785), `stopWarmupBreathPhaseTimer` (L865), `startWarmupBreathPhaseTimer` (L872), `stopWarmupSirenAnimation` (L892), `renderWarmupSirenStage` (L915), `startWarmupSirenAnimation` (L972)
- **`js/metronome.js`** (1060 Z.): `syncMetronomeTransportUI` (L103), `startMetronome` (L312), `stopMetronome` (L343), `openMetronomeBpmEditor` (L368), `closeMetronomeBpmEditor` (L379), `renderMetronomeBpmUI` (L450), `handleMetronomeTap` (L507)
- **`js/tuner.js`** (2556 Z.): `applyTunerBandpass` (L162), `buildTunerGauge` (L774), `renderTunerBadges` (L1106), `renderTunerReadout` (L1141), `renderTunerStrings` (L1202), `renderTunerContextRow` (L1232), `syncTunerDisplayModeUI` (L1273)
- **`js/pitch-capture.js`** (356 Z.): `isPitchCaptureRunning` (L53), `isPitchCaptureBluetooth` (L57), `setPitchCaptureListener` (L62), `setPitchCaptureFloorFrozen` (L70), `startPitchCapture` (L90), `startPitchCaptureInternal` (L99), `stopPitchCapture` (L235)
- **`js/sing-match.js`** (1989 Z.): `evaluateSungPitch` (L244), `evaluateSungSequence` (L391), `stopSingMatchCapture` (L488), `startSingMatchRound` (L537), `playSingMatchPrompt` (L683), `applySingSequenceResult` (L905), `applySingMatchResult` (L964)
- **`js/sing-melody.js`** (564 Z.): `getSingMelodyLevelConfig` (L66), `getSingMelodyLevelLabel` (L71), `getSingMelodyLevelDesc` (L83), `buildSingMelodyDegreeIndices` (L103), `generateSingMelodyExercise` (L183), `buildTutorialSingMelodySvg` (L351), `buildCuratedSingMelodyDemoExercise` (L381)
- **`js/aural.js`** (548 Z.): `renderAuralLevels` (L34), `buildAuralExercise` (L110), `generateAural` (L179), `playAuralEvents` (L227), `playAural` (L239), `playAuralSelfComparison` (L373), `syncAural` (L383)
- **`js/sing-voice.js`** (107 Z.): `singVoiceHint` (L4), `singVoiceLevelLabel` (L9), `singVoiceTemplates` (L17), `buildSingVoice` (L26), `generateSingVoice` (L49), `singVoiceDemo` (L58), `previewSingVoice` (L62)
- **`js/sing-sight.js`** (155 Z.): `getSingSightLevelLabel` (L13), `singSightHint` (L23), `singSightInstruction` (L27), `buildSingSightPhrase` (L31), `generateSingSightExercise` (L61), `renderSingSight` (L87), `playSingSightExample` (L111)
- **`js/soundstage.js`** (1464 Z.): `buildSoundstageInstrumentIconSVG` (L85), `buildSoundstageArrangement` (L114), `pickDistinctPanValues` (L458), `generateProdSoundstageExercise` (L474), `buildSoundstageVisualSVG` (L648), `renderSoundstageVisual` (L756), `renderSoundstageAnswerUI` (L805)
- **`js/midi.js`** (1978 Z.): `evaluateMidiNotationMatch` (L191), `evaluateMidiChordMatch` (L248), `loadMidiPrefs` (L337), `saveMidiPrefs` (L356), `applyMidiLocalControl` (L486), `syncMidiLocalControlState` (L501), `playMidiAppTone` (L516)
- **`js/midi-play.js`** (1756 Z.): `evaluateMidiIntervalAttempt` (L39), `evaluateMidiChordAttempt` (L66), `evaluateMidiScaleStep` (L81), `evaluateMidiScaleExamRun` (L146), `syncMidiDirChip` (L307), `playMidiPlayPrompt` (L320), `playMidiPlaySolution` (L340)
- **`js/haptics.js`** (66 Z.): `HAPTICS_STORAGE_KEY` (L4), `cancelExerciseHaptics` (L8), `playLightImpact` (L13), `setExerciseHaptics` (L21), `initExerciseHaptics` (L31), `canPlayExerciseHaptics` (L45), `playExerciseHaptics` (L54)
- **`js/freeplay.js`** (1382 Z.): `renderFreeplayMiniStaff` (L523), `playFreeplayNotes` (L659), `playFreeplayArpeggio` (L686), `syncFreeplayKeyboardRangeUI` (L837), `renderFreeplayKeyboard` (L890), `handleFreeplayKeyDown` (L1041), `handleFreeplayKeyUp` (L1078)
- **`js/fretboard.js`** (1814 Z.): `stopFretboardStringVibrations` (L169), `generateGuitarChordVoicings` (L469), `playFretboardSingleNote` (L788), `playFretboardFrets` (L797), `playFretboardScaleRun` (L818), `playFretboardScaleCompanionChord` (L874), `loadFretboardChordVoicings` (L890)
- **`js/nashville.js`** (589 Z.): `buildNnsChordNoteNames` (L201), `stopNashvillePlayback` (L219), `playNnsSingleToken` (L233), `renderNashvilleDiagramSVG` (L268), `buildNnsChevronSvg` (L369), `renderNashvilleView` (L373), `openNashvilleView` (L586)
- **`js/capo.js`** (275 Z.): `getCapoState` (L13), `bindCapoOutsideClickCloser` (L33), `closeCapoDropdowns` (L43), `renderCapoView` (L57), `bindCapoViewEvents` (L199), `openCapoView` (L271)
- **`js/drone.js`** (412 Z.): `applyDroneChange` (L145), `stopDroneSession` (L159), `playDroneTargetTone` (L190), `renderDroneRootGrid` (L204), `renderDroneOptionGrids` (L214), `renderDroneTargetGrid` (L236), `syncDroneView` (L255)
- **`js/intonation.js`** (550 Z.): `buildIntonationFrequencies` (L136), `pickIntonationRandomInt` (L151), `pickIntonationChoiceKey` (L158), `generateIntonationExercise` (L170), `playIntonationCueForExercise` (L259), `playIntonationExercise` (L275), `playIntonationReference` (L312)
- **`js/transpose.js`** (630 Z.): `getTransposeInstrumentById` (L168), `getTransposeInstrumentName` (L172), `playTransposeReferencePitch` (L275), `renderTransposeModePills` (L291), `renderTransposeView` (L300), `initTransposeEventListeners` (L538), `openTransposeView` (L624)
- **`js/piano-guide.js`** (918 Z.): `stopPianoGuideSession` (L73), `playPianoGuideNote` (L382), `playPianoGuideChord` (L396), `playPianoGuideScale` (L422), `renderPianoGuideKeyboard` (L451), `renderPianoGuideRootGrid` (L509), `renderPianoGuideQualityGrid` (L519)
- **`js/onboarding.js`** (714 Z.): `syncWelcomeBeginnerOptInUI` (L113), `applyWelcomeBeginnerPreset` (L145), `renderWelcomeProgress` (L163), `renderWelcomeLanguageList` (L179), `renderWelcomeProfileStep` (L206), `renderWelcomeFocusStep` (L255), `renderWelcomeGreetStep` (L288)
- **`js/exam.js`** (3990 Z.): `buildExamCustomIntervalScopeOptionsHtml` (L341), `buildExamCustomIntervalControlsHtml` (L347), `buildExamCustomSolfegeControlsHtml` (L390), `buildExamLevelTileHtml` (L476), `openExamSetupPage` (L505), `buildExamQuestionPlan` (L880), `buildMixedExamQuestionSpecs` (L922)
- **`js/hearing-comparison.js`** (1259 Z.): `syncHearingComparisonMidnightTimer` (L31), `buildLearningPathHearingComparisonHtml` (L250), `renderSpaceHearingComparison` (L267), `openHearingComparisonFromEntry` (L352), `openHearingComparison` (L403), `openHearingComparisonResult` (L424), `stopHearingComparisonPlayback` (L468)
- **`js/practice-insights.js`** (1358 Z.): `notePracticeTimeActivity` (L52), `startFocusDrill` (L349), `pickFocusDrillKey` (L383), `noteFocusDrillSkipped` (L397), `buildFocusDrillCompletionFeedback` (L405), `noteFocusDrillSolved` (L464), `renderHomeTrickyHint` (L496)
- **`js/musical-encore.js`** (196 Z.): `getEncorePieces` (L25), `stopMusicalEncore` (L39), `buildEncoreEvents` (L48), `playMusicalEncore` (L89), `openMusicalEncore` (L142), `renderMusicalEncore` (L148), `initMusicalEncore` (L179)
- **`js/daily-round.js`** (1035 Z.): `pickDailyRoundPolishTarget` (L193), `pickDailyRoundRefreshTarget` (L264), `pickDailyRoundWarmupTarget` (L295), `pickDailyRoundImpulseTarget` (L333), `buildDailyRoundPlan` (L359), `applyDailyRoundBlockSettings` (L492), `startDailyRound` (L521)
- **`js/practice-mix.js`** (1224 Z.): `applyFullExerciseConfigToState` (L45), `getExerciseModeLocalizedName` (L126), `saveExerciseToProfile` (L255), `applyPracticeMixStepSettings` (L366), `stopPracticeMixTicker` (L392), `startPracticeMixTicker` (L407), `startPracticeMix` (L516)
- **`js/learning-paths.js`** (1484 Z.): `stopActiveLearningPath` (L957), `noteLearningPathNodeResult` (L1073), `buildLearningPathTile` (L1101), `renderWelcomePathChoices` (L1110), `buildLearningPathProgressBar` (L1140), `openLearningPathsOverview` (L1144), `openLearningPathDetail` (L1148)
- **`js/reminders.js`** (1430 Z.): `applyReminderPersonalGreeting` (L426), `buildReminderRecencyMessages` (L445), `buildReminderProgressMessages` (L599), `buildReminderGeneralMessages` (L713), `pickUnusedReminderMessage` (L742), `buildLocalReminderMessageCandidates` (L756), `buildReminderUpcomingSlots` (L797)
- **`js/homework.js`** (1469 Z.): `generateQrMatrix` (L282), `renderQrCodeSvg` (L389), `buildHomeworkPayloadFromCurrentExercise` (L589), `buildHomeworkPayloadFromMix` (L627), `buildHomeworkPayloadFromSavedExercise` (L639), `buildHomeworkShareUrl` (L788), `applyHomeworkConfigAndLaunch` (L933)
- **`js/explorer.js`** (727 Z.): `applyExplorerCategoryNodeFilter` (L183), `syncExplorerModeUI` (L244), `saveExplorerPinHash` (L455), `syncExplorerPinDots` (L473), `openExplorerPinModal` (L493), `closeExplorerPinModalToReturn` (L543), `handleExplorerPinFormSubmit` (L565)
- **`js/knowledge-bridge.js`** (523 Z.): `buildWhySoundIntervalCard` (L117), `buildWhySoundChordCard` (L150), `buildWhySoundModeCard` (L184), `buildWhySoundCadenceCard` (L208), `buildWhySoundCadenceEndingCard` (L276), `buildWhySoundCard` (L316), `syncWhySoundButton` (L338)
