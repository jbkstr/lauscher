# Aktueller Stand

Übergabe zwischen allen, die an Lauscher arbeiten: Claude in Account 1 und Account 2 sowie Gemini. Chats und Projektdateien der anderen sind nicht sichtbar, diese Datei schon.

**Dieses Repository ist öffentlich.** Nichts Privates, keine Zugangsdaten und keine internen Berichte eintragen.

**Stand:** 26.12.2026, Account 1 · veröffentlicht ist `0.64.0-beta` (Build 83), alles danach steht im [CHANGELOG](CHANGELOG.md) unter „Unreleased“

## Zuletzt gemacht

| Wann | Wer | Was | PR |
|---|---|---|---|
| 26.12.2026 | Account 1 | Release `0.64.0-beta` (Build 83). `RELEASING.md` beschreibt jetzt den Weg über einen Pull Request, weil `main` keine direkten Pushes mehr annimmt | [Release](https://github.com/jbkstr/lauscher/releases/tag/v0.64.0-beta) |
| 26.12.2026 | Gemini | Neuer Wissensartikel „Warum bekommen wir einen Ohrwurm?“ (`art-earworms`) zu Wiederholung, Erwartung und musikalischem Gedächtnis in allen 14 Sprachen mit vier eigenen Hörbeispielen; Web/Native synchronisiert | [127](https://github.com/jbkstr/lauscher/pull/127) |
| 26.12.2026 | Account 1 | „Warum klingt das so?“ auch für Umkehrungen, Taktart, Groove, Rhythmus-Diktat, Frequenzen, Stereobild und Solfège, mit Hörbeispielen wie in der Übung (`js/why-sound.js`). Texte in allen 14 Sprachen | [126](https://github.com/jbkstr/lauscher/pull/126) |
| 26.12.2026 | Codex | Übungen und kurze Hörbeispiele klingen durch instrumentenspezifische Phrasierung natürlicher. Bei melodischen Intervallen berücksichtigt der Pegelabgleich die Samples und den Raum. Keine neue Einstellung. | [125](https://github.com/jbkstr/lauscher/pull/125) |
| 26.12.2026 | Account 1 | Klingende Antwort jetzt auch für Melodien und Rhythmen (neun Übungen): gelöste Melodien klingen mit leiser Begleitung nach, gelöste Rhythmen als kurzer Groove. In „Puls und Echo“ und beim Nachklopfen läuft der Puls dabei weiter, Klang nach Hörprobe freigegeben | [124](https://github.com/jbkstr/lauscher/pull/124) |

## Gerade in Arbeit

- **Android-Widgets (Phase 1–4 fertig, bereit für Gerätetest & PR):** Zweig `android_widgets_integration` · Plan lokal in `docs/android-widgets-plan.md`. Fertig: JS-Snapshot-Bridge (`js/android-widgets.js`), Capacitor-Plugin & Datums-/Wochenwechsel-Store, `WidgetRenderer.java`, alle 5 Widgets (*Startseite-Kombi*, *Übe-Übersicht*, *Weiterüben*, *Tagesrunde*, *Weiter im Lernpfad*), Manifest `v2`, Widget-Picker-Strings in allen 14 App-Sprachen, `legal.js` (DE+EN), `native-apps.md`, `CHANGELOG.md` + Tests. Offen: Android-Gerätetest & PR nach Nutzer-Zustimmung.

Ob inzwischen etwas dazugekommen ist, zeigen die [offenen Pull Requests](https://github.com/jbkstr/lauscher/pulls) und neue Zweige.

## Offen am Mac

- [ ] Android: alle 5 Homescreen-Widgets testen (Kalt-/Warmstart, Resize 2×2/4×1/4×2/4×3, Hell/Dunkel & Theme-Wechsel, Statistik aus/ein, Datumswechsel, TalkBack, RTL)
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
