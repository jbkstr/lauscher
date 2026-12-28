// Lauscher • Wissen – articles/18-temperament
"use strict";

registerArticle({
  id: "art-temperament",
  icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.5 2.5v8a3.5 3.5 0 0 0 7 0v-8\"/><path d=\"M12 14v7.5\"/><path d=\"M9.5 21.5h5\"/><path d=\"M18.5 5.5c1 1.2 1 3 0 4.2\"/><path d=\"M20.8 3.8c2 2.2 2 5.4 0 7.6\"/></svg>",
  badgeClass: "badge-sage",
  title: text({
    "de": "Warum ist das Klavier absichtlich verstimmt?",
    "en": "Why Is the Piano Deliberately Out of Tune?",
    "fr": "Pourquoi le piano est-il volontairement faux ?",
    "es": "¿Por qué el piano está desafinado a propósito?",
    "it": "Perché il pianoforte è stonato di proposito?",
    "nl": "Waarom is de piano opzettelijk ontstemd?",
    "da": "Hvorfor er klaveret stemt lidt falskt med vilje?",
    "no": "Hvorfor er pianoet stemt litt falskt med vilje?",
    "pl": "Dlaczego fortepian jest celowo rozstrojony?",
    "cs": "Proč je klavír schválně rozladěný?",
    "tr": "Piyano neden bilerek akortsuz?",
    "uk": "Чому фортепіано навмисно розстроєне?",
    "ur": "پیانو جان بوجھ کر بے سُرا کیوں ہے؟",
    "ar": "لماذا البيانو غير مضبوط عن قصد؟",
    sv: "Varför är pianot ostämt med flit?",
    el: "Γιατί το πιάνο είναι επίτηδες ξεκούρδιστο;",
    fi: "Miksi piano on tarkoituksella epävireessä?",
    pt: "Por que o piano é desafinado de propósito?",
    ja: "ピアノは、なぜわざとずらして調律する？",
    ko: "피아노는 왜 일부러 어긋나게 조율할까요?",
    hu: "Miért hangoljuk el szándékosan a zongorát?"
  }),
  subtitle: text({
    "de": "Reine und gleichstufige Stimmung, das Pythagoreische Komma und was „Sweetened“ im Stimmgerät bedeutet",
    "en": "Just and equal temperament, the Pythagorean comma and what “Sweetened” means in the tuner",
    "fr": "Accord juste et tempérament égal, le comma pythagoricien et ce que signifie « Sweetened » dans l’accordeur",
    "es": "Afinación justa y temperamento igual, la coma pitagórica y qué significa «Sweetened» en el afinador",
    "it": "Intonazione naturale e temperamento equabile, il comma pitagorico e cosa significa «Sweetened» nell’accordatore",
    "nl": "Reine en gelijkzwevende stemming, het komma van Pythagoras en wat “Sweetened” in het stemapparaat betekent",
    "da": "Ren og ligesvævende stemning, det pythagoræiske komma og hvad »Sweetened« betyder i tuneren",
    "no": "Ren og likesvevende stemming, det pytagoreiske kommaet og hva «Sweetened» betyr i stemmeapparatet",
    "pl": "Strój naturalny i równomiernie temperowany, komat pitagorejski i co oznacza „Sweetened” w tunerze",
    "cs": "Čisté a rovnoměrně temperované ladění, pythagorejské koma a co v ladičce znamená „Sweetened“",
    "tr": "Saf ve eşit tamperaman, Pisagor koması ve akort cihazındaki „Sweetened”ın anlamı",
    "uk": "Чистий і рівномірно темперований стрій, піфагорова кома і що означає «Sweetened» у тюнері",
    "ur": "خالص اور مساوی ٹیمپرامنٹ، فیثاغورثی کوما اور ٹیونر میں «Sweetened» کا مطلب",
    "ar": "الضبط النقي والمعدّل المتساوي، والكوما الفيثاغورية، وما معنى «Sweetened» في الموالف",
    sv: "Ren och liksvävande stämning, det pythagoreiska kommat och vad ”Sweetened” betyder i stämapparaten",
    el: "Φυσικό και συγκερασμένο κούρδισμα, το πυθαγόρειο κόμμα και τι σημαίνει «Sweetened» στο κουρδιστήρι",
    fi: "Puhdas ja tasavireinen viritys, pythagoralainen komma ja mitä ”Sweetened” tarkoittaa viritysmittarissa",
    pt: "Afinação pura e temperamento igual, a coma pitagórica e o que “Sweetened” significa no afinador",
    ja: "純正律と平均律、ピタゴラスコンマ、そしてチューナーの「スウィートン」の意味",
    ko: "순정률과 평균율, 피타고라스 콤마, 그리고 튜너의 ‘Sweetened’가 뜻하는 것",
    hu: "Tiszta és egyenletes hangolás, a püthagoraszi komma, és mit jelent a hangolóban a „Sweetened”"
  }),
  tag: text({
    "de": "Stimmung & Akustik",
    "en": "Tuning & Acoustics",
    "fr": "Accord & Acoustique",
    "es": "Afinación y acústica",
    "it": "Accordatura e acustica",
    "nl": "Stemming & Akoestiek",
    "da": "Stemning & akustik",
    "no": "Stemming & akustikk",
    "pl": "Strój i akustyka",
    "cs": "Ladění a akustika",
    "tr": "Akort ve akustik",
    "uk": "Стрій та акустика",
    "ur": "ٹیوننگ اور صوتیات",
    "ar": "الضبط والصوتيات",
    sv: "Stämning & akustik",
    el: "Κούρδισμα και ακουστική",
    fi: "Viritys ja akustiikka",
    pt: "Afinação e acústica",
    ja: "音律と音響",
    ko: "조율과 음향",
    hu: "Hangolás és akusztika"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Stimmung &amp; Akustik</span>
        <h2>Ein Kompromiss, den du jeden Tag hörst</h2>
        <p class="article-lead">
          Ein frisch gestimmtes Klavier ist streng genommen in fast allen Intervallen ein klein wenig verstimmt – und zwar mit voller Absicht. Nur so kann man auf derselben Klaviatur in allen 24 Dur- und Molltonarten spielen. Dahinter steckt ein Rechenproblem, das Musiker:innen seit über 2.000 Jahren beschäftigt.
        </p>

        <h3>Reine Intervalle: einfache Zahlenverhältnisse</h3>
        <p>
          Klingen zwei Töne besonders ruhig zusammen, stehen ihre Frequenzen in einem einfachen Verhältnis: Oktave <strong>2 : 1</strong>, Quinte <strong>3 : 2</strong>, große Terz <strong>5 : 4</strong>. Ihre Obertöne passen dann genau aufeinander, und nichts schwebt.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Zum Artikel „Konsonanz &amp; Dissonanz“ →</button>
        </div>

        <h3>Das Problem: Zwölf Quinten gehen nicht auf</h3>
        <p>
          Stapelt man zwölf reine Quinten übereinander (C – G – D – A – E – …), landet man wieder bei C, sieben Oktaven höher. Eigentlich. Tatsächlich ist der Quintenturm ein kleines Stück zu hoch: (3/2)¹² ergibt etwa 129,75, sieben Oktaven aber genau 2⁷ = 128. Diese Lücke von rund 23,5 Cent – fast ein Viertel Halbton – heißt <strong>Pythagoreisches Komma</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Hör-Check: das Komma</h4>
          <p>Erst das normale C, dann beide gleichzeitig: das C am Ende von zwölf reinen Quinten (zurück in die Ausgangsoktave geholt) zusammen mit dem Original. Das Wabern ist die Lücke, die irgendwo im System verschwinden muss.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Original-C</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ Quinten-C + Original-C</button>
          </div>
        </div>

        <h3>Die Lösung: alle Halbtöne gleich groß</h3>
        <p>Die <strong>gleichstufige Stimmung</strong> verteilt das Komma gerecht auf alle zwölf Quinten. Jeder Halbton ist exakt gleich groß (100 Cent). Die Folgen:</p>
        <ul class="article-steps-list">
          <li><strong>Quinten:</strong> nur knapp 2 Cent zu klein – praktisch rein. Du hörst höchstens eine langsame Schwebung.</li>
          <li><strong>Große Terzen:</strong> rund 14 Cent zu groß. Wer genau hinhört, bemerkt ein schnelles Flirren im Klang.</li>
          <li><strong>Dafür:</strong> Jede Tonart klingt gleich gut, und Modulieren oder Transponieren ist grenzenlos möglich.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Hör-Check: rein gegen gleichstufig</h4>
          <p>Achte auf das schnelle Flattern bei der gleichstufigen Terz – bei der reinen Terz steht der Klang still. Bei den Quinten ist der Unterschied viel kleiner.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Reine große Terz (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Gleichstufige große Terz</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Reine Quinte (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Gleichstufige Quinte</button>
          </div>
        </div>

        <h3>Ein Blick in die Geschichte</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pythagoreisch (Mittelalter)</h5>
            <p>Reine Quinten, dafür sehr scharfe Terzen – passend zu einer Musik, die vor allem auf Quinten und Oktaven baute.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Mitteltönig (Renaissance &amp; Frühbarock)</h5>
            <p>Reine große Terzen, dafür eine unbrauchbare „Wolfsquinte“. Entfernte Tonarten klangen schief und wurden gemieden.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Wohltemperiert &amp; gleichstufig</h5>
            <p>Bachs <em>Wohltemperiertes Klavier</em> (1722) zeigte, dass man in allen 24 Tonarten spielen kann – noch mit leichten Farbunterschieden. Die völlig gleichstufige Stimmung setzte sich im 19. Jahrhundert durch und ist heute Standard.</p>
          </div>
        </div>

        <h3>Was das Stimmgerät damit zu tun hat</h3>
        <ul class="article-steps-list">
          <li><strong>Gleichstufig:</strong> die Standard-Einstellung. Jede Saite wird auf ihre gleichstufige Tonhöhe gestimmt.</li>
          <li><strong>Sweetened (Gitarre, unter „Intonation“):</strong> Die Bünde sind gleichstufig gesetzt, doch beim Greifen ziehen Saitenspannung und Fingerdruck viele Töne leicht nach oben. Die Sweetened-Stimmung stimmt deshalb die meisten Saiten um 0,5 bis gut 2 Cent tiefer, die H-Saite bleibt der Bezug. Offene Akkorde in der ersten Lage klingen dadurch runder.</li>
          <li><strong>Railsback (Klavier, unter „Spreizung“):</strong> Klaviersaiten sind steif, ihre Obertöne liegen etwas zu hoch. Klavierstimmer:innen spreizen deshalb die Oktaven: den Bass tiefer, den Diskant höher – an den Rändern um bis zu 30 Cent. Die Kurve ist nach dem Physiker O. L. Railsback benannt.</li>
          <li><strong>Kammerton:</strong> 440 Hz für das A ist internationaler Standard. Viele Orchester stimmen etwas höher auf 442 oder 443 Hz, Barock-Ensembles oft tiefer auf 415 Hz. Im Stimmgerät stellst du den Wert über den A-Regler ein.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Stimmgerät öffnen →</button>
        </div>
      </div>
    `,
    en: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Tuning &amp; Acoustics</span>
        <h2>A compromise you hear every day</h2>
        <p class="article-lead">
          Strictly speaking, a freshly tuned piano is slightly out of tune in almost every interval – and that is entirely on purpose. It is the only way to play in all 24 major and minor keys on the same keyboard. Behind it lies a math problem that has kept musicians busy for more than 2,000 years.
        </p>

        <h3>Pure intervals: simple number ratios</h3>
        <p>
          When two notes sound especially calm together, their frequencies form a simple ratio: octave <strong>2 : 1</strong>, fifth <strong>3 : 2</strong>, major third <strong>5 : 4</strong>. Their overtones then line up exactly, and nothing beats.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Go to “Consonance &amp; Dissonance” →</button>
        </div>

        <h3>The problem: twelve fifths don’t add up</h3>
        <p>
          Stack twelve pure fifths (C – G – D – A – E – …) and you arrive back at C, seven octaves higher. In theory. In reality the tower of fifths is a tiny bit too tall: (3/2)¹² is about 129.75, but seven octaves are exactly 2⁷ = 128. This gap of about 23.5 cents – almost a quarter of a semitone – is called the <strong>Pythagorean comma</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Listening check: the comma</h4>
          <p>First the normal C, then both at once: the C at the end of twelve pure fifths (brought back to the starting octave) together with the original. The wobble is the gap that has to disappear somewhere in the system.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Original C</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ Fifths C + original C</button>
          </div>
        </div>

        <h3>The solution: all semitones the same size</h3>
        <p><strong>Equal temperament</strong> shares the comma fairly among all twelve fifths. Every semitone is exactly the same size (100 cents). The consequences:</p>
        <ul class="article-steps-list">
          <li><strong>Fifths:</strong> just under 2 cents too small – practically pure. At most you hear a slow beat.</li>
          <li><strong>Major thirds:</strong> about 14 cents too wide. Listen closely and you notice a fast shimmer in the sound.</li>
          <li><strong>In return:</strong> every key sounds equally good, and modulating or transposing has no limits.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Listening check: pure versus equal</h4>
          <p>Listen for the fast flutter in the equal-tempered third – in the pure third the sound stands still. With the fifths the difference is much smaller.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Pure major third (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Equal-tempered major third</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Pure fifth (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Equal-tempered fifth</button>
          </div>
        </div>

        <h3>A look back in history</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pythagorean (Middle Ages)</h5>
            <p>Pure fifths, but very sharp thirds – fitting for music built mainly on fifths and octaves.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Meantone (Renaissance &amp; early Baroque)</h5>
            <p>Pure major thirds, but an unusable “wolf fifth”. Remote keys sounded sour and were avoided.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Well-tempered &amp; equal</h5>
            <p>Bach’s <em>Well-Tempered Clavier</em> (1722) showed that you can play in all 24 keys – still with slight differences in color. Fully equal temperament took over in the 19th century and is the standard today.</p>
          </div>
        </div>

        <h3>What the tuner has to do with it</h3>
        <ul class="article-steps-list">
          <li><strong>Equal:</strong> the default setting. Every string is tuned to its equal-tempered pitch.</li>
          <li><strong>Sweetened (guitar, under “Intonation”):</strong> The frets are placed for equal temperament, but when you fret, string tension and finger pressure pull many notes slightly sharp. Sweetened tuning therefore lowers most strings by 0.5 to just over 2 cents, with the B string as the reference. Open chords in first position sound rounder as a result.</li>
          <li><strong>Railsback (piano, under “Stretch”):</strong> Piano strings are stiff, so their overtones sit slightly sharp. Piano tuners therefore stretch the octaves: the bass lower, the treble higher – by up to 30 cents at the extremes. The curve is named after the physicist O. L. Railsback.</li>
          <li><strong>Concert pitch:</strong> 440 Hz for A is the international standard. Many orchestras tune slightly higher to 442 or 443 Hz, Baroque ensembles often lower to 415 Hz. In the tuner you set the value with the A control.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Open the tuner →</button>
        </div>
      </div>
    `,
    fr: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Accord &amp; Acoustique</span>
        <h2>Un compromis que tu entends tous les jours</h2>
        <p class="article-lead">
          À strictement parler, un piano fraîchement accordé est légèrement faux dans presque tous les intervalles – et c’est tout à fait voulu. C’est la seule façon de jouer dans les 24 tonalités majeures et mineures sur le même clavier. Derrière cela se cache un problème de calcul qui occupe les musiciens depuis plus de 2 000 ans.
        </p>

        <h3>Les intervalles purs : des rapports simples</h3>
        <p>
          Quand deux notes sonnent particulièrement calmes ensemble, leurs fréquences forment un rapport simple : octave <strong>2 : 1</strong>, quinte <strong>3 : 2</strong>, tierce majeure <strong>5 : 4</strong>. Leurs harmoniques coïncident alors exactement, et rien ne bat.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Vers l’article « Consonance &amp; dissonance » →</button>
        </div>

        <h3>Le problème : douze quintes ne tombent pas juste</h3>
        <p>
          Empile douze quintes pures (do – sol – ré – la – mi – …) et tu reviens à do, sept octaves plus haut. En théorie. En réalité, la tour de quintes est un tout petit peu trop haute : (3/2)¹² vaut environ 129,75, mais sept octaves font exactement 2⁷ = 128. Cet écart d’environ 23,5 cents – presque un quart de demi-ton – s’appelle le <strong>comma pythagoricien</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Test d’écoute : le comma</h4>
          <p>D’abord le do normal, puis les deux en même temps : le do obtenu au bout de douze quintes pures (ramené dans l’octave de départ) avec l’original. Ce flottement, c’est l’écart qui doit disparaître quelque part dans le système.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Do original</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ Do des quintes + do original</button>
          </div>
        </div>

        <h3>La solution : tous les demi-tons de même taille</h3>
        <p>Le <strong>tempérament égal</strong> répartit équitablement le comma sur les douze quintes. Chaque demi-ton a exactement la même taille (100 cents). Les conséquences :</p>
        <ul class="article-steps-list">
          <li><strong>Quintes :</strong> à peine 2 cents trop petites – pratiquement pures. Tout au plus entends-tu un battement lent.</li>
          <li><strong>Tierces majeures :</strong> environ 14 cents trop grandes. En écoutant attentivement, on remarque un frémissement rapide dans le son.</li>
          <li><strong>En échange :</strong> chaque tonalité sonne aussi bien, et moduler ou transposer devient possible sans limite.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Test d’écoute : juste contre tempéré</h4>
          <p>Écoute le battement rapide de la tierce tempérée – dans la tierce pure, le son reste immobile. Pour les quintes, la différence est bien plus petite.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Tierce majeure pure (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Tierce majeure tempérée</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Quinte pure (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Quinte tempérée</button>
          </div>
        </div>

        <h3>Un coup d’œil sur l’histoire</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pythagoricien (Moyen Âge)</h5>
            <p>Des quintes pures, mais des tierces très tendues – adapté à une musique fondée surtout sur les quintes et les octaves.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Mésotonique (Renaissance &amp; début du baroque)</h5>
            <p>Des tierces majeures pures, mais une « quinte du loup » inutilisable. Les tonalités éloignées sonnaient faux et étaient évitées.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Bien tempéré &amp; égal</h5>
            <p><em>Le Clavier bien tempéré</em> de Bach (1722) a montré qu’on pouvait jouer dans les 24 tonalités – avec encore de légères différences de couleur. Le tempérament entièrement égal s’est imposé au XIXᵉ siècle et constitue la norme aujourd’hui.</p>
          </div>
        </div>

        <h3>Le rapport avec l’accordeur</h3>
        <ul class="article-steps-list">
          <li><strong>Tempéré :</strong> le réglage par défaut. Chaque corde est accordée sur sa hauteur en tempérament égal.</li>
          <li><strong>Sweetened (guitare, sous « Intonation ») :</strong> Les frettes sont placées pour le tempérament égal, mais en appuyant, la tension des cordes et la pression du doigt font monter légèrement de nombreuses notes. L’accord Sweetened abaisse donc la plupart des cordes de 0,5 à un peu plus de 2 cents, la corde de si servant de référence. Les accords ouverts en première position sonnent ainsi plus ronds.</li>
          <li><strong>Railsback (piano, sous « Écartement ») :</strong> Les cordes de piano sont rigides, leurs harmoniques sont donc un peu trop hautes. Les accordeurs écartent donc les octaves : les graves plus bas, les aigus plus haut – jusqu’à 30 cents aux extrémités. La courbe porte le nom du physicien O. L. Railsback.</li>
          <li><strong>Diapason :</strong> 440 Hz pour le la est la norme internationale. Beaucoup d’orchestres accordent un peu plus haut, à 442 ou 443 Hz, les ensembles baroques souvent plus bas, à 415 Hz. Dans l’accordeur, tu règles la valeur avec le réglage du la.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Ouvrir l’accordeur →</button>
        </div>
      </div>
    `,
    es: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Afinación y acústica</span>
        <h2>Un compromiso que oyes todos los días</h2>
        <p class="article-lead">
          En sentido estricto, un piano recién afinado está ligeramente desafinado en casi todos los intervalos – y es totalmente intencionado. Es la única forma de tocar en las 24 tonalidades mayores y menores en el mismo teclado. Detrás hay un problema matemático que ocupa a los músicos desde hace más de 2.000 años.
        </p>

        <h3>Intervalos puros: proporciones sencillas</h3>
        <p>
          Cuando dos notas suenan especialmente tranquilas juntas, sus frecuencias forman una proporción sencilla: octava <strong>2 : 1</strong>, quinta <strong>3 : 2</strong>, tercera mayor <strong>5 : 4</strong>. Sus armónicos coinciden entonces exactamente y nada bate.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Ir a «Consonancia y disonancia» →</button>
        </div>

        <h3>El problema: doce quintas no cuadran</h3>
        <p>
          Apila doce quintas puras (Do – Sol – Re – La – Mi – …) y llegarás de nuevo a Do, siete octavas más arriba. En teoría. En realidad, la torre de quintas es un poquito demasiado alta: (3/2)¹² da unos 129,75, pero siete octavas son exactamente 2⁷ = 128. Esta diferencia de unos 23,5 cents – casi un cuarto de semitono – se llama <strong>coma pitagórica</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Prueba auditiva: la coma</h4>
          <p>Primero el Do normal, luego ambos a la vez: el Do al final de doce quintas puras (devuelto a la octava inicial) junto con el original. Esa ondulación es la diferencia que tiene que desaparecer en algún lugar del sistema.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Do original</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ Do de quintas + Do original</button>
          </div>
        </div>

        <h3>La solución: todos los semitonos iguales</h3>
        <p>El <strong>temperamento igual</strong> reparte la coma de forma justa entre las doce quintas. Cada semitono tiene exactamente el mismo tamaño (100 cents). Las consecuencias:</p>
        <ul class="article-steps-list">
          <li><strong>Quintas:</strong> apenas 2 cents demasiado pequeñas – prácticamente puras. Como mucho oyes un batido lento.</li>
          <li><strong>Terceras mayores:</strong> unos 14 cents demasiado grandes. Si escuchas con atención, notas un temblor rápido en el sonido.</li>
          <li><strong>A cambio:</strong> todas las tonalidades suenan igual de bien, y modular o transponer no tiene límites.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Prueba auditiva: justa frente a temperada</h4>
          <p>Fíjate en el aleteo rápido de la tercera temperada – en la tercera pura el sonido se queda quieto. En las quintas la diferencia es mucho menor.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Tercera mayor pura (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Tercera mayor temperada</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Quinta pura (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Quinta temperada</button>
          </div>
        </div>

        <h3>Una mirada a la historia</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pitagórica (Edad Media)</h5>
            <p>Quintas puras, pero terceras muy tensas – adecuado para una música basada sobre todo en quintas y octavas.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Mesotónica (Renacimiento y Barroco temprano)</h5>
            <p>Terceras mayores puras, pero una «quinta del lobo» inutilizable. Las tonalidades lejanas sonaban mal y se evitaban.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Bien temperada e igual</h5>
            <p><em>El clave bien temperado</em> de Bach (1722) demostró que se puede tocar en las 24 tonalidades – aún con ligeras diferencias de color. El temperamento totalmente igual se impuso en el siglo XIX y hoy es el estándar.</p>
          </div>
        </div>

        <h3>Qué tiene que ver con el afinador</h3>
        <ul class="article-steps-list">
          <li><strong>Igual:</strong> el ajuste predeterminado. Cada cuerda se afina a su altura en temperamento igual.</li>
          <li><strong>Sweetened (guitarra, en «Entonación»):</strong> Los trastes están colocados para el temperamento igual, pero al pisar, la tensión de la cuerda y la presión del dedo suben ligeramente muchas notas. Por eso la afinación Sweetened baja la mayoría de las cuerdas entre 0,5 y algo más de 2 cents, con la cuerda Si como referencia. Los acordes abiertos en primera posición suenan así más redondos.</li>
          <li><strong>Railsback (piano, en «Estiramiento»):</strong> Las cuerdas del piano son rígidas y sus armónicos quedan algo altos. Por eso los afinadores estiran las octavas: los graves más bajos, los agudos más altos – hasta 30 cents en los extremos. La curva lleva el nombre del físico O. L. Railsback.</li>
          <li><strong>Diapasón:</strong> 440 Hz para el La es el estándar internacional. Muchas orquestas afinan algo más alto, a 442 o 443 Hz, y los conjuntos barrocos a menudo más bajo, a 415 Hz. En el afinador ajustas el valor con el control del La.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Abrir el afinador →</button>
        </div>
      </div>
    `,
    it: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Accordatura e acustica</span>
        <h2>Un compromesso che senti ogni giorno</h2>
        <p class="article-lead">
          A rigore, un pianoforte appena accordato è leggermente stonato in quasi tutti gli intervalli – ed è del tutto voluto. È l’unico modo per suonare in tutte le 24 tonalità maggiori e minori sulla stessa tastiera. Dietro c’è un problema di calcolo che occupa i musicisti da oltre 2.000 anni.
        </p>

        <h3>Intervalli puri: rapporti semplici</h3>
        <p>
          Quando due note suonano particolarmente calme insieme, le loro frequenze formano un rapporto semplice: ottava <strong>2 : 1</strong>, quinta <strong>3 : 2</strong>, terza maggiore <strong>5 : 4</strong>. I loro armonici allora coincidono esattamente e nulla batte.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Vai a «Consonanza e dissonanza» →</button>
        </div>

        <h3>Il problema: dodici quinte non tornano</h3>
        <p>
          Sovrapponi dodici quinte pure (Do – Sol – Re – La – Mi – …) e torni a Do, sette ottave più in alto. In teoria. In realtà la torre di quinte è un pochino troppo alta: (3/2)¹² fa circa 129,75, ma sette ottave sono esattamente 2⁷ = 128. Questo scarto di circa 23,5 cent – quasi un quarto di semitono – si chiama <strong>comma pitagorico</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Prova d’ascolto: il comma</h4>
          <p>Prima il Do normale, poi entrambi insieme: il Do alla fine di dodici quinte pure (riportato nell’ottava di partenza) insieme all’originale. Quell’ondeggiare è lo scarto che deve sparire da qualche parte nel sistema.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Do originale</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ Do delle quinte + Do originale</button>
          </div>
        </div>

        <h3>La soluzione: tutti i semitoni uguali</h3>
        <p>Il <strong>temperamento equabile</strong> distribuisce equamente il comma su tutte e dodici le quinte. Ogni semitono ha esattamente la stessa ampiezza (100 cent). Le conseguenze:</p>
        <ul class="article-steps-list">
          <li><strong>Quinte:</strong> appena 2 cent troppo strette – praticamente pure. Al massimo senti un battimento lento.</li>
          <li><strong>Terze maggiori:</strong> circa 14 cent troppo larghe. Ascoltando con attenzione si nota un rapido tremolio nel suono.</li>
          <li><strong>In cambio:</strong> ogni tonalità suona ugualmente bene, e modulare o trasporre è possibile senza limiti.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Prova d’ascolto: naturale contro equabile</h4>
          <p>Ascolta il rapido sfarfallio della terza equabile – nella terza pura il suono resta immobile. Con le quinte la differenza è molto più piccola.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Terza maggiore pura (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Terza maggiore equabile</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Quinta pura (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Quinta equabile</button>
          </div>
        </div>

        <h3>Uno sguardo alla storia</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pitagorico (Medioevo)</h5>
            <p>Quinte pure, ma terze molto tese – adatto a una musica fondata soprattutto su quinte e ottave.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Mesotonico (Rinascimento e primo Barocco)</h5>
            <p>Terze maggiori pure, ma una «quinta del lupo» inutilizzabile. Le tonalità lontane suonavano stonate e venivano evitate.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Ben temperato ed equabile</h5>
            <p><em>Il clavicembalo ben temperato</em> di Bach (1722) dimostrò che si può suonare in tutte le 24 tonalità – ancora con lievi differenze di colore. Il temperamento del tutto equabile si affermò nell’Ottocento ed è oggi lo standard.</p>
          </div>
        </div>

        <h3>Cosa c’entra l’accordatore</h3>
        <ul class="article-steps-list">
          <li><strong>Equabile:</strong> l’impostazione predefinita. Ogni corda viene accordata sulla sua altezza nel temperamento equabile.</li>
          <li><strong>Sweetened (chitarra, sotto «Intonazione»):</strong> I tasti sono posizionati per il temperamento equabile, ma premendo, la tensione della corda e la pressione del dito alzano leggermente molte note. L’accordatura Sweetened abbassa quindi la maggior parte delle corde da 0,5 a poco più di 2 cent, con la corda Si come riferimento. Gli accordi aperti in prima posizione suonano così più rotondi.</li>
          <li><strong>Railsback (pianoforte, sotto «Stiramento»):</strong> Le corde del pianoforte sono rigide, quindi i loro armonici sono un po’ crescenti. Gli accordatori allargano perciò le ottave: i bassi più bassi, gli acuti più alti – fino a 30 cent agli estremi. La curva prende il nome dal fisico O. L. Railsback.</li>
          <li><strong>Diapason:</strong> 440 Hz per il La è lo standard internazionale. Molte orchestre accordano un po’ più in alto, a 442 o 443 Hz, gli ensemble barocchi spesso più in basso, a 415 Hz. Nell’accordatore imposti il valore con il controllo del La.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Apri l’accordatore →</button>
        </div>
      </div>
    `,
    nl: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Stemming &amp; akoestiek</span>
        <h2>Een compromis dat je elke dag hoort</h2>
        <p class="article-lead">
          Strikt genomen is een pas gestemde piano in bijna elk interval een klein beetje ontstemd – en dat is helemaal met opzet. Alleen zo kun je op hetzelfde klavier in alle 24 majeur- en mineurtoonsoorten spelen. Daarachter schuilt een rekenprobleem dat musici al meer dan 2.000 jaar bezighoudt.
        </p>

        <h3>Reine intervallen: eenvoudige getalsverhoudingen</h3>
        <p>
          Wanneer twee tonen bijzonder rustig samen klinken, staan hun frequenties in een eenvoudige verhouding: octaaf <strong>2 : 1</strong>, kwint <strong>3 : 2</strong>, grote terts <strong>5 : 4</strong>. Hun boventonen vallen dan precies samen en er ontstaat geen zweving.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Naar het artikel “Consonantie &amp; dissonantie” →</button>
        </div>

        <h3>Het probleem: twaalf kwinten komen niet uit</h3>
        <p>
          Stapel twaalf reine kwinten op elkaar (C – G – D – A – E – …) en je komt weer uit bij C, zeven octaven hoger. In theorie dan. In werkelijkheid is die toren van kwinten een klein beetje te hoog: (3/2)¹² is ongeveer 129,75, maar zeven octaven zijn precies 2⁷ = 128. Dit verschil van ongeveer 23,5 cent – bijna een kwart van een halve toon – heet het <strong>komma van Pythagoras</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Luistercheck: het komma</h4>
          <p>Eerst de gewone C, daarna allebei tegelijk: de C aan het eind van twaalf reine kwinten (teruggebracht naar het beginoctaaf) samen met het origineel. Het golven is het verschil dat ergens in het systeem moet verdwijnen.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Originele C</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ Kwinten-C + originele C</button>
          </div>
        </div>

        <h3>De oplossing: alle halve tonen even groot</h3>
        <p>De <strong>gelijkzwevende stemming</strong> verdeelt het komma eerlijk over alle twaalf kwinten. Elke halve toon is precies even groot (100 cent). De gevolgen:</p>
        <ul class="article-steps-list">
          <li><strong>Kwinten:</strong> iets minder dan 2 cent te klein – vrijwel rein. Je hoort hoogstens een langzame zweving.</li>
          <li><strong>Grote tertsen:</strong> ongeveer 14 cent te groot. Wie goed luistert, hoort een snelle trilling in de klank.</li>
          <li><strong>Daar staat tegenover:</strong> elke toonsoort klinkt even goed, en moduleren of transponeren kan onbeperkt.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Luistercheck: rein tegenover gelijkzwevend</h4>
          <p>Let op het snelle fladderen bij de gelijkzwevende terts – bij de reine terts staat de klank stil. Bij de kwinten is het verschil veel kleiner.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Reine grote terts (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Gelijkzwevende grote terts</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Reine kwint (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Gelijkzwevende kwint</button>
          </div>
        </div>

        <h3>Een blik in de geschiedenis</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pythagoreïsch (middeleeuwen)</h5>
            <p>Reine kwinten, maar heel scherpe tertsen – passend bij muziek die vooral op kwinten en octaven was gebouwd.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Middentoonstemming (renaissance &amp; vroege barok)</h5>
            <p>Reine grote tertsen, maar één onbruikbare “wolfskwint”. Ver weg gelegen toonsoorten klonken vals en werden vermeden.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Welgetempereerd &amp; gelijkzwevend</h5>
            <p>Bachs <em>Das wohltemperierte Klavier</em> (1722) liet zien dat je in alle 24 toonsoorten kunt spelen – nog wel met lichte kleurverschillen. De volledig gelijkzwevende stemming zette zich in de 19e eeuw door en is tegenwoordig de standaard.</p>
          </div>
        </div>

        <h3>Wat het stemapparaat ermee te maken heeft</h3>
        <ul class="article-steps-list">
          <li><strong>Gelijkzwevend:</strong> de standaardinstelling. Elke snaar wordt op zijn gelijkzwevende toonhoogte gestemd.</li>
          <li><strong>Sweetened (gitaar, onder “Intonatie”):</strong> De frets zijn gelijkzwevend geplaatst, maar bij het indrukken trekken snaarspanning en vingerdruk veel tonen iets te hoog. De Sweetened-stemming stemt de meeste snaren daarom 0,5 tot ruim 2 cent lager, met de B-snaar als referentie. Open akkoorden in de eerste positie klinken daardoor ronder.</li>
          <li><strong>Railsback (piano, onder “Spreiding”):</strong> Pianosnaren zijn stug, waardoor hun boventonen iets te hoog liggen. Pianostemmers spreiden daarom de octaven: de bas lager, de discant hoger – aan de uiteinden tot wel 30 cent. De curve is vernoemd naar de natuurkundige O. L. Railsback.</li>
          <li><strong>Kamertoon:</strong> 440 Hz voor de A is de internationale standaard. Veel orkesten stemmen iets hoger op 442 of 443 Hz, barokensembles vaak lager op 415 Hz. In het stemapparaat stel je de waarde in met de A-regelaar.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Stemapparaat openen →</button>
        </div>
      </div>
    `,
    da: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Stemning &amp; akustik</span>
        <h2>Et kompromis du hører hver eneste dag</h2>
        <p class="article-lead">
          Strengt taget er et nystemt klaver ganske lidt ustemt i næsten alle intervaller – og det helt med vilje. Kun sådan går det an at spille i alle 24 dur- og moltonearter på det samme klaviatur. Bag dette ligger et regneproblem som har optaget musikere i over 2 000 år.
        </p>

        <h3>Rene intervaller: enkle talforhold</h3>
        <p>
          I rent stemte intervaller står tonernes frekvenser i enkle forhold til hinanden. For oktaven er forholdet <strong>2 : 1</strong>, for kvinten <strong>3 : 2</strong> og for den store terts <strong>5 : 4</strong>. Nogle af de to toners overtoner falder sammen. Lyt efter, om du kan høre færre svævninger.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Til artiklen »Konsonans &amp; dissonans« →</button>
        </div>

        <h3>Problemet: Tolv kvinter går ikke op</h3>
        <p>
          Stabler man tolv rene kvinter oven på hinanden (C – G – D – A – E – …), havner man tilbage på C, syv oktaver højere. Egentlig. I virkeligheden er kvinttårnet et lille stykke for højt: (3/2)¹² bliver omtrent 129,75, mens syv oktaver er præcis 2⁷ = 128. Denne forskel på rundt 23,5 cent – næsten en kvart halvtone – kaldes <strong>pythagoræisk komma</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Lyttetjek: kommaet</h4>
          <p>Først den almindelige C-en, derefter begge samtidig: C-en i slutningen af tolv rene kvinter (hentet tilbage til udgangsoktaven) sammen med originalen. Svævningen er glippen som må forsvinde et sted i systemet.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Original-C</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ Kvint-C + original-C</button>
          </div>
        </div>

        <h3>Løsningen: alle halvtoner lige store</h3>
        <p><strong>Ligesvævende stemning</strong> fordeler kommaet retfærdig på alle tolv kvinter. Hver halvtone er præcis lige stor (100 cent). Konsekvenserne:</p>
        <ul class="article-steps-list">
          <li><strong>Kvinter:</strong> kun knap 2 cent for små – praktisk talt rene. Du hører højst en langsom svævning.</li>
          <li><strong>Store tertser:</strong> rundt 14 cent for store. Den som lytter nøje, mærker en hurtig dirren i klangen.</li>
          <li><strong>Til gengæld:</strong> Hver toneart klinger lige bra, og modulering eller transponering er grænseløst mulig.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Lyttetjek: ren mod ligesvævende</h4>
          <p>Læg mærke til den hurtige flagring i den ligesvævende terts – i den rene terts står klangen stille. På kvinterne er forskellen meget mindre.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Ren stor terts (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Ligesvævende stor terts</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Ren kvint (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Ligesvævende kvint</button>
          </div>
        </div>

        <h3>Et blik ind i historien</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pythagoræisk (middelalder)</h5>
            <p>Rene kvinter, men meget skarpe tertser – passende til musik som først og fremmest byggede på kvinter og oktaver.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Middeltone (renæssance &amp; tidlig barok)</h5>
            <p>Rene store tertser, men en ubrugelig »ulvekvint«. Fjerne tonearter lød surt og blev undgået.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Veltempereret &amp; ligesvævende</h5>
            <p>Bachs <em>Veltempererede klaver</em> (1722) viste at man kan spille i alle 24 tonearter – stadig med små farveforskeler. Helt ligesvævende stemning slog igennem på 1800-tallet og er standard i dag.</p>
          </div>
        </div>

        <h3>Hvad tuneren har med dette at gøre</h3>
        <ul class="article-steps-list">
          <li><strong>Ligesvævende:</strong> standardindstillingen. Hver streng stemmes til sin ligesvævende tonehøjde.</li>
          <li><strong>Sweetened (guitar, under »Intonation«):</strong> Båndene er sat efter ligesvævende stemning, men når du griber, trækker strengespænding og fingertryk mange toner lidt op. Sweetened-stemningen stemmer derfor de fleste strenge 0,5 til godt 2 cent dybere, mens H-strengen forbliver referencen. Åbn akkorder i første position klinger dermed rundere.</li>
          <li><strong>Railsback-kurven (klaver, under »Spredning«)</strong> Klaverstrenge er stive, så deres overtoner ligger lidt højere end forventet. Derfor stemmer klaverstemmeren ofte de dybe toner lidt dybere og de høje lidt højere. Lyt til, hvordan det påvirker oktaverne.</li>
          <li><strong>Kammertone:</strong> 440 Hz for A er international standard. Mange orkestre stemmer lidt højere til 442 eller 443 Hz, barokensembler ofte dybere til 415 Hz. I tuneren stiller du ind værdien med A-kontrollen.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Åbn tuner →</button>
        </div>
      </div>
    `,
    no: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Stemming &amp; akustikk</span>
        <h2>Et kompromiss du hører hver eneste dag</h2>
        <p class="article-lead">
          Strengt tatt er et nystemt piano ørlite ustemt i nesten alle intervaller – og det helt med vilje. Bare slik går det an å spille i alle 24 dur- og molltonearter på det samme klaviaturet. Bak dette ligger et regneproblem som har opptatt musikere i over 2 000 år.
        </p>

        <h3>Rene intervaller: enkle tallforhold</h3>
        <p>
          Når to toner klinger ekstra rolig sammen, står frekvensene deres i et enkelt forhold: oktav <strong>2 : 1</strong>, kvint <strong>3 : 2</strong>, stor ters <strong>5 : 4</strong>. Overtonene deres passer da nøyaktig oppå hverandre, og ingenting svever.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Til artikkelen «Konsonans &amp; dissonans» →</button>
        </div>

        <h3>Problemet: Tolv kvinter går ikke opp</h3>
        <p>
          Stabler man tolv rene kvinter oppå hverandre (C – G – D – A – E – …), havner man tilbake på C, sju oktaver høyere. Egentlig. I virkeligheten er kvinttårnet et lite stykke for høyt: (3/2)¹² blir omtrent 129,75, mens sju oktaver er nøyaktig 2⁷ = 128. Denne glippen på rundt 23,5 cent – nesten en kvart halvtone – kalles <strong>pytagoreisk komma</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Lyttesjekk: kommaet</h4>
          <p>Først den vanlige C-en, deretter begge samtidig: C-en på slutten av tolv rene kvinter (hentet tilbake til utgangsoktaven) sammen med originalen. Svevningen er glippen som må forsvinne et sted i systemet.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Original-C</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ Kvint-C + original-C</button>
          </div>
        </div>

        <h3>Løsningen: alle halvtoner like store</h3>
        <p><strong>Likesvevende stemming</strong> fordeler kommaet rettferdig på alle tolv kvinter. Hver halvtone er nøyaktig like stor (100 cent). Konsekvensene:</p>
        <ul class="article-steps-list">
          <li><strong>Kvinter:</strong> bare snaut 2 cent for små – praktisk talt rene. Du hører høyst en langsom svevning.</li>
          <li><strong>Store terser:</strong> rundt 14 cent for store. Den som lytter nøye, merker en rask dirring i klangen.</li>
          <li><strong>Til gjengjeld:</strong> Hver toneart klinger like bra, og modulering eller transponering er grenseløst mulig.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Lyttesjekk: ren mot likesvevende</h4>
          <p>Legg merke til den raske flagringen i den likesvevende tersen – i den rene tersen står klangen stille. På kvintene er forskjellen mye mindre.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Ren stor ters (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Likesvevende stor ters</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Ren kvint (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Likesvevende kvint</button>
          </div>
        </div>

        <h3>Et blikk inn i historien</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pytagoreisk (middelalder)</h5>
            <p>Rene kvinter, men svært skarpe terser – passende til musikk som først og fremst bygde på kvinter og oktaver.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Middeltone (renessanse &amp; tidlig barokk)</h5>
            <p>Rene store terser, men en ubrukelig «ulvekvint». Fjerne tonearter lød surt og ble unngått.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Veltemperert &amp; likesvevende</h5>
            <p>Bachs <em>Veltempererte klaver</em> (1722) viste at man kan spille i alle 24 tonearter – fortsatt med små fargeforskjeller. Helt likesvevende stemming slo igjennom på 1800-tallet og er standard i dag.</p>
          </div>
        </div>

        <h3>Hva stemmeapparatet har med dette å gjøre</h3>
        <ul class="article-steps-list">
          <li><strong>Likesvevende:</strong> standardinnstillingen. Hver streng stemmes til sin likesvevende tonehøyde.</li>
          <li><strong>Sweetened (gitar, under «Intonasjon»):</strong> Båndene er satt etter likesvevende stemming, men når du griper, trekker strengespenning og fingertrykk mange toner litt opp. Sweetened-stemmingen stemmer derfor de fleste strengene 0,5 til drøyt 2 cent dypere, mens H-strengen forblir referansen. Åpne akkorder i første posisjon klinger dermed rundere.</li>
          <li><strong>Railsback (piano, under «Spredning»):</strong> Pianostrenger er stive, og overtonene deres ligger litt for høyt. Pianostemmere sprer derfor oktavene: bassen dypere, diskanten høyere – helt opp mot 30 cent i ytterkantene. Kurven er oppkalt etter fysikeren O. L. Railsback.</li>
          <li><strong>Kammertone:</strong> 440 Hz for A er internasjonal standard. Mange orkestre stemmer litt høyere til 442 eller 443 Hz, barokkensembler ofte dypere til 415 Hz. I tuneren stiller du inn verdien med A-kontrollen.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Åpne stemmeapparat →</button>
        </div>
      </div>
    `,
    pl: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Strój i akustyka</span>
        <h2>Kompromis, który słyszysz codziennie</h2>
        <p class="article-lead">
          Ściśle biorąc, świeżo nastrojony fortepian jest lekko rozstrojony w prawie wszystkich interwałach – i to w pełni celowo. Tylko tak można grać na tej samej klawiaturze we wszystkich 24 tonacjach durowych i molowych. Kryje się za tym problem rachunkowy, który zajmuje muzyków od ponad 2000 lat.
        </p>

        <h3>Czyste interwały: proste proporcje</h3>
        <p>
          Gdy dwa dźwięki brzmią razem szczególnie spokojnie, ich częstotliwości tworzą prostą proporcję: oktawa <strong>2 : 1</strong>, kwinta <strong>3 : 2</strong>, tercja wielka <strong>5 : 4</strong>. Ich alikwoty pokrywają się wtedy dokładnie i nic nie dudni.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Do artykułu „Konsonans i dysonans” →</button>
        </div>

        <h3>Problem: dwanaście kwint się nie domyka</h3>
        <p>
          Ułóż dwanaście czystych kwint jedna na drugiej (C – G – D – A – E – …), a znów dojdziesz do C, siedem oktaw wyżej. Teoretycznie. W rzeczywistości wieża kwint jest odrobinę za wysoka: (3/2)¹² daje około 129,75, a siedem oktaw to dokładnie 2⁷ = 128. Ta różnica około 23,5 centa – prawie ćwierć półtonu – nazywa się <strong>komatem pitagorejskim</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Test słuchowy: komat</h4>
          <p>Najpierw zwykłe C, potem oba naraz: C na końcu dwunastu czystych kwint (sprowadzone do wyjściowej oktawy) razem z oryginałem. To falowanie to różnica, która musi gdzieś zniknąć w systemie.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Oryginalne C</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ C z kwint + oryginalne C</button>
          </div>
        </div>

        <h3>Rozwiązanie: wszystkie półtony równe</h3>
        <p><strong>Strój równomiernie temperowany</strong> sprawiedliwie rozkłada komat na wszystkie dwanaście kwint. Każdy półton ma dokładnie tę samą wielkość (100 centów). Skutki:</p>
        <ul class="article-steps-list">
          <li><strong>Kwinty:</strong> niespełna 2 centy za małe – praktycznie czyste. Słyszysz co najwyżej powolne dudnienie.</li>
          <li><strong>Tercje wielkie:</strong> około 14 centów za duże. Przy uważnym słuchaniu zauważysz w brzmieniu szybkie drżenie.</li>
          <li><strong>W zamian:</strong> każda tonacja brzmi równie dobrze, a modulacja i transpozycja są możliwe bez ograniczeń.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Test słuchowy: czysto kontra równomiernie</h4>
          <p>Zwróć uwagę na szybkie trzepotanie w tercji temperowanej – w czystej tercji brzmienie stoi w miejscu. Przy kwintach różnica jest znacznie mniejsza.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Czysta tercja wielka (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Temperowana tercja wielka</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Czysta kwinta (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Temperowana kwinta</button>
          </div>
        </div>

        <h3>Rzut oka na historię</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pitagorejski (średniowiecze)</h5>
            <p>Czyste kwinty, ale bardzo ostre tercje – pasujące do muzyki opartej głównie na kwintach i oktawach.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Średniotonowy (renesans i wczesny barok)</h5>
            <p>Czyste tercje wielkie, ale bezużyteczna „wilcza kwinta”. Odległe tonacje brzmiały fałszywie i ich unikano.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dobrze temperowany i równomierny</h5>
            <p><em>Das Wohltemperierte Klavier</em> Bacha (1722) pokazało, że można grać we wszystkich 24 tonacjach – jeszcze z lekkimi różnicami barwy. W pełni równomierny strój upowszechnił się w XIX wieku i jest dziś standardem.</p>
          </div>
        </div>

        <h3>Co ma z tym wspólnego tuner</h3>
        <ul class="article-steps-list">
          <li><strong>Równomierny:</strong> ustawienie domyślne. Każda struna jest strojona na swoją wysokość w stroju równomiernie temperowanym.</li>
          <li><strong>Sweetened (gitara, w „Intonacja”):</strong> Progi są rozmieszczone dla stroju równomiernego, ale przy dociskaniu naprężenie struny i nacisk palca lekko podwyższają wiele dźwięków. Strój Sweetened obniża więc większość strun o 0,5 do nieco ponad 2 centów, a struna H pozostaje odniesieniem. Akordy otwarte w pierwszej pozycji brzmią dzięki temu pełniej.</li>
          <li><strong>Railsback (fortepian, w „Rozciągnięcie”):</strong> Struny fortepianu są sztywne, więc ich alikwoty leżą nieco za wysoko. Stroiciele rozciągają więc oktawy: bas niżej, górę wyżej – na krańcach nawet o 30 centów. Krzywa nosi nazwisko fizyka O. L. Railsbacka.</li>
          <li><strong>Kamerton:</strong> 440 Hz dla dźwięku A to międzynarodowy standard. Wiele orkiestr stroi nieco wyżej, na 442 lub 443 Hz, zespoły barokowe często niżej, na 415 Hz. W tunerze ustawiasz wartość regulatorem A.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Otwórz tuner →</button>
        </div>
      </div>
    `,
    cs: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Ladění a akustika</span>
        <h2>Kompromis, který slyšíš každý den</h2>
        <p class="article-lead">
          Čerstvě naladěný klavír je přísně vzato skoro ve všech intervalech maličko rozladěný – a to zcela záměrně. Jen tak se dá na téže klaviatuře hrát ve všech 24 durových a mollových tóninách. Vězí za tím početní problém, který hudebníky zaměstnává už přes 2 000 let.
        </p>

        <h3>Čisté intervaly: jednoduché číselné poměry</h3>
        <p>
          Když dva tóny znějí společně obzvlášť klidně, jsou jejich frekvence v jednoduchém poměru: oktáva <strong>2 : 1</strong>, kvinta <strong>3 : 2</strong>, velká tercie <strong>5 : 4</strong>. Jejich vyšší harmonické tóny na sebe pak přesně sednou a nevznikají žádné rázy.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Na článek „Konsonance a disonance“ →</button>
        </div>

        <h3>Problém: dvanáct kvint nevychází</h3>
        <p>
          Když na sebe naskládáš dvanáct čistých kvint (C – G – D – A – E – …), skončíš zase na C, o sedm oktáv výš. Teoreticky. Ve skutečnosti je kvintová věž o kousek moc vysoká: (3/2)¹² dává asi 129,75, sedm oktáv ale přesně 2⁷ = 128. Tato mezera asi 23,5 centu – skoro čtvrtina půltónu – se jmenuje <strong>pythagorejské koma</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Zkouška sluchu: koma</h4>
          <p>Nejdřív běžné C, potom obě současně: C na konci dvanácti čistých kvint (vrácené do výchozí oktávy) společně s původním. To chvění je mezera, která se musí někde v systému ztratit.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Původní C</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ C z kvint + původní C</button>
          </div>
        </div>

        <h3>Řešení: všechny půltóny stejně velké</h3>
        <p><strong>Rovnoměrně temperované ladění</strong> rozdělí koma spravedlivě mezi všech dvanáct kvint. Každý půltón je přesně stejně velký (100 centů). Důsledky:</p>
        <ul class="article-steps-list">
          <li><strong>Kvinty:</strong> jen asi o 2 centy menší – prakticky čisté. Uslyšíš nanejvýš pomalé rázy.</li>
          <li><strong>Velké tercie:</strong> asi o 14 centů větší. Při pozorném poslechu si všimneš rychlého chvění ve zvuku.</li>
          <li><strong>Zato:</strong> každá tónina zní stejně dobře a modulovat nebo transponovat se dá bez omezení.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Zkouška sluchu: čistě vs. rovnoměrně temperovaně</h4>
          <p>Všímej si rychlého třepotání u temperované tercie – u čisté tercie zvuk klidně stojí. U kvint je rozdíl mnohem menší.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Čistá velká tercie (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Temperovaná velká tercie</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Čistá kvinta (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Temperovaná kvinta</button>
          </div>
        </div>

        <h3>Pohled do historie</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pythagorejské (středověk)</h5>
            <p>Čisté kvinty, zato velmi ostré tercie – vhodné pro hudbu, která stavěla hlavně na kvintách a oktávách.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Středotónové (renesance a rané baroko)</h5>
            <p>Čisté velké tercie, zato nepoužitelná „vlčí kvinta“. Vzdálené tóniny zněly falešně a skladby se jim vyhýbaly.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dobře temperované a rovnoměrně temperované</h5>
            <p>Bachův <em>Dobře temperovaný klavír</em> (1722) ukázal, že se dá hrát ve všech 24 tóninách – ještě s lehkými rozdíly v barvě. Zcela rovnoměrně temperované ladění se prosadilo v 19. století a dnes je standardem.</p>
          </div>
        </div>

        <h3>Co s tím má společného ladička</h3>
        <ul class="article-steps-list">
          <li><strong>Rovnoměrně temperované:</strong> standardní nastavení. Každá struna se ladí na svou temperovanou výšku.</li>
          <li><strong>Sweetened (kytara, v části „Intonace“):</strong> Pražce jsou rozmístěné rovnoměrně temperovaně, ale při hmatání napětí strun a tlak prstů mnoho tónů lehce zvýší. Ladění Sweetened proto ladí většinu strun o 0,5 až něco přes 2 centy níž, struna H zůstává vztažným bodem. Otevřené akordy v první poloze tak znějí kulatěji.</li>
          <li><strong>Railsback (klavír, v části „Roztažení“):</strong> Klavírní struny jsou tuhé a jejich vyšší harmonické tóny leží trochu moc vysoko. Při ladění klavíru se proto oktávy roztahují: basy níž, diskant výš – na okrajích až o 30 centů. Křivka se jmenuje po fyzikovi O. L. Railsbackovi.</li>
          <li><strong>Komorní a:</strong> 440 Hz pro tón a¹ je mezinárodní standard. Mnoho orchestrů ladí o něco výš, na 442 nebo 443 Hz, barokní soubory často níž, na 415 Hz. V ladičce nastavíš hodnotu ovladačem A.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Otevřít ladičku →</button>
        </div>
      </div>
    `,
    tr: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Akort ve akustik</span>
        <h2>Her gün duyduğun bir uzlaşma</h2>
        <p class="article-lead">
          Kesin konuşmak gerekirse, yeni akort edilmiş bir piyano neredeyse tüm aralıklarda hafifçe akortsuzdur – ve bu tamamen bilerek yapılır. Ancak böylece aynı klavyede 24 majör ve minör tonun hepsinde çalınabilir. Arkasında müzisyenleri 2000 yılı aşkın süredir uğraştıran bir hesap sorunu yatar.
        </p>

        <h3>Saf aralıklar: basit oranlar</h3>
        <p>
          İki ses birlikte özellikle sakin tınladığında frekansları basit bir oran oluşturur: oktav <strong>2 : 1</strong>, beşli <strong>3 : 2</strong>, büyük üçlü <strong>5 : 4</strong>. Armonikleri o zaman tam olarak çakışır ve hiçbir şey dalgalanmaz.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">„Konsonans ve disonans” makalesine →</button>
        </div>

        <h3>Sorun: on iki beşli kapanmıyor</h3>
        <p>
          On iki saf beşliyi üst üste koy (Do – Sol – Re – La – Mi – …), yedi oktav yukarıda yeniden Do'ya varırsın. Teoride. Gerçekte beşliler kulesi biraz fazla yüksektir: (3/2)¹² yaklaşık 129,75 eder, yedi oktav ise tam olarak 2⁷ = 128'dir. Yaklaşık 23,5 sentlik bu fark – neredeyse çeyrek yarım ses – <strong>Pisagor koması</strong> olarak adlandırılır.
        </p>
        <div class="article-highlight-box">
          <h4>Dinleme testi: koma</h4>
          <p>Önce normal Do, sonra ikisi birlikte: on iki saf beşlinin sonundaki Do (başlangıç oktavına indirilmiş) asıl Do ile birlikte. Bu dalgalanma, sistemde bir yerde kaybolması gereken farktır.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Asıl Do</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ Beşlilerden Do + asıl Do</button>
          </div>
        </div>

        <h3>Çözüm: tüm yarım sesler eşit</h3>
        <p><strong>Eşit tamperaman</strong> komayı on iki beşliye adilce dağıtır. Her yarım ses tam olarak aynı büyüklüktedir (100 sent). Sonuçları:</p>
        <ul class="article-steps-list">
          <li><strong>Beşliler:</strong> 2 sentten biraz az küçük – pratikte saf. En fazla yavaş bir dalgalanma duyarsın.</li>
          <li><strong>Büyük üçlüler:</strong> yaklaşık 14 sent büyük. Dikkatle dinlersen tınıda hızlı bir titreşim fark edersin.</li>
          <li><strong>Karşılığında:</strong> her ton eşit derecede iyi tınlar, modülasyon ve transpozisyon sınırsız mümkündür.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Dinleme testi: saf ve eşit</h4>
          <p>Tamperanlı üçlüdeki hızlı çırpıntıya dikkat et – saf üçlüde tını yerinde durur. Beşlilerde fark çok daha küçüktür.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Saf büyük üçlü (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Tamperanlı büyük üçlü</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Saf beşli (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Tamperanlı beşli</button>
          </div>
        </div>

        <h3>Tarihe kısa bir bakış</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pisagor (Orta Çağ)</h5>
            <p>Saf beşliler, ama çok sert üçlüler – çoğunlukla beşli ve oktavlara dayanan müziğe uygun.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Orta ton (Rönesans ve erken Barok)</h5>
            <p>Saf büyük üçlüler, ama kullanılamaz bir „kurt beşlisi”. Uzak tonlar akortsuz tınlardı ve onlardan kaçınılırdı.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>İyi tamperanlı ve eşit</h5>
            <p>Bach'ın <em>Das Wohltemperierte Klavier</em>'i (1722) 24 tonun hepsinde çalınabileceğini gösterdi – hâlâ hafif renk farklarıyla. Tamamen eşit akort 19. yüzyılda yaygınlaştı ve bugün standarttır.</p>
          </div>
        </div>

        <h3>Akort cihazıyla ilgisi</h3>
        <ul class="article-steps-list">
          <li><strong>Eşit tampere:</strong> varsayılan ayar. Her tel eşit tamperamandaki perdesine akort edilir.</li>
          <li><strong>Sweetened (gitar, „Entonasyon” altında):</strong> Perdeler eşit akorda göre yerleştirilmiştir, ama basarken tel gerginliği ve parmak baskısı birçok notayı hafifçe tizleştirir. Sweetened bu yüzden tellerin çoğunu 0,5 ile 2 senti biraz aşan bir miktar pes akort eder, Si teli referans kalır. Birinci pozisyondaki açık akorlar böylece daha dolgun tınlar.</li>
          <li><strong>Railsback (piyano, „Genişletme” altında):</strong> Piyano telleri serttir, bu yüzden armonikleri biraz fazla tizdir. Akortçular bu yüzden oktavları genişletir: baslar daha pes, tizler daha tiz – uçlarda 30 sente kadar. Eğri, adını fizikçi O. L. Railsback'ten alır.</li>
          <li><strong>Diyapazon:</strong> La için 440 Hz uluslararası standarttır. Birçok orkestra biraz daha yüksek, 442 ya da 443 Hz'e, Barok topluluklar çoğu zaman daha düşük, 415 Hz'e akort eder. Akort cihazında bunu La sürgüsüyle ayarlarsın.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Akort cihazını aç →</button>
        </div>
      </div>
    `,
    uk: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Стрій та акустика</span>
        <h2>Компроміс, який ти чуєш щодня</h2>
        <p class="article-lead">
          Строго кажучи, щойно налаштоване фортепіано трохи розстроєне майже в усіх інтервалах – і це повністю навмисно. Лише так на одній клавіатурі можна грати в усіх 24 мажорних і мінорних тональностях. За цим стоїть математична задача, що займає музикантів понад 2000 років.
        </p>

        <h3>Чисті інтервали: прості співвідношення</h3>
        <p>
          Коли два звуки разом звучать особливо спокійно, їхні частоти утворюють просте співвідношення: октава <strong>2 : 1</strong>, квінта <strong>3 : 2</strong>, велика терція <strong>5 : 4</strong>. Їхні обертони тоді точно збігаються, і нічого не б’ється.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">До статті «Консонанс і дисонанс» →</button>
        </div>

        <h3>Проблема: дванадцять квінт не замикаються</h3>
        <p>
          Склади дванадцять чистих квінт одна на одну (C – G – D – A – E – …), і ти знову дійдеш до C, на сім октав вище. Теоретично. Насправді вежа з квінт трохи зависока: (3/2)¹² дає приблизно 129,75, а сім октав – рівно 2⁷ = 128. Ця різниця приблизно в 23,5 цента – майже чверть півтону – називається <strong>піфагоровою комою</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Тест на слух: кома</h4>
          <p>Спершу звичайне C, потім обидва разом: C наприкінці дванадцяти чистих квінт (перенесене у вихідну октаву) разом з оригіналом. Це биття – різниця, яка має десь зникнути в системі.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Оригінальне C</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ C із квінт + оригінальне C</button>
          </div>
        </div>

        <h3>Рішення: усі півтони однакові</h3>
        <p><strong>Рівномірна темперація</strong> справедливо розподіляє кому між усіма дванадцятьма квінтами. Кожен півтон має однаковий розмір (100 центів). Наслідки:</p>
        <ul class="article-steps-list">
          <li><strong>Квінти:</strong> трохи менш ніж на 2 центи замалі – практично чисті. Ти чуєш щонайбільше повільне биття.</li>
          <li><strong>Великі терції:</strong> приблизно на 14 центів завеликі. Уважно слухаючи, помітиш у звучанні швидке тремтіння.</li>
          <li><strong>Натомість:</strong> кожна тональність звучить однаково добре, а модуляція й транспонування можливі без обмежень.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Тест на слух: чисто чи рівномірно</h4>
          <p>Зверни увагу на швидке тріпотіння в темперованій терції – у чистій терції звучання стоїть на місці. У квінт різниця значно менша.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Чиста велика терція (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Темперована велика терція</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Чиста квінта (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Темперована квінта</button>
          </div>
        </div>

        <h3>Короткий погляд в історію</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Піфагорів (Середньовіччя)</h5>
            <p>Чисті квінти, але дуже різкі терції – пасує до музики, що спирається переважно на квінти й октави.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Середньотоновий (Ренесанс і ранній бароко)</h5>
            <p>Чисті великі терції, але непридатна «вовча квінта». Далекі тональності звучали фальшиво, і їх уникали.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Добре темперований і рівномірний</h5>
            <p><em>Das Wohltemperierte Klavier</em> Баха (1722) показав, що грати можна в усіх 24 тональностях – ще з легкими відмінностями забарвлення. Повністю рівномірний стрій поширився в XIX столітті й сьогодні є стандартом.</p>
          </div>
        </div>

        <h3>До чого тут тюнер</h3>
        <ul class="article-steps-list">
          <li><strong>Рівномірний:</strong> стандартне налаштування. Кожна струна налаштовується на свою висоту в рівномірній темперації.</li>
          <li><strong>Sweetened (гітара, в «Інтонація»):</strong> Лади розміщені для рівномірного строю, але під час притискання натяг струни й тиск пальця трохи підвищують багато нот. Тому Sweetened опускає більшість струн на 0,5 – трохи більше ніж 2 центи, а струна B залишається еталоном. Відкриті акорди в першій позиції так звучать повніше.</li>
          <li><strong>Railsback (фортепіано, в «Розтягнення»):</strong> Струни фортепіано жорсткі, тож їхні обертони трохи зависокі. Тому настроювачі розтягують октави: баси нижче, верхи вище – на краях аж до 30 центів. Крива названа на честь фізика О. Л. Рейлсбека (O. L. Railsback).</li>
          <li><strong>Камертон:</strong> 440 Гц для A – міжнародний стандарт. Багато оркестрів налаштовуються трохи вище, на 442 чи 443 Гц, барокові ансамблі часто нижче, на 415 Гц. У тюнері ти встановлюєш це повзунком A.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Відкрити тюнер →</button>
        </div>
      </div>
    `,
    ur: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">ٹیوننگ اور صوتیات</span>
        <h2>ایک سمجھوتہ جو آپ روز سنتے ہیں</h2>
        <p class="article-lead">
          سختی سے دیکھا جائے تو نیا ٹیون کیا ہوا پیانو تقریباً تمام وقفوں میں ہلکا سا بے سُرا ہوتا ہے – اور یہ مکمل طور پر جان بوجھ کر ہے۔ صرف اسی طرح ایک ہی کی بورڈ پر تمام 24 میجر اور مائنر اسکیلز بجائی جا سکتی ہیں۔ اس کے پیچھے ایک حسابی مسئلہ ہے جو موسیقاروں کو 2000 سال سے زیادہ سے مصروف رکھے ہوئے ہے۔
        </p>

        <h3>خالص وقفے: سادہ تناسب</h3>
        <p>
          جب دو سُر ساتھ مل کر خاص طور پر پُرسکون لگتے ہیں، تو ان کی فریکوئنسیاں ایک سادہ تناسب بناتی ہیں: آکٹیو <strong>2 : 1</strong>، ففتھ <strong>3 : 2</strong>، بڑا تھرڈ <strong>5 : 4</strong>۔ تب ان کے اوورٹونز بالکل ملتے ہیں اور کچھ نہیں لرزتا۔
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">مضمون «ہم آہنگی اور بے آہنگی» کی طرف →</button>
        </div>

        <h3>مسئلہ: بارہ ففتھ پورے نہیں بیٹھتے</h3>
        <p>
          بارہ خالص ففتھ ایک کے اوپر ایک رکھیں (C – G – D – A – E – …)، تو آپ سات آکٹیو اوپر پھر C پر پہنچتے ہیں۔ نظریاتی طور پر۔ حقیقت میں ففتھ کا مینار ذرا سا زیادہ اونچا ہوتا ہے: ‎(3/2)¹²‎ تقریباً 129.75 بنتا ہے، جبکہ سات آکٹیو ٹھیک ‎2⁷ = 128‎ ہیں۔ تقریباً 23.5 سینٹ کا یہ فرق – تقریباً آدھے سُر کا چوتھائی – <strong>فیثاغورثی کوما</strong> کہلاتا ہے۔
        </p>
        <div class="article-highlight-box">
          <h4>سننے کا امتحان: کوما</h4>
          <p>پہلے عام C، پھر دونوں ایک ساتھ: بارہ خالص ففتھ کے آخر والا C (ابتدائی آکٹیو میں واپس لایا گیا) اصل C کے ساتھ۔ یہ لرزش وہ فرق ہے جسے نظام میں کہیں غائب ہونا ہے۔</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ اصل C</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ ففتھ والا C + اصل C</button>
          </div>
        </div>

        <h3>حل: تمام آدھے سُر برابر</h3>
        <p><strong>مساوی ٹیمپرامنٹ</strong> کوما کو بارہوں ففتھ میں انصاف سے بانٹ دیتا ہے۔ ہر آدھا سُر بالکل برابر ہوتا ہے (100 سینٹ)۔ نتائج:</p>
        <ul class="article-steps-list">
          <li><strong>ففتھ:</strong> 2 سینٹ سے ذرا کم چھوٹے – عملی طور پر خالص۔ آپ زیادہ سے زیادہ ایک سست لرزش سنتے ہیں۔</li>
          <li><strong>بڑے تھرڈ:</strong> تقریباً 14 سینٹ بڑے۔ دھیان سے سنیں تو آواز میں تیز تھرتھراہٹ محسوس ہوگی۔</li>
          <li><strong>بدلے میں:</strong> ہر اسکیل یکساں اچھی لگتی ہے، اور موڈیولیشن اور ٹرانسپوز بلا روک ٹوک ممکن ہیں۔</li>
        </ul>
        <div class="article-highlight-box">
          <h4>سننے کا امتحان: خالص بمقابلہ مساوی</h4>
          <p>ٹیمپرڈ تھرڈ میں تیز پھڑپھڑاہٹ پر دھیان دیں – خالص تھرڈ میں آواز ٹھہری رہتی ہے۔ ففتھ میں فرق بہت کم ہے۔</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ خالص بڑا تھرڈ (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ ٹیمپرڈ بڑا تھرڈ</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ خالص ففتھ (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ ٹیمپرڈ ففتھ</button>
          </div>
        </div>

        <h3>تاریخ پر ایک نظر</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>فیثاغورثی (قرونِ وسطیٰ)</h5>
            <p>خالص ففتھ، مگر بہت سخت تھرڈ – ایسی موسیقی کے لیے موزوں جو زیادہ تر ففتھ اور آکٹیو پر مبنی ہو۔</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>میین ٹون (نشاۃِ ثانیہ اور ابتدائی باروک)</h5>
            <p>خالص بڑے تھرڈ، مگر ایک ناقابلِ استعمال «بھیڑیا ففتھ»۔ دور کی اسکیلز بے سُری لگتی تھیں اور ان سے بچا جاتا تھا۔</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>ویل ٹیمپرڈ اور مساوی</h5>
            <p>باخ کی <em>Das Wohltemperierte Klavier</em> ‏(1722) نے دکھایا کہ تمام 24 اسکیلز میں بجایا جا سکتا ہے – ابھی ہلکے رنگ کے فرق کے ساتھ۔ مکمل مساوی ٹیوننگ انیسویں صدی میں عام ہوئی اور آج معیار ہے۔</p>
          </div>
        </div>

        <h3>ٹیونر کا اس سے کیا تعلق ہے</h3>
        <ul class="article-steps-list">
          <li><strong>مساوی:</strong> بنیادی ترتیب۔ ہر تار مساوی ٹیمپرامنٹ میں اپنے سُر پر ٹیون ہوتا ہے۔</li>
          <li><strong>سویٹنڈ (گٹار، «انٹونیشن» میں):</strong> فریٹس مساوی ٹیوننگ کے حساب سے لگے ہوتے ہیں، مگر دباتے وقت تار کا تناؤ اور انگلی کا دباؤ کئی سُروں کو ذرا اونچا کر دیتا ہے۔ اس لیے سویٹنڈ زیادہ تر تاروں کو 0.5 سے 2 سینٹ سے کچھ زیادہ نیچا ٹیون کرتا ہے، جبکہ B تار حوالہ رہتا ہے۔ پہلی پوزیشن کے کھلے کورڈز یوں زیادہ بھرپور لگتے ہیں۔</li>
          <li><strong>Railsback (پیانو، «اسٹریچ» میں):</strong> پیانو کے تار سخت ہوتے ہیں، اس لیے ان کے اوورٹونز ذرا اونچے ہوتے ہیں۔ ٹیونر اس لیے آکٹیو کو کھینچتے ہیں: باس نیچے، اونچے سُر اوپر – کناروں پر 30 سینٹ تک۔ یہ خم طبیعیات دان O. L. Railsback کے نام پر ہے۔</li>
          <li><strong>کنسرٹ پِچ:</strong> A کے لیے 440 Hz بین الاقوامی معیار ہے۔ کئی آرکیسٹرا ذرا اونچا، 442 یا 443 Hz پر ٹیون کرتے ہیں، باروک گروپ اکثر نیچے، 415 Hz پر۔ ٹیونر میں آپ اسے A سلائیڈر سے سیٹ کرتے ہیں۔</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>ٹیونر کھولیں →</button>
        </div>
      </div>
    `,
    ar: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">الضبط والصوتيات</span>
        <h2>تسوية تسمعها كل يوم</h2>
        <p class="article-lead">
          بدقّة، البيانو المضبوط حديثاً غير مضبوط قليلاً في جميع المسافات تقريباً – وذلك عن قصد تام. فبهذه الطريقة وحدها يمكن العزف على لوحة المفاتيح نفسها في جميع السلالم الكبيرة والصغيرة الأربعة والعشرين. وراء ذلك مسألة حسابية تشغل الموسيقيين منذ أكثر من 2000 عام.
        </p>

        <h3>المسافات النقية: نسب بسيطة</h3>
        <p>
          حين تبدو نغمتان معاً هادئتين بشكل خاص، تشكّل تردداتهما نسبة بسيطة: الأوكتاف <strong>2 : 1</strong>، والخامسة <strong>3 : 2</strong>، والثالثة الكبيرة <strong>5 : 4</strong>. عندها تتطابق توافقياتهما بالضبط ولا يرتجّ شيء.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">إلى مقال «التوافق والتنافر» →</button>
        </div>

        <h3>المشكلة: اثنتا عشرة خامسة لا تنغلق</h3>
        <p>
          ضع اثنتي عشرة خامسة نقية فوق بعضها (C – G – D – A – E – …)، فتصل مجدداً إلى C على بعد سبعة أوكتافات. نظرياً. أما في الواقع فبرج الخامسات أعلى قليلاً: ‎(3/2)¹²‎ يساوي نحو 129.75، بينما سبعة أوكتافات تساوي بالضبط ‎2⁷ = 128‎. هذا الفرق البالغ نحو 23.5 سنت – قرابة ربع نصف درجة – يُسمّى <strong>الكوما الفيثاغورية</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>اختبار سمعي: الكوما</h4>
          <p>أولاً C عادية، ثم الاثنتان معاً: الـC في نهاية اثنتي عشرة خامسة نقية (مُعادة إلى أوكتاف البداية) مع الأصلية. هذا الارتجاج هو الفرق الذي يجب أن يختفي في مكان ما من النظام.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ C الأصلية</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ C من الخامسات + C الأصلية</button>
          </div>
        </div>

        <h3>الحل: كل أنصاف الدرجات متساوية</h3>
        <p><strong>التعديل المتساوي</strong> يوزّع الكوما بالعدل على الخامسات الاثنتي عشرة كلها. كل نصف درجة بالحجم نفسه تماماً (100 سنت). النتائج:</p>
        <ul class="article-steps-list">
          <li><strong>الخامسات:</strong> أصغر بأقل قليلاً من 2 سنت – نقية عملياً. تسمع على الأكثر ارتجاجاً بطيئاً.</li>
          <li><strong>الثالثات الكبيرة:</strong> أكبر بنحو 14 سنت. إن استمعت بانتباه لاحظت ارتعاشاً سريعاً في الصوت.</li>
          <li><strong>في المقابل:</strong> كل سلّم يبدو جيداً بالقدر نفسه، والتحويل والنقل ممكنان بلا حدود.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>اختبار سمعي: نقي مقابل متساوٍ</h4>
          <p>انتبه إلى الرفرفة السريعة في الثالثة المعدّلة – أما في الثالثة النقية فيقف الصوت ساكناً. في الخامسات الفرق أصغر بكثير.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ ثالثة كبيرة نقية (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ ثالثة كبيرة معدّلة</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ خامسة نقية (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ خامسة معدّلة</button>
          </div>
        </div>

        <h3>نظرة سريعة على التاريخ</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>الفيثاغوري (العصور الوسطى)</h5>
            <p>خامسات نقية لكن ثالثات حادّة جداً – يناسب موسيقى تقوم أساساً على الخامسات والأوكتافات.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>متوسط النغمة (عصر النهضة وبداية الباروك)</h5>
            <p>ثالثات كبيرة نقية، لكن مع «خامسة ذئبية» غير صالحة للاستعمال. كانت السلالم البعيدة تبدو نشازاً وكان يُتجنّب العزف فيها.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>المعدّل جيداً والمتساوي</h5>
            <p>أثبت عمل باخ <em>Das Wohltemperierte Klavier</em> ‏(1722) أنه يمكن العزف في السلالم الأربعة والعشرين كلها – مع فروق لونية خفيفة بعد. وانتشر الضبط المتساوي تماماً في القرن التاسع عشر وهو اليوم المعيار.</p>
          </div>
        </div>

        <h3>ما علاقة الموالف بذلك</h3>
        <ul class="article-steps-list">
          <li><strong>متساوي التعديل:</strong> الإعداد الافتراضي. يُضبط كل وتر على طبقته في التعديل المتساوي.</li>
          <li><strong>مُحسَّن (Sweetened) (الغيتار، ضمن «الضبط الصوتي»):</strong> الدساتين موضوعة للضبط المتساوي، لكن عند الضغط يرفع شدّ الوتر وضغط الإصبع كثيراً من النغمات قليلاً. لذا يخفض Sweetened معظم الأوتار بين 0.5 وما يزيد قليلاً على 2 سنت، ويبقى وتر B مرجعاً. فتبدو الأكوردات المفتوحة في الوضع الأول أكثر امتلاءً.</li>
          <li><strong>Railsback (البيانو، ضمن «التوسيع الطبقي»):</strong> أوتار البيانو صلبة، لذا تكون توافقياتها أعلى قليلاً. فيوسّع المُوالفون الأوكتافات: الجهير أخفض والحدّة أعلى – حتى 30 سنت عند الأطراف. ويحمل المنحنى اسم الفيزيائي O. L. Railsback.</li>
          <li><strong>نغمة الضبط المرجعية:</strong> ‏440 Hz للنغمة A هي المعيار الدولي. كثير من الأوركسترات تضبط أعلى قليلاً على 442 أو 443 Hz، وفرق الباروك غالباً أخفض على 415 Hz. في الموالف تضبط ذلك بمنزلق A.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>افتح الموالف →</button>
        </div>
      </div>
    `,
    sv: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Stämning &amp; akustik</span>
        <h2>En kompromiss du hör varje dag</h2>
        <p class="article-lead">
          Ett nystämt piano är strängt taget lite ostämt i nästan alla intervall, och det är helt med flit. Bara så går det att spela i alla 24 dur- och molltonarter på samma klaviatur. Bakom ligger ett räkneproblem som har sysselsatt musiker i över 2 000 år.
        </p>

        <h3>Rena intervall: enkla talförhållanden</h3>
        <p>
          När två toner klingar särskilt lugnt ihop står deras frekvenser i ett enkelt förhållande: oktav <strong>2 : 1</strong>, kvint <strong>3 : 2</strong>, stor ters <strong>5 : 4</strong>. Då passar övertonerna exakt på varandra, och ingenting svävar.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Till artikeln ”Konsonans &amp; dissonans” →</button>
        </div>

        <h3>Problemet: tolv kvinter går inte jämnt ut</h3>
        <p>
          Staplar du tolv rena kvinter på varandra (C – G – D – A – E – …) hamnar du på C igen, sju oktaver högre. Egentligen. I verkligheten är kvinttornet lite för högt: (3/2)¹² är ungefär 129,75, men sju oktaver är exakt 2⁷ = 128. Glappet på ungefär 23,5 cent, nästan en fjärdedels halvton, kallas det <strong>pythagoreiska kommat</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Lyssningstest: kommat</h4>
          <p>Först vanligt C, sedan båda samtidigt: det C som kommer efter tolv rena kvinter (flyttat tillbaka till utgångsoktaven) tillsammans med originalet. Wobblandet är glappet som måste försvinna någonstans i systemet.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Originalets C</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ Kvinternas C + originalets C</button>
          </div>
        </div>

        <h3>Lösningen: alla halvtoner lika stora</h3>
        <p>Den <strong>liksvävande stämningen</strong> fördelar kommat rättvist på alla tolv kvinterna. Varje halvton är exakt lika stor (100 cent). Följderna:</p>
        <ul class="article-steps-list">
          <li><strong>Kvinter:</strong> bara knappt 2 cent för små, i praktiken rena. Du hör på sin höjd en långsam svävning.</li>
          <li><strong>Stora terser:</strong> ungefär 14 cent för stora. Lyssnar du noga märker du ett snabbt flimmer i klangen.</li>
          <li><strong>I gengäld:</strong> Varje tonart låter lika bra, och du kan modulera och transponera utan gränser.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Lyssningstest: rent och liksvävande</h4>
          <p>Lyssna efter det snabba fladdret i den liksvävande tersen. I den rena tersen står klangen stilla. Hos kvinterna är skillnaden mycket mindre.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Ren stor ters (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Liksvävande stor ters</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Ren kvint (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Liksvävande kvint</button>
          </div>
        </div>

        <h3>En titt i historien</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pythagoreisk (medeltiden)</h5>
            <p>Rena kvinter men mycket vassa terser. Det passade en musik som framför allt byggde på kvinter och oktaver.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Medelton (renässansen &amp; tidig barock)</h5>
            <p>Rena stora terser men i gengäld en oanvändbar ”vargkvint”. Avlägsna tonarter lät falskt och undveks.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Väl tempererad &amp; liksvävande</h5>
            <p>Bachs <em>Das Wohltemperierte Klavier</em> (1722) visade att det går att spela i alla 24 tonarter, fortfarande med små skillnader i färg. Den helt liksvävande stämningen slog igenom på 1800-talet och är standard i dag.</p>
          </div>
        </div>

        <h3>Vad stämapparaten har med det att göra</h3>
        <ul class="article-steps-list">
          <li><strong>Liksvävande:</strong> standardinställningen. Varje sträng stäms till sin liksvävande tonhöjd.</li>
          <li><strong>Sweetened (gitarr, under ”Intonation”):</strong> Banden sitter liksvävande, men när du greppar drar strängspänningen och fingertrycket upp många toner lite. Därför stämmer Sweetened de flesta strängarna 0,5 till drygt 2 cent lägre, medan B-strängen är referens. Då låter öppna ackord i första läget rundare.</li>
          <li><strong>Railsback (piano, under ”Sträckning”):</strong> Pianosträngar är styva, och deras övertoner ligger lite för högt. Därför tänjer pianostämmare ut oktaverna: basen lägre, diskanten högre, vid ytterkanterna med upp till 30 cent. Kurvan har fått sitt namn efter fysikern O. L. Railsback.</li>
          <li><strong>Kammarton:</strong> 440 Hz för A är internationell standard. Många orkestrar stämmer lite högre, till 442 eller 443 Hz, och barockensembler ofta lägre, till 415 Hz. I stämapparaten ställer du in värdet med reglaget för A.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Öppna stämapparaten →</button>
        </div>
      </div>
    `,
    el: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Κούρδισμα και ακουστική</span>
        <h2>Ένας συμβιβασμός που ακούς κάθε μέρα</h2>
        <p class="article-lead">
          Για να ακριβολογούμε, ένα φρεσκοκουρδισμένο πιάνο είναι λίγο ξεκούρδιστο σχεδόν σε κάθε διάστημα, και μάλιστα επίτηδες. Μόνο έτσι μπορείς να παίζεις και στις 24 τονικότητες, μείζονες και ελάσσονες, στο ίδιο πληκτρολόγιο. Πίσω του κρύβεται ένα μαθηματικό πρόβλημα που απασχολεί τους μουσικούς πάνω από 2.000 χρόνια.
        </p>

        <h3>Καθαρά διαστήματα: απλές αναλογίες</h3>
        <p>
          Όταν δύο νότες ακούγονται μαζί ιδιαίτερα ήρεμες, οι συχνότητές τους έχουν απλή αναλογία: οκτάβα <strong>2 : 1</strong>, πέμπτη <strong>3 : 2</strong>, μεγάλη τρίτη <strong>5 : 4</strong>. Τότε οι αρμονικοί τους ταιριάζουν ακριβώς και δεν ακούγεται διακρότημα.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Στο «Συμφωνία και διαφωνία» →</button>
        </div>

        <h3>Το πρόβλημα: δώδεκα πέμπτες δεν βγαίνουν</h3>
        <p>
          Στοίβαξε δώδεκα φυσικές πέμπτες (ντο – σολ – ρε – λα – μι – …) και φτάνεις πάλι στο ντο, επτά οκτάβες πιο ψηλά. Στη θεωρία. Στην πραγματικότητα ο πύργος των πεμπτών είναι μια ιδέα πιο ψηλός: το (3/2)¹² είναι περίπου 129,75, ενώ οι επτά οκτάβες είναι ακριβώς 2⁷ = 128. Αυτή η διαφορά, περίπου 23,5 σεντς, σχεδόν ένα τέταρτο του ημιτονίου, λέγεται <strong>πυθαγόρειο κόμμα</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Δοκιμή ήχου: το κόμμα</h4>
          <p>Πρώτα το κανονικό ντο και μετά και τα δύο μαζί: το ντο στο τέλος των δώδεκα φυσικών πεμπτών (φερμένο πίσω στην αρχική οκτάβα) μαζί με το αρχικό. Το τρέμουλο είναι η διαφορά που πρέπει κάπου να κρυφτεί μέσα στο σύστημα.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Αρχικό ντο</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ Ντο από πέμπτες + αρχικό ντο</button>
          </div>
        </div>

        <h3>Η λύση: όλα τα ημιτόνια ίδια</h3>
        <p>Το <strong>συγκερασμένο κούρδισμα</strong> μοιράζει το κόμμα δίκαια και στις δώδεκα πέμπτες. Κάθε ημιτόνιο έχει ακριβώς το ίδιο μέγεθος (100 σεντς). Τι σημαίνει αυτό:</p>
        <ul class="article-steps-list">
          <li><strong>Πέμπτες:</strong> σχεδόν 2 σεντς πιο μικρές, πρακτικά καθαρές. Το πολύ να ακούσεις ένα αργό διακρότημα.</li>
          <li><strong>Μεγάλες τρίτες:</strong> περίπου 14 σεντς πιο πλατιές. Αν ακούσεις προσεκτικά, πιάνεις ένα γρήγορο τρεμόπαιγμα στον ήχο.</li>
          <li><strong>Σε αντάλλαγμα:</strong> όλες οι τονικότητες ακούγονται εξίσου καλά και μπορείς να αλλάζεις και να μεταφέρεις τονικότητα χωρίς όρια.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Δοκιμή ήχου: φυσικό και συγκερασμένο</h4>
          <p>Πρόσεξε το γρήγορο τρέμουλο στη συγκερασμένη τρίτη. Στη φυσική ο ήχος στέκεται ακίνητος. Στις πέμπτες η διαφορά είναι πολύ μικρότερη.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Φυσική μεγάλη τρίτη (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Συγκερασμένη μεγάλη τρίτη</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Φυσική πέμπτη (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Συγκερασμένη πέμπτη</button>
          </div>
        </div>

        <h3>Μια ματιά στην ιστορία</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Πυθαγόρειο (Μεσαίωνας)</h5>
            <p>Φυσικές πέμπτες, αλλά πολύ ψηλές τρίτες. Ταιριάζει σε μουσική που στηρίζεται κυρίως σε πέμπτες και οκτάβες.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Μεσοτονικό (Αναγέννηση και πρώιμο μπαρόκ)</h5>
            <p>Φυσικές μεγάλες τρίτες, αλλά και μια «πέμπτη του λύκου» που δεν παίζεται. Οι μακρινές τονικότητες ακούγονταν ξινές και τις απέφευγαν.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Καλά συγκερασμένο και ισοσυγκερασμένο</h5>
            <p>Το <em>Καλώς συγκερασμένο κλειδοκύμβαλο</em> του Μπαχ (1722) έδειξε ότι μπορείς να παίξεις και στις 24 τονικότητες, ακόμη με μικρές διαφορές στο χρώμα. Το πλήρως ισοσυγκερασμένο κούρδισμα επικράτησε τον 19ο αιώνα και είναι σήμερα ο κανόνας.</p>
          </div>
        </div>

        <h3>Τι σχέση έχει το κουρδιστήρι</h3>
        <ul class="article-steps-list">
          <li><strong>Συγκερασμένο:</strong> η βασική ρύθμιση. Κάθε χορδή κουρδίζεται στο συγκερασμένο της ύψος.</li>
          <li><strong>Sweetened (κιθάρα, στην «Τονική ακρίβεια»):</strong> Τα τάστα είναι τοποθετημένα για συγκερασμένο κούρδισμα, αλλά όταν πατάς τη χορδή, η τάση της και η πίεση του δαχτύλου ανεβάζουν λίγο πολλές νότες. Το sweetened κουρδίζει γι’ αυτό τις περισσότερες χορδές από 0,5 ως λίγο πάνω από 2 σεντς πιο χαμηλά, με σημείο αναφοράς τη χορδή σι. Έτσι οι ανοιχτές συγχορδίες στην πρώτη θέση ακούγονται πιο στρογγυλές.</li>
          <li><strong>Railsback (πιάνο, στη «Διεύρυνση»):</strong> Οι χορδές του πιάνου είναι σκληρές, γι’ αυτό οι αρμονικοί τους βρίσκονται λίγο πιο ψηλά. Στο κούρδισμα οι οκτάβες ανοίγουν λίγο: τα μπάσα πιο χαμηλά, τα πρίμα πιο ψηλά, στα άκρα ως και 30 σεντς. Η καμπύλη πήρε το όνομά της από τον φυσικό O. L. Railsback.</li>
          <li><strong>Τόνος αναφοράς:</strong> Τα 440 Hz για το λα είναι το διεθνές πρότυπο. Πολλές ορχήστρες κουρδίζουν λίγο πιο ψηλά, στα 442 ή 443 Hz, και τα σύνολα μπαρόκ συχνά πιο χαμηλά, στα 415 Hz. Στο κουρδιστήρι βάζεις την τιμή με το ρυθμιστικό του λα.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Άνοιγμα κουρδιστηριού →</button>
        </div>
      </div>
    `,
    fi: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Viritys ja akustiikka</span>
        <h2>Kompromissi, jonka kuulet joka päivä</h2>
        <p class="article-lead">
          Tarkkaan ottaen vastaviritetty piano on hieman epävireessä lähes jokaisessa intervallissa – ja täysin tarkoituksella. Vain niin samalla koskettimistolla voi soittaa kaikissa 24 duuri- ja mollisävellajissa. Taustalla on laskuongelma, joka on askarruttanut muusikoita yli 2 000 vuotta.
        </p>

        <h3>Puhtaat intervallit: yksinkertaiset lukusuhteet</h3>
        <p>
          Kun kaksi säveltä kuulostaa yhdessä erityisen levolliselta, niiden taajuudet muodostavat yksinkertaisen suhteen: oktaavi <strong>2 : 1</strong>, kvintti <strong>3 : 2</strong>, suuri terssi <strong>5 : 4</strong>. Silloin yläsävelet osuvat tarkasti päällekkäin eikä mikään huoju.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Siirry aiheeseen ”Konsonanssi ja dissonanssi” →</button>
        </div>

        <h3>Ongelma: kaksitoista kvinttiä ei mene tasan</h3>
        <p>
          Pinoa kaksitoista puhdasta kvinttiä (C – G – D – A – E – …), niin palaat C:hen seitsemän oktaavia ylemmäs. Teoriassa. Todellisuudessa kvinttitorni on aavistuksen liian korkea: (3/2)¹² on noin 129,75, mutta seitsemän oktaavia on tasan 2⁷ = 128. Tätä noin 23,5 sentin eroa – lähes neljäsosaa puolisävelaskelesta – kutsutaan nimellä <strong>pythagoralainen komma</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Kuuntelukoe: komma</h4>
          <p>Ensin tavallinen C, sitten kaksi yhtä aikaa: kahdentoista puhtaan kvintin päässä oleva C (tuotuna takaisin lähtöoktaaviin) ja alkuperäinen. Huojunta on se ero, jonka täytyy kadota järjestelmään jonnekin.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Alkuperäinen C</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ Kvinttien C + alkuperäinen C</button>
          </div>
        </div>

        <h3>Ratkaisu: kaikki puolisävelaskeleet yhtä suuria</h3>
        <p><strong>Tasavireinen viritys</strong> jakaa komman tasan kaikille kahdelletoista kvintille. Jokainen puolisävelaskel on täsmälleen yhtä suuri (100 senttiä). Seuraukset:</p>
        <ul class="article-steps-list">
          <li><strong>Kvintit:</strong> vajaat 2 senttiä liian pieniä – käytännössä puhtaita. Kuulet korkeintaan hitaan huojunnan.</li>
          <li><strong>Suuret terssit:</strong> noin 14 senttiä liian suuria. Kun kuuntelet tarkasti, huomaat soinnissa nopean väreilyn.</li>
          <li><strong>Vastineeksi:</strong> jokainen sävellaji kuulostaa yhtä hyvältä, ja moduloida ja transponoida voi rajattomasti.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Kuuntelukoe: puhdas ja tasavireinen</h4>
          <p>Kiinnitä huomiota tasavireisen terssin nopeaan väreilyyn – puhtaassa terssissä sointi seisoo paikallaan. Kvinteissä ero on paljon pienempi.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Puhdas suuri terssi (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Tasavireinen suuri terssi</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Puhdas kvintti (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Tasavireinen kvintti</button>
          </div>
        </div>

        <h3>Katsaus historiaan</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pythagoralainen (keskiaika)</h5>
            <p>Puhtaat kvintit mutta hyvin suuret terssit – sopi musiikkiin, joka rakentui lähinnä kvinteistä ja oktaaveista.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Keskisävelviritys (renessanssi ja varhaisbarokki)</h5>
            <p>Puhtaat suuret terssit mutta käyttökelvoton ”susikvintti”. Kaukaiset sävellajit kuulostivat kirpeiltä, ja niitä vältettiin.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Hyvin temperoitu ja tasavireinen</h5>
            <p>Bachin <em>Das Wohltemperierte Klavier</em> (1722) osoitti, että kaikissa 24 sävellajissa voi soittaa – vielä pienin värieroin. Täysin tasavireinen viritys yleistyi 1800-luvulla ja on nykyään vakiintunut käytäntö.</p>
          </div>
        </div>

        <h3>Miten tämä liittyy viritysmittariin</h3>
        <ul class="article-steps-list">
          <li><strong>Tasavireinen:</strong> oletusasetus. Jokainen kieli viritetään tasavireiseen korkeuteensa.</li>
          <li><strong>Sweetened (kitara, kohdassa ”Intonaatio”):</strong> Nauhat on sijoitettu tasavireistä viritystä varten, mutta kun painat kieltä, sen kireys ja sormen paino nostavat monia säveliä hieman. Siksi Sweetened-viritys laskee useimpia kieliä 0,5 sentistä vähän yli 2 senttiin, ja H-kieli on vertailukohta. Ensimmäisen aseman avoimet soinnut kuulostavat sen ansiosta pyöreämmiltä.</li>
          <li><strong>Railsback (piano, kohdassa ”Venytys”):</strong> Pianon kielet ovat jäykkiä, joten niiden yläsävelet ovat hieman liian korkeita. Siksi pianonvirittäjät venyttävät oktaaveja: bassoa alemmas, diskanttia ylemmäs – ääripäissä jopa 30 senttiä. Käyrä on saanut nimensä fyysikko O. L. Railsbackilta.</li>
          <li><strong>Viritystaajuus:</strong> A = 440 Hz on kansainvälinen standardi. Monet orkesterit virittävät hieman korkeammalle, 442 tai 443 hertsiin, barokkiyhtyeet usein matalammalle, 415 hertsiin. Viritysmittarissa arvo valitaan A-säätimellä.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Avaa viritysmittari →</button>
        </div>
      </div>
    `,
    pt: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Afinação &amp; acústica</span>
        <h2>Um acordo que você ouve todos os dias</h2>
        <p class="article-lead">
          A rigor, um piano recém-afinado está levemente desafinado em quase todos os intervalos, e isso é totalmente de propósito. Só assim dá para tocar nas 24 tonalidades maiores e menores no mesmo teclado. Por trás disso há um problema matemático que ocupa os músicos há mais de 2.000 anos.
        </p>

        <h3>Intervalos puros: proporções simples</h3>
        <p>
          Quando duas notas soam especialmente calmas juntas, suas frequências formam uma proporção simples: oitava <strong>2 : 1</strong>, quinta <strong>3 : 2</strong>, terça maior <strong>5 : 4</strong>. Os harmônicos então coincidem exatamente, e não há batimentos.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Ir para “Consonância e dissonância” →</button>
        </div>

        <h3>O problema: doze quintas não fecham a conta</h3>
        <p>
          Empilhe doze quintas puras (Dó – Sol – Ré – Lá – Mi – …) e você volta ao Dó, sete oitavas acima. Em teoria. Na realidade, a torre de quintas fica um pouquinho alta demais: (3/2)¹² dá cerca de 129,75, mas sete oitavas são exatamente 2⁷ = 128. Essa diferença de cerca de 23,5 cents, quase um quarto de semitom, chama-se <strong>coma pitagórica</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Teste de escuta: a coma</h4>
          <p>Primeiro, o Dó normal; depois, os dois ao mesmo tempo: o Dó do fim das doze quintas puras (trazido de volta à oitava inicial) junto com o original. A ondulação é a diferença que precisa sumir em algum lugar do sistema.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Dó original</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ Dó das quintas + Dó original</button>
          </div>
        </div>

        <h3>A solução: todos os semitons do mesmo tamanho</h3>
        <p>O <strong>temperamento igual</strong> divide a coma por igual entre as doze quintas. Cada semitom tem exatamente o mesmo tamanho (100 cents). As consequências:</p>
        <ul class="article-steps-list">
          <li><strong>Quintas:</strong> quase 2 cents menores, praticamente puras. No máximo, ouve-se um batimento lento.</li>
          <li><strong>Terças maiores:</strong> cerca de 14 cents maiores que as puras. Com atenção, você percebe um cintilar rápido no som.</li>
          <li><strong>Em troca:</strong> todas as tonalidades soam igualmente boas, e modular ou transpor não tem limites.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Teste de escuta: pura e temperada</h4>
          <p>Preste atenção na ondulação rápida da terça temperada; na terça pura, o som fica parado. Nas quintas, a diferença é bem menor.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Terça maior pura (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Terça maior temperada</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Quinta pura (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Quinta temperada</button>
          </div>
        </div>

        <h3>Um olhar para a história</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pitagórica (Idade Média)</h5>
            <p>Quintas puras, mas terças muito altas. Combinava com música construída sobretudo com quintas e oitavas.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Mesotônica (Renascimento &amp; início do Barroco)</h5>
            <p>Terças maiores puras, mas uma “quinta do lobo” inutilizável. Tonalidades distantes soavam azedas e eram evitadas.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Bem temperada &amp; igual</h5>
            <p><em>O cravo bem temperado</em> de Bach (1722) mostrou que dá para tocar nas 24 tonalidades, ainda com leves diferenças de cor. O temperamento totalmente igual se impôs no século XIX e é o padrão hoje.</p>
          </div>
        </div>

        <h3>O que o afinador tem a ver com isso</h3>
        <ul class="article-steps-list">
          <li><strong>Igual:</strong> o ajuste padrão. Cada corda é afinada na altura do temperamento igual.</li>
          <li><strong>Sweetened (violão e guitarra, em “Afinação”):</strong> os trastes seguem o temperamento igual, mas, ao pressionar, a tensão da corda e a força do dedo puxam muitas notas um pouco para cima. Por isso, a afinação sweetened abaixa a maioria das cordas em 0,5 a pouco mais de 2 cents, com a corda Si como referência. Acordes abertos nas primeiras casas soam mais redondos.</li>
          <li><strong>Railsback (piano, em “Alongamento”):</strong> as cordas do piano são rígidas, e por isso seus harmônicos ficam um pouco altos. Quem afina pianos estica então as oitavas: graves mais baixos, agudos mais altos, com até 30 cents nos extremos. A curva leva o nome do físico O. L. Railsback.</li>
          <li><strong>Diapasão:</strong> 440 Hz para o Lá é o padrão internacional. Muitas orquestras afinam um pouco mais alto, em 442 ou 443 Hz; grupos barrocos, muitas vezes mais baixo, em 415 Hz. No afinador, você ajusta o valor no controle do Lá.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Abrir o afinador →</button>
        </div>
      </div>
    `,
    ja: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">音律と音響</span>
        <h2>毎日聴いている、折り合い</h2>
        <p class="article-lead">
          厳密に言うと、調律したてのピアノも、ほとんどすべての音程が少しずれています。しかも、わざとです。24の長調と短調を、すべて同じ鍵盤で弾くには、それしか方法がありません。その裏には、2,000年以上も音楽家を悩ませてきた、数学の問題があります。
        </p>

        <h3>純正な音程：単純な数の比</h3>
        <p>
          2つの音がとくに落ち着いて響くとき、周波数は単純な比になっています。オクターブは<strong>2 : 1</strong>、5度は<strong>3 : 2</strong>、長3度は<strong>5 : 4</strong>です。倍音がぴったり重なり、うなりが出ません。
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">「協和と不協和」へ →</button>
        </div>

        <h3>問題：12の5度は、ぴったり閉じない</h3>
        <p>
          純正な5度を12回重ねると（C – G – D – A – E – …）、7オクターブ上のCに戻るはずです。理屈の上では。でも実際には、5度の塔はほんの少し高すぎます。(3/2)¹²は約129.75、7オクターブはちょうど2⁷ = 128です。この約23.5セント（半音のほぼ4分の1）の差が、<strong>ピタゴラスコンマ</strong>です。
        </p>
        <div class="article-highlight-box">
          <h4>聴いて確かめる：コンマ</h4>
          <p>まずふつうのC、次に2つを同時に鳴らします。純正な5度を12回重ねたC（元のオクターブに戻したもの）と、元のCです。聞こえる揺れが、どこかで消さなければならない差です。</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ 元のC</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ 5度のC＋元のC</button>
          </div>
        </div>

        <h3>解決：すべての半音を同じ広さに</h3>
        <p><strong>平均律</strong>は、コンマを12の5度すべてに公平に分けます。どの半音も、まったく同じ広さ（100セント）です。その結果：</p>
        <ul class="article-steps-list">
          <li><strong>5度：</strong>2セント弱だけ狭く、ほとんど純正です。聞こえるとしても、ゆっくりしたうなりだけです。</li>
          <li><strong>長3度：</strong>約14セント広くなります。よく聴くと、速い揺らぎに気づきます。</li>
          <li><strong>その代わり：</strong>どの調も同じように響き、転調や移調が自由にできます。</li>
        </ul>
        <div class="article-highlight-box">
          <h4>聴いて確かめる：純正律と平均律</h4>
          <p>平均律の3度の、速い震えに耳をすませましょう。純正な3度では、音が静止しています。5度では、違いがずっと小さくなります。</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ 純正な長3度（5 : 4）</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ 平均律の長3度</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ 純正な5度（3 : 2）</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ 平均律の5度</button>
          </div>
        </div>

        <h3>歴史をふり返る</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>ピタゴラス音律（中世）</h5>
            <p>5度は純正ですが、3度はとても広くなります。主に5度とオクターブでできた音楽に合っていました。</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>中全音律（ルネサンスとバロック初期）</h5>
            <p>長3度は純正ですが、使えない「狼の5度（ウルフ）」ができます。遠い調は濁って聞こえ、避けられました。</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>ウェル・テンペラメントと平均律</h5>
            <p>バッハの<em>「平均律クラヴィーア曲集」</em>（1722年）は、24の調すべてで弾けることを示しました。日本語の題名には「平均律」とありますが、当時は調ごとにわずかな色の違いがある音律だったと考えられています。完全な平均律が広まったのは19世紀で、今の標準です。</p>
          </div>
        </div>

        <h3>チューナーとの関係</h3>
        <ul class="article-steps-list">
          <li><strong>平均律：</strong>最初の設定です。どの弦も、平均律の高さに合わせます。</li>
          <li><strong>スウィートン（ギター、「音程補正」）：</strong>フレットは平均律に合わせて並んでいますが、弦を押さえると、張力と指の力で、多くの音が少し高くなります。そこでスウィートンでは、B弦を基準に、ほとんどの弦を0.5〜2セント強下げます。ローポジションのオープンコードが、より丸く響きます。</li>
          <li><strong>レイルズバック（ピアノ、「ストレッチ」）：</strong>ピアノの弦は硬いので、倍音が少し高くなります。そこで調律師は、オクターブを広げます。低音はより低く、高音はより高く、端では最大30セントほどです。この曲線の名前は、物理学者O. L. レイルズバックに由来します。</li>
          <li><strong>基準の高さ：</strong>A = 440 Hzが国際標準です。日本のオーケストラやコンサートホールのピアノでは442 Hzがよく使われ、443 Hzのところもあります。バロックの合奏は、低めの415 Hzが多くなります。チューナーでは、Aの設定で変えられます。</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>チューナーを開く →</button>
        </div>
      </div>
    `,
    ko: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">조율과 음향</span>
        <h2>날마다 듣고 있는 타협</h2>
        <p class="article-lead">
          막 조율한 피아노도 엄밀히 말하면 거의 모든 음정이 아주 조금 어긋나 있어요. 완전히 일부러 그렇게 해요. 그래야 같은 건반에서 장조와 단조 24개를 모두 연주할 수 있거든요. 그 뒤에는 음악가들이 2,000년 넘게 씨름해 온 계산 문제가 있어요.
        </p>

        <h3>순정 음정: 간단한 정수비</h3>
        <p>
          두 음이 유난히 고요하게 함께 울리면 주파수가 간단한 비를 이뤄요. 옥타브 <strong>2 : 1</strong>, 완전5도 <strong>3 : 2</strong>, 장3도 <strong>5 : 4</strong>예요. 그러면 배음이 꼭 겹쳐서 맥놀이가 생기지 않아요.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">‘협화와 불협화’ 글로 가기 →</button>
        </div>

        <h3>문제: 완전5도 열두 개는 딱 맞아떨어지지 않아요</h3>
        <p>
          순정 완전5도를 열두 번 쌓으면(C – G – D – A – E 등) 일곱 옥타브 위의 C로 돌아와야 해요. 그런데 실제로는 5도 탑이 조금 더 높아요. (3/2)¹²는 약 129.75인데, 일곱 옥타브는 꼭 2⁷ = 128이에요. 이 약 23.5센트의 틈, 반음의 거의 4분의 1이 <strong>피타고라스 콤마</strong>예요.
        </p>
        <div class="article-highlight-box">
          <h4>듣기 체크: 콤마</h4>
          <p>먼저 보통의 C, 그다음 둘을 동시에 들어요. 순정 완전5도 열두 개 끝에 있는 C(처음 옥타브로 옮긴 것)와 원래 C예요. 일렁이는 소리가 바로 어딘가에 숨겨야 하는 그 틈이에요.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ 원래 C</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ 5도를 쌓은 C + 원래 C</button>
          </div>
        </div>

        <h3>해결책: 모든 반음을 똑같은 크기로</h3>
        <p><strong>평균율</strong>은 콤마를 완전5도 열두 개에 공평하게 나눠요. 반음이 모두 정확히 같은 크기(100센트)예요. 그 결과:</p>
        <ul class="article-steps-list">
          <li><strong>완전5도:</strong> 겨우 2센트쯤 좁아서 거의 순정이에요. 들려도 느린 맥놀이 정도예요.</li>
          <li><strong>장3도:</strong> 약 14센트 넓어요. 잘 들으면 빠르게 떨리는 소리를 알아차릴 수 있어요.</li>
          <li><strong>그 대신:</strong> 모든 조가 똑같이 좋게 들리고, 조바꿈과 조옮김이 끝없이 가능해요.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>듣기 체크: 순정률과 평균율</h4>
          <p>평균율 장3도의 빠른 떨림에 귀 기울여 보세요. 순정 장3도에서는 소리가 가만히 서 있어요. 완전5도에서는 차이가 훨씬 작아요.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ 순정 장3도 (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ 평균율 장3도</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ 순정 완전5도 (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ 평균율 완전5도</button>
          </div>
        </div>

        <h3>역사 들여다보기</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>피타고라스 음률 (중세)</h5>
            <p>완전5도는 순정이지만 장3도가 아주 날카로워요. 주로 완전5도와 옥타브로 이루어진 음악에 어울려요.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>가온음률 (르네상스와 초기 바로크)</h5>
            <p>장3도는 순정이지만 쓸 수 없는 ‘늑대 5도’가 생겨요. 먼 조는 어긋나게 들려서 피했어요.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>웰 템퍼라먼트와 평균율</h5>
            <p>바흐의 <em>평균율 클라비어 곡집</em>(1722)은 24개 조를 모두 연주할 수 있음을 보여 줬어요. 다만 그때는 조마다 색이 조금씩 달랐어요. 완전히 고른 평균율은 19세기에 자리 잡아 오늘의 표준이 됐어요.</p>
          </div>
        </div>

        <h3>튜너와는 무슨 상관일까요?</h3>
        <ul class="article-steps-list">
          <li><strong>평균율:</strong> 기본 설정이에요. 모든 줄을 평균율 음높이에 맞춰요.</li>
          <li><strong>Sweetened (기타, ‘인토네이션’ 항목):</strong> 프렛은 평균율로 박혀 있지만, 줄을 누르면 장력과 손가락 힘 때문에 많은 음이 살짝 올라가요. 그래서 Sweetened 조율은 대부분의 줄을 0.5~2센트 남짓 낮게 맞추고 B줄을 기준으로 그대로 둬요. 첫 포지션의 오픈 코드가 더 둥글게 들려요.</li>
          <li><strong>레일스백 (피아노, ‘스트레치’ 항목):</strong> 피아노 줄은 뻣뻣해서 배음이 조금 높게 나와요. 그래서 조율사는 옥타브를 넓혀요. 저음은 더 낮게, 고음은 더 높게, 양 끝에서는 최대 30센트까지요. 이 곡선의 이름은 물리학자 O. L. 레일스백에서 왔어요.</li>
          <li><strong>기준음:</strong> A = 440 Hz가 국제 표준이에요. 많은 오케스트라는 조금 높은 442나 443 Hz로, 바로크 합주단은 흔히 더 낮은 415 Hz로 맞춰요. 튜너에서는 A 조절기로 값을 정해요.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>튜너 열기 →</button>
        </div>
      </div>
    `,
    hu: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Hangolás és akusztika</span>
        <h2>Egy kompromisszum, amelyet nap mint nap hallasz</h2>
        <p class="article-lead">
          Egy frissen hangolt zongora szigorúan véve szinte minden hangközében egy egészen kicsit hamis – méghozzá teljesen szándékosan. Csak így lehet ugyanazon a billentyűzeten mind a 24 dúr és moll hangnemben játszani. Emögött egy számtani probléma áll, amely több mint 2000 éve foglalkoztatja a zenészeket.
        </p>

        <h3>Tiszta hangközök: egyszerű számarányok</h3>
        <p>
          Ha két hang különösen nyugodtan szól együtt, a frekvenciáik egyszerű arányban állnak: oktáv <strong>2:1</strong>, kvint <strong>3:2</strong>, nagy terc <strong>5:4</strong>. Ekkor a felhangjaik pontosan egymásra illenek, és semmi sem lebeg.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Tovább a „Konszonancia és disszonancia” cikkhez →</button>
        </div>

        <h3>A probléma: tizenkét kvint nem ér körbe</h3>
        <p>
          Ha tizenkét tiszta kvintet rakunk egymásra (C – G – D – A – E – …), újra C-re érkezünk, hét oktávval feljebb. Elvileg. Valójában a kvinttorony egy kicsivel túl magas: a (3/2)¹² nagyjából 129,75, hét oktáv viszont pontosan 2⁷ = 128. Ennek a nagyjából 23,5 centes – majdnem negyed félhangnyi – résnek a neve <strong>püthagoraszi komma</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Halláspróba: a komma</h4>
          <p>Előbb a szokásos C, aztán a kettő egyszerre: a tizenkét tiszta kvint végén álló C (visszahozva a kiinduló oktávba) az eredetivel együtt. A hullámzás az a rés, amelynek valahol el kell tűnnie a rendszerben.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Eredeti C</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ Kvintekből kapott C + eredeti C</button>
          </div>
        </div>

        <h3>A megoldás: minden félhang egyforma</h3>
        <p>Az <strong>egyenletes hangolás</strong> igazságosan elosztja a kommát mind a tizenkét kvint között. Minden félhang pontosan egyforma (100 cent). A következmények:</p>
        <ul class="article-steps-list">
          <li><strong>Kvintek:</strong> csak alig 2 centtel szűkebbek – gyakorlatilag tiszták. Legfeljebb lassú lebegést hallasz.</li>
          <li><strong>Nagy tercek:</strong> nagyjából 14 centtel tágabbak. Aki jól figyel, gyors vibrálást vesz észre a hangzásban.</li>
          <li><strong>Cserébe:</strong> minden hangnem egyformán jól szól, és korlátlanul lehet modulálni vagy transzponálni.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Halláspróba: tiszta és egyenletes</h4>
          <p>Figyelj a gyors vibrálásra az egyenletes hangolású tercnél – a tiszta tercnél a hangzás nyugodtan áll. A kvinteknél sokkal kisebb a különbség.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Tiszta nagy terc (5:4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Egyenletes hangolású nagy terc</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Tiszta kvint (3:2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Egyenletes hangolású kvint</button>
          </div>
        </div>

        <h3>Pillantás a történelembe</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Püthagoraszi (középkor)</h5>
            <p>Tiszta kvintek, cserébe nagyon éles tercek – ez illett egy olyan zenéhez, amely főként kvintekre és oktávokra épült.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Középhangos (reneszánsz és kora barokk)</h5>
            <p>Tiszta nagy tercek, cserébe egy használhatatlan „farkaskvint”. A távoli hangnemek hamisan szóltak, ezért kerülték őket.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Jól temperált és egyenletes</h5>
            <p>Bach <em>Das Wohltemperierte Klavier</em> című gyűjteménye (1722) megmutatta, hogy mind a 24 hangnemben lehet játszani – még enyhe színkülönbségekkel. A teljesen egyenletes hangolás a 19. században terjedt el, és ma ez a szabvány.</p>
          </div>
        </div>

        <h3>Mi köze ehhez a hangolónak</h3>
        <ul class="article-steps-list">
          <li><strong>Egyenletes:</strong> az alapbeállítás. Minden húrt az egyenletes hangolás szerinti magasságára hangolunk.</li>
          <li><strong>Sweetened (gitár, az „Intonáció” alatt):</strong> a bundok egyenletes hangolás szerint vannak elhelyezve, de lefogáskor a húrfeszesség és az ujjnyomás sok hangot kissé felfelé húz. A Sweetened hangolás ezért a legtöbb húrt 0,5–2 centtel mélyebbre hangolja, a viszonyítási alap a H-húr marad. Az első fekvés nyitott akkordjai így kerekebbek.</li>
          <li><strong>Railsback (zongora, a „Széthúzás” alatt):</strong> a zongorahúrok merevek, felhangjaik kissé magasabban vannak az elvártnál. A zongorahangolók ezért széthúzzák az oktávokat: a basszust mélyebbre, a diszkantot magasabbra – a széleken akár 30 centtel. A görbe O. L. Railsback fizikus nevét viseli.</li>
          <li><strong>Kamarahang:</strong> az A 440 Hz a nemzetközi szabvány. Sok zenekar kissé magasabbra, 442 vagy 443 Hz-re hangol, a barokk együttesek gyakran mélyebbre, 415 Hz-re. A hangolóban az értéket az A-szabályozóval állítod be.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Hangoló megnyitása →</button>
        </div>
      </div>
    `
  }))
});
