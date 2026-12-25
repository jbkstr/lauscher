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
  - "js/explorer.js"
  - "js/homework.js"
  - "js/knowledge-bridge.js"
  - "js/tutorial.js"
  - "js/tutorial-recipes.js"
  - "js/interval-help.js"
  - "js/musical-moments.js"
  - "js/musical-moments-harmony.js"
  - "js/musical-moments-mastery.js"
  - "js/stage-moments.js"
  - "js/sing-match.js"
  - "js/midi-play.js"
  - "js/soundstage.js"
  - "js/intonation.js"
  - "js/notation-melody-entry.js"
  - "js/tab-read.js"
  - "js/tab-ear.js"
  - "js/tab-symbols.js"
  - "js/tab-chords.js"
  - "js/tab-input.js"
  - "js/tab-place.js"
  - "js/tab-dictation.js"
  - "js/tab-phrases.js"
---

# Übungsmodi, Generatoren & Übe-Funktionen

Die Kurz-Checkliste für neue Modi steht in [architecture.md](architecture.md). Siehe auch [Tagesrunde und Lernpfade](learning-paths.md).

## EXERCISE_MODE_REGISTRY (js/catalogs.js)

- Jeder Modus steht genau einmal in der Registry mit `category`, `kind` (`mix` / Sing- / MIDI-Übung), `levelSettingKey`, `practiceNodeLevelKey`, `levels`, `supportsBpm`, `explorerMaxLevel` (`null` = im Entdecker-Modus ausgeblendet) und `dailyRoundLevels` (`null` = nicht in der Tagesrunde).
- Daraus abgeleitet: `MIX_MODE_CATALOG`, `SING_MATCH_MODE_CATALOG`, `MIDI_PLAY_MODE_CATALOG`, `MODE_CATEGORY_MAP`, `PRACTICE_LEVEL_KEYS`, `PRACTICE_NODE_LEVEL_SETTING`, `EXPLORER_MODE_POLICY.maxLevelsByMode` und `DAILY_ROUND_MODE_LEVELS`. Ein Logik-Test prüft die Registry gegen alle abgeleiteten Kataloge. Die Registry ist eingefroren – Schreibzugriffe werfen (`"use strict"`).
- Stufe & BPM-Fähigkeit nie per eigener `if (mode === …)`-Kette ermitteln, sondern über `getExerciseModeCurrentLevel(mode, settings)`, `getExerciseModeLevelSettingKey` und `doesExerciseModeSupportBpm`.
- **Entkoppelte Modus-Hooks (`registerExerciseMode(modeOrModes, handlers)`, js/catalogs.js):** Neue (und ausgelagerte) Übungsmodi registrieren ihre Verhaltens-Hooks direkt in ihrer eigenen Datei `js/<modus>.js` statt über `generators.js`, `playback.js`, `exercises.js`, `exercise-stage.js`, `practice-insights.js`, `tutorial.js` & `tutorial-recipes.js` verstreut zu werden. Erlaubte Hooks (`EXERCISE_MODE_HOOK_NAMES`): `generate`, `play`, `playCompare`, `successEcho`, `render`, `renderAnswer`, `evaluate`, `playReference`, `referenceButtonLabel`, `focusScope`, `tutorialGroup`, `tutorialRecipe`, `streakScope`, `refreshLabels`, `usesMinorKeySignature`, `levelLabel`. Unbekannte Modi oder Hook-Namen werfen sofort beim Laden. Vorbilder: `js/intonation.js`, `js/soundstage.js`, `js/modulation.js`, `js/phrase-listening.js`. Prüfungs-Auswertung in `js/exam.js` nur bei eigener Antwort-UI; Texte per DE+EN-first (`scripts/i18n-batch.py`), Layout per Smoke-Test.

## Wiederholen von Fehlern (js/generators.js, oben)

