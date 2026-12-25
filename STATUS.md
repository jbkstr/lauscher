# Aktueller Stand

Übergabe zwischen allen, die an Lauscher arbeiten: Claude in Account 1 und Account 2 sowie Gemini. Chats und Projektdateien der anderen sind nicht sichtbar, diese Datei schon.

**Dieses Repository ist öffentlich.** Nichts Privates, keine Zugangsdaten und keine internen Berichte eintragen.

**Stand:** 25.12.2026, Account 1 · `main` bei PR 94 · veröffentlicht ist `0.62.0-beta` (Build 81), alles danach steht im [CHANGELOG](CHANGELOG.md) unter „Unreleased“

## Zuletzt gemacht

| Wann | Wer | Was | PR |
|---|---|---|---|
| 25.12.2026 | Account 1 | Audit-Paket 4: Willkommens-Assistent, Notationsseite, Griffbrett und Tabulatur verlinkt | [94](https://github.com/jbkstr/lauscher/pull/94) |
| 25.12.2026 | Account 1 | Statusdatei angelegt, Regel dazu in AGENTS.md | [92](https://github.com/jbkstr/lauscher/pull/92) |
| 25.12.2026 | Account 1 | Audit-Paket 3: einheitliche Rückmeldungen, klare Begriffe, bessere Fehlerhinweise | [91](https://github.com/jbkstr/lauscher/pull/91) |
| 25.12.2026 | Account 1 | Audit-Paket 2: Einstieg „Dur oder Moll“, Lernpfade | [90](https://github.com/jbkstr/lauscher/pull/90) |
| 25.12.2026 | Account 1 | CoreMIDI für iPhone, iPad und Mac, native Apps gehärtet | [89](https://github.com/jbkstr/lauscher/pull/89) |

## Gerade in Arbeit

**Audit-Paket 5** (Account 1), Zweig `claude/project-thread-xzts0z`

- Fertig: A18, A19, B12 (damit auch A17)
- Fehlt: B11 (Hörprobe ist freigegeben), danach B10, dann Übersetzungen in acht Sprachen und Pull Request

Ob inzwischen etwas dazugekommen ist, zeigen die [offenen Pull Requests](https://github.com/jbkstr/lauscher/pulls) und neue Zweige.

## Offen am Mac

- [ ] iOS und Android synchronisieren: `python3 scripts/finish.py --sync-only`
- [ ] Apps bauen und auf echten Geräten testen, auch MIDI per USB und Bluetooth
- [ ] VoiceOver und TalkBack, besonders im Willkommens-Assistenten und in den geänderten Übungen und Einführungen
- [ ] Mit dem Ohr prüfen: Stufe „Dur oder Moll“ und die Tonika vor den Diktaten

## Offene Punkte

Die Kürzel stammen aus den internen Audit-Berichten. Erledigt sind A1 bis A11, A13 bis A16 und B1 bis B9.

**Kleine Änderungen**

- [ ] A17 · Zwei gleich aussehende Zeilen „c-Moll“ unterscheidbar machen (entfällt mit B12)
- [ ] A18 · Serie „In Folge“ an den Schalter „Fortschrittshinweise“ koppeln
- [ ] A19 · „±115 ms“ beim Rhythmus auf Stufe 1 und 2 ausblenden

**Größere Änderungen**

- [ ] B10 · Anleitungen aktualisieren, ohne Zahlen, die veralten
- [ ] B11 · Übermäßige Sekunde in Moll-Diktaten vermeiden (vorher Hörprobe)
- [ ] B12 · Melodien: 6 statt 24 Kacheln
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
