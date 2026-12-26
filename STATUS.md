# Aktueller Stand

Übergabe zwischen allen, die an Lauscher arbeiten: Claude in Account 1 und Account 2 sowie Gemini. Chats und Projektdateien der anderen sind nicht sichtbar, diese Datei schon.

**Dieses Repository ist öffentlich.** Nichts Privates, keine Zugangsdaten und keine internen Berichte eintragen.

**Stand:** 26.12.2026, Account 1 · `main` bei PR 113 · veröffentlicht ist `0.63.0-beta` (Build 82), alles danach steht im [CHANGELOG](CHANGELOG.md) unter „Unreleased“

## Zuletzt gemacht

| Wann | Wer | Was | PR |
|---|---|---|---|
| 26.12.2026 | Gemini | Verbindliches Musik- und UI-Glossar (`i18n/glossary.json`, 13 Sprachen, 67 Begriffe) samt `scripts/glossary.py`, Tests und Anbindung an `context.py`, Batch- und Prüfskripte | [113](https://github.com/jbkstr/lauscher/pull/113) |
| 26.12.2026 | Account 1 | Norwegisch musikdidaktisch geprüft (Fachbegriffe, Tonnamen, Übungsnamen), je 418 fehlende Texte auf Norwegisch und Niederländisch ergänzt, `check-project.py` meldet solche Lücken jetzt | [112](https://github.com/jbkstr/lauscher/pull/112) |
| 26.12.2026 | Account 1 | Einstellungen teilen per QR-Code und Link (in allen 13 Sprachen), „Link einfügen“ für die installierte App, geteilte Einstellungen beim ersten Start, Datenschutztext ergänzt | [111](https://github.com/jbkstr/lauscher/pull/111) |
| 26.12.2026 | Gemini | Norwegisch (`no`, Norsk / Bokmål) als 13. Sprache für App, Übungen und Wissen, inkl. Musikdidaktik-Check | [110](https://github.com/jbkstr/lauscher/pull/110) |
| 26.12.2026 | Codex | Rauchglas und höhere Leiste in Menü, Übungen und Einsingen (auf allen Geräten getestet) | [109](https://github.com/jbkstr/lauscher/pull/109) |

## Gerade in Arbeit

**Glossar robust machen** (Account 1, Zweig `claude/project-thread-pstydg`)

- Fertig: Prüfung für Sprachen ohne Leerzeichen, Tonnamen je Verwendung, 128 statt 67 Begriffe, Abgleich mit den App-Texten (`glossary.py --audit`), berichtigte Texte (Urdu „Akkord“, „Meilensteine“ in vier Sprachen, Ukrainisch „Leitton“)
- Fehlt: Pull Request nach Ja des Nutzers. Danach Sprachprofil für Japanisch als Entwurf

Ob inzwischen etwas dazugekommen ist, zeigen die [offenen Pull Requests](https://github.com/jbkstr/lauscher/pulls) und neue Zweige.

## Offen am Mac

- [ ] iPhone und iPad: MIDI per USB und Bluetooth, dafür werden Tester mit Gerät gesucht. In Chrome auf dem Mac ist beides geprüft
- [ ] iPhone: Siri oder Wecker bei laufendem Metronom
- [ ] „Einstellungen teilen“ auf iPhone und Android: QR-Code scannen, Link in der installierten App einfügen, davor Sync
- [ ] VoiceOver auf einem echten iPhone, besonders im Willkommens-Assistenten, auf der Melodien-Seite und in den geänderten Übungen und Einführungen

## Offene Punkte

Die Kürzel stammen aus den internen Audit-Berichten. Erledigt sind A1 bis A11, A13 bis A19 und B1 bis B12.

**Größere Änderungen**

- [ ] N-07 · Nicht mehr gebrauchte Instrumentenklänge auf dem iPhone aus dem Speicher nehmen, falls der Gerätetest Abstürze zeigt

**Bewusst nicht geändert:** A12, die Kürzel der Intervalle.

## Fahrplan und Ideen

- **Zeigen:** Skripte für Screenshots und Store-Grafiken sind da (`scripts/capture-screenshots.py`, `scripts/build-store-graphics.py`). Offen sind kurze Showcase-Videos mit echtem App-Ton.
- **Größere Ideen:** Studio-Übungen auf den Band-Loops, „Warum klingt das so?“ für weitere Themen, Haltebögen über den Taktstrich als Aufgaben im Melodiediktat, eigenes Instrument per Mikrofon als Antwort.

## So bleibt die Datei aktuell

Die Grundregel steht in [AGENTS.md](AGENTS.md), die Claude und Gemini beide lesen. Dazu gehört:

- „Stand“ anpassen, neue Zeile unter „Zuletzt gemacht“, neue Punkte mit je einer Zeile eintragen.
- Erledigte Punkte löschen, nicht abhaken. Unter „Zuletzt gemacht“ höchstens fünf Zeilen behalten. Der Verlauf steht in Git und im CHANGELOG.
- „Gerade in Arbeit“ füllt sich nur auf dem Arbeitszweig. Wer übernimmt, liest dort weiter. Vor dem Merge wieder leeren.
- Höchstens 80 Zeilen. Wird es mehr, zuerst Ideen und Kleinigkeiten kürzen oder zusammenfassen.
- Bei einem Konflikt beide Einträge behalten.