- **Sitzungs-Gedächtnis** (nur im Arbeitsspeicher): bringt Verwechseltes nach 2–3 Aufgaben zurück, nach jedem Treffer mit wachsendem Abstand (5–8, dann 8–11), bis es 2× (mehrfach Verwechseltes 3×) auf Anhieb sitzt; die fälschlich gewählte Antwort kommt als Kontrast einmal mit.
- **Schwächen-Gewichte** (`profile.reviewWeights`, `{ scope: { key: [gewicht, tag] } }`, Prüfung in `sanitizeReviewWeights`, Halbwertszeit 4 Tage): Die normale Zufallsauswahl zieht schwierige Elemente über Neustarts hinweg etwas häufiger (`pickWeightedReviewItem`).
- Beides nur beim Üben, nie in Prüfungen und nicht im Nur-Hören-Modus.
- Neue Übungen mit festem Antwort-Pool: `reviewScope`/`reviewKey` am Aufgabenobjekt setzen, Ziel über `pickTargetKeyWithSessionReview` (oder `pickSessionReviewKey` + `filterCoolingSessionReviewKeys` + `pickWeightedReviewItem`) wählen und die Antwort per `noteSessionReviewAnswer(ex, isCorrect, chosenReviewKey)` melden.
- **„Gerade knifflig“ & Vergleichs-Drill** (js/practice-insights.js): aus `profile.reviewConfusions` (`getTrickySpots`, Startseite `#homeTrickyHint`); der Drill (`state.focusDrill`) greift über `pickFocusDrillKey` in `pickSessionReviewKey` und endet nach `FOCUS_DRILL_TASKS` gelösten Aufgaben.

## Klingende Antwort (js/musical-moments.js, js/musical-moments-harmony.js)

- Nach einer richtigen Antwort klingen die Töne der Aufgabe kurz nach und kommen in einem Akkord an, in dem sie zu Hause sind. Übungen liefern das über den Hook `successEcho(ex, { fullness, pick })` → `{ events: [{ at, dur, notes (MIDI), velocity, releaseSec }], caption?, endSec? }`; ohne Hook bleibt es still. Bisher Intervalle, Kadenzen, Schlussarten, Modulation und Modi (Ablauf in `handleDefaultAnswer`; Übungen mit eigenem Antwortweg wie Melodie und Rhythmus-Diktat erreicht der Hook noch nicht).
- **Akkordfolgen** (`js/musical-moments-harmony.js`): Zuerst klingt der gesuchte Akkord im Satz der Aufgabe, dann ein Weg aus `CADENCE_ECHO_WAYS` zum Grundakkord (Stimmführung `voiceCadenceProgression`). Neue Kadenzstufen dort eintragen, ein Test meldet fehlende. Halb- und Trugschluss werden aufgelöst, die Modulation kommt in der neuen Tonart an, Modi spielen Wendung oder Akkordpendel aus `MODE_ECHO_MOVES`. Gemeinsame Bausteine: `createEchoScore`, `buildEchoRun`, `addEchoArrival`.
- **Abwechslung:** `pick(itemKey, contexts)` → `{ style, context }` wählt Umgebung und Spielweise, Standard ist `pickSuccessEchoScene`: Jede der sechs Spielweisen (`ECHO_STYLES`) pausiert drei Antworten, zuerst kommt die, die für diese Aufgabe am seltensten dran war. Weitere Übungen geben ihre eigenen Umgebungen hinein. Tests legen die Wahl über `pick` fest.
- **Zwei Zuhause je Intervall** (`INTERVAL_ECHO_HOMES`): eines in Dur, eines in Moll, das vertraute steht vorn. Das zweite kommt erst dazu, wenn das Intervall rund fünfmal gelöst ist (`INTERVAL_FAMILIAR_COUNT`, geschätzt aus `profile.levelStats` aller vier Übungen, ohne eigenes Profilfeld) und sich seine Tonart nennen lässt.
- Nie in Prüfungen, im Hörvergleich und im Nur-Hören-Modus. Keine Wertung, nichts wird gespeichert, jede richtige Antwort klingt (nur Spielweise und Tonart wechseln). Schalter ist `playCorrectAnswerAudio`: „Klang bei richtiger Antwort“ in den Einstellungen und „Notenton“ beim Notenlesen. Aus oder stumm heißt: Wartezeit wie ohne Klang.
- **Ruhiger Schluss** (nach dem Hörtest vom 22.12.2026, vorher wirkte er abgehackt und treibend): Nach dem Schlussakkord wird es nie schneller. Der nächste Einsatz folgt frühestens nach einer Achtel (0,24 s), oder der Akkord perlt als ein Griff (`strum`, höchstens 0,055 s je Ton). Abstände von 0,1 bis 0,2 s wirken gehetzt. Eine Serie bringt mehr Töne im selben Einsatz, nie weitere Einsätze. In Akkordfolgen ist kein Schritt kürzer als der vorige (`PROGRESSION_STEPS`).
- **Ausklang:** Ab `endSec` verklingen alle Töne gemeinsam über `ECHO_FADE_SEC` (1 s), Akkordwechsel gehen mit `ECHO_PEDAL_SEC` ineinander über. Beides steht als `releaseSec` an jedem Ton, `createEchoScore` rechnet es aus. Ohne Angabe gilt der kurze Ausklang des eingestellten Klavierklangs (0,42 s), der den letzten Ton abschneidet.
- Danach bleibt es rund 0,4 bis 0,5 s still, erst dann kommt die nächste Aufgabe (`ECHO_TAIL_MS`, mit viel Hall `ECHO_ROOM_TAIL_MS`). Sie kommt 1,1 s später als ohne Klang (1,05 s), bei drei Akkorden 1,4 s, mit viel Hall jeweils 0,4 s mehr. Diese Wartezeit hat der Nutzer ausdrücklich gelobt, mehr Ruhe also nur innerhalb dieser Zeit schaffen. Tipp auf Bühne, Kachel oder „Weiter“ überspringt (`skipSuccessEcho`). Die Sitzung hängt nur an `audioEngine.playbackId`, jedes `stopPlayback()` beendet sie mit.
- Tonsatz: Anschlag zwischen 0,41 und 0,94 (sonst lädt das Klavier eine weitere Anschlagsstufe), Bass mindestens eine Quinte unter dem tiefsten Klangton, kein Ton schlägt zweimal dicht hintereinander an. Die Suite `musical-moments` zählt alle Fälle durch. Die Tonart steht nur im Text, wenn beide Töne so geschrieben sind, wie sie dort heißen (`getIntervalEchoKeyName`: Stufe und Vorzeichen, F–Ges ist Ges-Dur, F–Fis nicht Fis-Dur).

