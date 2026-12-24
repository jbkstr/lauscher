// Lauscher • Wissen – articles/23-tablature
// Bilder (data-tab-figure) und Klänge (data-play-tab) stehen in TABLATURE_EXAMPLES (knowledge.js)
"use strict";

registerArticle({
  id: "art-check-tabs",
  icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h18M3 10h18M3 15h6M3 20h6"/><path d="m12.5 17.5 3 3 5.5-6"/></svg>',
  badgeClass: "badge-peach",
  title: text({
    "de": "Stimmt dieser Tab?",
    "en": "Is This Tab Right?"
  }),
  subtitle: text({
    "de": "In fünf Schritten mit den Ohren prüfen, ob die Zahlen richtig sind",
    "en": "Five steps to check by ear whether the numbers are right"
  }),
  tag: text({
    "de": "Praxis",
    "en": "Practice"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praxis</span>
        <h2>Stimmt dieser Tab?</h2>
        <p class="article-lead">Tabs aus dem Internet schreiben oft Fans nach Gehör. Manche sind sehr genau, in anderen stehen falsche Zahlen. Mit fünf Schritten findest du heraus, ob du einem Tab trauen kannst.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Unser Beispiel</h4>
          <p>So steht das Riff im Tab. Gespielt klingt es an einer Stelle anders. Findest du sie, bevor du weiterliest?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Wie im Tab</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Gespielt</span></button>
          </div>
        </div>

        <h3>1. Stimmung und Kapo klären</h3>
        <p>Schau zuerst an den Anfang des Tabs. Dort stehen meist die Stimmung und der Bund des Kapodasters. Klingt bei dir <strong>alles gleich weit</strong> zu hoch oder zu tief, sind die Zahlen vermutlich richtig und nur Kapo oder Stimmung fehlen.</p>
        <div class="article-highlight-box tab-example">
          <h4>Gleiche Griffe, mit und ohne Kapo</h4>
          <p>Mit Kapo im 2. Bund klingt das ganze Riff einen Ganzton höher.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Ohne Kapo</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Kapo im 2. Bund</span></button>
          </div>
        </div>

        <h3>2. Startton vergleichen</h3>
        <p>Spiel nur den ersten Ton und sing ihn nach. Dann hör den Anfang der Aufnahme. Ist es derselbe Ton? Erst wenn der Start stimmt, lohnt sich der Rest.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">Startton</span></button>
        </div>

        <h3>3. Verlauf mithören</h3>
        <p>Summ die Melodie und fahr mit dem Finger über den Tab. Geht dein Finger zu einer höheren Saite oder einem höheren Bund, geht die Melodie meist nach oben. Achtung beim Saitenwechsel: Der 5. Bund der A-Saite klingt genauso wie die leere D-Saite.</p>

        <h3>4. Rhythmus nachklopfen</h3>
        <p>In vielen Internet-Tabs fehlt der Rhythmus. Klopf ihn zur Aufnahme mit und sprich die Zahlen dazu. So merkst du, welche Töne kurz sind.</p>
        <div class="article-highlight-box tab-example">
          <h4>Gleiche Zahlen, anderer Rhythmus</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Unser Riff</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Anderer Rhythmus</span></button>
          </div>
        </div>

        <h3>5. Verdächtige Stellen einzeln prüfen</h3>
        <p>Klingt etwas schief, spiel nur diesen Ton und den davor. Probier dann einen Bund höher und einen tiefer. Oft ist es nur ein Bund oder die Nachbarsaite.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>Auflösung</h4>
          <p>Der dritte Ton war falsch: Im Tab stand der 2. Bund der A-Saite, gespielt wird der 3. Bund.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Wie im Tab</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Gespielt</span></button>
          </div>
        </div>

        <h3>Auch dein Griff darf anders sein</h3>
        <p>Denselben Ton gibt es oft an mehreren Stellen. Greift jemand im Video woanders als im Tab, können trotzdem beide recht haben. Entscheidend ist, was du hörst.</p>

        <div class="article-highlight-box">
          <h4>Tabs sind älter, als du denkst</h4>
          <p>Schon vor über 500 Jahren schrieben Lautenspieler in Tabulatur. 1507 erschienen in Venedig die ersten gedruckten Lautenbücher, von Francesco Spinacino. In Italien stand die höchste Saite damals meist <strong>unten</strong>. In Frankreich nahm man <strong>Buchstaben</strong> statt Zahlen: a für die leere Saite, b für den 1. Bund. Der Spanier Luis de Milán schrieb 1536 Zahlen und setzte die höchste Saite nach oben, so wie heute.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Wissen: Tabulatur →</button>
        </div>
      </div>
    `,
    en: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Practice</span>
        <h2>Is This Tab Right?</h2>
        <p class="article-lead">Tabs on the internet are often written by fans, by ear. Some are very accurate, others contain wrong numbers. These five steps show you whether you can trust a tab.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Our example</h4>
          <p>This is the riff as the tab has it. When it is played, one spot sounds different. Can you find it before you read on?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">As written</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">As played</span></button>
          </div>
        </div>

        <h3>1. Check tuning and capo</h3>
        <p>Look at the top of the tab first. That is usually where you find the tuning and the capo fret. If <strong>everything sounds too high or too low by the same amount</strong>, the numbers are probably right and only the capo or tuning is missing.</p>
        <div class="article-highlight-box tab-example">
          <h4>Same shapes, with and without a capo</h4>
          <p>With a capo on fret 2, the whole riff sounds a whole step higher.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">No capo</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Capo on fret 2</span></button>
          </div>
        </div>

        <h3>2. Compare the first note</h3>
        <p>Play only the first note and sing it back. Then listen to the start of the recording. Is it the same note? The rest is only worth checking once the start is right.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">First note</span></button>
        </div>

        <h3>3. Follow the melody</h3>
        <p>Hum the melody and trace the tab with your finger. When your finger moves to a higher string or a higher fret, the melody usually goes up. Watch out when the string changes: fret 5 on the A string sounds exactly like the open D string.</p>

        <h3>4. Tap the rhythm</h3>
        <p>Many internet tabs leave out the rhythm. Tap along with the recording and say the numbers as you go. That tells you which notes are short.</p>
        <div class="article-highlight-box tab-example">
          <h4>Same numbers, different rhythm</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Our riff</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Different rhythm</span></button>
          </div>
        </div>

        <h3>5. Check suspicious spots one by one</h3>
        <p>If something sounds off, play only that note and the one before it. Then try one fret higher and one fret lower. Often it is just one fret or the neighboring string.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>The answer</h4>
          <p>The third note was wrong: the tab had fret 2 on the A string, but fret 3 is played.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">As written</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">As played</span></button>
          </div>
        </div>

        <h3>Your fingering may differ too</h3>
        <p>The same note can often be played in several places. If someone in a video uses a different spot than the tab, both can still be right. What counts is what you hear.</p>

        <div class="article-highlight-box">
          <h4>Tabs are older than you think</h4>
          <p>Lute players were already writing tablature more than 500 years ago. In 1507, the first printed lute books were published in Venice, by Francesco Spinacino. In Italy, the highest string was usually at the <strong>bottom</strong> back then. In France, <strong>letters</strong> were used instead of numbers: a for the open string, b for fret 1. In 1536, the Spaniard Luis de Milán wrote numbers and put the highest string at the top, just like today.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Knowledge: Tablature →</button>
        </div>
      </div>
    `
  }))
});
