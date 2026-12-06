# AGENTS.md – Lauscher (Projekt Lauschebär)

Zentrale Einstiegsseite für alle KI-Assistenten (Claude, Gemini, Codex usw.).
Die vollständigen Konventionen, Layout-Regeln, i18n-Details und Release-Abläufe stehen in [CLAUDE.md](CLAUDE.md) – vor größeren Änderungen dort nachsehen.

## Arbeitsregeln (Kurzfassung)
- Mit dem Nutzer wird **Deutsch** gesprochen.
- **Dateinamen im Repository sind immer auf Englisch.**
- **Kein npm, kein Bundler, keine ES-Module, keine CDNs/Netzwerkaufrufe.** Alle Skripte laufen als klassische globale `<script>`-Tags in [index.html](index.html).
- Nach Änderungen an Web-Dateien (`index.html`, `styles.css`, JS, Fonts, Samples) immer ausführen:
  1. `python3 scripts/build-i18n.py` *(nach Änderungen an `i18n/*.js`)*
  2. `python3 scripts/build-sw.py`
  3. `python3 scripts/build-mobile-bundle.py`
  4. `python3 scripts/check-project.py`
  5. `./scripts/sync-android.sh --no-open`
  6. `./scripts/sync-ios.sh --no-open`
- **Releases:** immer exakt nach [RELEASING.md](RELEASING.md) (Schritt für Schritt, mit Pause für den APK-Build durch den Nutzer).
- Neue JS-/CSS-Dateien nur in [index.html](index.html) einbinden – sowohl `scripts/build-sw.py`, `scripts/build-mobile-bundle.py` als auch `scripts/sync-android.sh`, `scripts/sync-ios.sh` und `scripts/check-project.py` lesen sie dort automatisch aus.

## Modul- & Dateikarte
Große Dateien nie komplett einlesen, sondern gezielt per `grep -n` suchen.

