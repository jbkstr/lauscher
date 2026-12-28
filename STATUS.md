# Aktueller Stand

Übergabe zwischen allen, die an Lauscher arbeiten: Claude 1 und Claude 2 (zwei Accounts) sowie Gemini. Chats und Projektdateien der anderen sind nicht sichtbar, diese Datei schon.

**Dieses Repository ist öffentlich.** Nichts Privates, keine Zugangsdaten und keine internen Berichte eintragen.

**Stand:** 28.12.2026, Claude 2 · veröffentlicht ist `0.66.0-beta` (Build 85), alles danach steht im [CHANGELOG](CHANGELOG.md) unter „Unreleased“

## Zuletzt gemacht

| Wann | Wer | Was | PR |
|---|---|---|---|
| 28.12.2026 | Claude 2 | „Vergleich nach Fehlern abspielen“: neuer Schalter, anfangs aus. Nach einem Fehler klingt erst die eigene Wahl, dann der gesuchte Klang (`autoPlayWrongAnswerCompare` in `js/playback.js`). In allen 21 Sprachen. | [171](https://github.com/jbkstr/lauscher/pull/171) |
| 28.12.2026 | Claude 2 | Erklärung zur Barrierefreiheit (`ACCESSIBILITY.md`, EN + DE): Ziel, Prüfstand, bekannte Einschränkungen, Meldewege. Bei neuen oder behobenen Barrieren mitpflegen. | [170](https://github.com/jbkstr/lauscher/pull/170) |
| 28.12.2026 | Gemini | Wissensartikel „Die Kodály-Methode“ (`34-kodaly-method.js`) mit Hörbeispielen (So–Mi, Pentatonik, Transposition, Rhythmussilben), Einbindung in Wissens-Hub und Solfège-CTA. In allen 21 Sprachen übersetzt und im Browser gemessen. | [169](https://github.com/jbkstr/lauscher/pull/169) |
| 28.12.2026 | Claude 2 | „Heute nur hören“ und Hörpausen: Name des Klangs fast doppelt so groß, Lauschebär kleiner. In 21 Sprachen gemessen. | [168](https://github.com/jbkstr/lauscher/pull/168) |
| 28.12.2026 | Claude 2 | Kurztest „Kannst du das schon?“ je Lernpfad-Etappe: prüft offene Übungen mit wenigen Aufgaben und hakt ab, was sitzt (`js/path-check.js`, Profilfeld `pathChecks`, Schema 28). Der Linktext wechselt je Etappe. In allen 21 Sprachen. | [166](https://github.com/jbkstr/lauscher/pull/166), [167](https://github.com/jbkstr/lauscher/pull/167) |

## Gerade in Arbeit

- **Übe-Überblick prüfen** (Claude 2, Zweig `claude/project-thread-376jq1`): Namen und Bereiche im Tages-Überblick berichtigt (vorher teils interne Schlüssel wie „aural-features“, Schlussarten unter Intervallen), Test für alle Übungen ergänzt. Fertig, es fehlt nur der Pull Request.

Ob inzwischen etwas dazugekommen ist, zeigen die [offenen Pull Requests](https://github.com/jbkstr/lauscher/pulls) und neue Zweige.

## Offen am Mac

- [ ] Dänisch, Finnisch, Portugiesisch, Japanisch, Tschechisch, Koreanisch und Ungarisch: Sprachwahl und Widgets auf iPhone und Android ansehen.
- [ ] Kurztest unter einer Lernpfad-Etappe mit VoiceOver und TalkBack durchgehen, vom Textlink bis zur Ergebnisseite.
- [ ] Startseite mit VoiceOver und TalkBack auf echten Geräten prüfen, besonders die Beschreibung nach 1, 5 und 15 Übeminuten.
- [ ] iPhone und Android: Shepard-Tonleiter aufwärts und abwärts über Kopfhörer und Lautsprecher anhören, besonders die Übergänge zwischen den Runden.
- [ ] iPhone und Android: In „Warum höre ich immer nur die Melodie?“ die Übergänge vom Solo zur Band mit Kopfhörern und Lautsprecher anhören.
- [ ] Android: alle 5 Homescreen-Widgets testen, davor Sync (Kalt-/Warmstart, Größe ändern 2×2/4×1/4×2/4×3, Gerät hell/dunkel bei geschlossener App, Ecken, Theme-Wechsel, Statistik aus/ein, Datumswechsel, Widget-Auswahl, Einstellungen je Widget, TalkBack, RTL)
- [ ] iPhone und Android: Hörbeispiele hinter „Warum? (mit Lösung)“ in Rhythmus, Produktion und Solfège anhören, davor Sync
- [ ] iPhone und Android: Intervalle und kurze Phrasen anhören, besonders die Lautstärke beider Töne bei Streichern und Chor
- [ ] iPhone und iPad: MIDI per USB und Bluetooth, dafür werden Tester mit Gerät gesucht. In Chrome auf dem Mac ist beides geprüft
- [ ] iPhone und Android: „Vergleich nach Fehlern abspielen“ einschalten und in Intervallen, Kadenzen und Rhythmus anhören, auch mit VoiceOver und TalkBack
- [ ] iPhone: Siri oder Wecker bei laufendem Metronom
- [ ] iPhone und Android: klingende Antwort in den neun Melodie- und Rhythmusübungen anhören, besonders den Übergang in „Puls und Echo“ und beim Nachklopfen, auch mit Bluetooth-Kopfhörern
- [ ] „Einstellungen teilen“ auf iPhone und Android: QR-Code scannen, Link in der installierten App einfügen, davor Sync
- [ ] VoiceOver auf einem echten iPhone, besonders im Willkommens-Assistenten, auf der Melodien-Seite und in den geänderten Übungen und Einführungen
- [ ] iPhone und Android: Melodiediktat Stufe 5 mit Haltebogen über den Taktstrich anhören, ganz und mit „Takt nochmal“. Dabei Größe des Notenbilds und Tippen in der zweiten Zeile ansehen.

## Offene Punkte

Die Kürzel stammen aus den internen Audit-Berichten. Erledigt sind A1 bis A11, A13 bis A19 und B1 bis B12.

**Größere Änderungen**

- [ ] N-07 · Nicht mehr gebrauchte Instrumentenklänge auf dem iPhone aus dem Speicher nehmen, falls der Gerätetest Abstürze zeigt

**Übersetzungen**

- [ ] Griechisch: Durchsicht durch jemanden mit Griechisch als Muttersprache, vor allem Merksprüche und Fachbegriffe wie διακρότημα, ισοκράτης und παρενθετική δεσπόζουσα
- [ ] Japanisch: Durchsicht durch jemanden mit Japanisch als Muttersprache, vor allem Musikbegriffe, Zitate und Merksprüche
- [ ] Koreanisch: Durchsicht durch jemanden mit Koreanisch als Muttersprache, vor allem Musikbegriffe, Zitate und Merksprüche
- [ ] Ungarisch: Durchsicht durch jemanden mit Ungarisch als Muttersprache, vor allem Musikbegriffe, Zitate und Merksprüche

**Barrierefreiheit** (aus [ACCESSIBILITY.md](ACCESSIBILITY.md), dort nach dem Beheben streichen)

- [ ] Notenlesen mit Bildschirmleser, Übungen bei 400 % Zoom, Schriftgröße in den Apps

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
