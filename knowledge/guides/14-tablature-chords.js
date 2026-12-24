// Lauscher • Wissen – guides/14-tablature-chords
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "tablature-chords", {
  tagClass: "tag-lilac",
  tag: text({
    "de": "Anleitung • Tabulatur",
    "en": "How It Works • Tablature"
  }),
  title: text({
    "de": "So funktioniert „Akkorde im Tab“",
    "en": "How “Chords in tabs” works"
  }),
  lead: text({
    "de": "Ein Akkord steht im Tab als Zahlenbild. Hier lernst du, dieses Bild auf einen Blick zu erkennen, statt jede Zahl einzeln zu lesen.",
    "en": "In a tab, a chord is a pattern of numbers. Here you learn to recognize that pattern at a glance instead of reading every number."
  }),
  sections: html({
    de: `
      <h3>So läuft eine Runde</h3>
      <ul class="article-steps-list">
        <li><strong>1. Ansehen:</strong> Zahlen übereinander schlägst du zusammen an, Zahlen nebeneinander nacheinander. Auf einer Linie ohne Zahl klingt die Saite nicht mit.</li>
        <li><strong>2. Anhören, wenn du magst:</strong> <strong>Akkord anhören</strong> spielt den Griff. So hörst du auch, ob er nach Dur oder Moll klingt.</li>
        <li><strong>3. Antworten:</strong> Tippe auf den passenden Namen. Danach nennt die Bühne die Töne des Griffs.</li>
        <li><strong>4. Fehler:</strong> Die Bühne sagt dir, woran du deinen gewählten Akkord erkennen würdest. Mit <strong>Deine Wahl</strong> und <strong>Gesucht</strong> vergleichst du beide im Klang.</li>
      </ul>

      <h3>Die vier Stufen</h3>
      <ul class="article-steps-list">
        <li><strong>Stufe 1, offene Griffe:</strong> Acht Griffe mit leeren Saiten, zuerst zusammen, dann Ton für Ton.</li>
        <li><strong>Stufe 2, Septakkorde:</strong> Acht offene Griffe mit Septime. Sie bringt Spannung in den Klang.</li>
        <li><strong>Stufe 3, zerlegt:</strong> Griffe aus Stufe 1 und 2 als Zupfmuster. Setze die Zahlen im Kopf wieder zu einem Griff zusammen.</li>
        <li><strong>Stufe 4, Barré und Powerchords:</strong> Hier kannst du die Form verschieben, der Name wandert mit. Ein Powerchord hat nur Grundton und Quinte, deshalb ist er weder Dur noch Moll.</li>
      </ul>

      <h3>Darauf kannst du achten</h3>
      <ul class="article-steps-list">
        <li><strong>Die unterste Zahl:</strong> Bei allen Griffen in dieser Übung ist der tiefste Ton der Grundton.</li>
        <li><strong>Gleiche Zahlen, andere Saiten:</strong> E-Dur und a-Moll haben fast dasselbe Zahlenbild. Bei a-Moll liegt es eine Linie höher.</li>
        <li><strong>Dur oder Moll:</strong> Der Unterschied ist eine einzige Zahl, einen Bund auseinander.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Ein Akkord, viele Griffe</h4>
        <p>Jeden Akkord kann man an mehreren Stellen greifen. In den Stufen 1 bis 3 siehst du immer den gleichen Griff, in Stufe 4 manche Akkorde an zwei Stellen. Weitere findest du im Griffbrett unter „Werkzeuge“.</p>
      </div>
    `,
    en: `
      <h3>How a round works</h3>
      <ul class="article-steps-list">
        <li><strong>1. Look:</strong> You strum stacked numbers together and pick numbers side by side one after another. A line without a number means that string stays silent.</li>
        <li><strong>2. Listen if you like:</strong> <strong>Hear Chord</strong> plays the chord. That way you can also hear whether it sounds major or minor.</li>
        <li><strong>3. Answer:</strong> Tap the matching name. The stage then tells you the notes in the chord.</li>
        <li><strong>4. Mistakes:</strong> The stage tells you how to spot the chord you picked. Use <strong>Your pick</strong> and <strong>Target</strong> to compare how they sound.</li>
      </ul>

      <h3>The four levels</h3>
      <ul class="article-steps-list">
        <li><strong>Level 1, open chords:</strong> Eight chords with open strings, first together, then note by note.</li>
        <li><strong>Level 2, seventh chords:</strong> Eight open chords with a seventh, which adds tension to the sound.</li>
        <li><strong>Level 3, broken chords:</strong> Chords from levels 1 and 2 as picking patterns. Put the numbers back together into one chord in your mind.</li>
        <li><strong>Level 4, barre and power chords:</strong> You can move these shapes, and the name moves with them. A power chord has only the root and the fifth, so it is neither major nor minor.</li>
      </ul>

      <h3>What to look for</h3>
      <ul class="article-steps-list">
        <li><strong>The lowest number:</strong> In every chord in this exercise, the lowest note is the root.</li>
        <li><strong>Same numbers, different strings:</strong> E major and A minor have almost the same pattern. For A minor it sits one line higher.</li>
        <li><strong>Major or minor:</strong> The difference is a single number, one fret apart.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>One chord, many shapes</h4>
        <p>You can play every chord in several places. In levels 1 to 3 you always see the same shape, in level 4 some chords appear in two places. You will find more on the fretboard under “Tools”.</p>
      </div>
    `
  })
});
