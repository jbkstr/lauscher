---
paths:
  - "js/daily-round.js"
  - "js/closing-music*.js"
  - "js/learning-paths.js"
  - "scripts/tests/learning-paths.test.js"
---

# Lernpfade und Tagesrunde

Zur Registry siehe [Übungsmodi](exercise-modes.md).

## Tagesrunde (js/daily-round.js)

- `#homeDailyRoundBtn`, Fenster `#dailyRoundBackdrop`. Plan aus bis zu 4 Teilen Aufwärmen/Feinschliff/Neuer Impuls/Ausklang (`buildDailyRoundPlan`, Länge `profile.dailyRoundLength` 6/12/21); stellt Stufen & Auto-Weiter je Teil ein und danach exakt zurück.
- Ausklang (`kind: "closing"`, Schalter `DAILY_ROUND_CLOSING_ENABLED`): 1/2/3 Aufgaben aus einer sicheren Stufe, ohne sichere Stufe aus einer leichten der Runde (`pickDailyRoundClosingTarget`). Er nimmt sie vom Aufwärmen, die Länge bleibt gleich. Neben dem 3er-Check geben Feinschliff und Neues ab, in der kurzen Runde gehört er selbst zum Check. Nur er darf eine Stufe der Runde wiederholen, nie direkt hintereinander.
- Hooks: `generateExercise` (`beforeDailyRoundExercise`/`afterDailyRoundExerciseGenerated`), `recordExerciseStreakSuccess` (`noteDailyRoundSolved`), Überspringen (`noteDailyRoundSkipped`), `playSequence` (`shouldBlockDailyRoundPlayback`) und `switchView` (`endDailyRound`).
- `DAILY_ROUND_MODE_LEVELS` kommt aus `dailyRoundLevels` der Registry; im Entdecker-Modus filtert die Tagesrunde Modi & Stufen über `isModeAllowedInExplorerMix` / `getExplorerAllowedLevelsForMix`.
- Übe-Mixe (js/practice-mix.js, Runner `state.practiceMix`) funktionieren ähnlich: Aufgaben-Zähler bzw. Minuten-Timer je Schritt, Einstellungs-Wiederherstellung, Abschluss-Rückblick.
- Rundenende von Runde und Mix: `finishRoundWithMusic(r, summary)` spielt die Schlussmusik im Rundenfenster (`#closingMusicPane`) und öffnet danach `openDailyRoundSummary`. Ab der letzten Aufgabe (`beginRoundEnd`) sammelt `collectRoundEndMilestones` neue Meilensteine und Bonus-Themes für den Rückblick, statt sie als Hinweis zu zeigen.
- Neu sichere und aufgefrischte Stufen stehen im Rückblick von Runde und Mix vollzählig oben (`levelChanges`, gesammelt von `noteLevelChange`), die übrigen Hinweise füllen in der Runde nur bis zwei Zeilen auf. Während der Runde sagt die Bühne dazu nichts, siehe [Momente auf der Bühne](exercise-modes.md#momente-auf-der-bühne-jsstage-momentsjs).

## Schlussmusik (js/closing-music*.js)

- Sechs Phrasen mit je drei Begleitungen, vom Nutzer nach zwei Hörproben gewählt: Noten in `closing-music-score.js`, Vortrag in `closing-music-performance.js`, Auswahl und Ablauf in `closing-music.js`, Klang in `audioEngine.playClosingMusic`. Noten, Stärke (`strength`) und Mischung nur nach neuer Hörprobe ändern. Der Vortrag ist nötig: Im genauen Raster klangen dieselben Noten „robotisch“.
- Schlussakkord nach 5–6 s, nach spätestens 8 s Stille. Nach dem Schlussakkord wird es nie dichter, alles verklingt gemeinsam.
- Auswahl nach den geübten Kategorien (`CLOSING_MUSIC_TOPICS`), Dur und Moll beginnen möglichst mit einem Klang der Runde. Nie dieselbe Phrase zweimal hintereinander, sonst die am längsten nicht gespielte Fassung (`lauschebaer_closing_music_v1`, nur auf dem Gerät).
- Instrumente sind fest und vom Mixer unabhängig. `prepareClosingMusic` lädt sie kurz vor Schluss, fehlen sie trotzdem, spielt eine andere geladene Fassung oder es bleibt still.
- Gleiche Bedingungen wie die klingende Antwort (`playCorrectAnswerAudio`, nicht stumm). Ohne Musik erscheint der Rückblick sofort. Tipp, ✕, Escape, „Zurück“ und Hintergrund führen gleich zum Rückblick. Schalter `CLOSING_MUSIC_ENABLED`.
- Neue oder geänderte Fassung: Lautheit messen und `CLOSING_MUSIC_GAIN_DB` auf rund −26,5 LUFS (Klang-Standardeinstellungen) abgleichen.

## Lernpfade (js/learning-paths.js)

- Katalog `LEARNING_PATHS`: Pfade → Etappen → Schritte (`practice` Modus+Stufe, optional `options` aus `LEARNING_PATH_STEP_OPTION_KEYS` wie Melodie-Stil, Generalvorzeichen oder Kadenz-Zufallsposition – geprüft über `sanitizeExerciseConfig`; `exam` Kategorie+Vorlage; `article` Wissensartikel). Neue Pfade nur dort eintragen; Texte als Funktionen mit `tr()` (alle 10 Sprachen). Ein Logik-Test prüft jeden Verweis, dass keine Option verloren geht und dass der Schritt-Start genau den Stufen-Schlüssel einstellt. Übungen ohne Fortschritts-Schlüssel (eigene Intervall-Auswahl, Intervalle spielen) können keine Schritte sein.
- Prüfungsorientierte Pfade (`theory-ear-1` … `-3`, angelehnt an D1–D3): Namen nur beschreibend, Hinweis „unabhängig, nicht offiziell“ in legal.js (Nutzungsbedingungen, Abschnitt 5). Genaue Intervallmengen über Prüfungsvorlagen mit `fixedIntervalPool` (Gruppe `examGroup: "range"`, eigener Abschnitt auf der Prüfungsseite, im Entdecker-Modus ausgeblendet). Lückenanalyse und Ausbauplan: `docs/learning-paths-stage3-gap-analysis.md`.
- Fortschritt wird nie gespeichert, sondern abgeleitet: Übung = Stufe „sicher“ (`levelStats`), Prüfung = Bestwert ≥ `pass` (Standard 80) oder Eintrag in `examRefresh`, Artikel = `article:<id>` in `achievements.stats.knowledgeSeen`. Im Profil steht nur `learningPath { activeId, startedDay }`.
- Laufender Schritt: `state.learningPathRun` (Kopfzeile `getLearningPathHeaderText`, nur solange die eingestellte Stufe passt); `recordPracticeNodeResult` meldet über `noteLearningPathNodeResult`, wenn die Stufe sicher wird (Toast „Schritt geschafft“ mit „Weiter“; „sitzt sicher“ steht dort nur, wenn es nicht schon die Bühne sagt). Im Entdecker-Modus erscheinen nur Pfade, deren Übungen dort alle erlaubt sind.
- Willkommens-Assistent: im Schwerpunkt-Schritt optional einen Pfad wählen (`#welcomePathWrap`, `renderWelcomePathChoices`, Einfachauswahl zum An-/Abwählen, folgt dem Entdecker-Schalter).
