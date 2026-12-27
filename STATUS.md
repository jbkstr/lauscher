# Aktueller Stand

Übergabe zwischen allen, die an Lauscher arbeiten: Claude in Account 1 und Account 2 sowie Gemini. Chats und Projektdateien der anderen sind nicht sichtbar, diese Datei schon.

**Dieses Repository ist öffentlich.** Nichts Privates, keine Zugangsdaten und keine internen Berichte eintragen.

**Stand:** 27.12.2026, Account 1 · veröffentlicht ist `0.64.0-beta` (Build 83), alles danach steht im [CHANGELOG](CHANGELOG.md) unter „Unreleased“

## Zuletzt gemacht

| Wann | Wer | Was | PR |
|---|---|---|---|
| 27.12.2026 | Account 1 | Test zur Shepard-Tonleiter verträgt winzige Rundungsunterschiede zwischen Node-Versionen, App unverändert | [143](https://github.com/jbkstr/lauscher/pull/143) |
| 27.12.2026 | Account 1 | `Start-Lauscher.command` und `Start-Android-Studio.command` gibt es nur noch lokal am Haupt-Mac, Sicherung in `docs/lokale-starter/` | [142](https://github.com/jbkstr/lauscher/pull/142) |
| 27.12.2026 | Codex | „Die Tonleiter, die niemals endet“ mit Shepard-Tonleiter in beiden Richtungen, drei einzeln hörbaren Oktavlagen und Pegelbalken in allen 14 Sprachen | [141](https://github.com/jbkstr/lauscher/pull/141) |
| 27.12.2026 | Gemini | Master-Lautstärke bei Frischinstallation auf 85 % gesetzt und lokal (inkl. nativem Speicher-Spiegel) gespeichert; Bestands-Updates ohne gespeicherten Wert behalten 67 % | [140](https://github.com/jbkstr/lauscher/pull/140) |
| 27.12.2026 | Codex | „Warum höre ich immer nur die Melodie?“ mit Bass, Schlagzeug und Klavier erst solo, dann in der Band und Einstieg ins Panoramatraining in allen 14 Sprachen | [139](https://github.com/jbkstr/lauscher/pull/139) |

## Gerade in Arbeit

- **Studio-Übungen auf Band-Loops** (Zweig `studio_exercises_soundstage`, Gemini): 5-Etappen-Plan (`prod-eq-mix`, `prod-balance` inkl. 2-Spur-Fader, `prod-reverb`, `prod-comp`, eigene Prüfungen; Lernpfad später).
  - Fertig: Etappe 1 (Studio-Mix-DSP-Engine in `audio.js`, `js/studio-shared.js`, Basis-CSS), Etappe 2 (`prod-eq-mix` EQ im Band-Mix mit 4 Stufen, EQ-SVG, Live-A/B, Boost/Cut-Teilfeedback, Warum?, Tutorial, Schema v27, A11y).
  - Fehlt: Etappe 3 (`prod-balance`), Etappe 4 (`prod-reverb`), Etappe 5 (`prod-comp`, Prüfungen, Wissen, Abschluss-A11y).

Ob inzwischen etwas dazugekommen ist, zeigen die [offenen Pull Requests](https://github.com/jbkstr/lauscher/pulls) und neue Zweige.

## Offen am Mac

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
- **Größere Ideen:** Studio-Übungen auf den Band-Loops, Haltebögen über den Taktstrich als Aufgaben im Melodiediktat, eigenes Instrument per Mikrofon als Antwort.

## So bleibt die Datei aktuell

Die Grundregel steht in [AGENTS.md](AGENTS.md), die Claude und Gemini beide lesen. Dazu gehört:

- „Stand“ anpassen, neue Zeile unter „Zuletzt gemacht“, neue Punkte mit je einer Zeile eintragen.
- Erledigte Punkte löschen, nicht abhaken. Unter „Zuletzt gemacht“ höchstens fünf Zeilen behalten. Der Verlauf steht in Git und im CHANGELOG.
- „Gerade in Arbeit“ füllt sich nur auf dem Arbeitszweig. Wer übernimmt, liest dort weiter. Vor dem Merge wieder leeren.
- Höchstens 80 Zeilen. Wird es mehr, zuerst Ideen und Kleinigkeiten kürzen oder zusammenfassen.
- Bei einem Konflikt beide Einträge behalten.
