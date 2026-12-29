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

- Codex, `codex/mittlere-regressionen` · Griffbrett und Metronom warten auf ihre Module. Bei Ladefehlern ist ein neuer Versuch direkt in der Ansicht möglich. Zweistimmiges Diktat auf Tablets wieder in voller Größe. Projekt- und Browserprüfungen bestanden, Apps synchronisiert. Beide Lademeldungen in allen 21 Sprachen im Browser geprüft. Offen sind PR und abschließender Projekt-Check.

Ob inzwischen etwas dazugekommen ist, zeigen die [offenen Pull Requests](https://github.com/jbkstr/lauscher/pulls) und neue Zweige.

## Offen am Mac

- [ ] Lernbegleitung und Intervalle: Anfängertest durchführen (zuerst zwei bis drei Personen, später Nachprüfung mit neuen). Neuer Teststand mit Bogen liegt lokal in `docs/p4-lernbegleitung-neu/`, vorher Ton und Handy im WLAN prüfen
- [ ] iPhone und Android: Tages-Überblick im Übe-Kalender mit VoiceOver und TalkBack durchgehen
- [ ] Dänisch, Finnisch, Portugiesisch, Japanisch, Tschechisch, Koreanisch und Ungarisch: Sprachwahl und Widgets auf iPhone und Android ansehen.
- [ ] iPhone und Android: Hörlektion in „Melodisch (Aufwärts)“, Stufe 1 über Kopfhörer und Lautsprecher anhören und mit VoiceOver und TalkBack durchgehen, dazu im Anfängertest mit der alten Einführung vergleichen. „Stell dir die Quinte vor“ ebenso anhören und durchgehen.
- [ ] iPhone und Android: Kurztest unter einer Lernpfad-Etappe (vom Textlink bis zur Ergebnisseite) sowie in „Songs nach Gehör“, „Erstes Instrumentenjahr“ und „Musiklehre & Gehör · Grundstufe“ die Hörhilfe, die je acht neuen Phrasen in der Zugabe (beides auch anhören) und den Hinweis auf den zweiten Übungstag mit VoiceOver und TalkBack durchgehen.
- [ ] iPhone und Android: In „Klaviatur“ zwischen Dur und Moll wechseln, „Vorher“ und „Jetzt“ anhören und mit VoiceOver und TalkBack durchgehen.
- [ ] iPhone und Android: Fenster „So bekommst du Häkchen“ am Ende einer Lernpfad-Seite mit VoiceOver und TalkBack durchgehen.
- [ ] Startseite mit VoiceOver und TalkBack auf echten Geräten prüfen, besonders die Beschreibung nach 1, 5 und 15 Übeminuten.
- [ ] iPhone und Android, mit Kopfhörern und Lautsprecher: Shepard-Tonleiter aufwärts und abwärts anhören, besonders die Übergänge zwischen den Runden, und in „Warum höre ich immer nur die Melodie?“ die Übergänge vom Solo zur Band.
- [ ] Android: alle 5 Homescreen-Widgets testen (Kalt-/Warmstart, Größe ändern 2×2/4×1/4×2/4×3, Gerät hell/dunkel bei geschlossener App, Ecken, Theme-Wechsel, Statistik aus/ein, Datumswechsel, Widget-Auswahl, Einstellungen je Widget, TalkBack, RTL)
- [ ] iPhone und Android: Hörbeispiele hinter „Warum? (mit Lösung)“ in Rhythmus, Produktion und Solfège anhören, dazu Intervalle und kurze Phrasen, besonders die Lautstärke beider Töne bei Streichern und Chor
- [ ] iPhone und iPad: MIDI per USB und Bluetooth, dafür werden Tester mit Gerät gesucht. In Chrome auf dem Mac ist beides geprüft
- [ ] iPhone und Android: „Vergleich nach Fehlern abspielen“ einschalten und in Intervallen, Kadenzen und Rhythmus anhören, auch mit VoiceOver und TalkBack
- [ ] iPhone und Android: „Wechselndes Instrument“ in Intervallen, Akkorden, Kadenzen und Melodien anhören (gleich laut, in jeder Lage erkennbar), auf einem älteren iPhone länger üben und auf Abstürze achten (N-07), dazu die Auswahl mit VoiceOver und TalkBack
- [ ] iPhone: Siri oder Wecker bei laufendem Metronom
- [ ] iPhone und Android: klingende Antwort in den neun Melodie- und Rhythmusübungen anhören, besonders den Übergang in „Puls und Echo“ und beim Nachklopfen, auch mit Bluetooth-Kopfhörern
- [ ] „Einstellungen teilen“ auf iPhone und Android: QR-Code scannen, Link in der installierten App einfügen
- [ ] VoiceOver auf einem echten iPhone, besonders im Willkommens-Assistenten, auf der Melodien-Seite und in den geänderten Übungen und Einführungen
- [ ] iPhone und Android: Melodiediktat Stufe 5 mit Haltebogen über den Taktstrich anhören, ganz und mit „Takt nochmal“. Dabei Größe des Notenbilds und Tippen in der zweiten Zeile ansehen.

## Offene Punkte

Die Kürzel stammen aus den internen Audit-Berichten. Erledigt sind A1 bis A11, A13 bis A19 und B1 bis B12.

**Größere Änderungen**

- [ ] N-07 · Nicht mehr gebrauchte Instrumentenklänge auf dem iPhone aus dem Speicher nehmen, falls der Gerätetest Abstürze zeigt

**Übersetzungen**

- [ ] Griechisch: Durchsicht durch jemanden mit Griechisch als Muttersprache, vor allem Merksprüche und Fachbegriffe wie διακρότημα, ισοκράτης und παρενθετική δεσπόζουσα
- [ ] Japanisch, Koreanisch und Ungarisch: Durchsicht durch jemanden mit der jeweiligen Muttersprache, vor allem Musikbegriffe, Zitate und Merksprüche

**Barrierefreiheit** (aus [ACCESSIBILITY.md](ACCESSIBILITY.md), dort nach dem Beheben streichen)

- [ ] Notenlesen mit Bildschirmleser, Übungen bei 400 % Zoom, Schriftgröße in den Apps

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
