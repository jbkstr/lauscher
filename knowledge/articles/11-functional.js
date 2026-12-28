// Lauscher • Wissen – articles/11-functional
"use strict";

registerArticle({
  id: "art-functional",
  icon: variants({de: articleIcon("cat-degrees"), default: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><polygon points=\"15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5\"/></svg>"}),
  badgeClass: "badge-lilac",
  title: text({
    "de": "Relatives vs. Absolutes Gehör",
    "en": "Relative vs. Perfect Pitch",
    "fr": "Oreille relative vs Oreille absolue",
    "es": "Oído relativo vs. oído absoluto",
    "it": "Orecchio relativo vs. orecchio assoluto",
    "nl": "Relatief vs. absoluut gehoor",
    "da": "Relativt vs. absolut gehør",
    "no": "Relativt vs. absolutt gehør",
    "pl": "Słuch relatywny kontra absolutny",
    "cs": "Relativní vs. absolutní sluch",
    "tr": "Göreceli kulak vs. mutlak kulak",
    "uk": "Відносний і абсолютний слух",
    "ur": "نسبتی سماعت بمقابلہ کامل سماعت (Relative vs. Perfect Pitch)",
    "ar": "الأذن النسبية مقابل الأذن المطلقة",
    sv: "Relativt eller absolut gehör",
    el: "Σχετική και απόλυτη ακοή",
    fi: "Suhteellinen vai absoluuttinen sävelkorva",
    pt: "Ouvido relativo e ouvido absoluto",
    ja: "相対音感と絶対音感",
    ko: "상대음감과 절대음감",
    hu: "Relatív vagy abszolút hallás"
  }),
  subtitle: text({
    "de": "Warum funktionales Hören viel musikalischer ist als reines Töne-Raten",
    "en": "Why hearing harmonic roles beats raw note-naming every day",
    "fr": "Pourquoi entendre les fonctions harmoniques bat le simple nom des notes",
    "es": "Por qué oír las funciones armónicas supera a nombrar simplemente las notas",
    "it": "Perché sentire le funzioni armoniche vale più che dare un nome alle singole note",
    "nl": "Waarom het horen van harmonische functies het altijd wint van losse noten benoemen",
    "da": "Hvorfor funktionel høring er meget mere musikalsk end ren tonegæt",
    "no": "Hvorfor funksjonell høring er mye mer musikalsk enn ren tonegjetting",
    "pl": "Dlaczego wyczucie roli harmonicznej wygrywa w muzyce z suchym nazywaniem tonów",
    "cs": "Proč je funkční poslech mnohem hudebnější než pouhé hádání tónů",
    "tr": "Armonik işlevleri duymak neden tek tek nota adı bilmekten daha değerlidir?",
    "uk": "Чому відчуття функціональної ролі щодня перемагає сухе називання нот",
    "ur": "ہارمونک کردار سننا صرف نوٹ کا نام بوجھنے سے کہیں زیادہ کارآمد کیوں ہے",
    "ar": "لماذا يتفوق سماع الوظيفة الهارمونية على تسمية النغمات المجردة كل يوم",
    sv: "Varför det i vardagen slår rena notnamn att höra tonernas roller",
    el: "Γιατί στην πράξη οι αρμονικοί ρόλοι βοηθούν περισσότερο από τα σκέτα ονόματα νοτών",
    fi: "Miksi sointujen tehtävien kuuleminen on arjessa hyödyllisempää kuin pelkkien sävelten nimeäminen",
    pt: "Por que ouvir as funções ajuda mais no dia a dia do que dar nome às notas",
    ja: "ふだんの音楽で、音名よりも「役割」を聴くほうが役立つわけ",
    ko: "음의 역할을 듣는 것이 음이름 맞히기보다 훨씬 음악적인 까닭",
    hu: "Miért sokkal zeneibb a funkciós hallás a puszta hangtalálgatásnál"
  }),
  tag: text({
    "de": "Methode",
    "en": "Method",
    "fr": "Méthode",
    "es": "Método",
    "it": "Metodo",
    "nl": "Methode",
    "da": "Metode",
    "no": "Metode",
    "pl": "Metoda",
    "cs": "Metoda",
    "tr": "Yöntem",
    "uk": "Методика",
    "ur": "طریقہ کار",
    "ar": "المنهجية",
    sv: "Metod",
    el: "Μέθοδος",
    fi: "Menetelmä",
    pt: "Método",
    ja: "方法",
    ko: "방법",
    hu: "Módszer"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Hintergrund & Didaktik</span>
        <h2>Warum Beziehungen wichtiger sind als Frequenzen</h2>
        <p class="article-lead">
          Viele glauben, ein „gutes Gehör“ bedeute, dass man beim Klappern einer Kaffeetasse sofort sagen kann: „Das war ein Fis!“ (das sogenannte <em>absolute Gehör</em>). In Wahrheit funktioniert Musik aber ganz anders.
        </p>

        <h3>Ein Ton allein hat noch kein Gefühl</h3>
        <p>
          Derselbe Ton <strong>E</strong> klingt in <strong>C-Dur</strong> warm, strahlend und entspannt (weil er dort die große Terz <em>Mi</em> ist). Spielt man exakt dasselbe <strong>E</strong> aber in <strong>F-Dur</strong>, klingt es plötzlich hochgespannt und drängend (weil es dort der Leitton <em>Ti</em> ist!).
        </p>

        <div class="article-highlight-box">
          <h4>Das Aha-Experiment: Derselbe Ton E4 in zwei Rollen</h4>
          <p>Höre zweimal exakt denselben Zielton <strong>E4</strong> – einmal nach einem C-Dur-Akkord (Ruhe) und einmal nach einem F-Dur-Akkord (Spannung):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ E4 in C-Dur (entspanntes Mi)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ E4 in F-Dur (gespanntes Ti)</button>
          </div>
        </div>

        <p>
          Genau deshalb trainieren wir hier das <strong>funktionale (relative) Gehör</strong>: Dein Ohr lernt, welche <em>Rolle</em> ein Ton oder Akkord im großen Ganzen spielt – und diese Fähigkeit funktioniert sofort in allen 12 Tonarten!
        </p>
      </div>
    `,
    en: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Listening Philosophy</span>
        <h2>Why Relationships Matter More Than Raw Frequencies</h2>
        <p class="article-lead">
          People often assume a “good ear” means hearing a clinking coffee mug and shouting “F#!” (so-called <em>perfect/absolute pitch</em>). In real musical life, emotion comes from harmonic function instead.
        </p>

        <h3>A Pitch Has No Emotion in Isolation</h3>
        <p>
          The very same note <strong>E</strong> sounds warm, bright, and serene inside <strong>C Major</strong> (because there it plays the relaxed Major 3rd, <em>Mi</em>). Play that exact same <strong>E</strong> inside <strong>F Major</strong>, however, and suddenly it aches with upward urgency (because now it’s the Leading Tone, <em>Ti</em>!).
        </p>

        <div class="article-highlight-box">
          <h4>Aha Experiment: The Exact Same E4 in Two Roles</h4>
          <p>Hear the exact same target pitch <strong>E4</strong> twice — once after a C Major chord (calm arrival) and once after an F Major chord (restless lean):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ E4 in C Major (Relaxed Mi)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ E4 in F Major (Urgent Ti)</button>
          </div>
        </div>

        <p>
          That’s why Lauscher builds <strong>functional (relative) listening</strong>: once your ear recognizes what <em>role</em> a pitch or chord plays inside a key, you can transpose that fluency instantly into all 12 keys!
        </p>
      </div>
    `,
    fr: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Philosophie d’écoute</span>
        <h2>Pourquoi les relations comptent plus que les fréquences brutes</h2>
        <p class="article-lead">
          On croit souvent qu’avoir « l’oreille musicale » consiste à entendre une tasse tintinnabuler et crier « Fa# ! » (<em>l’oreille absolue</em>). En musique vivante, l’émotion naît au contraire de la fonction harmonique.
        </p>

        <h3>Une note seule n’a aucune émotion</h3>
        <p>
          La même note <strong>Mi</strong> sonne lumineuse, chaleureuse et paisible en <strong>Do majeur</strong> (car elle y joue la Tierce majeure détendue, <em>Mi</em>). Joue exactement ce même <strong>Mi</strong> dans une tonalité de <strong>Fa majeur</strong> : soudain il brûle d’une tension montante (car le voilà devenu Note sensible, <em>Ti</em> !).
        </p>

        <div class="article-highlight-box">
          <h4>Expérience déclic : le même Mi4 dans deux rôles</h4>
          <p>Écoute exactement la même note cible <strong>Mi4</strong> deux fois : d’abord après un accord de Do majeur (repos apaisé), puis après un accord de Fa majeur (attraction pressante) :</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ Mi4 en Do majeur (Mi détendu)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ Mi4 en Fa majeur (Sensible Ti)</button>
          </div>
        </div>

        <p>
          C’est pourquoi Lauscher développe <strong>l’écoute fonctionnelle (relative)</strong> : dès que ton oreille identifie le <em>rôle</em> d’une note ou d’un accord dans une tonalité, tu peux transposer cette aisance dans les 12 tonalités instantanément !
        </p>
      </div>
    `,
    es: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Filosofía de escucha</span>
        <h2>Por qué las relaciones cuentan más que las frecuencias en bruto</h2>
        <p class="article-lead">
          A menudo se cree que tener «oído musical» consiste en oír una taza tintinear y gritar «¡Fa#!» (<em>el oído absoluto</em>). En la música viva, en cambio, la emoción nace de la función armónica.
        </p>

        <h3>Una nota sola no tiene emoción</h3>
        <p>
          La misma nota <strong>Mi</strong> suena luminosa, cálida y tranquila en <strong>Do mayor</strong> (porque allí hace de tercera mayor relajada, <em>Mi</em>). Toca exactamente ese mismo <strong>Mi</strong> en la tonalidad de <strong>Fa mayor</strong>: de repente arde con una tensión ascendente (¡porque se ha convertido en la sensible, <em>Ti</em>!).
        </p>

        <div class="article-highlight-box">
          <h4>Experimento clave: el mismo Mi4 en dos papeles</h4>
          <p>Escucha exactamente la misma nota objetivo <strong>Mi4</strong> dos veces: primero tras un acorde de Do mayor (reposo tranquilo) y luego tras un acorde de Fa mayor (atracción urgente):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ Mi4 en Do mayor (Mi relajado)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ Mi4 en Fa mayor (sensible Ti)</button>
          </div>
        </div>

        <p>
          Por eso Lauscher desarrolla <strong>la escucha funcional (relativa)</strong>: en cuanto tu oído identifica el <em>papel</em> de una nota o de un acorde dentro de una tonalidad, ¡puedes trasladar esa soltura a las 12 tonalidades al instante!
        </p>
      </div>
    `,
    it: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Filosofia d’ascolto</span>
        <h2>Perché le relazioni contano più delle frequenze assolute</h2>
        <p class="article-lead">
          Si pensa spesso che avere «orecchio musicale» significhi sentire una tazzina tintinnare ed esclamare «Fa#!» (<em>l’orecchio assoluto</em>). Nella musica viva, invece, l’emozione nasce dalla funzione armonica.
        </p>

        <h3>Una nota isolata non ha emozione</h3>
        <p>
          La stessa nota <strong>Mi</strong> suona luminosa, calda e distesa in <strong>Do maggiore</strong> (perché lì svolge il ruolo di terza maggiore rilassata, <em>Mi</em>). Suona esattamente lo stesso <strong>Mi</strong> nella tonalità di <strong>Fa maggiore</strong>: all’improvviso arde di una tensione verso l’alto (perché è diventato la sensibile, <em>Ti</em>!).
        </p>

        <div class="article-highlight-box">
          <h4>Esperimento chiave: lo stesso Mi4 in due ruoli</h4>
          <p>Ascolta esattamente la stessa nota target <strong>Mi4</strong> due volte: prima dopo un accordo di Do maggiore (riposo tranquillo) e poi dopo un accordo di Fa maggiore (attrazione urgente):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ Mi4 in Do maggiore (Mi rilassato)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ Mi4 in Fa maggiore (sensibile Ti)</button>
          </div>
        </div>

        <p>
          Ecco perché Lauscher sviluppa <strong>l’ascolto funzionale (relativo)</strong>: non appena il tuo orecchio riconosce il <em>ruolo</em> di una nota o di un accordo dentro una tonalità, puoi trasferire subito quella sicurezza in tutte e 12 le tonalità!
        </p>
      </div>
    `,
    nl: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Luisterfilosofie</span>
        <h2>Waarom onderlinge relaties belangrijker zijn dan losse frequenties</h2>
        <p class="article-lead">
          Mensen denken vaak dat een “goed gehoor” betekent dat je bij het rinkelen van een koffiekopje meteen “Fis!” kunt roepen (het zogenoemde <em>absoluut gehoor</em>). In de muzikale praktijk komt emotie echter juist voort uit harmonische functie.
        </p>

        <h3>Een losse toon heeft nog geen emotie</h3>
        <p>
          Dezelfde noot <strong>E</strong> klinkt warm, helder en ontspannen in <strong>C-majeur</strong> (omdat hij daar de ontspannen grote terts <em>Mi</em> is). Speel je precies diezelfde <strong>E</strong> echter in <strong>F-majeur</strong>, dan klinkt hij plotseling vol drang naar boven (omdat hij nu de leidtoon <em>Ti</em> is!).
        </p>

        <div class="article-highlight-box">
          <h4>Aha-experiment: precies dezelfde E4 in twee rollen</h4>
          <p>Luister twee keer naar precies dezelfde doeltoon <strong>E4</strong> — eenmaal na een C-majeurakkoord (rustige aankomst) en eenmaal na een F-majeurakkoord (rusteloze spanning):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ E4 in C-majeur (ontspannen Mi)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ E4 in F-majeur (dringende Ti)</button>
          </div>
        </div>

        <p>
          Daarom bouwt Lauscher aan <strong>functioneel (relatief) luisteren</strong>: zodra je oor herkent welke <em>rol</em> een toon of akkoord in een toonsoort speelt, kun je dat gevoel meteen overbrengen naar alle 12 toonsoorten!
        </p>
      </div>
    `,
    da: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Baggrund og didaktik</span>
        <h2>Hvorfor sammenhænge betyder mere end rene frekvenser</h2>
        <p class="article-lead">
          Mange tror at et »godt gehør« betyder at man kan høre klirringen fra en kaffekop og straks råbe: »Det var en fis!« (såkalt <em>absolut gehør</em>). I virkeligheden fungerer musik helt anderledes.
        </p>

        <h3>Én tone alene har ingen følelse</h3>
        <p>
          Den samme tone <strong>E</strong> klinger varmt, strålende og afslappet i <strong>c-dur</strong> (fordi den der er den store terts, <em>Mi</em>). Spiller du derimod præcis den samme tone <strong>E</strong> i <strong>f-dur</strong>, bliver den pludselig fuld af spænding og dragning opad (fordi den der er ledetonen, <em>Ti</em>!).
        </p>

        <div class="article-highlight-box">
          <h4>Aha-eksperimentet: Præcis samme E4 i to roller</h4>
          <p>Hør præcis den samme måltone <strong>E4</strong> to gange – først efter en C-durakkord (ro og hvile) og derefter efter en F-durakkord (spænding):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ E4 i c-dur (afslappet Mi)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ E4 i f-dur (spændt Ti)</button>
          </div>
        </div>

        <p>
          Lige derfor træner Lauscher op det <strong>funktionelle (relative) gehøret</strong>: Når dit øre lærer hvilken <em>rolle</em> en tone eller akkord spiller i helheden, kan du tage med dig denne færdighed lige over i alle 12 tonearter!
        </p>
      </div>
    `,
    no: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Bakgrunn og didaktikk</span>
        <h2>Hvorfor sammenhenger betyr mer enn rene frekvenser</h2>
        <p class="article-lead">
          Mange tror at et «godt gehør» betyr at man kan høre klirringen fra en kaffekopp og straks rope: «Det var en fiss!» (såkalt <em>absolutt gehør</em>). I virkeligheten fungerer musikk helt annerledes.
        </p>

        <h3>Én tone alene har ingen følelse</h3>
        <p>
          Den samme tonen <strong>E</strong> klinger varmt, strålende og avslappet i <strong>C-dur</strong> (fordi den der er den store tersen, <em>Mi</em>). Spiller du derimot nøyaktig den samme tonen <strong>E</strong> i <strong>F-dur</strong>, blir den plutselig full av spenning og dragning oppover (fordi den der er ledetonen, <em>Ti</em>!).
        </p>

        <div class="article-highlight-box">
          <h4>Aha-eksperimentet: Nøyaktig samme E4 i to roller</h4>
          <p>Hør nøyaktig den samme måltonen <strong>E4</strong> to ganger – først etter en C-durakkord (ro og hvile) og deretter etter en F-durakkord (spenning):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ E4 i C-dur (avslappet Mi)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ E4 i F-dur (spent Ti)</button>
          </div>
        </div>

        <p>
          Nettopp derfor trener Lauscher opp det <strong>funksjonelle (relative) gehøret</strong>: Når øret ditt lærer hvilken <em>rolle</em> en tone eller akkord spiller i helheten, kan du ta med deg denne ferdigheten rett over i alle 12 tonearter!
        </p>
      </div>
    `,
    pl: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Filozofia słuchu</span>
        <h2>Dlaczego relacje znaczą więcej niż gołe herce</h2>
        <p class="article-lead">
          Często sądzi się, że „świetny słuch” polega na usłyszeniu brzęku filiżanki i zawołaniu: „Fis!” (tzw. <em>słuch absolutny</em>). Tymczasem w muzyce prawdziwe emocje rodzi funkcja dźwięku w tonacji.
        </p>

        <h3>Sam dźwięk nie ma emocji</h3>
        <p>
          Dokładnie ta sama nuta <strong>E</strong> brzmi ciepło, pogodnie i stabilnie w <strong>C-dur</strong> (ponieważ jest tam spokojną tercją wielką, <em>Mi</em>). Zagraj jednak to samo <strong>E</strong> w tonacji <strong>F-dur</strong> — i natychmiast zaczyna niespokojnie ciągnąć w górę (bo stało się ostrym dźwiękiem prowadzącym, <em>Ti</em>!).
        </p>

        <div class="article-highlight-box">
          <h4>Eksperyment „Eureka”: ta sama nuta E4 w dwóch rolach</h4>
          <p>Usłysz identyczny dźwięk docelowy <strong>E4</strong> dwukrotnie — najpierw po akordzie C-dur (spokój), a potem po akordzie F-dur (napięcie):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ E4 w C-dur (spokojne Mi)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ E4 w F-dur (napięte Ti)</button>
          </div>
        </div>

        <p>
          Dlatego Lauscher rozwija <strong>słuch funkcyjny (relatywny)</strong>: gdy tylko Twoje ucho zacznie rozpoznawać <em>rolę</em> każdego stopnia lub akordu w skali, od razu przeniesiesz tę umiejętność na wszystkie 12 tonacji!
        </p>
      </div>
    `,
    cs: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Souvislosti a didaktika</span>
        <h2>Proč jsou vztahy důležitější než frekvence</h2>
        <p class="article-lead">
          Mnozí si myslí, že „dobrý sluch“ znamená umět po cinknutí šálku hned říct: „To bylo Fis!“ (takzvaný <em>absolutní sluch</em>). Hudba ale ve skutečnosti funguje úplně jinak.
        </p>

        <h3>Samotný tón ještě nenese žádný pocit</h3>
        <p>
          Tentýž tón <strong>E</strong> zní v <strong>C dur</strong> teple, zářivě a uvolněně (protože je tam velkou tercií <em>Mi</em>). Když ale přesně totéž <strong>E</strong> zahraješ v <strong>F dur</strong>, zní najednou velmi napjatě a naléhavě (protože je tam citlivým tónem <em>Ti</em>!).
        </p>

        <div class="article-highlight-box">
          <h4>Aha-experiment: tentýž tón E4 ve dvou rolích</h4>
          <p>Poslechni si dvakrát přesně tentýž cílový tón <strong>E4</strong> – jednou po akordu C dur (klid) a jednou po akordu F dur (napětí):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ E4 v C dur (uvolněné Mi)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ E4 v F dur (napjaté Ti)</button>
          </div>
        </div>

        <p>
          Právě proto tady trénujeme <strong>funkční (relativní) sluch</strong>: tvé ucho se učí, jakou <em>roli</em> hraje tón nebo akord ve velkém celku – a tato schopnost funguje hned ve všech 12 tóninách!
        </p>
      </div>
    `,
    tr: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Dinleme felsefesi</span>
        <h2>İlişkiler neden mutlak frekanslardan daha önemlidir?</h2>
        <p class="article-lead">
          Çoğu zaman «müzik kulağı» denince bir fincanın çınlamasını duyup «Fa♯!» demek (<em>mutlak kulak</em>) akla gelir. Oysa canlı müzikte duyguyu doğuran şey armonik işlevdir.
        </p>

        <h3>Tek başına bir notanın duygusu yoktur</h3>
        <p>
          Aynı <strong>Mi</strong> notası <strong>Do majörde</strong> parlak, sıcak ve dingin tınlar (çünkü orada rahat bir büyük üçlü, yani <em>Mi</em> rolündedir). Birebir aynı <strong>Mi</strong> notasını <strong>Fa majör</strong> tonunda çal: bir anda yukarıya doğru yakıcı bir gerilim kazanır (çünkü artık yeden ses, yani <em>Ti</em> olmuştur!).
        </p>

        <div class="article-highlight-box">
          <h4>Anahtar deney: İki farklı rolde aynı Mi4</h4>
          <p>Aynı hedef <strong>Mi4</strong> notasını iki kez dinle: önce Do majör akorunun ardından (sakin dinginlik), sonra Fa majör akorunun ardından (acil çekim):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ Do majörde Mi4 (rahat Mi)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ Fa majörde Mi4 (yeden ses Ti)</button>
          </div>
        </div>

        <p>
          İşte bu yüzden Lauscher <strong>işlevsel (göreceli) işitmeyi</strong> geliştirir: kulağın bir notanın ya da akorun ton içindeki <em>rolünü</em> tanıdığı anda bu güveni 12 tonun tamamına anında aktarabilirsin!
        </p>
      </div>
    `,
    uk: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Філософія слуху</span>
        <h2>Чому зв’язки важать більше за голі частоти</h2>
        <p class="article-lead">
          Часто люди думають, ніби «гарний слух» — це коли ти чуєш дзенькіт кавової чашки й одразу вигукуєш: «Фа♯!» (так званий <em>абсолютний слух</em>). Проте в реальній музиці емоцію народжує саме гармонійна функція.
        </p>

        <h3>Сам по собі звук не має емоції</h3>
        <p>
          Та сама нота <strong>E (Мі)</strong> звучить тепло, світло й урівноважено всередині <strong>до мажору</strong> (адже там вона — спокійна велика терція, <em>Mi</em>). Та зіграй ту саму <strong>E</strong> у <strong>фа мажорі</strong> — і вона миттєво спалахне неспокійним поривом угору (бо тепер це гострий ввідний тон, <em>Ti</em>!).
        </p>

        <div class="article-highlight-box">
          <h4>Експеримент «Еврика»: та сама нота E4 у двох ролях</h4>
          <p>Почуй абсолютно однаковий цільовий звук <strong>E4</strong> двічі — спершу після тризвука до мажору (теплий спокій), а потім після фа мажору (неспокійне тяжіння):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ E4 у до мажорі (спокійна Mi)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ E4 у фа мажорі (напружена Ti)</button>
          </div>
        </div>

        <p>
          Саме тому Lauscher розвиває <strong>функціональний (відносний) слух</strong>: щойно твоє вухо починає впізнавати <em>роль</em> кожного звуку чи акорду всередині ладу, ти зможеш миттєво переносити це відчуття в усі 12 тональностей!
        </p>
      </div>
    `,
    ur: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">سننے کا فلسفہ</span>
        <h2>فریکوئنسی اعداد سے زیادہ سُروں کے رشتے کیوں اہم ہیں</h2>
        <p class="article-lead">
          لوگ اکثر سمجھتے ہیں کہ «تیز کان» کا مطلب چمچ گرنے کی آواز سن کر فوراً «F#!» کہہ دینا ہے (Absolute/Perfect Pitch)۔ مگر حقیقی موسیقی میں سارا جذباتی اثر ہارمونک کردار سے پیدا ہوتا ہے۔
        </p>

        <h3>تنہا سُر میں کوئی جذبات نہیں ہوتے</h3>
        <p>
          عین وہی نوٹ <strong>E</strong> جب <strong>C میجر</strong> میں آتا ہے تو گرم اور پرسکون لگتا ہے (کیونکہ وہاں وہ پرسکون میجر تھرڈ یعنی <em>Mi / شدھ گا</em> ہے)۔ مگر یہی <strong>E</strong> جب <strong>F میجر</strong> میں بجے تو اچانک اوپر کھنچنے کی تڑپ بن جاتا ہے (کیونکہ اب وہ لیڈنگ ٹون <em>Ti / شدھ نی</em> بن چکا ہے!)۔
        </p>

        <div class="article-highlight-box">
          <h4>حیرت انگیز تجربہ: ایک ہی E4 دو بالکل الگ کرداروں میں</h4>
          <p>ایک ہی مطلوبہ سُر <strong>E4</strong> دو بار سنیں — ایک بار C میجر کورڈ کے بعد (پرسکون ٹھہراؤ) اور ایک بار F میجر کورڈ کے بعد (بے چین کھنچاؤ):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ C میجر میں E4 (پرسکون Mi)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ F میجر میں E4 (بے تاب Ti)</button>
          </div>
        </div>

        <p>
          اسی لیے Lauscher <strong>نسبتی/عملی سماعت</strong> تعمیر کرتا ہے: جب کان یہ پہچان لے کہ کوئی سُر یا کورڈ کلید میں کیا <em>کردار</em> ادا کر رہا ہے، تو آپ تمام 12 کلیدوں میں فوراً مہارت حاصل کر لیتے ہیں!
        </p>
      </div>
    `,
    ar: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">فلسفة الاستماع</span>
        <h2>لماذا تهمّ العلاقات أكثر من الترددات الخام؟</h2>
        <p class="article-lead">
          يفترض الناس غالباً أن «الأذن الجيدة» تعني سماع رنين فنجان قهوة والصياح «فا دييز!» (ما يُعرف بـ <em>الأذن المطلقة</em>). لكن في الحياة الموسيقية الحقيقية، ينبع الإحساس من الوظيفة الهارمونية.
        </p>

        <h3>النغمة بلا سياق لا تحمل عاطفة</h3>
        <p>
          النغمة نفسها <strong>E</strong> تبدو دافئة ومشرقة وهادئة داخل <strong>دو الكبير</strong> (لأنها تؤدي هناك دور الثالثة الكبيرة المستقرة، <em>Mi</em>). لكن اعزف نغمة <strong>E</strong> نفسها بالضبط داخل <strong>فا الكبير</strong>، وستجدها فجأة تشتعل بتوق صاعد مُلحّ (لأنها أصبحت الآن النغمة الحساسة، <em>Ti</em>!).
        </p>

        <div class="article-highlight-box">
          <h4>تجربة «آها!»: نغمة E4 نفسها في دورين مختلفين</h4>
          <p>استمع إلى النغمة المستهدفة نفسها <strong>E4</strong> مرتين — مرة بعد تآلف دو الكبير (وصول هادئ) ومرة بعد تآلف فا الكبير (ميل قلق صاعد):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ E4 في دو الكبير (Mi مسترخٍ)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ E4 في فا الكبير (Ti مُلحّ)</button>
          </div>
        </div>

        <p>
          لهذا السبب يبني Lauscher <strong>الاستماع الوظيفي (النسبي)</strong>: ما إن تميّز أذنك <em>الدور</em> الذي تؤديه نغمة أو تآلف داخل سلم واحد، يمكنك نقل هذه الطلاقة فوراً إلى جميع السلالم الـ 12!
        </p>
      </div>
    `,
    sv: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Bakgrund & pedagogik</span>
        <h2>Varför samband är viktigare än frekvenser</h2>
        <p class="article-lead">
          Många tror att ett ”bra gehör” betyder att man direkt kan säga ”Det där var ett Fiss!” när en kaffekopp klirrar (så kallat <em>absolut gehör</em>). I själva verket fungerar musik helt annorlunda.
        </p>

        <h3>En ensam ton har ännu ingen känsla</h3>
        <p>
          Samma ton <strong>E</strong> låter varm, strålande och avslappnad i <strong>C-dur</strong> (för där är den den stora tersen <em>Mi</em>). Men spelar du exakt samma <strong>E</strong> i <strong>F-dur</strong> låter den plötsligt högspänd och pådrivande (för där är den ledtonen <em>Ti</em>!).
        </p>

        <div class="article-highlight-box">
          <h4>Aha-experimentet: samma ton E4 i två roller</h4>
          <p>Hör exakt samma målton <strong>E4</strong> två gånger, en gång efter ett C-durackord (vila) och en gång efter ett F-durackord (spänning):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ E4 i C-dur (avslappnat Mi)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ E4 i F-dur (spänt Ti)</button>
          </div>
        </div>

        <p>
          Just därför tränar vi här det <strong>funktionella (relativa) gehöret</strong>: örat lär sig vilken <em>roll</em> en ton eller ett ackord spelar i helheten, och den förmågan fungerar direkt i alla 12 tonarter!
        </p>
      </div>
    `,
    el: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Φιλοσοφία της ακρόασης</span>
        <h2>Γιατί οι σχέσεις μετρούν περισσότερο από τις σκέτες συχνότητες</h2>
        <p class="article-lead">
          Πολλοί πιστεύουν ότι «καλό αυτί» σημαίνει να ακούς ένα φλιτζάνι που χτυπά και να φωνάζεις «φα♯!» (η λεγόμενη <em>απόλυτη ακοή</em>). Στην αληθινή μουσική ζωή όμως το συναίσθημα έρχεται από την αρμονική λειτουργία.
        </p>

        <h3>Μια νότα μόνη της δεν έχει συναίσθημα</h3>
        <p>
          Η ίδια ακριβώς νότα <strong>μι</strong> ακούγεται ζεστή, φωτεινή και γαλήνια μέσα στη <strong>Ντο μείζονα</strong> (γιατί εκεί είναι η ήρεμη μεγάλη τρίτη, <em>Mi</em>). Αν όμως την παίξεις μέσα στη <strong>Φα μείζονα</strong>, ξαφνικά λαχταρά να ανέβει (γιατί τώρα είναι ο προσαγωγέας, <em>Ti</em>!).
        </p>

        <div class="article-highlight-box">
          <h4>Πείραμα: το ίδιο ακριβώς Μι4 σε δύο ρόλους</h4>
          <p>Άκου δύο φορές την ίδια νότα-στόχο <strong>Μι4</strong>: μία μετά από συγχορδία C (ήρεμη άφιξη) και μία μετά από συγχορδία F (ανήσυχη κλίση):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ Μι4 σε Ντο μείζονα (ήρεμο Mi)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ Μι4 σε Φα μείζονα (επίμονο Ti)</button>
          </div>
        </div>

        <p>
          Γι’ αυτό ο Lauscher χτίζει τη <strong>λειτουργική (σχετική) ακοή</strong>: μόλις το αυτί σου αναγνωρίζει ποιον <em>ρόλο</em> παίζει μια νότα ή μια συγχορδία μέσα στην τονικότητα, το μεταφέρεις αμέσως και στις 12 τονικότητες!
        </p>
      </div>
    `,
    fi: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Kuuntelun ajatus</span>
        <h2>Miksi suhteet ovat tärkeämpiä kuin pelkät taajuudet</h2>
        <p class="article-lead">
          Usein ajatellaan, että ”hyvä korva” kuulee kahvikupin kilahduksen ja huudahtaa ”Fis!” (niin sanottu <em>absoluuttinen sävelkorva</em>). Todellisessa musiikissa tunne syntyy kuitenkin harmonisesta tehtävästä.
        </p>

        <h3>Yksittäisellä sävelellä ei ole tunnetta</h3>
        <p>
          Täsmälleen sama sävel <strong>E</strong> kuulostaa <strong>C-duurissa</strong> lämpimältä, kirkkaalta ja levolliselta (koska se on siinä rauhallinen suuri terssi, <em>Mi</em>). Soita sama <strong>E</strong> <strong>F-duurissa</strong>, niin se yhtäkkiä kaipaa kiihkeästi ylöspäin (koska se on nyt johtosävel, <em>Ti</em>!).
        </p>

        <div class="article-highlight-box">
          <h4>Ahaa-koe: täsmälleen sama E4 kahdessa tehtävässä</h4>
          <p>Kuuntele täsmälleen sama sävel <strong>E4</strong> kahdesti – ensin C-duurisoinnun jälkeen (rauhassa perillä) ja sitten F-duurisoinnun jälkeen (levottomasti nojaten):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ E4 C-duurissa (rauhallinen Mi)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ E4 F-duurissa (kiirehtivä Ti)</button>
          </div>
        </div>

        <p>
          Siksi Lauscher rakentaa <strong>funktionaalista (suhteellista) kuuntelua</strong>: kun korvasi tunnistaa, mikä <em>tehtävä</em> sävelellä tai soinnulla on sävellajissa, voit siirtää taidon heti kaikkiin 12 sävellajiin!
        </p>
      </div>
    `,
    pt: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Filosofia da escuta</span>
        <h2>Por que as relações importam mais que frequências isoladas</h2>
        <p class="article-lead">
          Muita gente acha que ter “bom ouvido” é ouvir uma xícara tilintar e gritar “Fá♯!” (o chamado <em>ouvido absoluto</em>). Na vida musical de verdade, a emoção vem da função harmônica.
        </p>

        <h3>Uma nota sozinha não tem emoção</h3>
        <p>
          A mesma nota <strong>Mi</strong> soa quente, clara e serena em <strong>Dó maior</strong> (porque ali é a terça maior relaxada, <em>Mi</em>). Toque exatamente o mesmo <strong>Mi</strong> em <strong>Fá maior</strong>, e de repente ele anseia por subir (porque agora é a sensível, <em>Ti</em>!).
        </p>

        <div class="article-highlight-box">
          <h4>Experimento: exatamente o mesmo E4 em dois papéis</h4>
          <p>Ouça a mesma nota <strong>E4</strong> duas vezes: primeiro depois de um acorde de Dó maior (chegada calma) e depois de um acorde de Fá maior (inclinação inquieta):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ E4 em Dó maior (Mi relaxado)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ E4 em Fá maior (Ti urgente)</button>
          </div>
        </div>

        <p>
          Por isso o Lauscher desenvolve a <strong>escuta funcional (relativa)</strong>: quando o ouvido reconhece o <em>papel</em> de uma nota ou de um acorde na tonalidade, você leva essa habilidade na hora para as 12 tonalidades!
        </p>
      </div>
    `,
    ja: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">聴き方の考え方</span>
        <h2>音の関係が、周波数より大切なわけ</h2>
        <p class="article-lead">
          「耳がいい」というと、カップの当たる音を聴いて「F♯！」と言える力（<em>絶対音感</em>）を思い浮かべる人が多いかもしれません。日本では、とくによく話題になります。でも実際の音楽で心を動かすのは、音の働きです。
        </p>

        <h3>1つの音だけでは、感情は生まれない</h3>
        <p>
          まったく同じ<strong>E</strong>が、<strong>ハ長調</strong>では温かく、明るく、落ち着いて聞こえます（ゆったりした第3音<em>ミ</em>だからです）。ところが同じ<strong>E</strong>を<strong>ヘ長調</strong>で弾くと、急に上へ進みたくて落ち着かなくなります（今度は導音<em>シ</em>だからです！）。
        </p>

        <div class="article-highlight-box">
          <h4>発見の実験：まったく同じE4、2つの役割</h4>
          <p>まったく同じ<strong>E4</strong>を2回聴きます。1回目はCメジャーのコードのあと（落ち着いた到着）、2回目はFメジャーのコードのあと（落ち着かない引力）です：</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ ハ長調のE4（落ち着いたミ）</button>
            <button class="btn-tool" data-play-custom="context-f">▶ ヘ長調のE4（引っぱられるシ）</button>
          </div>
        </div>

        <p>
          だからLauscherは、<strong>相対音感（音の働きを聴く力）</strong>を育てます。調の中で音やコードがどんな<em>役割</em>をもつかがわかれば、その力を12の調すべてで、すぐに使えます！
        </p>
      </div>
    `,
    ko: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">배경과 교육 방법</span>
        <h2>왜 주파수보다 관계가 더 중요할까요?</h2>
        <p class="article-lead">
          ‘귀가 좋다’는 말을, 커피잔이 달그락거리는 소리를 듣고 바로 “방금 F♯이었어!” 하고 말하는 것(이른바 <em>절대음감</em>)으로 생각하는 사람이 많아요. 하지만 음악은 사실 전혀 다르게 움직여요.
        </p>

        <h3>음 하나만으로는 아직 느낌이 없어요</h3>
        <p>
          같은 음 <strong>E</strong>도 <strong>다장조</strong>에서는 따뜻하고 환하고 편안해요. 거기서는 3음 <em>미</em>이기 때문이에요. 그런데 똑같은 <strong>E</strong>를 <strong>바장조</strong>에서 연주하면 갑자기 팽팽하게 앞으로 끌려요. 거기서는 이끎음 <em>시</em>이기 때문이에요!
        </p>

        <div class="article-highlight-box">
          <h4>아하! 실험: 같은 음 E4의 두 가지 역할</h4>
          <p>똑같은 목표 음 <strong>E4</strong>를 두 번 들어 보세요. 한 번은 C 메이저 코드 다음에(편안함), 한 번은 F 메이저 코드 다음에(긴장):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ 다장조의 E4 (편안한 미)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ 바장조의 E4 (팽팽한 시)</button>
          </div>
        </div>

        <p>
          그래서 여기서는 <strong>기능으로 듣는 상대음감</strong>을 연습해요. 음이나 화음이 전체에서 어떤 <em>역할</em>을 하는지 귀가 배워요. 이 힘은 바로 12개 조 모두에서 통해요. 한국의 음악 수업에서 계이름(이동도법)으로 노래하는 것도 같은 생각이에요!
        </p>
      </div>
    `,
    hu: `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Háttér és didaktika</span>
        <h2>Miért fontosabbak a viszonyok a frekvenciáknál</h2>
        <p class="article-lead">
          Sokan azt hiszik, a „jó hallás” azt jelenti, hogy egy csésze csörrenésekor azonnal rávágjuk: „Ez egy Fisz volt!” (ez az úgynevezett <em>abszolút hallás</em>). Valójában azonban a zene egészen másként működik.
        </p>

        <h3>Egyetlen hangnak még nincs érzése</h3>
        <p>
          Ugyanaz az <strong>E</strong> hang <strong>C-dúrban</strong> meleg, ragyogó és nyugodt (mert ott a nagy terc, a <em>mi</em>). Ha viszont pontosan ugyanezt az <strong>E</strong> hangot <strong>F-dúrban</strong> játsszuk, hirtelen feszült és sürgető lesz (mert ott ő a vezetőhang, a <em>ti</em>!).
        </p>

        <div class="article-highlight-box">
          <h4>Az ahakísérlet: ugyanaz az E4 két szerepben</h4>
          <p>Hallgasd meg kétszer pontosan ugyanazt a célhangot, az <strong>E4</strong>-et – egyszer C-dúr akkord után (nyugalom), egyszer F-dúr akkord után (feszültség):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ E4 C-dúrban (nyugodt mi)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ E4 F-dúrban (feszült ti)</button>
          </div>
        </div>

        <p>
          Éppen ezért gyakoroljuk itt a <strong>funkciós (relatív) hallást</strong>: a füled megtanulja, milyen <em>szerepet</em> játszik egy hang vagy akkord az egészben – és ez a képesség azonnal mind a 12 hangnemben működik!
        </p>
      </div>
    `
  }))
});
