---
paths:
  - "scripts/run-tests.js"
  - "scripts/tests/**"
  - "scripts/check-project.py"
  - "scripts/check-css-contrast.py"
  - "scripts/css-contrast-baseline.json"
  - "scripts/test-scope.py"
  - "scripts/finish.py"
  - "scripts/browser-check.py"
  - "scripts/local_browser.py"
  - "scripts/i18n-batch.py"
  - "scripts/knowledge-batch.py"
  - "scripts/dump-knowledge.js"
  - "scripts/check-audio-pitch.js"
---

# Logik-Tests & Prüf-Architektur

Wann welche Prüfung läuft, regelt [scripts/finish.py](../../scripts/finish.py) (Übersicht in [AGENTS.md](../../AGENTS.md), „Nach Änderungen“). Hier geht es darum, wie das System gebaut ist.

## Aufbau

- **Einstieg [scripts/run-tests.js](../../scripts/run-tests.js):** lädt die App einmal in eine Node-`vm`-Sandbox (`scripts/tests/lib/sandbox.js`, DOM-/Storage-Stubs) und enthält die Bestandstests (`runTest`/`runAsyncTest` unter `suite("…")`). Danach lädt er jede `scripts/tests/*.test.js`. Nur Node-Bordmittel, kein npm.
- **Suite-Katalog [scripts/tests/lib/suites.js](../../scripts/tests/lib/suites.js):** die einzige Liste der Suiten mit den Quelldateien, die sie absichern (`files`). Daraus leitet `scripts/test-scope.py` die passenden Suiten ab. Der Wächter „Testabdeckung“ meldet App-Dateien aus index.html ohne Suite. Unbekannte Suite-Namen brechen den Runner ab.
- **Neue Suite-Datei:**
  ```js
  "use strict";
  module.exports = (t) => {
    const { assert, sb, getLex } = t;
    t.suite("name");
    t.test("Beschreibung", { tier: "standard" }, (ctx) => { /* … */ });
  };
  ```
  Optionen: `tier` (`fast` | `standard` | `deep`), `isolate` (Standard `true`), `realTime` (echte statt eingefrorene Uhr), `lex: ["letVariable"]` (zusätzlich zu sichernde `let`-Globals) und `timeoutMs` (für asynchrone Tests).
- **`ctx`:**
  - `rng` ist pro Test aus `--seed` und Testname geseedet (`int`, `pick`, `shuffle`); `Math.random` ist ebenfalls geseedet.
  - `clock` ist eingefroren (`now`, `set`, `advance`).
  - `iterations({ fast, standard, deep })` liefert die Wiederholungszahl je Tier.
  - `useFakeTimers()` bietet `advance`, `runAll`, `pending` und `pendingDelays`.
  - `dom()` liefert `el(id)` und `els` für DOM-Stubs.
  - `resetAppState()` setzt Profil, Settings und Generator-Gedächtnis zurück.
  - `isolate(fn)` entspricht `withIsolatedState`.
- **Isolation:** Nach jedem modernen Test werden zurückgesetzt: Sandbox-Globals (auch überschriebene Funktionen wie `sb.showUndoToast = …`), eigene Eigenschaften von `window`/`document`, Storage, Audio-Engine und die `lex`-Variablen. Ausnahme: `const`-Bindungen (z. B. `_welcomeOnboardingState`) lassen sich nicht neu zuweisen, ihre Felder also im Test selbst sichern.
- **Sandbox-Fallen:**
  - `const`/`let`-Globals sind nur über `getLex("name")` erreichbar.
  - Arrays aus der vm vor `deepStrictEqual` kopieren (`[...x]`, Realm).
  - Ohne AudioContext kehren die Klangmethoden früh zurück. Timer, `playbackId` und `stopPlayback` laufen aber echt; Wiedergabe deshalb mit `scripts/tests/lib/audio-spy.js` prüfen.
- **Hilfen in `scripts/tests/lib/`:**
  - `invariants.js`: Werte-Scan auf NaN/undefined und Tonnamen.
  - `svg.js`: `checkMarkup`, wohlgeformtes SVG ohne NaN.
  - `css.js`: CSS-Parser und Kontrast.
  - `audio-spy.js`.

## Tiers & Laufzeiten (Stand Dez. 2026)

