// Lauscher • Service Worker (automatisch erzeugt von scripts/build-sw.py – nicht von Hand bearbeiten)
//
// Zwei hash-versionierte Caches:
// - App-Shell (PRECACHE_CACHE_NAME): Core-Code, Styles, aktive Fonts, Standard-Maskottchen & Icons – beim Install
//   nur geänderte/fehlende Hashes nachladen (Delta-Update statt Komplett-Download) und beim Activate aufräumen.
// - Runtime-Assets (RUNTIME_CACHE_NAME): Audio-Samples, HD-/Metal-Maskottchen, Wissens-/Sprachpakete, Rechtstexte
//   & Zusatz-Fonts – Cache-First beim ersten Bedarf unter Inhalts-Hash-Schlüssel.
const CACHE_PREFIX = "lauscher-";
const CACHE_NAME = "lauscher-0.75.0-beta-b95-f92c95bec596";
const PRECACHE_CACHE_NAME = "lauscher-precache";
const RUNTIME_CACHE_NAME = "lauscher-runtime";
const PRECACHE_URLS = [
  "./index.html",
  "./manifest.webmanifest",
  "./imprint.html",
  "./privacy.html",
  "./terms.html",
  "./licenses.html",
  "./css/tokens-themes.css",
  "./css/base-nav-views.css",
  "./css/exercise-stage.css",
  "./css/modals-onboarding.css",
  "./css/rhythm-home-exams.css",
  "./css/tools-exercise-layout.css",
  "./css/tutorials-notation-themes.css",
  "./css/input-landscape-tools.css",
  "./css/account-categories-hubs.css",
  "./css/tablature.css",
  "./css/knowledge-figures.css",
  "./css/knowledge-figures-notation.css",
  "./css/knowledge-figures-timeline.css",
  "./css/guide-figures.css",
  "./css/color-vision.css",
  "./css/tutti-frutti.css",
  "./css/exercise-fit-touch.css",
  "./css/forced-colors.css",
  "./js/mascot-fx.js",
  "./samples/mascot-start-bundle.js",
  "./samples/mascot-bundle.js",
  "./js/icons.js",
  "./js/session-registry.js",
  "./js/phrasing.js",
  "./js/audio-voices.js",
  "./audio.js",
  "./js/audio-demos.js",
  "./js/audio-studio.js",
  "./i18n.js",
  "./i18n/dist/lang-de.js",
  "./i18n/dist/lang-en.js",
  "./knowledge.js",
  "./version.js",
  "./js/music-utils.js",
  "./js/themes-mascot.js",
  "./js/hearing-comparison-plan.js",
  "./js/hearing-comparison-storage.js",
  "./js/catalogs.js",
  "./js/profile-schema.js",
  "./js/instrument-mix.js",
  "./js/achievements.js",
  "./js/practice-stats.js",
  "./js/profile-merge.js",
  "./js/tuner-dsp.js",
  "./js/state.js",
  "./js/notation.js",
  "./js/notation-theory.js",
  "./js/modulation.js",
  "./js/phrase-listening.js",
  "./js/interval-help.js",
  "./js/tempo-display.js",
  "./js/notation-terms.js",
  "./js/navigation.js",
  "./js/lazy-modules.js",
  "./js/about-window.js",
  "./js/home-staff.js",
  "./js/a11y-focus.js",
  "./js/categories-progress.js",
  "./js/categories-notation.js",
  "./js/categories-intervals.js",
  "./js/categories.js",
  "./js/categories-quickmix.js",
  "./js/generators.js",
  "./js/review-memory.js",
  "./js/root-choice.js",
  "./js/notation-generators.js",
  "./js/notation-intervals.js",
  "./js/entry-editor.js",
  "./js/notation-entry.js",
  "./js/notation-chord-entry.js",
  "./js/notation-scale-entry.js",
  "./js/first-steps.js",
  "./js/exercises.js",
  "./js/melody-staff.js",
  "./js/sing-along.js",
  "./js/glass-controls.js",
  "./js/exercise-stage.js",
  "./js/exercise-notation.js",
  "./js/playback.js",
  "./js/tap-latency.js",
  "./js/rhythm-tap.js",
  "./js/listen-only.js",
  "./js/musical-moments.js",
  "./js/musical-moments-harmony.js",
  "./js/musical-moments-melody.js",
  "./js/musical-moments-rhythm.js",
  "./js/stage-moments.js",
  "./js/musical-moments-mastery.js",
  "./js/notation-melody-entry.js",
  "./js/notation-rhythm-entry.js",
  "./js/notation-melody-dictation.js",
  "./js/voice-dictation.js",
  "./js/jazz-harmony.js",
  "./js/jazz-voicings.js",
  "./js/jazz-progressions.js",
  "./js/melody-chords.js",
  "./js/voice-listening.js",
  "./js/jazz-phrases.js",
  "./js/notation-two-voice.js",
  "./js/cadence-dictation.js",
  "./js/tab-read.js",
  "./js/tab-phrases.js",
  "./js/tab-ear.js",
  "./js/tab-symbols.js",
  "./js/tab-chords.js",
  "./js/tab-input.js",
  "./js/tab-place.js",
  "./js/tab-dictation.js",
  "./js/tutorial.js",
  "./js/profile-dropdowns.js",
  "./js/profile.js",
  "./js/profile-backup.js",
  "./app.js",
  "./js/pitch-capture.js",
  "./js/sing-match.js",
  "./js/sing-melody.js",
  "./js/aural.js",
  "./js/sing-voice.js",
  "./js/sing-sight.js",
  "./js/soundstage.js",
  "./js/studio-shared.js",
  "./js/studio-eq.js",
  "./js/studio-balance.js",
  "./js/studio-reverb.js",
  "./js/studio-comp.js",
  "./js/midi.js",
  "./js/midi-play.js",
  "./js/haptics.js",
  "./js/tablature.js",
  "./js/fretboard.js",
  "./js/intonation.js",
  "./js/piano-comping.js",
  "./js/welcome-first-sound.js",
  "./js/onboarding.js",
  "./js/exam-setup.js",
  "./js/exam.js",
  "./js/hearing-comparison.js",
  "./js/practice-insights.js",
  "./js/listening-aid.js",
  "./js/major-minor-break.js",
  "./js/answer-selection.js",
  "./js/musical-encore.js",
  "./js/ending-quiz.js",
  "./js/closing-music-score.js",
  "./js/closing-music-performance.js",
  "./js/closing-music.js",
  "./js/listening-pause-score.js",
  "./js/listening-pause-performance.js",
  "./js/screen-wake.js",
  "./js/listening-pause.js",
  "./js/welcome-music.js",
  "./js/daily-round.js",
  "./js/practice-mix.js",
  "./js/learning-paths.js",
  "./js/path-check.js",
  "./js/path-marks.js",
  "./js/reminders.js",
  "./js/home-return.js",
  "./js/android-widgets.js",
  "./js/homework.js",
  "./js/lesson-card.js",
  "./js/web-move.js",
  "./js/app-install.js",
  "./js/explorer.js",
  "./js/sync-merge.js",
  "./js/device-sync.js",
  "./js/pull-refresh.js",
  "./js/settings-share.js",
  "./js/shared-links.js",
  "./js/knowledge-bridge.js",
  "./js/why-sound.js",
  "./css/fonts/LauscherDisplay/LauscherDisplay-Bold.woff2",
  "./css/fonts/LauscherSans/LauscherSans-Bold.woff2",
  "./css/fonts/LauscherSans/LauscherSans-Medium.woff2",
  "./css/fonts/LauscherSans/LauscherSans-Regular.woff2",
  "./css/fonts/LauscherSans/LauscherSans-SemiBold.woff2",
  "./samples/splash/standard-01.webp",
  "./samples/splash/standard-02.webp",
  "./icons/apple-touch-icon-v3.png",
  "./icons/favicon-32-v3.png",
  "./icons/favicon-64-v3.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-192.png",
  "./icons/icon-maskable-512.png",
  "./icons/shortcut-metronome.png",
  "./icons/shortcut-round.png",
  "./icons/shortcut-tuner.png",
  "./css/icons/app-icon.jpg"
];
// Core-Asset → inhalts-versionierter Cache-Schlüssel (für Delta-Updates ohne Version-Skew)
const PRECACHE_KEYS = {
  "./index.html": "./index.html?h=cd0134995397",
  "./manifest.webmanifest": "./manifest.webmanifest?h=311e4a8efe8f",
  "./imprint.html": "./imprint.html?h=88588356b181",
  "./privacy.html": "./privacy.html?h=7de901cafafc",
  "./terms.html": "./terms.html?h=e39dc3aebea7",
  "./licenses.html": "./licenses.html?h=68431d74234b",
  "./css/tokens-themes.css": "./css/tokens-themes.css?h=1894e4fd6b5d",
  "./css/base-nav-views.css": "./css/base-nav-views.css?h=271bd90de220",
  "./css/exercise-stage.css": "./css/exercise-stage.css?h=51dac80b3f4d",
  "./css/modals-onboarding.css": "./css/modals-onboarding.css?h=972d37a45dd3",
  "./css/rhythm-home-exams.css": "./css/rhythm-home-exams.css?h=3aeb9e2bc599",
  "./css/tools-exercise-layout.css": "./css/tools-exercise-layout.css?h=6d9e6b8c8052",
  "./css/tutorials-notation-themes.css": "./css/tutorials-notation-themes.css?h=299b1f0b5945",
  "./css/input-landscape-tools.css": "./css/input-landscape-tools.css?h=c1ad33b983b4",
  "./css/account-categories-hubs.css": "./css/account-categories-hubs.css?h=b5af0957c565",
  "./css/tablature.css": "./css/tablature.css?h=45e3f0d75160",
  "./css/knowledge-figures.css": "./css/knowledge-figures.css?h=70293505110e",
  "./css/knowledge-figures-notation.css": "./css/knowledge-figures-notation.css?h=7d1909c49f43",
  "./css/knowledge-figures-timeline.css": "./css/knowledge-figures-timeline.css?h=60bcab465a68",
  "./css/guide-figures.css": "./css/guide-figures.css?h=4ed377c7d802",
  "./css/color-vision.css": "./css/color-vision.css?h=3ff2850228b9",
  "./css/tutti-frutti.css": "./css/tutti-frutti.css?h=f81cfdb8df26",
  "./css/exercise-fit-touch.css": "./css/exercise-fit-touch.css?h=7fe9b639df67",
  "./css/forced-colors.css": "./css/forced-colors.css?h=157d69042c27",
  "./js/mascot-fx.js": "./js/mascot-fx.js?h=24cec8a1bb6c",
  "./samples/mascot-start-bundle.js": "./samples/mascot-start-bundle.js?h=da28f216ad5d",
  "./samples/mascot-bundle.js": "./samples/mascot-bundle.js?h=29ffb54b3224",
  "./js/icons.js": "./js/icons.js?h=9f9518fda888",
  "./js/session-registry.js": "./js/session-registry.js?h=84e21c6355f4",
  "./js/phrasing.js": "./js/phrasing.js?h=b29deea6982a",
  "./js/audio-voices.js": "./js/audio-voices.js?h=3e028673fcff",
  "./audio.js": "./audio.js?h=ab26818b3028",
  "./js/audio-demos.js": "./js/audio-demos.js?h=2b181818e341",
  "./js/audio-studio.js": "./js/audio-studio.js?h=4651ac05d288",
  "./i18n.js": "./i18n.js?h=3cc3a1006180",
  "./i18n/dist/lang-de.js": "./i18n/dist/lang-de.js?h=61f0351617a2",
  "./i18n/dist/lang-en.js": "./i18n/dist/lang-en.js?h=ec23685e55e4",
  "./knowledge.js": "./knowledge.js?h=f500dbb11258",
  "./version.js": "./version.js?h=f40c42f3acf9",
  "./js/music-utils.js": "./js/music-utils.js?h=13cf291401c0",
  "./js/themes-mascot.js": "./js/themes-mascot.js?h=11338838b632",
  "./js/hearing-comparison-plan.js": "./js/hearing-comparison-plan.js?h=dab3b6c11d33",
  "./js/hearing-comparison-storage.js": "./js/hearing-comparison-storage.js?h=56c0d3449c87",
  "./js/catalogs.js": "./js/catalogs.js?h=7e12931a263f",
  "./js/profile-schema.js": "./js/profile-schema.js?h=93f33ca697b5",
  "./js/instrument-mix.js": "./js/instrument-mix.js?h=50807fde3b34",
  "./js/achievements.js": "./js/achievements.js?h=a50f480c5050",
  "./js/practice-stats.js": "./js/practice-stats.js?h=17e5c75be672",
  "./js/profile-merge.js": "./js/profile-merge.js?h=b67766e2b640",
  "./js/tuner-dsp.js": "./js/tuner-dsp.js?h=b4fc4e88f17a",
  "./js/state.js": "./js/state.js?h=e6b4201ff20a",
  "./js/notation.js": "./js/notation.js?h=97f892fbc5e8",
  "./js/notation-theory.js": "./js/notation-theory.js?h=ae3a126f2f46",
  "./js/modulation.js": "./js/modulation.js?h=42f5ba651cac",
  "./js/phrase-listening.js": "./js/phrase-listening.js?h=4884c289f5fb",
  "./js/interval-help.js": "./js/interval-help.js?h=32cabd2edbc4",
  "./js/tempo-display.js": "./js/tempo-display.js?h=5b46a5616528",
  "./js/notation-terms.js": "./js/notation-terms.js?h=77c95c1f74b7",
  "./js/navigation.js": "./js/navigation.js?h=501bd97b008d",
  "./js/lazy-modules.js": "./js/lazy-modules.js?h=88dda374ec28",
  "./js/about-window.js": "./js/about-window.js?h=aac83ac11550",
  "./js/home-staff.js": "./js/home-staff.js?h=8e98de927765",
  "./js/a11y-focus.js": "./js/a11y-focus.js?h=58dda94ec24a",
  "./js/categories-progress.js": "./js/categories-progress.js?h=de9ab8d5676d",
  "./js/categories-notation.js": "./js/categories-notation.js?h=ed3a9a819706",
  "./js/categories-intervals.js": "./js/categories-intervals.js?h=a65916bf02db",
  "./js/categories.js": "./js/categories.js?h=713003d18ba9",
  "./js/categories-quickmix.js": "./js/categories-quickmix.js?h=ef63c528b539",
  "./js/generators.js": "./js/generators.js?h=73cd54c52cde",
  "./js/review-memory.js": "./js/review-memory.js?h=1142b9ee674b",
  "./js/root-choice.js": "./js/root-choice.js?h=16367e61ad10",
  "./js/notation-generators.js": "./js/notation-generators.js?h=8fcb470ee964",
  "./js/notation-intervals.js": "./js/notation-intervals.js?h=d90e22cfad97",
  "./js/entry-editor.js": "./js/entry-editor.js?h=948727d9f8a1",
  "./js/notation-entry.js": "./js/notation-entry.js?h=e1ec2d722784",
  "./js/notation-chord-entry.js": "./js/notation-chord-entry.js?h=4ba2e87ca394",
  "./js/notation-scale-entry.js": "./js/notation-scale-entry.js?h=25dbad323d03",
  "./js/first-steps.js": "./js/first-steps.js?h=8e3a3dece33c",
  "./js/exercises.js": "./js/exercises.js?h=9b6f500dc3fd",
  "./js/melody-staff.js": "./js/melody-staff.js?h=5e88d84ca258",
  "./js/sing-along.js": "./js/sing-along.js?h=9122e3e218d9",
  "./js/glass-controls.js": "./js/glass-controls.js?h=14b412d90362",
  "./js/exercise-stage.js": "./js/exercise-stage.js?h=1febe2e51a05",
  "./js/exercise-notation.js": "./js/exercise-notation.js?h=7ac83ef60319",
  "./js/playback.js": "./js/playback.js?h=ada2862bf6f2",
  "./js/tap-latency.js": "./js/tap-latency.js?h=02b0bbf8a91b",
  "./js/rhythm-tap.js": "./js/rhythm-tap.js?h=86f32b30032d",
  "./js/listen-only.js": "./js/listen-only.js?h=5398c73bb105",
  "./js/musical-moments.js": "./js/musical-moments.js?h=ba61b535c76c",
  "./js/musical-moments-harmony.js": "./js/musical-moments-harmony.js?h=230c5e8d301d",
  "./js/musical-moments-melody.js": "./js/musical-moments-melody.js?h=a41432c0d913",
  "./js/musical-moments-rhythm.js": "./js/musical-moments-rhythm.js?h=bf40a9886151",
  "./js/stage-moments.js": "./js/stage-moments.js?h=515be941dd41",
  "./js/musical-moments-mastery.js": "./js/musical-moments-mastery.js?h=765883ae7c56",
  "./js/notation-melody-entry.js": "./js/notation-melody-entry.js?h=a95304a50b15",
  "./js/notation-rhythm-entry.js": "./js/notation-rhythm-entry.js?h=77a94c1e784f",
  "./js/notation-melody-dictation.js": "./js/notation-melody-dictation.js?h=faf2b5600a2a",
  "./js/voice-dictation.js": "./js/voice-dictation.js?h=36c36fba722f",
  "./js/jazz-harmony.js": "./js/jazz-harmony.js?h=819ad52789d3",
  "./js/jazz-voicings.js": "./js/jazz-voicings.js?h=bfe797b08a3b",
  "./js/jazz-progressions.js": "./js/jazz-progressions.js?h=326eae69f573",
  "./js/melody-chords.js": "./js/melody-chords.js?h=004361b6fc9b",
  "./js/voice-listening.js": "./js/voice-listening.js?h=ec99cc0fd51e",
  "./js/jazz-phrases.js": "./js/jazz-phrases.js?h=1d2e0eccb370",
  "./js/notation-two-voice.js": "./js/notation-two-voice.js?h=5ec49625bff2",
  "./js/cadence-dictation.js": "./js/cadence-dictation.js?h=dd1e978f88cb",
  "./js/tab-read.js": "./js/tab-read.js?h=008684a78bd8",
  "./js/tab-phrases.js": "./js/tab-phrases.js?h=c0bc3aa4fc11",
  "./js/tab-ear.js": "./js/tab-ear.js?h=abc91cd3e0b7",
  "./js/tab-symbols.js": "./js/tab-symbols.js?h=ff5ab783a100",
  "./js/tab-chords.js": "./js/tab-chords.js?h=d15927d18b80",
  "./js/tab-input.js": "./js/tab-input.js?h=e8b76b0cfac6",
  "./js/tab-place.js": "./js/tab-place.js?h=a5d552bb9908",
  "./js/tab-dictation.js": "./js/tab-dictation.js?h=2d205a6448ed",
  "./js/tutorial.js": "./js/tutorial.js?h=c7ae28dd795d",
  "./js/profile-dropdowns.js": "./js/profile-dropdowns.js?h=7fc740998a8a",
  "./js/profile.js": "./js/profile.js?h=d5841bd24357",
  "./js/profile-backup.js": "./js/profile-backup.js?h=c787cae480b1",
  "./app.js": "./app.js?h=a5d73f18466f",
  "./js/pitch-capture.js": "./js/pitch-capture.js?h=10c39f58bf00",
  "./js/sing-match.js": "./js/sing-match.js?h=6b4820a4e977",
  "./js/sing-melody.js": "./js/sing-melody.js?h=f0c90207d8a8",
  "./js/aural.js": "./js/aural.js?h=7ad1aff4c0d3",
  "./js/sing-voice.js": "./js/sing-voice.js?h=9f3f5131bb9d",
  "./js/sing-sight.js": "./js/sing-sight.js?h=9b5c21f0e939",
  "./js/soundstage.js": "./js/soundstage.js?h=88a6fee906c9",
  "./js/studio-shared.js": "./js/studio-shared.js?h=32b867033974",
  "./js/studio-eq.js": "./js/studio-eq.js?h=aa347ac38ca4",
  "./js/studio-balance.js": "./js/studio-balance.js?h=96ea550acc00",
  "./js/studio-reverb.js": "./js/studio-reverb.js?h=daf312cd4e24",
  "./js/studio-comp.js": "./js/studio-comp.js?h=b0ccd80e0780",
  "./js/midi.js": "./js/midi.js?h=8159aa669735",
  "./js/midi-play.js": "./js/midi-play.js?h=571737af50a4",
  "./js/haptics.js": "./js/haptics.js?h=9a90d04f5954",
  "./js/tablature.js": "./js/tablature.js?h=b0c2ff33a5c9",
  "./js/fretboard.js": "./js/fretboard.js?h=2e6e0eeb581e",
  "./js/intonation.js": "./js/intonation.js?h=322f303d8731",
  "./js/piano-comping.js": "./js/piano-comping.js?h=b0dbba8de8e2",
  "./js/welcome-first-sound.js": "./js/welcome-first-sound.js?h=21b4a380b7b9",
  "./js/onboarding.js": "./js/onboarding.js?h=75a79277d1fd",
  "./js/exam-setup.js": "./js/exam-setup.js?h=1e7c1705cae9",
  "./js/exam.js": "./js/exam.js?h=263f0f963a5b",
  "./js/hearing-comparison.js": "./js/hearing-comparison.js?h=c6b607f260b2",
  "./js/practice-insights.js": "./js/practice-insights.js?h=52292b7d7af2",
  "./js/listening-aid.js": "./js/listening-aid.js?h=5c19c0b8e6dd",
  "./js/major-minor-break.js": "./js/major-minor-break.js?h=0eb040882296",
  "./js/answer-selection.js": "./js/answer-selection.js?h=98eca680f62b",
  "./js/musical-encore.js": "./js/musical-encore.js?h=0b64c4d1b48a",
  "./js/ending-quiz.js": "./js/ending-quiz.js?h=46d532b36636",
  "./js/closing-music-score.js": "./js/closing-music-score.js?h=3d041f2bdf56",
  "./js/closing-music-performance.js": "./js/closing-music-performance.js?h=72fee5fcabd2",
  "./js/closing-music.js": "./js/closing-music.js?h=7dea480208b0",
  "./js/listening-pause-score.js": "./js/listening-pause-score.js?h=f584adc7d304",
  "./js/listening-pause-performance.js": "./js/listening-pause-performance.js?h=a049d590c88d",
  "./js/screen-wake.js": "./js/screen-wake.js?h=0a919613fc5e",
  "./js/listening-pause.js": "./js/listening-pause.js?h=9a7978c2e060",
  "./js/welcome-music.js": "./js/welcome-music.js?h=64b97874e11e",
  "./js/daily-round.js": "./js/daily-round.js?h=00fafa76b84a",
  "./js/practice-mix.js": "./js/practice-mix.js?h=178e50981f59",
  "./js/learning-paths.js": "./js/learning-paths.js?h=c702e23673d9",
  "./js/path-check.js": "./js/path-check.js?h=fcda5eff852e",
  "./js/path-marks.js": "./js/path-marks.js?h=dfe6365849bd",
  "./js/reminders.js": "./js/reminders.js?h=5184b1259c4e",
  "./js/home-return.js": "./js/home-return.js?h=d5db5f8773c4",
  "./js/android-widgets.js": "./js/android-widgets.js?h=27344e1fa72d",
  "./js/homework.js": "./js/homework.js?h=12d377e878eb",
  "./js/lesson-card.js": "./js/lesson-card.js?h=fb8685415cb8",
  "./js/web-move.js": "./js/web-move.js?h=ba6006210a6b",
  "./js/app-install.js": "./js/app-install.js?h=72a1de00983e",
  "./js/explorer.js": "./js/explorer.js?h=d3cbf5734850",
  "./js/sync-merge.js": "./js/sync-merge.js?h=681ad9d426d9",
  "./js/device-sync.js": "./js/device-sync.js?h=759827fd97da",
  "./js/pull-refresh.js": "./js/pull-refresh.js?h=a59e021c7b34",
  "./js/settings-share.js": "./js/settings-share.js?h=5e92fb262de1",
  "./js/shared-links.js": "./js/shared-links.js?h=5350aedc3a70",
  "./js/knowledge-bridge.js": "./js/knowledge-bridge.js?h=93dcc97e462f",
  "./js/why-sound.js": "./js/why-sound.js?h=0e7bd9128ac5",
  "./css/fonts/LauscherDisplay/LauscherDisplay-Bold.woff2": "./css/fonts/LauscherDisplay/LauscherDisplay-Bold.woff2?h=64453dedce3e",
  "./css/fonts/LauscherSans/LauscherSans-Bold.woff2": "./css/fonts/LauscherSans/LauscherSans-Bold.woff2?h=cd2859d850fb",
  "./css/fonts/LauscherSans/LauscherSans-Medium.woff2": "./css/fonts/LauscherSans/LauscherSans-Medium.woff2?h=256ae6bbe059",
  "./css/fonts/LauscherSans/LauscherSans-Regular.woff2": "./css/fonts/LauscherSans/LauscherSans-Regular.woff2?h=cd0dd1b81b6f",
  "./css/fonts/LauscherSans/LauscherSans-SemiBold.woff2": "./css/fonts/LauscherSans/LauscherSans-SemiBold.woff2?h=1376c8e4a869",
  "./samples/splash/standard-01.webp": "./samples/splash/standard-01.webp?h=6aed7a1c16de",
  "./samples/splash/standard-02.webp": "./samples/splash/standard-02.webp?h=80b9aa8ae156",
  "./icons/apple-touch-icon-v3.png": "./icons/apple-touch-icon-v3.png?h=edbe1444bef6",
  "./icons/favicon-32-v3.png": "./icons/favicon-32-v3.png?h=445a6fb515f0",
  "./icons/favicon-64-v3.png": "./icons/favicon-64-v3.png?h=da256ecfa1dc",
  "./icons/icon-192.png": "./icons/icon-192.png?h=8ba7e736da4c",
  "./icons/icon-512.png": "./icons/icon-512.png?h=41d473aed300",
  "./icons/icon-maskable-192.png": "./icons/icon-maskable-192.png?h=aa954ad0af19",
  "./icons/icon-maskable-512.png": "./icons/icon-maskable-512.png?h=e02ccc9c1c3a",
  "./icons/shortcut-metronome.png": "./icons/shortcut-metronome.png?h=b9de7106d2de",
  "./icons/shortcut-round.png": "./icons/shortcut-round.png?h=60ce0d95693e",
  "./icons/shortcut-tuner.png": "./icons/shortcut-tuner.png?h=fcba019fc750",
  "./css/icons/app-icon.jpg": "./css/icons/app-icon.jpg?h=2cb9e685316c"
};
// Lazy-Asset → dieselbe versionierte URL für HTTP-Abruf und Cache Storage.
// Sonst kann der HTTP-Cache eine ältere Datei für den neuen Schlüssel liefern.
const RUNTIME_CACHE_KEYS = {
  "./samples/mascot-metal-bundle.js": "./samples/mascot-metal-bundle.js?h=36683e5b016f",
  "./samples/mascot-hd-bundle.js": "./samples/mascot-hd-bundle.js?h=dc22a0a6b254",
  "./samples/mascot-metal-hd-bundle.js": "./samples/mascot-metal-hd-bundle.js?h=ae83d4f573c2",
  "./samples/piano-bundle.js": "./samples/piano-bundle.js?h=af6fe2445048",
  "./samples/percussion-bundle.js": "./samples/percussion-bundle.js?h=330c2f47200a",
  "./samples/guitar-bundle.js": "./samples/guitar-bundle.js?h=6aedc8876231",
  "./samples/strings-bundle.js": "./samples/strings-bundle.js?h=c85d47494fa7",
  "./samples/brass-bundle.js": "./samples/brass-bundle.js?h=9ba6b61607ce",
  "./samples/bass-bundle.js": "./samples/bass-bundle.js?h=dd3c982724cd",
  "./samples/voice-bundle.js": "./samples/voice-bundle.js?h=4d8bf0fb66fc",
  "./i18n/dist/lang-fr.js": "./i18n/dist/lang-fr.js?h=21b2686f13c0",
  "./i18n/dist/lang-es.js": "./i18n/dist/lang-es.js?h=49250b6436c3",
  "./i18n/dist/lang-hu.js": "./i18n/dist/lang-hu.js?h=620a77c61ef3",
  "./i18n/dist/lang-it.js": "./i18n/dist/lang-it.js?h=e92951866683",
  "./i18n/dist/lang-nl.js": "./i18n/dist/lang-nl.js?h=45a4bd68beff",
  "./i18n/dist/lang-da.js": "./i18n/dist/lang-da.js?h=ca5c2c8a4fd5",
  "./i18n/dist/lang-no.js": "./i18n/dist/lang-no.js?h=8b773f336532",
  "./i18n/dist/lang-pl.js": "./i18n/dist/lang-pl.js?h=3dda689689c9",
  "./i18n/dist/lang-cs.js": "./i18n/dist/lang-cs.js?h=22456023e690",
  "./i18n/dist/lang-tr.js": "./i18n/dist/lang-tr.js?h=d1d5bbdf202a",
  "./i18n/dist/lang-uk.js": "./i18n/dist/lang-uk.js?h=49f89a97a96b",
  "./i18n/dist/lang-ur.js": "./i18n/dist/lang-ur.js?h=c0940b8e506a",
  "./i18n/dist/lang-ar.js": "./i18n/dist/lang-ar.js?h=8c4375cabf1d",
  "./i18n/dist/lang-sv.js": "./i18n/dist/lang-sv.js?h=7c125f702de0",
  "./i18n/dist/lang-el.js": "./i18n/dist/lang-el.js?h=59d7f8f07d95",
  "./i18n/dist/lang-fi.js": "./i18n/dist/lang-fi.js?h=3ff4e3d7b747",
  "./i18n/dist/lang-pt.js": "./i18n/dist/lang-pt.js?h=5c7b7e887147",
  "./i18n/dist/lang-ja.js": "./i18n/dist/lang-ja.js?h=1f6851ea68f4",
  "./i18n/dist/lang-ko.js": "./i18n/dist/lang-ko.js?h=f7a9aa850c03",
  "./knowledge/dist/knowledge-de.js": "./knowledge/dist/knowledge-de.js?h=b8407f881d8a",
  "./knowledge/dist/knowledge-en.js": "./knowledge/dist/knowledge-en.js?h=a1fb542d8cf1",
  "./knowledge/dist/knowledge-fr.js": "./knowledge/dist/knowledge-fr.js?h=c53e2d9ea65b",
  "./knowledge/dist/knowledge-es.js": "./knowledge/dist/knowledge-es.js?h=e34ff3dc5eab",
  "./knowledge/dist/knowledge-it.js": "./knowledge/dist/knowledge-it.js?h=82d0f9fe35c9",
  "./knowledge/dist/knowledge-nl.js": "./knowledge/dist/knowledge-nl.js?h=1fa3cd19c98f",
  "./knowledge/dist/knowledge-da.js": "./knowledge/dist/knowledge-da.js?h=afea6bc1c13e",
  "./knowledge/dist/knowledge-no.js": "./knowledge/dist/knowledge-no.js?h=ba51e40fcab7",
  "./knowledge/dist/knowledge-pl.js": "./knowledge/dist/knowledge-pl.js?h=129da5ca6b02",
  "./knowledge/dist/knowledge-tr.js": "./knowledge/dist/knowledge-tr.js?h=62a7f6fb2731",
  "./knowledge/dist/knowledge-uk.js": "./knowledge/dist/knowledge-uk.js?h=cb0ea93a9ea5",
  "./knowledge/dist/knowledge-ur.js": "./knowledge/dist/knowledge-ur.js?h=6a7ffaa4cf53",
  "./knowledge/dist/knowledge-ar.js": "./knowledge/dist/knowledge-ar.js?h=70fd4973af62",
  "./knowledge/dist/knowledge-sv.js": "./knowledge/dist/knowledge-sv.js?h=ff7ff640bf44",
  "./knowledge/dist/knowledge-el.js": "./knowledge/dist/knowledge-el.js?h=f966d374c766",
  "./knowledge/dist/knowledge-fi.js": "./knowledge/dist/knowledge-fi.js?h=de994fdf7c71",
  "./knowledge/dist/knowledge-pt.js": "./knowledge/dist/knowledge-pt.js?h=906f07155013",
  "./knowledge/dist/knowledge-ja.js": "./knowledge/dist/knowledge-ja.js?h=7a20f72273b8",
  "./knowledge/dist/knowledge-cs.js": "./knowledge/dist/knowledge-cs.js?h=e7e3b6cb81d2",
  "./knowledge/dist/knowledge-ko.js": "./knowledge/dist/knowledge-ko.js?h=8bfa3c54d862",
  "./knowledge/dist/knowledge-hu.js": "./knowledge/dist/knowledge-hu.js?h=c57d4ab617bf",
  "./legal.js": "./legal.js?h=5fa98d5e08fe",
  "./js/whats-new.js": "./js/whats-new.js?h=a77eb0c12737&v=2",
  "./js/knowledge-demos.js": "./js/knowledge-demos.js?h=dda3f55f0063&v=2",
  "./js/knowledge-figures.js": "./js/knowledge-figures.js?h=b9d903b32d75&v=2",
  "./js/knowledge-figures-chords.js": "./js/knowledge-figures-chords.js?h=8f802705a714&v=2",
  "./js/knowledge-figures-cadences.js": "./js/knowledge-figures-cadences.js?h=a9a70bcfe185&v=2",
  "./js/knowledge-figures-lines.js": "./js/knowledge-figures-lines.js?h=d44071e44bc2&v=2",
  "./js/knowledge-figures-scales.js": "./js/knowledge-figures-scales.js?h=9f2bd2c8a08a&v=2",
  "./js/knowledge-figures-keys.js": "./js/knowledge-figures-keys.js?h=418cd1333c47&v=2",
  "./js/knowledge-figures-rhythm.js": "./js/knowledge-figures-rhythm.js?h=1d65a8dc184a&v=2",
  "./js/knowledge-figures-notation.js": "./js/knowledge-figures-notation.js?h=b3179820679e&v=2",
  "./js/knowledge-figures-marks.js": "./js/knowledge-figures-marks.js?h=25ef5d2e62a8&v=2",
  "./js/knowledge-figures-tablature.js": "./js/knowledge-figures-tablature.js?h=4e9c38664a20&v=2",
  "./js/knowledge-figures-timeline.js": "./js/knowledge-figures-timeline.js?h=8734966c2e9f&v=2",
  "./js/knowledge-figures-vocals.js": "./js/knowledge-figures-vocals.js?h=926a3cc1d398&v=2",
  "./js/knowledge-figures-sing-and-play.js": "./js/knowledge-figures-sing-and-play.js?h=29fac85b4996&v=2",
  "./js/knowledge-figures-arranging.js": "./js/knowledge-figures-arranging.js?h=c3a03a18827d&v=2",
  "./js/knowledge-figures-sound.js": "./js/knowledge-figures-sound.js?h=fa4e6280052b&v=2",
  "./js/knowledge-figures-physics.js": "./js/knowledge-figures-physics.js?h=ff8564aaf810&v=2",
  "./js/knowledge-figures-intonation.js": "./js/knowledge-figures-intonation.js?h=c9befbacd4c3&v=2",
  "./js/knowledge-figures-production.js": "./js/knowledge-figures-production.js?h=9a85887fce02&v=2",
  "./js/guide-figures.js": "./js/guide-figures.js?h=8c4c264ae3cb&v=2",
  "./js/guide-figures-harmony.js": "./js/guide-figures-harmony.js?h=9f79a69a0fb5&v=2",
  "./js/guide-figures-chords.js": "./js/guide-figures-chords.js?h=fa827823b430&v=2",
  "./js/guide-figures-scales.js": "./js/guide-figures-scales.js?h=d0bf9cbc1b8e&v=2",
  "./js/guide-figures-rhythm.js": "./js/guide-figures-rhythm.js?h=dab812ba4f51&v=2",
  "./js/guide-figures-warmup.js": "./js/guide-figures-warmup.js?h=0b47a1eb0039&v=2",
  "./js/guide-figures-tablature.js": "./js/guide-figures-tablature.js?h=ecaf16274cb8&v=2",
  "./js/guide-figures-tab-exercises.js": "./js/guide-figures-tab-exercises.js?h=fddb44209e51&v=2",
  "./js/guide-figures-notation.js": "./js/guide-figures-notation.js?h=ae0dc2f8f6b2&v=2",
  "./js/guide-figures-production.js": "./js/guide-figures-production.js?h=8c202c385270&v=2",
  "./js/knowledge-ui.js": "./js/knowledge-ui.js?h=5dbb8b9704a0&v=2",
  "./js/rhythm-wheel.js": "./js/rhythm-wheel.js?h=86f3233dbeed&v=2",
  "./js/inner-hearing.js": "./js/inner-hearing.js?h=1cfceb80300b&v=2",
  "./js/interval-lesson.js": "./js/interval-lesson.js?h=6d1839684044&v=2",
  "./js/tutorial-recipes.js": "./js/tutorial-recipes.js?h=e94817eaad19&v=2",
  "./js/custom-theme-editor.js": "./js/custom-theme-editor.js?h=24bcc95a020d&v=2",
  "./js/warmup.js": "./js/warmup.js?h=31b08ec6dd2c&v=2",
  "./js/metronome.js": "./js/metronome.js?h=f3dea4d4d57b&v=2",
  "./js/tuner.js": "./js/tuner.js?h=dd7b3518dc12&v=2",
  "./js/freeplay.js": "./js/freeplay.js?h=d9f64658c05e&v=2",
  "./js/nashville.js": "./js/nashville.js?h=d0d4b679b38e&v=2",
  "./js/capo.js": "./js/capo.js?h=bac24eda82df&v=2",
  "./js/drone.js": "./js/drone.js?h=c34a96d9d38d&v=2",
  "./js/transpose.js": "./js/transpose.js?h=0f1f4c477626&v=2",
  "./js/piano-guide.js": "./js/piano-guide.js?h=b6e6468f8f1c&v=2",
  "./js/jsqr.js": "./js/jsqr.js?h=583b6350023b&v=2",
  "./js/qr-scanner.js": "./js/qr-scanner.js?h=6ef2051ccbb2&v=2",
  "./js/welcome-blocks.js": "./js/welcome-blocks.js?h=2075f850f0eb&v=2",
  "./js/exam-review.js": "./js/exam-review.js?h=c2eec8ed7a4f&v=2",
  "./css/fonts/LauscherSans/LauscherSans-Bold-cyrillic.woff2": "./css/fonts/LauscherSans/LauscherSans-Bold-cyrillic.woff2?h=b7b7599f9313",
  "./css/fonts/LauscherSans/LauscherSans-Bold-ext.woff2": "./css/fonts/LauscherSans/LauscherSans-Bold-ext.woff2?h=7c7a058af43e",
  "./css/fonts/LauscherSans/LauscherSans-BoldItalic-cyrillic.woff2": "./css/fonts/LauscherSans/LauscherSans-BoldItalic-cyrillic.woff2?h=9d508fa6b267",
  "./css/fonts/LauscherSans/LauscherSans-BoldItalic-ext.woff2": "./css/fonts/LauscherSans/LauscherSans-BoldItalic-ext.woff2?h=f14bd52b836e",
  "./css/fonts/LauscherSans/LauscherSans-BoldItalic.woff2": "./css/fonts/LauscherSans/LauscherSans-BoldItalic.woff2?h=9716f00929aa",
  "./css/fonts/LauscherSans/LauscherSans-CyrName-Bold.woff2": "./css/fonts/LauscherSans/LauscherSans-CyrName-Bold.woff2?h=969a4aa2e81a",
  "./css/fonts/LauscherSans/LauscherSans-CyrName-Regular.woff2": "./css/fonts/LauscherSans/LauscherSans-CyrName-Regular.woff2?h=62a9a7027d9c",
  "./css/fonts/LauscherSans/LauscherSans-Italic-cyrillic.woff2": "./css/fonts/LauscherSans/LauscherSans-Italic-cyrillic.woff2?h=bd5e4c464ef8",
  "./css/fonts/LauscherSans/LauscherSans-Italic-ext.woff2": "./css/fonts/LauscherSans/LauscherSans-Italic-ext.woff2?h=7c176b343d19",
  "./css/fonts/LauscherSans/LauscherSans-Italic.woff2": "./css/fonts/LauscherSans/LauscherSans-Italic.woff2?h=e4e44800abe2",
  "./css/fonts/LauscherSans/LauscherSans-Medium-cyrillic.woff2": "./css/fonts/LauscherSans/LauscherSans-Medium-cyrillic.woff2?h=5ffd9d4c611c",
  "./css/fonts/LauscherSans/LauscherSans-Medium-ext.woff2": "./css/fonts/LauscherSans/LauscherSans-Medium-ext.woff2?h=ff8a95bdbb66",
  "./css/fonts/LauscherSans/LauscherSans-MediumItalic-cyrillic.woff2": "./css/fonts/LauscherSans/LauscherSans-MediumItalic-cyrillic.woff2?h=07d6d2efabd1",
  "./css/fonts/LauscherSans/LauscherSans-MediumItalic-ext.woff2": "./css/fonts/LauscherSans/LauscherSans-MediumItalic-ext.woff2?h=cd9a8416c7f6",
  "./css/fonts/LauscherSans/LauscherSans-MediumItalic.woff2": "./css/fonts/LauscherSans/LauscherSans-MediumItalic.woff2?h=f0e306477168",
  "./css/fonts/LauscherSans/LauscherSans-Regular-cyrillic.woff2": "./css/fonts/LauscherSans/LauscherSans-Regular-cyrillic.woff2?h=96dee3d58e4a",
  "./css/fonts/LauscherSans/LauscherSans-Regular-ext.woff2": "./css/fonts/LauscherSans/LauscherSans-Regular-ext.woff2?h=ac5fde74fa0e",
  "./css/fonts/LauscherSans/LauscherSans-SemiBold-cyrillic.woff2": "./css/fonts/LauscherSans/LauscherSans-SemiBold-cyrillic.woff2?h=67ba4f43b2b0",
  "./css/fonts/LauscherSans/LauscherSans-SemiBold-ext.woff2": "./css/fonts/LauscherSans/LauscherSans-SemiBold-ext.woff2?h=ee5503256ffa",
  "./css/fonts/LauscherSans/LauscherSans-SemiBoldItalic-cyrillic.woff2": "./css/fonts/LauscherSans/LauscherSans-SemiBoldItalic-cyrillic.woff2?h=a941dc39f5fe",
  "./css/fonts/LauscherSans/LauscherSans-SemiBoldItalic-ext.woff2": "./css/fonts/LauscherSans/LauscherSans-SemiBoldItalic-ext.woff2?h=cb55c397f2a2",
  "./css/fonts/LauscherSans/LauscherSans-SemiBoldItalic.woff2": "./css/fonts/LauscherSans/LauscherSans-SemiBoldItalic.woff2?h=70bc6fd9ff15",
  "./css/fonts/LauscherSansGreek/LauscherSansGreek-Italic.woff2": "./css/fonts/LauscherSansGreek/LauscherSansGreek-Italic.woff2?h=23a5a0a84754",
  "./css/fonts/LauscherSansGreek/LauscherSansGreek-Name.woff2": "./css/fonts/LauscherSansGreek/LauscherSansGreek-Name.woff2?h=95f851f51bbb",
  "./css/fonts/LauscherSansGreek/LauscherSansGreek.woff2": "./css/fonts/LauscherSansGreek/LauscherSansGreek.woff2?h=cf1a16a566fd",
  "./css/fonts/LauscherSansJP/LauscherSansJP-Bold.woff2": "./css/fonts/LauscherSansJP/LauscherSansJP-Bold.woff2?h=472621b79d69",
  "./css/fonts/LauscherSansJP/LauscherSansJP-Medium.woff2": "./css/fonts/LauscherSansJP/LauscherSansJP-Medium.woff2?h=8222a44746af",
  "./css/fonts/LauscherSansJP/LauscherSansJP-Name-Bold.woff2": "./css/fonts/LauscherSansJP/LauscherSansJP-Name-Bold.woff2?h=6136cb18bb87",
  "./css/fonts/LauscherSansJP/LauscherSansJP-Name-Medium.woff2": "./css/fonts/LauscherSansJP/LauscherSansJP-Name-Medium.woff2?h=f7aad0f7ce87",
  "./css/fonts/LauscherSansKR/LauscherSansKR-Bold.woff2": "./css/fonts/LauscherSansKR/LauscherSansKR-Bold.woff2?h=09699a95330a",
  "./css/fonts/LauscherSansKR/LauscherSansKR-Name-Bold.woff2": "./css/fonts/LauscherSansKR/LauscherSansKR-Name-Bold.woff2?h=89224493b7df",
  "./css/fonts/LauscherSansKR/LauscherSansKR-Name-Regular.woff2": "./css/fonts/LauscherSansKR/LauscherSansKR-Name-Regular.woff2?h=65139f0696a7",
  "./css/fonts/LauscherSansKR/LauscherSansKR-Regular.woff2": "./css/fonts/LauscherSansKR/LauscherSansKR-Regular.woff2?h=5e47ae7e5aa2",
  "./samples/splash/metal-01.webp": "./samples/splash/metal-01.webp?h=8860fa40c8c2",
  "./samples/splash/metal-02.webp": "./samples/splash/metal-02.webp?h=a9a3f1f5f31d"
};

