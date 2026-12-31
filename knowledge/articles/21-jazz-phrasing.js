// Lauscher • Wissen – Jazzphrasierung & Swing
"use strict";

registerArticle({
  id: "art-jazz-phrasing",
  icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V6l10-2v12"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/></svg>',
  badgeClass: "badge-peach",
  title: text({
    "de": "Jazzphrasierung und Swing",
    "en": "Jazz phrasing and swing",
    "fr": "Phrasé jazz et swing",
    "es": "Fraseo de jazz y swing",
    "it": "Fraseggio jazz e swing",
    "nl": "Jazzfrasering en swing",
    "da": "Jazzfrasering og swing",
    "no": "Jazzfrasering og swing",
    "pl": "Frazowanie jazzowe i swing",
    "cs": "Jazzové frázování a swing",
    "tr": "Caz cümleleme ve swing",
    "uk": "Джазове фразування та свінг",
    "ur": "جاز فریزنگ اور سوئنگ",
    "ar": "صياغة الجاز والسوينغ",
    sv: "Jazzfrasering och swing",
    el: "Φρασεολογία της τζαζ και swing",
    fi: "Jazzfraseeraus ja swing",
    pt: "Fraseado de jazz e swing",
    ja: "ジャズのフレージングとスウィング",
    ko: "재즈 프레이징과 스윙",
    hu: "Jazzfrazeálás és swing"
  }),
  subtitle: text({
    "de": "Akkordtöne, Annäherungen, Synkopen und gerade vs. geswingte Achtel",
    "en": "Chord tones, chromatic approaches, syncopation and straight vs. swung eighths",
    "fr": "Notes d’accord, approches chromatiques, syncopes et croches binaires vs swing",
    "es": "Notas del acorde, aproximaciones cromáticas, síncopas y corcheas rectas frente a swing",
    "it": "Note dell’accordo, approcci cromatici, sincopi e crome dritte vs swing",
    "nl": "Akkoordtonen, chromatische naderingen, syncopen en rechte vs. geswingde achtsten",
    "da": "Akkordtoner, tilnærmelsestoner, synkoper og lige og swingende ottendedele",
    "no": "Akkordtoner, tilnærmingstoner, synkoper og rette vs. swing-åttendedeler",
    "pl": "Dźwięki akordu, podejścia chromatyczne, synkopy oraz ósemki równe i swingowe",
    "cs": "Akordické tóny, přibližovací tóny, synkopy a rovné vs. swingové osminy",
    "tr": "Akor sesleri, kromatik yaklaşımlar, senkop ve düz ile swing sekizlikler",
    "uk": "Акордові звуки, хроматичні підходи, синкопи та рівні й свінгові восьмі",
    "ur": "کورڈ کے سُر، کرومیٹک اپروچ، سنکوپیشن اور سیدھی بمقابلہ سوئنگ آٹھویں نوٹس",
    "ar": "نغمات الكورد، الاقتراب الكروماتي، التسنكُب، والثمانيات المستقيمة مقابل السوينغ",
    sv: "Ackordtoner, kromatiska ledtoner, synkoper och raka eller swingade åttondelar",
    el: "Νότες της συγχορδίας, χρωματικές προσεγγίσεις, συγκοπές και ίσια ή swing όγδοα",
    fi: "Sointusävelet, kromaattiset lähestymiset, synkoopit sekä suorat ja kolmimuunteiset kahdeksasosat",
    pt: "Notas do acorde, aproximações cromáticas, síncopes e colcheias retas ou com swing",
    ja: "コードの音、半音のアプローチ、シンコペーション、イーブンとスウィングの8分音符",
    ko: "코드톤, 어프로치, 당김음, 스트레이트와 스윙 8분음표",
    hu: "Akkordhangok, megközelítések, szinkópák, egyenes és swingelt nyolcadok"
  }),
  tag: text({
    "de": "Jazz & Melodie",
    "en": "Jazz & melody",
    "fr": "Jazz & mélodie",
    "es": "Jazz y melodía",
    "it": "Jazz e melodia",
    "nl": "Jazz & melodie",
    "da": "Jazz & melodi",
    "no": "Jazz & melodi",
    "pl": "Jazz i melodia",
    "cs": "Jazz a melodie",
    "tr": "Caz ve melodi",
    "uk": "Джаз і мелодія",
    "ur": "جاز اور دھن",
    "ar": "الجاز واللحن",
    sv: "Jazz & melodi",
    el: "Τζαζ και μελωδία",
    fi: "Jazz ja melodia",
    pt: "Jazz e melodia",
    ja: "ジャズとメロディ",
    ko: "재즈와 멜로디",
    hu: "Jazz és dallam"
  }),
  render: articleBody(html({
    de: `
      <div class="article-body">
        <h2>Akkordtöne und Zieltöne</h2>
        <p class="article-lead">Eine Jazzmelodie wandert selten ziellos durch die Tonleiter. Sie steuert hörbare Ankerpunkte des Akkords an – vor allem Terz und Septime. Wenn ein Motiv über Cmaj7 auf der großen Septime H landet, hörst du sofort die typische Jazzfarbe.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Motiv über Cmaj7 (Zielton H)</button>
          <p>Starte beim Hören auf den ersten Ton und prüfe, auf welchem Akkordton die Phrase ruht.</p>
        </div>
        <h3>Chromatische Annäherungstöne und Synkopen</h3>
        <p>Um einen Zielton spannender zu erreichen, schiebt man oft einen leiterfremden Ton einen Halbton darunter oder darüber davor – zum Beispiel Fis vor G oder Es vor E. Gleichzeitig setzen Jazzphrasen Akzente gern auf leichte Taktteile („und“-Zählzeiten) und binden sie über den nächsten Schlag. Solche Synkopen geben der Linie Vorwärtsdrang.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Synkope und chromatische Annäherung</button>
        <h3>Phrasierung über ii–V–I</h3>
        <p>In der Verbindung Dm7 – G7 – Cmaj7 wechseln die Guide Tones (Terz und Septime) im Halbtonschritt: Das F (Septime von G7) fällt direkt auf das E (Terz von Cmaj7). Wenn du beim Diktat zuerst die Akkorde verfolgst, ergeben sich viele Zieltöne wie von selbst.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Gerade Phrase über ii–V–I</button>
        <h3>Gerade Achtel vs. Swing – gleiche Notation, anderes Spiel</h3>
        <p>Im Jazz werden Swing-Achtel fast immer als gewöhnliche, gerade Achtel notiert. Erst beim Spielen entsteht das typische Lang–Kurz-Gefühl innerhalb desselben Schlags. Pausen, Haltebögen, Taktgrenzen und die Begleitung behalten dabei ihre feste metrische Position.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Dieselbe Phrase: gerade</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Dieselbe Phrase: Swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Swing-Melodie allein</button>
          <p><strong>Wichtig für die Praxis:</strong> Das hier verwendete 2:1-Verhältnis (wie eine Triole aus Viertel und Achtel) ist eine vereinfachte Übevariante für das Gehörtraining. In echter Jazzmusik ist Swing kein starres Raster – je nach Tempo, Stil und Ausdruck fällt er leichter, entspannter oder schärfer aus. Im Diktat notierst du in beiden Fällen dieselben geschriebenen Achtel.</p>
        </div>
      </div>`,
    en: `
      <div class="article-body">
        <h2>Chord tones and target notes</h2>
        <p class="article-lead">A jazz line rarely wanders through the scale at random. It aims for audible anchor notes in the harmony — especially the third and seventh. When a motif over Cmaj7 lands on the major seventh B, you immediately hear that unmistakable jazz color.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Motif over Cmaj7 (target note B)</button>
          <p>Lock onto the starting note first, then notice which chord tone the phrase settles on.</p>
        </div>
        <h3>Chromatic approach tones and syncopation</h3>
        <p>To lead into a target tone with extra pull, players often place a non-diatonic note a semitone away right before it — such as F♯ leading to G, or E♭ leading to E. At the same time, jazz lines love placing accents on off-beats (“and” subdivisions) and tying them across the next beat. These syncopations give the melody forward momentum.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Syncopation and chromatic approach</button>
        <h3>Phrasing over ii–V–I</h3>
        <p>Across Dm7 – G7 – Cmaj7, guide tones connect by semitone: F (the seventh of G7) resolves smoothly down to E (the third of Cmaj7). Tracking the chord changes while taking dictation makes those target notes much easier to hear.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Straight phrase over ii–V–I</button>
        <h3>Straight vs. swung eighths — same notation, different feel</h3>
        <p>In jazz notation, swung eighth notes are almost always written as regular straight eighths. The characteristic long–short feel happens in performance within each beat, while rests, ties, barlines and the harmonic accompaniment stay metrically steady.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Same phrase: straight</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Same phrase: swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Swung melody alone</button>
          <p><strong>Practice note:</strong> The 2:1 ratio used here (like a triplet quarter plus eighth) is a simplified training model for ear training. In live jazz, swing is never a rigid grid — depending on tempo, style and phrasing it can feel lighter, deeper or straighter. In dictation, you write the exact same eighth notes either way.</p>
        </div>
      </div>`,
    fr: `
      <div class="article-body">
        <h2>Notes d’accord et notes cibles</h2>
        <p class="article-lead">Une ligne jazz erre rarement au hasard dans la gamme. Elle vise des points d’ancrage audibles de l’harmonie — surtout la tierce et la septième. Lorsqu’un motif sur Cmaj7 se pose sur la septième majeure B, on entend aussitôt la couleur typique du jazz.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Motif sur Cmaj7 (note cible B)</button>
          <p>Repère d’abord la note de départ, puis écoute sur quelle note d’accord la phrase se stabilise.</p>
        </div>
        <h3>Approches chromatiques et syncopes</h3>
        <p>Pour amener une note cible avec plus d’élan, on place souvent juste avant elle un demi-ton extérieur à la gamme — par exemple F♯ vers G ou E♭ vers E. En parallèle, les phrases jazz accentuent volontiers les contretemps (« et ») en les liant sur le temps suivant. Ces syncopes donnent de l’élan à la mélodie.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Syncope et approche chromatique</button>
        <h3>Phrasé sur ii–V–I</h3>
        <p>Sur Dm7 – G7 – Cmaj7, les notes guides s’enchaînent par demi-ton : le F (septième de G7) descend directement vers le E (tierce de Cmaj7). Suivre les accords pendant la dictée rend ces notes cibles beaucoup plus faciles à repérer.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Phrase binaire sur ii–V–I</button>
        <h3>Croches binaires vs swing — même notation, autre jeu</h3>
        <p>Dans les partitions jazz, les croches swing s’écrivent presque toujours comme de simples croches binaires. L’effet long–court naît à l’exécution à l’intérieur de chaque temps, tandis que les silences, liaisons, barres de mesure et accords d’accompagnement restent métronomiquement stables.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Même phrase : binaire</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Même phrase : swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Mélodie swing seule</button>
          <p><strong>Repère pratique :</strong> le rapport 2:1 utilisé ici (comme un triolet noire + croche) est une variante d’entraînement simplifiée. En situation réelle, le swing n’est jamais une grille figée : selon le tempo, le style et l’expression, il peut être plus léger, plus profond ou plus droit. En dictée, tu écris dans tous les cas les mêmes croches.</p>
        </div>
      </div>`,
    es: `
      <div class="article-body">
        <h2>Notas del acorde y notas objetivo</h2>
        <p class="article-lead">Una línea de jazz rara vez vaga al azar por la escala. Apunta a puntos de apoyo claros de la armonía, sobre todo la tercera y la séptima. Cuando un motivo sobre Cmaj7 aterriza en la séptima mayor B, oyes al instante ese color inconfundible del jazz.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Motivo sobre Cmaj7 (nota objetivo B)</button>
          <p>Fíjate primero en la nota inicial y luego escucha en qué nota del acorde reposa la frase.</p>
        </div>
        <h3>Aproximaciones cromáticas y síncopas</h3>
        <p>Para conducir con más empuje hacia una nota objetivo, suele colocarse justo antes un semitono ajeno a la escala, como F♯ hacia G o E♭ hacia E. Al mismo tiempo, las frases de jazz acentúan las partes débiles («y») y las ligan sobre el pulso siguiente. Estas síncopas dan impulso a la melodía.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Síncopa y aproximación cromática</button>
        <h3>Fraseo sobre ii–V–I</h3>
        <p>Sobre Dm7 – G7 – Cmaj7, las notas guía se enlazan por semitono: el F (séptima de G7) resuelve suavemente hacia el E (tercera de Cmaj7). Seguir los cambios armónicos durante el dictado hace mucho más fácil oír estas notas objetivo.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Frase recta sobre ii–V–I</button>
        <h3>Corcheas rectas frente a swing: misma notación, distinta interpretación</h3>
        <p>En la notación de jazz, las corcheas con swing casi siempre se escriben como corcheas rectas normales. La sensación largo–corto surge al tocar dentro de cada pulso, mientras que silencios, ligaduras, barras de compás y acompañamiento se mantienen métricamente estables.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Misma frase: recta</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Misma frase: swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Solo melodía swing</button>
          <p><strong>Nota práctica:</strong> la proporción 2:1 usada aquí (como un tresillo de negra y corchea) es un modelo simplificado de entrenamiento auditivo. En el jazz real el swing nunca es una rejilla rígida: según el tempo, el estilo y el fraseo puede sonar más ligero, más marcado o más recto. En el dictado escribes siempre las mismas corcheas.</p>
        </div>
      </div>`,
    it: `
      <div class="article-body">
        <h2>Note dell’accordo e note obiettivo</h2>
        <p class="article-lead">Una linea jazz raramente vaga a caso nella scala. Punta verso punti d’appoggio ben udibili dell’armonia, soprattutto terza e settima. Quando un motivo su Cmaj7 approda sulla settima maggiore B, riconosci subito il colore tipico del jazz.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Motivo su Cmaj7 (nota obiettivo B)</button>
          <p>Individua prima la nota iniziale e poi ascolta su quale nota dell’accordo si ferma la frase.</p>
        </div>
        <h3>Approcci cromatici e sincopi</h3>
        <p>Per raggiungere una nota obiettivo con maggiore slancio, spesso si inserisce appena prima un semitono estraneo alla scala, come F♯ verso G o E♭ verso E. Allo stesso tempo le frasi jazz accentano volentieri il levare legandolo sul movimento successivo: queste sincopi danno spinta alla melodia.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Sincope e approccio cromatico</button>
        <h3>Fraseggio su ii–V–I</h3>
        <p>Su Dm7 – G7 – Cmaj7 le note guida si collegano per semitono: F (settima di G7) scende direttamente su E (terza di Cmaj7). Seguire gli accordi durante il dettato rende molto più semplice cogliere le note obiettivo.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Frase dritta su ii–V–I</button>
        <h3>Crome dritte vs swing — stessa notazione, diversa esecuzione</h3>
        <p>Nella notazione jazz le crome swing si scrivono quasi sempre come normali crome dritte. Il tipico andamento lungo–corto nasce nell’esecuzione all’interno del singolo movimento, mentre pause, legature, stanghette e accompagnamento restano metricamente stabili.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Stessa frase: dritta</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Stessa frase: swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Solo melodia swing</button>
          <p><strong>Nota pratica:</strong> il rapporto 2:1 usato qui (come una terzina di semiminima e croma) è una variante didattica semplificata. Nel jazz reale lo swing non è mai una griglia rigida: cambia con tempo, stile ed espressività. Nel dettato scrivi comunque sempre le stesse crome.</p>
        </div>
      </div>`,
    nl: `
      <div class="article-body">
        <h2>Akkoordtonen en doeltonen</h2>
        <p class="article-lead">Een jazzmelodie zwerft zelden willekeurig door de toonladder. Ze richt zich op hoorbare ankerpunten in het akkoord – vooral de terts en de septiem. Wanneer een motief over Cmaj7 landt op de grote septiem B, hoor je meteen die onmiskenbare jazzklank.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Motief over Cmaj7 (doeltoon B)</button>
          <p>Richt je bij het luisteren eerst op de eerste noot en let erop op welke akkoordtoon de frase rust.</p>
        </div>
        <h3>Chromatische benaderingstonen en syncopen</h3>
        <p>Om een doeltoon met extra spanning te bereiken, wordt er vaak een laddervreemde noot een halve toon ernaast vlak voor geplaatst – bijvoorbeeld Fis naar G, of Es naar E. Tegelijkertijd leggen jazzfrasen graag accenten op lichte maatdelen (“en”-tellen) en binden ze die over de volgende tel heen. Zulke syncopen geven de melodie voorwaartse stuwkracht.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Syncope en chromatische benadering</button>
        <h3>Frasering over ii–V–I</h3>
        <p>In de verbinding Dm7 – G7 – Cmaj7 sluiten de guide tones (terts en septiem) met een halve toon op elkaar aan: F (de septiem van G7) lost soepel op naar E (de terts van Cmaj7). Als je tijdens het dictee de akkoordwisselingen volgt, zijn die doeltonen veel makkelijker te horen.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Rechte frase over ii–V–I</button>
        <h3>Rechte vs. geswingde achtsten — zelfde notatie, ander gevoel</h3>
        <p>In jazznotatie worden geswingde achtste noten bijna altijd genoteerd als gewone, rechte achtsten. Het kenmerkende lang–kort-gevoel ontstaat tijdens het spelen binnen elke tel, terwijl rusten, overbindingen, maatstrepen en de harmonische begeleiding strak in de maat blijven.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Dezelfde frase: recht</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Dezelfde frase: swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Geswingde melodie alleen</button>
          <p><strong>Praktijktip:</strong> De hier gebruikte verhouding 2:1 (zoals een triool van een kwartnoot en een achtste) is een vereenvoudigd oefenmodel voor gehoortraining. In echte jazz is swing nooit een star raster — afhankelijk van tempo, stijl en frasering kan het lichter, dieper of rechter aanvoelen. Bij een dictee noteer je in beide gevallen precies dezelfde achtste noten.</p>
        </div>
      </div>`,
    da: `
      <div class="article-body">
        <h2>Akkordtoner og måltoner</h2>
        <p class="article-lead">En jazzmelodi vandrer sjældent planløst gennem skalaen. Den styrer mod hørbare ankerpunkter i akkorden – især terts og septim. Når et motiv over Cmaj7 lander på den store septim H, hører du umiddelbart den typiske jazzklang.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Motiv over Cmaj7 (måltone H)</button>
          <p>Start med at lytte til den første tone og tjek hvilken akkordtone frasen hviler på.</p>
        </div>
        <h3>Kromatiske tilnærmelsestoner og synkoper</h3>
        <p>Du kan nærme dig en tone i melodien fra en halvtone over eller under. Prøv at spille Fis før G eller Es før E. Lyt også til rytmen. I jazz begynder en betonet tone ofte på »og« mellem to slag og holdes hen over det næste slag. Sådan en synkope giver melodien fremdrift.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Synkope og kromatisk tilnærmelse</button>
        <h3>Frasering over ii–V–I</h3>
        <p>I forbindelsen Dm7 – G7 – Cmaj7 skifter guide tones i halvtonetrin: F-en (septimen i G7) falder direkte ned på E-en (tertsen i Cmaj7). Hvis du følger akkorderne først under diktat, giver mange måltoner sig næsten af sig selv.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Lige frase over ii–V–I</button>
        <h3>Lige ottendedele vs. swing – samme notation, andet spil</h3>
        <p>I jazz bliver swing-ottendedele næsten altid noteret som almindelige, lige ottendedele. Først når man spiller, opstår den typiske lang–kort-følelsen indenfor samme slag. Pauser, bindebuer, taktstreger og akkompagnementet beholder samtidig sin faste metriske plads.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Samme frase: lige</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Samme frase: swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Swing-melodi alene</button>
          <p><strong>Vigtig for praksis:</strong> 2:1-forholdet som bruges her (som en triol af fjerdedel og ottendedel) er en forenklet øvningsvariant for hørelære. I ægte jazzmusik er swing aldrig et stift gitter – afhængig af tempo, stil og udtryk bliver den lettere, mere afslappet eller skarpere. I diktat noterer du uanset de samme skrevne ottendedele.</p>
        </div>
      </div>`,
    no: `
      <div class="article-body">
        <h2>Akkordtoner og måltoner</h2>
        <p class="article-lead">En jazzmelodi vandrer sjelden planløst gjennom skalaen. Den styrer mot hørbare ankerpunkter i akkorden – fremfor alt ters og septim. Når et motiv over Cmaj7 lander på den store septimen H, hører du umiddelbart den typiske jazzfargen.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Motiv over Cmaj7 (måltone H)</button>
          <p>Start med å lytte til den første tonen og sjekk hvilken akkordtone frasen hviler på.</p>
        </div>
        <h3>Kromatiske tilnærmingstoner og synkoper</h3>
        <p>For å nå en måltone på en mer spennende måte skyver man ofte inn en skalafremmed tone én halvtone under eller over rett før den – for eksempel Fiss før G eller Ess før E. Samtidig liker jazzfraser å legge aksenter på lette taktdeler («og»-tellinger) og binde dem over til neste slag. Slike synkoper gir linjen fremdrift.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Synkope og kromatisk tilnærming</button>
        <h3>Frasering over ii–V–I</h3>
        <p>I forbindelsen Dm7 – G7 – Cmaj7 skifter guide tones i halvtonetrinn: F-en (septimen i G7) faller direkte ned på E-en (tersen i Cmaj7). Hvis du følger akkordene først under diktat, gir mange måltoner seg nesten av seg selv.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Rett frase over ii–V–I</button>
        <h3>Rette åttendedeler vs. swing – samme notasjon, annet spill</h3>
        <p>I jazz blir swing-åttendedeler nesten alltid notert som vanlige, rette åttendedeler. Først når man spiller, oppstår den typiske lang–kort-følelsen innenfor samme slag. Pauser, bindebuer, taktstreker og akkompagnementet beholder samtidig sin faste metriske plass.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Samme frase: rett</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Samme frase: swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Swing-melodi alene</button>
          <p><strong>Viktig for praksis:</strong> 2:1-forholdet som brukes her (som en triol av fjerdedel og åttendedel) er en forenklet øvingsvariant for hørelære. I ekte jazzmusikk er swing aldri et stivt rutenett – avhengig av tempo, stil og uttrykk blir den lettere, mer avslappet eller skarpere. I diktat noterer du uansett de samme skrevne åttendedelene.</p>
        </div>
      </div>`,
    pl: `
      <div class="article-body">
        <h2>Dźwięki akordu i dźwięki docelowe</h2>
        <p class="article-lead">Melodia jazzowa rzadko błądzi przypadkowo po skali. Kieruje się ku wyraźnym punktom oparcia w harmonii — zwłaszcza tercji i septymie. Gdy motyw nad Cmaj7 ląduje na septymie wielkiej H, od razu słyszysz charakterystyczną jazzową barwę.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Motyw nad Cmaj7 (dźwięk docelowy H)</button>
          <p>Uchwyć najpierw dźwięk początkowy, a potem sprawdź, na którym składniku akordu fraza odpoczywa.</p>
        </div>
        <h3>Podejścia chromatyczne i synkopy</h3>
        <p>Aby mocniej podkreślić dźwięk docelowy, często poprzedza się go półtonem spoza skali — na przykład Fis przed G albo Es przed E. Jednocześnie frazy jazzowe chętnie akcentują słabe części taktu i łączą je łukiem przez kolejną miarę. Takie synkopy nadają linii napęd.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Synkopa i podejście chromatyczne</button>
        <h3>Frazowanie nad ii–V–I</h3>
        <p>W połączeniu Dm7 – G7 – Cmaj7 guide tones (tercja i septyma) przechodzą półtonem: F (septyma G7) opada wprost na E (tercję Cmaj7). Śledzenie akordów podczas dyktanda sprawia, że wiele dźwięków docelowych staje się od razu oczywistych.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Równa fraza nad ii–V–I</button>
        <h3>Równe ósemki a swing — ten sam zapis, inne wykonanie</h3>
        <p>W zapisie jazzowym ósemki swingowe niemal zawsze notuje się jako zwykłe równe ósemki. Charakterystyczne wyczucie długa–krótka powstaje dopiero w grze w obrębie jednej miary, a pauzy, łuki, kreski taktowe i akompaniament zachowują stałe miejsca metryczne.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Ta sama fraza: równo</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Ta sama fraza: swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Sama melodia w swingu</button>
          <p><strong>Wskazówka praktyczna:</strong> zastosowana tu proporcja 2:1 (jak triola z ćwierćnuty i ósemki) to uproszczony model ćwiczebny do kształcenia słuchu. W żywym jazzie swing nie jest sztywną siatką — zależnie od tempa, stylu i wyrazu bywa lżejszy, głębszy lub bardziej wyrównany. W dyktandzie w obu przypadkach zapisujesz te same ósemki.</p>
        </div>
      </div>`,
    cs: `
      <div class="article-body">
        <h2>Akordické tóny a cílové tóny</h2>
        <p class="article-lead">Jazzová melodie málokdy bloudí stupnicí bez cíle. Míří na slyšitelné opěrné body akordu – hlavně na tercii a septimu. Když motiv nad Cmaj7 přistane na velké septimě H, hned uslyšíš typickou jazzovou barvu.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Motiv nad Cmaj7 (cílový tón H)</button>
          <p>Při poslechu začni u prvního tónu a zjisti, na kterém akordickém tónu fráze spočine.</p>
        </div>
        <h3>Chromatické přibližovací tóny a synkopy</h3>
        <p>Aby byl příchod na cílový tón napínavější, předsune se před něj často tón mimo stupnici o půltón níž nebo výš – například Fis před G nebo Es před E. Jazzové fráze zároveň rády dávají akcenty na lehké části taktu (na „a“ mezi dobami) a vážou je přes další dobu. Takové synkopy dodávají lince tah vpřed.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Synkopa a chromatické přiblížení</button>
        <h3>Frázování nad ii–V–I</h3>
        <p>V postupu Dm7 – G7 – Cmaj7 se vodicí tóny mění půltónovým krokem: F (septima z G7) klesne přímo na E (tercii z Cmaj7). Když při diktátu nejdřív sleduješ akordy, mnoho cílových tónů vyplyne skoro samo.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Rovná fráze nad ii–V–I</button>
        <h3>Rovné osminy vs. swing – stejný zápis, jiná hra</h3>
        <p>V jazzu se swingové osminy skoro vždy zapisují jako obyčejné rovné osminy. Typický pocit dlouhá–krátká v rámci téže doby vznikne až při hře. Pomlky, ligatury, taktové čáry i doprovod si přitom nechávají pevné metrické místo.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Stejná fráze: rovně</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Stejná fráze: swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Samotná swingová melodie</button>
          <p><strong>Důležité pro praxi:</strong> Poměr 2:1, který tu používáme (jako triola ze čtvrťové a osminové noty), je zjednodušená cvičná varianta pro trénink sluchu. Ve skutečném jazzu není swing strnulý rastr – podle tempa, stylu a výrazu bývá lehčí, uvolněnější nebo ostřejší. V diktátu zapíšeš v obou případech stejné psané osminy.</p>
        </div>
      </div>`,
    tr: `
      <div class="article-body">
        <h2>Akor sesleri ve hedef sesler</h2>
        <p class="article-lead">Bir caz melodisi gam içinde nadiren rastgele dolaşır. Armonideki duyulur dayanak noktalarına — özellikle üçlü ve yediliye — yönelir. Cmaj7 üzerindeki bir motif büyük yedili B sesinde durduğunda karakteristik caz rengini hemen duyarsın.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Cmaj7 üzerinde motif (hedef ses B)</button>
          <p>Önce başlangıç sesine odaklan, ardından cümlenin hangi akor sesinde durduğunu dinle.</p>
        </div>
        <h3>Kromatik yaklaşım sesleri ve senkoplar</h3>
        <p>Hedef sese daha güçlü bir çekimle ulaşmak için önüne sıkça gam dışı bir yarım ses konur — örneğin G’den önce F♯ veya E’den önce E♭ gibi. Aynı zamanda caz cümleleri zayıf zamanları vurgulayarak bir sonraki vuruşa bağlamayı sever. Bu senkoplar melodiye ileri doğru bir ivme kazandırır.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Senkop ve kromatik yaklaşım</button>
        <h3>ii–V–I üzerinde cümleleme</h3>
        <p>Dm7 – G7 – Cmaj7 yürüyüşünde kılavuz sesler yarım sesle bağlanır: G7’nin yedilisi F doğrudan Cmaj7’nin üçlüsü E’ye çözülür. Dikte sırasında akor değişimlerini izlemek hedef sesleri duymayı çok kolaylaştırır.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ ii–V–I üzerinde düz cümle</button>
        <h3>Düz sekizlikler ve swing — aynı yazı, farklı yorum</h3>
        <p>Caz notasyonunda swing sekizlikler neredeyse her zaman sıradan düz sekizlik olarak yazılır. Tipik uzun–kısa hissi her vuruşun içinde çalarken oluşur; suslar, bağlar, ölçü çizgileri ve armonik eşlik ise metrik yerlerini korur.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Aynı cümle: düz</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Aynı cümle: swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Yalnızca swing melodi</button>
          <p><strong>Pratik notu:</strong> Burada kullanılan 2:1 oranı (üçleme dörtlük + sekizlik gibi) kulak eğitimi için basitleştirilmiş bir çalışma modelidir. Gerçek caz müziğinde swing asla katı bir ızgara değildir; tempo, stil ve ifadeye göre daha hafif, daha derin ya da daha düz duyulabilir. Diktede her iki durumda da aynı sekizlikleri yazarsın.</p>
        </div>
      </div>`,
    uk: `
      <div class="article-body">
        <h2>Акордові та цільові звуки</h2>
        <p class="article-lead">Джазова мелодія рідко блукає гамою навмання. Вона прямує до виразних опорних тонів гармонії — насамперед терції та септими. Коли мотив над Cmaj7 зупиняється на великій септимі B, одразу відчувається впізнаване джазове забарвлення.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Мотив над Cmaj7 (цільовий тон B)</button>
          <p>Спершу зафіксуй початковий тон, а потім прислухайся, на якому акордовому звуці завершується фраза.</p>
        </div>
        <h3>Хроматичні підходи й синкопи</h3>
        <p>Щоб надати руху до цільового тону більшого тяжіння, перед ним часто ставлять позагамовий півтон — наприклад, F♯ перед G або E♭ перед E. Водночас джазові фрази охоче акцентують слабкі долі та лігують їх через наступну долю. Такі синкопи надають лінії руху вперед.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Синкопа та хроматичний підхід</button>
        <h3>Фразування над ii–V–I</h3>
        <p>У послідовності Dm7 – G7 – Cmaj7 провідні звуки з’єднуються півтоном: F (септима G7) плавно розв’язується в E (терцію Cmaj7). Якщо під час диктанту спершу стежити за акордами, цільові звуки чути значно легше.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Рівна фраза над ii–V–I</button>
        <h3>Рівні восьмі та свінг — один запис, інше виконання</h3>
        <p>У джазовій нотації свінгові восьмі майже завжди записують як звичайні рівні восьмі. Характерне відчуття «довга–коротка» виникає під час виконання всередині долі, тоді як паузи, ліги, тактові риски й акомпанемент залишаються метрично сталими.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Та сама фраза: рівно</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Та сама фраза: свінг</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Лише свінгова мелодія</button>
          <p><strong>Практична примітка:</strong> використане тут співвідношення 2:1 (як тріоль із чвертки й восьмої) — це спрощена навчальна модель для розвитку слуху. У живій джазовій музиці свінг ніколи не є жорсткою сіткою: залежно від темпу, стилю й виразності він може бути м’якшим, глибшим або рівнішим. У диктанті в обох випадках записуються ті самі восьмі.</p>
        </div>
      </div>`,
    ur: `
      <div class="article-body">
        <h2>کورڈ کے سُر اور ہدف سُر</h2>
        <p class="article-lead">جاز دھن شاذ ہی اسکیل میں بے مقصد گھومتی ہے۔ یہ ہم آہنگی کے نمایاں سُروں — خاص طور پر تیسرے اور ساتویں سُر — کی طرف بڑھتی ہے۔ جب Cmaj7 پر کوئی موٹف بڑی ساتویں B پر ٹھہرتا ہے تو جاز کا مخصوص رنگ فوراً سنائی دیتا ہے۔</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Cmaj7 پر موٹف (ہدف سُر B)</button>
          <p>پہلے ابتدائی سُر پر توجہ دیں، پھر سنیں کہ فقرہ کورڈ کے کس سُر پر ٹھہرتا ہے۔</p>
        </div>
        <h3>کرومیٹک اپروچ سُر اور سنکوپیشن</h3>
        <p>ہدف سُر تک زیادہ کشش کے ساتھ پہنچنے کے لیے اکثر اس سے فوراً پہلے اسکیل سے باہر کا نیم سُر لگایا جاتا ہے — جیسے G سے پہلے F♯ یا E سے پہلے E♭۔ اسی طرح جاز فقرے کمزور حصوں پر زور دے کر انہیں اگلی بیٹ سے جوڑتے ہیں۔ یہ سنکوپیشن دھن کو آگے بڑھنے کی رفتار دیتا ہے۔</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ سنکوپیشن اور کرومیٹک اپروچ</button>
        <h3>ii–V–I پر فریزنگ</h3>
        <p>Dm7 – G7 – Cmaj7 کے تسلسل میں رہنما سُر نیم سُر کے فرق سے جڑتے ہیں: F (G7 کی ساتویں) سیدھا E (Cmaj7 کی تیسری) پر اترتا ہے۔ املا کے دوران کورڈز کی تبدیلی پر نظر رکھنے سے ہدف سُر سننا بہت آسان ہو جاتا ہے۔</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ ii–V–I پر سیدھا فقرہ</button>
        <h3>سیدھی بمقابلہ سوئنگ آٹھویں نوٹس — ایک ہی نوٹیشن، مختلف ادائیگی</h3>
        <p>جاز نوٹیشن میں سوئنگ آٹھویں نوٹس تقریباً ہمیشہ عام سیدھی آٹھویں نوٹس کے طور پر لکھے جاتے ہیں۔ لمبا–چھوٹا احساس بجاتے وقت ہر بیٹ کے اندر پیدا ہوتا ہے، جبکہ وقفے، ٹائیز، بار لائنیں اور ہم آہنگی اپنی مقررہ تال پر برقرار رہتی ہیں۔</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ وہی فقرہ: سیدھا</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ وہی فقرہ: سوئنگ</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ صرف سوئنگ دھن</button>
          <p><strong>عملی نوٹ:</strong> یہاں استعمال کیا گیا 2:1 تناسب (ٹرپلیٹ کوارٹر اور آٹھویں کی طرح) سماعت کی مشق کے لیے ایک سادہ ماڈل ہے۔ حقیقی جاز موسیقی میں سوئنگ کبھی سخت فریم نہیں ہوتا — رفتار، انداز اور تاثر کے مطابق یہ ہلکا، گہرا یا زیادہ سیدھا ہو سکتا ہے۔ املا میں دونوں صورتوں میں وہی آٹھویں نوٹس لکھے جاتے ہیں۔</p>
        </div>
      </div>`,
    ar: `
      <div class="article-body">
        <h2>نغمات الكورد والنغمات الهدف</h2>
        <p class="article-lead">نادرًا ما يتجول اللحن الجازي عشوائيًا في السلم، بل يتجه نحو نقاط ارتكاز واضحة في الهارموني — خصوصًا الثالثة والسابعة. عندما يستقر موتيف فوق Cmaj7 على السابعة الكبيرة B، تسمع فورًا اللون الجازي المميز.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ موتيف فوق Cmaj7 (النغمة الهدف B)</button>
          <p>ثبّت سمعك على النغمة الأولى أولًا، ثم لاحظ على أي نغمة من الكورد تستقر العبارة.</p>
        </div>
        <h3>نغمات الاقتراب الكروماتي والتسنكُب</h3>
        <p>للوصول إلى النغمة الهدف بجاذبية أكبر، يُوضع قبلها غالبًا نصف بُعد خارج السلم — مثل F♯ قبل G أو E♭ قبل E. وفي الوقت نفسه تميل عبارات الجاز إلى إبراز الأجزاء الضعيفة وربطها عبر النبضة التالية، مما يمنح اللحن اندفاعًا إيقاعيًا.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ التسنكُب والاقتراب الكروماتي</button>
        <h3>الصياغة فوق ii–V–I</h3>
        <p>عبر التتابع Dm7 – G7 – Cmaj7 تتصل النغمات الدليلية بنصف بُعد: تنزل F (سابعة G7) مباشرة إلى E (ثالثة Cmaj7). متابعة تغيّر الكوردات أثناء الإملاء تجعل التقاط النغمات الهدف أسهل بكثير.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ عبارة مستقيمة فوق ii–V–I</button>
        <h3>الثمانيات المستقيمة مقابل السوينغ — تدوين واحد وأداء مختلف</h3>
        <p>في تدوين الجاز تُكتب ثمانيات السوينغ غالبًا كثُمانيات مستقيمة عادية، بينما يظهر إحساس طويل–قصير عند العزف داخل النبضة نفسها. أما السكتات والروابط وفواصل الموازير والمرافقة الهارمونية فتبقى ثابتة إيقاعيًا.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ العبارة نفسها: مستقيمة</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ العبارة نفسها: سوينغ</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ لحن السوينغ وحده</button>
          <p><strong>ملاحظة عملية:</strong> النسبة 2:1 المستخدمة هنا (مثل ثلاثية من سوداء وذات سن) هي صيغة تدريبية مبسّطة لتدريب الأذن. في موسيقى الجاز الحية ليس السوينغ قالبًا جامدًا؛ إذ يختلف باختلاف السرعة والأسلوب والتعبير. وفي الإملاء تكتب الثمانيات نفسها في الحالتين.</p>
        </div>
      </div>`,
    sv: `
      <div class="article-body">
        <h2>Ackordtoner och måltoner</h2>
        <p class="article-lead">En jazzmelodi vandrar sällan planlöst genom skalan. Den siktar på hörbara ankarpunkter i ackordet, framför allt ters och septima. När ett motiv över Cmaj7 landar på den stora septiman B hör du direkt den typiska jazzfärgen.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Motiv över Cmaj7 (målton B)</button>
          <p>Börja med att lyssna på den första tonen och kontrollera vilken ackordton frasen vilar på.</p>
        </div>
        <h3>Kromatiska närmandetoner och synkoper</h3>
        <p>För att nå en målton på ett mer spännande sätt lägger man ofta en skalfrämmande ton en halvton under eller över före den, till exempel Fiss före G eller Ess före E. Samtidigt sätter jazzfraser gärna accenter på lätta taktdelar (”och”-slagen) och binder dem över nästa slag. Sådana synkoper ger linjen framåtdrag.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Synkop och kromatisk närmandeton</button>
        <h3>Frasering över ii–V–I</h3>
        <p>I förbindelsen Dm7 – G7 – Cmaj7 växlar guide tones (ters och septima) i halvtonssteg: F (septiman i G7) faller direkt till E (tersen i Cmaj7). Följer du först ackorden i diktatet ger sig många måltoner nästan av sig själva.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Rak fras över ii–V–I</button>
        <h3>Raka åttondelar och swing: samma notation, olika spel</h3>
        <p>I jazz noteras swingåttondelar nästan alltid som vanliga, raka åttondelar. Först när man spelar uppstår den typiska lång–kort-känslan inom samma slag. Pauser, bindebågar, taktstreck och kompet behåller sin fasta plats i takten.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Samma fras: rakt</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Samma fras: swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Bara swingmelodin</button>
          <p><strong>Viktigt i praktiken:</strong> Förhållandet 2:1 som används här (som en triol av fjärdedel och åttondel) är en förenklad övningsvariant för gehörsträningen. I riktig jazz är swing inget stelt rutnät. Beroende på tempo, stil och uttryck blir den lättare, mer avslappnad eller skarpare. I diktatet noterar du samma skrivna åttondelar i båda fallen.</p>
        </div>
      </div>`,
    el: `
      <div class="article-body">
        <h2>Νότες της συγχορδίας και νότες-στόχοι</h2>
        <p class="article-lead">Μια γραμμή της τζαζ σπάνια περιπλανιέται τυχαία στην κλίμακα. Στοχεύει σε νότες-άγκυρες της αρμονίας που ακούγονται καθαρά, κυρίως στην τρίτη και την εβδόμη. Όταν ένα μοτίβο πάνω από Cmaj7 καταλήγει στη μεγάλη εβδόμη σι, ακούς αμέσως αυτό το αλάνθαστο χρώμα της τζαζ.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Μοτίβο πάνω από Cmaj7 (νότα-στόχος σι)</button>
          <p>Πιάσε πρώτα την αρχική νότα και μετά πρόσεξε σε ποια νότα της συγχορδίας ηρεμεί η φράση.</p>
        </div>
        <h3>Χρωματικές νότες προσέγγισης και συγκοπές</h3>
        <p>Για να οδηγήσουν πιο έντονα σε μια νότα-στόχο, οι μουσικοί βάζουν συχνά ακριβώς πριν μια νότα έξω από την κλίμακα, ένα ημιτόνιο δίπλα, όπως φα♯ προς σολ ή μι♭ προς μι. Οι γραμμές της τζαζ αγαπούν επίσης τονισμούς στα off-beat (στα «και») που δένονται με τον επόμενο χτύπο. Αυτές οι συγκοπές δίνουν στη μελωδία ώθηση.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Συγκοπή και χρωματική προσέγγιση</button>
        <h3>Φράσεις πάνω από ii–V–I</h3>
        <p>Στη διαδοχή Dm7 – G7 – Cmaj7 οι νότες-οδηγοί ενώνονται με ημιτόνιο: η φα (η εβδόμη της G7) λύνεται ομαλά προς τα κάτω στη μι (την τρίτη της Cmaj7). Αν στην υπαγόρευση ακολουθείς και τις αλλαγές συγχορδιών, ακούς πολύ πιο εύκολα αυτές τις νότες-στόχους.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Ίσια φράση πάνω από ii–V–I</button>
        <h3>Ίσια όγδοα και όγδοα swing: ίδια γραφή, άλλη αίσθηση</h3>
        <p>Στην τζαζ τα όγδοα swing γράφονται σχεδόν πάντα ως κανονικά ίσια όγδοα. Η χαρακτηριστική αίσθηση μακρύ–κοντό γεννιέται στο παίξιμο, μέσα σε κάθε χτύπο. Παύσεις, συζεύξεις διαρκείας, διαστολές και συνοδεία μένουν ρυθμικά σταθερές.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Ίδια φράση: ίσια</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Ίδια φράση: swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Μόνο η μελωδία σε swing</button>
          <p><strong>Για την πράξη:</strong> Η αναλογία 2:1 που χρησιμοποιούμε εδώ (όπως ένα τέταρτο και ένα όγδοο τρίηχου) είναι ένα απλό μοντέλο για την εξάσκηση της ακοής. Στη ζωντανή τζαζ το swing δεν είναι ποτέ άκαμπτο πλέγμα. Ανάλογα με το τέμπο, το ύφος και τη φράση ακούγεται πιο ελαφρύ, πιο βαθύ ή πιο ίσιο. Στην υπαγόρευση γράφεις και στις δύο περιπτώσεις τα ίδια ακριβώς όγδοα.</p>
        </div>
      </div>`,
    fi: `
      <div class="article-body">
        <h2>Sointusävelet ja kohdesävelet</h2>
        <p class="article-lead">Jazzlinja kulkee harvoin sattumanvaraisesti asteikkoa pitkin. Se tähtää harmonian kuultaviin kiintopisteisiin – etenkin terssiin ja septimiin. Kun Cmaj7:n päällä kulkeva aihe päätyy suureen septimiin H, kuulet heti tutun jazzsävyn.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Aihe Cmaj7:n päällä (kohdesävel H)</button>
          <p>Tartu ensin aloitussäveleen ja huomaa sitten, mihin sointusäveleen fraasi asettuu.</p>
        </div>
        <h3>Kromaattiset lähestymissävelet ja synkoopit</h3>
        <p>Kun kohdesäveleen halutaan enemmän vetoa, juuri ennen sitä soitetaan usein puolisävelaskelen päässä oleva asteikon ulkopuolinen sävel – kuten Fis ennen G:tä tai Es ennen E:tä. Samalla jazzlinjat sijoittavat mielellään painotuksia iskujen väliin (”ja”-kohtiin) ja sitovat ne seuraavan iskun yli. Nämä synkoopit vievät melodiaa eteenpäin.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Synkooppi ja kromaattinen lähestyminen</button>
        <h3>Fraaseja ii–V–I-kulun päällä</h3>
        <p>Kulussa Dm7 – G7 – Cmaj7 guide tonet (terssi ja septimi) liittyvät toisiinsa puolisävelaskelella: F (G7:n septimi) purkautuu sulavasti alas E:hen (Cmaj7:n terssi). Kun seuraat sointujen vaihtumista diktaatin aikana, kuulet kohdesävelet paljon helpommin.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Suora fraasi ii–V–I-kulun päällä</button>
        <h3>Suorat ja svengaavat kahdeksasosat – sama nuottikuva, eri fiilis</h3>
        <p>Jazzin nuottikirjoituksessa svengaavat kahdeksasosat kirjoitetaan lähes aina tavallisina, suorina kahdeksasosina. Tyypillinen pitkä–lyhyt-fiilis syntyy vasta soitossa jokaisen iskun sisällä, kun taas tauot, sidekaaret, tahtiviivat ja säestävä harmonia pysyvät metrisesti paikoillaan.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Sama fraasi: suora</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Sama fraasi: swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Pelkkä svengaava melodia</button>
          <p><strong>Huomio harjoitteluun:</strong> Tässä käytetty suhde 2:1 (kuin triolin neljäsosa ja kahdeksasosa) on yksinkertaistettu malli sävelkorvan harjoittamiseen. Elävässä jazzissa swing ei ole koskaan jäykkä ruudukko – tempon, tyylin ja fraseerauksen mukaan se voi tuntua kevyemmältä, syvemmältä tai suoremmalta. Diktaatissa kirjoitat kummassakin tapauksessa täsmälleen samat kahdeksasosat.</p>
        </div>
      </div>`,
    pt: `
      <div class="article-body">
        <h2>Notas do acorde e notas-alvo</h2>
        <p class="article-lead">Uma linha de jazz raramente passeia pela escala ao acaso. Ela mira âncoras audíveis da harmonia, sobretudo a terça e a sétima. Quando um motivo sobre Cmaj7 pousa na sétima maior, Si, você ouve na hora aquela cor inconfundível de jazz.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Motivo sobre Cmaj7 (nota-alvo Si)</button>
          <p>Fixe primeiro a nota inicial; depois observe em qual nota do acorde a frase pousa.</p>
        </div>
        <h3>Aproximação cromática e síncope</h3>
        <p>Para chegar a uma nota-alvo com mais atração, é comum tocar logo antes uma nota de fora da escala, a um semitom de distância, como Fá♯ indo para Sol ou Mi♭ indo para Mi. Ao mesmo tempo, linhas de jazz adoram acentos nos contratempos (no “e”), ligados até o tempo seguinte. Essas síncopes dão impulso à melodia.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Síncope e aproximação cromática</button>
        <h3>Fraseado sobre ii–V–I</h3>
        <p>Em Dm7 – G7 – Cmaj7, as notas-guia se ligam por semitom: Fá (a sétima do G7) desce suavemente até Mi (a terça do Cmaj7). Acompanhar as trocas de acorde durante o ditado torna essas notas-alvo muito mais fáceis de ouvir.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Frase reta sobre ii–V–I</button>
        <h3>Colcheias retas ou com swing: mesma escrita, outra sensação</h3>
        <p>Na escrita do jazz, colcheias com swing quase sempre aparecem como colcheias normais. A sensação típica de longa–curta surge na execução, dentro de cada tempo, enquanto pausas, ligaduras, barras de compasso e o acompanhamento harmônico seguem a métrica normal.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Mesma frase: reta</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Mesma frase: swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Só a melodia com swing</button>
          <p><strong>Observação:</strong> a proporção 2:1 usada aqui (como semínima mais colcheia de tercina) é um modelo simplificado para o treino auditivo. No jazz ao vivo, o swing nunca é uma grade rígida: conforme o andamento, o estilo e o fraseado, pode soar mais leve, mais marcado ou mais reto. No ditado, você escreve as mesmas colcheias nos dois casos.</p>
        </div>
      </div>`,
    ja: `
      <div class="article-body">
        <h2>コードの音と、目指す音</h2>
        <p class="article-lead">ジャズの旋律が、音階をあてもなくさまようことは、ほとんどありません。和音の中の目印になる音、とくに3度と7度を目指します。Cmaj7の上の動機が長7度のBに着くと、すぐにあのジャズの色が聞こえます。</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Cmaj7の上の動機（目指す音はB）</button>
          <p>まず最初の音をつかみ、次に、フレーズがコードのどの音に落ち着くかに注目しましょう。</p>
        </div>
        <h3>半音のアプローチとシンコペーション</h3>
        <p>目指す音へもっと引力をかけるために、すぐ前に、調の外の半音隣の音を置くことがよくあります。Gへ向かうF♯、Eへ向かうE♭などです。また、ジャズの旋律は、裏拍（「と」）にアクセントを置き、次の拍へタイでつなぐのが大好きです。このシンコペーションが、メロディを前へ進めます。</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ シンコペーションと半音のアプローチ</button>
        <h3>ii–V–Iの上のフレーズ</h3>
        <p>Dm7 – G7 – Cmaj7では、ガイドトーンが半音でつながります。F（G7の7度）が、なめらかにE（Cmaj7の3度）へ下がります。書き取りのときにコードの変化を追うと、目指す音がずっと聴き取りやすくなります。</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ ii–V–Iの上のフレーズ（イーブン）</button>
        <h3>イーブンとスウィングの8分音符：楽譜は同じ、ノリは違う</h3>
        <p>ジャズの楽譜では、スウィングの8分音符も、ほとんどの場合ふつうの8分音符で書きます。特徴的な「長い–短い」は、演奏のときに拍の中で生まれます。休符、タイ、小節線、和音の伴奏は、拍どおりに安定しています。</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ 同じフレーズ：イーブン</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ 同じフレーズ：スウィング</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ スウィングのメロディだけ</button>
          <p><strong>練習のためのメモ：</strong>ここで使う2:1の比（3連符の4分音符＋8分音符のような形）は、耳の練習のための簡単なモデルです。実際のジャズのスウィングは、決まった網目ではありません。テンポ、スタイル、フレーズによって、軽くも、深くも、まっすぐにもなります。書き取りでは、どちらも同じ8分音符で書きます。</p>
        </div>
      </div>`,
    ko: `
      <div class="article-body">
        <h2>코드톤과 목표 음</h2>
        <p class="article-lead">재즈 멜로디는 음계를 아무렇게나 돌아다니지 않아요. 코드의 뚜렷한 기준점, 무엇보다 3음과 7음을 향해 가요. Cmaj7 위의 모티프가 장7도 음 B에 내려앉으면 바로 재즈다운 색이 들려요.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Cmaj7 위의 모티프 (목표 음 B)</button>
          <p>첫 음부터 귀 기울여 듣고, 프레이즈가 어느 코드톤에서 쉬는지 확인해 보세요.</p>
        </div>
        <h3>반음계 어프로치 노트와 당김음</h3>
        <p>목표 음에 더 재미있게 닿으려고, 음계 밖의 음을 반음 아래나 위에 먼저 넣을 때가 많아요. G 앞의 F♯, E 앞의 E♭처럼요. 재즈 프레이즈는 또 약한 박(‘앤드’ 박)에 악센트를 즐겨 두고 다음 박 너머로 이어 붙여요. 이런 당김음이 선에 앞으로 나아가는 힘을 줘요.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ 당김음과 반음계 어프로치</button>
        <h3>ii–V–I 위의 프레이징</h3>
        <p>Dm7 – G7 – Cmaj7 연결에서는 길잡이 음이 반음으로 움직여요. F(G7의 7음)가 바로 E(Cmaj7의 3음)로 내려가요. 받아쓰기에서 먼저 코드를 따라가면 많은 목표 음이 저절로 풀려요.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ ii–V–I 위의 스트레이트 프레이즈</button>
        <h3>스트레이트 8분음표와 스윙: 같은 악보, 다른 연주</h3>
        <p>재즈에서 스윙 8분음표는 거의 언제나 보통의 고른 8분음표로 적어요. 연주할 때 비로소 같은 박 안에서 길게–짧게 하는 느낌이 생겨요. 쉼표, 붙임줄, 세로줄, 반주는 박자 안의 제자리를 그대로 지켜요.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ 같은 프레이즈: 스트레이트</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ 같은 프레이즈: 스윙</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ 스윙 멜로디만</button>
          <p><strong>실전에서 중요한 점:</strong> 여기서 쓰는 2:1 비율(4분음표와 8분음표로 된 셋잇단음표 느낌)은 음감 훈련을 위해 단순하게 만든 것이에요. 진짜 재즈의 스윙은 굳은 격자가 아니에요. 빠르기, 스타일, 표현에 따라 더 가볍거나 느긋하거나 날카로워져요. 받아쓰기에서는 두 경우 모두 똑같은 8분음표로 적어요.</p>
        </div>
      </div>`,
    hu: `
      <div class="article-body">
        <h2>Akkordhangok és célhangok</h2>
        <p class="article-lead">Egy jazzdallam ritkán vándorol céltalanul a skálán. Az akkord hallható támpontjai felé tart – mindenekelőtt a terc és a szeptim felé. Ha egy motívum Cmaj7 fölött a H nagy szeptimre érkezik, azonnal hallod a jellegzetes jazzszínt.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Motívum Cmaj7 fölött (célhang: H)</button>
          <p>Hallgatáskor indulj az első hangtól, és figyeld meg, melyik akkordhangon pihen meg a frázis.</p>
        </div>
        <h3>Kromatikus megközelítő hangok és szinkópák</h3>
        <p>Hogy izgalmasabban érjünk el egy célhangot, gyakran egy skálaidegen hangot teszünk elé egy félhanggal alulról vagy felülről – például Fiszt a G elé vagy Eszt az E elé. Közben a jazzfrázisok szívesen hangsúlyozzák a könnyű ütemrészeket (az „és” helyeket), és átkötik őket a következő ütésre. Az ilyen szinkópák előrelendületet adnak a dallamnak.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Szinkópa és kromatikus megközelítés</button>
        <h3>Frazeálás a ii–V–I fölött</h3>
        <p>A Dm7 – G7 – Cmaj7 menetben a vezérhangok félhanglépéssel váltanak: az F (a G7 szeptimje) közvetlenül az E-re (a Cmaj7 tercére) esik. Ha diktáláskor előbb az akkordokat követed, sok célhang szinte magától adódik.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Egyenes frázis a ii–V–I fölött</button>
        <h3>Egyenes nyolcadok és swing – ugyanaz a kotta, más játék</h3>
        <p>A jazzben a swingnyolcadokat szinte mindig szokásos, egyenes nyolcadokként jegyzik le. A jellegzetes hosszú–rövid érzet csak játék közben, ugyanazon az ütésen belül születik meg. A szünetek, az átkötések, az ütemhatárok és a kíséret közben megtartják rögzített metrikai helyüket.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Ugyanaz a frázis: egyenesen</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Ugyanaz a frázis: swinggel</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ A swingdallam egyedül</button>
          <p><strong>Fontos a gyakorlathoz:</strong> az itt használt 2:1 arány (mint egy negyedből és nyolcadból álló triola) a hallásfejlesztéshez egyszerűsített gyakorlóváltozat. A valódi jazzben a swing nem merev rács – tempótól, stílustól és kifejezéstől függően könnyedebb, lazább vagy élesebb. A diktálásban mindkét esetben ugyanazokat a leírt nyolcadokat jegyzed le.</p>
        </div>
      </div>`
  }))
});
