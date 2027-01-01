---
paths:
  - "scripts/context.py"
  - "scripts/build-map.py"
  - "CODEBASE_MAP.md"
---

# Architektur & Dateikarte

Alle Dateien sind klassische globale Skripte mit gemeinsamem Scope; [index.html](../../index.html) lädt sie in fester Reihenfolge (neue Dateien hinter ihre Abhängigkeiten setzen). Große Dateien nie komplett einlesen, sondern per `grep -n` gezielt suchen.

## Quellensuche

[context.py](../../scripts/context.py) durchsucht den aktuellen Git-Arbeitsbaum einschließlich neuer, nicht ignorierter Dateien. Die [Zeilenkarte](../../CODEBASE_MAP.md) bleibt die kompakte Gesamtübersicht.

- `--file js/learning-paths.js` zeigt erkannte JS-Deklarationen, bei CSS Abschnitte und bei HTML Hauptcontainer. `--symbol getLearningPathProgress` sucht JS-Verweise und hebt Definitionen gemäß Map hervor. Der reguläre Ausdruck erkennt keine beliebigen JS-Konstrukte.
- `--mode notation-melody-entry` sucht die ID als JS-String (`--mode list` listet alle Modi). Für indirekte Aufrufe mit `--symbol` weitersuchen. `--selector .account-switch` sucht in CSS, `--search spaceAchievementsSwitch` wörtlich in Textdateien (`--regex` für reguläre Ausdrücke). Testzuordnungen sind dateibasiert.
- `--changed` und `--diff` vergleichen mit HEAD, neue Dateien stehen separat. `--commit REF` vergleicht mit dem ersten Elterncommit. Umbenennungen erscheinen als Löschung und Neuanlage.
- Textsuche zeigt zuerst je einen Treffer pro Datei, App-Quellen vor Tests, Doku und Sprachdaten. Mit `--path js` oder `--path .claude/rules` eingrenzen (wiederholbar). Standardmäßig 8 Texttreffer, 12 CSS-Treffer, sonst 24 Zeilen.
- `--limit N` ändert die Zeilenzahl pro Block. `--full` hebt Kürzungen auf, `--include-generated` schaltet zusätzlich erzeugte Dateien frei. Vollständige Git-Übersicht separat prüfen.
- `--rules PFAD…` ermittelt passende Regeln aus den `paths:`-Angaben von `.claude/rules/*.md` (bei größerem Umfang als kompaktes Abschnittsverzeichnis, `--full` für den Volltext ohne Frontmatter). `--topic NAME…` lädt gezielt eine Regeldatei oder einzelne `##`-Abschnitte (z. B. `ui-themes#themes`, `testing#browser-smoke-tests`, `exercise-modes#registry`); `--topics` zeigt alle verfügbaren Themennamen. `--file`, `--symbol`, `--mode`, `--selector` und `--changed` nennen passende Regeldateien direkt mit.

## Basis

