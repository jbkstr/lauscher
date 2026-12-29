# Aktueller Stand

Übergabe zwischen allen, die an Lauscher arbeiten: Claude 1 und Claude 2 (zwei Accounts) sowie Gemini. Chats und Projektdateien der anderen sind nicht sichtbar, diese Datei schon.

**Dieses Repository ist öffentlich.** Nichts Privates, keine Zugangsdaten und keine internen Berichte eintragen.

**Stand:** 29.12.2026, Claude 2 · veröffentlicht ist `0.67.0-beta` (Build 86), alles danach steht im [CHANGELOG](CHANGELOG.md) unter „Unreleased“

## Zuletzt gemacht

| Wann | Wer | Was | PR |
|---|---|---|---|
| 29.12.2026 | Claude 2 | „Erstes Instrumentenjahr“ mit Hörhilfe zu Dur und Moll und Hinweis auf den zweiten Übungstag, Klaviatur mit „Vorher“ und „Jetzt“ zwischen Dur und Moll (21 Sprachen). | [198](https://github.com/jbkstr/lauscher/pull/198) |
| 29.12.2026 | Claude 2 | Lernpfade: Das Fenster „So bekommst du Häkchen“ zeigt die Wertung in Bildern und ersetzt den Regeltext am Seitenende (21 Sprachen). | [197](https://github.com/jbkstr/lauscher/pull/197) |
| 29.12.2026 | Gemini | Projekt-Skills & `DECISIONS.md`: 4 modulare On-Demand-Skills (`new-exercise-mode`, `batch-translate`, `a11y-acceptance`, `release-lauscher`) unter `.agents/skills/` (mit Symlink `.claude/skills` für Claude Code), kompaktes `DECISIONS.md` und 1-Zeilen-Verweis in `AGENTS.md`. | [196](https://github.com/jbkstr/lauscher/pull/196) |
| 29.12.2026 | Gemini | Entwickler-Werkzeuge, Wächter & Claude-Hook: `context.py` mit Worktree-Fallback & `--include-content`, `build-map.py` mit Modal-Untersektionen & camelCase-`const`, `test-scope.py` dynamisch an `registerExerciseMode()` gekoppelt, 4 neue Architektur-Wächter (`"use strict"`, CSP, Regel-Globs, `STATUS.md` ≤ 80 Z.) und `.claude/settings.json`-`PreToolUse`-Hook gegen Hand-Edits an generierten Dateien. | [195](https://github.com/jbkstr/lauscher/pull/195) |
| 29.12.2026 | Gemini | Regel-Diät & Drift-Bereinigung: `.claude/rules/exercise-modes.md` in 5 fokussierte Regeln aufgeteilt (Auto-Load `catalogs.js` −50 %, `categories.js` −39 %), offene `js/`-Dateien per `paths:` abgedeckt, `AGENTS.md` gestrafft & `registerAudioSession()` aktualisiert, Sprachzahlen (21/19) & Test-Laufzeiten vereinheitlicht. | [194](https://github.com/jbkstr/lauscher/pull/194) |

## Gerade in Arbeit

- **Tonleitern bilden** (Claude 2, Zweig `claude/project-thread-rt8bm7`): neue Übung `notation-scale-build` in `js/notation-scale-entry.js` mit sechs Stufen, Einführung, Anleitung und Tests auf Deutsch und Englisch. Es fehlen die 19 Übersetzungen.

Ob inzwischen etwas dazugekommen ist, zeigen die [offenen Pull Requests](https://github.com/jbkstr/lauscher/pulls) und neue Zweige.

## Offen am Mac

- [ ] Lernbegleitung und Intervalle: Anfängertest durchführen (zuerst zwei bis drei Personen, später Nachprüfung mit neuen). Neuer Teststand mit Bogen liegt lokal in `docs/p4-lernbegleitung-neu/`, vorher Ton und Handy im WLAN prüfen
- [ ] Dänisch, Finnisch, Portugiesisch, Japanisch, Tschechisch, Koreanisch und Ungarisch: Sprachwahl auf iPhone und Android ansehen.
- [ ] iPhone und iPad: MIDI per USB und Bluetooth, dafür werden Tester mit Gerät gesucht. In Chrome auf dem Mac ist beides geprüft
- [ ] iPhone: mit „Wechselndes Instrument“ auf einem älteren Gerät länger üben und auf Abstürze achten (N-07)
- [ ] iPhone: Siri oder Wecker bei laufendem Metronom
- [ ] iPhone und Android: „Tonleitern bilden“ anhören und mit VoiceOver und TalkBack durchgehen
- [ ] „Einstellungen teilen“: auf Android prüfen und den QR-Code mit einer echten Kamera scannen (Link auf dem iPhone ist geprüft)

## Offene Punkte

Die Kürzel stammen aus den internen Audit-Berichten. Erledigt sind A1 bis A11, A13 bis A19 und B1 bis B12.

**Größere Änderungen**

- [ ] N-07 · Nicht mehr gebrauchte Instrumentenklänge auf dem iPhone aus dem Speicher nehmen, falls der Gerätetest Abstürze zeigt

**Übersetzungen**

- [ ] Griechisch: Durchsicht durch jemanden mit Griechisch als Muttersprache, vor allem Merksprüche und Fachbegriffe wie διακρότημα, ισοκράτης und παρενθετική δεσπόζουσα
- [ ] Japanisch, Koreanisch und Ungarisch: Durchsicht durch jemanden mit der jeweiligen Muttersprache, vor allem Musikbegriffe, Zitate und Merksprüche

**Barrierefreiheit** (aus [ACCESSIBILITY.md](ACCESSIBILITY.md), dort nach dem Beheben streichen)

- [ ] Notenlesen mit Bildschirmleser, Übungen bei 400 % Zoom, Schriftgröße in den Apps
- [ ] VoiceOver und TalkBack: Stichproben am 29.12.2026 bestanden, eine vollständige Durchsicht aller Ansichten steht aus

**Bewusst nicht geändert:** A12, die Kürzel der Intervalle.

## Fahrplan und Ideen

- **Zeigen:** Roh-Screenshot-Bibliothek 3.2 (`scripts/capture-screenshots.py`, 40 Motive + Galerie). Offen sind neue Store-Grafiken und kurze Showcase-Videos mit echtem App-Ton.
- **Größere Ideen:** Studio-Mix-Lernpfad, eigenes Instrument per Mikrofon als Antwort.

## So bleibt die Datei aktuell

Die Grundregel steht in [AGENTS.md](AGENTS.md), die Claude und Gemini beide lesen. Dazu gehört:

- „Stand“ anpassen, neue Zeile unter „Zuletzt gemacht“, neue Punkte mit je einer Zeile eintragen.
- Erledigte Punkte löschen, nicht abhaken. Unter „Zuletzt gemacht“ höchstens fünf Zeilen behalten. Der Verlauf steht in Git und im CHANGELOG.
- „Gerade in Arbeit“ füllt sich nur auf dem Arbeitszweig. Wer übernimmt, liest dort weiter. Vor dem Merge wieder leeren.
- Höchstens 80 Zeilen. Wird es mehr, zuerst Ideen und Kleinigkeiten kürzen oder zusammenfassen.
- Bei einem Konflikt beide Einträge behalten.
