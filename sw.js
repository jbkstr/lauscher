// Lauscher • Service Worker (automatisch erzeugt von scripts/build-sw.py – nicht von Hand bearbeiten)
//
// Zwei Caches:
// - App-Shell (CACHE_NAME): Core-Code, Styles, aktive Fonts, Standard-Maskottchen & Icons – beim Install precacht.
// - Runtime-Assets (RUNTIME_CACHE_NAME): Audio-Samples, HD-/Metal-Maskottchen, optionale Sprachen & Zusatz-Fonts –
//   Cache-First beim ersten Bedarf unter einem Inhalts-Hash-Schlüssel, damit Code-Updates unveränderte große Dateien
//   nicht neu herunterladen und die SW-Installation auch bei schwachem Netz stabil bleibt.
const CACHE_PREFIX = "lauscher-";
const CACHE_NAME = "lauscher-0.62.0-beta-b81-48b0acf0c98f";
const RUNTIME_CACHE_NAME = "lauscher-runtime";
const PRECACHE_URLS = [
  "./",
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
  "./knowledge/dist/knowledge-de.js",
  "./knowledge/dist/knowledge-en.js",
  "./version.js",
  "./legal.js",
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
// Lazy-Asset → inhalts-versionierter Cache-Schlüssel
const RUNTIME_CACHE_KEYS = {
  "./samples/mascot-metal-bundle.js": "./samples/mascot-metal-bundle.js?h=0a5da5bed804",
  "./samples/mascot-hd-bundle.js": "./samples/mascot-hd-bundle.js?h=c1316539d912",
  "./samples/piano-bundle.js": "./samples/piano-bundle.js?h=af6fe2445048",
  "./samples/percussion-bundle.js": "./samples/percussion-bundle.js?h=330c2f47200a",
  "./samples/guitar-bundle.js": "./samples/guitar-bundle.js?h=6aedc8876231",
  "./samples/strings-bundle.js": "./samples/strings-bundle.js?h=c85d47494fa7",
  "./samples/brass-bundle.js": "./samples/brass-bundle.js?h=9ba6b61607ce",
  "./samples/bass-bundle.js": "./samples/bass-bundle.js?h=dd3c982724cd",
  "./samples/voice-bundle.js": "./samples/voice-bundle.js?h=4d8bf0fb66fc",
  "./i18n/dist/lang-fr.js": "./i18n/dist/lang-fr.js?h=6b37e1f677f0",
  "./i18n/dist/lang-es.js": "./i18n/dist/lang-es.js?h=a24e44155568",
  "./i18n/dist/lang-it.js": "./i18n/dist/lang-it.js?h=7754546bdb46",
  "./i18n/dist/lang-pl.js": "./i18n/dist/lang-pl.js?h=44eb6aa9cd5c",
  "./i18n/dist/lang-tr.js": "./i18n/dist/lang-tr.js?h=3a98e7577a15",
  "./i18n/dist/lang-uk.js": "./i18n/dist/lang-uk.js?h=5899e12cfabd",
  "./i18n/dist/lang-ur.js": "./i18n/dist/lang-ur.js?h=fcd2f3274033",
  "./i18n/dist/lang-ar.js": "./i18n/dist/lang-ar.js?h=238055219bb6",
  "./knowledge/dist/knowledge-fr.js": "./knowledge/dist/knowledge-fr.js?h=47bdd752ce8e",
  "./knowledge/dist/knowledge-es.js": "./knowledge/dist/knowledge-es.js?h=4fe0b1795692",
  "./knowledge/dist/knowledge-it.js": "./knowledge/dist/knowledge-it.js?h=7ecf970606f4",
  "./knowledge/dist/knowledge-pl.js": "./knowledge/dist/knowledge-pl.js?h=1646fe9bc565",
  "./knowledge/dist/knowledge-tr.js": "./knowledge/dist/knowledge-tr.js?h=d97a1e7cd814",
  "./knowledge/dist/knowledge-uk.js": "./knowledge/dist/knowledge-uk.js?h=3d81c9970504",
  "./knowledge/dist/knowledge-ur.js": "./knowledge/dist/knowledge-ur.js?h=438c26d3fdf8",
  "./knowledge/dist/knowledge-ar.js": "./knowledge/dist/knowledge-ar.js?h=f977b2ebe61b",
  "./css/fonts/LauscherSans/LauscherSans-BoldItalic.woff2": "./css/fonts/LauscherSans/LauscherSans-BoldItalic.woff2?h=bb6b51872a3c",
  "./css/fonts/LauscherSans/LauscherSans-Italic.woff2": "./css/fonts/LauscherSans/LauscherSans-Italic.woff2?h=2ff347cbd62d",
  "./css/fonts/LauscherSans/LauscherSans-MediumItalic.woff2": "./css/fonts/LauscherSans/LauscherSans-MediumItalic.woff2?h=0a34ccea6b46",
  "./css/fonts/LauscherSans/LauscherSans-SemiBoldItalic.woff2": "./css/fonts/LauscherSans/LauscherSans-SemiBoldItalic.woff2?h=a14d16642419"
};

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
    const shell = await caches.open(CACHE_NAME);
    await runQueue(PRECACHE_URLS, 6, async (url) => {
      await shell.put(url, await fetchForCache(url));
    });
    // Version-Skew vermeiden: nur sofort aktivieren, wenn keine offenen Fenster auf einer älteren Version laufen
    const openClients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    if (openClients.length === 0) {
      await self.skipWaiting();
    }
  })());
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME && key !== RUNTIME_CACHE_NAME)
        .map((key) => caches.delete(key))
    );
    // Veraltete Runtime-Asset-Versionen entfernen
    const runtime = await caches.open(RUNTIME_CACHE_NAME);
    const wanted = new Set(Object.values(RUNTIME_CACHE_KEYS).map((key) => new URL(key, self.location).href));
    const entries = await runtime.keys();
    await Promise.all(entries.filter((req) => !wanted.has(req.url)).map((req) => runtime.delete(req)));
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      caches.open(CACHE_NAME).then((shell) =>
        shell.match(request, { ignoreSearch: true }).then((cached) => {
          if (cached) return cached;
          return shell.match("./index.html").then((indexCached) => indexCached || fetch(request));
        })
      )
    );
    return;
  }

  const runtimeKey = RUNTIME_KEY_BY_HREF.get(url.origin + url.pathname);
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

  event.respondWith(
    caches.open(CACHE_NAME).then((shell) =>
      shell.match(request, { ignoreSearch: true }).then((cached) => cached || fetch(request))
    )
  );
});