const PRECACHE_KEY_BY_HREF = new Map(
  Object.entries(PRECACHE_KEYS).map(([url, key]) => [new URL(url, self.location).href, key])
);
if (PRECACHE_KEYS["./index.html"]) {
  PRECACHE_KEY_BY_HREF.set(new URL("./", self.location).href, PRECACHE_KEYS["./index.html"]);
}

const RUNTIME_KEY_BY_HREF = new Map(
  Object.entries(RUNTIME_CACHE_KEYS).map(([url, key]) => [new URL(url, self.location).href, key])
);

// Seiten, die immer frisch aus dem Netz kommen (Android-Download, Lehrkräfte). Ohne Netz erscheint die App.
const ONLINE_PAGE_HREFS = new Set(["./android", "./android.html", "./en/android", "./lehrkraefte", "./teachers", "./teachers.html", "./en/teachers", "./entdecken", "./discover.html", "./en/discover", "./en/imprint", "./en/privacy", "./en/terms", "./en/licenses", "./404.html", "./robots.txt", "./sitemap.xml", "./llms.txt", "./share-preview.jpg", "./share-preview-teachers.jpg", "./share-preview-android.jpg", "./share-preview-discover.jpg", "./share-preview-knowledge.jpg"].map((url) => new URL(url, self.location).href));
// Wissensartikel als Seiten (/wissen/…, /knowledge/…), ebenso
const KNOWLEDGE_PAGE_HREFS = ["./wissen", "./knowledge", "./nachschlagewerk", "./en/reference", "./werkzeuge", "./en/tools", "./ueben", "./en/practice", "./en/knowledge", "./fr/knowledge", "./es/knowledge", "./it/knowledge", "./nl/knowledge", "./da/knowledge", "./no/knowledge", "./pl/knowledge", "./cs/knowledge", "./hu/knowledge", "./sv/knowledge", "./tr/knowledge", "./el/knowledge", "./fi/knowledge", "./pt/knowledge", "./ja/knowledge", "./ko/knowledge", "./uk/knowledge", "./ur/knowledge", "./ar/knowledge"].map((url) => new URL(url, self.location).href);
// Mit Schrägstrich am Ende (/lehrkraefte/) leitet erst der Server um, deshalb auch diese Adressen dorthin lassen
const isOnlinePage = (address) => {
  const href = address.replace(/\/+$/, "");
  return ONLINE_PAGE_HREFS.has(href) || KNOWLEDGE_PAGE_HREFS.some((page) => href === page || href.startsWith(`${page}/`));
};
// Die APK lädt der Browser selbst. Sonst käme beim Antippen die App statt der Datei.
const DOWNLOADS_HREF = new URL("./android/", self.location).href;