| Datei | Inhalt |
|---|---|
| [index.html](index.html) | Gesamtes Markup, Inline-Pre-Render-Skript im `<head>`, verbindliche `<script>`-Ladereihenfolge |
| [styles.css](styles.css) | Alle Themes (`data-theme` / `data-appearance`), RTL (`dir="rtl"`), Exercise-Layout (`.fit-1`…`.fit-3`, `@container exstage`) |
| [audio.js](audio.js) | `AudioEngine`, `EarLabSampledInstrument`, Limiter, Reverb, iOS-Audio-Unlock |
| [js/catalogs.js](js/catalogs.js) | Themes, Custom-Theme-Persistenz, Profil-Defaults & Musik-Kataloge |
| [js/state.js](js/state.js) | `AppState`, `state`, `audioEngine`, Einstellungs-/Theme-/Sprach-Sync |
| [js/notation.js](js/notation.js) | Notensystem- & Rhythmus-SVG-Renderer, Melodie-/Kadenz-/Akkord-/Groove-Builder |
| [js/navigation.js](js/navigation.js) | Routing, History, Capacitor-Bridge, Über/Rechtliches & Startseiten-Zitate |
| [js/knowledge-ui.js](js/knowledge-ui.js) | Wissens-Hub, Artikel, Referenzen, Quintenzirkel & interaktive Theorie-Tools |
| [js/categories.js](js/categories.js) | Kategorie-Übersichten (`#viewCategory`) & Kategorie-Hilfeseiten |
| [js/generators.js](js/generators.js) | Sitzungs-Gedächtnis (Anti-Repeat) & alle Übungs-Generatoren (`generateExercise`) |
| [js/exercises.js](js/exercises.js) | Übungs-UI, Klaviaturen, Melodie-Notensystem, Mitsingen, `renderUI` & Antwort-Kacheln |
| [js/exercise-stage.js](js/exercise-stage.js) | Feste Übungshöhe (`fitExerciseLayout`), Streak, Music-Juice & zentrale Bühne/Maskottchen |
| [js/exercise-notation.js](js/exercise-notation.js) | Notenlesen- & Symbol-Übungs-UI, Inline-Notationskopf, Warteschlange & Nur-Hören |
| [js/playback.js](js/playback.js) | `handleAnswer`, Rhythmus-Tap-Pad, EQ-Vergleich, Nur-Hören & `playSequence` |
| [js/intonation.js](js/intonation.js) | Intonations-Trainer (`intonation`, Kategorie Intervalle): zu tief / sauber / zu hoch über Bordun bzw. Akkord, 5 Stufen (35 → 5 Cent), rein gestimmter Bezug |
| [js/soundstage.js](js/soundstage.js) | Produktions-Übung „Stereobild & Panorama“ (`prod-soundstage`): Panning je Spur, 4 Stufen, Halbkreis-Bühne & Solo/Vollmix-A/B |
| [js/profile.js](js/profile.js) | Mixer-Sync, Home-Schnellmix, Pausen-Erinnerung, Konto, Farb-Editor, Toasts, Backup & Reset |
| [app.js](app.js) | Einstiegspunkt: `DOMContentLoaded`-Init & PWA-Registrierung |
| [js/warmup.js](js/warmup.js) | Einsing-Helfer (`#viewWarmup`) |
| [js/metronome.js](js/metronome.js) | Praxis-Metronom (`#viewMetronome`) |
| [js/tuner.js](js/tuner.js) | Chromatischer Tuner (`#viewTuner`) |
| [js/freeplay.js](js/freeplay.js) | Klang-Labor / Freies Spiel (`#viewFreeplay`) |
| [js/fretboard.js](js/fretboard.js) | Gitarren-Griffbrett (`#viewFretboard`) |
| [js/onboarding.js](js/onboarding.js) | Willkommens-Wizard & Startup-Splash (`#welcomeOnboarding`, `#startupSplash`) |
| [js/exam.js](js/exam.js) | Kategorie-Prüfungsmodus, Auswertung, Audio-Review & Verlauf |
| [i18n.js](i18n.js) + `i18n/*.js` → `i18n/dist/lang-*.js` | Runtime-Engine + ko-lokalisierte Quellen (`static.js`, `quotes.js`, `tables.js`, `phrases-{core,exercises,tools,sing,midi}.js`, `notation-terms.js`, `achievements.js`) → per [scripts/build-i18n.py](scripts/build-i18n.py) in Pro-Sprache-Bundles aufgeteilt (DE/EN synchron, 8 weitere lazy) |
| `knowledge.js`, `knowledge-{ar,en,es,fr,it,pl,tr,uk,ur}.js` | Wissensartikel, interaktive Theorie-Tools & Kategorie-Hilfen (10 Sprachen) |
| [legal.js](legal.js) | Datenschutzerklärung, Nutzungsbedingungen & Open-Source-Lizenzen (auch für `privacy.html`, `terms.html`, `licenses.html`) |
| [version.js](version.js) | Einzige Quelle für Version & Build-Nummer (`scripts/bump-version.py`) |
| [scripts/check-project.py](scripts/check-project.py) | Prüft Dateien, JS-Syntax, globale Scope-Kollisionen, i18n/Knowledge-Parität, PWA, Logik-Tests & Bundle-Stand |
| [scripts/run-tests.js](scripts/run-tests.js) | Automatisierte Node-Logik-Tests (Tuner-DSP, alle Übungs-Generatoren, Rhythmus-Tap, Notation, Nashville, Meilensteine) |
| [scripts/build-sw.py](scripts/build-sw.py) | Erzeugt [sw.js](sw.js) für PWA & Offline-Betrieb (`--check` prüft den Stand) |
| [scripts/build-mobile-bundle.py](scripts/build-mobile-bundle.py) | Erzeugt die Einzeldatei [lauscher-mobile.html](lauscher-mobile.html) (nie direkt bearbeiten) |
| [scripts/sync-android.sh](scripts/sync-android.sh) | Prüft, baut Bundle, klont Webdateien dynamisch nach `~/Documents/lauscher-android/www/` & führt `cap sync android` aus |
| [scripts/sync-ios.sh](scripts/sync-ios.sh) | Prüft, baut Bundle, klont Webdateien dynamisch nach `~/Documents/lauscher-ios/www/`, pflegt `Info.plist`/`capacitor.config.json` & führt `cap sync ios` (SPM) aus |
