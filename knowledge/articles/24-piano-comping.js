// Lauscher • Wissen – articles/24-piano-comping
// Bilder (data-comping-figure) und Klänge (data-play-comping) stehen in PIANO_COMPING_PATTERNS (js/piano-comping.js)
"use strict";

registerArticle({
  id: "art-piano-comping",
  icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 13v7M15 13v7"/><path d="M7.5 4v9h3V4M13.5 4v9h3V4"/></svg>',
  badgeClass: "badge-sage",
  title: text({
    "de": "Klavier: vom Akkordblatt zum Song",
    "en": "Piano: from chord sheet to song",
    "fr": "Piano : de la grille d’accords à la chanson",
    "es": "Piano: de la hoja de acordes a la canción",
    "it": "Pianoforte: dal foglio degli accordi alla canzone",
    "nl": "Piano: van akkoordenblad naar song",
    "da": "Klaver: fra akkordark til sang",
    "no": "Piano: fra akkordark til låt",
    "pl": "Fortepian: od kartki z akordami do piosenki",
    "cs": "Klavír: od akordového zápisu k písni",
    "tr": "Piyano: akor kâğıdından şarkıya",
    "uk": "Фортепіано: від аркуша з акордами до пісні",
    "ur": "پیانو: کورڈ شیٹ سے گانے تک",
    "ar": "البيانو: من ورقة التآلفات إلى الأغنية",
    "sv": "Piano: från ackordblad till låt",
    el: "Πιάνο: από τις συγχορδίες στο τραγούδι",
    fi: "Piano: sointulapusta lauluksi",
    pt: "Piano: da folha de cifras à música",
    ja: "ピアノ：コード譜から、曲らしい伴奏へ",
    ko: "피아노: 코드 악보에서 노래로",
    hu: "Zongora: az akkordos laptól a dalig"
  }),
  subtitle: text({
    "de": "Warum Bass links und Dreiklang rechts noch nicht nach dem Song klingen",
    "en": "Why bass on the left and triads on the right don’t sound like the song yet",
    "fr": "Pourquoi la basse à gauche et la triade à droite ne sonnent pas encore comme la chanson",
    "es": "Por qué el bajo a la izquierda y la tríada a la derecha aún no suenan como la canción",
    "it": "Perché il basso a sinistra e la triade a destra non suonano ancora come la canzone",
    "nl": "Waarom bas links en drieklank rechts nog niet als de song klinken",
    "da": "Hvorfor bas i venstre hånd og treklange i højre endnu ikke lyder som sangen",
    "no": "Hvorfor bass i venstre hånd og treklanger i høyre ennå ikke låter som sangen",
    "pl": "Dlaczego bas w lewej i trójdźwięk w prawej ręce to jeszcze nie piosenka",
    "cs": "Proč bas vlevo a kvintakord vpravo ještě neznějí jako ta píseň",
    "tr": "Solda bas ve sağda üçlü akor neden henüz şarkı gibi duyulmaz?",
    "uk": "Чому бас у лівій і тризвук у правій ще не звучать як пісня",
    "ur": "بائیں ہاتھ میں باس اور دائیں ہاتھ میں کورڈ ابھی گانے جیسے کیوں نہیں لگتے",
    "ar": "لماذا لا يبدو الباص باليسرى والتآلف باليمنى كالأغنية بعد",
    "sv": "Varför bas till vänster och treklang till höger ännu inte låter som låten",
    el: "Γιατί το μπάσο αριστερά και οι τρίφωνες δεξιά δεν ακούγονται ακόμη σαν το τραγούδι",
    fi: "Miksi basso vasemmalla ja kolmisoinnut oikealla eivät vielä kuulosta laululta",
    pt: "Por que baixo na esquerda e tríades na direita ainda não soam como a música",
    ja: "左手にベース、右手に三和音。それだけでは、まだあの曲に聞こえないわけ",
    ko: "왼손 베이스와 오른손 3화음만으로는 아직 그 노래처럼 들리지 않는 까닭",
    hu: "Miért nem szól még úgy, mint a dal, ha balban a basszus, jobbban a hármashangzat"
  }),
  tag: text({
    "de": "Klavierpraxis",
    "en": "Piano practice",
    "fr": "Pratique du piano",
    "es": "Práctica de piano",
    "it": "Pratica al pianoforte",
    "nl": "Pianopraktijk",
    "da": "Klaverspil",
    "no": "Pianopraksis",
    "pl": "Praktyka fortepianowa",
    "cs": "Klavírní praxe",
    "tr": "Piyano uygulaması",
    "uk": "Фортепіанна практика",
    "ur": "پیانو کی مشق",
    "ar": "تطبيق على البيانو",
    "sv": "Pianopraktik",
    el: "Πιάνο στην πράξη",
    fi: "Pianonsoiton käytäntö",
    pt: "Prática de piano",
    ja: "ピアノの実践",
    ko: "피아노 실전",
    hu: "Zongoragyakorlat"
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
          <li><strong>Kurz vor dem Wechsel einen verbindenden Ton spielen.</strong> Hier führt ein G von A nach F und später von F zurück nach C.</li>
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
          <h4>Dreiklang oder offener Klang?</h4>
          <p>Die Basslinie ist dieselbe. Rechts bewegt sich nur noch, was sich bewegen muss.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Dreiklänge</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Offener Klang</span></button>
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
          <li><strong>Refrain:</strong> Oktaven links (bei kleinen Händen einzelne Basstöne), volle Akkorde rechts, Akzente auf 2 und 4.</li>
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
          <li><strong>Es klingt matschig:</strong> Nimm das Pedal bei jedem neuen Basston kurz hoch und tritt es direkt danach wieder. Und spiel links in der Tiefe einzelne Töne, Quinten oder Oktaven statt enger Dreiklänge.</li>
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
          <h4>Triads or an open sound?</h4>
          <p>The bass line is the same. On the right, only the notes that have to move still move.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Triads</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Open sound</span></button>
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
          <li><strong>Chorus:</strong> octaves on the left (single bass notes if your hand is small), full chords on the right, accents on 2 and 4.</li>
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
          <li><strong>It sounds muddy:</strong> lift the pedal with every new bass note and press it again right after. And low down in the left hand, play single notes, fifths or octaves instead of close triads.</li>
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
    `,
    fr: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Pratique</span>
        <h2>De la grille d’accords à la chanson</h2>
        <p class="article-lead">Tu connais les accords. Tu joues la basse à gauche et la triade à droite, et pourtant ça ne sonne pas comme la chanson. Tes positions ne sont pas en cause. La grille d’accords laisse de côté presque tout ce que tu entends sur l’enregistrement.</p>
        <p>Il manque le chemin de la basse, la disposition des notes, le rythme, les petites réponses et la construction du morceau. Ici, tu les ajoutes l’un après l’autre, couche par couche, toujours sur les quatre mêmes accords.</p>
        <div class="article-highlight-box comping-example">
          <h4>Les deux fois, la grille indique C, G, Am, F</h4>
          <p>Écoute d’abord les deux versions. Dans le schéma, chaque ligne est une touche, de l’aigu au grave, et les cases montrent quand elle sonne. Touche un accord pour n’entendre que cette mesure.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Comme sur la grille</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Comme dans la chanson</span></button>
          </div>
        </div>
        <h3>1. Écoute d’abord : qui joue quoi ?</h3>
        <p>Sur l’enregistrement, il y a le plus souvent tout un groupe. Toi, tu as deux mains. N’essaie donc pas de tout reproduire, traduis l’essentiel.</p>
        <ul class="article-steps-list">
          <li><strong>La basse et la grosse caisse</strong> passent à la main gauche.</li>
          <li><strong>La caisse claire ou les claps</strong> deviennent des accents à la main droite, en général sur 2 et 4.</li>
          <li><strong>Le charleston ou la guitare</strong> deviennent des notes douces entre les temps, souvent jouées au pouce.</li>
          <li><strong>Les cordes et les nappes</strong> deviennent des notes tenues et de la pédale.</li>
          <li><strong>Le riff que tout le monde reconnaît</strong> se place en haut, à la main droite.</li>
          <li><strong>Le chant,</strong> tu ne le joues pas. Tu lui laisses de la place.</li>
        </ul>
        <p>Écoute le refrain trois fois : une fois seulement la basse, une fois seulement la batterie, une fois ce que tu fredonnerais. Choisis-y <strong>une ligne de basse, un rythme et un signe distinctif</strong>. Il en faut rarement plus.</p>
        <h3>2. À gauche : la basse va quelque part</h3>
        <p>Si tu poses seulement la fondamentale sur le premier temps, tu obtiens quatre accords isolés. Dans une chanson, la basse joue une ligne qui les relie. Il y a trois moyens pour cela :</p>
        <ul class="article-steps-list">
          <li><strong>Reprendre le rythme de la grosse caisse.</strong> Très souvent, c’est 1, « 2 et », 3.</li>
          <li><strong>Marcher au lieu de sauter.</strong> Mets un Si (B) à la basse sous l’accord de G, et la ligne descend Do, Si, La. Sur la grille, cela s’écrit G/B.</li>
          <li><strong>Jouer une note de liaison juste avant le changement.</strong> Ici, un Sol (G) mène de La à Fa, puis plus tard de Fa à Do.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>De la fondamentale à la ligne</h4>
          <p>La main droite ne change pas. Seule la main gauche change.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Fondamentales seules</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Ligne de basse</span></button>
          </div>
        </div>
        <h3>3. À droite : une couleur plutôt qu’une triade</h3>
        <p>Dans les chansons pop, la triade toute simple est plus rare que la grille ne le laisse penser. Trois choses font la différence :</p>
        <ul class="article-steps-list">
          <li><strong>Une note reste en place.</strong> Ici, le Sol (G) convient aux quatre accords. Il transforme Am en Am7, et sans sa tierce, La, l’accord de F sonne ouvert et large (Fsus2).</li>
          <li><strong>Les notes doublées disparaissent.</strong> Si le Si est déjà à la basse, pas besoin de le rejouer à droite.</li>
          <li><strong>La note du haut compte le plus.</strong> On l’entend comme une petite mélodie, ici Do, Ré, Do, Do. Si elle frotte avec le chant, cherche une autre position.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Triade ou son ouvert ?</h4>
          <p>La ligne de basse est la même. À droite, seules bougent les notes qui doivent bouger.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Triades</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Son ouvert</span></button>
          </div>
        </div>
        <h3>4. Les deux mains jouent un seul groove</h3>
        <p>C’est souvent là que ça coince le plus. Beaucoup travaillent la droite et la gauche séparément, puis les assemblent. Mais le groove ne naît qu’<strong>entre</strong> les mains. Partage donc ta main droite : les notes du haut tombent sur les temps, le pouce joue doucement entre les deux. Avec la basse, cela donne des croches régulières, comme un charleston.</p>
        <p>Tape-le d’abord sur la table en disant : « ensemble, pouce, haut, ensemble, ensemble, pouce, haut, pouce ». N’ajoute les touches que lorsque ça tourne bien.</p>
        <div class="article-highlight-box comping-example">
          <h4>Tenu ou dans le groove ?</h4>
          <p>Les mêmes notes, simplement réparties autrement dans la mesure.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Accords tenus</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Avec groove</span></button>
          </div>
        </div>
        <h3>5. L’accord arrive plus tôt que tu ne le crois</h3>
        <p>Dans beaucoup de chansons pop, l’accord ne change pas sur le 1, mais déjà sur « 4 et ». La basse, elle, tombe quand même sur le 1. Ce petit décalage pousse la musique vers l’avant, et sans lui une chanson peut vite sembler raide. Dans le schéma, un contour en pointillé marque une note encore tenue de la mesure précédente.</p>
        <div class="article-highlight-box comping-example">
          <h4>Sur le 1 ou en avance ?</h4>
          <p>Écoute le passage d’une mesure à l’autre. Travaille d’abord l’anticipation à un seul endroit, par exemple avant le F.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Changement sur le 1</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">En avance</span></button>
          </div>
        </div>
        <h3>6. Jouer dans les silences</h3>
        <p>Quand personne ne chante, le piano peut répondre. Trois à cinq notes suffisent, et la dernière mène à l’accord suivant. En Do majeur, <strong>Do, Ré, Mi, Sol et La</strong> vont sur les quatre accords. Si la chanson a un riff connu, joue-le plutôt qu’une réponse à toi. Il fait reconnaître la chanson plus vite que n’importe quel bel accord.</p>
        <div class="article-highlight-box comping-example">
          <h4>La quatrième mesure répond</h4>
          <p>Le schéma montre la mesure avec la réponse.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Sans réponse</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Avec réponse</span></button>
          </div>
        </div>
        <h3>7. Couplet et refrain ne se jouent pas pareil</h3>
        <p>Souvent, les mêmes accords reviennent pendant toute la chanson. Si elle évolue quand même, c’est grâce à quatre réglages : le nombre de notes, leur hauteur, le volume et l’activité de la basse.</p>
        <ul class="article-steps-list">
          <li><strong>Intro :</strong> le riff, ou seulement les notes du haut.</li>
          <li><strong>Couplet :</strong> basses longues, peu de notes, beaucoup de place pour le texte.</li>
          <li><strong>Avant le refrain :</strong> le groove démarre et monte en volume. Ou bien tu laisses un temps de silence.</li>
          <li><strong>Refrain :</strong> octaves à gauche (une seule note de basse si ta main est petite), accords pleins à droite, accents sur 2 et 4.</li>
          <li><strong>Dernier couplet ou pont :</strong> encore une fois presque rien. Le dernier refrain n’en aura que plus d’effet.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Quatre mesures de couplet, quatre mesures de refrain</h4>
          <p>Les deux parties ont les mêmes accords et le même tempo.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Couplet, puis refrain</span></button>
          </div>
        </div>
        <h3>8. De quel type est ta chanson ?</h3>
        <p>Toutes les chansons ne se balancent pas en croches. Garde la ligne de basse et la position, change seulement le rythme. Les chansons citées illustrent une façon de jouer. Les exemples sont de petits motifs à nous.</p>
        <div class="article-highlight-box comping-example">
          <h4>Doubles croches arpégées</h4>
          <p>Tu entends un ruissellement régulier, comme dans « Someone Like You » d’Adele. La main droite alterne bas, haut, milieu, haut sur une longue basse. Seule la première note de chaque groupe de quatre est accentuée.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Doubles croches arpégées</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Trois, trois, deux</h4>
          <p>Tu entends un motif qui tourne et tire contre le temps, comme dans « Clocks » de Coldplay. Partage huit croches en 3 + 3 + 2 et accentue à chaque fois la note du haut. Ton pied continue à battre des noires régulières.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Trois, trois, deux</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Ballade à six-huit</h4>
          <p>Tu peux compter « 1 2 3 4 5 6 » et tu te balances sur 1 et 4, comme dans « Hallelujah » de Leonard Cohen. La basse vient sur 1 et 4, la main droite monte l’accord puis le redescend.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Ballade à six-huit</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Chanson à la guitare</h4>
          <p>Dans l’original, c’est surtout une guitare. Reprends sa rythmique au lieu de tenir des accords. Un motif très répandu est « bas, bas haut, haut bas haut » : main droite sur 1, 2, « 2 et », « 3 et », 4, « 4 et ». Il n’y a pas de coup sur le 3, c’est donc la main gauche qui le joue.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Chanson à la guitare</span></button>
          </div>
        </div>
        <h3>Comment aborder une nouvelle chanson</h3>
        <ol class="article-steps-list">
          <li><strong>Écouter :</strong> le refrain trois fois, comme plus haut. Note sur la grille où joue la basse et si l’accord change sur le 1 ou plus tôt.</li>
          <li><strong>Basse :</strong> joue seulement la ligne de basse et fredonne la mélodie.</li>
          <li><strong>Position :</strong> cherche la note qui peut rester en place et écris les notes du haut.</li>
          <li><strong>Groove :</strong> fais-le tourner sur deux accords seulement, lentement, jusqu’à pouvoir parler en jouant.</li>
          <li><strong>Chanson :</strong> joue-la d’un bout à l’autre. Allège ensuite le couplet et ajoute le riff et les réponses en dernier.</li>
        </ol>
        <h3>Quand ça coince</h3>
        <ul class="article-steps-list">
          <li><strong>C’est trop à la fois :</strong> enlève des couches dans cet ordre : réponses, anticipations, pouce. La basse reste.</li>
          <li><strong>Le groove accroche au changement :</strong> ne travaille que la jointure, le dernier temps d’une mesure et le premier de la suivante.</li>
          <li><strong>Ça sonne raide :</strong> vérifie les volumes. La basse et les notes du haut portent le son, le pouce se devine à peine.</li>
          <li><strong>Ça sonne brouillon :</strong> relève la pédale à chaque nouvelle note de basse et remets-la juste après. Et dans le grave, joue à gauche des notes seules, des quintes ou des octaves plutôt que des triades serrées.</li>
          <li><strong>Tout s’écroule quand tu chantes :</strong> reviens une couche en arrière, jusqu’à ce que les deux tiennent ensemble.</li>
          <li><strong>Personne ne chante :</strong> joue la mélodie en haut à la main droite, avec une ou deux notes de l’accord en dessous sur les temps. La main gauche prend en charge les notes intermédiaires.</li>
          <li><strong>Ça sonne faux malgré tout :</strong> fie-toi à ton oreille plus qu’à la grille. Les grilles trouvées sur Internet oublient souvent des notes de basse et des changements rapides.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Outil : Clavier →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Théorie : Chanter &amp; Jouer →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Article : Le phénomène des 4 accords →</button>
        </div>
      </div>
    `,
    es: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Práctica</span>
        <h2>De la hoja de acordes a la canción</h2>
        <p class="article-lead">Ya te sabes los acordes. Tocas el bajo con la izquierda y la tríada con la derecha, y aun así no suena como la canción. El problema no son tus posiciones. La hoja de acordes se deja casi todo lo que oyes en la grabación.</p>
        <p>Faltan el camino del bajo, la disposición de las notas, el ritmo, los rellenos y el desarrollo. Aquí se añaden uno tras otro, capa a capa, siempre con los mismos cuatro acordes.</p>
        <div class="article-highlight-box comping-example">
          <h4>Las dos veces la hoja dice C, G, Am, F</h4>
          <p>Escucha primero las dos versiones. En el esquema, cada fila es una tecla, de aguda a grave, y las casillas muestran cuándo suena. Toca un acorde para oír solo ese compás.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Como en la hoja</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Como en la canción</span></button>
          </div>
        </div>
        <h3>1. Primero escucha: ¿quién toca qué?</h3>
        <p>En la grabación suele tocar una banda entera y tú tienes dos manos. No intentes copiarlo todo: traduce lo más importante.</p>
        <ul class="article-steps-list">
          <li><strong>El bajo y el bombo</strong> pasan a la mano izquierda.</li>
          <li><strong>La caja o las palmas</strong> se convierten en acentos de la derecha, casi siempre en 2 y 4.</li>
          <li><strong>El charles o la guitarra</strong> se convierten en notas suaves entre los tiempos, a menudo con el pulgar.</li>
          <li><strong>Las cuerdas y los colchones</strong> se convierten en notas largas y pedal.</li>
          <li><strong>El riff que todo el mundo reconoce</strong> va arriba, en la mano derecha.</li>
          <li><strong>La voz</strong> no la tocas. Le dejas espacio.</li>
        </ul>
        <p>Escucha el estribillo tres veces: una solo el bajo, otra solo la batería y otra lo que tararearías. De ahí elige <strong>una línea de bajo, un ritmo y un rasgo distintivo</strong>. Rara vez hace falta más.</p>
        <h3>2. Izquierda: el bajo va hacia algún sitio</h3>
        <p>Si solo pones la fundamental en el 1, quedan cuatro acordes sueltos. En una canción, el bajo toca una línea que los une. Hay tres recursos para lograrlo:</p>
        <ul class="article-steps-list">
          <li><strong>Tomar el ritmo del bombo.</strong> Uno muy común es 1, «2 y», 3.</li>
          <li><strong>Caminar en vez de saltar.</strong> Pon un Si (B) en el bajo del acorde de G y la línea baja Do, Si, La. En la hoja se escribe G/B.</li>
          <li><strong>Tocar una nota de enlace justo antes del cambio.</strong> Aquí un Sol (G) lleva de La a Fa y, más tarde, de Fa de vuelta a Do.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>De la fundamental a la línea</h4>
          <p>La derecha sigue igual. Solo cambia la mano izquierda.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Solo fundamentales</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Línea de bajo</span></button>
          </div>
        </div>
        <h3>3. Derecha: sonoridad en vez de tríadas</h3>
        <p>En las canciones pop, la tríada pura se oye menos de lo que sugiere la hoja. Tres cosas marcan la diferencia:</p>
        <ul class="article-steps-list">
          <li><strong>Una nota se queda quieta.</strong> Aquí el Sol (G) encaja en los cuatro acordes. Convierte Am en Am7 y, sin su tercera, La, el acorde de F suena abierto y amplio (Fsus2).</li>
          <li><strong>Las notas repetidas se quitan.</strong> Si el Si ya está en el bajo, no hace falta repetirlo en la derecha.</li>
          <li><strong>La nota más alta es la que más cuenta.</strong> Se oye como una pequeña melodía, aquí Do, Re, Do, Do. Si choca con la voz, busca otra posición.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>¿Tríada o sonido abierto?</h4>
          <p>La línea de bajo es la misma. En la derecha solo se mueve lo que tiene que moverse.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Tríadas</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Sonido abierto</span></button>
          </div>
        </div>
        <h3>4. Las dos manos tocan un mismo groove</h3>
        <p>Aquí es donde más se suele atascar la gente. Muchos practican la derecha y la izquierda por separado y luego las juntan. Pero el groove solo surge <strong>entre</strong> las manos. Por eso, divide la derecha: las notas de arriba van en los tiempos y el pulgar toca suave entre medias. Junto con el bajo salen corcheas continuas, como en un charles.</p>
        <p>Primero golpéalo en la mesa y di: «juntas, pulgar, arriba, juntas, juntas, pulgar, arriba, pulgar». Añade las teclas solo cuando salga fluido.</p>
        <div class="article-highlight-box comping-example">
          <h4>¿Mantenido o con groove?</h4>
          <p>Las mismas notas, solo que repartidas de otra forma en el compás.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Acordes mantenidos</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Con groove</span></button>
          </div>
        </div>
        <h3>5. El acorde llega antes de lo que crees</h3>
        <p>En muchas canciones pop, el acorde no cambia en el 1, sino ya en «4 y». El bajo, en cambio, sigue cayendo en el 1. Ese pequeño desplazamiento da empuje, y sin él una canción puede sonar rígida. En el esquema, el contorno discontinuo marca una nota que aún se mantiene del compás anterior.</p>
        <div class="article-highlight-box comping-example">
          <h4>¿En el 1 o adelantado?</h4>
          <p>Fíjate en el paso de un compás a otro. Practica el adelanto primero en un solo sitio, por ejemplo antes del F.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Cambio en el 1</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Adelantado</span></button>
          </div>
        </div>
        <h3>6. Tocar en los huecos</h3>
        <p>Cuando nadie canta, el piano puede responder. Bastan de tres a cinco notas, y la última lleva al siguiente acorde. En Do mayor, <strong>Do, Re, Mi, Sol y La</strong> encajan sobre los cuatro acordes. Si la canción tiene un riff conocido, úsalo en lugar de un relleno propio. Dice qué canción suena más rápido que cualquier acorde bonito.</p>
        <div class="article-highlight-box comping-example">
          <h4>El cuarto compás responde</h4>
          <p>El esquema muestra el compás con el relleno.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Sin relleno</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Con relleno</span></button>
          </div>
        </div>
        <h3>7. Estrofa y estribillo no son iguales</h3>
        <p>Muchas veces los mismos acordes se repiten durante toda la canción. Si aun así avanza, es por cuatro controles: cuántas notas, a qué altura, a qué volumen y cuánto se mueve el bajo.</p>
        <ul class="article-steps-list">
          <li><strong>Intro:</strong> el riff o solo las notas de arriba.</li>
          <li><strong>Estrofa:</strong> bajo largo, pocas notas, mucho espacio para la letra.</li>
          <li><strong>Antes del estribillo:</strong> entra el groove y sube el volumen. O dejas un tiempo de silencio.</li>
          <li><strong>Estribillo:</strong> octavas en la izquierda (notas sueltas si tu mano es pequeña), acordes llenos en la derecha, acentos en 2 y 4.</li>
          <li><strong>Última estrofa o puente:</strong> otra vez casi nada. Así el último estribillo luce de verdad.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Cuatro compases de estrofa, cuatro de estribillo</h4>
          <p>Las dos partes tienen los mismos acordes y el mismo tempo.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Estrofa y luego estribillo</span></button>
          </div>
        </div>
        <h3>8. ¿De qué tipo es tu canción?</h3>
        <p>No todas las canciones se mecen en corcheas. Conserva la línea de bajo y la posición y cambia solo el ritmo. Las canciones citadas representan una forma de tocar. Los ejemplos son pequeños patrones propios.</p>
        <div class="article-highlight-box comping-example">
          <h4>Semicorcheas arpegiadas</h4>
          <p>Oyes un fluir uniforme, como en «Someone Like You» de Adele. La derecha alterna abajo, arriba, medio, arriba sobre un bajo largo. Solo se acentúa la primera nota de cada grupo de cuatro.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Semicorcheas arpegiadas</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Tres, tres, dos</h4>
          <p>Oyes un patrón que gira y tira contra el pulso, como en «Clocks» de Coldplay. Divide ocho corcheas en 3 + 3 + 2 y acentúa cada vez la nota más alta. El pie sigue marcando negras regulares.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Tres, tres, dos</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Balada en seis por ocho</h4>
          <p>Puedes contar «1 2 3 4 5 6» y te meces en 1 y 4, como en «Hallelujah» de Leonard Cohen. El bajo cae en 1 y 4, y la derecha sube por el acorde y vuelve a bajar.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Balada en seis por ocho</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Canción de guitarra</h4>
          <p>En el original suena sobre todo una guitarra. Traslada su rasgueo en vez de mantener tríadas. Uno muy extendido es «abajo, abajo arriba, arriba abajo arriba»: derecha en 1, 2, «2 y», «3 y», 4, «4 y». En el 3 no hay golpe, así que lo pone la mano izquierda.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Canción de guitarra</span></button>
          </div>
        </div>
        <h3>Cómo abordar una canción nueva</h3>
        <ol class="article-steps-list">
          <li><strong>Escuchar:</strong> el estribillo tres veces, como antes. Apunta en la hoja dónde toca el bajo y si el acorde cambia en el 1 o antes.</li>
          <li><strong>Bajo:</strong> toca solo la línea de bajo y tararea la melodía.</li>
          <li><strong>Posición:</strong> busca la nota que puede quedarse quieta y apunta las notas más altas.</li>
          <li><strong>Groove:</strong> repítelo en bucle con solo dos acordes, despacio, hasta que puedas hablar mientras tocas.</li>
          <li><strong>Canción:</strong> tócala entera de un tirón. Después aligera la estrofa y añade al final el riff y los rellenos.</li>
        </ol>
        <h3>Cuando te atascas</h3>
        <ul class="article-steps-list">
          <li><strong>Es demasiado a la vez:</strong> quita capas en este orden: rellenos, adelantos, pulgar. El bajo se queda.</li>
          <li><strong>El groove tropieza en el cambio:</strong> practica solo la unión, el último tiempo de un compás y el primero del siguiente.</li>
          <li><strong>Suena rígido:</strong> revisa los volúmenes. El bajo y las notas de arriba llevan el sonido, el pulgar apenas se intuye.</li>
          <li><strong>Suena turbio:</strong> levanta el pedal con cada nueva nota del bajo y vuelve a pisarlo justo después. Y en la zona grave toca con la izquierda notas sueltas, quintas u octavas en lugar de tríadas cerradas.</li>
          <li><strong>Al cantar se viene todo abajo:</strong> retrocede una capa hasta que las dos cosas funcionen juntas.</li>
          <li><strong>Nadie canta:</strong> toca la melodía arriba con la derecha y, debajo, una o dos notas del acorde en los tiempos. La izquierda se encarga de las notas intermedias.</li>
          <li><strong>Aun así suena mal:</strong> fíate más de tu oído que de la hoja. Las hojas de acordes de internet suelen omitir notas del bajo y cambios rápidos.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Herramienta: Teclado →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Teoría: Cantar y tocar →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Artículo: El fenómeno de los 4 acordes →</button>
        </div>
      </div>
    `,
    it: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Pratica</span>
        <h2>Dal foglio degli accordi alla canzone</h2>
        <p class="article-lead">Gli accordi li conosci. Suoni il basso a sinistra e la triade a destra, eppure non sembra la canzone. Il problema non sono le tue posizioni. Il foglio degli accordi lascia fuori quasi tutto quello che senti nella registrazione.</p>
        <p>Mancano il percorso del basso, la disposizione delle note, il ritmo, i riempimenti e la costruzione del brano. Qui si aggiungono uno dopo l’altro, strato dopo strato, sempre sugli stessi quattro accordi.</p>
        <div class="article-highlight-box comping-example">
          <h4>Tutte e due le volte sul foglio c’è C, G, Am, F</h4>
          <p>Ascolta prima le due versioni. Nello schema ogni riga è un tasto, dall’acuto al grave, e le caselle mostrano quando suona. Tocca un accordo per sentire solo quella battuta.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Come sul foglio</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Come nella canzone</span></button>
          </div>
        </div>
        <h3>1. Prima ascolta: chi suona cosa?</h3>
        <p>Nella registrazione di solito suona un’intera band, tu hai due mani. Quindi non rifare tutto: traduci l’essenziale.</p>
        <ul class="article-steps-list">
          <li><strong>Basso e cassa</strong> diventano la mano sinistra.</li>
          <li><strong>Rullante o battiti di mani</strong> diventano accenti a destra, di solito su 2 e 4.</li>
          <li><strong>Hi-hat o chitarra</strong> diventano note leggere tra un tempo e l’altro, spesso con il pollice.</li>
          <li><strong>Archi e tappeti sonori</strong> diventano note tenute e pedale.</li>
          <li><strong>Il riff che tutti riconoscono</strong> va in alto, nella mano destra.</li>
          <li><strong>Il canto</strong> non lo suoni. Gli lasci spazio.</li>
        </ul>
        <p>Ascolta il ritornello tre volte: una solo il basso, una solo la batteria e una quello che canticchieresti. Da lì scegli <strong>una linea di basso, un ritmo e un segno di riconoscimento</strong>. Raramente serve di più.</p>
        <h3>2. Sinistra: il basso va da qualche parte</h3>
        <p>Se metti solo la fondamentale sull’1, hai quattro accordi separati. In una canzone il basso suona una linea che li collega. Ci sono tre modi per farlo:</p>
        <ul class="article-steps-list">
          <li><strong>Prendere il ritmo della cassa.</strong> Molto comune è 1, «2 e», 3.</li>
          <li><strong>Camminare invece di saltare.</strong> Metti un Si (B) al basso sotto l’accordo di G e la linea scende Do, Si, La. Sul foglio si scrive G/B.</li>
          <li><strong>Suonare una nota di collegamento poco prima del cambio.</strong> Qui un Sol (G) porta da La a Fa e più avanti da Fa di nuovo a Do.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Dalla fondamentale alla linea</h4>
          <p>La destra resta uguale. Cambia solo la mano sinistra.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Solo fondamentali</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Linea di basso</span></button>
          </div>
        </div>
        <h3>3. Destra: colore invece di triadi</h3>
        <p>Nelle canzoni pop la triade semplice si sente meno di quanto il foglio faccia pensare. Tre cose fanno la differenza:</p>
        <ul class="article-steps-list">
          <li><strong>Una nota resta ferma.</strong> Qui il Sol (G) va bene per tutti e quattro gli accordi. Trasforma Am in Am7 e, senza la sua terza, La, l’accordo di F suona aperto e ampio (Fsus2).</li>
          <li><strong>Le note doppie si tolgono.</strong> Se il Si è già al basso, a destra non serve ripeterlo.</li>
          <li><strong>La nota più alta conta di più.</strong> Si sente come una piccola melodia, qui Do, Re, Do, Do. Se stride con il canto, cerca un’altra posizione.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Triade o suono aperto?</h4>
          <p>La linea di basso è la stessa. A destra si muove solo ciò che deve muoversi.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Triadi</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Suono aperto</span></button>
          </div>
        </div>
        <h3>4. Le due mani suonano un solo groove</h3>
        <p>Spesso è qui che ci si blocca di più. Molti studiano destra e sinistra separatamente e poi le uniscono. Ma il groove nasce solo <strong>tra</strong> le mani. Dividi quindi la destra: le note alte vanno sui tempi, il pollice suona piano nel mezzo. Insieme al basso ottieni crome continue, come un hi-hat.</p>
        <p>Prima battilo sul tavolo e di’: «insieme, pollice, alto, insieme, insieme, pollice, alto, pollice». Aggiungi i tasti solo quando scorre bene.</p>
        <div class="article-highlight-box comping-example">
          <h4>Tenuto o con groove?</h4>
          <p>Le stesse note, solo distribuite diversamente nella battuta.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Accordi tenuti</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Con groove</span></button>
          </div>
        </div>
        <h3>5. L’accordo arriva prima di quanto pensi</h3>
        <p>In molte canzoni pop l’accordo non cambia sull’1, ma già su «4 e». Il basso arriva comunque sull’1. Questo piccolo spostamento dà spinta, e senza una canzone può suonare rigida. Nello schema il contorno tratteggiato indica una nota ancora tenuta dalla battuta precedente.</p>
        <div class="article-highlight-box comping-example">
          <h4>Sull’1 o in anticipo?</h4>
          <p>Ascolta il passaggio tra una battuta e l’altra. Esercita l’anticipo prima in un solo punto, per esempio prima del F.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Cambio sull’1</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">In anticipo</span></button>
          </div>
        </div>
        <h3>6. Suonare negli spazi vuoti</h3>
        <p>Quando nessuno canta, il pianoforte può rispondere. Bastano da tre a cinque note, e l’ultima porta all’accordo successivo. In Do maggiore, <strong>Do, Re, Mi, Sol e La</strong> stanno bene su tutti e quattro gli accordi. Se la canzone ha un riff famoso, usa quello al posto di un tuo riempimento. Fa capire che canzone è più in fretta di qualsiasi bell’accordo.</p>
        <div class="article-highlight-box comping-example">
          <h4>La quarta battuta risponde</h4>
          <p>Lo schema mostra la battuta con il riempimento.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Senza riempimento</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Con riempimento</span></button>
          </div>
        </div>
        <h3>7. Strofa e ritornello non sono uguali</h3>
        <p>Spesso gli stessi pochi accordi tornano per tutta la canzone. Se comunque succede qualcosa, è grazie a quattro regolazioni: quante note, quanto alte, quanto forti e quanto si muove il basso.</p>
        <ul class="article-steps-list">
          <li><strong>Intro:</strong> il riff o solo le note alte.</li>
          <li><strong>Strofa:</strong> basso lungo, poche note, tanto spazio per il testo.</li>
          <li><strong>Prima del ritornello:</strong> entra il groove e cresce il volume. Oppure lasci un tempo di silenzio.</li>
          <li><strong>Ritornello:</strong> ottave a sinistra (note singole se hai la mano piccola), accordi pieni a destra, accenti su 2 e 4.</li>
          <li><strong>Ultima strofa o bridge:</strong> ancora una volta quasi niente. Così l’ultimo ritornello fa effetto.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Quattro battute di strofa, quattro di ritornello</h4>
          <p>Le due parti hanno gli stessi accordi e lo stesso tempo.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Strofa, poi ritornello</span></button>
          </div>
        </div>
        <h3>8. Di che tipo è la tua canzone?</h3>
        <p>Non tutte le canzoni ondeggiano in crome. Tieni la linea di basso e la posizione e cambia solo il ritmo. Le canzoni citate rappresentano un modo di suonare. Gli esempi sono piccoli schemi nostri.</p>
        <div class="article-highlight-box comping-example">
          <h4>Semicrome arpeggiate</h4>
          <p>Senti uno scorrere regolare, come in «Someone Like You» di Adele. La destra alterna basso, alto, medio, alto sopra una lunga nota di basso. Si accenta solo la prima nota di ogni gruppo di quattro.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Semicrome arpeggiate</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Tre, tre, due</h4>
          <p>Senti uno schema che gira e tira contro il tempo, come in «Clocks» dei Coldplay. Dividi otto crome in 3 + 3 + 2 e accenta ogni volta la nota più alta. Il piede continua a battere semiminime regolari.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Tre, tre, due</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Ballata in sei ottavi</h4>
          <p>Puoi contare «1 2 3 4 5 6» e dondoli su 1 e 4, come in «Hallelujah» di Leonard Cohen. Il basso arriva su 1 e 4, la destra sale lungo l’accordo e poi ridiscende.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Ballata in sei ottavi</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Canzone per chitarra</h4>
          <p>Nell’originale suona soprattutto una chitarra. Trasferisci il suo schema di pennate invece di tenere triadi. Uno molto diffuso è «giù, giù su, su giù su»: destra su 1, 2, «2 e», «3 e», 4, «4 e». Sul 3 manca il colpo, quindi ci pensa la mano sinistra.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Canzone per chitarra</span></button>
          </div>
        </div>
        <h3>Come affrontare una nuova canzone</h3>
        <ol class="article-steps-list">
          <li><strong>Ascoltare:</strong> il ritornello tre volte, come sopra. Segna sul foglio dove suona il basso e se l’accordo cambia sull’1 o prima.</li>
          <li><strong>Basso:</strong> suona solo la linea di basso e canticchia la melodia.</li>
          <li><strong>Posizione:</strong> cerca la nota che può restare ferma e scrivi le note più alte.</li>
          <li><strong>Groove:</strong> ripetilo in giro su due soli accordi, lentamente, finché riesci a parlare mentre suoni.</li>
          <li><strong>Canzone:</strong> suonala tutta d’un fiato. Poi alleggerisci la strofa e aggiungi per ultimi riff e riempimenti.</li>
        </ol>
        <h3>Quando ti blocchi</h3>
        <ul class="article-steps-list">
          <li><strong>È troppo tutto insieme:</strong> togli strati in quest’ordine: riempimenti, anticipi, pollice. Il basso resta.</li>
          <li><strong>Il groove inciampa al cambio:</strong> esercita solo la giuntura, l’ultimo tempo di una battuta e il primo della successiva.</li>
          <li><strong>Suona rigido:</strong> controlla i volumi. Il basso e le note alte reggono il suono, il pollice si intuisce appena.</li>
          <li><strong>Suona impastato:</strong> alza il pedale a ogni nuova nota di basso e ripremilo subito dopo. E nel registro grave suona a sinistra note singole, quinte o ottave invece di triadi strette.</li>
          <li><strong>Quando canti crolla tutto:</strong> torna indietro di uno strato, finché le due cose funzionano insieme.</li>
          <li><strong>Nessuno canta:</strong> suona la melodia in alto con la destra e, sotto, una o due note dell’accordo sui tempi. Alle note in mezzo pensa la mano sinistra.</li>
          <li><strong>Suona comunque sbagliato:</strong> fidati più del tuo orecchio che del foglio. Gli accordi trovati su Internet spesso tralasciano note di basso e cambi veloci.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Strumento: Tastiera →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Teoria: Cantare e suonare →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Articolo: Il fenomeno dei 4 accordi →</button>
        </div>
      </div>
    `,
    nl: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praktijk</span>
        <h2>Van akkoordenblad naar song</h2>
        <p class="article-lead">Je kent de akkoorden. Links speel je de bas, rechts de drieklank, en toch klinkt het niet als de song. Dat ligt niet aan je grepen. Op het akkoordenblad ontbreekt het meeste van wat je op de opname hoort.</p>
        <p>Wat ontbreekt, is de weg van de bas, de ligging van de tonen, het ritme, de fills en de opbouw. Hier komen ze er een voor een bij, laag voor laag, steeds met dezelfde vier akkoorden.</p>
        <div class="article-highlight-box comping-example">
          <h4>Beide keren staat er C, G, Am, F op het blad</h4>
          <p>Luister eerst naar beide versies. In het schema is elke rij een toets, van hoog naar laag, en de blokjes laten zien wanneer die klinkt. Tik op een akkoord om alleen die maat te horen.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Zoals op het blad</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Zoals in de song</span></button>
          </div>
        </div>
        <h3>1. Eerst luisteren: wie speelt wat?</h3>
        <p>Op de opname speelt meestal een hele band, jij hebt twee handen. Speel dus niet alles na, maar vertaal het belangrijkste.</p>
        <ul class="article-steps-list">
          <li><strong>Bas en basdrum</strong> worden je linkerhand.</li>
          <li><strong>Snare of handgeklap</strong> worden accenten rechts, meestal op 2 en 4.</li>
          <li><strong>Hi-hat of gitaar</strong> worden zachte tonen ertussen, vaak met de duim.</li>
          <li><strong>Strijkers en pads</strong> worden liggende tonen en pedaal.</li>
          <li><strong>De riff die iedereen herkent</strong> komt bovenaan in je rechterhand.</li>
          <li><strong>De zang</strong> speel je niet mee. Je geeft die de ruimte.</li>
        </ul>
        <p>Luister drie keer naar het refrein: één keer alleen naar de bas, één keer alleen naar de drums en één keer naar wat je zou meeneuriën. Kies daaruit <strong>één baslijn, één ritme en één herkenningsteken</strong>. Meer heb je zelden nodig.</p>
        <h3>2. Links: de bas wil ergens heen</h3>
        <p>Zet je alleen de grondtoon op de 1, dan staan er vier losse akkoorden naast elkaar. In een song speelt de bas een lijn die ze verbindt. Daar zijn drie manieren voor:</p>
        <ul class="article-steps-list">
          <li><strong>Neem het ritme van de basdrum over.</strong> Heel gebruikelijk is 1, “2 en”, 3.</li>
          <li><strong>Loop in stappen in plaats van te springen.</strong> Neem bij het G-akkoord de B in de bas, dan loopt de lijn C, B, A. Op het blad heet dat G/B.</li>
          <li><strong>Speel vlak voor de wissel een verbindende toon.</strong> Hier leidt een G van A naar F en later van F terug naar C.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Van grondtoon naar lijn</h4>
          <p>Rechts blijft alles gelijk. Alleen de linkerhand verandert.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Alleen grondtonen</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Baslijn</span></button>
          </div>
        </div>
        <h3>3. Rechts: klank in plaats van drieklank</h3>
        <p>In popsongs hoor je de kale drieklank minder vaak dan het blad doet vermoeden. Drie dingen maken het verschil:</p>
        <ul class="article-steps-list">
          <li><strong>Eén toon blijft liggen.</strong> De G past hier bij alle vier de akkoorden. Am wordt daardoor Am7, en zonder zijn terts A klinkt de F open en wijd (Fsus2).</li>
          <li><strong>Dubbele tonen vallen weg.</strong> Ligt de B al in de bas, dan heb je die rechts niet nog eens nodig.</li>
          <li><strong>De bovenste toon telt het meest.</strong> Je hoort hem als een kleine melodie, hier C, D, C, C. Botst hij met de zang, zoek dan een andere ligging.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Drieklank of open klank?</h4>
          <p>De baslijn is dezelfde. Rechts beweegt alleen nog wat moet bewegen.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Drieklanken</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Open klank</span></button>
          </div>
        </div>
        <h3>4. Beide handen spelen één groove</h3>
        <p>Hier loopt het vaak het meest vast. Velen oefenen rechts en links apart en zetten ze daarna samen. Maar de groove ontstaat pas <strong>tussen</strong> de handen. Verdeel daarom je rechterhand: de bovenste tonen komen op de tellen, de duim speelt er zacht tussen. Samen met de bas geeft dat doorlopende achtsten, zoals bij een hi-hat.</p>
        <p>Tik het eerst op tafel en zeg erbij: “samen, duim, boven, samen, samen, duim, boven, duim”. Pas als dat soepel loopt, komen de toetsen erbij.</p>
        <div class="article-highlight-box comping-example">
          <h4>Aangehouden of in de groove?</h4>
          <p>Dezelfde tonen, alleen anders over de maat verdeeld.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Akkoorden aangehouden</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Met groove</span></button>
          </div>
        </div>
        <h3>5. Het akkoord komt eerder dan je denkt</h3>
        <p>In veel popsongs wisselt het akkoord niet op de 1, maar al op “4 en”. De bas komt toch op de 1. Die kleine verschuiving geeft vaart, en zonder klinkt een song al snel braaf. In het schema laat het gestippelde kader een toon zien die nog doorklinkt uit de vorige maat.</p>
        <div class="article-highlight-box comping-example">
          <h4>Op de 1 of vervroegd?</h4>
          <p>Let op de overgang tussen de maten. Oefen het vervroegen eerst op één plek, bijvoorbeeld vóór de F.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Wissel op de 1</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Vervroegd</span></button>
          </div>
        </div>
        <h3>6. In de gaten spelen</h3>
        <p>Als er niemand zingt, mag de piano antwoorden. Drie tot vijf tonen zijn genoeg, en de laatste leidt naar het volgende akkoord. In C-majeur passen <strong>C, D, E, G en A</strong> over alle vier de akkoorden. Heeft de song een bekende riff, neem die dan in plaats van een eigen fill. Daaraan hoor je sneller welke song het is dan aan welk mooi akkoord ook.</p>
        <div class="article-highlight-box comping-example">
          <h4>De vierde maat antwoordt</h4>
          <p>Het schema toont de maat met de fill.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Zonder fill</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Met fill</span></button>
          </div>
        </div>
        <h3>7. Couplet en refrein zijn niet hetzelfde</h3>
        <p>Vaak komen de hele song dezelfde paar akkoorden terug. Dat er toch iets gebeurt, ligt aan vier regelaars: hoeveel tonen, hoe hoog, hoe luid en hoe beweeglijk de bas is.</p>
        <ul class="article-steps-list">
          <li><strong>Intro:</strong> de riff of alleen de bovenste tonen.</li>
          <li><strong>Couplet:</strong> lange bas, weinig tonen, veel ruimte voor de tekst.</li>
          <li><strong>Voor het refrein:</strong> de groove begint en wordt luider. Of je laat één tel stilte.</li>
          <li><strong>Refrein:</strong> octaven links (losse bastonen als je hand klein is), volle akkoorden rechts, accenten op 2 en 4.</li>
          <li><strong>Laatste couplet of bridge:</strong> nog één keer bijna niets. Dan komt het laatste refrein echt binnen.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Vier maten couplet, vier maten refrein</h4>
          <p>Beide delen hebben dezelfde akkoorden en hetzelfde tempo.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Couplet, dan refrein</span></button>
          </div>
        </div>
        <h3>8. Welk type is jouw song?</h3>
        <p>Niet elke song wiegt in achtsten. De baslijn en de ligging neem je mee, alleen het ritme verandert. De genoemde songs staan voor een manier van spelen. De voorbeelden zijn eigen kleine patronen.</p>
        <div class="article-highlight-box comping-example">
          <h4>Gebroken zestienden</h4>
          <p>Je hoort een gelijkmatig parelen, zoals in “Someone Like You” van Adele. Rechts wissel je tussen onder, boven, midden, boven, links ligt een lange bas. Alleen de eerste toon van elk groepje van vier krijgt een accent.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Gebroken zestienden</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Drie, drie, twee</h4>
          <p>Je hoort een rondgaand patroon dat tegen de maat in trekt, zoals in “Clocks” van Coldplay. Verdeel acht achtsten in 3 + 3 + 2 en geef telkens de bovenste toon een accent. Je voet tikt gewoon gelijkmatige kwarten.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Drie, drie, twee</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Ballade in zes achtste</h4>
          <p>Je kunt “1 2 3 4 5 6” meetellen en wiegt op 1 en 4, zoals in “Hallelujah” van Leonard Cohen. Links komt de bas op 1 en 4, rechts loopt het akkoord omhoog en weer omlaag.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Ballade in zes achtste</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Gitaarsong</h4>
          <p>In het origineel speelt vooral een gitaar. Neem het slagpatroon over in plaats van drieklanken aan te houden. Heel gangbaar is “neer, neer op, op neer op”: rechts op 1, 2, “2 en”, “3 en”, 4, “4 en”. Op de 3 ontbreekt de slag, daar springt de linkerhand in.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Gitaarsong</span></button>
          </div>
        </div>
        <h3>Zo pak je een nieuwe song aan</h3>
        <ol class="article-steps-list">
          <li><strong>Luisteren:</strong> drie keer het refrein, zoals hierboven. Noteer op het blad waar de bas speelt en of het akkoord op de 1 of eerder wisselt.</li>
          <li><strong>Bas:</strong> speel alleen de baslijn en neurie de melodie erbij.</li>
          <li><strong>Ligging:</strong> zoek de toon die kan blijven liggen en schrijf de bovenste tonen op.</li>
          <li><strong>Groove:</strong> oefen hem met maar twee akkoorden in een kringetje, langzaam, tot je erbij kunt praten.</li>
          <li><strong>Song:</strong> speel alles in één keer door. Dun daarna het couplet uit en voeg als laatste riff en fills toe.</li>
        </ol>
        <h3>Als het hapert</h3>
        <ul class="article-steps-list">
          <li><strong>Het is te veel tegelijk:</strong> laat lagen weg, in deze volgorde: fills, vervroegen, duim. De bas blijft.</li>
          <li><strong>De groove hapert bij de wissel:</strong> oefen alleen de naad, dus de laatste tel van een maat en de eerste van de volgende.</li>
          <li><strong>Het klinkt stijf:</strong> controleer het volume. De bas en de bovenste tonen dragen de klank, de duim hoor je nauwelijks.</li>
          <li><strong>Het klinkt modderig:</strong> laat het pedaal bij elke nieuwe bastoon even los en trap het direct daarna weer in. En speel links in de laagte losse tonen, kwinten of octaven in plaats van nauwe drieklanken.</li>
          <li><strong>Bij het zingen stort alles in:</strong> ga een laag terug, tot beide samen lopen.</li>
          <li><strong>Er zingt niemand:</strong> speel rechts bovenaan de melodie, met daaronder een of twee akkoordtonen op de tellen. De tonen ertussen neemt de linkerhand over.</li>
          <li><strong>Het klinkt ondanks alles verkeerd:</strong> vertrouw je oor meer dan het blad. Akkoordenbladen van internet laten bastonen en snelle wissels vaak weg.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Hulpmiddel: Klavier →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Theorie: Zingen &amp; spelen →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Artikel: Het 4-akkoordenfenomeen →</button>
        </div>
      </div>
    `,
    da: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praksis</span>
        <h2>Fra akkordark til sang</h2>
        <p class="article-lead">Du kender akkorderne og spiller bas med venstre hånd og treklange med højre. Hvorfor lyder det stadig anderledes end på indspilningen? Et akkordskema fortæller kun en del af det, musikerne spiller.</p>
        <p>Det som mangler, er hvor bassen er på vej, hvordan tonerne fordeles, rytmen, fyldet og opbygningen. Her kommer de én efter én, lag for lag, hele tiden over de samme fire akkorder.</p>
        <div class="article-highlight-box comping-example">
          <h4>Begge gange står det C, G, Am, F på arket</h4>
          <p>Lyt først til begge versioner. I figuren svarer hver række til én tangent. De høje toner står øverst. Felterne viser, hvornår tonerne klinger. Tryk på en akkord for at høre takten alene.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Som på arket</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Som i en sang</span></button>
          </div>
        </div>
        <h3>1. Lyt først: hvem spiller hvad?</h3>
        <p>På indspilningen hører du som regel et helt band. Du har to hænder. Lyt efter det, der kendetegner akkompagnementet, og vælg, hvilke stemmer du selv vil spille.</p>
        <ul class="article-steps-list">
          <li><strong>Bas og stortromme</strong> bliver venstre hånd.</li>
          <li><strong>Lilletromme eller klap</strong> bliver accenter i højre hånd, almindeligvis på 2 og 4.</li>
          <li><strong>Hi-hat eller guitar</strong> bliver bløde toner imellem, ofte spillet med tommelen.</li>
          <li><strong>Strygere og pads</strong> bliver liggende toner og pedal.</li>
          <li><strong>Riffet alle genkender</strong> ligger øverst i højre hånd.</li>
          <li><strong>Vokalen</strong> er ikke din at spille. Du giver den plads.</li>
        </ul>
        <p>Lyt til omkvædet tre gange: én gang kun for bassen, én gang kun for trommerne, og én gang for det du ville nynnet med på. Vælg derfra <strong>én baslinje, én rytme og ét genkendelig kendetegn</strong>. Du behøver sjældent mere.</p>
        <h3>2. Venstre hånd: bassen er på vej et sted</h3>
        <p>Sætter du kun grundtonen på slag 1, får du fire adskilte akkorder. I en sang spiller bassen en linje som binder dem sammen. Det findes tre måder at gøre det på:</p>
        <ul class="article-steps-list">
          <li><strong>Lån rytmen til stortrommen.</strong> En meget almindelig rytme er 1, »og« efter 2, og 3.</li>
          <li><strong>Gå i stedet for at hoppe.</strong> Læg en H i bassen under G-akkorden, så går linjen C, H, A. På et akkordark skrives det G/H (eller G/B).</li>
          <li><strong>Spil en overgangstone lige før skiftet.</strong> Her leder en G fra A til F, og senere fra F tilbage til C.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Fra grundtoner til en linje</h4>
          <p>Højre hånd gør det samme. Kun venstre hånd ændrer sig.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Kun grundtoner</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Baslinje</span></button>
          </div>
        </div>
        <h3>3. Højre hånd: klang, ikke kun treklange</h3>
        <p>I popsange hører du rene treklange sjældnere end arket giver indtryk af. Tre ting gør forskellen:</p>
        <ul class="article-steps-list">
          <li><strong>Én tone bliver liggende.</strong> Her passer G til alle fire akkorder. Den gør Am til Am7, og uden tertsen A lyder F åbent og vidt (Fsus2).</li>
          <li><strong>Doblede toner udelades.</strong> Hvis H allerede ligger i bassen, behøver du den ikke én gang til i højre hånd.</li>
          <li><strong>Toptonen betyder mest.</strong> Folk hører den som en lille melodi, her C, D, C, C. Hvis den kolliderer med vokalen, find et andet beliggenhed.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Treklange eller åben klang?</h4>
          <p>Baslinjen er den samme. I højre hånd flytter kun tonerne som må flytte sig.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Treklange</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Åben klang</span></button>
          </div>
        </div>
        <h3>4. Begge hænder spiller én groove</h3>
        <p>Dette er ofte den vanskeligste delen. Mange øver højre og venstre hver for sig og sætter dem sammen bagefter. Met groovet opstår først <strong>mellem</strong> hænderne. Del derfor højre hånd: toptonerne falder på slagene, og tommelen spiller blødt imellem. Sammen med bassen giver det jævne ottendedele, som en hi-hat.</p>
        <p>Klap det på et bord først og si: »begge, tommel, top, begge, begge, tommel, top, tommel.« Gå først til tangenterne når det glider af sig selv.</p>
        <div class="article-highlight-box comping-example">
          <h4>Holdt eller i groovet?</h4>
          <p>De samme toner, kun fordelt anderledes udover takten.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Holdte akkorder</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Med groove</span></button>
          </div>
        </div>
        <h3>5. Akkorden kommer tidligere end du tror</h3>
        <p>I mange popsange skifter ikke akkorden på slag 1, men allerede på »og« efter 4. Bassen lander stadig på 1. Denne lille forskydning driver musikken fremover, og uden den kan en sang virke stiv. I figuren viser en stiplet ramme en tone som stadig klinger fra takten før.</p>
        <div class="article-highlight-box comping-example">
          <h4>På slag 1 eller tidlig?</h4>
          <p>Lyt til øjeblikket mellem to takter. Øv det tidlige skift kun ét sted i starten, for eksempel før F.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Skifte på slag 1</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Tidlig skifte</span></button>
          </div>
        </div>
        <h3>6. Spil ind i pauserne</h3>
        <p>Når ingen synger, kan klaveret svare. Tre til fem toner er nok, og den sidste leder ind i næste akkord. I c-dur passer <strong>C, D, E, G og A</strong> over alle fire akkorder. Hvis sangen har et kendt riff, brug det i stedet for et eget fill. Det fortæller folk hvilken sang det er hurtigere end nogle pen akkord.</p>
        <div class="article-highlight-box comping-example">
          <h4>Den fjerde takt svarer</h4>
          <p>Figuren viser takten med filen.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Uden fill</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Med fill</span></button>
          </div>
        </div>
        <h3>7. Vers og omkvæd er ikke lige</h3>
        <p>Ofte går de samme få akkorderne gennem hele sangen. Alligevel bygger den sig op ved hjælp af fire knapper: hvor mange toner, hvor højt, hvor stærkt og hvor aktiv bassen er.</p>
        <ul class="article-steps-list">
          <li><strong>Intro:</strong> riffet, eller kun toptonerne.</li>
          <li><strong>Vers:</strong> lange bastoner, få toner på toppen, god plads til teksten.</li>
          <li><strong>Før omkvædet:</strong> groovet kommer ind og bliver stærkere. Eller du lægger ind ét slag stilhed.</li>
          <li><strong>Omkvæd:</strong> oktaver i venstre hånd (enkelte bastoner hvis hånden er lille), fulde akkorder i højre, accenter på 2 og 4.</li>
          <li><strong>Sidste vers eller bro:</strong> næsten ingenting én gang til. Det får det sidste omkvæd til at løfte skikkelig.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Fire takter vers, fire takter omkvæd</h4>
          <p>Begge delene bruger de samme akkorder og det samme tempo.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Vers, så omkvæd</span></button>
          </div>
        </div>
        <h3>8. Hvilken type sang spiller du?</h3>
        <p>Ikke alle sange har den samme rytme. Behold baslinjen og akkordernes beliggenhed, og variér rytmen. Sangtitlerne giver dig et eksempel på hver spillemåde. Lyttemønstrene er lavet til denne øvelse.</p>
        <div class="article-highlight-box comping-example">
          <h4>Brudte sekstendedele</h4>
          <p>Du hører en jævn rislen, som i »Someone Like You« af Adele. Højre hånd veksler bund, top, midt, top over en lang bastone. Kun den første tone i hver gruppe på fire betones.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Brudte sekstendedele</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Tre, tre, to</h4>
          <p>Du hører et kredsende mønster som trækker mod pulsen, som i »Clocks« af Coldplay. Del otte ottendedele i 3 + 3 + 2 og beton toptonen hver gang. Foden fortsætter at trampe jævne fjerdedele.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Tre, tre, to</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Ballade i seks-ottendedels takt</h4>
          <p>Du kan tælle »1 2 3 4 5 6« og vugge på 1 og 4, som i »Hallelujah« af Leonard Cohen. Bassen kommer på 1 og 4, og højre hånd løber op gennem akkorden og ned igen.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Ballade i 6/8</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Guitarsang</h4>
          <p>Originalen bæres mest af guitar. Overfør slagmønsteret i stedet for at holde treklange. Et meget almindelig mønster er »ned, ned op, op ned op«: højre hånd på 1, 2, »og« efter 2, »og« efter 3, 4 og »og« efter 4. På 3 er det intet slag, så venstre hånd fylder ud.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Guitarsang</span></button>
          </div>
        </div>
        <h3>Sådan griber du an en ny sang</h3>
        <ol class="article-steps-list">
          <li><strong>Lyt:</strong> omkvædet tre gange, som over. Marker på arket hvor bassen spiller, og om akkorden skifter på slag 1 eller tidligere.</li>
          <li><strong>Bas:</strong> spil kun baslinjen og nyn melodien.</li>
          <li><strong>Akkordlegging:</strong> find tonen som kan blive liggende, og skriv ned toptonerne.</li>
          <li><strong>Groove:</strong> øv den i loop over kun to akkorder, langsomt, til du kan snakke mens du spiller.</li>
          <li><strong>Sang:</strong> spil hele sangen igennem. Tynd så ud verset, og læg på riff og fills til slut.</li>
        </ol>
        <h3>Når du står fast</h3>
        <ul class="article-steps-list">
          <li><strong>Det bliver for meget på én gang:</strong> tag bort lag i denne rækkefølge: fills, tidlige skifter, tommel. Bassen bliver stående.</li>
          <li><strong>Groovet snubler i skiftet:</strong> øv kun overgangen – sidste slag i én takt og første slag i den næste.</li>
          <li><strong>Det lyder stift:</strong> tjek balancen i lydstyrke. Bassen og toptonerne bærer klangen, mens tommelen knapt skal høres.</li>
          <li><strong>Det lyder mudret:</strong> løft pedalen på hver nye bastone og tryk den ned lige efterpå. Og lavt i venstre hånd spiller du enkeltoner, kvinter eller oktaver i stedet for tætte treklange.</li>
          <li><strong>Alt falder fra hinanden når du synger:</strong> gå ét lag tilbage til begge fungerer sammen.</li>
          <li><strong>Ingen synger:</strong> spil melodien øverst i højre hånd, med én eller to akkordtoner under på slagene. Venstre hånd tager tonerne imellem.</li>
          <li><strong>Det lyder stadig forkert:</strong> stol mere på øret end på arket. Akkordark fra nettet udelader ofte bastoner og hurtige skifter.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Værktøjer: Klaviaturopslag →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Viden: Synge &amp; spille →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Artikel: 4-akkordfænomenet →</button>
        </div>
      </div>
    `,
    no: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praksis</span>
        <h2>Fra akkordark til låt</h2>
        <p class="article-lead">Du kan akkordene. Du spiller bass i venstre hånd og treklang i høyre, og likevel låter det ikke helt som sangen. Grepene dine er ikke problemet. Akkordarket utelater det meste av det du hører på innspillingen.</p>
        <p>Det som mangler, er hvor bassen er på vei, hvordan tonene fordeles, rytmen, fyllene og oppbygningen. Her kommer de én etter én, lag for lag, hele tiden over de samme fire akkordene.</p>
        <div class="article-highlight-box comping-example">
          <h4>Begge ganger står det C, G, Am, F på arket</h4>
          <p>Lytt til begge versjonene først. I figuren er hver rad én tangent, fra lyst til dypt, og boksene viser når den klinger. Trykk på en akkord for å høre bare den takten.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Som på arket</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Som i en låt</span></button>
          </div>
        </div>
        <h3>1. Lytt først: hvem spiller hva?</h3>
        <p>På innspillingen er det som regel et helt band. Du har to hender. Ikke prøv å kopiere alt. Oversett det viktigste.</p>
        <ul class="article-steps-list">
          <li><strong>Bass og basstromme</strong> blir venstre hånd.</li>
          <li><strong>Skarptromme eller klapp</strong> blir aksenter i høyre hånd, vanligvis på 2 og 4.</li>
          <li><strong>Hi-hat eller gitar</strong> blir myke toner imellom, ofte spilt med tommelen.</li>
          <li><strong>Strykere og pads</strong> blir liggende toner og pedal.</li>
          <li><strong>Riffet alle kjenner igjen</strong> ligger øverst i høyre hånd.</li>
          <li><strong>Vokalen</strong> er ikke din å spille. Du gir den plass.</li>
        </ul>
        <p>Lytt til refrenget tre ganger: én gang bare for bassen, én gang bare for trommene, og én gang for det du ville nynnet med på. Velg derfra <strong>én basslinje, én rytme og ett gjenkjennelig kjennetegn</strong>. Du trenger sjelden mer.</p>
        <h3>2. Venstre hånd: bassen er på vei et sted</h3>
        <p>Setter du bare grunntonen på slag 1, får du fire adskilte akkorder. I en låt spiller bassen en linje som binder dem sammen. Det finnes tre måter å gjøre det på:</p>
        <ul class="article-steps-list">
          <li><strong>Lån rytmen til basstrommen.</strong> En svært vanlig rytme er 1, «og» etter 2, og 3.</li>
          <li><strong>Gå i stedet for å hoppe.</strong> Legg en H i bassen under G-akkorden, så går linjen C, H, A. På et akkordark skrives det G/H (eller G/B).</li>
          <li><strong>Spill en overgangstone rett før skiftet.</strong> Her leder en G fra A til F, og senere fra F tilbake til C.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Fra grunntoner til en linje</h4>
          <p>Høyre hånd gjør det samme. Bare venstre hånd endrer seg.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Bare grunntoner</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Basslinje</span></button>
          </div>
        </div>
        <h3>3. Høyre hånd: klang, ikke bare treklanger</h3>
        <p>I poplåter hører du rene treklanger sjeldnere enn arket gir inntrykk av. Tre ting gjør forskjellen:</p>
        <ul class="article-steps-list">
          <li><strong>Én tone blir liggende.</strong> Her passer G til alle fire akkordene. Den gjør Am til Am7, og uten tersen A låter F åpent og vidt (Fsus2).</li>
          <li><strong>Doblede toner utelates.</strong> Hvis H allerede ligger i bassen, trenger du den ikke én gang til i høyre hånd.</li>
          <li><strong>Topptonen betyr mest.</strong> Folk hører den som en liten melodi, her C, D, C, C. Hvis den krasjer med vokalen, finn et annet leie.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Treklanger eller åpen klang?</h4>
          <p>Basslinjen er den samme. I høyre hånd flytter bare tonene som må flytte seg.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Treklanger</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Åpen klang</span></button>
          </div>
        </div>
        <h3>4. Begge hendene spiller én groove</h3>
        <p>Dette er ofte den vanskeligste delen. Mange øver høyre og venstre hver for seg og setter dem sammen etterpå. Men grooven oppstår først <strong>mellom</strong> hendene. Del derfor høyre hånd: topptonene faller på slagene, og tommelen spiller mykt imellom. Sammen med bassen gir det jevne åttendedeler, som en hi-hat.</p>
        <p>Klapp det på et bord først og si: «begge, tommel, topp, begge, begge, tommel, topp, tommel.» Gå først til tangentene når det glir av seg selv.</p>
        <div class="article-highlight-box comping-example">
          <h4>Holdt eller i grooven?</h4>
          <p>De samme tonene, bare fordelt annerledes utover takten.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Holdte akkorder</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Med groove</span></button>
          </div>
        </div>
        <h3>5. Akkorden kommer tidligere enn du tror</h3>
        <p>I mange poplåter skifter ikke akkorden på slag 1, men allerede på «og» etter 4. Bassen lander fortsatt på 1. Denne lille forskyvningen driver musikken fremover, og uten den kan en låt virke stiv. I figuren viser en stiplet ramme en tone som fortsatt klinger fra takten før.</p>
        <div class="article-highlight-box comping-example">
          <h4>På slag 1 eller tidlig?</h4>
          <p>Lytt til øyeblikket mellom to takter. Øv det tidlige skiftet bare ett sted i starten, for eksempel før F.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Skifte på slag 1</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Tidlig skifte</span></button>
          </div>
        </div>
        <h3>6. Spill inn i pausene</h3>
        <p>Når ingen synger, kan pianoet svare. Tre til fem toner er nok, og den siste leder inn i neste akkord. I C-dur passer <strong>C, D, E, G og A</strong> over alle fire akkordene. Hvis låten har et kjent riff, bruk det i stedet for et eget fill. Det forteller folk hvilken låt det er raskere enn noen pen akkord.</p>
        <div class="article-highlight-box comping-example">
          <h4>Den fjerde takten svarer</h4>
          <p>Figuren viser takten med filen.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Uten fill</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Med fill</span></button>
          </div>
        </div>
        <h3>7. Vers og refreng er ikke like</h3>
        <p>Ofte går de samme få akkordene gjennom hele låten. Likevel bygger den seg opp ved hjelp av fire knapper: hvor mange toner, hvor høyt, hvor sterkt og hvor aktiv bassen er.</p>
        <ul class="article-steps-list">
          <li><strong>Intro:</strong> riffet, eller bare topptonene.</li>
          <li><strong>Vers:</strong> lange basstoner, få toner på toppen, god plass til teksten.</li>
          <li><strong>Før refrenget:</strong> grooven kommer inn og blir sterkere. Eller du legger inn ett slag stillhet.</li>
          <li><strong>Refreng:</strong> oktaver i venstre hånd (enkelte basstoner hvis hånden er liten), fulle akkorder i høyre, aksenter på 2 og 4.</li>
          <li><strong>Siste vers eller bro:</strong> nesten ingenting én gang til. Det får det siste refrenget til å løfte skikkelig.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Fire takter vers, fire takter refreng</h4>
          <p>Begge delene bruker de samme akkordene og det samme tempoet.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Vers, så refreng</span></button>
          </div>
        </div>
        <h3>8. Hvilken type låt spiller du?</h3>
        <p>Ikke alle låter vugger i åttendedeler. Behold basslinjen og akkordleggingen, og bytt bare rytme. Låtene som nevnes her står for en spillemåte. Eksemplene er små mønstre vi har laget selv.</p>
        <div class="article-highlight-box comping-example">
          <h4>Brutte sekstendedeler</h4>
          <p>Du hører en jevn risling, som i «Someone Like You» av Adele. Høyre hånd veksler bunn, topp, midt, topp over en lang basstone. Bare den første tonen i hver gruppe på fire betones.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Brutte sekstendedeler</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Tre, tre, to</h4>
          <p>Du hører et kretsende mønster som drar mot pulsen, som i «Clocks» av Coldplay. Del åtte åttendedeler i 3 + 3 + 2 og beton topptonen hver gang. Foten fortsetter å trampe jevne fjerdedeler.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Tre, tre, to</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Ballade i seks-åttendedels takt</h4>
          <p>Du kan telle «1 2 3 4 5 6» og vugge på 1 og 4, som i «Hallelujah» av Leonard Cohen. Bassen kommer på 1 og 4, og høyre hånd løper opp gjennom akkorden og ned igjen.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Ballade i 6/8</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Gitarlåt</h4>
          <p>Originalen bæres mest av gitar. Overfør slagmønsteret i stedet for å holde treklanger. Et svært vanlig mønster er «ned, ned opp, opp ned opp»: høyre hånd på 1, 2, «og» etter 2, «og» etter 3, 4 og «og» etter 4. På 3 er det intet slag, så venstre hånd fyller ut.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Gitarlåt</span></button>
          </div>
        </div>
        <h3>Slik griper du an en ny låt</h3>
        <ol class="article-steps-list">
          <li><strong>Lytt:</strong> refrenget tre ganger, som over. Marker på arket hvor bassen spiller, og om akkorden skifter på slag 1 eller tidligere.</li>
          <li><strong>Bass:</strong> spill bare basslinjen og nynn melodien.</li>
          <li><strong>Akkordlegging:</strong> finn tonen som kan bli liggende, og skriv ned topptonene.</li>
          <li><strong>Groove:</strong> øv den i loop over bare to akkorder, sakte, til du kan snakke mens du spiller.</li>
          <li><strong>Låt:</strong> spill hele låten igjennom. Tynn så ut verset, og legg på riff og fills til slutt.</li>
        </ol>
        <h3>Når du står fast</h3>
        <ul class="article-steps-list">
          <li><strong>Det blir for mye på én gang:</strong> ta bort lag i denne rekkefølgen: fills, tidlige skifter, tommel. Bassen blir stående.</li>
          <li><strong>Grooven snubler i skiftet:</strong> øv bare overgangen – siste slag i én takt og første slag i den neste.</li>
          <li><strong>Det låter stivt:</strong> sjekk balansen i volum. Bassen og topptonene bærer klangen, mens tommelen knapt skal høres.</li>
          <li><strong>Det låter grumsete:</strong> løft pedalen på hver nye basstone og trykk den ned rett etterpå. Og lavt i venstre hånd spiller du enkeltoner, kvinter eller oktaver i stedet for tette treklanger.</li>
          <li><strong>Alt faller fra hverandre når du synger:</strong> gå ett lag tilbake til begge fungerer sammen.</li>
          <li><strong>Ingen synger:</strong> spill melodien øverst i høyre hånd, med én eller to akkordtoner under på slagene. Venstre hånd tar tonene imellom.</li>
          <li><strong>Det låter fortsatt feil:</strong> stol mer på øret enn på arket. Akkordark fra nettet utelater ofte basstoner og raske skifter.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Verktøy: Klaviaturoppslag →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Kunnskap: Synge &amp; spille →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Artikkel: 4-akkordsfenomenet →</button>
        </div>
      </div>
    `,
    pl: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praktyka</span>
        <h2>Od kartki z akordami do piosenki</h2>
        <p class="article-lead">Znasz akordy. Lewą ręką grasz bas, prawą trójdźwięk, a mimo to nie brzmi to jak piosenka. To nie wina twoich chwytów. Na kartce z akordami brakuje większości tego, co słyszysz na nagraniu.</p>
        <p>Brakuje drogi basu, układu dźwięków, rytmu, wstawek i budowania napięcia. Tutaj dochodzą one po kolei, warstwa po warstwie, zawsze na tych samych czterech akordach.</p>
        <div class="article-highlight-box comping-example">
          <h4>Za każdym razem na kartce jest C, G, Am, F</h4>
          <p>Najpierw posłuchaj obu wersji. Na schemacie każdy wiersz to jeden klawisz, od wysokiego do niskiego, a pola pokazują, kiedy brzmi. Dotknij akordu, aby usłyszeć tylko ten takt.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Jak na kartce</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Jak w piosence</span></button>
          </div>
        </div>
        <h3>1. Najpierw słuchaj: kto co gra?</h3>
        <p>Na nagraniu gra zwykle cały zespół, a ty masz dwie ręce. Nie odtwarzaj więc wszystkiego, tylko przełóż to, co najważniejsze.</p>
        <ul class="article-steps-list">
          <li><strong>Bas i stopa perkusji</strong> stają się lewą ręką.</li>
          <li><strong>Werbel lub klaskanie</strong> stają się akcentami w prawej ręce, zwykle na 2 i 4.</li>
          <li><strong>Hi-hat lub gitara</strong> stają się cichymi dźwiękami pomiędzy, często granymi kciukiem.</li>
          <li><strong>Smyczki i pady</strong> stają się długimi dźwiękami i pedałem.</li>
          <li><strong>Riff, który każdy rozpoznaje,</strong> trafia na górę do prawej ręki.</li>
          <li><strong>Śpiewu</strong> nie grasz. Zostawiasz mu miejsce.</li>
        </ul>
        <p>Posłuchaj refrenu trzy razy: raz tylko basu, raz tylko perkusji i raz tego, co chce się zanucić. Wybierz z tego <strong>jedną linię basu, jeden rytm i jeden znak rozpoznawczy</strong>. Więcej rzadko potrzeba.</p>
        <h3>2. Lewa ręka: bas dokądś zmierza</h3>
        <p>Jeśli stawiasz tylko prymę na 1, masz obok siebie cztery osobne akordy. W piosence bas gra linię, która je łączy. Są na to trzy sposoby:</p>
        <ul class="article-steps-list">
          <li><strong>Przejmij rytm stopy.</strong> Bardzo częsty to 1, „2 i”, 3.</li>
          <li><strong>Idź krokami zamiast skakać.</strong> W akordzie G weź w basie dźwięk B (po polsku H), a linia pójdzie C, B, A. Na kartce zapisuje się to jako G/B.</li>
          <li><strong>Tuż przed zmianą zagraj dźwięk łączący.</strong> Tutaj G prowadzi z A do F, a później z F z powrotem do C.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Od prymy do linii</h4>
          <p>Prawa ręka gra bez zmian. Zmienia się tylko lewa.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Same prymy</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Linia basu</span></button>
          </div>
        </div>
        <h3>3. Prawa ręka: brzmienie zamiast trójdźwięku</h3>
        <p>W piosenkach pop goły trójdźwięk słychać rzadziej, niż sugeruje kartka. Różnicę robią trzy rzeczy:</p>
        <ul class="article-steps-list">
          <li><strong>Jeden dźwięk zostaje.</strong> G pasuje tu do wszystkich czterech akordów. Z Am robi się Am7, a F bez swojej tercji A brzmi otwarcie i szeroko (Fsus2).</li>
          <li><strong>Zdwojone dźwięki odpadają.</strong> Jeśli B jest już w basie, nie musisz powtarzać go w prawej ręce.</li>
          <li><strong>Najwyższy dźwięk liczy się najbardziej.</strong> Słychać go jak małą melodię, tutaj C, D, C, C. Jeśli gryzie się ze śpiewem, poszukaj innego układu.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Trójdźwięk czy otwarte brzmienie?</h4>
          <p>Linia basu jest ta sama. W prawej ręce porusza się tylko to, co musi.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Trójdźwięki</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Otwarte brzmienie</span></button>
          </div>
        </div>
        <h3>4. Obie ręce grają jeden groove</h3>
        <p>Tu najczęściej pojawia się kłopot. Wiele osób ćwiczy prawą i lewą rękę osobno, a potem je składa. Ale groove powstaje dopiero <strong>pomiędzy</strong> rękami. Podziel więc prawą rękę: górne dźwięki trafiają na miary, a kciuk gra cicho pomiędzy. Razem z basem daje to ciągłe ósemki, jak na hi-hacie.</p>
        <p>Najpierw wystukaj to na stole i mów: „razem, kciuk, góra, razem, razem, kciuk, góra, kciuk”. Klawisze dołącz dopiero, gdy idzie to płynnie.</p>
        <div class="article-highlight-box comping-example">
          <h4>Trzymane czy w groovie?</h4>
          <p>Te same dźwięki, tylko inaczej rozłożone w takcie.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Akordy trzymane</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Z groove’em</span></button>
          </div>
        </div>
        <h3>5. Akord przychodzi wcześniej, niż myślisz</h3>
        <p>W wielu piosenkach pop akord zmienia się nie na 1, lecz już na „4 i”. Bas i tak wchodzi na 1. To małe przesunięcie dodaje napędu, a bez niego piosenka może brzmieć sztywno. Na schemacie przerywana ramka oznacza dźwięk, który trwa jeszcze z poprzedniego taktu.</p>
        <div class="article-highlight-box comping-example">
          <h4>Na 1 czy wcześniej?</h4>
          <p>Zwróć uwagę na przejście między taktami. Wcześniejszą zmianę ćwicz najpierw tylko w jednym miejscu, na przykład przed F.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Zmiana na 1</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Wcześniej</span></button>
          </div>
        </div>
        <h3>6. Gra w lukach</h3>
        <p>Gdy nikt nie śpiewa, fortepian może odpowiedzieć. Wystarczy od trzech do pięciu dźwięków, a ostatni prowadzi do następnego akordu. W C-dur nad wszystkimi czterema akordami pasują <strong>C, D, E, G i A</strong>. Jeśli piosenka ma znany riff, zagraj go zamiast własnej wstawki. Szybciej niż najpiękniejszy akord powie słuchaczom, co to za piosenka.</p>
        <div class="article-highlight-box comping-example">
          <h4>Czwarty takt odpowiada</h4>
          <p>Schemat pokazuje takt ze wstawką.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Bez wstawki</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Ze wstawką</span></button>
          </div>
        </div>
        <h3>7. Zwrotka i refren to nie to samo</h3>
        <p>Często przez całą piosenkę wracają te same akordy. To, że mimo wszystko coś się rozwija, zależy od czterech rzeczy: ile dźwięków, jak wysoko, jak głośno i jak ruchliwy jest bas.</p>
        <ul class="article-steps-list">
          <li><strong>Intro:</strong> riff albo same górne dźwięki.</li>
          <li><strong>Zwrotka:</strong> długi bas, mało dźwięków, dużo miejsca na tekst.</li>
          <li><strong>Przed refrenem:</strong> groove wchodzi i robi się głośniejszy. Albo zostawiasz jedną miarę ciszy.</li>
          <li><strong>Refren:</strong> oktawy w lewej (przy małej dłoni pojedyncze dźwięki basu), pełne akordy w prawej, akcenty na 2 i 4.</li>
          <li><strong>Ostatnia zwrotka lub bridge:</strong> jeszcze raz prawie nic. Dzięki temu ostatni refren zadziała.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Cztery takty zwrotki, cztery takty refrenu</h4>
          <p>Obie części mają te same akordy i to samo tempo.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Zwrotka, potem refren</span></button>
          </div>
        </div>
        <h3>8. Jakiego typu jest twoja piosenka?</h3>
        <p>Nie każda piosenka kołysze się w ósemkach. Linię basu i układ zachowujesz, zmienia się tylko rytm. Wymienione piosenki pokazują sposób grania. Przykłady to nasze własne małe wzory.</p>
        <div class="article-highlight-box comping-example">
          <h4>Rozłożone szesnastki</h4>
          <p>Słyszysz równe perlenie, jak w „Someone Like You” Adele. Prawa ręka gra na zmianę dół, góra, środek, góra, a w lewej leży długi bas. Akcentujesz tylko pierwszy dźwięk każdej czwórki.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Rozłożone szesnastki</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Trzy, trzy, dwa</h4>
          <p>Słyszysz krążący wzór, który ciągnie w poprzek taktu, jak w „Clocks” zespołu Coldplay. Podziel osiem ósemek na 3 + 3 + 2 i za każdym razem zaakcentuj najwyższy dźwięk. Stopa wystukuje przy tym równe ćwierćnuty.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Trzy, trzy, dwa</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Ballada na sześć ósmych</h4>
          <p>Możesz liczyć „1 2 3 4 5 6” i kołyszesz się na 1 i 4, jak w „Hallelujah” Leonarda Cohena. Bas wchodzi na 1 i 4, a prawa ręka idzie po akordzie w górę i z powrotem w dół.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Ballada na sześć ósmych</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Piosenka gitarowa</h4>
          <p>W oryginale gra głównie gitara. Przenieś jej bicie, zamiast trzymać trójdźwięki. Bardzo popularne jest „dół, dół góra, góra dół góra”: prawa ręka na 1, 2, „2 i”, „3 i”, 4, „4 i”. Na 3 nie ma uderzenia, więc wchodzi tam lewa ręka.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Piosenka gitarowa</span></button>
          </div>
        </div>
        <h3>Jak zabrać się za nową piosenkę</h3>
        <ol class="article-steps-list">
          <li><strong>Słuchanie:</strong> trzy razy refren, jak wyżej. Zaznacz na kartce, gdzie gra bas i czy akord zmienia się na 1, czy wcześniej.</li>
          <li><strong>Bas:</strong> zagraj samą linię basu i nuć do niej melodię.</li>
          <li><strong>Układ:</strong> znajdź dźwięk, który może zostać, i zapisz najwyższe dźwięki.</li>
          <li><strong>Groove:</strong> ćwicz go w kółko na dwóch akordach, powoli, aż będziesz w stanie przy tym rozmawiać.</li>
          <li><strong>Piosenka:</strong> zagraj całość od początku do końca. Potem odchudź zwrotkę, a na końcu dodaj riff i wstawki.</li>
        </ol>
        <h3>Gdy coś nie idzie</h3>
        <ul class="article-steps-list">
          <li><strong>Za dużo naraz:</strong> odejmuj warstwy w tej kolejności: wstawki, wcześniejsze zmiany, kciuk. Bas zostaje.</li>
          <li><strong>Groove zacina się przy zmianie:</strong> ćwicz tylko miejsce łączenia, czyli ostatnią miarę taktu i pierwszą następnego.</li>
          <li><strong>Brzmi sztywno:</strong> sprawdź głośność. Bas i górne dźwięki niosą brzmienie, a kciuk ledwie słychać.</li>
          <li><strong>Brzmi mętnie:</strong> podnieś pedał przy każdym nowym dźwięku basu i zaraz potem wciśnij go ponownie. A nisko w lewej ręce graj pojedyncze dźwięki, kwinty lub oktawy zamiast ciasnych trójdźwięków.</li>
          <li><strong>Przy śpiewaniu wszystko się sypie:</strong> cofnij się o jedną warstwę, aż jedno i drugie pójdzie razem.</li>
          <li><strong>Nikt nie śpiewa:</strong> zagraj melodię na górze prawą ręką, a pod nią na miarach jeden lub dwa dźwięki akordu. Dźwięki pomiędzy przejmuje lewa ręka.</li>
          <li><strong>Mimo wszystko brzmi źle:</strong> ufaj uchu bardziej niż kartce. W akordach z internetu często brakuje dźwięków basu i szybkich zmian.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Narzędzie: Klawiatura →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Teoria: Śpiewaj i graj →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Artykuł: Fenomen 4 akordów →</button>
        </div>
      </div>
    `,
    cs: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praxe</span>
        <h2>Od akordového zápisu k písni</h2>
        <p class="article-lead">Akordy umíš. Vlevo hraješ bas, vpravo kvintakord, a přesto to nezní jako ta píseň. Není to tvými hmaty. V akordovém zápisu chybí většina toho, co slyšíš na nahrávce.</p>
        <p>Chybí cesta basu, poloha tónů, rytmus, vstupy a výstavba. Tady přibývají jedno po druhém, vrstvu za vrstvou, pořád se stejnými čtyřmi akordy.</p>
        <div class="article-highlight-box comping-example">
          <h4>V obou případech je v zápisu C, G, Am, F</h4>
          <p>Poslechni si nejdřív obě verze. Na obrázku je každý řádek jedna klávesa, od vysokých po hluboké, a políčka ukazují, kdy zní. Když klepneš na akord, uslyšíš jen tento takt.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Podle zápisu</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Jako v písni</span></button>
          </div>
        </div>
        <h3>1. Nejdřív poslouchej: Kdo co hraje?</h3>
        <p>Na nahrávce hraje většinou celá kapela, ty máš dvě ruce. Nehraj proto všechno, ale přelož to nejdůležitější.</p>
        <ul class="article-steps-list">
          <li><strong>Basa a kopák</strong> se stanou levou rukou.</li>
          <li><strong>Malý buben nebo tleskání</strong> se stanou akcenty vpravo, většinou na 2 a 4.</li>
          <li><strong>Hi-hat nebo kytara</strong> se stanou tichými tóny mezi tím, často palcem.</li>
          <li><strong>Smyčce a podklady</strong> se stanou drženými tóny a pedálem.</li>
          <li><strong>Riff, který každý pozná,</strong> přijde nahoru do pravé ruky.</li>
          <li><strong>Zpěv</strong> nehraješ. Necháš mu prostor.</li>
        </ul>
        <p>Poslechni si refrén třikrát: jednou jen basu, jednou jen bicí a jednou to, co by se ti chtělo broukat. Z toho vyber <strong>jednu basovou linku, jeden rytmus a jedno poznávací znamení</strong>. Víc je málokdy potřeba.</p>
        <h3>2. Vlevo: Bas chce někam dojít</h3>
        <p>Když dáš na 1 jen základní tón, stojí čtyři akordy vedle sebe. V písni hraje basa linku, která je spojuje. Jsou k tomu tři prostředky:</p>
        <ul class="article-steps-list">
          <li><strong>Převzít rytmus kopáku.</strong> Velmi častý je 1, „2 a“, 3.</li>
          <li><strong>Jít po krocích místo skákání.</strong> U akordu G vezmi do basu H, potom jde C, H, A. V zápisu se to píše G/H, mezinárodně G/B.</li>
          <li><strong>Těsně před změnou zahrát spojovací tón.</strong> Tady vede G od A k F a později od F zpátky k C.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Od základního tónu k lince</h4>
          <p>Vpravo zůstává všechno stejné, mění se jen levá ruka.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Jen základní tóny</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Basová linka</span></button>
          </div>
        </div>
        <h3>3. Vpravo: Zvuk místo kvintakordu</h3>
        <p>V popových písních uslyšíš holý kvintakord méně často, než by se podle zápisu zdálo. Rozdíl dělají tři věci:</p>
        <ul class="article-steps-list">
          <li><strong>Jeden tón zůstává ležet.</strong> G se tu hodí ke všem čtyřem akordům. Z Am se tím stane Am7 a F zní bez své tercie A otevřeně a široce (Fsus2).</li>
          <li><strong>Zdvojené tóny odpadnou.</strong> Když už je H v base, vpravo ho znovu nepotřebuješ.</li>
          <li><strong>Nejvíc se počítá nejvyšší tón.</strong> Slyšíme ho jako malou melodii, tady C, D, C, C. Když se tře se zpěvem, najdi jinou polohu.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Kvintakord, nebo otevřený zvuk?</h4>
          <p>Basová linka je stejná. Vpravo se hýbe už jen to, co se hýbat musí.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Kvintakordy</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Otevřený zvuk</span></button>
          </div>
        </div>
        <h3>4. Obě ruce hrají jeden groove</h3>
        <p>Tady to často drhne nejvíc. Mnozí cvičí pravou a levou ruku zvlášť a potom je spojí. Groove ale vzniká až <strong>mezi</strong> rukama. Rozděl si k tomu pravou ruku: horní tóny přijdou na doby, palec hraje tiše mezi nimi. Spolu s basem tak vzniknou průběžné osminy jako u hi-hatu.</p>
        <p>Vyťukej si to nejdřív na stole a říkej k tomu: „obě, palec, horní, obě, obě, palec, horní, palec“. Klávesy přidej, až to poběží hladce.</p>
        <div class="article-highlight-box comping-example">
          <h4>Drženě, nebo v groovu?</h4>
          <p>Stejné tóny, jen jinak rozložené v taktu.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Držené akordy</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">S groovem</span></button>
          </div>
        </div>
        <h3>5. Akord přichází dřív, než čekáš</h3>
        <p>V mnoha popových písních se akord nemění na 1, ale už na „4 a“. Bas přesto přijde na 1. Tento malý posun dodá tah a bez něj zní píseň snadno příliš krotce. Na obrázku ukazuje čárkovaný rámeček tón, který ještě leží z předchozího taktu.</p>
        <div class="article-highlight-box comping-example">
          <h4>Na 1, nebo předsunutě?</h4>
          <p>Všímej si přechodu mezi takty. Předsunutí cvič nejdřív jen na jediném místě, například před F.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Změna na 1</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Předsunutě</span></button>
          </div>
        </div>
        <h3>6. Hrát do mezer</h3>
        <p>Když zrovna nikdo nezpívá, může klavír odpovědět. Stačí tři až pět tónů a poslední vede do dalšího akordu. V C dur se nad všechny čtyři akordy hodí <strong>C, D, E, G a A</strong>. Když má píseň známý riff, použij ho místo vlastního vstupu. Prozradí lidem rychleji než jakýkoli krásný akord, která píseň zrovna hraje.</p>
        <div class="article-highlight-box comping-example">
          <h4>Čtvrtý takt odpovídá</h4>
          <p>Na obrázku vidíš takt se vstupem.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Bez vstupu</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Se vstupem</span></button>
          </div>
        </div>
        <h3>7. Sloka a refrén nejsou stejné</h3>
        <p>V celé písni se většinou vrací těch samých pár akordů. To, že se přesto něco vyvíjí, zařídí čtyři ovladače: kolik tónů, jak vysoko, jak hlasitě a jak pohyblivý je bas.</p>
        <ul class="article-steps-list">
          <li><strong>Předehra:</strong> samotný riff nebo samotné horní tóny.</li>
          <li><strong>Sloka:</strong> dlouhý bas, málo tónů, hodně prostoru pro text.</li>
          <li><strong>Před refrénem:</strong> nastoupí groove a zesiluje. Nebo necháš jednu dobu ticha.</li>
          <li><strong>Refrén:</strong> vlevo oktávy (s malýma rukama jednotlivé basové tóny), vpravo plné akordy, akcenty na 2 a 4.</li>
          <li><strong>Poslední sloka nebo bridge:</strong> ještě jednou skoro nic. Potom poslední refrén opravdu zapůsobí.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Čtyři takty sloky, čtyři takty refrénu</h4>
          <p>Obě části mají stejné akordy a stejné tempo.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Sloka, potom refrén</span></button>
          </div>
        </div>
        <h3>8. Jaký typ je tvoje píseň?</h3>
        <p>Ne každá píseň se houpe v osminách. Basovou linku a polohu si vezmeš s sebou, mění se jen rytmus. Uvedené písně zastupují daný styl, ukázky jsou naše vlastní malé vzorce.</p>
        <div class="article-highlight-box comping-example">
          <h4>Rozložené šestnáctiny</h4>
          <p>Slyšíš rovnoměrné perlení jako v „Someone Like You“ od Adele. Vpravo střídáš dole, nahoře, uprostřed, nahoře, vlevo leží dlouhý bas. Zdůrazní se jen první tón každé čtveřice.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Rozložené šestnáctiny</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Tři, tři, dva</h4>
          <p>Slyšíš kroužící vzorec, který se staví proti taktu, jako v „Clocks“ od Coldplay. Rozděl osm osmin na 3 + 3 + 2 a zdůrazni vždy nejvyšší tón. Noha přitom rovnoměrně ťuká čtvrtky.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Tři, tři, dva</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Balada v šestiosminovém taktu</h4>
          <p>Můžeš počítat „1 2 3 4 5 6“ a pohupuješ se na 1 a 4 jako v „Hallelujah“ od Leonarda Cohena. Vlevo přijde bas na 1 a 4, vpravo jde akord nahoru a zase dolů.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Šestiosminová balada</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Kytarová píseň</h4>
          <p>V originálu hraje hlavně kytara. Přenes její úderový vzorec, místo držení kvintakordů. Velmi rozšířený je „dolů, dolů nahoru, nahoru dolů nahoru“: vpravo na 1, 2, „2 a“, „3 a“, 4, „4 a“. Na 3 úder chybí, tam zaskočí levá ruka.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Kytarová píseň</span></button>
          </div>
        </div>
        <h3>Jak na novou píseň</h3>
        <ol class="article-steps-list">
          <li><strong>Poslech:</strong> Refrén třikrát, jako nahoře. Do zápisu si poznamenej, kde hraje bas a jestli se akord mění na 1, nebo dřív.</li>
          <li><strong>Bas:</strong> Hraj jen basovou linku a broukej si k ní melodii.</li>
          <li><strong>Poloha:</strong> Najdi tón, který může zůstat ležet, a zapiš si nejvyšší tóny.</li>
          <li><strong>Groove:</strong> Cvič ho jen se dvěma akordy dokola, pomalu, dokud u toho nedokážeš mluvit.</li>
          <li><strong>Píseň:</strong> Zahraj všechno v jednom tahu. Potom sloku proředíš a nakonec přidáš riff a vstupy.</li>
        </ol>
        <h3>Když to drhne</h3>
        <ul class="article-steps-list">
          <li><strong>Je toho moc najednou:</strong> Vynech vrstvy, a to v tomto pořadí: vstupy, předsunutí, palec. Bas zůstává.</li>
          <li><strong>Groove se při změně zadrhává:</strong> Cvič jen místo spoje, tedy poslední dobu jednoho taktu a první dobu dalšího.</li>
          <li><strong>Zní to strnule:</strong> Zkontroluj hlasitosti. Nesou to bas a horní tóny, palec jen lehce tušíš.</li>
          <li><strong>Slévá se to:</strong> U každého nového basového tónu pedál krátce zvedni a hned potom zase sešlápni. A vlevo hraj v hloubce jednotlivé tóny, kvinty nebo oktávy místo úzkých kvintakordů.</li>
          <li><strong>Při zpěvu se všechno rozpadne:</strong> Vrať se o vrstvu zpátky, dokud obojí nepůjde dohromady.</li>
          <li><strong>Nikdo nezpívá:</strong> Potom hraje pravá ruka nahoře melodii a pod ní jeden nebo dva akordické tóny na doby. Tóny mezi tím převezme levá ruka.</li>
          <li><strong>Přes to všechno to zní špatně:</strong> Věř víc svému uchu než zápisu. Akordové zápisy z internetu často vynechávají basové tóny a rychlé změny.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Nástroj: Klaviatura →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Znalosti: Zpěv a doprovod →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Článek: Fenomén 4 akordů →</button>
        </div>
      </div>
    `,
    tr: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Uygulama</span>
        <h2>Akor kâğıdından şarkıya</h2>
        <p class="article-lead">Akorları biliyorsun. Solda bası, sağda üçlü akoru çalıyorsun ama yine de şarkı gibi duyulmuyor. Sorun akor tutuşlarında değil. Kayıtta duyduklarının çoğu akor kâğıdında yazmaz.</p>
        <p>Eksik olanlar basın gittiği yol, seslerin dizilişi, ritim, dolgular ve şarkının kuruluşu. Burada hepsi sırayla, katman katman ekleniyor, hep aynı dört akorun üzerinde.</p>
        <div class="article-highlight-box comping-example">
          <h4>İki seferinde de kâğıtta C, G, Am, F yazıyor</h4>
          <p>Önce iki sürümü de dinle. Şemada her satır bir tuştur, tizden pese doğru sıralanır. Kutular tuşun ne zaman duyulduğunu gösterir. Yalnızca o ölçüyü duymak için bir akora dokun.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Kâğıttaki gibi</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Şarkıdaki gibi</span></button>
          </div>
        </div>
        <h3>1. Önce dinle: Kim ne çalıyor?</h3>
        <p>Kayıtta çoğunlukla koca bir grup çalar, senin ise iki elin var. Bu yüzden her şeyi taklit etme, en önemli olanı aktar.</p>
        <ul class="article-steps-list">
          <li><strong>Bas ve bas davul</strong> sol eline geçer.</li>
          <li><strong>Trampet veya alkış</strong> sağ elde vurguya dönüşür, genellikle 2 ve 4’te.</li>
          <li><strong>Hi-hat veya gitar</strong> aradaki hafif seslere dönüşür, çoğu zaman başparmakla çalınır.</li>
          <li><strong>Yaylılar ve ped sesleri</strong> uzun seslere ve pedala dönüşür.</li>
          <li><strong>Herkesin tanıdığı riff</strong> sağ elde en üste gelir.</li>
          <li><strong>Vokali</strong> sen çalmazsın. Ona yer bırakırsın.</li>
        </ul>
        <p>Nakaratı üç kez dinle: bir kez yalnızca bası, bir kez yalnızca davulu, bir kez de mırıldanacağın şeyi. Bunlardan <strong>bir bas çizgisi, bir ritim ve bir tanıtıcı öge</strong> seç. Daha fazlası nadiren gerekir.</p>
        <h3>2. Sol el: Bas bir yere gidiyor</h3>
        <p>Kök sesi yalnızca 1’e koyarsan ortaya dört ayrı akor çıkar. Şarkıda ise bas, onları birbirine bağlayan bir çizgi çalar. Bunun üç yolu var:</p>
        <ul class="article-steps-list">
          <li><strong>Bas davulun ritmini al.</strong> Çok yaygın olanı 1, “2 ve”, 3’tür.</li>
          <li><strong>Atlamak yerine adım adım yürü.</strong> G akorunda basa B (Si) sesini koy, çizgi C, B, A diye iner. Akor kâğıdında bu G/B diye yazılır.</li>
          <li><strong>Değişimden hemen önce bağlayıcı bir ses çal.</strong> Burada G sesi A’dan F’ye, daha sonra da F’den C’ye götürür.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Kök sesten çizgiye</h4>
          <p>Sağ el aynı kalır. Yalnızca sol el değişir.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Yalnızca kök sesler</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Bas çizgisi</span></button>
          </div>
        </div>
        <h3>3. Sağ el: Üçlü akor yerine tını</h3>
        <p>Pop şarkılarında yalın üçlü akoru, kâğıdın düşündürdüğünden daha az duyarsın. Farkı üç şey yaratır:</p>
        <ul class="article-steps-list">
          <li><strong>Bir ses yerinde kalır.</strong> Burada G sesi dört akorun hepsine uyar. Am’yi Am7 yapar, F ise üçlüsü A olmadan açık ve geniş duyulur (Fsus2).</li>
          <li><strong>Çift sesler çıkar.</strong> B zaten bastaysa sağ elde tekrar çalman gerekmez.</li>
          <li><strong>En üstteki ses en önemlisidir.</strong> Küçük bir melodi gibi duyulur, burada C, D, C, C. Vokalle çakışıyorsa başka bir konum ara.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Üçlü akor mu, açık tını mı?</h4>
          <p>Bas çizgisi aynı. Sağ elde yalnızca hareket etmesi gereken sesler hareket eder.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Üçlü akorlar</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Açık tını</span></button>
          </div>
        </div>
        <h3>4. İki el tek bir groove çalar</h3>
        <p>Genellikle en çok burada takılınır. Birçok kişi sağ ve sol eli ayrı ayrı çalışır, sonra birleştirir. Oysa groove ancak ellerin <strong>arasında</strong> doğar. Bu yüzden sağ elini böl: Üst sesler vuruşlara gelir, başparmak aralarda hafifçe çalar. Bas ile birlikte bu, hi-hat gibi kesintisiz sekizlikler verir.</p>
        <p>Önce masaya vurarak çalış ve şöyle say: “birlikte, başparmak, üst, birlikte, birlikte, başparmak, üst, başparmak”. Tuşları ancak bu akıcı hâle gelince ekle.</p>
        <div class="article-highlight-box comping-example">
          <h4>Uzun mu, groove’lu mu?</h4>
          <p>Sesler aynı, yalnızca ölçüye farklı dağılmış.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Uzun akorlar</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Groove ile</span></button>
          </div>
        </div>
        <h3>5. Akor sandığından erken gelir</h3>
        <p>Birçok pop şarkısında akor 1’de değil, daha “4 ve”de değişir. Bas ise yine 1’de gelir. Bu küçük kayma müziği ileri iter, onsuz bir şarkı kolayca katı duyulabilir. Şemadaki kesik çizgili çerçeve, önceki ölçüden hâlâ süren bir sesi gösterir.</p>
        <div class="article-highlight-box comping-example">
          <h4>1’de mi, erken mi?</h4>
          <p>Ölçüler arasındaki geçişe kulak ver. Erken değişimi önce tek bir yerde çalış, örneğin F’den önce.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">1’de değişim</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Erken değişim</span></button>
          </div>
        </div>
        <h3>6. Boşluklara çal</h3>
        <p>Kimse şarkı söylemiyorsa piyano yanıt verebilir. Üç ila beş ses yeter, sonuncusu da bir sonraki akora götürür. Do majörde <strong>C, D, E, G ve A</strong> dört akorun hepsine uyar. Şarkının bilinen bir riff’i varsa kendi dolgun yerine onu çal. Hangi şarkı olduğunu en güzel akordan bile daha çabuk belli eder.</p>
        <div class="article-highlight-box comping-example">
          <h4>Dördüncü ölçü yanıt verir</h4>
          <p>Şema, dolgunun olduğu ölçüyü gösterir.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Dolgusuz</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Dolgulu</span></button>
          </div>
        </div>
        <h3>7. Kıta ve nakarat aynı değildir</h3>
        <p>Çoğu zaman şarkı boyunca aynı birkaç akor döner. Yine de bir şeylerin gelişmesi dört ayara bağlıdır: kaç ses çaldığın, ne kadar tiz ve ne kadar güçlü çaldığın, basın ne kadar hareketli olduğu.</p>
        <ul class="article-steps-list">
          <li><strong>Giriş:</strong> riff ya da yalnızca üst sesler.</li>
          <li><strong>Kıta:</strong> uzun bas, az ses, sözler için bolca yer.</li>
          <li><strong>Nakarattan önce:</strong> groove başlar ve güçlenir. Ya da bir vuruş sessizlik bırakırsın.</li>
          <li><strong>Nakarat:</strong> solda oktavlar (elin küçükse tek bas sesleri), sağda dolu akorlar, 2 ve 4’te vurgu.</li>
          <li><strong>Son kıta veya köprü:</strong> bir kez daha neredeyse hiçbir şey. Böylece son nakarat etkisini gösterir.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Dört ölçü kıta, dört ölçü nakarat</h4>
          <p>İki bölümün akorları ve temposu aynı.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Önce kıta, sonra nakarat</span></button>
          </div>
        </div>
        <h3>8. Senin şarkın hangi türden?</h3>
        <p>Her şarkı sekizliklerle salınmaz. Bas çizgisini ve konumu koru, yalnızca ritmi değiştir. Adı geçen şarkılar bir çalış biçimini temsil eder. Örnekler ise bize ait küçük kalıplardır.</p>
        <div class="article-highlight-box comping-example">
          <h4>Kırık onaltılıklar</h4>
          <p>Adele’in “Someone Like You” şarkısındaki gibi eşit bir akış duyarsın. Sağ el, uzun bir basın üzerinde alt, üst, orta, üst diye gidip gelir. Her dörtlü grubun yalnızca ilk sesi vurgulanır.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Kırık onaltılıklar</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Üç, üç, iki</h4>
          <p>Coldplay’in “Clocks” şarkısındaki gibi dönüp duran ve vuruşa karşı çeken bir kalıp duyarsın. Sekiz sekizliği 3 + 3 + 2 diye böl ve her seferinde en üst sesi vurgula. Ayağın bu sırada eşit dörtlükler vurmaya devam eder.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Üç, üç, iki</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Altı sekizlik balad</h4>
          <p>“1 2 3 4 5 6” diye sayabilir, 1 ve 4’te salınırsın, Leonard Cohen’in “Hallelujah” şarkısındaki gibi. Bas 1 ve 4’te gelir, sağ el akoru yukarı çıkıp tekrar iner.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Altı sekizlik balad</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Gitar şarkısı</h4>
          <p>Orijinalde ağırlıklı olarak bir gitar çalar. Üçlü akorları uzatmak yerine gitarın vuruş kalıbını aktar. Çok yaygın bir kalıp “aşağı, aşağı yukarı, yukarı aşağı yukarı”dır: sağ el 1, 2, “2 ve”, “3 ve”, 4, “4 ve”de çalar. 3’te vuruş yoktur, oraya sol el girer.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Gitar şarkısı</span></button>
          </div>
        </div>
        <h3>Yeni bir şarkıya nasıl başlarsın?</h3>
        <ol class="article-steps-list">
          <li><strong>Dinle:</strong> yukarıdaki gibi nakaratı üç kez. Basın nerede çaldığını ve akorun 1’de mi, daha erken mi değiştiğini kâğıda işaretle.</li>
          <li><strong>Bas:</strong> yalnızca bas çizgisini çal ve melodiyi mırıldan.</li>
          <li><strong>Konum:</strong> yerinde kalabilecek sesi bul ve en üst sesleri yaz.</li>
          <li><strong>Groove:</strong> yalnızca iki akorla, yavaşça döndür, ta ki çalarken konuşabilene kadar.</li>
          <li><strong>Şarkı:</strong> baştan sona durmadan çal. Sonra kıtayı sadeleştir, en son riff’i ve dolguları ekle.</li>
        </ol>
        <h3>Takıldığında</h3>
        <ul class="article-steps-list">
          <li><strong>Hepsi birden çok geliyor:</strong> katmanları şu sırayla çıkar: dolgular, erken değişimler, başparmak. Bas kalır.</li>
          <li><strong>Groove değişimde tökezliyor:</strong> yalnızca birleşme yerini çalış, yani bir ölçünün son vuruşunu ve sonrakinin ilk vuruşunu.</li>
          <li><strong>Katı duyuluyor:</strong> ses düzeylerini kontrol et. Tınıyı bas ve üst sesler taşır, başparmak zar zor duyulur.</li>
          <li><strong>Bulanık duyuluyor:</strong> her yeni bas sesinde pedalı kısaca kaldır ve hemen ardından yeniden bas. Sol elde pes bölgede sıkışık üçlü akorlar yerine tek sesler, beşliler veya oktavlar çal.</li>
          <li><strong>Şarkı söyleyince her şey dağılıyor:</strong> ikisi birlikte yürüyene kadar bir katman geri dön.</li>
          <li><strong>Kimse şarkı söylemiyor:</strong> melodiyi sağ elde en üstte çal, altına vuruşlarda bir iki akor sesi koy. Aradaki sesleri sol el üstlenir.</li>
          <li><strong>Her şeye rağmen yanlış duyuluyor:</strong> kâğıttan çok kulağına güven. İnternetteki akor kâğıtlarında bas sesleri ve hızlı değişimler çoğu zaman eksiktir.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Araç: Klavye Rehberi →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Teori: Çal ve Söyle →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Makale: 4 akor fenomeni →</button>
        </div>
      </div>
    `,
    uk: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Практика</span>
        <h2>Від аркуша з акордами до пісні</h2>
        <p class="article-lead">Акорди ти знаєш. Лівою граєш бас, правою тризвук, а все одно звучить не як пісня. Справа не в твоїх акордах. На аркуші з акордами бракує більшості того, що ти чуєш у записі.</p>
        <p>Бракує руху баса, розташування звуків, ритму, вставок і розвитку. Тут вони додаються одне за одним, шар за шаром, завжди на тих самих чотирьох акордах.</p>
        <div class="article-highlight-box comping-example">
          <h4>Обидва рази на аркуші стоїть C, G, Am, F</h4>
          <p>Спершу послухай обидві версії. На схемі кожен рядок — це одна клавіша, від високої до низької, а поля показують, коли вона звучить. Торкнися акорду, щоб почути лише цей такт.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Як на аркуші</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Як у пісні</span></button>
          </div>
        </div>
        <h3>1. Спершу слухай: хто що грає?</h3>
        <p>У записі зазвичай грає цілий гурт, а в тебе дві руки. Тож не відтворюй усе, а перенеси найважливіше.</p>
        <ul class="article-steps-list">
          <li><strong>Бас і бочка</strong> переходять до лівої руки.</li>
          <li><strong>Малий барабан або плескання</strong> стають акцентами в правій, зазвичай на 2 і 4.</li>
          <li><strong>Хай-хет або гітара</strong> стають тихими звуками між долями, часто великим пальцем.</li>
          <li><strong>Струнні та педи</strong> стають витриманими звуками й педаллю.</li>
          <li><strong>Риф, який усі впізнають,</strong> іде нагору в праву руку.</li>
          <li><strong>Спів</strong> ти не граєш. Ти залишаєш йому місце.</li>
        </ul>
        <p>Послухай приспів тричі: раз лише бас, раз лише ударні й раз те, що хочеться наспівувати. Вибери з цього <strong>одну басову лінію, один ритм і одну впізнавану деталь</strong>. Більше потрібно рідко.</p>
        <h3>2. Ліва рука: бас кудись прямує</h3>
        <p>Якщо ставити на 1 лише основний тон, виходять чотири окремі акорди. У пісні бас грає лінію, яка їх поєднує. Для цього є три способи:</p>
        <ul class="article-steps-list">
          <li><strong>Взяти ритм бочки.</strong> Дуже поширений — 1, «2 і», 3.</li>
          <li><strong>Іти кроками, а не стрибати.</strong> В акорді G візьми в басу B (сі), і лінія піде C, B, A. На аркуші це записують як G/B.</li>
          <li><strong>Зіграти з’єднувальний звук просто перед зміною.</strong> Тут G веде від A до F, а потім від F назад до C.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Від основного тону до лінії</h4>
          <p>Права рука не змінюється. Змінюється лише ліва.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Лише основні тони</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Басова лінія</span></button>
          </div>
        </div>
        <h3>3. Права рука: барва замість тризвуку</h3>
        <p>У поппіснях простий тризвук чути рідше, ніж здається з аркуша. Різницю роблять три речі:</p>
        <ul class="article-steps-list">
          <li><strong>Один звук лишається на місці.</strong> Тут G пасує до всіх чотирьох акордів. Am стає Am7, а F без своєї терції A звучить відкрито й широко (Fsus2).</li>
          <li><strong>Подвоєні звуки зникають.</strong> Якщо B уже в басу, у правій руці він не потрібен.</li>
          <li><strong>Найвищий звук важить найбільше.</strong> Його чути як маленьку мелодію, тут C, D, C, C. Якщо він сперечається зі співом, пошукай інше розташування.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Тризвук чи відкрите звучання?</h4>
          <p>Басова лінія та сама. У правій руці рухається лише те, що мусить рухатися.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Тризвуки</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Відкрите звучання</span></button>
          </div>
        </div>
        <h3>4. Обидві руки грають один ґрув</h3>
        <p>Саме тут найчастіше виникають труднощі. Багато хто вчить праву й ліву окремо, а потім поєднує. Але ґрув народжується лише <strong>між</strong> руками. Тому розділи праву руку: верхні звуки припадають на долі, а великий палець тихо грає між ними. Разом із басом це дає рівні вісімки, як на хай-хеті.</p>
        <p>Спершу простукай це на столі й промовляй: «разом, палець, верх, разом, разом, палець, верх, палець». Клавіші додавай лише тоді, коли все йде плавно.</p>
        <div class="article-highlight-box comping-example">
          <h4>Витримано чи з ґрувом?</h4>
          <p>Ті самі звуки, лише інакше розподілені в такті.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Витримані акорди</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">З ґрувом</span></button>
          </div>
        </div>
        <h3>5. Акорд приходить раніше, ніж здається</h3>
        <p>У багатьох поппіснях акорд змінюється не на 1, а вже на «4 і». Бас усе одно вступає на 1. Цей маленький зсув додає руху, а без нього пісня може звучати скуто. Пунктирна рамка на схемі позначає звук, який ще тягнеться з попереднього такту.</p>
        <div class="article-highlight-box comping-example">
          <h4>На 1 чи раніше?</h4>
          <p>Прислухайся до переходу між тактами. Ранню зміну спершу вчи лише в одному місці, наприклад перед F.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Зміна на 1</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Раніше</span></button>
          </div>
        </div>
        <h3>6. Грай у паузах</h3>
        <p>Коли ніхто не співає, фортепіано може відповісти. Достатньо трьох-п’яти звуків, і останній веде до наступного акорду. У до мажорі <strong>C, D, E, G і A</strong> пасують до всіх чотирьох акордів. Якщо в пісні є відомий риф, грай його замість власної вставки. Він швидше за будь-який гарний акорд підкаже, що це за пісня.</p>
        <div class="article-highlight-box comping-example">
          <h4>Четвертий такт відповідає</h4>
          <p>На схемі показано такт зі вставкою.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Без вставки</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Зі вставкою</span></button>
          </div>
        </div>
        <h3>7. Куплет і приспів — не одне й те саме</h3>
        <p>Часто всю пісню повертаються ті самі кілька акордів. Розвиток тримається на чотирьох речах: скільки звуків, як високо, як гучно й наскільки рухливий бас.</p>
        <ul class="article-steps-list">
          <li><strong>Вступ:</strong> риф або лише верхні звуки.</li>
          <li><strong>Куплет:</strong> довгий бас, мало звуків, багато місця для тексту.</li>
          <li><strong>Перед приспівом:</strong> вступає ґрув і стає гучнішим. Або ти залишаєш одну долю тиші.</li>
          <li><strong>Приспів:</strong> октави в лівій (якщо рука мала, окремі басові звуки), повні акорди в правій, акценти на 2 і 4.</li>
          <li><strong>Останній куплет або бридж:</strong> ще раз майже нічого. Тоді останній приспів справить враження.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Чотири такти куплету, чотири такти приспіву</h4>
          <p>В обох частинах ті самі акорди й той самий темп.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Куплет, потім приспів</span></button>
          </div>
        </div>
        <h3>8. Якого типу твоя пісня?</h3>
        <p>Не кожна пісня гойдається вісімками. Басову лінію й розташування залишай, змінюй лише ритм. Названі пісні показують манеру гри. Приклади — це наші власні маленькі малюнки.</p>
        <div class="article-highlight-box comping-example">
          <h4>Розкладені шістнадцяті</h4>
          <p>Ти чуєш рівне перебирання, як у «Someone Like You» Адель. Права рука чергує низ, верх, середину, верх над довгим басом. Акцент падає лише на перший звук кожної четвірки.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Розкладені шістнадцяті</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Три, три, два</h4>
          <p>Ти чуєш малюнок, що кружляє і тягне проти долі, як у «Clocks» гурту Coldplay. Поділи вісім вісімок на 3 + 3 + 2 і щоразу акцентуй найвищий звук. Нога при цьому рівно відбиває чверті.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Три, три, два</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Балада на шість восьмих</h4>
          <p>Можна рахувати «1 2 3 4 5 6» і погойдуватися на 1 і 4, як у «Hallelujah» Леонарда Коена. Бас вступає на 1 і 4, а права рука йде акордом угору й назад униз.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Балада на шість восьмих</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Гітарна пісня</h4>
          <p>В оригіналі звучить переважно гітара. Перенеси її бій, а не тримай тризвуки. Дуже поширений — «вниз, вниз вгору, вгору вниз вгору»: права на 1, 2, «2 і», «3 і», 4, «4 і». На 3 удару немає, тому там вступає ліва рука.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Гітарна пісня</span></button>
          </div>
        </div>
        <h3>Як братися за нову пісню</h3>
        <ol class="article-steps-list">
          <li><strong>Слухати:</strong> приспів тричі, як вище. Познач на аркуші, де грає бас і чи змінюється акорд на 1, чи раніше.</li>
          <li><strong>Бас:</strong> грай лише басову лінію й наспівуй мелодію.</li>
          <li><strong>Розташування:</strong> знайди звук, який може лишатися на місці, і запиши найвищі звуки.</li>
          <li><strong>Ґрув:</strong> повторюй його по колу лише на двох акордах, повільно, доки зможеш при цьому розмовляти.</li>
          <li><strong>Пісня:</strong> зіграй усе від початку до кінця. Потім розрідь куплет, а риф і вставки додай наостанок.</li>
        </ol>
        <h3>Коли не виходить</h3>
        <ul class="article-steps-list">
          <li><strong>Забагато всього одразу:</strong> прибирай шари в такому порядку: вставки, ранні зміни, великий палець. Бас залишається.</li>
          <li><strong>Ґрув спотикається на зміні:</strong> вчи лише стик, тобто останню долю такту й першу наступного.</li>
          <li><strong>Звучить скуто:</strong> перевір гучність. Звук тримають бас і верхні звуки, а великий палець ледь чути.</li>
          <li><strong>Звучить каламутно:</strong> на кожному новому басовому звуці піднімай педаль і одразу натискай знову. А внизу лівою рукою грай окремі звуки, квінти чи октави замість тісних тризвуків.</li>
          <li><strong>Під час співу все розсипається:</strong> повернися на шар назад, доки одне й друге піде разом.</li>
          <li><strong>Ніхто не співає:</strong> грай мелодію вгорі правою рукою, а під нею на долях один чи два звуки акорду. Звуки між ними бере на себе ліва рука.</li>
          <li><strong>Усе одно звучить неправильно:</strong> довіряй вуху більше, ніж аркушу. В акордах з інтернету часто бракує басових звуків і швидких змін.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Інструмент: Клавіатура →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Теорія: Співай і грай →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Стаття: Феномен 4 акордів →</button>
        </div>
      </div>
    `,
    ur: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">عملی مشق</span>
        <h2>کورڈ شیٹ سے گانے تک</h2>
        <p class="article-lead">آپ کو کورڈز آتے ہیں۔ بائیں ہاتھ سے باس اور دائیں ہاتھ سے تین سُروں کا کورڈ بجاتے ہیں، پھر بھی وہ گانے جیسا نہیں لگتا۔ مسئلہ آپ کے کورڈز پکڑنے میں نہیں۔ ریکارڈنگ میں جو کچھ سنائی دیتا ہے، اس کا زیادہ تر حصہ کورڈ شیٹ پر ہوتا ہی نہیں۔</p>
        <p>کمی ہے باس کے راستے، سُروں کی ترتیب، تال، چھوٹے فِلز اور گانے کی اٹھان کی۔ یہاں یہ سب ایک ایک کر کے، تہہ در تہہ شامل ہوتے ہیں، ہمیشہ انہی چار کورڈز پر۔</p>
        <div class="article-highlight-box comping-example">
          <h4>دونوں بار شیٹ پر ⁦C, G, Am, F⁩ ہی لکھا ہے</h4>
          <p>پہلے دونوں صورتیں سنیں۔ خاکے میں ہر سطر ایک کلید ہے، اونچی سے نیچی تک، اور خانے بتاتے ہیں کہ وہ کب بجتی ہے۔ کسی کورڈ پر ٹیپ کریں تو صرف وہی بار سنائی دے گا۔</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">جیسا شیٹ پر ہے</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">جیسا گانے میں ہے</span></button>
          </div>
        </div>
        <h3>1. پہلے سنیں: کون کیا بجا رہا ہے؟</h3>
        <p>ریکارڈنگ میں عموماً پورا بینڈ بجاتا ہے اور آپ کے پاس دو ہاتھ ہیں۔ اس لیے سب کچھ نقل نہ کریں، سب سے اہم چیزوں کو منتقل کریں۔</p>
        <ul class="article-steps-list">
          <li><strong>باس اور کِک ڈرم</strong> آپ کا بایاں ہاتھ بنتے ہیں۔</li>
          <li><strong>اسنیئر یا تالیاں</strong> دائیں ہاتھ کا زور بنتی ہیں، عموماً 2 اور 4 پر۔</li>
          <li><strong>ہائی ہیٹ یا گٹار</strong> درمیان کے ہلکے سُر بنتے ہیں، اکثر انگوٹھے سے۔</li>
          <li><strong>اسٹرنگز اور پیڈز</strong> لمبے سُر اور پیڈل بنتے ہیں۔</li>
          <li><strong>وہ رِف جسے سب پہچانتے ہیں</strong> دائیں ہاتھ میں سب سے اوپر آتا ہے۔</li>
          <li><strong>گائیکی</strong> آپ نہیں بجاتے۔ اس کے لیے جگہ چھوڑتے ہیں۔</li>
        </ul>
        <p>کورس تین بار سنیں: ایک بار صرف باس، ایک بار صرف ڈرمز، اور ایک بار وہ چیز جو آپ گنگنانا چاہیں۔ ان میں سے <strong>ایک باس لائن، ایک تال اور ایک پہچان</strong> چنیں۔ اس سے زیادہ کی ضرورت کم ہی پڑتی ہے۔</p>
        <h3>2. بایاں ہاتھ: باس کہیں جا رہا ہے</h3>
        <p>اگر آپ صرف بنیادی سُر 1 پر رکھیں تو چار الگ الگ کورڈز بنتے ہیں۔ گانے میں باس ایک ایسی لائن بجاتا ہے جو انہیں جوڑتی ہے۔ اس کے تین طریقے ہیں:</p>
        <ul class="article-steps-list">
          <li><strong>کِک ڈرم کی تال اپنائیں۔</strong> بہت عام تال ہے 1، «2 اور»، 3۔</li>
          <li><strong>چھلانگ کے بجائے قدم قدم چلیں۔</strong> G کورڈ میں باس پر B رکھیں تو لائن ⁦C, B, A⁩ چلتی ہے۔ شیٹ پر اسے ⁦G/B⁩ لکھتے ہیں۔</li>
          <li><strong>تبدیلی سے ذرا پہلے ایک جوڑنے والا سُر بجائیں۔</strong> یہاں G پہلے A سے F تک اور بعد میں F سے واپس C تک لے جاتا ہے۔</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>بنیادی سُر سے لائن تک</h4>
          <p>دایاں ہاتھ ویسا ہی رہتا ہے۔ صرف بایاں ہاتھ بدلتا ہے۔</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">صرف بنیادی سُر</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">باس لائن</span></button>
          </div>
        </div>
        <h3>3. دایاں ہاتھ: سادہ کورڈ کے بجائے رنگ</h3>
        <p>پاپ گانوں میں تین سُروں کا سادہ کورڈ اس سے کم سنائی دیتا ہے جتنا شیٹ سے لگتا ہے۔ تین چیزیں فرق ڈالتی ہیں:</p>
        <ul class="article-steps-list">
          <li><strong>ایک سُر اپنی جگہ رہتا ہے۔</strong> یہاں G چاروں کورڈز میں بیٹھتا ہے۔ اس سے Am بن جاتا ہے Am7، اور F اپنے تھرڈ A کے بغیر کھلا اور وسیع لگتا ہے (⁦Fsus2⁩)۔</li>
          <li><strong>دہرائے گئے سُر نکل جاتے ہیں۔</strong> اگر B پہلے ہی باس میں ہے تو دائیں ہاتھ میں اس کی دوبارہ ضرورت نہیں۔</li>
          <li><strong>سب سے اوپر کا سُر سب سے اہم ہے۔</strong> وہ ایک چھوٹی دھن کی طرح سنائی دیتا ہے، یہاں ⁦C, D, C, C⁩۔ اگر وہ گائیکی سے ٹکرائے تو کوئی اور پوزیشن تلاش کریں۔</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>سادہ کورڈ یا کھلی آواز؟</h4>
          <p>باس لائن وہی ہے۔ دائیں ہاتھ میں صرف وہی سُر ہلتے ہیں جنہیں ہلنا ہے۔</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">سادہ کورڈز</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">کھلی آواز</span></button>
          </div>
        </div>
        <h3>4. دونوں ہاتھ مل کر ایک گروو بجاتے ہیں</h3>
        <p>اکثر سب سے زیادہ مشکل یہیں آتی ہے۔ بہت سے لوگ دائیں اور بائیں ہاتھ کی الگ الگ مشق کرتے ہیں اور پھر انہیں ملاتے ہیں۔ لیکن گروو ہاتھوں کے <strong>درمیان</strong> ہی بنتا ہے۔ اس لیے دائیں ہاتھ کو تقسیم کریں: اوپر کے سُر بیٹ پر آتے ہیں اور انگوٹھا درمیان میں ہلکا بجاتا ہے۔ باس کے ساتھ مل کر یہ ہائی ہیٹ کی طرح مسلسل آٹھویں نوٹس بن جاتے ہیں۔</p>
        <p>پہلے اسے میز پر تھپتھپائیں اور ساتھ بولیں: «ساتھ، انگوٹھا، اوپر، ساتھ، ساتھ، انگوٹھا، اوپر، انگوٹھا»۔ جب یہ روانی سے ہونے لگے تبھی کلیدیں شامل کریں۔</p>
        <div class="article-highlight-box comping-example">
          <h4>لمبے کورڈز یا گروو؟</h4>
          <p>وہی سُر ہیں، بس بار میں الگ طرح سے پھیلے ہوئے۔</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">لمبے کورڈز</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">گروو کے ساتھ</span></button>
          </div>
        </div>
        <h3>5. کورڈ آپ کے اندازے سے پہلے آتا ہے</h3>
        <p>بہت سے پاپ گانوں میں کورڈ 1 پر نہیں بلکہ پہلے ہی «4 اور» پر بدل جاتا ہے۔ باس پھر بھی 1 پر آتا ہے۔ یہ چھوٹی سی تبدیلی گانے کو آگے دھکیلتی ہے، اور اس کے بغیر گانا بے جان لگ سکتا ہے۔ خاکے میں ٹوٹی لکیر والا خانہ وہ سُر دکھاتا ہے جو پچھلے بار سے ابھی جاری ہے۔</p>
        <div class="article-highlight-box comping-example">
          <h4>1 پر یا پہلے؟</h4>
          <p>دو بارز کے درمیان کا لمحہ غور سے سنیں۔ پہلے آنے والی تبدیلی کی مشق شروع میں صرف ایک جگہ کریں، مثلاً F سے پہلے۔</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">1 پر تبدیلی</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">پہلے تبدیلی</span></button>
          </div>
        </div>
        <h3>6. خالی جگہوں میں بجائیں</h3>
        <p>جب کوئی نہ گا رہا ہو تو پیانو جواب دے سکتا ہے۔ تین سے پانچ سُر کافی ہیں، اور آخری سُر اگلے کورڈ تک لے جاتا ہے۔ C میجر میں <strong>⁦C, D, E, G, A⁩</strong> چاروں کورڈز پر بیٹھتے ہیں۔ اگر گانے کا کوئی مشہور رِف ہے تو اپنے فِل کے بجائے وہی بجائیں۔ وہ کسی بھی خوبصورت کورڈ سے جلدی بتا دیتا ہے کہ کون سا گانا ہے۔</p>
        <div class="article-highlight-box comping-example">
          <h4>چوتھا بار جواب دیتا ہے</h4>
          <p>خاکہ فِل والا بار دکھاتا ہے۔</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">فِل کے بغیر</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">فِل کے ساتھ</span></button>
          </div>
        </div>
        <h3>7. ورس اور کورس ایک جیسے نہیں</h3>
        <p>اکثر پورے گانے میں وہی چند کورڈز بار بار آتے ہیں۔ پھر بھی گانا چار چیزوں سے آگے بڑھتا ہے: کتنے سُر ہیں، کتنے اونچے ہیں، آواز کتنی ہے اور باس کتنا متحرک ہے۔</p>
        <ul class="article-steps-list">
          <li><strong>انٹرو:</strong> رِف، یا صرف اوپر کے سُر۔</li>
          <li><strong>ورس:</strong> لمبا باس، کم سُر، بولوں کے لیے کھلی جگہ۔</li>
          <li><strong>کورس سے پہلے:</strong> گروو شروع ہوتا ہے اور آواز بڑھتی ہے۔ یا آپ ایک بیٹ خاموشی چھوڑ دیتے ہیں۔</li>
          <li><strong>کورس:</strong> بائیں ہاتھ میں آکٹیو (ہاتھ چھوٹا ہو تو باس کے اکیلے سُر)، دائیں ہاتھ میں بھرپور کورڈز، 2 اور 4 پر زور۔</li>
          <li><strong>آخری ورس یا برج:</strong> ایک بار پھر تقریباً کچھ نہیں۔ اس سے آخری کورس کا اثر بڑھتا ہے۔</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>چار بار ورس، چار بار کورس</h4>
          <p>دونوں حصوں کے کورڈز اور رفتار ایک ہی ہیں۔</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">ورس، پھر کورس</span></button>
          </div>
        </div>
        <h3>8. آپ کا گانا کس قسم کا ہے؟</h3>
        <p>ہر گانا آٹھویں نوٹس میں نہیں جھومتا۔ باس لائن اور پوزیشن وہی رکھیں، صرف تال بدلیں۔ جن گانوں کے نام دیے ہیں وہ بجانے کے ایک انداز کی مثال ہیں۔ یہاں کے نمونے ہمارے اپنے ہیں۔</p>
        <div class="article-highlight-box comping-example">
          <h4>بکھرے ہوئے سولہویں نوٹس</h4>
          <p>آپ کو ایک ہموار بہاؤ سنائی دیتا ہے، جیسے Adele کے «Someone Like You» میں۔ دایاں ہاتھ لمبے باس کے اوپر نیچے، اوپر، درمیان، اوپر بجاتا ہے۔ زور ہر چار سُروں میں سے صرف پہلے پر ہوتا ہے۔</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">بکھرے ہوئے سولہویں نوٹس</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>تین، تین، دو</h4>
          <p>آپ کو ایک گھومتا ہوا نمونہ سنائی دیتا ہے جو بیٹ کے خلاف کھنچتا ہے، جیسے Coldplay کے «Clocks» میں۔ آٹھ آٹھویں نوٹس کو ⁦3 + 3 + 2⁩ میں بانٹیں اور ہر بار سب سے اوپر کے سُر پر زور دیں۔ پاؤں اس دوران برابر کوارٹر نوٹس تھپتھپاتا رہتا ہے۔</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">تین، تین، دو</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>چھ آٹھ کا بیلڈ</h4>
          <p>آپ «⁦1 2 3 4 5 6⁩» گن سکتے ہیں اور 1 اور 4 پر جھومتے ہیں، جیسے Leonard Cohen کے «Hallelujah» میں۔ باس 1 اور 4 پر آتا ہے، اور دایاں ہاتھ کورڈ پر اوپر جا کر واپس نیچے آتا ہے۔</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">چھ آٹھ کا بیلڈ</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>گٹار والا گانا</h4>
          <p>اصل گانے میں زیادہ تر گٹار بجتا ہے۔ کورڈز تھامنے کے بجائے گٹار کا اسٹرمنگ پیٹرن منتقل کریں۔ بہت عام پیٹرن ہے «نیچے، نیچے اوپر، اوپر نیچے اوپر»: دایاں ہاتھ 1، 2، «2 اور»، «3 اور»، 4، «4 اور» پر۔ 3 پر کوئی اسٹروک نہیں، اس لیے وہاں بایاں ہاتھ آتا ہے۔</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">گٹار والا گانا</span></button>
          </div>
        </div>
        <h3>نئے گانے پر کیسے کام کریں</h3>
        <ol class="article-steps-list">
          <li><strong>سنیں:</strong> کورس تین بار، جیسا اوپر بتایا۔ شیٹ پر لکھیں کہ باس کہاں بجتا ہے اور کورڈ 1 پر بدلتا ہے یا اس سے پہلے۔</li>
          <li><strong>باس:</strong> صرف باس لائن بجائیں اور ساتھ دھن گنگنائیں۔</li>
          <li><strong>پوزیشن:</strong> وہ سُر ڈھونڈیں جو اپنی جگہ رہ سکتا ہے، اور سب سے اوپر کے سُر لکھ لیں۔</li>
          <li><strong>گروو:</strong> صرف دو کورڈز پر بار بار، آہستہ بجائیں، یہاں تک کہ بجاتے ہوئے بات کر سکیں۔</li>
          <li><strong>گانا:</strong> سب کچھ ایک ہی بار میں شروع سے آخر تک بجائیں۔ پھر ورس کو ہلکا کریں اور آخر میں رِف اور فِلز شامل کریں۔</li>
        </ol>
        <h3>جب کہیں اٹک جائیں</h3>
        <ul class="article-steps-list">
          <li><strong>ایک ساتھ بہت کچھ ہے:</strong> تہیں اس ترتیب سے ہٹائیں: فِلز، پہلے آنے والی تبدیلیاں، انگوٹھا۔ باس رہتا ہے۔</li>
          <li><strong>گروو تبدیلی پر لڑکھڑاتا ہے:</strong> صرف جوڑ کی مشق کریں، یعنی ایک بار کی آخری بیٹ اور اگلے کی پہلی۔</li>
          <li><strong>یہ اکڑا ہوا لگتا ہے:</strong> آواز کی سطح دیکھیں۔ باس اور اوپر کے سُر آواز سنبھالتے ہیں، انگوٹھا بمشکل سنائی دیتا ہے۔</li>
          <li><strong>یہ دھندلا لگتا ہے:</strong> باس کے ہر نئے سُر پر پیڈل ذرا اٹھائیں اور فوراً بعد دوبارہ دبائیں۔ اور بائیں ہاتھ سے نیچے کے حصے میں قریب قریب سُروں والے کورڈز کے بجائے اکیلے سُر، ففتھ یا آکٹیو بجائیں۔</li>
          <li><strong>گاتے ہی سب بکھر جاتا ہے:</strong> ایک تہہ پیچھے جائیں، یہاں تک کہ دونوں ساتھ چلنے لگیں۔</li>
          <li><strong>کوئی نہیں گا رہا:</strong> دائیں ہاتھ سے سب سے اوپر دھن بجائیں اور اس کے نیچے بیٹ پر کورڈ کے ایک دو سُر۔ درمیان کے سُر بایاں ہاتھ سنبھالتا ہے۔</li>
          <li><strong>پھر بھی غلط لگتا ہے:</strong> شیٹ سے زیادہ اپنے کان پر بھروسا کریں۔ انٹرنیٹ کی کورڈ شیٹس میں اکثر باس کے سُر اور تیز تبدیلیاں رہ جاتی ہیں۔</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">ٹول: پیانو کی بورڈ →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">تھیوری: گانا اور بجانا →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">مضمون: 4 کورڈز کا حیرت انگیز راز →</button>
        </div>
      </div>
    `,
    ar: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">تطبيق عملي</span>
        <h2>من ورقة التآلفات إلى الأغنية</h2>
        <p class="article-lead">أنت تعرف التآلفات. تعزف الباص باليسرى والتآلف الثلاثي باليمنى، ومع ذلك لا يبدو العزف كالأغنية. المشكلة ليست في وضع أصابعك. فمعظم ما تسمعه في التسجيل غير مكتوب على ورقة التآلفات.</p>
        <p>ما ينقص هو مسار الباص، وتوزيع النغمات، والإيقاع، والجمل القصيرة، وبناء الأغنية. هنا تُضاف واحدًا تلو الآخر، طبقة فوق طبقة، ودائمًا على التآلفات الأربعة نفسها.</p>
        <div class="article-highlight-box comping-example">
          <h4>في المرتين تقول الورقة ⁦C, G, Am, F⁩</h4>
          <p>استمع أولًا إلى النسختين. في الرسم يمثّل كل سطر مفتاحًا واحدًا، من الحاد إلى الغليظ، وتُظهر المربعات متى يصدر الصوت. المس تآلفًا لتسمع مازورته وحدها.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">كما في الورقة</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">كما في الأغنية</span></button>
          </div>
        </div>
        <h3>1. استمع أولًا: من يعزف ماذا؟</h3>
        <p>في التسجيل تعزف عادةً فرقة كاملة، أما أنت فلديك يدان. لذلك لا تقلّد كل شيء، بل انقل الأهم.</p>
        <ul class="article-steps-list">
          <li><strong>الباص والطبل الجهير</strong> يصبحان يدك اليسرى.</li>
          <li><strong>السنير أو التصفيق</strong> يصبحان نبرات في اليمنى، غالبًا على 2 و4.</li>
          <li><strong>الهاي-هات أو الغيتار</strong> يصبحان نغمات خافتة بين النبضات، وغالبًا بالإبهام.</li>
          <li><strong>الوتريات والخلفيات الممتدة</strong> تصبح نغمات طويلة ودواسة.</li>
          <li><strong>الريف الذي يعرفه الجميع</strong> يأتي في الأعلى في اليد اليمنى.</li>
          <li><strong>الغناء</strong> لا تعزفه. بل تترك له مساحة.</li>
        </ul>
        <p>استمع إلى اللازمة ثلاث مرات: مرة إلى الباص وحده، ومرة إلى الطبول وحدها، ومرة إلى ما قد تدندنه. اختر من ذلك <strong>خط باص واحدًا وإيقاعًا واحدًا وعلامة مميّزة واحدة</strong>. ونادرًا ما تحتاج إلى أكثر.</p>
        <h3>2. اليسرى: الباص ذاهب إلى مكان ما</h3>
        <p>إذا وضعت النغمة الأساسية وحدها على النبضة 1، حصلت على أربعة تآلفات منفصلة. أما في الأغنية فيعزف الباص خطًا يربط بينها. ولذلك ثلاث طرق:</p>
        <ul class="article-steps-list">
          <li><strong>خذ إيقاع الطبل الجهير.</strong> من أكثرها شيوعًا 1، ثم «2 و»، ثم 3.</li>
          <li><strong>امشِ خطوة خطوة بدل القفز.</strong> ضع B (سي) في الباص تحت تآلف G، فيسير الخط ⁦C, B, A⁩. ويُكتب ذلك على الورقة ⁦G/B⁩.</li>
          <li><strong>اعزف نغمة رابطة قبل التغيير مباشرة.</strong> هنا تقود G من A إلى F، ثم لاحقًا من F رجوعًا إلى C.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>من النغمة الأساسية إلى الخط</h4>
          <p>تبقى اليمنى كما هي. اليسرى وحدها تتغيّر.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">النغمات الأساسية فقط</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">خط الباص</span></button>
          </div>
        </div>
        <h3>3. اليمنى: لون بدل التآلف الثلاثي</h3>
        <p>في أغاني البوب تسمع التآلف الثلاثي المجرّد أقل مما توحي به الورقة. ثلاثة أشياء تصنع الفرق:</p>
        <ul class="article-steps-list">
          <li><strong>نغمة تبقى في مكانها.</strong> هنا تناسب G التآلفات الأربعة كلها. فيصبح Am هو Am7، ويبدو F من دون ثالثته A مفتوحًا وواسعًا (⁦Fsus2⁩).</li>
          <li><strong>تُحذف النغمات المكرّرة.</strong> إذا كانت B في الباص، فلا حاجة إلى تكرارها في اليمنى.</li>
          <li><strong>النغمة العليا هي الأهم.</strong> تُسمع كلحن صغير، وهو هنا ⁦C, D, C, C⁩. إذا تصادمت مع الغناء، فابحث عن وضع آخر.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>تآلف ثلاثي أم صوت مفتوح؟</h4>
          <p>خط الباص نفسه. وفي اليمنى لا يتحرّك إلا ما يجب أن يتحرّك.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">تآلفات ثلاثية</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">صوت مفتوح</span></button>
          </div>
        </div>
        <h3>4. اليدان تعزفان غروفًا واحدًا</h3>
        <p>هنا تظهر الصعوبة الكبرى غالبًا. يتدرّب كثيرون على اليمنى واليسرى منفصلتين ثم يجمعونهما. لكن الغروف لا ينشأ إلا <strong>بين</strong> اليدين. لذلك قسّم يدك اليمنى: النغمات العليا على النبضات، والإبهام يعزف بخفوت بينها. ومع الباص تحصل على نغمات متواصلة من ذوات السن، كما في الهاي-هات.</p>
        <p>انقره أولًا على الطاولة وقل: «معًا، إبهام، أعلى، معًا، معًا، إبهام، أعلى، إبهام». ولا تنتقل إلى المفاتيح إلا حين يجري ذلك بسلاسة.</p>
        <div class="article-highlight-box comping-example">
          <h4>ممتد أم بالغروف؟</h4>
          <p>النغمات نفسها، لكنها موزّعة بشكل مختلف على المازورة.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">تآلفات ممتدة</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">مع الغروف</span></button>
          </div>
        </div>
        <h3>5. التآلف يصل أبكر مما تظن</h3>
        <p>في كثير من أغاني البوب لا يتغيّر التآلف على 1، بل قبلها على «4 و». ومع ذلك يأتي الباص على 1. هذه الإزاحة الصغيرة تدفع الموسيقى إلى الأمام، ومن دونها قد تبدو الأغنية جامدة. في الرسم يدل الإطار المتقطّع على نغمة ما زالت ممتدة من المازورة السابقة.</p>
        <div class="article-highlight-box comping-example">
          <h4>على 1 أم أبكر؟</h4>
          <p>انتبه إلى الانتقال بين المازورتين. تدرّب على التغيير المبكّر في موضع واحد أولًا، مثلًا قبل F.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">التغيير على 1</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">تغيير مبكّر</span></button>
          </div>
        </div>
        <h3>6. اعزف في الفراغات</h3>
        <p>حين لا يغنّي أحد، يمكن للبيانو أن يجيب. تكفي ثلاث إلى خمس نغمات، والأخيرة تقود إلى التآلف التالي. في دو الكبير تناسب <strong>⁦C, D, E, G, A⁩</strong> التآلفات الأربعة كلها. وإن كان للأغنية ريف معروف، فاعزفه بدل جملة من عندك. فهو يكشف اسم الأغنية أسرع من أي تآلف جميل.</p>
        <div class="article-highlight-box comping-example">
          <h4>المازورة الرابعة تجيب</h4>
          <p>يُظهر الرسم المازورة التي فيها الجملة القصيرة.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">من دون جملة</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">مع جملة</span></button>
          </div>
        </div>
        <h3>7. المقطع واللازمة ليسا سواء</h3>
        <p>كثيرًا ما تتكرّر التآلفات القليلة نفسها طوال الأغنية. ومع ذلك تتطوّر الأغنية بفضل أربعة أمور: عدد النغمات، وارتفاعها، وقوة الصوت، وحركة الباص.</p>
        <ul class="article-steps-list">
          <li><strong>المقدمة:</strong> الريف، أو النغمات العليا وحدها.</li>
          <li><strong>المقطع:</strong> باص طويل، ونغمات قليلة، ومساحة واسعة للكلمات.</li>
          <li><strong>قبل اللازمة:</strong> يدخل الغروف ويعلو. أو تترك نبضة واحدة من الصمت.</li>
          <li><strong>اللازمة:</strong> أوكتافات في اليسرى (أو نغمات باص مفردة إن كانت يدك صغيرة)، وتآلفات ممتلئة في اليمنى، ونبرات على 2 و4.</li>
          <li><strong>المقطع الأخير أو الجسر:</strong> لا شيء تقريبًا مرة أخرى. وهكذا يكون للّازمة الأخيرة أثرها.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>أربع موازير للمقطع وأربع للّازمة</h4>
          <p>للجزأين التآلفات نفسها والسرعة نفسها.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">المقطع ثم اللازمة</span></button>
          </div>
        </div>
        <h3>8. من أي نوع أغنيتك؟</h3>
        <p>ليست كل أغنية تتأرجح بذوات السن. احتفظ بخط الباص وبالوضع، وغيّر الإيقاع فقط. الأغاني المذكورة تمثّل أسلوبًا في العزف. أما الأمثلة فهي أنماط صغيرة من عندنا.</p>
        <div class="article-highlight-box comping-example">
          <h4>ذوات السنّين مفكّكة</h4>
          <p>تسمع انسيابًا منتظمًا، كما في «Someone Like You» لأديل. تتنقّل اليمنى بين أسفل، أعلى، وسط، أعلى فوق باص طويل. وتقع النبرة على أول نغمة فقط من كل أربع.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">ذوات السنّين مفكّكة</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>ثلاث، ثلاث، اثنتان</h4>
          <p>تسمع نمطًا دائريًا يشدّ عكس النبضة، كما في «Clocks» لفرقة Coldplay. قسّم ثماني نغمات من ذوات السن إلى ⁦3 + 3 + 2⁩ وشدّد على النغمة العليا في كل مرة. وتواصل قدمك نقر علامات سوداء منتظمة.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">ثلاث، ثلاث، اثنتان</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>بالاد بميزان ⁦6/8⁩</h4>
          <p>يمكنك أن تعدّ «⁦1 2 3 4 5 6⁩» وتتمايل على 1 و4، كما في «Hallelujah» لليونارد كوهين. يأتي الباص على 1 و4، وتصعد اليمنى في التآلف ثم تهبط.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">بالاد بميزان ⁦6/8⁩</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>أغنية غيتار</h4>
          <p>في الأصل يعزف الغيتار أساسًا. انقل نمط ضرباته بدل أن تمدّ التآلفات. من أكثر الأنماط شيوعًا «أسفل، أسفل أعلى، أعلى أسفل أعلى»: اليمنى على 1، 2، «2 و»، «3 و»، 4، «4 و». ولا ضربة على 3، لذلك تدخل اليسرى هناك.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">أغنية غيتار</span></button>
          </div>
        </div>
        <h3>كيف تبدأ بأغنية جديدة</h3>
        <ol class="article-steps-list">
          <li><strong>الاستماع:</strong> اللازمة ثلاث مرات كما سبق. دوّن على الورقة أين يعزف الباص، وهل يتغيّر التآلف على 1 أم قبلها.</li>
          <li><strong>الباص:</strong> اعزف خط الباص وحده ودندن اللحن معه.</li>
          <li><strong>الوضع:</strong> ابحث عن النغمة التي يمكن أن تبقى في مكانها، واكتب النغمات العليا.</li>
          <li><strong>الغروف:</strong> كرّره على تآلفين فقط، ببطء، حتى تستطيع الكلام أثناء العزف.</li>
          <li><strong>الأغنية:</strong> اعزفها كاملة دون توقّف. ثم خفّف المقطع، وأضف الريف والجمل القصيرة في النهاية.</li>
        </ol>
        <h3>حين تتعثّر</h3>
        <ul class="article-steps-list">
          <li><strong>كثير دفعة واحدة:</strong> احذف الطبقات بهذا الترتيب: الجمل القصيرة، ثم التغيير المبكّر، ثم الإبهام. ويبقى الباص.</li>
          <li><strong>يتعثّر الغروف عند التغيير:</strong> تدرّب على نقطة الوصل فقط، أي آخر نبضة في المازورة وأول نبضة في التالية.</li>
          <li><strong>يبدو العزف جامدًا:</strong> راجع قوة الصوت. الباص والنغمات العليا تحمل الصوت، والإبهام يكاد لا يُسمع.</li>
          <li><strong>يبدو العزف عكرًا:</strong> ارفع الدواسة مع كل نغمة باص جديدة واضغطها من جديد بعدها مباشرة. وفي المنطقة الغليظة اعزف باليسرى نغمات مفردة أو خامسات أو أوكتافات بدل التآلفات الثلاثية المتقاربة.</li>
          <li><strong>ينهار كل شيء حين تغنّي:</strong> ارجع طبقة إلى الوراء حتى يسير الاثنان معًا.</li>
          <li><strong>لا أحد يغنّي:</strong> اعزف اللحن في الأعلى باليمنى، وتحته نغمة أو نغمتان من التآلف على النبضات. وتتولّى اليسرى النغمات التي بينها.</li>
          <li><strong>ما زال يبدو خاطئًا:</strong> ثق بأذنك أكثر من الورقة. فأوراق التآلفات على الإنترنت كثيرًا ما تُسقط نغمات الباص والتغييرات السريعة.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">الأداة: مرجع البيانو →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">النظرية: الغناء والعزف معًا →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">مقال: ظاهرة التآلفات الأربعة →</button>
        </div>
      </div>
    `,
    sv: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Praktik</span>
        <h2>Från ackordblad till låt</h2>
        <p class="article-lead">Du kan ackorden. Du spelar basen med vänster hand och treklangen med höger, och ändå låter det inte som låten. Det beror inte på dina grepp. På ackordbladet saknas det mesta av det du hör på inspelningen.</p>
        <p>Det som saknas är basens väg, tonernas läge, rytmen, inpassen (fills) och uppbyggnaden. Här läggs de till en efter en, lager för lager, alltid över samma fyra ackord.</p>
        <div class="article-highlight-box comping-example">
          <h4>Båda gångerna står det C, G, Am, F på bladet</h4>
          <p>Lyssna först på båda versionerna. I bilden är varje rad en tangent, från hög till låg, och rutorna visar när den klingar. Tryck på ett ackord för att höra bara den takten.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Som på bladet</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Som i låten</span></button>
          </div>
        </div>
        <h3>1. Lyssna först: vem spelar vad?</h3>
        <p>På inspelningen spelar oftast ett helt band, och du har två händer. Härma därför inte allt, utan översätt det viktigaste.</p>
        <ul class="article-steps-list">
          <li><strong>Bas och bastrumma</strong> blir din vänsterhand.</li>
          <li><strong>Virveltrumma eller handklapp</strong> blir accenter i höger hand, oftast på 2 och 4.</li>
          <li><strong>Hi-hat eller gitarr</strong> blir svaga toner däremellan, ofta med tummen.</li>
          <li><strong>Stråkar och ljudmattor</strong> blir liggande toner och pedal.</li>
          <li><strong>Riffet som alla känner igen</strong> hamnar överst i höger hand.</li>
          <li><strong>Sången</strong> spelar du inte med i. Du lämnar plats åt den.</li>
        </ul>
        <p>Lyssna på refrängen tre gånger: en gång bara på basen, en gång bara på trummorna och en gång på det du själv skulle nynna med i. Välj ur det <strong>en basgång, en rytm och ett kännetecken</strong>. Mer behövs sällan.</p>
        <h3>2. Vänster hand: basen är på väg någonstans</h3>
        <p>Om du bara lägger grundtonen på 1 får du fyra ackord som står för sig själva. I en låt spelar basen en linje som binder ihop dem. Det finns tre sätt att göra det:</p>
        <ul class="article-steps-list">
          <li><strong>Ta över bastrummans rytm.</strong> Mycket vanligt är 1, ”2 och”, 3.</li>
          <li><strong>Gå stegvis i stället för att hoppa.</strong> Lägg tonen B (i äldre svensk notskrift H) i basen till G-ackordet, så går linjen C, B, A. På bladet skrivs det G/B.</li>
          <li><strong>Spela en förbindande ton strax före bytet.</strong> Här leder ett G från A till F och senare från F tillbaka till C.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Från grundton till linje</h4>
          <p>Höger hand är oförändrad. Bara vänster hand ändras.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Bara grundtoner</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Basgång</span></button>
          </div>
        </div>
        <h3>3. Höger hand: klang i stället för treklang</h3>
        <p>I poplåtar hör du den rena treklangen mer sällan än bladet antyder. Tre saker gör skillnaden:</p>
        <ul class="article-steps-list">
          <li><strong>En ton ligger kvar.</strong> Här passar G till alla fyra ackorden. Am blir då Am7, och utan sin ters A låter F öppet och brett (Fsus2).</li>
          <li><strong>Dubblerade toner tas bort.</strong> Ligger B redan i basen behöver du inte spela det igen i höger hand.</li>
          <li><strong>Den översta tonen betyder mest.</strong> Den hörs som en liten melodi, här C, D, C, C. Skaver den mot sången, leta upp ett annat läge.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Treklang eller öppen klang?</h4>
          <p>Basgången är densamma. I höger hand rör sig bara det som måste röra sig.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Treklanger</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Öppen klang</span></button>
          </div>
        </div>
        <h3>4. Båda händerna spelar ett och samma groove</h3>
        <p>Det är ofta här det tar emot mest. Många övar höger och vänster hand var för sig och sätter sedan ihop dem. Men groovet uppstår först <strong>mellan</strong> händerna. Dela därför upp höger hand: de övre tonerna kommer på slagen, och tummen spelar svagt däremellan. Tillsammans med basen ger det jämna åttondelar, som på en hi-hat.</p>
        <p>Knacka det först på bordet och säg: ”båda, tumme, topp, båda, båda, tumme, topp, tumme”. Lägg till tangenterna först när det flyter.</p>
        <div class="article-highlight-box comping-example">
          <h4>Uthållet eller med groove?</h4>
          <p>Samma toner, bara annorlunda fördelade över takten.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Uthållna ackord</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Med groove</span></button>
          </div>
        </div>
        <h3>5. Ackordet kommer tidigare än du tror</h3>
        <p>I många poplåtar byts ackordet inte på 1, utan redan på ”4 och”. Basen kommer ändå på 1. Den lilla förskjutningen driver musiken framåt, och utan den kan en låt lätt låta stel. I bilden visar den streckade ramen en ton som fortfarande ligger kvar från takten före.</p>
        <div class="article-highlight-box comping-example">
          <h4>På 1 eller tidigare?</h4>
          <p>Lyssna på övergången mellan takterna. Öva det tidiga bytet på ett enda ställe först, till exempel före F.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Byte på 1</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Tidigt byte</span></button>
          </div>
        </div>
        <h3>6. Spela i luckorna</h3>
        <p>När ingen sjunger får pianot svara. Tre till fem toner räcker, och den sista leder till nästa ackord. I C-dur passar <strong>C, D, E, G och A</strong> över alla fyra ackorden. Har låten ett känt riff, använd det i stället för ett eget inpass. Det avslöjar vilken låt det är snabbare än något vackert ackord.</p>
        <div class="article-highlight-box comping-example">
          <h4>Den fjärde takten svarar</h4>
          <p>Bilden visar takten med inpasset.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Utan inpass</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Med inpass</span></button>
          </div>
        </div>
        <h3>7. Vers och refräng är inte likadana</h3>
        <p>Ofta återkommer samma få ackord genom hela låten. Att det ändå händer något beror på fyra reglage: hur många toner, hur högt upp de ligger, hur starkt du spelar och hur rörlig basen är.</p>
        <ul class="article-steps-list">
          <li><strong>Intro:</strong> riffet eller bara de övre tonerna.</li>
          <li><strong>Vers:</strong> långa bastoner, få toner, gott om plats för texten.</li>
          <li><strong>Före refrängen:</strong> groovet sätter i gång och blir starkare. Eller så lämnar du ett slag tyst.</li>
          <li><strong>Refräng:</strong> oktaver i vänster hand (enstaka bastoner om handen är liten), fulla ackord i höger, accenter på 2 och 4.</li>
          <li><strong>Sista versen eller sticket:</strong> nästan ingenting en gång till. Då får den sista refrängen effekt.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Fyra takter vers, fyra takter refräng</h4>
          <p>Båda delarna har samma ackord och samma tempo.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Vers, sedan refräng</span></button>
          </div>
        </div>
        <h3>8. Vilken typ är din låt?</h3>
        <p>Alla låtar gungar inte i åttondelar. Behåll basgången och läget och byt bara rytm. Låtarna som nämns står för ett sätt att spela. Exemplen är egna små mönster.</p>
        <div class="article-highlight-box comping-example">
          <h4>Brutna sextondelar</h4>
          <p>Du hör ett jämnt porlande, som i ”Someone Like You” med Adele. Höger hand växlar mellan nederst, överst, mitten, överst över en lång baston. Bara den första tonen i varje fyrgrupp betonas.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Brutna sextondelar</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Tre, tre, två</h4>
          <p>Du hör ett kretsande mönster som drar mot pulsen, som i ”Clocks” med Coldplay. Dela upp åtta åttondelar i 3 + 3 + 2 och betona den översta tonen varje gång. Foten fortsätter att stampa jämna fjärdedelar.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Tre, tre, två</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Ballad i sex åttondelar</h4>
          <p>Du kan räkna ”1 2 3 4 5 6” och gungar på 1 och 4, som i ”Hallelujah” av Leonard Cohen. Basen kommer på 1 och 4, och höger hand går uppåt genom ackordet och ner igen.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Ballad i sex åttondelar</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Gitarrlåt</h4>
          <p>I originalet är det mest en gitarr som spelar. Överför gitarrens kompmönster i stället för att hålla ut treklanger. Mycket vanligt är ”ner, ner upp, upp ner upp”: höger hand på 1, 2, ”2 och”, ”3 och”, 4, ”4 och”. På 3 saknas slaget, så där rycker vänster hand in.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Gitarrlåt</span></button>
          </div>
        </div>
        <h3>Så tar du dig an en ny låt</h3>
        <ol class="article-steps-list">
          <li><strong>Lyssna:</strong> på refrängen tre gånger, som ovan. Anteckna på bladet var basen spelar och om ackordet byts på 1 eller tidigare.</li>
          <li><strong>Bas:</strong> spela bara basgången och nynna melodin till.</li>
          <li><strong>Läge:</strong> leta upp tonen som kan ligga kvar och skriv upp de översta tonerna.</li>
          <li><strong>Groove:</strong> öva det runt, runt med bara två ackord, långsamt, tills du kan prata samtidigt.</li>
          <li><strong>Låt:</strong> spela igenom allt i ett svep. Tunna sedan ut versen och lägg till riff och inpass sist.</li>
        </ol>
        <h3>När det kör ihop sig</h3>
        <ul class="article-steps-list">
          <li><strong>Det är för mycket på en gång:</strong> ta bort lager i den här ordningen: inpass, tidiga byten, tumme. Basen är kvar.</li>
          <li><strong>Groovet hakar upp sig vid bytet:</strong> öva bara skarven, alltså sista slaget i en takt och första slaget i nästa.</li>
          <li><strong>Det låter stelt:</strong> kontrollera styrkan. Basen och de övre tonerna bär klangen, och tummen hörs knappt.</li>
          <li><strong>Det låter grötigt:</strong> lyft pedalen vid varje ny baston och tryck ner den igen direkt efteråt. Och spela enstaka toner, kvinter eller oktaver i vänster hands låga läge i stället för täta treklanger.</li>
          <li><strong>Allt rasar när du sjunger:</strong> gå tillbaka ett lager tills båda fungerar tillsammans.</li>
          <li><strong>Ingen sjunger:</strong> spela melodin överst i höger hand, med en eller två ackordtoner under på slagen. Tonerna däremellan tar vänster hand över.</li>
          <li><strong>Det låter ändå fel:</strong> lita mer på ditt öra än på bladet. Ackordblad från internet utelämnar ofta bastoner och snabba byten.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Verktyg: Klaviatur →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Kunskap: Sjunga och spela →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Artikel: Fenomenet med de fyra ackorden →</button>
        </div>
      </div>
    `,
    el: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Πράξη</span>
        <h2>Από το φύλλο συγχορδιών στο τραγούδι</h2>
        <p class="article-lead">Ξέρεις τις συγχορδίες. Παίζεις αριστερά το μπάσο και δεξιά την τρίφωνη, κι όμως δεν ακούγεται σαν το τραγούδι. Δεν φταίνε τα χέρια σου. Το φύλλο συγχορδιών αφήνει έξω τα περισσότερα από όσα ακούς στην ηχογράφηση.</p>
        <p>Λείπουν το πού πηγαίνει το μπάσο, πώς απλώνονται οι νότες, ο ρυθμός, τα γεμίσματα και η κλιμάκωση. Εδώ τα προσθέτεις ένα ένα, στρώμα στρώμα, πάντα πάνω στις ίδιες τέσσερις συγχορδίες.</p>
        <div class="article-highlight-box comping-example">
          <h4>Και τις δύο φορές το φύλλο γράφει C, G, Am, F</h4>
          <p>Άκου πρώτα και τις δύο εκδοχές. Στην εικόνα κάθε σειρά είναι ένα πλήκτρο, από το ψηλό στο χαμηλό, και τα κουτάκια δείχνουν πότε ηχεί. Πάτησε μια συγχορδία για να ακούσεις μόνο αυτό το μέτρο.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Όπως στο φύλλο</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Όπως στο τραγούδι</span></button>
          </div>
        </div>
        <h3>1. Πρώτα άκου: τι παίζει ποιος;</h3>
        <p>Στην ηχογράφηση παίζει συνήθως ολόκληρη μπάντα. Εσύ έχεις δύο χέρια. Μην προσπαθήσεις λοιπόν να τα αντιγράψεις όλα. Μετάφρασε τα πιο σημαντικά.</p>
        <ul class="article-steps-list">
          <li><strong>Μπάσο και kick</strong> γίνονται το αριστερό σου χέρι.</li>
          <li><strong>Snare ή παλαμάκια</strong> γίνονται τονισμοί στο δεξί, συνήθως στο 2 και στο 4.</li>
          <li><strong>Hi-hat ή κιθάρα</strong> γίνονται σιγανές ενδιάμεσες νότες, συχνά με τον αντίχειρα.</li>
          <li><strong>Έγχορδα και pads</strong> γίνονται κρατημένες νότες και πεντάλ.</li>
          <li><strong>Το ριφ που αναγνωρίζουν όλοι</strong> μπαίνει επάνω, στο δεξί.</li>
          <li><strong>Τη φωνή</strong> δεν την παίζεις. Της αφήνεις χώρο.</li>
        </ul>
        <p>Άκου το ρεφρέν τρεις φορές: μία μόνο το μπάσο, μία μόνο τα ντραμς και μία αυτό που θα μουρμούριζες. Από αυτά διάλεξε <strong>μία γραμμή μπάσου, έναν ρυθμό και ένα στοιχείο που ξεχωρίζει</strong>. Περισσότερα χρειάζεσαι σπάνια.</p>
        <h3>2. Αριστερό χέρι: το μπάσο πηγαίνει κάπου</h3>
        <p>Αν βάζεις μόνο τη θεμέλιο στο 1, ακούς τέσσερις ξεχωριστές συγχορδίες. Στο τραγούδι το μπάσο παίζει μια γραμμή που τις ενώνει. Υπάρχουν τρεις τρόποι:</p>
        <ul class="article-steps-list">
          <li><strong>Δανείσου τον ρυθμό του kick.</strong> Πολύ συνηθισμένο είναι: 1, το «και» του 2 και 3.</li>
          <li><strong>Περπάτα αντί να πηδάς.</strong> Βάλε τη νότα σι στο μπάσο κάτω από τη συγχορδία G και η γραμμή γίνεται ντο, σι, λα. Στο φύλλο συγχορδιών γράφεται G/B.</li>
          <li><strong>Παίξε μια νότα σύνδεσης λίγο πριν από την αλλαγή.</strong> Εδώ η σολ οδηγεί από τη λα στη φα και αργότερα από τη φα πίσω στη ντο.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Από τις θεμελίους σε μια γραμμή</h4>
          <p>Το δεξί χέρι μένει ίδιο. Αλλάζει μόνο το αριστερό.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Μόνο θεμέλιοι</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Γραμμή μπάσου</span></button>
          </div>
        </div>
        <h3>3. Δεξί χέρι: ήχος, όχι σκέτες τρίφωνες</h3>
        <p>Στα ποπ τραγούδια οι σκέτες τρίφωνες ακούγονται πιο σπάνια από όσο δείχνει το φύλλο. Τρία πράγματα κάνουν τη διαφορά:</p>
        <ul class="article-steps-list">
          <li><strong>Μία νότα μένει στη θέση της.</strong> Εδώ η σολ ταιριάζει και στις τέσσερις συγχορδίες. Η Am γίνεται Am7 και η F, χωρίς την τρίτη της, τη λα, ακούγεται ανοιχτή και πλατιά (Fsus2).</li>
          <li><strong>Οι διπλές νότες φεύγουν.</strong> Αν η σι υπάρχει ήδη στο μπάσο, δεν τη χρειάζεσαι ξανά δεξιά.</li>
          <li><strong>Η πάνω νότα μετρά περισσότερο.</strong> Ακούγεται σαν μικρή μελωδία, εδώ ντο, ρε, ντο, ντο. Αν τρίβεται με τη φωνή, βρες άλλη θέση.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Τρίφωνες ή ανοιχτός ήχος;</h4>
          <p>Η γραμμή του μπάσου είναι ίδια. Δεξιά κινούνται μόνο οι νότες που πρέπει.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Τρίφωνες</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Ανοιχτός ήχος</span></button>
          </div>
        </div>
        <h3>4. Και τα δύο χέρια παίζουν ένα γκρουβ</h3>
        <p>Αυτό είναι συχνά το πιο δύσκολο. Πολλοί εξασκούν χωριστά δεξί και αριστερό και μετά τα ενώνουν. Το γκρουβ όμως γεννιέται <strong>ανάμεσα</strong> στα χέρια. Μοίρασε λοιπόν το δεξί: οι πάνω νότες στους χτύπους και ο αντίχειρας σιγά ανάμεσα. Μαζί με το μπάσο βγαίνουν συνεχή όγδοα, σαν hi-hat.</p>
        <p>Χτύπα το πρώτα στο τραπέζι και πες: «μαζί, αντίχειρας, πάνω, μαζί, μαζί, αντίχειρας, πάνω, αντίχειρας». Μόνο όταν κυλά, πήγαινε στα πλήκτρα.</p>
        <div class="article-highlight-box comping-example">
          <h4>Κρατημένα ή με γκρουβ;</h4>
          <p>Οι ίδιες νότες, απλώς μοιρασμένες αλλιώς μέσα στο μέτρο.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Κρατημένες συγχορδίες</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Με γκρουβ</span></button>
          </div>
        </div>
        <h3>5. Η συγχορδία έρχεται νωρίτερα από όσο νομίζεις</h3>
        <p>Σε πολλά ποπ τραγούδια η συγχορδία δεν αλλάζει στο 1, αλλά ήδη στο «και» του 4. Το μπάσο έρχεται κανονικά στο 1. Αυτή η μικρή μετατόπιση σπρώχνει τη μουσική μπροστά. Χωρίς αυτήν ένα τραγούδι ακούγεται εύκολα άκαμπτο. Στην εικόνα ένα διακεκομμένο περίγραμμα δείχνει μια νότα που κρατά ακόμη από το προηγούμενο μέτρο.</p>
        <div class="article-highlight-box comping-example">
          <h4>Στο 1 ή νωρίτερα;</h4>
          <p>Πρόσεξε τη στιγμή ανάμεσα σε δύο μέτρα. Εξάσκησε την πρόωρη αλλαγή στην αρχή σε ένα μόνο σημείο, για παράδειγμα πριν από τη συγχορδία F.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Αλλαγή στο 1</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Πρόωρη αλλαγή</span></button>
          </div>
        </div>
        <h3>6. Παίξε στα κενά</h3>
        <p>Όταν δεν τραγουδά κανείς, μπορεί να απαντήσει το πιάνο. Φτάνουν τρεις ως πέντε νότες και η τελευταία οδηγεί στην επόμενη συγχορδία. Στη Ντο μείζονα οι <strong>ντο, ρε, μι, σολ και λα</strong> ταιριάζουν πάνω και στις τέσσερις συγχορδίες. Αν το τραγούδι έχει γνωστό ριφ, παίξε αυτό και όχι δικό σου γέμισμα. Δείχνει πιο γρήγορα από κάθε όμορφη συγχορδία ποιο τραγούδι είναι.</p>
        <div class="article-highlight-box comping-example">
          <h4>Το τέταρτο μέτρο απαντά</h4>
          <p>Η εικόνα δείχνει το μέτρο με το γέμισμα.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Χωρίς γέμισμα</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Με γέμισμα</span></button>
          </div>
        </div>
        <h3>7. Το κουπλέ και το ρεφρέν δεν είναι ίδια</h3>
        <p>Συχνά γυρίζουν σε όλο το τραγούδι οι ίδιες λίγες συγχορδίες. Κι όμως κάτι εξελίσσεται, χάρη σε τέσσερα ρυθμιστικά: πόσες νότες, πόσο ψηλά, πόσο δυνατά και πόση κίνηση έχει το μπάσο.</p>
        <ul class="article-steps-list">
          <li><strong>Εισαγωγή:</strong> το ριφ ή μόνο οι πάνω νότες.</li>
          <li><strong>Κουπλέ:</strong> μακριές νότες στο μπάσο, λίγες νότες επάνω, πολύς χώρος για τα λόγια.</li>
          <li><strong>Πριν από το ρεφρέν:</strong> μπαίνει το γκρουβ και δυναμώνει. Ή αφήνεις έναν χτύπο σιωπή.</li>
          <li><strong>Ρεφρέν:</strong> οκτάβες αριστερά (με μικρό χέρι σκέτες νότες μπάσου), γεμάτες συγχορδίες δεξιά, τονισμοί στο 2 και στο 4.</li>
          <li><strong>Τελευταίο κουπλέ ή γέφυρα:</strong> άλλη μία φορά σχεδόν τίποτα. Έτσι μετρά το τελευταίο ρεφρέν.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Τέσσερα μέτρα κουπλέ, τέσσερα μέτρα ρεφρέν</h4>
          <p>Και τα δύο μέρη έχουν τις ίδιες συγχορδίες και το ίδιο τέμπο.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Κουπλέ και μετά ρεφρέν</span></button>
          </div>
        </div>
        <h3>8. Τι τύπος είναι το τραγούδι σου;</h3>
        <p>Δεν λικνίζονται όλα τα τραγούδια σε όγδοα. Κράτα τη γραμμή του μπάσου και τη θέση της συγχορδίας και άλλαξε μόνο τον ρυθμό. Τα τραγούδια που αναφέρονται δείχνουν έναν τρόπο παιξίματος. Τα παραδείγματα είναι δικά μας μικρά μοτίβα.</p>
        <div class="article-highlight-box comping-example">
          <h4>Σπασμένα δέκατα έκτα</h4>
          <p>Ακούς ένα ομοιόμορφο κελάρυσμα, όπως στο «Someone Like You» της Adele. Το δεξί εναλλάσσει κάτω, πάνω, μέση, πάνω, ενώ στο μπάσο κρατά μια μακριά νότα. Τονίζεις μόνο την πρώτη νότα κάθε τετράδας.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Σπασμένα δέκατα έκτα</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Τρία, τρία, δύο</h4>
          <p>Ακούς ένα μοτίβο που κάνει κύκλους και κοντράρει τον χτύπο, όπως στο «Clocks» των Coldplay. Χώρισε οκτώ όγδοα σε 3 + 3 + 2 και τόνισε κάθε φορά την πάνω νότα. Το πόδι σου συνεχίζει να χτυπά ήρεμα τέταρτα.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Τρία, τρία, δύο</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Μπαλάντα σε έξι όγδοα</h4>
          <p>Μπορείς να μετράς «1 2 3 4 5 6» και να λικνίζεσαι στο 1 και στο 4, όπως στο «Hallelujah» του Leonard Cohen. Το μπάσο έρχεται στο 1 και στο 4 και το δεξί ανεβαίνει και κατεβαίνει τη συγχορδία.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Μπαλάντα σε έξι όγδοα</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Τραγούδι κιθάρας</h4>
          <p>Στην ηχογράφηση ακούγεται κυρίως μια κιθάρα. Μετέφερε το μοτίβο της αντί να κρατάς τρίφωνες. Πολύ συνηθισμένο είναι το «κάτω, κάτω πάνω, πάνω κάτω πάνω»: δεξί στο 1, στο 2, στο «και» του 2, στο «και» του 3, στο 4 και στο «και» του 4. Στο 3 δεν υπάρχει πενιά, γι’ αυτό γεμίζει το αριστερό.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Τραγούδι κιθάρας</span></button>
          </div>
        </div>
        <h3>Πώς πιάνεις ένα καινούριο τραγούδι</h3>
        <ol class="article-steps-list">
          <li><strong>Άκου:</strong> τρεις φορές το ρεφρέν, όπως παραπάνω. Σημείωσε στο φύλλο πού παίζει το μπάσο και αν η συγχορδία αλλάζει στο 1 ή νωρίτερα.</li>
          <li><strong>Μπάσο:</strong> παίξε μόνο τη γραμμή του μπάσου και μουρμούρισε τη μελωδία.</li>
          <li><strong>Θέση:</strong> βρες τη νότα που μπορεί να μείνει ακίνητη και γράψε τις πάνω νότες.</li>
          <li><strong>Γκρουβ:</strong> παίξε το σε λούπα πάνω σε δύο μόνο συγχορδίες, αργά, μέχρι να μπορείς να μιλάς ταυτόχρονα.</li>
          <li><strong>Τραγούδι:</strong> παίξε το ολόκληρο. Μετά αραίωσε το κουπλέ και πρόσθεσε στο τέλος το ριφ και τα γεμίσματα.</li>
        </ol>
        <h3>Όταν κολλάς</h3>
        <ul class="article-steps-list">
          <li><strong>Είναι πάρα πολλά μαζί:</strong> βγάλε στρώματα με αυτή τη σειρά: γεμίσματα, πρόωρες αλλαγές, αντίχειρας. Το μπάσο μένει.</li>
          <li><strong>Το γκρουβ σκοντάφτει στην αλλαγή:</strong> εξάσκησε μόνο την ένωση, τον τελευταίο χτύπο του ενός μέτρου και τον πρώτο του επόμενου.</li>
          <li><strong>Ακούγεται άκαμπτο:</strong> έλεγξε τις εντάσεις. Το μπάσο και οι πάνω νότες κρατούν τον ήχο, ο αντίχειρας μόλις που ακούγεται.</li>
          <li><strong>Ακούγεται θολό:</strong> σήκωσε το πεντάλ σε κάθε νέα νότα του μπάσου και πάτησέ το αμέσως ξανά. Και χαμηλά στο αριστερό παίξε σκέτες νότες, πέμπτες ή οκτάβες αντί για κλειστές τρίφωνες.</li>
          <li><strong>Όταν τραγουδάς διαλύονται όλα:</strong> γύρνα ένα στρώμα πίσω, μέχρι να πηγαίνουν μαζί.</li>
          <li><strong>Δεν τραγουδά κανείς:</strong> παίξε τη μελωδία επάνω στο δεξί, με μία ή δύο νότες της συγχορδίας από κάτω, στους χτύπους. Τις ενδιάμεσες νότες τις αναλαμβάνει το αριστερό.</li>
          <li><strong>Ακόμη δεν ακούγεται σωστά:</strong> εμπιστέψου το αυτί σου περισσότερο από το φύλλο. Στα φύλλα συγχορδιών του διαδικτύου λείπουν συχνά οι νότες του μπάσου και οι γρήγορες αλλαγές.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Εργαλείο: Πλήκτρα πιάνου →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Γνώσεις: Τραγούδι και παίξιμο →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Άρθρο: Το φαινόμενο των 4 συγχορδιών →</button>
        </div>
      </div>
    `,
    fi: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Käytäntö</span>
        <h2>Sointulapusta kappaleeksi</h2>
        <p class="article-lead">Osaat soinnut. Soitat vasemmalla kädellä basson ja oikealla kolmisoinnun, eikä se silti kuulosta kappaleelta. Vika ei ole otteissasi. Sointulapusta puuttuu suurin osa siitä, mitä kuulet äänitteellä.</p>
        <p>Puuttuu se, mihin basso on menossa, miten sävelet jakautuvat, rytmi, fillit ja kasvu. Tässä ne lisätään yksi kerrallaan, kerros kerrokselta, aina samojen neljän soinnun päälle.</p>
        <div class="article-highlight-box comping-example">
          <h4>Molemmilla kerroilla lapussa lukee C, G, Am, F</h4>
          <p>Kuuntele ensin molemmat versiot. Kuvassa jokainen rivi on yksi kosketin, korkeimmasta matalimpaan, ja laatikot näyttävät, milloin se soi. Napauta sointua, niin kuulet vain sen tahdin.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Kuten lapussa</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Kuten kappaleessa</span></button>
          </div>
        </div>
        <h3>1. Kuuntele ensin: kuka soittaa mitä?</h3>
        <p>Äänitteellä soittaa yleensä koko bändi. Sinulla on kaksi kättä. Älä siis yritä jäljitellä kaikkea. Sovita käsillesi se, mikä on tärkeintä.</p>
        <ul class="article-steps-list">
          <li><strong>Basso ja basari</strong> siirtyvät vasempaan käteesi.</li>
          <li><strong>Virveli tai taputukset</strong> muuttuvat oikean käden painotuksiksi, yleensä iskuille 2 ja 4.</li>
          <li><strong>Hi-hat tai kitara</strong> muuttuvat hiljaisiksi välisäveliksi, joita soittaa usein peukalo.</li>
          <li><strong>Jouset ja syntikkamatot</strong> muuttuvat pitkiksi säveliksi ja pedaaliksi.</li>
          <li><strong>Riffi, jonka kaikki tunnistavat</strong> menee oikean käden ylimmäksi ääneksi.</li>
          <li><strong>Laulu</strong> ei ole sinun soitettavanasi. Sille jätät tilaa.</li>
        </ul>
        <p>Kuuntele kertosäe kolmesti: kerran vain bassoa, kerran vain rumpuja ja kerran sitä, mitä itse hyräilisit mukana. Valitse siitä <strong>yksi bassolinja, yksi rytmi ja yksi tunnistettava aihe</strong>. Enempää tarvitset harvoin.</p>
        <h3>2. Vasen käsi: basso on matkalla johonkin</h3>
        <p>Jos soitat pelkän pohjasävelen iskulla 1, syntyy neljä erillistä sointua. Kappaleessa basso soittaa linjaa, joka yhdistää ne. Siihen on kolme keinoa:</p>
        <ul class="article-steps-list">
          <li><strong>Lainaa basarin rytmi.</strong> Hyvin yleinen on 1, kakkosen ”ja” ja 3.</li>
          <li><strong>Kävele äläkä hypi.</strong> Kun laitat G-soinnun alle bassoon H:n, linja kulkee C, H, A. Sointulapussa se kirjoitetaan G/H.</li>
          <li><strong>Soita yhdistävä sävel juuri ennen vaihtoa.</strong> Tässä G johtaa A:sta F:ään ja myöhemmin F:stä takaisin C:hen.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Pohjasävelistä linjaksi</h4>
          <p>Oikea käsi pysyy samana. Vain vasen käsi muuttuu.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Vain pohjasävelet</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Bassolinja</span></button>
          </div>
        </div>
        <h3>3. Oikea käsi: sointia, ei kolmisointuja</h3>
        <p>Popkappaleissa kuulet pelkkiä kolmisointuja harvemmin kuin lapusta voisi päätellä. Kolme asiaa ratkaisee:</p>
        <ul class="article-steps-list">
          <li><strong>Yksi sävel pysyy paikallaan.</strong> Tässä G sopii kaikkiin neljään sointuun. Am:stä tulee sen kanssa Am7, ja ilman terssiään A F kuulostaa avoimelta ja laajalta (Fsus2).</li>
          <li><strong>Kahdennetut sävelet jäävät pois.</strong> Jos H on jo bassossa, et tarvitse sitä enää oikealla.</li>
          <li><strong>Ylin sävel on tärkein.</strong> Se kuullaan pienenä melodiana, tässä C, D, C, C. Jos se hankaa laulua vastaan, etsi toinen asema.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Kolmisoinnut vai avoin sointi?</h4>
          <p>Bassolinja on sama. Oikealla liikkuvat enää vain ne sävelet, joiden on pakko.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Kolmisoinnut</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Avoin sointi</span></button>
          </div>
        </div>
        <h3>4. Molemmat kädet soittavat yhtä groovea</h3>
        <p>Tämä on usein vaikein osa. Moni harjoittelee oikean ja vasemman erikseen ja yhdistää ne sitten. Groove syntyy kuitenkin vasta käsien <strong>välissä</strong>. Jaa siis oikea kätesi: ylemmät sävelet tulevat iskuille, ja peukalo soittaa hiljaa niiden välissä. Yhdessä basson kanssa syntyy tasaisia kahdeksasosia kuin hi-hatissa.</p>
        <p>Taputa se ensin pöytään ja sano samalla: ”molemmat, peukalo, ylä, molemmat, molemmat, peukalo, ylä, peukalo.” Siirry koskettimille vasta, kun se sujuu.</p>
        <div class="article-highlight-box comping-example">
          <h4>Pitkinä vai groovessa?</h4>
          <p>Samat sävelet, vain eri tavalla tahtiin jaettuina.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Soinnut pitkinä</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Groovella</span></button>
          </div>
        </div>
        <h3>5. Sointu tulee aikaisemmin kuin luulet</h3>
        <p>Monissa popkappaleissa sointu ei vaihdu iskulla 1 vaan jo nelosen ”ja”-kohdalla. Basso tulee silti vasta ykköselle. Tämä pieni siirto vie musiikkia eteenpäin, ja ilman sitä kappale voi kuulostaa jäykältä. Kuvassa katkoviivareunus merkitsee säveltä, joka soi vielä edellisestä tahdista.</p>
        <div class="article-highlight-box comping-example">
          <h4>Ykkösellä vai etuajassa?</h4>
          <p>Kuuntele kahden tahdin välistä hetkeä. Harjoittele etuajassa tulevaa vaihtoa aluksi vain yhdessä paikassa, esimerkiksi ennen F:ää.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Vaihto ykkösellä</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Vaihto etuajassa</span></button>
          </div>
        </div>
        <h3>6. Soita aukkoihin</h3>
        <p>Kun kukaan ei laula, piano voi vastata. Kolmesta viiteen säveltä riittää, ja viimeinen johtaa seuraavaan sointuun. C-duurissa <strong>C, D, E, G ja A</strong> sopivat kaikkien neljän soinnun päälle. Jos kappaleessa on tunnettu riffi, käytä sitä oman fillin sijaan. Siitä kuulijat tunnistavat kappaleen nopeammin kuin mistään kauniista soinnusta.</p>
        <div class="article-highlight-box comping-example">
          <h4>Neljäs tahti vastaa</h4>
          <p>Kuvassa näkyy tahti, jossa on filli.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Ilman filliä</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Fillin kanssa</span></button>
          </div>
        </div>
        <h3>7. Säkeistö ja kertosäe eivät ole sama asia</h3>
        <p>Usein samat muutamat soinnut kiertävät koko kappaleen ajan. Silti se etenee, koska säätimiä on neljä: kuinka monta säveltä, kuinka korkealla, kuinka kovaa ja kuinka vilkas basso on.</p>
        <ul class="article-steps-list">
          <li><strong>Intro:</strong> riffi tai vain ylemmät sävelet.</li>
          <li><strong>Säkeistö:</strong> pitkiä bassosäveliä, ylhäällä vähän säveliä, paljon tilaa sanoille.</li>
          <li><strong>Ennen kertosäettä:</strong> groove tulee mukaan ja voimistuu. Tai jätät yhden iskun hiljaisuuden.</li>
          <li><strong>Kertosäe:</strong> vasemmalla oktaaveja (pienellä kädellä yksittäisiä bassosäveliä), oikealla täysiä sointuja, painotukset iskuilla 2 ja 4.</li>
          <li><strong>Viimeinen säkeistö tai väliosa:</strong> vielä kerran melkein ei mitään. Sen jälkeen viimeinen kertosäe tuntuu.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Neljä tahtia säkeistöä, neljä tahtia kertosäettä</h4>
          <p>Kummassakin osassa on samat soinnut ja sama tempo.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Säkeistö, sitten kertosäe</span></button>
          </div>
        </div>
        <h3>8. Mitä tyyppiä kappaleesi on?</h3>
        <p>Kaikki kappaleet eivät kulje kahdeksasosissa. Pidä bassolinja ja hajotus, vaihda vain rytmi. Tässä mainitut kappaleet edustavat soittotapaa. Esimerkit ovat omia pieniä kuvioitamme.</p>
        <div class="article-highlight-box comping-example">
          <h4>Murretut kuudestoistaosat</h4>
          <p>Kuulet tasaista solinaa kuten Adelen kappaleessa ”Someone Like You”. Oikea käsi vuorottelee alin, ylin, keskimmäinen, ylin pitkän bassosävelen päällä. Jokaisesta neljän ryhmästä vain ensimmäinen sävel on painokas.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Murretut kuudestoistaosat</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Kolme, kolme, kaksi</h4>
          <p>Kuulet kiertävän kuvion, joka vetää iskuja vastaan, kuten Coldplayn kappaleessa ”Clocks”. Jaa kahdeksan kahdeksasosaa ryhmiin 3 + 3 + 2 ja painota joka kerta ylintä säveltä. Jalkasi jatkaa tasaisia neljäsosia.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Kolme, kolme, kaksi</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Balladi kuudessa kahdeksasosassa</h4>
          <p>Voit laskea ”1 2 3 4 5 6” ja keinua ykkösellä ja nelosella, kuten Leonard Cohenin kappaleessa ”Hallelujah”. Basso tulee iskuille 1 ja 4, ja oikea käsi kulkee sointua ylös ja takaisin alas.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Balladi kuudessa kahdeksasosassa</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Kitarakappale</h4>
          <p>Alkuperäisessä soi lähinnä kitara. Siirrä sen komppikuvio pianolle sen sijaan, että pitäisit kolmisointuja pitkinä. Hyvin yleinen on ”alas, alas ylös, ylös alas ylös”: oikea käsi iskuilla 1 ja 2, kakkosen ”ja”-kohdalla, kolmosen ”ja”-kohdalla, iskulla 4 ja nelosen ”ja”-kohdalla. Kolmosella ei ole lyöntiä, joten vasen käsi täyttää sen.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Kitarakappale</span></button>
          </div>
        </div>
        <h3>Näin lähestyt uutta kappaletta</h3>
        <ol class="article-steps-list">
          <li><strong>Kuuntele:</strong> kertosäe kolmesti kuten edellä. Merkitse lappuun, missä basso soittaa ja vaihtuuko sointu ykkösellä vai aikaisemmin.</li>
          <li><strong>Basso:</strong> soita vain bassolinja ja hyräile melodiaa.</li>
          <li><strong>Hajotus:</strong> etsi sävel, joka voi pysyä paikallaan, ja kirjoita ylimmät sävelet muistiin.</li>
          <li><strong>Groove:</strong> kierrätä vain kahta sointua, hitaasti, kunnes pystyt puhumaan soittaessasi.</li>
          <li><strong>Kappale:</strong> soita se kerran kokonaan läpi. Ohenna sitten säkeistöä ja lisää riffi ja fillit viimeisenä.</li>
        </ol>
        <h3>Kun jokin takkuaa</h3>
        <ul class="article-steps-list">
          <li><strong>Liikaa kerralla:</strong> ota kerroksia pois tässä järjestyksessä: fillit, etuajassa tulevat vaihdot, peukalo. Basso jää.</li>
          <li><strong>Groove kompastuu vaihtoon:</strong> harjoittele vain sauma eli tahdin viimeinen isku ja seuraavan tahdin ensimmäinen isku.</li>
          <li><strong>Kuulostaa jäykältä:</strong> tarkista voimakkuudet. Basso ja ylemmät sävelet kantavat, peukalo on tuskin läsnä.</li>
          <li><strong>Kuulostaa puuroiselta:</strong> nosta pedaali jokaisella uudella bassosävelellä ja paina se heti perään uudelleen. Soita matalalla vasemmalla kädellä yksittäisiä säveliä, kvinttejä tai oktaaveja, ei ahtaita kolmisointuja.</li>
          <li><strong>Kaikki hajoaa, kun laulat:</strong> palaa yksi kerros taaksepäin, kunnes molemmat onnistuvat yhdessä.</li>
          <li><strong>Kukaan ei laula:</strong> soita melodia oikean käden ylimpänä äänenä ja iskuilla sen alla yksi tai kaksi sointusäveltä. Vasen käsi hoitaa välisävelet.</li>
          <li><strong>Kuulostaa yhä väärältä:</strong> luota korvaasi enemmän kuin lappuun. Internetin sointulapuista puuttuvat usein bassosävelet ja nopeat vaihdot.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Työkalu: Piano-opas →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Tietopankki: Laula ja soita →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Artikkeli: Neljän soinnun ilmiö →</button>
        </div>
      </div>
    `,
    pt: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Prática</span>
        <h2>Da cifra à música</h2>
        <p class="article-lead">Você conhece os acordes. Toca o baixo na esquerda e a tríade na direita, e mesmo assim não soa como a música. O problema não são as suas posições. É que a cifra deixa de fora a maior parte do que se ouve na gravação.</p>
        <p>Falta saber para onde o baixo vai, como as notas se distribuem, o ritmo, as viradas e a construção da intensidade. Aqui, tudo isso entra aos poucos, camada por camada, sempre sobre os mesmos quatro acordes.</p>
        <div class="article-highlight-box comping-example">
          <h4>Nas duas vezes, a cifra diz C, G, Am, F</h4>
          <p>Ouça primeiro as duas versões. No gráfico, cada linha é uma tecla, do agudo ao grave, e os blocos mostram quando ela soa. Toque em um acorde para ouvir só aquele compasso.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Como na cifra</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Como na música</span></button>
          </div>
        </div>
        <h3>1. Primeiro ouvir: quem toca o quê?</h3>
        <p>Na gravação, geralmente toca uma banda inteira. Você tem duas mãos. Por isso, não tente copiar tudo. Traduza o que mais importa.</p>
        <ul class="article-steps-list">
          <li><strong>Baixo e bumbo</strong> viram a sua mão esquerda.</li>
          <li><strong>Caixa ou palmas</strong> viram acentos na direita, geralmente em 2 e 4.</li>
          <li><strong>Chimbal ou guitarra</strong> viram notas suaves no meio, muitas vezes com o polegar.</li>
          <li><strong>Cordas e pads</strong> viram notas sustentadas e pedal.</li>
          <li><strong>O riff que todo mundo reconhece</strong> vai no topo da mão direita.</li>
          <li><strong>A voz</strong> não é você quem toca. Deixe espaço para ela.</li>
        </ul>
        <p>Ouça o refrão três vezes: uma só pelo baixo, uma só pela bateria e uma pelo que você cantarolaria junto. A partir disso, escolha <strong>uma linha de baixo, um ritmo e um elemento marcante</strong>. Raramente é preciso mais.</p>
        <h3>2. Mão esquerda: o baixo tem um destino</h3>
        <p>Se você só coloca a fundamental no tempo 1, saem quatro acordes separados. Na música, o baixo toca uma linha que os liga. Há três caminhos para isso:</p>
        <ul class="article-steps-list">
          <li><strong>Pegue emprestado o ritmo do bumbo.</strong> Muito comum: 1, o “e” do 2 e 3.</li>
          <li><strong>Caminhe em vez de saltar.</strong> Coloque Si no baixo do acorde de Sol, e a linha fica Dó, Si, Lá. Na cifra, isso se escreve G/B.</li>
          <li><strong>Toque uma nota de ligação logo antes da troca.</strong> Aqui, um Sol leva de Lá a Fá e, depois, de Fá de volta a Dó.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Das fundamentais à linha</h4>
          <p>A mão direita continua igual. Só a esquerda muda.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Só fundamentais</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Linha de baixo</span></button>
          </div>
        </div>
        <h3>3. Mão direita: som, não tríades</h3>
        <p>No pop, tríades simples aparecem menos do que a cifra sugere. Três coisas fazem a diferença:</p>
        <ul class="article-steps-list">
          <li><strong>Uma nota fica parada.</strong> Aqui, o Sol combina com os quatro acordes. Ele transforma o Am em Am7, e, sem a terça, Lá, o F soa aberto e amplo (Fsus2).</li>
          <li><strong>Notas dobradas saem.</strong> Se o Si já está no baixo, você não precisa dele de novo na direita.</li>
          <li><strong>A nota de cima é a que mais conta.</strong> Ela é ouvida como uma pequena melodia, aqui Dó, Ré, Dó, Dó. Se bater com a voz, procure outra posição.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Tríades ou som aberto?</h4>
          <p>A linha de baixo é a mesma. Na direita, só se movem as notas que precisam se mover.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Tríades</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Som aberto</span></button>
          </div>
        </div>
        <h3>4. As duas mãos tocam um só groove</h3>
        <p>Esta costuma ser a parte mais difícil. Muita gente pratica direita e esquerda separadas e depois junta. Mas o groove só nasce <strong>entre</strong> as mãos. Por isso, divida a mão direita: as notas de cima ficam nos tempos, e o polegar toca baixinho no meio. Com o baixo, isso dá colcheias constantes, como um chimbal.</p>
        <p>Bata primeiro na mesa e fale: “juntas, polegar, cima, juntas, juntas, polegar, cima, polegar.” Só vá para as teclas quando isso fluir.</p>
        <div class="article-highlight-box comping-example">
          <h4>Sustentado ou com groove?</h4>
          <p>As mesmas notas, só distribuídas de outro jeito no compasso.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Acordes sustentados</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Com groove</span></button>
          </div>
        </div>
        <h3>5. O acorde chega antes do que você pensa</h3>
        <p>Em muitas músicas pop, o acorde não muda no tempo 1, mas já no “e” do 4. O baixo continua caindo no 1. Esse pequeno deslocamento empurra a música para a frente; sem ele, ela pode soar dura. No gráfico, um contorno tracejado marca uma nota que ainda soa do compasso anterior.</p>
        <div class="article-highlight-box comping-example">
          <h4>No tempo 1 ou antes?</h4>
          <p>Preste atenção no momento entre dois compassos. Pratique a troca antecipada primeiro em um só ponto, por exemplo, antes do F.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Troca no tempo 1</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Troca antecipada</span></button>
          </div>
        </div>
        <h3>6. Toque nos espaços</h3>
        <p>Quando ninguém está cantando, o piano pode responder. Três a cinco notas bastam, e a última leva ao próximo acorde. Em Dó maior, <strong>Dó, Ré, Mi, Sol e Lá</strong> combinam com os quatro acordes. Se a música tem um riff conhecido, use-o em vez de uma virada sua. Ele revela qual é a música mais rápido que qualquer acorde bonito.</p>
        <div class="article-highlight-box comping-example">
          <h4>O quarto compasso responde</h4>
          <p>O gráfico mostra o compasso com a virada.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Sem virada</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Com virada</span></button>
          </div>
        </div>
        <h3>7. Estrofe e refrão não são iguais</h3>
        <p>Muitas vezes, os mesmos poucos acordes giram pela música inteira. Mesmo assim, ela vai a algum lugar, por causa de quatro controles: quantas notas, em que altura, com que volume e quanto o baixo se move.</p>
        <ul class="article-steps-list">
          <li><strong>Introdução:</strong> o riff ou só as notas de cima.</li>
          <li><strong>Estrofe:</strong> notas longas no baixo, poucas notas em cima, muito espaço para a letra.</li>
          <li><strong>Antes do refrão:</strong> o groove entra e cresce. Ou você deixa um tempo de silêncio.</li>
          <li><strong>Refrão:</strong> oitavas na esquerda (notas simples no baixo, se sua mão for pequena), acordes cheios na direita, acentos em 2 e 4.</li>
          <li><strong>Última estrofe ou ponte:</strong> quase nada outra vez. Assim, o refrão final ganha força.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Quatro compassos de estrofe, quatro de refrão</h4>
          <p>As duas partes usam os mesmos acordes e o mesmo andamento.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Estrofe, depois refrão</span></button>
          </div>
        </div>
        <h3>8. De que tipo é a sua música?</h3>
        <p>Nem toda música balança em colcheias. Mantenha a linha de baixo e o voicing e mude só o ritmo. As músicas citadas representam um jeito de tocar. Os exemplos são pequenos padrões nossos.</p>
        <div class="article-highlight-box comping-example">
          <h4>Semicolcheias dedilhadas</h4>
          <p>Você ouve uma ondulação uniforme, como em “Someone Like You”, de Adele. A mão direita alterna baixo, cima, meio, cima sobre uma nota longa no baixo. Só a primeira nota de cada grupo de quatro é acentuada.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Semicolcheias dedilhadas</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Três, três, dois</h4>
          <p>Você ouve um padrão circular que se atrita com o pulso, como em “Clocks”, do Coldplay. Divida oito colcheias em 3 + 3 + 2 e acentue sempre a nota de cima. O pé continua marcando semínimas constantes.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Três, três, dois</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Balada em seis por oito</h4>
          <p>Dá para contar “1 2 3 4 5 6” e balançar em 1 e 4, como em “Hallelujah”, de Leonard Cohen. O baixo vem em 1 e 4, e a direita sobe e desce pelo acorde.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Balada em seis por oito</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Música de violão</h4>
          <p>O original é sobretudo um violão. Transfira a batida dele em vez de segurar tríades. Uma muito comum é “baixo, baixo cima, cima baixo cima”: mão direita em 1, 2, no “e” do 2, no “e” do 3, em 4 e no “e” do 4. No 3 não há batida, então a esquerda preenche.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Música de violão</span></button>
          </div>
        </div>
        <h3>Como abordar uma música nova</h3>
        <ol class="article-steps-list">
          <li><strong>Ouvir:</strong> o refrão três vezes, como acima. Marque na cifra onde o baixo toca e se o acorde muda no tempo 1 ou antes.</li>
          <li><strong>Baixo:</strong> toque só a linha de baixo e cantarole a melodia.</li>
          <li><strong>Voicing:</strong> procure a nota que pode ficar parada e anote as notas de cima.</li>
          <li><strong>Groove:</strong> repita em loop com só dois acordes, devagar, até conseguir falar enquanto toca.</li>
          <li><strong>Música:</strong> toque do começo ao fim. Depois, deixe a estrofe mais leve e, por último, acrescente o riff e as viradas.</li>
        </ol>
        <h3>Quando você travar</h3>
        <ul class="article-steps-list">
          <li><strong>É coisa demais ao mesmo tempo:</strong> tire camadas nesta ordem: viradas, trocas antecipadas, polegar. O baixo fica.</li>
          <li><strong>O groove tropeça na troca:</strong> pratique só a emenda, o último tempo de um compasso e o primeiro do seguinte.</li>
          <li><strong>Soa duro:</strong> confira os volumes. O baixo e as notas de cima sustentam o som, e o polegar quase não aparece.</li>
          <li><strong>Soa embolado:</strong> levante o pedal a cada nova nota do baixo e pise de novo logo depois. E, no grave da mão esquerda, toque notas simples, quintas ou oitavas em vez de tríades fechadas.</li>
          <li><strong>Tudo desmonta quando você canta:</strong> volte uma camada até as duas coisas funcionarem juntas.</li>
          <li><strong>Ninguém canta:</strong> toque a melodia no topo da mão direita, com uma ou duas notas do acorde abaixo dela nos tempos. A esquerda assume as notas do meio.</li>
          <li><strong>Mesmo assim soa errado:</strong> confie mais no ouvido que na cifra. Cifras da internet muitas vezes omitem notas do baixo e trocas rápidas.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Ferramenta: Guia de piano →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Conhecimento: Cantar &amp; tocar →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Artigo: O fenômeno dos 4 acordes →</button>
        </div>
      </div>
    `,
    ja: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">実践</span>
        <h2>コード譜から、曲らしい伴奏へ</h2>
        <p class="article-lead">コードは知っている。左手でベース、右手で三和音を弾いているのに、まだあの曲に聞こえない。問題はコードの形ではありません。録音で聞こえるもののほとんどが、コード譜には書かれていないのです。</p>
        <p>足りないのは、ベースの行き先、音の広げ方、リズム、フィル、盛り上がりです。ここでは、いつも同じ4つのコードの上で、1つずつ、層を重ねていきます。</p>
        <div class="article-highlight-box comping-example">
          <h4>どちらも、譜面はC、G、Am、F</h4>
          <p>まず両方を聴きましょう。図では、1行が1つの鍵盤で、上が高い音、下が低い音です。四角は、いつ鳴るかを示します。コードをタップすると、その小節だけを聴けます。</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">譜面のとおり</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">曲らしく</span></button>
          </div>
        </div>
        <h3>1. まず聴く：誰が何を弾いている？</h3>
        <p>録音では、たいていバンド全体が演奏しています。手は2本だけ。だから全部をまねするのではなく、いちばん大切なものを「翻訳」しましょう。</p>
        <ul class="article-steps-list">
          <li><strong>ベースとキックドラム</strong>は、左手に。</li>
          <li><strong>スネアやクラップ</strong>は、右手のアクセントに。多くは2拍目と4拍目です。</li>
          <li><strong>ハイハットやギター</strong>は、間の静かな音に。よく親指で弾きます。</li>
          <li><strong>ストリングスやパッド</strong>は、伸ばす音とペダルに。</li>
          <li><strong>誰でも知っているリフ</strong>は、右手のいちばん上に。</li>
          <li><strong>歌</strong>は、弾きません。歌のために場所を空けます。</li>
        </ul>
        <p>サビを3回聴きましょう。1回目はベースだけ、2回目はドラムだけ、3回目はつい口ずさみたくなるところだけ。そこから、<strong>ベースライン1つ、リズム1つ、目印になるもの1つ</strong>を選びます。それ以上必要なことは、めったにありません。</p>
        <h3>2. 左手：ベースには行き先がある</h3>
        <p>1拍目に根音を置くだけだと、4つのばらばらのコードになります。曲の中では、ベースがそれをつなぐ線を弾いています。方法は3つあります：</p>
        <ul class="article-steps-list">
          <li><strong>キックドラムのリズムを借りる。</strong>とてもよくあるのは、1、2の「と」、3です。</li>
          <li><strong>跳ばずに歩く。</strong>GのコードのベースにBを置くと、線はC、B、Aになります。コード譜ではG/Bと書きます。</li>
          <li><strong>変わる直前に、つなぎの音を弾く。</strong>ここでは、GがAからFへ、あとでFからCへ導きます。</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>根音から、線へ</h4>
          <p>右手は同じまま。変わるのは左手だけです。</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">根音だけ</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">ベースライン</span></button>
          </div>
        </div>
        <h3>3. 右手：三和音ではなく、響き</h3>
        <p>ポップスで素朴な三和音が聞こえることは、譜面から想像するより少ないものです。違いを生むのは3つです：</p>
        <ul class="article-steps-list">
          <li><strong>1つの音を動かさない。</strong>ここではGが、4つのコードすべてに合います。AmはAm7になり、3度のAがないFは、開いた広い響き（Fsus2）になります。</li>
          <li><strong>重なる音は省く。</strong>Bがもうベースにあるなら、右手にもう一度入れる必要はありません。</li>
          <li><strong>いちばん上の音が、いちばん大切。</strong>小さなメロディとして聞こえます。ここではC、D、C、Cです。歌とぶつかるときは、別の位置を探しましょう。</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>三和音？ それとも開いた響き？</h4>
          <p>ベースラインは同じです。右手では、動く必要のある音だけが動きます。</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">三和音</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">開いた響き</span></button>
          </div>
        </div>
        <h3>4. 両手で1つのグルーヴ</h3>
        <p>いちばん難しいのは、多くの場合ここです。右手と左手を別々に練習してから合わせる人が、たくさんいます。でもグルーヴは、手と手の<strong>間</strong>で生まれます。だから右手を分けましょう。上の音は拍の上に、親指はその間で静かに。ベースと合わせると、ハイハットのように続く8分音符になります。</p>
        <p>まず机の上で叩きながら、「両手、親指、上、両手、両手、親指、上、親指」と言ってみましょう。なめらかにできてから、鍵盤に移ります。</p>
        <div class="article-highlight-box comping-example">
          <h4>伸ばす？ それともグルーヴ？</h4>
          <p>同じ音を、小節の中で違うように配っただけです。</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">コードを伸ばす</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">グルーヴつき</span></button>
          </div>
        </div>
        <h3>5. コードは、思ったより早く来る</h3>
        <p>多くのポップスでは、コードが1拍目ではなく、もう4の「と」で変わります。ベースは1拍目のままです。この小さなずれが、音楽を前へ押し出します。これがないと、曲が固く聞こえることがあります。図の点線の枠は、前の小節から伸びている音です。</p>
        <div class="article-highlight-box comping-example">
          <h4>1拍目に？ それとも早めに？</h4>
          <p>小節と小節の境目に耳をすませましょう。早めの変化は、まず1か所だけで練習します。たとえばFの前です。</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">1拍目で変わる</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">早めに変わる</span></button>
          </div>
        </div>
        <h3>6. すき間に弾く</h3>
        <p>誰も歌っていないとき、ピアノが答えられます。3〜5音で十分で、最後の音が次のコードへ導きます。ハ長調なら、<strong>C、D、E、G、A</strong>が4つのコードすべてに合います。有名なリフがある曲なら、自分のフィルより、そのリフを使いましょう。どんなに美しいコードよりも早く、何の曲かが伝わります。</p>
        <div class="article-highlight-box comping-example">
          <h4>4小節目が答える</h4>
          <p>図は、フィルのある小節です。</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">フィルなし</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">フィルつき</span></button>
          </div>
        </div>
        <h3>7. Aメロとサビは、同じではない</h3>
        <p>曲の最初から最後まで、同じ少しのコードが続くことはよくあります。それでも曲は進みます。調節するつまみは4つ。音の数、高さ、大きさ、ベースの動きの多さです。</p>
        <ul class="article-steps-list">
          <li><strong>イントロ：</strong>リフ、または上の音だけ。</li>
          <li><strong>Aメロ：</strong>長いベース、少ない上の音、歌詞のための広い場所。</li>
          <li><strong>サビの前（Bメロ）：</strong>グルーヴが入って、大きくなります。または、1拍だけ静けさを入れます。</li>
          <li><strong>サビ：</strong>左手はオクターブ（手が小さければ1音ずつ）、右手は厚いコード、2拍目と4拍目にアクセント。</li>
          <li><strong>最後のAメロやCメロ：</strong>もう一度、ほとんど何もない状態に。すると最後のサビが生きます。</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Aメロ4小節、サビ4小節</h4>
          <p>どちらも同じコード、同じテンポです。</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Aメロ、続けてサビ</span></button>
          </div>
        </div>
        <h3>8. その曲は、どのタイプ？</h3>
        <p>どの曲も8分音符で揺れるわけではありません。ベースラインとヴォイシングはそのままに、リズムだけを変えましょう。ここに挙げた曲は、弾き方の例です。音の例は、この記事のために作った小さなパターンです。</p>
        <div class="article-highlight-box comping-example">
          <h4>16分音符の分散</h4>
          <p>アデルの「サムワン・ライク・ユー」のように、均等なさざ波が聞こえます。右手は、長いベースの上で、下、上、真ん中、上を交互に弾きます。強くするのは、4つのまとまりの最初の音だけです。</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">16分音符の分散</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>3、3、2</h4>
          <p>コールドプレイの「クロックス」のように、拍とずれながらめぐるパターンです。8分音符8つを3 + 3 + 2に分け、毎回いちばん上の音を強くします。足は、一定の4分音符を刻み続けます。</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">3、3、2</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>8分の6拍子のバラード</h4>
          <p>レナード・コーエンの「ハレルヤ」のように、「1 2 3 4 5 6」と数えて、1と4で揺れられます。ベースは1と4、右手はコードを上がって、また下がります。</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">8分の6拍子のバラード</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>ギターの曲</h4>
          <p>元の演奏が、主にギターの曲です。三和音を伸ばす代わりに、ストロークのパターンを移しましょう。とてもよくあるのは「ダウン、ダウン・アップ、アップ・ダウン・アップ」です。右手は、1、2、2の「と」、3の「と」、4、4の「と」。3拍目にはストロークがないので、左手が埋めます。</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">ギターの曲</span></button>
          </div>
        </div>
        <h3>新しい曲への取り組み方</h3>
        <ol class="article-steps-list">
          <li><strong>聴く：</strong>上のように、サビを3回。ベースがどこで鳴るか、コードが1拍目で変わるか早めに変わるかを、譜面に書き込みます。</li>
          <li><strong>ベース：</strong>ベースラインだけを弾きながら、メロディをハミングします。</li>
          <li><strong>ヴォイシング：</strong>動かさなくてよい音を見つけ、いちばん上の音を書き出します。</li>
          <li><strong>グルーヴ：</strong>2つのコードだけで、ゆっくり繰り返します。弾きながら話せるようになるまで。</li>
          <li><strong>曲：</strong>最後まで通して弾きます。そのあとAメロの音を減らし、リフとフィルは最後に加えます。</li>
        </ol>
        <h3>うまくいかないとき</h3>
        <ul class="article-steps-list">
          <li><strong>一度に多すぎる：</strong>この順に層を減らしましょう。フィル、早めの変化、親指。ベースは残します。</li>
          <li><strong>変わるところでグルーヴがつまずく：</strong>つなぎ目だけを練習します。小節の最後の拍と、次の小節の最初の拍です。</li>
          <li><strong>固く聞こえる：</strong>音量を確かめましょう。響きを支えるのはベースと上の音で、親指はほとんど聞こえないくらいです。</li>
          <li><strong>濁って聞こえる：</strong>ベースが変わるたびにペダルを上げ、すぐに踏み直します。左手の低いところでは、狭い三和音ではなく、1音、5度、オクターブを弾きます。</li>
          <li><strong>歌うと全部くずれる：</strong>両方がいっしょにできるところまで、1つ前の層に戻ります。</li>
          <li><strong>歌う人がいない：</strong>右手のいちばん上でメロディを弾き、拍の上で、その下にコードの音を1つか2つ加えます。間の音は、左手が受け持ちます。</li>
          <li><strong>それでも違って聞こえる：</strong>譜面より、耳を信じましょう。インターネットのコード譜には、ベースの音や短いコードチェンジが書かれていないことがよくあります。</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">ツール：ピアノガイド →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">解説：弾きながら歌う →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">記事：4つのコードの不思議 →</button>
        </div>
      </div>
    `,
    ko: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">실전</span>
        <h2>코드 악보에서 노래로</h2>
        <p class="article-lead">코드는 칠 수 있어요. 왼손은 베이스, 오른손은 3화음. 그런데도 그 노래처럼 들리지 않아요. 손 모양 탓이 아니에요. 음원에서 들리는 것의 대부분이 코드 악보에는 적혀 있지 않기 때문이에요.</p>
        <p>베이스가 가는 길, 음의 배치, 리듬, 필인, 곡의 구성이 빠져 있어요. 여기서는 언제나 같은 네 코드로 한 층씩 차례로 더해 가요.</p>
        <div class="article-highlight-box comping-example">
          <h4>두 번 다 악보에는 C, G, Am, F라고 적혀 있어요</h4>
          <p>먼저 두 가지를 들어 보세요. 그림에서는 한 줄이 건반 하나이고, 위가 높고 아래가 낮아요. 네모 칸은 그 음이 언제 울리는지 보여 줘요. 코드를 누르면 그 마디만 들려요.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">악보대로</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">노래처럼</span></button>
          </div>
        </div>
        <h3>1. 먼저 듣기: 누가 무엇을 연주하나요?</h3>
        <p>음원에서는 대개 밴드 전체가 연주하는데 손은 두 개뿐이에요. 그러니 전부 따라 치지 말고 가장 중요한 것을 옮겨 오세요.</p>
        <ul class="article-steps-list">
          <li><strong>베이스와 킥 드럼</strong>은 왼손이 돼요.</li>
          <li><strong>스네어나 박수</strong>는 오른손의 악센트가 돼요. 대개 2박과 4박이에요.</li>
          <li><strong>하이햇이나 기타</strong>는 그 사이의 작은 음이 돼요. 흔히 엄지로 쳐요.</li>
          <li><strong>현악기와 패드</strong>는 길게 누르는 음과 페달이 돼요.</li>
          <li><strong>누구나 아는 리프</strong>는 오른손 맨 위로 가요.</li>
          <li><strong>노래</strong>는 함께 치지 않아요. 자리를 비워 두세요.</li>
        </ul>
        <p>후렴을 세 번 들어 보세요. 한 번은 베이스만, 한 번은 드럼만, 한 번은 따라 흥얼거리게 되는 것만 들어요. 거기서 <strong>베이스 라인 하나, 리듬 하나, 이 노래만의 특징 하나</strong>를 골라요. 그 이상 필요한 때는 드물어요.</p>
        <h3>2. 왼손: 베이스는 어딘가로 가고 싶어 해요</h3>
        <p>첫 박에 근음만 놓으면 네 코드가 그저 나란히 서 있어요. 노래에서는 베이스가 코드를 이어 주는 선을 연주해요. 세 가지 방법이 있어요:</p>
        <ul class="article-steps-list">
          <li><strong>킥 드럼의 리듬 가져오기.</strong> 1, ‘2 앤드’, 3이 아주 흔해요.</li>
          <li><strong>뛰지 말고 차례로 걷기.</strong> G 코드에서 B를 베이스에 두면 C, B, A로 걸어가요. 악보에는 G/B라고 적어요.</li>
          <li><strong>코드가 바뀌기 직전에 이어 주는 음 넣기.</strong> 여기서는 G가 A에서 F로, 나중에는 F에서 다시 C로 이어 줘요.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>근음에서 선으로</h4>
          <p>오른손은 그대로이고 왼손만 달라져요.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">근음만</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">베이스 라인</span></button>
          </div>
        </div>
        <h3>3. 오른손: 3화음 대신 울림</h3>
        <p>팝에서는 악보로 짐작하는 것보다 3화음 그대로를 들을 일이 드물어요. 세 가지가 차이를 만들어요:</p>
        <ul class="article-steps-list">
          <li><strong>한 음은 그대로 둬요.</strong> 여기서는 G가 네 코드 모두에 어울려요. 그러면 Am은 Am7이 되고, F는 3음 A 없이 열리고 넓게 들려요(Fsus2).</li>
          <li><strong>겹치는 음은 빼요.</strong> B가 벌써 베이스에 있으면 오른손에는 또 필요 없어요.</li>
          <li><strong>맨 위 음이 가장 중요해요.</strong> 작은 멜로디로 들려요. 여기서는 C, D, C, C예요. 노래와 부딪치면 다른 배치를 찾아보세요.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>3화음일까요, 열린 울림일까요?</h4>
          <p>베이스 라인은 똑같아요. 오른손에서는 움직여야 할 음만 움직여요.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">3화음</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">열린 울림</span></button>
          </div>
        </div>
        <h3>4. 두 손이 하나의 그루브를 연주해요</h3>
        <p>여기서 가장 많이 막혀요. 많은 사람이 오른손과 왼손을 따로 연습한 다음 합쳐요. 하지만 그루브는 두 손 <strong>사이</strong>에서 태어나요. 그러려면 오른손을 나누세요. 위쪽 음은 박 위에, 엄지는 그 사이에 여리게 쳐요. 베이스와 합치면 하이햇처럼 끊임없는 8분음표가 돼요.</p>
        <p>먼저 책상을 두드리면서 말해 보세요. “둘 다, 엄지, 위, 둘 다, 둘 다, 엄지, 위, 엄지”. 매끄럽게 돌아갈 때 건반으로 옮기세요.</p>
        <div class="article-highlight-box comping-example">
          <h4>길게 누르기와 그루브</h4>
          <p>같은 음인데 마디 안에 다르게 나누어 놓았어요.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">코드 길게</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">그루브로</span></button>
          </div>
        </div>
        <h3>5. 코드는 생각보다 일찍 와요</h3>
        <p>많은 팝에서 코드는 첫 박이 아니라 벌써 ‘4 앤드’에서 바뀌어요. 그래도 베이스는 첫 박에 와요. 이 작은 엇갈림이 추진력을 주고, 이것이 없으면 노래가 금방 얌전하게 들려요. 그림에서 점선 테두리는 앞 마디에서 이어지는 음을 보여 줘요.</p>
        <div class="article-highlight-box comping-example">
          <h4>첫 박에, 아니면 앞당겨서?</h4>
          <p>마디에서 마디로 넘어가는 곳에 귀 기울여 보세요. 앞당기기는 처음에 한 군데에서만 연습하세요. 예를 들면 F 앞에서요.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">첫 박에 바꾸기</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">앞당겨서</span></button>
          </div>
        </div>
        <h3>6. 빈 곳에 연주하기</h3>
        <p>아무도 노래하지 않을 때는 피아노가 대답해도 돼요. 음 세 개에서 다섯 개면 충분하고, 마지막 음이 다음 코드로 이끌어요. 다장조에서는 <strong>C, D, E, G, A</strong>가 네 코드 모두에 어울려요. 노래에 유명한 리프가 있으면 직접 만든 필인 대신 그것을 쓰세요. 어떤 멋진 코드보다 빨리 무슨 노래인지 알려 줘요.</p>
        <div class="article-highlight-box comping-example">
          <h4>넷째 마디가 대답해요</h4>
          <p>그림에 필인이 있는 마디가 보여요.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">필인 없이</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">필인 넣어서</span></button>
          </div>
        </div>
        <h3>7. 벌스와 후렴은 같지 않아요</h3>
        <p>노래 전체에서 대개 같은 코드 몇 개가 되풀이돼요. 그래도 흐름이 생기는 것은 조절할 것이 네 가지 있기 때문이에요. 음을 몇 개 쓰는지, 얼마나 높은지, 얼마나 큰지, 베이스가 얼마나 움직이는지예요.</p>
        <ul class="article-steps-list">
          <li><strong>인트로:</strong> 리프나 위쪽 음만.</li>
          <li><strong>벌스:</strong> 긴 베이스, 적은 음, 가사를 위한 넓은 자리.</li>
          <li><strong>후렴 직전:</strong> 그루브가 들어오고 점점 커져요. 아니면 한 박을 고요하게 비워 두세요.</li>
          <li><strong>후렴:</strong> 왼손은 옥타브(손이 작으면 베이스 한 음), 오른손은 꽉 찬 코드, 2박과 4박에 악센트.</li>
          <li><strong>마지막 벌스나 브리지:</strong> 다시 거의 아무것도 치지 않아요. 그래야 마지막 후렴이 살아나요.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>벌스 네 마디, 후렴 네 마디</h4>
          <p>두 부분은 코드도 빠르기도 똑같아요.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">벌스, 그다음 후렴</span></button>
          </div>
        </div>
        <h3>8. 내 노래는 어떤 유형일까요?</h3>
        <p>모든 노래가 8분음표로 흔들리지는 않아요. 베이스 라인과 배치는 그대로 가져가고 리듬만 바꿔요. 여기 나온 노래는 연주 방식을 보여 주는 예이고, 들리는 소리는 직접 만든 짧은 패턴이에요.</p>
        <div class="article-highlight-box comping-example">
          <h4>펼친 16분음표</h4>
          <p>아델의 “Someone Like You”처럼 고르게 구슬이 구르는 소리가 들려요. 오른손은 아래, 위, 가운데, 위를 오가고, 왼손은 긴 베이스예요. 네 음씩 묶음에서 첫 음만 강조해요.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">펼친 16분음표</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>셋, 셋, 둘</h4>
          <p>콜드플레이의 “Clocks”처럼 박자를 거스르며 빙글빙글 도는 무늬가 들려요. 8분음표 여덟 개를 3 + 3 + 2로 나누고 묶음마다 맨 위 음을 강조하세요. 발은 그동안 고르게 4분음표를 두드려요.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">셋, 셋, 둘</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>8분의 6박자 발라드</h4>
          <p>레너드 코언의 “Hallelujah”처럼 “하나 둘 셋 넷 다섯 여섯”을 셀 수 있고, 1과 4에서 몸이 흔들려요. 왼손은 1과 4에 베이스를 치고, 오른손은 코드를 올라갔다가 다시 내려와요.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">8분의 6박자 발라드</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>기타 노래</h4>
          <p>원곡에서는 주로 기타가 연주해요. 3화음을 길게 누르는 대신 기타의 스트로크 무늬를 옮겨 오세요. “다운, 다운 업, 업 다운 업”이 아주 흔해요. 오른손은 1, 2, ‘2 앤드’, ‘3 앤드’, 4, ‘4 앤드’에 와요. 3박에는 스트로크가 없어서 왼손이 채워 줘요.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">기타 노래</span></button>
          </div>
        </div>
        <h3>새 노래를 익히는 순서</h3>
        <ol class="article-steps-list">
          <li><strong>듣기:</strong> 위에서처럼 후렴을 세 번. 베이스가 어디에서 치는지, 코드가 첫 박에 바뀌는지 더 일찍 바뀌는지 악보에 적어 두세요.</li>
          <li><strong>베이스:</strong> 베이스 라인만 치면서 멜로디를 흥얼거려요.</li>
          <li><strong>배치:</strong> 그대로 둘 수 있는 음을 찾고, 맨 위 음들을 적어 두세요.</li>
          <li><strong>그루브:</strong> 코드 두 개만 돌리면서, 치는 동안 말을 할 수 있을 때까지 천천히 연습하세요.</li>
          <li><strong>노래:</strong> 처음부터 끝까지 한 번에 쳐 보세요. 그다음 벌스를 덜어 내고, 마지막에 리프와 필인을 더해요.</li>
        </ol>
        <h3>잘 안될 때</h3>
        <ul class="article-steps-list">
          <li><strong>한꺼번에 너무 많아요:</strong> 층을 이 순서로 빼세요. 필인, 앞당기기, 엄지. 베이스는 남겨 둬요.</li>
          <li><strong>코드가 바뀔 때 그루브가 끊겨요:</strong> 이어지는 곳만 연습하세요. 한 마디의 마지막 박과 다음 마디의 첫 박이에요.</li>
          <li><strong>딱딱하게 들려요:</strong> 소리 크기를 확인하세요. 베이스와 위쪽 음이 받쳐 주고, 엄지는 들릴 듯 말 듯해요.</li>
          <li><strong>뭉개져 들려요:</strong> 베이스음이 바뀔 때마다 페달을 잠깐 뗐다가 바로 다시 밟으세요. 왼손 낮은 음역에서는 좁은 3화음 대신 한 음, 완전5도, 옥타브를 치세요.</li>
          <li><strong>노래하면 다 무너져요:</strong> 둘이 함께 될 때까지 한 층 뒤로 돌아가세요.</li>
          <li><strong>노래하는 사람이 없어요:</strong> 그러면 오른손 위쪽이 멜로디를 치고, 그 아래 코드톤 한두 개를 박 위에 놓아요. 사이의 음은 왼손이 맡아요.</li>
          <li><strong>그래도 틀리게 들려요:</strong> 악보보다 귀를 더 믿으세요. 인터넷의 코드 악보에는 베이스음과 빠른 코드 바꿈이 빠져 있을 때가 많아요.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">도구: 건반 →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">지식: 노래하며 연주하기 →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">글: 네 코드 현상 →</button>
        </div>
      </div>
    `,
    hu: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Gyakorlat</span>
        <h2>Az akkordos laptól a dalig</h2>
        <p class="article-lead">Tudod az akkordokat. Bal kézzel a basszust játszod, jobbal a hármashangzatot, és mégsem úgy szól, mint a dal. Ez nem a fogásaidon múlik. Az akkordos lapról hiányzik a legtöbb abból, amit a felvételen hallasz.</p>
        <p>Hiányzik a basszus útja, a hangok fekvése, a ritmus, a közbevetések és a felépítés. Itt ezek egymás után, rétegről rétegre kerülnek hozzá, mindig ugyanazzal a négy akkorddal.</p>
        <div class="article-highlight-box comping-example">
          <h4>Mindkétszer C, G, Am, F áll a lapon</h4>
          <p>Hallgasd meg előbb mindkét változatot. A képen minden sor egy billentyű, a magastól a mélyig, a négyzetek pedig azt mutatják, mikor szól. Ha rákoppintasz egy akkordra, csak azt az ütemet hallod.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Ahogy a lapon áll</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Mint a dalban</span></button>
          </div>
        </div>
        <h3>1. Először hallgass: ki mit játszik?</h3>
        <p>A felvételen többnyire egész zenekar játszik, neked két kezed van. Ne játssz tehát utána mindent, hanem fordítsd le a legfontosabbat.</p>
        <ul class="article-steps-list">
          <li><strong>A basszus és a lábdob</strong> lesz a bal kéz.</li>
          <li><strong>A pergő vagy a taps</strong> hangsúllyá válik a jobb kézben, többnyire a 2-n és a 4-en.</li>
          <li><strong>A lábcin vagy a gitár</strong> halk közbülső hangokká válik, gyakran a hüvelykujjal.</li>
          <li><strong>A vonósok és a hangszőnyegek</strong> kitartott hangokká és pedállá válnak.</li>
          <li><strong>A riff, amelyet mindenki felismer,</strong> felülre, a jobb kézbe kerül.</li>
          <li><strong>Az éneket</strong> nem játszod. Helyet hagysz neki.</li>
        </ul>
        <p>Hallgasd meg háromszor a refrént: egyszer csak a basszusra, egyszer csak a dobra figyelve, egyszer pedig arra, amit te dúdolnál. Ebből kiválasztasz <strong>egy basszusmenetet, egy ritmust és egy ismertetőjelet</strong>. Ritkán kell ennél több.</p>
        <h3>2. Bal kéz: a basszus tart valahová</h3>
        <p>Ha csak az alaphangot teszed az 1-re, négy akkord áll egymás mellett. A dalban a basszus olyan vonalat játszik, amely összeköti őket. Erre három eszköz van:</p>
        <ul class="article-steps-list">
          <li><strong>Vedd át a lábdob ritmusát.</strong> Nagyon gyakori az 1, „2 és”, 3.</li>
          <li><strong>Lépj, ne ugorj.</strong> A G akkordnál tedd a H-t a basszusba, így a menet C, H, A lesz. A lapon ez G/H, nemzetközi jelöléssel G/B.</li>
          <li><strong>Közvetlenül a váltás előtt játssz egy összekötő hangot.</strong> Itt egy G vezet A-ról F-re, később pedig F-ről vissza C-re.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Az alaphangtól a basszusmenetig</h4>
          <p>A jobb kéz változatlan, csak a bal kéz más.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Csak alaphangok</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Basszusmenet</span></button>
          </div>
        </div>
        <h3>3. Jobb kéz: hangzás a hármashangzat helyett</h3>
        <p>Popdalokban ritkábban hallod a csupasz hármashangzatot, mint a lap alapján gondolnád. Három dolog teszi a különbséget:</p>
        <ul class="article-steps-list">
          <li><strong>Egy hang fekve marad.</strong> Itt a G mind a négy akkordhoz illik. Az Am így Am7 lesz, az F pedig az A terce nélkül nyitottan és tágasan szól (Fsus2).</li>
          <li><strong>A kettőzött hangok kimaradnak.</strong> Ha a H már a basszusban van, a jobb kézben nem kell még egyszer.</li>
          <li><strong>A legfelső hang számít a legtöbbet.</strong> Kis dallamként halljuk, itt C, D, C, C. Ha súrlódik az énekkel, keress másik fekvést.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Hármashangzat vagy nyitott hangzás?</h4>
          <p>A basszusmenet ugyanaz. A jobb kézben már csak az mozog, aminek mozognia kell.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Hármashangzatok</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Nyitott hangzás</span></button>
          </div>
        </div>
        <h3>4. A két kéz egyetlen groove-ot játszik</h3>
        <p>Gyakran itt akad el leginkább a dolog. Sokan külön gyakorolják a jobb és a bal kezet, aztán összerakják a kettőt. A groove azonban csak a két kéz <strong>között</strong> születik meg. Oszd fel ehhez a jobb kezet: a felső hangok az ütésekre kerülnek, a hüvelykujj halkan játszik közöttük. A basszussal együtt ebből folyamatos nyolcadok lesznek, mint egy lábcinnél.</p>
        <p>Kopogd el előbb az asztalon, és mondd hozzá: „mindkettő, hüvelyk, fent, mindkettő, mindkettő, hüvelyk, fent, hüvelyk”. Csak akkor jöhetnek a billentyűk, ha ez már gördülékeny.</p>
        <div class="article-highlight-box comping-example">
          <h4>Kitartva vagy groove-ban?</h4>
          <p>Ugyanazok a hangok, csak másként elosztva az ütemben.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Kitartott akkordok</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Groove-val</span></button>
          </div>
        </div>
        <h3>5. Az akkord hamarabb jön, mint gondolnád</h3>
        <p>Sok popdalban az akkord nem az 1-en vált, hanem már a „4 és”-en. A basszus ennek ellenére az 1-en jön. Ez a kis eltolás lendületet ad, nélküle egy dal hamar jólfésült lesz. A képen a szaggatott keret azt a hangot jelöli, amelyik még az előző ütemből szól.</p>
        <div class="article-highlight-box comping-example">
          <h4>Az 1-en vagy előrehozva?</h4>
          <p>Figyeld az ütemek közötti átmenetet. Az előrehozást először csak egyetlen helyen gyakorold, például az F előtt.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Váltás az 1-en</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Előrehozva</span></button>
          </div>
        </div>
        <h3>6. Játék a résekben</h3>
        <p>Ha épp senki sem énekel, a zongora válaszolhat. Három-öt hang elég, és az utolsó a következő akkordba vezet. C-dúrban a <strong>C, D, E, G és A</strong> mind a négy akkord fölött jól szól. Ha a dalnak van ismert riffje, azt használd a saját közbevetésed helyett. Minden szép akkordnál gyorsabban elárulja az embereknek, melyik dal szól.</p>
        <div class="article-highlight-box comping-example">
          <h4>A negyedik ütem válaszol</h4>
          <p>A képen a közbevetés ütemét látod.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Közbevetés nélkül</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Közbevetéssel</span></button>
          </div>
        </div>
        <h3>7. A versszak és a refrén nem egyforma</h3>
        <p>Többnyire az egész dalban ugyanaz a néhány akkord tér vissza. Hogy mégis történik valami, az négy szabályozón múlik: hány hang szól, milyen magasan, milyen hangosan, és mennyire mozgékony a basszus.</p>
        <ul class="article-steps-list">
          <li><strong>Intro:</strong> a riff vagy a felső hangok egyedül.</li>
          <li><strong>Versszak:</strong> hosszú basszus, kevés hang, sok hely a szövegnek.</li>
          <li><strong>A refrén előtt:</strong> belép a groove, és egyre hangosabb. Vagy hagysz egy ütésnyi csendet.</li>
          <li><strong>Refrén:</strong> oktávok a bal kézben (kis kéznél egyes basszushangok), telt akkordok a jobban, hangsúlyok a 2-n és a 4-en.</li>
          <li><strong>Utolsó versszak vagy bridge:</strong> még egyszer szinte semmi. Ettől hat az utolsó refrén.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Négy ütem versszak, négy ütem refrén</h4>
          <p>A két rész akkordjai és tempója ugyanaz.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Versszak, aztán refrén</span></button>
          </div>
        </div>
        <h3>8. Milyen típusú a dalod?</h3>
        <p>Nem minden dal ringatózik nyolcadokban. A basszusmenetet és a fekvést magaddal viszed, csak a ritmus változik. Az említett dalok a játékmódot képviselik, a példák saját kis minták.</p>
        <div class="article-highlight-box comping-example">
          <h4>Felbontott tizenhatodok</h4>
          <p>Egyenletes gyöngyözést hallasz, mint Adele „Someone Like You” című dalában. Jobb kézzel lent, fent, középen, fent között váltakozol, balban hosszú basszus szól. Csak minden négyes csoport első hangja hangsúlyos.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Felbontott tizenhatodok</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Három, három, kettő</h4>
          <p>Körben forgó mintát hallasz, amely szembemegy az ütemmel, mint a Coldplay „Clocks” című dalában. Oszd a nyolc nyolcadot 3 + 3 + 2 részre, és mindig a legfelső hangot hangsúlyozd. A lábad közben egyenletes negyedeket kopog.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Három, három, kettő</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Hatnyolcados ballada</h4>
          <p>Számolhatod, hogy „1 2 3 4 5 6”, és az 1-re és a 4-re ringatózol, mint Leonard Cohen „Hallelujah” című dalában. Bal kézben az 1-en és a 4-en jön a basszus, jobbban az akkord felfut, majd újra le.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Hatnyolcados ballada</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Gitáros dal</h4>
          <p>Az eredetiben főként gitár játszik. Vidd át a pengetésmintáját ahelyett, hogy hármashangzatokat tartanál ki. Nagyon elterjedt a „le, le-fel, fel-le-fel”: jobb kézzel az 1, 2, „2 és”, „3 és”, 4, „4 és” helyen. A 3-on hiányzik az ütés, oda ugrik be a bal kéz.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Gitáros dal</span></button>
          </div>
        </div>
        <h3>Így közelíts egy új dalhoz</h3>
        <ol class="article-steps-list">
          <li><strong>Hallgatás:</strong> a refrén háromszor, mint fent. Jelöld a lapon, hol játszik a basszus, és hogy az akkord az 1-en vagy korábban vált-e.</li>
          <li><strong>Basszus:</strong> játszd csak a basszusmenetet, és dúdold hozzá a dallamot.</li>
          <li><strong>Fekvés:</strong> keresd meg azt a hangot, amely fekve maradhat, és írd fel a legfelső hangokat.</li>
          <li><strong>Groove:</strong> gyakorold csak két akkorddal körben, lassan, amíg közben beszélni is tudsz.</li>
          <li><strong>Dal:</strong> játszd végig egyhuzamban. Utána ritkítsd meg a versszakot, és végül tedd hozzá a riffet és a közbevetéseket.</li>
        </ol>
        <h3>Ha megakadsz</h3>
        <ul class="article-steps-list">
          <li><strong>Túl sok egyszerre:</strong> hagyj el rétegeket, mégpedig ebben a sorrendben: közbevetések, előrehozás, hüvelykujj. A basszus marad.</li>
          <li><strong>A groove megakad a váltásnál:</strong> gyakorold csak az illesztést, tehát az ütem utolsó és a következő ütem első ütését.</li>
          <li><strong>Merev a hangzás:</strong> ellenőrizd a hangerőket. A basszus és a felső hangok hordoznak, a hüvelykujjat szinte csak sejteni.</li>
          <li><strong>Összemosódik:</strong> minden új basszushangnál emeld fel röviden a pedált, és közvetlenül utána nyomd le újra. Bal kézzel pedig a mélyben egyes hangokat, kvinteket vagy oktávokat játssz a szűk hármashangzatok helyett.</li>
          <li><strong>Énekléskor minden szétesik:</strong> lépj vissza egy réteget, amíg a kettő együtt nem megy.</li>
          <li><strong>Senki sem énekel:</strong> akkor a jobb kéz felül a dallamot játssza, alatta egy-két akkordhanggal az ütéseken. A közbülső hangokat a bal kéz veszi át.</li>
          <li><strong>Mindezek ellenére hibásan szól:</strong> bízz jobban a füledben, mint a lapban. Az internetes akkordos lapokról gyakran hiányoznak a basszushangok és a gyors váltások.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Eszköz: Klaviatúra →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Tudástár: Éneklés és játék →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Cikk: A négyakkordos jelenség →</button>
        </div>
      </div>
    `
  }))
});
