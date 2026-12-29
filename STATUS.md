# Aktueller Stand

Übergabe zwischen allen, die an Lauscher arbeiten: Claude 1 und Claude 2 (zwei Accounts) sowie Gemini. Chats und Projektdateien der anderen sind nicht sichtbar, diese Datei schon.

**Dieses Repository ist öffentlich.** Nichts Privates, keine Zugangsdaten und keine internen Berichte eintragen.

**Stand:** 29.12.2026, Claude 1 · veröffentlicht ist `0.67.0-beta` (Build 86), alles danach steht im [CHANGELOG](CHANGELOG.md) unter „Unreleased“

## Zuletzt gemacht

| Wann | Wer | Was | PR |
|---|---|---|---|
| 29.12.2026 | Claude 1 | 17 Darstellungsfehler auf schmalen Handys behoben (Instrumentennamen, Japanisch, Koreanisch, Arabisch, Urdu, Klavierbegleitung). Die Textprüfung misst die Wissensartikel wieder mit. | [205](https://github.com/jbkstr/lauscher/pull/205) |
| 29.12.2026 | Claude 2 | Neue Übung „Welcher Akkord passt?“ unter Kadenzen: Melodie hören und Begleitakkorde wählen, vier Stufen, mehrere Lösungen gelten (21 Sprachen). | [202](https://github.com/jbkstr/lauscher/pull/202) |
| 29.12.2026 | Claude 2 | Einführung mit erstem Klang vor den Fragen: zwei Töne, „nach oben oder nach unten?“, danach Vergleich beider Richtungen (21 Sprachen). | [204](https://github.com/jbkstr/lauscher/pull/204) |
| 29.12.2026 | Claude 2 | „Nur hören“ ohne Blick aufs Display: Die Lösung klingt nach der Denkpause, der Bildschirm bleibt bis zu eine Stunde an. Keine neuen Texte. | [203](https://github.com/jbkstr/lauscher/pull/203) |
| 29.12.2026 | Codex | Neutrale Taktkarten, Abstände im Mix- und Farbeditor und Einrückung der Wissenslisten wiederhergestellt. Rhythmus-Rad mit sichtbarem Text im zugänglichen Namen und Schutz gegen Tastenwiederholung. | [201](https://github.com/jbkstr/lauscher/pull/201) |

## Gerade in Arbeit

- **Zufallsabhängige Logiktests** (Claude 1, Zweig `claude/project-thread-vtnnj8`): Alle Suiten mit 30 Startwerten geprüft, Testfehler behoben und die langsamsten Tests beschleunigt, nur unter `scripts/tests/`. Fertig, es fehlt die Freigabe für den PR.

Ob inzwischen etwas dazugekommen ist, zeigen die [offenen Pull Requests](https://github.com/jbkstr/lauscher/pulls) und neue Zweige.

## Offen am Mac

- [ ] Lernbegleitung und Intervalle: Anfängertest durchführen (zuerst zwei bis drei Personen, später Nachprüfung mit neuen). Neuer Teststand mit Bogen liegt lokal in `docs/p4-lernbegleitung-neu/`, vorher auf den Stand mit dem ersten Klang bringen, Ton und Handy im WLAN prüfen
- [ ] Dänisch, Finnisch, Portugiesisch, Japanisch, Tschechisch, Koreanisch und Ungarisch: Sprachwahl auf iPhone und Android ansehen.
- [ ] iPhone und iPad: MIDI per USB und Bluetooth, dafür werden Tester mit Gerät gesucht. In Chrome auf dem Mac ist beides geprüft
- [ ] iPhone: mit „Wechselndes Instrument“ auf einem älteren Gerät länger üben und auf Abstürze achten (N-07)
- [ ] iPhone: Siri oder Wecker bei laufendem Metronom
- [ ] iPhone und Android: „Nur hören“ einige Minuten ohne Tippen laufen lassen (Bildschirm bleibt an) und anhören, ob Aufgabe und Lösung ohne Hinsehen klar zu trennen sind
- [ ] iPhone und Android: „Tonleitern bilden“ anhören. „Tonleitern bilden“ und „Welcher Akkord passt?“ mit VoiceOver und TalkBack durchgehen
- [ ] iPhone und Android: ersten Klang in der Einführung frisch installiert anhören und mit VoiceOver und TalkBack durchgehen
- [ ] „Einstellungen teilen“: auf Android prüfen und den QR-Code mit einer echten Kamera scannen (Link auf dem iPhone ist geprüft)

## Offene Punkte

Die Kürzel stammen aus den internen Audit-Berichten. Erledigt sind A1 bis A11, A13 bis A19 und B1 bis B12.

**Fehler in der App** (beim Prüfen der Tests gefunden, noch nicht behoben)

- [ ] „Puls und Echo“: Endet die Runde mit einem etwas zu frühen Tipp, setzt der Groove bis zu 90 ms neben dem Schlag ein (`endAuralRound` rundet auf den vorigen Schlag, `getNextPulseSec` liefert dann 0)
- [ ] „Welcher Akkord passt?“: In etwa 1 von 12 Fällen kommt dieselbe Melodie sofort noch einmal, auch direkt nach der gezeigten Lösung (`generateMelodyChords`). Bis dahin scheitert der Test „Der letzte Akkord bleibt stehen …“ bei manchen Startwerten zu Recht
- [ ] Jede gelöste Aufgabe berechnet alle Lernpfade neu: im Browser rund 40 ms bei 160 geübten Stufen, vierfach gebremst rund 190 ms (`evaluateAchievementUnlocks`, `isPathLevelIncludedInMastered`)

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
