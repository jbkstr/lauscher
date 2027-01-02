---
paths:
  - "js/profile.js"
  - "js/profile-backup.js"
  - "js/profile-merge.js"
  - "js/sync-merge.js"
  - "js/device-sync.js"
  - ".github/cloudflare/device-sync.js"
  - "js/custom-theme-editor.js"
  - "js/state.js"
  - "js/catalogs.js"
  - "js/profile-schema.js"
  - "js/achievements.js"
  - "js/categories.js"
  - "js/categories-progress.js"
  - "js/categories-quickmix.js"
  - "js/practice-insights.js"
  - "js/practice-stats.js"
  - "js/practice-mix.js"
  - "js/onboarding.js"
  - "js/welcome-first-sound.js"
  - "js/welcome-music.js"
  - "js/exam.js"
  - "js/exam-setup.js"
  - "js/exam-review.js"
---

# Daten, Profil & Speicher

- **Speicher-Schlüssel (alles lokal, jeder Zugriff in `try/catch`):**
  - `localStorage`: `lauschebaer_profile_v1`, `lauschebaer_visual_prefs_v1`, `lauschebaer_custom_themes_v1` (abgeleiteter Cache); gerätespezifisch (nicht im Profil-Export): `lauschebaer_tap_latency_v1`, `lauschebaer_midi_prefs_v1`, `lauschebaer_reminder_prefs_v1`, `lauschebaer_practice_stats_v1` (Entscheidung zur Übungsstatistik), `lauschebaer_profile_rescue_v1` (Kopie eines beschädigten Profils).
  - `sessionStorage` (Kurzzeit-Daten): `lauschebaer_active_exam_v1`, `lauscher_pwa_updated_v1`, `lauscher_pwa_reload_at_v1`.
- **Migration & Tageswerte:** Profil trägt `schemaVersion` (`PROFILE_SCHEMA_VERSION`, `js/profile-schema.js`). Strukturänderungen nur mit hochgezählter Version und Migrationsschritt in `migrateUserProfileSchema()` (läuft beim Laden & Import vor `sanitizeUserProfile`). Neue Übungs-Einstellungen, die Neustarts überdauern sollen, in `PRACTICE_LEVEL_KEYS` / `PRACTICE_OPTION_RULES` eintragen. Tageswerte immer nach lokaler Zeit (`getLocalDateKey` / `getLevelStatsDay`), nie `Math.floor(ms / 86400000)`.

## Profil-Import & Sicherung

