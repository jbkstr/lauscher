// Lauscher • Wissen – articles/07-gravity
"use strict";

registerArticle({
  id: "art-gravity",
  icon: "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 4v7a6 6 0 0 0 12 0V4\"/><line x1=\"4\" y1=\"4\" x2=\"8\" y2=\"4\"/><line x1=\"16\" y1=\"4\" x2=\"20\" y2=\"4\"/><line x1=\"6\" y1=\"8\" x2=\"8\" y2=\"8\"/><line x1=\"16\" y1=\"8\" x2=\"18\" y2=\"8\"/></svg>",
  badgeClass: "badge-sage",
  title: text({
    "de": "Magnetismus im Ohr: Leitton & Tritonus",
    "en": "Musical Magnetism: Leading Tone & Tritone",
    "fr": "Magnétisme musical : Note sensible & Triton",
    "es": "Magnetismo musical: nota sensible y tritono",
    "it": "Magnetismo musicale: sensibile e tritono",
    "nl": "Magnetisme in het oor: leidtoon & tritonus",
    "da": "Ledetonen og spændingen i en tritonus",
    "no": "Magnetisme i øret: Ledetone og tritonus",
    "pl": "Muzyczny magnetyzm: dźwięk prowadzący i tryton",
    "cs": "Magnetismus v uchu: citlivý tón a tritón",
    "tr": "Müzikal mıknatıs: yeden ses ve triton",
    "uk": "Музичний магнетизм: ввідний тон і тритон",
    "ur": "موسیقی کی کشش: لیڈنگ ٹون اور ٹرائی ٹون",
    "ar": "المغناطيسية الموسيقية: النغمة الحساسة والترايتون",
    sv: "Magnetism i örat: ledton & tritonus",
    el: "Μουσικός μαγνητισμός: προσαγωγέας και τρίτονο",
    fi: "Musiikin vetovoima: johtosävel ja tritonus",
    pt: "Magnetismo musical: sensível e trítono",
    ja: "音楽の引力：導音とトライトーン",
    ko: "귓속의 자석: 이끎음과 트라이톤",
    hu: "Mágnesesség a fülben: vezetőhang és tritónusz"
  }),
  subtitle: text({
    "de": "Wie zwei Halbtöne unser Gehirn nach Auflösung verlangen lassen",
    "en": "How two semitones make your brain crave resolution",
    "fr": "Comment deux demi-tons donnent à ton cerveau envie de se résoudre",
    "es": "Cómo dos semitonos hacen que tu cerebro quiera resolver",
    "it": "Come due semitoni fanno venire al cervello la voglia di risolvere",
    "nl": "Hoe twee halve tonen je brein laten verlangen naar oplossing",
    "da": "Lyt efter to halvtonetrin, når dominanten går til tonika",
    "no": "Hvordan to halvtoner får hjernen vår til å lengte etter oppløsning",
    "pl": "Jak dwa kroki półtonowe zmuszają mózg do wyczekiwania rozwiązania",
    "cs": "Jak dva půltóny probudí v našem mozku touhu po rozvodu",
    "tr": "İki yarım tonun beynimizde nasıl güçlü bir çözülme isteği yarattığı",
    "uk": "Як два кроки на півтон змушують мозок жадати розв’язання",
    "ur": "کیسے دو باریک آدھے قدم دماغ کو گھر لوٹنے کی تڑپ دیتے ہیں",
    "ar": "كيف يجعل نصفا نغمة دماغك يتوق بشدة إلى الحلّ",
    sv: "Så får två halvtoner hjärnan att längta efter upplösning",
    el: "Πώς δύο ημιτόνια κάνουν το μυαλό σου να λαχταρά τη λύση",
    fi: "Miten kaksi puolisävelaskelta saa aivosi kaipaamaan purkausta",
    pt: "Como dois semitons fazem seu cérebro pedir resolução",
    ja: "2つの半音が、解決を求めさせるわけ",
    ko: "반음 두 개가 어떻게 해결을 바라게 만들까요",
    hu: "Hogyan kelti fel két félhang az agyunkban az oldás vágyát"
  }),
  tag: text({
    "de": "Spannung & Auflösung",
    "en": "Tension & Release",
    "fr": "Tension & Détente",
    "es": "Tensión & distensión",
    "it": "Tensione & distensione",
    "nl": "Spanning & oplossing",
    "da": "Spænding og opløsning",
    "no": "Spenning og oppløsning",
    "pl": "Napięcie i rozwiązanie",
    "cs": "Napětí a rozvod",
    "tr": "Gerilim & çözülme",
    "uk": "Напруга й розв’язання",
    "ur": "تناؤ اور حل",
    "ar": "التوتر والانفراج",
    sv: "Spänning & upplösning",
    el: "Ένταση και λύση",
    fi: "Jännite ja purkaus",
    pt: "Tensão e resolução",
    ja: "緊張と解放",
    ko: "긴장과 해결",
    hu: "Feszültség és oldás"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Harmonische Schwerkraft</span>
        <h2>Warum zieht uns Musik magnetisch an?</h2>
        <p class="article-lead">
          Wenn wir Musik hören, nehmen wir Töne nicht isoliert wahr, sondern spüren Kräfte zwischen ihnen – fast wie Schwerkraft oder Magnetismus. Zwei Phänomene sind dafür hauptverantwortlich.
        </p>

        <h3>1. Der Leitton (7 → 1)</h3>
        <p>
          In einer Dur-Tonleiter liegt zwischen dem 7. Ton (in C-Dur das <strong>H</strong>) und dem oberen Grundton (<strong>C</strong>) nur ein einziger Halbtonschritt. Spielt man eine Tonleiter von C bis H und hält plötzlich an, rebelliert unser Ohr förmlich:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Tonleiter bis H (unaufgelöst!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Auflösung H → C hören</button>
        </div>

        <h3>2. Der Tritonus-Kollaps (V7 → I)</h3>
        <p>
          Noch stärker wird der Zug, wenn wir zur Dominante (G-Dur) die kleine Septime (das <strong>F</strong>) hinzufügen. Jetzt treffen im Akkord <strong>G7</strong> zwei Tasten aufeinander, die sich im Abstand eines <strong>Tritonus</strong> reiben:
        </p>
        <ul class="article-steps-list">
          <li>Das <strong>H</strong> (7. Stufe) will einen Halbton nach oben zum <strong>C</strong>.</li>
          <li>Das <strong>F</strong> (4. Stufe) will einen Halbton nach unten zum <strong>E</strong>.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Höre beide Töne isoliert im Kollaps nach innen:</h4>
          <p>Erst erklingen F und H gemeinsam (Spannung), dann fallen sie nach innen auf E und C (Erlösung):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Tritonus-Kollaps (F+H → E+C) anhören</button>
        </div>
      </div>
    `,
    en: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Harmonic Gravity</span>
        <h2>Why Does Music Pull Us Home Like Gravity?</h2>
        <p class="article-lead">
          When we listen to tonal music, we don’t hear pitches as isolated dots — we feel magnetic forces between them. Two tiny semitone mechanisms do most of the heavy lifting.
        </p>

        <h3>1. The Leading Tone (7 → 1)</h3>
        <p>
          In a major scale, just one single semitone separates the 7th degree (<strong>B</strong> in C Major) from the upper Tonic (<strong>C</strong>). Play a scale from C up to B and stop right there, and your ear practically demands the final note:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Scale Stopping on B (Unresolved!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Hear Resolution B → C</button>
        </div>

        <h3>2. The Tritone Collapse (V7 → I)</h3>
        <p>
          Add the minor 7th (<strong>F</strong>) to the Dominant chord (G Major) to form <strong>G7</strong>, and suddenly two notes clash across a <strong>tritone</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>B</strong> (7th degree) wants to pull up a semitone to <strong>C</strong>.</li>
          <li><strong>F</strong> (4th degree) wants to melt down a semitone to <strong>E</strong>.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Hear both guide tones collapse inward:</h4>
          <p>First F and B ring together in sharp tension, then they squeeze inward onto E and C (pure release):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Hear Tritone Collapse (F+B → E+C)</button>
        </div>
      </div>
    `,
    fr: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Gravité harmonique</span>
        <h2>Pourquoi la musique nous attire-t-elle vers la tonique comme un aimant ?</h2>
        <p class="article-lead">
          En écoutant de la musique tonale, nous n’entendons pas des points isolés — nous ressentons de véritables forces d’attraction. Deux minuscules mécanismes d’un demi-ton expliquent presque tout.
        </p>

        <h3>1. La note sensible (7 → 1)</h3>
        <p>
          Dans une gamme majeure, un seul demi-ton sépare le 7e degré (<strong>Si</strong> en Do majeur) de la Tonique aiguë (<strong>Do</strong>). Joue la gamme de Do jusqu’au Si et arrête-toi là : ton oreille réclame littéralement la note finale :
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Gamme arrêtée sur Si (Irrésolu !)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Écouter la résolution Si → Do</button>
        </div>

        <h3>2. Le pincement du triton (V7 → I)</h3>
        <p>
          Ajoute la septième mineure (<strong>Fa</strong>) à l’accord de Dominante (Sol majeur) pour obtenir <strong>Sol7</strong> : soudain deux notes s’affrontent à distance de <strong>triton</strong> :
        </p>
        <ul class="article-steps-list">
          <li><strong>Si</strong> (7e degré) veut monter d’un demi-ton vers <strong>Do</strong>.</li>
          <li><strong>Fa</strong> (4e degré) veut fondre d’un demi-ton vers <strong>Mi</strong>.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Écouter les deux notes guides converger vers l’intérieur :</h4>
          <p>D’abord Fa et Si vibrent ensemble dans une tension vive, puis ils se resserrent sur Mi et Do (détente pure) :</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Résolution du triton (Fa+Si → Mi+Do)</button>
        </div>
      </div>
    `,
    es: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Gravedad armónica</span>
        <h2>¿Por qué la música nos atrae hacia la tónica como un imán?</h2>
        <p class="article-lead">
          Al escuchar música tonal no oímos puntos aislados: sentimos auténticas fuerzas de atracción. Dos minúsculos mecanismos de un semitono lo explican casi todo.
        </p>

        <h3>1. La nota sensible (7 → 1)</h3>
        <p>
          En una escala mayor, un solo semitono separa el 7.º grado (<strong>Si</strong> en Do mayor) de la tónica aguda (<strong>Do</strong>). Toca la escala de Do hasta el Si y detente ahí: tu oído reclama literalmente la nota final:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Escala detenida en Si (¡sin resolver!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Escuchar la resolución Si → Do</button>
        </div>

        <h3>2. El pellizco del tritono (V7 → I)</h3>
        <p>
          Añade la séptima menor (<strong>Fa</strong>) al acorde de dominante (Sol mayor) para obtener <strong>Sol7</strong>: de repente dos notas se enfrentan a distancia de <strong>tritono</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>Si</strong> (7.º grado) quiere subir un semitono hacia <strong>Do</strong>.</li>
          <li><strong>Fa</strong> (4.º grado) quiere bajar un semitono hacia <strong>Mi</strong>.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Escuchar cómo las dos notas guía convergen hacia dentro:</h4>
          <p>Primero Fa y Si vibran juntas en una tensión viva, y luego se cierran sobre Mi y Do (relajación pura):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Resolución del tritono (Fa+Si → Mi+Do)</button>
        </div>
      </div>
    `,
    it: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Gravità armonica</span>
        <h2>Perché la musica ci attira verso la tonica come una calamita?</h2>
        <p class="article-lead">
          Quando ascoltiamo musica tonale non udiamo punti isolati: avvertiamo vere e proprie forze di attrazione. Due minuscoli meccanismi di un semitono spiegano quasi tutto.
        </p>

        <h3>1. La sensibile (7 → 1)</h3>
        <p>
          In una scala maggiore, un solo semitono separa il 7° grado (<strong>Si</strong> in Do maggiore) dalla tonica acuta (<strong>Do</strong>). Suona la scala di Do fino al Si e fermati lì: il tuo orecchio reclama letteralmente la nota finale:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Scala ferma sul Si (irrisolta!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Ascolta la risoluzione Si → Do</button>
        </div>

        <h3>2. La morsa del tritono (V7 → I)</h3>
        <p>
          Aggiungi la settima minore (<strong>Fa</strong>) all’accordo di dominante (Sol maggiore) per ottenere <strong>G7</strong>: all’improvviso due note si fronteggiano a distanza di <strong>tritono</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>Si</strong> (7° grado) vuole salire di un semitono verso <strong>Do</strong>.</li>
          <li><strong>Fa</strong> (4° grado) vuole scendere di un semitono verso <strong>Mi</strong>.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Ascolta come le due note guida convergono verso l’interno:</h4>
          <p>Prima Fa e Si vibrano insieme in una tensione viva, poi si richiudono su Mi e Do (distensione pura):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Risoluzione del tritono (Fa+Si → Mi+Do)</button>
        </div>
      </div>
    `,
    nl: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Harmonische zwaartekracht</span>
        <h2>Waarom trekt muziek ons aan als een magneet?</h2>
        <p class="article-lead">
          Wanneer we naar muziek luisteren, horen we tonen niet los van elkaar, maar voelen we krachten tussen hen – bijna als zwaartekracht of magnetisme. Twee kleine halve-toonmechanismen zijn daar vooral verantwoordelijk voor.
        </p>

        <h3>1. De leidtoon (7 → 1)</h3>
        <p>
          In een majeurtoonladder zit er tussen de 7e trap (in C majeur de <strong>B</strong>) en de bovenste grondtoon (<strong>C</strong>) maar één halve toonafstand. Speel je een toonladder van C tot B en stop je plotseling, dan vraagt je oor bijna dwingend om die laatste noot:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Toonladder tot B (onopgelost!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Oplossing B → C beluisteren</button>
        </div>

        <h3>2. Het inklappen van de tritonus (V7 → I)</h3>
        <p>
          Voeg de kleine septiem (de <strong>F</strong>) toe aan het dominantakkoord (G majeur) om <strong>G7</strong> te maken, en ineens schuren twee tonen tegen elkaar op een afstand van een <strong>tritonus</strong>:
        </p>
        <ul class="article-steps-list">
          <li>De <strong>B</strong> (7e trap) wil een halve toon omhoog naar de <strong>C</strong>.</li>
          <li>De <strong>F</strong> (4e trap) wil een halve toon omlaag naar de <strong>E</strong>.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Luister hoe beide tonen naar binnen toe inklappen:</h4>
          <p>Eerst klinken F en B samen (spanning), daarna vallen ze naar binnen op E en C (pure ontspanning):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Tritonus-inklapping (F+B → E+C) beluisteren</button>
        </div>
      </div>
    `,
    da: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Harmonisk tyngdekraft</span>
        <h2>Hvorfor trækker musik os mod sig som en magnet?</h2>
        <p class="article-lead">
          Forestil dig, at en melodi standser lige før den sidste tone. Hvilken tone får du lyst til at synge? I dur og mol kan du ofte høre, hvor en tone er på vej hen. Her prøver vi det først med en enkelt tone og dernæst med to stemmer i en akkord.
        </p>

        <h3>1. Ledetonen (7 → 1)</h3>
        <p>
          Fra 7. trin i durskalaen til grundtonen i næste oktav er der kun en halvtone. I c-dur går du fra <strong>H</strong> til <strong>C</strong>. Syng skalaen fra C op til H, og hold en pause. Kan du høre den sidste tone for dig?
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Skala til H (uopløst!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Hør opløsning H → C</button>
        </div>

        <h3>2. Sådan opløses en tritonus (V7 → I)</h3>
        <p>
          Tilføj tonen <strong>F</strong> til dominantakkorden i c-dur. Nu hører du <strong>G7</strong>. Mellem H og F er der seks halvtoner, en <strong>tritonus</strong>. Følg én stemme ad gangen, når G7 går til C.
        </p>
        <ul class="article-steps-list">
          <li>Syng <strong>H</strong> en halvtone op til <strong>C</strong>.</li>
          <li>Syng derefter <strong>F</strong> en halvtone ned til <strong>E</strong>.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Hør begge toner isoleret idet de falder indover:</h4>
          <p>Først klinger F og H sammen (skarp spænding), derefter falder de indover mod E og C (ren forløsning):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Hør tritonuskollaps (F+H → E+C)</button>
        </div>
      </div>
    `,
    no: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Harmonisk tyngdekraft</span>
        <h2>Hvorfor trekker musikk oss mot seg som en magnet?</h2>
        <p class="article-lead">
          Når vi lytter til tonal musikk, oppfatter vi ikke toner isolert, men kjenner krefter mellom dem – nesten som tyngdekraft eller magnetisme. To fenomener står for det meste av denne kraften.
        </p>

        <h3>1. Ledetonen (7 → 1)</h3>
        <p>
          I en durskala ligger det bare ett eneste halvtonetrinn mellom den 7. tonen (i C-dur er det <strong>H</strong>) og den øvre grunntonen (<strong>C</strong>). Spiller du en skala fra C opp til H og stopper brått, protesterer øret nærmest av seg selv:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Skala til H (uoppløst!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Hør oppløsning H → C</button>
        </div>

        <h3>2. Tritonuskollapsen (V7 → I)</h3>
        <p>
          Enda sterkere blir dragningen når vi legger til den lille septimen (<strong>F</strong>) på dominanten (G-dur). Nå møtes to tangenter i akkorden <strong>G7</strong> som gnisser mot hverandre i avstanden til en <strong>tritonus</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>H</strong> (7. trinn) vil en halvtone opp til <strong>C</strong>.</li>
          <li><strong>F</strong> (4. trinn) vil en halvtone ned til <strong>E</strong>.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Hør begge tonene isolert idet de faller innover:</h4>
          <p>Først klinger F og H sammen (skarp spenning), deretter faller de innover mot E og C (ren forløsning):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Hør tritonuskollaps (F+H → E+C)</button>
        </div>
      </div>
    `,
    pl: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Grawitacja harmoniczna</span>
        <h2>Dlaczego muzyka ciągnie nas do domu niczym magnes?</h2>
        <p class="article-lead">
          Słuchając muzyki tonalnej, nie odbieramy nut jako pojedynczych punktów, lecz czujemy siły przyciągania między nimi. Główną pracę wykonują dwa drobne mechanizmy półtonowe.
        </p>

        <h3>1. Dźwięk prowadzący (VII → I)</h3>
        <p>
          W gamie durowej między VII stopniem (<strong>H</strong> w C-dur) a górną toniką (<strong>C</strong>) jest tylko jeden półton. Zagraj gamę od C do H i zatrzymaj się — ucho niemal fizycznie domaga się ostatniego kroku:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Skala zatrzymana na H (niedokończona!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Posłuchaj rozwiązania H → C</button>
        </div>

        <h3>2. Rozwiązanie trytonu (V7 → I)</h3>
        <p>
          Dodaj septymę małą (<strong>F</strong>) do dominanty (G-dur) — powstaje <strong>G7</strong>, w którym dwa dźwięki tworzą pełen napięcia <strong>tryton</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>H</strong> (VII stopień) ciśnie o półton w górę do <strong>C</strong>.</li>
          <li><strong>F</strong> (IV stopień) opada o półton w dół do <strong>E</strong>.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Usłysz, jak oba niestabilne dźwięki zamykają się do środka:</h4>
          <p>Najpierw F i H iskrzą razem w ostrym tarciu, po czym nieuchronnie schodzą się do E i C (czysty spokój):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Posłuchaj rozwiązania trytonu (F+H → E+C)</button>
        </div>
      </div>
    `,
    cs: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Harmonická gravitace</span>
        <h2>Proč nás hudba přitahuje jako magnet?</h2>
        <p class="article-lead">
          Když posloucháme hudbu, nevnímáme tóny odděleně, ale cítíme mezi nimi síly – skoro jako gravitaci nebo magnetismus. Hlavně za to mohou dva jevy.
        </p>

        <h3>1. Citlivý tón (7 → 1)</h3>
        <p>
          V durové stupnici leží mezi 7. tónem (v C dur <strong>H</strong>) a horním základním tónem (<strong>C</strong>) jen jediný půltón. Když zahraješ stupnici od C po H a najednou se zastavíš, ucho se doslova vzbouří:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Stupnice po H (bez rozvodu!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Poslechnout rozvod H → C</button>
        </div>

        <h3>2. Sevření tritónu (V7 → I)</h3>
        <p>
          Tah ještě zesílí, když k dominantě (G dur) přidáme malou septimu (tón <strong>F</strong>). V akordu <strong>G7</strong> se teď setkají dva tóny, které se o sebe třou ve vzdálenosti <strong>tritónu</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>H</strong> (7. stupeň) chce o půltón nahoru na <strong>C</strong>.</li>
          <li><strong>F</strong> (4. stupeň) chce o půltón dolů na <strong>E</strong>.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Poslechni si jen tyto dva tóny, jak se sevřou dovnitř:</h4>
          <p>Nejdřív zní F a H společně (napětí), potom se rozvedou na E a C: F klesne, H stoupne (uvolnění):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Poslechnout sevření tritónu (F+H → E+C)</button>
        </div>
      </div>
    `,
    tr: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Armonik yerçekimi</span>
        <h2>Müzik bizi neden bir mıknatıs gibi toniğe çeker?</h2>
        <p class="article-lead">
          Tonal müzik dinlerken tek tek noktalar değil, gerçek çekim kuvvetleri duyarız. İki minik yarım ton mekanizması neredeyse her şeyi açıklar.
        </p>

        <h3>1. Yeden ses (7 → 1)</h3>
        <p>
          Majör dizide 7. dereceyi (Do majörde <strong>Si</strong>) üst tonikten (<strong>Do</strong>) yalnızca tek bir yarım ton ayırır. Do dizisini Si'ye kadar çal ve orada dur: kulağın son notayı resmen talep eder:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Si'de duran dizi (çözülmemiş!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Si → Do çözümünü dinle</button>
        </div>

        <h3>2. Triton kıskacı (V7 → I)</h3>
        <p>
          Dominant akoruna (Sol majör) küçük yediliyi (<strong>Fa</strong>) ekleyip <strong>G7</strong> elde ettiğinde birdenbire iki nota aralarında <strong>triton</strong> mesafesiyle karşı karşıya gelir:
        </p>
        <ul class="article-steps-list">
          <li><strong>Si</strong> (7. derece) bir yarım ton yükselerek <strong>Do</strong>'ya çıkmak ister.</li>
          <li><strong>Fa</strong> (4. derece) bir yarım ton inerek <strong>Mi</strong>'ye düşmek ister.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>İki yönlendirici sesin içe doğru nasıl kapandığını dinle:</h4>
          <p>Önce Fa ve Si canlı bir gerilimle birlikte titreşir, ardından Mi ve Do üzerinde kapanır (saf rahatlama):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Triton çözümü (Fa+Si → Mi+Do)</button>
        </div>
      </div>
    `,
    uk: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Гармонічна гравітація</span>
        <h2>Чому музика тягне нас додому, немов магніт?</h2>
        <p class="article-lead">
          Слухаючи тональну музику, ми сприймаємо звуки не як поодинокі крапки, а відчуваємо сили тяжіння між ними. Головну роботу виконують два крихітні півтонові механізми.
        </p>

        <h3>1. Ввідний тон (VII → I)</h3>
        <p>
          У мажорній гамі між VII ступенем (<strong>Сі / B</strong> у до мажорі) та верхньою тонікою (<strong>До / C</strong>) лежить усього один півтон. Зіграй гаму від C до B і зупинись — слух буквально вимагатиме останнього кроку:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Гама з зупинкою на B (незавершено!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Послухати розв’язання B → C</button>
        </div>

        <h3>2. Розв’язання тритона (V7 → I)</h3>
        <p>
          Додай малу септиму (<strong>F</strong>) до домінанти (соль мажор) — утвориться <strong>G7</strong>, де два звуки стикаються в напруженому <strong>тритоні</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>B</strong> (VII ступінь) рветься на півтон угору до <strong>C</strong>.</li>
          <li><strong>F</strong> (IV ступінь) плавно опускається на півтон униз до <strong>E</strong>.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Почуй, як обидва тяжіючі звуки сходяться всередину:</h4>
          <p>Спершу F і B дзвенять разом у гострій напрузі, а потім неминуче сходяться в E та C (чистий спокій):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Послухати стягування тритона (F+B → E+C)</button>
        </div>
      </div>
    `,
    ur: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">ہارمونک کششِ ثقل</span>
        <h2>موسیقی کششِ ثقل کی طرح گھر کیوں کھینچتی ہے؟</h2>
        <p class="article-lead">
          جب ہم موسیقی سنتے ہیں تو الگ الگ نقاط نہیں سنتے — بلکہ سُروں کے درمیان مقناطیسی قوت محسوس کرتے ہیں۔ دو چھوٹے سیمی ٹون نظام ساری کشش پیدا کرتے ہیں۔
        </p>

        <h3>1. لیڈنگ ٹون (7 → 1)</h3>
        <p>
          میجر اسکیل میں ساتویں درجے (C میجر میں <strong>B</strong>) اور بالائی ٹانک (<strong>C</strong>) کے درمیان صرف ایک سیمی ٹون کا فاصلہ ہوتا ہے۔ C سے B تک اسکیل بجا کر رک جائیں تو کان آخری نوٹ مانگے گا:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ B پر رکتا اسکیل (ادھورا!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ حل سنیں B → C</button>
        </div>

        <h3>2. ٹرائی ٹون کا ملاپ (V7 → I)</h3>
        <p>
          ڈومیننٹ کورڈ (G میجر) میں مائنر سیونتھ (<strong>F</strong>) شامل کر کے <strong>G7</strong> بنائیں تو دو نوٹ آپس میں <strong>ٹرائی ٹون</strong> پر ٹکراتے ہیں:
        </p>
        <ul class="article-steps-list">
          <li><strong>B</strong> (ساتواں درجہ) آدھا قدم اوپر <strong>C</strong> کی طرف کھنچنا چاہتا ہے۔</li>
          <li><strong>F</strong> (چوتھا درجہ) آدھا قدم نیچے <strong>E</strong> میں ڈھلنا چاہتا ہے۔</li>
        </ul>
        <div class="article-highlight-box">
          <h4>دونوں رہنما سُروں کو اندر سمٹتے سنیں:</h4>
          <p>پہلے F اور B تیز تناؤ میں گونجتے ہیں، پھر اندر E اور C پر آ کر سکون پا لیتے ہیں:</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ ٹرائی ٹون کا حل سنیں (F+B → E+C)</button>
        </div>
      </div>
    `,
    ar: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">الجاذبية الهارمونية</span>
        <h2>لماذا تجذبنا الموسيقى إلى البيت كالجاذبية؟</h2>
        <p class="article-lead">
          عندما نستمع إلى موسيقى نغمية، لا نسمع النغمات كنقاط معزولة — بل نشعر بقوى مغناطيسية بينها. وآليتان صغيرتان من أنصاف النغمات تقومان بمعظم هذا العمل السحري.
        </p>

        <h3>1. النغمة الحساسة (7 → 1)</h3>
        <p>
          في السلم الكبير، يفصل نصف نغمة واحد فقط الدرجة السابعة (<strong>B</strong> في دو الكبير) عن درجة القرار العلوية (<strong>C</strong>). اعزف سلماً من C صعوداً إلى B وتوقف هناك تماماً، وستجد أذنك تطالب بالنغمة الأخيرة بإلحاح:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ سلم يتوقف عند B (غير محلول!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ استمع للحلّ B → C</button>
        </div>

        <h3>2. انطباق الترايتون (V7 → I)</h3>
        <p>
          أضف السابعة الصغيرة (<strong>F</strong>) إلى تآلف الدرجة المسيطرة (صول كبير) لتكوّن <strong>G7</strong>، وفجأة تحتكّ نغمتان عبر مسافة <strong>ترايتون</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>B</strong> (الدرجة السابعة) تريد الصعود نصف خطوة إلى <strong>C</strong>.</li>
          <li><strong>F</strong> (الدرجة الرابعة) تريد الهبوط نصف خطوة إلى <strong>E</strong>.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>استمع للنغمتين الدليليتين وهما تنطبقان للداخل:</h4>
          <p>أولاً ترنّ F و B معاً في توتر حاد، ثم تنضغطان للداخل نحو E و C (انفراج نقي):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ استمع لانطباق الترايتون (F+B → E+C)</button>
        </div>
      </div>
    `,
    sv: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Harmonisk tyngdkraft</span>
        <h2>Varför drar musiken i oss som en magnet?</h2>
        <p class="article-lead">
          När vi hör musik uppfattar vi inte tonerna var för sig, utan vi känner krafter mellan dem, nästan som tyngdkraft eller magnetism. Två fenomen är de viktigaste orsakerna.
        </p>

        <h3>1. Ledtonen (7 → 1)</h3>
        <p>
          I en durskala är det bara en enda halvton mellan den sjunde tonen (i C-dur <strong>B</strong>) och den höga grundtonen (<strong>C</strong>). Spelar du en skala från C till B och plötsligt stannar gör örat rent av uppror:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Skala till B (oupplöst!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Lyssna på upplösningen B → C</button>
        </div>

        <h3>2. Tritonusens kollaps (V7 → I)</h3>
        <p>
          Draget blir ännu starkare när vi lägger till den lilla septiman (<strong>F</strong>) till dominanten (G-dur). Nu möts i ackordet <strong>G7</strong> två toner som skaver mot varandra på <strong>tritonusavstånd</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>B</strong> (7:e steget) vill en halvton uppåt till <strong>C</strong>.</li>
          <li><strong>F</strong> (4:e steget) vill en halvton nedåt till <strong>E</strong>.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Hör de två tonerna för sig när de faller inåt:</h4>
          <p>Först klingar F och B tillsammans (spänning), sedan faller de inåt till E och C (förlösning):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Lyssna på tritonusens kollaps (F+B → E+C)</button>
        </div>
      </div>
    `,
    el: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Αρμονική βαρύτητα</span>
        <h2>Γιατί η μουσική μάς τραβά στο σπίτι σαν βαρύτητα;</h2>
        <p class="article-lead">
          Όταν ακούμε τονική μουσική, δεν ακούμε τις νότες σαν απομονωμένες κουκκίδες. Νιώθουμε μαγνητικές δυνάμεις ανάμεσά τους. Τη μεγαλύτερη δουλειά την κάνουν δύο μικροί μηχανισμοί με ημιτόνια.
        </p>

        <h3>1. Ο προσαγωγέας (7 → 1)</h3>
        <p>
          Στη μείζονα κλίμακα μόλις ένα ημιτόνιο χωρίζει την 7η βαθμίδα (τη <strong>σι</strong> στη Ντο μείζονα) από την πάνω τονική (<strong>ντο</strong>). Αν παίξεις μια κλίμακα από ντο ως σι και σταματήσεις εκεί, το αυτί σου σχεδόν απαιτεί την τελευταία νότα:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Κλίμακα που σταματά στη σι (άλυτη!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Άκου τη λύση σι → ντο</button>
        </div>

        <h3>2. Το τρίτονο που κλείνει (V7 → I)</h3>
        <p>
          Πρόσθεσε στη συγχορδία της δεσπόζουσας (G) τη μικρή εβδόμη (<strong>φα</strong>) και γίνεται <strong>G7</strong>. Ξαφνικά δύο νότες συγκρούονται σε απόσταση <strong>τριτόνου</strong>:
        </p>
        <ul class="article-steps-list">
          <li>Η <strong>σι</strong> (7η βαθμίδα) θέλει να ανέβει ένα ημιτόνιο, στη <strong>ντο</strong>.</li>
          <li>Η <strong>φα</strong> (4η βαθμίδα) θέλει να λιώσει ένα ημιτόνιο πιο κάτω, στη <strong>μι</strong>.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Άκου και τις δύο νότες-οδηγούς να κλείνουν προς τα μέσα:</h4>
          <p>Πρώτα ηχούν μαζί φα και σι με έντονη τριβή και μετά κλείνουν στο μι και στο ντο (καθαρή λύση):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Άκου το τρίτονο που κλείνει (φα+σι → μι+ντο)</button>
        </div>
      </div>
    `,
    fi: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Harmonian painovoima</span>
        <h2>Miksi musiikki vetää meitä kotiin kuin painovoima?</h2>
        <p class="article-lead">
          Kun kuuntelemme tonaalista musiikkia, emme kuule säveliä irrallisina pisteinä – tunnemme niiden välillä magneettisia voimia. Suurimman työn tekee kaksi pientä puolisävelaskeleen mekanismia.
        </p>

        <h3>1. Johtosävel (7 → 1)</h3>
        <p>
          Duuriasteikossa 7. asteen (C-duurissa <strong>H</strong>) ja ylemmän toonikan (<strong>C</strong>) väli on vain yksi puolisävelaskel. Soita asteikkoa C:stä ylös H:hon ja pysähdy siihen, niin korvasi suorastaan vaatii viimeistä säveltä:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Asteikko pysähtyy H:hon (purkautumatta!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Kuuntele purkaus H → C</button>
        </div>

        <h3>2. Tritonuksen purkaus (V7 → I)</h3>
        <p>
          Lisää dominanttisointuun (G-duuri) pieni septimi (<strong>F</strong>), niin saat soinnun <strong>G7</strong>. Siinä kaksi säveltä hankaa <strong>tritonuksen</strong> päässä toisistaan:
        </p>
        <ul class="article-steps-list">
          <li><strong>H</strong> (7. aste) haluaa nousta puolisävelaskeleen <strong>C</strong>:hen.</li>
          <li><strong>F</strong> (4. aste) haluaa sulaa puolisävelaskeleen alas <strong>E</strong>:hen.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Kuuntele, miten molemmat johtavat sävelet painuvat sisäänpäin:</h4>
          <p>Ensin F ja H soivat yhdessä terävässä jännitteessä, sitten ne puristuvat sisäänpäin E:ksi ja C:ksi (pelkkä vapautus):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Kuuntele tritonuksen purkaus (F+H → E+C)</button>
        </div>
      </div>
    `,
    pt: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Gravidade harmônica</span>
        <h2>Por que a música nos puxa para casa como a gravidade?</h2>
        <p class="article-lead">
          Na música tonal, não ouvimos notas como pontos isolados: sentimos forças magnéticas entre elas. Dois pequenos mecanismos de semitom fazem quase todo o trabalho.
        </p>

        <h3>1. A sensível (7 → 1)</h3>
        <p>
          Na escala maior, só um semitom separa o 7º grau (<strong>Si</strong> em Dó maior) da tônica aguda (<strong>Dó</strong>). Toque a escala de Dó até Si, pare bem ali, e o ouvido praticamente exige a última nota:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Escala que para no Si (sem resolução!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Ouvir a resolução Si → Dó</button>
        </div>

        <h3>2. A resolução do trítono (V7 → I)</h3>
        <p>
          Acrescente a 7ª menor (<strong>Fá</strong>) ao acorde de dominante (Sol maior), formando <strong>G7</strong>, e de repente duas notas se chocam em um <strong>trítono</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>Si</strong> (7º grau) quer subir um semitom até <strong>Dó</strong>.</li>
          <li><strong>Fá</strong> (4º grau) quer descer um semitom até <strong>Mi</strong>.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Ouça as duas notas-guia fecharem para dentro:</h4>
          <p>Primeiro, Fá e Si soam juntas em forte tensão; depois, fecham-se sobre Mi e Dó (puro alívio):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Ouvir a resolução do trítono (Fá+Si → Mi+Dó)</button>
        </div>
      </div>
    `,
    ja: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">和声の引力</span>
        <h2>音楽はなぜ、引力のように家へ引き寄せる？</h2>
        <p class="article-lead">
          調のある音楽を聴くとき、音は孤立した点ではありません。音と音の間に、磁石のような力を感じます。その大部分は、2つの小さな半音の仕組みが受け持っています。
        </p>

        <h3>1. 導音（7 → 1）</h3>
        <p>
          長音階では、第7音（ハ長調の<strong>B</strong>）と上の主音（<strong>C</strong>）の間は、半音1つだけです。CからBまで音階を弾いて、そこで止まってみましょう。耳が、最後の音をほしがります：
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Bで止まる音階（解決しない！）</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ B → Cの解決を聴く</button>
        </div>

        <h3>2. トライトーンの解決（V7 → I）</h3>
        <p>
          ドミナントのコード（Gメジャー）に短7度（<strong>F</strong>）を加えると<strong>G7</strong>になり、2つの音が<strong>トライトーン</strong>でぶつかります：
        </p>
        <ul class="article-steps-list">
          <li><strong>B</strong>（第7音）は、半音上の<strong>C</strong>へ進もうとします。</li>
          <li><strong>F</strong>（第4音）は、半音下の<strong>E</strong>へ溶けようとします。</li>
        </ul>
        <div class="article-highlight-box">
          <h4>2つの導く音が、内側へ動くのを聴きましょう：</h4>
          <p>まずFとBが鋭い緊張の中で鳴り、そのあと互いに近づいて、EとCに落ち着きます（完全な解放）：</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ トライトーンの解決を聴く（F+B → E+C）</button>
        </div>
      </div>
    `,
    ko: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">화성의 중력</span>
        <h2>음악은 왜 자석처럼 우리를 끌어당길까요?</h2>
        <p class="article-lead">
          음악을 들을 때 우리는 음을 따로따로 듣지 않아요. 음과 음 사이의 힘을 느껴요. 마치 중력이나 자석 같아요. 주로 두 가지가 그 힘을 만들어요.
        </p>

        <h3>1. 이끎음 (7 → 1)</h3>
        <p>
          장음계에서 7음(다장조의 <strong>B</strong>, 계이름 시)과 그 위 으뜸음(<strong>C</strong>, 계이름 도) 사이는 겨우 반음 하나예요. 음계를 C에서 B까지 연주하고 갑자기 멈추면 귀가 가만히 있지 못해요:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ B까지만 음계 (해결 안 됨!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ 해결 B → C 듣기</button>
        </div>

        <h3>2. 안으로 모이는 트라이톤 (V7 → I)</h3>
        <p>
          딸림화음(G–B–D)에 단7도 음(<strong>F</strong>)을 더하면 끌어당기는 힘이 더 세져요. 이제 <strong>G7</strong> 안에서 두 음이 <strong>트라이톤</strong> 간격으로 부딪쳐요:
        </p>
        <ul class="article-steps-list">
          <li><strong>B</strong>(7음, 시)는 반음 위 <strong>C</strong>(도)로 가고 싶어 해요.</li>
          <li><strong>F</strong>(4음, 파)는 반음 아래 <strong>E</strong>(미)로 가고 싶어 해요.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>두 음만 따로, 안으로 모이는 소리를 들어 보세요:</h4>
          <p>먼저 F와 B가 함께 울리고(긴장), 그다음 안쪽의 E와 C로 모여요(해결):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ 트라이톤의 해결 (F+B → E+C) 듣기</button>
        </div>
      </div>
    `,
    hu: `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Harmóniai gravitáció</span>
        <h2>Miért vonz minket mágnesként a zene?</h2>
        <p class="article-lead">
          Amikor zenét hallgatunk, a hangokat nem elszigetelten észleljük, hanem erőket érzünk közöttük – szinte mint a gravitáció vagy a mágnesesség. Elsősorban két jelenség felelős ezért.
        </p>

        <h3>1. A vezetőhang (7 → 1)</h3>
        <p>
          A dúr skálában a 7. hang (C-dúrban a <strong>H</strong>) és a felső alaphang (<strong>C</strong>) között csak egyetlen félhanglépés van. Ha egy skálát C-től H-ig játszunk, és hirtelen megállunk, a fülünk szabályosan fellázad:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Skála H-ig (feloldatlanul!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Oldás: H → C</button>
        </div>

        <h3>2. A tritónusz összeomlása (V7 → I)</h3>
        <p>
          Még erősebb a vonzás, ha a dominánshoz (G-dúr) hozzátesszük a kis szeptimet (az <strong>F</strong> hangot). Ekkor a <strong>G7</strong> akkordban két olyan hang találkozik, amely egy <strong>tritónusz</strong> távolságában súrlódik:
        </p>
        <ul class="article-steps-list">
          <li>A <strong>H</strong> (VII. fok) egy félhanggal felfelé, a <strong>C</strong>-re akar lépni.</li>
          <li>Az <strong>F</strong> (IV. fok) egy félhanggal lefelé, az <strong>E</strong>-re akar lépni.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Hallgasd meg külön a két hangot, amint befelé omlanak:</h4>
          <p>Előbb F és H együtt szól (feszültség), aztán befelé, az E-re és a C-re esnek (feloldódás):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Tritónusz összeomlása (F+H → E+C)</button>
        </div>
      </div>
    `
  }))
});
