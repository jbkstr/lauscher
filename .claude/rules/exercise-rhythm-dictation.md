---
paths:
  - "js/aural.js"
  - "js/cadence-dictation.js"
  - "js/voice-dictation.js"
  - "js/notation.js"
  - "js/notation-entry.js"
  - "js/notation-chord-entry.js"
  - "js/notation-scale-entry.js"
  - "js/notation-melody-entry.js"
  - "js/notation-melody-dictation.js"
  - "js/notation-rhythm-entry.js"
  - "js/notation-two-voice.js"
  - "js/playback.js"
  - "js/rhythm-tap.js"
---

# Rhythmus-, Gehör- & Diktat-Übungen

Siehe auch [exercise-modes.md](exercise-modes.md) für Registry und gemeinsame Übungsregeln sowie [exercise-moments.md](exercise-moments.md) für klingende Antworten.

- **Puls und Echo** (js/aural.js, `aural-pulse`): Das Tippfeld `[data-aural-pad]` nimmt nur Schläge an und startet nie etwas. Abspielen, Stopp und Weiter liegen allein in `#exerciseDockBar` (`#skipBtn.is-next-ready` nach der Lösung). Nach der Runde sperrt `tapLockUntil` anderthalb Schläge lang Taktart-Auswahl und Leertaste.
  - **Ziel sichtbar halten:** Beim Puls füllen Treffer die Reihe aus acht Feldern (`AURAL_PULSE_GOAL`), ein verpasster oder doppelter Schlag leert eins. Ist sie voll, endet die Runde sofort mit „Geschafft!“. Einsteigen kann man jederzeit, deshalb gibt es keinen Pflichtschlag. Alle Taktarten haben 24 Schläge und dieselbe Reihe, sonst verriete die Anzeige auf Stufe 2 den Takt. Das Echo hat ein Feld je Ton und verzeiht einen Fehler. Bei zweien käme durch, wer nur den Puls tippt.
  - **Wertung** (`scoreAuralTaps`, eine Quelle für laufenden Stand und Ergebnis): Nie wieder „alle Schläge oder nichts“. Ein gleichmäßiger Versatz durch Kopfhörer, Gerät oder Gewohnheit wird herausgerechnet (`findRhythmTapShift` in js/notation.js, auch für „Rhythmus nachklopfen“), Gegenschlag, halbes, doppeltes und um 10 % falsches Tempo fallen durch.
  - **Tutorial:** Stufe 2 übt die Taktfrage gemeinsam, die reinen Tippstufen 1 und 3 zeigen die Felder (`auralTapLens`) und starten danach direkt die Übung (`lens.startsExercise`).
- **Rhythmus nachklopfen** (js/rhythm-tap.js, `rhythm-tap`, `#rhythmTapPadBtn`): gleiche Trennung wie bei „Puls und Echo“, auch in Prüfungen. `isRhythmTapStartLocked()` sperrt die Leertaste nach der Runde. Alle Schläge müssen sitzen, ein weiterer auf die nächste Eins zählt nicht als zu viel (`barMs` in `evaluateRhythmTaps`). Neue Tippfelder nie als Start- oder Weiter-Knopf nutzen.
  - Die Toleranz in Millisekunden steht erst ab Stufe 3 (`isRhythmTapToleranceShown`): in Kopfzeile, Zeitstrahl, Ergebnis und Prüfungs-Rückschau.
  - **Merkwörter:** Nach einer Runde mit Fehlern (`ex.showCueWords`) stehen auf Stufe 1 und 2 (`RHYTHM_TAP_CUE_MAX_LEVEL`) bis zur nächsten Aufgabe „Brot“ und „Ap-fel“ statt „Schlag 1“ über den Noten, auch in den Kompakt-Stufen `.fit-2`/`.fit-3`. Nie in Prüfungen und nicht, wenn gar kein Schlag ankam. Die Wörter stehen nur in `RHYTHM_CUE_WORDS` (js/notation.js, auch fürs Rhythmus-Rad), bisher Deutsch und Englisch. Andere Sprachen behalten „Schlag 1“ und den gewohnten Hinweis.
- **Tonika vor Diktaten** (`cadence-dictation` auf allen Stufen, `notation-melody-dictation` auf Stufe 1–5): Vor dem ersten vollständigen Abspielen klingt der Grundakkord, derselbe wie über den Knopf „Tonika“. Klangdauer und Abstand zur Aufgabe stehen in js/voice-dictation.js (`DICTATION_TONIC_SEC`, `DICTATION_TONIC_LEAD_SEC`), die Hörprobe des Nutzers steht noch aus. `ex.hasPlayedFull` wird erst mit dem ersten Klang der Aufgabe wahr, nach einem Stopp während der Tonika kommt sie also noch einmal. Stufe 6 des Melodiediktats spielt weiter jedes Mal ihre Kadenz.
- **Diktat „Wie in der echten Prüfung“** (js/exam.js, `isRealExamDictation`): dritte Wahl unter „Wiederholungs-Limit“, nur für Kombi-Prüfungen mit `realExamDictation` in `MIXED_EXAM_PRESETS`. `getRealExamPasses` legt fest: alles, jeder Takt dreimal, alles. Rhythmus und Melodie planen darüber mit `planBarPasses`. Nachhören, Tonika und Metronom entfallen. „Stopp“ hält nur an: Ein Durchgang ist verbraucht, sobald sein erster Ton klingt, danach geht es mit dem nächsten weiter (`exam.dictationPass`). Neue Hilfsknöpfe dürfen keinen zusätzlichen Durchgang bringen.
- **Moll ohne übermäßige Sekunde:** In harmonischem Moll folgen ♭6 und ♯7 nie direkt aufeinander, in keiner Richtung und Lage. Gilt für Melodien, Melodielücken, `notation-melody-dictation` und `notation-two-voice-dictation`. Schritte über `getLongMelodyMoves(…, isHarmonicMinor)`, Vorlagen prüft `validateTwoVoiceTemplate` (scripts/tests/lib/template-validators.js). Der Leitton bleibt Teil der Aufgaben.
