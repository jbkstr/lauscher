---
paths:
  - "js/catalogs.js"
  - "js/profile-schema.js"
  - "js/generators.js"
  - "js/review-memory.js"
  - "js/root-choice.js"
  - "js/notation-generators.js"
  - "js/exercises.js"
  - "js/melody-staff.js"
  - "js/sing-along.js"
  - "js/interval-lesson.js"
  - "js/inner-hearing.js"
  - "js/listening-aid.js"
  - "js/answer-selection.js"
  - "js/ending-quiz.js"
  - "js/playback.js"
  - "js/tap-latency.js"
  - "js/rhythm-tap.js"
  - "js/listen-only.js"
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
  - "js/first-steps.js"
  - "js/interval-help.js"
  - "js/midi-play.js"
  - "js/jazz-harmony.js"
  - "js/jazz-phrases.js"
  - "js/jazz-progressions.js"
  - "js/jazz-voicings.js"
  - "js/melody-chords.js"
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

## Wiederholen von Fehlern (js/review-memory.js)

- **Sitzungs-Gedächtnis** (nur im Arbeitsspeicher, bei nur zwei Antworten ohne Wartezeit und ohne Einstreuen, sonst wäre die nächste Lösung vorhersehbar): bringt Verwechseltes nach 2–3 Aufgaben zurück, nach jedem Treffer mit wachsendem Abstand (5–8, dann 8–11), bis es 2× (mehrfach Verwechseltes 3×) auf Anhieb sitzt; die fälschlich gewählte Antwort kommt als Kontrast einmal mit.
- **Schwächen-Gewichte** (`profile.reviewWeights`, `{ scope: { key: [gewicht, tag] } }`, Prüfung in `sanitizeReviewWeights`, Halbwertszeit 4 Tage): Die normale Zufallsauswahl zieht schwierige Elemente über Neustarts hinweg etwas häufiger (`pickWeightedReviewItem`).
- Beides nur beim Üben, nie in Prüfungen und nicht im Nur-Hören-Modus.
- Neue Übungen mit festem Antwort-Pool: `reviewScope`/`reviewKey` am Aufgabenobjekt setzen, Ziel über `pickTargetKeyWithSessionReview` (oder `pickSessionReviewKey` + `filterCoolingSessionReviewKeys` + `pickWeightedReviewItem`) wählen und die Antwort per `noteSessionReviewAnswer(ex, isCorrect, chosenReviewKey)` melden. Hörübungen bekommen dazu die eigene Antwort-Auswahl (siehe unten).
- **„Gerade knifflig“ & Vergleichs-Drill** (js/practice-insights.js): aus `profile.reviewConfusions` (`getTrickySpots`, Startseite `#homeTrickyHint`); der Drill (`state.focusDrill`) greift über `pickFocusDrillKey` in `pickSessionReviewKey` und endet nach `FOCUS_DRILL_TASKS` gelösten Aufgaben. In Übungen mit eigener Antwort-Auswahl stehen in den ersten `FOCUS_DRILL_PAIR_TASKS` nur die beiden zur Wahl (`getFocusDrillPairKeys`, `ex.answerSelection` gesetzt, zählt also nicht für „Sitzt sicher“), danach alle. Wer selbst auswählt, beendet den Vergleich. In der Tagesrunde (`silent`) bleibt es bei der ganzen Stufe.
- **Eigene Antwort-Auswahl** (js/answer-selection.js, Pille `#answerSelectionChipBtn`, Fenster `#inlineAnswerSelectionPopover`): in Hörübungen mit mehr als zwei festen Antworten. Der Generator holt seinen Pool über `limitAnswerPool(pool)` und setzt `choices` auf das Ergebnis. Die Aufgabe trägt danach `ex.answerPool` (alle) und `ex.answerSelection` (gewählte oder `null`). Mit Auswahl kommt jede Antwort gleich oft und auch zweimal hintereinander (`isAnswerSelectionDraw`), weder Wartezeit noch Takt oder Lage dürfen die Lösung verraten. Solche Aufgaben zählen nicht für „Sitzt sicher“, haben eine eigene Serie, und ein Treffer baut nur Verwechslungen unter den Gewählten ab. „Nur diese beiden üben“ in „Warum klingt das so?“ setzt dieselbe Auswahl (`practiceAnswerPair`). Nicht in Prüfung, Tagesrunde, Übe-Mix und Entdecker-Modus. Alles nur in `state.answerSelection`, endet beim neuen Öffnen der Übung.
- **Wechselnder Grundton** (js/root-choice.js, `getChordAutoRootKeys`): In `chord-arp-up`, `chord-arp-down` und `interval-chords` heißt `chordRoot` `"0"` „Automatisch“: 5 gelöste Aufgaben nur C, 10 mit C, F und G, danach alle. Gezählt wird aus `levelStats`, die am weitesten geübte Stufe der drei Übungen gilt. Kurztest und wer eine Stufe schon kann: gleich alle. `"C"` ist ein fest gewähltes C. In Umkehrungen und Jazz-Voicings bleibt `"0"` = C. Der Wechsel beginnt erst mit der einmaligen Ankündigung (`canChangeChordRoot`, `profile.chordRootChangeSeen`), danach spielt `playNextExercise` verzögert.
- **Wechselnder Ausgangston** (js/root-choice.js, `getMelodicTaskRootStage`): `interval-melodic` und `interval-melodic-down` folgen denselben Stufen wie die Akkorde (`getAutoRootStage`), mit eigener Zählung über beide Richtungen und eigener Ankündigung (`profile.intervalRootChangeSeen`). Prüfungen, Kurztest und das eigene Training (Stufe 10) nutzen sofort alle Töne, `interval-drone` ebenso. Die Hörlektion (js/interval-lesson.js) richtet sich nach derselben Stufe. Nicht verlängern: Bleibt der Ton zu lange gleich, merkt man sich leicht den zweiten Ton statt des Abstands.
- **Rat bei Dur und Moll** (js/major-minor-break.js, Fenster `#majorMinorBreakBackdrop`): einmal im Einstieg „Dur oder Moll“, wenn von den letzten 20 Aufgaben weniger als 15 auf Anhieb stimmten (`profile.majorMinorBreakSeen`). Nicht in Runde, Mix, Prüfung, Drill oder „Nur hören“ und nie direkt nach der Hörhilfe. Er ändert weder Wertung noch Lernpfad.
- **Hörhilfe** (js/listening-aid.js, Fenster `#listeningAidBackdrop`): je Paar ein Eintrag in `LISTENING_AIDS`. `majorMinor` im Einstieg „Dur oder Moll“ von „Songs nach Gehör“ und „Erstes Instrumentenjahr“, `fourthFifth` auf der Stufe „bis zur Quinte“ von „Musiklehre & Gehör · Grundstufe“. Angebot, wenn in 3 der letzten 6 Aufgaben zu diesem Paar der jeweils andere Klang gewählt wurde (`noteListeningAidMiss`), höchstens einmal je Paar und App-Start. Bei „Gerade knifflig“ mit einem solchen Paar öffnet `openTrickySpot` sie vor dem Drill (Quarte/Quinte nur aufwärts, die Merkhilfe gilt nur dort). Hilfsaufgaben ändern nur den Ausgangston und zählen nirgends mit, alles steht nur in `state.listeningAid*`. Nach einer Antwort kommt sie vor dem Hinweis auf den zweiten Übungstag, nie beides zugleich. Neue Paare brauchen ein eigenes, fachlich geprüftes Hörmerkmal, das auch bei wechselndem Ausgangston hilft.
- **In der Zugabe selbst heraushören** (js/ending-quiz.js, Bereich `#endingQuizPane` im Fenster der Tagesrunde): je Thema der Zugabe ein Eintrag in `ENCORE_QUIZZES` mit eigener Freischaltung. Letzter Akkord in Dur oder Moll nach den gleichzeitigen Dreiklängen auf Stufe 1, kleine oder große Terz am Melodieanfang nach der Stufe „bis zur Quinte“. Keine Wertung, alles nur in `state.ending*`. Neue Phrasen in `ENDING_PHRASES` (Töne relativ zum Grundton des letzten Akkords, davor nie dessen Terzen) und `OPENING_PHRASES` (relativ zum ersten Melodieton, außer dem gefragten Ton nie eine Terz darüber, unter ihm nur eine leere Quinte), je Phrase ein eigener Grundton. Die Tests prüfen das samt Lage, Länge und Überschneidungen. Klang nur mit neuer Hörprobe ändern. Wiedergabe über `playEncoreEvents` (js/musical-encore.js).

