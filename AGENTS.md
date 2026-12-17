# Lauscher (Projekt Lauschebär)

Web-App für Gehörbildung und Musiktheorie mit dem Waschbär-Maskottchen „Lauschebär“. Läuft komplett im Browser, ohne Backend, Login oder Tracker. Mit dem Nutzer wird **Deutsch** gesprochen.

Diese Datei ist die gemeinsame Anleitung für alle KI-Assistenten (Claude lädt sie über [CLAUDE.md](CLAUDE.md), Gemini, Codex & Co. lesen sie direkt). Detailwissen steht in `.claude/rules/` – **vor Arbeit im jeweiligen Bereich lesen** (Claude lädt die Dateien automatisch, sobald passende Dateien geöffnet werden):

| Datei | Wann lesen |
|---|---|
| [.claude/rules/ui-design.md](.claude/rules/ui-design.md) | Oberfläche, styles.css, Ansichten (Konto, Einstellungen, Wissen, Werkzeuge, Prüfungen), Querformat, Schrift, Themes |
| [.claude/rules/exercise-modes.md](.claude/rules/exercise-modes.md) | Übungsmodi & Registry, Generatoren, Fehler-Wiederholung, Tagesrunde, Entdecker-Modus, Hausaufgaben, Tutorials |
| [.claude/rules/audio.md](.claude/rules/audio.md) | audio.js, Wiedergabe, Rhythmus-Latenz, iOS-Audio, Mikrofon/Tuner, Hintergrund |
| [.claude/rules/data-storage.md](.claude/rules/data-storage.md) | Profil, Import/Export, Erststart, eigene Themes, Übungsstand, Statistik |
| [.claude/rules/native-apps.md](.claude/rules/native-apps.md) | Capacitor-Sync Android/iOS, Java-Plugins, MIDI, Erinnerungen |
| [.claude/rules/pwa-deploy.md](.claude/rules/pwa-deploy.md) | Service Worker, Mobile-Bundle, GitHub-Pages-Deployment |
| [.claude/rules/samples-mascot.md](.claude/rules/samples-mascot.md) | Audio-Samples (privates Repo, Lizenzen, Aufnahme-Pipeline), Maskottchen-Bundles |
| [.claude/rules/testing.md](.claude/rules/testing.md) | Logik-Tests (`scripts/run-tests.js`, `scripts/tests/`), Tiers, Isolation, Allowlists, check-project & test-scope |
| [RELEASING.md](RELEASING.md) | Releases – verbindlicher Schritt-für-Schritt-Ablauf |

## Immer beachten

