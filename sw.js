// Lauscher • Service Worker (automatisch erzeugt von scripts/build-sw.py – nicht von Hand bearbeiten)
//
// Zwei hash-versionierte Caches:
// - App-Shell (PRECACHE_CACHE_NAME): Core-Code, Styles, aktive Fonts, Standard-Maskottchen & Icons – beim Install
//   nur geänderte/fehlende Hashes nachladen (Delta-Update statt Komplett-Download) und beim Activate aufräumen.
// - Runtime-Assets (RUNTIME_CACHE_NAME): Audio-Samples, HD-/Metal-Maskottchen, Wissens-/Sprachpakete, Rechtstexte
//   & Zusatz-Fonts – Cache-First beim ersten Bedarf unter Inhalts-Hash-Schlüssel.
const CACHE_PREFIX = "lauscher-";
const CACHE_NAME = "lauscher-0.62.0-beta-b81-c32228cad687";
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
  "./css/color-vision.css",
  "./css/exercise-fit-touch.css",
  "./css/forced-colors.css",
  "./samples/mascot-splash-bundle.js",
  "./js/mascot-fx.js",
  "./samples/mascot-bundle.js",
  "./js/icons.js",
  "./audio.js",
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
  "./js/achievements.js",
  "./js/practice-stats.js",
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
  "./js/a11y-focus.js",
  "./js/knowledge-ui.js",
  "./js/rhythm-wheel.js",
  "./js/categories-notation.js",
  "./js/categories.js",
  "./js/generators.js",
  "./js/notation-intervals.js",
  "./js/entry-editor.js",
  "./js/notation-entry.js",
  "./js/notation-chord-entry.js",
  "./js/exercises.js",
  "./js/exercise-stage.js",
  "./js/exercise-notation.js",
  "./js/playback.js",
  "./js/musical-moments.js",
  "./js/musical-moments-harmony.js",
  "./js/stage-moments.js",
  "./js/musical-moments-mastery.js",
  "./js/tutorial-recipes.js",
  "./js/notation-melody-entry.js",
  "./js/notation-rhythm-entry.js",
  "./js/notation-melody-dictation.js",
  "./js/voice-dictation.js",
  "./js/jazz-harmony.js",
  "./js/jazz-voicings.js",
  "./js/jazz-progressions.js",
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
  "./js/profile.js",
  "./app.js",
  "./js/warmup.js",
  "./js/metronome.js",
  "./js/tuner.js",
  "./js/pitch-capture.js",
  "./js/sing-match.js",
  "./js/sing-melody.js",
  "./js/aural.js",
  "./js/sing-voice.js",
  "./js/sing-sight.js",
  "./js/soundstage.js",
  "./js/midi.js",
  "./js/midi-play.js",
  "./js/haptics.js",
  "./js/freeplay.js",
  "./js/tablature.js",
  "./js/fretboard.js",
  "./js/nashville.js",
  "./js/capo.js",
  "./js/drone.js",
  "./js/intonation.js",
  "./js/transpose.js",
  "./js/piano-guide.js",
  "./js/onboarding.js",
  "./js/exam.js",
  "./js/hearing-comparison.js",
  "./js/practice-insights.js",
  "./js/musical-encore.js",
  "./js/closing-music-score.js",
  "./js/closing-music-performance.js",
  "./js/closing-music.js",
  "./js/listening-pause-score.js",
  "./js/listening-pause-performance.js",
  "./js/listening-pause.js",
  "./js/welcome-music.js",
  "./js/daily-round.js",
  "./js/practice-mix.js",
  "./js/learning-paths.js",
  "./js/reminders.js",
  "./js/homework.js",
  "./js/explorer.js",
  "./js/knowledge-bridge.js",
  "./css/fonts/LauscherDisplay/LauscherDisplay-Bold.woff2",
  "./css/fonts/LauscherSans/LauscherSans-Bold.woff2",
  "./css/fonts/LauscherSans/LauscherSans-Medium.woff2",
  "./css/fonts/LauscherSans/LauscherSans-Regular.woff2",
  "./css/fonts/LauscherSans/LauscherSans-SemiBold.woff2",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./icons/favicon-64.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./css/icons/app-icon.jpg"
];
// Core-Asset → inhalts-versionierter Cache-Schlüssel (für Delta-Updates ohne Version-Skew)
const PRECACHE_KEYS = {
  "./index.html": "./index.html?h=c132382cdb19",
  "./manifest.webmanifest": "./manifest.webmanifest?h=390ced6a0a43",
  "./imprint.html": "./imprint.html?h=1541f83b89dc",
  "./privacy.html": "./privacy.html?h=b80a3133aa72",
  "./terms.html": "./terms.html?h=db038c85757f",
  "./licenses.html": "./licenses.html?h=564777bd7874",
  "./css/tokens-themes.css": "./css/tokens-themes.css?h=71dd3dc5ed89",
  "./css/base-nav-views.css": "./css/base-nav-views.css?h=a2f88c46ea61",
  "./css/exercise-stage.css": "./css/exercise-stage.css?h=4e00f504f08b",
  "./css/modals-onboarding.css": "./css/modals-onboarding.css?h=46c6c95b0d8f",
  "./css/rhythm-home-exams.css": "./css/rhythm-home-exams.css?h=3d05379172fb",
  "./css/tools-exercise-layout.css": "./css/tools-exercise-layout.css?h=b3b8bce1cb97",
  "./css/tutorials-notation-themes.css": "./css/tutorials-notation-themes.css?h=d7d4be86015d",
  "./css/input-landscape-tools.css": "./css/input-landscape-tools.css?h=35679881f27d",
  "./css/account-categories-hubs.css": "./css/account-categories-hubs.css?h=bf59c4ad19cd",
  "./css/tablature.css": "./css/tablature.css?h=6fe2f9f2996a",
  "./css/color-vision.css": "./css/color-vision.css?h=1d8d0ec3728f",
  "./css/exercise-fit-touch.css": "./css/exercise-fit-touch.css?h=7e46fe08c0d7",
  "./css/forced-colors.css": "./css/forced-colors.css?h=52f3602b0d53",
  "./samples/mascot-splash-bundle.js": "./samples/mascot-splash-bundle.js?h=057b8cbf72cd",
  "./js/mascot-fx.js": "./js/mascot-fx.js?h=4f7c738e42a5",
  "./samples/mascot-bundle.js": "./samples/mascot-bundle.js?h=87453b50cd2c",
  "./js/icons.js": "./js/icons.js?h=2d4be35ea265",
  "./audio.js": "./audio.js?h=6eaca5f2c804",
  "./i18n.js": "./i18n.js?h=86ee48eadf59",
  "./i18n/dist/lang-de.js": "./i18n/dist/lang-de.js?h=261ebee4dcc6",
  "./i18n/dist/lang-en.js": "./i18n/dist/lang-en.js?h=0944bdae5fbe",
  "./knowledge.js": "./knowledge.js?h=bb692fbb6e58",
  "./version.js": "./version.js?h=a1e31656798a",
  "./js/music-utils.js": "./js/music-utils.js?h=c101ce48c416",
  "./js/themes-mascot.js": "./js/themes-mascot.js?h=47a0e0ffdfae",
  "./js/hearing-comparison-plan.js": "./js/hearing-comparison-plan.js?h=dab3b6c11d33",
  "./js/hearing-comparison-storage.js": "./js/hearing-comparison-storage.js?h=56c0d3449c87",
  "./js/catalogs.js": "./js/catalogs.js?h=eaa0b6be617e",
  "./js/achievements.js": "./js/achievements.js?h=6101965183a2",
  "./js/practice-stats.js": "./js/practice-stats.js?h=ed6f48db2b9c",
  "./js/tuner-dsp.js": "./js/tuner-dsp.js?h=4d5976be23f7",
  "./js/state.js": "./js/state.js?h=fb47dd2b1112",
  "./js/notation.js": "./js/notation.js?h=8447dd94e4a0",
  "./js/notation-theory.js": "./js/notation-theory.js?h=e2b225409f0c",
  "./js/modulation.js": "./js/modulation.js?h=f8ffa0078ee0",
  "./js/phrase-listening.js": "./js/phrase-listening.js?h=eea40943af67",
  "./js/interval-help.js": "./js/interval-help.js?h=103489ff725d",
  "./js/tempo-display.js": "./js/tempo-display.js?h=003599b1fb99",
  "./js/notation-terms.js": "./js/notation-terms.js?h=a569421d44a2",
  "./js/navigation.js": "./js/navigation.js?h=1284e8553522",
  "./js/a11y-focus.js": "./js/a11y-focus.js?h=22a3c9e8b1e4",
  "./js/knowledge-ui.js": "./js/knowledge-ui.js?h=58686e16a19d",
  "./js/rhythm-wheel.js": "./js/rhythm-wheel.js?h=dc949bb8c270",
  "./js/categories-notation.js": "./js/categories-notation.js?h=297f222cbb70",
  "./js/categories.js": "./js/categories.js?h=b6b94682d159",
  "./js/generators.js": "./js/generators.js?h=cfe5946b20d1",
  "./js/notation-intervals.js": "./js/notation-intervals.js?h=80c60ad440f9",
  "./js/entry-editor.js": "./js/entry-editor.js?h=9012f6f36337",
  "./js/notation-entry.js": "./js/notation-entry.js?h=3e0daa022149",
  "./js/notation-chord-entry.js": "./js/notation-chord-entry.js?h=3b91a017d993",
  "./js/exercises.js": "./js/exercises.js?h=3dedfbfc870a",
  "./js/exercise-stage.js": "./js/exercise-stage.js?h=4e16ec1669d2",
  "./js/exercise-notation.js": "./js/exercise-notation.js?h=989366e84c49",
  "./js/playback.js": "./js/playback.js?h=678470a559b8",
  "./js/musical-moments.js": "./js/musical-moments.js?h=c51bd72c668e",
  "./js/musical-moments-harmony.js": "./js/musical-moments-harmony.js?h=230c5e8d301d",
  "./js/stage-moments.js": "./js/stage-moments.js?h=62b7ad0314c0",
  "./js/musical-moments-mastery.js": "./js/musical-moments-mastery.js?h=765883ae7c56",
  "./js/tutorial-recipes.js": "./js/tutorial-recipes.js?h=ca456950b2a5",
  "./js/notation-melody-entry.js": "./js/notation-melody-entry.js?h=4b05ea5080c8",
  "./js/notation-rhythm-entry.js": "./js/notation-rhythm-entry.js?h=45c1fdd4930b",
  "./js/notation-melody-dictation.js": "./js/notation-melody-dictation.js?h=bb331e5f413a",
  "./js/voice-dictation.js": "./js/voice-dictation.js?h=4bb45b38d7cb",
  "./js/jazz-harmony.js": "./js/jazz-harmony.js?h=819ad52789d3",
  "./js/jazz-voicings.js": "./js/jazz-voicings.js?h=81e8b2449bf9",
  "./js/jazz-progressions.js": "./js/jazz-progressions.js?h=64cfa5546306",
  "./js/voice-listening.js": "./js/voice-listening.js?h=5351440defa8",
  "./js/jazz-phrases.js": "./js/jazz-phrases.js?h=929719add625",
  "./js/notation-two-voice.js": "./js/notation-two-voice.js?h=31bbac326373",
  "./js/cadence-dictation.js": "./js/cadence-dictation.js?h=b31574b50ef7",
  "./js/tab-read.js": "./js/tab-read.js?h=9e2f49843403",
  "./js/tab-phrases.js": "./js/tab-phrases.js?h=a753c643e175",
  "./js/tab-ear.js": "./js/tab-ear.js?h=db9b261d099c",
  "./js/tab-symbols.js": "./js/tab-symbols.js?h=b7f8a6a4ef26",
  "./js/tab-chords.js": "./js/tab-chords.js?h=9bc41ed89d2d",
  "./js/tab-input.js": "./js/tab-input.js?h=6cedcd53a0f4",
  "./js/tab-place.js": "./js/tab-place.js?h=1c7c18ed2c22",
  "./js/tab-dictation.js": "./js/tab-dictation.js?h=bd6b8728798d",
  "./js/tutorial.js": "./js/tutorial.js?h=93912e9718fc",
  "./js/profile.js": "./js/profile.js?h=18c7c9992227",
  "./app.js": "./app.js?h=c756d4fb694c",
  "./js/warmup.js": "./js/warmup.js?h=c96ba047b921",
  "./js/metronome.js": "./js/metronome.js?h=abef6754cca4",
  "./js/tuner.js": "./js/tuner.js?h=1299ae7efc3a",
  "./js/pitch-capture.js": "./js/pitch-capture.js?h=4955a7974efb",
  "./js/sing-match.js": "./js/sing-match.js?h=1ec3f31c0299",
  "./js/sing-melody.js": "./js/sing-melody.js?h=4398d70ca8c8",
  "./js/aural.js": "./js/aural.js?h=24e7af803b08",
  "./js/sing-voice.js": "./js/sing-voice.js?h=1a3e4fb9c2aa",
  "./js/sing-sight.js": "./js/sing-sight.js?h=f9e7eda6d244",
  "./js/soundstage.js": "./js/soundstage.js?h=2200e4d9aee0",
  "./js/midi.js": "./js/midi.js?h=68b1446a453e",
  "./js/midi-play.js": "./js/midi-play.js?h=c71fa090cd71",
  "./js/haptics.js": "./js/haptics.js?h=d496b8fae876",
  "./js/freeplay.js": "./js/freeplay.js?h=28b5d3c2ad70",
  "./js/tablature.js": "./js/tablature.js?h=799ed186f455",
  "./js/fretboard.js": "./js/fretboard.js?h=885e8b65da11",
  "./js/nashville.js": "./js/nashville.js?h=288de30c235d",
  "./js/capo.js": "./js/capo.js?h=f5c603cea504",
  "./js/drone.js": "./js/drone.js?h=93f05f7c220b",
  "./js/intonation.js": "./js/intonation.js?h=3574d57307ce",
  "./js/transpose.js": "./js/transpose.js?h=beb63e5d46c6",
  "./js/piano-guide.js": "./js/piano-guide.js?h=05d5fc73315a",
  "./js/onboarding.js": "./js/onboarding.js?h=183ad0cd8c82",
  "./js/exam.js": "./js/exam.js?h=b821ede23f9b",
  "./js/hearing-comparison.js": "./js/hearing-comparison.js?h=480e545eaf0a",
  "./js/practice-insights.js": "./js/practice-insights.js?h=286754f564e8",
  "./js/musical-encore.js": "./js/musical-encore.js?h=007ae31716ec",
  "./js/closing-music-score.js": "./js/closing-music-score.js?h=3d041f2bdf56",
  "./js/closing-music-performance.js": "./js/closing-music-performance.js?h=72fee5fcabd2",
  "./js/closing-music.js": "./js/closing-music.js?h=9fbd4c406adb",
  "./js/listening-pause-score.js": "./js/listening-pause-score.js?h=f584adc7d304",
  "./js/listening-pause-performance.js": "./js/listening-pause-performance.js?h=a049d590c88d",
  "./js/listening-pause.js": "./js/listening-pause.js?h=52a02ff4aecd",
  "./js/welcome-music.js": "./js/welcome-music.js?h=db7ec09c4ae4",
  "./js/daily-round.js": "./js/daily-round.js?h=168f440fc5d3",
  "./js/practice-mix.js": "./js/practice-mix.js?h=8c46e5ef342f",
  "./js/learning-paths.js": "./js/learning-paths.js?h=9b048cbdc6b9",
  "./js/reminders.js": "./js/reminders.js?h=b52dc070678b",
  "./js/homework.js": "./js/homework.js?h=aab85b038444",
  "./js/explorer.js": "./js/explorer.js?h=e4c4ee4e45d7",
  "./js/knowledge-bridge.js": "./js/knowledge-bridge.js?h=ce7283743411",
  "./css/fonts/LauscherDisplay/LauscherDisplay-Bold.woff2": "./css/fonts/LauscherDisplay/LauscherDisplay-Bold.woff2?h=64453dedce3e",
  "./css/fonts/LauscherSans/LauscherSans-Bold.woff2": "./css/fonts/LauscherSans/LauscherSans-Bold.woff2?h=2c06d943a745",
  "./css/fonts/LauscherSans/LauscherSans-Medium.woff2": "./css/fonts/LauscherSans/LauscherSans-Medium.woff2?h=62368201a9fb",
  "./css/fonts/LauscherSans/LauscherSans-Regular.woff2": "./css/fonts/LauscherSans/LauscherSans-Regular.woff2?h=67798f85f1c6",
  "./css/fonts/LauscherSans/LauscherSans-SemiBold.woff2": "./css/fonts/LauscherSans/LauscherSans-SemiBold.woff2?h=2dc100f15875",
  "./icons/apple-touch-icon.png": "./icons/apple-touch-icon.png?h=71242a908b27",
  "./icons/favicon-32.png": "./icons/favicon-32.png?h=1363a5cddb17",
  "./icons/favicon-64.png": "./icons/favicon-64.png?h=6908ade21bb7",
  "./icons/icon-192.png": "./icons/icon-192.png?h=c3c5d1bd9acb",
  "./icons/icon-512.png": "./icons/icon-512.png?h=55ed5eeb46a7",
  "./css/icons/app-icon.jpg": "./css/icons/app-icon.jpg?h=68aae3184005"
};
// Lazy-Asset → inhalts-versionierter Cache-Schlüssel
const RUNTIME_CACHE_KEYS = {
  "./samples/mascot-metal-bundle.js": "./samples/mascot-metal-bundle.js?h=0a5da5bed804",
  "./samples/mascot-hd-bundle.js": "./samples/mascot-hd-bundle.js?h=279afc3161c9",
  "./samples/mascot-metal-hd-bundle.js": "./samples/mascot-metal-hd-bundle.js?h=e148bbcc74dd",
  "./samples/piano-bundle.js": "./samples/piano-bundle.js?h=af6fe2445048",
  "./samples/percussion-bundle.js": "./samples/percussion-bundle.js?h=330c2f47200a",
  "./samples/guitar-bundle.js": "./samples/guitar-bundle.js?h=6aedc8876231",
  "./samples/strings-bundle.js": "./samples/strings-bundle.js?h=c85d47494fa7",
  "./samples/brass-bundle.js": "./samples/brass-bundle.js?h=9ba6b61607ce",
  "./samples/bass-bundle.js": "./samples/bass-bundle.js?h=dd3c982724cd",
  "./samples/voice-bundle.js": "./samples/voice-bundle.js?h=4d8bf0fb66fc",
  "./i18n/dist/lang-fr.js": "./i18n/dist/lang-fr.js?h=4bb2e1123c85",
  "./i18n/dist/lang-es.js": "./i18n/dist/lang-es.js?h=fb0436c220a7",
  "./i18n/dist/lang-it.js": "./i18n/dist/lang-it.js?h=28258d7434a8",
  "./i18n/dist/lang-pl.js": "./i18n/dist/lang-pl.js?h=f98c443fcf70",
  "./i18n/dist/lang-tr.js": "./i18n/dist/lang-tr.js?h=ee107b083808",
  "./i18n/dist/lang-uk.js": "./i18n/dist/lang-uk.js?h=cc87a589c936",
  "./i18n/dist/lang-ur.js": "./i18n/dist/lang-ur.js?h=d173a5d7ba42",
  "./i18n/dist/lang-ar.js": "./i18n/dist/lang-ar.js?h=f330a4b789f2",
  "./knowledge/dist/knowledge-de.js": "./knowledge/dist/knowledge-de.js?h=cbe5ad137eac",
  "./knowledge/dist/knowledge-en.js": "./knowledge/dist/knowledge-en.js?h=5b6069f80f7f",
  "./knowledge/dist/knowledge-fr.js": "./knowledge/dist/knowledge-fr.js?h=daab980cf635",
  "./knowledge/dist/knowledge-es.js": "./knowledge/dist/knowledge-es.js?h=d62043d63e2f",
  "./knowledge/dist/knowledge-it.js": "./knowledge/dist/knowledge-it.js?h=9ce37c976763",
  "./knowledge/dist/knowledge-pl.js": "./knowledge/dist/knowledge-pl.js?h=78ad8ee1cfed",
  "./knowledge/dist/knowledge-tr.js": "./knowledge/dist/knowledge-tr.js?h=58d4b9bd5f59",
  "./knowledge/dist/knowledge-uk.js": "./knowledge/dist/knowledge-uk.js?h=29fd1bc9634c",
  "./knowledge/dist/knowledge-ur.js": "./knowledge/dist/knowledge-ur.js?h=26bf1febf66f",
  "./knowledge/dist/knowledge-ar.js": "./knowledge/dist/knowledge-ar.js?h=b3acf23083d1",
  "./legal.js": "./legal.js?h=26dff193b3e3",
  "./css/fonts/LauscherSans/LauscherSans-BoldItalic.woff2": "./css/fonts/LauscherSans/LauscherSans-BoldItalic.woff2?h=bb6b51872a3c",
  "./css/fonts/LauscherSans/LauscherSans-Italic.woff2": "./css/fonts/LauscherSans/LauscherSans-Italic.woff2?h=2ff347cbd62d",
  "./css/fonts/LauscherSans/LauscherSans-MediumItalic.woff2": "./css/fonts/LauscherSans/LauscherSans-MediumItalic.woff2?h=0a34ccea6b46",
  "./css/fonts/LauscherSans/LauscherSans-SemiBoldItalic.woff2": "./css/fonts/LauscherSans/LauscherSans-SemiBoldItalic.woff2?h=a14d16642419"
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

self.addEventListener("message", (event) => {
  if (!event.data) return;
  if (event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
    return;
  }
  if (event.data.type === "WARM_RUNTIME" && Array.isArray(event.data.urls)) {
    const urls = event.data.urls.slice(0, 8);
    event.waitUntil((async () => {
      const runtime = await caches.open(RUNTIME_CACHE_NAME);
      for (const rel of urls) {
        if (typeof rel !== "string") continue;
        const runtimeKey = RUNTIME_CACHE_KEYS[rel];
        if (!runtimeKey) continue;
        if (await runtime.match(runtimeKey)) continue;
        try {
          const response = await fetch(rel);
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

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const hrefNoQuery = url.origin + url.pathname;

  if (request.mode === "navigate") {
    const navKey = PRECACHE_KEY_BY_HREF.get(hrefNoQuery) || PRECACHE_KEYS["./index.html"];
    event.respondWith(
      caches.open(PRECACHE_CACHE_NAME).then((precache) =>
        (navKey ? precache.match(navKey) : Promise.resolve(null)).then((cached) => {
          if (cached) return cached;
          const indexKey = PRECACHE_KEYS["./index.html"];
          return (indexKey ? precache.match(indexKey) : Promise.resolve(null))
            .then((indexCached) => indexCached || fetch(request));
        })
      )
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
      const response = await fetch(request);
      if (response && response.ok) {
        runtime.put(runtimeKey, response.clone()).catch(() => {});
      }
      return response;
    })());
    return;
  }

  event.respondWith(fetch(request));
});
