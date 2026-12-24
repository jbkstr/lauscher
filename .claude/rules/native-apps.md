---
paths:
  - "scripts/sync-android.sh"
  - "scripts/sync-ios.sh"
  - "scripts/android/**"
  - "scripts/ios/**"
  - "Start-Android-Studio.command"
  - "Start-Xcode.command"
  - "js/midi.js"
  - "js/midi-play.js"
  - "js/reminders.js"
---

# Android- & iOS-App (Capacitor), MIDI & Erinnerungen

Nach Web- oder Native-Änderungen Android und iOS gebündelt am Paketende synchronisieren, außerdem vor Gerätetests und Releases. Nach erfolgreichem aktuellem Build genügt `python3 scripts/finish.py --sync-only`. Keine Zwischensyncs. Siehe [AGENTS.md](../../AGENTS.md).

## Projekte & Sync

- Die nativen Apps sind **separate Capacitor-Projekte außerhalb des Repos** (`~/Documents/lauscher-android`, `~/Documents/lauscher-ios`, App-ID `de.jbkstr.lauscher`). Befüllt werden sie per [scripts/sync-android.sh](../../scripts/sync-android.sh) (bzw. Doppelklick auf `Start-Android-Studio.command`) und [scripts/sync-ios.sh](../../scripts/sync-ios.sh): Syntax-Check, Bundle-Build, Kopie der Web-Dateien nach `www/`, `npx cap sync android` / `ios`, IDE öffnen (mit `--no-open` nicht).
- iOS: Capacitor 8 mit Swift Package Manager, `ios.contentInset: "never"`, `ios.scrollEnabled: false`, `Info.plist` inkl. `UIViewControllerBasedStatusBarAppearance = YES`, Mikrofon- & Bluetooth-MIDI-Hinweis (`NSBluetoothAlwaysUsageDescription`). Läuft auch direkt auf Apple-Silicon-Macs („Designed for iPad“).
- **iOS-Audio & Stummschalter:** Mindestziel ist iOS 15 (Capacitor 8), `navigator.audioSession` gibt es im WKWebView aber erst ab iOS 17 – ohne sie folgt Web Audio dem Stummschalter. `sync-ios.sh` setzt deshalb in `AppDelegate.swift` beim Start `AVAudioSession.setCategory(.playback)` (Marker `LAUSCHER_AUDIO_SESSION v1` … `_END`; bei Änderungen an der Vorlage hochzählen, der alte Block wird ersetzt). Ab iOS 17 setzt audio.js die Kategorie zusätzlich per `setWebAudioSessionType` (`play-and-record` fürs Mikrofon).
- **Aufruf-Schutz:** Beide Sync-Skripte brechen bei unbekannten `--…`-Optionen und mehr als einem Zielordner mit Exit 2 ab (ein Tippfehler wie `--no-opne` würde sonst zum Zielordner).
- **Dynamische Dateiliste:** Beide Skripte lesen alle lokalen `<script src>`- und `<link rel="stylesheet">`-Dateien (inkl. `js/*.js` und `samples/*-bundle.js`) aus index.html und kopieren zusätzlich `css/fonts/LauscherSans/`, `css/fonts/LauscherDisplay/`, `css/icons/app-icon.jpg` und `icons/*.png`. Nur völlig neue Asset-Ordner (z. B. Bilder außerhalb von `icons/`) müssen in den Skripten ergänzt werden.
- **Gepinnte Capacitor-Versionen:** Konstanten `CAP_*_VERSION` oben in beiden Skripten; weicht ein installiertes Paket oder sein Eintrag in `package.json` (z. B. `^8.6.2`) ab, installieren sie es exakt neu (`--save-exact`) und brechen ab, wenn es danach immer noch abweicht; npm hält den Stand in `package-lock.json` des nativen Projekts fest. Beim Aktualisieren die Konstanten in beiden Skripten **und** die Versionsangaben in den Lizenztexten ([legal.js](../../legal.js)) gemeinsam ändern. `--no-open --audit` führt zusätzlich `npm audit` aus (vor Releases).
- **App-Icon:** Master sind `design/app-icon.jpg` (komplett, 2048 px) und `design/app-icon-transparent.png` (nur das Ohr, deckungsgleich). [scripts/build-app-icons.py](../../scripts/build-app-icons.py) erzeugt daraus Web-/PWA-Icons und Favicons (`icons/` und `css/icons/app-icon.jpg`), das iOS-Icon `design/app-icon-ios-1024.png` und das adaptive Android-Icon in `design/android-launcher/` (Hintergrund-Verlauf, Vordergrund mit nachgebildetem Schatten, das Ohr in den sichtbaren 72 dp so groß wie im iOS-Icon, Monochrom, Legacy, Play-Store-Bild). `sync-ios.sh` bzw. `sync-android.sh` kopieren sie ins native Projekt (Android ersetzt dabei alle `ic_launcher*` in den `mipmap-*`-Ordnern). Neues Icon: Master ersetzen, Skript laufen lassen, nie Ausgaben von Hand bearbeiten.
- **Android-Text-Zoom fixiert:** Die von `sync-android.sh` geschriebene `MainActivity` setzt `WebView.getSettings().setTextZoom(100)` (Marker `LAUSCHER_TEXT_ZOOM_LOCK v1`; bei Änderungen an der Vorlage hochzählen, damit bestehende Projekte neu geschrieben werden). Sonst skaliert die Android-WebView Schrift mit der Systemschriftgröße, feste Pixelmaße aber nicht – iOS (WKWebView) tut das nicht, iOS-Layout ist der Maßstab. Verbleibender Unterschied: Android-Geräte sind oft nur 360 px breit (iPhones 375–440) – Kopfzeilen mit Titel + Zusatzelementen so bauen, dass Zusatzelemente als Gruppe umbrechen (z. B. `.subpage-section-head-trail`).
- Versionsnummern: `sync-android.sh` schreibt `versionName`/`versionCode` in `android/app/build.gradle` (plus APK-Dateiname, Marker `LAUSCHER_APK_NAMING`), `sync-ios.sh` schreibt `MARKETING_VERSION`/`CURRENT_PROJECT_VERSION` in `ios/App/App.xcodeproj/project.pbxproj`.