- **Import ist atomar:** `commitProfileImport` (js/profile.js) sichert vorher die Roh-Strings aller drei Schlüssel (Profil, Visual-Prefs, Custom-Themes) und schreibt sie bei einem Speicherfehler zurück. Neue Schlüssel, die beim Import mitgeschrieben werden, in dieses Rollback aufnehmen.
- **Beschädigtes Profil:** Kann `loadUserProfile()` (js/profile-schema.js) das Profil nicht vollständig lesen, übernimmt es jedes noch lesbare Feld (`rescueReadableProfileFields`) und legt den Rohtext vorher unverändert als Kopie ab (`keepProfileRescueCopy`). Gelingt die Kopie nicht (Speicher voll), überschreibt `saveUserProfile` das Profil nicht. Hinweis `#spaceProfileRescue` im Konto: Kopie sichern bzw. wiederherstellen, sobald sie wieder lesbar ist, oder löschen. „Profil zurücksetzen“ und der App-Reset löschen sie mit (`clearProfileRescueCopy`).
- **Format:** `lauscher-profil-JJJJ-MM-TT.json` (`exportUserProfileJSON` / `importUserProfileJSON`, Format-Version 2): `profile` mit Profil, Prüfungsverlauf (`examHistory`), Meilensteinen (`achievements`), Übungsstand (`practice`) und Schwächen-Gewichten (`reviewWeights`) sowie `display` (Theme, Hell/Dunkel, Sprache, Automatisch weiter, Notenton, Vergleich nach Fehlern). Beim Ersetzen wird alles überschrieben (danach gleicht `syncRetroactiveAchievements` nach); Version-1-Sicherungen ohne `practice` behalten den aktuellen Übungsstand, Sicherungen ohne `reviewWeights` die aktuellen Gewichte. `reminders` enthält die Übe-Erinnerungen (Tage, Uhrzeit, an/aus). Tap-Latenz und MIDI-Einstellungen bleiben bewusst gerätespezifisch (nicht im Export).
- **Zusammenführen** (js/profile-merge.js, `mergeProfiles`): Im Lade-Fenster wählbar, vorausgewählt, sobald es hier eigenen Stand gibt (`prepared.merge`). Lernstand und Listen beider Profile bleiben, Darstellung, Einstellungen und Erinnerungen dieses Geräts auch. Neue Profilfelder, die Fortschritt oder eigene Inhalte tragen, dort eintragen, sonst gilt der Wert dieses Geräts. Mixe tragen dafür `updatedAt`.
  - **Übungsstatistik ohne Doppelzählung:** `profile.practiceShares` (`{ id, devices }`) hält fest, welcher Teil der Summen von welchem anderen Gerät stammt, der eigene Anteil ist der Rest. Je Gerät gilt das Maximum, über die Geräte die Summe. Die Kennung entsteht erst bei der ersten Sicherung und wird nach „Ersetzen“ neu vergeben. `base` ist alles von vor Schema 35. Neue Summenfelder in `sanitizePracticeShare`, `combinePracticeShares` und `getPracticeTotals` aufnehmen.
- **Umzug nach lauscher.app** (js/web-move.js): Browser speichern je Adresse getrennt. „Fortschritt mitnehmen“ (`#homeMoveNotice`, nur auf `jbkstr.github.io`) öffnet die neue Adresse mit `#umzug` und übergibt die normale Sicherung per `postMessage`, nie über die Adresse. Beide Seiten prüfen `origin` und `source`, übernommen wird erst nach `#profileImportBackdrop`. Installierte Web-Apps gehen über die Sicherungsdatei. `WEB_MOVE_NOTICE_ENABLED` zeigt den Hinweis allen, sonst nur zum Testen über `…/lauscher/#umzug`.
- **Sicherung auf Mobilgeräten:** In der App funktionieren Browser-Downloads nicht. In der **iOS-App** (`isNativeIOSProfileApp()`) öffnet „Profil sichern“ (ebenso die Sicherung einer beschädigten Kopie) direkt das System-Teilen-Menü (`shareProfileBackup` über `CACHE` + `@capacitor/share`, dort z. B. „In Dateien sichern“), ohne `#spaceBackupExportChooser` und ohne Schreiben in den privaten App-Ordner (`DOCUMENTS`). In der Android-App und in Browsern mit Web Share öffnet „Profil sichern“ weiterhin die Auswahl `#spaceBackupExportChooser`: **Lokal speichern** (`saveProfileBackupLocally`, Android: `@capacitor/filesystem` nach `Dokumente/Lauscher/`, Rückfall `EXTERNAL`; Browser: Download) oder **Teilen** (`shareProfileBackup`, `@capacitor/share` bzw. Web Share; die Datei im App-Cache löscht `cleanupSharedProfileBackups` nach einer Stunde beim nächsten Start oder Zurückkehren, der App-Reset sofort). Am Desktop direkt Download. Rückmeldung über `setSpaceBackupStatus` plus `showAppToast`.

## Abgleich zwischen Geräten (js/sync-merge.js, js/device-sync.js)

