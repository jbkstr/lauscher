// Lauscher • Wissen – articles/24-piano-comping
// Bilder (data-comping-figure) und Klänge (data-play-comping) stehen in PIANO_COMPING_PATTERNS (js/piano-comping.js)
"use strict";

registerArticle({
  id: "art-piano-comping",
  icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 13v7M15 13v7"/><path d="M7.5 4v9h3V4M13.5 4v9h3V4"/></svg>',
  badgeClass: "badge-sage",
  title: text({
    "de": "Klavier: vom Akkordblatt zum Song",
    "en": "Piano: from chord sheet to song"
  }),
  subtitle: text({
    "de": "Warum Bass links und Dreiklang rechts noch nicht nach dem Song klingen",
    "en": "Why bass on the left and triads on the right don’t sound like the song yet"
  }),
  tag: text({
    "de": "Klavierpraxis",
    "en": "Piano practice"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praxis</span>
        <h2>Vom Akkordblatt zum Song</h2>
        <p class="article-lead">Du kannst die Akkorde. Links spielst du den Bass, rechts den Dreiklang, und trotzdem klingt es nicht nach dem Song. Das liegt nicht an deinen Griffen. Auf dem Akkordblatt fehlt das meiste von dem, was du auf der Aufnahme hörst.</p>
        <p>Es fehlen der Weg des Basses, die Lage der Töne, der Rhythmus, die Einwürfe und der Aufbau. Hier kommen sie nacheinander dazu, Schicht für Schicht, immer mit denselben vier Akkorden.</p>
        <div class="article-highlight-box comping-example">
          <h4>Beide Male steht C, G, Am, F auf dem Blatt</h4>
          <p>Hör zuerst beide Fassungen. Im Bild ist jede Zeile eine Taste, von hoch nach tief, und die Kästchen zeigen, wann sie klingt. Tippst du auf einen Akkord, hörst du nur diesen Takt.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Wie auf dem Blatt</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Wie im Song</span></button>
          </div>
        </div>
        <h3>1. Erst hören: Wer spielt was?</h3>
        <p>Auf der Aufnahme spielt meist eine ganze Band, du hast zwei Hände. Spiel deshalb nicht alles nach, sondern übersetze das Wichtigste.</p>
        <ul class="article-steps-list">
          <li><strong>Bass und Bassdrum</strong> werden zur linken Hand.</li>
          <li><strong>Snare oder Klatschen</strong> werden zu Akzenten rechts, meist auf 2 und 4.</li>
          <li><strong>Hi-Hat oder Gitarre</strong> werden zu leisen Tönen dazwischen, oft mit dem Daumen.</li>
          <li><strong>Streicher und Flächen</strong> werden zu liegenden Tönen und Pedal.</li>
          <li><strong>Das Riff, das jeder erkennt,</strong> kommt nach oben in die rechte Hand.</li>
          <li><strong>Den Gesang</strong> spielst du nicht mit. Du lässt ihm Platz.</li>
        </ul>
        <p>Hör den Refrain dreimal: einmal nur auf den Bass, einmal nur auf das Schlagzeug und einmal auf das, was du mitsummen würdest. Daraus wählst du <strong>eine Basslinie, einen Rhythmus und ein Erkennungszeichen</strong>. Mehr braucht es selten.</p>
        <h3>2. Links: Der Bass will irgendwohin</h3>
        <p>Setzt du nur den Grundton auf die 1, stehen vier Akkorde nebeneinander. Im Song spielt der Bass eine Linie, die sie verbindet. Dafür gibt es drei Mittel:</p>
        <ul class="article-steps-list">
          <li><strong>Den Rhythmus der Bassdrum übernehmen.</strong> Sehr häufig ist 1, „2 und“, 3.</li>
          <li><strong>In Schritten gehen statt zu springen.</strong> Nimm beim G-Akkord das H in den Bass, dann läuft er C, H, A. Auf dem Blatt heißt das G/H, international G/B.</li>
          <li><strong>Kurz vor dem Wechsel einen Zwischenton spielen.</strong> Hier führt ein G von A nach F und später von F zurück nach C.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Vom Grundton zur Linie</h4>
          <p>Rechts bleibt alles gleich, nur die linke Hand ändert sich.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Nur Grundtöne</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Basslinie</span></button>
          </div>
        </div>
        <h3>3. Rechts: Klang statt Dreiklang</h3>
        <p>In Popsongs hörst du den blanken Dreiklang seltener, als das Blatt vermuten lässt. Drei Dinge machen den Unterschied:</p>
        <ul class="article-steps-list">
          <li><strong>Ein Ton bleibt liegen.</strong> Das G passt hier zu allen vier Akkorden. Aus Am wird dadurch Am7, und das F klingt ohne seine Terz A offen und weit (Fsus2).</li>
          <li><strong>Doppelte Töne fallen weg.</strong> Liegt das H schon im Bass, brauchst du es rechts nicht noch einmal.</li>
          <li><strong>Der oberste Ton zählt am meisten.</strong> Man hört ihn als kleine Melodie, hier C, D, C, C. Reibt er sich mit dem Gesang, such eine andere Lage.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Dreiklang oder offene Lage?</h4>
          <p>Die Basslinie ist dieselbe. Rechts bewegt sich nur noch, was sich bewegen muss.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Dreiklänge</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Offene Lage</span></button>
          </div>
        </div>
        <h3>4. Beide Hände spielen einen Groove</h3>
        <p>Hier hakt es oft am meisten. Viele üben rechts und links getrennt und setzen beides dann zusammen. Der Groove entsteht aber erst <strong>zwischen</strong> den Händen. Teil dafür die rechte Hand auf: Die oberen Töne kommen auf die Schläge, der Daumen spielt leise dazwischen. Zusammen mit dem Bass ergibt das durchgehende Achtel, wie bei einer Hi-Hat.</p>
        <p>Klopf es zuerst auf den Tisch und sprich dazu: „beide, Daumen, oben, beide, beide, Daumen, oben, Daumen“. Erst wenn das rund läuft, kommen die Tasten dazu.</p>
        <div class="article-highlight-box comping-example">
          <h4>Gehalten oder im Groove?</h4>
          <p>Dieselben Töne, nur anders über den Takt verteilt.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Akkorde gehalten</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Mit Groove</span></button>
          </div>
        </div>
        <h3>5. Der Akkord kommt früher als gedacht</h3>
        <p>In vielen Popsongs wechselt der Akkord nicht auf der 1, sondern schon auf „4 und“. Der Bass kommt trotzdem auf der 1. Diese kleine Verschiebung gibt Schub, und ohne sie klingt ein Song schnell brav. Im Bild zeigt der gestrichelte Rahmen einen Ton, der aus dem Takt davor noch liegt.</p>
        <div class="article-highlight-box comping-example">
          <h4>Auf der 1 oder vorgezogen?</h4>
          <p>Achte auf den Übergang zwischen den Takten. Üb das Vorziehen zuerst nur an einer einzigen Stelle, zum Beispiel vor dem F.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Wechsel auf der 1</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Vorgezogen</span></button>
          </div>
        </div>
        <h3>6. In die Lücken spielen</h3>
        <p>Singt gerade niemand, darf das Klavier antworten. Drei bis fünf Töne reichen, und der letzte führt in den nächsten Akkord. In C-Dur passen <strong>C, D, E, G und A</strong> über alle vier Akkorde. Hat der Song ein bekanntes Riff, nimm das statt eines eigenen Einwurfs. Es sagt den Leuten schneller als jeder schöne Akkord, welcher Song gerade läuft.</p>
        <div class="article-highlight-box comping-example">
          <h4>Der vierte Takt antwortet</h4>
          <p>Im Bild siehst du den Takt mit dem Einwurf.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Ohne Einwurf</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Mit Einwurf</span></button>
          </div>
        </div>
        <h3>7. Strophe und Refrain sind nicht gleich</h3>
        <p>Meist kommen im ganzen Song dieselben paar Akkorde wieder. Dass sich trotzdem etwas entwickelt, liegt an vier Reglern: wie viele Töne, wie hoch, wie laut und wie bewegt der Bass ist.</p>
        <ul class="article-steps-list">
          <li><strong>Intro:</strong> das Riff oder die oberen Töne allein.</li>
          <li><strong>Strophe:</strong> langer Bass, wenige Töne, viel Platz für den Text.</li>
          <li><strong>Vor dem Refrain:</strong> der Groove setzt ein und wird lauter. Oder du lässt einen Schlag Stille.</li>
          <li><strong>Refrain:</strong> Oktaven links, volle Akkorde rechts, Akzente auf 2 und 4.</li>
          <li><strong>Letzte Strophe oder Bridge:</strong> noch einmal fast nichts. Dann wirkt der letzte Refrain.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Vier Takte Strophe, vier Takte Refrain</h4>
          <p>Beide Teile haben dieselben Akkorde und dasselbe Tempo.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Strophe, dann Refrain</span></button>
          </div>
        </div>
        <h3>8. Welcher Typ ist dein Song?</h3>
        <p>Nicht jeder Song schaukelt in Achteln. Basslinie und Lage nimmst du mit, nur der Rhythmus wechselt. Die genannten Songs stehen für die Spielart, die Beispiele sind eigene kleine Muster.</p>
        <div class="article-highlight-box comping-example">
          <h4>Zerlegte Sechzehntel</h4>
          <p>Du hörst ein gleichmäßiges Perlen, wie in „Someone Like You“ von Adele. Rechts wechselst du zwischen unten, oben, Mitte, oben, links liegt ein langer Bass. Betont wird nur der erste Ton jeder Vierergruppe.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Zerlegte Sechzehntel</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Drei, drei, zwei</h4>
          <p>Du hörst ein kreisendes Muster, das sich gegen den Takt stellt, wie in „Clocks“ von Coldplay. Teil acht Achtel in 3 + 3 + 2 und betone jeweils den obersten Ton. Der Fuß klopft dabei gleichmäßig Viertel.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Drei, drei, zwei</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Sechsachtel-Ballade</h4>
          <p>Du kannst „1 2 3 4 5 6“ mitzählen und wiegst dich auf 1 und 4, wie in „Hallelujah“ von Leonard Cohen. Links kommt der Bass auf 1 und 4, rechts läuft der Akkord hoch und wieder herunter.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Sechsachtel-Ballade</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Gitarrensong</h4>
          <p>Im Original spielt vor allem eine Gitarre. Übertrag ihr Schlagmuster, statt Dreiklänge zu halten. Sehr verbreitet ist „ab, ab auf, auf ab auf“: rechts auf 1, 2, „2 und“, „3 und“, 4, „4 und“. Auf der 3 fehlt der Schlag, dort springt die linke Hand ein.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Gitarrensong</span></button>
          </div>
        </div>
        <h3>So gehst du an einen neuen Song</h3>
        <ol class="article-steps-list">
          <li><strong>Hören:</strong> Refrain dreimal, wie oben. Notiere auf dem Blatt, wo der Bass spielt und ob der Akkord auf der 1 oder früher wechselt.</li>
          <li><strong>Bass:</strong> Spiel nur die Basslinie und summ die Melodie dazu.</li>
          <li><strong>Lage:</strong> Such den Ton, der liegen bleiben kann, und schreib dir die obersten Töne auf.</li>
          <li><strong>Groove:</strong> Üb ihn mit nur zwei Akkorden im Kreis, langsam, bis du dabei reden kannst.</li>
          <li><strong>Song:</strong> Spiel alles in einem Zug durch. Danach dünnst du die Strophe aus und setzt zuletzt Riff und Einwürfe dazu.</li>
        </ol>
        <h3>Wenn es hakt</h3>
        <ul class="article-steps-list">
          <li><strong>Es ist zu viel auf einmal:</strong> Lass Schichten weg, und zwar in dieser Reihenfolge: Einwürfe, Vorziehen, Daumen. Der Bass bleibt.</li>
          <li><strong>Der Groove stockt beim Wechsel:</strong> Üb nur die Nahtstelle, also den letzten Schlag eines Takts und den ersten des nächsten.</li>
          <li><strong>Es klingt steif:</strong> Prüf die Lautstärken. Bass und obere Töne tragen, der Daumen ist fast nur zu ahnen.</li>
          <li><strong>Es klingt matschig:</strong> Wechsle das Pedal mit jedem neuen Basston, direkt nach dem Anschlag. Und lass links die Terz weg.</li>
          <li><strong>Beim Singen bricht alles zusammen:</strong> Geh eine Schicht zurück, bis beides zusammen läuft.</li>
          <li><strong>Niemand singt:</strong> Dann spielt rechts oben die Melodie, darunter ein oder zwei Akkordtöne auf den Schlägen. Die Töne dazwischen übernimmt die linke Hand.</li>
          <li><strong>Es klingt trotz allem falsch:</strong> Trau deinem Ohr mehr als dem Blatt. Akkordblätter aus dem Internet lassen Basstöne und schnelle Wechsel oft weg.</li>
        </ul>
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
        <h2>From chord sheet to song</h2>
        <p class="article-lead">You know the chords. You play the bass on the left and the triad on the right, and it still doesn’t sound like the song. Your chord shapes are not the problem. The chord sheet leaves out most of what you hear on the recording.</p>
        <p>What’s missing is where the bass is heading, how the notes are spread, the rhythm, the fills and the build-up. Here they are added one after another, layer by layer, always over the same four chords.</p>
        <div class="article-highlight-box comping-example">
          <h4>Both times the sheet says C, G, Am, F</h4>
          <p>Listen to both versions first. In the chart, each row is one key, from high to low, and the boxes show when it sounds. Tap a chord to hear just that bar.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">As on the sheet</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">As in a song</span></button>
          </div>
        </div>
        <h3>1. Listen first: who plays what?</h3>
        <p>On the recording, there is usually a whole band. You have two hands. So don’t try to copy everything. Translate what matters most.</p>
        <ul class="article-steps-list">
          <li><strong>Bass and kick drum</strong> become your left hand.</li>
          <li><strong>Snare or claps</strong> become right-hand accents, usually on 2 and 4.</li>
          <li><strong>Hi-hat or guitar</strong> become soft notes in between, often played with the thumb.</li>
          <li><strong>Strings and pads</strong> become held notes and pedal.</li>
          <li><strong>The riff everyone recognizes</strong> goes on top in your right hand.</li>
          <li><strong>The vocals</strong> are not yours to play. You leave room for them.</li>
        </ul>
        <p>Listen to the chorus three times: once for the bass only, once for the drums only, and once for whatever you would hum along to. From that, pick <strong>one bass line, one rhythm and one signature element</strong>. You rarely need more.</p>
        <h3>2. Left hand: the bass is going somewhere</h3>
        <p>If you only put the root on beat 1, you get four separate chords. In a song, the bass plays a line that connects them. There are three ways to do that:</p>
        <ul class="article-steps-list">
          <li><strong>Borrow the rhythm of the kick drum.</strong> A very common one is 1, the “and” of 2, and 3.</li>
          <li><strong>Walk instead of jumping.</strong> Put a B in the bass under the G chord, and the line runs C, B, A. On a chord sheet, that is written G/B.</li>
          <li><strong>Play a connecting note just before the change.</strong> Here, a G leads from A to F, and later from F back to C.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>From roots to a line</h4>
          <p>The right hand stays the same. Only the left hand changes.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Roots only</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Bass line</span></button>
          </div>
        </div>
        <h3>3. Right hand: sound, not triads</h3>
        <p>In pop songs, you hear plain triads less often than the sheet suggests. Three things make the difference:</p>
        <ul class="article-steps-list">
          <li><strong>One note stays put.</strong> Here, the G fits all four chords. It turns Am into Am7, and without its third, A, the F sounds open and wide (Fsus2).</li>
          <li><strong>Doubled notes are dropped.</strong> If the B is already in the bass, you don’t need it again on the right.</li>
          <li><strong>The top note matters most.</strong> People hear it as a small melody, here C, D, C, C. If it clashes with the vocals, find another position.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Triads or open voicing?</h4>
          <p>The bass line is the same. On the right, only the notes that have to move still move.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Triads</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Open voicing</span></button>
          </div>
        </div>
        <h3>4. Both hands play one groove</h3>
        <p>This is often the hardest part. Many people practice right and left separately and then put them together. But the groove only happens <strong>between</strong> the hands. So split your right hand: the upper notes go on the beats, and the thumb plays softly in between. Together with the bass, that gives you steady eighth notes, like a hi-hat.</p>
        <p>Tap it on a table first and say: “both, thumb, top, both, both, thumb, top, thumb.” Add the keys only once that feels smooth.</p>
        <div class="article-highlight-box comping-example">
          <h4>Held or in the groove?</h4>
          <p>The same notes, just spread differently across the bar.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Chords held</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">With groove</span></button>
          </div>
        </div>
        <h3>5. The chord arrives earlier than you think</h3>
        <p>In many pop songs, the chord doesn’t change on beat 1 but already on the “and” of 4. The bass still lands on 1. This small shift pushes the music forward, and without it a song can sound stiff. In the chart, a dashed outline marks a note that is still held from the bar before.</p>
        <div class="article-highlight-box comping-example">
          <h4>On beat 1 or early?</h4>
          <p>Listen to the moment between two bars. Practice the early change in just one place at first, for example before the F.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Change on beat 1</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Early change</span></button>
          </div>
        </div>
        <h3>6. Play into the gaps</h3>
        <p>When nobody is singing, the piano can answer. Three to five notes are enough, and the last one leads into the next chord. In C major, <strong>C, D, E, G and A</strong> fit over all four chords. If the song has a well-known riff, use that instead of a fill of your own. It tells people which song this is faster than any beautiful chord.</p>
        <div class="article-highlight-box comping-example">
          <h4>The fourth bar answers</h4>
          <p>The chart shows the bar with the fill.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Without fill</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">With fill</span></button>
          </div>
        </div>
        <h3>7. Verse and chorus are not the same</h3>
        <p>Often the same few chords come around for the whole song. It still goes somewhere because of four controls: how many notes, how high, how loud, and how busy the bass is.</p>
        <ul class="article-steps-list">
          <li><strong>Intro:</strong> the riff, or just the upper notes.</li>
          <li><strong>Verse:</strong> long bass notes, few notes on top, plenty of room for the words.</li>
          <li><strong>Before the chorus:</strong> the groove comes in and gets louder. Or you leave one beat of silence.</li>
          <li><strong>Chorus:</strong> octaves on the left, full chords on the right, accents on 2 and 4.</li>
          <li><strong>Last verse or bridge:</strong> almost nothing once more. That makes the final chorus count.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Four bars of verse, four bars of chorus</h4>
          <p>Both parts use the same chords and the same tempo.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Verse, then chorus</span></button>
          </div>
        </div>
        <h3>8. What type is your song?</h3>
        <p>Not every song rocks along in eighth notes. Keep the bass line and the voicing, and just change the rhythm. The songs named here stand for a way of playing. The examples are small patterns of our own.</p>
        <div class="article-highlight-box comping-example">
          <h4>Broken sixteenths</h4>
          <p>You hear an even ripple, as in “Someone Like You” by Adele. The right hand alternates bottom, top, middle, top over a long bass note. Only the first note of each group of four is stressed.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Broken sixteenths</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Three, three, two</h4>
          <p>You hear a circling pattern that pulls against the beat, as in “Clocks” by Coldplay. Divide eight eighth notes into 3 + 3 + 2 and stress the top note each time. Your foot keeps tapping steady quarter notes.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Three, three, two</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Ballad in six-eight</h4>
          <p>You can count “1 2 3 4 5 6” and sway on 1 and 4, as in “Hallelujah” by Leonard Cohen. The bass comes on 1 and 4, and the right hand runs up the chord and back down.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Ballad in six-eight</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Guitar song</h4>
          <p>The original is mostly a guitar. Transfer its strumming pattern instead of holding triads. A very common one is “down, down up, up down up”: right hand on 1, 2, the “and” of 2, the “and” of 3, 4, and the “and” of 4. There is no strum on 3, so your left hand fills in.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Guitar song</span></button>
          </div>
        </div>
        <h3>How to approach a new song</h3>
        <ol class="article-steps-list">
          <li><strong>Listen:</strong> the chorus three times, as above. Mark on the sheet where the bass plays and whether the chord changes on beat 1 or earlier.</li>
          <li><strong>Bass:</strong> play only the bass line and hum the melody.</li>
          <li><strong>Voicing:</strong> find the note that can stay put, and write down the top notes.</li>
          <li><strong>Groove:</strong> loop it over just two chords, slowly, until you can talk while playing.</li>
          <li><strong>Song:</strong> play it all the way through. Then thin out the verse, and add the riff and fills last.</li>
        </ol>
        <h3>When you get stuck</h3>
        <ul class="article-steps-list">
          <li><strong>It’s too much at once:</strong> take layers away in this order: fills, early changes, thumb. The bass stays.</li>
          <li><strong>The groove stumbles at the change:</strong> practice only the seam, the last beat of one bar and the first beat of the next.</li>
          <li><strong>It sounds stiff:</strong> check your volumes. The bass and upper notes carry the sound, and the thumb is barely there.</li>
          <li><strong>It sounds muddy:</strong> change the pedal with every new bass note, right after you play it. And leave out the third on the left.</li>
          <li><strong>It all falls apart when you sing:</strong> go back one layer until both work together.</li>
          <li><strong>Nobody is singing:</strong> play the melody on top in your right hand, with one or two chord notes below it on the beats. Your left hand takes over the notes in between.</li>
          <li><strong>It still sounds wrong:</strong> trust your ear more than the sheet. Chord sheets from the internet often leave out bass notes and quick changes.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Tool: Piano Guide →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Knowledge: Sing &amp; Play →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Article: The 4-Chord Phenomenon →</button>
        </div>
      </div>
    `
  }))
});