async function runQueue(items, concurrency, task) {
  const queue = items.slice();
  const worker = async () => {
    while (queue.length > 0) await task(queue.shift());
  };
  await Promise.all(Array.from({ length: Math.min(concurrency, queue.length) }, worker));
}

async function fetchForCache(url) {
  const response = await fetch(new Request(url, { cache: "reload" }));
  if (!response.ok) throw new Error(`Precache fehlgeschlagen (${response.status}): ${url}`);
  return response;
}

// Die Seite hat die Datei gerade ohne Hash geladen: In Chrome und Firefox liegt sie unter derselben Adresse noch im
// HTTP-Cache, große Klänge kommen so nicht zweimal aus dem Netz. Gilt nur, wenn der Inhalt zum Hash passt, sonst null.
async function refetchLoadedFile(rel, runtimeKey) {
  const response = await fetch(rel, { cache: "force-cache" });
  if (!response.ok) return null;
  const digest = await crypto.subtle.digest("SHA-256", await response.clone().arrayBuffer());
  const hash = [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  return hash.slice(0, 12) === new URL(runtimeKey, self.location).searchParams.get("h") ? response : null;
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const precache = await caches.open(PRECACHE_CACHE_NAME);
    const entries = Object.entries(PRECACHE_KEYS);
    await runQueue(entries, 6, async ([url, versionedKey]) => {
      const existing = await precache.match(versionedKey);
      if (existing) return;
      await precache.put(versionedKey, await fetchForCache(url));
    });
    // Version-Skew vermeiden: nur sofort aktivieren, wenn keine offenen Fenster auf einer älteren Version laufen
    const openClients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    if (openClients.length === 0) {
      await self.skipWaiting();
    }
  })());
});

