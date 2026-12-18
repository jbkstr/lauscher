---
paths:
  - "js/catalogs.js"
  - "js/generators.js"
  - "js/exercises.js"
  - "js/playback.js"
  - "js/exam.js"
  - "js/categories.js"
  - "js/practice-insights.js"
  - "js/practice-mix.js"
  - "js/daily-round.js"
  - "js/learning-paths.js"
  - "js/explorer.js"
  - "js/homework.js"
  - "js/knowledge-bridge.js"
  - "js/tutorial.js"
  - "js/tutorial-recipes.js"
  - "js/interval-help.js"
  - "js/sing-match.js"
  - "js/midi-play.js"
  - "js/soundstage.js"
  - "js/intonation.js"
---

# Übungsmodi, Generatoren & Übe-Funktionen

Die Kurz-Checkliste für neue Modi steht in [AGENTS.md](../../AGENTS.md); hier die Details.

## EXERCISE_MODE_REGISTRY (js/catalogs.js)

- Jeder Modus steht genau einmal in der Registry mit `category`, `kind` (`mix` / Sing- / MIDI-Übung), `levelSettingKey`, `practiceNodeLevelKey`, `levels`, `supportsBpm`, `explorerMaxLevel` (`null` = im Entdecker-Modus ausgeblendet) und `dailyRoundLevels` (`null` = nicht in der Tagesrunde).
- Daraus abgeleitet: `MIX_MODE_CATALOG`, `SING_MATCH_MODE_CATALOG`, `MIDI_PLAY_MODE_CATALOG`, `MODE_CATEGORY_MAP`, `PRACTICE_LEVEL_KEYS`, `PRACTICE_NODE_LEVEL_SETTING`, `EXPLORER_MODE_POLICY.maxLevelsByMode` und `DAILY_ROUND_MODE_LEVELS`. Ein Logik-Test prüft die Registry gegen alle abgeleiteten Kataloge. Die Registry ist eingefroren – Schreibzugriffe werfen (`"use strict"`).
- Stufe & BPM-Fähigkeit nie per eigener `if (mode === …)`-Kette ermitteln, sondern über `getExerciseModeCurrentLevel(mode, settings)`, `getExerciseModeLevelSettingKey` und `doesExerciseModeSupportBpm`.
- **Entkoppelte Modus-Hooks (`registerExerciseMode(modeOrModes, handlers)`, js/catalogs.js):** Neue (und ausgelagerte) Übungsmodi registrieren ihre Verhaltens-Hooks direkt in ihrer eigenen Datei `js/<modus>.js` statt über `generators.js`, `playback.js`, `exercises.js`, `exercise-stage.js`, `practice-insights.js`, `tutorial.js` & `tutorial-recipes.js` verstreut zu werden. Erlaubte Hooks (`EXERCISE_MODE_HOOK_NAMES`): `generate`, `play`, `playCompare`, `render`, `renderAnswer`, `evaluate`, `referenceButtonLabel`, `focusScope`, `tutorialGroup`, `tutorialRecipe`, `streakScope`, `refreshLabels`. Unbekannte Modi oder Hook-Namen werfen sofort beim Laden. Vorbilder: `js/intonation.js`, `js/soundstage.js`, `js/modulation.js`, `js/phrase-listening.js`. Prüfungs-Auswertung in `js/exam.js` nur bei eigener Antwort-UI; Texte per DE+EN-first (`scripts/i18n-batch.py`), Layout per Smoke-Test.

## Wiederholen von Fehlern (js/generators.js, oben)

- **Sitzungs-Gedächtnis** (nur im Arbeitsspeicher): bringt Verwechseltes nach 2–3 Aufgaben zurück, nach jedem Treffer mit wachsendem Abstand (5–8, dann 8–11), bis es 2× (mehrfach Verwechseltes 3×) auf Anhieb sitzt; die fälschlich gewählte Antwort kommt als Kontrast einmal mit.
- **Schwächen-Gewichte** (`profile.reviewWeights`, `{ scope: { key: [gewicht, tag] } }`, Prüfung in `sanitizeReviewWeights`, Halbwertszeit 4 Tage): Die normale Zufallsauswahl zieht schwierige Elemente über Neustarts hinweg etwas häufiger (`pickWeightedReviewItem`).
- Beides nur beim Üben, nie in Prüfungen und nicht im Nur-Hören-Modus.
- Neue Übungen mit festem Antwort-Pool: `reviewScope`/`reviewKey` am Aufgabenobjekt setzen, Ziel über `pickTargetKeyWithSessionReview` (oder `pickSessionReviewKey` + `filterCoolingSessionReviewKeys` + `pickWeightedReviewItem`) wählen und die Antwort per `noteSessionReviewAnswer(ex, isCorrect, chosenReviewKey)` melden.
- **„Gerade knifflig“ & Vergleichs-Drill** (js/practice-insights.js): aus `profile.reviewConfusions` (`getTrickySpots`, Startseite `#homeTrickyHint`); der Drill (`state.focusDrill`) greift über `pickFocusDrillKey` in `pickSessionReviewKey` und endet nach `FOCUS_DRILL_TASKS` gelösten Aufgaben.

