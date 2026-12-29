---
paths:
  - "js/catalogs.js"
  - "js/generators.js"
  - "js/exercises.js"
  - "js/playback.js"
  - "js/exam.js"
  - "js/exam-setup.js"
  - "js/exam-review.js"
  - "js/categories.js"
  - "js/categories-progress.js"
  - "js/categories-intervals.js"
  - "js/categories-quickmix.js"
  - "js/practice-insights.js"
  - "js/practice-mix.js"
  - "js/explorer.js"
  - "js/homework.js"
  - "js/settings-share.js"
  - "js/knowledge-bridge.js"
  - "js/why-sound.js"
  - "js/tutorial.js"
  - "js/tutorial-recipes.js"
  - "js/interval-help.js"
  - "js/midi-play.js"
  - "js/jazz-harmony.js"
  - "js/jazz-phrases.js"
  - "js/jazz-progressions.js"
  - "js/jazz-voicings.js"
  - "js/modulation.js"
  - "js/phrase-listening.js"
  - "js/voice-listening.js"
  - "js/notation-intervals.js"
  - "js/notation-terms.js"
  - "js/notation-theory.js"
  - "js/music-utils.js"
---

# Übungsmodi, Generatoren & Übe-Funktionen

Die Kurz-Checkliste für neue Modi steht in [architecture.md](architecture.md). Siehe auch [Tagesrunde und Lernpfade](learning-paths.md) sowie die spezialisierten Teilregeln: [Klingende Antwort & Bühnen-Momente](exercise-moments.md), [Tabulatur-Übungen](exercise-tablature.md), [Sing-, Intonations- & Studio-Übungen](exercise-sing-audio.md), [Rhythmus-, Gehör- & Diktat-Übungen](exercise-rhythm-dictation.md) und [MIDI-Spielübungen](native-apps.md).

## EXERCISE_MODE_REGISTRY (js/catalogs.js)

- Jeder Modus steht genau einmal in der Registry mit `category`, `kind` (`mix` / Sing- / MIDI-Übung), `levelSettingKey`, `practiceNodeLevelKey`, `levels`, `supportsBpm`, `explorerMaxLevel` (`null` = im Entdecker-Modus ausgeblendet) und `dailyRoundLevels` (`null` = nicht in der Tagesrunde).
- Daraus abgeleitet: `MIX_MODE_CATALOG`, `SING_MATCH_MODE_CATALOG`, `MIDI_PLAY_MODE_CATALOG`, `MODE_CATEGORY_MAP`, `PRACTICE_LEVEL_KEYS`, `PRACTICE_NODE_LEVEL_SETTING`, `EXPLORER_MODE_POLICY.maxLevelsByMode` und `DAILY_ROUND_MODE_LEVELS`. Ein Logik-Test prüft die Registry gegen alle abgeleiteten Kataloge. Die Registry ist eingefroren – Schreibzugriffe werfen (`"use strict"`).
- **Einstiegsstufe (`entryLevel`):** eine Stufe, die im Lernweg vor Stufe 1 liegt, aber eine angehängte Nummer trägt, damit gespeicherter Fortschritt, Mixe und Links ihre Stufe behalten (bisher `CHORD_ENTRY_LEVEL` = 6, „Dur oder Moll“). `levels` und `dailyRoundLevels` stehen in Lernreihenfolge, die Nummer erscheint nirgends („Einstieg (…)“ statt „Stufe 6“). Stufen nie mit `<`/`<=` vergleichen, sondern über `isExerciseEntryLevel`, `isLevelWithinExplorerLimit` und `doesPracticeNodeCover`.
- Stufe & BPM-Fähigkeit nie per eigener `if (mode === …)`-Kette ermitteln, sondern über `getExerciseModeCurrentLevel(mode, settings)`, `getExerciseModeLevelSettingKey` und `doesExerciseModeSupportBpm`.
- **Entkoppelte Modus-Hooks (`registerExerciseMode(modeOrModes, handlers)`, js/catalogs.js):** Neue (und ausgelagerte) Übungsmodi registrieren ihre Verhaltens-Hooks direkt in ihrer eigenen Datei `js/<modus>.js` statt über `generators.js`, `playback.js`, `exercises.js`, `exercise-stage.js`, `practice-insights.js`, `tutorial.js` & `tutorial-recipes.js` verstreut zu werden. Erlaubte Hooks (`EXERCISE_MODE_HOOK_NAMES`): `generate`, `resolveKey`, `play`, `playCompare`, `successEcho`, `render`, `renderAnswer`, `syncHeader`, `evaluate`, `playReference`, `referenceButtonLabel`, `focusScope`, `tutorialGroup`, `tutorialMeta`, `tutorialRecipe`, `streakScope`, `refreshLabels`, `usesMinorKeySignature`, `levelLabel`. Unbekannte Modi oder Hook-Namen werfen sofort beim Laden; historische Aufgabentyp-Aliase (`cadence-ending` → `cadence-endings`) löst `getExerciseModeHandlers()` über `EXERCISE_TYPE_MODE_ALIASES` auf. Vorbilder: `js/intonation.js`, `js/soundstage.js`, `js/modulation.js`, `js/phrase-listening.js`. Prüfungs-Auswertung in `js/exam.js` nur bei eigener Antwort-UI; Texte per DE+EN-first (`scripts/i18n-batch.py`), Layout per Smoke-Test.