const RELOAD_ANSWER_MS = 1000;

/** Fragt ein Fenster (app.js, CAN_RELOAD). Ohne Antwort ist es eingefroren oder noch auf einer Fassung ohne diese Frage: kein Grund zu warten */
function canReloadWindow(client) {
  return new Promise((resolve) => {
    const channel = new MessageChannel();
    const timer = setTimeout(() => resolve(true), RELOAD_ANSWER_MS);
    channel.port1.onmessage = (answer) => {
      clearTimeout(timer);
      resolve(answer.data !== false);
    };
    client.postMessage({ type: "CAN_RELOAD" }, [channel.port2]);
  });
}

async function hasVisibleWindow() {
  const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
  return windows.some((client) => client.visibilityState === "visible");
}

self.addEventListener("message", (event) => {
  if (!event.data) return;
  if (event.data.type === "SKIP_WAITING") {
    // Mit onlyIfHidden (tryActivatePendingPwaUpdate, app.js) nie aktivieren, solange irgendein Fenster sichtbar ist
    event.waitUntil((async () => {
      if (event.data.onlyIfHidden) {
        if (await hasVisibleWindow()) return;
        const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
        // Alle Fenster laden neu: Steckt ein anderes mitten in Übung, Prüfung oder Bearbeitung, wartet die neue Fassung weiter
        const others = windows.filter((client) => client.id !== event.source?.id);
        if (!(await Promise.all(others.map(canReloadWindow))).every(Boolean)) return;
        if (others.length && await hasVisibleWindow()) return;
      }
      await self.skipWaiting();
    })());
    return;
  }
  if (event.data.type === "WARM_RUNTIME" && Array.isArray(event.data.urls)) {
    const urls = [...new Set(event.data.urls)].filter((rel) => typeof rel === "string" && RUNTIME_CACHE_KEYS[rel]);
    event.waitUntil((async () => {
      const runtime = await caches.open(RUNTIME_CACHE_NAME);
      for (const rel of urls) {
        const runtimeKey = RUNTIME_CACHE_KEYS[rel];
        if (await runtime.match(runtimeKey)) continue;
        try {
          const response = (event.data.loaded && await refetchLoadedFile(rel, runtimeKey)) || await fetch(runtimeKey);
          if (response && response.ok) await runtime.put(runtimeKey, response);
        } catch (_) {}
      }
    })());
  }
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((key) => key.startsWith(CACHE_PREFIX) && key !== PRECACHE_CACHE_NAME && key !== RUNTIME_CACHE_NAME)
        .map((key) => caches.delete(key))
    );
    // Veraltete Precache- und Runtime-Asset-Versionen entfernen
    const pruneCache = async (cacheName, keyMap) => {
      const cache = await caches.open(cacheName);
      const wanted = new Set(Object.values(keyMap).map((key) => new URL(key, self.location).href));
      const entries = await cache.keys();
      await Promise.all(
        entries
          .filter((req) => !wanted.has(new URL(req.url, self.location).href))
          .map((req) => cache.delete(req))
      );
    };
    await Promise.all([
      pruneCache(PRECACHE_CACHE_NAME, PRECACHE_KEYS),
      pruneCache(RUNTIME_CACHE_NAME, RUNTIME_CACHE_KEYS)
    ]);
  })());
});