## Brücke & Plugins

- `initCapacitorNativeBridge()` (js/navigation.js, aufgerufen aus app.js) fängt die Android-Zurück-Taste ab (`handleNativeBackButton`: Onboarding → Modal → Popover → Prüfungs-Abbruch → zurück navigieren → App beenden) und stoppt Audio, wenn die App in den Hintergrund geht. **Neue Pillen-Fenster** in `PILL_POPOVER_PAIRS` eintragen (daraus lesen `hasOpenTransientPopover()` und `closeTransientPopovers()`), andere Popover-Zustände direkt in `hasOpenTransientPopover()`. Ohne Capacitor (Browser) ist die Brücke inaktiv.
- Native Plugins immer über `getCapacitorNativePlugin(name)` holen. Das Sync-Skript installiert `app`, `filesystem`, `share` (und `local-notifications`) bei Bedarf und trägt `WRITE_EXTERNAL_STORAGE` (`maxSdkVersion=29`) ins Manifest ein (Profil-Sicherung, siehe [data-storage.md](data-storage.md)).
- **Mikrofon (Tuner):** Das Sync-Skript trägt `RECORD_AUDIO` und `MODIFY_AUDIO_SETTINGS` ein und installiert [scripts/android/RawAudioTunerPlugin.java](../../scripts/android/RawAudioTunerPlugin.java) in `MainActivity.java` (Rohsignal über `AudioSource.UNPROCESSED` + kontinuierlicher 25 Hz–4,2 kHz-Bandpass).
- **Java-Plugins & Threads:** Callbacks von Audio-/MIDI-/BLE-Threads laufen parallel zum Plugin- und UI-Thread. Gemeinsame Listen/Maps nur unter Lock bzw. als `Concurrent…`-Typ, nie `Thread.sleep` auf dem Main-Thread, Capture-Threads setzen ihren `running`-Status im `finally` zurück.

## MIDI (USB & Bluetooth LE)