| Tier | Inhalt | Laufzeit |
|---|---|---|
| `fast` | statische Wächter (CSS, i18n, Wissen, Architektur) + Kern-Invarianten | ~1 s |
| `standard` | + alle Logik-Tests, Fuzzing mit 15–20 Läufen je Modus | ~4 s |
| `deep` | + Fuzzing ×100 und Kindprozess-Läufe: jede Suite allein (Unabhängigkeit), Zeitzonen-Matrix, Tuner-Sweeps (`scripts/check-audio-pitch.js`) | ~20 s |

- Die Zeitzone ist fest `Europe/Berlin`. Der Runner setzt `TZ` beim Start auf `LAUSCHER_TEST_TZ`, eine andere Zone also über diese Variable wählen, nicht über `TZ`.
- Fehler geben den Befehl zum gezielten Wiederholen aus (`--seed`, `--suite`, `--filter`). Ein Fehler, der nur unter einem anderen Seed auftritt, ist echt: beheben, nicht den Seed festnageln.

## Allowlists (bewusste Ausnahmen, immer mit Begründung)

Bestandsverstöße kommen in die Allowlist der jeweiligen Datei, werden also nicht stumm ignoriert. Jeder Wächter meldet auch **veraltete** Einträge, die nicht mehr nötig sind. Die Listen stehen am Dateianfang:

- `guards-css.test.js`: `COLOR_MIX_FALLBACK_ALLOWLIST`, `FONT_FAMILY_JS_ALLOWLIST`, `CONTRAST_ALLOWLIST`
- `guards-architecture.test.js`: `BACKGROUND_STOP_ALLOWLIST`, `DEAD_POPOVER_ID_ALLOWLIST`, `UTC_DAY_ALLOWLIST` (`/ 86400000` nur für bewusste UTC-Tageszählung), `LEGACY_UNREGISTERED_MODES` (Altmodi vor `registerExerciseMode()`)
- `deep.test.js`: `TZ_KNOWN_FAILURES` (zeitzonenabhängige Bestandstests)
- `check-css-contrast.py`: `ICON_ONLY_SELECTORS`, `NO_TEXT_SELECTORS`, `OPACITY_EXEMPT`, `OPACITY_TEXT_CASES` (veraltete Einträge sind ein Fehler)

## check-project.py, test-scope.py & finish.py

