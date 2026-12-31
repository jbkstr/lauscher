# Aktueller Stand

Übergabe zwischen allen, die an Lauscher arbeiten: Claude 1 und Claude 2 (zwei Accounts) sowie Gemini. Chats und Projektdateien der anderen sind nicht sichtbar, diese Datei schon. **Schwerpunkt:** die Web-App auf [lauscher.app](https://lauscher.app), im Browser und vom Home-Bildschirm. Play Store und iOS-Release sind zurückgestellt ([AGENTS.md](AGENTS.md)).

**Dieses Repository ist öffentlich.** Nichts Privates, keine Zugangsdaten und keine internen Berichte eintragen.

**Stand:** 31.12.2026, Codex · veröffentlicht ist `0.69.0-beta` (Build 88), alles danach steht im [CHANGELOG](CHANGELOG.md) unter „Unreleased“

## Zuletzt gemacht

| Wann | Wer | Was | PR |
|---|---|---|---|
| 31.12.2026 | Codex | Pride-Theme „Tutti Frutti“ neben Metal frei wählbar, mit hellen und dunklen Farben in allen 21 Sprachen. | [#242](https://github.com/jbkstr/lauscher/pull/242) |
| 31.12.2026 | Gemini | Kachel „Was ist neu?“ im Über-Fenster (`js/whats-new.js`, Lazy-Modul): letzte 5 Releases vereinfacht auf DE & EN, UI in allen 21 Sprachen, im Release-Ablauf und Projekt-Check abgesichert. | [241](https://github.com/jbkstr/lauscher/pull/241) |
| 30.12.2026 | Gemini | Release 0.69.0-beta (Build 88) mit allem seit Build 87, Android-Projekt abgeglichen. | [Release](https://github.com/jbkstr/lauscher/releases/tag/v0.69.0-beta) |
| 30.12.2026 | Claude 1 | Aus Firefox auf Android installiert: Status- und Navigationsleiste folgen dem Theme statt immer hell zu bleiben (Manifest in Theme-Farben, `js/app-install.js`), nach einem Wechsel ab dem zweiten Öffnen. Das App-Icon bleibt auch beim erneuten Hinzufügen erhalten. | [239](https://github.com/jbkstr/lauscher/pull/239) |
| 30.12.2026 | Claude 1 | Repository auf `lauscher.app` ausgerichtet: Anleitung für alle Assistenten, Workflow `deploy.yml` (vorher `pages.yml`) läuft auch ohne GitHub Pages und mit privatem Repo. `lauscher.app/android` übernimmt die APK nach jedem Release selbst und liefert sie direkt aus. Die Kontrolle nach dem Hochladen wartet, bis alle Cloudflare-Server die neue Fassung zeigen. | [237](https://github.com/jbkstr/lauscher/pull/237) |

## Gerade in Arbeit

- **Kürzere Einsteiger-Tour in der Einführung** (Claude 1, Zweig `claude/project-thread-mj430o`): „Die Bausteine der Musik“ mit je zwei Klängen zum Vergleichen (`js/welcome-blocks.js`, Lazy-Modul), erste Übung zum Antippen, drei kurze Tipps. Entwurf mit Deutsch und Englisch ist fertig. Es fehlen die Rückmeldung zum Entwurf und die 19 übrigen Sprachen.
- **Umzug auf `lauscher.app`** (Claude 1): Beide Adressen bekommen bei jedem Merge denselben Stand. Die alte Adresse zeigt allen die Karte „Fortschritt mitnehmen“ (`WEB_MOVE_NOTICE_ENABLED` in `js/web-move.js`). Sie bleibt vorerst online. Vor einer Umstellung des Repos auf privat die Liste in `python3 scripts/context.py --topic pwa-deploy#repository-auf-privat-stellen` abarbeiten, zuerst die Umleitung der alten Adresse.

Ob inzwischen etwas dazugekommen ist, zeigen die [offenen Pull Requests](https://github.com/jbkstr/lauscher/pulls) und neue Zweige.

## Offen am Gerät (in der Web-App auf lauscher.app, am Handy vom Home-Bildschirm)

- [ ] Anleitung „Zum Home-Bildschirm“ noch auf dem iPad, in Chrome und auf einem iPhone mit iOS 26 durchspielen (iOS 27 im Simulator und Firefox auf Mac und Android sind geprüft). APK über `lauscher.app/android` laden und installieren, auch auf einem Samsung
- [ ] Android, aus Firefox installiert: Leisten nach einem Theme-Wechsel und das App-Icon beim zweiten Hinzufügen auf einem echten Gerät prüfen. Aus Chrome neu installiert: Ist die Navigationsleiste im Dunkelmodus dunkel (`theme_color` fehlt dafür im Manifest)? Neues App-Icon auch auf dem iPhone ansehen.
- [ ] Aktualisierten Skill `lauscher-art-director` mit Charaktermodell 1.0 und neuen Referenzbildern in Gemini über „Replace skill“ übernehmen.
- [ ] Lernbegleitung und Intervalle: Anfängertest durchführen (zuerst zwei bis drei Personen, später Nachprüfung mit neuen). Neuer Teststand mit Bogen liegt lokal in `docs/p4-lernbegleitung-neu/`, vorher auf den Stand mit dem ersten Klang bringen, Ton und Handy im WLAN prüfen
- [ ] Dänisch, Finnisch, Portugiesisch, Japanisch, Tschechisch, Koreanisch und Ungarisch: Sprachwahl auf iPhone und Android ansehen.
- [ ] iPhone: mit „Wechselndes Instrument“ auf einem älteren Gerät länger üben und auf Abstürze achten (N-07). Dazu Siri oder Wecker bei laufendem Metronom
- [ ] iPhone und Android: „Puls und Echo“ mit etwas zu frühem letztem Tipp lösen und anhören, ob der Groove auf dem Schlag einsetzt
- [ ] iPhone und Android: „Nur hören“ einige Minuten ohne Tippen laufen lassen (Bildschirm bleibt an) und anhören, ob Aufgabe und Lösung ohne Hinsehen klar zu trennen sind
- [ ] iPhone und Android: „Noch nachhören“ bis zum Ende laufen lassen (Ton startet beim Tipp, Bildschirm bleibt an), Fenster mit VoiceOver und TalkBack durchgehen
- [ ] iPhone und Android: Pille „Auswahl“ und „Nur diese beiden üben“ mit VoiceOver und TalkBack durchgehen (neuer Hinweis wird angesagt, Fokus bleibt auf der Kachel)
- [ ] iPhone und Android: melodische Intervalle mit frischem Profil anhören (Wechsel nach 5 und 15 Aufgaben, Ankündigung) und das Fenster „Noch knifflig?“ mit VoiceOver und TalkBack durchgehen
- [ ] iPhone und Android: „Tonleitern bilden“ anhören. „Tonleitern bilden“ und „Welcher Akkord passt?“ mit VoiceOver und TalkBack durchgehen
- [ ] iPhone und Android: ersten Klang in der Einführung frisch installiert anhören. Einführung, Begrüßung nach einer langen Pause und „Drei leichte Aufgaben“ mit VoiceOver und TalkBack durchgehen
- [ ] iPhone und Android: automatischen Vergleich nach einem Fehler in Intervallen, Kadenzen und Rhythmus anhören, auch mit VoiceOver und TalkBack
- [ ] iPhone und Android: Hausaufgabe mit Umfang und Hinweis teilen, QR-Code mit einer echten Kamera scannen, Karte, Teilen-Fenster und die gemerkte Karte „Für deine Stunde“ mit VoiceOver und TalkBack durchgehen
- [ ] „Einstellungen teilen“: auf Android prüfen und den QR-Code mit einer echten Kamera scannen (Link auf dem iPhone ist geprüft)
- [ ] iPhone und Android: Konzertsaal und Analog-Studio hell und dunkel ansehen, auch wie flüssig Scrollen und die Freischalt-Fenster laufen. Beim Analog-Studio soll der Regler im Takt der drei Akkorde einrasten

## Offene Punkte

Die Kürzel stammen aus den internen Audit-Berichten. Erledigt sind A1 bis A11, A13 bis A19 und B1 bis B12.

**Größere Änderungen**

- [ ] N-07 · Nicht mehr gebrauchte Instrumentenklänge auf dem iPhone aus dem Speicher nehmen, falls der Gerätetest Abstürze zeigt

**Übersetzungen**

- [ ] Griechisch: Durchsicht durch jemanden mit Griechisch als Muttersprache, vor allem Merksprüche und Fachbegriffe wie διακρότημα, ισοκράτης und παρενθετική δεσπόζουσα
- [ ] Japanisch, Koreanisch und Ungarisch: Durchsicht durch jemanden mit der jeweiligen Muttersprache, vor allem Musikbegriffe, Zitate und Merksprüche

**Barrierefreiheit** (aus [ACCESSIBILITY.md](ACCESSIBILITY.md), dort nach dem Beheben streichen)

- [ ] Notenlesen mit Bildschirmleser, Übungen bei 400 % Zoom, Schriftgröße in den Apps
- [ ] VoiceOver und TalkBack: Stichproben am 29.12.2026 bestanden, eine vollständige Durchsicht aller Ansichten steht aus

**Bewusst nicht geändert:** A12, die Kürzel der Intervalle.

## Fahrplan und Ideen

- **Zeigen:** Roh-Screenshot-Bibliothek 3.2 (`scripts/capture-screenshots.py`, 40 Motive + Galerie). Offen sind kurze Showcase-Videos mit echtem App-Ton.
- **Zurückgestellt (Play Store, iOS-Release):** Store-Grafiken, MIDI per USB und Bluetooth in der iPhone- und iPad-App (dafür werden Tester mit Gerät gesucht).
- **Größere Ideen:** Studio-Mix-Lernpfad, eigenes Instrument per Mikrofon als Antwort.

## So bleibt die Datei aktuell

Die Grundregel steht in [AGENTS.md](AGENTS.md), die Claude und Gemini beide lesen. Dazu gehört:

- „Stand“ anpassen, neue Zeile unter „Zuletzt gemacht“, neue Punkte mit je einer Zeile eintragen.
- Erledigte Punkte löschen, nicht abhaken. Unter „Zuletzt gemacht“ höchstens fünf Zeilen behalten. Der Verlauf steht in Git und im CHANGELOG.
- „Gerade in Arbeit“ füllt sich nur auf dem Arbeitszweig. Wer übernimmt, liest dort weiter. Vor dem Merge wieder leeren.
- Höchstens 80 Zeilen. Wird es mehr, zuerst Ideen und Kleinigkeiten kürzen oder zusammenfassen.
- Bei einem Konflikt beide Einträge behalten.