## Musik zu „Sitzt jetzt sicher“ (js/musical-moments-mastery.js)

- Zeigt die Bühne einen Stufen-Wechsel (`getStageMomentChange`), ersetzt ein kurzes komponiertes Stück die klingende Antwort (`prepareLevelMusic` in `prepareSuccessEcho`). Vom Nutzer am 22.12.2026 nach Hörprobe gewählt: alle vier Charaktere im Wechsel (`LEVEL_MUSIC_CHARACTERS`: Aufblühen, Kleines Lied, Choral, Spieluhr). Noten nur nach neuer Hörprobe ändern. Schalter `LEVEL_MUSIC_ENABLED`.
- Bisher für Intervalle, Akkorde (samt Umkehrungen und Jazz-Voicings), Kadenzen, Schlussarten und Modulation (`getLevelMusicScene`). Übrige Übungen, Tagesrunde, Übe-Mix und Vergleichs-Drill behalten ihre gewohnte Antwort.
- **Nur Klänge der Stufe:** `LEVEL_MUSIC_PHRASES` enthält je Klangvorrat vier Stücke. Moll-Stufen klingen in Moll (`toMinorLevelNote`), Septakkorde nur, wo sie geübt wurden, ii und iii nur ab der passenden Kadenzstufe. Das Stück steht in der Tonart der gelösten Aufgabe.
- **Wechsel** ohne eigenes Profilfeld: Reihenfolge aus der Zahl sicherer und aufgefrischter Stufen (`pickLevelMusicCharacter`), dadurch auch nach einem Neustart fortgesetzt. Die Spieluhr klingt nur auf dem Klavier allein.
- Dauer 3,2 bis 3,5 s, nächste Aufgabe nach rund 4,5 s, mit viel Hall rund 5 s. So lange bleibt auch der Bühnentext stehen (`STAGE_MOMENT_MAX_EXTRA_MS`).

## Momente auf der Bühne (js/stage-moments.js)