- **lauscher.app und installierte Apps** (dazu localhost), nicht die alte Adresse. Standardmäßig aus, `DEVICE_SYNC_ENABLED`. Die Apps rufen `https://lauscher.app/sync/…` auf (`getDeviceSyncUrl`): Dafür gehören CSP (erstes Skript in index.html) und `APP_ORIGINS` auf dem Server zusammen. Entscheidung und Gründe: DECISIONS.md Nr. 15.
- **Neue Profilfelder** mit Fortschritt oder eigenen Inhalten in `mergeProfiles` **und** in `SYNC_SHARED_FIELDS` (ein Wert), `SYNC_SHARED_MAPS` (Schlüssel → Wert) oder `SYNC_GROWING_FIELDS` (nur Ja oder Höchstwert) eintragen, Listen in `SYNC_LISTS`. Was fehlt, bleibt je Gerät. Dazu Abschnitt 4 im Datenschutz (legal.js) ergänzen. Ändert sich der Aufbau, `SYNC_PAYLOAD_VERSION` erhöhen. Ein höheres Profilschema pausiert ältere Fassungen von selbst.
- **Drei-Wege-Vergleich:** `base` sind Prüfsummen des letzten gemeinsamen Stands. Was sich nur auf einer Seite geändert hat, gilt, auch ein Löschen. Listen zählen nach Inhalt. Was auf einem Gerät keinen Platz hat, bleibt in der Ablage.
- **Statistik löschen** erhöht `statsEpoch` (`noteDeviceSyncStatsReset`) und gilt damit für alle Geräte. Mit ausgeschalteter Statistik reicht ein Gerät die der anderen unverändert weiter.
- **Profil ersetzen oder zurücksetzen** trennt das Gerät (`leaveDeviceSync`), sonst käme der alte Stand zurück. Neue Wege dieser Art müssen das auch tun.
- **Übernommen wird nur in Ruhe** (`canApplyDeviceSync`): nicht in Übung, Prüfung, Editor, offenem Fenster, bei laufendem Ton oder „Rückgängig“.
- **Von selbst** läuft der Abgleich beim Öffnen, bei der Rückkehr, beim Verlassen, eine Minute nach eigenen Änderungen und sonst alle zehn Minuten (`pollDeviceSync`), nur sichtbar und nur, wenn `canApplyDeviceSync` es erlaubt. Zusätzlich löst Pull-to-Refresh (`js/pull-refresh.js`) in allen übergreifenden Ansichten sofort einen manuellen Abgleich aus (auch bei ausgeschaltetem `auto`). Neue Ansichten mit laufender Aufgabe in `canApplyDeviceSync` eintragen. Liegt Fremdes bereit und darf nicht herein (`busy`), fragt die App nicht erneut an (`isDeviceSyncHeld`). Tippen, Scrollen und ein Textfeld mit Fokus verschieben das Übernehmen, Ansicht, Scrollstand und Fokus bleiben. Schalter `auto` je Gerät, aus: nur „Jetzt abgleichen“ oder Pull-to-Refresh.
- **Anfragen** kosten beim Gratis-Tarif von Cloudflare (100.000 am Tag für alle zusammen): höchstens 6 je Stunde und offenem, ruhigem Gerät. Takt nicht ohne Rechnung verkürzen.
- **QR-Code scannen** (`startDeviceSyncScan`, js/qr-scanner.js + js/jsqr.js, laden erst beim Tipp): ein Weg für alle Systeme, kein `BarcodeDetector` (fehlt in Safari). Nach dem Treffer verbindet Lauscher sofort. Die Kamera endet beim Treffer, beim Beenden, beim Schließen des Blatts und im Hintergrund. Bilder nie speichern oder verschicken, so steht es im Datenschutz. Ohne `getUserMedia` steht dort der Hinweis auf die Kamera-App.
- **Während eines Abgleichs Gespeichertes** merkt `_deviceSyncMissed` vor. Danach entscheidet der Vergleich der Prüfsumme (`hasUnsentDeviceSyncChanges`), ob noch ein Durchgang nötig ist, denn auch das Übernehmen speichert. Alles, was die Ablage anfasst, läuft über `withDeviceSyncLock`.
- **Beendet** gilt der Abgleich nur, wenn der Server mit 404 **und** `Sync-Revision` antwortet. Jede andere Störung heißt „offline“.
- Code und Zustand (`lauschebaer_device_sync_v1`) stehen in keiner Sicherung, keinem Protokoll und nicht in der Adresse (`captureDeviceSyncLink` bereinigt sie sofort).