## Vergleich nach Fehlern (js/playback.js)

- `playWrongAnswerCompareSide(side)` spielt eine Seite des Hörpaars und **liefert ihre Klangdauer in ms** (0 = nichts gespielt). Der Hook `playCompare(ex, diag, side)` muss sie ebenfalls zurückgeben, sonst bleibt der automatische Vergleich nach der eigenen Wahl stehen.
- „Vergleich nach Fehlern abspielen“ (`settings.playWrongAnswerCompare`, Darstellungs-Einstellungen, anfangs an; ein gespeichertes „aus“ bleibt): `autoPlayWrongAnswerCompare` spielt erst die eigene Wahl, dann den gesuchten Klang. Nur im Fehlerzweig von `handleDefaultAnswer`, nie in Prüfungen, Demos oder stumm und nicht in `WRONG_COMPARE_SILENT_MODES` („Tonleiter erkennen“, „Taktart lesen“ bleiben still). Jeder Abbruch läuft über `playbackId` oder `_playRequestGen`. Eine laufende Schleife („Wiederholen“) geht danach weiter.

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
- Adresse der Links (`getHomeworkShareBaseUrl`): Apps, lokale Server und die alte Web-Adresse `jbkstr.github.io` verschicken `LAUSCHER_WEB_URL` (`lauscher.app`), andere Webadressen sich selbst. Gelesen wird nur der Teil ab `#`, deshalb gelten verteilte Links und QR-Codes beider Adressen. Nie auf eine bestimmte Adresse prüfen.
- Freiwillig dabei: Umfang (`n=` Aufgaben, `min=` Minuten, höchstens `MIX_STEP_MAX_LIMIT`), Hinweis (`h=`, höchstens `HOMEWORK_NOTE_MAX` Zeichen) und `a=1` für „von einer Lehrkraft geteilt“. Kürzel nie umbenennen, sie stehen in verschickten Links. Ältere Links ohne diese Angaben starten wie bisher. Der Hinweis ist fremder Text: nur über `textContent` oder `escapeHtml` ausgeben, keine Links daraus machen.
- Mit Umfang läuft die Aufgabe als Übe-Mix mit einem Schritt (`state.practiceMix.homework`), der eigene Einstellungen danach wiederherstellt.
- **Karte „Für deine Stunde“** (js/lesson-card.js): Nach einer ganz geschafften Hausaufgabe mit Umfang steht sie im Rückblick (`#lessonSummary`), gespeichert wird sie erst mit „Für die Stunde merken“ (eine je Gerät, Zeile `#homeLessonRow`, Fenster `#lessonCardBackdrop`). Nie Datum oder Übezeit aufnehmen, nie ins Profil, in die Sicherung oder in einen Link. „Noch knifflig“ sammelt `noteLessonAnswer` aus `noteSessionReviewAnswer` und `noteNotationReviewAnswer`, Namen kommen aus `getFocusScopeConfig`. Übungen ohne feste Antworten zeigen nur die Trefferzahl.
- Erster Start: `welcomeStepHomework` kommt gleich nach der Sprachwahl. Nach „Loslegen“ bleibt `onboardingDone` auf `false`, deshalb folgen die übrigen Schritte beim nächsten App-Start, dann ohne Sprachwahl. Im Entdecker-Modus gesperrte Aufgaben kommen erst nach dem Assistenten als Karte.
- Der Start (`applyHomeworkConfigAndLaunch`) übernimmt die Übung über `applyFullExerciseConfigToState` wie gemerkte Übungen, Mixe und Lernpfade. Neue Optionen nur dort und in `sanitizeExerciseConfig` ergänzen, nie im Startweg der Hausaufgaben.