- `finish.py [--quick | --dev | --sync | --sync-only | --tier=deep | --dry-run] [Pfade…]` bündelt die gesamte Nachlauf-Kette in einem Aufruf: liest die Dateiklassifizierung aus `test-scope.py`, führt nur die nötigen Builds (`build-i18n.py`, `build-knowledge.py`, `build-sw.py`, `build-mobile-bundle.py`) sowie den passenden `check-project.py`-Lauf aus und hält die Ausgabe im Erfolgsfall kompakt (bei Fehler vollständige Ausgabe + Exit-Code). Mit `--dev` werden fehlende Einträge in den 8 Zielsprachen (`fr`…`ar`) vorläufig nur als Hinweis gemeldet (DE + EN bleiben Pflicht), passend zum Batch-Workflow mit [scripts/i18n-batch.py](../../scripts/i18n-batch.py). Mit `--sync` bzw. `--sync-only` werden `sync-android.sh` und `sync-ios.sh` mit `--no-open --skip-build` angestoßen, sodass Builds/Checks nicht dreifach laufen.
- `finish.py` führt außerdem `scripts/tests/test_context.py` aus (~6 s, nicht mit `--quick`), sobald sich `context.py`, seine Hilfsmodule, der Suite-Katalog oder Testdateien ändern, sowie mit `--force` und `--tier=deep`. Der Test nutzt den echten Suite-Katalog, kann also auch durch eine neue Suite brechen. In `check-project.py` steht er bewusst nicht, weil das den Deploy sperrt.
- `check-project.py` startet die Logik-Tests als `run-tests.js --tier=<tier> --quiet`. Mit `--no-tests` laufen trotzdem die statischen Wächter (`--tier=fast --suite=guards`, < 1 s), denn sie fangen genau die Fehler reiner CSS- und Textänderungen.
- **WCAG-Kontrast:** `check-project.py` ruft zusätzlich [scripts/check-css-contrast.py](../../scripts/check-css-contrast.py) mit der Baseline `scripts/css-contrast-baseline.json` auf (~6 s, abschaltbar mit `--no-contrast`). Fehler sind nur Pflicht-Verstöße, die nicht in der Baseline stehen (Fingerabdruck Kategorie | Theme-Variante | Datei | Selektor bzw. Fundstelle, ohne Zeilennummer). Behobene Einträge meldet es als Hinweis (auch unter `--strict` kein Fehler) – dann `python3 scripts/check-css-contrast.py --report --write-baseline scripts/css-contrast-baseline.json`. Neue Verstöße korrigieren statt sie in die Baseline zu schreiben. Die Baseline enthält bewusst offene Befunde (v. a. Deckkraft, siehe `--by rule`).
  - Außer Regelpaaren prüft er vier Fälle: `opacity` < 1 auf Schrift (auch `<text opacity>` in JS-SVG), Platzhalter (schlechtester Wert aus Chrome/Safari und Firefox), Schrift und Fläche aus verschiedenen Klassen desselben Elements und `outline: none`, dessen Fokus-Ersatz eine andere Regel überschreibt. Dafür liest er die Klassen aus index.html und den Skripten; `--css DATEI` lässt das weg.
  - Jede neue Regel mit `opacity` zwischen 0 und 1, die Schrift treffen kann, muss eingeordnet werden: als Textfall (DOM-Pfad in `OPACITY_TEXT_CASES`) oder mit Begründung in `OPACITY_EXEMPT` (Grafik, wirklich inaktiv). Besser gar keine Deckkraft auf Text, sondern Farbe.
  - Nur echte Sperren (`:disabled`, `aria-disabled="true"`, `.is-disabled`, `.disabled`, `:read-only`) sind ausgenommen; `.is-locked`, `.is-muted` und `:not(:disabled)` nicht. Reine Icons (`ICON_ONLY_SELECTORS`, 3:1) und Elemente ohne Text (`NO_TEXT_SELECTORS`) nur mit Begründung.
  - Nach Änderungen am Checker: `python3 -m unittest scripts/tests/test_check_css_contrast.py` (läuft in `finish.py`, sobald er sich ändert, sowie mit `--force` und `--tier=deep`).
- `test-scope.py [--base main] [Pfade…]` ordnet den Diff (Commits seit der Basis, geänderte und neue Dateien) über den Suite-Katalog zu. Es gibt aus, was während der Arbeit, vor dem Commit und nur vor einem Release laufen sollte, einschließlich Audio-Audit, wenn sich Audio-Dateien seit dem letzten Tag geändert haben. Fehlen `main` und `origin/main` im Klon (Cloud-Sitzung), lädt es `origin/main` einmalig nach; das gilt auch für `finish.py` und `browser-check.py --changed`.

## Wissen prüfen

- `python3 scripts/tests/test_knowledge_batch.py` testet Export, Validierung, Import, Fallback und Paketprüfung in einer temporären Kopie.
- Vor einem Strukturwechsel `node scripts/dump-knowledge.js /tmp/before.json` ausführen, danach `node scripts/dump-knowledge.js /tmp/after.json /tmp/before.json`. Der Test vergleicht Rohdaten, Funktionsquelltexte und gerenderte Seiten mit `deepStrictEqual`. Der Projektordner ist das Arbeitsverzeichnis. Für ältere Stände kann der Skriptpfad absolut angegeben werden.

## Prüfungen je Änderung

`finish.py --quick` während der Arbeit, vor Abschluss `finish.py`. Bei offenen Übersetzungen jeweils `--dev`. Die folgenden Schritte ergänzen die automatisch gewählten Prüfungen.

| Änderung | Umfang |
|---|---|
| Nur Dokumentation | Links und Inhalt prüfen. Kein App-Build. |
| CSS | Wächter, beim Abschluss Kontrast, betroffene Ansichten und Übungslayouts einschließlich Rückfällen und Touch. |
| Texte und Wissen | Sprachpakete und Übersetzungsstatus, Textlayout für betroffene Gruppen und Sprachen, Rückfrage gemäß AGENTS.md. |
| Logik | Schnelllauf mit betroffenen Suiten, Standardlauf mit allen Logiktests, betroffene Ansicht und Konsole. Bei sichtbaren Änderungen auch Layout. |
| Neue Übung | Wie Logik plus Registry, Kategorieseite, Textlayout und Modus-Smoke in allen Standardgrößen, auch ohne Container Queries prüfen. |
| Release | [RELEASING.md](../../RELEASING.md), `finish.py --tier=deep --force`, alle Modi, Text-Smoke laut Scope, ggf. Audio-Audit, beide Syncs. |

