# Aktueller Stand

Übergabe zwischen allen, die an Lauscher arbeiten: Claude 1 und Claude 2 (zwei Accounts) sowie Gemini. Chats und Projektdateien der anderen sind nicht sichtbar, diese Datei schon.

**Dieses Repository ist öffentlich.** Nichts Privates, keine Zugangsdaten und keine internen Berichte eintragen.

**Stand:** 30.12.2026, Claude 2 · veröffentlicht ist `0.68.0-beta` (Build 87), alles danach steht im [CHANGELOG](CHANGELOG.md) unter „Unreleased“

## Zuletzt gemacht

| Wann | Wer | Was | PR |
|---|---|---|---|
| 30.12.2026 | Claude 2 | Nur selbst gewählte Antworten üben: Pille „Auswahl“ in 24 Hörübungen (`js/answer-selection.js`) und „Nur diese beiden üben“ nach einem Fehler. Bisher auf Deutsch und Englisch. | [223](https://github.com/jbkstr/lauscher/pull/223) |
| 30.12.2026 | Codex | Bei vier Lauschposen bleiben die Hörbögen frei und am Bühnenrand sichtbar. Beim HD-Nachladen behält Lauschebär seine Geste während des Zuhörens und der Rückmeldung. | [222](https://github.com/jbkstr/lauscher/pull/222) |
| 30.12.2026 | Claude 2 | Leichterer Einstieg: Auf- und abwärts beginnen Intervalle bei C (5 Aufgaben), dann C, F und G (10), dann alle, auch in der Hörlektion. Einmaliger Rat nach vielen Fehlern bei „Dur oder Moll“ (`js/major-minor-break.js`), zwei Texte der Einsteiger-Tour berichtigt (Schema 34). | [221](https://github.com/jbkstr/lauscher/pull/221) |
| 30.12.2026 | Codex | Beim grübelnden Metal-Lauschebären ist die Gitarrenrückseite in Kleinbild und HD zu sehen. | [220](https://github.com/jbkstr/lauscher/pull/220) |
| 30.12.2026 | Codex | Lauschebär zeigt die strenge Notenrolle nur beim Grübeln. Lauschbögen bei Stimmgabel und Metronom versetzt und losen Dampf an der Metal-Tasse entfernt. | [219](https://github.com/jbkstr/lauscher/pull/219) |

## Gerade in Arbeit

Auf `codex/app-icon-salbei` ist A3b auf Salbeigrün für Web, PWA, Android, iOS und beide Stores fertig. Projektcheck und Browserprüfung bestanden, native Projekte synchronisiert. Offen sind die Sichtprüfung auf Geräten und die Freigabe für den PR.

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
- [ ] iPhone und Android: „Noch nachhören“ bis zum Ende laufen lassen (Ton startet beim Tipp, Bildschirm bleibt an), Fenster mit VoiceOver und TalkBack durchgehen
- [ ] iPhone und Android: Pille „Auswahl“ und „Nur diese beiden üben“ mit VoiceOver und TalkBack durchgehen (neuer Hinweis wird angesagt, Fokus bleibt auf der Kachel)
- [ ] iPhone und Android: melodische Intervalle mit frischem Profil anhören (Wechsel nach 5 und 15 Aufgaben, Ankündigung) und das Fenster „Noch knifflig?“ mit VoiceOver und TalkBack durchgehen
- [ ] iPhone und Android: „Tonleitern bilden“ anhören. „Tonleitern bilden“ und „Welcher Akkord passt?“ mit VoiceOver und TalkBack durchgehen
- [ ] iPhone und Android: ersten Klang in der Einführung frisch installiert anhören und mit VoiceOver und TalkBack durchgehen
- [ ] iPhone und Android: Begrüßung nach einer langen Pause und „Drei leichte Aufgaben“ mit VoiceOver und TalkBack durchgehen
- [ ] iPhone und Android: automatischen Vergleich nach einem Fehler in Intervallen, Kadenzen und Rhythmus anhören, auch mit VoiceOver und TalkBack
- [ ] „Einstellungen teilen“: auf Android prüfen und den QR-Code mit einer echten Kamera scannen (Link auf dem iPhone ist geprüft)
- [ ] iPhone und Android: Konzertsaal und Analog-Studio hell und dunkel ansehen, auch wie flüssig Scrollen und die Freischalt-Fenster laufen. Beim Analog-Studio soll der Regler im Takt der drei Akkorde einrasten

## Offene Punkte

Die Kürzel stammen aus den internen Audit-Berichten. Erledigt sind A1 bis A11, A13 bis A19 und B1 bis B12.

**Größere Änderungen**

- [ ] N-07 · Nicht mehr gebrauchte Instrumentenklänge auf dem iPhone aus dem Speicher nehmen, falls der Gerätetest Abstürze zeigt

**Übersetzungen**

- [ ] Pille „Auswahl“ und „Nur diese beiden üben“: acht `tr()`/`tf()`-Texte in den 19 Zielsprachen ergänzen (übernimmt der andere Account). Liste per `python3 scripts/check-project.py --no-tests`, bis dahin erscheint dort Englisch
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