## Erststart & Willkommens-Assistent

- Ob der Assistent kommt, entscheidet `isFirstRunOnboardingNeeded()` (js/themes-mascot.js) – schon ein gespeichertes Profil gilt als „eingerichtet“. Beim App-Start darf deshalb vor dem Assistenten nichts speichern: Die Start-Aufgabe in app.js läuft in `runWithoutProfilePersist(...)` (dann ist `saveUserProfile` ein No-op).
- Die Sprachwahl im Assistenten zeigt das Motto jeder Sprache aus `APP_LANGUAGES[code].tagline` (i18n.js), weil die übrigen Sprachpakete erst nach der Wahl laden; muss `app.tagline` in i18n/static.js entsprechen (Logik-Test). Per JS erzeugte Assistenten-Karten zeichnet `refreshLanguageDependentUI` nach dem Nachladen neu.
- **Instrumentenfrage:** Nichts ist vorausgewählt (`createDefaultProfile().instruments` ist leer). „Kein Instrument“ leuchtet erst nach einem Tipp (`_welcomeOnboardingState.noInstrument`), gespeichert wird in beiden Fällen eine leere Liste.
- Im Profil-Schritt lädt „Sicherung laden“ (`#welcomeRestoreBtn`, `openProfileBackupFilePicker`) eine Sicherung über das normale Lade-Fenster (`#profileImportBackdrop.is-welcome`, z-index über dem Assistenten); nach Erfolg schließt `finishWelcomeOnboardingAfterRestore` den Assistenten.
- **Abgleich im Assistenten:** Unauffällige Links (`data-welcome-sync`) gleich nach der Sprachwahl und im Profil-Schritt öffnen das Blatt „Geräte abgleichen“, dort nur mit Scannen und Code-Eingabe. Nach dem Verbinden entfallen alle weiteren Fragen. Der Einstieg bleibt für neue Nutzer ruhig: keine eigene Karte und kein eigener Schritt dafür.
- **Erster Klang** (`js/welcome-first-sound.js`, Schalter `WELCOME_FIRST_SOUND_ENABLED`): freiwillige Hörfrage „Geht es nach oben oder nach unten?“ gleich nach der Sprachwahl, vor Profil und Statistik. Spielt nur auf Tipp, zählt nirgends mit und speichert nichts. Nach der Antwort spielen beide Pfeile ihre Richtung zum Vergleichen. Mit geteilten Einstellungen entfällt der Schritt.
- **„Was möchtest du lernen?“** (`renderWelcomeGoalStep`, nur nach „Ich fange gerade erst an“): `WELCOME_GOALS` (js/learning-paths.js) zeigt je Ziel eine Zeichnung, den Pfadnamen und einen Satz ohne Fachwörter. „Erst mal ausprobieren“ gilt ohne Tipp und führt zu Dur oder Moll (`WELCOME_FIRST_EXERCISE`). Zeichnungen für Einstieg, Ziele und Klänge: `WELCOME_ART` (js/welcome-blocks.js), eingesetzt über `data-welcome-art` und `showWelcomeArt`. Die Zeichnungen sachlich halten (keine Gesichter, kein Spielzeug außer bei „Ein Kind möchte üben“, ruhige Farbflächen), die App richtet sich nicht nur an Kinder. Der Lauschebär steht nur am Anfang, beim ersten Klang und bei der Begrüßung (Wunsch des Nutzers vom 31.12.2026: nicht zu viel Lauschebär).
- **„Hörst du den Unterschied?“** (`js/welcome-blocks.js`, Lazy-Modul `welcome-blocks`): vier Karten mit je zwei Klängen (`WELCOME_BLOCK_SOUNDS`) und Zeichnungen. Je Karte nur eine Frage, das Fachwort steht klein daneben. Den Unterschied erklären Bild und Klang, keine Sätze (Wunsch des Nutzers nach einem Test mit einer Person ohne Musikkenntnisse, 31.12.2026). Spielt nur auf Tipp, zählt nicht mit. `stopWelcomeSounds()` (js/onboarding.js) beendet beim Verlassen alle Hörbeispiele des Assistenten.
- **Begrüßungsmusik** (`js/welcome-music.js`, Schalter `WELCOME_MUSIC_ENABLED`): „Aus einem Ton“ auf dem letzten Bildschirm, vom Nutzer nach Hörprobe gewählt. Noten und Vortrag nur nach neuer Hörprobe ändern (`PERFORMANCE_TOOLS` teilt sie mit der Schlussmusik, Klang über `audioEngine.playClosingMusic`). Sie muss verklungen sein, bevor der Balken (`WELCOME_AUTO_ADVANCE_MS`, gleich lang wie `welcomeAutoProgress` im CSS) zur Startseite wechselt. Musik und Balken beginnen gemeinsam (`startWelcomeGreeting`) und warten höchstens 1,5 s auf die Instrumente, die `prepareWelcomeMusic` ab dem zweiten Schritt lädt. Jedes Verlassen des Schritts blendet sie weich aus.

