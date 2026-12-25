---
paths:
  - "js/daily-round.js"
  - "js/closing-music*.js"
  - "js/listening-pause*.js"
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

## Hörpausen und „Heute nur hören“ (js/listening-pause*.js)

- Zwei Klänge kehren rund 15 s lang in einer ruhigen Akkordfolge wieder, der Bildschirm nennt sie beim Erklingen. Zwölf Stücke, vom Nutzer nach vier Hörproben abgenommen (Vortrag „Natürlich“, `PAUSE_STRENGTH`): Noten in `listening-pause-score.js`, Vortrag in `listening-pause-performance.js`, Auswahl und Ablauf in `listening-pause.js`, Klang in `audioEngine.playClosingMusic`. Noten, Vortrag und Mischung nur nach neuer Hörprobe ändern.
- **Was menschlich klingt:** eigene Geste je Zeile, Atem vor der nächsten, versetzte Hände. Gezupftes bleibt je Figur bei einer Aufnahme (`layer`) und ähnlicher Stärke, Streuung von Ton zu Ton klang „viel zu unregelmäßig“. Streicher: Überlappung am Akkordwechsel, Einsatz mitten im Strich (`skipSec`), und wer nur einen Schritt weiterrückt, lässt den alten Ton schnell los. Den Strich wählt `bowing` je Stück (`PAUSE_BOWING`, einzeln abgenommen): `natural` ist Standard, `clear` (Pegelausgleich `even`, Helligkeit folgt der Lautstärke `tint`) nur für „Fa und Ti“ und das Cello unter der Gitarre, `soft` für die Schlüsse, wo `clear` „wirsch“ klang. Einen abgenommenen Strich nicht für andere Stücke mitändern.
- **In der Runde:** 1/2/3 Pausen zwischen den Teilen (`LISTENING_PAUSE_COUNTS`, `getListeningPauseBlocks`). `beforeDailyRoundExercise` liefert dann `"pause"`, `continueDailyRound` geht danach weiter. Musik erst nach Tipp auf „Anhören“ (Entscheidung des Nutzers). Tipp, ✕, Escape und „Überspringen“ führen zum nächsten Teil, im Hintergrund hält sie an. Ohne Klang (Bedingungen wie Schlussmusik) gibt es keine Pause, die angezeigten Minuten stimmen in beiden Fällen (`getDailyRoundMinutes`).
- **Auswahl** (`pickListeningPause`): verwechselter Klang der Runde vor geübtem, dann dieselbe Kategorie, sonst Terzen oder Dreiklänge. Nie dasselbe Stück zweimal hintereinander (nur innerhalb der laufenden Sitzung im Arbeitsspeicher).
- **„Heute nur hören“** (vierte Wahl im Startfenster, `startListeningSession`): zehn Stücke, rund 3 Minuten, 1,2 s Stille dazwischen, darin steht das nächste Thema. Zählt ab einer Minute als Übungstag mit Übezeit (`listening-session`, nur bei eingeschalteter Übungsstatistik), nie für „sicher“ und nicht als geschaffte Tagesrunde. Der Kalender erkennt solche Tage an Übezeit ohne Aufgaben, ein Profilfeld gibt es nicht.
- Neues Stück: `LISTENING_PAUSE_TOPICS`, `LISTENING_SESSION_ORDER` ergänzen, Lautheit messen und `gainDb` auf rund −26,5 LUFS (Klang-Standardeinstellungen) abgleichen. Schalter `LISTENING_PAUSE_ENABLED`.

## Schlussmusik (js/closing-music*.js)

- Sechs Phrasen mit je drei Begleitungen, vom Nutzer nach zwei Hörproben gewählt: Noten in `closing-music-score.js`, Vortrag in `closing-music-performance.js`, Auswahl und Ablauf in `closing-music.js`, Klang in `audioEngine.playClosingMusic`. Noten, Stärke (`strength`) und Mischung nur nach neuer Hörprobe ändern. Der Vortrag ist nötig: Im genauen Raster klangen dieselben Noten „robotisch“.
- Schlussakkord nach 5–6 s, nach spätestens 8 s Stille. Nach dem Schlussakkord wird es nie dichter, alles verklingt gemeinsam.
- Auswahl nach den geübten Kategorien (`CLOSING_MUSIC_TOPICS`), Dur und Moll beginnen möglichst mit einem Klang der Runde. Nie dieselbe Phrase zweimal hintereinander, sonst die am längsten nicht gespielte Fassung (nur innerhalb der laufenden Sitzung im Arbeitsspeicher).
- Instrumente sind fest und vom Mixer unabhängig. `prepareClosingMusic` lädt sie kurz vor Schluss, fehlen sie trotzdem, spielt eine andere geladene Fassung oder es bleibt still.
- Gleiche Bedingungen wie die klingende Antwort (`playCorrectAnswerAudio`, nicht stumm). Ohne Musik erscheint der Rückblick sofort. Tipp, ✕, Escape, „Zurück“ und Hintergrund führen gleich zum Rückblick. Schalter `CLOSING_MUSIC_ENABLED`.
- Neue oder geänderte Fassung: Lautheit messen und `CLOSING_MUSIC_GAIN_DB` auf rund −26,5 LUFS (Klang-Standardeinstellungen) abgleichen.

