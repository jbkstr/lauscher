// Lauscher • Wissen – guides/15-tablature-place
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "tablature-place", {
  tagClass: "tag-lilac",
  tag: text({
    "de": "Anleitung • Tabulatur",
    "en": "How It Works • Tablature"
  }),
  title: text({
    "de": "So funktioniert „Griffe setzen“",
    "en": "How “Find the frets” works"
  }),
  lead: text({
    "de": "Hier setzt du selbst: Du liest einen Ton oder Akkord und tippst auf dem Griffbrett auf Saite und Bund.",
    "en": "Here you do the placing: you read a note or chord and tap the string and fret on the fretboard."
  }),
  sections: html({
    de: `
      <h3>So läuft eine Runde</h3>
      <ul class="article-steps-list">
        <li><strong>1. Lesen:</strong> Die Bühne nennt einen Ton oder Akkord. Das Griffbrett liegt wie im Tab, die hohe Saite oben.</li>
        <li><strong>2. Setzen:</strong> Tippe auf Saite und Bund. Jeder Tipp klingt. Nochmal tippen nimmt den Finger wieder weg, ein anderer Bund auf derselben Saite verschiebt ihn.</li>
        <li><strong>3. Werten:</strong> Töne zählen sofort. Bei Akkorden tippst du auf <strong>Prüfen</strong>, sobald dein Griff steht.</li>
        <li><strong>4. Fehler:</strong> Markiert wird nur, was nicht passt. Mit <strong>Gesucht</strong> hörst du dann, wie der Akkord klingen soll. Mit <strong>Weiter</strong> löst du die Aufgabe auf.</li>
      </ul>

      <h3>Die fünf Stufen</h3>
      <ul class="article-steps-list">
        <li><strong>Stufe 1, ein Ton:</strong> Stammtöne bis zum 4. Bund. Eine richtige Stelle genügt, die Ringe zeigen danach die übrigen.</li>
        <li><strong>Stufe 2, alle Stellen:</strong> Alle zwölf Töne in Ausschnitten bis zum 12. Bund. Hier suchst du jede Stelle, an der der Ton liegt.</li>
        <li><strong>Stufe 3, offene Griffe:</strong> Acht Akkorde mit leeren Saiten.</li>
        <li><strong>Stufe 4, Septakkorde:</strong> Acht offene Griffe mit Septime.</li>
        <li><strong>Stufe 5, Barré und Powerchords:</strong> Verschiebbare Formen bis zum 9. Bund, ohne leere Saiten.</li>
      </ul>
      <p>Stufe 1 und 2 gibt es auch für den Bass, die Akkordstufen nur für die Gitarre.</p>

      <h3>Wann ein Griff zählt</h3>
      <ul class="article-steps-list">
        <li><strong>Nur Akkordtöne:</strong> Kein Ton gehört woandershin, und keiner fehlt. Bei Septakkorden darf die Quinte fehlen, wie im üblichen C7.</li>
        <li><strong>Grundton unten:</strong> Der tiefste Ton ist der Grundton.</li>
        <li><strong>Spielbar:</strong> Vier Finger reichen aus. Es muss nicht der bekannteste Griff sein, und drei Saiten genügen oft.</li>
        <li><strong>Unberührte Saiten:</strong> Sie bleiben stumm.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Mit der Tastatur</h4>
        <p>Die Pfeiltasten bewegen dich über das Griffbrett, Enter oder die Leertaste setzt, Entf leert die Saite. Sind Tastaturkürzel eingeschaltet, setzt eine Ziffer direkt den Bund auf der aktuellen Saite.</p>
      </div>
    `,
    en: `
      <h3>How a round works</h3>
      <ul class="article-steps-list">
        <li><strong>1. Read:</strong> The stage names a note or chord. The fretboard is laid out like a tab, with the high string at the top.</li>
        <li><strong>2. Place:</strong> Tap a string and fret. Every tap sounds. Tap again to lift the finger, or tap another fret on the same string to move it.</li>
        <li><strong>3. Check:</strong> Notes count right away. For chords, tap <strong>Check</strong> once your shape is ready.</li>
        <li><strong>4. Mistakes:</strong> Only what doesn’t fit is marked. <strong>Target</strong> then lets you hear how the chord should sound. <strong>Next</strong> shows you the answer.</li>
      </ul>

      <h3>The five levels</h3>
      <ul class="article-steps-list">
        <li><strong>Level 1, one note:</strong> Natural notes up to fret 4. One correct spot is enough, and the rings then show you the others.</li>
        <li><strong>Level 2, every spot:</strong> All twelve notes in sections up to fret 12. Here you look for every spot where the note sits.</li>
        <li><strong>Level 3, open chords:</strong> Eight chords with open strings.</li>
        <li><strong>Level 4, seventh chords:</strong> Eight open chords with a seventh.</li>
        <li><strong>Level 5, barre and power chords:</strong> Movable shapes up to fret 9, without open strings.</li>
      </ul>
      <p>Levels 1 and 2 are also available for bass, the chord levels are for guitar only.</p>

      <h3>When a shape counts</h3>
      <ul class="article-steps-list">
        <li><strong>Chord notes only:</strong> No note is out of place and none is missing. In seventh chords the fifth may be left out, as in the usual C7.</li>
        <li><strong>Root at the bottom:</strong> The lowest note is the root note.</li>
        <li><strong>Playable:</strong> Four fingers are enough. It doesn’t have to be the best-known shape, and three strings are often enough.</li>
        <li><strong>Untouched strings:</strong> They stay silent.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Using a keyboard</h4>
        <p>The arrow keys move you around the fretboard, Enter or Space places a note, and Delete clears the string. With keyboard shortcuts turned on, a number key places that fret on the current string.</p>
      </div>
    `
  })
});
