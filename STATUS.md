# Aktueller Stand

Übergabe zwischen allen, die an Lauscher arbeiten: Claude in Account 1 und Account 2 sowie Gemini. Chats und Projektdateien der anderen sind nicht sichtbar, diese Datei schon.

**Dieses Repository ist öffentlich.** Nichts Privates, keine Zugangsdaten und keine internen Berichte eintragen.

**Stand:** 26.12.2026, Account 1 · `main` bei PR 123 · veröffentlicht ist `0.63.0-beta` (Build 82), alles danach steht im [CHANGELOG](CHANGELOG.md) unter „Unreleased“

## Zuletzt gemacht

| Wann | Wer | Was | PR |
|---|---|---|---|
| 26.12.2026 | Account 1 | Pull Requests werden automatisch geprüft (`.github/workflows/check.yml`), `LICENSE.md` mit „alle Rechte vorbehalten“, Nutzungsbedingungen dazu angeglichen, README aufgefrischt | [123](https://github.com/jbkstr/lauscher/pull/123) |
| 26.12.2026 | Account 1 | Schrift auf allen Hauptknöpfen (`.btn-primary-action`) steht mittig, zum Beispiel bei „Etappe öffnen“, „Gezielt üben“ und „Prüfung starten“ | [122](https://github.com/jbkstr/lauscher/pull/122) |
| 26.12.2026 | Account 1 | Sync nach iOS und Android kopiert jetzt jeden Schriftordner unter `css/fonts/`, vorher fehlte die griechische Schrift in beiden Apps | [121](https://github.com/jbkstr/lauscher/pull/121) |
| 26.12.2026 | Account 1 | Griechisch als 14. Sprache mit allen App- und Wissenstexten, griechischen Zeichen in der App-Schrift und eigenen Merksprüchen. „Solfège“ als Überschrift ist jetzt in allen Sprachen übersetzt, `glossary.py --audit` kennt griechische Großschreibung | [120](https://github.com/jbkstr/lauscher/pull/120) |
| 26.12.2026 | Gemini | Roh-Screenshot-Bibliothek 3.0 (`scripts/capture-screenshots.py`): 34 kuratierte Shots (inkl. Rauchglas-Scroll, Ambient-Glasmenü, Zweistimmdiktat, Klavier-Groove-Artikel, Glaspillen-Suche, Einstellungen teilen & repariertes „Griffe setzen“ mit `×`), Galerie-Upgrade mit Hell/Dunkel, Filtern & Vergleichs-Lightbox; altes `scripts/build-store-graphics.py` für Neuaufbau entfernt | [119](https://github.com/jbkstr/lauscher/pull/119) |

## Gerade in Arbeit

- **Klingende Antwort für Melodie und Rhythmus** · Account 1 · Zweig `claude/reward-plan-schritt-6-5a112b`
  - Fertig: neun Übungen samt „Puls und Echo“, Klang vom Nutzer am 26.12.2026 freigegeben, Stand von PR 122 übernommen, Logik-, Layout- und A11y-Prüfungen ohne Fehler
  - Fehlt: zwei neue Bühnentexte und `settings.answerSoundHint` in den zwölf übrigen Sprachen, Sync nach iOS und Android, Gerätetest, Pull Request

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

- [ ] Griechisch: Durchsicht durch jemanden mit Griechisch als Muttersprache, vor allem Merksprüche und Fachbegriffe wie διακρότημα, ισοκράτης und παρενθετική δεσπόζουσα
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
