# Aktueller Stand

Übergabe zwischen allen, die an Lauscher arbeiten: Claude 1 und Claude 2 (zwei Accounts) sowie Gemini. Chats und Projektdateien der anderen sind nicht sichtbar, diese Datei schon.

**Dieses Repository ist öffentlich.** Nichts Privates, keine Zugangsdaten und keine internen Berichte eintragen.

**Stand:** 28.12.2026, Codex · veröffentlicht ist `0.65.0-beta` (Build 84), alles danach steht im [CHANGELOG](CHANGELOG.md) unter „Unreleased“

## Zuletzt gemacht

| Wann | Wer | Was | PR |
|---|---|---|---|
| 28.12.2026 | Codex | Dänisches Lektorat für 1.044 Einträge in Übungen und Wissen. Glossar erweitert, Browser und Native-Sync geprüft. Drei Umbruchwarnungen und 18 Warnungen zu Tippflächen bleiben. | [155](https://github.com/jbkstr/lauscher/pull/155) |
| 27.12.2026 | Claude 2 | Android: Die App zeichnet sich nach der Rückkehr selbst neu statt grau zu bleiben, Fensterhintergrund in App-Farbe. Gerätetest steht aus. | [154](https://github.com/jbkstr/lauscher/pull/154) |
| 27.12.2026 | Claude 1 | Finnisch für App, Wissen und Android-Widgets mit H/B, relativer Solmisation, Kürzeln p3/s3 und eigenen Merksprüchen. Alle Ansichten und Übungen auf Finnisch im Browser gemessen. Keine Durchsicht durch Muttersprachler. | [153](https://github.com/jbkstr/lauscher/pull/153) |
| 27.12.2026 | Codex | Dänisch für App, Wissen und Android-Widgets mit H/B, relativer Solmisation, Hörbeispielen und Merksprüchen. Muttersprachliche Durchsicht und Gerätetests stehen aus. | [152](https://github.com/jbkstr/lauscher/pull/152) |
| 27.12.2026 | Claude 1 | Datenschutzerklärung ohne den Hinweis zur alten APK 0.59.0-beta (Build 78), DE und EN | [151](https://github.com/jbkstr/lauscher/pull/151) |
| 27.12.2026 | Gemini | Vier Studio-Übungen auf Band-Loops (EQ im Band-Mix, Lautstärke-Balance inkl. 2-Spur-Fader, Halltiefe & Raum, Kompression & Dynamik mit 0-dB-LUFS-Abgleich), Produktions-Prüfungen Stufe 5–6, Meilenstein „Mischpult-Gehör“ und Ratgeber in allen 14 Sprachen | [148](https://github.com/jbkstr/lauscher/pull/148) |

## Gerade in Arbeit

Ob inzwischen etwas dazugekommen ist, zeigen die [offenen Pull Requests](https://github.com/jbkstr/lauscher/pulls) und neue Zweige.

- Codex · `codex/touch-layout-fixes` · Umbruch in Transposition und Rhythmuseingabe, Tippflächen und Bordun-Lautstärkefeld überarbeitet. Lokale Schnellprüfung und erste Browserprüfungen bestanden. Offen sind abschließende sprachübergreifende Layout- und A11y-Prüfung, Build und Sync.

## Offen am Mac

- [ ] Android, davor Sync: App 30 Minuten oder länger im Hintergrund lassen und über Symbol, letzte Apps und Widget zurückkehren, auch nach Bildschirm aus. Die App muss ohne Berührung erscheinen, hell und dunkel.
- [ ] Dänisch und Finnisch: Sprachwahl und Widgets auf iPhone und Android ansehen.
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
- [ ] Japanisch: Sprachprofil und Begriffe als Entwurf im Glossar anlegen und abstimmen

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
