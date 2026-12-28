# Aktueller Stand

Übergabe zwischen allen, die an Lauscher arbeiten: Claude 1 und Claude 2 (zwei Accounts) sowie Gemini. Chats und Projektdateien der anderen sind nicht sichtbar, diese Datei schon.

**Dieses Repository ist öffentlich.** Nichts Privates, keine Zugangsdaten und keine internen Berichte eintragen.

**Stand:** 28.12.2026, Gemini · veröffentlicht ist `0.66.0-beta` (Build 85), alles danach steht im [CHANGELOG](CHANGELOG.md) unter „Unreleased“

## Zuletzt gemacht

| Wann | Wer | Was | PR |
|---|---|---|---|
| 28.12.2026 | Claude 2 | Kurztest „Kannst du das schon?“ je Lernpfad-Etappe: prüft offene Übungen mit wenigen Aufgaben und hakt ab, was sitzt (`js/path-check.js`, Profilfeld `pathChecks`, Schema 28). Der Linktext wechselt je Etappe. In allen 21 Sprachen. | [166](https://github.com/jbkstr/lauscher/pull/166), [167](https://github.com/jbkstr/lauscher/pull/167) |
| 28.12.2026 | Codex | Übungsköpfe in allen 16 Studio-Stufen korrigiert, Hinweise in allen 21 Sprachen. Screenshot-Bibliothek 3.2 mit 40 Motiven und 320 Aufnahmen (DE/EN). Die Store-Gestaltung folgt separat. | [165](https://github.com/jbkstr/lauscher/pull/165) |
| 28.12.2026 | Claude 2 | Lernpfade erkennen Vorkenntnisse an: Eine sichere höhere Stufe erledigt niedrigere Stufen derselben Übung, wenn sie deren Stoff vollständig enthält (`LEARNING_PATH_INCLUDED_LEVELS`). In allen 21 Sprachen. | [164](https://github.com/jbkstr/lauscher/pull/164) |
| 28.12.2026 | Claude 2 | Release 0.66.0-beta (Build 85) mit sieben neuen Sprachen. Vor dem Release überlaufende Beschriftungen auf Niederländisch, Arabisch und Japanisch behoben. 990 Logiktests, Audio-Audit, alle Übungen und das Textlayout in 21 Sprachen geprüft. | [163](https://github.com/jbkstr/lauscher/pull/163) |
| 28.12.2026 | Claude 2 | Ungarisch für App, Wissen und Android-Widgets nach der Kodály-Didaktik: Silben mit lá als Moll-Grundton, Rhythmussilben tá und ti-ti, Tonnamen Cisz/Esz/H, Kürzel T5/N3/k3, eigene Merksprüche und Artikel a/az nach dem eingesetzten Wort. Alle Ansichten und Übungen auf Ungarisch im Browser gemessen. Keine Durchsicht durch Muttersprachler. | [162](https://github.com/jbkstr/lauscher/pull/162) |

## Gerade in Arbeit

- **Artikel zur Kodály-Methode** (`kodaly_method_article`): Artikel `34-kodaly-method.js` (DE+EN) mit Hörbeispielen (So–Mi, Pentatonik, Transposition, Rhythmussilben), Einbindung in Wissens-Hub und Solfège-CTA sowie Pakete, Tests und Browser-/A11y-Check sind fertig. Offen: Batch-Übersetzung der 19 weiteren Sprachen (nach Rückfrage), ggf. Native Sync und PR.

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