Die Fast-Wächter laufen im schnellen Projektcheck bereits mit. Nur reine Fast-Wächter entfallen beim zweiten Aufruf. Gemischte Suiten bleiben erhalten. `--verbose` zeigt alle Meldungen. Native Sync gebündelt gemäß AGENTS.md.

## Browser-Smoke-Tests

[Browser-CLI](../../scripts/browser-check.py) startet die vorhandenen Prüfungen in Chrome/Chromium mit temporärem Profil auf einem lokalen HTTP-Server. `python3 scripts/browser-check.py` mit einer der folgenden Auswahlen aufrufen.

- `--screen space --lang de --viewport 360x640` für eine Ansicht oder `--group main` für eine Gruppe. Ansichten erlauben Präfixe. Auswahl, Sprache und Größe sind wiederholbar.
- `--changed` übernimmt den Textumfang von `text-smoke-scope.py` gegen main, optional `--base REF` und `--all-langs`. Bei expliziten Pfaden oder sauberem Arbeitsbaum gezielt auswählen. `--all-text` prüft alle Gruppen und Sprachen.
- `--mode notation-melody-entry` prüft den Modus in drei Standardgrößen. Gemessen wird je Stufe neu, nach falscher und nach richtiger Antwort (`rightAnswer`). Offene Pillen-Fenster wie „Sing mit!“ zählen dabei nicht mit. `--all-modes` führt den vollständigen Übungs-Smoke aus. Für spezielle Optionen wie `emulateNoContainerQueries` den manuellen Aufruf unten verwenden.
- `--self-test` prüft Sollbefunde und Gegenproben. `--group selftest` behandelt die absichtlich fehlerhafte Seite wie eine normale Ansicht und muss mit Exit 1 enden.
- Exit 0 bei abgeschlossenem Lauf ohne Fehler, 1 bei Befunden oder unvollständiger Auswahl, 2 bei Abbruch oder leerem Git-Umfang. Warnungen und übersprungene Antworten beachten. `--timeout` in Sekunden, `--chrome` für eigenen Browserpfad. Touch separat mit echter Viewport-Emulation prüfen.

### Manueller Referenzlauf

- **Lokal starten:** `python3 -m http.server 8000` (oder `Start-Lauscher.command`), dann `http://localhost:8000` (nie per `file://`, Chrome blockiert Schriften).
- **Übungs-Layouts ([scripts/browser-smoke.js](../../scripts/browser-smoke.js)):** auf der lokalen Seite per `<script src="scripts/browser-smoke.js">` nachladen, dann `runLauscherSmoke({ viewports, langs, modes, kinds, levels, emulateNoContainerQueries, profilePatch })` (Standard: 375×667, 375×548, 667×300 · `de` · alle Modi, ca. 5 Min.; `emulateNoContainerQueries` stellt Safari 15.4–15.x nach; `profilePatch` z. B. für die Abstandshilfe); Ergebnis in `window.__lauscherSmoke` (`summary`, `failures`). Prüft alle Modi der Registry (niedrigste & höchste Stufe, neu, nach falscher und nach richtiger Antwort): kein Scrollen (`view.scrollHeight <= view.clientHeight`), Bühne ≥ `EXERCISE_MIN_STAGE_PX`, keine Überläufe, keine JS-Fehler; `localStorage` wird gesichert und zurückgeschrieben. Der iframe meldet sich als Maus-Gerät (`pointer: fine`) – Touch-Regeln nur per echter Viewport-Emulation prüfbar.
- **Text-Layout ([scripts/text-layout-smoke.js](../../scripts/text-layout-smoke.js)):** passenden Aufruf liefert `python3 scripts/text-smoke-scope.py`; Details & Selbsttest in [ui-testing.md](ui-testing.md).