## Rückkehr nach einer Pause

- `js/home-return.js` (Schalter `HOME_RETURN_ENABLED`): Ab sieben Tagen ohne Übung (`getLastPracticeDay`, auch ohne Übungsstatistik) begrüßt Lauschebär einmal in der Sprechblase, darunter steht „Drei leichte Aufgaben“ (`#homeReturnBtn`). Nie die Länge der Pause nennen, nie an Verpasstes erinnern.
- `achievements.stats.returnGreetedFor` hält den letzten Übungstag vor der begrüßten Pause fest, nie den Tag des Öffnens. Die Begrüßung endet mit der ersten Aufgabe oder dem nächsten App-Start.

## Eigene Themes

- Einzige Quelle ist `profile.customThemes` (Grundfarben). `lauschebaer_custom_themes_v1` ist nur ein abgeleiteter Darstellungs-Cache (`cssVars`, `isDark`, `metaBg`) für das Inline-Skript im `<head>` und wird beim Laden nicht gelesen (nur von der Migration aus Schema 1).
- Das `<head>`-Skript und `applyCustomThemeCssVars` übernehmen nur Werte, die `isSafeCustomThemeCssVar` erlaubt – beide Regex-Sätze gleich halten (ein Logik-Test vergleicht sie).
- **Kontrastschutz:** `buildDerivedCustomThemeVars` lässt gewählte Farben als Fläche/Icon unverändert, schiebt aber abgeleitete Schrift-Tokens (`--status-*-text`, Neben-/Akzentschrift, `--icon-ink`, `--key-wrong-ink`) per `ensureReadableOn(fg, bgs, 4.5)` Richtung Schwarz/Weiß; Knopf-Tinten über `pickReadableInk`. Neue abgeleitete Schrift-Tokens genauso schützen und in den Logik-Test „Eigene Themes mit Kontrastschutz“ (scripts/tests/profile.test.js) aufnehmen. Der Farb-Editor zeigt das Ergebnis aus `contrastReport` in `#customThemeContrastReport`.

## Übungsstand (`profile.practice`)

- Zuletzt gestartete Übung plus Stufe & Optionen je Übung. `generateExercise()` merkt ihn per `rememberPracticeProgress()` (nicht während Prüfungen und erst ab der ersten geöffneten Übung, `markPracticeStarted()`), `applyPracticeProgressToSettings()` (js/state.js) übernimmt ihn beim Start, nach Profil-Import und – mit `resetMissing` – beim Konto-Zurücksetzen.
- Erlaubte Schlüssel und Werte stehen in `PRACTICE_LEVEL_KEYS` / `PRACTICE_OPTION_RULES` (js/profile-schema.js, Stufen-Obergrenzen aus `MIX_MODE_CATALOG`). Neue Übungs-Einstellungen, die einen Neustart überdauern sollen, dort eintragen.

