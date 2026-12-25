# Lauscher • Codebase-Map (automatisch erzeugt)

Kompakter Zeilen-Wegweiser für schnelle, token-sparende Orientierung. **Nicht von Hand bearbeiten** – neu erzeugen mit `python3 scripts/build-map.py` (läuft bei `scripts/finish.py` automatisch mit).

## `css/tokens-themes.css` (1130 Zeilen)

- `L1–66` SCHRIFT: Lauscher Sans (SIL Open Font License 1.1, siehe fonts/LauscherSans/OFL.txt)
- `L67–1130` ÜBERSCHRIFTEN-SCHRIFT: Lauscher Display (SIL OFL 1.1, fonts/LauscherDisplay/OFL.txt)

## `css/base-nav-views.css` (3118 Zeilen)

- `L2–38` SPRUNGLINK & FOKUS NACH DEM SEITENWECHSEL (js/a11y-focus.js)
- `L39–413` TOP APP BAR
- `L414–1509` BÜHNE & SCROLLBARE ANSICHTEN (HOME, KATEGORIE, WISSEN)
- `L1510–1807` UNTERSEITE EINES ÜBUNGSTYPS (#viewCategory)
- `L1808–2497` PERSÖNLICHE STARTSEITEN-BEGRÜSSUNG & KONTO (#viewSpace)
- `L2498–3118` WISSENS-BEREICH (HUB & DETAIL-UNTERSEITEN)

## `css/exercise-stage.css` (1720 Zeilen)

- `L2–974` AKTIVE ÜBUNGS-BÜHNE (#viewExercise)
- `L975–1667` SOLFÈGE KLAVIATUR (H bis D)
- `L1668–1720` FESTE UNTERE REITER-LEISTE (4 Icons, kein Text)

## `css/modals-onboarding.css` (1832 Zeilen)

- `L2–753` MODALS & DIALOGE
- `L754–917` STARTUP SPLASH ANIMATION (LAUSCHEBÄR LOGO)
- `L918–1631` ERSTSTART-ONBOARDING (SPRACHAUSWAHL & BEGRÜSSUNG)
- `L1632–1832` THEME & DARK-MODE KONTRAST-ANPASSUNGEN

## `css/rhythm-home-exams.css` (6007 Zeilen)

- `L2–1346` RHYTHMUS-ÜBUNGEN: NOTATION & TAP-PAD
- `L1347–3196` STARTSEITE: gruppierte Aktions-Karte (Weiterüben · Tagesrunde · Gerade knifflig)
- `L3197–3953` EINSING-HELFER / VOCAL WARMUP (#viewWarmup)
- `L3954–4183` TAKTILES 3D-GEFÜHL, SOFORT-JUICE & STREAK-HINWEISE
- `L4184–4288` GEZEICHNETE EFFEKTE AM LAUSCHEBÄR & ERFOLG „RESONANZ“ (js/mascot-fx.js)
- `L4289–5288` PRÜFUNGSMODUS (#viewExamSetup, #examStatusBar, #viewExamResult, #spaceExamHistoryCard)
- `L5289–5455` MELODIE: RHYTHMISCHE PHRASEN & KOMBI-DIKTAT
- `L5456–6007` NOTATION (NOTENLESEN): GROẞES OBERES NOTENSYSTEM,

## `css/tools-exercise-layout.css` (6031 Zeilen)

- `L2–21` WERKZEUGE (#viewTools) & WERKZEUG-HINWEISE (#viewTuner)
- `L22–927` METRONOM-ANSICHT (#viewMetronome)
- `L928–1044` RTL-UNTERSTÜTZUNG & ARABISCH/URDU-TYPOGRAFIE ([dir="rtl"] / [data-lang="ur"] / [data-…
- `L1045–1611` ÜBER LAUSCHEBÄR MODAL (#aboutBackdrop)
- `L1612–2365` FESTE ÜBUNGSHÖHE (vor allem mobil)
- `L2366–2456` MELODIE IM NOTENSYSTEM
- `L2457–3545` CHROMATISCHER TUNER (#viewTuner)
- `L3546–4121` FREIES SPIEL / KLANG-LABOR (#viewFreeplay)
- `L4122–5267` WERKZEUG: GITARREN-GRIFFBRETT (#viewFretboard)
- `L5268–6031` WERKZEUG: NASHVILLE NUMBER SYSTEM (#viewNashville)

## `css/tutorials-notation-themes.css` (4278 Zeilen)

- `L2–1560` VORMACHEN-DEMO / INTERAKTIVES ÜBUNGS-TUTORIAL
- `L1561–1989` NOTATION: SYMBOLE, SPIELANWEISUNGEN & ABLAUF (Übung + Wissensmodul)
- `L1990–2382` WISSENSMODUL: VORTRAGSZEICHEN, BEGRIFFE & SYMBOLE
- `L2383–2689` Meilensteine (lokal, optional & unaufdringlich im Konto) + Bonus-Themes
- `L2690–2733` MEILENSTEIN-THEMES: VEREDELTE AUSWAHLKARTEN
- `L2734–3005` SIGNATURE-THEME 2 (10 MEILENSTEINE): MITTERNACHTS-JAZZ
- `L3006–4278` BONUS-THEMES „KONZERTSAAL“, „ANALOG-STUDIO“ & „KLANGKOSMOS“ (Neufassung Dez. 2026)

## `css/input-landscape-tools.css` (6276 Zeilen)

- `L2–390` „… TREFFEN“: NACHSINGEN MIT RÜCKMELDUNG (js/sing-match.js)
- `L391–818` MIDI-EINGABE, EINSTELLUNGEN & MIDI-SPIELÜBUNGEN
- `L819–942` BARRIEREFREIHEIT: ZOOM & EINGABEFELDER
- `L943–1991` HAUSAUFGABEN-LINKS & OFFLINE-QR-CODE
- `L1992–3483` QUERFORMAT-UNTERSTÜTZUNG (KLAVIERPULT, TABLET, DESKTOP & SMARTPHONE)
- `L3484–3895` ENTDECKER-MODUS (KINDER & EINSTEIGER) & ELTERN-PIN
- `L3896–4049` PROFIL LADEN: BESTÄTIGUNG (#profileImportBackdrop)
- `L4050–4916` INTERVALL-ABSTANDSHILFE & MINI-VISUALISIERUNG
- `L4917–5499` STEREOBILD & PANORAMA (SOUNDSTAGE-TRAINER)
- `L5500–5812` WERKZEUG: TRANSPONIERENDE INSTRUMENTE (#viewTranspose)
- `L5813–6107` WERKZEUG: BORDUN & STIMMTON (#viewDrone)
- `L6108–6276` WERKZEUG: KLAVIATUR (#viewPianoGuide)

## `css/account-categories-hubs.css` (5853 Zeilen)

- `L2–1817` KONTO „CLEAN“ (#viewSpace, Dez. 2026)
- `L1818–2736` APP-EINSTELLUNGEN „CLEAN“ (#settingsBackdrop)
- `L2737–3636` ÜBUNGSAUSWAHL „CLEAN“ (#viewCategory, alle 10 Kategorien)
- `L3637–3828` LERNPFADE (#viewPaths, #viewPathDetail, js/learning-paths.js)
- `L3829–4750` WISSEN „CLEAN“ (#viewKnowledge, #viewKnowledgeDetail, #viewCategoryHelp)
- `L4751–5853` WERKZEUGE „CLEAN“ (#viewTools + alle 10 Werkzeug-Unteransichten)

## `css/tablature.css` (899 Zeilen)

- `L1–899` TABULATUR: Tab-Bild (js/tablature.js) & Streifen im Griffbrett

## `css/color-vision.css` (673 Zeilen)

- `L1–673` THEMES FÜR FARBSEHSCHWÄCHEN (data-theme="cvd-…", Auswahl unter App-Einstellungen → „T…

## `css/exercise-fit-touch.css` (6966 Zeilen)

- `L2–1700` ÜBUNGEN „CLEAN“ (#viewExercise, #viewWarmup, #viewExamResult & #whySoundBackdrop)
- `L1701–2673` PRÜFUNGEN „CLEAN“ (#viewExamSetup, #viewExamResult & Prüfungsverlauf im Konto-Blatt)
- `L2674–3112` ÜBE-ÜBERBLICK: ANKLICKBARE TAGE, TAGES-BLATT & KONTO-RESET-BESTÄTIGUNG
- `L3113–3546` LAUTSTÄRKE & MIXER „CLEAN“ (#mixerBackdrop)
- `L3547–3908` Interaktives Rhythmus-Rad (Wissensreiter „Rhythmus & Takte“, Punkt 3)
- `L3909–6020` BARRIEREFREIHEIT: TIPPFLÄCHEN ≥ 44 × 44 PX
- `L6021–6966` DIKTATE IM FLACHEN QUERFORMAT

## `css/forced-colors.css` (301 Zeilen)

- `L1–301` HOCHKONTRAST (Windows-Kontrastdesigns, @media forced-colors)

## `index.html` (5013 Zeilen) – Views, Modals & Haupt-Container

- **Views:** `#viewHome` (L566), `#viewCategory` (L833), `#viewPaths` (L840), `#viewPathDetail` (L843), `#viewCategoryHelp` (L850), `#viewExamSetup` (L857), `#viewTools` (L864), `#viewKnowledge` (L1013), `#viewKnowledgeDetail` (L1462), `#viewSpace` (L1469), `#viewExercise` (L1694), `#viewExamResult` (L1978), `#viewWarmup` (L1985), `#viewMetronome` (L2086), `#viewTuner` (L2221), `#viewFreeplay` (L2309), `#viewFretboard` (L2411), `#viewCircle` (L2588), `#viewCapo` (L2595), `#viewNashville` (L2602), `#viewDrone` (L2623), `#viewTranspose` (L2722), `#viewPianoGuide` (L2729)
- **Modals:** `#exerciseTutorialBackdrop` (L1956), `#mixerBackdrop` (L2932), `#settingsBackdrop` (L3082), `#breakReminderBackdrop` (L3935), `#themeUnlockBackdrop` (L3952), `#homeworkShareBackdrop` (L3971), `#homeworkStartBackdrop` (L4015), `#whySoundBackdrop` (L4039), `#hearingComparisonBackdrop` (L4058), `#dailyRoundBackdrop` (L4099), `#explorerPinBackdrop` (L4175), `#accountSheetBackdrop` (L4215), `#profileImportBackdrop` (L4508), `#aboutBackdrop` (L4560)
- **Kern-Anker:** `#startupSplash` (L148), `#welcomeOnboarding` (L187), `#exerciseModuleCard` (L1721), `#bottomNav` (L2862), `#a11yAnnouncer` (L4854)
- **Skript-Ladeliste:** ab `L160` (138 `<script>`-Tags)

## App-Skripte (Lade-Reihenfolge aus `index.html`)

- **`js/mascot-fx.js`** (481 Z.): `MASCOT_FX_ANCHORS` (L27), `getMascotFxPoseKey` (L456), `getMascotFxAnchor` (L460), `renderMascotFx` (L465), `renderSplashMascotFx` (L470), `playMascotFxResonance` (L475), `playMascotFxNod` (L479)
- **`js/icons.js`** (383 Z.): `LAUSCHER_ICON_PATHS` (L22), `getLauscherIconSVG` (L348), `hydrateLauscherIcons` (L358)
- **`audio.js`** (5478 Z.): `triRand01` (L19), `safeStopAudioNode` (L27), `buildPitchCurve` (L135), `buildNativeReverbIR` (L241), `buildLoopedPinkNoiseBuffer` (L299), `buildWhiteNoiseBuffer` (L344), `startSamplePackBundleLoading` (L5431)
- **`i18n.js`** (899 Z.): `registerLanguageBundle` (L165), `registerColocatedStatic` (L202), `registerColocatedQuotes` (L221), `registerColocatedTables` (L244), `registerColocatedPhrases` (L265), `applyFrenchTypography` (L286), `applyFrenchTypographyDeep` (L300)
- **`knowledge.js`** (2101 Z.): `registerKnowledgeBundle` (L9), `loadSingleKnowledgeLangScript` (L36), `pickLocalizedKnowledgeData` (L108), `renderRelatedArticleLink` (L124), `renderMusicalFormDemo` (L131), `renderMusicalFormArticle` (L144), `renderMusicHistoryArticle` (L193)
- **`version.js`** (17 Z.): `LAUSCHER_VERSION` (L13)
- **`legal.js`** (870 Z.): `LAUSCHER_LEGAL_DRAFT` (L27), `LAUSCHER_IMPRINT_URL` (L28), `LAUSCHER_PRIVACY_URL` (L29), `LAUSCHER_TERMS_URL` (L30), `LAUSCHER_LICENSES_URL` (L31), `LAUSCHER_LEGAL_URLS` (L32), `getLegalDocument` (L857)
- **`js/music-utils.js`** (171 Z.): `normalizePitchClass` (L20), `midiToFreq` (L26), `freqToMidi` (L31), `midiToNote` (L38), `noteToMidi` (L49), `midiToGermanNote` (L63), `formatPitchClassDisplay` (L73)
- **`js/themes-mascot.js`** (1673 Z.): `loadMascotMetalBundle` (L82), `loadMascotMetalHdBundle` (L132), `loadMascotHdBundle` (L161), `pickNextMascotVariantIndex` (L211), `startMascotAmbientRotation` (L348), `renderSplashMascotInto` (L391), `pickReadableInk` (L785)
- **`js/hearing-comparison-plan.js`** (107 Z.): `isHearingComparisonTopic` (L33), `getHearingComparisonTopicSpec` (L37), `isHearingComparisonVariant` (L41), `isHearingComparisonPlan` (L46), `createHearingComparisonPlan` (L58), `getHearingComparisonTask` (L74), `evaluateHearingComparison` (L98)
- **`js/hearing-comparison-storage.js`** (145 Z.): `isHearingComparisonDay` (L6), `sanitizeHearingComparisonRun` (L11), `isHearingComparisonPair` (L19), `sanitizeHearingComparisons` (L26), `getHearingComparisonStatus` (L42), `formatHearingComparisonDay` (L49), `beginHearingComparisonAttempt` (L62)
- **`js/catalogs.js`** (3521 Z.): `startsExerciseSilently` (L598), `getExerciseModeSpec` (L603), `registerExerciseMode` (L635), `getExerciseModeHandlers` (L662), `getExerciseModeHandler` (L669), `getExerciseModeLevelLabel` (L683), `getExerciseModeLevelSettingKey` (L705)
- **`js/achievements.js`** (1801 Z.): `pickAchievementLang` (L642), `playBonusThemeJingle` (L936), `openBonusThemeUnlockModal` (L947), `applyRevealedBonusTheme` (L975), `initBonusThemeUnlockModal` (L986), `evaluateAchievementUnlocks` (L1007), `syncRetroactiveAchievements` (L1139)
- **`js/practice-stats.js`** (310 Z.): `getPracticeStatsChoice` (L35), `savePracticeStatsChange` (L187), `renderPracticeStatsSettings` (L223), `renderWelcomeStatsStep` (L233), `renderPracticeStatsNotice` (L252), `openPracticeStatsSettings` (L273), `initPracticeStats` (L282)
- **`js/tuner-dsp.js`** (959 Z.): `tunerNoteToMidi` (L293), `tunerMidiToFreq` (L300), `tunerFreqToMidiFloat` (L304), `tunerRmsToDb` (L308), `getTunerDspProfile` (L312), `getTunerTranspositionSemis` (L317), `getTunerRailsbackOffset` (L325)
- **`js/state.js`** (1807 Z.): `syncColorVisionSettingsRow` (L904), `applyThemeAndAppearance` (L916), `syncLanguageControls` (L1059), `syncAutoNextControls` (L1243), `syncAnswerSoundToggleUI` (L1282), `applyPracticeProgressToSettings` (L1352), `switchMixerTab` (L1435)
- **`js/notation.js`** (2750 Z.): `pickRandomNotationNoteItem` (L375), `buildNotationNoteGlyph` (L516), `buildNotationGrandStaffSVG` (L601), `buildNotationNoteLabelSVG` (L703), `buildNotationStaffSVG` (L713), `buildNotationMiniStaffSVG` (L856), `buildNotationKnowledgeStaffSVG` (L898)
- **`js/notation-theory.js`** (186 Z.): `notationTheoryTitle` (L4), `notationTheoryHint` (L11), `notationTheoryPrompt` (L20), `notationTheoryLevelLabel` (L27), `notationKeyTonic` (L44), `notationKeyLabel` (L52), `buildNotationTheorySVG` (L170)
- **`js/modulation.js`** (98 Z.): `modulationRelationName` (L9), `modulationLevelLabel` (L15), `modulationDestination` (L23), `modulationChoice` (L29), `modulationChords` (L36), `generateModulation` (L51), `playModulationExample` (L70)
- **`js/phrase-listening.js`** (246 Z.): `isPhraseListeningMode` (L5), `renderPhraseLevels` (L102), `generatePhraseListening` (L122), `syncPhraseHeader` (L182), `buildPhrasePanel` (L188), `playPhraseExample` (L200), `playPhraseSequence` (L220)
- **`js/interval-help.js`** (1268 Z.): `syncIntervalHelpSettingsUI` (L69), `syncIntervalHelpChipUI` (L262), `buildIntervalAnchorMarkerSvgMarkup` (L302), `buildIntervalArcSvgMarkup` (L315), `buildIntervalMiniKeyboardSVG` (L355), `buildIntervalMiniFretboardSVG` (L533), `renderStageIntervalVisual` (L671)
- **`js/tempo-display.js`** (124 Z.): `isTempoBpmDisplayEnabled` (L14), `getTempoStepWord` (L22), `syncTempoPopoverUI` (L59), `syncExerciseTempoUI` (L68), `syncWarmupTempoUI` (L79), `syncTempoDisplaySettingsUI` (L95), `initTempoDisplayControls` (L118)
- **`js/notation-terms.js`** (1351 Z.): `pickNotationTermLang` (L162), `buildNotationMiniStaffLinesSVG` (L222), `buildSegnoGlyphInner` (L231), `buildCodaGlyphInner` (L245), `buildNotationSymbolSVG` (L255), `buildNotationFlowDiagramSVG` (L607), `playNotationTermDemo` (L755)
- **`js/navigation.js`** (2669 Z.): `stopWaveAnimation` (L7), `renderAboutModalContent` (L69), `openAboutHelp` (L107), `closeAboutHelp` (L119), `closeAboutSubPane` (L127), `openAboutLegal` (L184), `closeAboutLegal` (L248)
- **`js/a11y-focus.js`** (260 Z.): `syncPageIdentity` (L58), `openPopupList` (L165), `closePopupList` (L172), `handlePopupListKeys` (L178), `closePopupListAfterTab` (L212), `initKeyShortcutsSetting` (L241), `initA11yFocus` (L254)
- **`js/knowledge-ui.js`** (3511 Z.): `buildKnowledgeSearchSnippet` (L214), `initKnowledgeSearch` (L449), `renderKnowledgeHub` (L474), `renderKnowledgeRefIntervals` (L609), `renderKnowledgeRefChords` (L693), `renderKnowledgeRefCadences` (L734), `renderKnowledgeRefPhysics` (L798)
- **`js/rhythm-wheel.js`** (843 Z.): `getRhythmWheelCurrentLang` (L200), `getRhythmWheelDefaultLabelMode` (L205), `buildRhythmWheelNotationSvg` (L237), `renderRhythmWheelSvg` (L376), `renderRhythmWheelInfoStrip` (L493), `startRhythmWheel` (L666), `stopRhythmWheel` (L701)
- **`js/categories-notation.js`** (876 Z.): `renderTabInstrumentSwitchHtml` (L56), `renderTablaturePageHtml` (L74), `buildNotationSectionsCatalog` (L157), `buildNotationTypeMenuItems` (L302), `buildNotationKeyToolbarContext` (L454), `renderNotationKeyTrainerSubpage` (L613), `renderNotationDetailSubpage` (L660)
- **`js/categories.js`** (4746 Z.): `renderNodeRefreshHint` (L561), `closeCategoryProgressResetPopover` (L964), `renderCategoryProgressResetDropdown` (L984), `closeCategoryProgressResetDropdown` (L1009), `renderCategoryProgressResetPopover` (L1040), `syncCategoryProgressResetButton` (L1079), `openCategoryProgressResetPopover` (L1106)
- **`js/generators.js`** (4001 Z.): `pickDueSessionReviewEntry` (L131), `pickSessionReviewKey` (L147), `pickTargetKeyWithSessionReview` (L173), `noteReviewConfusion` (L251), `pickWeightedReviewItem` (L288), `noteSessionReviewAnswer` (L312), `noteNotationReviewAnswer` (L348)
- **`js/notation-intervals.js`** (193 Z.): `isNotationIntervalMode` (L4), `getNotationIntervalVariant` (L8), `getNotationIntervalTitle` (L13), `getNotationIntervalPrompt` (L17), `getNotationIntervalHint` (L21), `getNotationIntervalLevelLabel` (L25), `playNotationInterval` (L178)
- **`js/entry-editor.js`** (83 Z.): `stepEntrySelection` (L11), `createEntryKeyHandler` (L24), `isEntryUndoKey` (L48), `formatEntryStatusLabel` (L53), `getEntryStatusClass` (L60), `formatEntrySelectionLabel` (L65), `buildEntryStatusMarkSVG` (L76)
- **`js/notation-entry.js`** (432 Z.): `notationBuildTitle` (L4), `evaluateNotationEntry` (L61), `renderNotationBuildStage` (L148), `syncNotationEntryControls` (L207), `syncNotationEntrySlots` (L253), `renderNotationEntryControls` (L268), `playNotationEntrySolution` (L412)
- **`js/notation-chord-entry.js`** (106 Z.): `chordEntryTitle` (L4), `chordEntryHint` (L8), `chordEntryLevelLabel` (L13), `chordEntryPool` (L23), `chordEntryTones` (L32), `populateChordEntry` (L40), `evaluateChordEntry` (L85)
- **`js/exercises.js`** (3290 Z.): `applyPianoKeyboardGeometry` (L16), `renderNotationKeyboard` (L53), `renderSolfegeKeyboard` (L134), `buildMelodySlotRhythmHTML` (L276), `syncMelodyHeaderAndPromptUI` (L296), `pickMelodyClef` (L387), `buildMelodyRestGlyphSVG` (L445)
- **`js/exercise-stage.js`** (1255 Z.): `syncExerciseLandscapeDock` (L42), `fitExerciseLayout` (L178), `initExerciseFitObserver` (L335), `announceForScreenReader` (L400), `announceFeedbackLines` (L477), `announceStageFeedback` (L491), `initAnswerFeedbackAnnouncer` (L506)
- **`js/exercise-notation.js`** (1321 Z.): `renderInlineNotationKeyPopover` (L30), `applyInlineNotationKeyMode` (L101), `syncNotationPaceUI` (L185), `syncNotationPaceVisibility` (L207), `syncNotationHeaderUI` (L228), `renderNotationStaffPanel` (L363), `handleNotationTileChoice` (L516)
- **`js/playback.js`** (3950 Z.): `handleAnswer` (L7), `handleDefaultAnswer` (L20), `playMelodicIntervalPair` (L289), `playWrongAnswerCompareSide` (L317), `handleRhythmDictationChoice` (L485), `loadTapLatencyExtraMs` (L741), `saveTapLatencyExtraMs` (L755)
- **`js/musical-moments.js`** (323 Z.): `getHighestMidiOfPc` (L85), `buildIntervalEchoVoicing` (L90), `buildEchoRun` (L116), `buildIntervalSuccessEcho` (L188), `pickSuccessEchoScene` (L245), `playSuccessEcho` (L290), `initSuccessEcho` (L319)
- **`js/musical-moments-harmony.js`** (177 Z.): `toEchoChord` (L43), `continueEchoChords` (L48), `buildProgressionEcho` (L56), `addProgressionArrival` (L75), `buildCadenceSuccessEcho` (L91), `buildModulationSuccessEcho` (L116), `buildModeSuccessEcho` (L144)
- **`js/stage-moments.js`** (306 Z.): `noteLevelChange` (L32), `formatLevelChangeLine` (L48), `getLevelChangeLines` (L56), `showLevelChangesToast` (L64), `canShowStageMoment` (L72), `startStageMoment` (L77), `initStageMoments` (L302)
- **`js/musical-moments-mastery.js`** (333 Z.): `toMinorLevelNote` (L242), `getBaseCadenceDegree` (L247), `isMinorIntervalPool` (L252), `getLevelMusicScene` (L258), `buildLevelMusic` (L292), `pickLevelMusicCharacter` (L314), `prepareLevelMusic` (L324)
- **`js/tutorial-recipes.js`** (3266 Z.): `buildTaperedQuadArcPath` (L12), `buildTutorialStairSvg` (L63), `buildTutorialJourneySvg` (L173), `buildTutorialPulseSvg` (L223), `buildCuratedIntervalDemoExercise` (L270), `buildCuratedCadenceDemoExercise` (L389), `buildCuratedRhythmTapDemoExercise` (L427)
- **`js/notation-melody-entry.js`** (263 Z.): `melodyEntryTitle` (L4), `melodyEntryPrompt` (L8), `melodyEntryHint` (L12), `melodyEntryKeyHint` (L17), `evaluateMelodyEntry` (L115), `renderMelodyEntryStage` (L179), `playMelodyEntry` (L195)
- **`js/notation-rhythm-entry.js`** (1885 Z.): `evaluateRhythmEntry` (L374), `pickRhythmEntryLevelBars` (L450), `generateRhythmEntryExercise` (L537), `playRhythmEntry` (L1055), `playRhythmEntrySingleBar` (L1125), `playRhythmEntryMetronome` (L1137), `buildRhythmRestSvg` (L1176)
- **`js/notation-melody-dictation.js`** (2517 Z.): `buildMelodyDictationIntroCadence` (L260), `evaluateMelodyDictation` (L497), `generateWideMelodyDictationDegrees` (L659), `buildMelodyDictationTargetBars` (L705), `pickMelodyDictationExerciseData` (L783), `generateMelodyDictationExercise` (L935), `playMelodyDictation` (L1629)
- **`js/voice-dictation.js`** (472 Z.): `getVoiceDictationMeter` (L10), `interpretMelodyBarForPlayback` (L17), `createVoiceDictationScore` (L104), `createVoiceCadenceScore` (L121), `getVoiceDictationSpans` (L152), `evaluateVoiceDictation` (L257), `playVoiceDictation` (L382)
- **`js/jazz-harmony.js`** (55 Z.): `JAZZ_VOICING_LEVELS` (L4), `buildJazzVoicing` (L12), `buildJazzVoicingChoices` (L30), `validateJazzVoicings` (L37), `jazzVoicingScore` (L47)
- **`js/jazz-voicings.js`** (272 Z.): `renderJazzVoicingLevels` (L24), `buildJazzExercise` (L49), `generateJazzExercise` (L61), `renderJazzTones` (L77), `renderJazzExercise` (L96), `playJazzVoicing` (L142), `evaluateJazzAnswer` (L166)
- **`js/jazz-progressions.js`** (429 Z.): `buildJazzProgression` (L62), `generateJazzProgression` (L81), `playJazzExample` (L98), `playJazzProgression` (L116), `renderJazzProgressionLevels` (L225), `syncJazzProgression` (L244), `renderJazzProgression` (L261)
- **`js/voice-listening.js`** (1512 Z.): `buildVoiceListeningExerciseFromSpec` (L867), `generateVoiceListeningExercise` (L931), `buildVoiceListeningChoiceSVG` (L946), `handleVoiceListeningPlaybackStatus` (L1019), `playVoiceListeningPassage` (L1079), `playVoiceListeningCompare` (L1101), `playVoiceListeningTonic` (L1121)
- **`js/jazz-phrases.js`** (2610 Z.): `buildJazzPhraseAccompanimentChord` (L514), `buildJazzPhraseExerciseFromSpec` (L786), `generateJazzPhraseExercise` (L912), `playJazzPhrase` (L977), `playJazzPhraseStartNote` (L1022), `playJazzPhraseArticleExample` (L1035), `evaluateJazzPhraseDraft` (L1474)
- **`js/notation-two-voice.js`** (2386 Z.): `buildTwoVoiceEmptyFixedGrid` (L700), `generateTwoVoiceDictationExercise` (L792), `syncTwoVoiceUI` (L835), `switchTwoVoiceActiveVoice` (L842), `handleTwoVoicePlaybackStatus` (L1444), `playTwoVoicePassage` (L1467), `playTwoVoiceActiveVoiceHelp` (L1497)
- **`js/cadence-dictation.js`** (2093 Z.): `evaluateCadenceDictationSymbol` (L325), `evaluateCadenceDictationVoicePositions` (L373), `evaluateCadenceDictation` (L435), `pickCadenceDictationTemplate` (L571), `generateCadenceDictationExercise` (L641), `syncCadenceDictationEditorCursor` (L652), `handleCadenceDictationPlaybackStatus` (L1012)
- **`js/tab-read.js`** (534 Z.): `buildTabReadExercise` (L121), `generateTabReadExercise` (L134), `renderTabReadPanel` (L235), `renderTabReadStage` (L262), `renderTabReadExercise` (L271), `renderTabReadAnswer` (L283), `playTabReadNote` (L326)
- **`js/tab-phrases.js`** (366 Z.): `parseTabPhrase` (L20), `getTabPhrase` (L121), `getTabPhrasesForLevel` (L126), `getTabBeatMidi` (L137), `getTabSoundKey` (L143), `applyTabErrors` (L247), `pickTabOptionSet` (L298)
- **`js/tab-ear.js`** (595 Z.): `pickTabEarMistake` (L49), `buildTabEarExercise` (L56), `generateTabEarExercise` (L87), `buildTabEarPicture` (L176), `renderTabEarCards` (L187), `renderTabEarNoteButtons` (L208), `renderTabEarAnswer` (L219)
- **`js/tab-symbols.js`** (836 Z.): `pickTabSymbolChoices` (L260), `buildTabSymbolsExercise` (L273), `buildTabSymbolsEarExercise` (L287), `generateTabSymbolsExercise` (L308), `buildTabSymbolPicture` (L377), `buildTabSymbolCode` (L386), `renderTabSymbolsPanel` (L392)
- **`js/tab-chords.js`** (634 Z.): `buildTabChordMovableGrip` (L84), `pickTabChordBrokenChoices` (L134), `pickTabChordBarreChoices` (L147), `pickTabChordChoices` (L159), `pickRandomTabChordItem` (L170), `buildTabChordsExercise` (L174), `generateTabChordsExercise` (L190)
- **`js/tab-input.js`** (205 Z.): `getTabInputFrets` (L26), `getTabInputStringConfig` (L30), `getTabInputKey` (L34), `buildTabInputDot` (L62), `buildTabInputHTML` (L81), `syncTabInput` (L106), `handleTabInputKey` (L132)
- **`js/tab-place.js`** (712 Z.): `buildTabPlaceExercise` (L110), `generateTabPlaceExercise` (L130), `renderTabPlaceAnswer` (L274), `syncTabPlaceFoot` (L299), `renderTabPlaceStage` (L328), `renderTabPlaceExercise` (L342), `playTabPlaceBeats` (L365)
- **`js/tab-dictation.js`** (695 Z.): `buildTabDictationExercise` (L58), `generateTabDictationExercise` (L80), `buildTabDictationSheet` (L227), `syncTabDictationSheet` (L274), `renderTabDictationAnswer` (L306), `syncTabDictationFoot` (L331), `renderTabDictationStage` (L368)
- **`js/tutorial.js`** (3205 Z.): `pickNextGraduatedScaffoldText` (L42), `syncTutorialSettingsControls` (L103), `syncSingAlongForTutorial` (L647), `renderTutorialCardActions` (L693), `syncExerciseDemoButtonUI` (L781), `stopExerciseTutorial` (L789), `openExerciseTutorialIntro` (L890)
- **`js/profile.js`** (4064 Z.): `renderVolumePercent` (L8), `syncMixerSliders` (L16), `applyModeAndLevelFromConfig` (L172), `openQuickMixSettingsFromHome` (L286), `renderHomeQuickMixBar` (L293), `syncHomeQuickMixToggle` (L414), `syncHomeFocusHighlights` (L441)
- **`app.js`** (2023 Z.): `canApplyPwaUpdateNow` (L32), `tryActivatePendingPwaUpdate` (L71), `showPendingPwaUpdatedNotice` (L93), `initPwaServiceWorker` (L130), `initKeyboardFocusVisibility` (L226), `disarmAudioUnlockListeners` (L262), `handleAudioSessionInterrupted` (L294)
- **`js/warmup.js`** (1993 Z.): `syncWarmupBreathLegendActive` (L777), `renderWarmupBreathLegend` (L785), `stopWarmupBreathPhaseTimer` (L865), `startWarmupBreathPhaseTimer` (L872), `stopWarmupSirenAnimation` (L892), `renderWarmupSirenStage` (L915), `startWarmupSirenAnimation` (L972)
- **`js/metronome.js`** (1061 Z.): `syncMetronomeTransportUI` (L103), `startMetronome` (L312), `stopMetronome` (L343), `openMetronomeBpmEditor` (L368), `closeMetronomeBpmEditor` (L379), `renderMetronomeBpmUI` (L450), `handleMetronomeTap` (L508)
- **`js/tuner.js`** (2569 Z.): `applyTunerBandpass` (L162), `buildTunerGauge` (L775), `renderTunerBadges` (L1107), `renderTunerReadout` (L1142), `renderTunerStrings` (L1203), `renderTunerContextRow` (L1233), `syncTunerDisplayModeUI` (L1274)
- **`js/pitch-capture.js`** (368 Z.): `isPitchCaptureRunning` (L54), `isPitchCaptureBluetooth` (L58), `setPitchCaptureListener` (L63), `setPitchCaptureStoppedListener` (L68), `startPitchCapture` (L96), `startPitchCaptureInternal` (L106), `stopPitchCapture` (L242)
- **`js/sing-match.js`** (2042 Z.): `evaluateSungPitch` (L245), `evaluateSungSequence` (L392), `closeSingMatchMicUnattended` (L491), `stopSingMatchCapture` (L498), `startSingMatchRound` (L562), `playSingMatchPrompt` (L716), `applySingSequenceResult` (L939)
- **`js/sing-melody.js`** (564 Z.): `getSingMelodyLevelConfig` (L66), `getSingMelodyLevelLabel` (L71), `getSingMelodyLevelDesc` (L83), `buildSingMelodyDegreeIndices` (L103), `generateSingMelodyExercise` (L183), `buildTutorialSingMelodySvg` (L351), `buildCuratedSingMelodyDemoExercise` (L381)
- **`js/aural.js`** (841 Z.): `renderAuralLevels` (L36), `buildAuralExercise` (L115), `generateAural` (L187), `playAuralEvents` (L472), `playAural` (L484), `playAuralSelfComparison` (L616), `syncAural` (L626)
- **`js/sing-voice.js`** (107 Z.): `singVoiceHint` (L4), `singVoiceLevelLabel` (L9), `singVoiceTemplates` (L17), `buildSingVoice` (L26), `generateSingVoice` (L49), `singVoiceDemo` (L58), `previewSingVoice` (L62)
- **`js/sing-sight.js`** (155 Z.): `getSingSightLevelLabel` (L13), `singSightHint` (L23), `singSightInstruction` (L27), `buildSingSightPhrase` (L31), `generateSingSightExercise` (L61), `renderSingSight` (L87), `playSingSightExample` (L111)
- **`js/soundstage.js`** (1466 Z.): `buildSoundstageInstrumentIconSVG` (L85), `buildSoundstageArrangement` (L114), `pickDistinctPanValues` (L458), `generateProdSoundstageExercise` (L474), `buildSoundstageVisualSVG` (L648), `renderSoundstageVisual` (L756), `renderSoundstageAnswerUI` (L805)
- **`js/midi.js`** (2113 Z.): `evaluateMidiNotationMatch` (L193), `evaluateMidiChordMatch` (L250), `loadMidiPrefs` (L339), `saveMidiPrefs` (L358), `applyMidiLocalControl` (L488), `syncMidiLocalControlState` (L513), `playMidiAppTone` (L528)
- **`js/midi-play.js`** (1800 Z.): `evaluateMidiIntervalAttempt` (L39), `evaluateMidiChordAttempt` (L66), `evaluateMidiScaleStep` (L81), `evaluateMidiScaleExamRun` (L146), `syncMidiDirChip` (L307), `playMidiPlayPrompt` (L320), `playMidiPlaySolution` (L340)
- **`js/haptics.js`** (66 Z.): `HAPTICS_STORAGE_KEY` (L4), `cancelExerciseHaptics` (L8), `playLightImpact` (L13), `setExerciseHaptics` (L21), `initExerciseHaptics` (L31), `canPlayExerciseHaptics` (L45), `playExerciseHaptics` (L54)
- **`js/freeplay.js`** (1386 Z.): `renderFreeplayMiniStaff` (L523), `playFreeplayNotes` (L659), `playFreeplayArpeggio` (L686), `syncFreeplayKeyboardRangeUI` (L836), `renderFreeplayKeyboard` (L889), `handleFreeplayKeyDown` (L1043), `handleFreeplayKeyUp` (L1080)
- **`js/tablature.js`** (541 Z.): `buildTabSVG` (L95), `buildTabRhythm` (L214), `buildTabSign` (L241), `buildTabGripSVG` (L299), `buildTabBendCurve` (L358), `buildTabPitch` (L369), `playTab` (L488)
- **`js/fretboard.js`** (1916 Z.): `generateGuitarChordVoicings` (L485), `playFretboardSingleNote` (L807), `playFretboardFrets` (L816), `playFretboardScaleRun` (L887), `playFretboardScaleCompanionChord` (L910), `loadFretboardChordVoicings` (L926), `renderFretboardTuningSelects` (L954)
- **`js/nashville.js`** (589 Z.): `buildNnsChordNoteNames` (L201), `stopNashvillePlayback` (L219), `playNnsSingleToken` (L233), `renderNashvilleDiagramSVG` (L268), `buildNnsChevronSvg` (L369), `renderNashvilleView` (L373), `openNashvilleView` (L586)
- **`js/capo.js`** (275 Z.): `getCapoState` (L13), `bindCapoOutsideClickCloser` (L33), `closeCapoDropdowns` (L43), `renderCapoView` (L57), `bindCapoViewEvents` (L199), `openCapoView` (L271)
- **`js/drone.js`** (412 Z.): `applyDroneChange` (L145), `stopDroneSession` (L159), `playDroneTargetTone` (L190), `renderDroneRootGrid` (L204), `renderDroneOptionGrids` (L214), `renderDroneTargetGrid` (L236), `syncDroneView` (L255)
- **`js/intonation.js`** (550 Z.): `buildIntonationFrequencies` (L136), `pickIntonationRandomInt` (L151), `pickIntonationChoiceKey` (L158), `generateIntonationExercise` (L170), `playIntonationCueForExercise` (L259), `playIntonationExercise` (L275), `playIntonationReference` (L312)
- **`js/transpose.js`** (634 Z.): `getTransposeInstrumentById` (L168), `getTransposeInstrumentName` (L172), `playTransposeReferencePitch` (L275), `renderTransposeModePills` (L291), `renderTransposeView` (L300), `initTransposeEventListeners` (L542), `openTransposeView` (L628)
- **`js/piano-guide.js`** (919 Z.): `stopPianoGuideSession` (L73), `playPianoGuideNote` (L382), `playPianoGuideChord` (L396), `playPianoGuideScale` (L422), `renderPianoGuideKeyboard` (L451), `renderPianoGuideRootGrid` (L509), `renderPianoGuideQualityGrid` (L519)
- **`js/onboarding.js`** (719 Z.): `startWelcomeGreeting` (L45), `syncWelcomeBeginnerOptInUI` (L110), `applyWelcomeBeginnerPreset` (L142), `renderWelcomeProgress` (L160), `renderWelcomeLanguageList` (L176), `renderWelcomeProfileStep` (L203), `renderWelcomeFocusStep` (L252)
- **`js/exam.js`** (4065 Z.): `buildExamCustomIntervalScopeOptionsHtml` (L341), `buildExamCustomIntervalControlsHtml` (L347), `buildExamCustomSolfegeControlsHtml` (L390), `buildExamLevelTileHtml` (L476), `openExamSetupPage` (L505), `buildExamQuestionPlan` (L909), `buildMixedExamQuestionSpecs` (L951)
- **`js/hearing-comparison.js`** (1258 Z.): `syncHearingComparisonMidnightTimer` (L31), `buildLearningPathHearingComparisonHtml` (L250), `renderSpaceHearingComparison` (L267), `openHearingComparisonFromEntry` (L352), `openHearingComparison` (L403), `openHearingComparisonResult` (L424), `stopHearingComparisonPlayback` (L468)
- **`js/practice-insights.js`** (1378 Z.): `notePracticeTimeActivity` (L58), `startFocusDrill` (L362), `pickFocusDrillKey` (L393), `noteFocusDrillSkipped` (L407), `buildFocusDrillCompletionFeedback` (L415), `noteFocusDrillSolved` (L471), `renderHomeTrickyHint` (L503)
- **`js/musical-encore.js`** (196 Z.): `getEncorePieces` (L25), `stopMusicalEncore` (L39), `buildEncoreEvents` (L48), `playMusicalEncore` (L89), `openMusicalEncore` (L142), `renderMusicalEncore` (L148), `initMusicalEncore` (L179)
- **`js/closing-music-score.js`** (233 Z.): `CLOSING_MUSIC_PHRASES` (L15)
- **`js/closing-music-performance.js`** (237 Z.): `CLOSING_MUSIC_FADE_SEC` (L14), `CLOSING_MUSIC_MAX_END` (L15), `CLOSING_MUSIC_MAX_ROLL` (L16), `CLOSING_MUSIC_SHAPES` (L18), `PERFORMANCE_TOOLS` (L51)
- **`js/closing-music.js`** (176 Z.): `noteClosingMusicPlayed` (L38), `resetClosingMusicHistory` (L42), `getClosingMusicMaterial` (L47), `pickClosingMusic` (L78), `startClosingMusic` (L107), `renderClosingMusic` (L141), `stopClosingMusic` (L163)
- **`js/listening-pause-score.js`** (177 Z.): `LISTENING_PAUSES` (L14)
- **`js/listening-pause-performance.js`** (342 Z.): `PAUSE_FADE_SEC` (L17), `PAUSE_LAST_REST_SEC` (L18), `PAUSE_BOW_SEC` (L19), `PAUSE_STRENGTH` (L20), `PAUSE_GESTURES` (L27), `PAUSE_ECHO_DB` (L40), `PAUSE_BOWING` (L49)
- **`js/listening-pause.js`** (450 Z.): `noteListeningPausePlayed` (L51), `pickListeningPause` (L69), `buildListeningSession` (L92), `startListeningSession` (L154), `openListeningPause` (L165), `playListeningPause` (L195), `closeListeningPause` (L302)
- **`js/welcome-music.js`** (184 Z.): `WELCOME_MUSIC_ENABLED` (L12), `WELCOME_MUSIC_STEMS` (L14), `prepareWelcomeMusic` (L161), `canPlayWelcomeMusic` (L165), `isWelcomeMusicSettled` (L170), `startWelcomeMusic` (L175), `fadeOutWelcomeMusic` (L182)
- **`js/daily-round.js`** (1153 Z.): `pickDailyRoundPolishTarget` (L198), `pickDailyRoundRefreshTarget` (L269), `pickDailyRoundWarmupTarget` (L305), `pickDailyRoundClosingTarget` (L338), `pickDailyRoundImpulseTarget` (L364), `buildDailyRoundPlan` (L391), `applyDailyRoundBlockSettings` (L535)
- **`js/practice-mix.js`** (1187 Z.): `applyFullExerciseConfigToState` (L45), `getExerciseModeLocalizedName` (L130), `saveExerciseToProfile` (L259), `applyPracticeMixStepSettings` (L370), `stopPracticeMixTicker` (L396), `startPracticeMixTicker` (L411), `startPracticeMix` (L508)
- **`js/learning-paths.js`** (1542 Z.): `stopActiveLearningPath` (L1003), `noteLearningPathNodeResult` (L1121), `buildLearningPathTile` (L1152), `renderWelcomePathChoices` (L1161), `buildLearningPathProgressBar` (L1194), `openLearningPathsOverview` (L1198), `openLearningPathDetail` (L1202)
- **`js/reminders.js`** (1093 Z.): `noteReminderPracticeToday` (L256), `buildReminderFirstMessages` (L317), `buildReminderNextDayMessages` (L331), `buildReminderExamMessage` (L346), `buildReminderRefreshMessage` (L355), `buildReminderComebackMessages` (L364), `buildReminderFarewellMessage` (L378)
- **`js/homework.js`** (1291 Z.): `generateQrMatrix` (L282), `renderQrCodeSvg` (L389), `buildHomeworkPayloadFromCurrentExercise` (L469), `buildHomeworkPayloadFromMix` (L509), `buildHomeworkPayloadFromSavedExercise` (L521), `buildHomeworkShareUrl` (L674), `applyHomeworkConfigAndLaunch` (L820)
- **`js/explorer.js`** (728 Z.): `applyExplorerCategoryNodeFilter` (L183), `syncExplorerModeUI` (L244), `saveExplorerPinHash` (L456), `syncExplorerPinDots` (L474), `openExplorerPinModal` (L494), `closeExplorerPinModalToReturn` (L544), `handleExplorerPinFormSubmit` (L566)
- **`js/knowledge-bridge.js`** (535 Z.): `buildWhySoundIntervalCard` (L119), `buildWhySoundChordCard` (L152), `buildWhySoundModeCard` (L186), `buildWhySoundCadenceCard` (L210), `buildWhySoundCadenceEndingCard` (L278), `buildWhySoundCard` (L318), `syncWhySoundButton` (L340)