- [js/midi.js](../../js/midi.js): Eingabe über das native Android-Plugin [scripts/android/MidiInputPlugin.java](../../scripts/android/MidiInputPlugin.java) (`android.media.midi.MidiManager` + BLE-MIDI-Suche/Verbindung), das native iOS-/iPadOS-/macOS-Plugin [scripts/ios/MidiInputPlugin.swift](../../scripts/ios/MidiInputPlugin.swift) (CoreMIDI UMP-APIs `MIDIInputPortCreateWithProtocol` / `MIDISendEventList` + `CoreAudioKit.CABTMIDICentralViewController` als Bluetooth-MIDI-Systemdialog, über `LauscherBridgeViewController` in `SceneDelegate.swift` registriert) oder im Browser über die Web MIDI API. Local Control Off (`CC 122 = 0`, Wiederherstellung `127` im Hintergrund/Ende), App-Klang standardmäßig an, exakte Oktave beim Notenlesen (`lauschebaer_midi_prefs_v1`, gerätespezifisch). Routing für Freies Spiel, Notenlesen (Einzelnoten & Akkorde), Solfège, Melodie, Rhythmus-Tap und Spielübungen. Texte in [i18n/phrases-midi.js](../../i18n/phrases-midi.js).
- Der MIDI-Parser (Java, Swift `LauscherMidiCodec` & js/midi.js) überspringt Echtzeit-Bytes `0xF8–0xFF` auch zwischen Datenbytes; alle Parser gleich halten.
- Berechtigungen (Sync-Skripte): Android `BLUETOOTH_SCAN` mit `neverForLocation`, `BLUETOOTH_CONNECT`, Legacy `BLUETOOTH`/`BLUETOOTH_ADMIN`/`ACCESS_FINE_LOCATION` (maxSdkVersion=30) sowie `<uses-feature android:name="android.software.midi" android:required="false" />`; iOS/macOS `NSBluetoothAlwaysUsageDescription` (Bluetooth-Prompt erscheint erst beim Öffnen des Bluetooth-MIDI-Dialogs; USB-MIDI funktioniert ohne Abfrage).
- [js/midi-play.js](../../js/midi-play.js): Spielübungen „Intervalle spielen“ (`midi-interval`), „Akkorde greifen“ (`midi-chord`, inkl. Umkehrungs-Basston-Check), „Tonleitern & Modi spielen“ (`midi-scale`) mit `#midiPlayPadWrap`; ohne Gerät Bildschirm-Klaviatur im Antwortbereich (`#solfegeKeyboardWrap.is-midi-fallback`, `renderMidiPlayFallbackKeyboard`).

## Lokale Übe-Erinnerungen ([js/reminders.js](../../js/reminders.js))

- 100 % lokal für die native Android- & iOS-App (`@capacitor/local-notifications`, bis zu 21 konkrete Termine mit IDs 7101–7121, im Browser ausgeblendet). Speicherung gerätespezifisch in `lauschebaer_reminder_prefs_v1`, Berechtigung erst beim Einschalten (`POST_NOTIFICATIONS`). Bewusst nur ungefähre Alarme (`isExactNotification: false`); `sync-android.sh` entfernt `SCHEDULE_EXACT_ALARM` aus dem Manifest.
- **Haltung der Texte:** einladen statt mahnen. Niemand wartet oder vermisst jemanden, keine Tage in Folge, kein „nur noch“. Rückmeldung nennt Können (sichere Stufen, bestandene Prüfung), nie Mengen („Können statt Menge“, [data-storage.md](data-storage.md#fortschritt--statistik)). Nur behaupten, was gespeichert ist: Der Text entsteht bis zu sechs Wochen vorher. Höchstens 150 Zeichen, das Wichtigste vorn, ohne Emoji.
- **Auswahl** (`getReminderMessageGroups`): Vorrang haben bestandene Prüfung am Vortag, eine genau jetzt fällige Auffrischung (`getReminderRefreshPlan`, rechnet mit dem Tag des Termins statt mit heute) und der Wiedereinstieg nach 7 Tagen. Sonst wechseln vier Arten nach Kalendertag: Lernstand, kleine Höraufgabe, Fortschritt, Einladung. Ein nicht mehr erreichbares Wochenziel bleibt unerwähnt.
- **Seltener werden:** Der Plan beginnt bei jedem Öffnen neu: zuerst 14 Tage lang alle gewählten Tage (`REMINDER_FULL_RHYTHM_DAYS`), dann höchstens einmal pro Woche, nach sechs Wochen ein Abschied. Der Hinweis `settings.localReminderRhythmHint` sagt das offen, bei Änderungen mitpflegen.
- **Antippen:** Jede Nachricht trägt `extra.target` (`home`, `round`, `category:<schlüssel>`), `openReminderTarget` öffnet es, startet nichts und lässt laufende Runden, Prüfungen, Musik und offene Fenster in Ruhe.
- **Heute geübt:** Heutiger Termin entfällt. Ohne Übungsstatistik kommt das aus dem Lernfortschritt (`getReminderLastProgressDay`), für Einsingen, „Heute nur hören“ und Übungen ohne Stufe nur aus dem Arbeitsspeicher (`noteReminderPracticeToday`, bewusst nicht gespeichert). Das Wochenziel entfällt dann.
- Entprelltes Nachziehen aus `saveUserProfile` sowie bei `appStateChange`, neu geplant wird nur bei geändertem Plan (`getReminderPlanSignature`).
