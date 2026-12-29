# Aktueller Stand

Übergabe zwischen allen, die an Lauscher arbeiten: Claude 1 und Claude 2 (zwei Accounts) sowie Gemini. Chats und Projektdateien der anderen sind nicht sichtbar, diese Datei schon.

**Dieses Repository ist öffentlich.** Nichts Privates, keine Zugangsdaten und keine internen Berichte eintragen.

**Stand:** 29.12.2026, Claude 2 · veröffentlicht ist `0.67.0-beta` (Build 86), alles danach steht im [CHANGELOG](CHANGELOG.md) unter „Unreleased“

## Zuletzt gemacht

| Wann | Wer | Was | PR |
|---|---|---|---|
| 29.12.2026 | Claude 2 | „Nur hören“ ohne Blick aufs Display: Die Lösung klingt nach der Denkpause, der Bildschirm bleibt bis zu eine Stunde an. Keine neuen Texte. | [203](https://github.com/jbkstr/lauscher/pull/203) |
| 29.12.2026 | Codex | Neutrale Taktkarten, Abstände im Mix- und Farbeditor und Einrückung der Wissenslisten wiederhergestellt. Rhythmus-Rad mit sichtbarem Text im zugänglichen Namen und Schutz gegen Tastenwiederholung. | [201](https://github.com/jbkstr/lauscher/pull/201) |
| 29.12.2026 | Claude 2 | Neue Übung „Tonleitern bilden“ unter Notation mit sechs Stufen, vom Dur bis zu Kirchentonarten und Bassschlüssel (21 Sprachen). | [200](https://github.com/jbkstr/lauscher/pull/200) |
| 29.12.2026 | Codex | Griffbrett und Metronom warten auf ihre Module. Bei Ladefehlern ist ein neuer Versuch direkt in der Ansicht möglich (21 Sprachen). Zweistimmiges Diktat auf Tablets wieder in voller Größe. | [199](https://github.com/jbkstr/lauscher/pull/199) |
| 29.12.2026 | Claude 2 | „Erstes Instrumentenjahr“ mit Hörhilfe zu Dur und Moll und Hinweis auf den zweiten Übungstag, Klaviatur mit „Vorher“ und „Jetzt“ zwischen Dur und Moll (21 Sprachen). | [198](https://github.com/jbkstr/lauscher/pull/198) |

## Gerade in Arbeit

**Erster Klang vor den Fragen der Einführung** (Claude 2, Zweig `claude/project-thread-qoya5d`)

- Fertig: Nach der Sprachwahl spielt die Einführung zwei Töne und fragt „Geht es nach oben oder nach unten?“ (`js/welcome-first-sound.js`, Deutsch und Englisch). Logik-Tests, Layout und Bedienbarkeit bestanden.
- Fehlt: 19 Zielsprachen für `welcome.firstSound*` und den geänderten Satz `welcome.begStep3Sub`, Pull Request nach Freigabe, danach Teststand für den Anfängertest erneuern.

Ob inzwischen etwas dazugekommen ist, zeigen die [offenen Pull Requests](https://github.com/jbkstr/lauscher/pulls) und neue Zweige.

## Offen am Mac

- [ ] Lernbegleitung und Intervalle: Anfängertest durchführen (zuerst zwei bis drei Personen, später Nachprüfung mit neuen). Neuer Teststand mit Bogen liegt lokal in `docs/p4-lernbegleitung-neu/`, vorher Ton und Handy im WLAN prüfen
- [ ] Dänisch, Finnisch, Portugiesisch, Japanisch, Tschechisch, Koreanisch und Ungarisch: Sprachwahl auf iPhone und Android ansehen.
- [ ] iPhone und iPad: MIDI per USB und Bluetooth, dafür werden Tester mit Gerät gesucht. In Chrome auf dem Mac ist beides geprüft
- [ ] iPhone: mit „Wechselndes Instrument“ auf einem älteren Gerät länger üben und auf Abstürze achten (N-07)
- [ ] iPhone: Siri oder Wecker bei laufendem Metronom
- [ ] iPhone und Android: „Nur hören“ einige Minuten ohne Tippen laufen lassen (Bildschirm bleibt an) und anhören, ob Aufgabe und Lösung ohne Hinsehen klar zu trennen sind
- [ ] iPhone und Android: ersten Klang in der Einführung frisch installiert anhören und mit VoiceOver und TalkBack durchgehen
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