## Einstellungen teilen (js/settings-share.js)

- Link `#set=…` als dritte Nutzlast `{ kind: "settings", values, title? }` neben Hausaufgabe und Mix. QR-Code, Teilen-Dialog und Lesen kommen aus js/homework.js. Bewusst keine eigenen Vorlagen in der App.
- `SHARED_SETTINGS_FIELDS` legt Kürzel und Werte fest. Kürzel nie umbenennen oder neu vergeben, sie stehen in verschickten Links. Neue Einstellung: dort, in `readCurrentSharedSettings`, `applySharedSettings` und `SHARED_PROFILE_KEYS`/`SHARED_APP_SETTING_KEYS` (Rückgängig) ergänzen. Der längste Link bleibt bei höchstens 213 Byte (Test).
- Nie in den Link: Name, PIN, Übungsstand, Ergebnisse, Statistik, Sprache, Farbschema, Geräte-Einstellungen. Was fehlt, bleibt beim Empfänger unverändert.
- Übernehmen immer erst nach der Karte `#settingsReceiveBackdrop` (nennt nur Änderungen, Eltern-PIN davor, `showUndoToast` danach). Beim ersten Start zeigt der Willkommens-Assistent stattdessen `welcomeStepShared` und lässt Profil und Einstieg aus.
- „Link einfügen“ (`parseSharedLinkText`) nimmt auch Hausaufgaben und ganze Nachrichten. Gebraucht wird es vor allem in der Web-App vom Home-Bildschirm auf dem iPhone, in der kein Link von selbst ankommt. Links in den Apps öffnen: js/shared-links.js, `--topic native-apps#geteilte-links`.
- Öffnet sich eine Karte aus der Adresse, wird der Hash sofort geleert. Sonst öffnet `history.back()` sie beim Schließen erneut.

