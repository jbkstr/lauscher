# Lauscher • Codebase-Map (automatisch erzeugt)

Kompakter Zeilen-Wegweiser für schnelle, token-sparende Orientierung. **Nicht von Hand bearbeiten** – neu erzeugen mit `python3 scripts/build-map.py` (läuft bei `scripts/finish.py` automatisch mit).

## `css/tokens-themes.css` (1332 Zeilen)

- `L1–268` SCHRIFT: Lauscher Sans (SIL Open Font License 1.1, siehe fonts/LauscherSans/OFL.txt)
- `L269–1332` ÜBERSCHRIFTEN-SCHRIFT: Lauscher Display (SIL OFL 1.1, fonts/LauscherDisplay/OFL.txt)

## `css/base-nav-views.css` (3192 Zeilen)

- `L2–40` SPRUNGLINK & FOKUS NACH DEM SEITENWECHSEL (js/a11y-focus.js)
- `L41–415` TOP APP BAR
- `L416–1538` BÜHNE & SCROLLBARE ANSICHTEN (HOME, KATEGORIE, WISSEN)
- `L1539–1836` UNTERSEITE EINES ÜBUNGSTYPS (#viewCategory)
- `L1837–2571` PERSÖNLICHE STARTSEITEN-BEGRÜSSUNG & KONTO (#viewSpace)
- `L2572–3192` WISSENS-BEREICH (HUB & DETAIL-UNTERSEITEN)

## `css/exercise-stage.css` (1748 Zeilen)

- `L2–983` AKTIVE ÜBUNGS-BÜHNE (#viewExercise)
- `L984–1695` SOLFÈGE KLAVIATUR (H bis D)
- `L1696–1748` FESTE UNTERE REITER-LEISTE (4 Icons, kein Text)

## `css/modals-onboarding.css` (1836 Zeilen)

- `L2–753` MODALS & DIALOGE
- `L754–917` STARTUP SPLASH ANIMATION (LAUSCHEBÄR LOGO)
- `L918–1635` ERSTSTART-ONBOARDING (SPRACHAUSWAHL & BEGRÜSSUNG)
- `L1636–1836` THEME & DARK-MODE KONTRAST-ANPASSUNGEN

## `css/rhythm-home-exams.css` (6031 Zeilen)

- `L2–1346` RHYTHMUS-ÜBUNGEN: NOTATION & TAP-PAD
- `L1347–3196` STARTSEITE: gruppierte Aktions-Karte (Weiterüben · Tagesrunde · Gerade knifflig)
- `L3197–3953` EINSING-HELFER / VOCAL WARMUP (#viewWarmup)
- `L3954–4183` TAKTILES 3D-GEFÜHL, SOFORT-JUICE & STREAK-HINWEISE
- `L4184–4288` GEZEICHNETE EFFEKTE AM LAUSCHEBÄR & ERFOLG „RESONANZ“ (js/mascot-fx.js)
- `L4289–5294` PRÜFUNGSMODUS (#viewExamSetup, #examStatusBar, #viewExamResult, #spaceExamHistoryCard)
- `L5295–5461` MELODIE: RHYTHMISCHE PHRASEN & KOMBI-DIKTAT
- `L5462–6031` NOTATION (NOTENLESEN): GROẞES OBERES NOTENSYSTEM,

## `css/tools-exercise-layout.css` (6087 Zeilen)

- `L2–21` WERKZEUGE (#viewTools) & WERKZEUG-HINWEISE (#viewTuner)
- `L22–927` METRONOM-ANSICHT (#viewMetronome)
- `L928–1064` RTL-UNTERSTÜTZUNG & ARABISCH/URDU-TYPOGRAFIE ([dir="rtl"] / [data-lang="ur"] / [data-…
- `L1065–1631` ÜBER LAUSCHEBÄR MODAL (#aboutBackdrop)
- `L1632–2413` FESTE ÜBUNGSHÖHE (vor allem mobil)
- `L2414–2504` MELODIE IM NOTENSYSTEM
- `L2505–3593` CHROMATISCHER TUNER (#viewTuner)
- `L3594–4169` FREIES SPIEL / KLANG-LABOR (#viewFreeplay)
- `L4170–5314` WERKZEUG: GITARREN-GRIFFBRETT (#viewFretboard)
- `L5315–6087` WERKZEUG: NASHVILLE NUMBER SYSTEM (#viewNashville)

## `css/tutorials-notation-themes.css` (4261 Zeilen)

- `L2–1573` VORMACHEN-DEMO / INTERAKTIVES ÜBUNGS-TUTORIAL
- `L1574–2002` NOTATION: SYMBOLE, SPIELANWEISUNGEN & ABLAUF (Übung + Wissensmodul)
- `L2003–2391` WISSENSMODUL: VORTRAGSZEICHEN, BEGRIFFE & SYMBOLE
- `L2392–2698` Meilensteine (lokal, optional & unaufdringlich im Konto) + Bonus-Themes
- `L2699–2742` MEILENSTEIN-THEMES: VEREDELTE AUSWAHLKARTEN
- `L2743–3009` SIGNATURE-THEME 2 (10 MEILENSTEINE): MITTERNACHTS-JAZZ
- `L3010–4261` BONUS-THEMES „KONZERTSAAL“, „ANALOG-STUDIO“ & „KLANGKOSMOS“ (Neufassung Dez. 2026)

## `css/input-landscape-tools.css` (6428 Zeilen)

- `L2–390` „… TREFFEN“: NACHSINGEN MIT RÜCKMELDUNG (js/sing-match.js)
- `L391–818` MIDI-EINGABE, EINSTELLUNGEN & MIDI-SPIELÜBUNGEN
- `L819–942` BARRIEREFREIHEIT: ZOOM & EINGABEFELDER
- `L943–2148` HAUSAUFGABEN-LINKS & OFFLINE-QR-CODE
- `L2149–3617` QUERFORMAT-UNTERSTÜTZUNG (KLAVIERPULT, TABLET, DESKTOP & SMARTPHONE)
- `L3618–4019` ENTDECKER-MODUS (KINDER & EINSTEIGER) & ELTERN-PIN
- `L4020–4173` PROFIL LADEN: BESTÄTIGUNG (#profileImportBackdrop)
- `L4174–5040` INTERVALL-ABSTANDSHILFE & MINI-VISUALISIERUNG
- `L5041–5645` STEREOBILD & PANORAMA (SOUNDSTAGE-TRAINER)
- `L5646–5958` WERKZEUG: TRANSPONIERENDE INSTRUMENTE (#viewTranspose)
- `L5959–6254` WERKZEUG: BORDUN & STIMMTON (#viewDrone)
- `L6255–6428` WERKZEUG: KLAVIATUR (#viewPianoGuide)

## `css/account-categories-hubs.css` (6217 Zeilen)

- `L2–1817` KONTO „CLEAN“ (#viewSpace, Dez. 2026)
- `L1818–2764` APP-EINSTELLUNGEN „CLEAN“ (#settingsBackdrop)
- `L2765–3758` ÜBUNGSAUSWAHL „CLEAN“ (#viewCategory, alle 10 Kategorien)
- `L3759–3950` LERNPFADE (#viewPaths, #viewPathDetail, js/learning-paths.js)
- `L3951–4966` WISSEN „CLEAN“ (#viewKnowledge, #viewKnowledgeDetail, #viewCategoryHelp)
- `L4967–6217` WERKZEUGE „CLEAN“ (#viewTools + alle 10 Werkzeug-Unteransichten)

## `css/tablature.css` (935 Zeilen)

- `L1–935` TABULATUR: Tab-Bild (js/tablature.js) & Streifen im Griffbrett

## `css/color-vision.css` (673 Zeilen)

- `L1–673` THEMES FÜR FARBSEHSCHWÄCHEN (data-theme="cvd-…", Auswahl unter App-Einstellungen → „T…

## `css/exercise-fit-touch.css` (8090 Zeilen)

- `L2–2365` ÜBUNGEN „CLEAN“ (#viewExercise, #viewWarmup, #viewExamResult & #whySoundBackdrop)
- `L2366–3337` PRÜFUNGEN „CLEAN“ (#viewExamSetup, #viewExamResult & Prüfungsverlauf im Konto-Blatt)
- `L3338–3776` ÜBE-ÜBERBLICK: ANKLICKBARE TAGE, TAGES-BLATT & KONTO-RESET-BESTÄTIGUNG
- `L3777–4210` LAUTSTÄRKE & MIXER „CLEAN“ (#mixerBackdrop)
- `L4211–4572` Interaktives Rhythmus-Rad (Wissensreiter „Rhythmus & Takte“, Punkt 3)
- `L4573–6717` BARRIEREFREIHEIT: TIPPFLÄCHEN ≥ 44 × 44 PX
- `L6718–7673` DIKTATE IM FLACHEN QUERFORMAT
- `L7674–7874` GLAS-KNÖPFE, REGLER & SCHALTER
- `L7875–7920` KOPFZEILE: INHALT LÄUFT WEICH AUS
- `L7921–7979` UMSCHALTER: AUSWAHL ALS GLASPILLE
- `L7980–8043` SUCHFELDER: GLASPILLE MIT LUPE
- `L8044–8090` AUSWAHLMENÜS IN ÜBUNGEN & EINSINGEN: GLAS

## `css/forced-colors.css` (435 Zeilen)

- `L1–435` HOCHKONTRAST (Windows-Kontrastdesigns, @media forced-colors)

## `index.html` (5211 Zeilen) – Views, Modals & Haupt-Container

- **Views:** `#viewHome` (L610), `#viewCategory` (L903), `#viewPaths` (L910), `#viewPathDetail` (L913), `#viewCategoryHelp` (L920), `#viewExamSetup` (L927), `#viewTools` (L934), `#viewKnowledge` (L1083), `#viewKnowledgeDetail` (L1532), `#viewSpace` (L1539), `#viewExercise` (L1764), `#viewExamResult` (L2049), `#viewWarmup` (L2056), `#viewMetronome` (L2157), `#viewTuner` (L2292), `#viewFreeplay` (L2380), `#viewFretboard` (L2482), `#viewCircle` (L2660), `#viewCapo` (L2667), `#viewNashville` (L2674), `#viewDrone` (L2695), `#viewTranspose` (L2794), `#viewPianoGuide` (L2801)
- **Modals:** `#exerciseTutorialBackdrop` (L2027), `#mixerBackdrop` (L3018), `#settingsBackdrop` (L3168), `#breakReminderBackdrop` (L4087), `#themeUnlockBackdrop` (L4104), `#homeworkShareBackdrop` (L4123), `#homeworkStartBackdrop` (L4167), `#settingsReceiveBackdrop` (L4191), `#whySoundBackdrop` (L4215), `#hearingComparisonBackdrop` (L4234), `#dailyRoundBackdrop` (L4275), `#explorerPinBackdrop` (L4351), `#accountSheetBackdrop` (L4391), `#profileImportBackdrop` (L4674), `#aboutBackdrop` (L4726)
- **Kern-Anker:** `#startupSplash` (L157), `#welcomeOnboarding` (L196), `#exerciseModuleCard` (L1791), `#bottomNav` (L2948), `#a11yAnnouncer` (L5020)
- **Skript-Ladeliste:** ab `L169` (170 `<script>`-Tags)

## App-Skripte (Lade-Reihenfolge aus `index.html`)

- **`js/mascot-fx.js`** (482 Z.): `MASCOT_FX_ANCHORS` (L27), `getMascotFxPoseKey` (L457), `getMascotFxAnchor` (L461), `renderMascotFx` (L466), `renderSplashMascotFx` (L471), `playMascotFxResonance` (L476), `playMascotFxNod` (L480)
- **`js/icons.js`** (388 Z.): `LAUSCHER_ICON_PATHS` (L22), `getLauscherIconSVG` (L353), `hydrateLauscherIcons` (L363)
- **`js/phrasing.js`** (242 Z.): `phraseSampleLevel` (L32), `intervalPhrasing` (L58), `intervalNoteOptions` (L64), `phraseRoomResponse` (L72), `intervalRoomDb` (L97), `intervalLevelDb` (L107), `sequencePhrasing` (L121)
- **`audio.js`** (5977 Z.): `triRand01` (L19), `safeStopAudioNode` (L27), `buildPitchCurve` (L137), `buildNativeReverbIR` (L248), `buildLoopedPinkNoiseBuffer` (L306), `buildWhiteNoiseBuffer` (L351), `startSamplePackBundleLoading` (L5930)
- **`i18n.js`** (1019 Z.): `registerLanguageBundle` (L256), `registerColocatedStatic` (L293), `registerColocatedQuotes` (L309), `registerColocatedTables` (L327), `registerColocatedPhrases` (L348), `applyFrenchTypography` (L369), `applyFrenchTypographyDeep` (L394)
- **`knowledge.js`** (2133 Z.): `registerKnowledgeBundle` (L9), `loadSingleKnowledgeLangScript` (L36), `pickLocalizedKnowledgeData` (L108), `renderRelatedArticleLink` (L124), `renderMusicalFormDemo` (L131), `renderMusicalFormArticle` (L144), `renderMusicHistoryArticle` (L193)
- **`version.js`** (17 Z.): `LAUSCHER_VERSION` (L13)
- **`legal.js`** (936 Z.): `LAUSCHER_LEGAL_DRAFT` (L27), `LAUSCHER_IMPRINT_URL` (L28), `LAUSCHER_PRIVACY_URL` (L29), `LAUSCHER_TERMS_URL` (L30), `LAUSCHER_LICENSES_URL` (L31), `LAUSCHER_LEGAL_URLS` (L32), `getLegalDocument` (L923)
- **`js/music-utils.js`** (221 Z.): `normalizePitchClass` (L20), `midiToFreq` (L26), `freqToMidi` (L31), `midiToNote` (L38), `noteToMidi` (L49), `pickRootLetter` (L165), `pickRootLetterForTones` (L174)
- **`js/themes-mascot.js`** (1742 Z.): `loadMascotMetalBundle` (L82), `loadMascotMetalHdBundle` (L132), `loadMascotHdBundle` (L161), `pickNextMascotVariantIndex` (L211), `startMascotAmbientRotation` (L361), `renderSplashMascotInto` (L401), `pickReadableInk` (L798)
- **`js/hearing-comparison-plan.js`** (107 Z.): `isHearingComparisonTopic` (L33), `getHearingComparisonTopicSpec` (L37), `isHearingComparisonVariant` (L41), `isHearingComparisonPlan` (L46), `createHearingComparisonPlan` (L58), `getHearingComparisonTask` (L74), `evaluateHearingComparison` (L98)
- **`js/hearing-comparison-storage.js`** (145 Z.): `isHearingComparisonDay` (L6), `sanitizeHearingComparisonRun` (L11), `isHearingComparisonPair` (L19), `sanitizeHearingComparisons` (L26), `getHearingComparisonStatus` (L42), `formatHearingComparisonDay` (L49), `beginHearingComparisonAttempt` (L62)
- **`js/catalogs.js`** (3593 Z.): `startsExerciseSilently` (L626), `getExerciseModeSpec` (L631), `registerExerciseMode` (L663), `getExerciseModeHandlers` (L690), `getExerciseModeHandler` (L697), `getExerciseModeLevelLabel` (L711), `getExerciseModeLevelSettingKey` (L733)
- **`js/achievements.js`** (1810 Z.): `pickAchievementLang` (L649), `playBonusThemeJingle` (L943), `openBonusThemeUnlockModal` (L954), `applyRevealedBonusTheme` (L982), `initBonusThemeUnlockModal` (L993), `evaluateAchievementUnlocks` (L1014), `syncRetroactiveAchievements` (L1146)
- **`js/practice-stats.js`** (312 Z.): `getPracticeStatsChoice` (L35), `savePracticeStatsChange` (L187), `renderPracticeStatsSettings` (L225), `renderWelcomeStatsStep` (L235), `renderPracticeStatsNotice` (L254), `openPracticeStatsSettings` (L275), `initPracticeStats` (L284)
- **`js/tuner-dsp.js`** (959 Z.): `tunerNoteToMidi` (L293), `tunerMidiToFreq` (L300), `tunerFreqToMidiFloat` (L304), `tunerRmsToDb` (L308), `getTunerDspProfile` (L312), `getTunerTranspositionSemis` (L317), `getTunerRailsbackOffset` (L325)
- **`js/state.js`** (1927 Z.): `syncColorVisionSettingsRow` (L959), `applyThemeAndAppearance` (L971), `syncLanguageControls` (L1117), `syncAutoNextControls` (L1303), `syncAnswerSoundToggleUI` (L1342), `applyPracticeProgressToSettings` (L1412), `switchMixerTab` (L1495)
- **`js/notation.js`** (2978 Z.): `pickRandomNotationNoteItem` (L400), `buildNotationNoteGlyph` (L541), `buildNotationGrandStaffSVG` (L626), `buildNotationNoteLabelSVG` (L728), `buildNotationStaffSVG` (L738), `buildNotationMiniStaffSVG` (L882), `buildNotationKnowledgeStaffSVG` (L924)
- **`js/notation-theory.js`** (187 Z.): `notationTheoryTitle` (L4), `notationTheoryHint` (L11), `notationTheoryPrompt` (L20), `notationTheoryLevelLabel` (L27), `notationKeyTonic` (L44), `notationKeyLabel` (L52), `buildNotationTheorySVG` (L171)
- **`js/modulation.js`** (98 Z.): `modulationRelationName` (L9), `modulationLevelLabel` (L15), `modulationDestination` (L23), `modulationChoice` (L29), `modulationChords` (L36), `generateModulation` (L51), `playModulationExample` (L70)
- **`js/phrase-listening.js`** (246 Z.): `isPhraseListeningMode` (L5), `renderPhraseLevels` (L102), `generatePhraseListening` (L122), `syncPhraseHeader` (L182), `buildPhrasePanel` (L188), `playPhraseExample` (L200), `playPhraseSequence` (L220)
- **`js/interval-help.js`** (1253 Z.): `syncIntervalHelpSettingsUI` (L69), `syncIntervalHelpChipUI` (L258), `buildIntervalAnchorMarkerSvgMarkup` (L293), `buildIntervalArcSvgMarkup` (L306), `buildIntervalMiniKeyboardSVG` (L346), `buildIntervalMiniFretboardSVG` (L522), `renderStageIntervalVisual` (L658)
- **`js/tempo-display.js`** (124 Z.): `isTempoBpmDisplayEnabled` (L14), `getTempoStepWord` (L22), `syncTempoPopoverUI` (L59), `syncExerciseTempoUI` (L68), `syncWarmupTempoUI` (L79), `syncTempoDisplaySettingsUI` (L95), `initTempoDisplayControls` (L118)
- **`js/notation-terms.js`** (1352 Z.): `pickNotationTermLang` (L162), `buildNotationMiniStaffLinesSVG` (L222), `buildSegnoGlyphInner` (L231), `buildCodaGlyphInner` (L245), `buildNotationSymbolSVG` (L255), `buildNotationFlowDiagramSVG` (L607), `playNotationTermDemo` (L755)
- **`js/navigation.js`** (2695 Z.): `stopWaveAnimation` (L7), `renderAboutModalContent` (L71), `openAboutHelp` (L109), `closeAboutHelp` (L121), `closeAboutSubPane` (L129), `openAboutLegal` (L186), `closeAboutLegal` (L250)
- **`js/home-staff.js`** (127 Z.): `HOME_STAFF_ENABLED` (L4), `homeStaffProgress` (L26), `refreshHomeStaff` (L32), `updateHomeStaffProgress` (L36), `nextHomeStaffMotif` (L58), `homeStaffHeight` (L63), `renderHomeStaff` (L70)
- **`js/a11y-focus.js`** (277 Z.): `syncPageIdentity` (L58), `openPopupList` (L165), `closePopupList` (L172), `handlePopupListKeys` (L178), `closePopupListAfterTab` (L212), `initKeyShortcutsSetting` (L258), `initA11yFocus` (L271)
- **`js/knowledge-ui.js`** (3893 Z.): `buildKnowledgeSearchSnippet` (L214), `initKnowledgeSearch` (L491), `renderKnowledgeHub` (L516), `renderKnowledgeRefIntervals` (L651), `renderKnowledgeRefChords` (L735), `renderKnowledgeRefCadences` (L792), `renderKnowledgeRefPhysics` (L856)
- **`js/rhythm-wheel.js`** (854 Z.): `getRhythmWheelCurrentLang` (L209), `getRhythmWheelDefaultLabelMode` (L214), `buildRhythmWheelNotationSvg` (L247), `renderRhythmWheelSvg` (L386), `renderRhythmWheelInfoStrip` (L503), `startRhythmWheel` (L676), `stopRhythmWheel` (L711)
- **`js/categories-notation.js`** (946 Z.): `openTablaturePage` (L31), `renderTabInstrumentSwitchHtml` (L82), `renderTablaturePageHtml` (L100), `buildNotationSectionsCatalog` (L193), `renderNotationDictationLinksHtml` (L362), `renderNotationTypeMenu` (L370), `buildNotationTypeMenuItems` (L384)
- **`js/categories.js`** (5029 Z.): `renderNodeRefreshHint` (L582), `closeCategoryProgressResetPopover` (L989), `renderCategoryProgressResetDropdown` (L1009), `closeCategoryProgressResetDropdown` (L1034), `renderCategoryProgressResetPopover` (L1065), `syncCategoryProgressResetButton` (L1104), `openCategoryProgressResetPopover` (L1131)
- **`js/generators.js`** (4047 Z.): `pickDueSessionReviewEntry` (L131), `pickSessionReviewKey` (L147), `pickTargetKeyWithSessionReview` (L176), `noteReviewConfusion` (L254), `pickWeightedReviewItem` (L291), `noteSessionReviewAnswer` (L315), `noteNotationReviewAnswer` (L351)
- **`js/notation-intervals.js`** (197 Z.): `isNotationIntervalMode` (L4), `getNotationIntervalVariant` (L8), `getNotationIntervalTitle` (L13), `getNotationIntervalPrompt` (L17), `getNotationIntervalHint` (L21), `getNotationIntervalLevelLabel` (L25), `playNotationInterval` (L182)
- **`js/entry-editor.js`** (83 Z.): `stepEntrySelection` (L11), `createEntryKeyHandler` (L24), `isEntryUndoKey` (L48), `formatEntryStatusLabel` (L53), `getEntryStatusClass` (L60), `formatEntrySelectionLabel` (L65), `buildEntryStatusMarkSVG` (L76)
- **`js/notation-entry.js`** (432 Z.): `notationBuildTitle` (L4), `evaluateNotationEntry` (L61), `renderNotationBuildStage` (L148), `syncNotationEntryControls` (L207), `syncNotationEntrySlots` (L253), `renderNotationEntryControls` (L268), `playNotationEntrySolution` (L412)
- **`js/notation-chord-entry.js`** (106 Z.): `chordEntryTitle` (L4), `chordEntryHint` (L8), `chordEntryLevelLabel` (L13), `chordEntryPool` (L23), `chordEntryTones` (L32), `populateChordEntry` (L40), `evaluateChordEntry` (L85)
- **`js/exercises.js`** (3389 Z.): `applyPianoKeyboardGeometry` (L16), `renderNotationKeyboard` (L53), `renderSolfegeKeyboard` (L134), `buildMelodySlotRhythmHTML` (L276), `syncMelodyHeaderAndPromptUI` (L296), `pickMelodyClef` (L393), `buildMelodyRestGlyphSVG` (L451)
- **`js/glass-controls.js`** (203 Z.): `makeCapsuleLensMap` (L11), `initCapsuleLens` (L40), `initGlassRanges` (L78), `initGlassRangeDragging` (L98), `syncHeadFade` (L124), `initHeadFade` (L129), `initGlassSegments` (L190)
- **`js/exercise-stage.js`** (1333 Z.): `syncExerciseLandscapeDock` (L42), `fitExerciseLayout` (L180), `initExerciseFitObserver` (L349), `announceForScreenReader` (L414), `announceFeedbackLines` (L491), `announceStageFeedback` (L506), `initAnswerFeedbackAnnouncer` (L526)
- **`js/exercise-notation.js`** (1334 Z.): `renderInlineNotationKeyPopover` (L30), `applyInlineNotationKeyMode` (L101), `syncNotationPaceUI` (L185), `syncNotationPaceVisibility` (L207), `syncNotationHeaderUI` (L228), `renderNotationStaffPanel` (L363), `handleNotationTileChoice` (L517)
- **`js/playback.js`** (3990 Z.): `handleAnswer` (L7), `handleDefaultAnswer` (L20), `playMelodicIntervalPair` (L289), `playWrongAnswerCompareSide` (L317), `handleRhythmDictationChoice` (L480), `loadTapLatencyExtraMs` (L728), `saveTapLatencyExtraMs` (L742)
- **`js/musical-moments.js`** (353 Z.): `getHighestMidiOfPc` (L85), `buildIntervalEchoVoicing` (L90), `buildEchoRun` (L116), `buildIntervalSuccessEcho` (L188), `pickSuccessEchoScene` (L245), `playSuccessEcho` (L291), `initSuccessEcho` (L349)
- **`js/musical-moments-harmony.js`** (177 Z.): `toEchoChord` (L43), `continueEchoChords` (L48), `buildProgressionEcho` (L56), `addProgressionArrival` (L75), `buildCadenceSuccessEcho` (L91), `buildModulationSuccessEcho` (L116), `buildModeSuccessEcho` (L144)
- **`js/musical-moments-melody.js`** (403 Z.): `getMelodyEchoBeatSec` (L69), `buildMelodyEcho` (L246), `pickMelodyEchoFigure` (L341), `buildMelodyPhraseSuccessEcho` (L353), `buildListeningPhraseSuccessEcho` (L380), `buildShadedPhraseEcho` (L386), `buildAuralFeaturesSuccessEcho` (L396)
- **`js/musical-moments-rhythm.js`** (317 Z.): `buildRhythmEcho` (L83), `pickRhythmEchoWay` (L121), `buildMeterEcho` (L136), `buildRiffEcho` (L162), `buildGrooveEcho` (L198), `buildRhythmMeterSuccessEcho` (L266), `buildRhythmGrooveSuccessEcho` (L271)
- **`js/stage-moments.js`** (306 Z.): `noteLevelChange` (L32), `formatLevelChangeLine` (L48), `getLevelChangeLines` (L56), `showLevelChangesToast` (L64), `canShowStageMoment` (L72), `startStageMoment` (L77), `initStageMoments` (L302)
- **`js/musical-moments-mastery.js`** (333 Z.): `toMinorLevelNote` (L242), `getBaseCadenceDegree` (L247), `isMinorIntervalPool` (L252), `getLevelMusicScene` (L258), `buildLevelMusic` (L292), `pickLevelMusicCharacter` (L314), `prepareLevelMusic` (L324)
- **`js/tutorial-recipes.js`** (3265 Z.): `buildTaperedQuadArcPath` (L12), `buildTutorialStairSvg` (L63), `buildTutorialJourneySvg` (L173), `buildTutorialPulseSvg` (L223), `buildCuratedIntervalDemoExercise` (L270), `buildCuratedCadenceDemoExercise` (L387), `buildCuratedRhythmTapDemoExercise` (L425)
- **`js/notation-melody-entry.js`** (264 Z.): `melodyEntryTitle` (L4), `melodyEntryPrompt` (L8), `melodyEntryHint` (L12), `melodyEntryKeyHint` (L17), `evaluateMelodyEntry` (L115), `renderMelodyEntryStage` (L179), `playMelodyEntry` (L195)
- **`js/notation-rhythm-entry.js`** (1885 Z.): `evaluateRhythmEntry` (L374), `pickRhythmEntryLevelBars` (L450), `generateRhythmEntryExercise` (L537), `playRhythmEntry` (L1055), `playRhythmEntrySingleBar` (L1125), `playRhythmEntryMetronome` (L1137), `buildRhythmRestSvg` (L1176)
- **`js/notation-melody-dictation.js`** (2674 Z.): `buildMelodyDictationIntroCadence` (L261), `evaluateMelodyDictation` (L498), `generateWideMelodyDictationDegrees` (L660), `buildMelodyDictationTargetBars` (L706), `pickMelodyDictationExerciseData` (L783), `generateMelodyDictationExercise` (L944), `playMelodyDictation` (L1653)
- **`js/voice-dictation.js`** (502 Z.): `setDictationTonicPlaying` (L16), `showDictationTonicStage` (L21), `getVoiceDictationMeter` (L30), `interpretMelodyBarForPlayback` (L37), `createVoiceDictationScore` (L124), `evaluateVoiceDictation` (L277), `playVoiceDictation` (L403)
- **`js/jazz-harmony.js`** (55 Z.): `JAZZ_VOICING_LEVELS` (L4), `buildJazzVoicing` (L12), `buildJazzVoicingChoices` (L30), `validateJazzVoicings` (L37), `jazzVoicingScore` (L47)
- **`js/jazz-voicings.js`** (271 Z.): `renderJazzVoicingLevels` (L24), `buildJazzExercise` (L49), `generateJazzExercise` (L61), `renderJazzTones` (L77), `renderJazzExercise` (L96), `playJazzVoicing` (L141), `evaluateJazzAnswer` (L165)
- **`js/jazz-progressions.js`** (429 Z.): `buildJazzProgression` (L62), `generateJazzProgression` (L81), `playJazzExample` (L98), `playJazzProgression` (L116), `renderJazzProgressionLevels` (L225), `syncJazzProgression` (L244), `renderJazzProgression` (L261)
- **`js/voice-listening.js`** (1524 Z.): `buildVoiceListeningExerciseFromSpec` (L867), `generateVoiceListeningExercise` (L931), `buildVoiceListeningChoiceSVG` (L946), `handleVoiceListeningPlaybackStatus` (L1019), `playVoiceListeningPassage` (L1079), `playVoiceListeningCompare` (L1101), `playVoiceListeningTonic` (L1121)
- **`js/jazz-phrases.js`** (2610 Z.): `buildJazzPhraseAccompanimentChord` (L514), `buildJazzPhraseExerciseFromSpec` (L786), `generateJazzPhraseExercise` (L912), `playJazzPhrase` (L977), `playJazzPhraseStartNote` (L1022), `playJazzPhraseArticleExample` (L1035), `evaluateJazzPhraseDraft` (L1474)
- **`js/notation-two-voice.js`** (2391 Z.): `buildTwoVoiceEmptyFixedGrid` (L703), `generateTwoVoiceDictationExercise` (L795), `syncTwoVoiceUI` (L838), `switchTwoVoiceActiveVoice` (L845), `handleTwoVoicePlaybackStatus` (L1447), `playTwoVoicePassage` (L1470), `playTwoVoiceActiveVoiceHelp` (L1502)
- **`js/cadence-dictation.js`** (2116 Z.): `evaluateCadenceDictationSymbol` (L325), `evaluateCadenceDictationVoicePositions` (L373), `evaluateCadenceDictation` (L435), `pickCadenceDictationTemplate` (L571), `generateCadenceDictationExercise` (L642), `syncCadenceDictationEditorCursor` (L653), `handleCadenceDictationPlaybackStatus` (L1013)
- **`js/tab-read.js`** (540 Z.): `buildTabReadExercise` (L121), `generateTabReadExercise` (L134), `renderTabReadPanel` (L241), `renderTabReadStage` (L268), `renderTabReadExercise` (L277), `renderTabReadAnswer` (L289), `playTabReadNote` (L332)
- **`js/tab-phrases.js`** (366 Z.): `parseTabPhrase` (L20), `getTabPhrase` (L121), `getTabPhrasesForLevel` (L126), `getTabBeatMidi` (L137), `getTabSoundKey` (L143), `applyTabErrors` (L247), `pickTabOptionSet` (L298)
- **`js/tab-ear.js`** (596 Z.): `pickTabEarMistake` (L49), `buildTabEarExercise` (L56), `generateTabEarExercise` (L87), `buildTabEarPicture` (L176), `renderTabEarCards` (L187), `renderTabEarNoteButtons` (L208), `renderTabEarAnswer` (L219)
- **`js/tab-symbols.js`** (861 Z.): `pickTabSymbolChoices` (L280), `buildTabSymbolsExercise` (L293), `buildTabSymbolsEarExercise` (L307), `generateTabSymbolsExercise` (L328), `buildTabSymbolPicture` (L401), `buildTabSymbolCode` (L410), `renderTabSymbolsPanel` (L416)
- **`js/tab-chords.js`** (635 Z.): `buildTabChordMovableGrip` (L84), `pickTabChordBrokenChoices` (L134), `pickTabChordBarreChoices` (L147), `pickTabChordChoices` (L159), `pickRandomTabChordItem` (L170), `buildTabChordsExercise` (L174), `generateTabChordsExercise` (L190)
- **`js/tab-input.js`** (220 Z.): `getTabInputFrets` (L27), `getTabInputStringConfig` (L31), `getTabInputKey` (L35), `buildTabInputDot` (L64), `buildTabInputHTML` (L89), `syncTabInput` (L114), `handleTabInputKey` (L141)
- **`js/tab-place.js`** (745 Z.): `buildTabPlaceExercise` (L111), `generateTabPlaceExercise` (L131), `renderTabPlaceAnswer` (L294), `syncTabPlaceFoot` (L319), `renderTabPlaceStage` (L348), `renderTabPlaceExercise` (L362), `playTabPlaceBeats` (L385)
- **`js/tab-dictation.js`** (696 Z.): `buildTabDictationExercise` (L58), `generateTabDictationExercise` (L80), `buildTabDictationSheet` (L227), `syncTabDictationSheet` (L274), `renderTabDictationAnswer` (L306), `syncTabDictationFoot` (L331), `renderTabDictationStage` (L368)
- **`js/tutorial.js`** (3310 Z.): `pickNextGraduatedScaffoldText` (L42), `syncTutorialSettingsControls` (L103), `syncSingAlongForTutorial` (L671), `renderTutorialCardActions` (L717), `syncExerciseDemoButtonUI` (L807), `stopExerciseTutorial` (L815), `openExerciseTutorialIntro` (L918)
- **`js/profile.js`** (4240 Z.): `renderVolumePercent` (L8), `syncMixerSliders` (L16), `applyModeAndLevelFromConfig` (L178), `openQuickMixSettingsFromHome` (L292), `renderHomeQuickMixBar` (L299), `syncHomeQuickMixToggle` (L421), `syncHomeFocusHighlights` (L448)
- **`app.js`** (2050 Z.): `canApplyPwaUpdateNow` (L32), `tryActivatePendingPwaUpdate` (L74), `showPendingPwaUpdatedNotice` (L96), `initPwaServiceWorker` (L151), `initKeyboardFocusVisibility` (L247), `disarmAudioUnlockListeners` (L283), `handleAudioSessionInterrupted` (L315)
- **`js/warmup.js`** (2008 Z.): `syncWarmupBreathLegendActive` (L782), `renderWarmupBreathLegend` (L790), `stopWarmupBreathPhaseTimer` (L870), `startWarmupBreathPhaseTimer` (L877), `stopWarmupSirenAnimation` (L897), `renderWarmupSirenStage` (L920), `startWarmupSirenAnimation` (L977)
- **`js/metronome.js`** (1061 Z.): `syncMetronomeTransportUI` (L103), `startMetronome` (L312), `stopMetronome` (L343), `openMetronomeBpmEditor` (L368), `closeMetronomeBpmEditor` (L379), `renderMetronomeBpmUI` (L450), `handleMetronomeTap` (L508)
- **`js/tuner.js`** (2569 Z.): `applyTunerBandpass` (L162), `buildTunerGauge` (L775), `renderTunerBadges` (L1107), `renderTunerReadout` (L1142), `renderTunerStrings` (L1203), `renderTunerContextRow` (L1233), `syncTunerDisplayModeUI` (L1274)
- **`js/pitch-capture.js`** (368 Z.): `isPitchCaptureRunning` (L54), `isPitchCaptureBluetooth` (L58), `setPitchCaptureListener` (L63), `setPitchCaptureStoppedListener` (L68), `startPitchCapture` (L96), `startPitchCaptureInternal` (L106), `stopPitchCapture` (L242)
- **`js/sing-match.js`** (2043 Z.): `evaluateSungPitch` (L245), `evaluateSungSequence` (L392), `closeSingMatchMicUnattended` (L491), `stopSingMatchCapture` (L498), `startSingMatchRound` (L562), `playSingMatchPrompt` (L716), `applySingSequenceResult` (L938)
- **`js/sing-melody.js`** (554 Z.): `getSingMelodyLevelConfig` (L66), `getSingMelodyLevelLabel` (L71), `getSingMelodyLevelDesc` (L83), `buildSingMelodyDegreeIndices` (L99), `generateSingMelodyExercise` (L179), `buildTutorialSingMelodySvg` (L343), `buildCuratedSingMelodyDemoExercise` (L373)
- **`js/aural.js`** (884 Z.): `renderAuralLevels` (L36), `buildAuralExercise` (L144), `generateAural` (L219), `playAuralEvents` (L507), `playAural` (L519), `playAuralSelfComparison` (L657), `syncAural` (L667)
- **`js/sing-voice.js`** (110 Z.): `singVoiceHint` (L4), `singVoiceLevelLabel` (L9), `singVoiceTemplates` (L17), `buildSingVoice` (L26), `generateSingVoice` (L52), `singVoiceDemo` (L61), `previewSingVoice` (L65)
- **`js/sing-sight.js`** (155 Z.): `getSingSightLevelLabel` (L13), `singSightHint` (L23), `singSightInstruction` (L27), `buildSingSightPhrase` (L31), `generateSingSightExercise` (L61), `renderSingSight` (L87), `playSingSightExample` (L111)
- **`js/soundstage.js`** (1490 Z.): `buildSoundstageInstrumentIconSVG` (L85), `applyStudioDynamicAccents` (L114), `buildSoundstageArrangement` (L127), `pickDistinctPanValues` (L476), `generateProdSoundstageExercise` (L492), `buildSoundstageVisualSVG` (L666), `renderSoundstageVisual` (L774)
- **`js/studio-shared.js`** (372 Z.): `isStudioBandMode` (L17), `isBandProductionMode` (L21), `buildStudioCastRowHtml` (L112), `buildStudioCompareBarHtml` (L131), `syncStudioRefButtonUI` (L150), `playStudioBandExercise` (L165), `handleStudioBandWrong` (L343)
- **`js/studio-eq.js`** (876 Z.): `generateProdEqMixExercise` (L99), `buildProdEqMixOptions` (L194), `playProdEqMixExercise` (L224), `syncProdEqMixRefBtn` (L241), `buildStudioEqCurvePath` (L279), `buildProdEqMixVisualSVG` (L297), `renderProdEqMixVisual` (L362)
- **`js/studio-balance.js`** (958 Z.): `generateProdBalanceExercise` (L86), `buildProdBalanceMixOptions` (L210), `playProdBalanceExercise` (L235), `syncProdBalanceRefBtn` (L252), `buildProdBalanceVisualSVG` (L282), `renderProdBalanceVisual` (L373), `renderProdBalanceAnswerUI` (L484)
- **`js/studio-reverb.js`** (1012 Z.): `generateProdReverbExercise` (L109), `buildProdReverbTrackConfig` (L225), `buildProdReverbMixOptions` (L237), `playProdReverbExercise` (L265), `syncProdReverbRefBtn` (L282), `buildProdReverbDecaySVG` (L313), `buildProdReverbVisualSVG` (L384)
- **`js/studio-comp.js`** (820 Z.): `stopStudioCompGrMeterLoop` (L122), `generateProdCompExercise` (L182), `buildProdCompMixOptions` (L248), `startStudioCompGrMeterLoop` (L274), `playProdCompExercise` (L303), `syncProdCompRefBtn` (L324), `switchProdCompAbSlot` (L341)
- **`js/midi.js`** (2130 Z.): `evaluateMidiNotationMatch` (L194), `evaluateMidiChordMatch` (L251), `loadMidiPrefs` (L340), `saveMidiPrefs` (L359), `applyMidiLocalControl` (L491), `syncMidiLocalControlState` (L516), `playMidiAppTone` (L531)
- **`js/midi-play.js`** (1812 Z.): `evaluateMidiIntervalAttempt` (L39), `evaluateMidiChordAttempt` (L66), `evaluateMidiScaleStep` (L81), `evaluateMidiScaleExamRun` (L146), `syncMidiDirChip` (L307), `playMidiPlayPrompt` (L320), `playMidiPlaySolution` (L340)
- **`js/haptics.js`** (66 Z.): `HAPTICS_STORAGE_KEY` (L4), `cancelExerciseHaptics` (L8), `playLightImpact` (L13), `setExerciseHaptics` (L21), `initExerciseHaptics` (L31), `canPlayExerciseHaptics` (L45), `playExerciseHaptics` (L54)
- **`js/freeplay.js`** (1436 Z.): `renderFreeplayMiniStaff` (L560), `playFreeplayNotes` (L708), `playFreeplayArpeggio` (L735), `syncFreeplayKeyboardRangeUI` (L885), `renderFreeplayKeyboard` (L938), `handleFreeplayKeyDown` (L1093), `handleFreeplayKeyUp` (L1130)
- **`js/tablature.js`** (541 Z.): `buildTabSVG` (L95), `buildTabRhythm` (L214), `buildTabSign` (L241), `buildTabGripSVG` (L299), `buildTabBendCurve` (L358), `buildTabPitch` (L369), `playTab` (L488)
- **`js/fretboard.js`** (1929 Z.): `generateGuitarChordVoicings` (L497), `playFretboardSingleNote` (L819), `playFretboardFrets` (L828), `playFretboardScaleRun` (L899), `playFretboardScaleCompanionChord` (L922), `loadFretboardChordVoicings` (L938), `renderFretboardTuningDropdowns` (L967)
- **`js/nashville.js`** (589 Z.): `buildNnsChordNoteNames` (L201), `stopNashvillePlayback` (L219), `playNnsSingleToken` (L233), `renderNashvilleDiagramSVG` (L268), `buildNnsChevronSvg` (L369), `renderNashvilleView` (L373), `openNashvilleView` (L586)
- **`js/capo.js`** (275 Z.): `getCapoState` (L13), `bindCapoOutsideClickCloser` (L33), `closeCapoDropdowns` (L43), `renderCapoView` (L57), `bindCapoViewEvents` (L199), `openCapoView` (L271)
- **`js/drone.js`** (410 Z.): `applyDroneChange` (L145), `stopDroneSession` (L159), `playDroneTargetTone` (L190), `renderDroneRootGrid` (L204), `renderDroneOptionGrids` (L214), `renderDroneTargetGrid` (L236), `syncDroneView` (L253)
- **`js/intonation.js`** (550 Z.): `buildIntonationFrequencies` (L136), `pickIntonationRandomInt` (L151), `pickIntonationChoiceKey` (L158), `generateIntonationExercise` (L170), `playIntonationCueForExercise` (L259), `playIntonationExercise` (L275), `playIntonationReference` (L312)
- **`js/transpose.js`** (730 Z.): `getTransposeInstrumentById` (L240), `getTransposeInstrumentName` (L244), `playTransposeReferencePitch` (L347), `renderTransposeModePills` (L363), `renderTransposeView` (L372), `initTransposeEventListeners` (L638), `openTransposeView` (L724)
- **`js/piano-guide.js`** (909 Z.): `stopPianoGuideSession` (L74), `playPianoGuideNote` (L371), `playPianoGuideChord` (L385), `playPianoGuideScale` (L411), `renderPianoGuideKeyboard` (L440), `renderPianoGuideRootGrid` (L499), `renderPianoGuideQualityGrid` (L509)
- **`js/piano-comping.js`** (368 Z.): `getPianoCompingSteps` (L110), `getPianoCompingHits` (L115), `getPianoCompingNoteName` (L123), `buildPianoCompingKeyboardSVG` (L134), `buildPianoCompingRowsHTML` (L181), `buildPianoCompingBarHTML` (L193), `playPianoComping` (L270)
- **`js/onboarding.js`** (842 Z.): `startWelcomeGreeting` (L57), `syncWelcomeBeginnerUI` (L122), `applyWelcomeBeginnerPreset` (L174), `renderWelcomeProgress` (L192), `renderWelcomeLanguageList` (L208), `renderWelcomeProfileStep` (L234), `renderWelcomeFocusStep` (L283)
- **`js/exam.js`** (4174 Z.): `buildExamCustomFieldsHtml` (L351), `buildExamCustomIntervalControlsHtml` (L366), `buildExamCustomSolfegeControlsHtml` (L374), `renderExamCustomField` (L383), `renderExamCustomControls` (L403), `renderExamCustomIntervalControls` (L408), `renderExamCustomSolfegeControls` (L441)
- **`js/hearing-comparison.js`** (1276 Z.): `syncHearingComparisonMidnightTimer` (L31), `buildLearningPathHearingComparisonHtml` (L250), `renderSpaceHearingComparison` (L267), `openHearingComparisonFromEntry` (L352), `openHearingComparison` (L403), `openHearingComparisonResult` (L424), `stopHearingComparisonPlayback` (L468)
- **`js/practice-insights.js`** (1382 Z.): `notePracticeTimeActivity` (L58), `startFocusDrill` (L363), `pickFocusDrillKey` (L394), `noteFocusDrillSkipped` (L409), `buildFocusDrillCompletionFeedback` (L417), `noteFocusDrillSolved` (L473), `renderHomeTrickyHint` (L505)
- **`js/musical-encore.js`** (196 Z.): `getEncorePieces` (L25), `stopMusicalEncore` (L39), `buildEncoreEvents` (L48), `playMusicalEncore` (L89), `openMusicalEncore` (L142), `renderMusicalEncore` (L148), `initMusicalEncore` (L179)
- **`js/closing-music-score.js`** (233 Z.): `CLOSING_MUSIC_PHRASES` (L15)
- **`js/closing-music-performance.js`** (237 Z.): `CLOSING_MUSIC_FADE_SEC` (L14), `CLOSING_MUSIC_MAX_END` (L15), `CLOSING_MUSIC_MAX_ROLL` (L16), `CLOSING_MUSIC_SHAPES` (L18), `PERFORMANCE_TOOLS` (L51)
- **`js/closing-music.js`** (176 Z.): `noteClosingMusicPlayed` (L38), `resetClosingMusicHistory` (L42), `getClosingMusicMaterial` (L47), `pickClosingMusic` (L78), `startClosingMusic` (L107), `renderClosingMusic` (L141), `stopClosingMusic` (L163)
- **`js/listening-pause-score.js`** (177 Z.): `LISTENING_PAUSES` (L14)
- **`js/listening-pause-performance.js`** (342 Z.): `PAUSE_FADE_SEC` (L17), `PAUSE_LAST_REST_SEC` (L18), `PAUSE_BOW_SEC` (L19), `PAUSE_STRENGTH` (L20), `PAUSE_GESTURES` (L27), `PAUSE_ECHO_DB` (L40), `PAUSE_BOWING` (L49)
- **`js/listening-pause.js`** (450 Z.): `noteListeningPausePlayed` (L51), `pickListeningPause` (L69), `buildListeningSession` (L92), `startListeningSession` (L154), `openListeningPause` (L165), `playListeningPause` (L195), `closeListeningPause` (L302)
- **`js/welcome-music.js`** (184 Z.): `WELCOME_MUSIC_ENABLED` (L12), `WELCOME_MUSIC_STEMS` (L14), `prepareWelcomeMusic` (L161), `canPlayWelcomeMusic` (L165), `isWelcomeMusicSettled` (L170), `startWelcomeMusic` (L175), `fadeOutWelcomeMusic` (L182)
- **`js/daily-round.js`** (1154 Z.): `pickDailyRoundPolishTarget` (L199), `pickDailyRoundRefreshTarget` (L270), `pickDailyRoundWarmupTarget` (L306), `pickDailyRoundClosingTarget` (L339), `pickDailyRoundImpulseTarget` (L365), `buildDailyRoundPlan` (L392), `applyDailyRoundBlockSettings` (L536)
- **`js/practice-mix.js`** (1187 Z.): `applyFullExerciseConfigToState` (L45), `getExerciseModeLocalizedName` (L130), `saveExerciseToProfile` (L259), `applyPracticeMixStepSettings` (L370), `stopPracticeMixTicker` (L396), `startPracticeMixTicker` (L411), `startPracticeMix` (L508)
- **`js/learning-paths.js`** (1632 Z.): `stopActiveLearningPath` (L1048), `noteLearningPathNodeResult` (L1166), `buildLearningPathTile` (L1197), `renderWelcomePathChoices` (L1243), `buildLearningPathProgressBar` (L1275), `openLearningPathsOverview` (L1279), `openLearningPathDetail` (L1283)
- **`js/reminders.js`** (1093 Z.): `noteReminderPracticeToday` (L256), `buildReminderFirstMessages` (L317), `buildReminderNextDayMessages` (L331), `buildReminderExamMessage` (L346), `buildReminderRefreshMessage` (L355), `buildReminderComebackMessages` (L364), `buildReminderFarewellMessage` (L378)
- **`js/android-widgets.js`** (757 Z.): `buildWidgetPaletteFromTokens` (L204), `buildAndroidWidgetThemePalettes` (L253), `buildWidgetContinueSection` (L278), `buildWidgetLearningPathSection` (L319), `buildWidgetDailyRoundSection` (L358), `buildWidgetTrickySection` (L399), `buildWidgetOverviewSection` (L424)
- **`js/homework.js`** (1329 Z.): `generateQrMatrix` (L282), `renderQrCodeSvg` (L389), `buildHomeworkPayloadFromCurrentExercise` (L471), `buildHomeworkPayloadFromMix` (L511), `buildHomeworkPayloadFromSavedExercise` (L523), `buildHomeworkShareUrl` (L679), `applyHomeworkConfigAndLaunch` (L829)
- **`js/explorer.js`** (741 Z.): `applyExplorerCategoryNodeFilter` (L187), `syncExplorerHomeCardTexts` (L255), `syncExplorerModeUI` (L266), `saveExplorerPinHash` (L466), `syncExplorerPinDots` (L484), `openExplorerPinModal` (L504), `closeExplorerPinModalToReturn` (L556)
- **`js/settings-share.js`** (677 Z.): `pickCopy` (L259), `applySharedSettings` (L281), `renderSharedSettingsList` (L345), `renderSettingsReceiveModal` (L373), `openSettingsReceiveModal` (L395), `closeSettingsReceiveModal` (L409), `startSettingsShareDraft` (L443)
- **`js/knowledge-bridge.js`** (610 Z.): `buildWhySoundIntervalCard` (L163), `buildWhySoundChordCard` (L196), `buildWhySoundModeCard` (L230), `buildWhySoundCadenceCard` (L254), `buildWhySoundCadenceEndingCard` (L319), `buildWhySoundCard` (L359), `syncWhySoundButton` (L394)
- **`js/why-sound.js`** (722 Z.): `noteWhySoundPick` (L18), `renderWhySoundMeta` (L32), `renderWhySoundCount` (L37), `renderWhySoundText` (L47), `buildWhySoundInversionCard` (L86), `buildWhySoundMeterCard` (L124), `buildWhySoundGrooveCard` (L163)
