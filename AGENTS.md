# Lauscher (Projekt Lauschebär)

Web-App für Gehörbildung und Musiktheorie mit dem Waschbär-Maskottchen „Lauschebär“. Komplett im Browser, ohne Backend, Login oder Tracker. Mit dem Nutzer wird **Deutsch** gesprochen.

Gemeinsame Anleitung für alle KI-Assistenten (Claude über [CLAUDE.md](CLAUDE.md), Gemini, Codex & Co. direkt). **Detailwissen steht in `.claude/rules/` – vor Arbeit im jeweiligen Bereich gezielt lesen:**

| Datei | Wann lesen |
|---|---|
| [CODEBASE_MAP.md](CODEBASE_MAP.md) | Automatischer Zeilen-Wegweiser (`css/*.css`-Sektionen, `index.html`-Views/Modals, `js/*.js`-Einstiegspunkte; `scripts/build-map.py`) |
| [.claude/rules/architecture.md](.claude/rules/architecture.md) | Dateikarte (Basis, Kern, Modi, Werkzeuge), Navigation, Checkliste neuer Modus |
| [.claude/rules/i18n.md](.claude/rules/i18n.md) | 10 Sprachen, `i18n/*.js`, Batch-Übersetzung, Typografie (`U+00A0`/FR), Wissen, RTL |
| [.claude/rules/ui-design.md](.claude/rules/ui-design.md) | Oberfläche, `css/*.css`, feste Übungshöhe (`.fit-*`), A11y, Schrift, Themes, Text-Smoke |
| [.claude/rules/exercise-modes.md](.claude/rules/exercise-modes.md) | `EXERCISE_MODE_REGISTRY`, Generatoren, Fehler-Wiederholung, Tagesrunde, Lernpfade, Entdecker, Hausaufgaben, Tutorials |
| [.claude/rules/audio.md](.claude/rules/audio.md) | `audio.js`, Wiedergabe, Rhythmus-Latenz, iOS-Audio, Mikrofon/Tuner, Hintergrund |
| [.claude/rules/data-storage.md](.claude/rules/data-storage.md) | `localStorage`/`sessionStorage`-Schlüssel, Profil-Migration, Import/Export, Erststart, eigene Themes |
| [.claude/rules/native-apps.md](.claude/rules/native-apps.md) | Capacitor-Sync Android/iOS, Java-Plugins, MIDI, Erinnerungen |
| [.claude/rules/pwa-deploy.md](.claude/rules/pwa-deploy.md) | Service Worker, Mobile-Bundle, GitHub-Pages-Deployment |
| [.claude/rules/samples-mascot.md](.claude/rules/samples-mascot.md) | Audio-Samples (privates Repo, Lizenzen, Pipeline), Maskottchen-Bundles |
| [.claude/rules/testing.md](.claude/rules/testing.md) | Logik-Tests (`run-tests.js`, Tiers, Allowlists), `finish.py`, `check-project.py`, Browser-Smoke-Tests |
| [RELEASING.md](RELEASING.md) | Releases – verbindlicher Ablauf (Teil A KI → Teil B Nutzer APK → Teil C KI) |

## Immer beachten

- **Vanilla JS, kein Framework, kein npm, kein Build-Schritt, keine ES-Module, keine externen Bibliotheken/CDNs/Netzwerkaufrufe.** CSP (`index.html`, `privacy.html`, `terms.html`, `licenses.html`) erlaubt nur `'self'` (plus `data:`/`blob:`); kein `eval`/`new Function`/Blob-Worker.
- **`"use strict"`** in allen App-Skripten direkt nach dem Kopfkommentar (erste 25 Zeilen). Klassische globale Skripte in fester Lade-Reihenfolge ([index.html](index.html)); große Dateien nie komplett einlesen, sondern per `grep -n` gezielt suchen.
- **Die Übungsansicht (`#viewExercise`) scrollt nie** (Details & `.fit-1`–`.fit-4` in `ui-design.md`).
- **`:hover`-Regeln nur in `@media (hover: hover) { … }`.** Schrift nur **Lauscher Sans** / `--font-display` (**Lauscher Display**); neue `color-mix()` mit Rückfallfarbe; `@container exstage` mit `:root.no-container-queries`-Entsprechung.
- **Barrierefreiheit:** Modals über `setModalVisibility` + `MODAL_BACKDROP_IDS`, Pillen-Fenster in `PILL_POPOVER_PAIRS`, sonstige in `hasOpenTransientPopover()`, Feedback über `announceForScreenReader`, 44-px-Tap-Targets, Status-Schrift nur über `--status-*-text` (Details in `ui-design.md`).
- **iPhone-Audio & Hintergrund:** Klang nur direkt im Tipp über `prepareAudioNonBlocking()` (Details in `audio.md`). Neue Klang-/Mikrofon-Sitzungen in `stopAllAudioSessionsForBackground()` (`js/navigation.js`) und `canApplyPwaUpdateNow` (`app.js`) eintragen.
- **Speicher & Destruktives:** `localStorage` immer in `try/catch`; Profil-Strukturänderungen nur mit hochgezählter `PROFILE_SCHEMA_VERSION` + Migration (`data-storage.md`); Tageswerte immer lokal (`getLocalDateKey` / `getLevelStatsDay`). Wiederherstellbares sofort löschen + `showUndoToast`; Unwiderrufliches doppelt bestätigen.
- **Rechtstexte** ([legal.js](legal.js), DE + EN) bei neuen Funktionen, Datenverarbeitungen, Bibliotheken, Fonts oder Samples nachpflegen.
- **Erzeugte Dateien nie von Hand bearbeiten:** `sw.js`, `i18n/dist/*`, `knowledge/dist/*`, `lauscher-mobile.html`, `samples/*-bundle.js`, `CODEBASE_MAP.md`.
- **Dateinamen im Repo auf Englisch** (Kommentare meist Deutsch, Bezeichner Englisch). Abgeschaltete Features über Schalter-Konstanten statt gelöschtem Code. CSS-Dateien unter `css/` folgen der Link-Reihenfolge in `index.html` (zuerst `tokens-themes.css`, zuletzt `exercise-fit-touch.css`). Neue JS-/CSS-Dateien nur in [index.html](index.html) einbinden (sonstige Web-Dateien in `collect_assets()` in `scripts/build-sw.py`).
- **Frischer Checkout/Worktree:** zuerst `scripts/samples.sh pull`. **`docs/`** liegt nur lokal (`.gitignore`, nie committen); Wünsche „für später“ in `docs/ideas.md` eintragen und vor Arbeiten dort nachsehen.