- **„Sitzt jetzt sicher“, „Sitzt weiter sicher“ (Auffrischung bestanden), „Sitzt dauerhaft“:** `recordPracticeNodeResult` erkennt den Wechsel (`getLevelChangeKind`) und gibt ihn an `noteLevelChange`. Jeder Wechsel hat genau einen Empfänger: Tagesrunde, Übe-Mix und Vergleichs-Drill nennen ihn im Rückblick (`getLevelChangeLines`, nur Stufen, die am Ende noch sicher sind; endet die Runde ohne Rückblick, im Toast), sonst nennt ihn die Bühne. Kein Fenster, kein Profilfeld.
- **Ablauf:** 0,45 s „RICHTIG!“, dann drei eigene Zeilen (`#stageMomentKicker`, `#stageMomentName`, `#stageMomentLevel`), nach 3,2 s die nächste Aufgabe (mit Musik zur Stufe nach rund 4,5 s). Ein Tipp auf die Bühne geht sofort weiter. Übungen mit eigenem Weiter-Timer geben ihre Wartezeit durch `holdForStageMoment(ms)`, sonst kommt die nächste Aufgabe zu früh (Test „Alle Mechaniken: „Sitzt jetzt sicher“ …“ in answers.test.js). Ohne Moment bleibt die Wartezeit unverändert. Nur das Notenlesen läuft im eigenen Takt weiter.
- **Platz:** Die Zeilen tragen die Klassen der gewohnten und verdichten sich mit. Fehlt eine, rückt der Text auf. Lange Stufennamen werden gekürzt statt abgeschnitten (`getLevelNameVariants`, gemessen mit `isStageLineCut`). In den Toast kommt der Wechsel, wenn die Bühne keinen Platz hat oder er weniger als 0,7 s zu sehen war, etwa weil „Weiter“ getippt wurde oder ein Fenster ihn verdeckt.
- **„Vorhin verwechselt, jetzt erkannt“** gehört zu `review-comeback`: einmal je Verwechslung beim ersten Treffer danach (`ex.isComeback`, gesetzt in `noteSessionReviewAnswer` und `noteNotationReviewAnswer`). Der Satz steht als dritte Bühnenzeile, wo er ganz hineinpasst, dazu klingt die Antwort so voll wie zehn richtige in Folge (`COMEBACK_ECHO_FULLNESS`). Die Serie beginnt nach dem Fehler trotzdem bei null. Wird dabei auch die Stufe sicher, hat das Vorrang.
- Ohne „Fortschrittshinweise“, in Prüfungen, im Hörvergleich und im Nur-Hören-Modus entfallen die Texte (`canShowStageMoment`). Ist nur der Klang aus, bleiben sie. Ansage über `#a11yMomentAnnouncer`, damit sie „Richtig: …“ nicht verdrängt.
- Neue Übung mit eigenen Stufennamen: `describePracticeNode` (js/categories.js) muss den Schlüssel aus `levelStats` richtig benennen.

## Entdecker-Modus (js/explorer.js)

- Für Kinder & Musik-Einsteiger: `data-explorer-mode="1"`, `data-explorer-hide="1"`, `EXPLORER_MODE_POLICY`; kurze 10-Fragen-Prüfungen mit Sofort-Feedback; optionale 4-stellige Eltern-/Lehrkraft-PIN (`#explorerPinBackdrop`, gehasht in `lauschebaer_visual_prefs_v1`).
- js/interval-help.js liefert Abstandshilfen (Halbtöne/Tasten/Bünde, Mini-Klaviatur/-Griffbrett) und Klartext-Fragen im Entdecker-Modus.

## Wissen ↔ Übung (js/knowledge-bridge.js)

- Knopf „Warum?“ (`#btnWhySound`) in der Feedback-Karte nach falscher Antwort öffnet `#whySoundBackdrop` mit gesuchter Antwort & eigener Wahl (Wissenstexte & Hörbeispiele über `bindKnowledgeAudioButtons`) für Intervalle, Akkordtypen, Modi & Kadenz-Stufen (`getWhySoundKind`); Kapitel-Link mit `returnView: "exercise"` (nicht in der Tagesrunde).
- Umgekehrt hängt `appendKnowledgeTrainEarCta` „Jetzt im Gehör trainieren ▶“ an Wissensmodule & Artikel (`KNOWLEDGE_REF_TRAIN_CATEGORY` / `KNOWLEDGE_ARTICLE_TRAIN_CATEGORY`); Knöpfe mit `data-train-ear-category` (auch „Direkt weiterüben“ in Werkzeugen) öffnen die Kategorie.