- **Vanilla JS, kein Framework, kein npm, kein Build-Schritt, keine ES-Module, keine externen Bibliotheken, CDNs, Analytics oder Netzwerkaufrufe.** Datenschutz ist ein Kernversprechen. Die **Content-Security-Policy** (`<meta http-equiv>` in index.html, privacy.html, terms.html, licenses.html) erlaubt nur `'self'` (plus `data:`/`blob:` wie dort angegeben); kein `eval`/`new Function`/Blob-Worker. Muss sie sich ändern, bewusst anpassen statt entfernen.
- **`"use strict"`** in allen App-Skripten, bei neuen Dateien direkt nach dem Kopfkommentar (innerhalb der ersten 25 Zeilen; ein Logik-Test prüft das). Folgen: `this` in normalen Funktionen `undefined`, Schreibzugriffe auf `Object.freeze`-Objekte werfen, Funktionsdeklarationen in Blöcken sind blocklokal.
- **Die Übungsansicht scrollt nie** (siehe „Layout-Regel“ unten).
- **Alle Texte in 10 Sprachen** (siehe „Mehrsprachigkeit“).
- **iPhone-Audio:** Klang nur direkt im Tipp starten – `prepareAudioNonBlocking()` statt `await ensureAudioReady()` vor dem Abspielen (Details in audio.md).
- **`:hover`-Regeln nur in `@media (hover: hover) { … }`**, sonst bleiben sie auf Touch-Geräten hängen.
- **Schrift:** Basis-UI & Fließtext nur **Lauscher Sans** (angepasster SIL-OFL-Fork von Andika 7.000, [fonts/LauscherSans/](fonts/LauscherSans/), Build-Skript [scripts/build-font.py](scripts/build-font.py)); dosierte Überschriften, Marke & Bühnen-Titel über `--font-display` (**Lauscher Display**, angepasster SIL-OFL-Fork von Ysabeau, [fonts/LauscherDisplay/](fonts/LauscherDisplay/), Build-Skript [scripts/build-display-font.py](scripts/build-display-font.py)). Keine sonstigen `font-family`-Werte (Ausnahmen SVG-`<text>` und Canvas, dort „Lauscher Sans“ nennen). Neue `color-mix()`-Werte bekommen davor eine einfache Rückfallfarbe; `@container exstage`-Layouts brauchen eine Entsprechung unter `:root.no-container-queries` (bzw. einen Grund in `NO_CONTAINER_QUERY_FALLBACKS`, scripts/tests/guards-css.test.js; prüfen mit `runLauscherSmoke({ emulateNoContainerQueries: true })`).
- **Barrierefreiheit:** Modals über `setModalVisibility` (Fokus, `.app-shell` inert, Escape) und in `MODAL_BACKDROP_IDS` (js/navigation.js) eintragen; neue Pillen-Fenster in `PILL_POPOVER_PAIRS` (js/navigation.js: Schließen, Android-„Zurück“, Escape, `aria-expanded`; Pille in index.html mit `aria-controls`), sonstige Popovers in `hasOpenTransientPopover()`. Reiter (`role="tablist"`) nur für echte Bereiche mit `role="tabpanel"`, Filter/Segmente als `role="group"` + `aria-pressed`. Richtig/Falsch über `announceForScreenReader` (`#a11yAnnouncer`). Kleine Knöpfe bekommen auf Touch-Geräten eine 44-px-Tippfläche (Liste am Ende von styles.css). Kein `outline: none` ohne Ersatz-Fokusring, keine Überschriften in `<button>` (Titel als `<span>`). Statusfarben als Schrift nur über `--status-ok-text` / `--status-warn-text` / `--status-err-text` (≥ 4,5:1), `--status-*` nur für Flächen und Rahmen.
- **Neue Klang-/Mikrofon-Sitzungen** in `stopAllAudioSessionsForBackground()` (js/navigation.js) und `canApplyPwaUpdateNow` (app.js) eintragen.
- **Speicher:** `localStorage`-Zugriffe immer in `try/catch`. Gespeicherte Strukturen nie ohne Migration ändern (siehe „Daten & Speicher“). Tageswerte immer nach lokaler Zeit (`getLocalDateKey` / `getLevelStatsDay`), nie `Math.floor(ms / 86400000)`.
- **Destruktive Aktionen:** Wiederherstellbares sofort löschen und per `showUndoToast(msg, onUndo)` zurückholbar machen; Unwiderrufliches (Konto-/App-Reset) braucht eine zweite Bestätigung.
- **Rechtstexte** ([legal.js](legal.js), `LAUSCHER_LEGAL_DOCS`, DE maßgeblich + EN) bei neuen Funktionen, Datenverarbeitungen, Bibliotheken, Fonts oder Samples nachpflegen. Die App zeigt sie im Über-Fenster (`openAboutLegal`, `#aboutLegalPane`), privacy.html, terms.html und licenses.html laden dieselbe Datei. Solange `LAUSCHER_LEGAL_DRAFT = true`, erscheint ein Entwurfs-Hinweis.
- **Erzeugte Dateien nie von Hand bearbeiten:** `sw.js`, `i18n/dist/*`, `lauscher-mobile.html`, `samples/*-bundle.js`.
- **Dateinamen im Repo immer auf Englisch.** Kommentare meist Deutsch, Bezeichner Englisch.
- Abgeschaltete, aber aufbewahrte Features über Schalter-Konstanten (z. B. `ONBOARDING_WELCOME_MELODY_ENABLED` in js/onboarding.js) statt gelöschtem Code.

## Nach Änderungen

