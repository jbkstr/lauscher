// Lauscher • Wissen – guides/12-tablature-ear
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "tablature-ear", {
  tagClass: "tag-sage",
  tag: text({
    "de": "Anleitung • Tabulatur",
    "en": "How It Works • Tablature"
  }),
  title: text({
    "de": "So funktioniert „Tab nach Gehör“",
    "en": "How “Tab by ear” works"
  }),
  lead: text({
    "de": "Du hörst eine kurze Phrase und prüfst, welcher Tab dazu passt. So merkst du auch bei Tabs aus dem Internet, ob eine Zahl nicht stimmt.",
    "en": "You hear a short phrase and check which tab matches it. That is also how you can tell when a number in a tab from the internet is wrong."
  }),
  sections: html({
    de: `
      <h3>So läuft eine Runde</h3>
      <ul class="article-steps-list">
        <li><strong>1. Hören:</strong> Tippe auf <strong>Abspielen</strong>. Alle drei Tabs beginnen auf derselben Stelle. <strong>Startton</strong> spielt nur den ersten Ton, <strong>Phrase</strong> alles noch einmal.</li>
        <li><strong>2. Vergleichen:</strong> Suche die Stellen, an denen sich die Tabs unterscheiden, und höre genau dort hin.</li>
        <li><strong>3. Antworten:</strong> Tippe auf den passenden Tab. Danach klingt die Phrase noch einmal, und die Markierung läuft mit. Ein Tipp geht sofort weiter.</li>
        <li><strong>4. Fehler:</strong> Die abweichende Zahl wird umrahmt. Mit <strong>Deine Wahl</strong> und <strong>Gesucht</strong> hörst du beide im Vergleich. Dieselbe Phrase kommt später noch einmal.</li>
      </ul>

      <h3>Die vier Stufen</h3>
      <ul class="article-steps-list">
        <li><strong>Stufe 1, Auf oder ab:</strong> Drei oder vier Töne. Entscheidend ist, wo die Melodie steigt und wo sie fällt.</li>
        <li><strong>Stufe 2, Auf den Bund genau:</strong> Fünf Töne. Eine Zahl liegt ein bis zwei Bünde daneben, oder zwei Töne sind vertauscht.</li>
        <li><strong>Stufe 3, Riffs mit Rhythmus:</strong> Ein Takt mit vier leisen Vorschlägen. Hälse und Balken zeigen, welche Töne kurz sind.</li>
        <li><strong>Stufe 4, Fehler finden:</strong> Jetzt gibt es nur einen Tab, und eine Zahl darin ist falsch. Finde den Ton, der anders klingt. Der erste stimmt immer. Nach einem Fehler vergleichst du <strong>Wie im Tab</strong> mit <strong>Gespielt</strong>.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Zu schnell?</h4>
        <p>Stell das Tempo niedriger ein. Mitsummen hilft: Wer einen Ton singt, merkt leichter, ob der nächste höher oder tiefer liegt.</p>
      </div>
    `,
    en: `
      <h3>How a round works</h3>
      <ul class="article-steps-list">
        <li><strong>1. Listen:</strong> Tap <strong>Play</strong>. All three tabs start in the same place. <strong>First note</strong> plays only the first note, <strong>Phrase</strong> plays everything again.</li>
        <li><strong>2. Compare:</strong> Find the spots where the tabs differ and listen closely right there.</li>
        <li><strong>3. Answer:</strong> Tap the matching tab. The phrase then sounds once more and a marker follows along. A tap moves on straight away.</li>
        <li><strong>4. Mistakes:</strong> The number that differs gets a frame. <strong>Your pick</strong> and <strong>Target</strong> let you hear both side by side. The same phrase comes back later.</li>
      </ul>

      <h3>The four levels</h3>
      <ul class="article-steps-list">
        <li><strong>Level 1, up or down:</strong> Three or four notes. What counts is where the melody rises and where it falls.</li>
        <li><strong>Level 2, exactly the right fret:</strong> Five notes. One number is one or two frets off, or two notes are swapped.</li>
        <li><strong>Level 3, riffs with rhythm:</strong> One bar after four quiet clicks. Stems and beams show which notes are short.</li>
        <li><strong>Level 4, find the mistake:</strong> Now there is only one tab, and one number in it is wrong. Find the note that sounds different. The first one is always right. After a mistake, compare <strong>As written</strong> with <strong>As played</strong>.</li>
      </ul>

      <div class="article-highlight-box">
        <h4>Too fast?</h4>
        <p>Turn the tempo down. Humming along helps: if you sing a note, it is easier to tell whether the next one is higher or lower.</p>
      </div>
    `
  })
});
