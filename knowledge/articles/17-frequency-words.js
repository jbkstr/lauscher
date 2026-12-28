// Lauscher • Wissen – articles/17-frequency-words
"use strict";

registerArticle({
  id: "art-frequency-words",
  icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 21v-6\"/><path d=\"M5 11V3\"/><path d=\"M12 21v-9\"/><path d=\"M12 8V3\"/><path d=\"M19 21v-4\"/><path d=\"M19 13V3\"/><path d=\"M2.5 15h5\"/><path d=\"M9.5 8h5\"/><path d=\"M16.5 17h5\"/></svg>",
  badgeClass: "badge-peach",
  title: text({
    "de": "Bauch, Kante & Luft",
    "en": "Core, Edge & Air",
    "fr": "Médium, mordant & air",
    "es": "Medios, mordiente y aire",
    "it": "Medi, mordente e aria",
    "nl": "Body, rand & lucht",
    "da": "Fylde, kant og luft",
    "no": "Fylde, kant og luft",
    "pl": "Środek, ostrość i powietrze",
    "cs": "Tělo, hrana a vzduch",
    "tr": "Gövde, keskinlik ve hava",
    "uk": "Середина, гострота й повітря",
    "ur": "مِڈز، تیزی اور ہوا",
    "ar": "القلب والحدّة والهواء",
    sv: "Kropp, kant & luft",
    el: "Σώμα, κόψη και αέρας",
    fi: "Vatsa, reuna ja ilma",
    pt: "Corpo, mordida e ar",
    ja: "芯、エッジ、空気感",
    ko: "배, 엣지, 에어",
    hu: "Test, él és levegő"
  }),
  subtitle: text({
    "de": "Wie Tontechniker:innen über Frequenzen sprechen – und was die Bänder im Produktions-Training bedeuten",
    "en": "How sound engineers talk about frequencies – and what the bands in the production exercises mean",
    "fr": "Comment les ingénieurs du son parlent des fréquences – et ce que signifient les bandes des exercices de production",
    "es": "Cómo hablan los técnicos de sonido de las frecuencias – y qué significan las bandas de los ejercicios de producción",
    "it": "Come i fonici parlano di frequenze – e cosa significano le bande negli esercizi di produzione",
    "nl": "Hoe geluidstechnici over frequenties praten – en wat de frequentiebanden in de productie-oefeningen betekenen",
    "da": "Hvordan lydteknikere snakker om frekvenser – og hvad båndene i produktionsøvelserne betyder",
    "no": "Hvordan lydteknikere snakker om frekvenser – og hva båndene i produksjonsøvelsene betyr",
    "pl": "Jak realizatorzy dźwięku mówią o częstotliwościach – i co oznaczają pasma w ćwiczeniach z produkcji",
    "cs": "Jak se ve zvukařské praxi mluví o frekvencích – a co znamenají pásma v tréninku produkce",
    "tr": "Ses mühendisleri frekanslar hakkında nasıl konuşur – ve prodüksiyon alıştırmalarındaki bantlar ne anlama gelir",
    "uk": "Як звукорежисери говорять про частоти – і що означають смуги у вправах із продюсування",
    "ur": "ساؤنڈ انجینئر فریکوئنسیوں کے بارے میں کیسے بات کرتے ہیں – اور پروڈکشن مشقوں کے بینڈز کا کیا مطلب ہے",
    "ar": "كيف يتحدّث مهندسو الصوت عن الترددات – وما معنى النطاقات في تمارين الإنتاج",
    sv: "Så pratar ljudtekniker om frekvenser – och det här betyder banden i produktionsövningarna",
    el: "Πώς μιλούν οι ηχολήπτες για συχνότητες και τι σημαίνουν οι ζώνες στις ασκήσεις παραγωγής",
    fi: "Miten äänitarkkailijat puhuvat taajuuksista – ja mitä tuotantoharjoitusten kaistat tarkoittavat",
    pt: "Como engenheiros de som falam sobre frequências, e o que significam as faixas dos exercícios de produção",
    ja: "エンジニアは周波数をどう話す？ 音楽制作の練習に出てくる帯域の意味",
    ko: "음향 엔지니어는 주파수를 어떻게 말할까요. 그리고 프로덕션 연습의 대역이 뜻하는 것",
    hu: "Hogyan beszélnek a hangtechnikusok a frekvenciákról – és mit jelentenek a sávok a produkciós gyakorlatokban"
  }),
  tag: text({
    "de": "Produktion & Mixing",
    "en": "Production & Mixing",
    "fr": "Production & Mixage",
    "es": "Producción y mezcla",
    "it": "Produzione e mixaggio",
    "nl": "Productie & Mixing",
    "da": "Produktion & mixning",
    "no": "Produksjon & miksing",
    "pl": "Produkcja i miks",
    "cs": "Produkce a mix",
    "tr": "Prodüksiyon ve miks",
    "uk": "Продюсування й зведення",
    "ur": "پروڈکشن اور مکس",
    "ar": "الإنتاج والمزج",
    sv: "Produktion och mixning",
    el: "Παραγωγή και μίξη",
    fi: "Tuotanto ja miksaus",
    pt: "Produção e mixagem",
    ja: "音楽制作とミックス",
    ko: "프로덕션과 믹싱",
    hu: "Produkció és keverés"
  }),
  render: variants({
    de: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Frequenzen hören</span>
        <h2>Eine Landkarte von 20 Hz bis 20 kHz</h2>
        <p class="article-lead">
          Im Studio sagt kaum jemand: „Bitte 3 dB mehr bei 2,5 kHz.“ Stattdessen heißt es: „Die Gitarre braucht mehr Kante“, „Der Mix ist matschig“ oder „Gib der Stimme etwas Luft“. Hinter diesen Bildern stecken ziemlich genaue Frequenzbereiche. Wer sie kennt, versteht Mixing-Tipps sofort – und ordnet im Produktions-Training die Bänder schneller zu.
        </p>

        <p>
          Unser Ohr hört ungefähr von 20 Hz bis 20 kHz, die obere Grenze sinkt mit dem Alter. Weil wir Tonhöhen nicht linear, sondern in Verhältnissen wahrnehmen, ist jede Verdopplung der Frequenz eine Oktave: 63 → 125 → 250 → 500 Hz sind für dein Ohr gleich große Schritte, obwohl die Zahlen immer weiter springen.
        </p>

        <div class="article-highlight-box">
          <h4>Hör-Check: einmal quer durchs Spektrum</h4>
          <p>Ein Sinuston wandert in Oktaven von 63 Hz bis 12 kHz. Für ganz unten und ganz oben brauchst du gute Kopfhörer – Handy-Lautsprecher geben die Extreme kaum wieder. Bitte leise starten!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Sinus-Wanderung 63 Hz → 12 kHz</button>
        </div>

        <h3>Die Bänder und ihre Spitznamen</h3>
        <p>Jeder Knopf spielt Rosa Rauschen erst neutral und dann mit einer kräftigen Anhebung in diesem Band – genau wie im EQ-Training. Achte darauf, was sich verändert, und such dir ein eigenes Wort dafür.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Tiefen: Fundament &amp; Druck</h5>
            <p>Hier sitzen Kick-Drum, Bass und der Grundton tiefer Instrumente. Subbass spürst du eher im Körper, als dass du ihn hörst. Zu viel: dröhnend, wummernd. Zu wenig: dünn und kraftlos.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Tiefmitten: Wärme oder Matsch</h5>
            <p>Fast alle Instrumente haben hier Energie, deshalb stapelt sich dieser Bereich schnell. Ein bisschen klingt warm und voll, zu viel matschig oder wie aus einem Karton. Hier wird im Mix am häufigsten abgesenkt.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Mitten: Bauch &amp; Kern</h5>
            <p>Das Zentrum von Gitarre, Klavier und Stimme. Zu viel klingt nasal, blechern oder nach Telefon, zu wenig hohl. Hier entscheidet sich, ob ein Instrument erkennbar bleibt.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Präsenz: Kante &amp; Verständlichkeit</h5>
            <p>Hier ist unser Ohr am empfindlichsten. Etwas Anhebung schiebt Stimme und Gitarre nach vorn und macht Konsonanten deutlich. Zu viel wird schnell hart, aggressiv und ermüdend.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Höhen: Glanz &amp; Luft</h5>
            <p>Um 6–8 kHz sitzen S-Laute und Becken (zu viel: scharf und zischelnd), darüber Brillanz und die „Luft“, die einen Mix offen und hochwertig klingen lässt.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Warum Wörter statt Zahlen?</h3>
        <p>
          Zahlen sind genau, Wörter beschreiben, was du hörst. Außerdem ist jede Frequenzangabe in Wahrheit ein Bereich: Ein breiter EQ (wie in Stufe 1 des EQ-Trainings) wirkt fast über eine Oktave, ein chirurgischer EQ (Stufe 3) nur auf einen schmalen Streifen. Ein Wort wie „Kante“ meint deshalb eine Gegend, keinen exakten Punkt.
        </p>
        <div class="k-song-ref">
          <strong>Profi-Trick „Boost &amp; Sweep“:</strong> Tontechniker:innen heben ein schmales Band kräftig an und fahren damit langsam durchs Spektrum, bis das Störende laut wird. Genau dort senken sie dann ab. Das EQ-Training schult dieses Hören.
        </div>

        <h3>Schütze deine Ohren</h3>
        <p>
          Frequenz-Training gelingt am besten leise. Bei hoher Lautstärke wirken Bässe und Höhen lauter, als sie sind, und das Ohr ermüdet schnell. Stell die Lautstärke so ein, dass du dich daneben noch normal unterhalten könntest, und mach nach 20–30 Minuten eine Pause.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Zum Nachschlagewerk Produktion →</button>
        </div>
      </div>
    `,
    en: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Hearing Frequencies</span>
        <h2>A map from 20 Hz to 20 kHz</h2>
        <p class="article-lead">
          In the studio, hardly anyone says: “Add 3 dB at 2.5 kHz, please.” Instead you hear: “The guitar needs more edge”, “The mix is muddy” or “Give the vocal some air”. Behind these images are fairly precise frequency ranges. Once you know them, mixing tips make sense instantly – and you place the bands faster in the production exercises.
        </p>

        <p>
          Our ears hear roughly from 20 Hz to 20 kHz, and the upper limit drops with age. Because we perceive pitch in ratios rather than linearly, every doubling of the frequency is one octave: 63 → 125 → 250 → 500 Hz are equal steps to your ear, even though the numbers jump further and further.
        </p>

        <div class="article-highlight-box">
          <h4>Listening check: once across the spectrum</h4>
          <p>A sine tone climbs in octaves from 63 Hz to 12 kHz. For the very bottom and top you need good headphones – phone speakers barely reproduce the extremes. Please start quietly!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Sine sweep 63 Hz → 12 kHz</button>
        </div>

        <h3>The bands and their nicknames</h3>
        <p>Each button plays pink noise, first flat and then with a strong boost in that band – just like in the EQ exercise. Notice what changes, and find your own word for it.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Lows: foundation &amp; punch</h5>
            <p>This is home to the kick drum, the bass and the fundamentals of low instruments. You feel sub-bass in your body more than you hear it. Too much: boomy, rumbling. Too little: thin and weak.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Low mids: warmth or mud</h5>
            <p>Almost every instrument has energy here, so this range piles up quickly. A little sounds warm and full, too much sounds muddy or boxy. This is where mixes get cut most often.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Mids: body &amp; core</h5>
            <p>The center of guitar, piano and voice. Too much sounds nasal, tinny or like a telephone, too little sounds hollow. This decides whether an instrument stays recognizable.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Presence: edge &amp; clarity</h5>
            <p>Our ears are most sensitive here. A small boost pushes voice and guitar forward and makes consonants clear. Too much quickly gets harsh, aggressive and tiring.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Highs: sparkle &amp; air</h5>
            <p>Around 6–8 kHz live the S sounds and cymbals (too much: sharp and hissy), above that sparkle and the “air” that makes a mix sound open and expensive.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Why words instead of numbers?</h3>
        <p>
          Numbers are precise, words describe what you hear. And every frequency figure is really a range: a wide EQ (as in level 1 of the EQ exercise) works across almost an octave, a surgical EQ (level 3) only on a narrow strip. A word like “edge” therefore means a neighborhood, not an exact point.
        </p>
        <div class="k-song-ref">
          <strong>Pro trick “boost &amp; sweep”:</strong> Engineers boost a narrow band hard and slowly sweep it through the spectrum until the problem jumps out. That is exactly where they cut. The EQ exercise trains this kind of listening.
        </div>

        <h3>Protect your ears</h3>
        <p>
          Frequency training works best at low volume. When it’s loud, lows and highs seem louder than they are, and your ears tire quickly. Set the volume so you could still hold a normal conversation next to it, and take a break after 20–30 minutes.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Go to the Production reference →</button>
        </div>
      </div>
    `,
    nl: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Frequenties horen</span>
        <h2>Een kaart van 20 Hz tot 20 kHz</h2>
        <p class="article-lead">
          In de studio zegt bijna niemand: “Doe er alsjeblieft 3 dB bij op 2,5 kHz.” In plaats daarvan hoor je: “De gitaar heeft meer randje nodig”, “De mix is modderig” of “Geef de zang wat lucht”. Achter die beelden zitten vrij nauwkeurige frequentiegebieden. Als je die eenmaal kent, worden mixtips meteen duidelijk – en plaats je de banden sneller in de productie-oefeningen.
        </p>

        <p>
          Onze oren horen grofweg van 20 Hz tot 20 kHz, en de bovengrens zakt naarmate je ouder wordt. Omdat we toonhoogte in verhoudingen waarnemen en niet lineair, is elke verdubbeling van de frequentie één octaaf: 63 → 125 → 250 → 500 Hz zijn voor je oor gelijke stappen, ook al maken de getallen steeds grotere sprongen.
        </p>

        <div class="article-highlight-box">
          <h4>Luistercheck: eenmaal dwars door het spectrum</h4>
          <p>Een sinustoon stijgt in octaven van 63 Hz naar 12 kHz. Voor het uiterste laag en hoog heb je een goede koptelefoon nodig – telefoonspeakers geven die randen nauwelijks weer. Begin alsjeblieft zacht!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Sinussweep 63 Hz → 12 kHz</button>
        </div>

        <h3>De banden en hun bijnamen</h3>
        <p>Elke knop speelt roze ruis af, eerst vlak en daarna met een flinke boost in die band – precies zoals in de EQ-oefening. Let op wat er verandert en bedenk er je eigen woord voor.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Laag: fundament &amp; punch</h5>
            <p>Hier zitten de kickdrum, de bas en de grondtonen van lage instrumenten. Subbas voel je meer in je lichaam dan dat je het hoort. Te veel: dreunend, rommelend. Te weinig: dun en slap.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Laag-midden: warmte of modder</h5>
            <p>Bijna elk instrument heeft hier energie, dus dit gebied stapelt zich snel op. Een beetje klinkt warm en vol, te veel klinkt modderig of doosachtig. Hier wordt in mixen het vaakst weggehaald.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Midden: body &amp; kern</h5>
            <p>Het hart van gitaar, piano en stem. Te veel klinkt nasaal, blikkerig of als een telefoon, te weinig klinkt hol. Dit bepaalt of een instrument herkenbaar blijft.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Presentie: randje &amp; helderheid</h5>
            <p>Hier zijn onze oren het gevoeligst. Een kleine boost haalt zang en gitaar naar voren en maakt medeklinkers duidelijk. Te veel wordt al snel scherp, agressief en vermoeiend.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Hoog: sprankeling &amp; lucht</h5>
            <p>Rond 6–8 kHz zitten de S-klanken en bekkens (te veel: scherp en sissend), daarboven zit de sprankeling en de “lucht” die een mix open en rijk laat klinken.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Waarom woorden in plaats van getallen?</h3>
        <p>
          Getallen zijn precies, woorden beschrijven wat je hoort. En elk frequentiegetal is eigenlijk een gebied: een brede EQ (zoals in niveau 1 van de EQ-oefening) werkt over bijna een octaaf, een chirurgische EQ (niveau 3) maar op een smal strookje. Een woord als “randje” duidt dus op een gebied, niet op een exact punt.
        </p>
        <div class="k-song-ref">
          <strong>Pro-truc “boost &amp; sweep”:</strong> Technici zetten een smalle band flink omhoog en schuiven die langzaam door het spectrum tot het probleem eruit springt. Precies daar snijden ze hem weg. De EQ-oefening traint dit soort luisteren.
        </div>

        <h3>Bescherm je oren</h3>
        <p>
          Frequentietraining werkt het best op laag volume. Als het hard staat, lijken laag en hoog luider dan ze zijn en raken je oren snel vermoeid. Zet het volume zo dat je er nog gewoon een gesprek naast kunt voeren, en neem na 20–30 minuten even pauze.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Naar het naslagwerk Productie →</button>
        </div>
      </div>
    `,
    da: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Høre frekvenser</span>
        <h2>Et kart fra 20 Hz til 20 kHz</h2>
        <p class="article-lead">
          I studio siger næsten ingen: »Tilføj 3 dB ved 2,5 kHz, er du venlig.« I stedet hører du: »Guitaren behøver mere bid«, »Mixet er mudret« eller »Giv vokalen lidt luft«. Bag disse billeder ligger ganske præcise frekvensområder. Når du først kender dem, bliver mixetips straks forståelige – og du placerer båndene hurtigere i produktionsøvelserne.
        </p>

        <p>
          Ørerne vores hører groft sæt fra 20 Hz til 20 kHz, og den øvre grænse synker med alderen. Fordi vi opfatter tonehøjde i forhold og ikke lineært, er hver dobling af frekvensen én oktav: 63 → 125 → 250 → 500 Hz er lige store trin for øret, selv om tallene gør stadig større hop.
        </p>

        <div class="article-highlight-box">
          <h4>Lyt dig gennem frekvensspektret</h4>
          <p>En sinustone stiger i oktaver fra 63 Hz til 12 kHz. For de yderste bas- og diskantkanterne behøver du gode hovedtelefoner – mobilhøjttalere gengiver dem knapt. Start gerne lavt!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Sinusglidning 63 Hz → 12 kHz</button>
        </div>

        <h3>Båndene og kælenavnene deres</h3>
        <p>Hver knap afspiller først neutral rosa støj og derefter den samme støj med et fremhævet frekvensbånd. Lyt efter forskellen, og beskriv den med dine egne ord.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Bas: fundament &amp; tryk</h5>
            <p>Her bor stortrommen, bassen og grundtonerne til dybe instrumenter. Subbas føles mere i kroppen end den høres. For meget: buldrende, rumlende. For lidt: tyndt og slapt.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Lav mellemtone: varme eller grums</h5>
            <p>Næsten alle instrumenter har energi her, så området hober sig hurtigt op. Lidt lyder varmt og fyldig, for meget lyder mudret eller boksagtig. Her dæmpes det oftest i et mix.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Mellemtone: krop &amp; kerne</h5>
            <p>Hjertet i guitar, klaver og stemme. For meget lyder nasalt, blikkagtig eller som en telefon; for lidt lyder hult. Dette afgør om et instrument forbliver genkendelig.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Præsens: bid &amp; tydelighed</h5>
            <p>Her er ørerne vores aller mest følsomme. En lille forhøjelse løfter vokal og guitar frem og gør konsonanter klare. For meget bliver fort skarpt, aggressivt og trættende.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Diskant: glans &amp; luft</h5>
            <p>Rundt 6–8 kHz ligger s-lyde og bækkener (for meget: skarpt og hvislende), og over det ligger glansen og »luften« som gør at en mix lyder åben og rik.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Hvorfor ord i stedet for tal?</h3>
        <p>
          Tal er præcise, ord beskriver hvad du hører. Og hvert frekvenstal er egentlig et område: en bred EQ (som på niveau 1 i EQ-øvelsen) virker over næsten én oktav, mens en kirurgisk EQ (niveau 3) kun rammer en smal stribe. Et ord som »bid« peger altså på et område, ikke ét eksakt punkt.
        </p>
        <div class="k-song-ref">
          <strong>Eksperttip – »boost &amp; sweep«:</strong> Hæv et smalt frekvensbånd, og flyt det langsomt gennem frekvensspektret. Hvor hører du den uønskede klang tydeligst? Prøv så at dæmpe netop det område. I EQ-øvelsen træner du denne måde at lytte på.
        </div>

        <h3>Tag vare på ørerne</h3>
        <p>
          Frekvenstræning fungerer bedst ved lav lydstyrke. Når det er højt, virker bas og diskant stærkere end de er, og ørerne bliver fort trætte. Sæt lydstyrken så du stadig kan føre en almindelig samtale ved siden af, og tag en kort pause efter 20–30 minutter.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Til opslagsværket Produktion →</button>
        </div>
      </div>
    `,
    no: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Høre frekvenser</span>
        <h2>Et kart fra 20 Hz til 20 kHz</h2>
        <p class="article-lead">
          I studio sier nesten ingen: «Legg til 3 dB ved 2,5 kHz, er du snill.» I stedet hører du: «Gitaren trenger mer bitt», «Miksen er grumsete» eller «Gi vokalen litt luft». Bak disse bildene ligger ganske presise frekvensområder. Når du først kjenner dem, blir miksetips straks forståelige – og du plasserer båndene raskere i produksjonsøvelsene.
        </p>

        <p>
          Ørene våre hører grovt sett fra 20 Hz til 20 kHz, og den øvre grensen synker med alderen. Fordi vi oppfatter tonehøyde i forhold og ikke lineært, er hver dobling av frekvensen én oktav: 63 → 125 → 250 → 500 Hz er like store steg for øret, selv om tallene gjør stadig større hopp.
        </p>

        <div class="article-highlight-box">
          <h4>Lyttesjekk: én tur rett gjennom spekteret</h4>
          <p>En sinustone stiger i oktaver fra 63 Hz til 12 kHz. For de ytterste bass- og diskantkantene trenger du gode hodetelefoner – mobilhøyttalere gjengir dem knapt. Start gjerne lavt!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Sinussveip 63 Hz → 12 kHz</button>
        </div>

        <h3>Båndene og kallenavnene deres</h3>
        <p>Hver knapp spiller rosa støy, først nøytral og deretter med en tydelig heving i det båndet – akkurat som i EQ-øvelsen. Legg merke til hva som endrer seg og lag ditt eget ord for det.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Bass: fundament &amp; trøkk</h5>
            <p>Her bor basstrommen, bassen og grunntonene til dype instrumenter. Subbass kjennes mer i kroppen enn den høres. For mye: buldrende, rumlende. For lite: tynt og slapt.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Lav mellomtone: varme eller grums</h5>
            <p>Nesten alle instrumenter har energi her, så området hoper seg raskt opp. Litt låter varmt og fyldig, for mye låter grumsete eller boksaktig. Her dempes det oftest i en miks.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Mellomtone: kropp &amp; kjerne</h5>
            <p>Hjertet i gitar, piano og stemme. For mye låter nasalt, blikkaktig eller som en telefon; for lite låter hult. Dette avgjør om et instrument forblir gjenkjennelig.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Presens: bitt &amp; tydelighet</h5>
            <p>Her er ørene våre aller mest følsomme. En liten heving løfter vokal og gitar frem og gjør konsonanter klare. For mye blir fort skarpt, aggressivt og slitsomt.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Diskant: glans &amp; luft</h5>
            <p>Rundt 6–8 kHz ligger S-lyder og cymbaler (for mye: skarpt og hvislende), og over det ligger glansen og «luften» som gjør at en miks låter åpen og rik.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Hvorfor ord i stedet for tall?</h3>
        <p>
          Tall er presise, ord beskriver hva du hører. Og hvert frekvenstall er egentlig et område: en bred EQ (som på nivå 1 i EQ-øvelsen) virker over nesten én oktav, mens en kirurgisk EQ (nivå 3) bare treffer en smal stripe. Et ord som «bitt» peker altså på et område, ikke ett eksakt punkt.
        </p>
        <div class="k-song-ref">
          <strong>Profftriks «boost &amp; sweep»:</strong> Lydteknikere hever et smalt bånd kraftig og sveiper det langsomt gjennom spekteret til problemet stikker seg ut. Akkurat der demper de det. EQ-øvelsen trener denne måten å lytte på.
        </div>

        <h3>Ta vare på ørene</h3>
        <p>
          Frekvenstrening fungerer best på lavt volum. Når det er høyt, virker bass og diskant sterkere enn de er, og ørene blir fort slitne. Sett volumet så du fortsatt kan føre en vanlig samtale ved siden av, og ta en kort pause etter 20–30 minutter.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Til oppslagsverket Produksjon →</button>
        </div>
      </div>
    `,
    fr: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Entendre les fréquences</span>
        <h2>Une carte de 20 Hz à 20 kHz</h2>
        <p class="article-lead">
          En studio, presque personne ne dit : « Ajoute 3 dB à 2,5 kHz, s’il te plaît. » On entend plutôt : « La guitare manque de mordant », « Le mix est boueux » ou « Donne un peu d’air à la voix ». Derrière ces images se cachent des plages de fréquences assez précises. Une fois que tu les connais, les conseils de mixage deviennent immédiatement clairs – et tu situes plus vite les bandes dans les exercices de production.
        </p>

        <p>
          Notre oreille entend à peu près de 20 Hz à 20 kHz, et la limite supérieure baisse avec l’âge. Comme nous percevons les hauteurs par rapports plutôt que de façon linéaire, chaque doublement de fréquence est une octave : 63 → 125 → 250 → 500 Hz sont des pas égaux pour ton oreille, même si les nombres sautent de plus en plus loin.
        </p>

        <div class="article-highlight-box">
          <h4>Test d’écoute : une traversée du spectre</h4>
          <p>Un son sinusoïdal monte par octaves de 63 Hz à 12 kHz. Pour l’extrême grave et l’extrême aigu, il te faut un bon casque – les haut-parleurs de téléphone reproduisent à peine les extrêmes. Commence à faible volume !</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Balayage sinus 63 Hz → 12 kHz</button>
        </div>

        <h3>Les bandes et leurs surnoms</h3>
        <p>Chaque bouton joue un bruit rose, d’abord neutre puis avec une forte accentuation dans cette bande – exactement comme dans l’exercice d’égalisation. Observe ce qui change et trouve ton propre mot pour le décrire.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Graves : fondation &amp; impact</h5>
            <p>C’est ici que vivent la grosse caisse, la basse et les fondamentales des instruments graves. L’infra-basse se ressent plus dans le corps qu’elle ne s’entend. Trop : ça gronde et ça bourdonne. Pas assez : maigre et sans force.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Bas-médiums : chaleur ou boue</h5>
            <p>Presque tous les instruments ont de l’énergie ici, si bien que cette zone s’accumule vite. Un peu sonne chaud et plein, trop sonne boueux ou « carton ». C’est là qu’on coupe le plus souvent au mixage.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Médiums : corps &amp; cœur</h5>
            <p>Le centre de la guitare, du piano et de la voix. Trop sonne nasal, métallique ou « téléphone », pas assez sonne creux. C’est ici que se joue la reconnaissance d’un instrument.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Présence : mordant &amp; intelligibilité</h5>
            <p>C’est là que notre oreille est la plus sensible. Une légère accentuation pousse la voix et la guitare vers l’avant et rend les consonnes nettes. Trop devient vite dur, agressif et fatigant.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Aigus : brillance &amp; air</h5>
            <p>Vers 6–8 kHz se trouvent les sifflantes et les cymbales (trop : perçant et sifflant), au-dessus la brillance et « l’air » qui donne à un mix un son ouvert et haut de gamme.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Pourquoi des mots plutôt que des chiffres ?</h3>
        <p>
          Les chiffres sont précis, les mots décrivent ce que tu entends. Et chaque valeur de fréquence est en réalité une zone : un égaliseur large (comme au niveau 1 de l’exercice d’égalisation) agit sur presque une octave, un égaliseur chirurgical (niveau 3) seulement sur une bande étroite. Un mot comme « mordant » désigne donc un quartier, pas un point exact.
        </p>
        <div class="k-song-ref">
          <strong>Astuce de pro « boost &amp; sweep » :</strong> Les ingénieurs du son accentuent fortement une bande étroite et la déplacent lentement dans le spectre jusqu’à ce que le problème ressorte. C’est précisément là qu’ils coupent. L’exercice d’égalisation entraîne cette écoute.
        </div>

        <h3>Protège tes oreilles</h3>
        <p>
          L’entraînement aux fréquences fonctionne mieux à faible volume. Fort, les graves et les aigus paraissent plus présents qu’ils ne le sont, et l’oreille se fatigue vite. Règle le volume pour pouvoir encore tenir une conversation normale à côté, et fais une pause au bout de 20 à 30 minutes.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Vers la référence Production →</button>
        </div>
      </div>
    `,
    es: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Escuchar frecuencias</span>
        <h2>Un mapa de 20 Hz a 20 kHz</h2>
        <p class="article-lead">
          En el estudio casi nadie dice: «Sube 3 dB en 2,5 kHz, por favor». Lo que se oye es: «A la guitarra le falta mordiente», «La mezcla está embarrada» o «Dale algo de aire a la voz». Detrás de estas imágenes hay rangos de frecuencia bastante precisos. Si los conoces, entiendes al instante los consejos de mezcla – y ubicas más rápido las bandas en los ejercicios de producción.
        </p>

        <p>
          Nuestro oído percibe aproximadamente de 20 Hz a 20 kHz, y el límite superior baja con la edad. Como percibimos la altura por proporciones y no de forma lineal, cada duplicación de la frecuencia es una octava: 63 → 125 → 250 → 500 Hz son pasos iguales para tu oído, aunque los números salten cada vez más.
        </p>

        <div class="article-highlight-box">
          <h4>Prueba auditiva: un recorrido por el espectro</h4>
          <p>Un tono sinusoidal sube por octavas de 63 Hz a 12 kHz. Para los extremos graves y agudos necesitas buenos auriculares – los altavoces del móvil apenas los reproducen. ¡Empieza con volumen bajo!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Barrido sinusoidal 63 Hz → 12 kHz</button>
        </div>

        <h3>Las bandas y sus apodos</h3>
        <p>Cada botón reproduce ruido rosa, primero neutro y luego con un fuerte realce en esa banda – igual que en el ejercicio de ecualización. Fíjate en qué cambia y busca tu propia palabra para describirlo.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Graves: base y pegada</h5>
            <p>Aquí viven el bombo, el bajo y las fundamentales de los instrumentos graves. Los subgraves se sienten más en el cuerpo de lo que se oyen. Demasiado: retumbante. Demasiado poco: delgado y sin fuerza.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Medios-graves: calidez o barro</h5>
            <p>Casi todos los instrumentos tienen energía aquí, así que esta zona se acumula rápido. Un poco suena cálido y lleno; demasiado suena embarrado o «de cartón». Es donde más se recorta al mezclar.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Medios: cuerpo y núcleo</h5>
            <p>El centro de la guitarra, el piano y la voz. Demasiado suena nasal, metálico o a teléfono; demasiado poco, hueco. Aquí se decide si un instrumento sigue siendo reconocible.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Presencia: mordiente y claridad</h5>
            <p>Aquí nuestro oído es más sensible. Un pequeño realce adelanta la voz y la guitarra y hace claras las consonantes. Demasiado se vuelve enseguida duro, agresivo y cansado.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Agudos: brillo y aire</h5>
            <p>Hacia 6–8 kHz están las eses y los platillos (demasiado: afilado y siseante); por encima, el brillo y el «aire» que hace sonar una mezcla abierta y de calidad.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>¿Por qué palabras en vez de números?</h3>
        <p>
          Los números son precisos; las palabras describen lo que oyes. Además, cada valor de frecuencia es en realidad una zona: un ecualizador ancho (como en el nivel 1 del ejercicio de ecualización) actúa sobre casi una octava, uno quirúrgico (nivel 3) solo sobre una franja estrecha. Una palabra como «mordiente» designa, por tanto, un barrio, no un punto exacto.
        </p>
        <div class="k-song-ref">
          <strong>Truco profesional «boost &amp; sweep»:</strong> Los técnicos realzan con fuerza una banda estrecha y la desplazan despacio por el espectro hasta que el problema salta al oído. Justo ahí recortan. El ejercicio de ecualización entrena esta escucha.
        </div>

        <h3>Protege tus oídos</h3>
        <p>
          El entrenamiento de frecuencias funciona mejor a bajo volumen. Con volumen alto, graves y agudos parecen más fuertes de lo que son, y el oído se cansa rápido. Ajusta el volumen para poder mantener una conversación normal al lado y haz una pausa tras 20–30 minutos.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Ir a la referencia de producción →</button>
        </div>
      </div>
    `,
    it: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Ascoltare le frequenze</span>
        <h2>Una mappa da 20 Hz a 20 kHz</h2>
        <p class="article-lead">
          In studio quasi nessuno dice: «Alza di 3 dB a 2,5 kHz, per favore». Si sente piuttosto: «Alla chitarra manca mordente», «Il mix è fangoso» o «Dai un po’ d’aria alla voce». Dietro queste immagini ci sono gamme di frequenza piuttosto precise. Se le conosci, capisci subito i consigli di mixaggio – e collochi più in fretta le bande negli esercizi di produzione.
        </p>

        <p>
          Il nostro orecchio sente all’incirca da 20 Hz a 20 kHz, e il limite superiore scende con l’età. Poiché percepiamo l’altezza per rapporti e non in modo lineare, ogni raddoppio della frequenza è un’ottava: 63 → 125 → 250 → 500 Hz sono passi uguali per il tuo orecchio, anche se i numeri saltano sempre più lontano.
        </p>

        <div class="article-highlight-box">
          <h4>Prova d’ascolto: un viaggio attraverso lo spettro</h4>
          <p>Un suono sinusoidale sale per ottave da 63 Hz a 12 kHz. Per gli estremi gravi e acuti servono buone cuffie – gli altoparlanti del telefono li riproducono a malapena. Inizia a basso volume!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Sweep sinusoidale 63 Hz → 12 kHz</button>
        </div>

        <h3>Le bande e i loro soprannomi</h3>
        <p>Ogni pulsante riproduce rumore rosa, prima neutro e poi con una forte enfasi in quella banda – proprio come nell’esercizio di equalizzazione. Nota cosa cambia e trova una parola tutta tua per descriverlo.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Bassi: fondamenta e impatto</h5>
            <p>Qui vivono cassa, basso e le fondamentali degli strumenti gravi. I sub-bassi si sentono più nel corpo che con le orecchie. Troppo: rimbombante. Troppo poco: sottile e senza forza.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Medio-bassi: calore o fango</h5>
            <p>Quasi tutti gli strumenti hanno energia qui, perciò questa zona si accumula in fretta. Un po’ suona caldo e pieno, troppo suona fangoso o «scatolato». È qui che nel mix si taglia più spesso.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Medi: corpo e centro</h5>
            <p>Il cuore di chitarra, pianoforte e voce. Troppo suona nasale, metallico o «da telefono», troppo poco suona vuoto. Qui si decide se uno strumento resta riconoscibile.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Presenza: mordente e chiarezza</h5>
            <p>Qui il nostro orecchio è più sensibile. Una piccola enfasi porta avanti voce e chitarra e rende chiare le consonanti. Troppo diventa presto duro, aggressivo e faticoso.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Acuti: brillantezza e aria</h5>
            <p>Intorno a 6–8 kHz stanno le sibilanti e i piatti (troppo: tagliente e sibilante), sopra la brillantezza e l’«aria» che rende un mix aperto e pregiato.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Perché parole invece di numeri?</h3>
        <p>
          I numeri sono precisi, le parole descrivono ciò che senti. Inoltre ogni valore di frequenza è in realtà una zona: un equalizzatore largo (come al livello 1 dell’esercizio di equalizzazione) agisce su quasi un’ottava, uno chirurgico (livello 3) solo su una striscia stretta. Una parola come «mordente» indica quindi un quartiere, non un punto esatto.
        </p>
        <div class="k-song-ref">
          <strong>Trucco da professionisti «boost &amp; sweep»:</strong> I fonici enfatizzano molto una banda stretta e la spostano lentamente nello spettro finché il problema non salta all’orecchio. Proprio lì tagliano. L’esercizio di equalizzazione allena questo tipo di ascolto.
        </div>

        <h3>Proteggi le tue orecchie</h3>
        <p>
          L’allenamento sulle frequenze funziona meglio a basso volume. Ad alto volume bassi e acuti sembrano più forti di quanto siano, e l’orecchio si stanca presto. Regola il volume in modo da poter ancora conversare normalmente accanto e fai una pausa dopo 20–30 minuti.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Vai alla guida della produzione →</button>
        </div>
      </div>
    `,
    pl: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Słuchanie częstotliwości</span>
        <h2>Mapa od 20 Hz do 20 kHz</h2>
        <p class="article-lead">
          W studiu prawie nikt nie mówi: „Podbij proszę o 3 dB przy 2,5 kHz”. Mówi się raczej: „Gitarze brakuje ostrości”, „Miks jest zamulony” albo „Daj wokalowi trochę powietrza”. Za tymi obrazami kryją się dość dokładne zakresy częstotliwości. Gdy je znasz, od razu rozumiesz wskazówki dotyczące miksu – i szybciej przypisujesz pasma w ćwiczeniach z produkcji.
        </p>

        <p>
          Nasze ucho słyszy mniej więcej od 20 Hz do 20 kHz, a górna granica z wiekiem się obniża. Ponieważ wysokość dźwięku postrzegamy w proporcjach, a nie liniowo, każde podwojenie częstotliwości to oktawa: 63 → 125 → 250 → 500 Hz to dla ucha równe kroki, choć liczby skaczą coraz dalej.
        </p>

        <div class="article-highlight-box">
          <h4>Test słuchowy: raz przez całe pasmo</h4>
          <p>Ton sinusoidalny wędruje oktawami od 63 Hz do 12 kHz. Do skrajnych basów i góry potrzebujesz dobrych słuchawek – głośniki telefonu ledwo je odtwarzają. Zacznij cicho!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Wędrówka sinusa 63 Hz → 12 kHz</button>
        </div>

        <h3>Pasma i ich przydomki</h3>
        <p>Każdy przycisk odtwarza szum różowy, najpierw neutralny, a potem z mocnym podbiciem w danym paśmie – dokładnie jak w ćwiczeniu z korekcji. Zwróć uwagę, co się zmienia, i znajdź na to własne słowo.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Niskie tony: fundament i uderzenie</h5>
            <p>Tu mieszkają stopa, bas i dźwięki podstawowe niskich instrumentów. Subbas czujesz raczej ciałem, niż słyszysz. Za dużo: dudniąco. Za mało: cienko i bez mocy.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Niski środek: ciepło albo muł</h5>
            <p>Prawie każdy instrument ma tu energię, więc ten zakres szybko się kumuluje. Trochę brzmi ciepło i pełnie, za dużo – mułowato albo „kartonowo”. Tu w miksie najczęściej się obcina.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Środek: ciało i rdzeń</h5>
            <p>Centrum gitary, fortepianu i głosu. Za dużo brzmi nosowo, blaszanie albo jak telefon, za mało – pusto. Tu rozstrzyga się, czy instrument pozostaje rozpoznawalny.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Prezencja: ostrość i zrozumiałość</h5>
            <p>Tu nasze ucho jest najbardziej czułe. Lekkie podbicie wysuwa głos i gitarę do przodu i wyostrza spółgłoski. Za dużo szybko staje się twarde, agresywne i męczące.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Wysokie tony: blask i powietrze</h5>
            <p>W okolicach 6–8 kHz siedzą sybilanty i talerze (za dużo: ostro i sycząco), wyżej blask i „powietrze”, dzięki któremu miks brzmi otwarcie i szlachetnie.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Dlaczego słowa zamiast liczb?</h3>
        <p>
          Liczby są precyzyjne, słowa opisują to, co słyszysz. Poza tym każda wartość częstotliwości to w rzeczywistości obszar: szeroki korektor (jak na poziomie 1 ćwiczenia z korekcji) działa na prawie oktawę, chirurgiczny (poziom 3) tylko na wąski pasek. Słowo takie jak „ostrość” oznacza więc okolicę, a nie dokładny punkt.
        </p>
        <div class="k-song-ref">
          <strong>Trik zawodowców „boost &amp; sweep”:</strong> Realizatorzy mocno podbijają wąskie pasmo i powoli przesuwają je przez spektrum, aż problem wyraźnie wybije się na wierzch. Dokładnie tam obcinają. Ćwiczenie z korekcji trenuje właśnie takie słuchanie.
        </div>

        <h3>Chroń swój słuch</h3>
        <p>
          Trening częstotliwości najlepiej wychodzi przy niskiej głośności. Przy dużej głośności basy i góra wydają się głośniejsze, niż są, a ucho szybko się męczy. Ustaw głośność tak, aby obok dało się jeszcze normalnie rozmawiać, i rób przerwę po 20–30 minutach.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Do przewodnika po produkcji →</button>
        </div>
      </div>
    `,
    cs: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Slyšet frekvence</span>
        <h2>Mapa od 20 Hz do 20 kHz</h2>
        <p class="article-lead">
          Ve studiu skoro nikdo neřekne: „Prosím o 3 dB víc na 2,5 kHz.“ Místo toho se říká: „Kytara potřebuje víc hrany“, „Mix je blátivý“ nebo „Dej hlasu trochu vzduchu“. Za těmito obrazy se skrývají docela přesná frekvenční pásma. Kdo je zná, hned rozumí tipům k mixování – a při tréninku produkce rychleji přiřadí pásma.
        </p>

        <p>
          Naše ucho slyší přibližně od 20 Hz do 20 kHz, horní hranice s věkem klesá. Protože výšky tónů nevnímáme lineárně, ale v poměrech, je každé zdvojnásobení frekvence jedna oktáva: 63 → 125 → 250 → 500 Hz jsou pro tvé ucho stejně velké kroky, i když čísla skáčou čím dál víc.
        </p>

        <div class="article-highlight-box">
          <h4>Zkouška sluchu: jednou napříč spektrem</h4>
          <p>Sinusový tón putuje po oktávách od 63 Hz do 12 kHz. Pro úplně nejhlubší a nejvyšší tóny potřebuješ dobrá sluchátka – reproduktory telefonu krajní pásma skoro nepřehrají. Začni prosím potichu!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Cesta sinusového tónu 63 Hz → 12 kHz</button>
        </div>

        <h3>Pásma a jejich přezdívky</h3>
        <p>Každé tlačítko přehraje růžový šum nejdřív neutrálně a potom se silným zesílením v daném pásmu – přesně jako v tréninku EQ. Všímej si, co se mění, a najdi pro to vlastní slovo.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Hloubky: základ a tlak</h5>
            <p>Tady sídlí kopák, basa a základní tóny hlubokých nástrojů. Subbasy spíš ucítíš v těle, než uslyšíš. Příliš mnoho: dunivé, hučivé. Příliš málo: tenké a bez síly.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Nižší středy: teplo, nebo bláto</h5>
            <p>Skoro všechny nástroje tu mají energii, a proto se tato oblast rychle hromadí. Trochu zní teple a plně, příliš mnoho blátivě nebo jako z krabice. V mixu se tu ubírá nejčastěji.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Středy: tělo a jádro</h5>
            <p>Střed kytary, klavíru a hlasu. Příliš mnoho zní nosově, plechově nebo jako z telefonu, příliš málo dutě. Tady se rozhoduje, jestli nástroj zůstane rozpoznatelný.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Prezence: hrana a srozumitelnost</h5>
            <p>Tady je naše ucho nejcitlivější. Trocha zesílení posune hlas a kytaru dopředu a zvýrazní souhlásky. Příliš mnoho je rychle tvrdé, agresivní a únavné.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Výšky: lesk a vzduch</h5>
            <p>Kolem 6–8 kHz sídlí sykavky a činely (příliš mnoho: ostré a syčivé), nad nimi brilance a „vzduch“, díky kterému zní mix otevřeně a kvalitně.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Proč slova místo čísel?</h3>
        <p>
          Čísla jsou přesná, slova popisují, co slyšíš. Každý údaj o frekvenci je navíc ve skutečnosti pásmo: široký EQ (jako na úrovni 1 tréninku EQ) působí skoro přes oktávu, chirurgický EQ (úroveň 3) jen na úzký proužek. Slovo jako „hrana“ proto znamená oblast, ne přesný bod.
        </p>
        <div class="k-song-ref">
          <strong>Profesionální trik „boost &amp; sweep“:</strong> Zvukaři výrazně zesílí úzké pásmo a pomalu s ním projíždějí spektrem, dokud rušivý zvuk nezesílí. Přesně tam potom uberou. Trénink EQ učí právě tomuto slyšení.
        </div>

        <h3>Chraň si uši</h3>
        <p>
          Trénink frekvencí jde nejlépe potichu. Při velké hlasitosti působí basy a výšky hlasitěji, než jsou, a ucho se rychle unaví. Nastav hlasitost tak, aby se při ní dalo normálně mluvit, a po 20–30 minutách si dej přestávku.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Na přehled produkce →</button>
        </div>
      </div>
    `,
    tr: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Frekansları duymak</span>
        <h2>20 Hz'den 20 kHz'e bir harita</h2>
        <p class="article-lead">
          Stüdyoda neredeyse kimse „Lütfen 2,5 kHz'de 3 dB artır” demez. Daha çok „Gitarda keskinlik eksik”, „Miks bulanık” ya da „Vokale biraz hava ver” denir. Bu imgelerin arkasında oldukça belirli frekans aralıkları vardır. Onları bildiğinde miks ipuçlarını hemen anlarsın – ve prodüksiyon alıştırmalarında bantları daha hızlı eşleştirirsin.
        </p>

        <p>
          Kulağımız aşağı yukarı 20 Hz ile 20 kHz arasını duyar, üst sınır yaşla birlikte düşer. Perdeyi doğrusal değil oranlarla algıladığımız için her frekans ikiye katlanışı bir oktavdır: 63 → 125 → 250 → 500 Hz kulağa eşit adımlar gibi gelir, sayılar giderek daha büyük atlasa da.
        </p>

        <div class="article-highlight-box">
          <h4>Dinleme testi: tüm spektrum boyunca</h4>
          <p>Bir sinüs sesi 63 Hz'den 12 kHz'e oktav oktav ilerler. En derin bas ve en tiz için iyi kulaklık gerekir – telefon hoparlörleri bunları zar zor verir. Kısık sesle başla!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Sinüs yolculuğu 63 Hz → 12 kHz</button>
        </div>

        <h3>Bantlar ve lakapları</h3>
        <p>Her düğme pembe gürültü çalar, önce düz, sonra o bantta güçlü bir artışla – tıpkı EQ alıştırmasındaki gibi. Neyin değiştiğine dikkat et ve onun için kendi kelimeni bul.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Baslar: temel ve vuruş</h5>
            <p>Bas davul, bas gitar ve pes çalgıların temel sesleri burada yaşar. Alt bası duymaktan çok bedeninle hissedersin. Fazlası: gümbürtülü. Azı: ince ve güçsüz.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Alt orta: sıcaklık ya da bulanıklık</h5>
            <p>Neredeyse her çalgının burada enerjisi vardır, bu yüzden bu bölge hızla birikir. Biraz sıcak ve dolgun, fazlası bulanık ya da „karton gibi” tınlar. Mikste en sık burada kesilir.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Orta: gövde ve çekirdek</h5>
            <p>Gitarın, piyanonun ve sesin merkezi. Fazlası genizden, teneke gibi ya da telefon gibi, azı içi boş tınlar. Bir çalgının tanınır kalıp kalmayacağı burada belirlenir.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Varlık: keskinlik ve anlaşılırlık</h5>
            <p>Kulağımız en hassas burada. Hafif bir artış vokali ve gitarı öne çıkarır ve ünsüzleri netleştirir. Fazlası çabucak sert, saldırgan ve yorucu olur.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Tizler: parlaklık ve hava</h5>
            <p>6–8 kHz civarında ıslıklı sesler ve ziller oturur (fazlası: keskin ve tıslayan), daha yukarıda ise miksi açık ve kaliteli gösteren parlaklık ve „hava”.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Neden sayı yerine kelime?</h3>
        <p>
          Sayılar kesindir, kelimeler ise duyduğunu anlatır. Üstelik her frekans değeri aslında bir bölgedir: geniş bir EQ (EQ alıştırmasının 1. seviyesindeki gibi) neredeyse bir oktavı etkiler, cerrahi bir EQ (3. seviye) yalnızca dar bir şeridi. „Keskinlik” gibi bir kelime bu yüzden tam bir noktayı değil, bir çevreyi anlatır.
        </p>
        <div class="k-song-ref">
          <strong>Profesyonel hile „boost &amp; sweep”:</strong> Ses mühendisleri dar bir bandı güçlü biçimde artırır ve sorun açıkça öne çıkana kadar yavaşça spektrumda gezdirir. Tam orada keserler. EQ alıştırması tam olarak bu dinlemeyi çalıştırır.
        </div>

        <h3>Kulaklarını koru</h3>
        <p>
          Frekans çalışması en iyi düşük seste yapılır. Yüksek seste baslar ve tizler olduğundan daha gürültülü gelir ve kulak çabuk yorulur. Sesi yanında hâlâ normal konuşulabilecek şekilde ayarla ve 20–30 dakikada bir mola ver.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Prodüksiyon rehberine →</button>
        </div>
      </div>
    `,
    uk: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Слухати частоти</span>
        <h2>Карта від 20 Гц до 20 кГц</h2>
        <p class="article-lead">
          У студії майже ніхто не каже: «Підніми, будь ласка, на 3 дБ на 2,5 кГц». Радше кажуть: «Гітарі бракує гостроти», «Мікс каламутний» або «Дай вокалу трохи повітря». За цими образами стоять досить точні частотні діапазони. Знаючи їх, ти одразу розумієш поради щодо зведення – і швидше розпізнаєш смуги у вправах із продюсування.
        </p>

        <p>
          Наше вухо чує приблизно від 20 Гц до 20 кГц, а верхня межа з віком знижується. Оскільки висоту звуку ми сприймаємо у співвідношеннях, а не лінійно, кожне подвоєння частоти – це октава: 63 → 125 → 250 → 500 Гц для вуха звучать як рівні кроки, хоча числа стрибають дедалі далі.
        </p>

        <div class="article-highlight-box">
          <h4>Тест на слух: крізь увесь спектр</h4>
          <p>Синусоїдальний тон рухається октавами від 63 Гц до 12 кГц. Для найглибших басів і найвищих верхів потрібні хороші навушники – динаміки телефону ледве їх відтворюють. Починай тихо!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Мандрівка синуса 63 Гц → 12 кГц</button>
        </div>

        <h3>Смуги та їхні прізвиська</h3>
        <p>Кожна кнопка відтворює рожевий шум – спершу рівний, потім із сильним підйомом у цій смузі, точнісінько як у вправі з еквалайзером. Зверни увагу, що змінюється, і знайди для цього власне слово.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Баси: фундамент і удар</h5>
            <p>Тут живуть бочка, бас і основні тони низьких інструментів. Суббас ти радше відчуваєш тілом, ніж чуєш. Забагато: гуде. Замало: тонко й без сили.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Нижня середина: тепло чи каламуть</h5>
            <p>Майже кожен інструмент має тут енергію, тож ця зона швидко накопичується. Трохи – тепло й повно, забагато – каламутно або «картонно». Саме тут у міксі найчастіше зрізають.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Середина: тіло й серцевина</h5>
            <p>Центр гітари, фортепіано й голосу. Забагато звучить гнусаво, бляшано або як телефон, замало – порожньо. Тут вирішується, чи залишиться інструмент упізнаваним.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Присутність: гострота й розбірливість</h5>
            <p>Тут наше вухо найчутливіше. Легкий підйом висуває вокал і гітару вперед і робить приголосні чіткішими. Забагато швидко стає жорстким, агресивним і втомливим.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Верхи: блиск і повітря</h5>
            <p>Близько 6–8 кГц сидять шиплячі й тарілки (забагато: різко й шипляче), вище – блиск і «повітря», завдяки яким мікс звучить відкрито й вишукано.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Чому слова замість чисел?</h3>
        <p>
          Числа точні, а слова описують те, що ти чуєш. До того ж кожне значення частоти насправді є областю: широкий еквалайзер (як на рівні 1 вправи з еквалайзером) впливає майже на октаву, хірургічний (рівень 3) – лише на вузьку смужку. Слово на кшталт «гострота» означає тому околицю, а не точну точку.
        </p>
        <div class="k-song-ref">
          <strong>Професійний трюк «boost &amp; sweep»:</strong> Звукорежисери сильно піднімають вузьку смугу й повільно ведуть її спектром, доки проблема чітко не вистрибне. Саме там вони зрізають. Вправа з еквалайзером тренує саме таке слухання.
        </div>

        <h3>Бережи слух</h3>
        <p>
          Частотний тренінг найкраще вдається на малій гучності. На великій гучності баси й верхи здаються гучнішими, ніж є, а вухо швидко втомлюється. Став гучність так, щоб поруч ще можна було нормально розмовляти, і роби перерву кожні 20–30 хвилин.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">До путівника з продюсування →</button>
        </div>
      </div>
    `,
    ur: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">فریکوئنسیاں سننا</span>
        <h2>20 Hz سے 20 kHz تک کا نقشہ</h2>
        <p class="article-lead">
          اسٹوڈیو میں تقریباً کوئی نہیں کہتا: «براہ کرم 2.5 kHz پر 3 dB بڑھا دیں۔» بلکہ کہا جاتا ہے: «گٹار میں تیزی کی کمی ہے»، «مکس دھندلا ہے» یا «آواز کو تھوڑی ہوا دیں»۔ ان تصویروں کے پیچھے کافی واضح فریکوئنسی رینجز ہوتی ہیں۔ انہیں جان کر آپ مکس کے مشورے فوراً سمجھ جاتے ہیں – اور پروڈکشن مشقوں میں بینڈز جلدی پہچانتے ہیں۔
        </p>

        <p>
          ہمارا کان تقریباً 20 Hz سے 20 kHz تک سنتا ہے، اور اوپری حد عمر کے ساتھ کم ہوتی جاتی ہے۔ چونکہ ہم سُر کی بلندی کو تناسب میں محسوس کرتے ہیں نہ کہ سیدھی لکیر میں، فریکوئنسی کا ہر دُگنا ہونا ایک آکٹیو ہے: 63 ← 125 ← 250 ← 500 Hz کان کو برابر قدم لگتے ہیں، حالانکہ اعداد کی چھلانگ بڑھتی جاتی ہے۔
        </p>

        <div class="article-highlight-box">
          <h4>سننے کا امتحان: پورے اسپیکٹرم میں ایک بار</h4>
          <p>ایک سائن ٹون 63 Hz سے 12 kHz تک آکٹیو در آکٹیو چلتا ہے۔ سب سے گہرے باس اور سب سے اونچے سُروں کے لیے اچھے ہیڈفون چاہییں – فون کے اسپیکر انہیں مشکل سے بجاتے ہیں۔ آہستہ آواز سے شروع کریں!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ سائن سفر 63 Hz ← 12 kHz</button>
        </div>

        <h3>بینڈز اور ان کے عرفی نام</h3>
        <p>ہر بٹن پنک نوائز بجاتا ہے، پہلے سیدھا، پھر اس بینڈ میں زوردار اضافے کے ساتھ – بالکل EQ مشق کی طرح۔ دھیان دیں کہ کیا بدلتا ہے، اور اس کے لیے اپنا لفظ ڈھونڈیں۔</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>باس: بنیاد اور دھمک</h5>
            <p>یہاں کِک ڈرم، باس اور نچلے سازوں کے بنیادی سُر رہتے ہیں۔ سب باس آپ سننے سے زیادہ جسم سے محسوس کرتے ہیں۔ زیادہ: گونج دار۔ کم: پتلا اور بے جان۔</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>نچلا درمیانہ: گرمی یا دھند</h5>
            <p>تقریباً ہر ساز کی یہاں توانائی ہوتی ہے، اس لیے یہ حصہ جلدی جمع ہو جاتا ہے۔ تھوڑا ہو تو گرم اور بھرپور، زیادہ ہو تو دھندلا یا «گتے جیسا»۔ مکس میں سب سے زیادہ یہیں کاٹا جاتا ہے۔</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>درمیانہ: جسم اور مرکز</h5>
            <p>گٹار، پیانو اور آواز کا مرکز۔ زیادہ ہو تو ناک سے نکلتا، ٹین جیسا یا فون جیسا لگتا ہے، کم ہو تو کھوکھلا۔ یہیں طے ہوتا ہے کہ ساز پہچانا جائے گا یا نہیں۔</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>موجودگی: تیزی اور وضاحت</h5>
            <p>یہاں ہمارا کان سب سے زیادہ حساس ہے۔ ہلکا سا اضافہ آواز اور گٹار کو آگے لاتا ہے اور حروفِ صحیح کو واضح کرتا ہے۔ زیادہ ہو تو جلدی سخت، جارحانہ اور تھکا دینے والا ہو جاتا ہے۔</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>اونچے سُر: چمک اور ہوا</h5>
            <p>6–8 kHz کے آس پاس سیٹی جیسی آوازیں اور جھانجھ ہوتے ہیں (زیادہ: تیز اور سنسناتی)، اس سے اوپر چمک اور «ہوا» جو مکس کو کھلا اور نفیس بناتی ہے۔</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>اعداد کے بجائے الفاظ کیوں؟</h3>
        <p>
          اعداد درست ہوتے ہیں، الفاظ وہ بیان کرتے ہیں جو آپ سنتے ہیں۔ مزید یہ کہ ہر فریکوئنسی دراصل ایک علاقہ ہے: چوڑا EQ (جیسے EQ مشق کے لیول 1 میں) تقریباً ایک آکٹیو پر اثر کرتا ہے، باریک EQ (لیول 3) صرف ایک تنگ پٹی پر۔ اس لیے «تیزی» جیسا لفظ کسی خاص نقطے کے بجائے ایک علاقے کی بات کرتا ہے۔
        </p>
        <div class="k-song-ref">
          <strong>پیشہ ور ترکیب «boost &amp; sweep»:</strong> ساؤنڈ انجینئر ایک تنگ بینڈ کو زور سے بڑھاتے ہیں اور اسے آہستہ آہستہ اسپیکٹرم میں گھماتے ہیں، یہاں تک کہ مسئلہ صاف ابھر آئے۔ بالکل وہیں وہ کاٹتے ہیں۔ EQ مشق بالکل اسی سننے کی تربیت کرتی ہے۔
        </div>

        <h3>اپنے کانوں کی حفاظت کریں</h3>
        <p>
          فریکوئنسی کی مشق کم آواز میں سب سے اچھی ہوتی ہے۔ زیادہ آواز میں باس اور اونچے سُر اصل سے زیادہ بلند لگتے ہیں اور کان جلدی تھک جاتا ہے۔ آواز اتنی رکھیں کہ ساتھ میں عام بات چیت ہو سکے، اور ہر 20–30 منٹ بعد وقفہ لیں۔
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">پروڈکشن رہنمائی کی طرف →</button>
        </div>
      </div>
    `,
    ar: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">الاستماع إلى الترددات</span>
        <h2>خريطة من 20 Hz إلى 20 kHz</h2>
        <p class="article-lead">
          في الاستوديو لا يكاد أحد يقول: «ارفع من فضلك 3 dB عند 2.5 kHz». بل يُقال: «الغيتار تنقصه الحدّة»، أو «المزج معكّر»، أو «أعطِ الصوت الغنائي بعض الهواء». وراء هذه الصور نطاقات ترددية محدّدة إلى حد بعيد. حين تعرفها تفهم نصائح المزج فوراً – وتتعرّف على النطاقات في تمارين الإنتاج أسرع.
        </p>

        <p>
          تسمع أذننا تقريباً من 20 Hz إلى 20 kHz، وينخفض الحد الأعلى مع التقدّم في العمر. ولأننا ندرك طبقة الصوت بالنسب لا خطياً، فكل مضاعفة للتردد أوكتاف: 63 ← 125 ← 250 ← 500 Hz تبدو للأذن خطوات متساوية، رغم أن الأرقام تقفز أبعد فأبعد.
        </p>

        <div class="article-highlight-box">
          <h4>اختبار سمعي: عبر الطيف كله</h4>
          <p>نغمة جيبية تسير أوكتافاً تلو أوكتاف من 63 Hz إلى 12 kHz. لأعمق الجهير وأعلى الحدّة تحتاج سماعات جيدة – فمكبّرات الهاتف بالكاد تُخرجها. ابدأ بصوت منخفض!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ رحلة جيبية 63 Hz ← 12 kHz</button>
        </div>

        <h3>النطاقات وألقابها</h3>
        <p>كل زر يعزف ضجيجاً وردياً، أولاً مستوياً ثم مع رفع قوي في ذلك النطاق – تماماً كما في تمرين المعادل (EQ). انتبه إلى ما يتغيّر، وابحث له عن كلمتك الخاصة.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>الجهير: الأساس والضربة</h5>
            <p>هنا تعيش الطبلة الجهيرة والباص والنغمات الأساسية للآلات المنخفضة. الجهير العميق تشعر به بجسدك أكثر مما تسمعه. كثير منه: مدوٍّ. قليل منه: رفيع وبلا قوة.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>المتوسط المنخفض: دفء أو عكارة</h5>
            <p>لكل آلة تقريباً طاقة هنا، لذا يتراكم هذا النطاق بسرعة. القليل منه دافئ وممتلئ، والكثير معكّر أو «كرتوني». هنا يُقطع في المزج أكثر ما يُقطع.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>المتوسط: الجسم والقلب</h5>
            <p>مركز الغيتار والبيانو والصوت. الكثير منه يبدو أنفياً أو معدنياً أو كالهاتف، والقليل أجوف. هنا يتقرّر هل تبقى الآلة قابلة للتعرّف.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>الحضور: الحدّة والوضوح</h5>
            <p>هنا أذننا في أشدّ حساسيتها. رفع خفيف يقدّم الصوت الغنائي والغيتار إلى الأمام ويوضّح الحروف الساكنة. الكثير منه يصبح سريعاً قاسياً وعدوانياً ومتعباً.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>الحدّة العليا: اللمعان والهواء</h5>
            <p>حول 6–8 kHz تقع الأصوات الصفيرية والصنوج (الكثير: حادّ وصافر)، وفوقها اللمعان و«الهواء» الذي يجعل المزج منفتحاً وراقياً.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>لماذا الكلمات بدل الأرقام؟</h3>
        <p>
          الأرقام دقيقة، والكلمات تصف ما تسمعه. ثم إن كل قيمة تردد هي في الحقيقة منطقة: المعادل العريض (كما في المستوى 1 من تمرين المعادل) يؤثّر في أوكتاف تقريباً، والجراحي (المستوى 3) في شريط ضيّق فقط. لذا فكلمة مثل «الحدّة» تعني جواراً لا نقطة محدّدة.
        </p>
        <div class="k-song-ref">
          <strong>حيلة المحترفين «boost &amp; sweep»:</strong> يرفع مهندسو الصوت نطاقاً ضيّقاً بقوة ويحرّكونه ببطء عبر الطيف حتى تبرز المشكلة بوضوح. هناك بالضبط يقطعون. وتمرين المعادل يدرّب هذا الاستماع تحديداً.
        </div>

        <h3>احمِ سمعك</h3>
        <p>
          ينجح تمرين الترددات أفضل بمستوى صوت منخفض. عند الصوت العالي يبدو الجهير والحدّة أعلى مما هما عليه، وتتعب الأذن بسرعة. اضبط الصوت بحيث يمكن الحديث بجانبك بشكل طبيعي، وخذ استراحة كل 20–30 دقيقة.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">إلى دليل الإنتاج →</button>
        </div>
      </div>
    `,
    sv: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Hör frekvenser</span>
        <h2>En karta från 20 Hz till 20 kHz</h2>
        <p class="article-lead">
          I studion säger knappt någon: ”3 dB mer vid 2,5 kHz, tack.” I stället heter det: ”Gitarren behöver mer kant”, ”Mixen är grötig” eller ”Ge rösten lite luft”. Bakom bilderna finns ganska exakta frekvensområden. Känner du dem förstår du mixtips direkt och placerar banden snabbare i produktionsträningen.
        </p>

        <p>
          Örat hör ungefär från 20 Hz till 20 kHz, och den övre gränsen sjunker med åldern. Eftersom vi inte uppfattar tonhöjder linjärt utan som förhållanden är varje fördubbling av frekvensen en oktav: 63 → 125 → 250 → 500 Hz är lika stora steg för örat, även om siffrorna hoppar allt längre.
        </p>

        <div class="article-highlight-box">
          <h4>Lyssningstest: tvärs genom spektrumet</h4>
          <p>En sinuston vandrar i oktaver från 63 Hz till 12 kHz. Allra längst ner och högst upp behöver du bra hörlurar, för mobilens högtalare återger knappt ytterligheterna. Börja svagt!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Sinusvandring 63 Hz → 12 kHz</button>
        </div>

        <h3>Banden och deras smeknamn</h3>
        <p>Varje knapp spelar rosa brus, först neutralt och sedan med en kraftig höjning i det bandet, precis som i EQ-träningen. Lägg märke till vad som ändras och hitta ett eget ord för det.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Botten: grund &amp; tryck</h5>
            <p>Här finns bastrumma, bas och de mörka instrumentens grundtoner. Subbas känner du mer i kroppen än du hör den. För mycket: dånande och mullrande. För lite: tunt och kraftlöst.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Lägre mellanregister: värme eller gröt</h5>
            <p>Nästan alla instrument har energi här, så området fylls snabbt på. Lite grann låter varmt och fylligt, för mycket grötigt eller som ur en kartong. Här sänker man oftast i en mix.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Mellanregister: kropp &amp; kärna</h5>
            <p>Centrum för gitarr, piano och röst. För mycket låter nasalt, plåtigt eller som en telefon, för lite ihåligt. Här avgörs om ett instrument går att känna igen.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Närvaro: kant &amp; tydlighet</h5>
            <p>Här är örat som känsligast. En liten höjning flyttar fram röst och gitarr och gör konsonanterna tydliga. För mycket blir snabbt hårt, aggressivt och tröttande.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Höjd: glans &amp; luft</h5>
            <p>Runt 6–8 kHz ligger s-ljud och cymbaler (för mycket: vasst och väsande), däröver briljansen och ”luften” som får en mix att låta öppen och exklusiv.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Varför ord i stället för siffror?</h3>
        <p>
          Siffror är exakta, ord beskriver vad du hör. Dessutom är varje frekvensangivelse egentligen ett område: en bred EQ (som på nivå 1 i EQ-träningen) verkar över nästan en oktav, en kirurgisk EQ (nivå 3) bara på en smal remsa. Ett ord som ”kant” betyder därför en trakt, inte en exakt punkt.
        </p>
        <div class="k-song-ref">
          <strong>Proffsknepet ”boost &amp; sweep”:</strong> Ljudtekniker höjer ett smalt band kraftigt och sveper långsamt genom spektrumet tills det störande blir starkt. Just där sänker de sedan. EQ-träningen övar upp det här lyssnandet.
        </div>

        <h3>Skydda öronen</h3>
        <p>
          Frekvensträning fungerar bäst på låg volym. Vid hög volym låter bas och diskant starkare än de är, och örat tröttnar snabbt. Ställ in volymen så att du fortfarande skulle kunna prata som vanligt samtidigt, och ta en paus efter 20–30 minuter.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Till uppslagsdelen Produktion →</button>
        </div>
      </div>
    `,
    el: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Ακούγοντας συχνότητες</span>
        <h2>Ένας χάρτης από 20 Hz ως 20 kHz</h2>
        <p class="article-lead">
          Στο στούντιο σχεδόν κανείς δεν λέει: «Πρόσθεσε 3 dB στα 2,5 kHz, παρακαλώ.» Ακούς μάλλον: «Η κιθάρα θέλει περισσότερη κόψη», «Η μίξη είναι θολή» ή «Δώσε λίγο αέρα στη φωνή». Πίσω από αυτές τις εικόνες υπάρχουν αρκετά ακριβείς περιοχές συχνοτήτων. Μόλις τις μάθεις, οι συμβουλές για μίξη βγάζουν αμέσως νόημα και βρίσκεις πιο γρήγορα τις ζώνες στις ασκήσεις παραγωγής.
        </p>

        <p>
          Τα αυτιά μας ακούν περίπου από 20 Hz ως 20 kHz και το πάνω όριο πέφτει με την ηλικία. Επειδή αντιλαμβανόμαστε το τονικό ύψος ως αναλογία, κάθε διπλασιασμός της συχνότητας είναι μία οκτάβα: 63 → 125 → 250 → 500 Hz είναι ίσα βήματα για το αυτί σου, αν και οι αριθμοί απομακρύνονται όλο και περισσότερο.
        </p>

        <div class="article-highlight-box">
          <h4>Δοκιμή ήχου: μία φορά όλο το φάσμα</h4>
          <p>Ένας ημιτονοειδής ήχος ανεβαίνει ανά οκτάβα από 63 Hz ως 12 kHz. Για το πολύ χαμηλό και το πολύ ψηλό χρειάζεσαι καλά ακουστικά, γιατί τα ηχεία του κινητού σχεδόν δεν αποδίδουν τα άκρα. Ξεκίνα με χαμηλή ένταση!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Ημιτονοειδές sweep 63 Hz → 12 kHz</button>
        </div>

        <h3>Οι ζώνες και τα παρατσούκλια τους</h3>
        <p>Κάθε κουμπί παίζει ροζ θόρυβο, πρώτα ουδέτερο και μετά με δυνατή ενίσχυση σε αυτή τη ζώνη, ακριβώς όπως στην άσκηση EQ. Πρόσεξε τι αλλάζει και βρες τη δική σου λέξη.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Χαμηλά: θεμέλιο και χτύπημα</h5>
            <p>Εδώ μένουν το kick, το μπάσο και οι βασικές συχνότητες των χαμηλών οργάνων. Τα υπομπάσα τα νιώθεις στο σώμα περισσότερο από όσο τα ακούς. Πάρα πολύ: βουίζει και μπουμπουνίζει. Πολύ λίγο: λεπτό και αδύναμο.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Χαμηλά μεσαία: ζεστασιά ή λάσπη</h5>
            <p>Σχεδόν κάθε όργανο έχει εδώ ενέργεια, γι’ αυτό η περιοχή γεμίζει γρήγορα. Λίγο ακούγεται ζεστό και γεμάτο, πολύ ακούγεται θολό ή σαν μέσα από κουτί. Εδώ κόβουν πιο συχνά στις μίξεις.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Μεσαία: σώμα και πυρήνας</h5>
            <p>Το κέντρο της κιθάρας, του πιάνου και της φωνής. Πάρα πολύ ακούγεται ένρινο, τενεκεδένιο ή σαν τηλέφωνο, πολύ λίγο ακούγεται κούφιο. Εδώ κρίνεται αν ένα όργανο μένει αναγνωρίσιμο.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Παρουσία: κόψη και καθαρότητα</h5>
            <p>Εδώ τα αυτιά μας είναι πιο ευαίσθητα. Μια μικρή ενίσχυση φέρνει μπροστά τη φωνή και την κιθάρα και κάνει καθαρά τα σύμφωνα. Το πολύ γίνεται γρήγορα σκληρό, επιθετικό και κουραστικό.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Ψηλά: λάμψη και αέρας</h5>
            <p>Γύρω στα 6–8 kHz ζουν οι ήχοι του σ και τα πιατίνια (πάρα πολύ: κοφτερό και συριστικό). Πιο πάνω έρχονται η λάμψη και ο «αέρας», που κάνουν μια μίξη να ακούγεται ανοιχτή και ακριβή.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Γιατί λέξεις αντί για αριθμούς;</h3>
        <p>
          Οι αριθμοί είναι ακριβείς, οι λέξεις περιγράφουν αυτό που ακούς. Και κάθε συχνότητα είναι στην πραγματικότητα μια περιοχή: ένα φαρδύ EQ (όπως στο επίπεδο 1 της άσκησης EQ) δουλεύει σε σχεδόν μία οκτάβα, ένα χειρουργικό (επίπεδο 3) μόνο σε μια στενή λωρίδα. Μια λέξη όπως «κόψη» σημαίνει λοιπόν μια γειτονιά, όχι ένα ακριβές σημείο.
        </p>
        <div class="k-song-ref">
          <strong>Κόλπο επαγγελματιών «boost &amp; sweep»:</strong> Οι ηχολήπτες ενισχύουν δυνατά μια στενή ζώνη και τη μετακινούν αργά μέσα στο φάσμα, μέχρι να πεταχτεί το πρόβλημα. Εκεί ακριβώς κόβουν. Αυτή την ακρόαση γυμνάζει η άσκηση EQ.
        </div>

        <h3>Προστάτεψε τα αυτιά σου</h3>
        <p>
          Η εξάσκηση στις συχνότητες πάει καλύτερα με χαμηλή ένταση. Όταν είναι δυνατά, τα χαμηλά και τα ψηλά φαίνονται πιο δυνατά από όσο είναι και τα αυτιά κουράζονται γρήγορα. Βάλε την ένταση έτσι, ώστε να μπορείς να συζητάς κανονικά, και κάνε διάλειμμα μετά από 20–30 λεπτά.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Στην αναφορά για την παραγωγή →</button>
        </div>
      </div>
    `,
    fi: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Taajuuksien kuuleminen</span>
        <h2>Kartta 20 hertsistä 20 kilohertsiin</h2>
        <p class="article-lead">
          Studiossa tuskin kukaan sanoo: ”Lisää 3 dB kohtaan 2,5 kHz, kiitos.” Sen sijaan kuulet: ”Kitara kaipaa lisää terää”, ”Miksaus on mutainen” tai ”Anna laululle vähän ilmaa”. Kuvien takana on varsin tarkkoja taajuusalueita. Kun tunnet ne, ymmärrät miksausvinkit heti – ja löydät alueet nopeammin tuotantoharjoituksissa.
        </p>

        <p>
          Korvamme kuulevat suunnilleen 20 hertsistä 20 kilohertsiin, ja yläraja laskee iän myötä. Koska koemme sävelkorkeuden suhteina emmekä tasavälein, jokainen taajuuden kaksinkertaistus on yksi oktaavi: 63 → 125 → 250 → 500 Hz ovat korvalle yhtä suuria askelia, vaikka luvut hyppäävät yhä kauemmas.
        </p>

        <div class="article-highlight-box">
          <h4>Kuuntelukoe: kerran koko taajuusalueen läpi</h4>
          <p>Siniääni nousee oktaaveittain 63 hertsistä 12 kilohertsiin. Aivan alimpaan ja ylimpään tarvitset hyvät kuulokkeet – puhelimen kaiutin toistaa ääripäitä tuskin lainkaan. Aloita hiljaa!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Siniääni 63 Hz → 12 kHz</button>
        </div>

        <h3>Taajuusalueet ja niiden lempinimet</h3>
        <p>Jokainen painike soittaa vaaleanpunaista kohinaa, ensin sellaisenaan ja sitten voimakkaalla korostuksella kyseisellä alueella – aivan kuten EQ-harjoituksessa. Huomaa, mikä muuttuu, ja keksi sille oma sana.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Bassot: perusta ja potku</h5>
            <p>Täällä asuvat basari, basso ja matalien soittimien perusäänet. Syvimmän basson tunnet enemmän kehossa kuin kuulet. Liikaa: kumiseva, jyrisevä. Liian vähän: ohut ja voimaton.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Alakeskialue: lämpöä tai mutaa</h5>
            <p>Lähes jokaisella soittimella on täällä energiaa, joten alue täyttyy nopeasti. Vähän kuulostaa lämpimältä ja täyteläiseltä, liika mutaiselta tai laatikkomaiselta. Tätä aluetta miksauksissa leikataan useimmin.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Keskialue: runko ja ydin</h5>
            <p>Kitaran, pianon ja lauluäänen keskus. Liika kuulostaa nasaalilta, peltiseltä tai puhelimelta, liian vähän ontolta. Tässä ratkeaa, pysyykö soitin tunnistettavana.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Preesens: terää ja selkeyttä</h5>
            <p>Tällä alueella korvamme ovat herkimmillään. Pieni korostus tuo laulun ja kitaran eteen ja selkeyttää konsonantteja. Liika muuttuu nopeasti kovaksi, hyökkääväksi ja väsyttäväksi.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Diskantti: kimallusta ja ilmaa</h5>
            <p>Noin 6–8 kilohertsin kohdalla ovat s-äänteet ja symbaalit (liikaa: terävä ja sihisevä), sen yläpuolella kimallus ja ”ilma”, joka saa miksauksen kuulostamaan avoimelta ja arvokkaalta.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Miksi sanoja eikä lukuja?</h3>
        <p>
          Luvut ovat tarkkoja, sanat kuvaavat, mitä kuulet. Ja jokainen taajuusluku on oikeastaan alue: leveä EQ (kuten EQ-harjoituksen tasolla 1) vaikuttaa lähes oktaavin alueella, kirurginen EQ (taso 3) vain kapealla kaistalla. Sana kuten ”terä” tarkoittaa siis lähialuetta, ei täsmällistä pistettä.
        </p>
        <div class="k-song-ref">
          <strong>Ammattilaisen niksi ”korosta ja pyyhkäise”:</strong> Äänittäjät korostavat kapeaa kaistaa voimakkaasti ja liu’uttavat sitä hitaasti taajuusalueen läpi, kunnes ongelma hyppää esiin. Juuri siitä kohdasta he leikkaavat. EQ-harjoitus kehittää tällaista kuuntelua.
        </div>

        <h3>Suojele korviasi</h3>
        <p>
          Taajuuksia harjoitellaan parhaiten hiljaisella voimakkuudella. Kovalla bassot ja diskantti tuntuvat voimakkaammilta kuin ovat, ja korvat väsyvät nopeasti. Säädä voimakkuus niin, että voisit vielä keskustella normaalisti, ja pidä tauko 20–30 minuutin välein.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Siirry tuotannon tietosivulle →</button>
        </div>
      </div>
    `,
    pt: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Ouvir frequências</span>
        <h2>Um mapa de 20 Hz a 20 kHz</h2>
        <p class="article-lead">
          No estúdio, quase ninguém diz: “Mais 3 dB em 2,5 kHz, por favor.” O que se ouve é: “A guitarra precisa de mais mordida”, “A mix está embolada” ou “Dá um pouco de ar para a voz”. Por trás dessas imagens há faixas de frequência bem definidas. Quem as conhece entende dicas de mixagem na hora e localiza as faixas mais rápido nos exercícios de produção.
        </p>

        <p>
          Ouvimos mais ou menos de 20 Hz a 20 kHz, e o limite superior cai com a idade. Como percebemos a altura em proporções, e não de forma linear, cada duplicação da frequência é uma oitava: 63 → 125 → 250 → 500 Hz são passos iguais para o ouvido, embora os números saltem cada vez mais.
        </p>

        <div class="article-highlight-box">
          <h4>Teste de escuta: uma volta pelo espectro</h4>
          <p>Um tom senoidal sobe em oitavas de 63 Hz a 12 kHz. Para o extremo grave e o extremo agudo, você precisa de bons fones; o alto-falante do celular quase não reproduz essas pontas. Comece em volume baixo!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Subida senoidal 63 Hz → 12 kHz</button>
        </div>

        <h3>As faixas e seus apelidos</h3>
        <p>Cada botão toca ruído rosa, primeiro neutro e depois com um forte reforço naquela faixa, exatamente como no exercício de EQ. Observe o que muda e encontre sua própria palavra para isso.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Graves: base &amp; punch</h5>
            <p>Aqui moram o bumbo, o baixo e as fundamentais dos instrumentos graves. O subgrave se sente mais no corpo do que se ouve. Demais: retumbante, com ronco. De menos: fino e fraco.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Médios-graves: calor ou embolado</h5>
            <p>Quase todo instrumento tem energia aqui, e por isso a faixa enche rápido. Um pouco soa quente e cheio; demais soa embolado ou encaixotado. É aqui que as mixes mais recebem cortes.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Médios: corpo &amp; núcleo</h5>
            <p>O centro de guitarra, piano e voz. Demais soa nasal, como lata ou telefone; de menos, soa oco. Esta faixa decide se um instrumento continua reconhecível.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Presença: mordida &amp; clareza</h5>
            <p>Aqui o ouvido é mais sensível. Um pequeno reforço traz voz e guitarra para a frente e deixa as consoantes claras. Demais logo fica áspero, agressivo e cansativo.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Agudos: brilho &amp; ar</h5>
            <p>Em torno de 6–8 kHz moram os sons de S e os pratos (demais: cortante e chiado); acima disso, o brilho e o “ar” que fazem uma mix soar aberta e refinada.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Por que palavras em vez de números?</h3>
        <p>
          Números são precisos, palavras descrevem o que se ouve. E toda indicação de frequência é, na verdade, uma faixa: um EQ largo (como no nível 1 do exercício de EQ) age em quase uma oitava; um EQ cirúrgico (nível 3), só em uma tira estreita. Uma palavra como “mordida” indica, portanto, uma vizinhança, e não um ponto exato.
        </p>
        <div class="k-song-ref">
          <strong>Truque profissional “reforçar &amp; varrer”:</strong> engenheiros de som reforçam bastante uma faixa estreita e a passeiam devagar pelo espectro, até o problema saltar aos ouvidos. É exatamente ali que cortam. O exercício de EQ treina esse tipo de escuta.
        </div>

        <h3>Proteja seus ouvidos</h3>
        <p>
          O treino de frequências funciona melhor em volume baixo. Com o som alto, graves e agudos parecem mais fortes do que são, e o ouvido cansa rápido. Ajuste o volume para ainda conseguir conversar normalmente e faça uma pausa depois de 20–30 minutos.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Ir para a referência de Produção →</button>
        </div>
      </div>
    `,
    ja: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">周波数を聴く</span>
        <h2>20 Hzから20 kHzまでの地図</h2>
        <p class="article-lead">
          スタジオで「2.5 kHzを3 dB上げてください」と言う人は、ほとんどいません。代わりに「ギターにもっとエッジを」「ミックスがこもっている」「ボーカルに空気感を」と言います。こうした言葉の裏には、かなりはっきりした周波数の範囲があります。それを知ると、ミックスの助言がすぐにわかり、音楽制作の練習でも帯域を早く当てられます。
        </p>

        <p>
          耳は、およそ20 Hzから20 kHzまで聞こえます。上の限界は、年齢とともに下がります。音の高さは、差ではなく比率で感じるので、周波数が2倍になるごとに1オクターブです。63 → 125 → 250 → 500 Hzは、数字の差がどんどん広がっても、耳には同じ幅の歩みです。
        </p>

        <div class="article-highlight-box">
          <h4>聴いて確かめる：スペクトルを横切る</h4>
          <p>サイン波が、63 Hzから12 kHzまで、オクターブずつ上がります。いちばん下と上を聴くには、良いヘッドホンが必要です。スマートフォンのスピーカーでは、ほとんど聞こえません。小さな音から始めてください！</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ サイン波 63 Hz → 12 kHz</button>
        </div>

        <h3>帯域と、その呼び名</h3>
        <p>どのボタンも、ピンクノイズを、まず加工なしで、次にその帯域を強く上げて鳴らします。EQの練習と同じです。何が変わるかに注目して、自分の言葉を見つけましょう。</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>低音：土台とパンチ</h5>
            <p>キックドラム、ベース、低い楽器の基音がある場所です。サブベースは、耳で聴くより体で感じます。多すぎると、ぼわぼわ、ごろごろした音に。少なすぎると、薄く弱々しい音になります。</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>中低音：温かさか、こもりか</h5>
            <p>ほとんどの楽器がここに力をもつので、すぐに重なりすぎます。少しなら温かく豊かに、多すぎるとこもったり、箱の中のように聞こえたりします。ミックスでいちばんよく削られる場所です。</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>中音：ボディと芯</h5>
            <p>ギター、ピアノ、声の中心です。多すぎると、鼻にかかった音、ブリキのような音、電話のような音に。少なすぎると、うつろになります。楽器がそれとわかるかどうかは、ここで決まります。</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>中高音：エッジと明瞭さ</h5>
            <p>耳がいちばん敏感なところです。少し上げると、声やギターが前に出て、子音がはっきりします。多すぎると、すぐにきつく、攻撃的で、疲れる音になります。</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>高音：きらめきと空気感</h5>
            <p>6〜8 kHzあたりには、サ行の音とシンバルがあります（多すぎると、鋭くシャリシャリした音に）。その上には、きらめきと、ミックスを広く上質に聞かせる「空気感」があります。</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>なぜ数字ではなく、言葉で？</h3>
        <p>
          数字は正確で、言葉は聞こえるものを表します。しかも、周波数の数字は、いつも範囲です。広いEQ（EQの練習のレベル1）はほぼ1オクターブに効き、狭いEQ（レベル3）は細い帯だけに効きます。だから「エッジ」という言葉も、1つの点ではなく、ご近所全体を指します。
        </p>
        <div class="k-song-ref">
          <strong>プロの技「上げて探す」：</strong>エンジニアは、狭い帯域を強く上げ、問題の音が飛び出すまで、ゆっくりスペクトルの中を動かします。見つけたら、そこを削ります。EQの練習は、まさにこの聴き方を鍛えます。
        </div>

        <h3>耳を守る</h3>
        <p>
          周波数の練習は、小さな音量がいちばん効果的です。音が大きいと、低音と高音が実際より大きく聞こえ、耳もすぐに疲れます。隣でふつうに会話ができる音量にして、20〜30分ごとに休みましょう。
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">音楽制作の図鑑へ →</button>
        </div>
      </div>
    `,
    ko: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">주파수 듣기</span>
        <h2>20 Hz에서 20 kHz까지의 지도</h2>
        <p class="article-lead">
          스튜디오에서 “2.5 kHz를 3 dB 올려 주세요”라고 말하는 사람은 거의 없어요. 대신 “기타가 좀 더 날카로웠으면”, “믹스가 먹먹해요”, “목소리에 공기감을 주세요”라고 해요. 이런 말 뒤에는 꽤 정확한 주파수 범위가 있어요. 그 범위를 알면 믹싱 조언을 바로 이해하고, 프로덕션 연습에서도 대역을 더 빨리 알아맞혀요.
        </p>

        <p>
          우리 귀는 대략 20 Hz에서 20 kHz까지 듣고, 위쪽 한계는 나이가 들수록 낮아져요. 음높이는 차이가 아니라 비율로 느껴서, 주파수가 두 배가 될 때마다 한 옥타브예요. 63 → 125 → 250 → 500 Hz는 숫자의 간격이 점점 커지지만 귀에는 똑같은 걸음이에요.
        </p>

        <div class="article-highlight-box">
          <h4>듣기 확인: 스펙트럼을 한 번에 가로지르기</h4>
          <p>사인파가 63 Hz에서 12 kHz까지 옥타브씩 올라가요. 가장 낮은 소리와 가장 높은 소리는 좋은 헤드폰이 있어야 들려요. 휴대폰 스피커는 양끝을 거의 내지 못해요. 작은 소리로 시작하세요!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ 사인파 여행 63 Hz → 12 kHz</button>
        </div>

        <h3>주파수 대역과 별명</h3>
        <p>버튼마다 핑크 노이즈를 먼저 원음으로, 그다음 그 대역을 크게 올려서 들려줘요. EQ 연습과 똑같아요. 무엇이 달라지는지 듣고, 나만의 낱말을 찾아보세요.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>저음: 바탕과 압력</h5>
            <p>킥 드럼, 베이스, 낮은 악기의 바탕음이 여기 있어요. 서브 베이스는 귀로 듣기보다 몸으로 느껴져요. 너무 많으면 웅웅거리고 쿵쿵대요. 너무 적으면 얇고 힘이 없어요.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>중저음: 따뜻함 아니면 먹먹함</h5>
            <p>거의 모든 악기의 에너지가 여기 있어서 금방 쌓여요. 조금이면 따뜻하고 꽉 차고, 너무 많으면 먹먹하거나 종이 상자 속 소리 같아요. 믹스에서 가장 자주 줄이는 곳이에요.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>중음: 몸통과 심지</h5>
            <p>기타, 피아노, 목소리의 중심이에요. 너무 많으면 콧소리나 양철, 전화 소리 같고, 너무 적으면 속이 비어요. 악기를 알아들을 수 있는지가 여기서 정해져요.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>존재감: 날카로움과 또렷함</h5>
            <p>우리 귀가 가장 민감한 곳이에요. 조금 올리면 목소리와 기타가 앞으로 나오고 자음이 또렷해져요. 너무 많으면 금방 딱딱하고 공격적이고 귀가 지쳐요.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>고음: 반짝임과 공기감</h5>
            <p>6–8 kHz 부근에는 ‘ㅅ’ 소리와 심벌이 있어요(너무 많으면 날카롭고 쉭쉭거려요). 그 위에는 선명함과, 믹스를 열려 있고 고급스럽게 들리게 하는 ‘공기감’이 있어요.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>왜 숫자 대신 낱말일까요?</h3>
        <p>
          숫자는 정확하고, 낱말은 들리는 것을 나타내요. 게다가 어떤 주파수든 사실은 하나의 범위예요. 넓은 EQ(EQ 연습 레벨 1처럼)는 거의 한 옥타브에 걸쳐 작용하고, 정밀한 EQ(레벨 3)는 좁은 띠에만 작용해요. 그래서 ‘날카로움’ 같은 낱말은 정확한 한 점이 아니라 한 동네를 뜻해요.
        </p>
        <div class="k-song-ref">
          <strong>전문가의 요령 ‘부스트 &amp; 스위프’:</strong> 음향 엔지니어는 좁은 대역을 크게 올린 채 거슬리는 소리가 커질 때까지 스펙트럼을 천천히 훑어요. 바로 그 자리를 줄여요. EQ 연습이 이렇게 듣는 귀를 길러 줘요.
        </div>

        <h3>귀를 지켜 주세요</h3>
        <p>
          주파수 연습은 작은 소리로 할 때 가장 잘돼요. 소리가 크면 저음과 고음이 실제보다 크게 느껴지고 귀가 금방 지쳐요. 옆에서 평소처럼 이야기할 수 있을 만큼으로 맞추고, 20–30분마다 쉬세요.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">‘프로덕션’ 자료 보기 →</button>
        </div>
      </div>
    `,
    hu: () => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Frekvenciák hallása</span>
        <h2>Térkép 20 Hz-től 20 kHz-ig</h2>
        <p class="article-lead">
          A stúdióban szinte senki sem mondja: „Kérek 3 dB-lel többet 2,5 kHz-en.” Inkább ezt hallod: „A gitárnak több él kell”, „Sáros a keverék” vagy „Adj egy kis levegőt az éneknek”. E képek mögött elég pontos frekvenciatartományok vannak. Aki ismeri őket, azonnal megérti a keverési tanácsokat – és a produkciós gyakorlatokban gyorsabban a helyükre teszi a sávokat.
        </p>

        <p>
          A fülünk nagyjából 20 Hz és 20 kHz között hall, a felső határ a korral csökken. Mivel a hangmagasságot nem lineárisan, hanem arányokban érzékeljük, a frekvencia minden megkétszereződése egy oktáv: a 63 → 125 → 250 → 500 Hz a fülednek egyforma lépés, bár a számok egyre nagyobbat ugranak.
        </p>

        <div class="article-highlight-box">
          <h4>Halláspróba: egyszer végig a spektrumon</h4>
          <p>Egy szinuszhang oktávonként vándorol 63 Hz-től 12 kHz-ig. A legaljához és a legtetejéhez jó fejhallgató kell – a telefon hangszórója alig szólaltatja meg a szélsőségeket. Kérlek, halkan kezdd!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Szinuszvándorlás 63 Hz → 12 kHz</button>
        </div>

        <h3>A sávok és beceneveik</h3>
        <p>Minden gomb előbb semlegesen szólaltatja meg a rózsazajt, aztán erőteljes kiemeléssel az adott sávban – pontosan úgy, mint az EQ-gyakorlatban. Figyeld meg, mi változik, és keress rá saját szót.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Mélyek: alap és nyomás</h5>
            <p>Itt lakik a lábdob, a basszus és a mély hangszerek alaphangja. A szubbasszust inkább a testedben érzed, mint hallod. Ha túl sok: dübörgő, dongó. Ha túl kevés: vékony és erőtlen.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Mélyközép: melegség vagy sár</h5>
            <p>Itt szinte minden hangszernek van energiája, ezért ez a tartomány gyorsan feltorlódik. Egy kevés meleg és telt, a túl sok sáros vagy dobozhangú. Keveréskor itt vágnak a leggyakrabban.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Közép: test és mag</h5>
            <p>A gitár, a zongora és az ének központja. Ha túl sok, orrhangú, bádogos vagy telefonszerű, ha túl kevés, üreges. Itt dől el, felismerhető marad-e egy hangszer.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Jelenlét: él és érthetőség</h5>
            <p>Itt a legérzékenyebb a fülünk. Némi kiemelés előretolja az éneket és a gitárt, és érthetővé teszi a mássalhangzókat. A túl sok gyorsan kemény, agresszív és fárasztó lesz.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Magasak: csillogás és levegő</h5>
            <p>6–8 kHz körül vannak a sziszegő hangok és a cintányérok (ha túl sok: éles és sziszegő), fölöttük a ragyogás és a „levegő”, amelytől a keverék nyitott és igényes hangzású.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Miért szavak számok helyett?</h3>
        <p>
          A számok pontosak, a szavak azt írják le, amit hallasz. Ráadásul minden frekvenciaadat valójában tartomány: a széles EQ (mint az EQ-gyakorlat 1. szintjén) csaknem egy oktávra hat, a sebészi EQ (3. szint) csak egy keskeny csíkra. Az olyan szó, mint az „él”, ezért környéket jelent, nem pontos pontot.
        </p>
        <div class="k-song-ref">
          <strong>Profi fogás: „boost and sweep”:</strong> a hangmérnökök erősen kiemelnek egy keskeny sávot, és lassan végigpásztázzák vele a spektrumot, amíg a zavaró rész hangossá nem válik. Aztán pontosan ott vágnak. Az EQ-gyakorlat ezt a hallást fejleszti.
        </div>

        <h3>Védd a füledet</h3>
        <p>
          A frekvenciagyakorlás halkan sikerül a legjobban. Nagy hangerőn a mélyek és a magasak hangosabbnak tűnnek, mint amilyenek, és a fül gyorsan elfárad. Úgy állítsd be a hangerőt, hogy közben még rendesen beszélgethetnél, és 20–30 perc után tarts szünetet.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Tudástár: produkció →</button>
        </div>
      </div>
    `
  })
});
