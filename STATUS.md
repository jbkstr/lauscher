# Aktueller Stand

Übergabe zwischen allen, die an Lauscher arbeiten: Claude in Account 1 und Account 2 sowie Gemini. Chats und Projektdateien der anderen sind nicht sichtbar, diese Datei schon.

**Dieses Repository ist öffentlich.** Nichts Privates, keine Zugangsdaten und keine internen Berichte eintragen.

**Stand:** 26.12.2026, Account 1 · `main` bei PR 105 · veröffentlicht ist `0.63.0-beta` (Build 82), alles danach steht im [CHANGELOG](CHANGELOG.md) unter „Unreleased“

## Zuletzt gemacht

| Wann | Wer | Was | PR |
|---|---|---|---|
| 26.12.2026 | Account 1 | Neuer Wissens-Artikel „Klavier: vom Akkordblatt zum Song“ mit Hörbeispielen, in allen zwölf Sprachen, mit Musikdidaktik-Prüfung | [105](https://github.com/jbkstr/lauscher/pull/105) |
| 26.12.2026 | Account 1 | Schwedisch (`sv`, Svenska) als 12. Sprache für App, Übungen und Wissen, mit Musikdidaktik-Prüfung | [104](https://github.com/jbkstr/lauscher/pull/104) |
| 26.12.2026 | Gemini | Niederländisch (`nl`): Musikdidaktik-Check, Rechtschreib- & Guide-Abgleich mit UI-Kacheln | [103](https://github.com/jbkstr/lauscher/pull/103) |
| 26.12.2026 | Gemini | Niederländisch (`nl`, Nederlands) als 11. Sprache für App, Übungen und Wissen ergänzt | [102](https://github.com/jbkstr/lauscher/pull/102) |
| 25.12.2026 | Account 1 | „Griffe setzen“, Akkordstufen: zweiter Tipp macht ein X (nicht gespielt), dritter leert | [101](https://github.com/jbkstr/lauscher/pull/101) |

## Gerade in Arbeit

**Account 1 · Griffbrett-Dropdowns im App-Design** · Zweig `claude/project-thread-m5055j`

- Fertig: Stimmung (alle drei Reiter) und Basston nutzen `renderFieldDropdown` (`js/profile.js`) statt der Systemliste, im Browser geprüft
- Fehlt: Durchsicht durch den Nutzer, Pull Request

Ob inzwischen noch etwas dazugekommen ist, zeigen die [offenen Pull Requests](https://github.com/jbkstr/lauscher/pulls) und neue Zweige.

## Offen am Mac

- [ ] iPhone und iPad: MIDI per USB und Bluetooth, dafür werden Tester mit Gerät gesucht. In Chrome auf dem Mac ist beides geprüft
- [ ] iPhone: Siri oder Wecker bei laufendem Metronom
- [ ] Glas-Design auf echten Geräten ansehen: Scrollen mit der weich auslaufenden Kopfzeile, Ziehen der Regler, Umschalter, Aussehen in Safari und auf dem iPhone
- [ ] VoiceOver auf einem echten iPhone, besonders im Willkommens-Assistenten, auf der Melodien-Seite und in den geänderten Übungen und Einführungen

## Offene Punkte

Die Kürzel stammen aus den internen Audit-Berichten. Erledigt sind A1 bis A11, A13 bis A19 und B1 bis B12.

**Größere Änderungen**

- [ ] N-07 · Nicht mehr gebrauchte Instrumentenklänge auf dem iPhone aus dem Speicher nehmen, falls der Gerätetest Abstürze zeigt

**Beim Umsetzen aufgefallen**

- [ ] Sehr schmale Bildschirme (320 px): Auf der Lernpfad-Seite lässt das Schild „Als Nächstes“ langen Namen wie „Violinschlüssel“ zu wenig Platz, auch auf Französisch, Spanisch und Italienisch. Auf der polnischen Startseite ist der Text im Startkasten unten 3 px abgeschnitten
- [ ] Übersetzungen: In Urdu und Arabisch zeigt der Pfeil für „weiter“ auf 25 Knöpfen noch nach rechts. Im Ukrainischen steht im Hörvergleich nach dem Datum ein doppelter Punkt
- [ ] Systemlisten gibt es noch bei „Eigene Auswahl“ in den Prüfungen (7 Felder) und bei der Basis-Vorlage im Farbdesigner. `renderFieldDropdown` passt auch dort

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
