// Lauscher • Wissen – articles/13-mnemonics
"use strict";

registerArticle({
  id: "art-mnemonics",
  icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/><path d=\"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1.1 2h5.8c.1-.8.5-1.5 1.1-2A7 7 0 0 0 12 2z\"/></svg>",
  badgeClass: "badge-peach",
  title: text({
    "de": "Eselsbrücken beim Lernen",
    "en": "Musical Mnemonics & Memory Tricks",
    "fr": "Moyens mnémotechniques en musique",
    "es": "Reglas mnemotécnicas en música",
    "it": "Regole mnemoniche in musica",
    "nl": "Muzikale ezelsbruggetjes & geheugensteuntjes",
    "da": "Huskeregler og musikalske trick",
    "no": "Huskeregler og musikalske triks",
    "pl": "Muzyczne mnemotechniki i wierszyki",
    "cs": "Pomůcky k zapamatování",
    "tr": "Müzikte hafıza ipuçları",
    "uk": "Музичні мнемоніки та підказки",
    "ur": "موسیقی کے یادداشتی جملے اور آسان گر",
    "ar": "وسائل الحفظ الموسيقية وحيل الذاكرة",
    sv: "Minnesregler för musiken",
    el: "Μνημονικοί κανόνες",
    fi: "Musiikin muistisäännöt ja muistikikat",
    pt: "Truques de memória para a música",
    ja: "音楽の覚え方と記憶のコツ",
    ko: "음악 공부 암기법",
    hu: "Emlékeztetők a zenetanuláshoz"
  }),
  subtitle: text({
    "de": "Die besten Merksprüche für Quintenzirkel, Notenschlüssel, Saiten, Intervalle & Rhythmus",
    "en": "Classic memory phrases for the Circle of Fifths, staff reading, open strings, intervals & rhythm",
    "fr": "Les formules classiques du solfège pour l’armure, les clés, les cordes, les intervalles & le rythme",
    "es": "Las fórmulas clásicas del solfeo para la armadura, las claves, las cuerdas, los intervalos y el ritmo",
    "it": "Le formule classiche della teoria musicale per armature di chiave, chiavi, corde, intervalli e ritmo",
    "nl": "Bekende ezelsbruggetjes voor kwintencirkel, notensleutels, losse snaren, intervallen & ritme",
    "da": "Klassiske huskeregler for kvintcirklen, nodelæsning, løse strenge, intervaller og rytme",
    "no": "Klassiske huskeregler for kvintsirkelen, notelesing, løse strenger, intervaller og rytme",
    "pl": "Najlepsze polskie wierszyki do koła kwintowego, kluczy, strun, interwałów i rytmu",
    "cs": "Nejlepší říkadla a triky pro kvintový kruh, klíče, struny, intervaly a rytmus",
    "tr": "Donanım, anahtarlar, boş teller, aralıklar ve ritim için klasik kolaylaştırıcılar",
    "uk": "Улюблені віршики й правила для квінтового кола, ключів, струн, інтервалів і ритму",
    "ur": "دائرہ خمس (Circle of Fifths)، نوٹیشن، کھلے تاروں، انٹرولز اور تال کے لیے مشہور یادداشتی طریقے",
    "ar": "عبارات حفظ كلاسيكية لدائرة الخامسات وقراءة المدرج والأوتار المفتوحة والمسافات والإيقاع",
    sv: "Klassiska ramsor för kvintcirkeln, notläsning, lösa strängar, intervall & rytm",
    el: "Κλασικές φράσεις για τον κύκλο των πεμπτών, το πεντάγραμμο, τις χορδές, τα διαστήματα και τον ρυθμό",
    fi: "Tuttuja muistilauseita kvinttiympyrään, nuotinlukuun, vapaisiin kieliin, intervalleihin ja rytmiin",
    pt: "Frases para lembrar o círculo das quintas, o pentagrama, as cordas soltas, os intervalos e o ritmo",
    ja: "五度圏、五線の読み方、開放弦、音程、リズムの、昔からの覚え方",
    ko: "5도권, 음자리표, 줄, 음정, 리듬을 쉽게 외우는 방법",
    hu: "A legjobb mondatok a kvintkörhöz, a kulcsokhoz, a húrokhoz, a hangközökhöz és a ritmushoz"
  }),
  tag: text({
    "de": "Merkhilfen & Praxis",
    "en": "Memory Aids & Practice",
    "fr": "Astuces & Mémoire",
    "es": "Trucos & memoria",
    "it": "Trucchi & memoria",
    "nl": "Geheugensteuntjes & praktijk",
    "da": "Huskeregler og praksis",
    "no": "Huskeregler og praksis",
    "pl": "Wierszyki & Praktyka",
    "cs": "Pomůcky a praxe",
    "tr": "İpuçları & hafıza",
    "uk": "Мнемоніки & Практика",
    "ur": "یادداشت اور مشق",
    "ar": "وسائل الحفظ والتمرين",
    sv: "Minnesknep & praktik",
    el: "Μνήμη και πράξη",
    fi: "Muistin tuki ja harjoittelu",
    pt: "Memória e prática",
    ja: "覚え方と練習",
    ko: "암기법과 실전",
    hu: "Emlékeztetők és gyakorlat"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Merkhilfen &amp; Praxis</span>
        <h2>Eselsbrücken beim Lernen: Musikwissen, das sofort hängenbleibt</h2>
        <p class="article-lead">
          Warum merken wir uns einen lustigen Satz über alte Esel oder frische Brötchen in zehn Sekunden – während trockene Buchstabenreihen nach fünf Minuten wieder verschwinden? Unser Gehirn liebt <strong>Bilder, Geschichten, Reime und Rhythmus</strong>. Hier findest du die bekanntesten und nützlichsten Eselsbrücken der deutschen Musikausbildung auf einen Blick.
        </p>

        <h3>1. Quintenzirkel &amp; Vorzeichen der Tonarten</h3>
        <p>
          Im Quintenzirkel wandern die Tonarten im Uhrzeigersinn in reinen Quinten nach oben (jeder Schritt bekommt ein <strong>♯</strong> dazu) und gegen den Uhrzeigersinn in Quinten nach unten (jeder Schritt bekommt ein <strong>♭</strong> dazu):
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Kreuz-Tonarten (1♯ bis 6♯): G – D – A – E – H – Fis</h5>
            <p>
              <strong>„<u>G</u>eh <u>D</u>u <u>A</u>lter <u>E</u>sel <u>H</u>ole <u>Fis</u>che“</strong><br>
              <em>Alternative:</em> „<strong>G</strong>ib <strong>D</strong>em <strong>A</strong>lten <strong>E</strong>sel <strong>H</strong>eute <strong>Fis</strong>ch“.<br>
              Start bei C-Dur (0 Vorzeichen) → 1♯ = G-Dur, 2♯ = D-Dur, 3♯ = A-Dur, 4♯ = E-Dur, 5♯ = H-Dur, 6♯ = Fis-Dur.
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>B-Tonarten (1♭ bis 6♭): F – B – Es – As – Des – Ges</h5>
            <p>
              <strong>„<u>F</u>rische <u>B</u>rötchen <u>Es</u>sen <u>As</u>se <u>Des</u> <u>Ges</u>angs“</strong><br>
              <em>Alternative:</em> „<strong>F</strong>rische <strong>B</strong>rezeln <strong>Es</strong>sen <strong>As</strong>se <strong>Des</strong> <strong>Ges</strong>angs“.<br>
              1♭ = F-Dur, 2♭ = B-Dur, 3♭ = Es-Dur, 4♭ = As-Dur, 5♭ = Des-Dur, 6♭ = Ges-Dur.
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Zwei Profi-Kurztricks zum Ablesen der Tonart am Notenanfang</h4>
          <ul class="article-steps-list">
            <li><strong>Bei Kreuzen (♯):</strong> Das <em>allerletzte Kreuz</em> rechts in der Vorzeichnung ist immer der <strong>Leitton (7. Stufe)</strong>. Geh von dort einfach <strong>einen Halbton höher</strong> – schon hast du die Dur-Tonart! (Beispiel: Letztes Kreuz auf <em>Cis</em> → ein Halbton höher = <strong>D-Dur</strong>).</li>
            <li><strong>Bei Bs (♭):</strong> Das <em>vorletzte ♭</em> verrät direkt den Namen der Dur-Tonart! (Beispiel: 3 Bs = B, <strong>Es</strong>, As → <strong>Es-Dur</strong>. Nur 1♭ = <strong>F-Dur</strong> merkst du dir separat).</li>
            <li><strong>Parallele Moll-Tonart finden:</strong> Rechne vom Dur-Grundton einfach <strong>3 Halbtöne (eine kleine Terz) abwärts</strong> (oder lies auf der 6. Stufe ab: C-Dur → a-Moll, G-Dur → e-Moll).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Direkt zum interaktiven Quintenzirkel</button>
        </div>

        <h3>2. Notenlinien &amp; Zwischenräume im Violin-, Bass- und Altschlüssel</h3>
        <p>
          Beim Notenlesen brauchst du nicht jede Linie einzeln abzuzählen – mit diesen Sprüchen (immer <strong>von unten nach oben</strong> gelesen) hast du sofort ein festes Raster:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Violinschlüssel • 4 Zwischenräume: F – A – C – E</strong>
              <span>Ergibt von unten nach oben gelesen das englische Wort <strong>„FACE“</strong> (Gesicht) – oder den Spruch: <em>„<strong>F</strong>ritz <strong>A</strong>ß <strong>C</strong>itronen-<strong>E</strong>is“</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Violinschlüssel • 5 Linien: E – G – H – D – F</strong>
              <span><em>„<strong>E</strong>s <strong>G</strong>eht <strong>H</strong>urtig <strong>D</strong>urch <strong>F</strong>leiß“</em> oder kindgerecht: <em>„<strong>E</strong>ine <strong>G</strong>ans <strong>H</strong>at <strong>D</strong>icke <strong>F</strong>üße“</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Bassschlüssel • 5 Linien: G – H – D – F – A</strong>
              <span><em>„<strong>G</strong>ustav <strong>H</strong>at <strong>D</strong>rei <strong>F</strong>linke <strong>A</strong>ffen“</em> oder <em>„<strong>G</strong>ute <strong>H</strong>unde <strong>D</strong>ürfen <strong>F</strong>rei <strong>A</strong>uslaufen“</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Bassschlüssel • 4 Zwischenräume: A – C – E – G</strong>
              <span><em>„<strong>A</strong>lle <strong>C</strong>lowns <strong>E</strong>ssen <strong>G</strong>emüse“</em> (oder <em>„<strong>A</strong>lle <strong>C</strong>ellos <strong>E</strong>rklingen <strong>G</strong>ut“</em>).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Die 3 Schlüssel-Ankerpunkte (G-, F- und C-Schlüssel)</strong>
              <span>• <strong>Violinschlüssel = G-Schlüssel:</strong> Die Schnecke kreist um die 2. Linie (<strong>g'</strong>).<br>• <strong>Bassschlüssel = F-Schlüssel:</strong> Die zwei Punkte rahmen die 4. Linie (<strong>f</strong>) ein. <em>Umrechnungs-Trick:</em> Jede Note im Bassschlüssel heißt <strong>zwei Stufen (eine Terz) höher im Namen</strong> als an derselben Stelle im Violinschlüssel (unterste Linie: <strong>e'</strong> → <strong>G</strong>)!<br>• <strong>Altschlüssel = C-Schlüssel:</strong> Die Einbuchtung in der Mitte zeigt exakt auf die 3. Linie = das <strong>Schlüsselloch-C (c')</strong>!</span>
            </div>
          </div>
        </div>

        <h3>3. Leere Saiten auf Gitarre, Bass, Streichern &amp; Ukulele</h3>
        <p>
          Alle Saitensprüche werden standardmäßig <strong>von der tiefsten (dicksten) zur höchsten (dünnsten) Saite</strong> gesprochen:
        </p>
        <ul class="article-steps-list">
          <li><strong>Gitarre (6 Saiten: E – A – D – G – H – E):</strong> <em>„<strong>E</strong>ine <strong>A</strong>lte <strong>D</strong>ame <strong>G</strong>eht <strong>H</strong>eute <strong>E</strong>inkaufen“</em> (oder <em>„<strong>E</strong>in <strong>A</strong>nfänger <strong>D</strong>er <strong>G</strong>itarre <strong>H</strong>at <strong>E</strong>ifer“</em>).</li>
          <li><strong>E-Bass &amp; Kontrabass (4 Saiten: E – A – D – G):</strong> <em>„<strong>E</strong>in <strong>A</strong>nfänger <strong>D</strong>er <strong>G</strong>itarre“</em> – eine Oktave tiefer als die vier tiefen Gitarrensaiten (alles reine Quarten aufwärts).</li>
          <li><strong>Violine / Geige (4 Saiten: G – D – A – E):</strong> <em>„<strong>G</strong>eh <strong>D</strong>u <strong>A</strong>lter <strong>E</strong>sel“</em> – exakt die ersten vier Schritte des Quintenzirkels in reinen Quinten aufwärts!</li>
          <li><strong>Viola (Bratsche) &amp; Violoncello (4 Saiten: C – G – D – A):</strong> <em>„<strong>C</strong>äsar <strong>G</strong>ing <strong>D</strong>urch <strong>A</strong>frika“</em> (oder <em>„<strong>C</strong>lowns <strong>G</strong>ehen <strong>D</strong>urch <strong>A</strong>frika“</em> – ebenfalls reine Quinten aufwärts ab C).</li>
          <li><strong>Ukulele (4 Saiten in C-Stimmung: G – C – E – A):</strong> <em>„<strong>G</strong>ute <strong>C</strong>lowns <strong>E</strong>ssen <strong>A</strong>pfelmus“</em> – und klanglich passen die vier leeren Saiten exakt auf die Melodie <em>„My Dog Has Fleas“</em>! Ausnahme von der Regel: Die G-Saite ist hoch gestimmt, die tiefste Saite ist C.</li>
        </ul>

        <h3>4. Intervalle sofort an Liedanfängen erkennen</h3>
        <p>
          Die stärkste Eselsbrücke für dein Gehör sind bekannte Melodien, in deren Anfang genau das gesuchte Intervall steckt. Tippe auf ein Intervall, um die Brücke direkt zu hören:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Kleine Sekunde (1 HT) &amp; Große Sekunde (2 HT)</strong>
              <span>• <strong>Kl. Sekunde:</strong> <em>Der weiße Hai (Jaws)</em> aufwärts / <em>Für Elise</em> abwärts.<br>• <strong>Gr. Sekunde:</strong> <em>Alle meine Entchen</em> (Ton 1→2) oder <em>Happy Birthday</em> (nach der Tonwiederholung).</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ kl. 2</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Kleine Terz (3 HT) &amp; Große Terz (4 HT)</strong>
              <span>• <strong>Kl. Terz:</strong> <em>Greensleeves</em> aufwärts / <em>Kuckucksruf</em> oder <em>Hey Jude</em> abwärts.<br>• <strong>Gr. Terz:</strong> <em>Oh When the Saints</em> oder <em>Morning Has Broken</em> (aufwärts), <em>Summertime</em> (abwärts).</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ gr. 3</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Reine Quarte (5 HT) &amp; Tritonus (6 HT)</strong>
              <span>• <strong>Quarte:</strong> <em>Brautchor („Treulich geführt“)</em> oder <em>Amazing Grace</em>.<br>• <strong>Tritonus (überm. 4 / verm. 5):</strong> <em>The Simpsons („The Simp-sons“)</em> oder <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Tritonus</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Quinte (7 HT), Sexte (9 HT) &amp; Oktave (12 HT)</strong>
              <span>• <strong>Quinte:</strong> <em>Star Wars (Hauptthema)</em> oder <em>Morgen kommt der Weihnachtsmann</em> (von „Morgen“ zu „kommt“).<br>• <strong>Große Sexte (9 HT):</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Oktave (12 HT):</strong> <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ Quinte</button>
          </div>
        </div>

        <h3>5. Kirchentonarten, Dreiklänge &amp; Rhythmus-Sprechsilben</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>Die 7 Kirchentonarten (Modi) in der richtigen Reihenfolge</h5>
            <p>
              Von den weißen Klaviertasten <strong>C – D – E – F – G – A – H</strong> abgeleitet:<br>
              <strong><u>I</u>onisch – <u>D</u>orisch – <u>P</u>hrygisch – <u>L</u>ydisch – <u>M</u>ixolydisch – <u>Ä</u>olisch – <u>L</u>okrisch</strong><br>
              Merkspruch: <em>„<strong>I</strong>n <strong>D</strong>eutschland <strong>P</strong>assieren <strong>L</strong>eider <strong>M</strong>anchmal <strong>Ä</strong>rgerliche <strong>L</strong>ügen“</em>.<br>
              <strong>Hör-Abkürzung über den Charakterton:</strong><br>
              • Dur + hohe <strong>♯4</strong> (schwebend) = <strong>Lydisch</strong><br>
              • Dur + tiefe <strong>♭7</strong> (bluesig-rockig) = <strong>Mixolydisch</strong><br>
              • Moll + helle <strong>♮6</strong> = <strong>Dorisch</strong><br>
              • Moll + dunkle <strong>♭2</strong> (Flamenco) = <strong>Phrygisch</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Rhythmus-Wortanker &amp; Dreiklangs-Formel</h5>
            <p>
              <strong>Rhythmen sprechen statt rechnen:</strong><br>
              • Viertel (♩): <em>„Schritt“</em> / <em>„Tee“</em><br>
              • Achtelpaar (♪♪): <em>„Kaf-fee“</em> / <em>„Lau-fen“</em><br>
              • Achteltriole (3 auf 1 Schlag): <em>„A-na-nas“</em> / <em>„Erd-bee-re“</em><br>
              • Vier Sechzehntel (4 auf 1 Schlag): <em>„Scho-ko-la-de“</em> / <em>„Ap-fel-ku-chen“</em><br>
              <strong>Dreiklangs-Abstände (Halbtöne):</strong><br>
              • <strong>Dur = 4 + 3</strong> (erst große Terz, dann kleine Terz)<br>
              • <strong>Moll = 3 + 4</strong> (erst kleine Terz, dann große Terz)<br>
              • <strong>Vermindert = 3 + 3</strong> • <strong>Übermäßig = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `,
    en: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Memory Aids &amp; Practice</span>
        <h2>Musical Mnemonics &amp; Memory Tricks That Stick for Life</h2>
        <p class="article-lead">
          Why can we recall a quirky sentence about cows eating grass or Father Charles in ten seconds — while raw lists of note letters fade in five minutes? The human brain is wired for <strong>vivid images, stories, rhyme, and rhythm</strong>. Here are the most popular English music-education mnemonics in one complete guide.
        </p>

        <h3>1. Circle of Fifths &amp; Order of Sharps and Flats</h3>
        <p>
          Sharps (<strong>♯</strong>) and flats (<strong>♭</strong>) always appear in the exact same order on the staff — and the two orders are simple mirror images of each other:
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Order of Sharps (♯): F – C – G – D – A – E – B</h5>
            <p>
              <strong>“<u>F</u>ather <u>C</u>harles <u>G</u>oes <u>D</u>own <u>A</u>nd <u>E</u>nds <u>B</u>attle”</strong><br>
              <em>Alternative:</em> “<strong>F</strong>at <strong>C</strong>ats <strong>G</strong>o <strong>D</strong>own <strong>A</strong>lleys <strong>E</strong>ating <strong>B</strong>irds”.<br>
              Clockwise major keys from C (0): <strong>G</strong> (1♯), <strong>D</strong> (2♯), <strong>A</strong> (3♯), <strong>E</strong> (4♯), <strong>B</strong> (5♯), <strong>F♯</strong> (6♯).
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Order of Flats (♭): B – E – A – D – G – C – F</h5>
            <p>
              <strong>“<u>B</u>attle <u>E</u>nds <u>A</u>nd <u>D</u>own <u>G</u>oes <u>C</u>harles’ <u>F</u>ather”</strong><br>
              <em>Math shortcut:</em> The word <strong><u>BEAD</u></strong> + <strong><u>G</u></strong>reatest <strong><u>C</u></strong>ommon <strong><u>F</u></strong>actor!<br>
              Counter-clockwise major keys: <strong>F</strong> (1♭), <strong>B♭</strong> (2♭), <strong>E♭</strong> (3♭), <strong>A♭</strong> (4♭), <strong>D♭</strong> (5♭), <strong>G♭</strong> (6♭).
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Two Instant Key-Signature Reading Shortcuts</h4>
          <ul class="article-steps-list">
            <li><strong>For Sharps (♯):</strong> The <em>last sharp on the right</em> is always the <strong>leading tone (Ti / 7th degree)</strong>. Go up <strong>one semitone</strong> to name the Major key! (Example: Last sharp is <em>C♯</em> → one semitone up = <strong>D Major</strong>).</li>
            <li><strong>For Flats (♭):</strong> The <em>second-to-last flat</em> directly names the Major key! (Example: 3 flats = B♭, <strong>E♭</strong>, A♭ → <strong>E♭ Major</strong>. Only 1♭ = <strong>F Major</strong> stands alone).</li>
            <li><strong>Relative Minor Key:</strong> Drop <strong>3 semitones (a minor 3rd) down</strong> from the Major root (C Major → A minor, G Major → E minor).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Open the Interactive Circle of Fifths</button>
        </div>

        <h3>2. Staff Lines &amp; Spaces (Treble, Bass &amp; Alto Clefs)</h3>
        <p>
          Always read staff mnemonics <strong>from the bottom line/space to the top</strong>:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Treble Clef • 4 Spaces: F – A – C – E</strong>
              <span>Spells the word <strong>“FACE”</strong> right in the spaces (“Face in the space!”).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Treble Clef • 5 Lines: E – G – B – D – F</strong>
              <span><em>“<strong>E</strong>very <strong>G</strong>ood <strong>B</strong>oy <strong>D</strong>oes <strong>F</strong>ine”</em> (or <em>“<strong>E</strong>very <strong>G</strong>ood <strong>B</strong>ird <strong>D</strong>eserves <strong>F</strong>udge”</em>).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Bass Clef • 5 Lines: G – B – D – F – A</strong>
              <span><em>“<strong>G</strong>ood <strong>B</strong>oys <strong>D</strong>o <strong>F</strong>ine <strong>A</strong>lways”</em> (or <em>“<strong>G</strong>reat <strong>B</strong>ig <strong>D</strong>ogs <strong>F</strong>ight <strong>A</strong>nimals”</em>).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Bass Clef • 4 Spaces: A – C – E – G</strong>
              <span><em>“<strong>A</strong>ll <strong>C</strong>ows <strong>E</strong>at <strong>G</strong>rass”</em> (or <em>“<strong>A</strong>ll <strong>C</strong>ars <strong>E</strong>at <strong>G</strong>as”</em>).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>The 3 Clef Landmarks (G, F &amp; C Clefs)</strong>
              <span>• <strong>Treble = G Clef:</strong> The inner spiral curls around Line 2 (<strong>G4</strong>).<br>• <strong>Bass = F Clef:</strong> The two dots straddle Line 4 (<strong>F3</strong>).<br>• <strong>Alto = C Clef:</strong> The center notch points straight at Line 3 = <strong>Middle C (C4)</strong>!</span>
            </div>
          </div>
        </div>

        <h3>3. Open Strings on Guitar, Bass, Strings &amp; Ukulele</h3>
        <p>
          All string mnemonics are read <strong>from lowest-pitched (thickest) to highest-pitched (thinnest) string</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>Guitar (6 strings: E – A – D – G – B – E):</strong> <em>“<strong>E</strong>ddy <strong>A</strong>te <strong>D</strong>ynamite, <strong>G</strong>ood <strong>B</strong>ye <strong>E</strong>ddy”</em> (or <em>“<strong>E</strong>lephants <strong>A</strong>nd <strong>D</strong>onkeys <strong>G</strong>row <strong>B</strong>ig <strong>E</strong>ars”</em>).</li>
          <li><strong>Bass Guitar &amp; Double Bass (4 strings: E – A – D – G):</strong> <em>“<strong>E</strong>at <strong>A</strong>ll <strong>D</strong>ay <strong>G</strong>et (Big)”</em> — one octave below the lowest four guitar strings, tuned in Perfect 4ths.</li>
          <li><strong>Violin (4 strings: G – D – A – E):</strong> <em>“<strong>G</strong>ood <strong>D</strong>ogs <strong>A</strong>lways <strong>E</strong>at”</em> — tuned in ascending Perfect 5ths!</li>
          <li><strong>Viola &amp; Cello (4 strings: C – G – D – A):</strong> <em>“<strong>C</strong>ats <strong>G</strong>o <strong>D</strong>own <strong>A</strong>lleys”</em> — ascending Perfect 5ths starting from C.</li>
          <li><strong>Ukulele (G – C – E – A):</strong> <em>“<strong>G</strong>ood <strong>C</strong>ooks <strong>E</strong>at <strong>A</strong> Lot”</em> — traditionally checked by ear with the tune <em>“My Dog Has Fleas”</em>! The exception to the rule: the G string is tuned high, so C is the lowest string.</li>
        </ul>

        <h3>4. Interval Song Anchors (With Live Audio)</h3>
        <p>
          Link every interval leap to the opening of a song you already know by heart:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Minor 2nd (1 ST) &amp; Major 2nd (2 ST)</strong>
              <span>• <strong>Minor 2nd:</strong> <em>Jaws (Theme)</em> ascending / <em>Für Elise</em> descending.<br>• <strong>Major 2nd:</strong> <em>Happy Birthday</em> (notes 2→3) or <em>Frère Jacques</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ m2</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Minor 3rd (3 ST) &amp; Major 3rd (4 ST)</strong>
              <span>• <strong>Minor 3rd:</strong> <em>Greensleeves</em> ascending / <em>Hey Jude</em> descending.<br>• <strong>Major 3rd:</strong> <em>Oh When the Saints</em> ascending / <em>Summertime</em> descending.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ M3</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Perfect 4th (5 ST) &amp; Tritone (6 ST)</strong>
              <span>• <strong>Perfect 4th:</strong> <em>Here Comes the Bride</em> or <em>Amazing Grace</em>.<br>• <strong>Tritone (Aug 4 / Dim 5):</strong> <em>The Simpsons (“The Simp-sons”)</em> or <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Tritone</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Perfect 5th (7 ST), Major 6th (9 ST) &amp; Octave (12 ST)</strong>
              <span>• <strong>Perfect 5th:</strong> <em>Star Wars (Main Title)</em> or <em>Twinkle, Twinkle, Little Star</em> (from the first “twinkle” to the second).<br>• <strong>Major 6th:</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Octave:</strong> <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ P5</button>
          </div>
        </div>

        <h3>5. Modes, Triads &amp; Rhythm Word Syllables</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>The 7 Modes in Order (White Keys C to B)</h5>
            <p>
              <strong><u>I</u>onian – <u>D</u>orian – <u>P</u>hrygian – <u>L</u>ydian – <u>M</u>ixolydian – <u>A</u>eolian – <u>L</u>ocrian</strong><br>
              Phrase: <em>“<strong>I</strong> <strong>D</strong>on’t <strong>P</strong>articularly <strong>L</strong>ike <strong>M</strong>odes <strong>A</strong> <strong>L</strong>ot”</em>.<br>
              <strong>Color-Note Ear Shortcuts:</strong><br>
              • Major + bright <strong>♯4</strong> = <strong>Lydian</strong><br>
              • Major + bluesy <strong>♭7</strong> = <strong>Mixolydian</strong><br>
              • Minor + bright <strong>♮6</strong> = <strong>Dorian</strong><br>
              • Minor + exotic <strong>♭2</strong> = <strong>Phrygian</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Rhythm Food Words &amp; Triad Formulas</h5>
            <p>
              <strong>Speak subdivisions out loud:</strong><br>
              • Quarter note (♩): <em>“Pie”</em> / <em>“Walk”</em><br>
              • Eighth pair (♪♪): <em>“Ap-ple”</em> / <em>“Run-ning”</em><br>
              • Eighth triplet (3 per beat): <em>“Pine-ap-ple”</em> / <em>“Tri-po-let”</em><br>
              • Four sixteenths (4 per beat): <em>“Wa-ter-me-lon”</em> / <em>“A-vo-ca-do”</em><br>
              <strong>Triad Semitone Recipe:</strong><br>
              • <strong>Major = 4 + 3</strong> • <strong>Minor = 3 + 4</strong><br>
              • <strong>Diminished = 3 + 3</strong> • <strong>Augmented = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `,
    fr: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Astuces &amp; Mémoire</span>
        <h2>Moyens mnémotechniques : retenir le solfège sans effort</h2>
        <p class="article-lead">
          Pourquoi retient-on une comptine ou une image amusante en dix secondes, alors qu’une liste abstraite s’efface en cinq minutes ? Notre mémoire adore <strong>le rythme verbal, les histoires et les repères visuels</strong>. Voici les formules mnémotechniques incontournables de la formation musicale francophone.
        </p>

        <h3>1. Ordre des dièses, des bémols et lecture instantanée de l’armure</h3>
        <p>
          En solfège francophone, l’ordre des sept dièses et celui des sept bémols s’apprennent comme deux vers rythmés exactement inverses l’un de l’autre :
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Ordre des 7 dièses (♯) : Fa – Do – Sol – Ré – La – Mi – Si</h5>
            <p>
              Se récite en deux groupes rythmiques :<br>
              <strong>« Fa – Do – Sol / Ré – La – Mi – Si »</strong><br>
              Tonalités majeures dans le sens horaire à partir de Do (0) : <strong>Sol</strong> (1♯), <strong>Ré</strong> (2♯), <strong>La</strong> (3♯), <strong>Mi</strong> (4♯), <strong>Si</strong> (5♯), <strong>Fa♯</strong> (6♯).
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Ordre des 7 bémols (♭) : Si – Mi – La – Ré – Sol – Do – Fa</h5>
            <p>
              C’est l’ordre des dièses lu <strong>à l’envers</strong> :<br>
              <strong>« Si – Mi – La – Ré / Sol – Do – Fa »</strong><br>
              (Phrase classique : <em>« <strong>Si</strong> <strong>Mi</strong>rabeau <strong>La</strong>vait <strong>Ré</strong>gulièrement <strong>Sol</strong>, <strong>Do</strong>, <strong>Fa</strong> »</em>).<br>
              Tonalités majeures : <strong>Fa</strong> (1♭), <strong>Si♭</strong> (2♭), <strong>Mi♭</strong> (3♭), <strong>La♭</strong> (4♭), <strong>Ré♭</strong> (5♭), <strong>Sol♭</strong> (6♭).
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Deux astuces infaillibles pour trouver la tonalité majeure à la clé</h4>
          <ul class="article-steps-list">
            <li><strong>Avec des dièses (♯) :</strong> Le <em>dernier dièse</em> est toujours la <strong>sensible (7e degré)</strong>. Monte simplement d’<strong>un demi-ton</strong> pour obtenir la tonalité majeure ! (Exemple : dernier dièse = <em>Do♯</em> → un demi-ton plus haut = <strong>Ré majeur</strong>).</li>
            <li><strong>Avec des bémols (♭) :</strong> L’<em>avant-dernier bémol</em> porte directement le nom de la tonalité majeure ! (Exemple : 3 bémols = Si♭, <strong>Mi♭</strong>, La♭ → <strong>Mi♭ majeur</strong>. Seul 1♭ = <strong>Fa majeur</strong> est à retenir à part).</li>
            <li><strong>Trouver la relative mineure :</strong> Descends d’<strong>une tierce mineure (3 demi-tons)</strong> sous la tonique majeure (Do majeur → La mineur, Sol majeur → Mi mineur).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Ouvrir le cycle des quintes interactif</button>
        </div>

        <h3>2. Repères sur la portée : clé de Sol, clé de Fa et clé d’Ut</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Clé de Sol (2e ligne) • Interlignes et lignes</strong>
              <span>• La boucle centrale entoure la 2e ligne : <strong>Sol4</strong>.<br>• Les 4 interlignes de bas en haut : <strong>Fa – La – Do – Mi</strong> (soit le mot <strong>« FACE »</strong> en notation internationale F–A–C–E).<br>• Les 5 lignes en tierces montantes : <strong>Mi – Sol – Si – Ré – Fa</strong>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Clé de Fa (4e ligne) • L’astuce du décalage d’une tierce</strong>
              <span>• Les deux points encadrent la 4e ligne : <strong>Fa3</strong>.<br>• <strong>Raccourci de lecture :</strong> Toute note écrite en clé de Fa se lit <strong>deux noms de notes (une tierce) plus haut</strong> que si elle était en clé de Sol (ex. la position d’un <em>Do</em> en clé de Sol devient un <em>Mi</em> en clé de Fa !).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Clé d’Ut 3 (Clé d’alto) • Le Do central au milieu</strong>
              <span>La pointe centrale de la clé indique exactement la 3e ligne (ligne du milieu) = le <strong>Do4 (Do serrure)</strong>.</span>
            </div>
          </div>
        </div>

        <h3>3. Cordes à vide : Guitare, Basse, Violon, Alto, Violoncelle &amp; Ukulélé</h3>
        <p>
          De la corde la plus grave (la plus épaisse) à la plus aiguë (la plus fine) :
        </p>
        <ul class="article-steps-list">
          <li><strong>Guitare (6 cordes : Mi – La – Ré – Sol – Si – Mi / E – A – D – G – B – E) :</strong> <em>« <strong>M</strong>on <strong>L</strong>apin <strong>R</strong>egarde <strong>S</strong>ouvent <strong>S</strong>a <strong>M</strong>ontre »</em> (ou en lettres internationales : <em>« <strong>E</strong>lle <strong>A</strong> <strong>D</strong>u <strong>G</strong>rand <strong>B</strong>onheur <strong>E</strong>nfin »</em>).</li>
          <li><strong>Basse &amp; Contrebasse (4 cordes : Mi – La – Ré – Sol) :</strong> Les quatre cordes graves de la guitare une octave plus bas, accordées en quartes justes.</li>
          <li><strong>Violon (4 cordes : Sol – Ré – La – Mi) :</strong> Quatre quintes justes montantes (comme le début de l’ordre des dièses après Fa et Do !).</li>
          <li><strong>Alto &amp; Violoncelle (4 cordes : Do – Sol – Ré – La) :</strong> Quatre quintes justes montantes à partir de Do.</li>
          <li><strong>Ukulélé (Sol – Do – Mi – La / G – C – E – A) :</strong> Accord standard en Do avec la 4e corde (Sol) aiguë.</li>
        </ul>

        <h3>4. Chansons-repères pour reconnaître les intervalles à l’oreille</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Seconde mineure (1 DT) &amp; Seconde majeure (2 DT)</strong>
              <span>• <strong>2de mineure :</strong> <em>Les Dents de la mer (Jaws)</em> en montant / <em>La Lettre à Élise</em> en descendant.<br>• <strong>2de majeure :</strong> <em>Frère Jacques</em> (les deux premières notes : Do–Ré) ou <em>Joyeux Anniversaire</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ 2de min.</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tierce mineure (3 DT) &amp; Tierce majeure (4 DT)</strong>
              <span>• <strong>3ce mineure :</strong> <em>Greensleeves</em> ou <em>Berceuse de Brahms</em> en montant / <em>Le coucou</em> ou <em>Hey Jude</em> en descendant.<br>• <strong>3ce majeure :</strong> <em>Oh When the Saints</em> en montant / <em>Summertime</em> en descendant.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ 3ce maj.</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Quarte juste (5 DT) &amp; Triton (6 DT)</strong>
              <span>• <strong>Quarte juste :</strong> <em>La Marseillaise (« Allons en-fants »)</em> ou la <em>Marche nuptiale</em> (Wagner).<br>• <strong>Triton (4te aug. / 5te dim.) :</strong> <em>Les Simpson</em> ou <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Triton</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Quinte juste (7 DT), Sixte majeure (9 DT) &amp; Octave (12 DT)</strong>
              <span>• <strong>Quinte juste :</strong> <em>Star Wars</em> ou <em>Ah ! vous dirai-je, maman (Do → Sol)</em>.<br>• <strong>Sixte majeure :</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Octave :</strong> <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ Quinte</button>
          </div>
        </div>

        <h3>5. Modes, triades &amp; onomatopées rythmiques</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>Les 7 modes et leur note caractéristique</h5>
            <p>
              Sur les touches blanches de <strong>Do à Si</strong> :<br>
              <strong>Ionien (Do) – Dorien (Ré) – Phrygien (Mi) – Lydien (Fa) – Mixolydien (Sol) – Éolien (La) – Locrien (Si)</strong>.<br>
              <strong>Repères auditifs immédiats :</strong><br>
              • Majeur + <strong>♯4</strong> lumineuse = <strong>Lydien</strong><br>
              • Majeur + <strong>♭7</strong> blues/rock = <strong>Mixolydien</strong><br>
              • Mineur + <strong>♮6</strong> claire = <strong>Dorien</strong><br>
              • Mineur + <strong>♭2</strong> espagnole = <strong>Phrygien</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Mots rythmiques &amp; formules des accords</h5>
            <p>
              <strong>Parler le rythme avant de le compter :</strong><br>
              • Noire (♩) : <em>« Pas »</em> / <em>« Noir »</em><br>
              • Deux croches (♪♪) : <em>« Ca-fé »</em> / <em>« Cour-ir »</em><br>
              • Triolet (3 par temps) : <em>« A-na-nas »</em> / <em>« Tri-o-let »</em><br>
              • Quatre doubles (4 par temps) : <em>« Cho-co-la-té »</em><br>
              <strong>Recette des triades (demi-tons) :</strong><br>
              • <strong>Majeur = 4 + 3</strong> • <strong>Mineur = 3 + 4</strong><br>
              • <strong>Diminué = 3 + 3</strong> • <strong>Augmenté = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `,
    es: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Trucos &amp; memoria</span>
        <h2>Reglas mnemotécnicas: recordar el solfeo sin esfuerzo</h2>
        <p class="article-lead">
          ¿Por qué recordamos una canción infantil o una imagen divertida en diez segundos, mientras que una lista abstracta se borra en cinco minutos? A nuestra memoria le encantan <strong>el ritmo de las palabras, las historias y las referencias visuales</strong>. Aquí tienes las fórmulas mnemotécnicas imprescindibles del solfeo en español.
        </p>

        <h3>1. Orden de sostenidos y bemoles, y lectura instantánea de la armadura</h3>
        <p>
          En el solfeo en español, el orden de los siete sostenidos y el de los siete bemoles se aprenden como dos versos rítmicos exactamente inversos el uno del otro:
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Orden de los 7 sostenidos (♯): Fa – Do – Sol – Re – La – Mi – Si</h5>
            <p>
              Se recita en dos grupos rítmicos:<br>
              <strong>«Fa – Do – Sol / Re – La – Mi – Si»</strong><br>
              Tonalidades mayores en el sentido de las agujas del reloj a partir de Do (0): <strong>Sol</strong> (1♯), <strong>Re</strong> (2♯), <strong>La</strong> (3♯), <strong>Mi</strong> (4♯), <strong>Si</strong> (5♯), <strong>Fa♯</strong> (6♯).
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Orden de los 7 bemoles (♭): Si – Mi – La – Re – Sol – Do – Fa</h5>
            <p>
              Es el orden de los sostenidos leído <strong>al revés</strong>:<br>
              <strong>«Si – Mi – La – Re / Sol – Do – Fa»</strong><br>
              (Truco: piensa en <em>«<strong>Fa</strong>, <strong>Do</strong>, <strong>Sol</strong>, <strong>Re</strong>…»</em> y simplemente dale la vuelta a la cinta).<br>
              Tonalidades mayores: <strong>Fa</strong> (1♭), <strong>Si♭</strong> (2♭), <strong>Mi♭</strong> (3♭), <strong>La♭</strong> (4♭), <strong>Re♭</strong> (5♭), <strong>Sol♭</strong> (6♭).
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Dos trucos infalibles para encontrar la tonalidad mayor de la armadura</h4>
          <ul class="article-steps-list">
            <li><strong>Con sostenidos (♯):</strong> El <em>último sostenido</em> es siempre la <strong>sensible (7.º grado)</strong>. ¡Sube simplemente <strong>un semitono</strong> y tendrás la tonalidad mayor! (Ejemplo: último sostenido = <em>Do♯</em> → un semitono más arriba = <strong>Re mayor</strong>).</li>
            <li><strong>Con bemoles (♭):</strong> ¡El <em>penúltimo bemol</em> lleva directamente el nombre de la tonalidad mayor! (Ejemplo: 3 bemoles = Si♭, <strong>Mi♭</strong>, La♭ → <strong>Mi♭ mayor</strong>. Solo 1♭ = <strong>Fa mayor</strong> hay que recordarlo aparte).</li>
            <li><strong>Encontrar el relativo menor:</strong> Baja <strong>una tercera menor (3 semitonos)</strong> desde la tónica mayor (Do mayor → La menor, Sol mayor → Mi menor).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Abrir el círculo de quintas interactivo</button>
        </div>

        <h3>2. Referencias en el pentagrama: clave de Sol, clave de Fa y clave de Do</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Clave de Sol (2.ª línea) • Espacios y líneas</strong>
              <span>• El rizo central rodea la 2.ª línea: <strong>Sol4</strong>.<br>• Los 4 espacios de abajo arriba: <strong>Fa – La – Do – Mi</strong> (la palabra <strong>«FACE»</strong> en notación internacional F–A–C–E).<br>• Las 5 líneas en terceras ascendentes: <strong>Mi – Sol – Si – Re – Fa</strong>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Clave de Fa (4.ª línea) • El truco del desplazamiento de una tercera</strong>
              <span>• Los dos puntos rodean la 4.ª línea: <strong>Fa3</strong>.<br>• <strong>Atajo de lectura:</strong> Toda nota escrita en clave de Fa se lee <strong>dos nombres de nota (una tercera) más arriba</strong> que si estuviera en clave de Sol (p. ej., la posición de un <em>Do</em> en clave de Sol se convierte en un <em>Mi</em> en clave de Fa).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Clave de Do en 3.ª (clave de contralto) • El Do central en el medio</strong>
              <span>La punta central de la clave señala exactamente la 3.ª línea (la del medio) = el <strong>Do4 (Do central)</strong>.</span>
            </div>
          </div>
        </div>

        <h3>3. Cuerdas al aire: guitarra, bajo, violín, viola, violonchelo &amp; ukelele</h3>
        <p>
          De la cuerda más grave (la más gruesa) a la más aguda (la más fina):
        </p>
        <ul class="article-steps-list">
          <li><strong>Guitarra (6 cuerdas: Mi – La – Re – Sol – Si – Mi / E – A – D – G – B – E):</strong> <em>«<strong>M</strong>ientras <strong>L</strong>as <strong>R</strong>anas <strong>S</strong>altan <strong>S</strong>in <strong>M</strong>iedo»</em> (o con letras internacionales: <em>«<strong>E</strong>ddie <strong>A</strong>te <strong>D</strong>ynamite, <strong>G</strong>ood <strong>B</strong>ye <strong>E</strong>ddie»</em>).</li>
          <li><strong>Bajo &amp; contrabajo (4 cuerdas: Mi – La – Re – Sol):</strong> Las cuatro cuerdas graves de la guitarra una octava más abajo, afinadas en cuartas justas.</li>
          <li><strong>Violín (4 cuerdas: Sol – Re – La – Mi):</strong> Cuatro quintas justas ascendentes (¡como el comienzo del orden de los sostenidos tras Fa y Do!).</li>
          <li><strong>Viola &amp; violonchelo (4 cuerdas: Do – Sol – Re – La):</strong> Cuatro quintas justas ascendentes a partir de Do.</li>
          <li><strong>Ukelele (Sol – Do – Mi – La / G – C – E – A):</strong> Afinación estándar en Do con la 4.ª cuerda (Sol) aguda.</li>
        </ul>

        <h3>4. Canciones de referencia para reconocer intervalos de oído</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Segunda menor (1 st) &amp; segunda mayor (2 st)</strong>
              <span>• <strong>2.ª menor:</strong> <em>Tiburón (Jaws)</em> ascendente / <em>Para Elisa</em> descendente.<br>• <strong>2.ª mayor:</strong> <em>Martinillo</em> (las dos primeras notas: Do–Re) o <em>Cumpleaños feliz</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ 2.ª men.</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tercera menor (3 st) &amp; tercera mayor (4 st)</strong>
              <span>• <strong>3.ª menor:</strong> <em>Greensleeves</em> o la <em>Canción de cuna de Brahms</em> ascendente / <em>El cucú</em> o <em>Hey Jude</em> descendente.<br>• <strong>3.ª mayor:</strong> <em>Oh When the Saints</em> ascendente / <em>Summertime</em> descendente.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ 3.ª may.</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Cuarta justa (5 st) &amp; tritono (6 st)</strong>
              <span>• <strong>Cuarta justa:</strong> <em>La Marsellesa («Allons en-fants»)</em> o la <em>Marcha nupcial</em> (Wagner).<br>• <strong>Tritono (4.ª aum. / 5.ª dism.):</strong> <em>Los Simpson</em> o <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Tritono</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Quinta justa (7 st), sexta mayor (9 st) &amp; octava (12 st)</strong>
              <span>• <strong>Quinta justa:</strong> <em>Star Wars</em> o <em>Estrellita, ¿dónde estás? (Do → Sol)</em>.<br>• <strong>Sexta mayor:</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Octava:</strong> <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ Quinta</button>
          </div>
        </div>

        <h3>5. Modos, tríadas &amp; sílabas rítmicas</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>Los 7 modos y su nota característica</h5>
            <p>
              Sobre las teclas blancas de <strong>Do a Si</strong>:<br>
              <strong>Jónico (Do) – Dórico (Re) – Frigio (Mi) – Lidio (Fa) – Mixolidio (Sol) – Eólico (La) – Locrio (Si)</strong>.<br>
              <strong>Referencias auditivas inmediatas:</strong><br>
              • Mayor + <strong>♯4</strong> luminosa = <strong>Lidio</strong><br>
              • Mayor + <strong>♭7</strong> blues/rock = <strong>Mixolidio</strong><br>
              • Menor + <strong>♮6</strong> clara = <strong>Dórico</strong><br>
              • Menor + <strong>♭2</strong> flamenca = <strong>Frigio</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Palabras rítmicas &amp; fórmulas de los acordes</h5>
            <p>
              <strong>Decir el ritmo antes de contarlo:</strong><br>
              • Negra (♩): <em>«Pan»</em> / <em>«Ta»</em><br>
              • Dos corcheas (♪♪): <em>«Ca-sa»</em> / <em>«Ti-ti»</em><br>
              • Tresillo (3 por tiempo): <em>«Plá-ta-no»</em> / <em>«Tre-si-llo»</em><br>
              • Cuatro semicorcheas (4 por tiempo): <em>«Cho-co-la-te»</em><br>
              <strong>Receta de las tríadas (semitonos):</strong><br>
              • <strong>Mayor = 4 + 3</strong> • <strong>Menor = 3 + 4</strong><br>
              • <strong>Disminuida = 3 + 3</strong> • <strong>Aumentada = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `,
    it: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Trucchi &amp; memoria</span>
        <h2>Regole mnemoniche: ricordare la teoria musicale senza sforzo</h2>
        <p class="article-lead">
          Perché ricordiamo una filastrocca o un’immagine buffa in dieci secondi, mentre una lista astratta svanisce in cinque minuti? La nostra memoria adora <strong>il ritmo delle parole, le storie e gli appigli visivi</strong>. Ecco le formule mnemoniche essenziali del solfeggio in italiano.
        </p>

        <h3>1. Ordine dei diesis e dei bemolli e lettura immediata dell’armatura di chiave</h3>
        <p>
          Nel solfeggio italiano, l’ordine dei sette diesis e quello dei sette bemolli si imparano come due filastrocche ritmiche esattamente speculari l’una all’altra:
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Ordine dei 7 diesis (♯): Fa – Do – Sol – Re – La – Mi – Si</h5>
            <p>
              Si recita in due gruppi ritmici:<br>
              <strong>«Fa – Do – Sol / Re – La – Mi – Si»</strong><br>
              Tonalità maggiori in senso orario a partire dal Do (0): <strong>Sol</strong> (1♯), <strong>Re</strong> (2♯), <strong>La</strong> (3♯), <strong>Mi</strong> (4♯), <strong>Si</strong> (5♯), <strong>Fa♯</strong> (6♯).
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Ordine dei 7 bemolli (♭): Si – Mi – La – Re – Sol – Do – Fa</h5>
            <p>
              È l’ordine dei diesis letto <strong>al contrario</strong>:<br>
              <strong>«Si – Mi – La – Re / Sol – Do – Fa»</strong><br>
              (Trucco: pensa a <em>«<strong>Fa</strong>, <strong>Do</strong>, <strong>Sol</strong>, <strong>Re</strong>…»</em> e riavvolgi semplicemente il nastro).<br>
              Tonalità maggiori: <strong>Fa</strong> (1♭), <strong>Si♭</strong> (2♭), <strong>Mi♭</strong> (3♭), <strong>La♭</strong> (4♭), <strong>Re♭</strong> (5♭), <strong>Sol♭</strong> (6♭).
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Due trucchi infallibili per trovare la tonalità maggiore dall’armatura</h4>
          <ul class="article-steps-list">
            <li><strong>Con i diesis (♯):</strong> L’<em>ultimo diesis</em> è sempre la <strong>sensibile (7° grado)</strong>. Sali semplicemente di <strong>un semitono</strong> e ottieni la tonalità maggiore! (Esempio: ultimo diesis = <em>Do♯</em> → un semitono sopra = <strong>Re maggiore</strong>).</li>
            <li><strong>Con i bemolli (♭):</strong> Il <em>penultimo bemolle</em> dà direttamente il nome della tonalità maggiore! (Esempio: 3 bemolli = Si♭, <strong>Mi♭</strong>, La♭ → <strong>Mi♭ maggiore</strong>. Solo 1♭ = <strong>Fa maggiore</strong> va ricordato a parte).</li>
            <li><strong>Trovare la relativa minore:</strong> Scendi di <strong>una terza minore (3 semitoni)</strong> dalla tonica maggiore (Do maggiore → La minore, Sol maggiore → Mi minore).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Apri il circolo delle quinte interattivo</button>
        </div>

        <h3>2. Punti di riferimento sul pentagramma: chiave di violino, chiave di basso e chiave di contralto</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Chiave di violino / Sol (2ª riga) • Spazi e righe</strong>
              <span>• Il ricciolo centrale circonda la 2ª riga: <strong>Sol4</strong>.<br>• I 4 spazi dal basso verso l’alto: <strong>Fa – La – Do – Mi</strong> (la parola inglese <strong>«FACE»</strong> in notazione internazionale F–A–C–E).<br>• Le 5 righe per terze ascendenti: <strong>Mi – Sol – Si – Re – Fa</strong>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Chiave di basso / Fa (4ª riga) • Il trucco dello spostamento di terza</strong>
              <span>• I due punti circondano la 4ª riga: <strong>Fa3</strong>.<br>• <strong>Scorciatoia di lettura:</strong> Ogni nota scritta in chiave di basso si legge <strong>due nomi di nota (una terza) più in alto</strong> rispetto alla chiave di violino (es. la posizione di un <em>Do</em> in chiave di violino diventa un <em>Mi</em> in chiave di basso).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Chiave di contralto / Do sulla 3ª riga • Il Do centrale nel mezzo</strong>
              <span>La punta centrale della chiave indica esattamente la 3ª riga (quella di mezzo) = il <strong>Do4 (Do centrale)</strong>.</span>
            </div>
          </div>
        </div>

        <h3>3. Corde a vuoto: chitarra, basso, violino, viola, violoncello &amp; ukulele</h3>
        <p>
          Dalla corda più grave (la più spessa) alla più acuta (la più sottile):
        </p>
        <ul class="article-steps-list">
          <li><strong>Chitarra (6 corde: Mi – La – Re – Sol – Si – Mi / E – A – D – G – B – E):</strong> <em>«<strong>M</strong>olti <strong>L</strong>eoni <strong>R</strong>uggiscono <strong>S</strong>empre <strong>S</strong>ulla <strong>M</strong>ontagna»</em> (o con le lettere internazionali: <em>«<strong>E</strong>ddie <strong>A</strong>te <strong>D</strong>ynamite, <strong>G</strong>ood <strong>B</strong>ye <strong>E</strong>ddie»</em>).</li>
          <li><strong>Basso &amp; contrabbasso (4 corde: Mi – La – Re – Sol):</strong> Le quattro corde gravi della chitarra un’ottava sotto, accordate per quarte giuste.</li>
          <li><strong>Violino (4 corde: Sol – Re – La – Mi):</strong> Quattro quinte giuste ascendenti (come l’inizio dell’ordine dei diesis dopo Fa e Do!).</li>
          <li><strong>Viola &amp; violoncello (4 corde: Do – Sol – Re – La):</strong> Quattro quinte giuste ascendenti a partire dal Do.</li>
          <li><strong>Ukulele (Sol – Do – Mi – La / G – C – E – A):</strong> Accordatura standard in Do con la 4ª corda (Sol) acuta.</li>
        </ul>

        <h3>4. Canzoni di riferimento per riconoscere gli intervalli a orecchio</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Seconda minore (1 st) &amp; seconda maggiore (2 st)</strong>
              <span>• <strong>2ª minore:</strong> <em>Jaws (Lo squalo)</em> ascendente / <em>Per Elisa (Für Elise)</em> discendente.<br>• <strong>2ª maggiore:</strong> <em>Fra Martino</em> (le prime due note: Do–Re) o <em>Tanti auguri a te</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ 2ª min.</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Terza minore (3 st) &amp; terza maggiore (4 st)</strong>
              <span>• <strong>3ª minore:</strong> <em>Greensleeves</em> o la <em>Ninna nanna di Brahms</em> ascendente / <em>Il cuculo</em> o <em>Hey Jude</em> discendente.<br>• <strong>3ª maggiore:</strong> <em>Oh When the Saints</em> ascendente / <em>Summertime</em> discendente.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ 3ª magg.</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Quarta giusta (5 st) &amp; tritono (6 st)</strong>
              <span>• <strong>Quarta giusta:</strong> <em>La Marsigliese («Allons en-fants»)</em> o la <em>Marcia nuziale</em> (Wagner).<br>• <strong>Tritono (4ª aum. / 5ª dim.):</strong> <em>I Simpson</em> o <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Tritono</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Quinta giusta (7 st), sesta maggiore (9 st) &amp; ottava (12 st)</strong>
              <span>• <strong>Quinta giusta:</strong> <em>Star Wars</em> o <em>Twinkle, Twinkle, Little Star (Do → Sol)</em>.<br>• <strong>Sesta maggiore:</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Ottava:</strong> <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ Quinta</button>
          </div>
        </div>

        <h3>5. Modi, triadi &amp; sillabe ritmiche</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>I 7 modi e la loro nota caratteristica</h5>
            <p>
              Sui tasti bianchi da <strong>Do a Si</strong>:<br>
              <strong>Ionico (Do) – Dorico (Re) – Frigio (Mi) – Lidio (Fa) – Misolidio (Sol) – Eolio (La) – Locrio (Si)</strong>.<br>
              <strong>Riferimenti uditivi immediati:</strong><br>
              • Maggiore + <strong>♯4</strong> luminosa = <strong>Lidio</strong><br>
              • Maggiore + <strong>♭7</strong> blues/rock = <strong>Misolidio</strong><br>
              • Minore + <strong>♮6</strong> chiara = <strong>Dorico</strong><br>
              • Minore + <strong>♭2</strong> flamenca = <strong>Frigio</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Parole ritmiche &amp; formule degli accordi</h5>
            <p>
              <strong>Dire il ritmo prima di contarlo:</strong><br>
              • Semiminima (♩): <em>«Pan»</em> / <em>«Ta»</em><br>
              • Due crome (♪♪): <em>«Ca-sa»</em> / <em>«Ti-ti»</em><br>
              • Terzina (3 per battito): <em>«Mu-si-ca»</em> / <em>«Ter-zi-na»</em><br>
              • Quattro semicrome (4 per battito): <em>«Cioc-co-la-to»</em><br>
              <strong>Ricetta delle triadi (semitoni):</strong><br>
              • <strong>Maggiore = 4 + 3</strong> • <strong>Minore = 3 + 4</strong><br>
              • <strong>Diminuita = 3 + 3</strong> • <strong>Aumentata = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `,
    nl: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Geheugensteuntjes &amp; Praktijk</span>
        <h2>Muzikale ezelsbruggetjes die je nooit meer vergeet</h2>
        <p class="article-lead">
          Waarom onthouden we een grappig zinnetje over koeien die gras eten of een aap zonder banaan binnen tien seconden — terwijl losse rijtjes nootletters na vijf minuten alweer vervagen? Het menselijk brein is gemaakt voor <strong>levendige beelden, verhalen, rijm en ritme</strong>. Hier vind je de bekendste Nederlandse muzikale ezelsbruggetjes in één compleet overzicht.
        </p>

        <h3>1. Kwintencirkel &amp; volgorde van kruisen en mollen</h3>
        <p>
          Kruisen (<strong>♯</strong>) en mollen (<strong>♭</strong>) verschijnen op de notenbalk altijd in exact dezelfde volgorde — en die twee reeksen zijn elkaars spiegelbeeld:
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Volgorde van kruisen (♯): F – C – G – D – A – E – B</h5>
            <p>
              <strong>“<u>F</u>rederik <u>C</u>arel <u>G</u>eeft <u>D</u>e <u>A</u>ap <u>E</u>en <u>B</u>anaan”</strong><br>
              <em>Alternatief:</em> “<strong>F</strong>linke <strong>C</strong>lowns <strong>G</strong>aan <strong>D</strong>ansend <strong>A</strong>lle <strong>E</strong>inden <strong>B</strong>innen”.<br>
              Majeurtoonsoorten met de klok mee vanaf C (0): <strong>G</strong> (1♯), <strong>D</strong> (2♯), <strong>A</strong> (3♯), <strong>E</strong> (4♯), <strong>B</strong> (5♯), <strong>Fis</strong> (6♯).
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Volgorde van mollen (♭): B – E – A – D – G – C – F</h5>
            <p>
              <strong>“<u>B</u>erend <u>E</u>et <u>A</u>lle <u>D</u>agen <u>G</u>raag <u>C</u>hinese <u>F</u>riet”</strong><br>
              <em>Korte truc:</em> Het Engelse woord <strong><u>BEAD</u></strong> + <strong><u>G</u></strong>eef <strong><u>C</u></strong>lowns <strong><u>F</u></strong>riet!<br>
              Majeurtoonsoorten tegen de klok in: <strong>F</strong> (1♭), <strong>Bes</strong> (2♭), <strong>Es</strong> (3♭), <strong>As</strong> (4♭), <strong>Des</strong> (5♭), <strong>Ges</strong> (6♭).
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Twee snelle trucs om de toonsoort meteen af te lezen</h4>
          <ul class="article-steps-list">
            <li><strong>Bij kruisen (♯):</strong> Het <em>laatste kruis rechts</em> is altijd de <strong>leidtoon (7e trap)</strong>. Ga <strong>één halve toon omhoog</strong> om de majeurtoonsoort te vinden! (Voorbeeld: laatste kruis is <em>Cis</em> → één halve toon hoger = <strong>D-majeur</strong>).</li>
            <li><strong>Bij mollen (♭):</strong> De <em>voorlaatste mol</em> noemt direct de majeurtoonsoort! (Voorbeeld: 3 mollen = Bes, <strong>Es</strong>, As → <strong>Es-majeur</strong>. Alleen 1♭ = <strong>F-majeur</strong> staat op zichzelf).</li>
            <li><strong>Parallelle mineurtoonsoort:</strong> Daal <strong>3 halve tonen (een kleine terts) omlaag</strong> vanaf de majeur-grondtoon (C-majeur → A-mineur, G-majeur → E-mineur).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Open de interactieve kwintencirkel</button>
        </div>

        <h3>2. Lijnen &amp; tussenruimtes (viool-, bas- en altsleutel)</h3>
        <p>
          Lees ezelsbruggetjes voor de notenbalk altijd <strong>van de onderste lijn/ruimte naar boven</strong>:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Vioolsleutel • 4 tussenruimtes: F – A – C – E</strong>
              <span>Vormt het Engelse woord <strong>“FACE”</strong> (gezicht) precies in de tussenruimtes!</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Vioolsleutel • 5 lijnen: E – G – B – D – F</strong>
              <span><em>“<strong>E</strong>en <strong>G</strong>oede <strong>B</strong>oer <strong>D</strong>rinkt <strong>F</strong>link”</em> (of <em>“<strong>E</strong>erst <strong>G</strong>even, <strong>B</strong>eter <strong>D</strong>an <strong>F</strong>oppen”</em>).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Bassleutel • 5 lijnen: G – B – D – F – A</strong>
              <span><em>“<strong>G</strong>rote <strong>B</strong>omen <strong>D</strong>ragen <strong>F</strong>risse <strong>A</strong>ppels”</em> (of <em>“<strong>G</strong>oed <strong>B</strong>egonnen <strong>D</strong>oet <strong>F</strong>link <strong>A</strong>anpakken”</em>).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Bassleutel • 4 tussenruimtes: A – C – E – G</strong>
              <span><em>“<strong>A</strong>lle <strong>C</strong>lowns <strong>E</strong>ten <strong>G</strong>roente”</em> (of <em>“<strong>A</strong>lle <strong>C</strong>ello’s <strong>E</strong>ten <strong>G</strong>ras”</em>).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>De 3 sleutel-ankerpunten (G-, F- en C-sleutel)</strong>
              <span>• <strong>Viool = G-sleutel:</strong> De binnenste krul draait om lijn 2 (<strong>G4</strong>).<br>• <strong>Bas = F-sleutel:</strong> De twee stippen staan aan weerszijden van lijn 4 (<strong>F3</strong>).<br>• <strong>Alt = C-sleutel:</strong> Het midden wijst recht naar lijn 3 = de <strong>centrale C (C4)</strong>!</span>
            </div>
          </div>
        </div>

        <h3>3. Losse snaren op gitaar, bas, strijkers &amp; ukelele</h3>
        <p>
          Alle snaar-ezelsbruggetjes lees je <strong>van de laagste (dikste) naar de hoogste (dunste) snaar</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>Gitaar (6 snaren: E – A – D – G – B – E):</strong> <em>“<strong>E</strong>en <strong>A</strong>ap <strong>D</strong>ie <strong>G</strong>een <strong>B</strong>ananen <strong>E</strong>et”</em> (of <em>“<strong>E</strong>et <strong>A</strong>lle <strong>D</strong>agen <strong>G</strong>rote <strong>B</strong>orden <strong>E</strong>rwtensoep”</em>).</li>
          <li><strong>Basgitaar &amp; contrabas (4 snaren: E – A – D – G):</strong> <em>“<strong>E</strong>en <strong>A</strong>ap <strong>D</strong>ie <strong>G</strong>eeuwt”</em> — een octaaf lager dan de vier laagste gitaarsnaren, gestemd in reine kwarten.</li>
          <li><strong>Viool (4 snaren: G – D – A – E):</strong> <em>“<strong>G</strong>roene <strong>D</strong>raken <strong>A</strong>ten <strong>E</strong>rwtjes”</em> — gestemd in stijgende reine kwinten!</li>
          <li><strong>Altviool &amp; cello (4 snaren: C – G – D – A):</strong> <em>“<strong>C</strong>esar <strong>G</strong>ing <strong>D</strong>oor <strong>A</strong>frika”</em> — stijgende reine kwinten vanaf C.</li>
          <li><strong>Ukelele (G – C – E – A):</strong> <em>“<strong>G</strong>oede <strong>C</strong>lowns <strong>E</strong>ten <strong>A</strong>ltijd”</em> — vanouds op gehoor gecontroleerd met het wijsje <em>“My Dog Has Fleas”</em>! Uitzondering op de regel: de G-snaar is hoog gestemd, de laagste snaar is C.</li>
        </ul>

        <h3>4. Interval-herkenningsliedjes (met live audio)</h3>
        <p>
          Koppel elke interval-sprong aan het begin van een liedje dat je al uit je hoofd kent:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Kleine secunde (1 HT) &amp; Grote secunde (2 HT)</strong>
              <span>• <strong>Kleine secunde:</strong> <em>Jaws (thema)</em> stijgend / <em>Für Elise</em> dalend.<br>• <strong>Grote secunde:</strong> <em>Happy Birthday</em> (noten 2→3) of <em>Vader Jacob</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ k2</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Kleine terts (3 HT) &amp; Grote terts (4 HT)</strong>
              <span>• <strong>Kleine terts:</strong> <em>Greensleeves</em> stijgend / <em>Hey Jude</em> dalend.<br>• <strong>Grote terts:</strong> <em>Oh When the Saints</em> stijgend / <em>Summertime</em> dalend.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ g3</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Reine kwart (5 HT) &amp; Tritonus (6 HT)</strong>
              <span>• <strong>Reine kwart:</strong> <em>Bruidsmars (Here Comes the Bride)</em> of <em>Amazing Grace</em>.<br>• <strong>Tritonus (overm. 4 / verm. 5):</strong> <em>The Simpsons (“The Simp-sons”)</em> of <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Tritonus</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Reine kwint (7 HT), Grote sext (9 HT) &amp; Rein octaaf (12 HT)</strong>
              <span>• <strong>Reine kwint:</strong> <em>Star Wars (hoofdthema)</em> of <em>Altijd is Kortjakje ziek</em> (van “Altijd” naar “is”).<br>• <strong>Grote sext:</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Rein octaaf:</strong> <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ r5</button>
          </div>
        </div>

        <h3>5. Kerktoonladders, drieklanken &amp; ritme-woorden</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>De 7 kerktoonladders op volgorde (witte toetsen C t/m B)</h5>
            <p>
              <strong><u>I</u>onisch – <u>D</u>orisch – <u>F</u>rygisch – <u>L</u>ydisch – <u>M</u>ixolydisch – <u>E</u>olisch – <u>L</u>okrisch</strong><br>
              Zinnetje: <em>“<strong>I</strong>edere <strong>D</strong>ag <strong>F</strong>ietst <strong>L</strong>ukas <strong>M</strong>et <strong>E</strong>en <strong>L</strong>ach”</em>.<br>
              <strong>Herkennen aan de karaktertoon:</strong><br>
              • Majeur + heldere <strong>♯4</strong> = <strong>Lydisch</strong><br>
              • Majeur + bluesy <strong>♭7</strong> = <strong>Mixolydisch</strong><br>
              • Mineur + lichte <strong>♮6</strong> = <strong>Dorisch</strong><br>
              • Mineur + exotische <strong>♭2</strong> = <strong>Frygisch</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Ritme-woorden &amp; drieklank-formules</h5>
            <p>
              <strong>Spreek onderverdelingen hardop uit:</strong><br>
              • Kwartnoot (♩): <em>“Taart”</em> / <em>“Stap”</em><br>
              • Achtste paar (♪♪): <em>“Ap-pel”</em> / <em>“Lo-pen”</em><br>
              • Achtste triool (3 per tel): <em>“A-na-nas”</em> / <em>“Ko-ko-noot”</em><br>
              • Vier zestienden (4 per tel): <em>“Cho-co-la-de”</em> / <em>“A-vo-ca-do”</em><br>
              <strong>Drieklank-recept in halve tonen:</strong><br>
              • <strong>Majeur = 4 + 3</strong> • <strong>Mineur = 3 + 4</strong><br>
              • <strong>Verminderd = 3 + 3</strong> • <strong>Overmatig = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `,
    da: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Huskeregler &amp; praksis</span>
        <h2>Musikalske huskeregler som sidder livet ud</h2>
        <p class="article-lead">
          En remse kan gøre det lettere at huske en rækkefølge. Prøv først at sige den højt. Brug så <strong>det første bogstav i hvert ord</strong> til at finde tonerne. Spil dem, og prøv igen uden remsen.
        </p>

        <h3>1. Kvintcirklen &amp; rækkefølgen på kryds og b’er</h3>
        <p>
          De faste krydser (<strong>♯</strong>) og b’er (<strong>♭</strong>) står altid i samme rækkefølge. Læs den ene række bagfra, så får du den anden.
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Rækkefølgen på kryds (♯): F – C – G – D – A – E – H</h5>
            <p>
              <strong>»<u>F</u>em <u>C</u>yklister <u>G</u>emmer <u>D</u>eres <u>A</u>ppelsiner <u>E</u>fter <u>H</u>åndbold«</strong><br>
              <em>En anden remse</em> »<strong>F</strong>ire <strong>C</strong>ellister <strong>G</strong>av <strong>D</strong>en <strong>A</strong>lt <strong>E</strong>fter <strong>H</strong>østen«.<br>
              Durtonearter med klokken fra C (0): <strong>G</strong> (1♯), <strong>D</strong> (2♯), <strong>A</strong> (3♯), <strong>E</strong> (4♯), <strong>H</strong> (5♯), <strong>Fis</strong> (6♯).
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Rækkefølgen på b’er (♭): H/B – E – A – D – G – C – F</h5>
            <p>
              <strong>»<u>B</u>jørnen <u>E</u>lsker <u>A</u>t <u>D</u>anse <u>G</u>ennem <u>C</u>irklens <u>F</u>elter«</strong><br>
              <em>Husk</em> Første b sænker <strong><u>H</u></strong> til <strong><u>B</u></strong>. De næste sænker <strong><u>E</u></strong> til es og <strong><u>A</u></strong> til as.<br>
              Durtonearter mod klokken: <strong>F</strong> (1♭), <strong>B</strong> (2♭), <strong>Es</strong> (3♭), <strong>As</strong> (4♭), <strong>Des</strong> (5♭), <strong>Ges</strong> (6♭).
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>To lynhurtige genveje for at læse fortegn</h4>
          <ul class="article-steps-list">
            <li><strong>Krydser</strong> Find det <em>sidste kryds</em>. Tonen med dette kryds er <strong>ledetonen i dur</strong>. Gå <strong>en halvtone op</strong> for at finde grundtonen. Fra <em>cis</em> kommer du til d i <strong>d-dur</strong>.</li>
            <li><strong>B’er</strong> Find det <em>næstsidste b</em>. Med tre b’er er tonerne b, <strong>es</strong> og as. Durtonearten er altså <strong>es-dur</strong>. Er der kun ét b, er durtonearten <strong>f-dur</strong>.</li>
            <li><strong>Parallelmol:</strong> Gå <strong>3 halvtoner (en lille terts) ned</strong> fra durgrundtonen (c-dur → a-mol, g-dur → e-mol).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Åbn den interaktive kvintcirkel</button>
        </div>

        <h3>2. Nodelinjer &amp; mellemrum (diskant-, bas- og altnøgle)</h3>
        <p>
          Læs altid huskereglerne for nodelinjerne <strong>nedenfra og op</strong>:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>G-nøgle • 4 mellemrum: F – A – C – E</strong>
              <span>Læs det engelske ord <strong>»FACE«</strong> i mellemrummene (»Face in the space!«).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>G-nøgle • 5 linjer: E – G – H – D – F</strong>
              <span><em>»<strong>E</strong>n <strong>G</strong>lad <strong>H</strong>und <strong>D</strong>anser <strong>F</strong>oxtrot«</em> (med internationalt B kan du bruge <em>»<strong>E</strong>very <strong>G</strong>ood <strong>B</strong>oy <strong>D</strong>oes <strong>F</strong>ine«</em>).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>F-nøgle • 5 linjer: G – H – D – F – A</strong>
              <span><em>»<strong>G</strong>lade <strong>H</strong>unde <strong>D</strong>anser <strong>F</strong>or <strong>A</strong>lle«</em> eller <em>»<strong>G</strong>amle <strong>H</strong>este <strong>D</strong>rømmer <strong>F</strong>ør <strong>A</strong>ften«</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>F-nøgle • 4 mellemrum: A – C – E – G</strong>
              <span><em>»<strong>A</strong>lle <strong>C</strong>ellister <strong>E</strong>lsker <strong>G</strong>rød«</em> (eller engelsk: <em>»<strong>A</strong>ll <strong>C</strong>ows <strong>E</strong>at <strong>G</strong>rass«</em>).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>De 3 nøglemærker (G-, F- &amp; C-nøgle)</strong>
              <span>• <strong>Diskant = G-nøgle:</strong> Spiralen slynger sig omkring den 2. linje (<strong>g' / G4</strong>).<br>• <strong>Bas = F-nøgle:</strong> De to prikker rammer ind 4. linje (<strong>f / F3</strong>).<br>• <strong>Alt = C-nøgle:</strong> Midtspidsen peger lige på 3. linje = <strong>enstreget C (c' / C4)</strong>!</span>
            </div>
          </div>
        </div>

        <h3>3. Løse strenge på guitar, bas, strygere &amp; ukulele</h3>
        <p>
          Læs fra den <strong>dybeste streng til den lyseste</strong>. På en ukulele med højt G følger du strengenes placering, selv om G ligger over C.
        </p>
        <ul class="article-steps-list">
          <li><strong>Guitar (6 strenge: E – A – D – G – H – E):</strong> <em>»<strong>E</strong>n <strong>A</strong>nd <strong>D</strong>anser <strong>G</strong>lad <strong>H</strong>enover <strong>E</strong>ngen«</em>.</li>
          <li><strong>Elbas &amp; kontrabas (4 strenge: E – A – D – G):</strong> <em>»<strong>E</strong>n <strong>A</strong>nd <strong>D</strong>anser <strong>G</strong>lad«</em>.</li>
          <li><strong>Violin (4 strenge: G – D – A – E):</strong> <em>»<strong>G</strong>iraffen <strong>D</strong>anser <strong>A</strong>ltid <strong>E</strong>legant«</em>.</li>
          <li><strong>Bratsch &amp; cello (4 strenge: C – G – D – A):</strong> <em>»<strong>C</strong>arl <strong>G</strong>ik <strong>D</strong>er <strong>A</strong>lene«</em> – stigende rene kvinter fra C.</li>
          <li><strong>Ukulele (G – C – E – A):</strong> <em>»<strong>G</strong>ode <strong>C</strong>elloer <strong>E</strong>lsker <strong>A</strong>kkorder«</em> – tjekkes traditionelt på gehør med melodien <em>»My Dog Has Fleas«</em>!</li>
        </ul>

        <h3>4. Sangankre for intervaller (med lyd)</h3>
        <p>
          Forbind hvert intervalspring til begyndelsen af en melodi, du allerede kan udenad:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Lille sekund (1 HT) &amp; stor sekund (2 HT)</strong>
              <span>• <strong>Lille sekund:</strong> <em>Dødens gab (tema)</em> opad / <em>Til Elise</em> nedad.<br>• <strong>Stor sekund:</strong> <em>Happy Birthday</em> (tone 2→3) eller <em>Fader Jakob</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ l2</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Lille terts (3 HT) &amp; stor terts (4 HT)</strong>
              <span>• <strong>Lille terts:</strong> <em>Greensleeves</em> opad / <em>Hey Jude</em> nedad.<br>• <strong>Stor terts:</strong> <em>Oh When the Saints</em> opad / <em>Summertime</em> nedad.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ st3</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ren kvart (5 HT) &amp; tritonus (6 HT)</strong>
              <span>• <strong>Ren kvart:</strong> <em>Brudekoret (Wagner)</em> eller <em>Amazing Grace</em>.<br>• <strong>Tritonus (forst. 4 / form. 5):</strong> <em>The Simpsons (»The Simp-sons«)</em> eller <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Tritonus</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ren kvint (7 HT), stor sekst (9 HT) &amp; oktav (12 HT)</strong>
              <span>• <strong>Ren kvint:</strong> <em>Star Wars (hovedtema)</em> eller <em>Twinkle, Twinkle, Little Star</em> (fra det første »twinkle« til det andet).<br>• <strong>Stor sekst:</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Oktav:</strong> <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ r5</button>
          </div>
        </div>

        <h3>5. Kirketonearter, treklange &amp; rytmeord</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>De 7 kirketonearter i rækkefølge (hvide tangenter C til H)</h5>
            <p>
              <strong><u>J</u>onisk – <u>D</u>orisk – <u>F</u>rygisk – <u>L</u>ydisk – <u>M</u>ixolydisk – <u>Æ</u>olisk – <u>L</u>okrisk</strong><br>
              Huskeregel <em>»<strong>J</strong>eg <strong>D</strong>rikker <strong>F</strong>risk <strong>L</strong>imonade <strong>M</strong>ed <strong>Æ</strong>gte <strong>L</strong>ime«</em>.<br>
              <strong>Genveje for karaktertoner på gehør:</strong><br>
              • Dur + lys <strong>♯4</strong> = <strong>Lydisk</strong><br>
              • Dur + bluespræget <strong>♭7</strong> = <strong>Mixolydisk</strong><br>
              • Mol + lys <strong>♮6</strong> = <strong>Dorisk</strong><br>
              • Mol + eksotisk <strong>♭2</strong> = <strong>Frygisk</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Rytmeord &amp; treklangsformler</h5>
            <p>
              <strong>Sig underdelingerne højt:</strong><br>
              • Fjerdedel (♩): <em>»Brød«</em> / <em>»Gå«</em><br>
              • To ottendedele (♪♪): <em>»Æb-le«</em> / <em>»Lø-be«</em><br>
              • Ottendedelstriol (3 på slaget): <em>»A-na-nas«</em> / <em>»Cy-kel-sti«</em><br>
              • Fire sekstendedele (4 på slaget): <em>»Cho-ko-la-de«</em> / <em>»A-vo-ca-do«</em><br>
              <strong>Treklangens halvtoneopskrift:</strong><br>
              • <strong>Dur = 4 + 3</strong> • <strong>Mol = 3 + 4</strong><br>
              • <strong>Formindsket = 3 + 3</strong> • <strong>Forstørret = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `,
    no: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Huskeregler &amp; praksis</span>
        <h2>Musikalske huskeregler som sitter livet ut</h2>
        <p class="article-lead">
          Hvorfor husker vi en morsom setning om kyr og hunder på ti sekunder – mens nakne lister med tonenavn forsvinner på fem minutter? Hjernen vår er bygget for <strong>levende bilder, historier, rim og rytme</strong>. Her finner du de beste norske og internasjonale huskereglene i musikkopplæringen samlet på ett sted.
        </p>

        <h3>1. Kvintsirkelen &amp; rekkefølgen på kryss og b-er</h3>
        <p>
          Kryss (<strong>♯</strong>) og b-er (<strong>♭</strong>) dukker alltid opp i nøyaktig samme rekkefølge i notebildet – og de to rekkene er speilbilder av hverandre:
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Rekkefølgen på kryss (♯): F – C – G – D – A – E – H</h5>
            <p>
              <strong>«<u>F</u>erske <u>C</u>itroner <u>G</u>ir <u>D</u>eilig <u>A</u>roma <u>E</u>tter <u>H</u>verandre»</strong><br>
              <em>Alternativ:</em> «<strong>F</strong>linke <strong>C</strong>ellister <strong>G</strong>jør <strong>D</strong>et <strong>A</strong>lltid <strong>E</strong>kstra <strong>H</strong>elt».<br>
              Durtonearter med klokken fra C (0): <strong>G</strong> (1♯), <strong>D</strong> (2♯), <strong>A</strong> (3♯), <strong>E</strong> (4♯), <strong>H</strong> (5♯), <strong>Fiss</strong> (6♯).
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Rekkefølgen på b-er (♭): H/B – E – A – D – G – C – F</h5>
            <p>
              <strong>«<u>B</u>are <u>E</u>n <u>A</u>pe <u>D</u>anser <u>G</u>jerne <u>C</u>ha-cha <u>F</u>reidig»</strong><br>
              <em>Kort huskeregel:</em> Ordet <strong><u>BEAD</u></strong> + <strong><u>G</u></strong>ode <strong><u>C</u></strong>elloer <strong><u>F</u></strong>lyter!<br>
              Durtonearter mot klokken: <strong>F</strong> (1♭), <strong>B</strong> (2♭), <strong>Ess</strong> (3♭), <strong>Ass</strong> (4♭), <strong>Dess</strong> (5♭), <strong>Gess</strong> (6♭).
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>To lynraske snarveier for å lese fortegn</h4>
          <ul class="article-steps-list">
            <li><strong>Ved kryss (♯):</strong> Det <em>siste krysset til høyre</em> er alltid <strong>ledetonen (Ti / 7. trinn)</strong>. Gå <strong>én halvtone</strong> opp for å finne durtonearten! (Eksempel: Siste kryss er <em>Ciss</em> → én halvtone opp = <strong>D-dur</strong>).</li>
            <li><strong>Ved b-er (♭):</strong> Den <em>nest siste b-en</em> gir deg durtonearten direkte! (Eksempel: 3 b-er = B, <strong>Ess</strong>, Ass → <strong>Ess-dur</strong>. Bare 1♭ = <strong>F-dur</strong> står alene).</li>
            <li><strong>Parallellmoll:</strong> Gå <strong>3 halvtoner (en liten ters) ned</strong> fra durgrunntonen (C-dur → a-moll, G-dur → e-moll).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Åpne den interaktive kvintsirkelen</button>
        </div>

        <h3>2. Notelinjer &amp; mellomrom (diskant-, bass- og altnøkkel)</h3>
        <p>
          Les alltid huskereglene for notelinjene <strong>nedenfra og opp</strong>:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Diskantnøkkel • 4 mellomrom: F – A – C – E</strong>
              <span>Danner rett og slett det engelske ordet <strong>«FACE»</strong> i mellomrommene («Face in the space!»).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Diskantnøkkel • 5 linjer: E – G – H – D – F</strong>
              <span><em>«<strong>E</strong>n <strong>G</strong>od <strong>H</strong>und <strong>D</strong>rikker <strong>F</strong>riskt»</em> (eller internasjonalt med B: <em>«<strong>E</strong>very <strong>G</strong>ood <strong>B</strong>oy <strong>D</strong>oes <strong>F</strong>ine»</em>).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Bassnøkkel • 5 linjer: G – H – D – F – A</strong>
              <span><em>«<strong>G</strong>ode <strong>H</strong>under <strong>D</strong>anser <strong>F</strong>or <strong>A</strong>lle»</em> (eller <em>«<strong>G</strong>amle <strong>H</strong>ester <strong>D</strong>rømmer <strong>F</strong>int <strong>A</strong>lltid»</em>).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Bassnøkkel • 4 mellomrom: A – C – E – G</strong>
              <span><em>«<strong>A</strong>lle <strong>C</strong>ellister <strong>E</strong>lsker <strong>G</strong>røt»</em> (eller engelsk: <em>«<strong>A</strong>ll <strong>C</strong>ows <strong>E</strong>at <strong>G</strong>rass»</em>).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>De 3 nøkkelmerkene (G-, F- &amp; C-nøkkel)</strong>
              <span>• <strong>Diskant = G-nøkkel:</strong> Spiralen slynger seg rundt 2. linje (<strong>g' / G4</strong>).<br>• <strong>Bass = F-nøkkel:</strong> De to prikkene rammer inn 4. linje (<strong>f / F3</strong>).<br>• <strong>Alt = C-nøkkel:</strong> Midtspissen peker rett på 3. linje = <strong>enstrøken C (c' / C4)</strong>!</span>
            </div>
          </div>
        </div>

        <h3>3. Løse strenger på gitar, bass, strykere &amp; ukulele</h3>
        <p>
          Alle strengereglene leses <strong>fra dypeste (tykkeste) til lyseste (tynneste) streng</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>Gitar (6 strenger: E – A – D – G – H – E):</strong> <em>«<strong>E</strong>n <strong>A</strong>nnen <strong>D</strong>ag <strong>G</strong>år <strong>H</strong>unden <strong>E</strong>tter»</em> (eller <em>«<strong>E</strong>n <strong>A</strong>pe <strong>D</strong>anser <strong>G</strong>jerne <strong>H</strong>os <strong>E</strong>lg»</em>).</li>
          <li><strong>Elbass &amp; kontrabass (4 strenger: E – A – D – G):</strong> <em>«<strong>E</strong>n <strong>A</strong>nnen <strong>D</strong>ag <strong>G</strong>år»</em> – en oktav under de fire dypeste gitarstrengene, stemt i rene kvarter.</li>
          <li><strong>Fiolin (4 strenger: G – D – A – E):</strong> <em>«<strong>G</strong>ode <strong>D</strong>ager <strong>A</strong>lltid <strong>E</strong>nder»</em> – stemt i stigende rene kvinter!</li>
          <li><strong>Bratsj &amp; cello (4 strenger: C – G – D – A):</strong> <em>«<strong>C</strong>arl <strong>G</strong>ikk <strong>D</strong>er <strong>A</strong>lene»</em> – stigende rene kvinter fra C.</li>
          <li><strong>Ukulele (G – C – E – A):</strong> <em>«<strong>G</strong>ode <strong>C</strong>elloer <strong>E</strong>lsker <strong>A</strong>kkorder»</em> – sjekkes tradisjonelt på gehør med melodien <em>«My Dog Has Fleas»</em>! Unntaket fra regelen: G-strengen er stemt høyt, den dypeste strengen er C.</li>
        </ul>

        <h3>4. Sangankere for intervaller (med lyd)</h3>
        <p>
          Koble hvert intervallsprang til begynnelsen av en melodi du allerede kan utenat:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Liten sekund (1 HT) &amp; stor sekund (2 HT)</strong>
              <span>• <strong>Liten sekund:</strong> <em>Haisommer (tema)</em> oppover / <em>Til Elise</em> nedover.<br>• <strong>Stor sekund:</strong> <em>Happy Birthday</em> (tone 2→3) eller <em>Fader Jakob</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ l2</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Liten ters (3 HT) &amp; stor ters (4 HT)</strong>
              <span>• <strong>Liten ters:</strong> <em>Greensleeves</em> oppover / <em>Hey Jude</em> nedover.<br>• <strong>Stor ters:</strong> <em>Oh When the Saints</em> oppover / <em>Summertime</em> nedover.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ st3</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ren kvart (5 HT) &amp; tritonus (6 HT)</strong>
              <span>• <strong>Ren kvart:</strong> <em>Brudekoret (Wagner)</em> eller <em>Amazing Grace</em>.<br>• <strong>Tritonus (forst. 4 / form. 5):</strong> <em>The Simpsons («The Simp-sons»)</em> eller <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Tritonus</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ren kvint (7 HT), stor sekst (9 HT) &amp; oktav (12 HT)</strong>
              <span>• <strong>Ren kvint:</strong> <em>Star Wars (hovedtema)</em> eller <em>Blinke, blinke stjernelill</em> (fra det første «blinke» til det andre).<br>• <strong>Stor sekst:</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Oktav:</strong> <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ r5</button>
          </div>
        </div>

        <h3>5. Modi, treklanger &amp; rytmeord</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>De 7 modi i rekkefølge (hvite tangenter C til H)</h5>
            <p>
              <strong><u>J</u>onisk – <u>D</u>orisk – <u>F</u>rygisk – <u>L</u>ydisk – <u>M</u>iksolydisk – <u>E</u>olisk – <u>L</u>okrisk</strong><br>
              Huskeregel: <em>«<strong>J</strong>eg <strong>D</strong>rikker <strong>F</strong>risk <strong>L</strong>imonade <strong>M</strong>ed <strong>E</strong>kstra <strong>L</strong>ime»</em>.<br>
              <strong>Snarveier for karaktertoner på gehør:</strong><br>
              • Dur + lys <strong>♯4</strong> = <strong>Lydisk</strong><br>
              • Dur + bluespreget <strong>♭7</strong> = <strong>Miksolydisk</strong><br>
              • Moll + lys <strong>♮6</strong> = <strong>Dorisk</strong><br>
              • Moll + eksotisk <strong>♭2</strong> = <strong>Frygisk</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Rytmeord &amp; treklangsformler</h5>
            <p>
              <strong>Si underdelingene høyt:</strong><br>
              • Fjerdedel (♩): <em>«Brød»</em> / <em>«Gå»</em><br>
              • To åttendedeler (♪♪): <em>«Ep-le»</em> / <em>«Lø-pe»</em><br>
              • Åttendedelstriol (3 på slaget): <em>«A-na-nas»</em> / <em>«Syk-ke-len»</em><br>
              • Fire sekstendedeler (4 på slaget): <em>«Sjo-ko-la-de»</em> / <em>«A-vo-ka-do»</em><br>
              <strong>Treklangens halvtoneoppskrift:</strong><br>
              • <strong>Dur = 4 + 3</strong> • <strong>Moll = 3 + 4</strong><br>
              • <strong>Forminsket = 3 + 3</strong> • <strong>Forstørret = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `,
    pl: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Wierszyki &amp; Praktyka</span>
        <h2>Muzyczne mnemotechniki: wiedza, która od razu zostaje w głowie</h2>
        <p class="article-lead">
          Dlaczego zabawne zdanie o czarnym gawronie albo hrabinie zapamiętujemy w dziesięć sekund, a suchy ciąg liter ulatuje po pięciu minutach? Nasz mózg uwielbia <strong>obrazy, rymy, historie i rytm</strong>. Oto najpopularniejsze mnemotechniki używane w polskiej edukacji muzycznej.
        </p>

        <h3>1. Koło kwintowe oraz kolejność krzyżyków i bemoli</h3>
        <p>
          W polskich szkołach muzycznych tonacje w kole kwintowym oraz kolejność znaków przykluczowych zapamiętuje się za pomocą kultowych zdań:
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Tonacje krzyżykowe (C – G – D – A – E – H – Fis – Cis)</h5>
            <p>
              Wersja szkolna:<br>
              <strong>„<u>C</u>zarny <u>G</u>awron <u>D</u>ziobie <u>A</u>rbuza, <u>E</u>wka <u>H</u>oduje <u>Fis</u>tachy”</strong><br>
              Klasyczna wersja akademicka:<br>
              <em>„<strong>C</strong>elibat <strong>G</strong>wałci <strong>D</strong>ziś <strong>A</strong>mor, <strong>E</strong>kscelencjo <strong>H</strong>rabino (<strong>Fis</strong>, <strong>Cis</strong>)”</em>.<br>
              0 znaków = C-dur → 1♯ = G-dur, 2♯ = D-dur, 3♯ = A-dur, 4♯ = E-dur, 5♯ = H-dur, 6♯ = Fis-dur.
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Tonacje bemolowe (F – B – Es – As – Des – Ges)</h5>
            <p>
              <strong>„<u>F</u>ranek <u>B</u>ył <u>Es</u>kimoskim <u>As</u>em <u>Des</u>korolki (<u>Ges</u>)”</strong><br>
              <em>Kolejność 7 krzyżyków przy kluczu:</em> <strong>Fis – Cis – Gis – Dis – Ais – Eis – His</strong>.<br>
              <em>Kolejność 7 bemoli (dokładnie odwrotnie!):</em> <strong>B – Es – As – Des – Ges – Ces – Fes</strong>.
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Dwa błyskawiczne triki do odczytywania tonacji ze znaków przy kluczu</h4>
          <ul class="article-steps-list">
            <li><strong>Przy krzyżykach (♯):</strong> <em>Ostatni krzyżyk z prawej strony</em> to zawsze <strong>VII stopień (dźwięk prowadzący)</strong>. Przejdź o <strong>półton wyżej</strong> — i masz nazwę gamy durowej! (Przykład: ostatni krzyżyk to <em>Cis</em> → półton wyżej = <strong>D-dur</strong>).</li>
            <li><strong>Przy bemolach (♭):</strong> <em>Przedostatni bemol</em> wprost podaje nazwę gamy durowej! (Przykład: 3 bemole = B, <strong>Es</strong>, As → <strong>Es-dur</strong>. Tylko 1♭ = <strong>F-dur</strong> zapamiętujesz osobno).</li>
            <li><strong>Gama molowa równoległa:</strong> Zejdź o <strong>3 półtony (tercję małą) w dół</strong> od prymy durowej (C-dur → a-moll, G-dur → e-moll).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Otwórz interaktywne koło kwintowe</button>
        </div>

        <h3>2. Linie i pola pięciolinii (klucz wiolinowy, basowy i altowy)</h3>
        <p>
          Zamiast liczyć linie po kolei, użyj prostych kotwic (zawsze czytanych <strong>od dołu do góry</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Klucz wiolinowy • 4 pola: F – A – C – E</strong>
              <span>Tworzą od dołu do góry angielskie słowo <strong>„FACE”</strong> (twarz) albo zdanie: <em>„<strong>F</strong>ajny <strong>A</strong>lbatros <strong>C</strong>zeka <strong>E</strong>kspresem”</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Klucz wiolinowy • 5 linii: E – G – H – D – F</strong>
              <span><em>„<strong>E</strong>wa <strong>G</strong>ra <strong>H</strong>ejnał <strong>D</strong>la <strong>F</strong>ranka”</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Klucz basowy • 5 linii (G – H – D – F – A) i 4 pola (A – C – E – G)</strong>
              <span>• Linie: <em>„<strong>G</strong>dzie <strong>H</strong>rabia <strong>D</strong>ziś <strong>F</strong>rutti <strong>A</strong>bsorbuje”</em>.<br>• Pola: <em>„<strong>A</strong>le <strong>C</strong>icho <strong>E</strong>cho <strong>G</strong>ra”</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Trzy punkty orientacyjne kluczy (G, F oraz C)</strong>
              <span>• <strong>Klucz wiolinowy = klucz G:</strong> Ślimak oplata 2. linię (<strong>g¹</strong>).<br>• <strong>Klucz basowy = klucz F:</strong> Dwie kropki obejmują 4. linię (<strong>f</strong>). <em>Trik:</em> każdą nutę w kluczu basowym czytasz o <strong>dwa stopnie (tercję) wyżej w nazwie</strong> niż w wiolinowym!<br>• <strong>Klucz altowy = klucz C:</strong> Środkowe wcięcie wskazuje dokładnie 3. linię = <strong>c¹ (C dziurki od klucza)</strong>!</span>
            </div>
          </div>
        </div>

        <h3>3. Puste struny: Gitara, Bas, Skrzypce, Altówka, Wiolonczela i Ukulele</h3>
        <p>
          Od najniższej (najgrubszej) do najwyższej (najcieńszej) struny:
        </p>
        <ul class="article-steps-list">
          <li><strong>Gitara (6 strun: E – A – D – G – H – E):</strong> <em>„<strong>E</strong>dek <strong>A</strong>lbo <strong>D</strong>arek <strong>G</strong>rają <strong>H</strong>ymn <strong>E</strong>uropy”</em>.</li>
          <li><strong>Gitara basowa i kontrabas (4 struny: E – A – D – G):</strong> Cztery dolne struny gitary o oktawę niżej (strojone w czystych kwartach).</li>
          <li><strong>Skrzypce (4 struny: G – D – A – E):</strong> <em>„<strong>G</strong>rają <strong>D</strong>zieci <strong>A</strong>rię <strong>E</strong>tiudy”</em> — cztery czyste kwinty w górę!</li>
          <li><strong>Altówka i wiolonczela (4 struny: C – G – D – A):</strong> <em>„<strong>C</strong>ałe <strong>G</strong>rono <strong>D</strong>aje <strong>A</strong>plauz”</em> — czyste kwinty w górę od C.</li>
          <li><strong>Ukulele (G – C – E – A):</strong> <em>„<strong>G</strong>ram <strong>C</strong>odziennie <strong>E</strong>tiudy <strong>A</strong>kustyczne”</em>. Wyjątek od reguły: struna G jest nastrojona wysoko, a najniższa struna to C.</li>
        </ul>

        <h3>4. Piosenki-kotwice do rozpoznawania interwałów ze słuchu</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Sekunda mała (1 półton) &amp; Sekunda wielka (2 półtony)</strong>
              <span>• <strong>Sekunda mała:</strong> <em>Szczęki (Jaws)</em> w górę / <em>Dla Elizy</em> w dół.<br>• <strong>Sekunda wielka:</strong> <em>Sto lat</em> (po pierwszym skoku) lub początek gamy durowej.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ 2m</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tercja mała (3 półtony) &amp; Tercja wielka (4 półtony)</strong>
              <span>• <strong>Tercja mała:</strong> <em>Hej, sokoły!</em> lub <em>Greensleeves</em> w górę / głos kukułki lub <em>Hey Jude</em> w dół.<br>• <strong>Tercja wielka:</strong> <em>Panie Janie</em> (dwa pierwsze kroki: C–D–E) lub <em>Oh When the Saints</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ 3w</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Kwarta czysta (5 półtonów) &amp; Tryton (6 półtonów)</strong>
              <span>• <strong>Kwarta czysta:</strong> <em>Marsz weselny Wagnera</em> lub <em>Amazing Grace</em>.<br>• <strong>Tryton (4zw / 5zm):</strong> <em>Simpsonowie („The Simp-sons”)</em> lub <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Tryton</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Kwinta czysta (7 półtonów), Seksta wielka (9) &amp; Oktawa (12)</strong>
              <span>• <strong>Kwinta czysta:</strong> <em>Gwiezdne wojny (Star Wars)</em> lub <em>Twinkle, Twinkle, Little Star</em> (od pierwszego „twinkle” do drugiego).<br>• <strong>Seksta wielka:</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Oktawa:</strong> <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ 5cz</button>
          </div>
        </div>

        <h3>5. Skale modalne, trójdźwięki i słowa rytmiczne</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>7 skal kościelnych (modalnych) w kolejności od C do H</h5>
            <p>
              <strong><u>J</u>ońska – <u>D</u>orycka – <u>F</u>rygijska – <u>L</u>idyjska – <u>M</u>iksolidyjska – <u>E</u>olska – <u>L</u>okrycka</strong><br>
              Zdanie: <em>„<strong>J</strong>ak <strong>D</strong>obrze <strong>F</strong>ilozofować <strong>L</strong>atem <strong>M</strong>iędzy <strong>E</strong>fektownymi <strong>L</strong>asami”</em>.<br>
              <strong>Szybki skrót słuchowy (dźwięk charakterystyczny):</strong><br>
              • Dur + wysoka <strong>♯4</strong> = <strong>Lidyjska</strong><br>
              • Dur + niska <strong>♭7</strong> = <strong>Miksolidyjska</strong><br>
              • Moll + jasna <strong>♮6</strong> = <strong>Dorycka</strong><br>
              • Moll + ciemna <strong>♭2</strong> = <strong>Frygijska</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Słowa rytmiczne &amp; wzór na trójdźwięki</h5>
            <p>
              <strong>Mów rytm sylabami zamiast liczyć:</strong><br>
              • Ćwierćnuta (♩): <em>„Krok”</em> / <em>„Bam”</em><br>
              • Dwie ósemki (♪♪): <em>„Ka-wa”</em> / <em>„Bie-gnij”</em><br>
              • Triola ósemkowa (3 na miarę): <em>„A-na-nas”</em><br>
              • Cztery szesnastki (4 na miarę): <em>„Cze-ko-la-da”</em><br>
              <strong>Budowa trójdźwięków (w półtonach):</strong><br>
              • <strong>Dur = 4 + 3</strong> • <strong>Moll = 3 + 4</strong><br>
              • <strong>Zmniejszony = 3 + 3</strong> • <strong>Zwiększony = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `,
    cs: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Pomůcky a praxe</span>
        <h2>Pomůcky k zapamatování: hudební znalosti, které hned utkví</h2>
        <p class="article-lead">
          Proč si legrační větu o grilovaných houbách zapamatujeme za deset vteřin – zatímco suchá řada písmen se za pět minut vypaří? Náš mozek miluje <strong>obrazy, příběhy, rýmy a rytmus</strong>. Tady najdeš nejužitečnější pomůcky pro noty, tóniny, struny a intervaly na jednom místě.
        </p>

        <h3>1. Kvintový kruh a předznamenání tónin</h3>
        <p>
          V kvintovém kruhu postupují tóniny po směru hodinových ručiček v čistých kvintách nahoru (s každým krokem přibude jeden <strong>♯</strong>) a proti směru v kvintách dolů (s každým krokem přibude jedno <strong>♭</strong>):
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Tóniny s křížky (1♯ až 6♯): G – D – A – E – H – Fis</h5>
            <p>
              <strong>„<u>G</u>ustav <u>D</u>nes <u>A</u>si <u>E</u>legantně <u>H</u>raje <u>Fis</u>.“</strong><br>
              Začátek je v C dur (bez předznamenání) → 1♯ = G dur, 2♯ = D dur, 3♯ = A dur, 4♯ = E dur, 5♯ = H dur, 6♯ = Fis dur.
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Tóniny s béčky (1♭ až 6♭): F – B – Es – As – Des – Ges</h5>
            <p>
              <strong>„<u>F</u>rantišek <u>B</u>rouká <u>Es</u>, <u>As</u>, <u>Des</u> i <u>Ges</u>.“</strong><br>
              1♭ = F dur, 2♭ = B dur, 3♭ = Es dur, 4♭ = As dur, 5♭ = Des dur, 6♭ = Ges dur.
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Dva profesionální triky, jak přečíst tóninu na začátku not</h4>
          <ul class="article-steps-list">
            <li><strong>U křížků (♯):</strong> <em>Úplně poslední křížek</em> vpravo v předznamenání je vždy <strong>citlivý tón (7. stupeň)</strong>. Jdi od něj <strong>o půltón výš</strong> – a máš durovou tóninu! (Příklad: poslední křížek je <em>Cis</em> → o půltón výš = <strong>D dur</strong>.)</li>
            <li><strong>U béček (♭):</strong> <em>Předposlední ♭</em> rovnou prozradí jméno durové tóniny! (Příklad: 3 béčka = B, <strong>Es</strong>, As → <strong>Es dur</strong>. Jen 1♭ = <strong>F dur</strong> si zapamatuj zvlášť.)</li>
            <li><strong>Jak najít paralelní mollovou tóninu:</strong> Od durového základního tónu jdi <strong>3 půltóny (malou tercii) dolů</strong> (nebo ji odečti na 6. stupni: C dur → a moll, G dur → e moll).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Rovnou na interaktivní kvintový kruh</button>
        </div>

        <h3>2. Linky a mezery v houslovém, basovém a altovém klíči</h3>
        <p>
          Při čtení not nemusíš odpočítávat každou linku zvlášť – s těmito větami (čtenými vždy <strong>zdola nahoru</strong>) máš hned pevnou oporu:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Houslový klíč • 4 mezery: F – A – C – E</strong>
              <span>Zdola nahoru dávají anglické slovo <strong>„FACE“</strong> (obličej) – nebo větu: <em>„<strong>F</strong>enka <strong>A</strong>ndulka <strong>C</strong>upitá <strong>E</strong>legantně“</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Houslový klíč • 5 linek: E – G – H – D – F</strong>
              <span><em>„<strong>E</strong>va <strong>G</strong>riluje <strong>H</strong>ouby, <strong>D</strong>ana <strong>F</strong>azole“</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Basový klíč • 5 linek: G – H – D – F – A</strong>
              <span><em>„<strong>G</strong>ustav <strong>H</strong>ledá <strong>D</strong>va <strong>F</strong>ialové <strong>A</strong>utobusy“</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Basový klíč • 4 mezery: A – C – E – G</strong>
              <span><em>„<strong>A</strong>dam <strong>C</strong>inká <strong>E</strong>legantním <strong>G</strong>ongem“</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3 opěrné body klíčů (klíč G, F a C)</strong>
              <span>• <strong>Houslový klíč = klíč G:</strong> Spirála krouží kolem 2. linky (<strong>g¹</strong>).<br>• <strong>Basový klíč = klíč F:</strong> Dvě tečky ohraničují 4. linku (<strong>f</strong>). <em>Přepočítávací trik:</em> Každá nota v basovém klíči se jmenuje <strong>o dva stupně (o tercii) výš</strong> než na stejném místě v houslovém klíči (nejspodnější linka: <strong>e¹</strong> → <strong>G</strong>)!<br>• <strong>Altový klíč = klíč C:</strong> Zářez uprostřed ukazuje přesně na 3. linku = <strong>jednočárkované c (c¹)</strong>!</span>
            </div>
          </div>
        </div>

        <h3>3. Prázdné struny na kytaře, base, smyčcích a ukulele</h3>
        <p>
          Všechny strunové pomůcky se říkají <strong>od nejhlubší (nejtlustší) k nejvyšší (nejtenčí) struně</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>Kytara (6 strun: E – A – D – G – H – E):</strong> <em>„<strong>E</strong>ma <strong>A</strong> <strong>D</strong>an <strong>G</strong>rilují <strong>H</strong>romadu <strong>E</strong>mentálu“</em>.</li>
          <li><strong>Baskytara a kontrabas (4 struny: E – A – D – G):</strong> <em>„<strong>E</strong>ma <strong>A</strong> <strong>D</strong>an <strong>G</strong>rilují“</em> – o oktávu níž než čtyři hluboké kytarové struny (samé čisté kvarty nahoru).</li>
          <li><strong>Housle (4 struny: G – D – A – E):</strong> <em>„<strong>G</strong>ustav <strong>D</strong>nes <strong>A</strong>si <strong>E</strong>legantně …“</em> – přesně první čtyři kroky kvintového kruhu v čistých kvintách nahoru!</li>
          <li><strong>Viola a violoncello (4 struny: C – G – D – A):</strong> <em>„<strong>C</strong>yril <strong>G</strong>riluje <strong>D</strong>obré <strong>A</strong>vokádo“</em> – také čisté kvinty nahoru, od C.</li>
          <li><strong>Ukulele (4 struny v ladění C: G – C – E – A):</strong> <em>„<strong>G</strong>orila <strong>C</strong>estuje <strong>E</strong>vropou <strong>A</strong>utobusem“</em> – a zvukem čtyři prázdné struny přesně sedí na anglický popěvek <em>„My Dog Has Fleas“</em>! Výjimka z pravidla: struna G je naladěná vysoko, nejhlubší struna je C.</li>
        </ul>

        <h3>4. Hned poznat intervaly podle začátků písní</h3>
        <p>
          Nejsilnější pomůckou pro sluch jsou známé melodie, ve kterých zazní právě hledaný interval. Klepni na interval a poslechni si ho rovnou:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Malá sekunda (1 půltón) a velká sekunda (2 půltóny)</strong>
              <span>• <strong>Malá sekunda:</strong> <em>Čelisti</em> nahoru / <em>Pro Elišku</em> dolů.<br>• <strong>Velká sekunda:</strong> <em>Kočka leze dírou</em> (tón 1→2) nebo <em>Hodně štěstí, zdraví</em> (po opakovaném tónu).</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ m2</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Malá tercie (3 půltóny) a velká tercie (4 půltóny)</strong>
              <span>• <strong>Malá tercie:</strong> <em>Greensleeves</em> nahoru / <em>Skákal pes</em> nebo volání kukačky dolů.<br>• <strong>Velká tercie:</strong> <em>Ovčáci, čtveráci</em> nebo <em>Oh When the Saints</em> (nahoru), <em>Summertime</em> (dolů).</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ v3</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Čistá kvarta (5 půltónů) a tritón (6 půltónů)</strong>
              <span>• <strong>Kvarta:</strong> Wagnerův <em>Svatební pochod</em> nebo <em>Chodíme, chodíme</em>.<br>• <strong>Tritón (zv4 / zm5):</strong> <em>Simpsonovi („The Simp-sons“)</em> nebo <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Tritón</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Kvinta (7 půltónů), sexta (9 půltónů) a oktáva (12 půltónů)</strong>
              <span>• <strong>Kvinta:</strong> <em>Hvězdné války (hlavní téma)</em> nebo <em>Twinkle, Twinkle, Little Star</em> (po opakovaném tónu).<br>• <strong>Velká sexta (9 půltónů):</strong> <em>U panského dvora</em> nebo <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Oktáva (12 půltónů):</strong> <em>Sil jsem proso</em> nebo <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ Kvinta</button>
          </div>
        </div>

        <h3>5. Církevní mody, kvintakordy a rytmická slova</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>7 církevních modů ve správném pořadí</h5>
            <p>
              Odvozené od bílých kláves <strong>C – D – E – F – G – A – H</strong>:<br>
              <strong><u>J</u>ónský – <u>d</u>órský – <u>f</u>rygický – <u>l</u>ydický – <u>m</u>ixolydický – <u>a</u>iolský – <u>l</u>okrický</strong><br>
              Pomůcka: <em>„<strong>J</strong>ana <strong>D</strong>nes <strong>F</strong>otí <strong>L</strong>amy, <strong>M</strong>edvědy <strong>A</strong> <strong>L</strong>vy“</em>.<br>
              <strong>Zkratka pro sluch podle charakteristického tónu:</strong><br>
              • Dur + vysoká <strong>♯4</strong> (vznášivý) = <strong>lydický</strong><br>
              • Dur + nízká <strong>♭7</strong> (bluesově rockový) = <strong>mixolydický</strong><br>
              • Moll + světlá <strong>♮6</strong> = <strong>dórský</strong><br>
              • Moll + tmavá <strong>♭2</strong> (flamenco) = <strong>frygický</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Slova pro rytmus a stavba kvintakordů</h5>
            <p>
              <strong>Rytmy říkat místo počítat:</strong><br>
              • Čtvrťová nota (♩): <em>„krok“</em> / <em>„čaj“</em><br>
              • Dvojice osmin (♪♪): <em>„ká-va“</em> / <em>„bě-žím“</em><br>
              • Osminová triola (3 na 1 dobu): <em>„ma-li-na“</em> / <em>„ja-ho-da“</em><br>
              • Čtyři šestnáctiny (4 na 1 dobu): <em>„čo-ko-lá-da“</em> / <em>„ka-ra-me-la“</em><br>
              <strong>Vzdálenosti v kvintakordech (půltóny):</strong><br>
              • <strong>Dur = 4 + 3</strong> (nejdřív velká, potom malá tercie)<br>
              • <strong>Moll = 3 + 4</strong> (nejdřív malá, potom velká tercie)<br>
              • <strong>Zmenšený = 3 + 3</strong> • <strong>Zvětšený = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `,
    tr: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">İpuçları &amp; hafıza</span>
        <h2>Hafıza ipuçları: müzik teorisini zorlanmadan akılda tutmak</h2>
        <p class="article-lead">
          Neden bir tekerlemeyi ya da komik bir imgeyi on saniyede hatırlarız da soyut bir liste beş dakikada uçup gider? Hafızamız <strong>kelime ritmini, hikâyeleri ve görsel dayanakları</strong> sever. İşte Türkçede solfej ve müzik teorisinin temel hafıza ipuçları.
        </p>

        <h3>1. Diyez ve bemol sırası ile donanımı anında okumak</h3>
        <p>
          Solfejde yedi diyezin ve yedi bemolün sırası birbirinin tam ayna görüntüsü olan iki ritmik kalıp gibi öğrenilir:
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>7 diyezin (♯) sırası: Fa – Do – Sol – Re – La – Mi – Si</h5>
            <p>
              İki ritmik grup halinde ezberlenir:<br>
              <strong>«Fa – Do – Sol / Re – La – Mi – Si»</strong><br>
              Do'dan (0) başlayarak saat yönünde majör tonlar: <strong>Sol</strong> (1♯), <strong>Re</strong> (2♯), <strong>La</strong> (3♯), <strong>Mi</strong> (4♯), <strong>Si</strong> (5♯), <strong>Fa♯</strong> (6♯).
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>7 bemolün (♭) sırası: Si – Mi – La – Re – Sol – Do – Fa</h5>
            <p>
              Diyez sırasının <strong>tam tersidir</strong>:<br>
              <strong>«Si – Mi – La – Re / Sol – Do – Fa»</strong><br>
              (İpucu: <em>«<strong>Fa</strong>, <strong>Do</strong>, <strong>Sol</strong>, <strong>Re</strong>…»</em> sırasını tersten oku).<br>
              Majör tonlar: <strong>Fa</strong> (1♭), <strong>Si♭</strong> (2♭), <strong>Mi♭</strong> (3♭), <strong>La♭</strong> (4♭), <strong>Re♭</strong> (5♭), <strong>Sol♭</strong> (6♭).
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Donanımdan majör tonu bulmanın iki şaşmaz yolu</h4>
          <ul class="article-steps-list">
            <li><strong>Diyezlerde (♯):</strong> <em>Son diyez</em> her zaman <strong>yeden sestir (7. derece)</strong>. Sadece <strong>bir yarım ton</strong> yukarı çık, majör tonu buldun! (Örnek: son diyez = <em>Do♯</em> → bir yarım ton üstü = <strong>Re majör</strong>).</li>
            <li><strong>Bemollerde (♭):</strong> <em>Sondan bir önceki bemol</em> doğrudan majör tonun adını verir! (Örnek: 3 bemol = Si♭, <strong>Mi♭</strong>, La♭ → <strong>Mi♭ majör</strong>. Sadece 1♭ = <strong>Fa majör</strong> ayrıca akılda tutulur).</li>
            <li><strong>İlgili minörü bulmak:</strong> Majör tonikten <strong>bir küçük üçlü (3 yarım ton)</strong> aşağı in (Do majör → La minör, Sol majör → Mi minör).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Etkileşimli Beşliler Çemberini aç</button>
        </div>

        <h3>2. Dizek üzerindeki dayanak noktaları: Sol, Fa ve Do anahtarları</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Sol anahtarı (2. çizgi) • Aralıklar ve çizgiler</strong>
              <span>• Anahtarın ortasındaki kıvrım 2. çizgiyi sarar: <strong>Sol4</strong>.<br>• Alttan üste 4 aralık: <strong>Fa – La – Do – Mi</strong> (uluslararası harflerle <strong>«FACE»</strong>: F–A–C–E).<br>• Alttan üste 5 çizgi (üçlüler halinde): <strong>Mi – Sol – Si – Re – Fa</strong>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Fa anahtarı (4. çizgi) • Üçlü kaydırma kısayolu</strong>
              <span>• İki nokta 4. çizgiyi çerçeveler: <strong>Fa3</strong>.<br>• <strong>Okuma kısayolu:</strong> Fa anahtarındaki her nota, Sol anahtarındaki aynı konumdan <strong>iki nota adı (bir üçlü) yukarıda</strong> okunur (ör. Sol anahtarında <em>Do</em> duran yer, Fa anahtarında <em>Mi</em> olur).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Alto / Do anahtarı (3. çizgi) • Ortadaki Do</strong>
              <span>Anahtarın tam orta ucu 3. (en orta) çizgiyi işaret eder = <strong>Do4 (orta Do)</strong>.</span>
            </div>
          </div>
        </div>

        <h3>3. Boş teller: gitar, bas, keman, viyola, çello &amp; ukulele</h3>
        <p>
          En pes (kalın) telden en tiz (ince) tele doğru:
        </p>
        <ul class="article-steps-list">
          <li><strong>Gitar (6 tel: Mi – La – Re – Sol – Si – Mi / E – A – D – G – B – E):</strong> <em>«<strong>M</strong>avi <strong>L</strong>aleler <strong>R</strong>üzgârda <strong>S</strong>allanır <strong>S</strong>essiz <strong>M</strong>evsimde»</em> (ya da uluslararası harflerle: <em>«<strong>E</strong>ddie <strong>A</strong>te <strong>D</strong>ynamite, <strong>G</strong>ood <strong>B</strong>ye <strong>E</strong>ddie»</em>).</li>
          <li><strong>Bas gitar &amp; kontrbas (4 tel: Mi – La – Re – Sol):</strong> Gitarın en pes dört telinin bir oktav altı, tam dörtlü aralıklarla akortlu.</li>
          <li><strong>Keman (4 tel: Sol – Re – La – Mi):</strong> Çıkıcı dört tam beşli (Fa ve Do'dan sonraki diyez sırası gibi!).</li>
          <li><strong>Viyola &amp; çello (4 tel: Do – Sol – Re – La):</strong> Do'dan başlayarak çıkıcı dört tam beşli.</li>
          <li><strong>Ukulele (Sol – Do – Mi – La / G – C – E – A):</strong> 4. teli (Sol) tiz olan standart Do akordu.</li>
        </ul>

        <h3>4. Aralıkları kulaktan tanımak için referans şarkılar</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Küçük ikili (1 yt) &amp; büyük ikili (2 yt)</strong>
              <span>• <strong>Küçük 2'li:</strong> Çıkıcı <em>Jaws</em> / inici <em>Für Elise</em>.<br>• <strong>Büyük 2'li:</strong> <em>Frère Jacques</em> (ilk iki nota: Do–Re) veya <em>İyi ki Doğdun</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ Küçük 2'li</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Küçük üçlü (3 yt) &amp; büyük üçlü (4 yt)</strong>
              <span>• <strong>Küçük 3'lü:</strong> Çıkıcı <em>Greensleeves</em> veya <em>Brahms Ninnisi</em> / inici <em>Guguk kuşu</em> veya <em>Hey Jude</em>.<br>• <strong>Büyük 3'lü:</strong> Çıkıcı <em>Oh When the Saints</em> / inici <em>Summertime</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ Büyük 3'lü</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tam dörtlü (5 yt) &amp; triton (6 yt)</strong>
              <span>• <strong>Tam 4'lü:</strong> <em>La Marseillaise</em> veya <em>Düğün Marşı</em> (Wagner).<br>• <strong>Triton (Artık 4'lü / Eksik 5'li):</strong> <em>The Simpsons</em> veya <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Triton</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tam beşli (7 yt), büyük altılı (9 yt) &amp; oktav (12 yt)</strong>
              <span>• <strong>Tam 5'li:</strong> <em>Star Wars</em> veya <em>Daha Dün Annemizin (Do → Sol)</em>.<br>• <strong>Büyük 6'lı:</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Oktav:</strong> <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ Beşli</button>
          </div>
        </div>

        <h3>5. Modlar, üçlü akorlar &amp; ritim heceleri</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>7 mod ve karakteristik notaları</h5>
            <p>
              <strong>Do'dan Si'ye</strong> beyaz tuşlar üzerinde:<br>
              <strong>İyonik (Do) – Doryen (Re) – Frigyen (Mi) – Lidyen (Fa) – Miksolidyen (Sol) – Eolyen (La) – Lokriyen (Si)</strong>.<br>
              <strong>Anında işitsel ipuçları:</strong><br>
              • Majör + parlak <strong>♯4</strong> = <strong>Lidyen</strong><br>
              • Majör + blues/rock <strong>♭7</strong> = <strong>Miksolidyen</strong><br>
              • Minör + açık <strong>♮6</strong> = <strong>Doryen</strong><br>
              • Minör + flamenko <strong>♭2</strong> = <strong>Frigyen</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Ritim kelimeleri &amp; akor formülleri</h5>
            <p>
              <strong>Saymadan önce ritmi söyle:</strong><br>
              • Dörtlük (♩): <em>«Van»</em> / <em>«Ta»</em><br>
              • İki sekizlik (♪♪): <em>«İz-mir»</em> / <em>«Ti-ti»</em><br>
              • Üçleme (vuruşta 3): <em>«An-ka-ra»</em> / <em>«Tri-o-la»</em><br>
              • Dört onaltılık (vuruşta 4): <em>«Ge-li-bo-lu»</em><br>
              <strong>Üçlü akor tarifi (yarım ton):</strong><br>
              • <strong>Majör = 4 + 3</strong> • <strong>Minör = 3 + 4</strong><br>
              • <strong>Eksik = 3 + 3</strong> • <strong>Artık = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `,
    uk: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Мнемоніки &amp; Практика</span>
        <h2>Музичні мнемоніки: правила, що запам’ятовуються з першого разу</h2>
        <p class="article-lead">
          Чому кумедний віршик про кішку на таксі ми запам’ятовуємо за десять секунд, а сухий перелік знаків забуваємо за п’ять хвилин? Наш мозок обожнює <strong>образи, риму, асоціації та ритм</strong>. Тут зібрані найвідоміші мнемонічні підказки української музичної школи.
        </p>

        <h3>1. Квінтове коло та порядок дієзів і бемолів при ключі</h3>
        <p>
          Порядок появи семи дієзів (<strong>♯</strong>) і семи бемолів (<strong>♭</strong>) при ключі легко вивчити одним ритмічним віршиком, який читається вперед для дієзів і у зворотному напрямку для бемолів:
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Порядок 7 дієзів (♯): Фа – До – Соль – Ре – Ля – Мі – Сі</h5>
            <p>
              Класична рима з уроків сольфеджіо:<br>
              <strong>«<u>Фа</u> – <u>До</u> – <u>Соль</u> – <u>Ре</u> – <u>Ля</u> – <u>Мі</u> – <u>Сі</u> — сіла кішка на таксі!»</strong><br>
              Мажорні тональності за годинниковою стрілкою від До (0): <strong>Соль</strong> (1♯), <strong>Ре</strong> (2♯), <strong>Ля</strong> (3♯), <strong>Мі</strong> (4♯), <strong>Сі</strong> (5♯), <strong>Фа♯</strong> (6♯).
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Порядок 7 бемолів (♭): Сі – Мі – Ля – Ре – Соль – До – Фа</h5>
            <p>
              Той самий ряд, прочитаний <strong>навпаки</strong>:<br>
              <strong>«<u>Сі</u> – <u>Мі</u> – <u>Ля</u> – <u>Ре</u> – <u>Соль</u> – <u>До</u> – <u>Фа</u> — їде кішка з таксі назад!»</strong><br>
              Мажорні тональності проти годинникової стрілки: <strong>Фа</strong> (1♭), <strong>Сі♭</strong> (2♭), <strong>Мі♭</strong> (3♭), <strong>Ля♭</strong> (4♭), <strong>Ре♭</strong> (5♭), <strong>Соль♭</strong> (6♭).
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Два миттєві секрети визначення тональності за знаками при ключі</h4>
          <ul class="article-steps-list">
            <li><strong>Для дієзів (♯):</strong> <em>Останній дієз праворуч</em> — це завжди <strong>VII ступінь (увідний тон)</strong>. Піднімися від нього лише на <strong>півтону вгору</strong> — і отримаєш тоніку мажору! (Приклад: останній дієз <em>До♯</em> → півтону вище = <strong>Ре мажор</strong>).</li>
            <li><strong>Для бемолів (♭):</strong> <em>Передостанній бемоль</em> прямо називає мажорну тональність! (Приклад: 3 бемолі = Сі♭, <strong>Мі♭</strong>, Ля♭ → <strong>Мі♭ мажор</strong>. Лише 1♭ = <strong>Фа мажор</strong> запам’ятовується окремо).</li>
            <li><strong>Паралельний мінор:</strong> Відрахуй <strong>3 півтони (малу терцію) вниз</strong> від мажорної тоніки (До мажор → ля мінор, Соль мажор → мі мінор).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Відкрити інтерактивне квінтове коло</button>
        </div>

        <h3>2. Орієнтири на нотному стані: скрипковий, басовий та альтовий ключі</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Скрипковий ключ (ключ Соль) • Лінійки та проміжки</strong>
              <span>• Внутрішній завиток обіймає 2-гу лінійку: <strong>Соль першої октави (G4)</strong>.<br>• 4 проміжки між лінійками знизу вгору: <strong>Фа – Ля – До – Мі</strong> (у літерній нотації F–A–C–E це англійське слово <strong>«FACE»</strong> — обличчя!).<br>• 5 лінійок знизу вгору по терціях: <strong>Мі – Соль – Сі – Ре – Фа</strong>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Басовий ключ (ключ Фа) • Секрет зсуву на терцію</strong>
              <span>• Дві крапки охоплюють 4-ту лінійку: <strong>Фа малої октави (F3)</strong>.<br>• <strong>Швидке читання:</strong> Кожна нота в басовому ключі читається <strong>на дві сходинки (терцію) вище за назвою</strong>, ніж якби вона стояла на тому ж місці у скрипковому ключі!</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Альтовий ключ (ключ До) • Центральне До посередині</strong>
              <span>Середня стрілка ключа вказує точно на 3-тю (середню) лінійку = <strong>До першої октави (C4)</strong>.</span>
            </div>
          </div>
        </div>

        <h3>3. Відкриті струни: Гітара, Бас, Скрипка, Альт, Віолончель та Укулеле</h3>
        <p>
          Від найнижчої (найтовстішої) до найвищої (найтоншої) струни:
        </p>
        <ul class="article-steps-list">
          <li><strong>Гітара (6 струн: Мі – Ля – Ре – Соль – Сі – Мі / E – A – D – G – B – E):</strong> Всі сусідні струни налаштовані по <strong>чистих квартах</strong>, і лише між 3-ю (Соль) та 2-ю (Сі) струнами звучить <strong>велика терція</strong>!</li>
          <li><strong>Бас-гітара та Контрабас (4 струни: Мі – Ля – Ре – Соль / E – A – D – G):</strong> Чотири нижні струни гітари на октаву нижче (суцільні чисті кварти вгору).</li>
          <li><strong>Скрипка (4 струни: Соль – Ре – Ля – Мі / G – D – A – E):</strong> Чотири чисті квінти вгору (повторюють дієзний ряд після Фа й До!).</li>
          <li><strong>Альт і Віолончель (4 струни: До – Соль – Ре – Ля / C – G – D – A):</strong> Чотири чисті квінти вгору від ноти До.</li>
          <li><strong>Укулеле (Соль – До – Мі – Ля / G – C – E – A):</strong> Класичний стрій у До мажорі з високою 4-ю струною Соль.</li>
        </ul>

        <h3>4. Пісні-підказки для впізнавання інтервалів на слух</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Мала секунда (1 півтон) &amp; Велика секунда (2 півтони)</strong>
              <span>• <strong>Мала секунда:</strong> <em>Щелепи (Jaws)</em> вгору / <em>До Елізи</em> вниз.<br>• <strong>Велика секунда:</strong> <em>Happy Birthday</em> (після повтору першого тону) або початок мажорної гами.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ м2</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Мала терція (3 півтони) &amp; Велика терція (4 півтони)</strong>
              <span>• <strong>Мала терція:</strong> <em>Greensleeves</em> вгору / кування зозулі або <em>Hey Jude</em> вниз.<br>• <strong>Велика терція:</strong> <em>Oh When the Saints</em> вгору / <em>Summertime</em> вниз.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ в3</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Чиста кварта (5 півтонів) &amp; Тритон (6 півтонів)</strong>
              <span>• <strong>Чиста кварта:</strong> <em>Весільний марш («Here Comes the Bride»)</em> або <em>Amazing Grace</em>.<br>• <strong>Тритон (зб. 4 / зм. 5):</strong> <em>Сімпсони («The Simp-sons»)</em> або <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Тритон</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Чиста квінта (7 півтонів), Велика секста (9) &amp; Октава (12)</strong>
              <span>• <strong>Чиста квінта:</strong> <em>Зоряні війни (Star Wars)</em> або <em>Twinkle, Twinkle, Little Star</em> (від першого «twinkle» до другого).<br>• <strong>Велика секста:</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Октава:</strong> <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ ч5</button>
          </div>
        </div>

        <h3>5. Сім ладів, тризвуки та ритмічні слова</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>7 ладів за їхнім характерним ступенем</h5>
            <p>
              Від білих клавіш <strong>До – Ре – Мі – Фа – Соль – Ля – Сі</strong>:<br>
              <strong>Іонійський – Дорійський – Фригійський – Лідійський – Міксолідійський – Еолійський – Локрійський</strong>.<br>
              <strong>Як упізнати лад за одну секунду:</strong><br>
              • Мажор + висока <strong>♯4</strong> = <strong>Лідійський</strong><br>
              • Мажор + низька <strong>♭7</strong> = <strong>Міксолідійський</strong><br>
              • Мінор + світла <strong>♮6</strong> = <strong>Дорійський</strong><br>
              • Мінор + темна <strong>♭2</strong> = <strong>Фригійський</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Ритмічні слова &amp; формула тризвуків</h5>
            <p>
              <strong>Промовляй ритм складами замість рахунку:</strong><br>
              • Чверть (♩): <em>«Крок»</em> / <em>«Чай»</em><br>
              • Пара восьмих (♪♪): <em>«Ка-ва»</em> / <em>«Біг-ти»</em><br>
              • Тріоль (3 на долю): <em>«А-на-нас»</em><br>
              • Чотири шістнадцяті (4 на долю): <em>«Шо-ко-лад-ка»</em><br>
              <strong>Формула тризвуків (у півтонах):</strong><br>
              • <strong>Мажор = 4 + 3</strong> • <strong>Мінор = 3 + 4</strong><br>
              • <strong>Зменшений = 3 + 3</strong> • <strong>Збільшений = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `,
    ur: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">یادداشت اور مشق</span>
        <h2>موسیقی کے ایسے آسان گر جو عمر بھر یاد رہیں</h2>
        <p class="article-lead">
          انسان کوئی مزے دار جملہ یا تال والا لفظ چند سیکنڈ میں یاد کر لیتا ہے، جبکہ محض سُروں کے ناموں کی خشک فہرست پانچ منٹ میں ذہن سے نکل جاتی ہے۔ انسانی دماغ <strong>تصویروں، کہانیوں، قافیے اور تال</strong> کے لیے بنا ہے۔ یہاں موسیقی سیکھنے کے سب سے مشہور اور کارآمد یادداشتی طریقے یکجا کیے گئے ہیں۔
        </p>

        <h3>1. دائرہ خمس (Circle of Fifths) اور شارپ/فلیٹ کی ترتیب</h3>
        <p>
          نوٹیشن میں شارپ (<strong>♯</strong>) اور فلیٹ (<strong>♭</strong>) ہمیشہ ایک ہی مقررہ ترتیب سے آتے ہیں — اور دونوں ترتیبیں ایک دوسرے کا بالکل الٹ آئینہ ہیں:
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>شارپ (♯) کی ترتیب: F – C – G – D – A – E – B</h5>
            <p>
              <strong>“<u>F</u>ather <u>C</u>harles <u>G</u>oes <u>D</u>own <u>A</u>nd <u>E</u>nds <u>B</u>attle”</strong><br>
              <em>متبادل:</em> “<strong>F</strong>at <strong>C</strong>ats <strong>G</strong>o <strong>D</strong>own <strong>A</strong>lleys <strong>E</strong>ating <strong>B</strong>irds”۔<br>
              C (0) سے گھڑی کی سمت میجر کلیدیں: <strong>G</strong> (1♯)، <strong>D</strong> (2♯)، <strong>A</strong> (3♯)، <strong>E</strong> (4♯)، <strong>B</strong> (5♯)، <strong>F♯</strong> (6♯)۔
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>فلیٹ (♭) کی ترتیب: B – E – A – D – G – C – F</h5>
            <p>
              <strong>“<u>B</u>attle <u>E</u>nds <u>A</u>nd <u>D</u>own <u>G</u>oes <u>C</u>harles’ <u>F</u>ather”</strong><br>
              <em>شارٹ کٹ:</em> لفظ <strong><u>BEAD</u></strong> + <strong><u>G</u></strong>reatest <strong><u>C</u></strong>ommon <strong><u>F</u></strong>actor!<br>
              گھڑی کے الٹ سمت میجر کلیدیں: <strong>F</strong> (1♭)، <strong>B♭</strong> (2♭)، <strong>E♭</strong> (3♭)، <strong>A♭</strong> (4♭)، <strong>D♭</strong> (5♭)، <strong>G♭</strong> (6♭)۔
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>کلید (Key Signature) فوراً پہچاننے کے دو اصول</h4>
          <ul class="article-steps-list">
            <li><strong>شارپ (♯) کے لیے:</strong> دائیں جانب کا <em>آخری شارپ</em> ہمیشہ <strong>لیڈنگ ٹون (Ti / ساتواں درجہ)</strong> ہوتا ہے۔ اس سے <strong>ایک نیم سُر اوپر</strong> جائیں تو میجر کلید مل جاتی ہے! (مثال: آخری شارپ <em>C♯</em> → ایک نیم سُر اوپر = <strong>D میجر</strong>)۔</li>
            <li><strong>فلیٹ (♭) کے لیے:</strong> <em>آخری سے پہلے والا فلیٹ</em> خود میجر کلید کا نام ہوتا ہے! (مثال: 3 فلیٹ = B♭، <strong>E♭</strong>، A♭ → <strong>E♭ میجر</strong>۔ صرف 1♭ = <strong>F میجر</strong> الگ یاد رکھیں)۔</li>
            <li><strong>متعلقہ مائنر کلید:</strong> میجر بنیادی سُر سے <strong>3 نیم سُر (مائنر تھرڈ) نیچے</strong> اتریں (C میجر → A مائنر، G میجر → E مائنر)۔</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ انٹرایکٹو دائرہ خمس کھولیں</button>
        </div>

        <h3>2. اسٹاف کی لکیریں اور خانے (Treble، Bass اور Alto کلیف)</h3>
        <p>
          اسٹاف کے یادداشتی جملے ہمیشہ <strong>سب سے نیچے والی لکیر یا خانے سے اوپر کی طرف</strong> پڑھے جاتے ہیں:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>ٹریبل کلیف • 4 خانے: F – A – C – E</strong>
              <span>خانوں کے حروف مل کر سیدھا لفظ <strong>“FACE”</strong> بناتے ہیں (“Face in the space!”)۔</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>ٹریبل کلیف • 5 لکیریں: E – G – B – D – F</strong>
              <span><em>“<strong>E</strong>very <strong>G</strong>ood <strong>B</strong>oy <strong>D</strong>oes <strong>F</strong>ine”</em>۔</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>بیس کلیف • 5 لکیریں: G – B – D – F – A</strong>
              <span><em>“<strong>G</strong>ood <strong>B</strong>oys <strong>D</strong>o <strong>F</strong>ine <strong>A</strong>lways”</em>۔</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>بیس کلیف • 4 خانے: A – C – E – G</strong>
              <span><em>“<strong>A</strong>ll <strong>C</strong>ows <strong>E</strong>at <strong>G</strong>rass”</em>۔</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>تین کلیف کے نشانی نقاط (G، F اور C کلیف)</strong>
              <span>• <strong>ٹریبل = G کلیف:</strong> اندرونی گول گھماؤ دوسری لکیر (<strong>G4</strong>) کے گرد بنتا ہے۔<br>• <strong>بیس = F کلیف:</strong> دونوں نقطے چوتھی لکیر (<strong>F3</strong>) کے اوپر نیچے ہوتے ہیں۔<br>• <strong>آلٹو = C کلیف:</strong> درمیانی نوک سیدھی تیسری لکیر = <strong>درمیانی C (C4)</strong> کی طرف اشارہ کرتی ہے!</span>
            </div>
          </div>
        </div>

        <h3>3. گٹار، بیس، وائلن اور یوکولیلے کے کھلے تار</h3>
        <p>
          تاروں کی تمام ترتیبیں <strong>سب سے گہرے (موٹے) تار سے سب سے باریک (اونچے) تار</strong> تک پڑھی جاتی ہیں:
        </p>
        <ul class="article-steps-list">
          <li><strong>گٹار (6 تار: E – A – D – G – B – E):</strong> <em>“<strong>E</strong>ddy <strong>A</strong>te <strong>D</strong>ynamite, <strong>G</strong>ood <strong>B</strong>ye <strong>E</strong>ddy”</em> یا <em>“<strong>E</strong>lephants <strong>A</strong>nd <strong>D</strong>onkeys <strong>G</strong>row <strong>B</strong>ig <strong>E</strong>ars”</em>۔</li>
          <li><strong>بیس گٹار اور ڈبل بیس (4 تار: E – A – D – G):</strong> گٹار کے پہلے چار موٹے تاروں کی وہی ترتیب، مگر ایک آکٹیو نیچے؛ ہر تار میں پرفیکٹ فورتھ کا فاصلہ۔</li>
          <li><strong>وائلن (4 تار: G – D – A – E):</strong> <em>“<strong>G</strong>ood <strong>D</strong>ogs <strong>A</strong>lways <strong>E</strong>at”</em> — اوپر جاتے پرفیکٹ ففتھ کے فاصلے!</li>
          <li><strong>وایولا اور چیلو (4 تار: C – G – D – A):</strong> <em>“<strong>C</strong>ats <strong>G</strong>o <strong>D</strong>own <strong>A</strong>lleys”</em> — C سے شروع ہونے والے پرفیکٹ ففتھ۔</li>
          <li><strong>یوکولیلے (G – C – E – A):</strong> <em>“<strong>G</strong>ood <strong>C</strong>ooks <strong>E</strong>at <strong>A</strong> Lot”</em> — کان سے سر کرنے کے لیے مشہور دھن <em>“My Dog Has Fleas”</em> استعمال ہوتی ہے! اس قاعدے کی ایک استثنا: G کا تار اونچا سر کیا جاتا ہے، سب سے گہرا تار C ہے۔</li>
        </ul>

        <h3>4. انٹرولز کے لیے دھنوں کے لنگر (براہِ راست آڈیو کے ساتھ)</h3>
        <p>
          ہر انٹرول کی چھلانگ کو کسی ایسی معروف دھن کے آغاز سے جوڑ لیں جو آپ کو پہلے سے ازبر ہو:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>مائنر سیکنڈ (1 نیم سُر) اور میجر سیکنڈ (2 نیم سُر)</strong>
              <span>• <strong>مائنر سیکنڈ:</strong> اوپر <em>Jaws (Theme)</em> / نیچے <em>Für Elise</em>۔<br>• <strong>میجر سیکنڈ:</strong> <em>Happy Birthday</em> (سُر 2→3) یا <em>Frère Jacques</em>۔</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ m2</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>مائنر تھرڈ (3 نیم سُر) اور میجر تھرڈ (4 نیم سُر)</strong>
              <span>• <strong>مائنر تھرڈ:</strong> اوپر <em>Greensleeves</em> / نیچے <em>Hey Jude</em>۔<br>• <strong>میجر تھرڈ:</strong> اوپر <em>Oh When the Saints</em> / نیچے <em>Summertime</em>۔</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ M3</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>پرفیکٹ فورتھ (5 نیم سُر) اور ٹرائیٹون (6 نیم سُر)</strong>
              <span>• <strong>پرفیکٹ فورتھ:</strong> <em>Here Comes the Bride</em> یا <em>Amazing Grace</em>۔<br>• <strong>ٹرائیٹون:</strong> <em>The Simpsons</em> یا <em>Maria (West Side Story)</em>۔</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ ٹرائیٹون</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>پرفیکٹ ففتھ (7 نیم سُر)، میجر سکستھ (9 نیم سُر) اور آکٹیو (12 نیم سُر)</strong>
              <span>• <strong>پرفیکٹ ففتھ:</strong> <em>Star Wars (Main Title)</em> یا <em>Twinkle, Twinkle, Little Star</em> (پہلے “twinkle” سے دوسرے تک)۔<br>• <strong>میجر سکستھ:</strong> <em>My Bonnie Lies Over the Ocean</em>۔<br>• <strong>آکٹیو:</strong> <em>Somewhere Over the Rainbow</em>۔</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ P5</button>
          </div>
        </div>

        <h3>5. موڈز، ٹرائڈز اور تال کے بول</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>ساتوں موڈز کی ترتیب (سفید چابیاں C سے B تک)</h5>
            <p>
              <strong><u>I</u>onian – <u>D</u>orian – <u>P</u>hrygian – <u>L</u>ydian – <u>M</u>ixolydian – <u>A</u>eolian – <u>L</u>ocrian</strong><br>
              جملہ: <em>“<strong>I</strong> <strong>D</strong>on’t <strong>P</strong>articularly <strong>L</strong>ike <strong>M</strong>odes <strong>A</strong> <strong>L</strong>ot”</em>۔<br>
              <strong>رنگین سُر سے فوری پہچان:</strong><br>
              • میجر + چمکدار <strong>⁦♯4⁩</strong> = <strong>لڈین (Lydian)</strong><br>
              • میجر + بلوزی <strong>⁦♭7⁩</strong> = <strong>مکسولڈین (Mixolydian)</strong><br>
              • مائنر + روشن <strong>⁦♮6⁩</strong> = <strong>ڈورین (Dorian)</strong><br>
              • مائنر + پراسرار <strong>⁦♭2⁩</strong> = <strong>فریجین (Phrygian)</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>تال کے بول اور ٹرائڈ فارمولے</h5>
            <p>
              <strong>تقسیم کو بلند آواز میں بول کر محسوس کریں:</strong><br>
              • کواٹر نوٹ (♩): <em>“Pie”</em> / <em>“Walk”</em> (1 ضرب)<br>
              • دو ایٹتھ نوٹس (♪♪): <em>“Ap-ple”</em> / <em>“Run-ning”</em> (2 برابر حصے)<br>
              • ٹرپلٹ (3 فی بیٹ): <em>“Pine-ap-ple”</em> / <em>“Tri-po-let”</em><br>
              • چار سکسٹینتھ (4 فی بیٹ): <em>“Wa-ter-me-lon”</em> / <em>“A-vo-ca-do”</em><br>
              <strong>ٹرائڈ کا نیم سُر نسخہ:</strong><br>
              • <strong>میجر = 4 + 3</strong> • <strong>مائنر = 3 + 4</strong><br>
              • <strong>ڈمنشڈ = 3 + 3</strong> • <strong>آگمینٹڈ = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `,
    ar: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">وسائل الحفظ والتمرين</span>
        <h2>وسائل حفظ موسيقية تبقى في الذاكرة مدى الحياة</h2>
        <p class="article-lead">
          لماذا نتذكر جملة طريفة في عشر ثوانٍ بينما تتبخر قوائم الحروف المجردة خلال خمس دقائق؟ لأن الدماغ البشري مبرمج لحفظ <strong>الصور الحية والقصص والقوافي والإيقاع</strong>. إليك أشهر وسائل الحفظ الموسيقية في دليل واحد متكامل.
        </p>

        <h3>1. دائرة الخامسات وترتيب علامات الدييز والبيمول</h3>
        <p>
          تظهر علامات الدييز (<strong>♯</strong>) والبيمول (<strong>♭</strong>) دائماً بالترتيب نفسه تماماً على المدرج — والترتيبان هما ببساطة صورة معكوسة لبعضهما:
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>ترتيب الدييز (♯): F – C – G – D – A – E – B</h5>
            <p>
              <strong>«<u>F</u>ather <u>C</u>harles <u>G</u>oes <u>D</u>own <u>A</u>nd <u>E</u>nds <u>B</u>attle»</strong><br>
              <em>بالصولفيج العربي:</em> <strong>فا – دو – صول – ري – لا – مي – سي</strong> (تصعد كل مرة خامسة تامة!).<br>
              السلالم الكبيرة مع عقارب الساعة من C (0): <strong>G</strong> (1♯)، <strong>D</strong> (2♯)، <strong>A</strong> (3♯)، <strong>E</strong> (4♯)، <strong>B</strong> (5♯)، <strong>F♯</strong> (6♯).
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>ترتيب البيمول (♭): B – E – A – D – G – C – F</h5>
            <p>
              <strong>«<u>B</u>attle <u>E</u>nds <u>A</u>nd <u>D</u>own <u>G</u>oes <u>C</u>harles’ <u>F</u>ather»</strong><br>
              <em>اختصار سريع:</em> كلمة <strong><u>BEAD</u></strong> + <strong><u>GCF</u></strong> — وبالصولفيج: <strong>سي – مي – لا – ري – صول – دو – فا</strong> (عكس ترتيب الدييز تماماً!).<br>
              السلالم الكبيرة عكس عقارب الساعة: <strong>F</strong> (1♭)، <strong>B♭</strong> (2♭)، <strong>E♭</strong> (3♭)، <strong>A♭</strong> (4♭)، <strong>D♭</strong> (5♭)، <strong>G♭</strong> (6♭).
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>اختصاران فوريان لقراءة دليل المقام (Key Signature)</h4>
          <ul class="article-steps-list">
            <li><strong>لعلامات الدييز (♯):</strong> <em>آخر دييز على اليمين</em> هو دائماً <strong>النغمة الحساسة (Ti / الدرجة السابعة)</strong>. اصعد <strong>نصف خطوة</strong> لتعرف السلم الكبير! (مثال: آخر دييز هو <em>C♯</em> ← نصف خطوة للأعلى = <strong>ري الكبير / D Major</strong>).</li>
            <li><strong>لعلامات البيمول (♭):</strong> <em>البيمول قبل الأخير</em> يسمّي السلم الكبير مباشرةً! (مثال: 3 بيمولات = B♭، <strong>E♭</strong>، A♭ ← <strong>مي بيمول كبير / E♭ Major</strong>. فقط 1♭ = <strong>فا الكبير / F Major</strong> يُحفظ وحده).</li>
            <li><strong>السلم الصغير النسبي:</strong> اهبط <strong>3 أنصاف نغمات (ثالثة صغيرة)</strong> من أساس السلم الكبير (دو الكبير ← لا الصغير، صول الكبير ← مي الصغير).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ افتح دائرة الخامسات التفاعلية</button>
        </div>

        <h3>2. خطوط وفراغات المدرج الموسيقي (مفتاح صول، فا، وألتو)</h3>
        <p>
          اقرأ دائماً وسائل حفظ المدرج <strong>من الخط أو الفراغ السفلي صعوداً إلى العلوي</strong>:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>مفتاح صول • الفراغات الأربعة: F – A – C – E (فا – لا – دو – مي)</strong>
              <span>تكوّن كلمة <strong>«FACE»</strong> بالضبط داخل الفراغات («الوجه في الفراغ!»).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>مفتاح صول • الخطوط الخمسة: E – G – B – D – F (مي – صول – سي – ري – فا)</strong>
              <span><em>«<strong>E</strong>very <strong>G</strong>ood <strong>B</strong>oy <strong>D</strong>oes <strong>F</strong>ine»</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>مفتاح فا • الخطوط الخمسة: G – B – D – F – A (صول – سي – ري – فا – لا)</strong>
              <span><em>«<strong>G</strong>ood <strong>B</strong>oys <strong>D</strong>o <strong>F</strong>ine <strong>A</strong>lways»</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>مفتاح فا • الفراغات الأربعة: A – C – E – G (لا – دو – مي – صول)</strong>
              <span><em>«<strong>A</strong>ll <strong>C</strong>ows <strong>E</strong>at <strong>G</strong>rass»</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>معالم المفاتيح الثلاثة (G و F و C)</strong>
              <span>• <strong>مفتاح صول (G):</strong> يلتف حلزونه الداخلي حول الخط الثاني (<strong>G4</strong>).<br>• <strong>مفتاح فا (F):</strong> تحيط نقطتاه بالخط الرابع (<strong>F3</strong>).<br>• <strong>مفتاح ألتو (C):</strong> يشير مركزه مباشرةً إلى الخط الثالث = <strong>دو الوسطى (C4)</strong>!</span>
            </div>
          </div>
        </div>

        <h3>3. الأوتار المفتوحة للجيتار والباس والوتريات والأوكوليلي</h3>
        <p>
          تُقرأ جميع وسائل حفظ الأوتار <strong>من الوتر الأغلظ (الأخفض طبقة) إلى الوتر الأرفع (الأعلى طبقة)</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>الجيتار (6 أوتار: E – A – D – G – B – E):</strong> <em>«<strong>E</strong>ddy <strong>A</strong>te <strong>D</strong>ynamite, <strong>G</strong>ood <strong>B</strong>ye <strong>E</strong>ddy»</em> (مي – لا – ري – صول – سي – مي).</li>
          <li><strong>جيتار الباس والكونترباص (4 أوتار: E – A – D – G):</strong> <em>«<strong>E</strong>at <strong>A</strong>ll <strong>D</strong>ay <strong>G</strong>et (Big)»</em> — أخفض بأوكتاف من الأوتار الأربعة الغليظة في الجيتار، مدوزنة بمسافات رابعة تامة.</li>
          <li><strong>الكمان (4 أوتار: G – D – A – E):</strong> <em>«<strong>G</strong>ood <strong>D</strong>ogs <strong>A</strong>lways <strong>E</strong>at»</em> — مدوزنة بمسافات خامسة تامة صاعدة!</li>
          <li><strong>الفيولا والتشيلو (4 أوتار: C – G – D – A):</strong> <em>«<strong>C</strong>ats <strong>G</strong>o <strong>D</strong>own <strong>A</strong>lleys»</em> — خامسات تامة صاعدة بدءاً من C.</li>
          <li><strong>الأوكوليلي (G – C – E – A):</strong> <em>«<strong>G</strong>ood <strong>C</strong>ooks <strong>E</strong>at <strong>A</strong> Lot»</em> — وتُختبر تقليدياً بالأذن على لحن <em>«My Dog Has Fleas»</em>! وهو استثناء من القاعدة: وتر G مشدود على طبقة عالية، وأخفض الأوتار هو C.</li>
        </ul>

        <h3>4. أغانٍ دليلية للمسافات (مع صوت حيّ)</h3>
        <p>
          اربِط كل قفزة مسافة ببداية أغنية تحفظها عن ظهر قلب:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>ثانية صغيرة (1 نصف نغمة) وثانية كبيرة (2)</strong>
              <span>• <strong>ثانية صغيرة:</strong> <em>Jaws (اللحن الرئيسي)</em> صعوداً / <em>Für Elise</em> هبوطاً.<br>• <strong>ثانية كبيرة:</strong> <em>Happy Birthday</em> (النغمتان 2←3) أو <em>Frère Jacques</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ m2</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>ثالثة صغيرة (3) وثالثة كبيرة (4)</strong>
              <span>• <strong>ثالثة صغيرة:</strong> <em>Greensleeves</em> صعوداً / <em>Hey Jude</em> هبوطاً.<br>• <strong>ثالثة كبيرة:</strong> <em>Oh When the Saints</em> صعوداً / <em>Summertime</em> هبوطاً.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ M3</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>رابعة تامة (5) وترايتون (6)</strong>
              <span>• <strong>رابعة تامة:</strong> <em>Here Comes the Bride</em> أو <em>Amazing Grace</em>.<br>• <strong>ترايتون (رابعة زائدة / خامسة ناقصة):</strong> <em>The Simpsons («The Simp-sons»)</em> أو <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ ترايتون</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>خامسة تامة (7)، سادسة كبيرة (9) وأوكتاف (12)</strong>
              <span>• <strong>خامسة تامة:</strong> <em>Star Wars (اللحن الرئيسي)</em> أو <em>Twinkle, Twinkle, Little Star</em> (من «twinkle» الأولى إلى الثانية).<br>• <strong>سادسة كبيرة:</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>أوكتاف:</strong> <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ P5</button>
          </div>
        </div>

        <h3>5. الأنماط والتآلفات الثلاثية ومقاطع الإيقاع اللفظية</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>الأنماط السبعة بالترتيب (المفاتيح البيضاء من C إلى B)</h5>
            <p>
              <strong><u>I</u>onian (أيوني) – <u>D</u>orian (دوري) – <u>P</u>hrygian (فريجي) – <u>L</u>ydian (ليدي) – <u>M</u>ixolydian (ميكسوليدي) – <u>A</u>eolian (إيولي) – <u>L</u>ocrian (لوكري)</strong><br>
              العبارة: <em>«<strong>I</strong> <strong>D</strong>on’t <strong>P</strong>articularly <strong>L</strong>ike <strong>M</strong>odes <strong>A</strong> <strong>L</strong>ot»</em>.<br>
              <strong>اختصارات الأذن للنغمة الملوِّنة:</strong><br>
              • كبير + <strong>⁦♯4⁩</strong> مشرقة = <strong>ليدي (Lydian)</strong><br>
              • كبير + <strong>⁦♭7⁩</strong> بلوزية = <strong>ميكسوليدي (Mixolydian)</strong><br>
              • صغير + <strong>⁦♮6⁩</strong> مشرقة = <strong>دوري (Dorian)</strong><br>
              • صغير + <strong>⁦♭2⁩</strong> غرائبية = <strong>فريجي (Phrygian)</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>كلمات تقسيم الإيقاع وصيغ التآلفات الثلاثية</h5>
            <p>
              <strong>انطق التقسيمات بصوت عالٍ:</strong><br>
              • نوار / ربع (♩): <em>«تا»</em> / <em>«توت»</em><br>
              • ثُمنان (♪♪): <em>«تي-تي»</em> / <em>«تُفّ-اح»</em><br>
              • ثلاثية ثُمنية (3 في النبضة): <em>«تري-بو-ليت»</em> / <em>«بُر-تُ-قال»</em><br>
              • أربعة أسداس عشر (4 في النبضة): <em>«تا-كا-دي-مي»</em> / <em>«بَط-طي-خَ-ةٌ»</em><br>
              <strong>وصفة التآلف الثلاثي بأنصاف النغمات:</strong><br>
              • <strong>كبير = 4 + 3</strong> • <strong>صغير = 3 + 4</strong><br>
              • <strong>ناقص = 3 + 3</strong> • <strong>زائد = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `,
    sv: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Minnesregler &amp; praktik</span>
        <h2>Minnesregler: musikkunskap som fastnar direkt</h2>
        <p class="article-lead">
          Varför minns vi en rolig mening om busiga fiskar på tio sekunder, medan torra rader av bokstäver är borta efter fem minuter? Hjärnan älskar <strong>bilder, berättelser, rim och rytm</strong>. Här hittar du användbara minnesregler för musiken i en överblick. Hitta gärna på egna, de fastnar bäst.
        </p>

        <h3>1. Kvintcirkeln &amp; tonarternas förtecken</h3>
        <p>
          I kvintcirkeln vandrar tonarterna medurs uppåt i rena kvinter (varje steg får ett <strong>♯</strong> till) och moturs nedåt i kvinter (varje steg får ett <strong>♭</strong> till):
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Korstonarter (1♯ till 6♯): G – D – A – E – B – Fiss</h5>
            <p>
              <strong>”<u>G</u>ustav <u>D</u>rog <u>A</u>lltid <u>E</u>fter <u>B</u>usiga <u>Fis</u>kar”</strong><br> <em>Alternativ:</em> ”<strong>G</strong>lada <strong>D</strong>ansare <strong>A</strong>nvänder <strong>E</strong>gna <strong>B</strong>ekväma <strong>Fis</strong>kskor”.<br> Börja på C-dur (0 förtecken) → 1♯ = G-dur, 2♯ = D-dur, 3♯ = A-dur, 4♯ = E-dur, 5♯ = B-dur, 6♯ = Fiss-dur.
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>♭-tonarter (1♭ till 6♭): F – Bess – Ess – Ass – Dess – Gess</h5>
            <p>
              <strong>”<u>F</u>ru <u>Bess</u> <u>Ess</u>enser <u>Ass</u>isterar <u>Dess</u>ertens <u>Ges</u>ter”</strong><br> <em>Knep:</em> efter <strong>F</strong> kommer <strong>B</strong>, <strong>E</strong>, <strong>A</strong>, <strong>D</strong>, <strong>G</strong>, precis som strängarna på en femsträngad bas, fast med -ss på slutet.<br> 1♭ = F-dur, 2♭ = Bess-dur, 3♭ = Ess-dur, 4♭ = Ass-dur, 5♭ = Dess-dur, 6♭ = Gess-dur.
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Två proffsknep för att läsa av tonarten i början av noterna</h4>
          <ul class="article-steps-list">
            <li><strong>Med kors (♯):</strong> Det <em>allra sista korset</em> till höger bland de fasta förtecknen är alltid <strong>ledtonen (7:e steget)</strong>. Gå <strong>en halvton uppåt</strong> därifrån, så har du durtonarten! (Exempel: sista korset på <em>Ciss</em> → en halvton upp = <strong>D-dur</strong>).</li>
            <li><strong>Med b (♭):</strong> Det <em>näst sista ♭</em> avslöjar direkt durtonartens namn! (Exempel: 3 b = Bess, <strong>Ess</strong>, Ass → <strong>Ess-dur</strong>. Att bara 1♭ = <strong>F-dur</strong> får du komma ihåg för sig).</li>
            <li><strong>Hitta parallelltonarten i moll:</strong> Räkna <strong>3 halvtoner (en liten ters) nedåt</strong> från durtonartens grundton (eller läs av på 6:e steget: C-dur → a-moll, G-dur → e-moll).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Direkt till den interaktiva kvintcirkeln</button>
        </div>

        <h3>2. Notlinjer &amp; mellanrum i G-, bas- och altklav</h3>
        <p>
          När du läser noter behöver du inte räkna varje linje för sig. Med de här ramsorna (läs alltid <strong>nerifrån och upp</strong>) har du direkt ett fast rutnät:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>G-klav • 4 mellanrum: F – A – C – E</strong>
              <span>Blir nerifrån och upp det engelska ordet <strong>”FACE”</strong> (ansikte), eller ramsan <em>”<strong>F</strong>yra <strong>A</strong>por <strong>C</strong>yklar <strong>E</strong>nsamma”</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>G-klav • 5 linjer: E – G – B – D – F</strong>
              <span><em>”<strong>E</strong>n <strong>G</strong>ammal <strong>B</strong>jörn <strong>D</strong>ansar <strong>F</strong>int”</em> eller <em>”<strong>E</strong>lva <strong>G</strong>lada <strong>B</strong>jörnar <strong>D</strong>rog <strong>F</strong>örbi”</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Basklav • 5 linjer: G – B – D – F – A</strong>
              <span><em>”<strong>G</strong>ustavs <strong>B</strong>jörn <strong>D</strong>rack <strong>F</strong>em <strong>A</strong>pelsinläskar”</em> eller <em>”<strong>G</strong>lada <strong>B</strong>jörnar <strong>D</strong>ansar <strong>F</strong>int <strong>A</strong>lltid”</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Basklav • 4 mellanrum: A – C – E – G</strong>
              <span><em>”<strong>A</strong>lla <strong>C</strong>yklar <strong>E</strong>fter <strong>G</strong>lass”</em> (eller <em>”<strong>A</strong>lla <strong>C</strong>ellor <strong>E</strong>kar <strong>G</strong>ott”</em>).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>De 3 klavernas ankarpunkter (G-, F- och C-klav)</strong>
              <span>• <strong>Diskantklav = G-klav:</strong> Snurran kretsar kring andra linjen (<strong>g'</strong>).<br>• <strong>Basklav = F-klav:</strong> De två prickarna ramar in fjärde linjen (<strong>f</strong>). <em>Omräkningsknep:</em> Varje not i basklav heter <strong>två steg (en ters) högre</strong> än på samma plats i G-klav (understa linjen: <strong>e'</strong> → <strong>G</strong>)!<br>• <strong>Altklav = C-klav:</strong> Inskärningen i mitten pekar exakt på tredje linjen = <strong>ettstrukna C (c')</strong>, pianots nyckelhåls-C!</span>
            </div>
          </div>
        </div>

        <h3>3. Lösa strängar på gitarr, bas, stråkar &amp; ukulele</h3>
        <p>
          Alla strängramsor läses från <strong>den mörkaste (tjockaste) till den ljusaste (tunnaste) strängen</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>Gitarr (6 strängar: E – A – D – G – B – E):</strong> <em>”<strong>E</strong>lefanten <strong>A</strong>nna <strong>D</strong>ansar <strong>G</strong>ärna <strong>B</strong>alett <strong>E</strong>nsam”</em> (eller <em>”<strong>E</strong>n <strong>A</strong>nnan <strong>D</strong>ag <strong>G</strong>år <strong>B</strong>jörn <strong>E</strong>nsam”</em>).</li>
          <li><strong>Elbas &amp; kontrabas (4 strängar: E – A – D – G):</strong> <em>”<strong>E</strong>lefanten <strong>A</strong>nna <strong>D</strong>ansar <strong>G</strong>ärna”</em>, en oktav under gitarrens fyra mörkaste strängar (alla i rena kvarter uppåt).</li>
          <li><strong>Violin / fiol (4 strängar: G – D – A – E):</strong> <em>”<strong>G</strong>ustav <strong>D</strong>rog <strong>A</strong>lltid <strong>E</strong>fter”</em>, exakt de fyra första stegen i kvintcirkeln, i rena kvinter uppåt!</li>
          <li><strong>Viola &amp; cello (4 strängar: C – G – D – A):</strong> <em>”<strong>C</strong>yklande <strong>G</strong>rodor <strong>D</strong>ansar <strong>A</strong>lltid”</em> (eller <em>”<strong>C</strong>lowner <strong>G</strong>ör <strong>D</strong>et <strong>A</strong>lltid”</em>, också rena kvinter uppåt från C).</li>
          <li><strong>Ukulele (4 strängar i C-stämning: G – C – E – A):</strong> <em>”<strong>G</strong>lada <strong>C</strong>lowner <strong>E</strong>fterlyser <strong>A</strong>por”</em>. De fyra lösa strängarna passar dessutom exakt på melodin <em>”My Dog Has Fleas”</em>! Undantaget från regeln: G-strängen är stämd högt, den mörkaste strängen är C.</li>
        </ul>

        <h3>4. Känn direkt igen intervall på hur låtar börjar</h3>
        <p>
          Den starkaste minnesregeln för örat är välkända melodier där just det intervall du söker finns i början. Tryck på ett intervall för att höra bron direkt:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Liten sekund (1 HT) &amp; stor sekund (2 HT)</strong>
              <span>• <strong>L. sekund:</strong> <em>Hajen (Jaws)</em> uppåt / <em>Für Elise</em> nedåt.<br>• <strong>St. sekund:</strong> <em>Broder Jakob</em> (ton 1→2) eller <em>Happy Birthday</em> (efter den upprepade tonen).</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ l. 2</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Liten ters (3 HT) &amp; stor ters (4 HT)</strong>
              <span>• <strong>L. ters:</strong> <em>Greensleeves</em> uppåt / <em>gökens rop</em> eller <em>Hey Jude</em> nedåt.<br>• <strong>St. ters:</strong> <em>Oh When the Saints</em> eller <em>Morning Has Broken</em> (uppåt), <em>Summertime</em> (nedåt).</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ st. 3</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ren kvart (5 HT) &amp; tritonus (6 HT)</strong>
              <span>• <strong>Kvart:</strong> <em>Bröllopsmarschen (”Here Comes the Bride”)</em> eller <em>Amazing Grace</em>.<br>• <strong>Tritonus (överst. 4 / förm. 5):</strong> <em>The Simpsons (”The Simp-sons”)</em> eller <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Tritonus</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Kvint (7 HT), sext (9 HT) &amp; oktav (12 HT)</strong>
              <span>• <strong>Kvint:</strong> <em>Star Wars (huvudtemat)</em> eller <em>Blinka lilla stjärna</em> (från ”Blinka” till ”lilla”).<br>• <strong>Stor sext (9 HT):</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Oktav (12 HT):</strong> <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ Kvint</button>
          </div>
        </div>

        <h3>5. Kyrkotonarter, treklanger &amp; rytmstavelser</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>De 7 kyrkotonarterna (modus) i rätt ordning</h5>
            <p>
              Härledda från de vita tangenterna <strong>C – D – E – F – G – A – B</strong>:<br> <strong><u>J</u>onisk – <u>D</u>orisk – <u>F</u>rygisk – <u>L</u>ydisk – <u>M</u>ixolydisk – <u>E</u>olisk – <u>L</u>okrisk</strong><br> Ramsa: <em>”<strong>J</strong>ag <strong>D</strong>ansar <strong>F</strong>aktiskt <strong>L</strong>ite <strong>M</strong>ed <strong>E</strong>n <strong>L</strong>ejoninna”</em>.<br> <strong>Lyssna efter karaktärstonen:</strong><br> • Dur + hög <strong>♯4</strong> (svävande) = <strong>lydisk</strong><br> • Dur + låg <strong>♭7</strong> (bluesig rock) = <strong>mixolydisk</strong><br> • Moll + ljus <strong>♮6</strong> = <strong>dorisk</strong><br> • Moll + mörk <strong>♭2</strong> (flamenco) = <strong>frygisk</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Ord som rytmankare &amp; treklangsformeln</h5>
            <p>
              <strong>Säg rytmen i stället för att räkna:</strong><br> • Fjärdedel (♩): <em>”steg”</em> / <em>”te”</em><br> • Två åttondelar (♪♪): <em>”kaf-fe”</em> / <em>”sprin-ga”</em><br> • Åttondelstriol (3 på 1 slag): <em>”a-na-nas”</em> / <em>”jord-gub-be”</em><br> • Fyra sextondelar (4 på 1 slag): <em>”cho-klad-ka-ka”</em> / <em>”äp-pel-ka-ka”</em><br> <strong>Avstånd i treklanger (halvtoner):</strong><br> • <strong>Dur = 4 + 3</strong> (först stor ters, sedan liten ters)<br> • <strong>Moll = 3 + 4</strong> (först liten ters, sedan stor ters)<br> • <strong>Förminskad = 3 + 3</strong> • <strong>Överstigande = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `,
    el: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Κόλπα μνήμης και πράξη</span>
        <h2>Μουσικά κόλπα μνήμης που μένουν για πάντα</h2>
        <p class="article-lead">
          Γιατί θυμόμαστε μια αστεία φράση με λιοντάρια και σαύρες σε δέκα δευτερόλεπτα, ενώ μια ξερή λίστα από νότες σβήνει σε πέντε λεπτά; Ο εγκέφαλός μας αγαπά <strong>ζωντανές εικόνες, ιστορίες, ρίμα και ρυθμό</strong>. Εδώ είναι τα πιο χρήσιμα κόλπα μνήμης, προσαρμοσμένα στα ελληνικά ονόματα των νοτών.
        </p>

        <h3>1. Κύκλος των πεμπτών και σειρά διέσεων και υφέσεων</h3>
        <p>
          Οι διέσεις (<strong>♯</strong>) και οι υφέσεις (<strong>♭</strong>) εμφανίζονται στο πεντάγραμμο πάντα με την ίδια σειρά. Και η μία σειρά είναι ο καθρέφτης της άλλης:
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Σειρά των διέσεων (♯): Φα – Ντο – Σολ – Ρε – Λα – Μι – Σι</h5>
            <p>
              Πες τη ρυθμικά σαν στιχάκι, σε δύο ομάδες:<br> <strong>«Φα – Ντο – Σολ / Ρε – Λα – Μι – Σι»</strong><br> Μείζονες τονικότητες δεξιόστροφα από τη Ντο (0): <strong>Σολ</strong> (1♯), <strong>Ρε</strong> (2♯), <strong>Λα</strong> (3♯), <strong>Μι</strong> (4♯), <strong>Σι</strong> (5♯), <strong>Φα♯</strong> (6♯).
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Σειρά των υφέσεων (♭): Σι – Μι – Λα – Ρε – Σολ – Ντο – Φα</h5>
            <p>
              Είναι η σειρά των διέσεων <strong>ανάποδα</strong>:<br> <strong>«Σι – Μι – Λα – Ρε / Σολ – Ντο – Φα»</strong><br> Μείζονες τονικότητες αριστερόστροφα: <strong>Φα</strong> (1♭), <strong>Σι♭</strong> (2♭), <strong>Μι♭</strong> (3♭), <strong>Λα♭</strong> (4♭), <strong>Ρε♭</strong> (5♭), <strong>Σολ♭</strong> (6♭).
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Δύο κόλπα για να διαβάζεις αμέσως τον οπλισμό</h4>
          <ul class="article-steps-list">
            <li><strong>Με διέσεις (♯):</strong> Η <em>τελευταία δίεση δεξιά</em> είναι πάντα ο <strong>προσαγωγέας (Ti / 7η βαθμίδα)</strong>. Ανέβα <strong>ένα ημιτόνιο</strong> και βρίσκεις τη μείζονα τονικότητα! (Παράδειγμα: τελευταία δίεση = <em>ντο♯</em> → ένα ημιτόνιο πάνω = <strong>Ρε μείζονα</strong>).</li>
            <li><strong>Με υφέσεις (♭):</strong> Η <em>προτελευταία ύφεση</em> δίνει κατευθείαν το όνομα της μείζονας τονικότητας! (Παράδειγμα: 3 υφέσεις = σι♭, <strong>μι♭</strong>, λα♭ → <strong>Μι♭ μείζονα</strong>. Μόνο η 1♭ = <strong>Φα μείζονα</strong> θέλει να τη θυμάσαι ξεχωριστά).</li>
            <li><strong>Σχετική ελάσσονα:</strong> Κατέβα <strong>3 ημιτόνια (μια μικρή τρίτη)</strong> από τη θεμέλιο της μείζονας (Ντο μείζονα → Λα ελάσσονα, Σολ μείζονα → Μι ελάσσονα).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Άνοιξε τον διαδραστικό κύκλο των πεμπτών</button>
        </div>

        <h3>2. Γραμμές και διαστήματα του πενταγράμμου (κλειδί του σολ, του φα και του άλτο)</h3>
        <p>
          Διάβαζε τις φράσεις πάντα <strong>από κάτω προς τα πάνω</strong>. Κάθε λέξη αρχίζει όπως η νότα. Όπου συναντάς δύο φορές σ, πρώτη έρχεται η σολ και μετά η σι:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Κλειδί του σολ • 4 διαστήματα: Φα – Λα – Ντο – Μι</strong>
              <span><em>«<strong>Φ</strong>ίλος <strong>λ</strong>αγός <strong>ντ</strong>ύνεται <strong>μ</strong>όνος»</em> (με διεθνή γράμματα F – A – C – E, η αγγλική λέξη <strong>«FACE»</strong>).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Κλειδί του σολ • 5 γραμμές: Μι – Σολ – Σι – Ρε – Φα</strong>
              <span><em>«<strong>Μ</strong>ια <strong>σ</strong>οφή <strong>σ</strong>αύρα <strong>ρ</strong>ωτά <strong>φ</strong>ίλους»</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Κλειδί του φα • 5 γραμμές: Σολ – Σι – Ρε – Φα – Λα</strong>
              <span><em>«<strong>Σ</strong>οφή <strong>σ</strong>αύρα <strong>ρ</strong>ωτά <strong>φ</strong>ίλο <strong>λ</strong>αγό»</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Κλειδί του φα • 4 διαστήματα: Λα – Ντο – Μι – Σολ</strong>
              <span><em>«<strong>Λ</strong>αγός <strong>ντ</strong>ύνεται <strong>μ</strong>ε <strong>σ</strong>ακάκι»</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Τα 3 σημεία προσανατολισμού των κλειδιών (σολ, φα και ντο)</strong>
              <span>• <strong>Κλειδί του σολ:</strong> Η εσωτερική σπείρα τυλίγεται γύρω από τη 2η γραμμή (<strong>Σολ4</strong>).<br>• <strong>Κλειδί του φα:</strong> Οι δύο τελείες αγκαλιάζουν την 4η γραμμή (<strong>Φα3</strong>).<br>• <strong>Κλειδί του άλτο (του ντο):</strong> Η μεσαία μύτη δείχνει ακριβώς την 3η γραμμή = <strong>μεσαίο ντο (Ντο4)</strong>!</span>
            </div>
          </div>
        </div>

        <h3>3. Ανοιχτές χορδές σε κιθάρα, μπάσο, έγχορδα και γιουκαλίλι</h3>
        <p>
          Οι χορδές διαβάζονται <strong>από την πιο χαμηλή (πιο χοντρή) στην πιο ψηλή (πιο λεπτή)</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>Κιθάρα (6 χορδές: Μι – Λα – Ρε – Σολ – Σι – Μι / E – A – D – G – B – E):</strong> <em>«<strong>Μ</strong>ικρά <strong>λ</strong>ιοντάρια <strong>ρ</strong>ωτούν <strong>σ</strong>υνέχεια <strong>σ</strong>οφές <strong>μ</strong>αϊμούδες»</em>.</li>
          <li><strong>Ηλεκτρικό μπάσο και κοντραμπάσο (4 χορδές: Μι – Λα – Ρε – Σολ):</strong> <em>«<strong>Μ</strong>ικρά <strong>λ</strong>ιοντάρια <strong>ρ</strong>ωτούν <strong>σ</strong>υνέχεια»</em>, μια οκτάβα κάτω από τις τέσσερις χαμηλές χορδές της κιθάρας, κουρδισμένες σε καθαρές τετάρτες.</li>
          <li><strong>Βιολί (4 χορδές: Σολ – Ρε – Λα – Μι):</strong> Τέσσερις καθαρές πέμπτες προς τα πάνω, ακριβώς όπως στη σειρά των διέσεων μετά το φα και το ντο!</li>
          <li><strong>Βιόλα και τσέλο (4 χορδές: Ντο – Σολ – Ρε – Λα):</strong> Καθαρές πέμπτες προς τα πάνω με αρχή από το ντο, πάλι ένα κομμάτι από τη σειρά των διέσεων.</li>
          <li><strong>Γιουκαλίλι (Σολ – Ντο – Μι – Λα / G – C – E – A):</strong> Η χορδή σολ είναι ψηλή. Παραδοσιακά ελέγχεις το κούρδισμα με το αγγλικό τραγουδάκι <em>«My Dog Has Fleas»</em>!</li>
        </ul>

        <h3>4. Τραγούδια-άγκυρες για διαστήματα (με ήχο)</h3>
        <p>
          Δέσε κάθε πήδημα με την αρχή ενός τραγουδιού που ξέρεις ήδη απέξω:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Μικρή δευτέρα (1 ημ.) και μεγάλη δευτέρα (2 ημ.)</strong>
              <span>• <strong>Μικρή δευτέρα:</strong> <em>Jaws (θέμα)</em> προς τα πάνω / <em>Για την Ελίζα</em> προς τα κάτω.<br>• <strong>Μεγάλη δευτέρα:</strong> <em>Happy Birthday</em> (νότες 2→3) ή <em>Frère Jacques</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ Μικρή 2α</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Μικρή τρίτη (3 ημ.) και μεγάλη τρίτη (4 ημ.)</strong>
              <span>• <strong>Μικρή τρίτη:</strong> <em>Greensleeves</em> προς τα πάνω / <em>Hey Jude</em> προς τα κάτω.<br>• <strong>Μεγάλη τρίτη:</strong> <em>Oh When the Saints</em> προς τα πάνω / <em>Summertime</em> προς τα κάτω.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ Μεγ. 3η</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Καθαρή τετάρτη (5 ημ.) και τρίτονο (6 ημ.)</strong>
              <span>• <strong>Καθαρή τετάρτη:</strong> <em>Here Comes the Bride</em> (γαμήλιο εμβατήριο) ή <em>Amazing Grace</em>.<br>• <strong>Τρίτονο (αυξ. 4η / ελατ. 5η):</strong> <em>The Simpsons («The Simp-sons»)</em> ή <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Τρίτονο</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Καθαρή πέμπτη (7 ημ.), μεγάλη έκτη (9 ημ.) και οκτάβα (12 ημ.)</strong>
              <span>• <strong>Καθαρή πέμπτη:</strong> <em>Star Wars (κύριο θέμα)</em> ή <em>Φεγγαράκι μου λαμπρό</em> (στο «Φεγγα-ρά-κι»: από το «γα» στο «ρά»).<br>• <strong>Μεγάλη έκτη:</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Οκτάβα:</strong> <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ Καθ. 5η</button>
          </div>
        </div>

        <h3>5. Τρόποι, τρίφωνες και συλλαβές ρυθμού</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>Οι 7 τρόποι με τη σειρά (άσπρα πλήκτρα από ντο ως σι)</h5>
            <p>
              <strong><u>Ι</u>ωνικός – <u>Δ</u>ώριος – <u>Φ</u>ρύγιος – <u>Λ</u>ύδιος – <u>Μ</u>ιξολύδιος – <u>Α</u>ιολικός – <u>Λ</u>όκριος</strong><br> Φράση: <em>«<strong>Ι</strong>πποπόταμοι <strong>δ</strong>ίνουν <strong>φ</strong>ιλιά, <strong>λ</strong>αγοί <strong>μ</strong>αζεύουν <strong>ά</strong>σπρα <strong>λ</strong>ουλούδια»</em>.<br> <strong>Χαρακτηριστικές νότες για το αυτί:</strong><br> • Μείζονα + φωτεινή <strong>♯4</strong> = <strong>λύδιος</strong><br> • Μείζονα + μπλουζ <strong>♭7</strong> = <strong>μιξολύδιος</strong><br> • Ελάσσονα + φωτεινή <strong>♮6</strong> = <strong>δώριος</strong><br> • Ελάσσονα + εξωτική <strong>♭2</strong> = <strong>φρύγιος</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Λέξεις για τον ρυθμό και συνταγές για τρίφωνες</h5>
            <p>
              <strong>Πες δυνατά τις υποδιαιρέσεις:</strong><br> • Τέταρτο (♩): <em>«Φως»</em> / <em>«Γη»</em><br> • Δύο όγδοα (♪♪): <em>«Μή-λο»</em> / <em>«Τρέ-χω»</em><br> • Τρίηχο ογδόων (3 στον χτύπο): <em>«Θά-λασ-σα»</em> / <em>«Τρί-η-χο»</em><br> • Τέσσερα δέκατα έκτα (4 στον χτύπο): <em>«Σο-κο-λά-τα»</em> / <em>«Πορ-το-κά-λι»</em><br> <strong>Συνταγή για τρίφωνες σε ημιτόνια:</strong><br> • <strong>Μείζονα = 4 + 3</strong> • <strong>Ελάσσονα = 3 + 4</strong><br> • <strong>Ελαττωμένη = 3 + 3</strong> • <strong>Αυξημένη = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `,
    fi: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Muistin tuki ja harjoittelu</span>
        <h2>Musiikin muistisäännöt, jotka jäävät mieleen koko elämäksi</h2>
        <p class="article-lead">
          Miksi hassu lause gorillasta ja ananaksesta jää mieleen kymmenessä sekunnissa – mutta pelkkä kirjainrivi katoaa viidessä minuutissa? Aivomme rakastavat <strong>eläviä kuvia, tarinoita, riimejä ja rytmiä</strong>. Tässä on Lauscherin oma suomenkielinen kokoelma. Samat hahmot palaavat lauseesta toiseen, joten muistettavaa on vähän.
        </p>

        <h3>1. Kvinttiympyrä sekä ylennys- ja alennusmerkkien järjestys</h3>
        <p>
          Ylennysmerkit (<strong>♯</strong>) ja alennusmerkit (<strong>♭</strong>) ovat nuottiviivastolla aina täsmälleen samassa järjestyksessä – ja järjestykset ovat toistensa peilikuvia:
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Ylennysmerkkien järjestys (♯): Fis – Cis – Gis – Dis – Ais – Eis – His</h5>
            <p>
              <strong>”<u>F</u>iksu <u>C</u>ecilian <u>G</u>orilla <u>D</u>ippasi <u>A</u>nanaksen <u>E</u>tikkaan <u>H</u>etkeksi”</strong><br> <em>Samalla lauseella:</em> duurisävellajit C:stä (0) myötäpäivään: ”<strong>G</strong>orilla <strong>D</strong>ippasi <strong>A</strong>nanaksen <strong>E</strong>tikkaan <strong>H</strong>irveän <strong>F</strong>iksusti”.<br> <strong>G</strong> (1♯), <strong>D</strong> (2♯), <strong>A</strong> (3♯), <strong>E</strong> (4♯), <strong>H</strong> (5♯), <strong>Fis</strong> (6♯).
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Alennusmerkkien järjestys (♭): B – Es – As – Des – Ges – Ces – Fes</h5>
            <p>
              <strong>”<u>B</u>ussissa <u>E</u>eva <u>A</u>ntoi <u>D</u>elfiinille <u>G</u>rahamleipää, <u>C</u>ecilialle <u>F</u>etaa”</strong><br> <em>Samalla lauseella:</em> duurisävellajit C:stä vastapäivään: ”<strong>F</strong>lamingon <strong>B</strong>ussissa <strong>E</strong>eva <strong>A</strong>ntoi <strong>D</strong>elfiinille <strong>G</strong>rahamleipää”.<br> <strong>F</strong> (1♭), <strong>B</strong> (2♭), <strong>Es</strong> (3♭), <strong>As</strong> (4♭), <strong>Des</strong> (5♭), <strong>Ges</strong> (6♭).
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Kaksi pikakeinoa etumerkinnän lukemiseen</h4>
          <ul class="article-steps-list">
            <li><strong>Ylennysmerkit (♯):</strong> <em>Viimeinen ylennysmerkki oikealla</em> on aina <strong>johtosävel (Ti / 7. aste)</strong>. Nouse siitä <strong>puolisävelaskel</strong>, niin saat duurisävellajin nimen! (Esimerkki: viimeinen ylennysmerkki on <em>Cis</em> → puolisävelaskel ylös = <strong>D-duuri</strong>.)</li>
            <li><strong>Alennusmerkit (♭):</strong> <em>Toiseksi viimeinen alennusmerkki</em> on suoraan duurisävellajin nimi! (Esimerkki: 3 alennusmerkkiä = B, <strong>Es</strong>, As → <strong>Es-duuri</strong>. Vain yksi ♭ on poikkeus: <strong>F-duuri</strong>.)</li>
            <li><strong>Rinnakkaismolli:</strong> Laske duurin perussävelestä <strong>3 puolisävelaskelta (pieni terssi) alas</strong> (C-duuri → a-molli, G-duuri → e-molli).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Avaa vuorovaikutteinen kvinttiympyrä</button>
        </div>

        <h3>2. Nuottiviivaston viivat ja välit (G-, F- ja alttoavain)</h3>
        <p>
          Lue viivaston muistilauseet aina <strong>alimmasta viivasta tai välistä ylöspäin</strong>:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>G-avain • 4 väliä: F – A – C – E</strong>
              <span><em>”<strong>F</strong>lamingo <strong>A</strong>ntoi <strong>C</strong>ecilialle <strong>E</strong>väät”</em>. Englanniksi välit muodostavat sanan <strong>FACE</strong> (kasvot).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>G-avain • 5 viivaa: E – G – H – D – F</strong>
              <span><em>”<strong>E</strong>ilen <strong>G</strong>orilla <strong>H</strong>arjoitteli <strong>D</strong>idgeridoolla <strong>F</strong>uugaa”</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>F-avain • 5 viivaa: G – H – D – F – A</strong>
              <span><em>”<strong>G</strong>orilla <strong>H</strong>alaa <strong>D</strong>elfiiniä, <strong>F</strong>lamingo <strong>A</strong>uttaa”</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>F-avain • 4 väliä: A – C – E – G</strong>
              <span><em>”<strong>A</strong>nna <strong>C</strong>ecilialle <strong>E</strong>väät, <strong>G</strong>orilla!”</em></span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Avainten 3 kiintopistettä (G-, F- ja C-avain)</strong>
              <span>• <strong>G-avain:</strong> Sisempi kierre kiertyy 2. viivan ympärille (<strong>g¹</strong>).<br>• <strong>F-avain:</strong> Kaksi pistettä on 4. viivan molemmin puolin (<strong>f</strong>).<br>• <strong>Alttoavain = C-avain:</strong> Keskikohta osoittaa suoraan 3. viivaan = <strong>keski-C (c¹)</strong>!</span>
            </div>
          </div>
        </div>

        <h3>3. Kitaran, basson, jousisoittimien ja ukulelen vapaat kielet</h3>
        <p>
          Kaikki kielten muistilauseet luetaan <strong>matalimmasta (paksuimmasta) kielestä korkeimpaan (ohuimpaan)</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>Kitara (6 kieltä: E – A – D – G – H – E):</strong> <em>”<strong>E</strong>eva <strong>A</strong>ntoi <strong>D</strong>elfiinille <strong>G</strong>rahamleipää <strong>H</strong>unajalla <strong>E</strong>ilen”</em>.</li>
          <li><strong>Bassokitara ja kontrabasso (4 kieltä: E – A – D – G):</strong> <em>”<strong>E</strong>eva <strong>A</strong>ntoi <strong>D</strong>elfiinille <strong>G</strong>rahamleipää”</em> – oktaavin matalammalla kuin kitaran neljä matalinta kieltä, puhtain kvartein.</li>
          <li><strong>Viulu (4 kieltä: G – D – A – E):</strong> <em>”<strong>G</strong>orilla <strong>D</strong>ippasi <strong>A</strong>nanaksen <strong>E</strong>tikkaan”</em> – nousevin puhtain kvintein!</li>
          <li><strong>Alttoviulu ja sello (4 kieltä: C – G – D – A):</strong> <em>”<strong>C</strong>ecilian <strong>G</strong>orilla <strong>D</strong>ippasi <strong>A</strong>nanaksen”</em> – nousevia puhtaita kvinttejä C:stä alkaen.</li>
          <li><strong>Ukulele (G – C – E – A):</strong> <em>”<strong>G</strong>orilla ja <strong>C</strong>ecilia <strong>E</strong>tsivät <strong>A</strong>nanasta”</em> – perinteisesti viritys tarkistetaan korvakuulolta englanninkielisellä säkeellä <em>”My Dog Has Fleas”</em>! Poikkeus sääntöön: G-kieli on viritetty korkeaksi, matalin kieli on C.</li>
        </ul>

        <h3>4. Intervallien lauluankkurit (kuunneltavissa)</h3>
        <p>
          Yhdistä jokainen intervalli kahteen säveleen laulusta, jonka jo osaat ulkoa:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Pieni sekunti (1 ps) ja suuri sekunti (2 ps)</strong>
              <span>• <strong>Pieni sekunti:</strong> <em>Tappajahain teema</em> ylöspäin / <em>Für Elise</em> alaspäin.<br>• <strong>Suuri sekunti:</strong> <em>Paljon onnea vaan</em> (2. ja 3. sävel) tai <em>Jaakko kulta</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ P. sekunti</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Pieni terssi (3 ps) ja suuri terssi (4 ps)</strong>
              <span>• <strong>Pieni terssi:</strong> <em>Greensleeves</em> ylöspäin / <em>käen kukunta</em> tai <em>Hey Jude</em> alaspäin.<br>• <strong>Suuri terssi:</strong> <em>When the Saints</em> ylöspäin / <em>Summertime</em> alaspäin.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ S. terssi</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Puhdas kvartti (5 ps) ja tritonus (6 ps)</strong>
              <span>• <strong>Puhdas kvartti:</strong> <em>Wagnerin häämarssi</em> tai <em>Amazing Grace</em>.<br>• <strong>Tritonus (ylin. 4 / väh. 5):</strong> <em>Simpsonit (”The Simp-sons”)</em> tai <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Tritonus</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Puhdas kvintti (7 ps), suuri seksti (9 ps) ja oktaavi (12 ps)</strong>
              <span>• <strong>Puhdas kvintti:</strong> <em>Tähtien sota (pääteema)</em> tai <em>Tuiki, tuiki, tähtönen</em> (ensimmäisestä ”tuiki”-sanasta toiseen).<br>• <strong>Suuri seksti:</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Oktaavi:</strong> <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ Kvintti</button>
          </div>
        </div>

        <h3>5. Moodit, kolmisoinnut ja rytmisanat</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>7 moodia järjestyksessä (valkoiset koskettimet C:stä H:hon)</h5>
            <p>
              <strong><u>J</u>ooninen – <u>D</u>oorinen – <u>F</u>ryyginen – <u>L</u>yydinen – <u>M</u>iksolyydinen – <u>A</u>iolinen – <u>L</u>okrinen</strong><br> Muistilause: <em>”<strong>J</strong>os <strong>D</strong>elfiini <strong>F</strong>uskaa, <strong>L</strong>inda <strong>M</strong>enee <strong>A</strong>ina <strong>L</strong>omalle”</em>.<br> <strong>Kuuntelun oikotie tunnussävelen avulla:</strong><br> • Duuri + kirkas <strong>♯4</strong> = <strong>lyydinen</strong><br> • Duuri + bluesmainen <strong>♭7</strong> = <strong>miksolyydinen</strong><br> • Molli + kirkas <strong>♮6</strong> = <strong>doorinen</strong><br> • Molli + eksoottinen <strong>♭2</strong> = <strong>fryyginen</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Rytmisanat ja kolmisointujen kaavat</h5>
            <p>
              <strong>Lausu rytmit ääneen:</strong><br> • Neljäsosanuotti (♩): <em>”Puu”</em> / <em>”Taa”</em><br> • Kaksi kahdeksasosaa (♪♪): <em>”Kis-sa”</em> / <em>”Ti-ti”</em><br> • Trioli (3 iskua kohti): <em>”Man-sik-ka”</em> / <em>”Tri-o-li”</em><br> • Neljä kuudestoistaosaa (4 iskua kohti): <em>”Li-mo-na-di”</em> / <em>”Ti-ri-ti-ri”</em><br> <strong>Kolmisoinnun resepti puolisävelaskelina:</strong><br> • <strong>Duuri = 4 + 3</strong> • <strong>Molli = 3 + 4</strong><br> • <strong>Vähennetty = 3 + 3</strong> • <strong>Ylinouseva = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `,
    pt: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Truques de memória &amp; prática</span>
        <h2>Frases e truques de memória musicais que ficam para sempre</h2>
        <p class="article-lead">
          Por que guardamos em dez segundos uma frase maluca sobre uma fada, um siri e farofa, mas esquecemos em cinco minutos uma lista seca de notas? O cérebro humano adora <strong>imagens vivas, histórias, rimas e ritmo</strong>. Aqui estão frases feitas para os nomes das notas em português: a primeira sílaba de cada palavra é a nota (<strong>so</strong> vale Sol).
        </p>

        <h3>1. Círculo das quintas &amp; ordem dos sustenidos e bemóis</h3>
        <p>
          Sustenidos (<strong>♯</strong>) e bemóis (<strong>♭</strong>) aparecem sempre exatamente na mesma ordem na pauta, e uma ordem é o espelho da outra:
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Ordem dos sustenidos (♯): Fá – Dó – Sol – Ré – Lá – Mi – Si</h5>
            <p>
              <strong>“<u>Fa</u>da <u>do</u>ce <u>so</u>rri, <u>re</u>cebe <u>la</u>ranja, <u>mi</u>lho e <u>si</u>ri”</strong><br> <em>Dica:</em> fale a frase batendo o pulso, uma nota por tempo.<br> Tonalidades maiores no sentido horário a partir de Dó (0): <strong>Sol</strong> (1♯), <strong>Ré</strong> (2♯), <strong>Lá</strong> (3♯), <strong>Mi</strong> (4♯), <strong>Si</strong> (5♯), <strong>Fá♯</strong> (6♯).
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Ordem dos bemóis (♭): Si – Mi – Lá – Ré – Sol – Dó – Fá</h5>
            <p>
              <strong>“<u>Si</u>ri <u>mi</u>stura <u>la</u>ranja, <u>re</u>cheio, <u>so</u>rvete, <u>do</u>ce e <u>fa</u>rofa”</strong><br> <em>Atalho:</em> é a ordem dos sustenidos de trás para a frente!<br> Tonalidades maiores no sentido anti-horário: <strong>Fá</strong> (1♭), <strong>Si♭</strong> (2♭), <strong>Mi♭</strong> (3♭), <strong>Lá♭</strong> (4♭), <strong>Ré♭</strong> (5♭), <strong>Sol♭</strong> (6♭).
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Dois atalhos para ler armaduras de clave na hora</h4>
          <ul class="article-steps-list">
            <li><strong>Com sustenidos (♯):</strong> o <em>último sustenido à direita</em> é sempre a <strong>sensível (Ti / 7º grau)</strong>. Suba <strong>um semitom</strong> e você tem a tonalidade maior! (Exemplo: o último sustenido é <em>Dó♯</em> → um semitom acima = <strong>Ré maior</strong>).</li>
            <li><strong>Com bemóis (♭):</strong> o <em>penúltimo bemol</em> já é o nome da tonalidade maior! (Exemplo: 3 bemóis = Si♭, <strong>Mi♭</strong>, Lá♭ → <strong>Mi♭ maior</strong>. Só o caso de 1♭ = <strong>Fá maior</strong> precisa ser decorado).</li>
            <li><strong>Relativa menor:</strong> desça <strong>3 semitons (uma 3ª menor)</strong> a partir da tônica maior (Dó maior → Lá menor, Sol maior → Mi menor).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Abrir o círculo das quintas interativo</button>
        </div>

        <h3>2. Linhas &amp; espaços da pauta (claves de sol, fá &amp; dó)</h3>
        <p>
          Leia as frases sempre <strong>da linha ou do espaço de baixo para cima</strong>:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Clave de sol • 4 espaços: Fá – Lá – Dó – Mi</strong>
              <span><em>“<strong>Fa</strong>-<strong>la</strong>, <strong>do</strong>ce <strong>Mi</strong>la!”</em></span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Clave de sol • 5 linhas: Mi – Sol – Si – Ré – Fá</strong>
              <span><em>“<strong>Mi</strong>nha <strong>so</strong>brinha <strong>Si</strong>lvia <strong>re</strong>cebe <strong>fa</strong>mosos”</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Clave de fá • 5 linhas: Sol – Si – Ré – Fá – Lá</strong>
              <span><em>“<strong>So</strong>brou <strong>si</strong>ri <strong>re</strong>cheado: <strong>fa</strong>le com <strong>La</strong>ura”</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Clave de fá • 4 espaços: Lá – Dó – Mi – Sol</strong>
              <span><em>“<strong>La</strong>ura <strong>do</strong>rme <strong>mi</strong>l <strong>so</strong>necas”</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>As 3 referências das claves (sol, fá &amp; dó)</strong>
              <span>• <strong>Clave de sol:</strong> a espiral interna envolve a 2ª linha (<strong>G4 = Sol</strong>).<br>• <strong>Clave de fá:</strong> os dois pontos cercam a 4ª linha (<strong>F3 = Fá</strong>).<br>• <strong>Clave de dó (viola):</strong> o centro da clave aponta direto para a 3ª linha = <strong>Dó central (C4)</strong>!</span>
            </div>
          </div>
        </div>

        <h3>3. Cordas soltas de violão, baixo, cordas com arco &amp; ukulele</h3>
        <p>
          Leia as frases <strong>da corda mais grave (grossa) para a mais aguda (fina)</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>Violão e guitarra (6 cordas: Mi – Lá – Ré – Sol – Si – Mi):</strong> <em>“<strong>Mi</strong>nha <strong>la</strong>sanha <strong>re</strong>cheada <strong>so</strong>brou, <strong>si</strong>m, <strong>Mi</strong>la!”</em></li>
          <li><strong>Baixo &amp; contrabaixo (4 cordas: Mi – Lá – Ré – Sol):</strong> <em>“<strong>Mi</strong>nha <strong>la</strong>sanha <strong>re</strong>cheada <strong>so</strong>brou”</em>. São as quatro cordas mais graves do violão uma oitava abaixo, afinadas em quartas justas.</li>
          <li><strong>Violino (4 cordas: Sol – Ré – Lá – Mi):</strong> <em>“<strong>So</strong>fia <strong>re</strong>ga <strong>la</strong>ranjas e <strong>mi</strong>lho”</em>. Afinação em quintas justas ascendentes!</li>
          <li><strong>Viola &amp; violoncelo (4 cordas: Dó – Sol – Ré – Lá):</strong> <em>“<strong>Do</strong>is <strong>so</strong>brinhos <strong>re</strong>partem <strong>la</strong>ranjas”</em>. Quintas justas ascendentes a partir de Dó.</li>
          <li><strong>Ukulele (Sol – Dó – Mi – Lá):</strong> <em>“<strong>So</strong>rvete <strong>do</strong>ce <strong>mi</strong>stura <strong>la</strong>ranja”</em>. Nos Estados Unidos, confere-se a afinação de ouvido com a melodia <em>“My Dog Has Fleas”</em>! A exceção à regra: a corda Sol é afinada aguda, e a mais grave é a Dó.</li>
        </ul>

        <h3>4. Músicas-âncora para intervalos (com áudio)</h3>
        <p>
          Ligue cada intervalo ao começo de uma música que você já sabe de cor:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>2ª menor (1 st) &amp; 2ª maior (2 st)</strong>
              <span>• <strong>2ª menor:</strong> <em>Tubarão (tema)</em> subindo / <em>Für Elise</em> descendo.<br>• <strong>2ª maior:</strong> <em>Parabéns pra você</em> (notas 2→3) ou <em>Frère Jacques</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ 2m</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3ª menor (3 st) &amp; 3ª maior (4 st)</strong>
              <span>• <strong>3ª menor:</strong> <em>Greensleeves</em> subindo / <em>Garota de Ipanema</em> descendo.<br>• <strong>3ª maior:</strong> <em>Oh When the Saints</em> subindo / <em>Summertime</em> descendo.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ 3M</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4ª justa (5 st) &amp; trítono (6 st)</strong>
              <span>• <strong>4ª justa:</strong> <em>Hino Nacional Brasileiro (“Ou-vi-ram”)</em> ou <em>Amazing Grace</em>.<br>• <strong>Trítono (4ª aum. / 5ª dim.):</strong> <em>Os Simpsons (“The Simp-sons”)</em> ou <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Trítono</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>5ª justa (7 st), 6ª maior (9 st) &amp; oitava (12 st)</strong>
              <span>• <strong>5ª justa:</strong> <em>Star Wars (tema principal)</em> ou <em>Brilha, brilha, estrelinha</em> (do primeiro “brilha” ao segundo).<br>• <strong>6ª maior:</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Oitava:</strong> <em>Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ 5J</button>
          </div>
        </div>

        <h3>5. Modos, tríades &amp; palavras rítmicas</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>Os 7 modos em ordem (teclas brancas de Dó a Si)</h5>
            <p>
              <strong><u>Jô</u>nio – <u>Dó</u>rico – <u>Frí</u>gio – <u>Lí</u>dio – <u>Mi</u>xolídio – <u>E</u>ólio – <u>Ló</u>crio</strong><br> Frase: <em>“<strong>Jo</strong>ão <strong>do</strong>rme, <strong>Fri</strong>da <strong>li</strong>mpa, <strong>Mi</strong>la <strong>e</strong>scuta <strong>Lo</strong>la”</em>.<br> <strong>Atalhos de escuta pela nota característica:</strong><br> • Maior + <strong>♯4</strong> clara = <strong>lídio</strong><br> • Maior + <strong>♭7</strong> blueseira = <strong>mixolídio</strong><br> • Menor + <strong>♮6</strong> clara = <strong>dórico</strong><br> • Menor + <strong>♭2</strong> exótica = <strong>frígio</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Palavras rítmicas &amp; fórmulas das tríades</h5>
            <p>
              <strong>Fale as subdivisões em voz alta:</strong><br> • Semínima (♩): <em>“Pão”</em> / <em>“Sol”</em><br> • Duas colcheias (♪♪): <em>“Bo-lo”</em> / <em>“U-va”</em><br> • Tercina de colcheias (3 por tempo): <em>“Pês-se-go”</em> / <em>“Mú-si-ca”</em><br> • Quatro semicolcheias (4 por tempo): <em>“Cho-co-la-te”</em> / <em>“A-ba-ca-xi”</em><br> <strong>Receita das tríades em semitons:</strong><br> • <strong>Maior = 4 + 3</strong> • <strong>Menor = 3 + 4</strong><br> • <strong>Diminuta = 3 + 3</strong> • <strong>Aumentada = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `,
    ja: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">覚え方と練習</span>
        <h2>一生忘れない、音楽の覚え方と記憶のコツ</h2>
        <p class="article-lead">
          語呂や歌なら10秒で覚えられるのに、文字の並びは5分で忘れてしまう。なぜでしょう？ 人の脳は、<strong>鮮やかなイメージ、物語、語呂、リズム</strong>が得意だからです。日本でおなじみの覚え方を、1つにまとめました。
        </p>

        <h3>1. 五度圏と、♯・♭の付く順番</h3>
        <p>
          シャープ（<strong>♯</strong>）とフラット（<strong>♭</strong>）は、五線の上でいつもまったく同じ順番に並びます。しかも、2つの順番はちょうど逆さまです：
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>♯の付く順番：F – C – G – D – A – E – B</h5>
            <p>
              <strong>「<u>ファ</u>・<u>ド</u>・<u>ソ</u>・<u>レ</u>・<u>ラ</u>・<u>ミ</u>・<u>シ</u>」</strong><br>
              <em>英語の音名では：</em><strong>F</strong>・<strong>C</strong>・<strong>G</strong>・<strong>D</strong>・<strong>A</strong>・<strong>E</strong>・<strong>B</strong>。声に出して、歌うように唱えましょう。<br> C（調号なし）から時計回りの長調：<strong>G</strong>（♯1）、<strong>D</strong>（♯2）、<strong>A</strong>（♯3）、<strong>E</strong>（♯4）、<strong>B</strong>（♯5）、<strong>F♯</strong>（♯6）。
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>♭の付く順番：B – E – A – D – G – C – F</h5>
            <p>
              <strong>「<u>シ</u>・<u>ミ</u>・<u>ラ</u>・<u>レ</u>・<u>ソ</u>・<u>ド</u>・<u>ファ</u>」</strong><br>
              <em>英語の音名のコツ：</em><strong><u>BEAD</u></strong>（英語で「ビーズ」）のあとに、<strong><u>G</u></strong>・<strong><u>C</u></strong>・<strong><u>F</u></strong>と続けます！<br> 反時計回りの長調：<strong>F</strong>（♭1）、<strong>B♭</strong>（♭2）、<strong>E♭</strong>（♭3）、<strong>A♭</strong>（♭4）、<strong>D♭</strong>（♭5）、<strong>G♭</strong>（♭6）。
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>調号をすぐに読む、2つのコツ</h4>
          <ul class="article-steps-list">
            <li><strong>♯のとき：</strong>いちばん<em>右の♯</em>が、いつも<strong>導音（シ、第7音）</strong>です。そこから<strong>半音1つ</strong>上がれば、長調の主音です！（例：最後の♯が<em>C♯</em> → 半音上で<strong>ニ長調（D）</strong>）</li>
            <li><strong>♭のとき：</strong><em>最後から2番目の♭</em>が、そのまま長調の主音です！（例：♭3つ＝B♭、<strong>E♭</strong>、A♭ → <strong>変ホ長調（E♭）</strong>。♭1つの<strong>ヘ長調（F）</strong>だけは、そのまま覚えましょう）</li>
            <li><strong>平行短調：</strong>長調の主音から<strong>半音3つ分（短3度）下</strong>がります（ハ長調 → イ短調、ト長調 → ホ短調）。</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ 動く五度圏を開く</button>
        </div>

        <h3>2. 五線の線と間（ト音・ヘ音・アルト記号）</h3>
        <p>
          五線の覚え方は、いつも<strong>いちばん下から上へ</strong>読みます：
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>ト音記号 • 4つの間：F – A – C – E</strong>
              <span><strong>「ファ・ラ・ド・ミ」</strong>。英語では、文字がそのままFACE（顔）になります。</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>ト音記号 • 5本の線：E – G – B – D – F</strong>
              <span><em>「<strong>ミ</strong>・<strong>ソ</strong>・<strong>シ</strong>・<strong>レ</strong>・<strong>ファ</strong>」</em>（英語の音名では<em><strong>E</strong>・<strong>G</strong>・<strong>B</strong>・<strong>D</strong>・<strong>F</strong></em>）。</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>ヘ音記号 • 5本の線：G – B – D – F – A</strong>
              <span><em>「<strong>ソ</strong>・<strong>シ</strong>・<strong>レ</strong>・<strong>ファ</strong>・<strong>ラ</strong>」</em>（英語の音名では<em><strong>G</strong>・<strong>B</strong>・<strong>D</strong>・<strong>F</strong>・<strong>A</strong></em>）。</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>ヘ音記号 • 4つの間：A – C – E – G</strong>
              <span><em>「<strong>ラ</strong>・<strong>ド</strong>・<strong>ミ</strong>・<strong>ソ</strong>」</em>（英語の音名では<em><strong>A</strong>・<strong>C</strong>・<strong>E</strong>・<strong>G</strong></em>）。</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3つの音部記号の目印（G、F、C）</strong>
              <span>• <strong>ト音記号＝G：</strong>内側の渦巻きが第2線（<strong>G4</strong>、ト音）を囲みます。<br>• <strong>ヘ音記号＝F：</strong>2つの点が第4線（<strong>F3</strong>、ヘ音）をはさみます。<br>• <strong>アルト記号＝C（ハ音記号）：</strong>真ん中のくぼみが第3線＝<strong>真ん中のド（C4）</strong>を指します！</span>
            </div>
          </div>
        </div>

        <h3>3. ギター、ベース、弦楽器、ウクレレの開放弦</h3>
        <p>
          弦の覚え方は、どれも<strong>いちばん低い（太い）弦から、いちばん高い（細い）弦へ</strong>読みます：
        </p>
        <ul class="article-steps-list">
          <li><strong>ギター（6本：E – A – D – G – B – E）：</strong><em>「<strong>ミ</strong>・<strong>ラ</strong>・<strong>レ</strong>・<strong>ソ</strong>・<strong>シ</strong>・<strong>ミ</strong>」</em>（英語の音名では<em><strong>E</strong>・<strong>A</strong>・<strong>D</strong>・<strong>G</strong>・<strong>B</strong>・<strong>E</strong></em>）。第6弦から第1弦の順です。</li>
          <li><strong>エレキベースとコントラバス（4本：E – A – D – G）：</strong><em>「<strong>ミ</strong>・<strong>ラ</strong>・<strong>レ</strong>・<strong>ソ</strong>」</em>。ギターの低いほうの4本と同じ音名で1オクターブ低く、完全4度ずつです。</li>
          <li><strong>ヴァイオリン（4本：G – D – A – E）：</strong><em>「<strong>ソ</strong>・<strong>レ</strong>・<strong>ラ</strong>・<strong>ミ</strong>」</em>。完全5度ずつ上がります！</li>
          <li><strong>ヴィオラとチェロ（4本：C – G – D – A）：</strong><em>「<strong>ド</strong>・<strong>ソ</strong>・<strong>レ</strong>・<strong>ラ</strong>」</em>。Cから、完全5度ずつ上がります。</li>
          <li><strong>ウクレレ（G – C – E – A）：</strong><em>「<strong>ソ</strong>・<strong>ド</strong>・<strong>ミ</strong>・<strong>ラ</strong>」</em>。英語圏では、<em>「My Dog Has Fleas」</em>という短い節で調弦を確かめます！ この楽器だけは例外で、G弦は高く調弦され、いちばん低い弦はCです。</li>
        </ul>

        <h3>4. 曲で覚える音程（音つき）</h3>
        <p>
          それぞれの音程を、よく知っている曲の出だしと結びつけましょう：
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>短2度（半音1つ）と長2度（半音2つ）</strong>
              <span>• <strong>短2度：</strong><em>「ジョーズ」のテーマ</em>（上行）／<em>「エリーゼのために」</em>（下行）。<br>• <strong>長2度：</strong><em>「チューリップ」</em>または<em>「かえるの合唱」</em>。</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ m2</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>短3度（半音3つ）と長3度（半音4つ）</strong>
              <span>• <strong>短3度：</strong><em>「春の小川」</em>（上行）／<em>「ちょうちょう」</em>（下行）。<br>• <strong>長3度：</strong><em>「聖者の行進」</em>（上行）／<em>「運命」の冒頭</em>（下行）。</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ M3</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>完全4度（半音5つ）とトライトーン（半音6つ）</strong>
              <span>• <strong>完全4度：</strong><em>「蛍の光」</em>または<em>「赤とんぼ」</em>。<br>• <strong>トライトーン（増4度／減5度）：</strong><em>「ザ・シンプソンズ」</em>または<em>「マリア」（ウエスト・サイド・ストーリー）</em>。</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ トライトーン</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>完全5度（半音7つ）、長6度（半音9つ）、オクターブ（半音12個）</strong>
              <span>• <strong>完全5度：</strong><em>「スター・ウォーズ」のテーマ</em>または<em>「きらきら星」</em>（2音目から3音目）。<br>• <strong>長6度：</strong><em>「マイ・ボニー」</em>。<br>• <strong>オクターブ：</strong><em>「虹の彼方に」</em>。</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ P5</button>
          </div>
        </div>

        <h3>5. モード、三和音、リズムの言葉</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>7つのモードの順番（CからBまでの白鍵）</h5>
            <p>
              <strong><u>イ</u>オニア – <u>ド</u>リア – <u>フ</u>リジア – <u>リ</u>ディア – <u>ミ</u>クソリディア – <u>エ</u>オリア – <u>ロ</u>クリア</strong><br> 頭の文字をつなげて：<em>「<strong>イ</strong><strong>ド</strong><strong>フ</strong><strong>リ</strong><strong>ミ</strong><strong>エ</strong><strong>ロ</strong>」</em>。<br>
              <strong>特性音で聴き分けるコツ：</strong><br> • 長調系＋明るい<strong>♯4</strong>＝<strong>リディア</strong><br> • 長調系＋ブルースのような<strong>♭7</strong>＝<strong>ミクソリディア</strong><br> • 短調系＋明るい<strong>♮6</strong>＝<strong>ドリア</strong><br> • 短調系＋異国風の<strong>♭2</strong>＝<strong>フリジア</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>リズムの言葉と、三和音の公式</h5>
            <p>
              <strong>拍の分け方を声に出す：</strong><br> • 4分音符（♩）：<em>「ター」</em>／<em>「パン」</em><br> • 8分音符2つ（♪♪）：<em>「タタ」</em>／<em>「モモ」</em><br> • 8分3連符（1拍に3つ）：<em>「タタタ」</em>／<em>「バナナ」</em><br> • 16分音符4つ（1拍に4つ）：<em>「タカタカ」</em>／<em>「くだもの」</em><br>
              <strong>三和音の半音の公式：</strong><br> • <strong>長三和音＝4 + 3</strong> • <strong>短三和音＝3 + 4</strong><br> • <strong>減三和音＝3 + 3</strong> • <strong>増三和音＝4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `,
    ko: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">암기법과 실전</span>
        <h2>음악 공부 암기법: 바로 머리에 남는 음악 지식</h2>
        <p class="article-lead">
          재미있는 말이나 노래는 10초면 외워지는데, 딱딱한 글자 줄은 왜 5분 뒤에 사라질까요? 뇌는 <strong>그림, 이야기, 운율, 리듬</strong>을 좋아해요. 한국의 음악 수업에서 많이 쓰는 쓸모 있는 암기법을 한눈에 모았어요.
        </p>

        <h3>1. 5도권과 조표</h3>
        <p>
          5도권에서는 시계 방향으로 완전5도씩 올라가며(걸음마다 <strong>♯</strong>이 하나씩 늘어요), 시계 반대 방향으로 완전5도씩 내려가요(걸음마다 <strong>♭</strong>이 하나씩 늘어요):
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>올림표 조 (♯ 1개~6개): G – D – A – E – B – F♯</h5>
            <p>
              <strong>“<u>사</u> <u>라</u> <u>가</u> <u>마</u> <u>나</u> <u>바</u>”</strong> (사장조, 라장조, 가장조, 마장조, 나장조, 올림바장조)<br>
              <em>♯이 붙는 순서:</em> “<strong>파 도 솔 레 라 미 시</strong>”.<br>
              다장조(조표 없음)에서 시작 → 1♯ = 사장조, 2♯ = 라장조, 3♯ = 가장조, 4♯ = 마장조, 5♯ = 나장조, 6♯ = 올림바장조.
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>내림표 조 (♭ 1개~6개): F – B♭ – E♭ – A♭ – D♭ – G♭</h5>
            <p>
              <strong>“<u>바</u> <u>나</u> <u>마</u> <u>가</u> <u>라</u> <u>사</u>”</strong> (바장조 다음부터는 모두 ‘내림’이 붙어요)<br>
              <em>♭이 붙는 순서:</em> “<strong>시 미 라 레 솔 도 파</strong>”. ♯의 순서를 거꾸로 읽으면 돼요.<br>
              1♭ = 바장조, 2♭ = 내림나장조, 3♭ = 내림마장조, 4♭ = 내림가장조, 5♭ = 내림라장조, 6♭ = 내림사장조.
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>조표를 보고 조성을 읽는 빠른 요령</h4>
          <ul class="article-steps-list">
            <li><strong>올림표(♯):</strong> <em>맨 오른쪽 ♯</em>의 자리가 언제나 계이름 <strong>‘시’(이끎음, 7음)</strong>예요. 거기서 <strong>반음 위</strong>가 ‘도’, 곧 장조의 으뜸음이에요! (예: 마지막 ♯이 <em>C♯</em> → 반음 위 = <strong>라장조, D</strong>).</li>
            <li><strong>내림표(♭):</strong> <em>맨 오른쪽 ♭</em>의 자리가 계이름 <strong>‘파’</strong>예요. 그리고 <em>끝에서 두 번째 ♭</em>이 바로 장조의 으뜸음이에요! (예: ♭ 3개 = B♭, <strong>E♭</strong>, A♭ → <strong>내림마장조</strong>. ♭ 1개 = <strong>바장조</strong>는 따로 외워요).</li>
            <li><strong>나란한조인 단조 찾기:</strong> 장조의 으뜸음에서 <strong>반음 3개(단3도) 아래</strong>로 내려가면 돼요. 계이름 ‘라’의 자리예요(다장조 → 가단조, 사장조 → 마단조).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ 5도권 바로 써 보기</button>
        </div>

        <h3>2. 높은음·낮은음·알토표의 줄과 칸</h3>
        <p>
          악보를 읽을 때 줄을 하나하나 셀 필요가 없어요. <strong>아래에서 위로</strong> 읽는 이 말들을 외우면 바로 기준이 생겨요:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>높은음자리표 • 네 칸: F – A – C – E</strong>
              <span>아래에서 위로 <strong>“파 라 도 미”</strong>예요. 영어 음이름으로는 <strong>“FACE”</strong>(얼굴)라는 낱말이 돼요.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>높은음자리표 • 다섯 줄: E – G – B – D – F</strong>
              <span><em>“<strong>미 솔 시 레 파</strong>”</em>. 한 음씩 건너뛰며 소리 내어 읽어 보세요.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>낮은음자리표 • 다섯 줄: G – B – D – F – A</strong>
              <span><em>“<strong>솔 시 레 파 라</strong>”</em>. 높은음자리표의 줄 이름에서 맨 앞 ‘미’를 빼고 끝에 ‘라’를 붙인 것과 같아요.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>낮은음자리표 • 네 칸: A – C – E – G</strong>
              <span><em>“<strong>라 도 미 솔</strong>”</em>. 가운데 ‘도 미 솔’은 익숙한 으뜸화음이에요.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>세 음자리표의 기준점 (사·바·다음자리표)</strong>
              <span>• <strong>높은음자리표 = 사음자리표(G):</strong> 달팽이 모양이 둘째 줄(<strong>G4</strong>)을 감아요.<br>• <strong>낮은음자리표 = 바음자리표(F):</strong> 두 점이 넷째 줄(<strong>F3</strong>)을 사이에 둬요. <em>바꿔 읽는 요령:</em> 낮은음자리표의 음은 높은음자리표의 같은 자리보다 이름이 <strong>두 음(3도) 위</strong>예요(맨 아랫줄: <strong>E</strong> → <strong>G</strong>)!<br>• <strong>알토표 = 다음자리표(C):</strong> 가운데 오목한 곳이 꼭 셋째 줄, <strong>가온다(C4)</strong>를 가리켜요!</span>
            </div>
          </div>
        </div>

        <h3>3. 기타, 베이스, 현악기, 우쿨렐레의 개방현</h3>
        <p>
          줄 이름은 보통 <strong>가장 낮은(굵은) 줄에서 가장 높은(가는) 줄로</strong> 외워요:
        </p>
        <ul class="article-steps-list">
          <li><strong>기타 (6줄: E – A – D – G – B – E):</strong> <em>“<strong>미 라 레 솔 시 미</strong>”</em>. 맨 굵은 줄과 맨 가는 줄이 모두 ‘미’예요.</li>
          <li><strong>베이스 기타와 콘트라베이스 (4줄: E – A – D – G):</strong> <em>“<strong>미 라 레 솔</strong>”</em>. 기타의 낮은 네 줄보다 한 옥타브 낮아요(모두 완전4도씩 위로).</li>
          <li><strong>바이올린 (4줄: G – D – A – E):</strong> <em>“<strong>솔 레 라 미</strong>”</em>. ‘파도<strong>솔레라미</strong>시’ 안에 그대로 들어 있어요. 완전5도씩 위로 올라가요!</li>
          <li><strong>비올라와 첼로 (4줄: C – G – D – A):</strong> <em>“<strong>도 솔 레 라</strong>”</em>. 이것도 ‘파<strong>도솔레라</strong>미시’ 안에 있어요(C부터 완전5도씩 위로).</li>
          <li><strong>우쿨렐레 (4줄, C 조율: G – C – E – A):</strong> <em>“<strong>솔 도 미 라</strong>”</em>. 영어권에서는 <em>“My Dog Has Fleas”</em>라는 짧은 가락으로 조율을 확인해요! 우쿨렐레는 예외예요. G줄은 높게 조율하고, 가장 낮은 줄은 C예요.</li>
        </ul>

        <h3>4. 노래 첫머리로 음정 바로 알아듣기</h3>
        <p>
          귀에 가장 좋은 암기법은 첫머리에 바로 그 음정이 나오는 익숙한 멜로디예요. 음정을 눌러 바로 들어 보세요:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>단2도 (반음 1개)와 장2도 (반음 2개)</strong>
              <span>• <strong>단2도:</strong> <em>“죠스”</em>(위로) / <em>“엘리제를 위하여”</em>(아래로).<br>• <strong>장2도:</strong> <em>“학교종”</em>(솔→라) 또는 <em>“생일 축하합니다”</em>(같은 음을 되풀이한 다음).</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ 단2도</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>단3도 (반음 3개)와 장3도 (반음 4개)</strong>
              <span>• <strong>단3도:</strong> <em>브람스의 “자장가”</em>(위로) / <em>“나비야”</em> 또는 <em>“산토끼”</em>(아래로, 솔→미).<br>• <strong>장3도:</strong> <em>“성자의 행진”</em>(위로), <em>베토벤 “운명” 교향곡의 첫머리</em>(아래로).</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ 장3도</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>완전4도 (반음 5개)와 트라이톤 (반음 6개)</strong>
              <span>• <strong>완전4도:</strong> <em>“애국가”</em>(‘동해’, 솔→도) 또는 <em>바그너의 “결혼 행진곡”</em>.<br>• <strong>트라이톤(증4도 / 감5도):</strong> <em>“심슨 가족”</em> 또는 <em>“마리아”(웨스트 사이드 스토리)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ 트라이톤</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>완전5도 (반음 7개), 장6도 (반음 9개), 옥타브 (반음 12개)</strong>
              <span>• <strong>완전5도:</strong> <em>“스타워즈” 메인 테마</em> 또는 <em>“작은 별”</em>(‘반짝’에서 다음 ‘반짝’으로).<br>• <strong>장6도:</strong> <em>“My Bonnie”</em>.<br>• <strong>옥타브:</strong> <em>“Over the Rainbow”</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ 완전5도</button>
          </div>
        </div>

        <h3>5. 교회선법, 3화음, 리듬 말</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>교회선법 7개를 순서대로</h5>
            <p>
              흰건반 <strong>C – D – E – F – G – A – B</strong>에서 차례로 시작해요:<br>
              <strong><u>아</u>이오니안 – <u>도</u>리안 – <u>프</u>리지안 – <u>리</u>디안 – <u>믹</u>솔리디안 – <u>에</u>올리안 – <u>로</u>크리안</strong><br>
              첫 글자만 이어서: <em>“<strong>아 도 프 리 믹 에 로</strong>”</em>.<br>
              <strong>특징음으로 빨리 알아듣기:</strong><br>
              • 장조 + 높은 <strong>♯4</strong>(떠 있는 듯) = <strong>리디안</strong><br>
              • 장조 + 낮은 <strong>♭7</strong>(블루스와 록 느낌) = <strong>믹솔리디안</strong><br>
              • 단조 + 밝은 <strong>♮6</strong> = <strong>도리안</strong><br>
              • 단조 + 어두운 <strong>♭2</strong>(플라멩코) = <strong>프리지안</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>리듬 말과 3화음 공식</h5>
            <p>
              <strong>계산하지 말고 말로 하는 리듬:</strong><br>
              • 4분음표 (♩): <em>“타”</em> / <em>“빵”</em><br>
              • 8분음표 두 개 (♪♪): <em>“티티”</em> / <em>“사과”</em><br>
              • 8분 셋잇단음표 (한 박에 3개): <em>“바나나”</em> / <em>“옥수수”</em><br>
              • 16분음표 네 개 (한 박에 4개): <em>“티리티리”</em> / <em>“해바라기”</em><br>
              <strong>3화음의 간격 (반음 수):</strong><br>
              • <strong>장3화음 = 4 + 3</strong> (먼저 장3도, 그다음 단3도)<br>
              • <strong>단3화음 = 3 + 4</strong> (먼저 단3도, 그다음 장3도)<br>
              • <strong>감3화음 = 3 + 3</strong> • <strong>증3화음 = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `,
    hu: `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Emlékeztetők és gyakorlat</span>
        <h2>Emlékeztetők a zenetanuláshoz: tudás, amely azonnal megmarad</h2>
        <p class="article-lead">
          Miért jegyzünk meg tíz másodperc alatt egy vicces mondatot egy fürge cicáról – miközben a száraz betűsorok öt perc múlva már el is tűntek? Az agyunk szereti a <strong>képeket, a történeteket, a rímeket és a ritmust</strong>. Itt egy helyen megtalálod a leghasznosabb emlékeztetőket kottához, hangnemekhez, húrokhoz és hangközökhöz.
        </p>

        <h3>1. Kvintkör és a hangnemek előjegyzése</h3>
        <p>
          A kvintkörben a hangnemek az óramutató járásával megegyező irányban tiszta kvintekkel lépnek felfelé (minden lépésnél eggyel több a <strong>♯</strong>), ellenkező irányban kvintekkel lefelé (minden lépésnél eggyel több a <strong>♭</strong>):
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Keresztes hangnemek (1♯–6♯): G – D – A – E – H – Fisz</h5>
            <p>
              <strong>„<u>G</u>yere, <u>D</u>alolj <u>A</u>z <u>E</u>rdőben <u>H</u>alkan <u>F</u>ütyülve!”</strong><br>
              <em>A keresztek sorrendje:</em> „<strong>F</strong>ürge <strong>C</strong>ica <strong>G</strong>ombolyagot <strong>D</strong>obál, <strong>A</strong>ztán <strong>E</strong>ste <strong>H</strong>everészik.”<br>
              Kiindulás a C-dúr (nincs előjegyzés) → 1♯ = G-dúr, 2♯ = D-dúr, 3♯ = A-dúr, 4♯ = E-dúr, 5♯ = H-dúr, 6♯ = Fisz-dúr.
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Bés hangnemek (1♭–6♭): F – B – Esz – Asz – Desz – Gesz</h5>
            <p>
              <strong>„<u>F</u>áradt <u>B</u>éka <u>E</u>ste <u>A</u>lszik, <u>D</u>élben <u>G</u>uggol.”</strong><br>
              <em>A bék sorrendje:</em> „<strong>B</strong>átor <strong>E</strong>gér <strong>A</strong>lmát <strong>D</strong>ézsmál, <strong>G</strong>esztenyét <strong>C</strong>ipel <strong>F</strong>észkébe.”<br>
              1♭ = F-dúr, 2♭ = B-dúr, 3♭ = Esz-dúr, 4♭ = Asz-dúr, 5♭ = Desz-dúr, 6♭ = Gesz-dúr.
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Két gyors profi trükk a hangnem leolvasásához a kotta elején</h4>
          <ul class="article-steps-list">
            <li><strong>Kereszteknél (♯):</strong> az előjegyzés jobb szélén álló <em>legutolsó kereszt</em> mindig a <strong>vezetőhang (VII. fok)</strong>. Lépj onnan <strong>egy félhanggal feljebb</strong> – és már meg is van a dúr hangnem! (Példa: az utolsó kereszt a <em>Cisz</em> → egy félhanggal feljebb = <strong>D-dúr</strong>.)</li>
            <li><strong>Béknél (♭):</strong> az <em>utolsó előtti ♭</em> közvetlenül elárulja a dúr hangnem nevét! (Példa: 3 bé = B, <strong>Esz</strong>, Asz → <strong>Esz-dúr</strong>. Csak az 1♭ = <strong>F-dúr</strong> esetet kell külön megjegyezned.)</li>
            <li><strong>A párhuzamos moll hangnem megkeresése:</strong> számolj a dúr alaphangjától <strong>3 félhangot (egy kis tercet) lefelé</strong> (vagy olvasd le a VI. fokon: C-dúr → a-moll, G-dúr → e-moll).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Tovább az interaktív kvintkörhöz</button>
        </div>

        <h3>2. Vonalak és vonalközök violin-, basszus- és altkulcsban</h3>
        <p>
          Kottaolvasáskor nem kell minden vonalat külön leszámolnod – ezekkel a mondatokkal (mindig <strong>alulról felfelé</strong> olvasva) azonnal biztos támpontod van:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Violinkulcs • 4 vonalköz: F – A – C – E</strong>
              <span>Alulról felfelé olvasva az angol <strong>„FACE”</strong> (arc) szót adja ki – vagy ezt a mondatot: <em>„<strong>F</strong>áradt <strong>A</strong> <strong>C</strong>ica <strong>E</strong>ste.”</em></span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Violinkulcs • 5 vonal: E – G – H – D – F</strong>
              <span><em>„<strong>E</strong>gy <strong>G</strong>ólya <strong>H</strong>ajnalban <strong>D</strong>alolva <strong>F</strong>ürdik.”</em></span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Basszuskulcs • 5 vonal: G – H – D – F – A</strong>
              <span><em>„<strong>G</strong>azdag <strong>H</strong>úsleves <strong>D</strong>élben <strong>F</strong>riss <strong>A</strong>sztalon.”</em></span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Basszuskulcs • 4 vonalköz: A – C – E – G</strong>
              <span><em>„<strong>A</strong>pró <strong>C</strong>inke <strong>E</strong>ste <strong>G</strong>ubbaszt.”</em></span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>A 3 kulcs támpontja (G-, F- és C-kulcs)</strong>
              <span>• <strong>Violinkulcs = G-kulcs:</strong> a csigavonal a 2. vonalat (<strong>g'</strong>) öleli körül.<br>• <strong>Basszuskulcs = F-kulcs:</strong> a két pont a 4. vonalat (<strong>f</strong>) fogja közre. <em>Átszámítási trükk:</em> a basszuskulcsban minden hang neve <strong>két fokkal (egy terccel) magasabb</strong>, mint ugyanazon a helyen a violinkulcsban (legalsó vonal: <strong>e'</strong> → <strong>G</strong>)!<br>• <strong>Altkulcs = C-kulcs:</strong> a középső bemélyedés pontosan a 3. vonalra mutat = ez az <strong>egyvonalas C (c')</strong>!</span>
            </div>
          </div>
        </div>

        <h3>3. Üres húrok gitáron, basszusgitáron, vonósokon és ukulelén</h3>
        <p>
          A húrokra szóló mondatokat alapesetben <strong>a legmélyebb (legvastagabb) húrtól a legmagasabb (legvékonyabb) felé</strong> mondjuk:
        </p>
        <ul class="article-steps-list">
          <li><strong>Gitár (6 húr: E – A – D – G – H – E):</strong> <em>„<strong>E</strong>z <strong>A</strong> <strong>D</strong>allam <strong>G</strong>itáron <strong>H</strong>angzik <strong>E</strong>l.”</em></li>
          <li><strong>Basszusgitár és nagybőgő (4 húr: E – A – D – G):</strong> <em>„<strong>E</strong>z <strong>A</strong> <strong>D</strong>allam <strong>G</strong>ördül.”</em> – egy oktávval mélyebb, mint a gitár négy mély húrja (csupa tiszta kvart felfelé).</li>
          <li><strong>Hegedű (4 húr: G – D – A – E):</strong> <em>„<strong>G</strong>yere, <strong>D</strong>alolj <strong>A</strong>z <strong>E</strong>rdőben!”</em> – pontosan a kvintkör első négy lépése tiszta kvintekkel felfelé!</li>
          <li><strong>Brácsa és cselló (4 húr: C – G – D – A):</strong> <em>„<strong>C</strong>ica <strong>G</strong>ombolyagot <strong>D</strong>obál <strong>A</strong>lattam.”</em> – ugyancsak tiszta kvintek felfelé, C-től.</li>
          <li><strong>Ukulele (4 húr C-hangolásban: G – C – E – A):</strong> <em>„<strong>G</strong>yors <strong>C</strong>ica <strong>E</strong>ste <strong>A</strong>lszik.”</em> – és a négy üres húr hangzása pontosan illik a <em>„My Dog Has Fleas”</em> dallamára! Kivétel a szabály alól: a G-húr magasra van hangolva, a legmélyebb húr a C.</li>
        </ul>

        <h3>4. Hangközök felismerése dalkezdetekről</h3>
        <p>
          A hallásod legerősebb kapaszkodói azok az ismert dallamok, amelyeknek az elején éppen a keresett hangköz szerepel. Koppints egy hangközre, és azonnal meghallgathatod:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Kis szekund (1 félhang) és nagy szekund (2 félhang)</strong>
              <span>• <strong>Kis szekund:</strong> <em>A cápa (Jaws)</em> felfelé / <em>Für Elise</em> lefelé.<br>• <strong>Nagy szekund:</strong> <em>János bácsi</em> (1. → 2. hang) vagy <em>Happy Birthday</em> (az ismételt hang után).</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ k2</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Kis terc (3 félhang) és nagy terc (4 félhang)</strong>
              <span>• <strong>Kis terc:</strong> <em>Greensleeves</em> felfelé / <em>Zsipp-zsupp, kender-zsupp</em> vagy <em>Hey Jude</em> lefelé (szó–mi).<br>• <strong>Nagy terc:</strong> <em>Boci, boci tarka</em> vagy <em>Oh When the Saints</em> (felfelé), <em>Summertime</em> (lefelé).</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ N3</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiszta kvart (5 félhang) és tritónusz (6 félhang)</strong>
              <span>• <strong>Kvart:</strong> <em>Nászinduló (Lohengrin)</em> vagy <em>Amazing Grace</em>.<br>• <strong>Tritónusz (bőv. 4 / szűk. 5):</strong> <em>A Simpson család („The Simp-sons”)</em> vagy <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Tritónusz</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Kvint (7 félhang), szext (9 félhang) és oktáv (12 félhang)</strong>
              <span>• <strong>Kvint:</strong> <em>Ábécédé, rajtam kezdé</em> (a „bé” és a „cé” között) vagy <em>Star Wars (főtéma)</em>.<br>• <strong>Nagy szext (9 félhang):</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Oktáv (12 félhang):</strong> <em>Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ Kvint</button>
          </div>
        </div>

        <h3>5. Modális hangsorok, hármashangzatok és ritmusnevek</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>A 7 modális hangsor (módusz) helyes sorrendben</h5>
            <p>
              A <strong>C – D – E – F – G – A – H</strong> fehér billentyűkből levezetve:<br>
              <strong><u>I</u>ón – <u>D</u>ór – <u>F</u>ríg – <u>L</u>íd – <u>M</u>ixolíd – <u>E</u>ol – <u>L</u>okriszi</strong><br>
              Emlékeztető: <em>„<strong>I</strong>ldi <strong>D</strong>élben <strong>F</strong>agyit <strong>L</strong>akmározott, <strong>M</strong>ari <strong>E</strong>pret <strong>L</strong>opkodott.”</em><br>
              <strong>Hallás utáni rövidítés a karakterhanggal:</strong><br>
              • dúr + magas <strong>♯4</strong> (lebegő) = <strong>líd</strong><br>
              • dúr + mély <strong>♭7</strong> (bluesos, rockos) = <strong>mixolíd</strong><br>
              • moll + világos <strong>♮6</strong> = <strong>dór</strong><br>
              • moll + sötét <strong>♭2</strong> (flamenco) = <strong>fríg</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Ritmusnevek, szavak és a hármashangzatok képlete</h5>
            <p>
              <strong>Mondjuk a ritmust, ne számoljuk:</strong><br>
              • Negyed (♩): <em>„tá”</em> / <em>„Lépj!”</em><br>
              • Nyolcadpár (♪♪): <em>„ti-ti”</em> / <em>„al-ma”</em><br>
              • Nyolcadtriola (3 egy ütésre): <em>„tri-o-la”</em> / <em>„ka-ka-ó”</em><br>
              • Négy tizenhatod (4 egy ütésre): <em>„ti-ri-ti-ri”</em> / <em>„cso-ko-lá-dé”</em><br>
              <strong>Hármashangzatok távolságai (félhangban):</strong><br>
              • <strong>Dúr = 4 + 3</strong> (előbb nagy terc, aztán kis terc)<br>
              • <strong>Moll = 3 + 4</strong> (előbb kis terc, aztán nagy terc)<br>
              • <strong>Szűkített = 3 + 3</strong> • <strong>Bővített = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `
  }))
});
