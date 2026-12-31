# Lauscher • Codebase-Map (automatisch erzeugt)

Kompakter Zeilen-Wegweiser für schnelle, token-sparende Orientierung. **Nicht von Hand bearbeiten** – neu erzeugen mit `python3 scripts/build-map.py` (läuft bei `scripts/finish.py` automatisch mit).

## `css/tokens-themes.css` (1556 Zeilen)

- `L1–401` SCHRIFT: Lauscher Sans (SIL Open Font License 1.1, siehe fonts/LauscherSans/OFL.txt)
- `L402–1556` ÜBERSCHRIFTEN-SCHRIFT: Lauscher Display (SIL OFL 1.1, fonts/LauscherDisplay/OFL.txt)

## `css/base-nav-views.css` (1894 Zeilen)

- `L2–40` SPRUNGLINK & FOKUS NACH DEM SEITENWECHSEL (js/a11y-focus.js)
- `L41–392` TOP APP BAR
- `L393–1367` BÜHNE & SCROLLBARE ANSICHTEN (HOME, KATEGORIE, WISSEN)
- `L1368–1822` GEMEINSAME FORMULARFELDER & AUSWAHLLISTEN
- `L1823–1894` GEMEINSAME FILTER-PILLEN & TAGS

## `css/exercise-stage.css` (2012 Zeilen)