1. `i18n/*.js` geändert → `python3 scripts/build-i18n.py`
2. Web-Dateien geändert → `python3 scripts/build-sw.py` und `python3 scripts/build-mobile-bundle.py`
3. `python3 scripts/check-project.py` (bei Textänderungen `--strict`) – prüft Dateien, JS-Syntax, globale Namens-Kollisionen, nicht deklarierte Namen & IDs, i18n-/Wissens-Parität, PWA, Logik-Tests ([scripts/run-tests.js](scripts/run-tests.js), Tier `standard`), `i18n/dist/` und Bundle-Stand. Optionen: `--no-bundle`, `--no-tests` (statische Wächter laufen trotzdem), `--tier=fast|standard|deep`.
   - **Welche Prüfung wann** – `python3 scripts/test-scope.py` zeigt es für den aktuellen Stand (Diff gegen `main`). Logik-Tests nicht nach jedem Zwischenschritt, sondern gezielt:

     | Was geändert? | während der Arbeit | vor Abschluss/Commit | nur vor Release |
     |---|---|---|---|
     | CSS, Theme, Layout | `node scripts/run-tests.js --tier=fast` | `check-project.py --no-tests` + Smoke-Test | alle: `check-project.py --strict --tier=deep` (RELEASING.md) |
     | Texte, i18n, Wissen, Recht | `--tier=fast` | `check-project.py --strict --no-tests` + Text-Smoke-Test | ↑ |
     | JS-Logik (`js/*.js`, `app.js`, `i18n.js`) | `run-tests.js --suite=…` (laut test-scope) | `check-project.py` (vollständig) | ↑ |
     | Audio (`audio.js`, Tuner, Mikrofon, Samples) | `--suite=audio,tuner,…` | `check-project.py` | ↑ + `audio-audit.py --check`, wenn seit dem letzten Tag geändert |
     | Tests & Prüfskripte (`scripts/tests/`, `run-tests.js`) | `run-tests.js` (alle Suiten) | `check-project.py` | ↑ |
4. Im Browser prüfen (Konsole fehlerfrei; je nach Änderung Mobilbreite, dunkles Theme, weitere Sprache, RTL). Übungs-Layouts mit dem Smoke-Test (siehe „Testen“).
5. **Immer, ohne Nachfrage:** `./scripts/sync-android.sh --no-open` **und** `./scripts/sync-ios.sh --no-open` (ändert nichts im Repo; die IDEs öffnet der Nutzer selbst).

- Frischer Checkout oder Worktree: zuerst `scripts/samples.sh pull` (Samples liegen in einem privaten Repo).
- Neue JS-/CSS-Dateien nur in [index.html](index.html) einbinden – Build-, Sync-, SW- und Prüfskripte lesen sie dort aus. Neue Web-Dateien, die nicht über index.html laden, in `collect_assets()` ([scripts/build-sw.py](scripts/build-sw.py)) aufnehmen, sonst fehlen sie online.
- `docs/` ist per `.gitignore` ausgeschlossen und liegt nur lokal im Haupt-Checkout (`~/Documents/GitHub/projekt-lauschebear/docs/`: Audits, Konzepte). Wünsche „für später“ in `docs/ideas.md` eintragen und dort vor Arbeiten an betroffenen Bereichen nachsehen. Nichts aus `docs/` committen.

## Architektur

Alle Dateien sind klassische globale Skripte mit gemeinsamem Scope; [index.html](index.html) lädt sie in fester Reihenfolge (dort nachsehen, neue Dateien hinter ihre Abhängigkeiten setzen). Große Dateien nie komplett einlesen, sondern per `grep -n` gezielt suchen.

**Basis**
- [audio.js](audio.js): WebAudio-Engine (`AudioEngine`, Sampler, Synth-Rückfall, Hall, Limiter), lädt Samples aus `window.EARLAB_SAMPLE_PACKS`.
- [i18n.js](i18n.js) + `i18n/*.js` → `i18n/dist/lang-*.js`: Übersetzungs-Engine (`tr`, `tf`) und Quellen.
- [knowledge.js](knowledge.js) + `knowledge-xx.js`: Wissensartikel, Theorie-Tools & Kategorie-Hilfen.
- [version.js](version.js): Version & Build-Nummer. [legal.js](legal.js): Rechtstexte.
- [styles.css](styles.css): alle Styles & Themes (CSS-Variablen, `data-theme`/`data-appearance`/`data-lang`, RTL über `dir="rtl"`), Übungs-Verdichtung `.fit-*` am Ende.
- [app.js](app.js): Einstieg (`DOMContentLoaded`-Init, Audio-Unlock, PWA-Registrierung & -Update).