## Lernpfade (js/learning-paths.js)

- Katalog `LEARNING_PATHS`: Pfade → Etappen → Schritte (`practice` Modus+Stufe, optional `options` aus `LEARNING_PATH_STEP_OPTION_KEYS` wie Melodie-Stil, Generalvorzeichen oder Kadenz-Zufallsposition – geprüft über `sanitizeExerciseConfig`; `exam` Kategorie+Vorlage; `article` Wissensartikel). Neue Pfade nur dort eintragen; Texte als Funktionen mit `tr()` (alle 10 Sprachen). Ein Logik-Test prüft jeden Verweis, dass keine Option verloren geht und dass der Schritt-Start genau den Stufen-Schlüssel einstellt. Übungen ohne Fortschritts-Schlüssel (eigene Intervall-Auswahl, Intervalle spielen) können keine Schritte sein.
- **„Tabs lesen lernen“** (`reading-tabs`): Pflicht ist nur, was es für Gitarre und Bass gibt, Akkorde im Tab bleiben optional. Schritte nennen kein Instrument, `launchLearningPathStep` nimmt `getTabInstrument()`. Die Auswahl „Gitarre/Bass“ steht auf der Pfadseite, sobald ein Pfad Schritte aus `TAB_INSTRUMENT_MODES` hat. `welcomeInstruments` am Pfad: Der Willkommens-Assistent bietet ihn nur an, wenn eines dieser Instrumente gewählt ist (Wunsch des Nutzers vom 24.12.2026).
- Prüfungsorientierte Pfade (`theory-ear-1` … `-3`, angelehnt an D1–D3): Namen nur beschreibend, Hinweis „unabhängig, nicht offiziell“ in legal.js (Nutzungsbedingungen, Abschnitt 5). Genaue Intervallmengen über Prüfungsvorlagen mit `fixedIntervalPool` (Gruppe `examGroup: "range"`, eigener Abschnitt auf der Prüfungsseite, im Entdecker-Modus ausgeblendet). Lückenanalyse und Ausbauplan: `docs/learning-paths-stage3-gap-analysis.md`.
- Fortschritt wird nie gespeichert, sondern abgeleitet: Übung = Stufe „sicher“ (`levelStats`), Prüfung = Bestwert bestanden (`isExamPassed`, Grenze `EXAM_PASS_PERCENT` in js/catalogs.js gilt für alle Prüfungen) oder Eintrag in `examRefresh`, Artikel = `article:<id>` in `achievements.stats.knowledgeSeen`. Im Profil steht nur `learningPath { activeId, startedDay }`.
- **Bestehende Pfade ändern:** Neue Schritte sind normalerweise `optional: true`. Soll ein Schritt nachträglich Pflicht werden, `addedLater: true` setzen: Wer alle übrigen Pflichtschritte schon geschafft hat, behält den fertigen Pfad, der Schritt zählt dann als Vertiefung (`entry.optional` aus `getLearningPathProgress`, in der Oberfläche nie `step.optional` lesen). Eine Einstiegsstufe (`entryLevel`) gilt als erledigt, sobald eine höhere Stufe derselben Übung sicher ist. Geteilte Etappen-Links nennen nur die Nummer der Etappe, beim Umsortieren zeigen alte Links auf die neue Etappe.
- Laufender Schritt: `state.learningPathRun` (Kopfzeile `getLearningPathHeaderText`, nur solange die eingestellte Stufe passt); `recordPracticeNodeResult` meldet über `noteLearningPathNodeResult`, wenn die Stufe sicher wird (Toast „Schritt geschafft“ mit „Weiter“; „sitzt sicher“ steht dort nur, wenn es nicht schon die Bühne sagt). Im Entdecker-Modus erscheinen nur Pfade, deren Übungen dort alle erlaubt sind.
- Startseite: Bis zur ersten Übung zeigt und startet der Hauptknopf den ersten offenen Pflichtschritt des aktiven Pfads (`getHomeFirstPathStep`, nur abgeleitet, nichts wird gespeichert). Pfade beginnen deshalb mit Hören oder einer Grundstufe, nicht mit Spezialwissen wie Alt- und Tenorschlüssel. Ohne Pfad folgt er den Schwerpunkten aus dem Onboarding (`applyHomeFreshStartSuggestion`, js/profile.js), bis eine Übung gemerkt ist.
- Willkommens-Assistent, Schritt „Wie möchtest du anfangen?“: Zuerst steht dort nur diese Frage. Jede Antwort blendet ihre eigenen Fragen ein (`chooseWelcomeStart`, js/onboarding.js): „Ich fange gerade erst an“ den Entdecker-Modus, leichte Pfade und danach die Einsteiger-Tour, „Ich weiß, was ich üben will“ Schwerpunkt und passende Pfade. Was die andere Antwort gefragt hat, gilt dann nicht mehr und kommt beim Zurückwechseln wieder.
- Dort höchstens drei Pfade vorschlagen (`getWelcomePathOffer`, Tabelle `WELCOME_PATH_FIT`), die übrigen stehen hinter „Weitere Lernpfade ansehen“. Neue Pfade dort eintragen, sonst erscheinen sie nur in der langen Liste. Einfachauswahl zum An- und Abwählen, der gewählte Pfad bleibt immer sichtbar.
