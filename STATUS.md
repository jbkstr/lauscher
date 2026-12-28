# Aktueller Stand

Übergabe zwischen allen, die an Lauscher arbeiten: Claude 1 und Claude 2 (zwei Accounts) sowie Gemini. Chats und Projektdateien der anderen sind nicht sichtbar, diese Datei schon.

**Dieses Repository ist öffentlich.** Nichts Privates, keine Zugangsdaten und keine internen Berichte eintragen.

**Stand:** 28.12.2026, Claude 2 · veröffentlicht ist `0.66.0-beta` (Build 85), alles danach steht im [CHANGELOG](CHANGELOG.md) unter „Unreleased“

## Zuletzt gemacht

| Wann | Wer | Was | PR |
|---|---|---|---|
| 28.12.2026 | Claude 2 | Release 0.66.0-beta (Build 85) mit sieben neuen Sprachen. Vor dem Release überlaufende Beschriftungen auf Niederländisch, Arabisch und Japanisch behoben. 990 Logiktests, Audio-Audit, alle Übungen und das Textlayout in 21 Sprachen geprüft. | [163](https://github.com/jbkstr/lauscher/pull/163) |
| 28.12.2026 | Claude 2 | Ungarisch für App, Wissen und Android-Widgets nach der Kodály-Didaktik: Silben mit lá als Moll-Grundton, Rhythmussilben tá und ti-ti, Tonnamen Cisz/Esz/H, Kürzel T5/N3/k3, eigene Merksprüche und Artikel a/az nach dem eingesetzten Wort. Alle Ansichten und Übungen auf Ungarisch im Browser gemessen. Keine Durchsicht durch Muttersprachler. | [162](https://github.com/jbkstr/lauscher/pull/162) |
| 28.12.2026 | Claude 2 | Koreanisch für App, Wissen und Android-Widgets mit eigener Schrift (Lauscher Sans KR), Silben mit 라 als Moll-Grundton, 다장조 statt Buchstaben bei Tonarten und Partikeln (은/는, 이/가), die sich nach dem eingesetzten Wort richten. Alle Ansichten und Übungen auf Koreanisch im Browser gemessen. Keine Durchsicht durch Muttersprachler. | [161](https://github.com/jbkstr/lauscher/pull/161) |
| 28.12.2026 | Codex | Umbruch- und Tippflächenwarnungen aus PR 155 behoben, weitere Tippflächen beim Transponieren vergrößert. Kompakte Übungen und Texte mit 19 Sprachen geprüft, 980 Logiktests bestanden. | [160](https://github.com/jbkstr/lauscher/pull/160) |
| 28.12.2026 | Claude 2 | Tschechisch für App, Wissen und Android-Widgets mit H/B, „C dur/a moll“, Kürzeln v3/m3/č5, tschechischen Liedbeispielen und eigenen Merksprüchen. Wissenstexte und längere App-Texte ein zweites Mal gelesen, alle Ansichten und Übungen auf Tschechisch im Browser gemessen. Keine Durchsicht durch Muttersprachler. | [158](https://github.com/jbkstr/lauscher/pull/158) |

## Gerade in Arbeit

**Vorkenntnisse in Lernpfaden** · Claude 2 · Zweig `claude/project-thread-0rcdl5`

- Fertig: Eine sichere höhere Stufe erledigt niedrigere Stufen derselben Übung im Pfad, wenn sie deren Stoff vollständig enthält (`LEARNING_PATH_INCLUDED_LEVELS` in js/learning-paths.js, mit Tests).
- Fehlt: ein neuer Satz unter „So zählt der Fortschritt“ in 19 Sprachen (DE und EN stehen), Pull Request nach Ja des Nutzers. Danach Entwurf für einen kurzen Hörtest „Kann ich schon“ je Etappe.

Ob inzwischen etwas dazugekommen ist, zeigen die [offenen Pull Requests](https://github.com/jbkstr/lauscher/pulls) und neue Zweige.

## Offen am Mac

- [ ] Dänisch, Finnisch, Portugiesisch, Japanisch, Tschechisch, Koreanisch und Ungarisch: Sprachwahl und Widgets auf iPhone und Android ansehen.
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

- **Zeigen:** Roh-Screenshot-Bibliothek 3.0 ist da (`scripts/capture-screenshots.py`, 34 kuratierte Shots + Galerie). Offen sind neue Store-Grafiken (altes `build-store-graphics.py` entfernt) sowie kurze Showcase-Videos mit echtem App-Ton.
- **Größere Ideen:** Studio-Mix-Lernpfad, eigenes Instrument per Mikrofon als Antwort.

## So bleibt die Datei aktuell

Die Grundregel steht in [AGENTS.md](AGENTS.md), die Claude und Gemini beide lesen. Dazu gehört:

- „Stand“ anpassen, neue Zeile unter „Zuletzt gemacht“, neue Punkte mit je einer Zeile eintragen.
- Erledigte Punkte löschen, nicht abhaken. Unter „Zuletzt gemacht“ höchstens fünf Zeilen behalten. Der Verlauf steht in Git und im CHANGELOG.
- „Gerade in Arbeit“ füllt sich nur auf dem Arbeitszweig. Wer übernimmt, liest dort weiter. Vor dem Merge wieder leeren.
- Höchstens 80 Zeilen. Wird es mehr, zuerst Ideen und Kleinigkeiten kürzen oder zusammenfassen.
- Bei einem Konflikt beide Einträge behalten.
