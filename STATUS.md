# Aktueller Stand

Übergabe zwischen allen, die an Lauscher arbeiten: Claude in Account 1 und Account 2 sowie Gemini. Chats und Projektdateien der anderen sind nicht sichtbar, diese Datei schon.

**Dieses Repository ist öffentlich.** Nichts Privates, keine Zugangsdaten und keine internen Berichte eintragen.

**Stand:** 25.12.2026, Account 1 · `main` bei PR 99 · veröffentlicht ist `0.62.0-beta` (Build 81), alles danach steht im [CHANGELOG](CHANGELOG.md) unter „Unreleased“

## Zuletzt gemacht

| Wann | Wer | Was | PR |
|---|---|---|---|
| 25.12.2026 | Account 1 | Glas-Design für Kopfzeile, Umschalter, Suchfelder und Auswahlmenüs in Übungen | [99](https://github.com/jbkstr/lauscher/pull/99) |
| 25.12.2026 | Account 1 | Knöpfe, Regler und Schalter im Glas-Design, Kapsel unter Android höher | [98](https://github.com/jbkstr/lauscher/pull/98) |
| 25.12.2026 | Account 1 | MIDI-Keyboard bleibt nach dem Verlassen der App still, Ergebnisse des Gerätetests | [97](https://github.com/jbkstr/lauscher/pull/97) |
| 25.12.2026 | Account 1 | Untere Leiste als schwebende Glas-Kapsel, Schalter „Transparenz reduzieren“ | [96](https://github.com/jbkstr/lauscher/pull/96) |
| 25.12.2026 | Account 1 | Audit-Paket 5: Melodien mit sechs Stufen, Moll ohne übermäßige Sekunde, Anleitungen aktualisiert | [95](https://github.com/jbkstr/lauscher/pull/95) |

## Gerade in Arbeit

**Release `0.63.0-beta` (Build 82)**, Account 1, Zweig `claude/project-thread-0mok4s`

- Fertig: Stand von `main` mit PR 99 übernommen, Changelog für Nutzer gekürzt und sortiert, Version hochgezählt, tiefer Projekt-Check, Audio-Prüfung, Layout aller Übungen und Texte in zehn Sprachen.
- Fehlt: Freigabe durch den Nutzer, Abgleich am Mac, signierte APK, Merge, Tag und GitHub-Release (Teil B und C in [RELEASING.md](RELEASING.md)).

Ob inzwischen etwas dazugekommen ist, zeigen die [offenen Pull Requests](https://github.com/jbkstr/lauscher/pulls) und neue Zweige.

## Offen am Mac

- [ ] iOS und Android synchronisieren: `python3 scripts/finish.py --sync-only`
- [ ] Android: Beim Spielen auf dem MIDI-Keyboard die App verlassen. Sie bleibt still, nach der Rückkehr klingt sie wieder. MIDI per USB und Bluetooth ist sonst geprüft. Ob das Keyboard den Eigenklang abschaltet, hängt vom Gerät ab (ein Casio tut es nicht)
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
