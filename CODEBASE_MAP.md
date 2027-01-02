# Lauscher • Codebase-Map (automatisch erzeugt)

Kompakter Zeilen-Wegweiser für schnelle, token-sparende Orientierung. **Nicht von Hand bearbeiten** – neu erzeugen mit `python3 scripts/build-map.py` (läuft bei `scripts/finish.py` automatisch mit).

## `css/tokens-themes.css` (1721 Zeilen)

- `L1–573` SCHRIFT: Lauscher Sans (SIL Open Font License 1.1, siehe fonts/LauscherSans/OFL.txt)
- `L574–1721` ÜBERSCHRIFTEN-SCHRIFT: Lauscher Display (SIL OFL 1.1, fonts/LauscherDisplay/OFL.txt)

## `css/base-nav-views.css` (1951 Zeilen)

- `L8–46` SPRUNGLINK & FOKUS NACH DEM SEITENWECHSEL (js/a11y-focus.js)
- `L47–398` TOP APP BAR
- `L399–1428` BÜHNE & SCROLLBARE ANSICHTEN (HOME, KATEGORIE, WISSEN)
- `L1429–1883` GEMEINSAME FORMULARFELDER & AUSWAHLLISTEN
- `L1884–1951` GEMEINSAME FILTER-PILLEN & TAGS

## `css/exercise-stage.css` (2021 Zeilen)