## Hausaufgaben-Links (js/homework.js)

- Serverlose Links `#hw=…` / `#mix=…`, reiner Offline-QR-Code-SVG-Generator (ISO/IEC 18004, ECC M, V1–V10), Teilen-Dialog `#homeworkShareBackdrop`, Schüler-Startkarte `#homeworkStartBackdrop`.
- Der Start (`applyHomeworkConfigAndLaunch`) übernimmt die Übung über `applyFullExerciseConfigToState` wie gemerkte Übungen, Mixe und Lernpfade. Neue Optionen nur dort und in `sanitizeExerciseConfig` ergänzen, nie im Startweg der Hausaufgaben.

## Einzelne Übungen

- **„… treffen“** (js/sing-match.js, `sing-interval`, `sing-degree`): Ruf-und-Antwort, großzügige oktavunabhängige Auswertung (`evaluateSungPitch`, keine Cent-Anzeige), Singspur-Canvas, Sing-Pad `#singPadWrap`, Stimmlage `profile.singVoiceRange`. Texte in [i18n/phrases-sing.js](../../i18n/phrases-sing.js).
- **Stereobild & Panorama** (js/soundstage.js, `prod-soundstage`): mehrspurige 2-Takt-Band-Arrangements mit Panning je Spur, 4 Stufen (5 Zonen, 7 Zonen, stufenloser Regler ±`SOUNDSTAGE_SLIDER_TOLERANCE_PCT`, 3 Instrumente zuordnen), Halbkreis-Bühne `#stageSoundstageVisual`, Antwortbereich `#soundstageControlWrap`, Solo/Vollmix-A/B & automatische Loop-Wiedergabe (`generateProdSoundstageExercise`, `playSoundstageExercise`, `handleSoundstage…`).
- **Intonation** (js/intonation.js, `intonation`, Kategorie Intervalle): Zielton über Bordun (Grundton + reine Quinte + Oktave) bzw. ab Stufe 5 über reinem Dur-/Moll-Akkord – zu tief / sauber / zu hoch (`INTONATION_LEVELS`, 5 Stufen, 35 → 5 Cent, `state.settings.intonationDifficulty`). „Sauber“ = rein gestimmt zum Bezug (`INTONATION_JUST_RATIOS`). Vergleich nach Fehlern `playIntonationComparison`, Bezug allein `playIntonationReference`.
- **Puls und Echo** (js/aural.js, `aural-pulse`): Das Tippfeld `[data-aural-pad]` nimmt nur Schläge an und startet nie etwas. Abspielen, Stopp und Weiter liegen allein in `#exerciseDockBar` (`#skipBtn.is-next-ready` nach der Lösung). Nach der Runde sperrt `tapLockUntil` anderthalb Schläge lang Taktart-Auswahl und Leertaste.
  - **Ziel sichtbar halten:** Beim Puls füllen Treffer die Reihe aus acht Feldern (`AURAL_PULSE_GOAL`), ein verpasster oder doppelter Schlag leert eins. Ist sie voll, endet die Runde sofort mit „Geschafft!“. Einsteigen kann man jederzeit, deshalb gibt es keinen Pflichtschlag. Alle Taktarten haben 24 Schläge und dieselbe Reihe, sonst verriete die Anzeige auf Stufe 2 den Takt. Das Echo hat ein Feld je Ton und verzeiht einen Fehler. Bei zweien käme durch, wer nur den Puls tippt.
  - **Wertung** (`scoreAuralTaps`, eine Quelle für laufenden Stand und Ergebnis): Nie wieder „alle Schläge oder nichts“. Ein gleichmäßiger Versatz durch Kopfhörer, Gerät oder Gewohnheit wird herausgerechnet (`findRhythmTapShift` in js/notation.js, auch für „Rhythmus nachklopfen“), Gegenschlag, halbes, doppeltes und um 10 % falsches Tempo fallen durch.
  - **Tutorial:** Stufe 2 übt die Taktfrage gemeinsam, die reinen Tippstufen 1 und 3 zeigen die Felder (`auralTapLens`) und starten danach direkt die Übung (`lens.startsExercise`).