## Tagesrunde (js/daily-round.js)

- `#homeDailyRoundBtn`, Fenster `#dailyRoundBackdrop`. Plan aus bis zu 3 Teilen Aufwärmen/Feinschliff/Neuer Impuls (`buildDailyRoundPlan`, Länge `profile.dailyRoundLength` 6/12/21); stellt Stufen & Auto-Weiter je Teil ein und danach exakt zurück.
- Hooks: `generateExercise` (`beforeDailyRoundExercise`/`afterDailyRoundExerciseGenerated`), `recordExerciseStreakSuccess` (`noteDailyRoundSolved`), Überspringen (`noteDailyRoundSkipped`), `playSequence` (`shouldBlockDailyRoundPlayback`) und `switchView` (`endDailyRound`).
- `DAILY_ROUND_MODE_LEVELS` kommt aus `dailyRoundLevels` der Registry; im Entdecker-Modus filtert die Tagesrunde Modi & Stufen über `isModeAllowedInExplorerMix` / `getExplorerAllowedLevelsForMix`.
- Übe-Mixe (js/practice-mix.js, Runner `state.practiceMix`) funktionieren ähnlich: Aufgaben-Zähler bzw. Minuten-Timer je Schritt, Einstellungs-Wiederherstellung, Abschluss-Rückblick.

## Lernpfade (js/learning-paths.js)

- Katalog `LEARNING_PATHS`: Pfade → Etappen → Schritte (`practice` Modus+Stufe, optional `options` aus `LEARNING_PATH_STEP_OPTION_KEYS` wie Melodie-Stil, Generalvorzeichen oder Kadenz-Zufallsposition – geprüft über `sanitizeExerciseConfig`; `exam` Kategorie+Vorlage; `article` Wissensartikel). Neue Pfade nur dort eintragen; Texte als Funktionen mit `tr()` (alle 10 Sprachen). Ein Logik-Test prüft jeden Verweis, dass keine Option verloren geht und dass der Schritt-Start genau den Stufen-Schlüssel einstellt. Übungen ohne Fortschritts-Schlüssel (eigene Intervall-Auswahl, Intervalle spielen) können keine Schritte sein.
- Prüfungsorientierte Pfade (`theory-ear-1` … `-3`, angelehnt an D1–D3): Namen nur beschreibend, Hinweis „unabhängig, nicht offiziell“ in legal.js (Nutzungsbedingungen, Abschnitt 5). Genaue Intervallmengen über Prüfungsvorlagen mit `fixedIntervalPool` (Gruppe `examGroup: "range"`, eigener Abschnitt auf der Prüfungsseite, im Entdecker-Modus ausgeblendet). Lückenanalyse und Ausbauplan: `docs/learning-paths-stage3-gap-analysis.md`.
- Fortschritt wird nie gespeichert, sondern abgeleitet: Übung = Stufe „sicher“ (`levelStats`), Prüfung = Bestwert ≥ `pass` (Standard 80) oder Eintrag in `examRefresh`, Artikel = `article:<id>` in `achievements.stats.knowledgeSeen`. Im Profil steht nur `learningPath { activeId, startedDay }`.
- Laufender Schritt: `state.learningPathRun` (Kopfzeile `getLearningPathHeaderText`, nur solange die eingestellte Stufe passt); `recordPracticeNodeResult` meldet über `noteLearningPathNodeResult`, wenn die Stufe sicher wird (Toast mit „Weiter“). Im Entdecker-Modus erscheinen nur Pfade, deren Übungen dort alle erlaubt sind.
- Willkommens-Assistent: im Schwerpunkt-Schritt optional einen Pfad wählen (`#welcomePathWrap`, `renderWelcomePathChoices`, Einfachauswahl zum An-/Abwählen, folgt dem Entdecker-Schalter).