**Kern (js/)**
- `music-utils.js`: einzige Quelle für Tonnamen (`NOTE_NAMES`, `GERMAN_*`, `INTL_*`), `normalizePitchClass`, `midiToFreq`/`freqToMidi`, `midiToNote`/`noteToMidi`, `midiToGermanNote`, `formatPitchClassDisplay` – neue Tonnamen-Logik hier statt eigener Arrays. HTML immer über das zentrale `escapeHtml()` escapen.
- `catalogs.js`: Themes, Visual-Prefs, Profil-Defaults, Musik-Kataloge, **`EXERCISE_MODE_REGISTRY`**, Profil-Migration (`PROFILE_SCHEMA_VERSION`).
- `state.js`: `AppState`, `state`, `audioEngine`, Theme-/Sprach-/Settings-Sync, `applyPracticeProgressToSettings`.
- `achievements.js`: Meilensteine, Titel & Bonus-Themes. Zum Testen: [dev/lauscher-dev-profile.json](dev/lauscher-dev-profile.json) über „Profil laden“ schaltet alles frei (nach neuen Meilensteinen `python3 scripts/build-dev-profile.py`).
- `navigation.js`: Routing (`switchView`), History, Modals (`setModalVisibility`), Capacitor-Brücke, Tab-Swipe, Über-/Rechts-Fenster, Startseiten-Zitate.
- `profile.js`: Mixer-Sync, Home-Schnellmix, Konto, eigene Dropdowns, Farb-Editor, Toasts, Profil-Sicherung & Reset.
- `categories.js`: Kategorie-Seiten (`#viewCategory`, `CATEGORY_PAGE_BUILDERS`), Stufen-Fortschritt (`profile.levelStats`), Kategorie-Hilfen.
- `generators.js`: Sitzungs-Gedächtnis & alle Übungs-Generatoren (`generateExercise`).
- `exercises.js`: Übungs-UI, Klaviaturen, Antwort-Kacheln, `renderUI`. `exercise-stage.js`: feste Übungshöhe (`fitExerciseLayout`), Bühne, Maskottchen, Streaks. `exercise-notation.js`: Notenlesen- & Symbol-UI.
- `playback.js`: Auswertung (`handleAnswer`), `playSequence` (`PLAY_SEQUENCE_EXACT_HANDLERS`), Rhythmus-Tap-Pad, Nur-Hören-Modus.
- `notation.js`: Notensystem- & Rhythmus-SVG-Renderer. `notation-terms.js`: Notationssymbole (Übung `notation-symbols` & Nachschlagewerk).
- `knowledge-ui.js`: Wissens-Hub, Artikel, Quintenzirkel (`#viewCircle`). `knowledge-bridge.js`: „Warum?“-Fenster & „Jetzt im Gehör trainieren“.
- `tutorial.js` + `tutorial-recipes.js`: Vormach-Tutorials pro Übungsmechanik. `interval-help.js`: Intervall-Abstandshilfen. `tempo-display.js`: Tempo-Anzeige in BPM oder „langsam … schnell“ (Pille, Regler, Bühnentexte; im Entdecker-Modus standardmäßig ohne BPM).

**Übungsarten & Übe-Funktionen (js/)**
- `sing-match.js` + `pitch-capture.js`: Nachsing-Übungen „… treffen“ mit Mikrofon. `soundstage.js`: Stereobild & Panorama. `intonation.js`: Intonations-Trainer. `midi.js` + `midi-play.js`: MIDI-Eingabe & Spielübungen.
- `exam.js`: Prüfungsmodus (Wiederherstellung über `sessionStorage`). `daily-round.js`: Tagesrunde. `practice-mix.js`: gemerkte Übungen & Übe-Mixe. `learning-paths.js`: Lernpfade (Katalog `LEARNING_PATHS`, Fortschritt nur abgeleitet). `practice-insights.js`: Übe-Kalender, Wochenziel, „Gerade knifflig“ & Vergleichs-Drill. `homework.js`: Hausaufgaben-Links & QR-Code. `explorer.js`: Entdecker-Modus (Kinder & Einsteiger). `reminders.js`: lokale Übe-Erinnerungen (nur native App). `onboarding.js`: Willkommens-Assistent & Startbildschirm (`#welcomeOnboarding`, `#startupSplash`).

**Werkzeuge (js/)**
- `warmup.js` (Einsingen), `metronome.js`, `tuner.js` + `tuner-dsp.js`, `freeplay.js` (Klang-Labor), `fretboard.js` (Griffbrett), `piano-guide.js` (Klaviatur), `drone.js` (Bordun & Stimmton), `nashville.js` (Nashville-Zahlen + gemeinsame Tonarten-Helfer), `capo.js` (Kapodaster), `transpose.js` (transponierende Instrumente), `rhythm-wheel.js` (Rhythmus-Rad im Wissen).