## Wiederholen von Fehlern (js/generators.js, oben)

- **Sitzungs-Gedächtnis** (nur im Arbeitsspeicher, bei nur zwei Antworten ohne Wartezeit und ohne Einstreuen, sonst wäre die nächste Lösung vorhersehbar): bringt Verwechseltes nach 2–3 Aufgaben zurück, nach jedem Treffer mit wachsendem Abstand (5–8, dann 8–11), bis es 2× (mehrfach Verwechseltes 3×) auf Anhieb sitzt; die fälschlich gewählte Antwort kommt als Kontrast einmal mit.
- **Schwächen-Gewichte** (`profile.reviewWeights`, `{ scope: { key: [gewicht, tag] } }`, Prüfung in `sanitizeReviewWeights`, Halbwertszeit 4 Tage): Die normale Zufallsauswahl zieht schwierige Elemente über Neustarts hinweg etwas häufiger (`pickWeightedReviewItem`).
- Beides nur beim Üben, nie in Prüfungen und nicht im Nur-Hören-Modus.
- Neue Übungen mit festem Antwort-Pool: `reviewScope`/`reviewKey` am Aufgabenobjekt setzen, Ziel über `pickTargetKeyWithSessionReview` (oder `pickSessionReviewKey` + `filterCoolingSessionReviewKeys` + `pickWeightedReviewItem`) wählen und die Antwort per `noteSessionReviewAnswer(ex, isCorrect, chosenReviewKey)` melden.
- **„Gerade knifflig“ & Vergleichs-Drill** (js/practice-insights.js): aus `profile.reviewConfusions` (`getTrickySpots`, Startseite `#homeTrickyHint`); der Drill (`state.focusDrill`) greift über `pickFocusDrillKey` in `pickSessionReviewKey` und endet nach `FOCUS_DRILL_TASKS` gelösten Aufgaben.

## Vergleich nach Fehlern (js/playback.js)

- `playWrongAnswerCompareSide(side)` spielt eine Seite des Hörpaars und **liefert ihre Klangdauer in ms** (0 = nichts gespielt). Der Hook `playCompare(ex, diag, side)` muss sie ebenfalls zurückgeben, sonst bleibt der automatische Vergleich nach der eigenen Wahl stehen.
- „Vergleich nach Fehlern abspielen“ (`settings.playWrongAnswerCompare`, Darstellungs-Einstellungen, anfangs aus): `autoPlayWrongAnswerCompare` spielt erst die eigene Wahl, dann den gesuchten Klang. Nur im Fehlerzweig von `handleDefaultAnswer`, nie in Prüfungen, Demos oder stumm. Jeder Abbruch läuft über `playbackId` oder `_playRequestGen`. Eine laufende Schleife („Wiederholen“) geht danach weiter.

## Rückmeldung nach einem Fehler

- Ein Kopf für alle Übungen: `tr("NOCH NICHT GANZ", "NOT QUITE")`, darunter `wrongAnswerText(antwort)` („Cis ist es nicht“). Keine eigenen Varianten wie „Knapp daneben“, ein Wächter in guards-i18n prüft das. Prüfungen dürfen mit Position beginnen („SCHLAG 2 VON 4 • NOCH NICHT“).
- Die dritte Zeile nennt in einem kurzen Satz den nächsten Schritt, nie die Lösung: Notenlesen `getNotationAnchorText` (Weg von der Schlüssellinie, dazu `markedLineStep` im Notenbild), Klopfen `getRhythmTapHint(diagnoseRhythmTaps(…))`, Hörfragen und Schlüsse `auralMistakeHint`.

## Entdecker-Modus (js/explorer.js)

- Für Kinder & Musik-Einsteiger: `data-explorer-mode="1"`, `data-explorer-hide="1"`, `EXPLORER_MODE_POLICY`; kurze 10-Fragen-Prüfungen mit Sofort-Feedback; optionale 4-stellige Eltern-/Lehrkraft-PIN (`#explorerPinBackdrop`, gehasht in `lauschebaer_visual_prefs_v1`).
- js/interval-help.js liefert Abstandshilfen (Halbtöne/Tasten/Bünde, Mini-Klaviatur/-Griffbrett) und Klartext-Fragen im Entdecker-Modus.

## Wissen ↔ Übung (js/knowledge-bridge.js, js/why-sound.js)

