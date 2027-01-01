// Lauscher • Wissen – copy/guides: gemeinsame Texte aller Anleitungen „So funktioniert’s“ (js/guide-figures.js)
"use strict";

registerData("GUIDE_COPY", {
  headings: {
    try: text({ "de": "Probier es aus", "en": "Try it out" }),
    levels: text({ "de": "Was mit den Stufen dazukommt", "en": "What each level adds" }),
    symbols: text({ "de": "Die Kürzel auf den Kacheln", "en": "The symbols on the tiles" }),
    taps: text({ "de": "Nach dem Klopfen: dein Zeitstrahl", "en": "After tapping: your timeline" }),
    phases: text({ "de": "Die vier Phasen", "en": "The four phases" }),
    range: text({ "de": "Welcher Tonumfang passt?", "en": "Which range fits?" }),
    grips: text({ "de": "Wann ein Griff zählt", "en": "When a shape counts" }),
    programs: text({ "de": "Die Programme", "en": "The programs" }),
    more: text({ "de": "Weitere Übungen", "en": "More exercises" }),
    buttons: text({ "de": "Knöpfe in der Übung", "en": "Buttons in the exercise" })
  },
  level: text({ "de": "Stufe", "en": "Level" }),
  bassNote: text({
    "de": "Setz am besten Kopfhörer auf. Aus dem Handylautsprecher kommen tiefe Basstöne nur leise.",
    "en": "Headphones are best here. Phone speakers play low bass notes only quietly."
  }),
  keyboardNote: text({
    "de": "Am Computer bewegen dich die Pfeiltasten über das Griffbrett. Enter setzt den Ton, Entf löscht ihn.",
    "en": "On a computer, the arrow keys move you around the fretboard. Enter places the note, Delete removes it."
  }),
  quizTask: text({ "de": "Aufgabe", "en": "Task" }),
  quizAnswer: text({ "de": "Deine Antwort", "en": "Your answer" }),
  quizWrong: text({
    "de": "So klingt deine Wahl: {answer}. Hör die Aufgabe noch einmal und vergleiche.",
    "en": "This is how your pick sounds: {answer}. Listen to the task again and compare."
  }),
  buttons: {
    tonic: {
      name: text({ "de": "Tonika (I)", "en": "Tonic (I)" }),
      text: text({ "de": "Grundakkord der Tonart hören", "en": "Hear the home chord of the key" })
    },
    start: {
      name: text({ "de": "Ausgangston", "en": "Starting Note" }),
      text: text({ "de": "Ersten Ton noch einmal hören", "en": "Hear the first note again" })
    },
    replayChord: {
      name: text({ "de": "Akkord nochmal", "en": "Replay Chord" }),
      text: text({ "de": "Nur den gesuchten Akkord hören", "en": "Hear just the chord in question" })
    },
    bassNote: {
      name: text({ "de": "Basston hören", "en": "Hear Bass Note" }),
      text: text({ "de": "Nur den tiefsten Ton hören", "en": "Hear just the lowest note" })
    },
    root: {
      name: text({ "de": "Grundton", "en": "Root" }),
      text: text({ "de": "Grundton der Aufgabe hören", "en": "Hear the root of the task" })
    },
    anchorFifth: {
      name: text({ "de": "Anker-Quinte", "en": "Anchor Fifth" }),
      text: text({ "de": "Grundton und Quinte noch einmal hören", "en": "Hear the root and fifth again" })
    },
    rootPad: {
      name: text({ "de": "Grundton-Fläche: An", "en": "Root Pad: On" }),
      text: text({ "de": "Streicher unter der Aufgabe, an oder aus", "en": "Strings under the task, on or off" })
    },
    keyChord: {
      name: text({ "de": "C-Dur", "en": "C Major" }),
      text: text({ "de": "Grundakkord der Tonart hören", "en": "Hear the home chord of the key" })
    },
    tonicDo: {
      name: text({ "de": "Tonika (Do)", "en": "Tonic (Do)" }),
      text: text({ "de": "Ersten Ton der Tonart hören", "en": "Hear the first note of the key" })
    },
    replayTone: {
      name: text({ "de": "Ton nochmal", "en": "Replay Tone" }),
      text: text({ "de": "Nur den gesuchten Ton hören", "en": "Hear just the note in question" })
    },
    singAlong: {
      name: text({ "de": "Mitsingen", "en": "Sing along" }),
      text: text({ "de": "Pause zum Summen einschalten", "en": "Turn on a pause for humming" })
    },
    hearNote: {
      name: text({ "de": "Ton anhören", "en": "Hear Note" }),
      text: text({ "de": "Ton vor der Antwort hören", "en": "Hear the note before you answer" })
    },
    noteSound: {
      name: text({ "de": "Notenton", "en": "Note Audio" }),
      text: text({ "de": "Ton nach der Antwort an oder aus", "en": "Sound after your answer on or off" })
    },
    compare: {
      name: text({ "de": "Deine Wahl / Gesucht", "en": "Your pick / Target" }),
      text: text({ "de": "Nach einem Fehler beide vergleichen", "en": "Compare both after a mistake" })
    },
    pulse: {
      name: text({ "de": "Puls: An", "en": "Pulse: On" }),
      text: text({ "de": "Klick unter der Melodie, an oder aus", "en": "Click under the melody, on or off" })
    },
    beatPulse: {
      name: text({ "de": "Metronom (1–4)", "en": "Metronome (1–4)" }),
      text: text({ "de": "Grundschlag noch einmal hören", "en": "Hear the basic beat again" })
    },
    replayBeat: {
      name: text({ "de": "Schlag nochmal", "en": "Replay Beat" }),
      text: text({ "de": "Nur den gesuchten Schlag hören", "en": "Hear just the beat in question" })
    },
    click: {
      name: text({ "de": "Klick: An", "en": "Click: On" }),
      text: text({ "de": "Metronom beim Klopfen, an oder aus", "en": "Metronome while tapping, on or off" })
    },
    playPattern: {
      name: text({ "de": "Vorspielen", "en": "Play Pattern" }),
      text: text({ "de": "Rhythmus vor dem Klopfen hören", "en": "Hear the rhythm before you tap" })
    },
    tempo: {
      name: text({ "de": "90 BPM", "en": "90 BPM" }),
      text: text({ "de": "Tempo langsamer oder schneller stellen", "en": "Make the tempo slower or faster" })
    },
    voiceRange: {
      name: text({ "de": "Chor-Mitte", "en": "Choir Mid" }),
      text: text({ "de": "Tonumfang wechseln", "en": "Change the vocal range" })
    },
    warmupSound: {
      name: text({ "de": "Klavier + Stimme", "en": "Piano + Voice" }),
      text: text({ "de": "Klavier, Stimme oder beides hören", "en": "Hear piano, voice or both" })
    },
    semitone: {
      name: text({ "de": "−1 / +1 Halbton", "en": "−1 / +1 Semitone" }),
      text: text({ "de": "Alles tiefer oder höher setzen", "en": "Move everything lower or higher" })
    },
    again: {
      name: text({ "de": "Nochmal", "en": "Replay" }),
      text: text({ "de": "Diese Runde wiederholen", "en": "Repeat this round" })
    },
    loop: {
      name: text({ "de": "Schleife", "en": "Loop" }),
      text: text({ "de": "Aufgabe wiederholen, bis du ausschaltest", "en": "Repeat the task until you turn it off" })
    },
    autoNext: {
      name: text({ "de": "Automatisch weiter", "en": "Auto-advance" }),
      text: text({ "de": "Nächste Aufgabe startet von selbst", "en": "The next task starts by itself" })
    },
    startNote: {
      name: text({ "de": "Startton", "en": "Starting Note" }),
      text: text({ "de": "Nur den ersten Ton hören", "en": "Hear only the first note" })
    },
    phrase: {
      name: text({ "de": "Phrase", "en": "Phrase" }),
      text: text({ "de": "Ganze Phrase noch einmal hören", "en": "Hear the whole phrase again" })
    },
    asWritten: {
      name: text({ "de": "Wie im Tab / Gespielt", "en": "As written / As played" }),
      text: text({ "de": "Stufe 4: Tab und Klang vergleichen", "en": "Level 4: compare tab and sound" })
    },
    hint: {
      name: text({ "de": "Hinweis", "en": "Hint" }),
      text: text({ "de": "Tipp zum Zeichen, ohne Lösung", "en": "A tip without the answer" })
    },
    hearChord: {
      name: text({ "de": "Akkord anhören", "en": "Hear chord" }),
      text: text({ "de": "Griff vor der Antwort hören", "en": "Hear the shape before you answer" })
    },
    muteString: {
      name: text({ "de": "X", "en": "X" }),
      text: text({ "de": "Zweiter Tipp: Saite bleibt stumm", "en": "Second tap: string stays silent" })
    },
    clearBoard: {
      name: text({ "de": "Leeren", "en": "Clear" }),
      text: text({ "de": "Griffbrett ganz leeren", "en": "Clear the whole fretboard" })
    },
    targetSound: {
      name: text({ "de": "Gesucht", "en": "Target" }),
      text: text({ "de": "Hören, wie der Akkord klingt", "en": "Hear how the chord sounds" })
    },
    check: {
      name: text({ "de": "Prüfen", "en": "Check" }),
      text: text({ "de": "Erst jetzt wird gewertet", "en": "Nothing counts until you tap it" })
    },
    hearPhrase: {
      name: text({ "de": "Phrase anhören", "en": "Hear phrase" }),
      text: text({ "de": "So oft hören, wie du magst", "en": "Listen as often as you like" })
    },
    ownTab: {
      name: text({ "de": "Mein Tab", "en": "My tab" }),
      text: text({ "de": "Hören, was du geschrieben hast", "en": "Hear what you have written" })
    },
    deleteNote: {
      name: text({ "de": "Löschen", "en": "Delete" }),
      text: text({ "de": "Ton wieder wegnehmen", "en": "Take a note away again" })
    },
    keySignature: {
      name: text({ "de": "Tonart", "en": "Key" }),
      text: text({ "de": "Vorzeichen am Zeilenanfang wählen", "en": "Choose the key signature" })
    },
    skip: {
      name: text({ "de": "Überspringen", "en": "Skip" }),
      text: text({ "de": "Lösung zeigen und weitergehen", "en": "Show the answer and move on" })
    },
    refTone: {
      name: text({ "de": "Ref: 1 kHz", "en": "Ref: 1 kHz" }),
      text: text({ "de": "Fester Ton zum Vergleichen", "en": "A fixed tone to compare with" })
    },
    neutral: {
      name: text({ "de": "Neutral hören", "en": "Hear Neutral" }),
      text: text({ "de": "Den Klang ohne Effekt hören", "en": "Hear the sound without the effect" })
    },
    reference: {
      name: text({ "de": "Referenz (0 dB)", "en": "Reference (0 dB)" }),
      text: text({ "de": "Den richtig abgestimmten Mix hören", "en": "Hear the correctly balanced mix" })
    },
    stereoCheck: {
      name: text({ "de": "L / R Test", "en": "L / R Check" }),
      text: text({ "de": "Prüfen, ob die Kopfhörer richtig sitzen", "en": "Check headphone left and right" })
    },
    soloMix: {
      name: text({ "de": "Solo", "en": "Solo" }),
      text: text({ "de": "Nach der Lösung ein Instrument allein", "en": "After solving, hear one instrument alone" })
    },
    listenOnly: {
      name: text({ "de": "Nur hören", "en": "Listen Only" }),
      text: text({ "de": "Aufgaben mit Lösung, ganz ohne Tippen", "en": "Tasks with answers, no tapping" })
    }
  }
});