- **Rhythmus nachklopfen** (js/playback.js, `rhythm-tap`, `#rhythmTapPadBtn`): gleiche Trennung wie bei „Puls und Echo“, auch in Prüfungen. `isRhythmTapStartLocked()` sperrt die Leertaste nach der Runde. Alle Schläge müssen sitzen, ein weiterer auf die nächste Eins zählt nicht als zu viel (`barMs` in `evaluateRhythmTaps`). Neue Tippfelder nie als Start- oder Weiter-Knopf nutzen.
- **Tabs lesen** (js/tab-read.js, `tab-read`, Zeile „Tabulatur“ unter „Notation“): Jede Zahl ist eine eigene Aufgabe, `ex.tabQueue` wandert von Aufgabe zu Aufgabe. Stufe 1 fragt die Saite (Tasten), ab Stufe 2 den Ton (`ex.isTabKeyboard`, Klaviatur). Wiederholt wird je Saite (`tab-read:string`) bzw. je Griffstelle (`tab-read`). Tab-Übungen zählen nicht zu `isNotationMode()`, dafür gibt es `isTabMode()`; ohne Vorspielen starten beide (`startsExerciseSilently()`). Zusatzangebot: bewusst ohne Startseiten-Vorschlag, Tagesrunde, Prüfung und Entdecker-Modus.
- **Tab nach Gehör** (js/tab-ear.js, `tab-ear`, auf der Tabulatur-Seite unter „Hören“): 36 eigene Phrasen in js/tab-phrases.js, keine bekannten Riffs, Klang vom Nutzer am 24.12.2026 nach Hörprobe freigegeben, Noten nur nach neuer Hörprobe ändern. Stufe 4 nutzt die Phrasen aus Stufe 2. Neue oder geänderte Phrasen müssen `validateTabPhrase` bestehen. Falsche Tabs entstehen nur nach den Regeln dort (`listTabOptionSets`) und tragen teils zwei Abweichungen, sonst fände man den richtigen durch Vergleichen der drei Bilder. Nach einem Fehler ersetzt das Hörpaar („Deine Wahl“/„Gesucht“, in Stufe 4 „Wie im Tab“/„Gespielt“) „Startton“ und „Phrase“ in derselben Zeile. Gleiche Grenzen wie „Tabs lesen“: kein Startseiten-Vorschlag, keine Tagesrunde, Prüfung oder Entdecker-Modus. Die berichtigte Zahl in Stufe 4 trägt ein ✓ (`check: true` in js/tablature.js), Farbe allein reicht nicht.
- **Bass in „Tabs lesen“, „Tab nach Gehör“, „Tab-Diktat“ und „Griffe setzen“ Stufe 1 und 2** (`TAB_INSTRUMENT_MODES`): Auswahl „Gitarre/Bass“ auf der Tabulatur-Seite, gespeichert als `tabInstrument` im Übungsstand (leer = `getTabInstrument()` entscheidet nach dem Musiker-Profil). Während einer Aufgabe gilt nur `ex.instrument`, nie die Einstellung. Fortschritt zählt gemeinsam, das Fehlergedächtnis je Instrument (`getTabReviewScope`, Bass mit Zusatz `:bass`). In Links, Mixen und gemerkten Übungen steht nur `tabInstrument: "bass"` (Kürzel `ti`), ohne Angabe Gitarre. 36 eigene Bassphrasen in `TAB_BASS_PHRASES`, vom Nutzer am 24.12.2026 nach Hörprobe freigegeben, Noten nur nach neuer Hörprobe ändern und die tiefe E-Saite meiden (auf Handylautsprechern kaum hörbar). `getTabBeatMidi` rechnet immer mit Gitarrentönen, zum Vergleichen reicht das. In den Anleitungen gelten Zeilen mit `data-tab-instrument` nur für ein Instrument. „Zeichen“ und „Akkorde“ bleiben Gitarre.
- **Artikel „Stimmt dieser Tab?“** (knowledge/articles/23-tablature.js, `art-check-tabs`): Bilder (`data-tab-figure`) und Klänge (`data-play-tab`) kommen aus `TABLATURE_EXAMPLES` in knowledge.js. Riff ist die freigegebene Phrase `ear-3-01`. Bei Änderungen an den Zahlen den Text der Auflösung mitziehen. Geschichtsangaben nur mit zwei Quellen ergänzen.
- **Spielzeichen** (js/tab-symbols.js, `tab-symbols`, auf der Tabulatur-Seite unter „Zeichen“): 19 Zeichen in `TAB_SYMBOL_CATALOG`, vom Nutzer am 24.12.2026 freigegeben. Stufe 1 und 2 in beide Richtungen, bis zur richtigen Antwort stumm: Der Hauptknopf heißt „Hinweis“ (`pressTabSymbolsMainButton`), die Einführung setzt `lens.isSilent`. Danach klingt das Zeichen einmal (`TAB_SYMBOL_BPM`). Auf- und Abschlag, Klammer und Tapping bleiben stumm, sie klängen wie ein gewöhnlicher Ton. Stufe 3 „Nach Gehör“ (`TAB_SYMBOL_EAR_OPTIONS`, `isTabSymbolsByEar`) beginnt mit Klang, hat eine eigene Einführung (`tab-symbols-ear`) und ein eigenes Fehlergedächtnis (`tab-symbols:ear`). Alle vier Antworten beginnen auf demselben Bund und dauern gleich lang. Sie ersetzt die Auffrischung von Stufe 1 und 2 nicht (`doesPracticeNodeCover`). Nie zwei vertretbare Antworten: Was sich bedeutungsgleich deuten lässt oder im Internet-Tab gleich aussieht, steht in `TAB_SYMBOL_CONFLICTS`, und kein Bild enthält nebenbei ein anderes Zeichen (deshalb keine 0 bei Palm Mute oder let ring). Verwechselbares gehört in `TAB_SYMBOL_GROUPS`. Name und Bedeutung stehen vor der Antwort nirgends beim Zeichen, auch nicht im Vorlesetext oder Hinweis. Es gibt keine Norm: Bühne und Anleitung verweisen auf die Legende. Neue Zeichen auch in knowledge/guides/13-tablature-symbols.js ergänzen. Gleiche Grenzen wie „Tabs lesen“.
- **Akkorde im Tab** (js/tab-chords.js, `tab-chords`, auf der Tabulatur-Seite unter „Akkorde“): vier Stufen, immer acht Kacheln in fester Reihenfolge, vom Nutzer am 24.12.2026 freigegeben. Offene Griffe aus `FB_CANONICAL_STANDARD_SHAPES`, Stufe 4 aus verschiebbaren Formen (`buildTabChordMovableGrip`): Barré auf den Stammtönen, B und Fis, Powerchords auf C D E F G A B H (immer alle acht zur Wahl). „Griffe setzen“ Stufe 5 nutzt dieselbe Liste. Nie zwei vertretbare Antworten: `isTabChordConflict` trennt Akkorde, deren Töne ganz in einem anderen stecken (Am/Am7, C/Am7, G/Em7), Powerchords stehen nie neben Dur oder Moll, und ein Zupfmuster muss alle Töne seines Griffs enthalten (`listTabChordPicks`). Die Suite `tab-chords` zählt alle Aufgaben durch. Die Aufgabe startet still, „Akkord anhören“ spielt den Griff auf Tipp. Bühne, Beschriftung und Vorlesetext nennen vor der Antwort nur Saiten und Bünde, nach einem Fehler steht groß, woran man den **gewählten** Akkord erkennt, nie der gesuchte. Hörpaar wie bei „Tab nach Gehör“, vorher ist die Zeile leer. Fehler in Stufe 4 zählen unter `tab-chords:movable`. Gleiche Grenzen wie „Tabs lesen“.
- **Griffe setzen** (js/tab-place.js, `tab-place`, auf der Tabulatur-Seite unter „Setzen“): fünf Stufen, vom Nutzer am 24.12.2026 freigegeben. Stufe 1 und 2 fragen Töne (jeder Tipp zählt sofort, auch Bass), Stufe 3 bis 5 Akkorde (nur Gitarre, gewertet über „Prüfen“). Ob es ein Instrument zur Wahl gibt, sagt immer `hasTabInstrumentChoice(mode, level)`, nie `TAB_INSTRUMENT_MODES` allein.
  - **Regel für eigene Griffe** (`checkTabPlaceGrip`): nur Akkordtöne, keiner fehlt (bei Septakkorden darf die Quinte fehlen), Grundton als tiefster Ton, mit vier Fingern greifbar. Der Griff aus der Bibliothek (`ex.grip`) dient nur für „Gesucht“, die Auflösung und die Ringe.
  - **Nichts verraten:** Vor der Wertung stehen auf den Punkten nur Bundzahlen, der Vorlesetext nennt nur Saite und Bund. Nach einem Fehler ist nur Unpassendes markiert. „Gesucht“ gibt es erst dann und ohne schwingende Saiten, „Griff anhören“ spielt nur den eigenen Griff, „Ton anhören“ immer dieselbe Oktave.
  - **Fehlergedächtnis** getrennt nach Tönen, offenen Griffen (`tab-place:chord`) und verschiebbaren (`tab-place:movable`), unabhängig von „Akkorde im Tab“. Anhalten und Weitergehen teilen sich beide Übungen (`advanceTabExercise` in js/tab-chords.js).
  - **Griffbrett** (js/tab-input.js): eigener Baustein, der nur `{ s, f }` meldet und Markierungen zeigt. Immer fünf Spalten, kein Scrollen. Nach einem Tipp nur `syncTabInput` aufrufen, ein Neuaufbau nähme Fokus und schwingenden Saiten den Platz. Die Schwingung kommt aus `createStringVibrations` (js/fretboard.js), beide Griffbretter teilen sie sich. Spaltenmaße stehen in JS und css/tablature.css.
  - **Querformat:** Das Griffbrett steht rechts über die volle Höhe, die untere Leiste nur unter der linken Spalte. Felder sind dort bis 39,6 px hoch (667×300), so freigegeben.