// Wartet beim Öffnen oder Neuladen schon eine neue Fassung, bekommt die Seite gleich diese: Der Browser löst diesen Worker sonst
// mitten im Laden ab, dann fehlen Dateien und offline bleibt die App leer. Die Zwischenseite lädt neu, sobald der neue übernommen hat.
const HANDOVER_PAGE = `<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="color-scheme" content="light dark"><script>
  var go = function () { go = function () {}; location.reload(); };
  navigator.serviceWorker.addEventListener("controllerchange", function () { go(); });
  setTimeout(function () { go(); }, 600);
</script></head><body></body></html>`;
const HANDOVER_MAX_TRIES = 3; // danach lieber die bisherige Fassung als eine leere Seite
let handoverTries = 0;

async function takeHandover() {
  const waiting = self.registration?.waiting;
  if (!waiting && self.serviceWorker?.state !== "redundant") return null;
  if (handoverTries >= HANDOVER_MAX_TRIES) return null;
  if (waiting) {
    // Ein sichtbares Fenster ist die neu ladende Seite selbst. Ein verdecktes ist ein anderer Tab, der nicht mit neu laden soll.
    const windows = await self.clients.matchAll({ type: "window" });
    if (windows.length > 1 || windows.some((client) => client.visibilityState !== "visible")) return null;
    waiting.postMessage({ type: "SKIP_WAITING" });
  }
  handoverTries += 1;
  return new Response(HANDOVER_PAGE, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const hrefNoQuery = url.origin + url.pathname;
  if (hrefNoQuery.startsWith(DOWNLOADS_HREF)) return;

  if (request.mode === "navigate") {
    if (isOnlinePage(hrefNoQuery)) {
      event.respondWith(fetch(request).catch(async () => {
        const precache = await caches.open(PRECACHE_CACHE_NAME);
        return (await precache.match(PRECACHE_KEYS["./index.html"])) || Response.error();
      }));
      return;
    }
    const navKey = PRECACHE_KEY_BY_HREF.get(hrefNoQuery) || PRECACHE_KEYS["./index.html"];
    event.respondWith(
      takeHandover().catch(() => null).then((handover) => handover || caches.open(PRECACHE_CACHE_NAME).then((precache) =>
        (navKey ? precache.match(navKey) : Promise.resolve(null)).then((cached) => {
          if (cached) return cached;
          const indexKey = PRECACHE_KEYS["./index.html"];
          return (indexKey ? precache.match(indexKey) : Promise.resolve(null))
            .then((indexCached) => indexCached || fetch(request));
        })
      ))
    );
    return;
  }

  const precacheKey = PRECACHE_KEY_BY_HREF.get(hrefNoQuery);
  if (precacheKey) {
    event.respondWith(
      caches.open(PRECACHE_CACHE_NAME).then((precache) =>
        precache.match(precacheKey).then((cached) => cached || fetch(request))
      )
    );
    return;
  }

  const runtimeKey = RUNTIME_KEY_BY_HREF.get(hrefNoQuery);
  if (runtimeKey) {
    event.respondWith((async () => {
      const runtime = await caches.open(RUNTIME_CACHE_NAME);
      const cached = await runtime.match(runtimeKey);
      if (cached) return cached;
      const response = await fetch(runtimeKey);
      if (response && response.ok) {
        runtime.put(runtimeKey, response.clone()).catch(() => {});
      }
      return response;
    })());
    return;
  }

  event.respondWith(fetch(request));
});
