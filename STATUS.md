# Aktueller Stand

Übergabe zwischen allen, die an Lauscher arbeiten: Claude in Account 1 und Account 2 sowie Gemini. Chats und Projektdateien der anderen sind nicht sichtbar, diese Datei schon.

**Dieses Repository ist öffentlich.** Nichts Privates, keine Zugangsdaten und keine internen Berichte eintragen.

**Stand:** 26.12.2026, Gemini · `main` bei PR 110 · veröffentlicht ist `0.63.0-beta` (Build 82), alles danach steht im [CHANGELOG](CHANGELOG.md) unter „Unreleased“

## Zuletzt gemacht

| Wann | Wer | Was | PR |
|---|---|---|---|
| 26.12.2026 | Gemini | Norwegisch (`no`, Norsk / Bokmål) als 13. Sprache für App, Übungen und Wissen, inkl. Musikdidaktik-Check | [110](https://github.com/jbkstr/lauscher/pull/110) |
| 26.12.2026 | Codex | Rauchglas und höhere Leiste in Menü, Übungen und Einsingen (auf allen Geräten getestet) | [109](https://github.com/jbkstr/lauscher/pull/109) |
| 26.12.2026 | Account 1 | Anzeigefehler: Pfeile in Urdu und Arabisch in Leserichtung, Lernpfad und polnische Startseite auf sehr schmalen Handys, ukrainisches Datum | [108](https://github.com/jbkstr/lauscher/pull/108) |
| 26.12.2026 | Account 1 | Prüfungen und Farbdesigner: Auswahlfelder im App-Design, damit gibt es keine Systemlisten mehr | [107](https://github.com/jbkstr/lauscher/pull/107) |
| 26.12.2026 | Account 1 | Griffbrett: Auswahl für Stimmung und Basston im App-Design statt der Systemliste | [106](https://github.com/jbkstr/lauscher/pull/106) |

## Gerade in Arbeit

- **Einstellungen teilen** (Account 1, Zweig `claude/project-thread-0jthff`): fertig sind Zusammenstellung, QR-Code und Link, Karte zum Übernehmen, „Link einfügen“, erster Start, Datenschutztext und Texte in DE+EN. Alle Prüfungen sind bestanden. Es fehlen die Entscheidung über die übrigen elf Sprachen und das Ja zum Pull Request. Danach am Mac: Sync und Gerätetest.

Ob inzwischen etwas dazugekommen ist, zeigen die [offenen Pull Requests](https://github.com/jbkstr/lauscher/pulls) und neue Zweige.

## Offen am Mac

- [ ] iPhone und iPad: MIDI per USB und Bluetooth, dafür werden Tester mit Gerät gesucht. In Chrome auf dem Mac ist beides geprüft
- [ ] iPhone: Siri oder Wecker bei laufendem Metronom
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
