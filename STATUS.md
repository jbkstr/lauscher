# Aktueller Stand

Übergabe zwischen allen, die an Lauscher arbeiten: Claude in Account 1 und Account 2 sowie Gemini. Chats und Projektdateien der anderen sind nicht sichtbar, diese Datei schon.

**Dieses Repository ist öffentlich.** Nichts Privates, keine Zugangsdaten und keine internen Berichte eintragen.

**Stand:** 26.12.2026, Gemini · `main` bei PR 119 · veröffentlicht ist `0.63.0-beta` (Build 82), alles danach steht im [CHANGELOG](CHANGELOG.md) unter „Unreleased“

## Zuletzt gemacht

| Wann | Wer | Was | PR |
|---|---|---|---|
| 26.12.2026 | Gemini | Roh-Screenshot-Bibliothek 3.0 (`scripts/capture-screenshots.py`): 34 kuratierte Shots (inkl. Rauchglas-Scroll, Ambient-Glasmenü, Zweistimmdiktat, Klavier-Groove-Artikel, Glaspillen-Suche, Einstellungen teilen & repariertes „Griffe setzen“ mit `×`), Galerie-Upgrade mit Hell/Dunkel, Filtern & Vergleichs-Lightbox; altes `scripts/build-store-graphics.py` für Neuaufbau entfernt | [119](https://github.com/jbkstr/lauscher/pull/119) |
| 26.12.2026 | Codex | Startseite mit Lauschebär links und Sprechblase rechts, Wechselpfeil unten rechts. Tastaturreihenfolge und Notenrichtung angepasst, Anordnung für Arabisch und Urdu gespiegelt | [118](https://github.com/jbkstr/lauscher/pull/118) |
| 26.12.2026 | Gemini | Bühnen-Sticker liegt durchgängig über `#exerciseModuleCard` (ohne eigenen `z-index` auf dem Aufgabenmodul), offene Popovers und Hinweis-Blasen bleiben darüber, samt CSS-Guard-Test | [117](https://github.com/jbkstr/lauscher/pull/117) |
| 26.12.2026 | Codex | Lauschebär auf der Weiterüben-Karte mit Sprechblase und Notenlinie, 38 kurze Gedanken in 13 Sprachen, passende Tipps für alle 74 Übungsmodi | [116](https://github.com/jbkstr/lauscher/pull/116) |
| 26.12.2026 | Account 1 | Glossar bereit für Sprachen ohne Leerzeichen, 128 statt 67 Begriffe, Tonnamen je Verwendung, automatischer Abgleich mit den App-Texten (`glossary.py --audit`), Texte auf Urdu, Französisch, Spanisch, Polnisch, Türkisch, Ukrainisch und Niederländisch berichtigt, Französisch duzt überall, Schlussarten auf Englisch einheitlich amerikanisch | [114](https://github.com/jbkstr/lauscher/pull/114) |

## Gerade in Arbeit

- **Griechisch (el) als 14. Sprache** · Account 1 · Zweig `claude/project-thread-wqxlyx`. Fertig: Glossar freigegeben, alle App- und Wissenstexte übersetzt und eingebaut, Sprache aktiv, Schrift mit griechischen Zeichen. Musikbegriffe, Tonnamen und Übungsnamen geprüft, Ansichten und Übungen im Browser geprüft. Fehlt: Pull Request nach Ja von Jens, danach Durchsicht durch jemanden mit Griechisch als Muttersprache.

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

**Übersetzungen**

- [ ] Japanisch: Sprachprofil und Begriffe als Entwurf im Glossar anlegen und abstimmen

**Bewusst nicht geändert:** A12, die Kürzel der Intervalle.

## Fahrplan und Ideen

- **Zeigen:** Roh-Screenshot-Bibliothek 3.0 ist da (`scripts/capture-screenshots.py`, 34 kuratierte Shots + Galerie). Offen sind neue Store-Grafiken (altes `build-store-graphics.py` entfernt) sowie kurze Showcase-Videos mit echtem App-Ton.
- **Größere Ideen:** Studio-Übungen auf den Band-Loops, „Warum klingt das so?“ für weitere Themen, Haltebögen über den Taktstrich als Aufgaben im Melodiediktat, eigenes Instrument per Mikrofon als Antwort.

## So bleibt die Datei aktuell

Die Grundregel steht in [AGENTS.md](AGENTS.md), die Claude und Gemini beide lesen. Dazu gehört:

- „Stand“ anpassen, neue Zeile unter „Zuletzt gemacht“, neue Punkte mit je einer Zeile eintragen.
- Erledigte Punkte löschen, nicht abhaken. Unter „Zuletzt gemacht“ höchstens fünf Zeilen behalten. Der Verlauf steht in Git und im CHANGELOG.
- „Gerade in Arbeit“ füllt sich nur auf dem Arbeitszweig. Wer übernimmt, liest dort weiter. Vor dem Merge wieder leeren.
- Höchstens 80 Zeilen. Wird es mehr, zuerst Ideen und Kleinigkeiten kürzen oder zusammenfassen.
- Bei einem Konflikt beide Einträge behalten.
