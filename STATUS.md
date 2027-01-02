# Aktueller Stand

Übergabe zwischen allen, die an Lauscher arbeiten: Claude 1 und Claude 2 (zwei Accounts) sowie Gemini. Chats und Projektdateien der anderen sind nicht sichtbar, diese Datei schon. **Gleichwertig:** Alle Funktionen sollen auf [lauscher.app](https://lauscher.app), in der Android-App und in der iOS-App laufen. Zurückgestellt ist nur die Veröffentlichung in den Stores ([AGENTS.md](AGENTS.md)).

**Dieses Repository ist öffentlich.** Nichts Privates, keine Zugangsdaten und keine internen Berichte eintragen.

**Stand:** 02.01.2027, Claude 2 · veröffentlicht ist `0.75.0-beta` (Build 95), alles danach steht im [CHANGELOG](CHANGELOG.md) unter „Unreleased“

## Zuletzt gemacht

| Wann | Wer | Was | PR |
|---|---|---|---|
| 02.01.2027 | Claude 2 | Web, Android und iOS angeglichen: Schnellzugriffe am App-Symbol, Bildschirm bleibt bei Metronom, Rhythmus-Rad, Bordun, Einsingen und Stimmgerät an, Vibration im Browser auf Android, `Permissions-Policy`. iOS-App: kein Geräte-Backup, Rohmikrofon fürs Stimmgerät, Startbild, Berechtigungstexte. In den Apps mit dem nächsten Release. | offen |
| 02.01.2027 | Claude 1 | Wissen „Modi & Tonleitern“ und „Akkorde“: Die gespielte Stufe behält ihre Farbe für Dur, Moll oder vermindert und bekommt einen Ring (`.is-degrees` in `css/knowledge-figures.css`). In den Apps mit dem nächsten Release. | [332](https://github.com/jbkstr/lauscher/pull/332) |
| 02.01.2027 | Gemini | Weniger Arbeitsspeicher auf iPhone und iPad (N-07): ungenutzte Instrumente und Studio-Hall werden entladen und bei Bedarf neu geladen, Klänge nach dem Stoppen ganz abgebaut, kein großes Maskottchen im Datensparmodus. Die Apps warten beim Start nicht mehr auf alle Übungen, „Wissen“ lädt parallel. In den Apps mit dem nächsten Release. | [330](https://github.com/jbkstr/lauscher/pull/330) |
| 02.01.2027 | Claude 1 | Fehlerpaket: Mikrofonstart auf dem iPhone, abgeschnittene Töne in Hörproben, Klänge nach kurzem Offline, Geräte-Abgleich (Änderungen während eines Abgleichs, überall beenden), mehrere offene Tabs (Update, Zurücksetzen), Seite mit allen 75 Notenzeichen, Sitemap-Datum und Schriftlizenzen. In den Apps mit dem nächsten Release. | [331](https://github.com/jbkstr/lauscher/pull/331) |
| 02.01.2027 | Claude 1 | „Rhythmus nachklopfen“: Nach einem Fehler stehen auf Stufe 1 und 2 Merkwörter („Brot“, „Ap-fel“) über den Noten, auf Deutsch und Englisch (`RHYTHM_CUE_WORDS`). Der Pfeil in „Akkord-Arpeggio (Aufwärts ↗)“ steht nie mehr allein in einer Zeile. In den Apps mit dem nächsten Release. | [329](https://github.com/jbkstr/lauscher/pull/329) |

## Gerade in Arbeit

- **Plattformen angleichen** (Claude 2, Zweig `claude/project-thread-dbdhny`): fertig, der Pull Request wartet auf ein Ja. Die Teile für iOS sind noch nicht in Xcode gebaut.
- **Umzug auf `lauscher.app`** (Claude 1): Beide Adressen bekommen bei jedem Merge denselben Stand. Die alte Adresse zeigt allen die Karte „Fortschritt mitnehmen“ (`WEB_MOVE_NOTICE_ENABLED` in `js/web-move.js`). Sie bleibt vorerst online. Vor einer Umstellung des Repos auf privat die Liste in `python3 scripts/context.py --topic pwa-deploy#repository-auf-privat-stellen` abarbeiten, zuerst die Umleitung der alten Adresse.

Ob inzwischen etwas dazugekommen ist, zeigen die [offenen Pull Requests](https://github.com/jbkstr/lauscher/pulls) und neue Zweige.

## Offen am Gerät (in der Web-App auf lauscher.app, am Handy vom Home-Bildschirm)

- [ ] iPhone und Android: direkt nach dem Öffnen auf „Loslegen“ tippen, auch beim ersten Besuch mit schwachem Netz. Die Übung öffnet sich, und der erste Ton kommt
- [ ] iPhone und Android: nach einem Merge öffnen, in den Hintergrund legen und zurückkehren sowie ganz schließen und neu öffnen. Die neue Fassung kommt ohne Neuladen vor den Augen, auch im Flugmodus startet die App. Auf dem iPhone auch in Safari ohne alte Daten: eine Minute offen lassen, Flugmodus an, neu öffnen, Klänge und Wissen sind da
- [ ] `/entdecken` auf iPhone und Android mit VoiceOver und TalkBack testen, Klang und synchrone Anzeige prüfen.
- [ ] Anleitung „Zum Home-Bildschirm“ noch auf dem iPad, in Chrome und auf einem iPhone mit iOS 26 durchspielen (iOS 27 im Simulator und Firefox auf Mac und Android sind geprüft). APK über `lauscher.app/android` laden und installieren, auch auf einem Samsung. Galerie und Großansicht mit VoiceOver und TalkBack prüfen. Unter Windows in Firefox der Anleitung folgen und prüfen, ob der Fortschritt im eigenen Fenster da ist
- [ ] Android, aus Firefox installiert: Leisten nach einem Theme-Wechsel und das App-Icon beim zweiten Hinzufügen auf einem echten Gerät prüfen. Aus Chrome neu installiert: Ist die Navigationsleiste im Dunkelmodus dunkel (`theme_color` fehlt dafür im Manifest)? Neues App-Icon auch auf dem iPhone ansehen.
- [ ] Aktualisierten Skill `lauscher-art-director` mit Charaktermodell 1.0 und neuen Referenzbildern in Gemini über „Replace skill“ übernehmen.
- [ ] Lernbegleitung und Intervalle: Anfängertest durchführen (zuerst zwei bis drei Personen, später Nachprüfung mit neuen). Teststand mit Bogen liegt lokal in `docs/p4-lernbegleitung-neu/`, vorher per „Teststand aktualisieren.command“ auffrischen, Ton und Handy im WLAN prüfen. Der kurze Weg läuft direkt auf lauscher.app
- [ ] Dänisch, Finnisch, Portugiesisch, Japanisch, Tschechisch, Koreanisch und Ungarisch: Sprachwahl auf iPhone und Android ansehen.
- [ ] iPhone: mit „Wechselndes Instrument“ auf einem älteren Gerät länger üben und auf Abstürze achten (N-07). Dazu Siri oder Wecker bei laufendem Metronom
- [ ] iPhone: Tuner und eine Singübung mehrmals starten, auch gleich nach einem Klang und mit Bluetooth-Kopfhörern. Das Mikrofon geht jedes Mal beim ersten Tipp an. Nach dem nächsten Release auch in der iPhone-App (neues Rohmikrofon), dort mit Referenzton und einem Anruf dazwischen, danach ein Klang. Startbild hell und dunkel ansehen
- [ ] iPhone und Android: „Puls und Echo“ mit etwas zu frühem letztem Tipp lösen und anhören, ob der Groove auf dem Schlag einsetzt. „Rhythmus nachklopfen“ auf Stufe 2 absichtlich falsch klopfen: Merkwörter über den Noten ansehen, Ansage mit VoiceOver und TalkBack anhören
- [ ] iPhone und Android: Schnellzugriffe am App-Symbol bei offener und geschlossener App, im Android-Browser die Vibration einschalten. „Nur hören“, Metronom und Bordun einige Minuten ohne Tippen laufen lassen (Bildschirm bleibt an) und anhören, ob Aufgabe und Lösung ohne Hinsehen klar zu trennen sind. „Noch nachhören“ bis zum Ende laufen lassen (Ton startet beim Tipp, Bildschirm bleibt an), Fenster mit VoiceOver und TalkBack durchgehen
- [ ] iPhone und Android: Pille „Auswahl“ und „Nur diese beiden üben“ mit VoiceOver und TalkBack durchgehen, dazu „Gerade knifflig“ mit dem Wechsel nach vier Aufgaben (neuer Hinweis wird angesagt, Fokus bleibt auf der Kachel)
- [ ] iPhone und Android: melodische Intervalle mit frischem Profil anhören (Wechsel nach 5 und 15 Aufgaben, Ankündigung) und das Fenster „Noch knifflig?“ mit VoiceOver und TalkBack durchgehen
- [ ] iPhone und Android: „Tonleitern bilden“, die Chorstimme und „EQ im Band-Mix“ (Stufe 4) anhören. „Tonleitern bilden“ und „Welcher Akkord passt?“ mit VoiceOver und TalkBack durchgehen
- [ ] iPhone und Android: ersten Klang und „Hörst du den Unterschied?“ in der Einführung sowie die Karten „So geht’s“ der ersten Übungen frisch installiert anhören. Einführung, Begrüßung nach einer langen Pause und „Drei leichte Aufgaben“ mit VoiceOver und TalkBack durchgehen
- [ ] iPhone und Android: automatischen Vergleich nach einem Fehler in Intervallen, Kadenzen und Rhythmus anhören, auch mit VoiceOver und TalkBack
- [ ] iPhone und Android: Hausaufgabe mit Umfang und Hinweis teilen, QR-Code mit einer echten Kamera scannen, Karte, Teilen-Fenster und die gemerkte Karte „Für deine Stunde“ mit VoiceOver und TalkBack durchgehen, ebenso die Seite für Lehrkräfte mit ihren drei QR-Codes
- [ ] iPhone und Android: Kombi-Prüfung Leistungsfach mit „Wie in der echten Prüfung“: ein Diktat ganz anhören (Bildschirm bleibt an), einmal stoppen und weiterhören, mit VoiceOver und TalkBack durchgehen
- [ ] iPhone und Android: Profil sichern, auf dem anderen Gerät laden und zusammenführen (nichts doppelt). „Geräte abgleichen“ ist zwischen den Geräten und Systemen geprüft, „QR-Code scannen“ klappt mit echter Kamera auf dem Handy. Offen sind: Scannen vom Home-Bildschirm und in den Apps und nach abgelehnter Freigabe, Pull-to-Refresh (Touch/Trackpad, PWA-Update-Installation, Android-APK-Hinweis) sowie Blatt/Ansagen mit VoiceOver und TalkBack durchgehen
- [ ] „Einstellungen teilen“: auf Android prüfen und den QR-Code mit einer echten Kamera scannen (Link auf dem iPhone ist geprüft). „Feedback geben“ auf beiden antippen: Das E-Mail-Programm öffnet sich mit Betreff, Fragen und Infozeile, auch vom Home-Bildschirm (Empfang und Antwort über feedback@lauscher.app sind geprüft)
- [ ] iPhone und Android: Konzertsaal und Analog-Studio hell und dunkel ansehen, auch wie flüssig Scrollen und die Freischalt-Fenster laufen. Beim Analog-Studio soll der Regler im Takt der drei Akkorde einrasten

## Offene Punkte

Die Kürzel stammen aus den internen Audit-Berichten. Erledigt sind A1 bis A11, A13 bis A19 und B1 bis B12. Bewusst nicht geändert: A12, die Kürzel der Intervalle.

**Größere Änderungen**

- [ ] N-07 · Nicht mehr gebrauchte Instrumentenklänge auf dem iPhone aus dem Speicher nehmen, falls der Gerätetest Abstürze zeigt

**Übersetzungen**

- [ ] Griechisch: Durchsicht durch jemanden mit Griechisch als Muttersprache, vor allem Merksprüche und Fachbegriffe wie διακρότημα, ισοκράτης und παρενθετική δεσπόζουσα. Ebenso Japanisch, Koreanisch und Ungarisch, vor allem Musikbegriffe, Zitate und Merksprüche

**Barrierefreiheit** (aus [ACCESSIBILITY.md](ACCESSIBILITY.md), dort nach dem Beheben streichen)

- [ ] Notenansagen und Wechsel zur nächsten Aufgabe mit VoiceOver und TalkBack am Gerät prüfen, vollständige Durchsicht aller Ansichten noch offen. Schriftgröße in den nativen Apps zurückgestellt.

## Fahrplan und Ideen

- **Gefunden werden & Zeigen:** Roh-Screenshot-Bibliothek 3.2 (`scripts/capture-screenshots.py`, 40 Motive + Galerie), offen sind kurze Showcase-Videos mit echtem App-Ton.
- **Apps gleichziehen** (`--topic native-apps#unterschiede-zwischen-den-plattformen`): Widgets für iOS. MIDI in der iPhone- und iPad-App mit Instrument prüfen (Tester gesucht). Store-Grafiken sind zurückgestellt.
- **Größere Ideen:** Studio-Mix-Lernpfad, eigenes Instrument per Mikrofon als Antwort.

## So bleibt die Datei aktuell

Die Grundregel steht in [AGENTS.md](AGENTS.md), die Claude und Gemini beide lesen. Dazu gehört:

- „Stand“ anpassen, neue Zeile unter „Zuletzt gemacht“, neue Punkte mit je einer Zeile eintragen.
- Erledigte Punkte löschen, nicht abhaken. Unter „Zuletzt gemacht“ höchstens fünf Zeilen behalten. Der Verlauf steht in Git und im CHANGELOG.
- „Gerade in Arbeit“ füllt sich nur auf dem Arbeitszweig. Wer übernimmt, liest dort weiter. Vor dem Merge wieder leeren.
- Höchstens 80 Zeilen, sonst zuerst Ideen und Kleinigkeiten kürzen. Bei einem Konflikt beide Einträge behalten.
