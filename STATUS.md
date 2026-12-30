# Aktueller Stand

Übergabe zwischen allen, die an Lauscher arbeiten: Claude 1 und Claude 2 (zwei Accounts) sowie Gemini. Chats und Projektdateien der anderen sind nicht sichtbar, diese Datei schon.

**Dieses Repository ist öffentlich.** Nichts Privates, keine Zugangsdaten und keine internen Berichte eintragen.

**Stand:** 30.12.2026, Claude 2 · veröffentlicht ist `0.68.0-beta` (Build 87), alles danach steht im [CHANGELOG](CHANGELOG.md) unter „Unreleased“

## Zuletzt gemacht

| Wann | Wer | Was | PR |
|---|---|---|---|
| 30.12.2026 | Claude 1 | Favicon ist ein Squircle. Web-Icons heißen neu (`…-v2.png`), damit Lesezeichen das aktuelle Bild laden. | [214](https://github.com/jbkstr/lauscher/pull/214) |
| 30.12.2026 | Claude 1 | Release 0.68.0-beta (Build 87) mit allem seit Build 86, iPhone- und Android-Projekte abgeglichen. | [Release](https://github.com/jbkstr/lauscher/releases/tag/v0.68.0-beta) |
| 30.12.2026 | Claude 1 | Notenlinien auf der Startseite laufen auf Tablet und im Web über die volle Breite, Handy unverändert. | [212](https://github.com/jbkstr/lauscher/pull/212) |
| 30.12.2026 | Codex | Charaktermodell 1.0 für Lauschebär dokumentiert. Freistellung, Größe, Zählpfote und Metal-Ohren korrigiert, Gesichter, Körperbau, Pfoten und Schwänze angeglichen. | [210](https://github.com/jbkstr/lauscher/pull/210) |
| 30.12.2026 | Claude 2 | „Tonleiter erkennen“ und „Taktart lesen“ bleiben nach einem Fehler still (`WRONG_COMPARE_SILENT_MODES`), Hinweis in 21 Sprachen. | [211](https://github.com/jbkstr/lauscher/pull/211) |

## Gerade in Arbeit

Claude 2 · `claude/project-thread-gnos3s` · Mitternachts-Jazz ist das erste Bonus-Theme (5 Meilensteine), Konzertsaal das zweite (10). Wer Konzertsaal schon hatte, behält ihn (Schema 32). Fertig und getestet. Konzertsaal ist als „Samt & Rampenlicht“ neu gestaltet. Fertig in 21 Sprachen, wartet auf den Merge.

Ob inzwischen etwas dazugekommen ist, zeigen die [offenen Pull Requests](https://github.com/jbkstr/lauscher/pulls) und neue Zweige.

## Offen am Mac

- [ ] Aktualisierten Skill `lauscher-art-director` mit Charaktermodell 1.0 und neuen Referenzbildern in Gemini über „Replace skill“ übernehmen.
- [ ] Lernbegleitung und Intervalle: Anfängertest durchführen (zuerst zwei bis drei Personen, später Nachprüfung mit neuen). Neuer Teststand mit Bogen liegt lokal in `docs/p4-lernbegleitung-neu/`, vorher auf den Stand mit dem ersten Klang bringen, Ton und Handy im WLAN prüfen
- [ ] Dänisch, Finnisch, Portugiesisch, Japanisch, Tschechisch, Koreanisch und Ungarisch: Sprachwahl auf iPhone und Android ansehen.
- [ ] iPhone und iPad: MIDI per USB und Bluetooth, dafür werden Tester mit Gerät gesucht. In Chrome auf dem Mac ist beides geprüft
- [ ] iPhone: mit „Wechselndes Instrument“ auf einem älteren Gerät länger üben und auf Abstürze achten (N-07)
- [ ] iPhone: Siri oder Wecker bei laufendem Metronom
- [ ] iPhone und Android: „Puls und Echo“ mit etwas zu frühem letztem Tipp lösen und anhören, ob der Groove auf dem Schlag einsetzt
- [ ] iPhone und Android: „Nur hören“ einige Minuten ohne Tippen laufen lassen (Bildschirm bleibt an) und anhören, ob Aufgabe und Lösung ohne Hinsehen klar zu trennen sind
- [ ] iPhone und Android: „Tonleitern bilden“ anhören. „Tonleitern bilden“ und „Welcher Akkord passt?“ mit VoiceOver und TalkBack durchgehen
- [ ] iPhone und Android: ersten Klang in der Einführung frisch installiert anhören und mit VoiceOver und TalkBack durchgehen
- [ ] iPhone und Android: Begrüßung nach einer langen Pause und „Drei leichte Aufgaben“ mit VoiceOver und TalkBack durchgehen
- [ ] iPhone und Android: automatischen Vergleich nach einem Fehler in Intervallen, Kadenzen und Rhythmus anhören, auch mit VoiceOver und TalkBack
- [ ] „Einstellungen teilen“: auf Android prüfen und den QR-Code mit einer echten Kamera scannen (Link auf dem iPhone ist geprüft)
- [ ] iPhone und Android: Konzertsaal hell und dunkel ansehen, auch wie flüssig Scrollen und der Vorhang beim Freischalten laufen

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
