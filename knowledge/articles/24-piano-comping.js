// Lauscher • Wissen – articles/24-piano-comping
// Bilder (data-comping-figure) und Klänge (data-play-comping) stehen in PIANO_COMPING_PATTERNS (js/piano-comping.js)
"use strict";

registerArticle({
  id: "art-piano-comping",
  icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 13v7M15 13v7"/><path d="M7.5 4v9h3V4M13.5 4v9h3V4"/></svg>',
  badgeClass: "badge-sage",
  title: text({
    "de": "Klavier nach Akkorden begleiten",
    "en": "Piano accompaniment from chord symbols"
  }),
  subtitle: text({
    "de": "Was welche Hand spielt, wenn nur Akkorde über dem Text stehen",
    "en": "What each hand plays when all you have is chords above the lyrics"
  }),
  tag: text({
    "de": "Klavierpraxis",
    "en": "Piano practice"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praxis</span>
        <h2>Was spielt welche Hand?</h2>
        <p class="article-lead">Über dem Liedtext steht nur C, G, Am, F. Keine Noten, kein Rhythmus. Die kurze Antwort: Die linke Hand spielt den Bass, die rechte den Akkord, und die Melodie singt jemand. Alles Weitere baust du Schritt für Schritt darauf auf.</p>
        <p>Ein Akkordsymbol sagt dir nur, <strong>welche Töne</strong> passen. Wo du sie greifst, wann du sie anschlägst und wie oft, entscheidest du. Deshalb gibt es hier nicht die eine richtige Lösung, aber ein paar Muster, die fast immer funktionieren.</p>
        <div class="article-highlight-box comping-example">
          <h4>Die Grundform</h4>
          <p>Links ein einzelner Grundton, rechts der Dreiklang, beides auf der 1. So klingt es schon nach Begleitung. Tippe auf einen Akkord, um seine Tasten zu sehen und den Takt zu hören.</p>
          <div data-comping-figure="hold"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="hold">▶ <span class="demo-action">Grundform</span></button>
          </div>
        </div>
        <h3>1. Klär zuerst, wer die Melodie hat</h3>
        <ul class="article-steps-list">
          <li><strong>Jemand singt, vielleicht du selbst:</strong> Links Bass, rechts Akkorde. Die Melodie spielst du nicht mit, sonst kommst du dem Gesang in die Quere. Darum geht es in den meisten Popsongs und in diesem Artikel.</li>
          <li><strong>Niemand singt:</strong> Die rechte Hand übernimmt die Melodie, die linke Bass und Akkorde zusammen. Das ist schwerer und kommt weiter unten.</li>
          <li><strong>Du spielst in einer Band:</strong> Den Grundton hat schon der Bass. Links reicht dann wenig oder gar nichts.</li>
        </ul>
        <h3>2. Links: ein Ton genügt</h3>
        <p>Der Buchstabe vorn im Symbol ist der Grundton: bei Am das A, bei G das G. Den spielst du links, gut eine Oktave unter dem mittleren C. Willst du mehr Fülle, nimm die Oktave oder die Quinte dazu. Die Terz lässt du dort unten weg, denn tiefe, enge Töne klingen schnell matschig.</p>
        <div class="article-highlight-box comping-example">
          <h4>Matschig oder klar?</h4>
          <p>Rechts bleibt alles gleich. Nur links wechselt der volle Dreiklang zum einzelnen Grundton.</p>
          <div data-comping-figure="muddy"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="muddy">▶ <span class="demo-action">Links voller Akkord</span></button>
            <button type="button" class="btn-tool" data-play-comping="hold">▶ <span class="demo-action">Links nur Grundton</span></button>
          </div>
        </div>
        <p>Steht ein Schrägstrich im Symbol, sagt er dir den Basston: Bei <strong>C/E</strong> spielst du rechts C und links E.</p>
        <h3>3. Rechts: der kürzeste Weg</h3>
        <p>Hier bleiben viele stecken. Wer jeden Akkord vom Grundton aus greift, springt mit der ganzen Hand über die Tasten. Du darfst die drei Töne aber in jeder Reihenfolge greifen. Das heißt <strong>Umkehrung</strong>. Such die Lage, die am nächsten liegt, und lass gemeinsame Töne einfach liegen.</p>
        <ul class="article-steps-list">
          <li><strong>C:</strong> C–E–G, Finger 1–3–5</li>
          <li><strong>G:</strong> H–D–G, Finger 1–2–5. Das G bleibt liegen.</li>
          <li><strong>Am:</strong> C–E–A, Finger 1–2–5. Alle drei rücken eine Taste nach oben.</li>
          <li><strong>F:</strong> C–F–A, Finger 1–3–5. C und A bleiben liegen.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Springen oder gleiten?</h4>
          <p>Dieselben vier Akkorde. Achte auf den obersten Ton: Einmal hüpft er, einmal bewegt er sich höchstens um eine Taste.</p>
          <div data-comping-figure="jumps"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="jumps">▶ <span class="demo-action">Immer Grundstellung</span></button>
            <button type="button" class="btn-tool" data-play-comping="hold">▶ <span class="demo-action">Kurze Wege</span></button>
          </div>
          <p>Kurze Wege sind nicht nur leichter zu spielen, sie klingen auch ruhiger.</p>
        </div>
        <h3>4. Sechs Muster für den Rhythmus</h3>
        <p>Die Griffe bleiben ab jetzt immer gleich. Neu ist nur, wann welche Hand spielt. Fang oben an und nimm das nächste Muster erst, wenn das vorige ohne Nachdenken läuft.</p>
        <div class="article-highlight-box comping-example">
          <h4>Muster 1: Ruhiger Puls</h4>
          <p>Rechts auf jeden Schlag, links hält den Bass. Passt zu sehr vielen Popsongs. Spiel die 1 etwas kräftiger und den Rest leise.</p>
          <div data-comping-figure="pulse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="pulse">▶ <span class="demo-action">Ruhiger Puls</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Muster 2: Wechselschlag</h4>
          <p>Links auf 1 und 3, rechts auf 2 und 4. Die Hände wechseln sich ab, nie spielen beide zugleich. Typisch für Folk, Country und viele Mitsinglieder. Links wechselst du zwischen Grundton und Quinte.</p>
          <div data-comping-figure="alternate"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="alternate">▶ <span class="demo-action">Wechselschlag</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Muster 3: Zerlegter Akkord</h4>
          <p>Rechts spielst du die Töne nacheinander in Achteln: unten, Mitte, oben, Mitte. Links bleibt der lange Grundton. Gut für ruhige Strophen, am besten mit Pedal.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Zerlegter Akkord</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Muster 4: Balladen-Bass</h4>
          <p>Jetzt bewegt sich die linke Hand: Grundton, Quinte, Oktave, Quinte, meist mit den Fingern 5–2–1–2. Rechts liegt der Akkord. Klingt groß und ist leichter, als es wirkt, weil die Handform bei jedem dieser Akkorde gleich bleibt.</p>
          <div data-comping-figure="ballad"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="ballad">▶ <span class="demo-action">Balladen-Bass</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Muster 5: Pop-Groove</h4>
          <p>Rechts auf 1, auf „2 und“ und auf 4, links auf 1 und 3. Zähl laut „1 und 2 und 3 und 4 und“. Der zweite Akkord kommt genau zwischen 2 und 3 und gibt den Schwung.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Pop-Groove</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Muster 6: Dreivierteltakt</h4>
          <p>Hat der Song drei Schläge pro Takt, spielst du links auf 1 und rechts auf 2 und 3.</p>
          <div data-comping-figure="waltz"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="waltz">▶ <span class="demo-action">Dreivierteltakt</span></button>
          </div>
        </div>
        <h3>5. Strophe leise, Refrain groß</h3>
        <p>Ein ganzer Song mit nur einem Muster wird schnell eintönig. Du brauchst dafür keine neuen Akkorde. Nimm für die Strophe ein ruhiges Muster und für den Refrain ein volleres: links Oktaven, rechts Akkorde auf jeden Schlag. Vor dem Refrain darfst du auch einen Takt lang fast nichts spielen.</p>
        <div class="article-highlight-box comping-example">
          <h4>Gleiche Akkorde, zwei Stimmungen</h4>
          <p>Erst viermal zerlegt, dann viermal voll.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken,chorus">▶ <span class="demo-action">Strophe und Refrain</span></button>
          </div>
        </div>
        <h3>6. Wenn niemand singt</h3>
        <p>Dann spielt die rechte Hand die Melodie, am besten etwas lauter als alles andere. Links nimmst du den Balladen-Bass oder einfach den Grundton. Klingt es zu dünn, leg auf der 1 rechts einen Akkordton unter die Melodie.</p>
        <div class="article-highlight-box comping-example">
          <h4>Melodie rechts, Begleitung links</h4>
          <p>Links spielt genau dasselbe wie im Balladen-Bass.</p>
          <div data-comping-figure="melody"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="melody">▶ <span class="demo-action">Melodie und Begleitung</span></button>
          </div>
        </div>
        <h3>7. Das Pedal: erst spielen, dann wechseln</h3>
        <p>Das rechte Pedal verbindet die Akkorde. Der Trick ist die Reihenfolge: Spiel den neuen Akkord, heb <strong>direkt danach</strong> den Fuß und tritt sofort wieder. Trittst du durch, ohne zu wechseln, mischen sich alle Akkorde. Hebst du zu früh, entsteht ein Loch. Üb es zuerst mit der Grundform.</p>
        <h3>Wenn es hakt</h3>
        <ul class="article-steps-list">
          <li><strong>Vor jedem Wechsel entsteht eine Pause:</strong> Spiel langsamer und lass den letzten Schlag im Takt weg. So hat die Hand Zeit für den Weg, und die 1 kommt pünktlich. Ein pünktlicher Bass ist wichtiger als ein vollständiger Akkord.</li>
          <li><strong>Die Hände kleben aneinander:</strong> Klopf das Muster zuerst mit beiden Händen auf den Tisch, ganz ohne Töne. Klappt das, kommen die Tasten dazu.</li>
          <li><strong>Beim Singen bricht alles zusammen:</strong> Geh ein Muster zurück. Singen und Grundform zusammen klingt besser als ein schweres Muster, das stockt.</li>
          <li><strong>Das Symbol ist zu kompliziert:</strong> Aus C7, Cmaj7 oder Cadd9 darf beim Üben erst einmal C werden, aus Am7 ein Am. Die Farbe holst du später dazu. Bei <strong>Csus4</strong> ersetzt du das E durch F.</li>
          <li><strong>Es klingt langweilig:</strong> Spiel nicht mehr Töne, sondern mehr Unterschied: leiser, lauter, Pause, anderes Muster.</li>
        </ul>
        <h3>Ein neuer Song in fünf Runden</h3>
        <p>Das klappt allein und im Unterricht. Jede Runde geht einmal durch den ganzen Song, damit du ihn von Anfang an als Ganzes spielst.</p>
        <ol class="article-steps-list">
          <li><strong>Nur links:</strong> Grundtöne auf der 1, dazu singen oder summen.</li>
          <li><strong>Nur rechts:</strong> Such für jeden Akkord die nächste Lage und schreib sie dir auf.</li>
          <li><strong>Zusammen:</strong> die Grundform, langsam und ohne anzuhalten.</li>
          <li><strong>Ein Muster:</strong> such dir eins aus, das zum Song passt.</li>
          <li><strong>Zwei Muster:</strong> eins für die Strophe, eins für den Refrain.</li>
        </ol>
        <p>Andere Akkorde im Song? Unter „Werkzeuge“ zeigt dir die Klaviatur zu den gängigen Akkorden alle Umkehrungen mit Fingersatz.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Werkzeug: Klaviatur →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Wissen: Singen &amp; Spielen →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Artikel: Das 4-Akkorde-Phänomen →</button>
        </div>
      </div>
    `,
    en: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Practice</span>
        <h2>Which hand plays what?</h2>
        <p class="article-lead">Above the lyrics it just says C, G, Am, F. No notes, no rhythm. The short answer: your left hand plays the bass, your right hand plays the chord, and someone sings the melody. Everything else builds on that, one step at a time.</p>
        <p>A chord symbol only tells you <strong>which notes</strong> fit. Where you play them, when and how often is up to you. So there is no single right answer, but there are a few patterns that almost always work.</p>
        <div class="article-highlight-box comping-example">
          <h4>The basic form</h4>
          <p>One root note on the left, the triad on the right, both on beat 1. That already sounds like an accompaniment. Tap a chord to see its keys and hear the bar.</p>
          <div data-comping-figure="hold"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="hold">▶ <span class="demo-action">Basic form</span></button>
          </div>
        </div>
        <h3>1. First, find out who has the melody</h3>
        <ul class="article-steps-list">
          <li><strong>Someone is singing, maybe you:</strong> bass on the left, chords on the right. You don’t play the melody as well, or you get in the singer’s way. This is what most pop songs need, and what this article is mainly about.</li>
          <li><strong>Nobody is singing:</strong> your right hand takes the melody, and your left hand covers bass and chords together. That is harder and comes further down.</li>
          <li><strong>You play in a band:</strong> the bass player already has the root. Your left hand can do very little, or nothing at all.</li>
        </ul>
        <h3>2. Left hand: one note is enough</h3>
        <p>The letter at the start of the symbol is the root: A for Am, G for G. Play it with your left hand, an octave or so below middle C. For a fuller sound, add the octave or the fifth. Leave out the third down there, because low notes close together quickly sound muddy.</p>
        <div class="article-highlight-box comping-example">
          <h4>Muddy or clear?</h4>
          <p>The right hand stays the same. Only the left hand changes, from a full triad to a single root.</p>
          <div data-comping-figure="muddy"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="muddy">▶ <span class="demo-action">Full chord on the left</span></button>
            <button type="button" class="btn-tool" data-play-comping="hold">▶ <span class="demo-action">Root only</span></button>
          </div>
        </div>
        <p>If the symbol has a slash, it tells you the bass note: for <strong>C/E</strong>, play C on the right and E on the left.</p>
        <h3>3. Right hand: the shortest way</h3>
        <p>This is where many people get stuck. If you build every chord up from its root, your whole hand jumps across the keys. But you can stack the three notes in any order. That is called an <strong>inversion</strong>. Look for the position that is closest, and simply hold on to the notes both chords share.</p>
        <ul class="article-steps-list">
          <li><strong>C:</strong> C–E–G, fingers 1–3–5</li>
          <li><strong>G:</strong> B–D–G, fingers 1–2–5. The G stays.</li>
          <li><strong>Am:</strong> C–E–A, fingers 1–2–5. All three move up one key.</li>
          <li><strong>F:</strong> C–F–A, fingers 1–3–5. C and A stay.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Jump or glide?</h4>
          <p>The same four chords. Listen to the top note: one version leaps around, the other never moves more than one key.</p>
          <div data-comping-figure="jumps"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="jumps">▶ <span class="demo-action">Always root position</span></button>
            <button type="button" class="btn-tool" data-play-comping="hold">▶ <span class="demo-action">Short moves</span></button>
          </div>
          <p>Short moves are not only easier to play, they also sound calmer.</p>
        </div>
        <h3>4. Six rhythm patterns</h3>
        <p>From here on, the chord shapes stay the same. The only new thing is when each hand plays. Start at the top and move on only when the previous pattern runs without thinking.</p>
        <div class="article-highlight-box comping-example">
          <h4>Pattern 1: Steady pulse</h4>
          <p>The right hand plays on every beat, the left holds the bass. This fits a great many pop songs. Play beat 1 a little stronger and keep the rest soft.</p>
          <div data-comping-figure="pulse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="pulse">▶ <span class="demo-action">Steady pulse</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Pattern 2: Bass and chord in turn</h4>
          <p>Left on 1 and 3, right on 2 and 4. The hands take turns and never play together. Typical of folk, country and many singalong songs. The left hand alternates between root and fifth.</p>
          <div data-comping-figure="alternate"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="alternate">▶ <span class="demo-action">Bass and chord in turn</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Pattern 3: Broken chord</h4>
          <p>The right hand plays the notes one after another in eighth notes: bottom, middle, top, middle. The left hand keeps its long root. Good for quiet verses, ideally with pedal.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Broken chord</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Pattern 4: Ballad bass</h4>
          <p>Now the left hand moves: root, fifth, octave, fifth, usually with fingers 5–2–1–2. The right hand holds the chord. It sounds big and is easier than it seems, because your hand keeps the same shape for each of these chords.</p>
          <div data-comping-figure="ballad"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="ballad">▶ <span class="demo-action">Ballad bass</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Pattern 5: Pop groove</h4>
          <p>Right on 1, on the “and” of 2, and on 4, left on 1 and 3. Count out loud: “1 and 2 and 3 and 4 and.” The second chord lands exactly between 2 and 3 and gives the pattern its drive.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Pop groove</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Pattern 6: Three-four time</h4>
          <p>If the song has three beats per bar, play the left hand on 1 and the right on 2 and 3.</p>
          <div data-comping-figure="waltz"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="waltz">▶ <span class="demo-action">Three-four time</span></button>
          </div>
        </div>
        <h3>5. Quiet verse, big chorus</h3>
        <p>A whole song with a single pattern soon gets monotonous. You don’t need new chords to fix that. Use a quiet pattern for the verse and a fuller one for the chorus: octaves on the left, chords on every beat on the right. Just before the chorus, you can also play almost nothing for a bar.</p>
        <div class="article-highlight-box comping-example">
          <h4>Same chords, two moods</h4>
          <p>Four broken chords first, then four full ones.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken,chorus">▶ <span class="demo-action">Verse and chorus</span></button>
          </div>
        </div>
        <h3>6. When nobody is singing</h3>
        <p>Then the right hand plays the melody, ideally a little louder than everything else. The left hand takes the ballad bass or simply the root. If it sounds thin, add one chord note below the melody on beat 1.</p>
        <div class="article-highlight-box comping-example">
          <h4>Melody right, accompaniment left</h4>
          <p>The left hand plays exactly what it plays in the ballad bass.</p>
          <div data-comping-figure="melody"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="melody">▶ <span class="demo-action">Melody and accompaniment</span></button>
          </div>
        </div>
        <h3>7. The pedal: play first, then change</h3>
        <p>The right pedal connects the chords. The trick is the order: play the new chord, lift your foot <strong>right after it</strong> and press again at once. If you hold the pedal without changing, all the chords blur together. If you lift too early, you get a gap. Practice it with the basic form first.</p>
        <h3>When you get stuck</h3>
        <ul class="article-steps-list">
          <li><strong>There is a pause before every change:</strong> slow down and leave out the last beat of the bar. That gives your hand time to travel, and beat 1 arrives on time. A bass note on time matters more than a complete chord.</li>
          <li><strong>Your hands stick together:</strong> tap the pattern on a table with both hands first, without any notes. Once that works, add the keys.</li>
          <li><strong>Everything falls apart when you sing:</strong> go back one pattern. Singing over the basic form sounds better than a hard pattern that keeps stopping.</li>
          <li><strong>The symbol is too complicated:</strong> while practicing, C7, Cmaj7 or Cadd9 can simply become C, and Am7 can become Am. Add the color later. For <strong>Csus4</strong>, replace the E with F.</li>
          <li><strong>It sounds boring:</strong> don’t add more notes, add more contrast: softer, louder, a rest, a different pattern.</li>
        </ul>
        <h3>A new song in five rounds</h3>
        <p>This works on your own and in lessons. Each round goes through the whole song once, so you play it as a whole right from the start.</p>
        <ol class="article-steps-list">
          <li><strong>Left hand only:</strong> roots on beat 1 while you sing or hum.</li>
          <li><strong>Right hand only:</strong> find the closest position for each chord and write it down.</li>
          <li><strong>Together:</strong> the basic form, slowly and without stopping.</li>
          <li><strong>One pattern:</strong> choose one that suits the song.</li>
          <li><strong>Two patterns:</strong> one for the verse, one for the chorus.</li>
        </ol>
        <p>Different chords in your song? Under “Tools,” the Piano Guide shows you every inversion of the common chords, with fingering.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Tool: Piano Guide →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Knowledge: Sing &amp; Play →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Article: The 4-Chord Phenomenon →</button>
        </div>
      </div>
    `
  }))
});
