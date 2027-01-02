/**
 * Lauscher • Suite-Katalog für scripts/run-tests.js
 *
 * Einzige Liste aller Test-Suiten. Jede Suite nennt die Quelldateien, die sie absichert (`files`,
 * einfache Globs mit `*`). Daraus leitet scripts/test-scope.py ab, welche Suiten nach einer Änderung
 * laufen sollten, und der Wächter „Testabdeckung“ meldet App-Dateien ohne Suite.
 *
 * Neue Suite: hier eintragen (Name kebab-case), dann in run-tests.js per suite("name") bzw. in
 * scripts/tests/<datei>.test.js per t.suite("name") verwenden. Unbekannte Namen lassen den Runner abbrechen.
 */
"use strict";

const KNOWLEDGE_FILES = [
  "knowledge.js", "knowledge/*.js", "knowledge/articles/*.js", "knowledge/copy/*.js",
  "knowledge/guides/*.js", "knowledge/instruments/*.js", "knowledge/references/*.js",
  "knowledge/shared/*.js", "knowledge/dist/*.js", "scripts/compile-knowledge.js",
  "scripts/build-knowledge.py", "scripts/knowledge_sources.py", "scripts/knowledge-batch.py"
];

const SUITES = {
  // ---------- Statische Wächter (ohne App-Logik, < 1 s) ----------
  "guards-css": {
    title: "CSS- & A11y-Regeln (css/*.css)",
    files: ["css/*.css", "index.html"]
  },
  "guards-i18n": {
    title: "i18n-Platzhalter, Template-Reste & Typografie (12 Sprachen)",
    files: ["i18n.js", "i18n/*.js", "legal.js"]
  },
  "guards-knowledge": {
    title: "Wissens-, Katalog- & Verweis-Integrität",
    files: [...KNOWLEDGE_FILES, "js/learning-paths.js", "js/knowledge-bridge.js", "js/why-sound.js", "js/knowledge-demos.js", "js/knowledge-ui.js", "js/catalogs.js", "js/profile-schema.js"]
  },
  "guards-architecture": {
    title: "Architektur-Paritäten (Modals, Popovers, Hintergrund-Stopp, Testabdeckung)",
    files: ["index.html", "app.js", "js/session-registry.js", "js/navigation.js", "js/lazy-modules.js", "js/about-window.js", "scripts/tests/lib/suites.js"]
  },

  // ---------- Kern & Übungen ----------
  "registry": {
    title: "EXERCISE_MODE_REGISTRY, Kataloge & Musik-Helfer",
    files: ["js/catalogs.js", "js/profile-schema.js", "js/music-utils.js"]
  },
  "generators": {
    title: "Übungs-Generatoren (Fuzzing über alle Modi & Stufen)",
    files: ["js/generators.js", "js/review-memory.js", "js/root-choice.js", "js/notation-generators.js", "js/catalogs.js", "js/profile-schema.js", "js/intonation.js", "js/soundstage.js", "js/notation-terms.js"]
  },
  "review": {
    title: "Sitzungs-Gedächtnis, Schwächen-Gewichte & Verwechslungen",
    files: ["js/generators.js", "js/review-memory.js", "js/root-choice.js", "js/notation-generators.js", "js/practice-insights.js", "js/stage-moments.js"]
  },
  "progress": {
    title: "Übungstage, Stufen-Stand, Auffrischen, Wochenziel & Schnellstart",
    files: ["js/categories.js", "js/categories-progress.js", "js/categories-intervals.js", "js/categories-quickmix.js", "js/categories-notation.js", "js/practice-insights.js", "js/state.js", "js/stage-moments.js"]
  },
  "screen-wake": {
    title: "Bildschirm anlassen: Nur hören, Metronom, Bordun, Einsingen, Stimmgerät",
    files: ["js/screen-wake.js", "js/metronome.js", "js/drone.js", "js/warmup.js", "js/tuner.js", "js/playback.js", "js/tap-latency.js", "js/rhythm-tap.js", "js/listen-only.js", "js/listening-pause.js"]
  },
  "daily-round": {
    title: "Tagesrunde, Hörpausen und Schlussmusik",
    files: ["js/daily-round.js", "js/musical-encore.js", "js/closing-music*.js", "js/listening-pause*.js", "js/audio-studio.js"]
  },
  "home-return": {
    title: "Begrüßung und leichte Aufgaben nach einer langen Pause",
    files: ["js/home-return.js", "js/reminders.js", "js/daily-round.js", "js/navigation.js", "js/lazy-modules.js", "js/about-window.js"]
  },
  "hearing-comparison": {
    title: "Mein Hörvergleich (Aufgabenplan, Auswertung, Speicherung, Einstiege, Ergebnis und Nachhören)",
    files: ["js/hearing-comparison*.js", "audio.js", "js/catalogs.js", "js/profile-schema.js", "js/profile.js", "js/navigation.js", "js/lazy-modules.js", "js/about-window.js", "js/onboarding.js", "js/learning-paths.js", "js/practice-insights.js", "js/musical-encore.js", "js/daily-round.js", "app.js"]
  },
  "listening-aid": {
    title: "Hörhilfe für Dur und Moll sowie Quarte und Quinte, Rat nach vielen Fehlern (Anlass, Ablauf, Rückkehr, getrennte Wertung)",
    files: ["js/listening-aid.js", "js/major-minor-break.js", "js/learning-paths.js", "js/practice-insights.js", "js/playback.js", "js/tap-latency.js", "js/rhythm-tap.js", "js/listen-only.js", "js/exercise-stage.js", "js/navigation.js", "js/lazy-modules.js", "js/about-window.js"]
  },
  "answer-selection": {
    title: "Eigene Antwort-Auswahl (Übungen, gleich häufige Fragen, Grenzen, Wertung, Fenster)",
    files: ["js/answer-selection.js", "js/generators.js", "js/review-memory.js", "js/root-choice.js", "js/notation-generators.js", "js/phrase-listening.js", "js/jazz-voicings.js", "js/intonation.js", "js/exercise-stage.js", "js/knowledge-bridge.js", "js/navigation.js", "js/lazy-modules.js", "js/about-window.js"]
  },
  "inner-hearing": {
    title: "Stell dir die Quinte vor (Aufgabenplan, Ablauf, Klang, Abbruch, getrennte Wertung)",
    files: ["js/inner-hearing.js", "js/categories-intervals.js", "js/navigation.js", "js/lazy-modules.js", "js/about-window.js"]
  },
  "ending-quiz": {
    title: "In der Zugabe selbst heraushören (Phrasen, Angebot, Ablauf, Rückkehr)",
    files: ["js/ending-quiz.js", "js/musical-encore.js", "js/daily-round.js", "js/learning-paths.js", "js/navigation.js", "js/lazy-modules.js", "js/about-window.js"]
  },
  "playback": {
    title: "Wiedergabe-Parität (playSequence, Prüfung, Tutorial, Vergleich) mit Audio-Spion",
    files: ["js/playback.js", "js/tap-latency.js", "js/rhythm-tap.js", "js/listen-only.js", "js/haptics.js", "js/exam.js", "js/exam-review.js", "js/tutorial.js", "js/tutorial-recipes.js", "js/exercise-stage.js", "audio.js", "js/audio-voices.js", "js/audio-demos.js", "js/audio-studio.js"]
  },
  "answers": {
    title: "Antwort-Auswertung aller Mechaniken",
    files: ["js/playback.js", "js/tap-latency.js", "js/rhythm-tap.js", "js/listen-only.js", "js/exercises.js", "js/melody-staff.js", "js/sing-along.js", "js/exercise-notation.js", "js/interval-help.js", "js/soundstage.js", "js/intonation.js"]
  },
  "musical-moments": {
    title: "Klingende Antwort und Musik zu „Sitzt jetzt sicher“ (Tonsatz, Ablauf, Stille, Überspringen)",
    files: ["js/musical-moments.js", "js/musical-moments-harmony.js", "js/musical-moments-melody.js", "js/musical-moments-rhythm.js", "js/musical-moments-mastery.js", "js/stage-moments.js", "js/modulation.js", "js/playback.js", "js/tap-latency.js", "js/rhythm-tap.js", "js/listen-only.js", "js/catalogs.js", "js/profile-schema.js", "js/state.js", "js/practice-mix.js"]
  },
  "phrase-listening": {
    title: "Fehlerhören und musikalische Merkmale",
    files: ["js/modulation.js", "js/phrase-listening.js", "js/generators.js", "js/review-memory.js", "js/root-choice.js", "js/notation-generators.js", "js/playback.js", "js/tap-latency.js", "js/rhythm-tap.js", "js/listen-only.js", "js/categories.js"]
  },
  "rhythm": {
    title: "Rhythmus-Auswertung",
    files: ["js/playback.js", "js/tap-latency.js", "js/rhythm-tap.js", "js/listen-only.js", "js/rhythm-wheel.js"]
  },
  "notation": {
    title: "Notensystem-SVG, Doppelsystem & Notationssymbole",
    files: ["js/notation.js", "js/notation-intervals.js", "js/notation-entry.js", "js/notation-melody-entry.js", "js/notation-rhythm-entry.js", "js/notation-melody-dictation.js", "js/notation-two-voice.js", "js/notation-chord-entry.js", "js/notation-scale-entry.js", "js/notation-theory.js", "js/notation-terms.js", "js/exercise-notation.js", "js/categories-notation.js"]
  },
  "entry-editor": {
    title: "Noten-Editoren: Fokus nach dem Neuaufbau, Pfeiltasten, ✓/✗-Marken und Ansagen",
    files: ["js/entry-editor.js", "js/exercise-stage.js", "js/notation-melody-dictation.js", "js/notation-rhythm-entry.js", "js/notation-two-voice.js", "js/cadence-dictation.js", "js/jazz-phrases.js"]
  },
  "notation-rhythm-entry": {
    title: "Freies Rhythmusdiktat auf einer Rhythmuszeile (C1d-1)",
    files: ["js/notation-rhythm-entry.js"]
  },
  "notation-melody-dictation": {
    title: "Freies Melodiediktat – Tonhöhe & Dauer gemeinsam (C1d-2)",
    files: ["js/notation-melody-dictation.js"]
  },
  "voice-dictation": {
    title: "Mehrstimmige Diktate – Zeitachse, Stimmenwechsel und Außenstimmen (C4/C5)",
    files: ["js/voice-dictation.js", "js/notation-melody-dictation.js", "js/notation.js", "js/exercises.js", "js/melody-staff.js", "js/sing-along.js", "audio.js"]
  },
  "jazz-progressions": {
    title: "Jazzverbindungen, Stimmführung und Eingabe",
    files: ["js/jazz-harmony.js", "js/jazz-progressions.js", "js/voice-dictation.js", "js/catalogs.js", "js/profile-schema.js", "js/categories.js", "js/playback.js", "js/tap-latency.js", "js/rhythm-tap.js", "js/listen-only.js", "audio.js"]
  },
  "melody-chords": {
    title: "Welcher Akkord passt? Melodien, passende Akkorde und Begleitung",
    files: ["js/melody-chords.js", "js/musical-moments-melody.js", "js/voice-dictation.js", "js/catalogs.js", "js/profile-schema.js", "js/categories.js", "js/playback.js", "js/tap-latency.js", "js/rhythm-tap.js", "js/listen-only.js", "audio.js"]
  },
  "aural": {
    title: "Gestuftes Hören, Mittippen und Stimmen nachsingen",
    files: ["js/aural.js", "js/sing-voice.js", "js/sing-match.js", "js/voice-listening.js", "js/playback.js", "js/tap-latency.js", "js/rhythm-tap.js", "js/listen-only.js", "js/learning-paths.js", "js/catalogs.js", "js/profile-schema.js", "js/categories.js", "audio.js"]
  },
  "jazz-phrases": {
    title: "Jazzphrasen – Swing-Zeitachse, Vorlagen, Eingabe und Integration",
    files: ["js/jazz-harmony.js", "js/jazz-progressions.js", "js/jazz-phrases.js", "js/voice-dictation.js", "js/voice-listening.js", "js/notation-melody-dictation.js", "js/notation.js", "js/catalogs.js", "js/profile-schema.js", "js/categories.js", "js/playback.js", "js/tap-latency.js", "js/rhythm-tap.js", "js/listen-only.js", "js/knowledge-bridge.js", "js/why-sound.js", "audio.js"]
  },
  "jazz-voicings": {
    title: "Jazz-Voicings, Akkordtöne und Hörvergleich",
    files: ["js/jazz-harmony.js", "js/jazz-voicings.js", "js/voice-dictation.js", "js/notation.js", "js/catalogs.js", "js/profile-schema.js", "js/categories.js", "js/playback.js", "js/tap-latency.js", "js/rhythm-tap.js", "js/listen-only.js", "audio.js"]
  },
  "voice-listening": {
    title: "Stimmen heraushören – 2- und 3-stimmige Auswahlübungen (C4 / Phase 5b)",
    files: ["js/voice-listening.js", "js/voice-dictation.js", "js/catalogs.js", "js/profile-schema.js", "js/categories.js", "js/exercises.js", "js/melody-staff.js", "js/sing-along.js", "js/playback.js", "js/tap-latency.js", "js/rhythm-tap.js", "js/listen-only.js", "audio.js"]
  },
  "notation-two-voice": {
    title: "Zweistimmiges Diktat – festes Raster & freie Dauer (C4 / Phase 5c)",
    files: ["js/notation-two-voice.js", "js/voice-dictation.js", "js/notation-melody-dictation.js", "js/notation.js", "js/categories-notation.js", "js/catalogs.js", "js/profile-schema.js", "js/exercises.js", "js/melody-staff.js", "js/sing-along.js", "js/playback.js", "js/tap-latency.js", "js/rhythm-tap.js", "js/listen-only.js", "audio.js"]
  },
  "cadence-dictation": {
    title: "Akkordfolgen-Diktat – Symbole, Stellung & Außenstimmen (C5 / Phase 5d)",
    files: ["js/cadence-dictation.js", "js/voice-dictation.js", "js/notation-melody-dictation.js", "js/notation.js", "js/categories.js", "js/catalogs.js", "js/profile-schema.js", "js/exercises.js", "js/melody-staff.js", "js/sing-along.js", "js/playback.js", "js/tap-latency.js", "js/rhythm-tap.js", "js/listen-only.js", "audio.js"]
  },
  "chords": {
    title: "Akkorde: Sixte ajoutée, Umkehrungen, vierstimmiger Satz & „Akkordtyp + Stellung“",
    files: ["js/notation.js", "js/generators.js", "js/review-memory.js", "js/root-choice.js", "js/notation-generators.js", "js/exercises.js", "js/melody-staff.js", "js/sing-along.js", "js/playback.js", "js/tap-latency.js", "js/rhythm-tap.js", "js/listen-only.js", "js/exam.js", "js/music-utils.js", "js/knowledge-bridge.js", "js/why-sound.js"]
  },
  "note-names": {
    title: "Tonnamen: richtiger Stammton in Intervallen, Akkorden, Leitern, Melodien, Werkzeugen und Rückschau",
    files: ["js/music-utils.js", "js/generators.js", "js/review-memory.js", "js/root-choice.js", "js/notation-generators.js", "js/midi-play.js", "js/freeplay.js", "js/fretboard.js", "js/piano-guide.js", "js/exercises.js", "js/melody-staff.js", "js/sing-along.js", "js/exam.js", "js/interval-help.js"]
  },
  "cadence": {
    title: "Kadenzen: Schlussarten, Umkehrungen & Funktionssymbole",
    files: ["js/notation.js", "js/generators.js", "js/review-memory.js", "js/root-choice.js", "js/notation-generators.js", "js/exercises.js", "js/melody-staff.js", "js/sing-along.js", "js/playback.js", "js/tap-latency.js", "js/rhythm-tap.js", "js/listen-only.js", "js/exam.js", "js/categories.js", "js/knowledge-bridge.js", "js/why-sound.js", "js/tutorial-recipes.js", "i18n.js", "audio.js"]
  },
  "exam": {
    title: "Prüfungsmodus",
    files: ["js/exam.js", "js/exam-setup.js", "js/exam-review.js"]
  },
  "homework": {
    title: "Hausaufgaben- & Mix-Links, QR-Code, Karte für die Stunde",
    files: ["js/homework.js", "js/lesson-card.js"]
  },
  "shared-links": {
    title: "Geteilte Links & Schnellzugriffe: in der App oder im Browser öffnen, Empfang & native Projekte",
    files: ["js/shared-links.js", "js/homework.js", "js/settings-share.js", "js/device-sync.js", "js/app-install.js", "js/onboarding.js",
      "manifest.webmanifest", "scripts/android/SharedLinksPlugin.java", "scripts/android/ScreenWakePlugin.java", "scripts/android/res/xml/*", "scripts/ios/*", "scripts/sync-android.sh", "scripts/sync-ios.sh", ".github/cloudflare/assetlinks.json"]
  },
  "web-move": {
    title: "Umzug der Web-App: Fortschritt an die neue Adresse übergeben",
    files: ["js/web-move.js", "js/profile-backup.js"]
  },
  "app-install": {
    title: "Web-Version als App: Frage nach dem Üben, Anleitung je Browser, Eintrag im Über",
    files: ["js/app-install.js"]
  },
  "knowledge-pages": {
    title: "Wissensseiten: Seiten je Artikel, Links in die App und deren Ziele",
    files: ["knowledge/articles/*", "knowledge-pages/*", "scripts/build-knowledge-pages.js", "js/knowledge-ui.js", "js/knowledge-bridge.js", "js/onboarding.js", "js/shared-links.js"]
  },
  "content-pages": {
    title: "Nachschlagewerk, Werkzeuge & Übungsseiten: 96 DE/EN-Seiten, JSON-LD, hreflang & Ziele",
    files: ["knowledge-pages/*", "scripts/build-content-pages.js", "js/knowledge-ui.js", "js/onboarding.js"]
  },
  "teachers-page": {
    title: "Seite für Lehrkräfte: fertige Links, QR-Codes, Bilder und Auslieferung",
    files: ["teachers.html", "teachers-page/*", "scripts/build-teachers-page.js", "js/homework.js", "js/explorer.js"]
  },
  "settings-share": {
    title: "Einstellungen teilen, übernehmen & Link einfügen",
    files: ["js/settings-share.js", "js/homework.js", "js/onboarding.js", "js/explorer.js"]
  },
  "explorer": {
    title: "Entdecker-Modus & Eltern-PIN",
    files: ["js/explorer.js", "js/categories-quickmix.js"]
  },
  "practice-mix": {
    title: "Gemerkte Übungen & Übe-Mixe",
    files: ["js/practice-mix.js", "js/categories-quickmix.js"]
  },
  "learning-paths": {
    title: "Lernpfade",
    files: ["js/learning-paths.js", "js/path-check.js", "js/path-marks.js", "js/practice-mix.js", "js/daily-round.js"]
  },
  "soundstage": {
    title: "Stereobild & Panorama",
    files: ["js/soundstage.js"]
  },
  "studio-mix": {
    title: "Studio-Übungen auf Band-Loops (DSP & Kern)",
    files: ["js/studio-shared.js", "js/studio-eq.js", "js/studio-balance.js", "js/studio-reverb.js", "js/studio-comp.js", "js/soundstage.js", "audio.js", "js/audio-studio.js"]
  },
  "intonation": {
    title: "Intonations-Trainer",
    files: ["js/intonation.js"]
  },
  "sing": {
    title: "Nachsingen & Mikrofon-Pitch-Analyse",
    files: ["js/sing-match.js", "js/sing-melody.js", "js/sing-sight.js", "js/pitch-capture.js"]
  },
  "midi": {
    title: "MIDI-Eingabe & Spielübungen",
    files: ["js/midi.js", "js/midi-play.js"]
  },
  "interval-help": {
    title: "Abstandshilfen & Lernhilfen",
    files: ["js/interval-help.js"]
  },
  "tutorial": {
    title: "Vormach-Tutorials & Demo-System",
    files: ["js/tutorial.js", "js/tutorial-recipes.js", "js/first-steps.js", "js/interval-lesson.js"]
  },
  "exercise-ui": {
    title: "Übungs-UI, Transportleiste & Pillen-Fenster",
    files: ["js/exercises.js", "js/melody-staff.js", "js/sing-along.js", "js/exercise-stage.js", "js/exercise-notation.js", "js/icons.js"]
  },
  "layout": {
    title: "Feste Übungshöhe (fitExerciseLayout) & Querformat",
    files: ["js/exercise-stage.js", "js/glass-controls.js", "manifest.webmanifest"]
  },
  "navigation": {
    title: "Routing, Modals, Popovers, Zurück & Hintergrund-Stopp",
    files: ["js/session-registry.js", "js/navigation.js", "js/lazy-modules.js", "js/about-window.js", "js/whats-new.js", "js/home-staff.js", "version.js", "app.js"]
  },
  "a11y-focus": {
    title: "Fokus beim Seitenwechsel und Neuaufbau, Listentasten, Namen & Zustände",
    files: ["js/a11y-focus.js", "js/exercise-stage.js", "js/profile.js", "js/profile-dropdowns.js"]
  },

  // ---------- Daten & Profil ----------
  "profile": {
    title: "Profil, Sicherung, Migrationen & Speicherfehler",
    files: ["js/profile.js", "js/profile-dropdowns.js", "js/profile-backup.js", "js/catalogs.js", "js/profile-schema.js", "js/hearing-comparison-storage.js", "js/state.js"]
  },
  "profile-merge": {
    title: "Zwei Profile zusammenführen: nichts verloren, nichts doppelt gezählt",
    files: ["js/profile-merge.js", "js/profile-backup.js", "js/profile-schema.js", "js/achievements.js", "js/practice-stats.js", "js/practice-mix.js"]
  },
  "device-sync": {
    title: "Abgleich zwischen Geräten: Zusammenführen, Löschen, Verschlüsselung & Ablage auf dem Server",
    files: ["js/device-sync.js", "js/qr-scanner.js", "js/jsqr.js", "js/sync-merge.js", "js/profile-merge.js", "js/profile-backup.js", "js/profile-schema.js", "js/practice-stats.js",
      ".github/cloudflare/device-sync.js", ".github/cloudflare/worker.js"]
  },
  "pull-refresh": {
    title: "Pull-to-Refresh: Ansichten, Gummiband-Physik, Wheel-Normierung, PWA-Update-Flow & Android-APK-Versionscheck",
    files: ["js/pull-refresh.js", "js/device-sync.js", "app.js", ".github/cloudflare/apk-download.js", ".github/cloudflare/worker.js", ".github/cloudflare/wrangler.jsonc"]
  },
  "practice-stats": {
    title: "Freiwillige Übungsstatistik: Entscheidung, Sperre, Löschen, Import & Reset",
    files: ["js/practice-stats.js", "js/achievements.js", "js/practice-insights.js", "js/profile.js", "js/profile-backup.js", "js/themes-mascot.js",
      "js/onboarding.js", "js/reminders.js", "js/daily-round.js", "js/categories.js", "js/categories-progress.js"]
  },
  "achievements": {
    title: "Meilensteine, Titel & Bonus-Themes",
    files: ["js/achievements.js", "i18n/achievements.js", "dev/lauscher-dev-profile.json"]
  },
  "themes": {
    title: "Themes, Hell/Dunkel & eigene Farben",
    files: ["js/themes-mascot.js", "js/state.js", "js/profile.js", "js/custom-theme-editor.js", "index.html", "css/color-vision.css"]
  },
  "reminders": {
    title: "Lokale Übe-Erinnerungen",
    files: ["js/reminders.js"]
  },
  "android-widgets": {
    title: "Android-Homescreen-Widgets (Snapshot, Themes, Datumswechsel, Bridge & Sitzungsschutz) & App-Rückkehr",
    files: [
      "js/android-widgets.js",
      "scripts/android/widgets/*.java",
      "scripts/android/WebViewWakeGuard.java",
      "scripts/android/res/drawable/*.xml",
      "scripts/android/res/layout/*.xml",
      "scripts/android/res/xml/*.xml",
      "scripts/android/res/values/*.xml",
      "scripts/android/res/values-night/*.xml",
      "scripts/android/res/values-ar/*.xml",
      "scripts/android/res/values-da/*.xml",
      "scripts/android/res/values-de/*.xml",
      "scripts/android/res/values-el/*.xml",
      "scripts/android/res/values-en/*.xml",
      "scripts/android/res/values-es/*.xml",
      "scripts/android/res/values-fi/*.xml",
      "scripts/android/res/values-fr/*.xml",
      "scripts/android/res/values-it/*.xml",
      "scripts/android/res/values-nb/*.xml",
      "scripts/android/res/values-nl/*.xml",
      "scripts/android/res/values-no/*.xml",
      "scripts/android/res/values-pl/*.xml",
      "scripts/android/res/values-pt/*.xml",
      "scripts/android/res/values-sv/*.xml",
      "scripts/android/res/values-tr/*.xml",
      "scripts/android/res/values-uk/*.xml",
      "scripts/android/res/values-ur/*.xml",
      "scripts/sync-android.sh"
    ]
  },
  "onboarding": {
    title: "Willkommens-Assistent & Startbildschirm",
    files: ["js/onboarding.js", "js/welcome-first-sound.js", "js/welcome-blocks.js", "js/welcome-music.js", "js/closing-music-performance.js"]
  },
  "knowledge": {
    title: "Wissen, Artikel & Instrumente",
    files: [...KNOWLEDGE_FILES, "js/knowledge-demos.js", "js/knowledge-ui.js", "js/knowledge-bridge.js", "js/why-sound.js"]
  },
  "i18n": {
    title: "Sprachpakete & Lazy-Loader",
    files: ["i18n.js", "i18n/*.js", "i18n/dist/*.js", "scripts/build-i18n.py"]
  },

  // ---------- Audio & Werkzeuge ----------
  "audio": {
    title: "Audio-Engine (Voice-Budget, Klavierklang, Raumklang)",
    files: ["audio.js", "js/audio-voices.js", "js/audio-demos.js", "js/audio-studio.js", "js/phrasing.js", "js/state.js"]
  },
  "instrument-mix": {
    title: "Klangwahl merken und wechselndes Instrument je Aufgabe",
    files: ["js/instrument-mix.js", "js/state.js", "js/playback.js", "js/tap-latency.js", "js/rhythm-tap.js", "js/listen-only.js", "js/profile.js", "js/catalogs.js", "js/profile-schema.js", "js/freeplay.js", "audio.js"]
  },
  "tuner": {
    title: "Tuner-DSP & Pitch-Erkennung",
    files: ["js/tuner.js", "js/tuner-dsp.js", "js/profile.js", "scripts/check-audio-pitch.js"]
  },
  "tools": {
    title: "Werkzeuge (Bordun, Transponieren, Klaviatur, Griffbrett, Klang-Labor, Metronom, Kapodaster, Nashville)",
    files: [
      "js/drone.js", "js/profile.js", "js/tuner-dsp.js", "js/transpose.js", "js/piano-guide.js", "js/fretboard.js", "js/freeplay.js",
      "js/metronome.js", "js/capo.js", "js/nashville.js", "js/tempo-display.js", "js/rhythm-wheel.js"
    ]
  },
  "tab-read": {
    title: "Tabs lesen – Griffstellen, Reihe, Auswertung, Fehler-Wiederholung und Einbindung",
    files: ["js/tab-read.js", "js/tablature.js", "js/catalogs.js", "js/profile-schema.js", "js/notation.js", "js/categories.js", "js/categories-notation.js", "js/practice-mix.js", "js/profile.js"]
  },
  "tab-ear": {
    title: "Tab nach Gehör – Phrasen, falsche Antworten, Auswertung, Hörpaar und Einbindung",
    files: ["js/tab-ear.js", "js/tab-phrases.js", "js/tablature.js", "js/catalogs.js", "js/profile-schema.js", "js/playback.js", "js/tap-latency.js", "js/rhythm-tap.js", "js/listen-only.js", "js/categories.js", "js/categories-notation.js", "js/practice-mix.js", "js/profile.js"]
  },
  "tab-bass": {
    title: "Bass im Tab – Auswahl, vier Saiten, Bassphrasen, Klang, Fehlergedächtnis, Links und Mixe",
    files: ["js/tab-read.js", "js/tab-ear.js", "js/tab-phrases.js", "js/tablature.js", "js/catalogs.js", "js/profile-schema.js", "js/homework.js", "js/practice-mix.js", "js/categories-notation.js", "js/state.js"]
  },
  "knowledge-figures": {
    title: "Grafiken im Wissen – Klaviatur, Stimmenlinien, Auswahl: Bild, Ton und Text stimmen überein",
    files: ["js/knowledge-figures.js", "js/knowledge-figures-chords.js", "js/knowledge-demos.js", "js/music-utils.js", "knowledge.js", "knowledge/chords.js", "knowledge/copy/chords.js"]
  },
  "guide-figures": {
    title: "Anleitungen „So funktioniert’s“ – Probe-Aufgaben, Stufen und Übungsnamen stimmen mit App und Text überein",
    files: [
      "js/guide-figures.js", "js/guide-figures-harmony.js", "js/guide-figures-chords.js", "js/guide-figures-scales.js", "js/guide-figures-rhythm.js", "js/guide-figures-warmup.js", "js/guide-figures-tablature.js", "js/guide-figures-tab-exercises.js", "js/guide-figures-notation.js", "js/guide-figures-production.js", "js/knowledge-figures-sound.js", "js/soundstage.js", "js/studio-eq.js", "js/studio-balance.js", "js/studio-reverb.js", "js/studio-comp.js", "js/tab-ear.js", "js/tab-phrases.js", "js/tab-symbols.js", "js/tab-chords.js", "js/tab-place.js", "js/tab-dictation.js", "js/knowledge-figures.js", "js/knowledge-figures-rhythm.js", "js/warmup.js", "js/categories.js", "js/categories-intervals.js",
      "js/generators.js", "js/tab-read.js", "knowledge.js", "knowledge/copy/guides.js", "knowledge/guides/*.js"
    ]
  },
  "knowledge-figures-cadences": {
    title: "Grafiken im Wissen „Kadenzen“ – Stimmen, Akkorde und Texte stimmen überein",
    files: ["js/knowledge-figures.js", "js/knowledge-figures-cadences.js", "js/notation.js", "js/music-utils.js", "knowledge.js", "knowledge/cadences.js", "knowledge/copy/cadences.js"]
  },
  "knowledge-figures-lines": {
    title: "Grafiken im Wissen „Melodie“ und „Kontrapunkt“ – Linien, Satzregeln und Obertöne stimmen",
    files: ["js/knowledge-figures.js", "js/knowledge-figures-lines.js", "js/knowledge-figures-cadences.js", "js/music-utils.js", "knowledge.js", "knowledge/intervals.js", "knowledge/copy/melody.js", "knowledge/copy/counterpoint.js"]
  },
  "knowledge-figures-scales": {
    title: "Grafiken zu Intervallen, Solfège und Modi – Bild, Ton und Text stimmen überein",
    files: ["js/knowledge-figures-scales.js", "js/knowledge-figures.js", "js/knowledge-demos.js", "js/knowledge-ui.js", "js/music-utils.js", "knowledge/intervals.js", "knowledge/solfege.js", "knowledge/solfege-minor.js", "knowledge/modes.js", "knowledge/copy/intervals.js", "knowledge/copy/solfege.js", "knowledge/copy/modes.js"]
  },
  "knowledge-figures-keys": {
    title: "Grafiken zu Tonarten und Quintenzirkel – Namen, Töne, Notenbild, gemeinsame Töne und Wege im Zirkel",
    files: ["js/knowledge-figures.js", "js/knowledge-figures-keys.js", "js/notation.js", "js/notation-theory.js", "js/music-utils.js", "knowledge.js", "knowledge/keys.js", "knowledge/copy/keys.js", "knowledge/copy/circle.js"]
  },
  "knowledge-figures-notation": {
    title: "Grafiken im Wissen zu Rhythmus, Notenschrift, Vortragszeichen und Tabulatur: Bild, Ton und Text stimmen überein",
    files: [
      "js/knowledge-figures-rhythm.js", "js/knowledge-figures-notation.js", "js/knowledge-figures-marks.js", "js/knowledge-figures-tablature.js",
      "js/knowledge-figures.js", "js/notation-terms.js", "js/notation.js", "js/tablature.js", "knowledge.js", "knowledge/shared/rhythm.js",
      "knowledge/copy/rhythm.js", "knowledge/copy/notation.js", "knowledge/copy/tablature.js"
    ]
  },
  "knowledge-figures-vocals": {
    title: "Grafiken im Wissen „Gesang“ – Modellklang, Obertöne, Stimmfächer und Chorstimmung: Bild, Ton und Text stimmen überein",
    files: ["js/knowledge-figures-vocals.js", "js/knowledge-figures.js", "knowledge.js", "knowledge/copy/vocals.js"]
  },
  "knowledge-figures-sing-and-play": {
    title: "Grafiken im Wissen „Singen & Spielen“ – Zeitraster, Übeschritte, Übungen und Tonart: Bild, Ton und Text stimmen überein",
    files: ["js/knowledge-figures-sing-and-play.js", "js/knowledge-figures-timeline.js", "js/knowledge-figures.js", "knowledge.js", "knowledge/copy/sing-and-play.js"]
  },
  "knowledge-figures-arranging": {
    title: "Grafiken im Wissen „Arrangieren“ – Spuren, Spannungsbogen, Register und Reharmonisation: Bild, Ton und Text stimmen überein",
    files: ["js/knowledge-figures-arranging.js", "js/knowledge-figures-timeline.js", "js/knowledge-figures.js", "knowledge.js", "knowledge/copy/arranging.js"]
  },
  "knowledge-figures-sound": {
    title: "Grafiken im Wissen zu Physik, Intonation und Produktion: Zahlen in Bild, Ton und Text stimmen überein",
    files: ["js/knowledge-figures.js", "js/knowledge-figures-sound.js", "js/knowledge-figures-physics.js", "js/knowledge-figures-intonation.js", "js/knowledge-figures-production.js", "js/audio-studio.js", "js/studio-comp.js", "js/intonation.js", "knowledge.js", "knowledge/overtones.js", "knowledge/copy/physics.js", "knowledge/copy/intonation.js", "knowledge/copy/production.js"]
  },
  "piano-comping": {
    title: "Artikel „Klavier: vom Akkordblatt zum Song“ – Griffe, Muster, Bilder, Hörknöpfe und Wiedergabe",
    files: ["js/piano-comping.js", "js/knowledge-demos.js", "js/knowledge-ui.js", "js/music-utils.js", "knowledge.js", "knowledge/articles/24-piano-comping.js"]
  },
  "tab-path": {
    title: "Artikel „Stimmt dieser Tab?“, Lernpfad „Tabs lesen lernen“ und Wege zu Griffbrett und Wissen – Beispiele, Schritte, Instrument, Grenzen",
    files: ["js/learning-paths.js", "js/tablature.js", "js/tab-phrases.js", "js/catalogs.js", "js/profile-schema.js", "js/practice-mix.js", "js/categories-notation.js", "js/fretboard.js", "js/knowledge-demos.js", "js/knowledge-ui.js", "knowledge.js", "knowledge/articles/23-tablature.js"]
  },
  "tab-symbols": {
    title: "Spielzeichen – Katalog, Antworten ohne zweite Lösung, Texte ohne Verrat, Auswertung und Einbindung",
    files: ["js/tab-symbols.js", "js/tablature.js", "js/catalogs.js", "js/profile-schema.js", "js/playback.js", "js/tap-latency.js", "js/rhythm-tap.js", "js/listen-only.js", "js/categories.js", "js/categories-notation.js", "js/practice-mix.js", "js/profile.js"]
  },
  "tab-chords": {
    title: "Akkorde im Tab – Griffe, genau eine richtige Antwort, Texte ohne Verrat, Auswertung, Hörpaar und Einbindung",
    files: ["js/tab-chords.js", "js/tablature.js", "js/fretboard.js", "js/catalogs.js", "js/profile-schema.js", "js/playback.js", "js/tap-latency.js", "js/rhythm-tap.js", "js/listen-only.js", "js/categories.js", "js/categories-notation.js", "js/practice-mix.js", "js/profile.js"]
  },
  "tab-place": {
    title: "Griffe setzen – Töne, Regel für eigene Griffe, Texte ohne Verrat, Auswertung, Griffbrett-Baustein und Einbindung",
    files: ["js/tab-place.js", "js/tab-input.js", "js/tab-chords.js", "js/tablature.js", "js/fretboard.js", "js/catalogs.js", "js/profile-schema.js", "js/playback.js", "js/tap-latency.js", "js/rhythm-tap.js", "js/listen-only.js", "js/homework.js", "js/categories.js", "js/categories-notation.js", "js/practice-mix.js", "js/profile.js"]
  },
  "tab-dictation": {
    title: "Tab-Diktat – Ausschnitt, gleiche Töne auf anderen Saiten, Eingabe, Texte ohne Verrat, Auswertung, Tab in der Bühne und Einbindung",
    files: ["js/tab-dictation.js", "js/tab-input.js", "js/tab-phrases.js", "js/tab-chords.js", "js/tablature.js", "js/catalogs.js", "js/profile-schema.js", "js/playback.js", "js/tap-latency.js", "js/rhythm-tap.js", "js/listen-only.js", "js/homework.js", "js/categories.js", "js/categories-notation.js", "js/practice-mix.js", "js/profile.js"]
  },
  "tablature": {
    title: "Tabulatur (Tab-Bild, Vorlesetext, Tab im Griffbrett)",
    files: ["js/tablature.js", "css/tablature.css", "js/fretboard.js"]
  },
  "tab-techniques": {
    title: "Technik-Klänge im Tab – Tonhöhenverlauf, gebundene Töne, Bending, Vibrato, gedämpfte Klänge",
    files: ["audio.js", "js/audio-voices.js", "js/tablature.js", "js/tab-phrases.js"]
  },
  "warmup": {
    title: "Einsingen",
    files: ["js/warmup.js", "js/audio-demos.js"]
  },
  "mascot": {
    title: "Maskottchen-Effekte",
    files: ["js/mascot-fx.js", "js/themes-mascot.js"]
  },
  "pwa": {
    title: "Service Worker & PWA-Update",
    files: ["sw.js", "scripts/build-sw.py", "app.js", "js/session-registry.js", "version.js", "manifest.webmanifest"]
  },
  "rhythm-tap": {
    title: "Nachklopfen: Einmessen der Tipp-Verzögerung und „Nur anhören“",
    files: ["js/playback.js", "js/tap-latency.js", "js/rhythm-tap.js", "js/listen-only.js"]
  },
  "listen-only": {
    title: "„Nur hören“, Summ-Pause und Solfège-Schleife",
    files: ["js/playback.js", "js/tap-latency.js", "js/rhythm-tap.js", "js/listen-only.js", "js/exercises.js", "js/melody-staff.js", "js/sing-along.js"]
  },
  "root-choice": {
    title: "Auswahl von Grundton, Tonart und Umfang am Badge",
    files: ["js/generators.js", "js/review-memory.js", "js/root-choice.js", "js/notation-generators.js"]
  },
  "saved-data": {
    title: "Feste Vergleichsliste: IDs, Fortschritts-Schlüssel, geteilte Links, alte Profile",
    files: ["js/catalogs.js", "js/profile-schema.js", "js/homework.js", "js/settings-share.js", "js/practice-mix.js", "js/profile.js", "js/categories-progress.js", "js/learning-paths.js", "js/achievements.js", "js/themes-mascot.js", "js/exam.js"]
  },
  "audit": {
    title: "Audit-Regressionen (Pakete 0.x–4.x)",
    files: []
  },

  // ---------- Nur Tier „deep“: Läufe in Kindprozessen (läuft über --tier=deep, nicht über test-scope) ----------
  "deep": {
    title: "Kindprozess-Läufe: Suite-Unabhängigkeit, Zeitzonen-Matrix & Tuner-Tonhöhe (scripts/check-audio-pitch.js)",
    files: []
  }
};

const TIERS = ["fast", "standard", "deep"];

module.exports = { SUITES, TIERS };
