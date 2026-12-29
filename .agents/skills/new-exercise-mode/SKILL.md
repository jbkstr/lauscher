---
name: new-exercise-mode
description: >-
  Checklist and step-by-step workflow for adding a new exercise mode in Lauscher
  (EXERCISE_MODE_REGISTRY, registerExerciseMode hooks, audio session, i18n,
  test suites, browser/A11y smoke). Use when creating or wiring a new exercise mode.
---

# Neuer Übungsmodus (Checkliste & Ablauf)

Vor dem ersten Edit nur die benötigten Detailregeln nachladen:

```bash
python3 scripts/context.py --topic architecture#navigation-neuer-uebungsmodus exercise-modes#exercise-mode-registry
```

Bei Bedarf zusätzlich genau das passende Spezial-Topic laden (`exercise-moments`, `exercise-tablature`, `exercise-sing-audio`, `exercise-rhythm-dictation`, `audio#iphone-ios`, `ui-exercise`).

## Ablauf

1. **Metadaten zentral registrieren (`js/catalogs.js`)**
   - Genau einen Eintrag in `EXERCISE_MODE_REGISTRY` ergänzen (`category`, `kind`, `levelSettingKey`, `practiceNodeLevelKey`, `levels`, `supportsBpm`, `explorerMaxLevel`, `dailyRoundLevels`, ggf. `entryLevel`).
   - Stufe & BPM-Fähigkeit im gesamten Code nur über `getExerciseModeCurrentLevel`, `getExerciseModeLevelSettingKey` und `doesExerciseModeSupportBpm` abfragen – keine neuen `if (mode === …)`-Ketten.

2. **Eigenes Modus-Modul anlegen (`js/<modus>.js`)**
   - Englischer Dateiname, `"use strict"` in den ersten 25 Zeilen, in passender Ladereihenfolge in `index.html` eintragen.
   - Verhalten entkoppelt über `registerExerciseMode(modeId, { … })` registrieren (erlaubte Hooks siehe `exercise-modes#exercise-mode-registry`; Vorbilder: `js/intonation.js`, `js/soundstage.js`, `js/modulation.js`, `js/phrase-listening.js`).
   - Core-Dateien (`generators.js`, `playback.js`, `exercises.js`, `practice-insights.js`, `tutorial.js`) nicht für Modus-Sonderfälle aufblähen – `guards-architecture.test.js` prüft die Registrierung statisch.

3. **Audio & Sitzungs-Lebenszyklus (falls eigener Ton/Mikrofon/Timer)**
   - Audio beim Tipp über `prepareAudioNonBlocking()` / `ensureAudioReadyFor()` starten.
   - Jede neue Klang- oder Mikrofon-Sitzung per `registerAudioSession()` (`js/session-registry.js`) anmelden, damit Hintergrund-Stopp und PWA-Update-Schutz greifen.

4. **UI, Kategorien, Wissen & Rechtliches**
   - Kachel/Einbindung in `js/categories.js` (bzw. `js/categories-notation.js`), ggf. Prüfungs-Auswertung in `js/exam.js` nur bei eigener Antwort-UI.
   - Anleitung in `knowledge/guides/` um einen kurzen Satz ergänzen (Kachelname wie in der App, keine absoluten Zählwerte).
   - Neue Funktionen/Daten/Samples in `legal.js` (DE+EN) nachziehen.

5. **Texte (DE+EN-first)**
   - Zunächst nur Deutsch + Englisch anlegen (`tr("DE", "EN")`, `i18n/static.js` / `i18n/tables.js`).
   - Nach Abschluss ausdrücklich fragen, ob die 19 Zielsprachen im Batch ergänzt werden sollen (Skill `batch-translate`).

6. **Tests & Verifikation**
   - Neue Datei mindestens einer Test-Suite zuordnen (`guards-architecture` prüft die Abdeckung; `scripts/test-scope.py` erkennt registrierte Modi dynamisch).
   - Statische & Logik-Prüfung: `python3 scripts/finish.py --dev` (zwischendurch `--quick --dev`).
   - Browser-Layout & Konsole: `python3 scripts/browser-check.py --mode <modus>` (inkl. Standardgrößen; zusätzlich einmal ohne Container Queries via `emulateNoContainerQueries`).
   - Barrierefreiheit: Skill `a11y-acceptance` für `--mode <modus>` und geänderte Kategorieseite durchführen.