- [audio.js](../../audio.js) + `js/audio-voices.js`, `js/audio-demos.js`, `js/audio-studio.js`: WebAudio-Engine (`AudioEngine`, Sampler, Synth-Rückfall, Demos/Einsingen, Produktion/Studio-Mix/Bordun, Hall, Limiter), lädt Samples aus `window.EARLAB_SAMPLE_PACKS`.
- [i18n.js](../../i18n.js) + `i18n/*.js` → `i18n/dist/lang-*.js`: Übersetzungs-Engine (`tr`, `tf`) und Quellen.
- [knowledge.js](../../knowledge.js) enthält die gemeinsamen Renderer und den Sprachlader. [knowledge/](../../knowledge/) enthält die thematischen Quellen. [scripts/build-knowledge.py](../../scripts/build-knowledge.py) erzeugt daraus `knowledge/dist/knowledge-*.js` (committet, nie von Hand bearbeiten). Die Runtime lädt vor DE und EN, die 19 weiteren Pakete folgen bei Bedarf. Alle registrieren sich über `registerKnowledgeBundle`. Details zum [Quellformat und Batch](i18n.md#wissensquellen).
- [version.js](../../version.js): Version & Build-Nummer. [legal.js](../../legal.js): Rechtstexte (`LAUSCHER_LEGAL_DOCS`, DE maßgeblich + EN; angezeigt in `#aboutLegalPane`, `privacy.html`, `terms.html`, `licenses.html`).
- [css/](../../css/) enthält die Stylesheets in der Ladereihenfolge aus [index.html](../../index.html). [CODEBASE_MAP.md](../../CODEBASE_MAP.md) nennt die Sektionen je Datei. Themes nutzen CSS-Variablen, `data-theme`/`data-appearance`/`data-lang` und `dir="rtl"` für RTL.
- [app.js](../../app.js): Einstieg (`DOMContentLoaded`-Init, Audio-Unlock, PWA-Registrierung & -Update). Der Start am Dateiende ruft benannte Abschnitte in fester Reihenfolge auf. Neue Knöpfe in den passenden Abschnitt (`init…Controls`), Bereiche mit eigener Datei per `init…()` in `initFeatures()`.

## Kern (`js/`)

- `music-utils.js`: einzige Quelle für Tonnamen (`NOTE_NAMES`, `GERMAN_*`, `INTL_*`), `normalizePitchClass`, `midiToFreq`/`freqToMidi`, `midiToNote`/`noteToMidi`, `midiToGermanNote`, `formatPitchClassDisplay` – neue Tonnamen-Logik hier statt eigener Arrays. HTML immer über `escapeHtml()` escapen.
- `themes-mascot.js`: Maskottchen-Varianten/Bundles, Themes, Visual-Prefs & Custom-Theme-Kontrast.
- `catalogs.js`: Musik-Kataloge, Prüfungen, **`EXERCISE_MODE_REGISTRY`**, Metronom-Werte. `profile-schema.js`: Profil anlegen, prüfen, umstellen (`PROFILE_SCHEMA_VERSION`), laden & speichern. `profile-merge.js`: zwei Profile zusammenführen. `sync-merge.js` + `device-sync.js`: Abgleich zwischen Geräten (Vergleich | Verschlüsselung, Ablauf, Konto-Blatt), Server-Seite `.github/cloudflare/device-sync.js`.
- `instrument-mix.js`: Klangwahl (Mix-Presets im Profil) und wechselndes Instrument je Aufgabe (`getPlaybackMixer`).
- `state.js`: `AppState`, `state`, `audioEngine`, Theme-/Sprach-/Settings-Sync, `applyPracticeProgressToSettings`.
- `session-registry.js`: zentrale Audio- & Sitzungs-Registry (`registerAudioSession`, `stopRegisteredAudioSessions`, `hasActiveRegisteredSession`, `getRegisteredAudioSessions`) für Hintergrund-Stopp und PWA-Update-Sperre.
- `screen-wake.js`: Bildschirm anlassen (`keepScreenAwake(wer, true/false)`, eine Sperre für alle, höchstens eine Stunde) für „Nur hören“ und „Heute nur hören“. Der Tuner hat seine eigene.
- `achievements.js`: Meilensteine, Titel & Bonus-Themes. Zum Testen: [dev/lauscher-dev-profile.json](../../dev/lauscher-dev-profile.json) über „Profil laden“ schaltet alles frei (nach neuen Meilensteinen `python3 scripts/build-dev-profile.py`).
- `navigation.js`: Routing (`switchView`), History, Modals (`setModalVisibility`, `MODAL_BACKDROP_IDS`), Popovers (`PILL_POPOVER_PAIRS`, `hasOpenTransientPopover`, `bindOutsideDismiss`), Capacitor-Brücke, Tab-Swipe, Startseiten-Zitate. `lazy-modules.js`: Nachladen (`LAZY_MODULE_SPECS`, `ensureLazyModuleLoaded`). `about-window.js`: Über-Fenster mit Neuigkeiten, Rechtstexten, Kontakt & Teilen.
- `a11y-focus.js`: Seitenwechsel (Fenstertitel, Fokus am Seitenanfang), Fokus-Wächter beim Neuaufbau, Tasten für Aufklapplisten, Sprunglink, abschaltbare Einzeltasten, `setToggleActive`, `nameWithVisibleText`.
- `profile.js` + `profile-dropdowns.js`, `custom-theme-editor.js`, `profile-backup.js`: Mixer-Sync, Home-Schnellmix, Konto, eigene Dropdowns, Farb-Editor, Toasts (`showUndoToast`), Profil-Sicherung & Reset.
- `categories.js` + `categories-progress.js`, `categories-intervals.js`, `categories-notation.js`, `categories-quickmix.js`: Kategorie-Seiten (`#viewCategory`, `CATEGORY_PAGE_BUILDERS`), Stufen-Fortschritt (`profile.levelStats`) & Reset, Schnellstart („Als Nächstes“), Kategorie-Hilfen.
- `generators.js`: Übungs-Generatoren (`generateExercise`). `review-memory.js`: Fehler in der Sitzung wiederholen, Schwächen-Gewichte. `root-choice.js`: Grundton-Wahl & Automatik. `notation-generators.js`: Aufgaben zum Notenlesen, Akkorden in Noten, Symbolen und Notentheorie.
- `exercises.js`: Übungs-UI, Klaviaturen, Antwort-Kacheln, `renderUI`. `melody-staff.js`: Melodie & Solfège im Notensystem. `sing-along.js`: Mitsingen & Summ-Pause. `glass-controls.js`: Füllstand und Ziehen der Regler. `exercise-stage.js`: feste Übungshöhe (`fitExerciseLayout`), Bühne, Maskottchen, Streaks, Ansagen, Fokus beim Neuaufbau (`rememberControlFocus`). `exercise-notation.js`: Notenlesen- & Symbol-UI.
- `playback.js`: Auswertung (`handleAnswer`), `playSequence` (`PLAY_SEQUENCE_EXACT_HANDLERS`). `tap-latency.js`: Verzögerung beim Tippen erkennen & einmessen. `rhythm-tap.js`: Rhythmus nachklopfen. `listen-only.js`: „Nur hören“. `musical-moments.js` + `-harmony.js`, `-melody.js`, `-rhythm.js`: klingende Antwort nach richtigen Lösungen (Hook `successEcho`; Intervalle, Kadenzen/Modulation/Modi, Melodien, Rhythmen). `musical-moments-mastery.js`: Musik zu „Sitzt jetzt sicher“. `stage-moments.js`: „Sitzt jetzt sicher“ und „Vorhin verwechselt, jetzt erkannt“ auf der Bühne (`noteLevelChange`, `holdForStageMoment`).
- `notation.js`: Notensystem- & Rhythmus-SVG-Renderer. `notation-terms.js`: Notationssymbole. `notation-intervals.js`, `notation-entry.js`, `notation-chord-entry.js`, `notation-scale-entry.js`, `notation-theory.js`: Notenbau- & Theorie-Notationsübungen. `entry-editor.js`: Gemeinsames der Diktat-Editoren (Takte bearbeiten mit Rückgängig und Ansage, Tasten-Zeilen, Auswahl per Pfeil, ✓/✗-Marken, Mixer-Hinweise). Neue Editoren darauf aufbauen.
- `knowledge-ui.js`: Wissens-Hub, Artikel, Quintenzirkel (`#viewCircle`). `knowledge-demos.js`: alle Hörknöpfe darin (lädt vor `knowledge-ui`). `knowledge-bridge.js`: „Warum?“-Fenster & „Jetzt im Gehör trainieren“. `why-sound.js`: „Warum?“-Karten und Hörbeispiele für Umkehrungen, Rhythmus, Produktion und Solfège.
- `tutorial.js` + `tutorial-recipes.js`: Vormach-Tutorials pro Übungsmechanik. `first-steps.js`: Alltagsworte und Zeichnungen für die Einstiegsstufen. `interval-lesson.js`: Hörlektion für die ersten vier Intervalle. `inner-hearing.js`: „Stell dir die Quinte vor“ (innere Klangvorstellung, ohne Wertung). `interval-help.js`: Intervall-Abstandshilfen. `tempo-display.js`: Tempo-Anzeige in BPM oder „langsam … schnell“. `haptics.js`: optionale Antwort-Haptik (Android/iOS). `icons.js`: Vektor-Icons. `mascot-fx.js`: Maskottchen-Effekte.

## Übungsarten & Übe-Funktionen (`js/`)

- `sing-match.js` + `pitch-capture.js`: Nachsing-Übungen „… treffen“ mit Mikrofon. `soundstage.js`: Stereobild & Panorama. `intonation.js`: Intonations-Trainer. `modulation.js`: Modulation. `phrase-listening.js`: Melodie-Fehler & musikalische Merkmale. `melody-chords.js`: „Welcher Akkord passt?“ (Melodien, passende Akkorde aus den Tönen des Takts, Begleitung). `midi.js` + `midi-play.js`: MIDI-Eingabe & Spielübungen.
- `exam.js` + `exam-setup.js`, `exam-review.js`: Prüfungsmodus (Setup/Presets, Ablauf & `sessionStorage`, Ergebnis/Nachhören/Verlauf). `daily-round.js`: Tagesrunde. `app-install.js`: Web-Version als App (Frage, Anleitung, Eintrag im Über). `home-return.js`: Begrüßung und drei leichte Aufgaben nach einer langen Pause. `musical-encore.js`: Zugabe, `ending-quiz.js`: dort letzten Akkord oder erste Terz selbst heraushören. `closing-music*.js`: Schlussmusik nach Runde und Mix. `listening-pause*.js`: Hörpausen in der Runde und „Heute nur hören“. `welcome-music.js`: Begrüßungsmusik am Ende der Einführung. `practice-mix.js`: gemerkte Übungen & Übe-Mixe. `web-move.js`: Umzug nach lauscher.app (Fortschritt übergeben). `learning-paths.js`: Lernpfade (`LEARNING_PATHS`, Fortschritt nur abgeleitet). `path-check.js`: Kurztest je Lernpfad-Etappe. `path-marks.js`: Fenster „So bekommst du Häkchen“. `practice-stats.js`: freiwillige Übungsstatistik (Entscheidung, Sperre, Löschen). `practice-insights.js`: Übe-Kalender, Wochenziel, „Gerade knifflig“ & Vergleichs-Drill. `listening-aid.js`: Hörhilfe für Dur und Moll nach wiederholten Verwechslungen. `major-minor-break.js`: einmaliger Rat, bei vielen Fehlern erst Melodien oder Rhythmus zu üben. `answer-selection.js`: Pille „Auswahl“, nur selbst gewählte Antworten üben. `homework.js`: Hausaufgaben-Links & QR-Code. `lesson-card.js`: Karte „Für deine Stunde“ nach einer Hausaufgabe. `settings-share.js`: Einstellungen teilen und übernehmen (`#set=…`), „Link einfügen“. `explorer.js`: Entdecker-Modus. `reminders.js`: lokale Übe-Erinnerungen (nur native App). `onboarding.js`: Willkommens-Assistent & Startbildschirm (`#welcomeOnboarding`, `#startupSplash`).

## Werkzeuge (`js/`)

- `warmup.js` (Einsingen), `metronome.js`, `tuner.js` + `tuner-dsp.js`, `freeplay.js` (Klang-Labor), `fretboard.js` (Griffbrett) + `tablature.js` (Tab-Zeichner `buildTabSVG` mit Rhythmus und Spielzeichen, `describeTab`, `playTab`, `TAB_INSTRUMENTS`, auch für das Wissensmodul „Tabulatur“, Farben und Zustände in `css/tablature.css`), `piano-guide.js` (Klaviatur, nach einem Wechsel zwischen Dur und Moll „Vorher“ und „Jetzt“ mit markiertem Ton), `drone.js` (Bordun & Stimmton), `nashville.js` (Nashville-Zahlen + Tonarten-Helfer), `capo.js` (Kapodaster), `transpose.js` (transponierende Instrumente), `rhythm-wheel.js` (Rhythmus-Rad im Wissen).

## Navigation & neuer Übungsmodus

- **Navigation:** untere Leiste `#bottomNav` mit Übungen (`home`) | Werkzeuge (`tools`) | Wissen (`knowledge`) | Konto (`space`). Themes wählt man nur in den App-Einstellungen.
- **Neuer Übungsmodus – Kurz-Checkliste** (Details in [exercise-modes.md](exercise-modes.md) sowie `exercise-{moments,tablature,sing-audio,rhythm-dictation}.md`):
  1. Genau ein Metadaten-Eintrag in `EXERCISE_MODE_REGISTRY` (`js/catalogs.js`); Stufe & BPM nur über `getExerciseModeCurrentLevel` / `getExerciseModeLevelSettingKey` / `doesExerciseModeSupportBpm` abfragen.
  2. Eigene Datei `js/<modus>.js` (in `index.html` eintragen) mit `registerExerciseMode(modeId, { generate, resolveKey, play, playCompare, successEcho, render, renderAnswer, syncHeader, evaluate, playReference, referenceButtonLabel, focusScope, tutorialGroup, tutorialMeta, tutorialRecipe, streakScope, refreshLabels, usesMinorKeySignature, levelLabel })` – die Core-Dateien (`generators.js`, `playback.js`, `exercises.js`, `practice-insights.js`, `tutorial.js`) müssen dadurch nicht mehr angepasst werden. Der Architektur-Wächter prüft dies für neue Modi automatisch (`guards-architecture.test.js`).
  3. Kategorieseite (`js/categories.js` bzw. `js/categories-notation.js`) + Texte zunächst DE + EN (Batch-Übersetzung nach Rückfrage per `scripts/i18n-batch.py`), Layout per Smoke-Test prüfen.

Repo `github.com/jbkstr/lauscher` im lokalen Ordner `projekt-lauschebear`. Ein Push auf main veröffentlicht auf `https://lauscher.app` (Hauptadresse), vorerst auch auf der alten Adresse bei GitHub Pages. Kommentare meist Deutsch, Bezeichner Englisch. CSP gilt für index.html, privacy.html, terms.html und licenses.html.
