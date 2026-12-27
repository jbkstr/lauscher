# Aktueller Stand

Übergabe zwischen allen, die an Lauscher arbeiten: Claude in Account 1 und Account 2 sowie Gemini. Chats und Projektdateien der anderen sind nicht sichtbar, diese Datei schon.

**Dieses Repository ist öffentlich.** Nichts Privates, keine Zugangsdaten und keine internen Berichte eintragen.

**Stand:** 27.12.2026, Account 1 · veröffentlicht ist `0.64.0-beta` (Build 83), alles danach steht im [CHANGELOG](CHANGELOG.md) unter „Unreleased“

## Zuletzt gemacht

| Wann | Wer | Was | PR |
|---|---|---|---|
| 27.12.2026 | Account 1 | Android-Widgets im App-Design neu gezeichnet: App-Schrift und Theme-Farben, Übe-Überblick mit echtem Monatskalender, Hell/Dunkel nach Gerät, randlos mit sauberen Ecken, Tageswechsel per Wecker | [134](https://github.com/jbkstr/lauscher/pull/134) |
| 27.12.2026 | Codex | „Warum erkenne ich Intervalle in Songs nicht wieder?“ mit Flöte und Klavier, Melodiegrafik, Mitsingen und Hörtest in allen 14 Sprachen | [133](https://github.com/jbkstr/lauscher/pull/133) |
| 27.12.2026 | Gemini | Fünf Android-Homescreen-Widgets im Lauscher-Design (*Startseite-Kombi*, *Übe-Übersicht*, *Weiterüben*, *Tagesrunde*, *Weiter im Lernpfad*) mit Theme- & 14-Sprachen-Anbindung, Datumswechsel ohne App-Start, Sitzungsschutz und `sync-android.sh`-Integration | [132](https://github.com/jbkstr/lauscher/pull/132) |
| 26.12.2026 | Codex | „Der Ton, der gar nicht da ist“ zum fehlenden Grundton mit zwei Hörvergleichen, Frequenzanzeigen und Einstieg ins Frequenztraining in allen 14 Sprachen | [131](https://github.com/jbkstr/lauscher/pull/131) |
| 26.12.2026 | Codex | „Warum klingt Dur manchmal traurig?“ mit drei Hörbeispielen zum Einfluss von Tempo und Oberstimme sowie Einstieg ins Kadenztraining in allen 14 Sprachen | [130](https://github.com/jbkstr/lauscher/pull/130) |

## Gerade in Arbeit

- **Android-Widgets: Fläche und Einstellungen** (Account 1, Zweig `claude/project-thread-smpvwn`): Flache Widgets nutzen ihre Höhe besser, dazu Einstellungen je Widget (langes Drücken) für Hell/Dunkel und Deckkraft. Fertig und mit echtem Android-Rendering (Android 11 und 14) geprüft. Es fehlen Jens' Ja zum Pull Request und der Test auf dem Gerät.

Ob inzwischen etwas dazugekommen ist, zeigen die [offenen Pull Requests](https://github.com/jbkstr/lauscher/pulls) und neue Zweige.

## Offen am Mac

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