## Fortschritt & Statistik

- Stufen-Stand `profile.levelStats` (`recordPracticeNodeResult`, meldet jeden Wechsel an `noteLevelChange`, js/stage-moments.js), Stufen-Marker geübt/sicher/„Als Nächstes“ (`markExerciseNodeProgress`, Schwelle `NODE_MASTERED_*`) in js/categories.js. Tageswerte über `getLevelStatsDay` (lokaler Tag als Integer).
- Übe-Überblick (js/practice-insights.js, `#spaceOverviewCard`): Monatskalender aus `practiceDays`; die Farbstufe kommt aus der **aktiven Übezeit** `practiceDaySeconds` (mittel ab 10, voll ab 20 Min., `PRACTICE_CALENDAR_TIME_LEVELS_SEC`; ältere Tage ohne Zeit über `practiceDayCounts` mit 60/120 Aufgaben). Gemessen wird nur in `PRACTICE_TIME_VIEWS` (Übung inkl. Prüfung, Einsingen): Lebenszeichen sind Tipp/Taste (app.js), MIDI-Ton und gelöste Aufgabe, je Lücke höchstens `PRACTICE_TIME_MAX_GAP_MS`; gespeichert gesammelt über das Event `practice-time`. Die Schwellen werden bewusst nirgends angezeigt (Legende nur „wenig … viel“). `bestPracticeDaySeconds` trägt die Zeit-Meilensteine `day-time-15/30`. Daneben flexibles Wochenziel `profile.weeklyGoalDays` (0 oder 2–7, `getCurrentWeekPracticeStats`), Schalter „Fortschrittshinweise“ (`profile.showProgressHints`).
- Meilensteine, Musiker-Titel & Bonus-Themes in `state.profile.achievements` (js/achievements.js, Texte in [i18n/achievements.js](../../i18n/achievements.js)).
  - **Können statt Menge** (Liste vom Nutzer am 22.12.2026 freigegeben): Meilensteine einzelner Übungen hängen an sicheren Stufen aus `profile.levelStats`, nicht an gelösten Aufgaben. `getMasteredLevels()` liest sie, `getValue(stats, levels)` bekommt sie übergeben. Kadenzposition, Tonart-Gruppe und Melodie-Stil sind Varianten derselben Stufe und zählen einmal. Neue Übungen brauchen keinen eigenen Meilenstein, `mastered-first/-five/-areas/-lasting` decken sie mit ab.
  - **Fleiß** bleibt bei Übungstagen, 15 und 30 Minuten sowie 250 und 1.000 Aufgaben. Keine längeren Sitzungen belohnen.
  - **Nichts geht verloren:** Auslaufende tragen `retired: true` und bleiben im Katalog, sichtbar nur für alle, die sie haben (`getVisibleAchievements`). Bekommt ein Titel eine neue Bedingung, sichert eine Migration ihn in `achievements.keptTitles`.
  - **Hinweis:** Er kommt nach dem Moment auf der Bühne (`afterStageMoment`) und wartet auf sichtbare Hinweise (`queueAppToast`). Nach einem Update nennt ihn der App-Start einmal gebündelt.
- **Dev-Profil zum Testen:** [dev/lauscher-dev-profile.json](../../dev/lauscher-dev-profile.json) ist eine normale Sicherung mit allen Meilensteinen (also allen Bonus-Themes & Titeln); in der App über „Profil laden“ einspielen. Erzeugt von `python3 scripts/build-dev-profile.py` (IDs aus js/achievements.js) – nach neuen Meilensteinen neu erzeugen, ein Logik-Test meldet veraltete Dateien. Es gibt bewusst keinen versteckten Freischalt-Weg in der App.
- Gemerkte Übungen (`profile.savedExercises`) und Übe-Mixe (`profile.mixes`, Schritte mit Aufgabenanzahl oder Minuten) in js/practice-mix.js.

