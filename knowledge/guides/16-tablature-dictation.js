// Lauscher • Wissen – guides/16-tablature-dictation
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "tablature-dictation", {
  tagClass: "tag-lilac",
  tag: text({
    "de": "Anleitung • Tabulatur",
    "en": "How It Works • Tablature"
  }),
  title: text({
    "de": "So funktioniert „Tab-Diktat“",
    "en": "How “Tab dictation” works"
  }),
  lead: text({
    "de": "Du hörst eine kurze Phrase und schreibst sie Ton für Ton als Tab auf. So übst du, was du beim Heraushören eigener Lieder brauchst.",
    "en": "You hear a short phrase and write it down as a tab, note by note. That’s the skill you need to work out songs by ear."
  }),
  sections: html({
    de: `
      <h3>So läuft eine Runde</h3>
      <ul class="article-steps-list">
        <li><strong>1. Hören:</strong> Die Phrase klingt sofort. Mit <strong>Phrase anhören</strong> hörst du sie so oft, wie du magst. Eine Markierung läuft im Tab mit und zeigt, welcher Ton gerade klingt.</li>
        <li><strong>2. Schreiben:</strong> Tippe auf dem Griffbrett auf Saite und Bund. Der Ton klingt, seine Zahl steht am markierten Platz im Tab, und der nächste Platz ist dran.</li>
        <li><strong>3. Vergleichen:</strong> <strong>Mein Tab</strong> spielt, was du bisher geschrieben hast. Tippe im Tab auf einen Platz, um ihn zu hören und zu ändern. Die Löschtaste nimmt einen Ton wieder weg.</li>
        <li><strong>4. Prüfen:</strong> Gewertet wird erst mit <strong>Prüfen</strong>. Was stimmt, bekommt ein Häkchen und bleibt stehen. Zum ersten falschen Ton erfährst du, ob er zu hoch oder zu tief ist.</li>
      </ul>
      <p>Mit <strong>Weiter</strong> löst du eine Aufgabe auf und siehst den ganzen Tab.</p>

      <h3>Die vier Stufen</h3>
      <ul class="article-steps-list">
        <li><strong>Stufe 1, kurze Phrase:</strong> Drei oder vier Töne. Der erste steht schon da.</li>
        <li><strong>Stufe 2, fünf Töne:</strong> Kleine Melodien. Der erste Ton steht schon da.</li>
        <li><strong>Stufe 3, Riffs:</strong> Ein Takt. Der Rhythmus steht unter den Linien, du suchst die Töne. Vier leise Viertel zählen vor.</li>
        <li><strong>Stufe 4, ohne Startton:</strong> Melodien und Riffs, bei denen du auch den ersten Ton selbst findest.</li>
      </ul>

      <h3>Wann ein Ton zählt</h3>
      <ul class="article-steps-list">
        <li><strong>Der Klang entscheidet:</strong> Viele Töne liegen auf mehreren Saiten. Jede Stelle, die genauso hoch klingt, ist richtig.</li>
        <li><strong>Der Ausschnitt hilft:</strong> Alle Töne der Phrase liegen in den fünf Bünden, die du siehst.</li>
        <li><strong>Der erste Versuch zählt:</strong> Danach darfst du in Ruhe verbessern.</li>
      </ul>

      <div class="article-highlight-box" data-tab-instrument="bass">
        <h4>Für den Bass</h4>
        <p>Setz am besten Kopfhörer auf. Aus dem Handylautsprecher kommen tiefe Basstöne nur leise.</p>
      </div>

      <div class="article-highlight-box">
        <h4>Mit der Tastatur</h4>
        <p>Die Pfeiltasten bewegen dich über das Griffbrett, Enter oder die Leertaste schreibt den Ton, Entf löscht ihn. Sind Tastaturkürzel eingeschaltet, schreibt eine Ziffer direkt den Bund auf der aktuellen Saite.</p>
      </div>
    `,
    en: `
      <h3>How a round works</h3>
      <ul class="article-steps-list">
        <li><strong>1. Listen:</strong> The phrase plays right away. <strong>Hear phrase</strong> repeats it as often as you like. A marker moves along the tab and shows which note is sounding.</li>
        <li><strong>2. Write:</strong> Tap a string and fret on the fretboard. The note sounds, its number appears at the marked spot in the tab, and the next spot is up.</li>
        <li><strong>3. Compare:</strong> <strong>My tab</strong> plays what you have written so far. Tap a spot in the tab to hear it and change it. The delete key removes a note.</li>
        <li><strong>4. Check:</strong> Nothing counts until you tap <strong>Check</strong>. Correct notes get a check mark and stay. For the first wrong note you learn whether it is too high or too low.</li>
      </ul>
      <p><strong>Next</strong> solves the task and shows you the whole tab.</p>

      <h3>The four levels</h3>
      <ul class="article-steps-list">
        <li><strong>Level 1, short phrase:</strong> Three or four notes. The first one is given.</li>
        <li><strong>Level 2, five notes:</strong> Short melodies. The first note is given.</li>
        <li><strong>Level 3, riffs:</strong> One bar. The rhythm is written below the lines, you find the notes. Four quiet beats count you in.</li>
        <li><strong>Level 4, no first note:</strong> Melodies and riffs where you find the first note yourself too.</li>
      </ul>

      <h3>When a note counts</h3>
      <ul class="article-steps-list">
        <li><strong>The sound decides:</strong> Many notes can be played on more than one string. Every spot with exactly the same pitch is correct.</li>
        <li><strong>The section helps:</strong> All notes of the phrase are within the five frets you see.</li>
        <li><strong>The first try counts:</strong> After that you can take your time to improve it.</li>
      </ul>

      <div class="article-highlight-box" data-tab-instrument="bass">
        <h4>For bass</h4>
        <p>Headphones are best here. Phone speakers play low bass notes only quietly.</p>
      </div>

      <div class="article-highlight-box">
        <h4>Using a keyboard</h4>
        <p>The arrow keys move you around the fretboard, Enter or Space writes the note, and Delete removes it. With keyboard shortcuts turned on, a number key writes that fret on the current string.</p>
      </div>
    `
  })
});