**Navigation:** untere Leiste `#bottomNav` mit Übungen (`home`) | Werkzeuge (`tools`) | Wissen (`knowledge`) | Konto (`space`). Themes wählt man nur in den App-Einstellungen.

**Neuer Übungsmodus – Kurz-Checkliste** (Details in exercise-modes.md):
1. Genau ein Eintrag in der `EXERCISE_MODE_REGISTRY` (js/catalogs.js); Stufe & BPM nur über `getExerciseModeCurrentLevel` / `getExerciseModeLevelSettingKey` / `doesExerciseModeSupportBpm` abfragen, nie per `if (mode === …)`.
2. Generator, ggf. Handler in `PLAY_SEQUENCE_EXACT_HANDLERS`, Prüfungs-Auswertung in js/exam.js, Review-Pool in `getFocusScopeConfig`.
3. Texte in allen Sprachen, Layout per Smoke-Test prüfen.

## Layout-Regel: Übungen haben eine feste Höhe

- **Die Übungsansicht (`#viewExercise`) scrollt nie**, vor allem nicht mobil. Untere Leiste (Abspielen usw.) und Antwortmöglichkeiten müssen immer sichtbar und nutzbar sein.
- Aufbau: oberes Modul (`#exerciseModuleCard`) und Antwortbereich (`.bottom-dock`) behalten ihre Höhe; die **mittlere Bühne** (`.stage-wrapper`) nimmt nur den Restplatz und verdichtet sich per Container-Query (`@container exstage`) bis zur Querform bzw. reinen Textzeile.
- Reicht das nicht, setzt `fitExerciseLayout()` (js/exercise-stage.js) stufenweise `.fit-1` … `.fit-3` auf `#viewExercise` (Regeln am Ende von styles.css). `.fit-4` ist die Notreserve für sehr niedrige Fenster: immer zusammen mit `.fit-3` (Selektoren `#viewExercise.fit-3.fit-4 …`), die Bühne darf dort bis `EXERCISE_MIN_STAGE_PX_FIT4` (einzeilige Statuszeile) schrumpfen. Ein `ResizeObserver` misst neu (z. B. wenn die Vergleichskarte erscheint); innerhalb einer Aufgabe wird nur weiter verdichtet, nie zurück. Das Mitsing-Fenster (`#singAlongHint`, auch als automatische Einführung) ist ein Pillen-Fenster (`.module-inline-popover`) und verändert das Layout nicht.
- Gilt nur für `#viewExercise`. Andere Ansichten nutzen `.view-container` und dürfen scrollen – ihnen nicht die Klasse `.view-exercise-container` geben.
- Neue Blöcke im oberen Modul oder Antwortbereich brauchen auch `.fit-*`-Varianten. Prüfen auf 375×667, 360×640 und 375×548 (iPhone SE in Safari mit Leisten), im Querformat auf 568×320 und 667×300, jeweils auch nach einer falschen Antwort, mit allen Übungsarten und höchster Stufe (Messung: `view.scrollHeight <= view.clientHeight` und Bühne ≥ `EXERCISE_MIN_STAGE_PX`). Ein offenes Übungs-Tutorial erhöht `scrollHeight` um 4 px – vorher schließen. Querformat-Varianten: siehe ui-design.md.

## Mehrsprachigkeit (de, en, fr, es, it, pl, tr, uk, ur, ar)

- Deutsch ist Standard- und Quellsprache. Übersetzungen liegen **ko-lokalisiert** (alle Sprachen pro Schlüssel untereinander) in `i18n/`:
  - [i18n/static.js](i18n/static.js): statische UI-Texte (`data-i18n="key"` in index.html).
  - [i18n/quotes.js](i18n/quotes.js): Startseiten-Zitate (`LAUSCHEBAER_QUOTES`).
  - [i18n/tables.js](i18n/tables.js): Musik- und App-Tabellen (Intervalle, Akkorde, Modi, Rhythmus, Produktion, Profil …).
  - [i18n/notation-terms.js](i18n/notation-terms.js), [i18n/achievements.js](i18n/achievements.js): Notationssymbole bzw. Meilensteine.
  - `i18n/phrases-{core,exercises,tools,sing,midi}.js`: dynamische `tr("Deutsch", "English")`- und `tf(de, en, vars)`-Übersetzungen für die 8 übrigen Sprachen, nach deutschem Schlüssel.
