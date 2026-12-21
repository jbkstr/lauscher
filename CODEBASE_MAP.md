# Lauscher • Codebase-Map (automatisch erzeugt)

Kompakter Zeilen-Wegweiser für schnelle, token-sparende Orientierung. **Nicht von Hand bearbeiten** – neu erzeugen mit `python3 scripts/build-map.py` (läuft bei `scripts/finish.py` automatisch mit).

## `css/tokens-themes.css` (1130 Zeilen)

- `L1–66` SCHRIFT: Lauscher Sans (SIL Open Font License 1.1, siehe fonts/LauscherSans/OFL.txt)
- `L67–1130` ÜBERSCHRIFTEN-SCHRIFT: Lauscher Display (SIL OFL 1.1, fonts/LauscherDisplay/OFL.txt)

## `css/base-nav-views.css` (2829 Zeilen)

- `L2–153` TOP APP BAR
- `L154–1213` BÜHNE & SCROLLBARE ANSICHTEN (HOME, KATEGORIE, WISSEN)
- `L1214–1539` UNTERSEITE EINES ÜBUNGSTYPS (#viewCategory)
- `L1540–2212` PERSÖNLICHE STARTSEITEN-BEGRÜSSUNG & KONTO (#viewSpace)
- `L2213–2829` WISSENS-BEREICH (HUB & DETAIL-UNTERSEITEN)

## `css/exercise-stage.css` (1599 Zeilen)

- `L2–869` AKTIVE ÜBUNGS-BÜHNE (#viewExercise)
- `L870–1546` SOLFÈGE KLAVIATUR (H bis D)
- `L1547–1599` FESTE UNTERE REITER-LEISTE (4 Icons, kein Text)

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

## `css/input-landscape-tools.css` (6088 Zeilen)

- `L2–391` „… TREFFEN“: NACHSINGEN MIT RÜCKMELDUNG (js/sing-match.js)
- `L392–822` MIDI-EINGABE, EINSTELLUNGEN & MIDI-SPIELÜBUNGEN
- `L823–940` BARRIEREFREIHEIT: ZOOM & EINGABEFELDER
- `L941–1944` HAUSAUFGABEN-LINKS & OFFLINE-QR-CODE
- `L1945–3393` QUERFORMAT-UNTERSTÜTZUNG (KLAVIERPULT, TABLET, DESKTOP & SMARTPHONE)
- `L3394–3800` ENTDECKER-MODUS (KINDER & EINSTEIGER) & ELTERN-PIN
- `L3801–3938` PROFIL LADEN: BESTÄTIGUNG (#profileImportBackdrop)
- `L3939–4780` INTERVALL-ABSTANDSHILFE & MINI-VISUALISIERUNG
- `L4781–5311` STEREOBILD & PANORAMA (SOUNDSTAGE-TRAINER)
- `L5312–5624` WERKZEUG: TRANSPONIERENDE INSTRUMENTE (#viewTranspose)
- `L5625–5919` WERKZEUG: BORDUN & STIMMTON (#viewDrone)
- `L5920–6088` WERKZEUG: KLAVIATUR (#viewPianoGuide)

## `css/account-categories-hubs.css` (5602 Zeilen)

- `L2–1810` KONTO „CLEAN“ (#viewSpace, Dez. 2026)
- `L1811–2524` APP-EINSTELLUNGEN „CLEAN“ (#settingsBackdrop)
- `L2525–3411` ÜBUNGSAUSWAHL „CLEAN“ (#viewCategory, alle 10 Kategorien)
- `L3412–3600` LERNPFADE (#viewPaths, #viewPathDetail, js/learning-paths.js)
- `L3601–4502` WISSEN „CLEAN“ (#viewKnowledge, #viewKnowledgeDetail, #viewCategoryHelp)
- `L4503–5602` WERKZEUGE „CLEAN“ (#viewTools + alle 10 Werkzeug-Unteransichten)

## `css/exercise-fit-touch.css` (5825 Zeilen)

- `L2–1678` ÜBUNGEN „CLEAN“ (#viewExercise, #viewWarmup, #viewExamResult & #whySoundBackdrop)
- `L1679–2645` PRÜFUNGEN „CLEAN“ (#viewExamSetup, #viewExamResult & Prüfungsverlauf im Konto-Blatt)
- `L2646–3083` ÜBE-ÜBERBLICK: ANKLICKBARE TAGE, TAGES-BLATT & KONTO-RESET-BESTÄTIGUNG
- `L3084–3502` LAUTSTÄRKE & MIXER „CLEAN“ (#mixerBackdrop)
- `L3503–3859` Interaktives Rhythmus-Rad (Wissensreiter „Rhythmus & Takte“, Punkt 3)
- `L3860–5825` BARRIEREFREIHEIT: TIPPFLÄCHEN ≥ 44 × 44 PX

## `index.html` (4659 Zeilen) – Views, Modals & Haupt-Container

- **Views:** `#viewHome` (L495), `#viewCategory` (L751), `#viewPaths` (L758), `#viewPathDetail` (L761), `#viewCategoryHelp` (L768), `#viewExamSetup` (L775), `#viewTools` (L782), `#viewKnowledge` (L931), `#viewKnowledgeDetail` (L1369), `#viewSpace` (L1376), `#viewExercise` (L1579), `#viewExamResult` (L1861), `#viewWarmup` (L1868), `#viewMetronome` (L1969), `#viewTuner` (L2104), `#viewFreeplay` (L2192), `#viewFretboard` (L2294), `#viewCircle` (L2464), `#viewCapo` (L2471), `#viewNashville` (L2478), `#viewDrone` (L2499), `#viewTranspose` (L2598), `#viewPianoGuide` (L2605)
- **Modals:** `#exerciseTutorialBackdrop` (L1839), `#mixerBackdrop` (L2805), `#settingsBackdrop` (L2955), `#breakReminderBackdrop` (L3662), `#themeUnlockBackdrop` (L3679), `#homeworkShareBackdrop` (L3698), `#homeworkStartBackdrop` (L3742), `#whySoundBackdrop` (L3766), `#hearingComparisonBackdrop` (L3785), `#dailyRoundBackdrop` (L3826), `#explorerPinBackdrop` (L3882), `#accountSheetBackdrop` (L3922), `#profileImportBackdrop` (L4215), `#aboutBackdrop` (L4259)
- **Kern-Anker:** `#startupSplash` (L141), `#welcomeOnboarding` (L184), `#a11yAnnouncer` (L1578), `#exerciseModuleCard` (L1606), `#bottomNav` (L2738)
- **Skript-Ladeliste:** ab `L153` (111 `<script>`-Tags)

## App-Skripte (Lade-Reihenfolge aus `index.html`)

- **`js/mascot-fx.js`** (481 Z.): `MASCOT_FX_ANCHORS` (L27), `getMascotFxPoseKey` (L456), `getMascotFxAnchor` (L460), `renderMascotFx` (L465), `renderSplashMascotFx` (L470), `playMascotFxResonance` (L475), `playMascotFxNod` (L479)
- **`js/icons.js`** (366 Z.): `LAUSCHER_ICON_PATHS` (L22), `getLauscherIconSVG` (L331), `hydrateLauscherIcons` (L341)
- **`audio.js`** (5111 Z.): `triRand01` (L19), `isIOSLikeDevice` (L51), `setWebAudioSessionType` (L64), `buildNativeReverbIR` (L164), `buildLoopedPinkNoiseBuffer` (L222), `buildWhiteNoiseBuffer` (L267), `startSamplePackBundleLoading` (L5079)
- **`i18n.js`** (876 Z.): `registerLanguageBundle` (L165), `registerColocatedStatic` (L202), `registerColocatedQuotes` (L221), `registerColocatedTables` (L244), `registerColocatedPhrases` (L265), `applyFrenchTypography` (L286), `applyFrenchTypographyDeep` (L300)
- **`knowledge.js`** (1865 Z.): `registerKnowledgeBundle` (L9), `pickLocalizedKnowledgeData` (L63), `renderRelatedArticleLink` (L78), `renderMusicalFormArticle` (L85), `renderMusicHistoryArticle` (L127), `renderMusicalGenresArticle` (L160), `renderPhysicsReferenceHTML` (L197)
- **`version.js`** (17 Z.): `LAUSCHER_VERSION` (L13)
- **`legal.js`** (737 Z.): `LAUSCHER_LEGAL_DRAFT` (L26), `LAUSCHER_PRIVACY_URL` (L27), `LAUSCHER_TERMS_URL` (L28), `LAUSCHER_LICENSES_URL` (L29), `LAUSCHER_LEGAL_URLS` (L30), `LAUSCHER_MIT_BODY` (L36), `getLegalDocument` (L724)
- **`js/music-utils.js`** (171 Z.): `normalizePitchClass` (L20), `midiToFreq` (L26), `freqToMidi` (L31), `midiToNote` (L38), `noteToMidi` (L49), `midiToGermanNote` (L63), `formatPitchClassDisplay` (L73)
- **`js/themes-mascot.js`** (1516 Z.): `loadMascotMetalBundle` (L81), `loadMascotHdBundle` (L127), `pickNextMascotVariantIndex` (L173), `startMascotAmbientRotation` (L306), `renderSplashMascotInto` (L349), `pickReadableInk` (L735), `buildDerivedCustomThemeVars` (L776)
- **`js/hearing-comparison-plan.js`** (69 Z.): `HEARING_COMPARISON_PLAN_VERSION` (L6), `isHearingComparisonVariant` (L10), `isHearingComparisonPlan` (L15), `createHearingComparisonPlan` (L27), `getHearingComparisonTask` (L42), `isCompleteHearingComparison` (L50), `evaluateHearingComparison` (L60)
- **`js/hearing-comparison-storage.js`** (136 Z.): `isHearingComparisonDay` (L6), `sanitizeHearingComparisonRun` (L11), `isHearingComparisonPair` (L19), `sanitizeHearingComparisons` (L26), `getHearingComparisonStatus` (L36), `formatHearingComparisonDay` (L43), `beginHearingComparisonAttempt` (L56)
- **`js/catalogs.js`** (3132 Z.): `getExerciseModeSpec` (L510), `registerExerciseMode` (L541), `getExerciseModeHandlers` (L568), `getExerciseModeHandler` (L575), `getExerciseModeLevelLabel` (L585), `getExerciseModeLevelSettingKey` (L601), `getExerciseModeCurrentLevel` (L605)
- **`js/achievements.js`** (1792 Z.): `pickAchievementLang` (L566), `playBonusThemeJingle` (L889), `openBonusThemeUnlockModal` (L900), `applyRevealedBonusTheme` (L928), `initBonusThemeUnlockModal` (L939), `evaluateAchievementUnlocks` (L960), `syncRetroactiveAchievements` (L1079)
- **`js/tuner-dsp.js`** (959 Z.): `tunerNoteToMidi` (L293), `tunerMidiToFreq` (L300), `tunerFreqToMidiFloat` (L304), `tunerRmsToDb` (L308), `getTunerDspProfile` (L312), `getTunerTranspositionSemis` (L317), `getTunerRailsbackOffset` (L325)
- **`js/state.js`** (1756 Z.): `applyThemeAndAppearance` (L896), `syncLanguageControls` (L1038), `syncAutoNextControls` (L1222), `syncAnswerSoundToggleUI` (L1256), `applyPracticeProgressToSettings` (L1322), `switchMixerTab` (L1405), `syncPianoSoundControls` (L1438)
- **`js/notation.js`** (2722 Z.): `pickRandomNotationNoteItem` (L375), `buildNotationNoteGlyph` (L516), `buildNotationGrandStaffSVG` (L601), `buildNotationNoteLabelSVG` (L703), `buildNotationStaffSVG` (L713), `buildNotationMiniStaffSVG` (L855), `buildNotationKnowledgeStaffSVG` (L897)
- **`js/notation-theory.js`** (156 Z.): `notationTheoryTitle` (L4), `notationTheoryHint` (L10), `notationTheoryPrompt` (L16), `notationTheoryLevelLabel` (L23), `notationKeyTonic` (L40), `notationKeyLabel` (L48), `buildNotationTheorySVG` (L146)
- **`js/modulation.js`** (98 Z.): `modulationRelationName` (L9), `modulationLevelLabel` (L15), `modulationDestination` (L23), `modulationChoice` (L29), `modulationChords` (L36), `generateModulation` (L51), `playModulationExample` (L70)
- **`js/phrase-listening.js`** (246 Z.): `isPhraseListeningMode` (L5), `renderPhraseLevels` (L102), `generatePhraseListening` (L122), `syncPhraseHeader` (L182), `buildPhrasePanel` (L188), `playPhraseExample` (L200), `playPhraseSequence` (L220)
- **`js/interval-help.js`** (1264 Z.): `syncIntervalHelpSettingsUI` (L69), `syncIntervalHelpChipUI` (L262), `buildIntervalAnchorMarkerSvgMarkup` (L302), `buildIntervalArcSvgMarkup` (L315), `buildIntervalMiniKeyboardSVG` (L355), `buildIntervalMiniFretboardSVG` (L533), `renderStageIntervalVisual` (L671)
- **`js/tempo-display.js`** (124 Z.): `isTempoBpmDisplayEnabled` (L14), `getTempoStepWord` (L22), `syncTempoPopoverUI` (L59), `syncExerciseTempoUI` (L68), `syncWarmupTempoUI` (L79), `syncTempoDisplaySettingsUI` (L95), `initTempoDisplayControls` (L118)
- **`js/notation-terms.js`** (1342 Z.): `pickNotationTermLang` (L162), `buildNotationMiniStaffLinesSVG` (L222), `buildSegnoGlyphInner` (L231), `buildCodaGlyphInner` (L245), `buildNotationSymbolSVG` (L255), `buildNotationFlowDiagramSVG` (L607), `playNotationTermDemo` (L755)
- **`js/navigation.js`** (2433 Z.): `stopWaveAnimation` (L7), `renderAboutModalContent` (L69), `openAboutHelp` (L107), `closeAboutHelp` (L119), `closeAboutSubPane` (L127), `openAboutLegal` (L139), `closeAboutLegal` (L196)
- **`js/knowledge-ui.js`** (3278 Z.): `buildKnowledgeSearchSnippet` (L211), `initKnowledgeSearch` (L441), `renderKnowledgeHub` (L466), `openKnowledgeRef` (L596), `openKnowledgeArticle` (L1276), `openCircleOfFifthsView` (L1307), `renderCircleOfFifthsView` (L1312)
- **`js/rhythm-wheel.js`** (843 Z.): `getRhythmWheelCurrentLang` (L200), `getRhythmWheelDefaultLabelMode` (L205), `buildRhythmWheelNotationSvg` (L237), `renderRhythmWheelSvg` (L376), `renderRhythmWheelInfoStrip` (L493), `startRhythmWheel` (L666), `stopRhythmWheel` (L701)
- **`js/categories-notation.js`** (684 Z.): `getNotationIntervalMenuItem` (L7), `renderNotationCategoryPage` (L18)
- **`js/categories.js`** (3952 Z.): `renderNodeRefreshHint` (L541), `fitCategoryNodeCircleLabels` (L617), `syncCategoryDetailsUI` (L640), `initCategoryDetailsToggle` (L747), `renderCategoryTypeTile` (L813), `renderCategoryLevelTiles` (L828), `pickCategoryTonalitySectionId` (L873)
- **`js/generators.js`** (4040 Z.): `pickDueSessionReviewEntry` (L129), `pickSessionReviewKey` (L145), `pickTargetKeyWithSessionReview` (L171), `noteReviewConfusion` (L249), `pickWeightedReviewItem` (L286), `noteSessionReviewAnswer` (L310), `noteNotationReviewAnswer` (L344)
- **`js/notation-intervals.js`** (187 Z.): `isNotationIntervalMode` (L4), `getNotationIntervalVariant` (L8), `getNotationIntervalTitle` (L13), `getNotationIntervalPrompt` (L17), `getNotationIntervalHint` (L21), `getNotationIntervalLevelLabel` (L25), `playNotationInterval` (L178)
- **`js/notation-entry.js`** (426 Z.): `notationBuildTitle` (L4), `evaluateNotationEntry` (L61), `renderNotationBuildStage` (L148), `syncNotationEntryControls` (L207), `syncNotationEntrySlots` (L253), `renderNotationEntryControls` (L268), `playNotationEntrySolution` (L412)
- **`js/notation-chord-entry.js`** (100 Z.): `chordEntryTitle` (L4), `chordEntryHint` (L8), `chordEntryLevelLabel` (L13), `chordEntryPool` (L23), `chordEntryTones` (L32), `populateChordEntry` (L40), `evaluateChordEntry` (L85)
- **`js/exercises.js`** (3185 Z.): `applyPianoKeyboardGeometry` (L16), `renderNotationKeyboard` (L53), `renderSolfegeKeyboard` (L134), `buildMelodySlotRhythmHTML` (L276), `syncMelodyHeaderAndPromptUI` (L296), `pickMelodyClef` (L387), `buildMelodyRestGlyphSVG` (L445)
- **`js/exercise-stage.js`** (1179 Z.): `syncExerciseLandscapeDock` (L42), `fitExerciseLayout` (L176), `initExerciseFitObserver` (L308), `announceForScreenReader` (L356), `initAnswerFeedbackAnnouncer` (L374), `renderStageStreakUI` (L433), `syncExerciseStreakScope` (L541)
- **`js/exercise-notation.js`** (1304 Z.): `renderInlineNotationKeyPopover` (L30), `applyInlineNotationKeyMode` (L101), `syncNotationPaceUI` (L185), `syncNotationPaceVisibility` (L207), `syncNotationHeaderUI` (L228), `renderNotationStaffPanel` (L363), `handleNotationTileChoice` (L516)
- **`js/playback.js`** (3676 Z.): `handleAnswer` (L7), `handleDefaultAnswer` (L20), `playMelodicIntervalPair` (L271), `playWrongAnswerCompareSide` (L299), `handleRhythmDictationChoice` (L467), `loadTapLatencyExtraMs` (L716), `saveTapLatencyExtraMs` (L730)
- **`js/tutorial-recipes.js`** (3266 Z.): `buildTaperedQuadArcPath` (L12), `buildTutorialStairSvg` (L63), `buildTutorialJourneySvg` (L173), `buildTutorialPulseSvg` (L223), `buildCuratedIntervalDemoExercise` (L270), `buildCuratedCadenceDemoExercise` (L389), `buildCuratedRhythmTapDemoExercise` (L427)
- **`js/notation-melody-entry.js`** (263 Z.): `melodyEntryTitle` (L4), `melodyEntryPrompt` (L8), `melodyEntryHint` (L12), `melodyEntryKeyHint` (L17), `evaluateMelodyEntry` (L115), `renderMelodyEntryStage` (L179), `playMelodyEntry` (L195)
- **`js/notation-rhythm-entry.js`** (1640 Z.): `evaluateRhythmEntry` (L313), `pickRhythmEntryLevelBars` (L361), `generateRhythmEntryExercise` (L432), `playRhythmEntry` (L841), `playRhythmEntrySingleBar` (L912), `playRhythmEntryMetronome` (L924), `buildRhythmRestSvg` (L963)
- **`js/notation-melody-dictation.js`** (2263 Z.): `buildMelodyDictationIntroCadence` (L260), `evaluateMelodyDictation` (L386), `generateWideMelodyDictationDegrees` (L505), `buildMelodyDictationTargetBars` (L551), `pickMelodyDictationExerciseData` (L629), `generateMelodyDictationExercise` (L781), `playMelodyDictation` (L1384)
- **`js/voice-dictation.js`** (281 Z.): `getVoiceDictationMeter` (L8), `createVoiceDictationScore` (L13), `createVoiceCadenceScore` (L30), `getVoiceDictationSpans` (L60), `createVoiceDictationEditor` (L71), `evaluateVoiceDictation` (L137), `playVoiceDictation` (L210)
- **`js/jazz-harmony.js`** (55 Z.): `JAZZ_VOICING_LEVELS` (L4), `buildJazzVoicing` (L12), `buildJazzVoicingChoices` (L30), `validateJazzVoicings` (L37), `jazzVoicingScore` (L47)
- **`js/jazz-voicings.js`** (266 Z.): `renderJazzVoicingLevels` (L24), `buildJazzExercise` (L49), `generateJazzExercise` (L61), `renderJazzTones` (L77), `renderJazzExercise` (L93), `playJazzVoicing` (L136), `evaluateJazzAnswer` (L160)
- **`js/jazz-progressions.js`** (429 Z.): `buildJazzProgression` (L62), `generateJazzProgression` (L81), `playJazzExample` (L98), `playJazzProgression` (L116), `renderJazzProgressionLevels` (L225), `syncJazzProgression` (L244), `renderJazzProgression` (L261)
- **`js/voice-listening.js`** (1508 Z.): `buildVoiceListeningExerciseFromSpec` (L867), `generateVoiceListeningExercise` (L931), `buildVoiceListeningChoiceSVG` (L946), `handleVoiceListeningPlaybackStatus` (L1019), `playVoiceListeningPassage` (L1079), `playVoiceListeningCompare` (L1101), `playVoiceListeningTonic` (L1121)
- **`js/notation-two-voice.js`** (2308 Z.): `buildTwoVoiceEmptyFixedGrid` (L674), `generateTwoVoiceDictationExercise` (L766), `syncTwoVoiceUI` (L809), `switchTwoVoiceActiveVoice` (L816), `handleTwoVoicePlaybackStatus` (L1373), `playTwoVoicePassage` (L1396), `playTwoVoiceActiveVoiceHelp` (L1424)
- **`js/cadence-dictation.js`** (2035 Z.): `evaluateCadenceDictationSymbol` (L325), `evaluateCadenceDictationVoicePositions` (L373), `evaluateCadenceDictation` (L435), `pickCadenceDictationTemplate` (L571), `generateCadenceDictationExercise` (L640), `syncCadenceDictationEditorCursor` (L651), `handleCadenceDictationPlaybackStatus` (L968)
- **`js/tutorial.js`** (3211 Z.): `pickNextGraduatedScaffoldText` (L42), `syncTutorialSettingsControls` (L103), `syncSingAlongForTutorial` (L659), `renderTutorialCardActions` (L705), `syncExerciseDemoButtonUI` (L793), `stopExerciseTutorial` (L801), `openExerciseTutorialIntro` (L902)
- **`js/profile.js`** (3782 Z.): `syncMixerSliders` (L7), `applyModeAndLevelFromConfig` (L166), `openQuickMixSettingsFromHome` (L278), `renderHomeQuickMixBar` (L285), `syncHomeQuickMixToggle` (L406), `syncHomeFocusHighlights` (L433), `applyHomeFreshStartSuggestion` (L515)
- **`app.js`** (1850 Z.): `PWA_UPDATE_TOAST_ENABLED` (L17), `PWA_UPDATE_TOAST_KEY` (L18), `canApplyPwaUpdateNow` (L32), `tryActivatePendingPwaUpdate` (L62), `showPendingPwaUpdatedNotice` (L84), `initPwaServiceWorker` (L121), `initKeyboardFocusVisibility` (L204)
- **`js/warmup.js`** (1993 Z.): `syncWarmupBreathLegendActive` (L777), `renderWarmupBreathLegend` (L785), `stopWarmupBreathPhaseTimer` (L865), `startWarmupBreathPhaseTimer` (L872), `stopWarmupSirenAnimation` (L892), `renderWarmupSirenStage` (L915), `startWarmupSirenAnimation` (L972)
- **`js/metronome.js`** (1060 Z.): `syncMetronomeTransportUI` (L103), `startMetronome` (L312), `stopMetronome` (L343), `openMetronomeBpmEditor` (L368), `closeMetronomeBpmEditor` (L379), `renderMetronomeBpmUI` (L450), `handleMetronomeTap` (L507)
- **`js/tuner.js`** (2556 Z.): `applyTunerBandpass` (L162), `buildTunerGauge` (L774), `renderTunerBadges` (L1106), `renderTunerReadout` (L1141), `renderTunerStrings` (L1202), `renderTunerContextRow` (L1232), `syncTunerDisplayModeUI` (L1273)
- **`js/pitch-capture.js`** (356 Z.): `isPitchCaptureRunning` (L53), `isPitchCaptureBluetooth` (L57), `setPitchCaptureListener` (L62), `setPitchCaptureFloorFrozen` (L70), `startPitchCapture` (L90), `startPitchCaptureInternal` (L99), `stopPitchCapture` (L235)
- **`js/sing-match.js`** (1971 Z.): `evaluateSungPitch` (L243), `evaluateSungSequence` (L390), `stopSingMatchCapture` (L487), `startSingMatchRound` (L536), `playSingMatchPrompt` (L677), `applySingSequenceResult` (L887), `applySingMatchResult` (L946)
- **`js/sing-melody.js`** (564 Z.): `getSingMelodyLevelConfig` (L66), `getSingMelodyLevelLabel` (L71), `getSingMelodyLevelDesc` (L83), `buildSingMelodyDegreeIndices` (L103), `generateSingMelodyExercise` (L183), `buildTutorialSingMelodySvg` (L351), `buildCuratedSingMelodyDemoExercise` (L381)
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
- **`js/hearing-comparison.js`** (1066 Z.): `syncHearingComparisonMidnightTimer` (L17), `buildLearningPathHearingComparisonHtml` (L190), `renderSpaceHearingComparison` (L203), `openHearingComparisonFromEntry` (L259), `openHearingComparison` (L308), `openHearingComparisonResult` (L328), `stopHearingComparisonPlayback` (L370)
- **`js/practice-insights.js`** (1358 Z.): `notePracticeTimeActivity` (L52), `startFocusDrill` (L349), `pickFocusDrillKey` (L383), `noteFocusDrillSkipped` (L397), `buildFocusDrillCompletionFeedback` (L405), `noteFocusDrillSolved` (L464), `renderHomeTrickyHint` (L496)
- **`js/musical-encore.js`** (131 Z.): `getEncoreLabel` (L14), `stopMusicalEncore` (L22), `buildEncoreEvents` (L30), `playMusicalEncore` (L49), `openMusicalEncore` (L92), `renderMusicalEncore` (L98), `initMusicalEncore` (L118)
- **`js/daily-round.js`** (1030 Z.): `pickDailyRoundPolishTarget` (L193), `pickDailyRoundRefreshTarget` (L264), `pickDailyRoundWarmupTarget` (L295), `pickDailyRoundImpulseTarget` (L333), `buildDailyRoundPlan` (L359), `applyDailyRoundBlockSettings` (L492), `startDailyRound` (L521)
- **`js/practice-mix.js`** (1222 Z.): `applyFullExerciseConfigToState` (L45), `getExerciseModeLocalizedName` (L126), `saveExerciseToProfile` (L255), `applyPracticeMixStepSettings` (L366), `stopPracticeMixTicker` (L392), `startPracticeMixTicker` (L407), `startPracticeMix` (L514)
- **`js/learning-paths.js`** (1330 Z.): `stopActiveLearningPath` (L815), `noteLearningPathNodeResult` (L931), `buildLearningPathTile` (L959), `renderWelcomePathChoices` (L968), `buildLearningPathProgressBar` (L998), `openLearningPathsOverview` (L1002), `openLearningPathDetail` (L1006)
- **`js/reminders.js`** (1430 Z.): `applyReminderPersonalGreeting` (L426), `buildReminderRecencyMessages` (L445), `buildReminderProgressMessages` (L599), `buildReminderGeneralMessages` (L713), `pickUnusedReminderMessage` (L742), `buildLocalReminderMessageCandidates` (L756), `buildReminderUpcomingSlots` (L797)
- **`js/homework.js`** (1468 Z.): `generateQrMatrix` (L282), `renderQrCodeSvg` (L389), `buildHomeworkPayloadFromCurrentExercise` (L589), `buildHomeworkPayloadFromMix` (L627), `buildHomeworkPayloadFromSavedExercise` (L639), `buildHomeworkShareUrl` (L788), `applyHomeworkConfigAndLaunch` (L932)
- **`js/explorer.js`** (727 Z.): `applyExplorerCategoryNodeFilter` (L183), `syncExplorerModeUI` (L244), `saveExplorerPinHash` (L455), `syncExplorerPinDots` (L473), `openExplorerPinModal` (L493), `closeExplorerPinModalToReturn` (L543), `handleExplorerPinFormSubmit` (L565)
- **`js/knowledge-bridge.js`** (521 Z.): `buildWhySoundIntervalCard` (L115), `buildWhySoundChordCard` (L148), `buildWhySoundModeCard` (L182), `buildWhySoundCadenceCard` (L206), `buildWhySoundCadenceEndingCard` (L274), `buildWhySoundCard` (L314), `syncWhySoundButton` (L336)