## Tutorials (js/tutorial.js, js/tutorial-recipes.js)

- Interaktive Vormach-Tutorials pro Übungsmechanik (`#exerciseTutorialBackdrop`, `openExerciseTutorialIntro`). Ein offenes Tutorial (`inset: -4px`) erhöht `scrollHeight` um 4 px – vor Layout-Messungen schließen. Gesehene Gruppen stehen in `profile.seenTutorials` (Grenze `SEEN_TUTORIALS_MAX`, muss über der Zahl der Gruppen liegen). Wer Karte (`#exerciseTutorialCard`) oder Kasten (`#stageTutorialCoach`) neu zeichnet oder schließt, umschließt das mit `const restoreFocus = rememberTutorialFocus()` … `restoreFocus()`, sonst geht der Tastaturfokus verloren.
- Das Paradebeispiel (`buildCuratedExample`) wählt nur Antwort und Tonlage aus. Die Aufgabe selbst baut dieselbe Funktion wie im Generator (`build…Exercise` in `js/generators.js`), damit neue Felder auch dort ankommen.
- **Erste Übungen in Alltagsworten** (js/first-steps.js, `FIRST_STEP_LEVELS`): die Einstiegsstufen, zu denen Einführung und Startseite führen (Dur oder Moll, Solfège, Violin- und Bassschlüssel, Tabs). Dort zeigen Aufgabe, Bühne und Kacheln keine unerklärten Fachwörter (`getFirstStepText(ex, "prompt") ?? gewohnter Text`), und die Einführung besteht aus einer Karte mit anhörbaren Zeichnungen (`FIRST_STEP_RECIPES` in js/tutorial-recipes.js, `applyFirstStepRecipe`). Danach folgt höchstens eine kurze Proberunde und zwei Aufgaben „Zum Einstieg“. Zeichnungen sachlich halten, kein Lauschebär in der Karte. In Prüfungen, mit Vorzeichen und ab der nächsten Stufe gilt der gewohnte Wortlaut. Neue Einstiegsübung: Stufe, Texte und Rezept zusammen ergänzen.
- **Stell dir die Quinte vor** (js/inner-hearing.js, Fenster `#innerHearingBackdrop`, Einstieg als Karte mit `onOpen` auf der Seite „Intervalle“, Schalter `INNER_HEARING_ENABLED`): kein Übungsmodus, ohne Mikrofon und Wertung, alles flüchtig in `state.innerHearing`. Nur der Ausgangston erklingt, die Pause endet erst mit „Jetzt vergleichen“, dann folgt genau ein Ton und „War das die Quinte?“. Ausgangston und Vergleichston haben gleiche Dauer und gleichen Anschlag. Vor der Antwort dürfen Text, Ansage und Tasten den Ton nicht verraten. Je Runde zwei bis vier Quinten, sonst abwechselnd ein tieferer und ein höherer Ton (erst große Terz und Oktave, dann Quarte und kleine Sexte). Kein Ergebnis und keine Aussage über innere Hörfähigkeit anzeigen.
- **Hörlektion der Intervalle** (js/interval-lesson.js, Phase `"lesson"` in der Einführungskarte): ersetzt bei `interval-melodic` mit genau Prime, großer Terz, Quinte und Oktave (`isIntervalLessonExercise`) die Hör-Brille und die geführte Probe, auch im Lernpfad. Drei Schritte, sechs verdeckte Aufgaben (Ausgangston wie in der Übung, am Anfang nur C), danach wie bisher zwei Aufgaben mit Tipps. Fasst `state.currentExercise` nie an, deshalb zählt nichts mit. Ausschalten per `INTERVAL_LESSON_ENABLED`. Layout: `browser-check.py --screen interval-lesson`.