- `L2–1202` AKTIVE ÜBUNGS-BÜHNE (#viewExercise)
- `L1203–1959` SOLFÈGE KLAVIATUR (H bis D)
- `L1960–2012` FESTE UNTERE REITER-LEISTE (4 Icons, kein Text)

## `css/modals-onboarding.css` (2417 Zeilen)

- `L2–98` MODALS & DIALOGE
- `L99–1081` LAUTSTÄRKE & MIXER (#mixerBackdrop) & GEMEINSAME MASTER-LAUTSTÄRKE
- `L1082–1245` STARTUP SPLASH ANIMATION (LAUSCHEBÄR LOGO)
- `L1246–2221` ERSTSTART-ONBOARDING (SPRACHAUSWAHL & BEGRÜSSUNG)
- `L2222–2417` THEME & DARK-MODE KONTRAST-ANPASSUNGEN

## `css/rhythm-home-exams.css` (6480 Zeilen)

- `L2–1361` RHYTHMUS-ÜBUNGEN: NOTATION & TAP-PAD
- `L1362–3009` STARTSEITE: gruppierte Aktions-Karte (Weiterüben · Tagesrunde · Gerade knifflig)
- `L3010–3813` EINSING-HELFER / VOCAL WARMUP (#viewWarmup)
- `L3814–4000` TAKTILES 3D-GEFÜHL, SOFORT-JUICE & STREAK-HINWEISE
- `L4001–4105` GEZEICHNETE EFFEKTE AM LAUSCHEBÄR & ERFOLG „RESONANZ“ (js/mascot-fx.js)
- `L4106–5720` PRÜFUNGSMODUS (#viewExamSetup, #examStatusBar, #viewExamResult, #spaceExamHistoryCard)
- `L5721–5888` MELODIE: RHYTHMISCHE PHRASEN & KOMBI-DIKTAT
- `L5889–6480` NOTATION (NOTENLESEN): GROẞES OBERES NOTENSYSTEM,

## `css/tools-exercise-layout.css` (6087 Zeilen)

- `L2–21` WERKZEUGE (#viewTools) & WERKZEUG-HINWEISE (#viewTuner)
- `L22–911` METRONOM-ANSICHT (#viewMetronome)
- `L912–1077` RTL-UNTERSTÜTZUNG & ARABISCH/URDU-TYPOGRAFIE ([dir="rtl"] / [data-lang="ur"] / [data-…
- `L1078–1687` ÜBER LAUSCHEBÄR MODAL (#aboutBackdrop)
- `L1688–2460` FESTE ÜBUNGSHÖHE (vor allem mobil)
- `L2461–2551` MELODIE IM NOTENSYSTEM
- `L2552–3626` CHROMATISCHER TUNER (#viewTuner)
- `L3627–4202` FREIES SPIEL / KLANG-LABOR (#viewFreeplay)
- `L4203–5329` WERKZEUG: GITARREN-GRIFFBRETT (#viewFretboard)
- `L5330–6087` WERKZEUG: NASHVILLE NUMBER SYSTEM (#viewNashville)

## `css/tutorials-notation-themes.css` (4299 Zeilen)

- `L2–1825` VORMACHEN-DEMO / INTERAKTIVES ÜBUNGS-TUTORIAL
- `L1826–2257` NOTATION: SYMBOLE, SPIELANWEISUNGEN & ABLAUF (Übung + Wissensmodul)
- `L2258–2646` WISSENSMODUL: VORTRAGSZEICHEN, BEGRIFFE & SYMBOLE
- `L2647–2953` Meilensteine (lokal, optional & unaufdringlich im Konto) + Bonus-Themes
- `L2954–3220` SIGNATURE-THEME (5 MEILENSTEINE): MITTERNACHTS-JAZZ
- `L3221–4299` BONUS-THEMES „KONZERTSAAL“, „ANALOG-STUDIO“ & „KLANGKOSMOS“ (Neufassung Dez. 2026)

## `css/input-landscape-tools.css` (6832 Zeilen)

- `L2–395` „… TREFFEN“: NACHSINGEN MIT RÜCKMELDUNG (js/sing-match.js)
- `L396–834` MIDI-EINGABE, EINSTELLUNGEN & MIDI-SPIELÜBUNGEN
- `L835–958` BARRIEREFREIHEIT: ZOOM & EINGABEFELDER
- `L959–2442` HAUSAUFGABEN-LINKS & OFFLINE-QR-CODE
- `L2443–3923` QUERFORMAT-UNTERSTÜTZUNG (KLAVIERPULT, TABLET, DESKTOP & SMARTPHONE)
- `L3924–4325` ENTDECKER-MODUS (KINDER & EINSTEIGER) & ELTERN-PIN
- `L4326–4479` PROFIL LADEN: BESTÄTIGUNG (#profileImportBackdrop)
- `L4480–5346` INTERVALL-ABSTANDSHILFE & MINI-VISUALISIERUNG
- `L5347–5977` STEREOBILD & PANORAMA (SOUNDSTAGE-TRAINER)
- `L5978–6285` WERKZEUG: TRANSPONIERENDE INSTRUMENTE (#viewTranspose)
- `L6286–6576` WERKZEUG: BORDUN & STIMMTON (#viewDrone)
- `L6577–6832` WERKZEUG: KLAVIATUR (#viewPianoGuide)

## `css/account-categories-hubs.css` (8148 Zeilen)

- `L2–2528` KONTO „CLEAN“ (#viewSpace, Dez. 2026)
- `L2529–3602` APP-EINSTELLUNGEN „CLEAN“ (#settingsBackdrop)
- `L3603–4676` ÜBUNGSAUSWAHL „CLEAN“ (#viewCategory, alle 10 Kategorien)
- `L4677–5159` LERNPFADE (#viewPaths, #viewPathDetail, js/learning-paths.js)
- `L5160–6878` WISSEN „CLEAN“ (#viewKnowledge, #viewKnowledgeDetail, #viewCategoryHelp)
- `L6879–8148` WERKZEUGE „CLEAN“ (#viewTools + alle 10 Werkzeug-Unteransichten)

## `css/tablature.css` (935 Zeilen)

- `L1–935` TABULATUR: Tab-Bild (js/tablature.js) & Streifen im Griffbrett

## `css/color-vision.css` (674 Zeilen)

- `L1–674` THEMES FÜR FARBSEHSCHWÄCHEN (data-theme="cvd-…", Auswahl unter App-Einstellungen → „T…

## `css/tutti-frutti.css` (167 Zeilen)


## `css/exercise-fit-touch.css` (4961 Zeilen)

- `L2–1204` ÜBUNGEN: TABLET-/WEB-STICKER, STUDIO-BAND-ÜBUNGEN & GLAS-KAPSEL
- `L1205–1330` BARRIEREFREIHEIT: TIPPFLÄCHEN ≥ 44 × 44 PX
- `L1331–3386` NOTENEINGABE, DIKTATE & STIMMEN HERAUSHÖREN (#viewExercise)
- `L3387–4350` DIKTATE IM FLACHEN QUERFORMAT
- `L4351–4551` GLAS-KNÖPFE, REGLER & SCHALTER
- `L4552–4599` KOPFZEILE: INHALT LÄUFT WEICH AUS
- `L4600–4658` UMSCHALTER: AUSWAHL ALS GLASPILLE
- `L4659–4722` SUCHFELDER: GLASPILLE MIT LUPE
- `L4723–4961` AUSWAHLMENÜS IN ÜBUNGEN & EINSINGEN: GLAS

## `css/forced-colors.css` (437 Zeilen)

- `L1–437` HOCHKONTRAST (Windows-Kontrastdesigns, @media forced-colors)

## `index.html` (5676 Zeilen) – Views, Modals & Haupt-Container

- **Views:** `#viewHome` (L688), `#viewCategory` (L1016), `#viewPaths` (L1023), `#viewPathDetail` (L1026), `#viewCategoryHelp` (L1033), `#viewExamSetup` (L1040), `#viewTools` (L1047), `#viewKnowledge` (L1196), `#viewKnowledgeDetail` (L1645), `#viewSpace` (L1652), `#viewExercise` (L1877), `#viewExamResult` (L2167), `#viewWarmup` (L2174), `#viewMetronome` (L2275), `#viewTuner` (L2410), `#viewFreeplay` (L2498), `#viewFretboard` (L2600), `#viewCircle` (L2778), `#viewCapo` (L2785), `#viewNashville` (L2792), `#viewDrone` (L2813), `#viewTranspose` (L2912), `#viewPianoGuide` (L2919)
- **Modals:** `#exerciseTutorialBackdrop` (L2145), `#mixerBackdrop` (L3145), `#settingsBackdrop` (L3296), `#breakReminderBackdrop` (L4240), `#pathDayEndBackdrop` (L4256), `#majorMinorBreakBackdrop` (L4275), `#pathMarksBackdrop` (L4292), `#innerHearingBackdrop` (L4303), `#listeningAidBackdrop` (L4332), `#themeUnlockBackdrop` (L4367), `#homeworkShareBackdrop` (L4386), `#lessonCardBackdrop` (L4440), `#homeworkStartBackdrop` (L4457), `#settingsReceiveBackdrop` (L4485), `#whySoundBackdrop` (L4509), `#hearingComparisonBackdrop` (L4529), `#dailyRoundBackdrop` (L4570), `#explorerPinBackdrop` (L4680), `#accountSheetBackdrop` (L4720), `#profileImportBackdrop` (L5003), `#appInstallBackdrop` (L5055), `#aboutBackdrop` (L5086)
  - **`#settingsBackdrop` Unter-Sektionen:** `Lautstärke & Klang` (L3317), `Entdecker-Modus` (L3352), `Übungen & Lernhilfen` (L3374), `Pausen` (L3481), `Geräte & Timing` (L3521), `Sprache & Schreibweise` (L3552), `Optik & Farbschema` (L3608), `App & Daten` (L3845), `sub:share-settings` (L3926), `sub:paste-link` (L3945), `sub:explorer-pin` (L3960), `sub:distance-help` (L3981), `sub:local-reminder` (L4004), `sub:tap-latency` (L4045), `sub:midi` (L4063), `sub:language` (L4126), `sub:color-vision` (L4154)
  - **`#accountSheetBackdrop` Unter-Sektionen:** `#mixCreatorForm` (L4785), `#mixBuilderCatalogPanel` (L4810)
  - **`#aboutBackdrop` Unter-Sektionen:** `#aboutLegalPane` (L5313), `#aboutHelpPane` (L5326), `#aboutWhatsNewPane` (L5432)
- **Kern-Anker:** `#startupSplash` (L173), `#welcomeOnboarding` (L190), `#exerciseModuleCard` (L1904), `#bottomNav` (L3075), `#a11yAnnouncer` (L5446)
- **Skript-Ladeliste:** ab `L185` (207 `<script>`-Tags)

## App-Skripte (Lade-Reihenfolge aus `index.html`)

- **`js/mascot-fx.js`** (486 Z.): `MASCOT_FX_ANCHORS` (L27), `getMascotFxPoseKey` (L461), `getMascotFxAnchor` (L465), `renderMascotFx` (L470), `renderSplashMascotFx` (L475), `playMascotFxResonance` (L480), `playMascotFxNod` (L484)
- **`js/icons.js`** (394 Z.): `LAUSCHER_ICON_PATHS` (L22), `getLauscherIconSVG` (L359), `hydrateLauscherIcons` (L369)
- **`js/session-registry.js`** (99 Z.): `_registeredAudioSessions` (L13), `registerAudioSession` (L16), `unregisterAudioSession` (L55), `getRegisteredAudioSessions` (L61), `stopRegisteredAudioSessions` (L74), `hasActiveRegisteredSession` (L87)
- **`js/phrasing.js`** (242 Z.): `phraseLevelCache` (L31), `phraseSampleLevel` (L32), `intervalPhrasing` (L58), `intervalNoteOptions` (L64), `phraseRoomCache` (L71), `phraseRoomResponse` (L72), `intervalRoomDb` (L97)
- **`js/audio-voices.js`** (1101 Z.): `triRand01` (L14), `safeStopAudioNode` (L22), `safeDisconnectAudioNode` (L30), `buildPitchCurve` (L139), `buildNativeReverbIR` (L250), `buildLoopedPinkNoiseBuffer` (L308), `buildWhiteNoiseBuffer` (L353)
- **`audio.js`** (2367 Z.): `AudioEngine` (L20), `audioEngine` (L2241), `getSamplePackPlaceholder` (L2258), `hasSamplePackBundlePlaceholder` (L2263), `ensureSamplePackBundleLoaded` (L2267), `preloadPianoSampleBundle` (L2308), `startSamplePackBundleLoading` (L2320)
- **`js/audio-demos.js`** (1266 Z.): –
- **`js/audio-studio.js`** (1334 Z.): `CLOSING_MUSIC_TRACKS` (L15), `evenOutSwell` (L25), `CLOSING_MUSIC_PERC_LEVELS` (L35)
- **`i18n.js`** (1140 Z.): `registerLanguageBundle` (L276), `registerColocatedStatic` (L313), `registerColocatedQuotes` (L329), `registerColocatedTables` (L347), `registerColocatedPhrases` (L368), `applyFrenchTypography` (L388), `applyKoreanTypography` (L423)
- **`knowledge.js`** (2141 Z.): `registerKnowledgeBundle` (L9), `loadSingleKnowledgeLangScript` (L36), `pickLocalizedKnowledgeData` (L108), `renderRelatedArticleLink` (L124), `renderMusicalFormDemo` (L131), `renderMusicalFormArticle` (L144), `renderMusicHistoryArticle` (L193)
- **`version.js`** (17 Z.): `LAUSCHER_VERSION` (L13)
- **`legal.js`** (981 Z.): `LAUSCHER_LEGAL_DRAFT` (L27), `LAUSCHER_IMPRINT_URL` (L28), `LAUSCHER_PRIVACY_URL` (L29), `LAUSCHER_TERMS_URL` (L30), `LAUSCHER_LICENSES_URL` (L31), `LAUSCHER_LEGAL_URLS` (L32), `getLegalDocument` (L968)
- **`js/whats-new.js`** (150 Z.): `LAUSCHER_WHATS_NEW_MAX_RELEASES` (L17), `LAUSCHER_WHATS_NEW_RELEASES` (L19), `formatWhatsNewDate` (L106), `getWhatsNewData` (L131)
- **`js/music-utils.js`** (279 Z.): `normalizePitchClass` (L20), `midiToFreq` (L26), `freqToMidi` (L31), `midiToNote` (L38), `noteToMidi` (L49), `pickRootLetter` (L167), `pickRootLetterForTones` (L176)
- **`js/themes-mascot.js`** (1861 Z.): `loadMascotBundle` (L98), `loadMascotMetalBundle` (L130), `loadMascotMetalHdBundle` (L181), `loadMascotHdBundle` (L210), `pickNextMascotVariantIndex` (L264), `startMascotAmbientRotation` (L427), `renderSplashMascotInto` (L468)
- **`js/hearing-comparison-plan.js`** (107 Z.): `isHearingComparisonTopic` (L33), `getHearingComparisonTopicSpec` (L37), `isHearingComparisonVariant` (L41), `isHearingComparisonPlan` (L46), `createHearingComparisonPlan` (L58), `getHearingComparisonTask` (L74), `evaluateHearingComparison` (L98)
- **`js/hearing-comparison-storage.js`** (145 Z.): `isHearingComparisonDay` (L6), `sanitizeHearingComparisonRun` (L11), `isHearingComparisonPair` (L19), `sanitizeHearingComparisons` (L26), `getHearingComparisonStatus` (L42), `formatHearingComparisonDay` (L49), `beginHearingComparisonAttempt` (L62)
- **`js/catalogs.js`** (3768 Z.): `startsExerciseSilently` (L643), `getExerciseModeSpec` (L648), `registerExerciseMode` (L689), `getExerciseModeHandlers` (L716), `getExerciseModeHandler` (L726), `getExerciseModeLevelLabel` (L740), `getExerciseModeLevelSettingKey` (L782)
- **`js/instrument-mix.js`** (243 Z.): `rotationNoteGain` (L72), `saveInstrumentMix` (L149), `syncInstrumentMixControls` (L155), `applyInstrumentMixFromProfile` (L168), `loadNextRotationStem` (L198), `pickRotationStem` (L211), `applyPlaybackMixer` (L241)
- **`js/achievements.js`** (1856 Z.): `pickAchievementLang` (L662), `playBonusThemeJingle` (L980), `openBonusThemeUnlockModal` (L991), `applyRevealedBonusTheme` (L1019), `initBonusThemeUnlockModal` (L1030), `evaluateAchievementUnlocks` (L1051), `syncRetroactiveAchievements` (L1183)
- **`js/practice-stats.js`** (312 Z.): `getPracticeStatsChoice` (L35), `savePracticeStatsChange` (L187), `renderPracticeStatsSettings` (L225), `renderWelcomeStatsStep` (L235), `renderPracticeStatsNotice` (L254), `openPracticeStatsSettings` (L275), `initPracticeStats` (L284)
- **`js/tuner-dsp.js`** (959 Z.): `tunerNoteToMidi` (L293), `tunerMidiToFreq` (L300), `tunerFreqToMidiFloat` (L304), `tunerRmsToDb` (L308), `getTunerDspProfile` (L312), `getTunerTranspositionSemis` (L317), `getTunerRailsbackOffset` (L325)
- **`js/state.js`** (1959 Z.): `syncColorVisionSettingsRow` (L962), `applyThemeAndAppearance` (L974), `syncLanguageControls` (L1120), `syncAutoNextControls` (L1307), `syncAnswerSoundToggleUI` (L1346), `applyPracticeProgressToSettings` (L1428), `switchMixerTab` (L1511)
- **`js/notation.js`** (3001 Z.): `pickRandomNotationNoteItem` (L400), `buildNotationNoteGlyph` (L541), `buildNotationGrandStaffSVG` (L626), `buildNotationNoteLabelSVG` (L728), `buildNotationStaffSVG` (L738), `buildNotationMiniStaffSVG` (L883), `buildNotationKnowledgeStaffSVG` (L925)
- **`js/notation-theory.js`** (199 Z.): `notationTheoryTitle` (L4), `notationTheoryHint` (L11), `notationTheoryPrompt` (L20), `notationTheoryLevelLabel` (L27), `notationKeyTonic` (L44), `notationKeyLabel` (L52), `buildNotationTheorySVG` (L172)
- **`js/modulation.js`** (105 Z.): `modulationRelationName` (L9), `modulationLevelLabel` (L15), `modulationDestination` (L23), `modulationChoice` (L29), `modulationChords` (L36), `generateModulation` (L51), `playModulationExample` (L70)
- **`js/phrase-listening.js`** (256 Z.): `isPhraseListeningMode` (L5), `renderPhraseLevels` (L102), `generatePhraseListening` (L122), `syncPhraseHeader` (L182), `buildPhrasePanel` (L188), `playPhraseExample` (L200), `playPhraseSequence` (L220)
- **`js/interval-help.js`** (1254 Z.): `syncIntervalHelpSettingsUI` (L69), `syncIntervalHelpChipUI` (L258), `buildIntervalAnchorMarkerSvgMarkup` (L293), `buildIntervalArcSvgMarkup` (L306), `buildIntervalMiniKeyboardSVG` (L346), `buildIntervalMiniFretboardSVG` (L522), `renderStageIntervalVisual` (L658)
- **`js/tempo-display.js`** (124 Z.): `isTempoBpmDisplayEnabled` (L14), `getTempoStepWord` (L22), `syncTempoPopoverUI` (L59), `syncExerciseTempoUI` (L68), `syncWarmupTempoUI` (L79), `syncTempoDisplaySettingsUI` (L95), `initTempoDisplayControls` (L118)
- **`js/notation-terms.js`** (1364 Z.): `pickNotationTermLang` (L162), `buildNotationMiniStaffLinesSVG` (L222), `buildSegnoGlyphInner` (L231), `buildCodaGlyphInner` (L245), `buildNotationSymbolSVG` (L255), `buildNotationFlowDiagramSVG` (L607), `playNotationTermDemo` (L760)
- **`js/navigation.js`** (3395 Z.): `stopWaveAnimation` (L7), `renderAboutModalContent` (L85), `openAboutHelp` (L129), `closeAboutHelp` (L142), `closeAboutWhatsNew` (L150), `closeAboutSubPane` (L158), `openTunerView` (L294)
- **`js/home-staff.js`** (153 Z.): `observeHomeStaffWidth` (L31), `homeStaffProgress` (L45), `refreshHomeStaff` (L51), `updateHomeStaffProgress` (L55), `nextHomeStaffMotif` (L77), `homeStaffHeight` (L82), `renderHomeStaff` (L89)
- **`js/a11y-focus.js`** (277 Z.): `syncPageIdentity` (L58), `openPopupList` (L165), `closePopupList` (L172), `handlePopupListKeys` (L178), `closePopupListAfterTab` (L212), `initKeyShortcutsSetting` (L258), `initA11yFocus` (L271)
- **`js/knowledge-ui.js`** (3956 Z.): `buildKnowledgeSearchSnippet` (L214), `initKnowledgeSearch` (L500), `renderKnowledgeHub` (L525), `renderKnowledgeRefIntervals` (L622), `renderKnowledgeRefChords` (L706), `renderKnowledgeRefCadences` (L767), `renderKnowledgeRefPhysics` (L831)
- **`js/rhythm-wheel.js`** (870 Z.): `getRhythmWheelCurrentLang` (L209), `getRhythmWheelDefaultLabelMode` (L214), `buildRhythmWheelNotationSvg` (L255), `renderRhythmWheelSvg` (L394), `renderRhythmWheelInfoStrip` (L511), `startRhythmWheel` (L684), `stopRhythmWheel` (L719)
- **`js/categories-progress.js`** (1330 Z.): `renderNodeRefreshHint` (L586), `closeCategoryProgressResetPopover` (L1002), `renderCategoryProgressResetDropdown` (L1022), `closeCategoryProgressResetDropdown` (L1047), `renderCategoryProgressResetPopover` (L1078), `syncCategoryProgressResetButton` (L1117), `openCategoryProgressResetPopover` (L1144)
- **`js/categories-notation.js`** (960 Z.): `openTablaturePage` (L31), `renderTabInstrumentSwitchHtml` (L82), `renderTablaturePageHtml` (L100), `buildNotationSectionsCatalog` (L193), `renderNotationDictationLinksHtml` (L371), `renderNotationTypeMenu` (L379), `buildNotationTypeMenuItems` (L393)
- **`js/categories-intervals.js`** (664 Z.): `buildIntervalCategoryCatalog` (L13), `renderDescendingIntervalNote` (L206), `renderIntervalSingSubpage` (L213), `renderIntervalMidiSubpage` (L278), `renderIntervalIntonationSubpage` (L343), `renderIntervalCustomSubpage` (L411), `renderIntervalStandardSubpage` (L587)
- **`js/categories.js`** (2677 Z.): `fitCategoryNodeCircleLabels` (L38), `syncCategoryDetailsUI` (L61), `initCategoryDetailsToggle` (L168), `renderCategoryTypeTile` (L236), `renderCategoryLevelTiles` (L251), `pickCategoryTonalitySectionId` (L301), `renderCategoryTonalitySegment` (L307)
- **`js/categories-quickmix.js`** (451 Z.): `buildAutoQuickMixSequences` (L22), `isAutoQuickMixAllowedInExplorer` (L170), `getCategoryForPracticeNodeKey` (L183), `buildAutoQuickMixRecencyIndex` (L191), `compareAutoQuickMixCandidates` (L221), `getAutoQuickMixSuggestions` (L242), `formatAutoQuickMixDisplay` (L358)
- **`js/generators.js`** (4245 Z.): `pickDueSessionReviewEntry` (L131), `pickSessionReviewKey` (L147), `pickTargetKeyWithSessionReview` (L176), `noteReviewConfusion` (L254), `pickWeightedReviewItem` (L292), `noteSessionReviewAnswer` (L316), `noteNotationReviewAnswer` (L356)
- **`js/notation-intervals.js`** (206 Z.): `isNotationIntervalMode` (L4), `getNotationIntervalVariant` (L8), `getNotationIntervalTitle` (L13), `getNotationIntervalPrompt` (L17), `getNotationIntervalHint` (L21), `getNotationIntervalLevelLabel` (L25), `playNotationInterval` (L182)
- **`js/entry-editor.js`** (83 Z.): `stepEntrySelection` (L11), `createEntryKeyHandler` (L24), `isEntryUndoKey` (L48), `formatEntryStatusLabel` (L53), `getEntryStatusClass` (L60), `formatEntrySelectionLabel` (L65), `buildEntryStatusMarkSVG` (L76)
- **`js/notation-entry.js`** (459 Z.): `notationBuildTitle` (L4), `evaluateNotationEntry` (L63), `renderNotationBuildStage` (L154), `syncNotationEntryControls` (L217), `syncNotationEntrySlots` (L263), `renderNotationEntryControls` (L278), `playNotationEntrySolution` (L434)
- **`js/notation-chord-entry.js`** (110 Z.): `chordEntryTitle` (L4), `chordEntryHint` (L8), `chordEntryLevelLabel` (L13), `chordEntryPool` (L23), `chordEntryTones` (L32), `populateChordEntry` (L40), `evaluateChordEntry` (L85)
- **`js/notation-scale-entry.js`** (404 Z.): `generateScaleEntryExercise` (L136), `evaluateScaleEntry` (L188), `buildScaleEntryStaffSVG` (L229), `renderScaleEntryStage` (L251), `playScaleEntry` (L289), `buildScaleEntryLensSvg` (L326), `playScaleEntryLens` (L336)
- **`js/first-steps.js`** (69 Z.): `FIRST_STEP_LEVELS` (L10), `TONE_ART` (L13), `isFirstStepExercise` (L18), `getToneArtSVG` (L25), `getFirstStepChordFeel` (L30), `FIRST_STEP_TEXTS` (L34), `getFirstStepText` (L65)
- **`js/exercises.js`** (3438 Z.): `applyPianoKeyboardGeometry` (L16), `renderNotationKeyboard` (L53), `renderSolfegeKeyboard` (L134), `buildMelodySlotRhythmHTML` (L276), `syncMelodyHeaderAndPromptUI` (L296), `pickMelodyClef` (L393), `buildMelodyRestGlyphSVG` (L451)
- **`js/glass-controls.js`** (203 Z.): `makeCapsuleLensMap` (L11), `initCapsuleLens` (L40), `initGlassRanges` (L78), `initGlassRangeDragging` (L98), `syncHeadFade` (L124), `initHeadFade` (L129), `initGlassSegments` (L190)
- **`js/exercise-stage.js`** (1358 Z.): `syncExerciseLandscapeDock` (L42), `fitExerciseLayout` (L180), `initExerciseFitObserver` (L349), `announceForScreenReader` (L414), `announceFeedbackLines` (L491), `announceStageFeedback` (L506), `initAnswerFeedbackAnnouncer` (L526)
- **`js/exercise-notation.js`** (1338 Z.): `renderInlineNotationKeyPopover` (L30), `applyInlineNotationKeyMode` (L101), `syncNotationPaceUI` (L185), `syncNotationPaceVisibility` (L207), `syncNotationHeaderUI` (L228), `renderNotationStaffPanel` (L364), `handleNotationTileChoice` (L519)
- **`js/playback.js`** (4285 Z.): `handleAnswer` (L7), `playBlockChordRevealArpeggio` (L80), `playArpeggioChordRevealBlock` (L117), `handleDefaultCorrectAnswer` (L210), `handleDefaultWrongAnswer` (L281), `handleDefaultAnswer` (L309), `playMelodicIntervalPair` (L350)
- **`js/musical-moments.js`** (360 Z.): `getHighestMidiOfPc` (L85), `buildIntervalEchoVoicing` (L90), `buildEchoRun` (L116), `buildIntervalSuccessEcho` (L188), `pickSuccessEchoScene` (L252), `playSuccessEcho` (L298), `initSuccessEcho` (L356)
- **`js/musical-moments-harmony.js`** (177 Z.): `toEchoChord` (L43), `continueEchoChords` (L48), `buildProgressionEcho` (L56), `addProgressionArrival` (L75), `buildCadenceSuccessEcho` (L91), `buildModulationSuccessEcho` (L116), `buildModeSuccessEcho` (L144)
- **`js/musical-moments-melody.js`** (403 Z.): `getMelodyEchoBeatSec` (L69), `buildMelodyEcho` (L246), `pickMelodyEchoFigure` (L341), `buildMelodyPhraseSuccessEcho` (L353), `buildListeningPhraseSuccessEcho` (L380), `buildShadedPhraseEcho` (L386), `buildAuralFeaturesSuccessEcho` (L396)
- **`js/musical-moments-rhythm.js`** (318 Z.): `buildRhythmEcho` (L83), `pickRhythmEchoWay` (L121), `buildMeterEcho` (L136), `buildRiffEcho` (L162), `buildGrooveEcho` (L198), `buildRhythmMeterSuccessEcho` (L267), `buildRhythmGrooveSuccessEcho` (L272)
- **`js/stage-moments.js`** (306 Z.): `noteLevelChange` (L32), `formatLevelChangeLine` (L48), `getLevelChangeLines` (L56), `showLevelChangesToast` (L64), `canShowStageMoment` (L72), `startStageMoment` (L77), `initStageMoments` (L302)
- **`js/musical-moments-mastery.js`** (333 Z.): `toMinorLevelNote` (L242), `getBaseCadenceDegree` (L247), `isMinorIntervalPool` (L252), `getLevelMusicScene` (L258), `buildLevelMusic` (L292), `pickLevelMusicCharacter` (L314), `prepareLevelMusic` (L324)
- **`js/inner-hearing.js`** (252 Z.): `openInnerHearing` (L46), `startInnerHearingTask` (L59), `stopInnerHearingPlayback` (L87), `playInnerHearingTone` (L95), `playInnerHearing` (L101), `renderInnerHearing` (L174), `initInnerHearing` (L224)
- **`js/interval-lesson.js`** (263 Z.): `pickIntervalLessonItem` (L55), `pickIntervalLessonTargets` (L60), `pickIntervalLessonRoot` (L65), `startIntervalLesson` (L71), `openIntervalLessonStep` (L76), `startIntervalLessonTask` (L85), `stopIntervalLessonPlayback` (L119)
- **`js/tutorial-recipes.js`** (3447 Z.): `buildTaperedQuadArcPath` (L12), `buildTutorialStairSvg` (L63), `buildTutorialJourneySvg` (L173), `buildTutorialPulseSvg` (L223), `buildCuratedIntervalDemoExercise` (L270), `buildCuratedCadenceDemoExercise` (L387), `buildCuratedRhythmTapDemoExercise` (L425)
- **`js/notation-melody-entry.js`** (269 Z.): `melodyEntryTitle` (L4), `melodyEntryPrompt` (L8), `melodyEntryHint` (L12), `melodyEntryKeyHint` (L17), `evaluateMelodyEntry` (L115), `renderMelodyEntryStage` (L179), `playMelodyEntry` (L195)
- **`js/notation-rhythm-entry.js`** (1889 Z.): `evaluateRhythmEntry` (L374), `pickRhythmEntryLevelBars` (L450), `generateRhythmEntryExercise` (L537), `playRhythmEntry` (L1055), `playRhythmEntrySingleBar` (L1125), `playRhythmEntryMetronome` (L1137), `buildRhythmRestSvg` (L1176)
- **`js/notation-melody-dictation.js`** (2688 Z.): `buildMelodyDictationIntroCadence` (L261), `evaluateMelodyDictation` (L509), `generateWideMelodyDictationDegrees` (L670), `buildMelodyDictationTargetBars` (L716), `pickMelodyDictationExerciseData` (L793), `generateMelodyDictationExercise` (L954), `playMelodyDictation` (L1663)
- **`js/voice-dictation.js`** (504 Z.): `setDictationTonicPlaying` (L16), `showDictationTonicStage` (L21), `getVoiceDictationMeter` (L30), `interpretMelodyBarForPlayback` (L37), `createVoiceDictationScore` (L124), `evaluateVoiceDictation` (L277), `playVoiceDictation` (L404)
- **`js/jazz-harmony.js`** (55 Z.): `JAZZ_VOICING_LEVELS` (L4), `buildJazzVoicing` (L12), `buildJazzVoicingChoices` (L30), `validateJazzVoicings` (L37), `jazzVoicingScore` (L47)
- **`js/jazz-voicings.js`** (277 Z.): `renderJazzVoicingLevels` (L24), `buildJazzExercise` (L49), `generateJazzExercise` (L61), `renderJazzTones` (L78), `renderJazzExercise` (L97), `playJazzVoicing` (L143), `evaluateJazzAnswer` (L169)
- **`js/jazz-progressions.js`** (430 Z.): `buildJazzProgression` (L63), `generateJazzProgression` (L82), `playJazzExample` (L99), `playJazzProgression` (L117), `renderJazzProgressionLevels` (L226), `syncJazzProgression` (L245), `renderJazzProgression` (L262)
- **`js/melody-chords.js`** (626 Z.): `buildMelodyChords` (L126), `generateMelodyChords` (L146), `playMelodyChords` (L270), `renderMelodyChordsLevels` (L418), `syncMelodyChords` (L447), `renderMelodyChords` (L456), `renderMelodyChordsControls` (L508)
- **`js/voice-listening.js`** (1532 Z.): `buildVoiceListeningExerciseFromSpec` (L867), `generateVoiceListeningExercise` (L931), `buildVoiceListeningChoiceSVG` (L946), `handleVoiceListeningPlaybackStatus` (L1019), `playVoiceListeningPassage` (L1079), `playVoiceListeningCompare` (L1101), `playVoiceListeningTonic` (L1121)
- **`js/jazz-phrases.js`** (2646 Z.): `buildJazzPhraseAccompanimentChord` (L514), `buildJazzPhraseExerciseFromSpec` (L786), `generateJazzPhraseExercise` (L913), `playJazzPhrase` (L978), `playJazzPhraseStartNote` (L1023), `playJazzPhraseArticleExample` (L1036), `evaluateJazzPhraseDraft` (L1493)
- **`js/notation-two-voice.js`** (2395 Z.): `buildTwoVoiceEmptyFixedGrid` (L703), `generateTwoVoiceDictationExercise` (L795), `syncTwoVoiceUI` (L838), `switchTwoVoiceActiveVoice` (L845), `handleTwoVoicePlaybackStatus` (L1447), `playTwoVoicePassage` (L1470), `playTwoVoiceActiveVoiceHelp` (L1502)
- **`js/cadence-dictation.js`** (2119 Z.): `evaluateCadenceDictationSymbol` (L325), `evaluateCadenceDictationVoicePositions` (L373), `evaluateCadenceDictation` (L435), `pickCadenceDictationTemplate` (L571), `generateCadenceDictationExercise` (L642), `syncCadenceDictationEditorCursor` (L653), `handleCadenceDictationPlaybackStatus` (L1013)
- **`js/tab-read.js`** (541 Z.): `buildTabReadExercise` (L121), `generateTabReadExercise` (L134), `renderTabReadPanel` (L241), `renderTabReadStage` (L268), `renderTabReadExercise` (L277), `renderTabReadAnswer` (L289), `playTabReadNote` (L332)
- **`js/tab-phrases.js`** (366 Z.): `parseTabPhrase` (L20), `getTabPhrase` (L121), `getTabPhrasesForLevel` (L126), `getTabBeatMidi` (L137), `getTabSoundKey` (L143), `applyTabErrors` (L247), `pickTabOptionSet` (L298)
- **`js/tab-ear.js`** (597 Z.): `pickTabEarMistake` (L49), `buildTabEarExercise` (L56), `generateTabEarExercise` (L87), `buildTabEarPicture` (L176), `renderTabEarCards` (L187), `renderTabEarNoteButtons` (L208), `renderTabEarAnswer` (L219)
- **`js/tab-symbols.js`** (862 Z.): `pickTabSymbolChoices` (L280), `buildTabSymbolsExercise` (L293), `buildTabSymbolsEarExercise` (L307), `generateTabSymbolsExercise` (L328), `buildTabSymbolPicture` (L401), `buildTabSymbolCode` (L410), `renderTabSymbolsPanel` (L416)
- **`js/tab-chords.js`** (636 Z.): `buildTabChordMovableGrip` (L84), `pickTabChordBrokenChoices` (L134), `pickTabChordBarreChoices` (L147), `pickTabChordChoices` (L159), `pickRandomTabChordItem` (L170), `buildTabChordsExercise` (L174), `generateTabChordsExercise` (L190)
- **`js/tab-input.js`** (220 Z.): `getTabInputFrets` (L27), `getTabInputStringConfig` (L31), `getTabInputKey` (L35), `buildTabInputDot` (L64), `buildTabInputHTML` (L89), `syncTabInput` (L114), `handleTabInputKey` (L141)
- **`js/tab-place.js`** (746 Z.): `buildTabPlaceExercise` (L111), `generateTabPlaceExercise` (L131), `renderTabPlaceAnswer` (L294), `syncTabPlaceFoot` (L319), `renderTabPlaceStage` (L348), `renderTabPlaceExercise` (L362), `playTabPlaceBeats` (L385)
- **`js/tab-dictation.js`** (697 Z.): `buildTabDictationExercise` (L58), `generateTabDictationExercise` (L80), `buildTabDictationSheet` (L227), `syncTabDictationSheet` (L274), `renderTabDictationAnswer` (L306), `syncTabDictationFoot` (L331), `renderTabDictationStage` (L368)
- **`js/tutorial.js`** (3264 Z.): `pickNextGraduatedScaffoldText` (L43), `syncTutorialSettingsControls` (L104), `buildDefaultTutorialMeta` (L359), `syncSingAlongForTutorial` (L487), `renderTutorialCardActions` (L533), `syncExerciseDemoButtonUI` (L624), `stopExerciseTutorial` (L645)
- **`js/profile-dropdowns.js`** (573 Z.): `renderProfileSingleDropdown` (L16), `renderFieldDropdown` (L107), `renderFieldDropdowns` (L123), `closeFieldDropdown` (L135), `renderSettingsLanguageDropdown` (L174), `renderMixCreatorDropdowns` (L222), `buildDropdownChevronSVG` (L428)
- **`js/profile.js`** (2083 Z.): `renderVolumePercent` (L43), `syncMixerSliders` (L51), `applyModeAndLevelFromConfig` (L213), `openQuickMixSettingsFromHome` (L327), `renderHomeQuickMixBar` (L334), `syncHomeQuickMixToggle` (L456), `syncHomeFocusHighlights` (L483)
- **`js/custom-theme-editor.js`** (833 Z.): `renderCustomThemeStorageHint` (L34), `renderCustomThemeSlots` (L48), `renderSettingsCustomThemes` (L91), `applyCustomThemeDraftPreview` (L131), `renderCustomThemeMiniPreview` (L146), `renderCustomThemeContrastReport` (L186), `syncActiveRoleDrawer` (L313)
- **`js/profile-backup.js`** (1016 Z.): `exportUserProfileJSON` (L14), `applyImportedDisplayPrefs` (L107), `initStoragePersistence` (L161), `buildVerifiedProfileBackupJSON` (L248), `saveProfileBackupLocally` (L278), `saveProfileBackupLocallyNow` (L282), `exportUserProfileBackup` (L427)
- **`app.js`** (1930 Z.): `canApplyPwaUpdateNow` (L32), `tryActivatePendingPwaUpdate` (L66), `showPendingPwaUpdatedNotice` (L87), `warmPwaRuntimeCache` (L156), `initPwaServiceWorker` (L198), `initKeyboardFocusVisibility` (L305), `handleAudioSessionInterrupted` (L373)
- **`js/warmup.js`** (2022 Z.): `syncWarmupBreathLegendActive` (L751), `renderWarmupBreathLegend` (L759), `stopWarmupBreathPhaseTimer` (L839), `startWarmupBreathPhaseTimer` (L846), `stopWarmupSirenAnimation` (L866), `renderWarmupSirenStage` (L889), `startWarmupSirenAnimation` (L946)
- **`js/metronome.js`** (1070 Z.): `syncMetronomeTransportUI` (L103), `startMetronome` (L312), `stopMetronome` (L343), `openMetronomeBpmEditor` (L368), `closeMetronomeBpmEditor` (L379), `renderMetronomeBpmUI` (L450), `handleMetronomeTap` (L508)
- **`js/tuner.js`** (2544 Z.): `applyTunerBandpass` (L131), `buildTunerGauge` (L744), `renderTunerBadges` (L1076), `renderTunerReadout` (L1111), `renderTunerStrings` (L1172), `renderTunerContextRow` (L1202), `syncTunerDisplayModeUI` (L1243)
- **`js/pitch-capture.js`** (375 Z.): `isPitchCaptureRunning` (L54), `isPitchCaptureBluetooth` (L58), `setPitchCaptureListener` (L63), `setPitchCaptureStoppedListener` (L68), `startPitchCapture` (L96), `startPitchCaptureInternal` (L106), `stopPitchCapture` (L249)
- **`js/sing-match.js`** (2110 Z.): `evaluateSungPitch` (L244), `evaluateSungSequence` (L391), `closeSingMatchMicUnattended` (L490), `stopSingMatchCapture` (L497), `startSingMatchRound` (L561), `playSingMatchPrompt` (L715), `applySingSequenceResult` (L948)
- **`js/sing-melody.js`** (570 Z.): `singMelodyHistory` (L64), `getSingMelodyLevelConfig` (L66), `getSingMelodyLevelLabel` (L71), `buildSingMelodyDegreeIndices` (L99), `generateSingMelodyExercise` (L179), `buildTutorialSingMelodySvg` (L343), `buildCuratedSingMelodyDemoExercise` (L373)
- **`js/aural.js`** (886 Z.): `renderAuralLevels` (L36), `buildAuralExercise` (L146), `generateAural` (L221), `playAuralEvents` (L509), `playAural` (L521), `playAuralSelfComparison` (L659), `syncAural` (L669)
- **`js/sing-voice.js`** (118 Z.): `singVoiceHint` (L4), `singVoiceLevelLabel` (L9), `singVoiceTemplates` (L17), `buildSingVoice` (L26), `generateSingVoice` (L52), `singVoiceDemo` (L61), `previewSingVoice` (L65)
- **`js/sing-sight.js`** (163 Z.): `singSightHistory` (L11), `getSingSightLevelLabel` (L13), `singSightHint` (L23), `buildSingSightPhrase` (L31), `generateSingSightExercise` (L61), `renderSingSight` (L87), `playSingSightExample` (L111)
- **`js/soundstage.js`** (1554 Z.): `buildSoundstageInstrumentIconSVG` (L85), `applyStudioDynamicAccents` (L114), `buildSoundstageArrangement` (L127), `pickDistinctPanValues` (L476), `generateProdSoundstageExercise` (L492), `buildSoundstageVisualSVG` (L666), `renderSoundstageVisual` (L774)
- **`js/studio-shared.js`** (414 Z.): `isStudioBandMode` (L17), `syncStudioBandExerciseHeader` (L26), `buildStudioCastRowHtml` (L153), `buildStudioCompareBarHtml` (L172), `syncStudioRefButtonUI` (L191), `playStudioBandExercise` (L206), `handleStudioBandWrong` (L385)
- **`js/studio-eq.js`** (874 Z.): `generateProdEqMixExercise` (L99), `buildProdEqMixOptions` (L190), `playProdEqMixExercise` (L221), `syncProdEqMixRefBtn` (L238), `buildStudioEqCurvePath` (L276), `buildProdEqMixVisualSVG` (L294), `renderProdEqMixVisual` (L359)
- **`js/studio-balance.js`** (959 Z.): `generateProdBalanceExercise` (L86), `buildProdBalanceMixOptions` (L210), `playProdBalanceExercise` (L235), `syncProdBalanceRefBtn` (L252), `buildProdBalanceVisualSVG` (L282), `renderProdBalanceVisual` (L373), `renderProdBalanceAnswerUI` (L484)
- **`js/studio-reverb.js`** (1013 Z.): `generateProdReverbExercise` (L109), `buildProdReverbTrackConfig` (L225), `buildProdReverbMixOptions` (L237), `playProdReverbExercise` (L265), `syncProdReverbRefBtn` (L282), `buildProdReverbDecaySVG` (L313), `buildProdReverbVisualSVG` (L384)
- **`js/studio-comp.js`** (833 Z.): `stopStudioCompGrMeterLoop` (L126), `generateProdCompExercise` (L186), `buildProdCompMixOptions` (L252), `startStudioCompGrMeterLoop` (L278), `playProdCompExercise` (L307), `syncProdCompRefBtn` (L328), `switchProdCompAbSlot` (L345)
- **`js/midi.js`** (2144 Z.): `evaluateMidiNotationMatch` (L194), `evaluateMidiChordMatch` (L253), `loadMidiPrefs` (L345), `saveMidiPrefs` (L364), `applyMidiLocalControl` (L496), `syncMidiLocalControlState` (L521), `playMidiAppTone` (L536)
- **`js/midi-play.js`** (1855 Z.): `evaluateMidiIntervalAttempt` (L39), `evaluateMidiChordAttempt` (L66), `evaluateMidiScaleStep` (L81), `evaluateMidiScaleExamRun` (L148), `syncMidiDirChip` (L308), `playMidiPlayPrompt` (L321), `playMidiPlaySolution` (L341)
- **`js/haptics.js`** (74 Z.): `HAPTICS_STORAGE_KEY` (L4), `cancelExerciseHaptics` (L8), `playLightImpact` (L13), `setExerciseHaptics` (L21), `initExerciseHaptics` (L31), `canPlayExerciseHaptics` (L45), `playExerciseHaptics` (L54)
- **`js/freeplay.js`** (1415 Z.): `renderFreeplayMiniStaff` (L543), `playFreeplayNotes` (L695), `playFreeplayArpeggio` (L722), `syncFreeplayKeyboardRangeUI` (L872), `renderFreeplayKeyboard` (L925), `handleFreeplayKeyDown` (L1080), `handleFreeplayKeyUp` (L1117)
- **`js/tablature.js`** (541 Z.): `buildTabSVG` (L95), `buildTabRhythm` (L214), `buildTabSign` (L241), `buildTabGripSVG` (L299), `buildTabBendCurve` (L358), `buildTabPitch` (L369), `playTab` (L488)
- **`js/fretboard.js`** (1941 Z.): `generateGuitarChordVoicings` (L498), `playFretboardSingleNote` (L820), `playFretboardFrets` (L829), `playFretboardScaleRun` (L900), `playFretboardScaleCompanionChord` (L923), `loadFretboardChordVoicings` (L939), `renderFretboardTuningDropdowns` (L968)
- **`js/nashville.js`** (591 Z.): `getNashvilleState` (L92), `buildNnsChordNoteNames` (L201), `stopNashvillePlayback` (L219), `playNnsSingleToken` (L233), `renderNashvilleDiagramSVG` (L268), `buildNnsChevronSvg` (L369), `renderNashvilleView` (L373)
- **`js/capo.js`** (269 Z.): `getCapoState` (L13), `bindCapoOutsideClickCloser` (L33), `closeCapoDropdowns` (L43), `renderCapoView` (L57), `bindCapoViewEvents` (L199)
- **`js/drone.js`** (405 Z.): `applyDroneChange` (L141), `stopDroneSession` (L155), `playDroneTargetTone` (L182), `renderDroneRootGrid` (L196), `renderDroneOptionGrids` (L206), `renderDroneTargetGrid` (L228), `syncDroneView` (L245)
- **`js/intonation.js`** (582 Z.): `buildIntonationFrequencies` (L141), `pickIntonationRandomInt` (L156), `pickIntonationChoiceKey` (L163), `generateIntonationExercise` (L175), `playIntonationCueForExercise` (L265), `playIntonationExercise` (L281), `playIntonationReference` (L318)
- **`js/transpose.js`** (746 Z.): `getTransposeInstrumentById` (L258), `getTransposeInstrumentName` (L262), `concertToWrittenPc` (L268), `playTransposeReferencePitch` (L365), `renderTransposeModePills` (L381), `renderTransposeView` (L390), `initTransposeEventListeners` (L662)
- **`js/piano-guide.js`** (1002 Z.): `stopPianoGuideSession` (L78), `renderPianoGuideComparison` (L402), `playPianoGuideSelectedChord` (L430), `playPianoGuideNote` (L447), `playPianoGuideChord` (L461), `playPianoGuideScale` (L487), `renderPianoGuideKeyboard` (L516)
- **`js/piano-comping.js`** (368 Z.): `getPianoCompingBassLine` (L25), `getPianoCompingOpenVoicing` (L31), `getPianoCompingRock` (L33), `buildPianoCompingKeyboardSVG` (L134), `buildPianoCompingRowsHTML` (L181), `buildPianoCompingBarHTML` (L193), `playPianoComping` (L270)
- **`js/welcome-first-sound.js`** (130 Z.): `resetWelcomeFirstSound` (L18), `setWelcomeFirstSoundText` (L25), `renderWelcomeFirstSoundStep` (L34), `stopWelcomeFirstSound` (L78), `playWelcomeFirstSound` (L85), `pressWelcomeFirstSoundDirection` (L115), `bindWelcomeFirstSoundControls` (L126)
- **`js/welcome-blocks.js`** (147 Z.): `WELCOME_BLOCK_SOUNDS` (L13), `WELCOME_ART` (L36), `renderWelcomeArt` (L79), `markPlayingWelcomeBlock` (L88), `stopWelcomeBlocks` (L94), `playWelcomeBlockStep` (L101), `playWelcomeBlock` (L117)
- **`js/onboarding.js`** (1023 Z.): `startWelcomeGreeting` (L65), `stopWelcomeSounds` (L127), `syncWelcomeBeginnerUI` (L143), `applyWelcomeFirstExercise` (L189), `renderWelcomeProgress` (L204), `renderWelcomeProfileStep` (L241), `renderWelcomeFocusStep` (L292)
- **`js/exam-setup.js`** (869 Z.): `buildExamCustomFieldsHtml` (L317), `buildExamCustomIntervalControlsHtml` (L332), `buildExamCustomSolfegeControlsHtml` (L340), `renderExamCustomField` (L349), `renderExamCustomControls` (L369), `renderExamCustomIntervalControls` (L374), `renderExamCustomSolfegeControls` (L408)
- **`js/exam.js`** (2501 Z.): `buildExamQuestionPlan` (L10), `buildMixedExamQuestionSpecs` (L52), `applyMixedExamQuestion` (L85), `buildExamDifficultyPlan` (L155), `applyExamLevelSettings` (L171), `saveActiveExamSession` (L238), `loadSavedExamSession` (L274)
- **`js/exam-review.js`** (877 Z.): `buildExamRhythmReviewHTML` (L12), `renderExamResultView` (L24), `playSingleExamReviewSnapshot` (L265), `playExamReviewAudio` (L636), `renderExamBestList` (L660), `renderExamHistoryCard` (L726), `handleClearExamHistoryClick` (L834)
- **`js/hearing-comparison.js`** (1285 Z.): `syncHearingComparisonMidnightTimer` (L31), `buildLearningPathHearingComparisonHtml` (L251), `renderSpaceHearingComparison` (L268), `openHearingComparisonFromEntry` (L353), `openHearingComparison` (L404), `openHearingComparisonResult` (L425), `stopHearingComparisonPlayback` (L469)
- **`js/practice-insights.js`** (1426 Z.): `notePracticeTimeActivity` (L60), `announceFocusDrillWholeStage` (L378), `openTrickySpot` (L385), `startFocusDrill` (L391), `pickFocusDrillKey` (L429), `noteFocusDrillSkipped` (L450), `buildFocusDrillCompletionFeedback` (L458)
- **`js/listening-aid.js`** (354 Z.): `noteListeningAidMiss` (L85), `noteListeningAidSolved` (L91), `openListeningAid` (L129), `pickListeningAidTask` (L147), `startListeningAidTask` (L156), `playIntervalRestingNote` (L179), `stopListeningAidPlayback` (L202)
- **`js/major-minor-break.js`** (85 Z.): `MAJOR_MINOR_BREAK_ENABLED` (L10), `shouldOfferMajorMinorBreak` (L15), `offerMajorMinorBreak` (L28), `renderMajorMinorBreak` (L44), `chooseMajorMinorBreak` (L58), `leaveMajorMinorBreak` (L74), `initMajorMinorBreak` (L80)
- **`js/answer-selection.js`** (243 Z.): `isAnswerSelectionAllowed` (L27), `getAnswerSelectionScope` (L32), `getMarkedAnswers` (L37), `getSelectedAnswers` (L46), `renderAnswerSelectionPopover` (L158), `syncAnswerSelectionUI` (L189), `initAnswerSelection` (L237)
- **`js/musical-encore.js`** (225 Z.): `stopMusicalEncore` (L40), `buildEncoreEvents` (L49), `playEncoreEvents` (L95), `playMusicalEncore` (L149), `openMusicalEncore` (L157), `renderMusicalEncore` (L163), `initMusicalEncore` (L204)
- **`js/ending-quiz.js`** (336 Z.): `buildEndingClose` (L155), `buildQuizPhraseEvents` (L161), `buildEndingPhrase` (L171), `buildOpeningPhrase` (L177), `buildOpeningStart` (L187), `playEndingQuiz` (L195), `playEndingPhrase` (L215)
- **`js/closing-music-score.js`** (233 Z.): `CLOSING_MUSIC_PHRASES` (L15)
- **`js/closing-music-performance.js`** (237 Z.): `CLOSING_MUSIC_FADE_SEC` (L14), `CLOSING_MUSIC_MAX_END` (L15), `CLOSING_MUSIC_MAX_ROLL` (L16), `CLOSING_MUSIC_SHAPES` (L18), `PERFORMANCE_TOOLS` (L51), `performClosingMusic` (L85)
- **`js/closing-music.js`** (184 Z.): `noteClosingMusicPlayed` (L38), `resetClosingMusicHistory` (L42), `getClosingMusicMaterial` (L47), `pickClosingMusic` (L78), `startClosingMusic` (L107), `renderClosingMusic` (L141), `stopClosingMusic` (L163)
- **`js/listening-pause-score.js`** (177 Z.): `LISTENING_PAUSES` (L14)
- **`js/listening-pause-performance.js`** (342 Z.): `PAUSE_FADE_SEC` (L17), `PAUSE_LAST_REST_SEC` (L18), `PAUSE_BOW_SEC` (L19), `PAUSE_STRENGTH` (L20), `PAUSE_GESTURES` (L27), `PAUSE_ECHO_DB` (L40), `performListeningPause` (L61)
- **`js/screen-wake.js`** (45 Z.): `SCREEN_WAKE_MAX_MS` (L8), `screenWakeOwners` (L10), `keepScreenAwake` (L14), `syncScreenWakeLock` (L21), `initScreenWake` (L41)
- **`js/listening-pause.js`** (441 Z.): `noteListeningPausePlayed` (L51), `pickListeningPause` (L69), `buildListeningSession` (L92), `startListeningSession` (L154), `openListeningPause` (L165), `playListeningPause` (L195), `closeListeningPause` (L302)
- **`js/welcome-music.js`** (184 Z.): `WELCOME_MUSIC_ENABLED` (L12), `performWelcomeMusic` (L59), `prepareWelcomeMusic` (L161), `canPlayWelcomeMusic` (L165), `isWelcomeMusicSettled` (L170), `startWelcomeMusic` (L175), `fadeOutWelcomeMusic` (L182)
- **`js/daily-round.js`** (1177 Z.): `pickDailyRoundPolishTarget` (L199), `pickDailyRoundRefreshTarget` (L270), `pickDailyRoundWarmupTarget` (L306), `pickDailyRoundClosingTarget` (L339), `pickDailyRoundImpulseTarget` (L365), `buildDailyRoundPlan` (L392), `applyDailyRoundBlockSettings` (L538)
- **`js/practice-mix.js`** (1206 Z.): `applyFullExerciseConfigToState` (L45), `getExerciseModeLocalizedName` (L130), `saveExerciseToProfile` (L259), `applyPracticeMixStepSettings` (L370), `stopPracticeMixTicker` (L397), `startPracticeMixTicker` (L412), `startPracticeMix` (L514)
- **`js/learning-paths.js`** (2025 Z.): `startHomePractice` (L1212), `stopActiveLearningPath` (L1233), `notePathPracticeTime` (L1386), `startPathAfterListening` (L1403), `renderPathDayEnd` (L1423), `noteLearningPathNodeResult` (L1513), `buildLearningPathTile` (L1559)
- **`js/path-check.js`** (264 Z.): `savePathCheckResult` (L46), `notePathCheckPractice` (L59), `buildPathCheckSteps` (L90), `startPathCheck` (L107), `buildPathCheckEntryHtml` (L177), `closePathCheckResult` (L196), `renderPathCheckResult` (L216)
- **`js/path-marks.js`** (150 Z.): `buildPathMarksRowHtml` (L14), `buildPathMarksDots` (L26), `buildPathMarksDaysHtml` (L41), `buildPathMarksRow` (L60), `renderPathMarks` (L73), `openPathMarks` (L140), `initPathMarks` (L145)
- **`js/reminders.js`** (1103 Z.): `noteReminderPracticeToday` (L256), `buildReminderFirstMessages` (L327), `buildReminderNextDayMessages` (L341), `buildReminderExamMessage` (L356), `buildReminderRefreshMessage` (L365), `buildReminderComebackMessages` (L374), `buildReminderFarewellMessage` (L388)
- **`js/home-return.js`** (85 Z.): `HOME_RETURN_ENABLED` (L11), `isHomeReturnActive` (L19), `pickHomeReturnTarget` (L35), `buildHomeReturnPlan` (L44), `renderHomeReturnQuote` (L50), `renderHomeReturnRow` (L65), `initHomeReturn` (L77)
- **`js/android-widgets.js`** (755 Z.): `buildWidgetPaletteFromTokens` (L204), `buildAndroidWidgetThemePalettes` (L253), `buildWidgetContinueSection` (L278), `buildWidgetLearningPathSection` (L319), `buildWidgetDailyRoundSection` (L358), `buildWidgetTrickySection` (L399), `buildWidgetOverviewSection` (L424)
- **`js/homework.js`** (1475 Z.): `generateQrMatrix` (L283), `renderQrCodeSvg` (L390), `buildHomeworkPayloadFromCurrentExercise` (L514), `buildHomeworkPayloadFromMix` (L554), `buildHomeworkPayloadFromSavedExercise` (L569), `buildHomeworkShareUrl` (L746), `renderHomeworkCardChips` (L855)
- **`js/lesson-card.js`** (244 Z.): `noteLessonAnswer` (L20), `buildLessonCard` (L75), `loadLessonCard` (L102), `buildLessonCardHtml` (L133), `renderLessonCardInSummary` (L154), `syncLessonSaveButton` (L163), `renderHomeLessonRow` (L199)
- **`js/web-move.js`** (176 Z.): `getWebMoveRole` (L23), `startWebMoveWaiting` (L35), `startWebMove` (L84), `handleWebMoveMessageOnOldSite` (L96), `saveWebMoveBackup` (L117), `handleWebMoveMessageOnNewSite` (L138), `initWebMove` (L159)
- **`js/app-install.js`** (548 Z.): `loadAppInstallChoice` (L89), `noteAppInstallPractice` (L122), `renderAppInstallAsk` (L183), `renderAppInstallGuide` (L279), `openAppInstallModal` (L311), `openAppInstallGuide` (L334), `openAndroidAppPage` (L340)
- **`js/explorer.js`** (718 Z.): `applyExplorerCategoryNodeFilter` (L187), `syncExplorerHomeCardTexts` (L254), `syncExplorerModeUI` (L265), `saveExplorerPinHash` (L453), `syncExplorerPinDots` (L471), `openExplorerPinModal` (L491), `closeExplorerPinModalToReturn` (L543)
- **`js/settings-share.js`** (681 Z.): `pickCopy` (L261), `applySharedSettings` (L284), `renderSharedSettingsList` (L349), `renderSettingsReceiveModal` (L377), `openSettingsReceiveModal` (L399), `closeSettingsReceiveModal` (L413), `startSettingsShareDraft` (L447)
- **`js/knowledge-bridge.js`** (690 Z.): `buildWhySoundIntervalCard` (L164), `buildWhySoundChordCard` (L197), `buildWhySoundModeCard` (L231), `buildWhySoundCadenceCard` (L311), `buildWhySoundCadenceEndingCard` (L357), `buildWhySoundCard` (L397), `syncWhySoundButton` (L432)
- **`js/why-sound.js`** (722 Z.): `noteWhySoundPick` (L18), `renderWhySoundMeta` (L32), `renderWhySoundCount` (L37), `renderWhySoundText` (L47), `buildWhySoundInversionCard` (L86), `buildWhySoundMeterCard` (L124), `buildWhySoundGrooveCard` (L163)