## Standard-Workflow: Übersetzungen (DE+EN-first)

- **Standard bei neuen Features & Textänderungen:** Zunächst **nur Deutsch + Englisch** umsetzen (`tr("Deutsch", "English")`, `tf(...)`, `de`/`en` in `i18n/static.js` / `i18n/tables.js`) und während der Arbeit mit `python3 scripts/finish.py --dev` (oder `--quick --dev`) prüfen. Die großen `i18n/*.js`-Dateien dafür nicht öffnen.
- **Wissen** wird nach Thema in `knowledge/` gepflegt. `knowledge.js` enthält die Runtime. `python3 scripts/build-knowledge.py` erzeugt die zehn Sprachpakete. Für `text(…)` und `html(…)` gilt derselbe DE+EN-first-Ablauf mit `python3 scripts/knowledge-batch.py status`, `extract` und `apply` (siehe [i18n.md](.claude/rules/i18n.md)).
- **Verbindliche Rückfrage am Ende jeder Aufgabe mit neuen/geänderten Texten** (wie bei Versionsnummer & `LAUSCHER_LEGAL_DRAFT` im Release): Wenn `python3 scripts/i18n-batch.py status`, `python3 scripts/knowledge-batch.py status` (oder `finish.py --dev`) noch fehlende Zielsprachen (`fr`, `es`, `it`, `pl`, `tr`, `uk`, `ur`, `ar`) meldet, **den Nutzer ausdrücklich fragen**, ob die fehlenden Übersetzungen jetzt im Batch ergänzt werden sollen oder vorerst auf DE + EN bleiben dürfen.
- **Wenn der Nutzer zustimmt:** per [scripts/i18n-batch.py](scripts/i18n-batch.py) bzw. [scripts/knowledge-batch.py](scripts/knowledge-batch.py) (`extract` → kompaktes JSON im Batch übersetzen, bevorzugt über ein Flash-Modell → `apply`) einpflegen und die betroffenen Sprachpakete bauen. Vor einem Release müssen alle 10 Sprachen komplett sein (`RELEASING.md`). Details zu Typografie (`U+00A0`, Französisch), Wissen & RTL in [.claude/rules/i18n.md](.claude/rules/i18n.md).

## Nach Änderungen

1. **Gebündelt über [scripts/finish.py](scripts/finish.py)** (nutzt `scripts/test-scope.py`, führt in einem Aufruf nur die nötigen Builds & Prüfungen aus):
   - **Während der Arbeit:** `python3 scripts/finish.py --quick --dev` (oder `--quick`, wenn alle 10 Sprachen gepflegt sind).
   - **Vor Abschluss/Commit:** `python3 scripts/finish.py` (mit `--dev`, solange die 8 Zielsprachen bewusst noch offen sind; ohne `--dev` als Vollcheck aller 10 Sprachen).
   - **Vor Release:** `python3 scripts/finish.py --tier=deep --force` (Ablauf in [RELEASING.md](RELEASING.md); bei Audio-Änderungen seit letztem Tag zusätzlich `audio-audit.py --check`).
2. **Im Browser prüfen** (`python3 -m http.server 8000` → `http://localhost:8000`, nie `file://`): Konsole fehlerfrei; bei Layout-/Textänderungen Smoke-Tests ([.claude/rules/testing.md](.claude/rules/testing.md)).
3. **Native Sync (Android & iOS, nur nach abgeschlossenen Web-/Native-Änderungen – nicht nach Zwischenschritten):** `python3 scripts/finish.py --sync-only` (oder direkt `python3 scripts/finish.py --sync`) – ruft `sync-android.sh` und `sync-ios.sh` mit `--no-open --skip-build` auf (ändert nichts im Repo; IDEs öffnet der Nutzer selbst).

## Version & Releases (Kurzfassung)

Einzige Quelle: [version.js](version.js) (`LAUSCHER_VERSION`); hochzählen nur bei echten Releases per `python3 scripts/bump-version.py` (`build` darf nie sinken). [CHANGELOG.md](CHANGELOG.md) auf Englisch unter `## Unreleased`. Vollständiger Ablauf: [RELEASING.md](RELEASING.md). Repo: `github.com/jbkstr/lauscher` (lokaler Ordner `projekt-lauschebear`, GitHub Pages bei Push auf `main`).