- Knopf „Warum? (mit Lösung)“ (`#btnWhySound`) in der Feedback-Karte nach falscher Antwort öffnet `#whySoundBackdrop` mit gesuchter Antwort & eigener Wahl (Wissenstexte & Hörbeispiele über `bindKnowledgeAudioButtons`) für Intervalle, Akkordtypen, Umkehrungen, Modi, Kadenzen, Taktart, Groove, Rhythmus-Diktat, Frequenzen, Stereobild & Solfège (`getWhySoundKind`, Vergleichspaar aus `getWhySoundPick`); Kapitel-Link mit `returnView: "exercise"` (nicht in der Tagesrunde).
- Übungen ohne Hörpaar-Karte (Solfège, Rhythmus-Diktat, Stereobild) melden den Fehler mit `noteWhySoundPick(ex, { targetKey, chosenKey, … })` und räumen ihn mit `clearWhySoundPick(ex)` weg. Der Knopf steht dann in der Referenz-Zeile (`#whySoundRefBtn`).
- Karten mit `hasExample: true` spielt `playWhySoundExample` in Lage, Tempo und Klang der Aufgabe. Akkorde und Töne laufen über `playStep` ohne eigene Lautstärke bzw. über `scheduleSolfegeResolution`, damit die Phrasierung wie in der Übung greift. Schlagzeug und Vergleichsklänge (Sinus, Rauschen, Stereobild) bleiben unverändert.
- Umgekehrt hängt `appendKnowledgeTrainEarCta` „Jetzt im Gehör trainieren ▶“ an Wissensmodule & Artikel (`KNOWLEDGE_REF_TRAIN_CATEGORY` / `KNOWLEDGE_ARTICLE_TRAIN_CATEGORY`); Knöpfe mit `data-train-ear-category` (auch „Direkt weiterüben“ in Werkzeugen) öffnen die Kategorie.

## Hausaufgaben-Links (js/homework.js)

- Serverlose Links `#hw=…` / `#mix=…`, reiner Offline-QR-Code-SVG-Generator (ISO/IEC 18004, ECC M, V1–V10), Teilen-Dialog `#homeworkShareBackdrop`, Schüler-Startkarte `#homeworkStartBackdrop`.
- Der Start (`applyHomeworkConfigAndLaunch`) übernimmt die Übung über `applyFullExerciseConfigToState` wie gemerkte Übungen, Mixe und Lernpfade. Neue Optionen nur dort und in `sanitizeExerciseConfig` ergänzen, nie im Startweg der Hausaufgaben.

## Einstellungen teilen (js/settings-share.js)

- Link `#set=…` als dritte Nutzlast `{ kind: "settings", values, title? }` neben Hausaufgabe und Mix. QR-Code, Teilen-Dialog und Lesen kommen aus js/homework.js. Bewusst keine eigenen Vorlagen in der App.
- `SHARED_SETTINGS_FIELDS` legt Kürzel und Werte fest. Kürzel nie umbenennen oder neu vergeben, sie stehen in verschickten Links. Neue Einstellung: dort, in `readCurrentSharedSettings`, `applySharedSettings` und `SHARED_PROFILE_KEYS`/`SHARED_APP_SETTING_KEYS` (Rückgängig) ergänzen. Der längste Link bleibt bei höchstens 213 Byte (Test).
- Nie in den Link: Name, PIN, Übungsstand, Ergebnisse, Statistik, Sprache, Farbschema, Geräte-Einstellungen. Was fehlt, bleibt beim Empfänger unverändert.
- Übernehmen immer erst nach der Karte `#settingsReceiveBackdrop` (nennt nur Änderungen, Eltern-PIN davor, `showUndoToast` danach). Beim ersten Start zeigt der Willkommens-Assistent stattdessen `welcomeStepShared` und lässt Profil und Einstieg aus.
- „Link einfügen“ (`parseSharedLinkText`) nimmt auch Hausaufgaben und ganze Nachrichten, weil gescannte Links im Browser statt in der installierten App landen.
- Öffnet sich eine Karte aus der Adresse, wird der Hash sofort geleert. Sonst öffnet `history.back()` sie beim Schließen erneut.

## Tutorials (js/tutorial.js, js/tutorial-recipes.js)

- Interaktive Vormach-Tutorials pro Übungsmechanik (`#exerciseTutorialBackdrop`, `openExerciseTutorialIntro`). Ein offenes Tutorial (`inset: -4px`) erhöht `scrollHeight` um 4 px – vor Layout-Messungen schließen. Gesehene Gruppen stehen in `profile.seenTutorials` (Grenze `SEEN_TUTORIALS_MAX`, muss über der Zahl der Gruppen liegen). Wer Karte (`#exerciseTutorialCard`) oder Kasten (`#stageTutorialCoach`) neu zeichnet oder schließt, umschließt das mit `const restoreFocus = rememberTutorialFocus()` … `restoreFocus()`, sonst geht der Tastaturfokus verloren.
