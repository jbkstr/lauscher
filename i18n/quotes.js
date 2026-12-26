/**
 * Lauscher • Kurze Gedanken auf der Startseite. Einträge ohne Rubrik sind
 * Überschriften. Ohne Modusbindung passt ein Gedanke zu jedem Einstieg.
 */
"use strict";

registerColocatedQuotes({
  "hero.welcome": {
    de: "Willkommen",
    en: "Welcome"
  },
  "hero.listen": {
    de: "Hörimpuls",
    en: "Listening tip"
  },
  "hero.practice": {
    de: "Übetipp",
    en: "Practice tip"
  },
  "hero.pause": {
    de: "Kleine Pause",
    en: "Take a moment"
  },
  "hero.discover": {
    de: "Zum Entdecken",
    en: "Try this"
  },
  "hero.ears": {
    badge: "hero.welcome",
    de: "Meine Ohren sind schon wach. Was wollen wir heute hören?",
    en: "My ears are wide awake. What shall we listen to today?"
  },
  "hero.company": {
    badge: "hero.welcome",
    de: "Schön, dass du da bist. Ich lausche mit.",
    en: "Glad you’re here. I’ll listen along."
  },
  "hero.paws": {
    badge: "hero.welcome",
    de: "Ohren gespitzt, Pfoten locker. Bereit?",
    en: "Ears up, paws relaxed. Ready?"
  },
  "hero.time": {
    badge: "hero.welcome",
    de: "Heute nur Zeit für ein paar Töne? Ich bin dabei.",
    en: "Only have time for a few notes today? Count me in."
  },
  "hero.breath": {
    badge: "hero.pause",
    de: "Ich lass die Schultern sinken und atme erst mal aus.",
    en: "I’m letting my shoulders drop and taking a slow breath out."
  },
  "hero.quiet": {
    badge: "hero.pause",
    de: "Psst. Welches Geräusch hörst du gerade im Hintergrund?",
    en: "Shh. What sound can you hear in the background right now?"
  },
  "hero.song": {
    badge: "hero.discover",
    de: "Wenn dein Lieblingslied läuft, folge mal nur dem Bass.",
    en: "Next time you hear your favorite song, follow just the bass."
  },
  "hero.memory": {
    badge: "hero.discover",
    de: "Denk an ein Lied. Hörst du den Anfang schon im Kopf?",
    en: "Think of a song. Can you hear the opening in your head?"
  },
  "hero.echo": {
    badge: "hero.discover",
    de: "Klopf deinen Namen. Wie klingt er als Rhythmus?",
    en: "Tap out your name. What does it sound like as a rhythm?"
  },
  "hero.sounds": {
    badge: "hero.discover",
    de: "Woran erkennst du eine vertraute Stimme mit geschlossenen Augen?",
    en: "With your eyes closed, how do you recognize a familiar voice?"
  },
  "hero.mistake": {
    badge: "hero.practice",
    de: "Noch unsicher? Such dir für den nächsten Versuch ein einziges Detail aus.",
    en: "Still unsure? Pick just one detail to focus on next time."
  },
  "hero.small": {
    badge: "hero.practice",
    de: "Ein kleiner Schritt reicht. Wir haben Zeit.",
    en: "One small step is enough. We’ve got time."
  },
  "hero.interval": {
    badge: "hero.listen",
    modes: ["interval-melodic", "interval-melodic-down"],
    de: "Ich summ den ersten Ton mit. Wie weit springt der zweite?",
    en: "I’m humming the first note. How far does the second one jump?"
  },
  "hero.distance": {
    badge: "hero.listen",
    modes: ["interval-melodic", "interval-melodic-down", "interval-harmonic", "interval-drone", "interval-custom"],
    de: "Liegen die beiden Töne nah beieinander oder weit auseinander?",
    en: "Do the two notes sound close together or far apart?"
  },
  "hero.together": {
    badge: "hero.listen",
    modes: ["interval-harmonic", "interval-drone"],
    de: "Kannst du aus dem Zusammenklang den höheren Ton heraussummen?",
    en: "Can you hum the higher of the two notes you hear together?"
  },
  "hero.tuning": {
    badge: "hero.listen",
    modes: ["intonation"],
    de: "Hör erst auf den Klang im Hintergrund. Wie passt der nächste Ton dazu?",
    en: "Listen to the background sound first. How does the next note fit?"
  },
  "hero.chord": {
    badge: "hero.listen",
    modes: ["interval-chords", "chord-arp-up", "chord-arp-down", "jazz-voicings"],
    de: "Wie würdest du diesen Akkord mit einem einzigen Wort beschreiben?",
    en: "How would you describe this chord in just one word?"
  },
  "hero.arpeggio": {
    badge: "hero.listen",
    modes: ["chord-arp-up", "chord-arp-down"],
    de: "Stell dir die Töne des Akkords einmal alle gleichzeitig vor.",
    en: "Imagine all the notes of the chord sounding at once."
  },
  "hero.bass": {
    badge: "hero.listen",
    modes: ["chord-inversions", "chord-type-inversion", "interval-chords", "jazz-voicings"],
    de: "Ich spitz die Ohren für den tiefsten Ton. Wo sitzt er im Akkord?",
    en: "I’m listening for the lowest note. Where does it fit in the chord?"
  },
  "hero.ending": {
    badge: "hero.listen",
    modes: ["cadence", "cadence-minor", "cadence-endings", "cadence-endings-minor", "aural-cadence"],
    de: "Klingt das schon nach Schluss? Oder erwartest du noch einen Akkord?",
    en: "Does that sound like the end to you, or do you want to hear one more chord?"
  },
  "hero.movement": {
    badge: "hero.listen",
    modes: ["cadence", "cadence-minor", "cadence-dictation", "jazz-progressions", "modes-cadence", "modulation"],
    de: "Ich folge dem Bass. Wo bleibt er liegen, wo bewegt er sich?",
    en: "I’m following the bass. Where does it stay put, and where does it move?"
  },
  "hero.center": {
    badge: "hero.listen",
    modes: ["solfege", "modes-scale", "modes-char", "modes-cadence", "modulation"],
    de: "Halt den Grundton im Kopf. Wie klingt der nächste Ton dazu?",
    en: "Keep the tonic in mind. How does the next note sound against it?"
  },
  "hero.contour": {
    badge: "hero.listen",
    modes: ["melody", "jazz-phrases", "phrase-errors", "phrase-features", "aural-features", "notation-melody-dictation"],
    de: "Zeichne die Melodie mit dem Finger in die Luft. Wo kehrt sie um?",
    en: "Trace the melody in the air with your finger. Where does it change direction?"
  },
  "hero.hum": {
    badge: "hero.listen",
    modes: ["melody", "jazz-phrases", "phrase-errors", "notation-melody-dictation"],
    de: "Ich summ den Anfang im Kopf weiter. Wie endet die Melodie?",
    en: "I’m humming the opening in my head. How does the melody end?"
  },
  "hero.voices": {
    badge: "hero.listen",
    modes: ["voice-listening", "notation-two-voice", "sing-voice"],
    de: "Ich folge erst einer Stimme. Was macht die andere in der Zwischenzeit?",
    en: "I’m following one voice first. What’s the other one doing at the same time?"
  },
  "hero.pulse": {
    badge: "hero.practice",
    modes: ["rhythm-tap", "rhythm-meter", "rhythm-groove", "rhythm-dictation", "aural-pulse", "notation-rhythm-entry"],
    de: "Meine Pfote hält den Puls. Auch in den Pausen.",
    en: "My paw keeps the beat, even through the rests."
  },
  "hero.beat": {
    badge: "hero.practice",
    modes: ["rhythm-tap", "rhythm-meter", "rhythm-groove", "rhythm-dictation", "aural-pulse", "notation-rhythm-entry"],
    de: "Wipp im Takt mit. Wo spürst du die Eins?",
    en: "Sway with the beat. Where do you feel the downbeat?"
  },
  "hero.eq": {
    badge: "hero.listen",
    modes: ["prod-eq-noise"],
    de: "Hör das Rauschen erst neutral. Was tritt mit dem EQ hervor?",
    en: "Listen to the noise with the EQ off first. What stands out with it on?"
  },
  "hero.stereo": {
    badge: "hero.listen",
    modes: ["prod-soundstage"],
    de: "Stell dir die Band vor. Wo steht das Instrument, das du suchst?",
    en: "Picture the band. Where’s the instrument you’re listening for?"
  },
  "hero.tone": {
    badge: "hero.listen",
    modes: ["prod-tone"],
    de: "Ich ordne den Ton erst grob ein. Klingt er tief, mittelhoch oder hoch?",
    en: "I start with a rough guess. Is the pitch low, in the middle, or high?"
  },
  "hero.clef": {
    badge: "hero.practice",
    modes: ["notation-treble", "notation-bass", "notation-alto", "notation-tenor", "notation-mixed", "notation-grand"],
    de: "Kennst du eine Note in diesem Schlüssel? Zähl von dort aus weiter.",
    en: "Know a note in this clef? Count from there."
  },
  "hero.read": {
    badge: "hero.practice",
    modes: ["notation-interval-melodic", "notation-interval-harmonic", "notation-interval-mixed", "notation-build-melodic", "notation-build-harmonic", "notation-build-mixed", "notation-melody-entry"],
    de: "Beim Zählen der Notennamen zählt der erste schon mit.",
    en: "When you count letter names for an interval, the first one counts too."
  },
  "hero.spelling": {
    badge: "hero.practice",
    modes: ["notation-chords", "notation-chord-build"],
    de: "Welche Note steht ganz unten? Sie muss nicht der Grundton sein.",
    en: "Which note is at the bottom? It might not be the root."
  },
  "hero.key": {
    badge: "hero.practice",
    modes: ["notation-key-id", "notation-scales"],
    de: "Welche Töne verändern die Vorzeichen? Geh sie der Reihe nach durch.",
    en: "Which notes do the sharps or flats change? Check them one at a time."
  },
  "hero.meter": {
    badge: "hero.practice",
    modes: ["notation-meter"],
    de: "Schau zuerst auf die untere Zahl. Für welchen Notenwert steht sie?",
    en: "Look at the bottom number first. What note value does it stand for?"
  },
  "hero.tabs": {
    badge: "hero.practice",
    modes: ["tab-read", "tab-place", "tab-chords", "tab-dictation"],
    de: "Beim Tab zeigt die Linie die Saite und die Zahl den Bund.",
    en: "In tab, the line tells you the string and the number tells you the fret."
  },
  "hero.sing": {
    badge: "hero.practice",
    modes: ["sing-sight", "sing-degree", "sing-interval", "sing-melody", "sing-voice"],
    de: "Stell dir den Ton erst leise vor, bevor du ihn singst.",
    en: "Try hearing the note in your head before you sing it."
  },
  "hero.keys": {
    badge: "hero.practice",
    modes: ["midi-interval", "midi-chord", "midi-scale"],
    de: "Bevor du die Tasten drückst, stell dir den Klang vor.",
    en: "Imagine the sound before you press the keys."
  }
});