- ⚠️ Wird ein deutscher Text in `tr()`/`tf()` geändert, denselben Schlüssel in der passenden `phrases-*.js` anpassen (`check-project.py --strict` findet fehlende). Neue Texte immer direkt für alle 10 Sprachen ergänzen; auch `tr()` mit Inline-Map (`{ fr: …, pl: … }`) braucht alle 8 Zielsprachen (`fr`, `es`, `it`, `pl`, `tr`, `uk`, `ur`, `ar`).
- **Kompilierte Pakete:** Die App lädt `i18n/dist/lang-xx.js` (committet, per `build-i18n.py` erzeugt, nie von Hand bearbeiten). index.html lädt DE und EN synchron; die übrigen stehen als Platzhalter `<script type="text/plain" data-lazy-i18n="xx" data-lazy-src="…">` und kommen per `ensureI18nLanguageLoaded` bei Start bzw. Sprachwechsel. Neue Quelldateien in `PREFERRED_SOURCE_ORDER` ([scripts/build-i18n.py](scripts/build-i18n.py)) eintragen.
- **Wissen:** Deutsch in [knowledge.js](knowledge.js), andere Sprachen in `knowledge-xx.js` über `registerKnowledgeBundle(lang, bundle)`. Nur DE und EN laden beim Start, der Rest lazy (`data-lazy-lang`, `ensureKnowledgeLanguageLoaded`), danach zeichnet `refreshKnowledgeDependentViews` neu.
- **Typografie & geschützte Leerzeichen:** Im Französischen ersetzt `applyFrenchTypography` (i18n.js) das Leerzeichen vor `: ; ! ? »` und nach `«` zentral durch U+202F – in kompilierten Sprachpaketen (`registerCompiledLanguagePack`), `tr()`-Inline-Maps und Wissenstexten (`pickLocalizedKnowledgeData` / `resolveLocalizedKnowledgeRender` / `lc()` in knowledge.js). In den Quellen also normale Leerzeichen schreiben; neue französische Textwege über diese Stellen führen. Zahl + Einheit (`440 Hz`, `100 %`, `{n} Min.`, `${bpm} BPM`) sowie Pfeile am Rand von Knopf-/Linktexten (`… →`, `▶ …`, `← …`) bekommen dagegen direkt in der Quelle ein geschütztes Leerzeichen (U+00A0), sonst landen Einheit bzw. Pfeil allein in der nächsten Zeile.
- Rechtstexte gibt es nur DE + EN (andere Sprachen zeigen EN).
- Bei Layout-Änderungen RTL (`ur`, `ar`) und lange Texte (uk/pl/fr) beachten. Das Inline-Skript im `<head>` von index.html setzt Theme, Sprache und `data-first-run` vor dem ersten Rendern – bei neuen Themes oder Sprachen anpassen.

## Daten & Speicher

- Alles lokal. `localStorage`: `lauschebaer_profile_v1`, `lauschebaer_visual_prefs_v1`, `lauschebaer_custom_themes_v1` (nur abgeleiteter Cache), sowie gerätespezifisch und bewusst nicht im Profil-Export `lauschebaer_tap_latency_v1`, `lauschebaer_midi_prefs_v1`, `lauschebaer_reminder_prefs_v1`. `sessionStorage` nur für Kurzzeit-Daten: `lauschebaer_active_exam_v1`, `lauscher_pwa_updated_v1`, `lauscher_pwa_reload_at_v1`.
- **Strukturänderungen nur mit Migration:** Das Profil trägt `schemaVersion` (`PROFILE_SCHEMA_VERSION`, js/catalogs.js). Bei Änderungen hochzählen und in `migrateUserProfileSchema()` einen Schritt ergänzen (läuft beim Laden und Import vor `sanitizeUserProfile`).
- Neue Schlüssel, die beim Profil-Import mitgeschrieben werden, ins Rollback von `commitProfileImport` aufnehmen; neue Übungs-Einstellungen, die einen Neustart überdauern sollen, in `PRACTICE_LEVEL_KEYS` / `PRACTICE_OPTION_RULES`. Details in data-storage.md.

## Version & Releases