## Freiwillige Übungsstatistik (js/practice-stats.js)

- Standard aus (Datenschutz-Entscheidung). Nur bei `isPracticeStatsEnabled()` schreiben die Funktionen in js/achievements.js die Felder aus `PRACTICE_STATS_FIELDS` (Übungstage, Tageswerte, Übezeit, Summe der Aufgaben und Tagesrunden). Neue Felder, die festhalten, wann oder wie viel geübt wurde, dort eintragen, in der schreibenden Funktion sperren, in legal.js beschreiben. Ein Logik-Test prüft jede Schreibstelle.
- **Lernfortschritt läuft immer weiter**, darf aber kein Ersatz-Zähler werden: `levelStats` zählt Aufgaben nur bis `LEVEL_STATS_COUNT_GOAL` und Tage nur bis `NODE_MASTERED_MIN_DAYS`, Könnens-Zähler nur bis `SKILL_COUNTER_GOALS` (`countUpToGoal`). Neue Zähler genauso deckeln. Auch mit Statistik gilt der Deckel.
- **Entscheidung je Gerät** (`"on"`/`"off"`, ohne Eintrag aus), nie im Profil oder Export. Import ändert sie nicht; ist sie aus, entfernt `commitProfileImport` die Statistik, außer der Schalter im Lade-Fenster ist an. Die native Kopie trägt nur ein „off“ weiter. Profil-Reset schaltet aus, App-Reset vergisst die Entscheidung.
- **Nie nachtragen:** Übungstage und Summen nicht aus Prüfungen, `levelStats` oder Meilensteinen ableiten.
- **Ansichten bei „aus“:** Kalender nur mit alten Daten, kein Wochenziel und keine Wochenleiste, offene Meilensteine mit `needsStats: true` ausgeblendet, erreichte bleiben. Tage ohne Daten heißen „Kein Eintrag“. Hinweis `#homePracticeStatsNotice` nur ohne Entscheidung und mit gespeichertem Profil, jede Antwort beendet ihn für immer.
- **Löschen:** `deletePracticeStats` sofort mit „Rückgängig“, kürzt alte Zähler auf den Deckel und bereinigt auch die Kopie eines beschädigten Profils. Tests mit Statistik: `t.test(name, { practiceStats: true }, …)`.

## Safari-Speicher

- **Web-Version als App** (js/app-install.js): Safari löscht die Daten installierter Web-Apps nicht nach 7 Tagen, trennt ihren Speicher aber vom Browser ([WebKit](https://webkit.org/tracking-prevention/)). Die Anleitung beginnt dort deshalb mit „Sicherung speichern“, sobald es Fortschritt gibt. Chrome, Edge und Firefox teilen den Speicher. Firefox installiert am Computer nur unter Windows selbst ([Mozilla](https://support.mozilla.org/en-US/kb/web-apps-firefox-windows), `FIREFOX_WINDOWS_INSTALL_VERSION`), auf Mac und Linux verweist die Anleitung auf Chrome oder Edge. Die Frage `#appInstallBackdrop` kommt nach `APP_INSTALL_MIN_SOLVED` gelösten Aufgaben auf der Startseite, höchstens zweimal, nie am Computer, in eingebetteten Browsern, im Entdecker-Modus, auf der alten Adresse oder in der installierten App. Merker `lauschebaer_app_install_v1`, nicht in der Sicherung. `lauscher.app/#app` öffnet die Anleitung direkt. Safari versteckt „Teilen“ je Version woanders (`getAppInstallShareStep`), bei neuen iOS-Versionen prüfen.
- Safari löscht `localStorage` von Seiten, die 7 Tage nicht geöffnet wurden. `initStoragePersistence()` (js/profile.js) ruft `navigator.storage.persist()` auf (nicht in Firefox, dort käme ein Dialog) und zeigt in Safari auf iOS (nicht als Home-Bildschirm-App) den Hinweis `#spaceStorageHint`.
