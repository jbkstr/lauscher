# Aktueller Stand

Übergabe zwischen allen, die an Lauscher arbeiten: Claude 1 und Claude 2 (zwei Accounts) sowie Gemini. Chats und Projektdateien der anderen sind nicht sichtbar, diese Datei schon. **Schwerpunkt:** die Web-App auf [lauscher.app](https://lauscher.app), im Browser und vom Home-Bildschirm. Play Store und iOS-Release sind zurückgestellt ([AGENTS.md](AGENTS.md)).

**Dieses Repository ist öffentlich.** Nichts Privates, keine Zugangsdaten und keine internen Berichte eintragen.

**Stand:** 31.12.2026, Claude 1 · veröffentlicht ist `0.69.0-beta` (Build 88), alles danach steht im [CHANGELOG](CHANGELOG.md) unter „Unreleased“

## Zuletzt gemacht

| Wann | Wer | Was | PR |
|---|---|---|---|
| 31.12.2026 | Claude 1 | Code-Umbau, Schritt 1 bis 16: `check-project.py` meldet ungenutzte Namen, `check-moves.py` weist reines Verschieben nach, die Suite `saved-data` hält IDs, geteilte Links und alte Profile fest, jeder Pull Request prüft den App-Start im Browser (`browser-check.py --start`). | [266](https://github.com/jbkstr/lauscher/pull/266) und folgende |
| 31.12.2026 | Claude 2 | Fachprüfung, Teil Texte: rund 100 Punkte in Übungen, Prüfungen, Werkzeugen und Wissensartikeln berichtigt, Tonnamen überall nach der Einstellung, in allen 21 Sprachen. Die kleine Sexte in „Intonation“, Stufe 4, klingt jetzt über Grundton, kleiner Terz und Oktave, damit die Schwebung hörbar ist. | [265](https://github.com/jbkstr/lauscher/pull/265) |
| 31.12.2026 | Codex | Barrierefreiheit: Zoomlayout, Notenansagen in 21 Sprachen, größere Tippflächen und lesbare Beschriftungen auf schmalen Bildschirmen. Offen ist die Geräteprüfung. | [264](https://github.com/jbkstr/lauscher/pull/264) |
| 31.12.2026 | Gemini | CI-Prüfung und Deploy beschleunigt: paralleler Logik-Test-Runner und Projekt-Check, schnellerer Glossar-, Kontrast- und Identifier-Abgleich, schlankere Werkzeugtests sowie Wrangler-Cache in `deploy.yml`. | [263](https://github.com/jbkstr/lauscher/pull/263) |

## Gerade in Arbeit

- **Code-Umbau in 17 Schritten** (Claude 1), für Nutzer ändert sich nichts. Je Schritt ein Pull Request, immer nur einer offen. Währenddessen bitte keine größeren Arbeiten an `js/playback.js`, `js/exam.js`, `js/midi.js`, `js/sing-match.js`, `js/tutorial-recipes.js`, den Diktat-Editoren und `app.js`. **Fertig:** 1 Prüfwerkzeuge · 2 feste Vergleichsliste für IDs, Links und Profile · 3 Start-Prüfung im Browser · 4 fehlende Tests · 5 toter Code · 6 unbenutzte Texte · 7 Konto erst beim Öffnen zeichnen · 8 `playback.js`, 9 `generators.js`, 10 `catalogs.js`, 11 `knowledge-ui.js`, 12 `navigation.js` und 13 `exercises.js` geteilt · 14 Diktat-Editoren teilen sich die Bedienung · 15 Doppeltes in MIDI, Prüfung, Wiedergabe und Nachsingen zusammengeführt · 16 Tutorials nutzen die echten Aufgaben-Generatoren · 17 Startablauf in `app.js` in benannte Abschnitte gegliedert. **Offen:** 17 Fenster der Übungs-Pillen in `app.js` zusammenführen.
- **Umzug auf `lauscher.app`** (Claude 1): Beide Adressen bekommen bei jedem Merge denselben Stand. Die alte Adresse zeigt allen die Karte „Fortschritt mitnehmen“ (`WEB_MOVE_NOTICE_ENABLED` in `js/web-move.js`). Sie bleibt vorerst online. Vor einer Umstellung des Repos auf privat die Liste in `python3 scripts/context.py --topic pwa-deploy#repository-auf-privat-stellen` abarbeiten, zuerst die Umleitung der alten Adresse.

Ob inzwischen etwas dazugekommen ist, zeigen die [offenen Pull Requests](https://github.com/jbkstr/lauscher/pulls) und neue Zweige.

## Offen am Gerät (in der Web-App auf lauscher.app, am Handy vom Home-Bildschirm)

- [ ] iPhone und Android: nach einem Merge öffnen, in den Hintergrund legen und zurückkehren sowie ganz schließen und neu öffnen. Die neue Fassung kommt ohne Neuladen vor den Augen, auch im Flugmodus startet die App. Auf dem iPhone auch in Safari ohne alte Daten: eine Minute offen lassen, Flugmodus an, neu öffnen, Klänge und Wissen sind da
- [ ] `/entdecken` auf iPhone und Android mit VoiceOver und TalkBack testen, Klang und synchrone Anzeige prüfen.
- [ ] Anleitung „Zum Home-Bildschirm“ noch auf dem iPad, in Chrome und auf einem iPhone mit iOS 26 durchspielen (iOS 27 im Simulator und Firefox auf Mac und Android sind geprüft). APK über `lauscher.app/android` laden und installieren, auch auf einem Samsung. Galerie und Großansicht mit VoiceOver und TalkBack prüfen. Unter Windows in Firefox der Anleitung folgen und prüfen, ob der Fortschritt im eigenen Fenster da ist
- [ ] Android, aus Firefox installiert: Leisten nach einem Theme-Wechsel und das App-Icon beim zweiten Hinzufügen auf einem echten Gerät prüfen. Aus Chrome neu installiert: Ist die Navigationsleiste im Dunkelmodus dunkel (`theme_color` fehlt dafür im Manifest)? Neues App-Icon auch auf dem iPhone ansehen.
- [ ] Aktualisierten Skill `lauscher-art-director` mit Charaktermodell 1.0 und neuen Referenzbildern in Gemini über „Replace skill“ übernehmen.
- [ ] Lernbegleitung und Intervalle: Anfängertest durchführen (zuerst zwei bis drei Personen, später Nachprüfung mit neuen). Teststand mit Bogen liegt lokal in `docs/p4-lernbegleitung-neu/`, vorher per „Teststand aktualisieren.command“ auffrischen, Ton und Handy im WLAN prüfen. Der kurze Weg läuft direkt auf lauscher.app
- [ ] Dänisch, Finnisch, Portugiesisch, Japanisch, Tschechisch, Koreanisch und Ungarisch: Sprachwahl auf iPhone und Android ansehen.
- [ ] iPhone: mit „Wechselndes Instrument“ auf einem älteren Gerät länger üben und auf Abstürze achten (N-07). Dazu Siri oder Wecker bei laufendem Metronom
- [ ] iPhone und Android: „Puls und Echo“ mit etwas zu frühem letztem Tipp lösen und anhören, ob der Groove auf dem Schlag einsetzt
- [ ] iPhone und Android: „Nur hören“ einige Minuten ohne Tippen laufen lassen (Bildschirm bleibt an) und anhören, ob Aufgabe und Lösung ohne Hinsehen klar zu trennen sind
- [ ] iPhone und Android: „Noch nachhören“ bis zum Ende laufen lassen (Ton startet beim Tipp, Bildschirm bleibt an), Fenster mit VoiceOver und TalkBack durchgehen
- [ ] iPhone und Android: Pille „Auswahl“ und „Nur diese beiden üben“ mit VoiceOver und TalkBack durchgehen, dazu „Gerade knifflig“ mit dem Wechsel nach vier Aufgaben (neuer Hinweis wird angesagt, Fokus bleibt auf der Kachel)
- [ ] iPhone und Android: melodische Intervalle mit frischem Profil anhören (Wechsel nach 5 und 15 Aufgaben, Ankündigung) und das Fenster „Noch knifflig?“ mit VoiceOver und TalkBack durchgehen
- [ ] iPhone und Android: „Tonleitern bilden“, die Chorstimme und „EQ im Band-Mix“ (Stufe 4) anhören. „Tonleitern bilden“ und „Welcher Akkord passt?“ mit VoiceOver und TalkBack durchgehen
- [ ] iPhone und Android: ersten Klang und „Hörst du den Unterschied?“ in der Einführung sowie die Karten „So geht’s“ der ersten Übungen frisch installiert anhören. Einführung, Begrüßung nach einer langen Pause und „Drei leichte Aufgaben“ mit VoiceOver und TalkBack durchgehen
- [ ] iPhone und Android: automatischen Vergleich nach einem Fehler in Intervallen, Kadenzen und Rhythmus anhören, auch mit VoiceOver und TalkBack
- [ ] iPhone und Android: Hausaufgabe mit Umfang und Hinweis teilen, QR-Code mit einer echten Kamera scannen, Karte, Teilen-Fenster und die gemerkte Karte „Für deine Stunde“ mit VoiceOver und TalkBack durchgehen, ebenso die Seite für Lehrkräfte mit ihren drei QR-Codes
- [ ] iPhone und Android: Kombi-Prüfung Leistungsfach mit „Wie in der echten Prüfung“: ein Diktat ganz anhören (Bildschirm bleibt an), einmal stoppen und weiterhören, mit VoiceOver und TalkBack durchgehen
- [ ] „Einstellungen teilen“: auf Android prüfen und den QR-Code mit einer echten Kamera scannen (Link auf dem iPhone ist geprüft)
- [ ] iPhone und Android: Konzertsaal und Analog-Studio hell und dunkel ansehen, auch wie flüssig Scrollen und die Freischalt-Fenster laufen. Beim Analog-Studio soll der Regler im Takt der drei Akkorde einrasten

## Offene Punkte

Die Kürzel stammen aus den internen Audit-Berichten. Erledigt sind A1 bis A11, A13 bis A19 und B1 bis B12.

**Größere Änderungen**

- [ ] N-07 · Nicht mehr gebrauchte Instrumentenklänge auf dem iPhone aus dem Speicher nehmen, falls der Gerätetest Abstürze zeigt

**Übersetzungen**

- [ ] Griechisch: Durchsicht durch jemanden mit Griechisch als Muttersprache, vor allem Merksprüche und Fachbegriffe wie διακρότημα, ισοκράτης und παρενθετική δεσπόζουσα
- [ ] Japanisch, Koreanisch und Ungarisch: Durchsicht durch jemanden mit der jeweiligen Muttersprache, vor allem Musikbegriffe, Zitate und Merksprüche

**Barrierefreiheit** (aus [ACCESSIBILITY.md](ACCESSIBILITY.md), dort nach dem Beheben streichen)

- [ ] Notenansagen und Wechsel zur nächsten Aufgabe mit VoiceOver und TalkBack am Gerät prüfen, vollständige Durchsicht aller Ansichten noch offen. Schriftgröße in den nativen Apps zurückgestellt.

**Bewusst nicht geändert:** A12, die Kürzel der Intervalle.

## Fahrplan und Ideen

- **Zeigen:** Roh-Screenshot-Bibliothek 3.2 (`scripts/capture-screenshots.py`, 40 Motive + Galerie). Offen sind kurze Showcase-Videos mit echtem App-Ton.
- **Zurückgestellt (Play Store, iOS-Release):** Store-Grafiken, MIDI per USB und Bluetooth in der iPhone- und iPad-App (dafür werden Tester mit Gerät gesucht).
- **Größere Ideen:** Studio-Mix-Lernpfad, eigenes Instrument per Mikrofon als Antwort.

## So bleibt die Datei aktuell

Die Grundregel steht in [AGENTS.md](AGENTS.md), die Claude und Gemini beide lesen. Dazu gehört:

- „Stand“ anpassen, neue Zeile unter „Zuletzt gemacht“, neue Punkte mit je einer Zeile eintragen.
- Erledigte Punkte löschen, nicht abhaken. Unter „Zuletzt gemacht“ höchstens fünf Zeilen behalten. Der Verlauf steht in Git und im CHANGELOG.
- „Gerade in Arbeit“ füllt sich nur auf dem Arbeitszweig. Wer übernimmt, liest dort weiter. Vor dem Merge wieder leeren.
- Höchstens 80 Zeilen, sonst zuerst Ideen und Kleinigkeiten kürzen. Bei einem Konflikt beide Einträge behalten.