- `L2–1211` AKTIVE ÜBUNGS-BÜHNE (#viewExercise)
- `L1212–1968` SOLFÈGE KLAVIATUR (H bis D)
- `L1969–2021` FESTE UNTERE REITER-LEISTE (4 Icons, kein Text)

## `css/modals-onboarding.css` (2584 Zeilen)

- `L2–113` MODALS & DIALOGE
- `L114–1091` LAUTSTÄRKE & MIXER (#mixerBackdrop) & GEMEINSAME MASTER-LAUTSTÄRKE
- `L1092–1255` STARTUP SPLASH ANIMATION (LAUSCHEBÄR LOGO)
- `L1256–2313` ERSTSTART-ONBOARDING (SPRACHAUSWAHL & BEGRÜSSUNG)
- `L2314–2510` THEME & DARK-MODE KONTRAST-ANPASSUNGEN
- `L2511–2584` KRITISCHE ERSTSTART- & SPLASH-REGELN

## `css/rhythm-home-exams.css` (6468 Zeilen)

- `L2–1349` RHYTHMUS-ÜBUNGEN: NOTATION & TAP-PAD
- `L1350–2997` STARTSEITE: gruppierte Aktions-Karte (Weiterüben · Tagesrunde · Gerade knifflig)
- `L2998–3801` EINSING-HELFER / VOCAL WARMUP (#viewWarmup)
- `L3802–3988` TAKTILES 3D-GEFÜHL, SOFORT-JUICE & STREAK-HINWEISE
- `L3989–4093` GEZEICHNETE EFFEKTE AM LAUSCHEBÄR & ERFOLG „RESONANZ“ (js/mascot-fx.js)
- `L4094–5708` PRÜFUNGSMODUS (#viewExamSetup, #examStatusBar, #viewExamResult, #spaceExamHistoryCard)
- `L5709–5876` MELODIE: RHYTHMISCHE PHRASEN & KOMBI-DIKTAT
- `L5877–6468` NOTATION (NOTENLESEN): GROẞES OBERES NOTENSYSTEM,

## `css/tools-exercise-layout.css` (6125 Zeilen)

- `L2–21` WERKZEUGE (#viewTools) & WERKZEUG-HINWEISE (#viewTuner)
- `L22–911` METRONOM-ANSICHT (#viewMetronome)
- `L912–1077` RTL-UNTERSTÜTZUNG & ARABISCH/URDU-TYPOGRAFIE ([dir="rtl"] / [data-lang="ur"] / [data-…
- `L1078–1707` ÜBER LAUSCHEBÄR MODAL (#aboutBackdrop)
- `L1708–2489` FESTE ÜBUNGSHÖHE (vor allem mobil)
- `L2490–2580` MELODIE IM NOTENSYSTEM
- `L2581–3655` CHROMATISCHER TUNER (#viewTuner)
- `L3656–4231` FREIES SPIEL / KLANG-LABOR (#viewFreeplay)
- `L4232–5363` WERKZEUG: GITARREN-GRIFFBRETT (#viewFretboard)
- `L5364–6125` WERKZEUG: NASHVILLE NUMBER SYSTEM (#viewNashville)

## `css/tutorials-notation-themes.css` (4110 Zeilen)

- `L2–1825` VORMACHEN-DEMO / INTERAKTIVES ÜBUNGS-TUTORIAL
- `L1826–2257` NOTATION: SYMBOLE, SPIELANWEISUNGEN & ABLAUF (Übung + Wissensmodul)
- `L2258–2451` WISSENSMODUL: VORTRAGSZEICHEN, BEGRIFFE & SYMBOLE
- `L2452–2758` Meilensteine (lokal, optional & unaufdringlich im Konto) + Bonus-Themes
- `L2759–3031` SIGNATURE-THEME (5 MEILENSTEINE): MITTERNACHTS-JAZZ
- `L3032–4110` BONUS-THEMES „KONZERTSAAL“, „ANALOG-STUDIO“ & „KLANGKOSMOS“ (Neufassung Dez. 2026)

## `css/input-landscape-tools.css` (6881 Zeilen)

- `L2–395` „… TREFFEN“: NACHSINGEN MIT RÜCKMELDUNG (js/sing-match.js)
- `L396–834` MIDI-EINGABE, EINSTELLUNGEN & MIDI-SPIELÜBUNGEN
- `L835–958` BARRIEREFREIHEIT: ZOOM & EINGABEFELDER
- `L959–2454` HAUSAUFGABEN-LINKS & OFFLINE-QR-CODE
- `L2455–3931` QUERFORMAT-UNTERSTÜTZUNG (KLAVIERPULT, TABLET, DESKTOP & SMARTPHONE)
- `L3932–4333` ENTDECKER-MODUS (KINDER & EINSTEIGER) & ELTERN-PIN
- `L4334–4525` PROFIL LADEN: BESTÄTIGUNG (#profileImportBackdrop)
- `L4526–5392` INTERVALL-ABSTANDSHILFE & MINI-VISUALISIERUNG
- `L5393–6026` STEREOBILD & PANORAMA (SOUNDSTAGE-TRAINER)
- `L6027–6334` WERKZEUG: TRANSPONIERENDE INSTRUMENTE (#viewTranspose)
- `L6335–6625` WERKZEUG: BORDUN & STIMMTON (#viewDrone)
- `L6626–6881` WERKZEUG: KLAVIATUR (#viewPianoGuide)

## `css/account-categories-hubs.css` (8097 Zeilen)

- `L2–2676` KONTO „CLEAN“ (#viewSpace, Dez. 2026)
- `L2677–3746` APP-EINSTELLUNGEN „CLEAN“ (#settingsBackdrop)
- `L3747–4820` ÜBUNGSAUSWAHL „CLEAN“ (#viewCategory, alle 10 Kategorien)
- `L4821–5303` LERNPFADE (#viewPaths, #viewPathDetail, js/learning-paths.js)
- `L5304–6827` WISSEN „CLEAN“ (#viewKnowledge, #viewKnowledgeDetail, #viewCategoryHelp)
- `L6828–8097` WERKZEUGE „CLEAN“ (#viewTools + alle 10 Werkzeug-Unteransichten)

## `css/tablature.css` (915 Zeilen)

- `L1–915` TABULATUR: Tab-Bild (js/tablature.js) & Streifen im Griffbrett

## `css/knowledge-figures.css` (808 Zeilen)

- `L1–808` GRAFIKEN IM WISSEN (js/knowledge-figures.js)

## `css/knowledge-figures-notation.css` (364 Zeilen)

- `L1–364` GRAFIKEN IM WISSEN: RHYTHMUS, NOTENSCHRIFT, VORTRAGSZEICHEN, TABULATUR

## `css/knowledge-figures-timeline.css` (158 Zeilen)

- `L1–158` GRAFIKEN IM WISSEN: ZEITRASTER, STIMME UND REGISTER

## `css/guide-figures.css` (285 Zeilen)

- `L1–285` ANLEITUNGEN „SO FUNKTIONIERT’S“ (js/guide-figures.js, #viewCategoryHelp)

## `css/color-vision.css` (674 Zeilen)

- `L1–674` THEMES FÜR FARBSEHSCHWÄCHEN (data-theme="cvd-…", Auswahl unter App-Einstellungen → „T…

## `css/tutti-frutti.css` (167 Zeilen)


## `css/exercise-fit-touch.css` (5406 Zeilen)

- `L2–1204` ÜBUNGEN: TABLET-/WEB-STICKER, STUDIO-BAND-ÜBUNGEN & GLAS-KAPSEL
- `L1205–1330` BARRIEREFREIHEIT: TIPPFLÄCHEN ≥ 44 × 44 PX
- `L1331–3390` NOTENEINGABE, DIKTATE & STIMMEN HERAUSHÖREN (#viewExercise)
- `L3391–4354` DIKTATE IM FLACHEN QUERFORMAT
- `L4355–4555` GLAS-KNÖPFE, REGLER & SCHALTER
- `L4556–4603` KOPFZEILE: INHALT LÄUFT WEICH AUS
- `L4604–4662` UMSCHALTER: AUSWAHL ALS GLASPILLE
- `L4663–4726` SUCHFELDER: GLASPILLE MIT LUPE
- `L4727–5103` AUSWAHLMENÜS IN ÜBUNGEN & EINSINGEN: GLAS
- `L5104–5406` PULL-TO-REFRESH (js/pull-refresh.js)

## `css/forced-colors.css` (678 Zeilen)

- `L1–678` HOCHKONTRAST (Windows-Kontrastdesigns, @media forced-colors)

## `index.html` (6073 Zeilen) – Views, Modals & Haupt-Container

- **Views:** `#viewHome` (L769), `#viewCategory` (L1157), `#viewPaths` (L1164), `#viewPathDetail` (L1167), `#viewCategoryHelp` (L1174), `#viewExamSetup` (L1181), `#viewTools` (L1188), `#viewKnowledge` (L1337), `#viewKnowledgeDetail` (L1786), `#viewSpace` (L1793), `#viewExercise` (L2027), `#viewExamResult` (L2317), `#viewWarmup` (L2324), `#viewMetronome` (L2425), `#viewTuner` (L2560), `#viewFreeplay` (L2648), `#viewFretboard` (L2750), `#viewCircle` (L2928), `#viewCapo` (L2935), `#viewNashville` (L2942), `#viewDrone` (L2963), `#viewTranspose` (L3062), `#viewPianoGuide` (L3069)
- **Modals:** `#exerciseTutorialBackdrop` (L2295), `#mixerBackdrop` (L3295), `#settingsBackdrop` (L3446), `#breakReminderBackdrop` (L4406), `#pathDayEndBackdrop` (L4422), `#majorMinorBreakBackdrop` (L4441), `#pathMarksBackdrop` (L4458), `#innerHearingBackdrop` (L4469), `#listeningAidBackdrop` (L4498), `#themeUnlockBackdrop` (L4533), `#homeworkShareBackdrop` (L4552), `#lessonCardBackdrop` (L4606), `#homeworkStartBackdrop` (L4623), `#settingsReceiveBackdrop` (L4657), `#whySoundBackdrop` (L4683), `#hearingComparisonBackdrop` (L4703), `#dailyRoundBackdrop` (L4744), `#explorerPinBackdrop` (L4854), `#accountSheetBackdrop` (L4894), `#profileImportBackdrop` (L5276), `#appInstallBackdrop` (L5344), `#aboutBackdrop` (L5375)
  - **`#settingsBackdrop` Unter-Sektionen:** `Lautstärke & Klang` (L3467), `Entdecker-Modus` (L3502), `Übungen & Lernhilfen` (L3524), `Pausen` (L3631), `Geräte & Timing` (L3671), `Sprache & Schreibweise` (L3702), `Optik & Farbschema` (L3758), `App & Daten` (L3995), `sub:share-settings` (L4092), `sub:paste-link` (L4111), `sub:explorer-pin` (L4126), `sub:distance-help` (L4147), `sub:local-reminder` (L4170), `sub:tap-latency` (L4211), `sub:midi` (L4229), `sub:language` (L4292), `sub:color-vision` (L4320)
  - **`#accountSheetBackdrop` Unter-Sektionen:** `#mixCreatorForm` (L4959), `#mixBuilderCatalogPanel` (L4984), `#deviceSyncJoinForm` (L5184)
  - **`#aboutBackdrop` Unter-Sektionen:** `#aboutLegalPane` (L5613), `#aboutHelpPane` (L5626), `#aboutFeedbackPane` (L5732), `#aboutWhatsNewPane` (L5780)
- **Kern-Anker:** `#startupSplash` (L204), `#welcomeOnboarding` (L221), `#exerciseModuleCard` (L2054), `#bottomNav` (L3225), `#a11yAnnouncer` (L5794)
- **Skript-Ladeliste:** ab `L216` (253 `<script>`-Tags)

## App-Skripte (Lade-Reihenfolge aus `index.html`)

- **`js/mascot-fx.js`** (482 Z.): `MASCOT_FX_ANCHORS` (L27), `getMascotFxPoseKey` (L461), `renderMascotFx` (L466), `renderSplashMascotFx` (L471), `playMascotFxResonance` (L476), `playMascotFxNod` (L480)
- **`js/icons.js`** (397 Z.): `LAUSCHER_ICON_PATHS` (L22), `getLauscherIconSVG` (L362), `hydrateLauscherIcons` (L372)
- **`js/session-registry.js`** (99 Z.): `_registeredAudioSessions` (L13), `registerAudioSession` (L16), `unregisterAudioSession` (L55), `getRegisteredAudioSessions` (L61), `stopRegisteredAudioSessions` (L74), `hasActiveRegisteredSession` (L87)
- **`js/phrasing.js`** (242 Z.): `phraseLevelCache` (L31), `phraseSampleLevel` (L32), `intervalPhrasing` (L58), `intervalNoteOptions` (L64), `phraseRoomCache` (L71), `phraseRoomResponse` (L72), `intervalRoomDb` (L97)
- **`js/audio-voices.js`** (1096 Z.): `triRand01` (L14), `safeStopAudioNode` (L22), `safeDisconnectAudioNode` (L30), `buildPitchCurve` (L134), `buildNativeReverbIR` (L245), `buildLoopedPinkNoiseBuffer` (L303), `buildWhiteNoiseBuffer` (L348)
- **`audio.js`** (2527 Z.): `AudioEngine` (L23), `audioEngine` (L2383), `getSamplePackPlaceholder` (L2401), `hasSamplePackBundlePlaceholder` (L2406), `ensureSamplePackBundleLoaded` (L2410), `releaseSamplePackBundle` (L2450), `startSamplePackBundleLoading` (L2480)
- **`js/audio-demos.js`** (1266 Z.): –
- **`js/audio-studio.js`** (1351 Z.): `CLOSING_MUSIC_TRACKS` (L15), `evenOutSwell` (L25), `CLOSING_MUSIC_PERC_LEVELS` (L35)
- **`i18n.js`** (1111 Z.): `registerColocatedStatic` (L277), `registerColocatedQuotes` (L293), `registerColocatedTables` (L311), `registerColocatedPhrases` (L332), `applyFrenchTypography` (L352), `applyKoreanTypography` (L398), `applyLanguageTypographyDeep` (L417)
- **`knowledge.js`** (2261 Z.): `registerKnowledgeBundle` (L9), `loadSingleKnowledgeLangScript` (L36), `pickLocalizedKnowledgeData` (L108), `renderRelatedArticleLink` (L116), `renderMusicalFormDemo` (L123), `renderMusicalFormArticle` (L136), `renderMusicHistoryArticle` (L186)
- **`version.js`** (17 Z.): `LAUSCHER_VERSION` (L13)
- **`legal.js`** (1045 Z.): `LAUSCHER_LEGAL_DRAFT` (L27), `LAUSCHER_IMPRINT_URL` (L28), `LAUSCHER_PRIVACY_URL` (L29), `LAUSCHER_TERMS_URL` (L30), `LAUSCHER_LICENSES_URL` (L31), `LAUSCHER_LEGAL_URLS` (L32), `getLegalDocument` (L1032)
- **`js/whats-new.js`** (146 Z.): `LAUSCHER_WHATS_NEW_MAX_RELEASES` (L17), `LAUSCHER_WHATS_NEW_RELEASES` (L19), `formatWhatsNewDate` (L102), `getWhatsNewData` (L127)
- **`js/music-utils.js`** (293 Z.): `normalizePitchClass` (L20), `midiToFreq` (L26), `freqToMidi` (L31), `midiToNote` (L38), `noteToMidi` (L49), `pickRootLetter` (L181), `pickRootLetterForTones` (L190)
- **`js/themes-mascot.js`** (1923 Z.): `loadMascotStartBundle` (L99), `loadMascotBundle` (L135), `loadMascotMetalBundle` (L167), `loadMascotMetalHdBundle` (L218), `loadMascotHdBundle` (L247), `pickNextMascotVariantIndex` (L301), `startMascotAmbientRotation` (L467)
- **`js/hearing-comparison-plan.js`** (107 Z.): `isHearingComparisonTopic` (L33), `getHearingComparisonTopicSpec` (L37), `isHearingComparisonVariant` (L41), `isHearingComparisonPlan` (L46), `createHearingComparisonPlan` (L58), `getHearingComparisonTask` (L74), `evaluateHearingComparison` (L98)
- **`js/hearing-comparison-storage.js`** (145 Z.): `isHearingComparisonDay` (L6), `sanitizeHearingComparisonRun` (L11), `isHearingComparisonPair` (L19), `sanitizeHearingComparisons` (L26), `getHearingComparisonStatus` (L42), `formatHearingComparisonDay` (L49), `beginHearingComparisonAttempt` (L62)
- **`js/catalogs.js`** (2061 Z.): `startsExerciseSilently` (L643), `getExerciseModeSpec` (L648), `registerExerciseMode` (L689), `getExerciseModeHandlers` (L716), `getExerciseModeHandler` (L726), `getExerciseModeLevelLabel` (L740), `getExerciseModeLevelSettingKey` (L782)
- **`js/profile-schema.js`** (1734 Z.): `migratePianoSoundDefaults` (L357), `migrateDroneMixDefault` (L378), `migrateLevelStatsRefreshPlan` (L428), `migrateUserProfileSchema` (L448), `notePersistedProfileRaw` (L1529), `loadUserProfile` (L1628), `buildPersistedUserProfile` (L1677)
- **`js/instrument-mix.js`** (257 Z.): `noteInstrumentRotationStemEvicted` (L120), `saveInstrumentMix` (L158), `syncInstrumentMixControls` (L164), `applyInstrumentMixFromProfile` (L177), `loadNextRotationStem` (L207), `pickRotationStem` (L225), `applyPlaybackMixer` (L255)
- **`js/achievements.js`** (1860 Z.): `pickAchievementLang` (L662), `playBonusThemeJingle` (L980), `openBonusThemeUnlockModal` (L991), `applyRevealedBonusTheme` (L1019), `initBonusThemeUnlockModal` (L1030), `evaluateAchievementUnlocks` (L1051), `syncRetroactiveAchievements` (L1187)
- **`js/practice-stats.js`** (319 Z.): `getPracticeStatsChoice` (L35), `savePracticeStatsChange` (L194), `renderPracticeStatsSettings` (L232), `renderWelcomeStatsStep` (L242), `renderPracticeStatsNotice` (L261), `openPracticeStatsSettings` (L282), `initPracticeStats` (L291)
- **`js/profile-merge.js`** (343 Z.): `createEmptyPracticeShares` (L21), `sanitizePracticeShare` (L25), `isEmptyPracticeShare` (L37), `getPracticeShareLastDay` (L42), `sanitizePracticeShares` (L46), `combineShareDays` (L63), `buildPracticeSharesForExport` (L132)
- **`js/tuner-dsp.js`** (959 Z.): `tunerNoteToMidi` (L293), `tunerMidiToFreq` (L300), `tunerFreqToMidiFloat` (L304), `tunerRmsToDb` (L308), `getTunerDspProfile` (L312), `getTunerTranspositionSemis` (L317), `getTunerRailsbackOffset` (L325)
- **`js/state.js`** (1963 Z.): `syncColorVisionSettingsRow` (L962), `applyThemeAndAppearance` (L974), `syncLanguageControls` (L1127), `syncAutoNextControls` (L1315), `syncAnswerSoundToggleUI` (L1354), `applyPracticeProgressToSettings` (L1436), `switchMixerTab` (L1519)
- **`js/notation.js`** (3092 Z.): `pickRandomNotationNoteItem` (L467), `buildNotationNoteGlyph` (L608), `buildNotationGrandStaffSVG` (L693), `buildNotationNoteLabelSVG` (L795), `buildNotationStaffSVG` (L805), `buildNotationMiniStaffSVG` (L950), `buildNotationKnowledgeStaffSVG` (L992)
- **`js/notation-theory.js`** (201 Z.): `notationTheoryTitle` (L4), `notationTheoryHint` (L11), `notationTheoryPrompt` (L20), `notationTheoryLevelLabel` (L27), `notationKeyTonic` (L44), `notationKeyLabel` (L52), `buildNotationTheorySVG` (L172)
- **`js/modulation.js`** (105 Z.): `modulationRelationName` (L9), `modulationLevelLabel` (L15), `modulationDestination` (L23), `modulationChoice` (L29), `modulationChords` (L36), `generateModulation` (L51), `playModulationExample` (L70)
- **`js/phrase-listening.js`** (256 Z.): `isPhraseListeningMode` (L5), `renderPhraseLevels` (L102), `generatePhraseListening` (L122), `syncPhraseHeader` (L182), `buildPhrasePanel` (L188), `playPhraseExample` (L200), `playPhraseSequence` (L220)
- **`js/interval-help.js`** (1254 Z.): `syncIntervalHelpSettingsUI` (L69), `syncIntervalHelpChipUI` (L258), `buildIntervalAnchorMarkerSvgMarkup` (L293), `buildIntervalArcSvgMarkup` (L306), `buildIntervalMiniKeyboardSVG` (L346), `buildIntervalMiniFretboardSVG` (L522), `renderStageIntervalVisual` (L658)
- **`js/tempo-display.js`** (124 Z.): `isTempoBpmDisplayEnabled` (L14), `getTempoStepWord` (L22), `syncTempoPopoverUI` (L59), `syncExerciseTempoUI` (L68), `syncWarmupTempoUI` (L79), `syncTempoDisplaySettingsUI` (L95), `initTempoDisplayControls` (L118)
- **`js/notation-terms.js`** (1305 Z.): `pickNotationTermLang` (L162), `buildNotationMiniStaffLinesSVG` (L222), `buildSegnoGlyphInner` (L231), `buildCodaGlyphInner` (L245), `buildNotationSymbolSVG` (L255), `buildNotationFlowDiagramSVG` (L607), `playNotationTermDemo` (L1024)
- **`js/navigation.js`** (2375 Z.): `stopWaveAnimation` (L7), `openTunerView` (L85), `openMetronomeView` (L90), `openFreeplayView` (L96), `openPianoGuideView` (L102), `openDroneView` (L110), `openCapoView` (L118)
- **`js/lazy-modules.js`** (598 Z.): `isLazyModuleLoaded` (L228), `runLazyModuleInitOnce` (L235), `clearLazyViewStatus` (L253), `loadViewModule` (L259), `renderLazyViewAfterLoad` (L293), `ensureLazyModuleLoaded` (L333), `loadExerciseScripts` (L490)
- **`js/about-window.js`** (891 Z.): `renderAboutModalContent` (L4), `openAboutSubPane` (L67), `openAboutHelp` (L77), `closeAboutHelp` (L81), `closeAboutWhatsNew` (L89), `openAboutFeedback` (L97), `closeAboutFeedback` (L103)
- **`js/home-staff.js`** (407 Z.): `homeStaffMotion` (L43), `clearHomeStaffAnimation` (L51), `observeHomeStaffVisibility` (L57), `deferHomeStaffReflection` (L83), `homeStaffSwing` (L90), `stepHomeStaffReflection` (L95), `renderHomeStaff` (L289)
- **`js/a11y-focus.js`** (277 Z.): `syncPageIdentity` (L58), `openPopupList` (L165), `closePopupList` (L172), `handlePopupListKeys` (L178), `closePopupListAfterTab` (L212), `initKeyShortcutsSetting` (L258), `initA11yFocus` (L271)
- **`js/knowledge-demos.js`** (1467 Z.): `buildMusicalFormSteps` (L26), `buildBluesFormSteps` (L46), `buildMusicHistorySteps` (L63), `buildMusicalGenreSteps` (L132), `buildSongIntervalSteps` (L196), `buildFindingKeySteps` (L223), `buildKodalyDemoSteps` (L244)
- **`js/knowledge-figures.js`** (330 Z.): `registerKnowledgeFigure` (L24), `renderKnowledgeFigureHTML` (L28), `renderKnowledgeFigureControls` (L66), `renderKnowledgeFigureActions` (L80), `buildFigureChordTones` (L187), `buildFigureKeyboardSVG` (L210), `buildFigureStackBrackets` (L278)
- **`js/knowledge-figures-chords.js`** (256 Z.): `CHORD_FIGURE_TRIADS` (L5), `CHORD_LEXICON_SYMBOLS` (L13), `CHORD_FIGURE_INVERSIONS` (L19), `getChordFigureDegrees` (L36), `formatFigureSlash` (L41), `getChordLexiconEntry` (L83), `getChordVoiceLeadingColumns` (L222)
- **`js/knowledge-figures-cadences.js`** (212 Z.): `parseFigureTone` (L38), `getCadenceFigureChordName` (L43), `getCadenceFigureEntry` (L48), `getCadenceFigureColumns` (L52), `playCadenceFigure` (L70), `buildCadenceTensionSVG` (L80), `buildCadenceLoopSVG` (L172)
- **`js/knowledge-figures-lines.js`** (452 Z.): `parseFigureLine` (L11), `getFigureLineOnsets` (L27), `getFigureLineEnd` (L31), `getFigureLineIntervals` (L36), `buildFigureLinesSVG` (L58), `playFigureLines` (L116), `registerLineFigure` (L160)
- **`js/knowledge-figures-scales.js`** (639 Z.): `renderScaleFigureCardHead` (L53), `buildFigureIntervalTone` (L64), `buildFigureRootTone` (L70), `renderIntervalSchemeTableHTML` (L127), `buildFigureWavePairSVG` (L143), `renderIntervalsReferenceHTML` (L268), `buildFigureScaleStairsSVG` (L304)
- **`js/knowledge-figures-keys.js`** (705 Z.): `getFigureKey` (L16), `buildFigureCadence` (L43), `playKeyFigureNotes` (L76), `buildFigureScale` (L103), `buildFigureStaffSVG` (L126), `buildFigureSharedTones` (L171), `buildFigureCircleSVG` (L217)
- **`js/knowledge-figures-rhythm.js`** (383 Z.): `getFigureRowLabelWidth` (L24), `buildFigureBeatGridSVG` (L38), `buildFigureNoteValueGlyph` (L79), `getFigureRhythmTimes` (L100), `playFigureRhythm` (L105), `getFigureListenAction` (L122), `getRhythmMeterBeats` (L129)
- **`js/knowledge-figures-notation.js`** (350 Z.): `buildFigureNotationStaffSVG` (L31), `getFigureStaffNote` (L58), `describeFigureStaff` (L63), `getFigureClefName` (L67), `getFigureClefOptions` (L74), `playFigureNotes` (L91), `buildNotationOctaveSVG` (L145)
- **`js/knowledge-figures-marks.js`** (173 Z.): `MARK_FIGURE_DYNAMIC_LEVELS` (L6), `MARK_FIGURE_SCALE_LEVELS` (L7), `buildFigureToneTraceSVG` (L33), `getMarkFigureRows` (L66), `getMarkFigureRowLabels` (L72), `buildMarkFigureOption` (L81), `getMarkFlowOrder` (L141)
- **`js/knowledge-figures-tablature.js`** (339 Z.): `getTabFigureBeat` (L14), `buildTabNeckSVG` (L37), `buildTabFigureSVG` (L72), `getTabFigureStage` (L77), `playTabFigure` (L84), `getTabFigureNumberBeats` (L114), `buildTabSignCurveSVG` (L233)
- **`js/knowledge-figures-timeline.js`** (127 Z.): `fillFigureText` (L11), `fitFigureFontSize` (L16), `buildFigureTimelineSVG` (L31), `drawFigureStroke` (L77), `buildFigureArrangementLanes` (L91), `playFigureArrangement` (L104), `figureNoteEvents` (L119)
- **`js/knowledge-figures-vocals.js`** (580 Z.): `buildFigureVoicePartials` (L60), `buildFigureOvertonePartials` (L66), `playFigureVoice` (L77), `playFigureChoir` (L154), `buildFigureSpectrumSVG` (L164), `buildVoiceSideLabel` (L198), `buildVoicePathSVG` (L208)
- **`js/knowledge-figures-sing-and-play.js`** (351 Z.): `getSingPlayLine` (L20), `buildSingPlayStrums` (L25), `singPlayVoiceTrack` (L37), `singPlayMelody` (L41), `buildSingPlayStep` (L89), `buildSingPlayDrill` (L151), `buildSingPlayLayers` (L284)
- **`js/knowledge-figures-arranging.js`** (433 Z.): `buildArrangingTracks` (L60), `getArrangingStyle` (L67), `isArrangingRowOn` (L116), `buildArrangingForm` (L120), `getArrangingLayers` (L175), `buildArrangingRegisterSVG` (L246), `buildArrangingDialog` (L290)
- **`js/knowledge-figures-sound.js`** (168 Z.): `buildFigureCurvePath` (L43), `buildFigureFreqAxis` (L56), `buildFigureBeatsSVG` (L71), `buildFigureCentScaleSVG` (L93), `buildFigureFilterSVG` (L132), `startKnowledgeFigureSound` (L148), `playKnowledgeFreqSteps` (L156)
- **`js/knowledge-figures-physics.js`** (327 Z.): `getLocalizedPhysicsReferenceCopy` (L29), `buildPhysicsAirSVG` (L36), `formatPhysicsLength` (L57), `getPhysicsWaveShape` (L99), `buildPhysicsSpectrumSVG` (L109), `getPhysicsOvertones` (L184), `buildPhysicsStringSVG` (L188)
- **`js/knowledge-figures-intonation.js`** (325 Z.): `shiftIntonationHz` (L24), `getIntonationOffsetCents` (L26), `splitFigureButtonLabel` (L31), `playIntonationCueAt` (L36), `playKnowledgeIntonationDemo` (L45), `buildIntonationOffsetsSVG` (L146), `buildIntonationPartialsSVG` (L206)
- **`js/knowledge-figures-production.js`** (768 Z.): `buildProductionMapSVG` (L47), `buildProductionChannelsSVG` (L141), `playProductionChannels` (L195), `playProductionPhaseDemo` (L256), `buildProductionSpeaker` (L278), `buildProductionHead` (L283), `buildProductionTriangleSVG` (L288)
- **`js/guide-figures.js`** (288 Z.): `registerGuideLayout` (L81), `renderGuideBodyHTML` (L85), `renderGuideListHTML` (L96), `renderGuideButtonsHTML` (L104), `buildGuidePill` (L129), `buildGuideBarsSVG` (L137), `buildGuideLead` (L165)
- **`js/guide-figures-harmony.js`** (317 Z.): `getGuideIntervalNames` (L17), `buildGuideIntervalSVG` (L25), `playGuideInterval` (L50), `getGuideIntervalTones` (L94), `buildGuideSymbolSVG` (L131), `getGuideCadenceBars` (L204), `getGuideDegreeValues` (L212)
- **`js/guide-figures-chords.js`** (158 Z.): `GUIDE_CHORD_ROOT` (L5), `getGuideChordTones` (L15), `getGuideInversion` (L22), `buildGuideChordSVG` (L27), `getGuideChordTypes` (L74), `getGuideInversionColumns` (L80), `buildGuideStacksSVG` (L92)
- **`js/guide-figures-scales.js`** (235 Z.): `getGuideSolfegeStep` (L14), `getGuideSolfegeLevel` (L59), `getGuideModeName` (L123), `getGuideModeTones` (L128), `getGuideModeVampSymbols` (L137), `getGuideModeSteps` (L142), `getGuideModeLevel` (L188)
- **`js/guide-figures-rhythm.js`** (462 Z.): `buildGuideMelodySVG` (L14), `getGuideMelodyNote` (L41), `getGuideMelodyChange` (L57), `getGuideMelodyPhrase` (L65), `buildGuideCellsSVG` (L197), `buildGuideGrooveSVG` (L221), `buildGuideTimingSVG` (L324)
- **`js/guide-figures-warmup.js`** (197 Z.): `getGuideWarmupPhaseName` (L15), `buildGuideBreathSVG` (L20), `formatGuideSeconds` (L39), `buildGuideSirenSVG` (L44), `buildGuideContourSVG` (L56), `playGuideWarmupPhase` (L95), `getGuideWarmupRange` (L137)
- **`js/guide-figures-tablature.js`** (129 Z.): `GUIDE_TAB_TASKS` (L7), `GUIDE_TAB_NOTES` (L11), `getGuideTabNames` (L13), `getGuideTabNoteName` (L17), `buildGuideNeckSVG` (L29), `getGuideTabBeats` (L55), `getGuideTabDots` (L91)
- **`js/guide-figures-tab-exercises.js`** (584 Z.): `buildGuideTabSVG` (L9), `getGuideTabX` (L22), `buildGuideTabWordsSVG` (L28), `buildGuideTabContourSVG` (L86), `buildGuideTabSignSVG` (L191), `buildGuideCoverSVG` (L197), `buildGuideTabSignTilesSVG` (L245)
- **`js/guide-figures-notation.js`** (156 Z.): `GUIDE_NOTATION_TASKS` (L6), `GUIDE_NOTATION_PATH` (L12), `getGuideStaffNote` (L17), `getGuideNotationNotes` (L24), `getGuideNotationChordSymbol` (L42), `getGuideNotationLevelNotes` (L100), `getGuideNotationLists` (L135)
- **`js/guide-figures-production.js`** (422 Z.): `playGuideMixes` (L35), `playGuideMixPair` (L55), `playGuideRooms` (L66), `buildGuideMixBlock` (L75), `buildGuideEqSVG` (L82), `buildGuideStageSVG` (L99), `buildGuideDepthSVG` (L122)
- **`js/knowledge-ui.js`** (1608 Z.): `buildKnowledgeSearchSnippet` (L221), `initKnowledgeSearch` (L507), `renderKnowledgeHub` (L532), `renderKnowledgeRefIntervals` (L626), `renderKnowledgeRefChords` (L633), `renderKnowledgeRefCadences` (L683), `renderKnowledgeRefPhysics` (L690)
- **`js/rhythm-wheel.js`** (872 Z.): `getRhythmWheelCurrentLang` (L209), `getRhythmWheelDefaultLabelMode` (L214), `buildRhythmWheelNotationSvg` (L255), `renderRhythmWheelSvg` (L394), `renderRhythmWheelInfoStrip` (L511), `startRhythmWheel` (L684), `stopRhythmWheel` (L720)
- **`js/categories-progress.js`** (1330 Z.): `renderNodeRefreshHint` (L586), `closeCategoryProgressResetPopover` (L1002), `renderCategoryProgressResetDropdown` (L1022), `closeCategoryProgressResetDropdown` (L1047), `renderCategoryProgressResetPopover` (L1078), `syncCategoryProgressResetButton` (L1117), `openCategoryProgressResetPopover` (L1144)
- **`js/categories-notation.js`** (960 Z.): `openTablaturePage` (L31), `renderTabInstrumentSwitchHtml` (L82), `renderTablaturePageHtml` (L100), `buildNotationSectionsCatalog` (L193), `renderNotationDictationLinksHtml` (L371), `renderNotationTypeMenu` (L379), `buildNotationTypeMenuItems` (L393)
- **`js/categories-intervals.js`** (664 Z.): `buildIntervalCategoryCatalog` (L13), `renderDescendingIntervalNote` (L206), `renderIntervalSingSubpage` (L213), `renderIntervalMidiSubpage` (L278), `renderIntervalIntonationSubpage` (L343), `renderIntervalCustomSubpage` (L411), `renderIntervalStandardSubpage` (L587)
- **`js/categories.js`** (2694 Z.): `fitCategoryNodeCircleLabels` (L38), `syncCategoryDetailsUI` (L61), `initCategoryDetailsToggle` (L168), `renderCategoryTypeTile` (L236), `renderCategoryLevelTiles` (L251), `pickCategoryTonalitySectionId` (L301), `renderCategoryTonalitySegment` (L307)
- **`js/categories-quickmix.js`** (451 Z.): `buildAutoQuickMixSequences` (L22), `isAutoQuickMixAllowedInExplorer` (L170), `getCategoryForPracticeNodeKey` (L183), `buildAutoQuickMixRecencyIndex` (L191), `compareAutoQuickMixCandidates` (L221), `getAutoQuickMixSuggestions` (L242), `formatAutoQuickMixDisplay` (L358)
- **`js/generators.js`** (2383 Z.): `generateExercise` (L47), `buildCadenceBarFromVoicing` (L211), `buildCadenceExercise` (L235), `generateCadenceExercise` (L262), `generateCadenceInversionExercise` (L353), `buildCadenceEndingAlternativeKeys` (L476), `generateCadenceEndingExercise` (L500)
- **`js/review-memory.js`** (396 Z.): `pickDueSessionReviewEntry` (L124), `pickSessionReviewKey` (L140), `pickTargetKeyWithSessionReview` (L169), `noteReviewConfusion` (L247), `pickWeightedReviewItem` (L285), `noteSessionReviewAnswer` (L309), `noteNotationReviewAnswer` (L349)
- **`js/root-choice.js`** (408 Z.): `getModesRootSetting` (L10), `resolveModesRootMidi` (L16), `getModesRootDisplayName` (L28), `getModesRootSettingLabel` (L32), `announceMelodicRootChange` (L116), `announceChordRootChange` (L129), `renderModesRootPopover` (L178)
- **`js/notation-generators.js`** (1046 Z.): `pickNotationChordQualityFamily` (L167), `pickNotationChordDistractorRoot` (L186), `buildNotationChordItem` (L234), `pickNotationGrandClef` (L382), `buildNotationGrandMultiEntry` (L402), `pickNotationGrandSingleNote` (L434), `buildNotationGrandDyadItem` (L472)
- **`js/notation-intervals.js`** (206 Z.): `isNotationIntervalMode` (L4), `getNotationIntervalVariant` (L8), `getNotationIntervalTitle` (L13), `getNotationIntervalPrompt` (L17), `getNotationIntervalHint` (L21), `getNotationIntervalLevelLabel` (L25), `playNotationInterval` (L182)
- **`js/entry-editor.js`** (375 Z.): `buildEntryStatusMarkSVG` (L76), `buildEntryValueRow` (L273), `buildEntryPitchRow` (L288), `buildEntryBarSlots` (L305), `buildEntryCheckButton` (L324), `playEntrySingleBar` (L337), `applyDictationPlaybackStatus` (L348)
- **`js/notation-entry.js`** (459 Z.): `notationBuildTitle` (L4), `evaluateNotationEntry` (L63), `renderNotationBuildStage` (L154), `syncNotationEntryControls` (L217), `syncNotationEntrySlots` (L263), `renderNotationEntryControls` (L278), `playNotationEntrySolution` (L434)
- **`js/notation-chord-entry.js`** (110 Z.): `chordEntryTitle` (L4), `chordEntryHint` (L8), `chordEntryLevelLabel` (L13), `chordEntryPool` (L23), `chordEntryTones` (L32), `populateChordEntry` (L40), `evaluateChordEntry` (L85)
- **`js/notation-scale-entry.js`** (404 Z.): `generateScaleEntryExercise` (L136), `evaluateScaleEntry` (L188), `buildScaleEntryStaffSVG` (L229), `renderScaleEntryStage` (L251), `playScaleEntry` (L289), `buildScaleEntryLensSvg` (L326), `playScaleEntryLens` (L336)
- **`js/first-steps.js`** (69 Z.): `FIRST_STEP_LEVELS` (L10), `TONE_ART` (L13), `isFirstStepExercise` (L18), `getToneArtSVG` (L25), `getFirstStepChordFeel` (L30), `FIRST_STEP_TEXTS` (L34), `getFirstStepText` (L65)
- **`js/exercises.js`** (2716 Z.): `applyPianoKeyboardGeometry` (L16), `renderNotationKeyboard` (L53), `renderSolfegeKeyboard` (L138), `buildMelodySlotRhythmHTML` (L280), `syncMelodyHeaderAndPromptUI` (L300), `syncModesPadButton` (L339), `renderModesPadPopover` (L495)
- **`js/melody-staff.js`** (450 Z.): `pickMelodyClef` (L62), `buildMelodyRestGlyphSVG` (L120), `buildMelodyNoteGlyphSVG` (L134), `buildMelodyStaffSVG` (L182), `renderMelodyStaffPanel` (L338), `syncMelodySlotCardUI` (L366), `renderMelodyRhythmPicker` (L373)
- **`js/sing-along.js`** (282 Z.): `getSingAlongHintText` (L8), `isSingAlongTipsEnabled` (L46), `syncSingAlongUI` (L131), `closeSingAlongHint` (L186), `syncSingAlongSettingsControls` (L200), `renderHumPauseStage` (L248), `startHumPause` (L267)
- **`js/glass-controls.js`** (205 Z.): `makeCapsuleLensMap` (L11), `initCapsuleLens` (L40), `initGlassRanges` (L78), `initGlassRangeDragging` (L98), `syncHeadFade` (L124), `initHeadFade` (L129), `initGlassSegments` (L192)
- **`js/exercise-stage.js`** (1377 Z.): `syncExerciseLandscapeDock` (L42), `fitExerciseLayout` (L175), `initExerciseFitObserver` (L350), `announceForScreenReader` (L422), `announceFeedbackLines` (L499), `announceStageFeedback` (L514), `initAnswerFeedbackAnnouncer` (L534)
- **`js/exercise-notation.js`** (1366 Z.): `renderInlineNotationKeyPopover` (L30), `applyInlineNotationKeyMode` (L101), `syncNotationPaceUI` (L185), `syncNotationPaceVisibility` (L207), `syncNotationHeaderUI` (L228), `announceNotationTask` (L373), `renderNotationStaffPanel` (L381)
- **`js/playback.js`** (3180 Z.): `handleAnswer` (L7), `playBlockChordRevealArpeggio` (L80), `playArpeggioChordRevealBlock` (L117), `handleDefaultCorrectAnswer` (L210), `handleDefaultWrongAnswer` (L281), `handleDefaultAnswer` (L309), `playMelodicIntervalPair` (L350)
- **`js/tap-latency.js`** (232 Z.): `clampTapLatencyMs` (L22), `loadTapLatencyExtraMs` (L75), `saveTapLatencyExtraMs` (L89), `renderTapLatencySettings` (L105), `handleTapLatencyPadInput` (L165), `startTapLatencyCalibration` (L187), `initTapLatencySettings` (L215)
- **`js/rhythm-tap.js`** (403 Z.): `renderRhythmTapPad` (L5), `isRhythmTapStartLocked` (L59), `playRhythmTapDemoOnly` (L66), `handleRhythmTapInput` (L141), `showRhythmTapHint` (L250), `finishRhythmTapRound` (L263)
- **`js/listen-only.js`** (428 Z.): `cancelListenOnlyTimers` (L16), `isListenOnlyUnavailable` (L31), `syncListenOnlyUI` (L38), `scheduleListenOnlyStep` (L58), `scheduleNextListenOnlyExercise` (L73), `handleListenOnlyPromptEnded` (L316), `startListenOnlyCycle` (L354)
- **`js/musical-moments.js`** (360 Z.): `getHighestMidiOfPc` (L85), `buildIntervalEchoVoicing` (L90), `buildEchoRun` (L116), `buildIntervalSuccessEcho` (L188), `pickSuccessEchoScene` (L252), `playSuccessEcho` (L298), `initSuccessEcho` (L356)
- **`js/musical-moments-harmony.js`** (177 Z.): `toEchoChord` (L43), `continueEchoChords` (L48), `buildProgressionEcho` (L56), `addProgressionArrival` (L75), `buildCadenceSuccessEcho` (L91), `buildModulationSuccessEcho` (L116), `buildModeSuccessEcho` (L144)
- **`js/musical-moments-melody.js`** (403 Z.): `getMelodyEchoBeatSec` (L69), `buildMelodyEcho` (L246), `pickMelodyEchoFigure` (L341), `buildMelodyPhraseSuccessEcho` (L353), `buildListeningPhraseSuccessEcho` (L380), `buildShadedPhraseEcho` (L386), `buildAuralFeaturesSuccessEcho` (L396)
- **`js/musical-moments-rhythm.js`** (318 Z.): `buildRhythmEcho` (L83), `pickRhythmEchoWay` (L121), `buildMeterEcho` (L136), `buildRiffEcho` (L162), `buildGrooveEcho` (L198), `buildRhythmMeterSuccessEcho` (L267), `buildRhythmGrooveSuccessEcho` (L272)
- **`js/stage-moments.js`** (306 Z.): `noteLevelChange` (L32), `formatLevelChangeLine` (L48), `getLevelChangeLines` (L56), `showLevelChangesToast` (L64), `canShowStageMoment` (L72), `startStageMoment` (L77), `initStageMoments` (L302)
- **`js/musical-moments-mastery.js`** (333 Z.): `toMinorLevelNote` (L242), `getBaseCadenceDegree` (L247), `isMinorIntervalPool` (L252), `getLevelMusicScene` (L258), `buildLevelMusic` (L292), `pickLevelMusicCharacter` (L314), `prepareLevelMusic` (L324)
- **`js/inner-hearing.js`** (252 Z.): `openInnerHearing` (L46), `startInnerHearingTask` (L59), `stopInnerHearingPlayback` (L87), `playInnerHearingTone` (L95), `playInnerHearing` (L101), `renderInnerHearing` (L174), `initInnerHearing` (L224)
- **`js/interval-lesson.js`** (263 Z.): `pickIntervalLessonItem` (L55), `pickIntervalLessonTargets` (L60), `pickIntervalLessonRoot` (L65), `startIntervalLesson` (L71), `openIntervalLessonStep` (L76), `startIntervalLessonTask` (L85), `stopIntervalLessonPlayback` (L119)
- **`js/tutorial-recipes.js`** (3097 Z.): `buildTaperedQuadArcPath` (L12), `buildTutorialStairSvg` (L63), `buildTutorialJourneySvg` (L173), `buildTutorialPulseSvg` (L223), `buildCuratedIntervalDemoExercise` (L274), `buildCuratedCadenceDemoExercise` (L296), `buildCuratedRhythmTapDemoExercise` (L309)
- **`js/notation-melody-entry.js`** (269 Z.): `melodyEntryTitle` (L4), `melodyEntryPrompt` (L8), `melodyEntryHint` (L12), `melodyEntryKeyHint` (L17), `evaluateMelodyEntry` (L115), `renderMelodyEntryStage` (L179), `playMelodyEntry` (L195)
- **`js/notation-rhythm-entry.js`** (1708 Z.): `evaluateRhythmEntry` (L318), `pickRhythmEntryLevelBars` (L394), `generateRhythmEntryExercise` (L481), `playRhythmEntry` (L936), `playRhythmEntrySingleBar` (L1006), `playRhythmEntryMetronome` (L1011), `buildRhythmRestSvg` (L1050)
- **`js/notation-melody-dictation.js`** (2447 Z.): `buildMelodyDictationIntroCadence` (L261), `evaluateMelodyDictation` (L491), `generateWideMelodyDictationDegrees` (L652), `buildMelodyDictationTargetBars` (L698), `pickMelodyDictationExerciseData` (L775), `generateMelodyDictationExercise` (L936), `playMelodyDictation` (L1489)
- **`js/voice-dictation.js`** (504 Z.): `setDictationTonicPlaying` (L16), `showDictationTonicStage` (L21), `getVoiceDictationMeter` (L30), `interpretMelodyBarForPlayback` (L37), `createVoiceDictationScore` (L124), `evaluateVoiceDictation` (L277), `playVoiceDictation` (L404)
- **`js/jazz-harmony.js`** (55 Z.): `JAZZ_VOICING_LEVELS` (L4), `buildJazzVoicing` (L12), `buildJazzVoicingChoices` (L30), `validateJazzVoicings` (L37), `jazzVoicingScore` (L47)
- **`js/jazz-voicings.js`** (277 Z.): `renderJazzVoicingLevels` (L24), `buildJazzExercise` (L49), `generateJazzExercise` (L61), `renderJazzTones` (L78), `renderJazzExercise` (L97), `playJazzVoicing` (L143), `evaluateJazzAnswer` (L169)
- **`js/jazz-progressions.js`** (418 Z.): `buildJazzProgression` (L63), `generateJazzProgression` (L82), `playJazzExample` (L99), `playJazzProgression` (L105), `renderJazzProgressionLevels` (L214), `syncJazzProgression` (L233), `renderJazzProgression` (L250)
- **`js/melody-chords.js`** (614 Z.): `buildMelodyChords` (L126), `generateMelodyChords` (L146), `playMelodyChords` (L258), `renderMelodyChordsLevels` (L406), `syncMelodyChords` (L435), `renderMelodyChords` (L444), `renderMelodyChordsControls` (L496)
- **`js/voice-listening.js`** (1426 Z.): `buildVoiceListeningExerciseFromSpec` (L761), `generateVoiceListeningExercise` (L825), `buildVoiceListeningChoiceSVG` (L840), `handleVoiceListeningPlaybackStatus` (L913), `playVoiceListeningPassage` (L973), `playVoiceListeningCompare` (L995), `playVoiceListeningTonic` (L1015)
- **`js/jazz-phrases.js`** (2336 Z.): `buildJazzPhraseAccompanimentChord` (L514), `buildJazzPhraseExerciseFromSpec` (L699), `generateJazzPhraseExercise` (L826), `playJazzPhrase` (L891), `playJazzPhraseStartNote` (L936), `playJazzPhraseArticleExample` (L949), `evaluateJazzPhraseDraft` (L1246)
- **`js/notation-two-voice.js`** (2204 Z.): `buildTwoVoiceEmptyFixedGrid` (L613), `generateTwoVoiceDictationExercise` (L705), `syncTwoVoiceUI` (L748), `switchTwoVoiceActiveVoice` (L755), `handleTwoVoicePlaybackStatus` (L1310), `playTwoVoicePassage` (L1320), `playTwoVoiceActiveVoiceHelp` (L1352)
- **`js/cadence-dictation.js`** (2102 Z.): `evaluateCadenceDictationSymbol` (L321), `evaluateCadenceDictationVoicePositions` (L369), `evaluateCadenceDictation` (L431), `pickCadenceDictationTemplate` (L567), `generateCadenceDictationExercise` (L638), `syncCadenceDictationEditorCursor` (L649), `handleCadenceDictationPlaybackStatus` (L1009)
- **`js/tab-read.js`** (545 Z.): `buildTabReadExercise` (L122), `generateTabReadExercise` (L135), `renderTabReadPanel` (L242), `renderTabReadStage` (L269), `renderTabReadExercise` (L278), `renderTabReadAnswer` (L293), `playTabReadNote` (L336)
- **`js/tab-phrases.js`** (314 Z.): `parseTabPhrase` (L19), `getTabPhrase` (L120), `getTabPhrasesForLevel` (L125), `getTabBeatMidi` (L136), `getTabSoundKey` (L142), `applyTabErrors` (L246), `pickTabOptionSet` (L297)
- **`js/tab-ear.js`** (597 Z.): `pickTabEarMistake` (L49), `buildTabEarExercise` (L56), `generateTabEarExercise` (L87), `buildTabEarPicture` (L176), `renderTabEarCards` (L187), `renderTabEarNoteButtons` (L208), `renderTabEarAnswer` (L219)
- **`js/tab-symbols.js`** (862 Z.): `pickTabSymbolChoices` (L280), `buildTabSymbolsExercise` (L293), `buildTabSymbolsEarExercise` (L307), `generateTabSymbolsExercise` (L328), `buildTabSymbolPicture` (L401), `buildTabSymbolCode` (L410), `renderTabSymbolsPanel` (L416)
- **`js/tab-chords.js`** (636 Z.): `buildTabChordMovableGrip` (L84), `pickTabChordBrokenChoices` (L134), `pickTabChordBarreChoices` (L147), `pickTabChordChoices` (L159), `pickRandomTabChordItem` (L170), `buildTabChordsExercise` (L174), `generateTabChordsExercise` (L190)
- **`js/tab-input.js`** (220 Z.): `getTabInputFrets` (L27), `getTabInputStringConfig` (L31), `getTabInputKey` (L35), `buildTabInputDot` (L64), `buildTabInputHTML` (L89), `syncTabInput` (L114), `handleTabInputKey` (L141)
- **`js/tab-place.js`** (746 Z.): `buildTabPlaceExercise` (L111), `generateTabPlaceExercise` (L131), `renderTabPlaceAnswer` (L294), `syncTabPlaceFoot` (L319), `renderTabPlaceStage` (L348), `renderTabPlaceExercise` (L362), `playTabPlaceBeats` (L385)
- **`js/tab-dictation.js`** (697 Z.): `buildTabDictationExercise` (L58), `generateTabDictationExercise` (L80), `buildTabDictationSheet` (L227), `syncTabDictationSheet` (L274), `renderTabDictationAnswer` (L306), `syncTabDictationFoot` (L331), `renderTabDictationStage` (L368)
- **`js/tutorial.js`** (3264 Z.): `pickNextGraduatedScaffoldText` (L43), `syncTutorialSettingsControls` (L104), `buildDefaultTutorialMeta` (L359), `syncSingAlongForTutorial` (L487), `renderTutorialCardActions` (L533), `syncExerciseDemoButtonUI` (L624), `stopExerciseTutorial` (L645)
- **`js/profile-dropdowns.js`** (573 Z.): `renderProfileSingleDropdown` (L16), `renderFieldDropdown` (L107), `renderFieldDropdowns` (L123), `closeFieldDropdown` (L135), `renderSettingsLanguageDropdown` (L174), `renderMixCreatorDropdowns` (L222), `buildDropdownChevronSVG` (L428)
- **`js/profile.js`** (2095 Z.): `renderVolumePercent` (L43), `syncMixerSliders` (L51), `applyModeAndLevelFromConfig` (L213), `openQuickMixSettingsFromHome` (L327), `renderHomeQuickMixBar` (L334), `syncHomeQuickMixToggle` (L456), `syncHomeFocusHighlights` (L483)
- **`js/custom-theme-editor.js`** (833 Z.): `renderCustomThemeStorageHint` (L34), `renderCustomThemeSlots` (L48), `renderSettingsCustomThemes` (L91), `applyCustomThemeDraftPreview` (L131), `renderCustomThemeMiniPreview` (L146), `renderCustomThemeContrastReport` (L186), `syncActiveRoleDrawer` (L313)
- **`js/profile-backup.js`** (1067 Z.): `exportUserProfileJSON` (L14), `applyImportedDisplayPrefs` (L109), `initStoragePersistence` (L163), `buildVerifiedProfileBackupJSON` (L250), `saveProfileBackupLocally` (L280), `saveProfileBackupLocallyNow` (L284), `exportUserProfileBackup` (L429)
- **`app.js`** (2269 Z.): `initPwaServiceWorker` (L348), `initKeyboardFocusVisibility` (L470), `handleAudioSessionInterrupted` (L544), `initActivityTracking` (L616), `initProfileControls` (L642), `initBackupControls` (L722), `initHomeAndTabControls` (L777)
- **`js/warmup.js`** (2021 Z.): `syncWarmupBreathLegendActive` (L751), `renderWarmupBreathLegend` (L759), `stopWarmupBreathPhaseTimer` (L839), `startWarmupBreathPhaseTimer` (L846), `stopWarmupSirenAnimation` (L866), `renderWarmupSirenStage` (L889), `startWarmupSirenAnimation` (L946)
- **`js/metronome.js`** (1073 Z.): `syncMetronomeTransportUI` (L104), `startMetronome` (L313), `stopMetronome` (L345), `openMetronomeBpmEditor` (L371), `closeMetronomeBpmEditor` (L382), `renderMetronomeBpmUI` (L453), `handleMetronomeTap` (L511)
- **`js/tuner.js`** (2546 Z.): `applyTunerBandpass` (L131), `buildTunerGauge` (L744), `renderTunerBadges` (L1076), `renderTunerReadout` (L1111), `renderTunerStrings` (L1172), `renderTunerContextRow` (L1202), `syncTunerDisplayModeUI` (L1243)
- **`js/pitch-capture.js`** (410 Z.): `isPitchCaptureRunning` (L54), `isPitchCaptureStarting` (L59), `isPitchCaptureBluetooth` (L63), `setPitchCaptureListener` (L68), `startPitchCapture` (L101), `startPitchCaptureInternal` (L111), `stopPitchCapture` (L285)
- **`js/sing-match.js`** (2052 Z.): `evaluateSungPitch` (L244), `evaluateSungSequence` (L391), `closeSingMatchMicUnattended` (L490), `stopSingMatchCapture` (L497), `startSingMatchRound` (L561), `playSingMatchPrompt` (L715), `applySingHit` (L944)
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
- **`js/midi.js`** (2105 Z.): `evaluateMidiNotationMatch` (L194), `evaluateMidiChordMatch` (L255), `loadMidiPrefs` (L344), `saveMidiPrefs` (L363), `applyMidiLocalControl` (L491), `syncMidiLocalControlState` (L516), `playMidiAppTone` (L531)
- **`js/midi-play.js`** (1874 Z.): `evaluateMidiIntervalAttempt` (L39), `evaluateMidiChordAttempt` (L69), `evaluateMidiScaleStep` (L84), `evaluateMidiScaleExamRun` (L162), `syncMidiDirChip` (L327), `playMidiPlayPrompt` (L340), `playMidiPlaySolution` (L360)
- **`js/haptics.js`** (82 Z.): `cancelExerciseHaptics` (L9), `canVibrateInBrowser` (L15), `playLightImpact` (L19), `setExerciseHaptics` (L29), `initExerciseHaptics` (L39), `canPlayExerciseHaptics` (L53), `playExerciseHaptics` (L62)
- **`js/freeplay.js`** (1415 Z.): `renderFreeplayMiniStaff` (L543), `playFreeplayNotes` (L695), `playFreeplayArpeggio` (L722), `syncFreeplayKeyboardRangeUI` (L872), `renderFreeplayKeyboard` (L925), `handleFreeplayKeyDown` (L1080), `handleFreeplayKeyUp` (L1117)
- **`js/tablature.js`** (543 Z.): `buildTabSVG` (L96), `buildTabRhythm` (L216), `buildTabSign` (L243), `buildTabGripSVG` (L301), `buildTabBendCurve` (L360), `buildTabPitch` (L371), `playTab` (L490)
- **`js/fretboard.js`** (1968 Z.): `applyFretboardScaleRunFocus` (L354), `generateGuitarChordVoicings` (L522), `playFretboardSingleNote` (L844), `playFretboardFrets` (L853), `playFretboardScaleRun` (L924), `playFretboardScaleCompanionChord` (L949), `loadFretboardChordVoicings` (L965)
- **`js/nashville.js`** (581 Z.): `getNashvilleState` (L92), `buildNnsChordNoteNames` (L187), `stopNashvillePlayback` (L205), `playNnsSingleToken` (L219), `renderNashvilleDiagramSVG` (L254), `buildNnsChevronSvg` (L359), `renderNashvilleView` (L363)
- **`js/capo.js`** (269 Z.): `getCapoState` (L13), `bindCapoOutsideClickCloser` (L33), `closeCapoDropdowns` (L43), `renderCapoView` (L57), `bindCapoViewEvents` (L199)
- **`js/drone.js`** (408 Z.): `applyDroneChange` (L142), `stopDroneSession` (L157), `playDroneTargetTone` (L185), `renderDroneRootGrid` (L199), `renderDroneOptionGrids` (L209), `renderDroneTargetGrid` (L231), `syncDroneView` (L248)
- **`js/intonation.js`** (592 Z.): `buildIntonationFrequencies` (L151), `pickIntonationRandomInt` (L166), `pickIntonationChoiceKey` (L173), `generateIntonationExercise` (L185), `playIntonationCueForExercise` (L275), `playIntonationExercise` (L291), `playIntonationReference` (L328)
- **`js/transpose.js`** (741 Z.): `getTransposeInstrumentById` (L258), `getTransposeInstrumentName` (L262), `concertToWrittenPc` (L268), `playTransposeReferencePitch` (L360), `renderTransposeModePills` (L376), `renderTransposeView` (L385), `initTransposeEventListeners` (L657)
- **`js/piano-guide.js`** (1002 Z.): `stopPianoGuideSession` (L78), `renderPianoGuideComparison` (L402), `playPianoGuideSelectedChord` (L430), `playPianoGuideNote` (L447), `playPianoGuideChord` (L461), `playPianoGuideScale` (L487), `renderPianoGuideKeyboard` (L516)
- **`js/piano-comping.js`** (368 Z.): `getPianoCompingBassLine` (L25), `getPianoCompingOpenVoicing` (L31), `getPianoCompingRock` (L33), `buildPianoCompingKeyboardSVG` (L134), `buildPianoCompingRowsHTML` (L181), `buildPianoCompingBarHTML` (L193), `playPianoComping` (L270)
- **`js/welcome-first-sound.js`** (130 Z.): `resetWelcomeFirstSound` (L18), `setWelcomeFirstSoundText` (L25), `renderWelcomeFirstSoundStep` (L34), `stopWelcomeFirstSound` (L78), `playWelcomeFirstSound` (L85), `pressWelcomeFirstSoundDirection` (L115), `bindWelcomeFirstSoundControls` (L126)
- **`js/jsqr.js`** (10101 Z.): `addOrSubtractGF` (L120), `scan` (L330), `jsQR` (L363), `numBetween` (L392), `binarize` (L409), `numBitsDiffering` (L514), `buildFunctionPatternMask` (L571)
- **`js/qr-scanner.js`** (81 Z.): `QR_SCAN_INTERVAL_MS` (L9), `QR_SCAN_SIZE` (L10), `startQrScan` (L15), `readQrFrame` (L52), `stopQrScan` (L62), `endQrScan` (L72)
- **`js/welcome-blocks.js`** (147 Z.): `WELCOME_BLOCK_SOUNDS` (L13), `WELCOME_ART` (L36), `renderWelcomeArt` (L79), `markPlayingWelcomeBlock` (L88), `stopWelcomeBlocks` (L94), `playWelcomeBlockStep` (L101), `playWelcomeBlock` (L117)
- **`js/onboarding.js`** (1186 Z.): `startWelcomeGreeting` (L65), `stopWelcomeSounds` (L127), `syncWelcomeBeginnerUI` (L143), `applyWelcomeFirstExercise` (L189), `renderWelcomeProgress` (L204), `renderWelcomeProfileStep` (L243), `renderWelcomeFocusStep` (L294)
- **`js/exam-setup.js`** (869 Z.): `buildExamCustomFieldsHtml` (L317), `buildExamCustomIntervalControlsHtml` (L332), `buildExamCustomSolfegeControlsHtml` (L340), `renderExamCustomField` (L349), `renderExamCustomControls` (L369), `renderExamCustomIntervalControls` (L374), `renderExamCustomSolfegeControls` (L408)
- **`js/exam.js`** (2380 Z.): `buildExamQuestionPlan` (L10), `buildMixedExamQuestionSpecs` (L52), `applyMixedExamQuestion` (L85), `buildExamDifficultyPlan` (L155), `applyExamLevelSettings` (L171), `saveActiveExamSession` (L238), `loadSavedExamSession` (L274)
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
- **`js/screen-wake.js`** (62 Z.): `SCREEN_WAKE_MAX_MS` (L10), `screenWakeOwners` (L12), `keepScreenAwake` (L17), `syncNativeScreenWake` (L25), `syncScreenWakeLock` (L36), `initScreenWake` (L57)
- **`js/listening-pause.js`** (441 Z.): `noteListeningPausePlayed` (L51), `pickListeningPause` (L69), `buildListeningSession` (L92), `startListeningSession` (L154), `openListeningPause` (L165), `playListeningPause` (L195), `closeListeningPause` (L302)
- **`js/welcome-music.js`** (195 Z.): `WELCOME_MUSIC_ENABLED` (L12), `performWelcomeMusic` (L59), `prepareWelcomeMusic` (L161), `canPlayWelcomeMusic` (L174), `isWelcomeMusicSettled` (L179), `startWelcomeMusic` (L184), `fadeOutWelcomeMusic` (L191)
- **`js/daily-round.js`** (1211 Z.): `noteDailyRoundNewLevel` (L210), `pickDailyRoundPolishTarget` (L221), `pickDailyRoundRefreshTarget` (L292), `pickDailyRoundWarmupTarget` (L331), `pickDailyRoundClosingTarget` (L365), `pickDailyRoundImpulseTarget` (L391), `buildDailyRoundPlan` (L418)
- **`js/practice-mix.js`** (1207 Z.): `applyFullExerciseConfigToState` (L45), `getExerciseModeLocalizedName` (L130), `saveExerciseToProfile` (L259), `applyPracticeMixStepSettings` (L370), `stopPracticeMixTicker` (L397), `startPracticeMixTicker` (L412), `startPracticeMix` (L514)
- **`js/learning-paths.js`** (2025 Z.): `startHomePractice` (L1212), `stopActiveLearningPath` (L1233), `notePathPracticeTime` (L1386), `startPathAfterListening` (L1403), `renderPathDayEnd` (L1423), `noteLearningPathNodeResult` (L1513), `buildLearningPathTile` (L1559)
- **`js/path-check.js`** (264 Z.): `savePathCheckResult` (L46), `notePathCheckPractice` (L59), `buildPathCheckSteps` (L90), `startPathCheck` (L107), `buildPathCheckEntryHtml` (L177), `closePathCheckResult` (L196), `renderPathCheckResult` (L216)
- **`js/path-marks.js`** (150 Z.): `buildPathMarksRowHtml` (L14), `buildPathMarksDots` (L26), `buildPathMarksDaysHtml` (L41), `buildPathMarksRow` (L60), `renderPathMarks` (L73), `openPathMarks` (L140), `initPathMarks` (L145)
- **`js/reminders.js`** (1106 Z.): `noteReminderPracticeToday` (L256), `buildReminderFirstMessages` (L327), `buildReminderNextDayMessages` (L341), `buildReminderExamMessage` (L356), `buildReminderRefreshMessage` (L365), `buildReminderComebackMessages` (L374), `buildReminderFarewellMessage` (L388)
- **`js/home-return.js`** (85 Z.): `HOME_RETURN_ENABLED` (L11), `isHomeReturnActive` (L19), `pickHomeReturnTarget` (L35), `buildHomeReturnPlan` (L44), `renderHomeReturnQuote` (L50), `renderHomeReturnRow` (L65), `initHomeReturn` (L77)
- **`js/android-widgets.js`** (761 Z.): `buildWidgetPaletteFromTokens` (L204), `buildAndroidWidgetThemePalettes` (L253), `buildWidgetContinueSection` (L278), `buildWidgetLearningPathSection` (L319), `buildWidgetDailyRoundSection` (L358), `buildWidgetTrickySection` (L399), `buildWidgetOverviewSection` (L424)
- **`js/homework.js`** (1475 Z.): `generateQrMatrix` (L283), `renderQrCodeSvg` (L390), `buildHomeworkPayloadFromCurrentExercise` (L511), `buildHomeworkPayloadFromMix` (L551), `buildHomeworkPayloadFromSavedExercise` (L567), `buildHomeworkShareUrl` (L743), `renderHomeworkCardChips` (L852)
- **`js/lesson-card.js`** (244 Z.): `noteLessonAnswer` (L20), `buildLessonCard` (L75), `loadLessonCard` (L102), `buildLessonCardHtml` (L133), `renderLessonCardInSummary` (L154), `syncLessonSaveButton` (L163), `renderHomeLessonRow` (L199)
- **`js/web-move.js`** (177 Z.): `getWebMoveRole` (L23), `startWebMoveWaiting` (L35), `startWebMove` (L84), `handleWebMoveMessageOnOldSite` (L97), `saveWebMoveBackup` (L118), `handleWebMoveMessageOnNewSite` (L139), `initWebMove` (L160)
- **`js/app-install.js`** (548 Z.): `loadAppInstallChoice` (L89), `noteAppInstallPractice` (L122), `renderAppInstallAsk` (L183), `renderAppInstallGuide` (L279), `openAppInstallModal` (L311), `openAppInstallGuide` (L334), `openAndroidAppPage` (L340)
- **`js/explorer.js`** (718 Z.): `applyExplorerCategoryNodeFilter` (L187), `syncExplorerHomeCardTexts` (L254), `syncExplorerModeUI` (L265), `saveExplorerPinHash` (L453), `syncExplorerPinDots` (L471), `openExplorerPinModal` (L491), `closeExplorerPinModalToReturn` (L543)
- **`js/sync-merge.js`** (323 Z.): `stableStringify` (L42), `getSyncHash` (L50), `isSyncDefaultEntry` (L66), `readSyncList` (L73), `getSyncMaps` (L87), `setSyncMapEntry` (L93), `applyOneSidedChanges` (L194)
- **`js/device-sync.js`** (790 Z.): `noteDeviceSyncStatsReset` (L126), `noteDeviceSyncInput` (L225), `performDeviceSync` (L277), `handleDeviceSyncVisibility` (L394), `startDeviceSync` (L417), `startDeviceSyncScan` (L467), `stopDeviceSyncScan` (L515)
- **`js/pull-refresh.js`** (839 Z.): `isPullToRefreshView` (L63), `computePullRefreshOffset` (L68), `normalizeWheelDeltaY` (L74), `parseAndroidApkReleaseInfo` (L83), `openAndroidDownloadPage` (L118), `applyPullRefreshViewTransform` (L321), `initPullToRefresh` (L668)
- **`js/settings-share.js`** (689 Z.): `pickCopy` (L261), `applySharedSettings` (L284), `renderSharedSettingsList` (L349), `renderSettingsReceiveModal` (L378), `openSettingsReceiveModal` (L400), `closeSettingsReceiveModal` (L414), `startSettingsShareDraft` (L448)
- **`js/shared-links.js`** (154 Z.): `getOpenInAppUrl` (L22), `renderSharedLinkAppHint` (L33), `openGoLinkFromSystem` (L53), `openSharedLinkFromSystem` (L65), `renderSharedLinksSwitch` (L96), `handleGoLinkHashChange` (L134), `initSharedLinks` (L141)
- **`js/knowledge-bridge.js`** (702 Z.): `buildWhySoundIntervalCard` (L175), `buildWhySoundChordCard` (L209), `buildWhySoundModeCard` (L243), `buildWhySoundCadenceCard` (L323), `buildWhySoundCadenceEndingCard` (L369), `buildWhySoundCard` (L409), `syncWhySoundButton` (L444)
- **`js/why-sound.js`** (723 Z.): `noteWhySoundPick` (L18), `renderWhySoundMeta` (L32), `renderWhySoundCount` (L37), `renderWhySoundText` (L47), `buildWhySoundInversionCard` (L86), `buildWhySoundMeterCard` (L124), `buildWhySoundGrooveCard` (L163)