- **Tab-Diktat** (js/tab-dictation.js, `tab-dictation`, auf der Tabulatur-Seite unter „Diktat“): vier Stufen, vom Nutzer am 24.12.2026 freigegeben, Phrasen aus js/tab-phrases.js (Stufe 4: Melodien und Riffs ohne Startton). Auch Bass. Gleiche Grenzen wie „Tabs lesen“.
  - **Richtig ist, was gleich klingt** (Tonhöhe samt Oktave), auf welcher Saite auch immer. Jede Phrase muss in die fünf sichtbaren Spalten passen (`getTabDictationWindow`, die Suite `tab-dictation` zählt alle durch).
  - **Nichts verraten:** Beim Vorspielen läuft nur die Markierung im Tab mit, Griffbrett und Saiten bleiben still. Nach einem Fehler nennt die Bühne nur Platz und Richtung, nie Saite, Bund, Tonname oder Abstand. Plätze heißen im Vorlesetext nach dem, was dort steht.
  - **Zustand:** `ex.places` (Eingabe), `ex.checked` (stimmt und ist fest), `ex.wrongKeys` (falsch, bis der Platz geändert ist), `ex.cursor` (nächster Tipp), `ex.shown` (einziger Punkt auf dem Griffbrett). Gewertet wird nur über „Prüfen“, für die Statistik zählt der erste Versuch.
  - **Tab in der Bühne** (`#stageTabSheet`): Die Fläche bekommt ihre Höhe aus dem Layout, `drawTabDictationPicture` sucht dazu die größte passende Zeichnung, ein `ResizeObserver` zeichnet nach. Nie umgekehrt die Bühne nach dem Bild richten, sonst schaukelt sich `fitExerciseLayout` auf. Bei wenig Höhe (Hochformat bis 580 px) steht der Text links neben dem Tab.
- **MIDI-Spielübungen:** siehe [native-apps.md](native-apps.md).
- **Tutorials** (js/tutorial.js + deklarative Rezepte in js/tutorial-recipes.js): interaktive Vormach-Tutorials pro Übungsmechanik (`#exerciseTutorialBackdrop`, `openExerciseTutorialIntro`). Ein offenes Tutorial (`inset: -4px`) erhöht `scrollHeight` um 4 px – vor Layout-Messungen schließen. Gesehene Gruppen stehen in `profile.seenTutorials` (Grenze `SEEN_TUTORIALS_MAX`, muss über der Zahl der Gruppen liegen).
