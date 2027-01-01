// Lauscher • Wissen – copy/sing-and-play
"use strict";

registerData("SING_AND_PLAY_REFERENCE_COPY", {
  sec1Tag: text({
    "de": "1. Das Prinzip hinter der Koordination",
    "en": "1. Why Coordination Trips Us Up"
  }),
  sec1Chip: text({
    "de": "Autopilot & Fokus",
    "en": "Autopilot & Focus"
  }),
  sec1Title: text({
    "de": "Warum gleichzeitiges Singen & Spielen anfangs stolpert",
    "en": "Why Singing While Playing Feels So Hard at First"
  }),
  sec1Lead: text({
    "de": "Zwei Systeme teilen sich einen Takt: deine <strong>Hände</strong> (Griffwechsel, Anschlag) und deine <strong>Stimme</strong> (Atem, Tonhöhe, Text). Das Arbeitsgedächtnis kann aber keine zwei <em>neuen</em> Abläufe zugleich bewusst steuern. Mindestens einer muss von selbst laufen, so wie Treppensteigen.",
    "en": "Two systems share one beat: your <strong>hands</strong> (chord changes, strumming) and your <strong>voice</strong> (breath, pitch, lyrics). But working memory cannot consciously steer two <em>new</em> patterns at once. At least one has to run by itself, like climbing stairs."
  }),
  loadAria: text({
    "de": "Was ist schon geübt?",
    "en": "What is already practiced?"
  }),
  loadOptions: {
    both: text({ "de": "Alles neu", "en": "Everything new" }),
    hand: text({ "de": "Begleitung sitzt", "en": "Chords are solid" }),
    la: text({ "de": "Erst auf „La“", "en": "First on “la”" })
  },
  loadParts: {
    hand: text({ "de": "Hände", "en": "Hands" }),
    pitch: text({ "de": "Tonhöhe", "en": "Pitch" }),
    words: text({ "de": "Text", "en": "Lyrics" })
  },
  loadLimit: text({
    "de": "So viel Aufmerksamkeit ist da",
    "en": "Attention available"
  }),
  loadOver: text({
    "de": "zu viel",
    "en": "too much"
  }),
  loadStage: {
    both: text({
      "de": "Hände, Tonhöhe und Text brauchen zusammen mehr Aufmerksamkeit, als da ist",
      "en": "Hands, pitch and lyrics together need more attention than there is"
    }),
    hand: text({
      "de": "Die Hände brauchen kaum noch Aufmerksamkeit, Tonhöhe und Text passen dazu",
      "en": "The hands need hardly any attention, pitch and lyrics fit in"
    }),
    la: text({
      "de": "Ohne Text bleibt genug Aufmerksamkeit für Hände und Tonhöhe",
      "en": "Without lyrics there is enough attention for hands and pitch"
    })
  },
  loadCaptions: {
    both: text({
      "de": "Hände, Tonhöhe und Text zugleich sind zu viel. Irgendwo stockt es.",
      "en": "Hands, pitch and lyrics at once are too much. Something stalls."
    }),
    hand: text({
      "de": "Läuft die Begleitung von selbst, bleibt Platz für den Gesang. Umgekehrt geht es auch: erst der Gesang, dann die Hände.",
      "en": "When the accompaniment runs by itself, there is room for singing. It also works the other way round: first the voice, then the hands."
    }),
    la: text({
      "de": "Text bindet viel Aufmerksamkeit. Auf einer einzigen Silbe wie „La“ oder „Du“ bleibt mehr für Intonation und Groove.",
      "en": "Lyrics take up a lot of attention. On a single syllable like “la” or “doo”, more is left for intonation and groove."
    })
  },
  loadNote: text({
    "de": "Schema, keine Messwerte.",
    "en": "A sketch, not measured values."
  }),
  sec1After: text({
    "de": "Die meisten Aussetzer sind <strong>Rhythmusfehler</strong>, keine falschen Töne: Eine Silbe liegt zwischen zwei Anschlägen und die Hand stockt. Dagegen hilft ein gemeinsamer Puls, etwa ein wippender Fuß. Hand und Stimme richten sich <em>beide</em> nach ihm und nicht nacheinander.",
    "en": "Most breakdowns are <strong>rhythm mistakes</strong>, not wrong notes: a syllable falls between two strums and the hand stalls. A shared pulse helps, such as a tapping foot. Hand and voice <em>both</em> follow it instead of chasing each other."
  }),

  sec2Tag: text({
    "de": "2. Effektiv üben in 5 Schritten",
    "en": "2. Practice Effectively in 5 Steps"
  }),
  sec2Chip: text({
    "de": "Praxis-Methode",
    "en": "Step-by-Step Method"
  }),
  sec2Title: text({
    "de": "Die 5-Schritte-Methode für jeden Song",
    "en": "The 5-Step Routine for Any Song"
  }),
  sec2Lead: text({
    "de": "Nimm dir ein oder zwei Takte vor, statt den ganzen Song immer wieder von vorn zu beginnen. Tippe die Schritte der Reihe nach an:",
    "en": "Pick one or two bars instead of starting the whole song over again and again. Tap through the steps in order:"
  }),
  stepAria: text({
    "de": "Übeschritt",
    "en": "Practice step"
  }),
  stepOptions: {
    hand: text({ "de": "Hand allein", "en": "Hand only" }),
    speak: text({ "de": "Sprechen", "en": "Speak" }),
    anchor: text({ "de": "Treffpunkte", "en": "Anchors" }),
    simple: text({ "de": "Vereinfachen", "en": "Simplify" }),
    slow: text({ "de": "Zeitlupe", "en": "Slow motion" })
  },
  // Sechs Silben: zwei Takte, Silbe 2 und 6 liegen auf „2 und“, Silbe 3 liegt zwischen zwei Anschlägen
  syllables: [
    text({ "de": "Nacht", "en": "Night" }),
    text({ "de": "für", "en": "by" }),
    text({ "de": "Nacht", "en": "night" }),
    text({ "de": "sing", "en": "I" }),
    text({ "de": "ich", "en": "sing" }),
    text({ "de": "frei", "en": "free" })
  ],
  laneVoice: text({ "de": "Stimme", "en": "Voice" }),
  laneSpoken: text({ "de": "Stimme (gesprochen)", "en": "Voice (spoken)" }),
  laneSilent: text({ "de": "Stimme (erst stumm, dann gesummt)", "en": "Voice (silent first, then hummed)" }),
  laneCount: text({ "de": "Stimme (zählt laut)", "en": "Voice (counts out loud)" }),
  laneHand: text({ "de": "Schlaghand", "en": "Strumming hand" }),
  breath: text({ "de": "Atem", "en": "breath" }),
  stepStage: {
    hand: text({
      "de": "Zwei Takte: Die Schlaghand spielt ihr Muster, die Stimme zählt dazu",
      "en": "Two bars: the strumming hand plays its pattern while the voice counts"
    }),
    speak: text({
      "de": "Zwei Takte: Der Text „{line}“ wird zum Schlagmuster gesprochen",
      "en": "Two bars: the words “{line}” are spoken over the strumming pattern"
    }),
    anchor: text({
      "de": "Zwei Takte mit Verbindungen zwischen Silbe und Anschlag: „{first}“ auf der 1, „{last}“ auf dem Aufschlag nach der 2",
      "en": "Two bars with links between syllable and strum: “{first}” on beat 1, “{last}” on the upstroke after beat 2"
    }),
    simple: text({
      "de": "Zwei Takte: nur ein Anschlag auf jeder 1, darüber die ganze Melodie",
      "en": "Two bars: a single strum on each beat 1 with the whole melody above it"
    }),
    slow: text({
      "de": "Zwei Takte mit dem ganzen Schlagmuster, die Melodie nur gestrichelt",
      "en": "Two bars with the full strumming pattern, the melody only dashed"
    })
  },
  stepCaptions: {
    hand: text({
      "de": "<strong>1. Hand allein.</strong> Spiele das Muster 1 bis 2 Minuten am Stück, bis du dabei locker bis 20 zählen oder dich kurz unterhalten kannst. Hakt es beim Sprechen, übe noch 5 Minuten nur das Instrument.",
      "en": "<strong>1. Hand only.</strong> Play the pattern for 1 to 2 minutes without a break until you can easily count to 20 or chat along. If it stalls while you talk, practice the instrument alone for 5 more minutes."
    }),
    speak: text({
      "de": "<strong>2. Sprechen statt singen.</strong> Sprich den Text im genauen Rhythmus. Ohne Melodie merkst du sofort, welche Silben auf einem Schlag sitzen und welche dazwischen.",
      "en": "<strong>2. Speak instead of singing.</strong> Say the lyrics in exact rhythm. Without the melody you notice right away which syllables sit on a beat and which fall in between."
    }),
    anchor: text({
      "de": "<strong>3. Treffpunkte merken.</strong> „Auf ‚{first}‘ kommt der Basston.“ „‚{last}‘ kommt genau auf dem Aufschlag zwischen 2 und 3.“ An solchen Stellen finden Hand und Stimme zusammen.",
      "en": "<strong>3. Learn the anchor points.</strong> “The bass note comes on ‘{first}’.” “‘{last}’ lands right on the upstroke between 2 and 3.” These are the spots where hand and voice meet."
    }),
    simple: text({
      "de": "<strong>4. Begleitung vereinfachen.</strong> Nur ein Akkord auf der 1, darüber die ganze Zeile. Gelingt das mühelos, kommt die 3 dazu, danach das volle Muster. Immer nur 1 bis 2 Takte in der Schleife.",
      "en": "<strong>4. Simplify the accompaniment.</strong> Just one chord on beat 1 with the whole line above it. Once that feels easy, add beat 3, then the full pattern. Always loop only 1 or 2 bars."
    }),
    slow: text({
      "de": "<strong>5. Zeitlupe und „Ghost-Singing“.</strong> Spiele mit 60 % des Tempos. Denke die Melodie einen Durchlauf lang nur mit, summe sie im nächsten und singe erst dann.",
      "en": "<strong>5. Slow motion and “ghost singing”.</strong> Play at 60% of the tempo. Only think the melody for one pass, hum it in the next, and sing after that."
    })
  },
  strokeNote: text({
    "de": "Dicke Pfeile sind Anschläge. Bei dünnen Pfeilen schwingt die Hand an den Saiten vorbei.",
    "en": "Thick arrows are strums. On thin arrows the hand swings past the strings."
  }),

  sec3Tag: text({
    "de": "3. Konkrete Übungen für den Alltag",
    "en": "3. Daily Independence Drills"
  }),
  sec3Chip: text({
    "de": "Direkt nachmachen",
    "en": "Try Right Now"
  }),
  sec3Title: text({
    "de": "6 gezielte Übungen für mehr Unabhängigkeit",
    "en": "6 Targeted Exercises for More Independence"
  }),
  sec3Lead: text({
    "de": "5 bis 8 Minuten mit ein oder zwei dieser Übungen vor dem eigentlichen Song bringen mehr als stumpfes Wiederholen.",
    "en": "5 to 8 minutes with one or two of these drills before the actual song do more than brute repetition."
  }),
  drillAria: text({
    "de": "Übung",
    "en": "Drill"
  }),
  drillOptions: {
    count: text({ "de": "1 Zählen", "en": "1 Count" }),
    anchor: text({ "de": "2 Nur die 1", "en": "2 Beat 1 only" }),
    open: text({ "de": "3 Bordun", "en": "3 Drone", "cs": "3 Bordun" }),
    early: text({ "de": "4 Vorziehen", "en": "4 Come in early" }),
    hold: text({ "de": "5 Ton halten", "en": "5 Hold a note" })
  },
  laneChords: text({ "de": "Akkorde", "en": "Chords" }),
  laneOpen: text({ "de": "Instrument ({notes})", "en": "Instrument ({notes})" }),
  lanePulse: text({ "de": "Puls", "en": "Pulse" }),
  laneBass: text({ "de": "Bass", "en": "Bass" }),
  drillStage: {
    count: text({
      "de": "Vier Akkorde in gleichmäßigen Vierteln, die Stimme zählt von 20 rückwärts",
      "en": "Four chords in even quarter notes while the voice counts down from 20"
    }),
    anchor: text({
      "de": "Vier Takte mit je einem Akkord auf der 1, darüber eine freie Melodie",
      "en": "Four bars with one chord on each beat 1 and a free melody above"
    }),
    open: text({
      "de": "Ein liegender Zweiklang, darüber bewegt sich die Melodie auf und ab",
      "en": "A sustained two-note drone with a melody moving up and down above it",
      "cs": "Držený dvojzvuk (bordun), nad ním se melodie pohybuje nahoru a dolů"
    }),
    early: text({
      "de": "Der Puls läuft in Vierteln, der Akkord wechselt auf der 1, die Stimme beginnt jeweils einen halben Schlag davor",
      "en": "The pulse runs in quarter notes, the chord changes on beat 1, the voice always starts half a beat before it"
    }),
    hold: text({
      "de": "Der Bass wandert über {bass}, die Stimme hält die ganze Zeit {note}",
      "en": "The bass moves through {bass} while the voice holds {note} the whole time"
    })
  },
  drillCaptions: {
    count: text({
      "de": "Spiele <code dir=\"ltr\">I – V – vi – IV</code> in ruhigen Vierteln und zähle dabei laut von 20 bis 1 oder lies ein paar Zeilen vor. Der Groove darf nicht wackeln.",
      "en": "Play <code dir=\"ltr\">I – V – vi – IV</code> in calm quarter notes while counting out loud from 20 to 1 or reading a few lines. The groove must not wobble."
    }),
    anchor: text({
      "de": "Schlag jeden Akkord nur einmal auf der 1 an und singe frei über dem Nachklang. So bleibt Raum für Ausdruck, Atem und saubere Akkordwechsel.",
      "en": "Play each chord only once on beat 1 and sing freely over the ringing sound. This leaves room for expression, breath and clean chord changes."
    }),
    open: text({
      "de": "Halte nur Grundton und Quinte und singe darüber eine kleine Melodie oder einzelne Intervalle. Das festigt die Stimme, ohne dass ein Griffwechsel ablenkt.",
      "en": "Hold just the root and fifth and sing a short melody or single intervals above. This steadies your voice without chord changes to distract you."
    }),
    early: text({
      "de": "In Pop und Soul kommt die Stimme oft einen halben Schlag <em>vor</em> der 1, auf <code dir=\"ltr\">4+</code>. Der Akkord wechselt erst auf der 1. Klopfe Viertel und singe nur Phrasen, die auf „und“ beginnen.",
      "en": "In pop and soul the voice often comes in half a beat <em>before</em> beat 1, on <code dir=\"ltr\">4+</code>. The chord only changes on beat 1. Tap quarter notes and sing only phrases that start on “and”."
    }),
    hold: text({
      "de": "Der Bass wandert, deine Stimme bleibt auf {note}. Über {clash} reibt der Ton kurz als None: Halte genau diese Spannung. Danach umgekehrt: einen Akkord halten und Tonleitern darüber singen.",
      "en": "The bass moves, your voice stays on {note}. Over {clash} the note briefly rubs as a 9th: hold exactly this tension. Then reverse it: hold one chord and sing scales above it."
    })
  },
  sec3After: text({
    "de": "<strong>Übung 6, die Handyaufnahme:</strong> Nimm 20 Sekunden von deiner Schleife auf. Beim Anhören fallen verschluckte Schläge und verrutschte Einsätze sofort auf.",
    "en": "<strong>Drill 6, the phone recording:</strong> Record 20 seconds of your loop. When you listen back, swallowed beats and late entries stand out at once."
  }),

  sec4Tag: text({
    "de": "4. Instrument-Tipps & Stolperfallen",
    "en": "4. Instrument Tips & Common Traps"
  }),
  sec4Chip: text({
    "de": "Gitarre, Klavier & Stimme",
    "en": "Guitar, Piano & Voice"
  }),
  sec4Title: text({
    "de": "Worauf es je nach Instrument ankommt",
    "en": "What Matters on Each Instrument"
  }),
  swingTitle: text({
    "de": "Gitarre: Der Unterarm ist ein Pendel",
    "en": "Guitar: your forearm is a pendulum"
  }),
  swingAria: text({
    "de": "Schlagmuster",
    "en": "Strumming pattern"
  }),
  swingAll: text({ "de": "Jeder Schlag klingt", "en": "Every strum sounds" }),
  swingGaps: text({ "de": "Mit Lücken", "en": "With gaps" }),
  swingStage: text({
    "de": "Der Unterarm schwingt acht gleiche Achtel ab und auf. Es klingen: {hits}",
    "en": "The forearm swings eight even eighth notes down and up. Sounding: {hits}"
  }),
  swingCaption: text({
    "de": "Der Arm schwingt immer im gleichen Raster, <em>ab, auf, ab, auf</em>, auch in Gesangspausen und bei Synkopen. Für eine Lücke hält er nicht an, sondern geht an den Saiten vorbei.",
    "en": "The arm always swings in the same grid, <em>down, up, down, up</em>, even during vocal rests and syncopations. For a gap it does not stop, it simply misses the strings."
  }),
  layerTitle: text({
    "de": "Klavier: Schicht für Schicht",
    "en": "Piano: layer by layer"
  }),
  layerAria: text({
    "de": "Schicht",
    "en": "Layer"
  }),
  layerOptions: [
    text({ "de": "1 Links", "en": "1 Left hand" }),
    text({ "de": "2 Dreiklänge dazu", "en": "2 Add triads" }),
    text({ "de": "3 Achtel dazu", "en": "3 Add eighths" })
  ],
  laneRight: text({ "de": "Rechte Hand", "en": "Right hand" }),
  laneLeft: text({ "de": "Linke Hand", "en": "Left hand" }),
  layerStage: [
    text({
      "de": "Zwei Takte: Gesang und linke Hand mit dem Grundton auf jeder 1",
      "en": "Two bars: voice and left hand with the root on each beat 1"
    }),
    text({
      "de": "Zwei Takte: dazu ruhige Dreiklänge der rechten Hand auf 1 und 3",
      "en": "Two bars: with calm right-hand triads on beats 1 and 3"
    }),
    text({
      "de": "Zwei Takte: Die rechte Hand spielt Achtel in gebrochenen Akkorden",
      "en": "Two bars: the right hand plays eighth notes as broken chords"
    })
  ],
  layerCaptions: [
    text({
      "de": "Beginne nur mit der linken Hand: Grundton auf der 1, dazu singen.",
      "en": "Start with the left hand only: root on beat 1 while you sing."
    }),
    text({
      "de": "Dann ruhige Dreiklänge der rechten Hand auf 1 und 3.",
      "en": "Then add calm right-hand triads on beats 1 and 3."
    }),
    text({
      "de": "Achtelmuster und Gegenmelodien kommen ganz zum Schluss.",
      "en": "Eighth-note patterns and counterlines come last."
    })
  ],
  keyTitle: text({
    "de": "Die richtige Tonart für deine Stimme",
    "en": "The right key for your voice"
  }),
  keyAria: text({
    "de": "Tonart",
    "en": "Key"
  }),
  keyOriginal: text({ "de": "Original", "en": "Original" }),
  keyDown: text({ "de": "2 Halbtöne tiefer", "en": "2 semitones lower" }),
  keyZone: text({
    "de": "bequeme Lage",
    "en": "comfortable range"
  }),
  keyStage: text({
    "de": "Melodie {notes} vor der bequemen Lage. Darüber liegen: {out}",
    "en": "Melody {notes} against the comfortable range. Above it: {out}"
  }),
  keyNone: text({ "de": "keine", "en": "none" }),
  keyCaptionOriginal: text({
    "de": "Der höchste Ton ragt aus der bequemen Lage heraus. Wer um hohe Töne kämpft, verliert schnell auch die Hände.",
    "en": "The highest note sticks out of the comfortable range. If you struggle for high notes, your hands quickly fall apart too."
  }),
  keyCaptionDown: text({
    "de": "Alle Töne liegen bequem, die Abstände bleiben gleich. Transponieren um ±2 Halbtöne oder ein <strong>Kapodaster</strong> reicht oft. Das Kapodaster macht die Griffe höher. Tiefer geht es, wenn du die Griffe einer tieferen Tonart spielst.",
    "en": "All notes sit comfortably and the distances stay the same. Transposing by ±2 semitones or using a <strong>capo</strong> is often enough. A capo raises your chord shapes. To go lower, play the shapes of a lower key."
  }),
  sec4Breath: text({
    "de": "<strong>Atempausen einplanen:</strong> Oft stolpert man nicht <em>in</em> einer Zeile, sondern vor der nächsten. Plane dort bewusst eine Viertel zum Atmen ein, wie im Bild zu den fünf Schritten. Das Instrument spielt weiter.",
    "en": "<strong>Plan your breaths:</strong> People often stumble not <em>within</em> a line but before the next one. Plan a quarter-note breath there on purpose, as in the picture with the five steps. The instrument keeps playing."
  }),
  sec4Tip: text({
    "de": "<strong>Lauscher-Tipp:</strong> Singe in <strong>Solfège</strong> und <strong>Melodien</strong> den gesuchten Ton laut, bevor du tippst. So arbeiten Ohr, Stimme und Hand zusammen.",
    "en": "<strong>Lauscher tip:</strong> In <strong>Solfège</strong> and <strong>Melodies</strong>, sing the note out loud before you tap. That way ear, voice and hand work together."
  })
});
