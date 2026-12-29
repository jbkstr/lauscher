# Aktueller Stand

Übergabe zwischen allen, die an Lauscher arbeiten: Claude 1 und Claude 2 (zwei Accounts) sowie Gemini. Chats und Projektdateien der anderen sind nicht sichtbar, diese Datei schon.

**Dieses Repository ist öffentlich.** Nichts Privates, keine Zugangsdaten und keine internen Berichte eintragen.

**Stand:** 29.12.2026, Gemini · veröffentlicht ist `0.67.0-beta` (Build 86), alles danach steht im [CHANGELOG](CHANGELOG.md) unter „Unreleased“

## Zuletzt gemacht

| Wann | Wer | Was | PR |
|---|---|---|---|
| 29.12.2026 | Gemini | CSS-Schichten in 5 Paketen verhaltenskompatibel konsolidiert (Mixer & Prüfungen, Konto & Einstellungen, Kategorien/Wissen/Werkzeuge, Übungsbühne & Einsingen, Abschluss-Aufräumen; 47.646 → 45.301 Zeilen, −2.345 Zeilen, Kontrast- & A11y-Prüfungen grün, Native-Sync). | — |
| 29.12.2026 | Gemini | `registerExerciseMode()`-Muster vollendet (`refreshLabels` + `resolveKey`, `syncHeader`, `tutorialMeta`, `handleDefaultAnswer`-Strategie-Helfer, `EXERCISE_TYPE_MODE_ALIASES`, Architektur-Wächter, Regeln & Native-Sync). | [182](https://github.com/jbkstr/lauscher/pull/182) |
| 29.12.2026 | Gemini | Modulare Logik- und DSP-Tests ergänzt (`tuner.test.js`, `sing-match.test.js`, `exercises.test.js`, `audio-voices.test.js`, Ausbau `midi`/`profile`/`themes`) inkl. zweier Bugfixes in MIDI-Auswertung und Entdecker-Modus-Import; Voll- und Deep-Check grün. | [181](https://github.com/jbkstr/lauscher/pull/181) |
| 28.12.2026 | Gemini | Generisches Lazy-Loading (`ensureLazyModuleLoaded` in `js/navigation.js`) für 14 große Module (~939 KB JS: `tutorial-recipes`, 10 Werkzeuge/Warmup, `knowledge-ui`, `custom-theme-editor`, `exam-review`), SW-Runtime-Vorwärmung, Mobile-Bundle & Native-Sync. | [180](https://github.com/jbkstr/lauscher/pull/180) |
| 28.12.2026 | Gemini | Zentrale Audio-Session-Registry (`js/session-registry.js`, 23 Sitzungen) für Hintergrund-/Unterbrechungs-Stopp und PWA-Update-Sperre sowie gemeinsamer Outside-Dismiss-Helfer (`bindOutsideDismiss`) für Popovers und Menüs (inkl. Wächter, Tests & Native-Sync). | [179](https://github.com/jbkstr/lauscher/pull/179) |

## Gerade in Arbeit

- `codex/lernbegleitung-p1` · „Songs nach Gehör“ zeigt im Dur/Moll-Einstieg, wann noch ein zweiter Übungstag fehlt. DE+EN, Tests, Browserprüfung und Native-Sync fertig. Offen sind 19 Zielsprachen sowie VoiceOver, TalkBack und ein Verständnistest.

Ob inzwischen etwas dazugekommen ist, zeigen die [offenen Pull Requests](https://github.com/jbkstr/lauscher/pulls) und neue Zweige.

## Offen am Mac

- [ ] iPhone und Android: Tages-Überblick im Übe-Kalender mit VoiceOver und TalkBack durchgehen
- [ ] Dänisch, Finnisch, Portugiesisch, Japanisch, Tschechisch, Koreanisch und Ungarisch: Sprachwahl und Widgets auf iPhone und Android ansehen.
- [ ] Kurztest unter einer Lernpfad-Etappe mit VoiceOver und TalkBack durchgehen, vom Textlink bis zur Ergebnisseite.
- [ ] Startseite mit VoiceOver und TalkBack auf echten Geräten prüfen, besonders die Beschreibung nach 1, 5 und 15 Übeminuten.
- [ ] iPhone und Android: Shepard-Tonleiter aufwärts und abwärts über Kopfhörer und Lautsprecher anhören, besonders die Übergänge zwischen den Runden.
- [ ] iPhone und Android: In „Warum höre ich immer nur die Melodie?“ die Übergänge vom Solo zur Band mit Kopfhörern und Lautsprecher anhören.
- [ ] Android: alle 5 Homescreen-Widgets testen (Kalt-/Warmstart, Größe ändern 2×2/4×1/4×2/4×3, Gerät hell/dunkel bei geschlossener App, Ecken, Theme-Wechsel, Statistik aus/ein, Datumswechsel, Widget-Auswahl, Einstellungen je Widget, TalkBack, RTL)
- [ ] iPhone und Android: Hörbeispiele hinter „Warum? (mit Lösung)“ in Rhythmus, Produktion und Solfège anhören
- [ ] iPhone und Android: Intervalle und kurze Phrasen anhören, besonders die Lautstärke beider Töne bei Streichern und Chor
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