## Entdecker-Modus (js/explorer.js)

- Für Kinder & Musik-Einsteiger: `data-explorer-mode="1"`, `data-explorer-hide="1"`, `EXPLORER_MODE_POLICY`; kurze 10-Fragen-Prüfungen mit Sofort-Feedback; optionale 4-stellige Eltern-/Lehrkraft-PIN (`#explorerPinBackdrop`, gehasht in `lauschebaer_visual_prefs_v1`).
- js/interval-help.js liefert Abstandshilfen (Halbtöne/Tasten/Bünde, Mini-Klaviatur/-Griffbrett) und Klartext-Fragen im Entdecker-Modus.

## Wissen ↔ Übung (js/knowledge-bridge.js)

- Knopf „Warum?“ (`#btnWhySound`) in der Feedback-Karte nach falscher Antwort öffnet `#whySoundBackdrop` mit gesuchter Antwort & eigener Wahl (Wissenstexte & Hörbeispiele über `bindKnowledgeAudioButtons`) für Intervalle, Akkordtypen, Modi & Kadenz-Stufen (`getWhySoundKind`); Kapitel-Link mit `returnView: "exercise"` (nicht in der Tagesrunde).
- Umgekehrt hängt `appendKnowledgeTrainEarCta` „Jetzt im Gehör trainieren ▶“ an Wissensmodule & Artikel (`KNOWLEDGE_REF_TRAIN_CATEGORY` / `KNOWLEDGE_ARTICLE_TRAIN_CATEGORY`); Knöpfe mit `data-train-ear-category` (auch „Direkt weiterüben“ in Werkzeugen) öffnen die Kategorie.

## Hausaufgaben-Links (js/homework.js)

- Serverlose Links `#hw=…` / `#mix=…`, reiner Offline-QR-Code-SVG-Generator (ISO/IEC 18004, ECC M, V1–V10), Teilen-Dialog `#homeworkShareBackdrop`, Schüler-Startkarte `#homeworkStartBackdrop`.

## Einzelne Übungen

- **„… treffen“** (js/sing-match.js, `sing-interval`, `sing-degree`): Ruf-und-Antwort, großzügige oktavunabhängige Auswertung (`evaluateSungPitch`, keine Cent-Anzeige), Singspur-Canvas, Sing-Pad `#singPadWrap`, Stimmlage `profile.singVoiceRange`. Texte in [i18n/phrases-sing.js](../../i18n/phrases-sing.js).
- **Stereobild & Panorama** (js/soundstage.js, `prod-soundstage`): mehrspurige 2-Takt-Band-Arrangements mit Panning je Spur, 4 Stufen (5 Zonen, 7 Zonen, stufenloser Regler ±`SOUNDSTAGE_SLIDER_TOLERANCE_PCT`, 3 Instrumente zuordnen), Halbkreis-Bühne `#stageSoundstageVisual`, Antwortbereich `#soundstageControlWrap`, Solo/Vollmix-A/B & automatische Loop-Wiedergabe (`generateProdSoundstageExercise`, `playSoundstageExercise`, `handleSoundstage…`).
- **Intonation** (js/intonation.js, `intonation`, Kategorie Intervalle): Zielton über Bordun (Grundton + reine Quinte + Oktave) bzw. ab Stufe 5 über reinem Dur-/Moll-Akkord – zu tief / sauber / zu hoch (`INTONATION_LEVELS`, 5 Stufen, 35 → 5 Cent, `state.settings.intonationDifficulty`). „Sauber“ = rein gestimmt zum Bezug (`INTONATION_JUST_RATIOS`). Vergleich nach Fehlern `playIntonationComparison`, Bezug allein `playIntonationReference`.
- **MIDI-Spielübungen:** siehe [native-apps.md](native-apps.md).
- **Tutorials** (js/tutorial.js + deklarative Rezepte in js/tutorial-recipes.js): interaktive Vormach-Tutorials pro Übungsmechanik (`#exerciseTutorialBackdrop`, `openExerciseTutorialIntro`). Ein offenes Tutorial (`inset: -4px`) erhöht `scrollHeight` um 4 px – vor Layout-Messungen schließen.
