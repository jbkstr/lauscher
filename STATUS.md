# Aktueller Stand

Übergabe zwischen allen, die an Lauscher arbeiten: Claude 1 und Claude 2 (zwei Accounts) sowie Gemini. Chats und Projektdateien der anderen sind nicht sichtbar, diese Datei schon.

**Dieses Repository ist öffentlich.** Nichts Privates, keine Zugangsdaten und keine internen Berichte eintragen.

**Stand:** 29.12.2026, Claude 2 · veröffentlicht ist `0.67.0-beta` (Build 86), alles danach steht im [CHANGELOG](CHANGELOG.md) unter „Unreleased“

## Zuletzt gemacht

| Wann | Wer | Was | PR |
|---|---|---|---|
| 29.12.2026 | Claude 2 | Akkorde aufwärts, abwärts und gleichzeitig: Der Grundton bleibt auf jeder Stufe zuerst fünf Aufgaben lang C, wechselt dann zehn Aufgaben zwischen C, F und G und danach frei. Einmalige Ankündigung, „Automatisch“ in der Grundton-Auswahl (21 Sprachen). | [189](https://github.com/jbkstr/lauscher/pull/189), [190](https://github.com/jbkstr/lauscher/pull/190) |
| 29.12.2026 | Claude 2 | „Musiklehre & Gehör · Grundstufe“: Hörhilfe für Quarte und Quinte, in der Zugabe kleine oder große Terz am Anfang acht neuer Melodien selbst heraushören, Hinweis auf den zweiten Übungstag bei den Hörschritten (21 Sprachen). Musik angehört und für gut befunden. | [188](https://github.com/jbkstr/lauscher/pull/188) |
| 29.12.2026 | Claude 2 | „Songs nach Gehör“: Nach den gleichzeitigen Dreiklängen bietet die Zugabe an, den letzten Akkord von acht neuen Phrasen selbst herauszuhören. Ohne Wertung, 21 Sprachen. Musik angehört und für gut befunden. | [187](https://github.com/jbkstr/lauscher/pull/187) |
| 29.12.2026 | Claude 2 | Hörhilfe für Dur und Moll: Nach wiederholten Verwechslungen im Einstieg von „Songs nach Gehör“ und bei „Gerade knifflig“ gibt es einen freiwilligen Hörvergleich mit drei Aufgaben, die nicht mitzählen (21 Sprachen). Neue Prüfungen für Dreiklänge. | [186](https://github.com/jbkstr/lauscher/pull/186) |
| 29.12.2026 | Claude 2 | Lernpfade verlieren den Faden nicht mehr: „Weiterüben“ läuft im Pfad weiter, der nächste Schritt steht mit Stufe da und kommt nach einem Theme-Fenster wieder, Artikel aus dem Pfad enden mit dem nächsten Pflichtschritt. | [185](https://github.com/jbkstr/lauscher/pull/185) |

## Gerade in Arbeit

**Hörlektion für „Melodisch (Aufwärts)“, Stufe 1** (Claude 2, Zweig `claude/project-thread-unl5si`, noch kein Pull Request)

- Fertig (DE+EN): `js/interval-lesson.js` ersetzt dort die Einführung. Erst Prime und Oktave, dann große Terz und Quinte, dann alle vier vergleichen und sechsmal verdeckt heraushören. Zählt nirgends mit. Logiktests, Layout, Tastatur und Kontrast geprüft.
- Fehlt: selbst anhören, Vergleich mit der alten Einführung im Anfängertest, danach 19 Sprachen. Vorher schlägt der Projekt-Check auf GitHub fehl. VoiceOver und TalkBack am Gerät.

Ob inzwischen etwas dazugekommen ist, zeigen die [offenen Pull Requests](https://github.com/jbkstr/lauscher/pulls) und neue Zweige.

## Offen am Mac

- [ ] Lernbegleitung: Anfängertest in zwei Runden durchführen (zuerst zwei bis drei Personen, insgesamt etwa fünf), Teststände und Bögen für beide liegen lokal bereit
- [ ] iPhone und Android: Tages-Überblick im Übe-Kalender mit VoiceOver und TalkBack durchgehen
- [ ] Dänisch, Finnisch, Portugiesisch, Japanisch, Tschechisch, Koreanisch und Ungarisch: Sprachwahl und Widgets auf iPhone und Android ansehen.
- [ ] iPhone und Android: Kurztest unter einer Lernpfad-Etappe (vom Textlink bis zur Ergebnisseite) sowie in „Songs nach Gehör“ und „Musiklehre & Gehör · Grundstufe“ die Hörhilfe, die je acht neuen Phrasen in der Zugabe (beides auch anhören) und den Hinweis auf den zweiten Übungstag mit VoiceOver und TalkBack durchgehen.
- [ ] Startseite mit VoiceOver und TalkBack auf echten Geräten prüfen, besonders die Beschreibung nach 1, 5 und 15 Übeminuten.
- [ ] iPhone und Android, mit Kopfhörern und Lautsprecher: Shepard-Tonleiter aufwärts und abwärts anhören, besonders die Übergänge zwischen den Runden, und in „Warum höre ich immer nur die Melodie?“ die Übergänge vom Solo zur Band.
- [ ] Android: alle 5 Homescreen-Widgets testen (Kalt-/Warmstart, Größe ändern 2×2/4×1/4×2/4×3, Gerät hell/dunkel bei geschlossener App, Ecken, Theme-Wechsel, Statistik aus/ein, Datumswechsel, Widget-Auswahl, Einstellungen je Widget, TalkBack, RTL)
- [ ] iPhone und Android: Hörbeispiele hinter „Warum? (mit Lösung)“ in Rhythmus, Produktion und Solfège anhören, dazu Intervalle und kurze Phrasen, besonders die Lautstärke beider Töne bei Streichern und Chor
- [ ] iPhone und iPad: MIDI per USB und Bluetooth, dafür werden Tester mit Gerät gesucht. In Chrome auf dem Mac ist beides geprüft
- [ ] iPhone und Android: „Vergleich nach Fehlern abspielen“ einschalten und in Intervallen, Kadenzen und Rhythmus anhören, auch mit VoiceOver und TalkBack
- [ ] iPhone und Android: „Wechselndes Instrument“ in Intervallen, Akkorden, Kadenzen und Melodien anhören (gleich laut, in jeder Lage erkennbar), auf einem älteren iPhone länger üben und auf Abstürze achten (N-07), dazu die Auswahl mit VoiceOver und TalkBack
- [ ] iPhone: Siri oder Wecker bei laufendem Metronom
- [ ] iPhone und Android: klingende Antwort in den neun Melodie- und Rhythmusübungen anhören, besonders den Übergang in „Puls und Echo“ und beim Nachklopfen, auch mit Bluetooth-Kopfhörern
- [ ] „Einstellungen teilen“ auf iPhone und Android: QR-Code scannen, Link in der installierten App einfügen
- [ ] VoiceOver auf einem echten iPhone, besonders im Willkommens-Assistenten, auf der Melodien-Seite und in den geänderten Übungen und Einführungen
- [ ] iPhone und Android: Melodiediktat Stufe 5 mit Haltebogen über den Taktstrich anhören, ganz und mit „Takt nochmal“. Dabei Größe des Notenbilds und Tippen in der zweiten Zeile ansehen.

## Offene Punkte

Die Kürzel stammen aus den internen Audit-Berichten. Erledigt sind A1 bis A11, A13 bis A19 und B1 bis B12.

**Größere Änderungen**

- [ ] N-07 · Nicht mehr gebrauchte Instrumentenklänge auf dem iPhone aus dem Speicher nehmen, falls der Gerätetest Abstürze zeigt

**Übersetzungen**

- [ ] Griechisch: Durchsicht durch jemanden mit Griechisch als Muttersprache, vor allem Merksprüche und Fachbegriffe wie διακρότημα, ισοκράτης und παρενθετική δεσπόζουσα
- [ ] Japanisch, Koreanisch und Ungarisch: Durchsicht durch jemanden mit der jeweiligen Muttersprache, vor allem Musikbegriffe, Zitate und Merksprüche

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
