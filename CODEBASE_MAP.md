# Lauscher • Codebase-Map (automatisch erzeugt)

Kompakter Zeilen-Wegweiser für schnelle, token-sparende Orientierung. **Nicht von Hand bearbeiten** – neu erzeugen mit `python3 scripts/build-map.py` (läuft bei `scripts/finish.py` automatisch mit).

## `css/tokens-themes.css` (1130 Zeilen)

- `L1–66` SCHRIFT: Lauscher Sans (SIL Open Font License 1.1, siehe fonts/LauscherSans/OFL.txt)
- `L67–1130` ÜBERSCHRIFTEN-SCHRIFT: Lauscher Display (SIL OFL 1.1, fonts/LauscherDisplay/OFL.txt)

## `css/base-nav-views.css` (3060 Zeilen)

- `L2–371` TOP APP BAR
- `L372–1433` BÜHNE & SCROLLBARE ANSICHTEN (HOME, KATEGORIE, WISSEN)
- `L1434–1759` UNTERSEITE EINES ÜBUNGSTYPS (#viewCategory)
- `L1760–2443` PERSÖNLICHE STARTSEITEN-BEGRÜSSUNG & KONTO (#viewSpace)
- `L2444–3060` WISSENS-BEREICH (HUB & DETAIL-UNTERSEITEN)

## `css/exercise-stage.css` (1717 Zeilen)

- `L2–970` AKTIVE ÜBUNGS-BÜHNE (#viewExercise)
- `L971–1664` SOLFÈGE KLAVIATUR (H bis D)
- `L1665–1717` FESTE UNTERE REITER-LEISTE (4 Icons, kein Text)

## `css/modals-onboarding.css` (1775 Zeilen)

- `L2–755` MODALS & DIALOGE
- `L756–919` STARTUP SPLASH ANIMATION (LAUSCHEBÄR LOGO)
- `L920–1578` ERSTSTART-ONBOARDING (SPRACHAUSWAHL & BEGRÜSSUNG)
- `L1579–1775` THEME & DARK-MODE KONTRAST-ANPASSUNGEN

## `css/rhythm-home-exams.css` (5952 Zeilen)

- `L2–1346` RHYTHMUS-ÜBUNGEN: NOTATION & TAP-PAD
- `L1347–3133` STARTSEITE: gruppierte Aktions-Karte (Weiterüben · Tagesrunde · Gerade knifflig)
- `L3134–3890` EINSING-HELFER / VOCAL WARMUP (#viewWarmup)
- `L3891–4120` TAKTILES 3D-GEFÜHL, SOFORT-JUICE & STREAK-HINWEISE
- `L4121–4225` GEZEICHNETE EFFEKTE AM LAUSCHEBÄR & ERFOLG „RESONANZ“ (js/mascot-fx.js)
- `L4226–5233` PRÜFUNGSMODUS (#viewExamSetup, #examStatusBar, #viewExamResult, #spaceExamHistoryCard)
- `L5234–5400` MELODIE: RHYTHMISCHE PHRASEN & KOMBI-DIKTAT
- `L5401–5952` NOTATION (NOTENLESEN): GROẞES OBERES NOTENSYSTEM,

## `css/tools-exercise-layout.css` (6011 Zeilen)

- `L2–21` WERKZEUGE (#viewTools) & WERKZEUG-HINWEISE (#viewTuner)
- `L22–927` METRONOM-ANSICHT (#viewMetronome)
- `L928–1044` RTL-UNTERSTÜTZUNG & ARABISCH/URDU-TYPOGRAFIE ([dir="rtl"] / [data-lang="ur"] / [data-…
- `L1045–1611` ÜBER LAUSCHEBÄR MODAL (#aboutBackdrop)
- `L1612–2352` FESTE ÜBUNGSHÖHE (vor allem mobil)
- `L2353–2443` MELODIE IM NOTENSYSTEM
- `L2444–3533` CHROMATISCHER TUNER (#viewTuner)
- `L3534–4111` FREIES SPIEL / KLANG-LABOR (#viewFreeplay)
- `L4112–5242` WERKZEUG: GITARREN-GRIFFBRETT (#viewFretboard)
- `L5243–6011` WERKZEUG: NASHVILLE NUMBER SYSTEM (#viewNashville)

## `css/tutorials-notation-themes.css` (4276 Zeilen)

- `L2–1560` VORMACHEN-DEMO / INTERAKTIVES ÜBUNGS-TUTORIAL
- `L1561–1989` NOTATION: SYMBOLE, SPIELANWEISUNGEN & ABLAUF (Übung + Wissensmodul)
- `L1990–2382` WISSENSMODUL: VORTRAGSZEICHEN, BEGRIFFE & SYMBOLE
- `L2383–2685` Meilensteine (lokal, optional & unaufdringlich im Konto) + Bonus-Themes
- `L2686–2736` MEILENSTEIN-THEMES: VEREDELTE AUSWAHLKARTEN
- `L2737–3008` SIGNATURE-THEME 2 (10 MEILENSTEINE): MITTERNACHTS-JAZZ
- `L3009–4276` BONUS-THEMES „KONZERTSAAL“, „ANALOG-STUDIO“ & „KLANGKOSMOS“ (Neufassung Dez. 2026)

## `css/input-landscape-tools.css` (6150 Zeilen)

- `L2–391` „… TREFFEN“: NACHSINGEN MIT RÜCKMELDUNG (js/sing-match.js)
- `L392–822` MIDI-EINGABE, EINSTELLUNGEN & MIDI-SPIELÜBUNGEN
- `L823–946` BARRIEREFREIHEIT: ZOOM & EINGABEFELDER
- `L947–1953` HAUSAUFGABEN-LINKS & OFFLINE-QR-CODE
- `L1954–3412` QUERFORMAT-UNTERSTÜTZUNG (KLAVIERPULT, TABLET, DESKTOP & SMARTPHONE)
- `L3413–3824` ENTDECKER-MODUS (KINDER & EINSTEIGER) & ELTERN-PIN
- `L3825–3962` PROFIL LADEN: BESTÄTIGUNG (#profileImportBackdrop)
- `L3963–4821` INTERVALL-ABSTANDSHILFE & MINI-VISUALISIERUNG
- `L4822–5373` STEREOBILD & PANORAMA (SOUNDSTAGE-TRAINER)
- `L5374–5686` WERKZEUG: TRANSPONIERENDE INSTRUMENTE (#viewTranspose)
- `L5687–5981` WERKZEUG: BORDUN & STIMMTON (#viewDrone)
- `L5982–6150` WERKZEUG: KLAVIATUR (#viewPianoGuide)

## `css/account-categories-hubs.css` (5634 Zeilen)

- `L2–1817` KONTO „CLEAN“ (#viewSpace, Dez. 2026)
- `L1818–2531` APP-EINSTELLUNGEN „CLEAN“ (#settingsBackdrop)
- `L2532–3418` ÜBUNGSAUSWAHL „CLEAN“ (#viewCategory, alle 10 Kategorien)
- `L3419–3607` LERNPFADE (#viewPaths, #viewPathDetail, js/learning-paths.js)
- `L3608–4529` WISSEN „CLEAN“ (#viewKnowledge, #viewKnowledgeDetail, #viewCategoryHelp)
- `L4530–5634` WERKZEUGE „CLEAN“ (#viewTools + alle 10 Werkzeug-Unteransichten)

## `css/exercise-fit-touch.css` (6028 Zeilen)

- `L2–1678` ÜBUNGEN „CLEAN“ (#viewExercise, #viewWarmup, #viewExamResult & #whySoundBackdrop)
- `L1679–2645` PRÜFUNGEN „CLEAN“ (#viewExamSetup, #viewExamResult & Prüfungsverlauf im Konto-Blatt)
- `L2646–3083` ÜBE-ÜBERBLICK: ANKLICKBARE TAGE, TAGES-BLATT & KONTO-RESET-BESTÄTIGUNG
- `L3084–3502` LAUTSTÄRKE & MIXER „CLEAN“ (#mixerBackdrop)
- `L3503–3864` Interaktives Rhythmus-Rad (Wissensreiter „Rhythmus & Takte“, Punkt 3)
- `L3865–6028` BARRIEREFREIHEIT: TIPPFLÄCHEN ≥ 44 × 44 PX

## `index.html` (4736 Zeilen) – Views, Modals & Haupt-Container

- **Views:** `#viewHome` (L534), `#viewCategory` (L790), `#viewPaths` (L797), `#viewPathDetail` (L800), `#viewCategoryHelp` (L807), `#viewExamSetup` (L814), `#viewTools` (L821), `#viewKnowledge` (L970), `#viewKnowledgeDetail` (L1408), `#viewSpace` (L1415), `#viewExercise` (L1631), `#viewExamResult` (L1917), `#viewWarmup` (L1924), `#viewMetronome` (L2025), `#viewTuner` (L2160), `#viewFreeplay` (L2248), `#viewFretboard` (L2350), `#viewCircle` (L2520), `#viewCapo` (L2527), `#viewNashville` (L2534), `#viewDrone` (L2555), `#viewTranspose` (L2654), `#viewPianoGuide` (L2661)
- **Modals:** `#exerciseTutorialBackdrop` (L1895), `#mixerBackdrop` (L2861), `#settingsBackdrop` (L3011), `#breakReminderBackdrop` (L3725), `#themeUnlockBackdrop` (L3742), `#homeworkShareBackdrop` (L3761), `#homeworkStartBackdrop` (L3805), `#whySoundBackdrop` (L3829), `#hearingComparisonBackdrop` (L3848), `#dailyRoundBackdrop` (L3889), `#explorerPinBackdrop` (L3945), `#accountSheetBackdrop` (L3985), `#profileImportBackdrop` (L4278), `#aboutBackdrop` (L4322)
- **Kern-Anker:** `#startupSplash` (L141), `#welcomeOnboarding` (L184), `#exerciseModuleCard` (L1658), `#bottomNav` (L2794), `#a11yAnnouncer` (L4600)
- **Skript-Ladeliste:** ab `L153` (119 `<script>`-Tags)

## App-Skripte (Lade-Reihenfolge aus `index.html`)

- **`js/mascot-fx.js`** (481 Z.): `MASCOT_FX_ANCHORS` (L27), `getMascotFxPoseKey` (L456), `getMascotFxAnchor` (L460), `renderMascotFx` (L465), `renderSplashMascotFx` (L470), `playMascotFxResonance` (L475), `playMascotFxNod` (L479)
- **`js/icons.js`** (377 Z.): `LAUSCHER_ICON_PATHS` (L22), `getLauscherIconSVG` (L342), `hydrateLauscherIcons` (L352)
- **`audio.js`** (5138 Z.): `triRand01` (L19), `isIOSLikeDevice` (L51), `setWebAudioSessionType` (L64), `buildNativeReverbIR` (L164), `buildLoopedPinkNoiseBuffer` (L222), `buildWhiteNoiseBuffer` (L267), `startSamplePackBundleLoading` (L5106)
- **`i18n.js`** (876 Z.): `registerLanguageBundle` (L165), `registerColocatedStatic` (L202), `registerColocatedQuotes` (L221), `registerColocatedTables` (L244), `registerColocatedPhrases` (L265), `applyFrenchTypography` (L286), `applyFrenchTypographyDeep` (L300)
- **`knowledge.js`** (1885 Z.): `registerKnowledgeBundle` (L9), `pickLocalizedKnowledgeData` (L63), `renderRelatedArticleLink` (L78), `renderMusicalFormDemo` (L85), `renderMusicalFormArticle` (L98), `renderMusicHistoryArticle` (L147), `renderMusicalGenresArticle` (L180)
- **`version.js`** (17 Z.): `LAUSCHER_VERSION` (L13)
- **`legal.js`** (739 Z.): `LAUSCHER_LEGAL_DRAFT` (L26), `LAUSCHER_PRIVACY_URL` (L27), `LAUSCHER_TERMS_URL` (L28), `LAUSCHER_LICENSES_URL` (L29), `LAUSCHER_LEGAL_URLS` (L30), `LAUSCHER_MIT_BODY` (L36), `getLegalDocument` (L726)
- **`js/music-utils.js`** (171 Z.): `normalizePitchClass` (L20), `midiToFreq` (L26), `freqToMidi` (L31), `midiToNote` (L38), `noteToMidi` (L49), `midiToGermanNote` (L63), `formatPitchClassDisplay` (L73)
- **`js/themes-mascot.js`** (1516 Z.): `loadMascotMetalBundle` (L81), `loadMascotHdBundle` (L127), `pickNextMascotVariantIndex` (L173), `startMascotAmbientRotation` (L306), `renderSplashMascotInto` (L349), `pickReadableInk` (L735), `buildDerivedCustomThemeVars` (L776)
- **`js/hearing-comparison-plan.js`** (107 Z.): `isHearingComparisonTopic` (L33), `getHearingComparisonTopicSpec` (L37), `isHearingComparisonVariant` (L41), `isHearingComparisonPlan` (L46), `createHearingComparisonPlan` (L58), `getHearingComparisonTask` (L74), `evaluateHearingComparison` (L98)
- **`js/hearing-comparison-storage.js`** (145 Z.): `isHearingComparisonDay` (L6), `sanitizeHearingComparisonRun` (L11), `isHearingComparisonPair` (L19), `sanitizeHearingComparisons` (L26), `getHearingComparisonStatus` (L42), `formatHearingComparisonDay` (L49), `beginHearingComparisonAttempt` (L62)
- **`js/catalogs.js`** (3265 Z.): `getExerciseModeSpec` (L544), `registerExerciseMode` (L576), `getExerciseModeHandlers` (L603), `getExerciseModeHandler` (L610), `getExerciseModeLevelLabel` (L624), `getExerciseModeLevelSettingKey` (L640), `getExerciseModeCurrentLevel` (L644)
- **`js/achievements.js`** (1777 Z.): `pickAchievementLang` (L631), `playBonusThemeJingle` (L924), `openBonusThemeUnlockModal` (L935), `applyRevealedBonusTheme` (L963), `initBonusThemeUnlockModal` (L974), `evaluateAchievementUnlocks` (L995), `syncRetroactiveAchievements` (L1122)
- **`js/tuner-dsp.js`** (959 Z.): `tunerNoteToMidi` (L293), `tunerMidiToFreq` (L300), `tunerFreqToMidiFloat` (L304), `tunerRmsToDb` (L308), `getTunerDspProfile` (L312), `getTunerTranspositionSemis` (L317), `getTunerRailsbackOffset` (L325)
- **`js/state.js`** (1776 Z.): `applyThemeAndAppearance` (L891), `syncLanguageControls` (L1033), `syncAutoNextControls` (L1217), `syncAnswerSoundToggleUI` (L1251), `applyPracticeProgressToSettings` (L1321), `switchMixerTab` (L1404), `syncPianoSoundControls` (L1437)
- **`js/notation.js`** (2722 Z.): `pickRandomNotationNoteItem` (L375), `buildNotationNoteGlyph` (L516), `buildNotationGrandStaffSVG` (L601), `buildNotationNoteLabelSVG` (L703), `buildNotationStaffSVG` (L713), `buildNotationMiniStaffSVG` (L855), `buildNotationKnowledgeStaffSVG` (L897)
- **`js/notation-theory.js`** (156 Z.): `notationTheoryTitle` (L4), `notationTheoryHint` (L10), `notationTheoryPrompt` (L16), `notationTheoryLevelLabel` (L23), `notationKeyTonic` (L40), `notationKeyLabel` (L48), `buildNotationTheorySVG` (L146)
- **`js/modulation.js`** (98 Z.): `modulationRelationName` (L9), `modulationLevelLabel` (L15), `modulationDestination` (L23), `modulationChoice` (L29), `modulationChords` (L36), `generateModulation` (L51), `playModulationExample` (L70)
- **`js/phrase-listening.js`** (246 Z.): `isPhraseListeningMode` (L5), `renderPhraseLevels` (L102), `generatePhraseListening` (L122), `syncPhraseHeader` (L182), `buildPhrasePanel` (L188), `playPhraseExample` (L200), `playPhraseSequence` (L220)
- **`js/interval-help.js`** (1264 Z.): `syncIntervalHelpSettingsUI` (L69), `syncIntervalHelpChipUI` (L262), `buildIntervalAnchorMarkerSvgMarkup` (L302), `buildIntervalArcSvgMarkup` (L315), `buildIntervalMiniKeyboardSVG` (L355), `buildIntervalMiniFretboardSVG` (L533), `renderStageIntervalVisual` (L671)
- **`js/tempo-display.js`** (124 Z.): `isTempoBpmDisplayEnabled` (L14), `getTempoStepWord` (L22), `syncTempoPopoverUI` (L59), `syncExerciseTempoUI` (L68), `syncWarmupTempoUI` (L79), `syncTempoDisplaySettingsUI` (L95), `initTempoDisplayControls` (L118)
- **`js/notation-terms.js`** (1342 Z.): `pickNotationTermLang` (L162), `buildNotationMiniStaffLinesSVG` (L222), `buildSegnoGlyphInner` (L231), `buildCodaGlyphInner` (L245), `buildNotationSymbolSVG` (L255), `buildNotationFlowDiagramSVG` (L607), `playNotationTermDemo` (L755)
- **`js/navigation.js`** (2478 Z.): `stopWaveAnimation` (L7), `renderAboutModalContent` (L69), `openAboutHelp` (L107), `closeAboutHelp` (L119), `closeAboutSubPane` (L127), `openAboutLegal` (L139), `closeAboutLegal` (L196)
- **`js/knowledge-ui.js`** (3342 Z.): `buildKnowledgeSearchSnippet` (L211), `initKnowledgeSearch` (L443), `renderKnowledgeHub` (L468), `openKnowledgeRef` (L598), `openKnowledgeArticle` (L1278), `openCircleOfFifthsView` (L1309), `renderCircleOfFifthsView` (L1314)
- **`js/rhythm-wheel.js`** (843 Z.): `getRhythmWheelCurrentLang` (L200), `getRhythmWheelDefaultLabelMode` (L205), `buildRhythmWheelNotationSvg` (L237), `renderRhythmWheelSvg` (L376), `renderRhythmWheelInfoStrip` (L493), `startRhythmWheel` (L666), `stopRhythmWheel` (L701)
- **`js/categories-notation.js`** (684 Z.): `getNotationIntervalMenuItem` (L7), `renderNotationCategoryPage` (L18)
- **`js/categories.js`** (4699 Z.): `renderNodeRefreshHint` (L555), `closeCategoryProgressResetPopover` (L958), `renderCategoryProgressResetDropdown` (L978), `closeCategoryProgressResetDropdown` (L1003), `renderCategoryProgressResetPopover` (L1034), `syncCategoryProgressResetButton` (L1073), `openCategoryProgressResetPopover` (L1100)
- **`js/generators.js`** (4045 Z.): `pickDueSessionReviewEntry` (L131), `pickSessionReviewKey` (L147), `pickTargetKeyWithSessionReview` (L173), `noteReviewConfusion` (L251), `pickWeightedReviewItem` (L288), `noteSessionReviewAnswer` (L312), `noteNotationReviewAnswer` (L348)
- **`js/notation-intervals.js`** (187 Z.): `isNotationIntervalMode` (L4), `getNotationIntervalVariant` (L8), `getNotationIntervalTitle` (L13), `getNotationIntervalPrompt` (L17), `getNotationIntervalHint` (L21), `getNotationIntervalLevelLabel` (L25), `playNotationInterval` (L178)
- **`js/entry-editor.js`** (83 Z.): `stepEntrySelection` (L11), `createEntryKeyHandler` (L24), `isEntryUndoKey` (L48), `formatEntryStatusLabel` (L53), `getEntryStatusClass` (L60), `formatEntrySelectionLabel` (L65), `buildEntryStatusMarkSVG` (L76)
- **`js/notation-entry.js`** (426 Z.): `notationBuildTitle` (L4), `evaluateNotationEntry` (L61), `renderNotationBuildStage` (L148), `syncNotationEntryControls` (L207), `syncNotationEntrySlots` (L253), `renderNotationEntryControls` (L268), `playNotationEntrySolution` (L412)
- **`js/notation-chord-entry.js`** (100 Z.): `chordEntryTitle` (L4), `chordEntryHint` (L8), `chordEntryLevelLabel` (L13), `chordEntryPool` (L23), `chordEntryTones` (L32), `populateChordEntry` (L40), `evaluateChordEntry` (L85)
- **`js/exercises.js`** (3203 Z.): `applyPianoKeyboardGeometry` (L16), `renderNotationKeyboard` (L53), `renderSolfegeKeyboard` (L134), `buildMelodySlotRhythmHTML` (L276), `syncMelodyHeaderAndPromptUI` (L296), `pickMelodyClef` (L387), `buildMelodyRestGlyphSVG` (L445)
- **`js/exercise-stage.js`** (1230 Z.): `syncExerciseLandscapeDock` (L42), `fitExerciseLayout` (L176), `initExerciseFitObserver` (L308), `announceForScreenReader` (L373), `announceFeedbackLines` (L442), `announceStageFeedback` (L456), `initAnswerFeedbackAnnouncer` (L471)
- **`js/exercise-notation.js`** (1321 Z.): `renderInlineNotationKeyPopover` (L30), `applyInlineNotationKeyMode` (L101), `syncNotationPaceUI` (L185), `syncNotationPaceVisibility` (L207), `syncNotationHeaderUI` (L228), `renderNotationStaffPanel` (L363), `handleNotationTileChoice` (L516)
- **`js/playback.js`** (3695 Z.): `handleAnswer` (L7), `handleDefaultAnswer` (L20), `playMelodicIntervalPair` (L282), `playWrongAnswerCompareSide` (L310), `handleRhythmDictationChoice` (L478), `loadTapLatencyExtraMs` (L727), `saveTapLatencyExtraMs` (L741)
- **`js/musical-moments.js`** (323 Z.): `getHighestMidiOfPc` (L85), `buildIntervalEchoVoicing` (L90), `buildEchoRun` (L116), `buildIntervalSuccessEcho` (L188), `pickSuccessEchoScene` (L245), `playSuccessEcho` (L290), `initSuccessEcho` (L319)
- **`js/musical-moments-harmony.js`** (177 Z.): `toEchoChord` (L43), `continueEchoChords` (L48), `buildProgressionEcho` (L56), `addProgressionArrival` (L75), `buildCadenceSuccessEcho` (L91), `buildModulationSuccessEcho` (L116), `buildModeSuccessEcho` (L144)
- **`js/stage-moments.js`** (306 Z.): `noteLevelChange` (L32), `formatLevelChangeLine` (L48), `getLevelChangeLines` (L56), `showLevelChangesToast` (L64), `canShowStageMoment` (L72), `startStageMoment` (L77), `initStageMoments` (L302)
- **`js/musical-moments-mastery.js`** (333 Z.): `toMinorLevelNote` (L242), `getBaseCadenceDegree` (L247), `isMinorIntervalPool` (L252), `getLevelMusicScene` (L258), `buildLevelMusic` (L292), `pickLevelMusicCharacter` (L314), `prepareLevelMusic` (L324)
- **`js/tutorial-recipes.js`** (3266 Z.): `buildTaperedQuadArcPath` (L12), `buildTutorialStairSvg` (L63), `buildTutorialJourneySvg` (L173), `buildTutorialPulseSvg` (L223), `buildCuratedIntervalDemoExercise` (L270), `buildCuratedCadenceDemoExercise` (L389), `buildCuratedRhythmTapDemoExercise` (L427)
- **`js/notation-melody-entry.js`** (263 Z.): `melodyEntryTitle` (L4), `melodyEntryPrompt` (L8), `melodyEntryHint` (L12), `melodyEntryKeyHint` (L17), `evaluateMelodyEntry` (L115), `renderMelodyEntryStage` (L179), `playMelodyEntry` (L195)
- **`js/notation-rhythm-entry.js`** (1715 Z.): `evaluateRhythmEntry` (L313), `pickRhythmEntryLevelBars` (L361), `generateRhythmEntryExercise` (L433), `playRhythmEntry` (L903), `playRhythmEntrySingleBar` (L974), `playRhythmEntryMetronome` (L986), `buildRhythmRestSvg` (L1025)
- **`js/notation-melody-dictation.js`** (2292 Z.): `buildMelodyDictationIntroCadence` (L260), `evaluateMelodyDictation` (L386), `generateWideMelodyDictationDegrees` (L505), `buildMelodyDictationTargetBars` (L551), `pickMelodyDictationExerciseData` (L629), `generateMelodyDictationExercise` (L781), `playMelodyDictation` (L1433)
- **`js/voice-dictation.js`** (448 Z.): `getVoiceDictationMeter` (L10), `interpretMelodyBarForPlayback` (L17), `createVoiceDictationScore` (L104), `createVoiceCadenceScore` (L121), `getVoiceDictationSpans` (L151), `evaluateVoiceDictation` (L238), `playVoiceDictation` (L358)
- **`js/jazz-harmony.js`** (55 Z.): `JAZZ_VOICING_LEVELS` (L4), `buildJazzVoicing` (L12), `buildJazzVoicingChoices` (L30), `validateJazzVoicings` (L37), `jazzVoicingScore` (L47)
- **`js/jazz-voicings.js`** (269 Z.): `renderJazzVoicingLevels` (L24), `buildJazzExercise` (L49), `generateJazzExercise` (L61), `renderJazzTones` (L77), `renderJazzExercise` (L96), `playJazzVoicing` (L139), `evaluateJazzAnswer` (L163)
- **`js/jazz-progressions.js`** (429 Z.): `buildJazzProgression` (L62), `generateJazzProgression` (L81), `playJazzExample` (L98), `playJazzProgression` (L116), `renderJazzProgressionLevels` (L225), `syncJazzProgression` (L244), `renderJazzProgression` (L261)
- **`js/voice-listening.js`** (1508 Z.): `buildVoiceListeningExerciseFromSpec` (L867), `generateVoiceListeningExercise` (L931), `buildVoiceListeningChoiceSVG` (L946), `handleVoiceListeningPlaybackStatus` (L1019), `playVoiceListeningPassage` (L1079), `playVoiceListeningCompare` (L1101), `playVoiceListeningTonic` (L1121)
- **`js/jazz-phrases.js`** (2612 Z.): `buildJazzPhraseAccompanimentChord` (L514), `buildJazzPhraseExerciseFromSpec` (L786), `generateJazzPhraseExercise` (L912), `playJazzPhrase` (L977), `playJazzPhraseStartNote` (L1022), `playJazzPhraseArticleExample` (L1035), `evaluateJazzPhraseDraft` (L1474)
- **`js/notation-two-voice.js`** (2334 Z.): `buildTwoVoiceEmptyFixedGrid` (L674), `generateTwoVoiceDictationExercise` (L766), `syncTwoVoiceUI` (L809), `switchTwoVoiceActiveVoice` (L816), `handleTwoVoicePlaybackStatus` (L1405), `playTwoVoicePassage` (L1428), `playTwoVoiceActiveVoiceHelp` (L1458)
- **`js/cadence-dictation.js`** (2090 Z.): `evaluateCadenceDictationSymbol` (L325), `evaluateCadenceDictationVoicePositions` (L373), `evaluateCadenceDictation` (L435), `pickCadenceDictationTemplate` (L571), `generateCadenceDictationExercise` (L641), `syncCadenceDictationEditorCursor` (L652), `handleCadenceDictationPlaybackStatus` (L1012)
- **`js/tutorial.js`** (3216 Z.): `pickNextGraduatedScaffoldText` (L42), `syncTutorialSettingsControls` (L103), `syncSingAlongForTutorial` (L664), `renderTutorialCardActions` (L710), `syncExerciseDemoButtonUI` (L798), `stopExerciseTutorial` (L806), `openExerciseTutorialIntro` (L907)
- **`js/profile.js`** (3892 Z.): `renderVolumePercent` (L8), `syncMixerSliders` (L16), `applyModeAndLevelFromConfig` (L172), `openQuickMixSettingsFromHome` (L286), `renderHomeQuickMixBar` (L293), `syncHomeQuickMixToggle` (L414), `syncHomeFocusHighlights` (L441)
- **`app.js`** (1876 Z.): `PWA_UPDATE_TOAST_ENABLED` (L17), `PWA_UPDATE_TOAST_KEY` (L18), `canApplyPwaUpdateNow` (L32), `tryActivatePendingPwaUpdate` (L62), `showPendingPwaUpdatedNotice` (L84), `initPwaServiceWorker` (L121), `initKeyboardFocusVisibility` (L204)
- **`js/warmup.js`** (1993 Z.): `syncWarmupBreathLegendActive` (L777), `renderWarmupBreathLegend` (L785), `stopWarmupBreathPhaseTimer` (L865), `startWarmupBreathPhaseTimer` (L872), `stopWarmupSirenAnimation` (L892), `renderWarmupSirenStage` (L915), `startWarmupSirenAnimation` (L972)
- **`js/metronome.js`** (1060 Z.): `syncMetronomeTransportUI` (L103), `startMetronome` (L312), `stopMetronome` (L343), `openMetronomeBpmEditor` (L368), `closeMetronomeBpmEditor` (L379), `renderMetronomeBpmUI` (L450), `handleMetronomeTap` (L507)
- **`js/tuner.js`** (2556 Z.): `applyTunerBandpass` (L162), `buildTunerGauge` (L774), `renderTunerBadges` (L1106), `renderTunerReadout` (L1141), `renderTunerStrings` (L1202), `renderTunerContextRow` (L1232), `syncTunerDisplayModeUI` (L1273)
- **`js/pitch-capture.js`** (356 Z.): `isPitchCaptureRunning` (L53), `isPitchCaptureBluetooth` (L57), `setPitchCaptureListener` (L62), `setPitchCaptureFloorFrozen` (L70), `startPitchCapture` (L90), `startPitchCaptureInternal` (L99), `stopPitchCapture` (L235)
- **`js/sing-match.js`** (2013 Z.): `evaluateSungPitch` (L245), `evaluateSungSequence` (L392), `closeSingMatchMicUnattended` (L491), `stopSingMatchCapture` (L498), `startSingMatchRound` (L547), `playSingMatchPrompt` (L696), `applySingSequenceResult` (L919)
- **`js/sing-melody.js`** (564 Z.): `getSingMelodyLevelConfig` (L66), `getSingMelodyLevelLabel` (L71), `getSingMelodyLevelDesc` (L83), `buildSingMelodyDegreeIndices` (L103), `generateSingMelodyExercise` (L183), `buildTutorialSingMelodySvg` (L351), `buildCuratedSingMelodyDemoExercise` (L381)
- **`js/aural.js`** (548 Z.): `renderAuralLevels` (L34), `buildAuralExercise` (L110), `generateAural` (L179), `playAuralEvents` (L227), `playAural` (L239), `playAuralSelfComparison` (L373), `syncAural` (L383)
- **`js/sing-voice.js`** (107 Z.): `singVoiceHint` (L4), `singVoiceLevelLabel` (L9), `singVoiceTemplates` (L17), `buildSingVoice` (L26), `generateSingVoice` (L49), `singVoiceDemo` (L58), `previewSingVoice` (L62)
- **`js/sing-sight.js`** (155 Z.): `getSingSightLevelLabel` (L13), `singSightHint` (L23), `singSightInstruction` (L27), `buildSingSightPhrase` (L31), `generateSingSightExercise` (L61), `renderSingSight` (L87), `playSingSightExample` (L111)
- **`js/soundstage.js`** (1464 Z.): `buildSoundstageInstrumentIconSVG` (L85), `buildSoundstageArrangement` (L114), `pickDistinctPanValues` (L458), `generateProdSoundstageExercise` (L474), `buildSoundstageVisualSVG` (L648), `renderSoundstageVisual` (L756), `renderSoundstageAnswerUI` (L805)
- **`js/midi.js`** (1986 Z.): `evaluateMidiNotationMatch` (L191), `evaluateMidiChordMatch` (L248), `loadMidiPrefs` (L337), `saveMidiPrefs` (L356), `applyMidiLocalControl` (L486), `syncMidiLocalControlState` (L501), `playMidiAppTone` (L516)
- **`js/midi-play.js`** (1764 Z.): `evaluateMidiIntervalAttempt` (L39), `evaluateMidiChordAttempt` (L66), `evaluateMidiScaleStep` (L81), `evaluateMidiScaleExamRun` (L146), `syncMidiDirChip` (L307), `playMidiPlayPrompt` (L320), `playMidiPlaySolution` (L340)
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
- **`js/exam.js`** (4021 Z.): `buildExamCustomIntervalScopeOptionsHtml` (L341), `buildExamCustomIntervalControlsHtml` (L347), `buildExamCustomSolfegeControlsHtml` (L390), `buildExamLevelTileHtml` (L476), `openExamSetupPage` (L505), `buildExamQuestionPlan` (L880), `buildMixedExamQuestionSpecs` (L922)
- **`js/hearing-comparison.js`** (1259 Z.): `syncHearingComparisonMidnightTimer` (L31), `buildLearningPathHearingComparisonHtml` (L250), `renderSpaceHearingComparison` (L267), `openHearingComparisonFromEntry` (L352), `openHearingComparison` (L403), `openHearingComparisonResult` (L424), `stopHearingComparisonPlayback` (L468)
- **`js/practice-insights.js`** (1355 Z.): `notePracticeTimeActivity` (L52), `startFocusDrill` (L352), `pickFocusDrillKey` (L383), `noteFocusDrillSkipped` (L397), `buildFocusDrillCompletionFeedback` (L405), `noteFocusDrillSolved` (L461), `renderHomeTrickyHint` (L493)
- **`js/musical-encore.js`** (196 Z.): `getEncorePieces` (L25), `stopMusicalEncore` (L39), `buildEncoreEvents` (L48), `playMusicalEncore` (L89), `openMusicalEncore` (L142), `renderMusicalEncore` (L148), `initMusicalEncore` (L179)
- **`js/daily-round.js`** (1001 Z.): `pickDailyRoundPolishTarget` (L193), `pickDailyRoundRefreshTarget` (L264), `pickDailyRoundWarmupTarget` (L295), `pickDailyRoundImpulseTarget` (L333), `buildDailyRoundPlan` (L359), `applyDailyRoundBlockSettings` (L492), `startDailyRound` (L521)
- **`js/practice-mix.js`** (1179 Z.): `applyFullExerciseConfigToState` (L45), `getExerciseModeLocalizedName` (L126), `saveExerciseToProfile` (L255), `applyPracticeMixStepSettings` (L366), `stopPracticeMixTicker` (L392), `startPracticeMixTicker` (L407), `startPracticeMix` (L504)
- **`js/learning-paths.js`** (1488 Z.): `stopActiveLearningPath` (L957), `noteLearningPathNodeResult` (L1074), `buildLearningPathTile` (L1105), `renderWelcomePathChoices` (L1114), `buildLearningPathProgressBar` (L1144), `openLearningPathsOverview` (L1148), `openLearningPathDetail` (L1152)
- **`js/reminders.js`** (1430 Z.): `applyReminderPersonalGreeting` (L426), `buildReminderRecencyMessages` (L445), `buildReminderProgressMessages` (L599), `buildReminderGeneralMessages` (L713), `pickUnusedReminderMessage` (L742), `buildLocalReminderMessageCandidates` (L756), `buildReminderUpcomingSlots` (L797)
- **`js/homework.js`** (1404 Z.): `generateQrMatrix` (L282), `renderQrCodeSvg` (L389), `buildHomeworkPayloadFromCurrentExercise` (L589), `buildHomeworkPayloadFromMix` (L627), `buildHomeworkPayloadFromSavedExercise` (L639), `buildHomeworkShareUrl` (L788), `applyHomeworkConfigAndLaunch` (L933)
- **`js/explorer.js`** (727 Z.): `applyExplorerCategoryNodeFilter` (L183), `syncExplorerModeUI` (L244), `saveExplorerPinHash` (L455), `syncExplorerPinDots` (L473), `openExplorerPinModal` (L493), `closeExplorerPinModalToReturn` (L543), `handleExplorerPinFormSubmit` (L565)
- **`js/knowledge-bridge.js`** (523 Z.): `buildWhySoundIntervalCard` (L117), `buildWhySoundChordCard` (L150), `buildWhySoundModeCard` (L184), `buildWhySoundCadenceCard` (L208), `buildWhySoundCadenceEndingCard` (L276), `buildWhySoundCard` (L316), `syncWhySoundButton` (L338)