- Einzige Quelle: [version.js](version.js) (`LAUSCHER_VERSION = { name, build, date }`; `name` = SemVer wie `0.9.0-beta`, `build` = Android `versionCode`, darf nie sinken). Über-Fenster (`renderAboutVersionBadge`), Kontakt-Mail und die Sync-Skripte lesen sie aus.
- Hochzählen nur per `python3 scripts/bump-version.py` (Build +1) bzw. `--name 0.9.1-beta`, nur bei echten Releases; `--show` zeigt den Stand. **[CHANGELOG.md](CHANGELOG.md) wird auf Englisch geführt**; Änderungen sammeln sich oben unter `## Unreleased`, das Skript macht daraus den Versionsabschnitt.
- Releases exakt nach [RELEASING.md](RELEASING.md) (Teil A KI → Teil B Nutzer baut signierte APK → Teil C KI: Push, Tag, GitHub-Release); zwischen A und C auf den Nutzer warten. APKs und Keystore nie ins Repo; der Release-Keystore liegt außerhalb und darf nie verloren gehen (sonst keine Updates mehr).
- Vor öffentlichem Store-Release: `[Platzhalter]` in der Datenschutzerklärung ausfüllen und `LAUSCHER_LEGAL_DRAFT = false` (legal.js).

## Testen

- Lokal: `python3 -m http.server 8000` (oder Doppelklick auf `Start-Lauscher.command`), dann `http://localhost:8000`. **Nicht per `file://` öffnen** (Chrome blockiert die Schriften).
- **Logik-Tests:** `node scripts/run-tests.js` (Tier `standard`, ~4 s); `--tier=fast` (Wächter, ~1 s) bzw. `--tier=deep` (Fuzzing ×100, Suite-Unabhängigkeit, Zeitzonen-Matrix, Tuner-Sweeps, ~20 s), Auswahl per `--suite=exam,homework` / `--filter="QR"`, anderer Zufall per `--seed=N`, Übersicht `--list`. Neue Tests als `scripts/tests/<bereich>.test.js` (Aufbau, Isolation, Allowlists: [.claude/rules/testing.md](.claude/rules/testing.md)).
- **Smoke-Test für Übungs-Layouts:** [scripts/browser-smoke.js](scripts/browser-smoke.js) (nur lokal) lädt die App in einem iframe fester Größe und prüft alle Modi der Registry (niedrigste & höchste Stufe, neu und nach falscher Antwort): kein Scrollen, Bühne ≥ Mindesthöhe, keine Überläufe, keine JS-Fehler; localStorage wird gesichert und zurückgeschrieben. Auf der lokalen Seite per `<script src="scripts/browser-smoke.js">` nachladen, dann `runLauscherSmoke({ viewports, langs, modes, kinds, levels, emulateNoContainerQueries, profilePatch })` (Standard: 375×667, 375×548, 667×300 · `de` · alle Modi, ca. 5 Min.; `emulateNoContainerQueries` stellt Safari 15.4–15.x nach, `profilePatch` z. B. die Abstandshilfe); Ergebnis in `window.__lauscherSmoke` (`summary`, `failures`). Der iframe meldet sich als Maus-Gerät (`pointer: fine`) – Touch-Regeln nur per echter Viewport-Emulation prüfbar. Nach Layout-Änderungen an Übungen statt Handmessungen nutzen.
- **Text-Layout-Smoke-Test:** [scripts/text-layout-smoke.js](scripts/text-layout-smoke.js) (nur lokal) prüft alle sichtbaren Texte aller Ansichten, Fenster, Wissens-Seiten und Übungen auf Abschneiden, Überlauf, schlechte Umbrüche, Platzhalter und deutsche Reste. **Den passenden Aufruf liefert `python3 scripts/text-smoke-scope.py`**; dann wie das Übungs-Skript laden und `runLauscherTextSmoke({ langs, groups, screens, viewports })` starten (Ergebnis in `window.__lauscherTextSmoke`). Nach Text- oder Layout-Änderungen laufen lassen und Befunde beheben oder begründet in die Allowlist aufnehmen. Details (Prüfregeln, Allowlist, Selbsttest) in ui-design.md.
- Deployment: GitHub Pages bei jedem Push auf `main` (nur eine Allowlist an Dateien geht online, Details in pwa-deploy.md). Der lokale Ordner heißt noch `projekt-lauschebear`, das Repo `github.com/jbkstr/lauscher`.
