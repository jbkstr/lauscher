// Lauscher • Wissen – copy/solfege
"use strict";

registerData("SOLFEGE_REFERENCE_COPY", {
  sub: text({
    de: "Sieben Silben und ihr Weg zum Grundton",
    en: "Seven syllables and their way home"
  }),
  stepsTag: text({
    de: "Tonstufen",
    en: "Scale degrees"
  }),
  stepsTitle: text({
    de: "Jede Stufe hat ihren Platz und ihren Zug",
    en: "Every degree has its place and its pull"
  }),
  stepsLead: text({
    de: "Solfège gibt jeder Tonstufe eine Silbe. Die Treppe zeigt die Abstände: <strong>1</strong> ist ein Ganzton, <strong>½</strong> ein Halbton. Die Pfeile zeigen den Weg nach Hause, von <em>Do bis Fa</em> abwärts, ab <em>Sol</em> aufwärts.",
    en: "Solfège gives every scale degree a syllable. The staircase shows the distances: <strong>1</strong> is a whole tone, <strong>½</strong> a semitone. The arrows show the way home, downward from <em>Do to Fa</em>, upward from <em>Sol</em>."
  }),
  stepsListen: text({
    de: "Beim Antippen hörst du kurz den Grundakkord, dann die Stufe und ihre <strong>Auflösung zur Tonika (Do)</strong>. Der Knopf spielt vorher eine ganze Kadenz, damit dein Ohr sicher weiß, wo „zu Hause“ ist: <strong>I – vi – IV – V</strong> in Dur, <strong>i – VI – iv – V</strong> in Moll.",
    en: "Tap a degree to hear the home chord, then the degree and its <strong>resolution to the tonic (Do)</strong>. The button plays a full cadence first, so your ear knows for sure where home is: <strong>I – vi – IV – V</strong> in major, <strong>i – VI – iv – V</strong> in minor."
  }),
  minorNote: text({
    de: "Lauscher nutzt auch in Moll <strong>Do-basiertes Solfège</strong>: Der Grundton heißt immer Do, die drei erniedrigten Stufen heißen <strong>Me</strong> (♭3), <strong>Le</strong> (♭6) und <strong>Te</strong> (♭7).",
    en: "Lauscher uses <strong>Do-based solfège</strong> in minor too: the root is always Do, and the three lowered degrees are called <strong>Me</strong> (♭3), <strong>Le</strong> (♭6) and <strong>Te</strong> (♭7)."
  }),
  moveTag: text({
    de: "Bewegliches Do",
    en: "Movable Do"
  }),
  moveTitle: text({
    de: "Do wandert mit der Tonart",
    en: "Do moves with the key"
  }),
  moveLead: text({
    de: "Die Silben hängen nicht an festen Tasten. Wähle einen Grundton und sieh zu, wie die ganze Reihe mitwandert.",
    en: "The syllables are not tied to fixed keys. Pick a root and watch the whole row move along."
  }),
  moveKeyLabel: text({
    de: "Grundton",
    en: "Root"
  }),
  moveCaption: text({
    de: "<strong>Do liegt auf <code>{note}</code>.</strong> Die Tasten wechseln, die Abstände bleiben gleich. Deshalb erkennst du eine Melodie in jeder Tonart an denselben Silben.",
    en: "<strong>Do sits on <code>{note}</code>.</strong> The keys change, the distances stay the same. That is why a melody keeps the same syllables in every key."
  }),
  movePlay: text({
    de: "▶ Tonleiter",
    en: "▶ Scale"
  })
});
