// Lauscher • Wissen – copy/production
"use strict";

registerData("PRODUCTION_REFERENCE_COPY", {
  sec1Tag: text({
    "de": "1. Frequenz-Landkarte",
    "en": "1. Frequency Map",
    "fr": "1. Carte des fréquences",
    "es": "1. Mapa de frecuencias",
    "it": "1. Mappa delle frequenze",
    "nl": "1. Frequentiekaart",
    "da": "1. Frekvenskart",
    "no": "1. Frekvenskart",
    "pl": "1. Mapa częstotliwości",
    "cs": "1. Mapa frekvencí",
    "tr": "1. Frekans Haritası",
    "uk": "1. Карта частот",
    "ur": "1. فریکوئنسی نقشہ",
    "ar": "1. خريطة الترددات",
    sv: "1. Frekvenskarta",
    el: "1. Χάρτης συχνοτήτων",
    fi: "1. Taajuuskartta",
    pt: "1. Mapa de frequências",
    ja: "1. 周波数の地図",
    ko: "1. 주파수 지도",
    hu: "1. Frekvenciatérkép"
  }),
  sec1Chip: "63 Hz → 12 kHz",
  sec1Title: text({
    "de": "Das Frequenzspektrum: Wo jedes Instrument zu Hause ist",
    "en": "The Frequency Spectrum: Where Every Instrument Lives",
    "fr": "Le spectre de fréquences : où vit chaque instrument",
    "es": "El espectro de frecuencias: dónde vive cada instrumento",
    "it": "Lo spettro delle frequenze: dove vive ogni strumento",
    "nl": "Het frequentiespectrum: waar elk instrument thuishoort",
    "da": "Frekvensspektret: hvor hvert instrument hører hjemme",
    "no": "Frekvensspekteret: hvor hvert instrument hører hjemme",
    "pl": "Widmo częstotliwości: gdzie mieszka każdy instrument",
    "cs": "Frekvenční spektrum: kde je který nástroj doma",
    "tr": "Frekans Spektrumu: Her Enstrümanın Yaşadığı Yer",
    "uk": "Частотний спектр: де живе кожен інструмент",
    "ur": "فریکوئنسی اسپیکٹرم: ہر ساز کہاں رہتا ہے",
    "ar": "الطيف الترددي: أين يسكن كل آلة في المكس",
    sv: "Frekvensspektrumet: här bor varje instrument",
    el: "Το φάσμα συχνοτήτων: πού κατοικεί κάθε όργανο",
    fi: "Taajuusspektri: missä mikin soitin asuu",
    pt: "O espectro de frequências: onde cada instrumento mora",
    ja: "周波数の世界：どの楽器がどこに？",
    ko: "주파수 스펙트럼: 악기마다 사는 곳",
    hu: "A frekvenciaspektrum: hol van otthon az egyes hangszer"
  }),
  sec1Lead: text({
    "de": "Wir hören ungefähr <strong>20 Hz bis 20 kHz</strong>, und zwar in <strong>Oktaven</strong>: Jede Verdopplung (<code>125 → 250 → 500 Hz</code>) klingt wie ein gleich großer Schritt. Deshalb ist im Bild jede Oktave gleich breit. Die Balken zeigen die Grundtöne, die gestrichelten Linien ihre Obertöne. Tippe auf ein Band, dann wird es im <strong>Rosa Rauschen</strong> angehoben. Das verteilt gleich viel Energie auf jede Oktave und eignet sich darum zum EQ-Üben.",
    "en": "We hear roughly <strong>20 Hz to 20 kHz</strong>, and we hear it in <strong>octaves</strong>: every doubling (<code>125 → 250 → 500 Hz</code>) sounds like an equal step. That is why every octave is equally wide in the picture. Bars show the fundamentals, dashed lines their overtones. Tap a band to boost it within <strong>pink noise</strong>, which carries equal energy per octave and is therefore ideal for EQ practice."
  }),
  sec1BandLabel: text({
    "de": "Frequenzband",
    "en": "Frequency band"
  }),
  sec1Aria: text({
    "de": "Frequenzachse mit Instrumenten, hervorgehoben: {band}",
    "en": "Frequency axis with instruments, highlighted: {band}"
  }),
  sec1Sources: {
    "bass": text({
      "de": "E-Bass",
      "en": "Bass"
    }),
    "guitar": text({
      "de": "E-Gitarre",
      "en": "Guitar"
    }),
    "voice": text({
      "de": "Gesang",
      "en": "Voice"
    }),
    "violin": text({
      "de": "Geige",
      "en": "Violin"
    }),
    "piano": text({
      "de": "Klavier",
      "en": "Piano"
    })
  },
  btnEqAb: "▶ EQ A/B",
  btnTone: text({
    "de": "▶ Ton",
    "en": "▶ Tone",
    "fr": "▶ Son",
    "es": "▶ Tono",
    "it": "▶ Tono",
    "nl": "▶ Toon",
    "da": "▶ Tone",
    "no": "▶ Tone",
    "pl": "▶ Ton",
    "cs": "▶ Tón",
    "tr": "▶ Ton",
    "uk": "▶ Тон",
    "ur": "▶ ٹون",
    "ar": "▶ نغمة",
    sv: "▶ Ton",
    el: "▶ Τόνος",
    fi: "▶ Ääni",
    pt: "▶ Tom",
    ja: "▶ 音",
    ko: "▶ 음",
    hu: "▶ Hang"
  }),
  bands: [
    {
      hz: 63,
      title: text({
        "de": "63 Hz • Subbass",
        "en": "63 Hz • Sub-Bass",
        "fr": "63 Hz • Infra-basse",
        "es": "63 Hz • Subgrave",
        "it": "63 Hz • Sub-bassi",
        "nl": "63 Hz • Subbas",
        "da": "63 Hz • Subbas",
        "no": "63 Hz • Subbass",
        "pl": "63 Hz • Subbas",
        "cs": "63 Hz • Subbasy",
        "tr": "63 Hz • Sub-Bas",
        "uk": "63 Гц • Саб-бас",
        "ur": "63 Hz • سب باس",
        "ar": "63 Hz • سب-باص",
        sv: "63 Hz • Subbas",
        el: "63 Hz • Υπομπάσα",
        fi: "63 Hz • Alabasso",
        pt: "63 Hz • Subgrave",
        ja: "63 Hz • サブベース",
        ko: "63 Hz • 서브 베이스",
        hu: "63 Hz • Szubbasszus"
      }),
      range: "20 – 80 Hz",
      desc: text({
        "de": "Mehr spürbar als hörbar: tiefes Kick-Fundament, 808-Sub und Kino-Wucht. Zu viel davon frisst sofort den gesamten Headroom und dröhnt auf kleinen Boxen.",
        "en": "Felt more than heard: deep kick weight, 808 sub and cinema rumble. Too much eats up headroom fast and booms on small speakers.",
        "fr": "Plus ressenti qu’entendu : assise profonde de grosse caisse, sub 808 et ampleur cinéma. En excès, il dévore la marge (headroom) et fait vibrer les petites enceintes.",
        "es": "Se siente más que se oye: peso profundo del bombo, sub 808 y pegada de cine. En exceso devora el headroom y retumba en altavoces pequeños.",
        "it": "Più avvertito fisicamente che udito: fondamenta profonde di cassa, sub 808 e impatto cinematografico. In eccesso consuma headroom e rimbomba sui piccoli diffusori.",
        "nl": "Meer voelbaar dan hoorbaar: het diepe fundament van de kick, 808-sub en bioscoopdreun. Te veel hiervan vreet meteen je headroom op en dreunt op kleine speakers.",
        "da": "Føles mere end den høres: dyb stortrummetyngde, 808-sub og biografdur. For meget spiser hurtigt op headroom og buldrer i små højttalere.",
        "no": "Kjennes mer enn den høres: dyp basstrommetyngde, 808-sub og kinodur. For mye spiser raskt opp headroom og buldrer i små høyttalere.",
        "pl": "Bardziej odczuwalny niż słyszalny: głęboki dół stopy, sub 808 i kinowa potęga. Jego nadmiar błyskawicznie zjada headroom i buczy na małych głośnikach.",
        "cs": "Spíš cítit než slyšet: hluboký základ kopáku, sub z bicího automatu 808 a síla kina. Příliš mnoho hned spolkne celý headroom a na malých reproduktorech duní.",
        "tr": "Duyulmaktan çok hissedilir: derin kick temeli, 808 sub ve sinematik ağırlık. Fazlası headroom’u hızla tüketir ve küçük hoparlörlerde uğultu yapar.",
        "uk": "Більше відчувається тілом, ніж чується: глибока основа бочки, 808-саб і кіношний тиск. Надлишок швидко з’їдає хедрум і гуде на малих колонках.",
        "ur": "سنائی دینے سے زیادہ محسوس ہوتا ہے: گہرا کِک وزن، 808 سب اور فلمی دھمک۔ زیادہ ہو تو ہیڈروم ختم کر دیتا ہے اور چھوٹے اسپیکر پر گونجتا ہے۔",
        "ar": "يُحسّ أكثر مما يُسمع: عمق الكيك والـ808 والزخم السينمائي. الإفراط فيه يلتهم الهامش (Headroom) ويُحدث دويّاً في السماعات الصغيرة.",
        sv: "Känns mer än den hörs: djup tyngd i bastrumman, 808-sub och biomuller. För mycket äter snabbt upp headroom och dånar i små högtalare.",
        el: "Τα νιώθεις περισσότερο παρά τα ακούς: βαθύ kick, 808 και βουητό του σινεμά. Αν είναι πολλά, τρώνε γρήγορα το headroom και μπουκώνουν τα μικρά ηχεία.",
        fi: "Enemmän tunnetaan kuin kuullaan: syvän basarin paino, 808-alabasso ja elokuvateatterin jylinä. Liika syö nopeasti pelivaran ja kumisee pienissä kaiuttimissa.",
        pt: "Mais sentido que ouvido: peso profundo do bumbo, sub de 808 e tremor de cinema. Em excesso, consome rápido o headroom e embola em caixas pequenas.",
        ja: "聞こえるというより、体で感じる帯域です。深いキックの重さ、808のサブ、映画館の地響き。多すぎると余裕がすぐになくなり、小さなスピーカーではぼんやり響きます。",
        ko: "들린다기보다 몸으로 느껴져요. 킥의 깊은 바탕, 808 서브, 극장의 묵직함이에요. 지나치면 헤드룸을 바로 다 잡아먹고 작은 스피커에서는 웅웅거려요.",
        hu: "Inkább érezni, mint hallani: a lábdob mély alapja, 808-as szub és moziszerű erő. Ha túl sok, azonnal felemészti az egész tartalékot, és kis hangszórókon dübörög."
      })
    },
    {
      hz: 125,
      title: text({
        "de": "125 Hz • Bass & Druck",
        "en": "125 Hz • Bass & Punch",
        "fr": "125 Hz • Basse & Punch",
        "es": "125 Hz • Graves y Pegada",
        "it": "125 Hz • Bassi e Punch",
        "nl": "125 Hz • Bas & punch",
        "da": "125 Hz • Bas & tryk",
        "no": "125 Hz • Bass & trykk",
        "pl": "125 Hz • Bas i Uderzenie",
        "cs": "125 Hz • Basy a tlak",
        "tr": "125 Hz • Bas & Güç",
        "uk": "125 Гц • Бас і Щільність",
        "ur": "125 Hz • باس اور پنچ",
        "ar": "125 Hz • الباص والقوة",
        sv: "125 Hz • Bas & tryck",
        el: "125 Hz • Μπάσα και δύναμη",
        fi: "125 Hz • Basso ja isku",
        pt: "125 Hz • Grave e punch",
        ja: "125 Hz • 低音とパンチ",
        ko: "125 Hz • 베이스와 힘",
        hu: "125 Hz • Basszus és nyomás"
      }),
      range: "80 – 180 Hz",
      desc: text({
        "de": "Wärme und körperlicher Punch von E-Bass, Kick-Kessel und tiefer Männerstimme. Hier entscheidet sich, ob das Fundament trägt oder wummert.",
        "en": "Warmth and physical punch of bass guitar, kick body and low male vocals. Decides whether the low end feels tight or bloated.",
        "fr": "Chaleur et impact physique de la basse, du fût de grosse caisse et des voix graves. Décide si la fondation porte ou bourdonne.",
        "es": "Calidez y cuerpo del bajo, el bombo y las voces graves. Define si la base suena firme o emborronada.",
        "it": "Calore e spinta fisica di basso elettrico, corpo della cassa e voci gravi. Determina se la base è solida o gonfia.",
        "nl": "Warmte en fysieke punch van basgitaar, de body van de kick en lage mannenstemmen. Hier wordt bepaald of het laag strak draagt of wollig dreunt.",
        "da": "Varme og fysisk tryk i basguitar, stortrommekrop og dybe mandsstemmer. Afgørende for om bunden føles stram eller oppustet.",
        "no": "Varme og fysisk trøkk i bassgitar, basstrommekropp og dype mannsstemmer. Avgjørende for om bunnen føles stram eller oppblåst.",
        "pl": "Ciepło i fizyczny cios gitary basowej, korpusu stopy i niskiego wokalu. Decyduje, czy fundament jest zwarty, czy rozlazły.",
        "cs": "Teplo a tělesný úder baskytary, těla kopáku a hlubokého mužského hlasu. Tady se rozhoduje, jestli základ nese, nebo duní.",
        "tr": "Bas gitar, kick gövdesi ve pes vokallerin sıcaklığı ve fiziksel vuruşu. Temelin sıkı mı yoksa şişkin mi olacağını belirler.",
        "uk": "Тепло й фізичний удар бас-гітари, корпусу бочки та низького голосу. Вирішує, чи звучить фундамент зібрано чи розмито.",
        "ur": "باس گٹار، کِک باڈی اور بھاری آواز کی گرمائش اور دھکا۔ یہی طے کرتا ہے کہ بنیاد مضبوط ہے یا بوجھل۔",
        "ar": "دفء وضربة الباص وجسم الكيك والأصوات الرجالية العميقة. يحدّد هل الأساس متماسك أم منتفخ.",
        sv: "Värme och kroppslig tyngd i elbas, bastrumma och låga mansröster. Avgör om botten känns stram eller svullen.",
        el: "Ζεστασιά και σωματική δύναμη στο ηλεκτρικό μπάσο, στο σώμα του kick και στις χαμηλές αντρικές φωνές. Εδώ κρίνεται αν τα χαμηλά ακούγονται σφιχτά ή φουσκωμένα.",
        fi: "Bassokitaran, basarin rungon ja matalan miesäänen lämpö ja voima. Ratkaisee, tuntuuko alapää tiukalta vai pöhöttyneeltä.",
        pt: "Calor e impacto físico do baixo, corpo do bumbo e vozes masculinas graves. Decide se o grave soa firme ou inchado.",
        ja: "ベース、キックの胴鳴り、低い男声の温かさと力強さ。低音が引き締まって聞こえるか、膨らみすぎるかが、ここで決まります。",
        ko: "베이스 기타, 킥의 몸통, 낮은 남자 목소리의 따뜻함과 몸에 와닿는 힘이에요. 바탕이 든든한지 벙벙한지가 여기서 정해져요.",
        hu: "A basszusgitár, a lábdob teste és a mély férfihang melegsége és ereje. Itt dől el, hogy hordoz-e az alap, vagy dübörög."
      })
    },
    {
      hz: 250,
      title: text({
        "de": "250 Hz • Fülle / Matsch",
        "en": "250 Hz • Body / Mud",
        "fr": "250 Hz • Corps / Boue",
        "es": "250 Hz • Cuerpo / Barro",
        "it": "250 Hz • Corpo / Fango",
        "nl": "250 Hz • Body / Modder",
        "da": "250 Hz • Fylde / grums",
        "no": "250 Hz • Fylde / grums",
        "pl": "250 Hz • Pełnia / Muł",
        "cs": "250 Hz • Plnost / bláto",
        "tr": "250 Hz • Dolgunluk / Çamur",
        "uk": "250 Гц • Тіло / Каламуть",
        "ur": "250 Hz • گہرائی / گدلاپن",
        "ar": "250 Hz • الامتلاء / العكارة",
        sv: "250 Hz • Fyllighet / grötighet",
        el: "250 Hz • Γεμάτο / Λάσπη",
        fi: "250 Hz • Täyteläisyys / muta",
        pt: "250 Hz • Corpo / embolado",
        ja: "250 Hz • 厚み／こもり",
        ko: "250 Hz • 풍성함 / 뭉개짐",
        hu: "250 Hz • Teltség / sár"
      }),
      range: "180 – 350 Hz",
      desc: text({
        "de": "Körper für Gitarren, Klavier und Gesang – aber die häufigste <strong>Matsch-Zone</strong>, wenn sich zu viele Spuren hier stapeln. Sanftes Absenken räumt sofort auf.",
        "en": "Fullness for guitars, piano and vocals — yet the classic <strong>mud zone</strong> when too many tracks stack up. Gentle cuts clear a mix instantly.",
        "fr": "Épaisseur des guitares, du piano et du chant — mais <strong>zone boueuse</strong> classique quand trop de pistes s’y empilent. Un léger creux nettoie tout de suite.",
        "es": "Cuerpo para guitarras, piano y voz, pero es la clásica <strong>zona de barro</strong> si se acumulan demasiadas pistas. Un recorte suave aclara al instante.",
        "it": "Corposità per chitarre, pianoforte e voce — ma è la classica <strong>zona fangosa</strong> se troppe tracce si sovrappongono. Un lieve taglio ripulisce subito.",
        "nl": "Volheid voor gitaren, piano en zang — maar ook de beruchtste <strong>modderzone</strong> als er zich te veel sporen opstapelen. Een subtiele verlaging ruimt de mix meteen op.",
        "da": "Fylde for guitarer, klaver og vokal – men også den klassiske <strong>grumssonen</strong> når for mange spor hober sig op. Let dæmpning rydder mixet umiddelbart.",
        "no": "Fylde for gitarer, piano og vokal – men også den klassiske <strong>grumssonen</strong> når for mange spor hoper seg opp. Lett demping rydder miksen umiddelbart.",
        "pl": "Ciało gitar, pianina i głosu — ale też klasyczna <strong>strefa mułu</strong>, gdy nakłada się tam zbyt wiele śladów. Delikatne podcięcie natychmiast oczyszcza miks.",
        "cs": "Tělo pro kytary, klavír a zpěv – ale také nejčastější <strong>blátivá oblast</strong>, když se tu navrší příliš mnoho stop. Jemné zeslabení zvuk hned vyčistí.",
        "tr": "Gitar, piyano ve vokal gövdesi — ancak çok kanal burada birikirse klasik <strong>çamur bölgesi</strong> olur. Hafif bir kesim miksi hemen açar.",
        "uk": "Повнота гітар, фортепіано та вокалу — але й класична <strong>зона бруду</strong>, коли тут скупчується забагато доріжок. Легке прибирання миттєво очищує мікс.",
        "ur": "گٹار، پیانو اور آواز کا وزن — مگر زیادہ ٹریکس جمع ہوں تو مشہور <strong>مَڈ (گدلاپن) زون</strong> بن جاتا ہے۔ ہلکی کٹائی مکس کو فوراً صاف کر دیتی ہے۔",
        "ar": "جسم الجيتار والبيانو والغناء — لكنها أشهر <strong>منطقة عكارة (Mud)</strong> عند تكدّس عدة مسارات. خفض لطيف ينظّف المكس فوراً.",
        sv: "Ger fyllighet åt gitarrer, piano och sång, men är också den klassiska <strong>grötzonen</strong> när för många spår ligger på varandra. Mjuka sänkningar gör mixen klarare direkt.",
        el: "Γεμάτος ήχος για κιθάρα, πιάνο και φωνή, αλλά και η κλασική <strong>ζώνη της λάσπης</strong> όταν στοιβάζονται πολλά όργανα. Λίγο κόψιμο εδώ καθαρίζει αμέσως μια μίξη.",
        fi: "Täyteläisyyttä kitaroille, pianolle ja laululle – mutta myös klassinen <strong>muta-alue</strong>, kun liian moni raita kasautuu. Kevyet leikkaukset selkeyttävät miksin heti.",
        pt: "Corpo de guitarras, piano e vozes, mas também a clássica <strong>zona do embolado</strong> quando pistas demais se acumulam. Cortes suaves limpam a mix na hora.",
        ja: "ギター、ピアノ、歌の豊かさ。ただし、トラックが重なりすぎると<strong>こもりやすい帯域</strong>でもあります。少し抑えるだけで、ミックスがすぐにすっきりします。",
        ko: "기타, 피아노, 노래의 몸통이에요. 하지만 트랙이 너무 많이 쌓이면 가장 흔한 <strong>뭉개짐 구역</strong>이 돼요. 살짝 줄이면 바로 정리돼요.",
        hu: "A gitárok, a zongora és az ének teste – egyben a leggyakoribb <strong>sáros sáv</strong>, ha túl sok hangszer halmozódik itt. Egy finom vágás azonnal rendet tesz."
      })
    },
    {
      hz: 500,
      title: text({
        "de": "500 Hz • Holz & Karton",
        "en": "500 Hz • Wood & Boxy",
        "fr": "500 Hz • Bois & Carton",
        "es": "500 Hz • Madera y Cartón",
        "it": "500 Hz • Legno e Cartone",
        "nl": "500 Hz • Hout & dozig",
        "da": "500 Hz • Tre & dåselyd",
        "no": "500 Hz • Tre & bokslyd",
        "pl": "500 Hz • Drewno i Karton",
        "cs": "500 Hz • Dřevo a karton",
        "tr": "500 Hz • Ahşap & Karton",
        "uk": "500 Гц • Дерево й Картон",
        "ur": "500 Hz • لکڑی اور ڈبہ پن",
        "ar": "500 Hz • الخشب والصندوقية",
        sv: "500 Hz • Trä & kartong",
        el: "500 Hz • Ξύλο και χαρτόκουτο",
        fi: "500 Hz • Puu ja pahvi",
        pt: "500 Hz • Madeira e caixote",
        ja: "500 Hz • 木の響きと箱鳴り",
        ko: "500 Hz • 나무와 상자",
        hu: "500 Hz • Fa és karton"
      }),
      range: "350 – 750 Hz",
      desc: text({
        "de": "Holzige Wärme bei Akustik-Instrumenten; überbetont klingt der Mix sofort hohl, pappig oder „wie aus einem Pappkarton“.",
        "en": "Woody warmth in acoustic instruments; overdone, a mix quickly sounds hollow, boxy or cardboard-like.",
        "fr": "Chaleur boisée des instruments acoustiques ; trop poussée, elle donne un son creux ou « en boîte en carton ».",
        "es": "Calidez de madera en instrumentos acústicos; si sobra, la mezcla suena hueca o «a caja de cartón».",
        "it": "Calore legnoso degli strumenti acustici; se esagerata, il mix suona cavo o «a scatola di cartone».",
        "nl": "Houterige warmte bij akoestische instrumenten; als dit te sterk aanwezig is, klinkt een mix al snel hol, dozig of kartonachtig.",
        "da": "Træagtig varme i akustiske instrumenter; overdrives den, lyder mixet hurtigt hul, boksagtig eller papagtig.",
        "no": "Treaktig varme i akustiske instrumenter; overdrives den, låter miksen raskt hul, boksaktig eller pappaktig.",
        "pl": "Drewniane ciepło instrumentów akustycznych; w nadmiarze miks brzmi pusto lub «jak z kartonowego pudła».",
        "cs": "Dřevité teplo akustických nástrojů; když je pásma příliš, zní mix hned dutě, papírově nebo „jako z krabice“.",
        "tr": "Akustik enstrümanların ahşap sıcaklığı; abartıldığında miks boş veya «karton kutu gibi» tınlar.",
        "uk": "Дерев’яна теплота акустичних інструментів; у надлишку мікс звучить порожньо або «як із картонної коробки».",
        "ur": "اکوسٹک سازوں کی گرمائش؛ زیادہ ہو جائے تو آواز کھوکھلی یا «گتے کے ڈبے جیسی» لگتی ہے۔",
        "ar": "دفء خشبي للآلات الأكوستيكية؛ زيادتها تجعل المكس مجوّفاً أو «كأنه داخل صندوق كرتون».",
        sv: "Träig värme i akustiska instrument. För mycket får mixen att snabbt låta ihålig, instängd eller som ur en kartong.",
        el: "Ξύλινη ζεστασιά στα ακουστικά όργανα. Με υπερβολή η μίξη ακούγεται γρήγορα κούφια, σαν μέσα σε κουτί.",
        fi: "Akustisten soittimien puumainen lämpö; liioiteltuna miksi kuulostaa nopeasti ontolta, laatikkomaiselta tai pahviselta.",
        pt: "Calor amadeirado em instrumentos acústicos. Em excesso, a mix logo soa oca, encaixotada, com cara de papelão.",
        ja: "アコースティック楽器の、木のような温かさ。多すぎると、空洞、箱、段ボールのような響きになります。",
        ko: "어쿠스틱 악기의 나무 같은 따뜻함이에요. 지나치면 믹스가 바로 텅 비고 먹먹하게, ‘종이 상자 속에서 나는 것처럼’ 들려요.",
        hu: "Fás melegség az akusztikus hangszereknél; ha túl sok, a keverék azonnal üreges, papírszerű lesz, „mintha kartondobozból szólna”."
      })
    },
    {
      hz: 1000,
      title: text({
        "de": "1 kHz • Kern & Nase",
        "en": "1 kHz • Core & Nasal",
        "fr": "1 kHz • Noyau & Nasal",
        "es": "1 kHz • Núcleo y Nasal",
        "it": "1 kHz • Nucleo e Nasale",
        "nl": "1 kHz • Kern & nasaal",
        "da": "1 kHz • Kerne & nasalitet",
        "no": "1 kHz • Kjerne & nasalitet",
        "pl": "1 kHz • Rdzeń i Nosowość",
        "cs": "1 kHz • Jádro a nos",
        "tr": "1 kHz • Çekirdek & Geniz",
        "uk": "1 кГц • Ядро й Гнусавість",
        "ur": "1 kHz • مرکز اور نکیلاپن",
        "ar": "1 kHz • القلب والغُنّة",
        sv: "1 kHz • Kärna & näsa",
        el: "1 kHz • Πυρήνας και μύτη",
        fi: "1 kHz • Ydin ja nenä",
        pt: "1 kHz • Núcleo e nasal",
        ja: "1 kHz • 芯と鼻にかかった音",
        ko: "1 kHz • 중심과 코",
        hu: "1 kHz • Mag és orr"
      }),
      range: text({
        "de": "750 Hz – 1,5 kHz",
        "en": "750 Hz – 1.5 kHz",
        "fr": "750 Hz – 1,5 kHz",
        "es": "750 Hz – 1,5 kHz",
        "it": "750 Hz – 1,5 kHz",
        "nl": "750 Hz – 1,5 kHz",
        "da": "750 Hz – 1,5 kHz",
        "no": "750 Hz – 1,5 kHz",
        "pl": "750 Hz – 1,5 kHz",
        "cs": "750 Hz – 1,5 kHz",
        "tr": "750 Hz – 1,5 kHz",
        "uk": "750 Hz – 1.5 kHz",
        "ur": "750 Hz – 1.5 kHz",
        "ar": "750 Hz – 1.5 kHz",
        sv: "750 Hz – 1,5 kHz",
        el: "750 Hz – 1,5 kHz",
        fi: "750 Hz – 1,5 kHz",
        pt: "750 Hz – 1,5 kHz",
        ja: "750 Hz〜1.5 kHz",
        ko: "750 Hz – 1.5 kHz",
        hu: "750 Hz – 1,5 kHz"
      }),
      desc: text({
        "de": "Zentraler Ankerpunkt fast jeder Melodie – trägt auch auf winzigen Handy-Lautsprechern. Zuviel davon wirkt schnell nasal oder quäkend.",
        "en": "Central anchor of almost every melody — translates even on tiny phone speakers. Too much turns nasal or honky.",
        "fr": "Ancre centrale de presque chaque mélodie — reste lisible même sur un haut-parleur de téléphone. En excès, le timbre devient nasal.",
        "es": "Ancla central de casi toda melodía: se distingue incluso en altavoces de móvil. En exceso suena nasal.",
        "it": "Ancora centrale di quasi ogni melodia: resta leggibile anche dagli altoparlanti di uno smartphone. In eccesso diventa nasale.",
        "nl": "Centraal ankerpunt van bijna elke melodie — komt zelfs door op piepkleine telefoonspeakers. Te veel hiervan klinkt al snel nasaal of toeterig.",
        "da": "Centralt anker for næsten enhver melodi – bærer selv gennem små mobilhøjttalere. For meget bliver nasalt eller dyttende.",
        "no": "Sentralt anker for nesten enhver melodi – bærer selv gjennom små mobilhøyttalere. For mye blir nasalt eller tutete.",
        "pl": "Centralny punkt oparcia niemal każdej melodii — czytelny nawet na głośniku telefonu. Nadmiar brzmi nosowo.",
        "cs": "Ústřední opěrný bod skoro každé melodie – nese i na miniaturních reproduktorech telefonu. Příliš mnoho působí rychle nosově nebo kvákavě.",
        "tr": "Neredeyse her melodinin merkez çıpası — minik telefon hoparlörlerinde bile duyulur. Fazlası genizden gelir.",
        "uk": "Центральна опора майже кожної мелодії — читається навіть на динаміку смартфона. Надлишок звучить гнусаво.",
        "ur": "تقریباً ہر دھن کا مرکزی سہارا — فون کے چھوٹے اسپیکر پر بھی سنائی دیتا ہے۔ زیادہ ہو تو ناک سے بولی آواز لگتی ہے۔",
        "ar": "المرساة الوسطى لمعظم الألحان — تبقى مسموعة حتى على سماعة الهاتف الصغيرة. الإفراط يبدو أنفياً.",
        sv: "Det centrala ankaret i nästan alla melodier, hörs även i små mobilhögtalare. För mycket låter nasalt eller tutigt.",
        el: "Κεντρική άγκυρα σχεδόν κάθε μελωδίας, ακούγεται ακόμη και στα μικρά ηχεία του κινητού. Αν είναι πολύ, γίνεται ένρινο.",
        fi: "Lähes jokaisen melodian keskeinen ankkuri – kuuluu jopa puhelimen pienestä kaiuttimesta. Liika muuttuu nasaaliksi tai honottavaksi.",
        pt: "Âncora central de quase toda melodia: aparece até no alto-falante minúsculo do celular. Em excesso, soa nasal, como uma buzina.",
        ja: "ほとんどすべてのメロディの中心です。スマートフォンの小さなスピーカーでも、しっかり聞こえます。多すぎると、鼻にかかった音になります。",
        ko: "거의 모든 멜로디의 중심이에요. 아주 작은 휴대폰 스피커에서도 잘 들려요. 지나치면 금방 콧소리나 꽥꽥거리는 소리가 돼요.",
        hu: "Szinte minden dallam központi támpontja – egy egészen kis telefonhangszórón is átjön. Ha túl sok, hamar orrhangú vagy kvákogó lesz."
      })
    },
    {
      hz: 2000,
      title: text({
        "de": "2 kHz • Präsenz & Attack",
        "en": "2 kHz • Presence & Attack",
        "fr": "2 kHz • Présence & Attaque",
        "es": "2 kHz • Presencia y Ataque",
        "it": "2 kHz • Presenza e Attacco",
        "nl": "2 kHz • Presentie & attack",
        "da": "2 kHz • Præsens & anslag",
        "no": "2 kHz • Presens & anslag",
        "pl": "2 kHz • Prezencja i Atak",
        "cs": "2 kHz • Prezence a úder",
        "tr": "2 kHz • Parlaklık & Atak",
        "uk": "2 кГц • Присутність і Атака",
        "ur": "2 kHz • وضاحت اور اٹیک",
        "ar": "2 kHz • الحضور والهجوم",
        sv: "2 kHz • Närvaro & attack",
        el: "2 kHz • Παρουσία και attack",
        fi: "2 kHz • Läsnäolo ja isku",
        pt: "2 kHz • Presença e ataque",
        ja: "2 kHz • 存在感とアタック",
        ko: "2 kHz • 존재감과 어택",
        hu: "2 kHz • Jelenlét és attack"
      }),
      range: text({
        "de": "1,5 – 3 kHz",
        "en": "1.5 – 3 kHz",
        "fr": "1,5 – 3 kHz",
        "es": "1,5 – 3 kHz",
        "it": "1,5 – 3 kHz",
        "nl": "1,5 – 3 kHz",
        "da": "1,5 – 3 kHz",
        "no": "1,5 – 3 kHz",
        "pl": "1,5 – 3 kHz",
        "cs": "1,5 – 3 kHz",
        "tr": "1,5 – 3 kHz",
        "uk": "1.5 – 3 kHz",
        "ur": "1.5 – 3 kHz",
        "ar": "1.5 – 3 kHz",
        sv: "1,5 – 3 kHz",
        el: "1,5 – 3 kHz",
        fi: "1,5 – 3 kHz",
        pt: "1,5 – 3 kHz",
        ja: "1.5〜3 kHz",
        ko: "1.5 – 3 kHz",
        hu: "1,5–3 kHz"
      }),
      desc: text({
        "de": "Sprachverständlichkeit, Plektrum-Anschlag, Snare-Knack und Durchsetzungskraft. In diesem Bereich ist das menschliche Ohr besonders empfindlich.",
        "en": "Vocal clarity, pick attack, snare crack and focus. Human ears are especially sensitive in this zone.",
        "fr": "Intelligibilité des paroles, attaque du médiator, claquement de caisse claire. L’oreille humaine est très sensible dans cette zone.",
        "es": "Inteligibilidad de la voz, ataque de púa y chasquido de caja. El oído humano es especialmente sensible aquí.",
        "it": "Intelligibilità vocale, attacco del plettro e schiocco del rullante. L’orecchio umano è molto sensibile in questa fascia.",
        "nl": "Spraakverstaanbaarheid, plectrumaanslag, de klik van de snare en definitie. Voor dit gebied is het menselijk oor extra gevoelig.",
        "da": "Vokalklarhed, plekteranslag, lilletrommesmæld og fokus. Menneskeøret er ekstra følsomt i dette område.",
        "no": "Vokalklarhet, plekteranslag, skarptrommesmell og fokus. Menneskeøret er ekstra følsomt i dette området.",
        "pl": "Zrozumiałość słów, klik kostki i trzask werbla. Ludzkie ucho jest w tym zakresie szczególnie wrażliwe.",
        "cs": "Srozumitelnost řeči, úder trsátka, lupnutí malého bubnu a průraznost. V této oblasti je lidské ucho obzvlášť citlivé.",
        "tr": "Konuşma anlaşılırlığı, pena vuruşu ve trampet çıtırtısı. İnsan kulağı bu bölgede özellikle hassastır.",
        "uk": "Розбірливість тексту, удар медіатора й клацання малого барабана. Людське вухо особливо чутливе саме тут.",
        "ur": "الفاظ کی صفائی، پِک کی چوٹ اور سنیئر کا چٹخاؤ۔ انسانی کان اس حصے میں خاص طور پر حساس ہے۔",
        "ar": "وضوح الكلام ونقرة الريشة وفرقعات السنير. الأذن البشرية حساسة للغاية في هذه المنطقة.",
        sv: "Tydlig sång, plektrumanslag, smäll i virveln och fokus. Örat är extra känsligt i det här området.",
        el: "Καθαρότητα της φωνής, attack της πένας, σκάσιμο του snare και εστίαση. Σε αυτή τη ζώνη το αυτί είναι ιδιαίτερα ευαίσθητο.",
        fi: "Laulun selkeys, plektran isku, virvelin läiskähdys ja tarkkuus. Ihmiskorva on tällä alueella erityisen herkkä.",
        pt: "Clareza da voz, ataque da palheta, estalo da caixa e foco. O ouvido humano é especialmente sensível nessa zona.",
        ja: "歌のはっきりした発音、ピックの立ち上がり、スネアの鋭さ、音の輪郭。人の耳が特に敏感な帯域です。",
        ko: "말의 또렷함, 피크가 닿는 소리, 스네어의 딱 하는 소리, 뚫고 나오는 힘이에요. 사람의 귀는 이 영역에 특히 예민해요.",
        hu: "Beszédérthetőség, pengető koppanása, a pergő csattanása és átütőerő. Ebben a tartományban különösen érzékeny az emberi fül."
      })
    },
    {
      hz: 4000,
      title: text({
        "de": "4 kHz • Direktheit & Biss",
        "en": "4 kHz • Bite & Directness",
        "fr": "4 kHz • Mordant & Proximité",
        "es": "4 kHz • Mordida y Cercanía",
        "it": "4 kHz • Morso e Vicinanza",
        "nl": "4 kHz • Bite & directheid",
        "da": "4 kHz • Bid & nærhed",
        "no": "4 kHz • Bitt & nærhet",
        "pl": "4 kHz • Krawędź i Bliskość",
        "cs": "4 kHz • Přímost a ostrost",
        "tr": "4 kHz • Keskinlik & Yakınlık",
        "uk": "4 кГц • Різкість і Близькість",
        "ur": "4 kHz • تیزی اور قربت",
        "ar": "4 kHz • الحدّة والمباشرة",
        sv: "4 kHz • Direkthet & bett",
        el: "4 kHz • Αμεσότητα και δάγκωμα",
        fi: "4 kHz • Suoruus ja purevuus",
        pt: "4 kHz • Mordida e definição",
        ja: "4 kHz • 鋭さと近さ",
        ko: "4 kHz • 직접감과 날카로움",
        hu: "4 kHz • Közvetlenség és harapás"
      }),
      range: text({
        "de": "3 – 5,5 kHz",
        "en": "3 – 5.5 kHz",
        "fr": "3 – 5,5 kHz",
        "es": "3 – 5,5 kHz",
        "it": "3 – 5,5 kHz",
        "nl": "3 – 5,5 kHz",
        "da": "3 – 5,5 kHz",
        "no": "3 – 5,5 kHz",
        "pl": "3 – 5,5 kHz",
        "cs": "3 – 5,5 kHz",
        "tr": "3 – 5,5 kHz",
        "uk": "3 – 5.5 kHz",
        "ur": "3 – 5.5 kHz",
        "ar": "3 – 5.5 kHz",
        sv: "3 – 5,5 kHz",
        el: "3 – 5,5 kHz",
        fi: "3 – 5,5 kHz",
        pt: "3 – 5,5 kHz",
        ja: "3〜5.5 kHz",
        ko: "3 – 5.5 kHz",
        hu: "3–5,5 kHz"
      }),
      desc: text({
        "de": "Konsonanten, Gitarren-Biss und Nähe „vor der Nase“. Vorsichtig dosieren: Zu viel lässt die Ohren schnell ermüden.",
        "en": "Consonants, guitar edge and upfront closeness. Use with care — too much causes ear fatigue quickly.",
        "fr": "Consonnes, mordant des guitares et sensation de proximité immédiate. À doser avec soin pour éviter la fatigue auditive.",
        "es": "Consonantes, filo de guitarras y sensación directa al frente. Dosificar con cuidado para no fatigar el oído.",
        "it": "Consonanti, graffio delle chitarre e senso di immediatezza in primo piano. Dosare con cautela per evitare affaticamento.",
        "nl": "Medeklinkers, gitaar-bite en nabijheid recht voor je neus. Doseer voorzichtig: te veel maakt de oren snel moe.",
        "da": "Konsonanter, guitarkant og direkte nærhed. Brug med varsomhed – for meget giver hurtigt øretræthed.",
        "no": "Konsonanter, gitarkant og direkte nærhet. Bruk med varsomhet – for mye gir raskt øretretthet.",
        "pl": "Spółgłoski, pazur gitar i wrażenie bezpośredniości na samym przodzie. Stosuj ostrożnie — nadmiar szybko męczy słuch.",
        "cs": "Souhlásky, ostrost kytary a blízkost „přímo před nosem“. Dávkuj opatrně: příliš mnoho uši rychle unaví.",
        "tr": "Ünsüz harfler, gitar ısırığı ve ön planda netlik. Dikkatli kullanılmalıdır; fazlası kulak yorgunluğu yapar.",
        "uk": "Приголосні, гострота гітар і відчуття близькості на передньому плані. Дозуйте обережно, щоб не втомлювати слух.",
        "ur": "حروفِ صحیح، گٹار کی دھار اور بالکل سامنے ہونے کا احساس۔ احتیاط سے استعمال کریں ورنہ کان جلد تھک جاتے ہیں۔",
        "ar": "الحروف الساكنة وحدّة الجيتار وإحساس القرب الأمامي. تُستخدم بحذر لأن الإفراط يُتعب الأذن سريعاً.",
        sv: "Konsonanter, skärpa i gitarren och direkt närhet. Använd med måtta, för mycket tröttar snabbt ut örat.",
        el: "Σύμφωνα, κόψη της κιθάρας και αίσθηση ότι ο ήχος είναι μπροστά σου. Με προσοχή, γιατί η υπερβολή κουράζει γρήγορα το αυτί.",
        fi: "Konsonantit, kitaran terä ja vahva läheisyys. Käytä harkiten – liika väsyttää korvan nopeasti.",
        pt: "Consoantes, corte da guitarra e proximidade direta. Use com cuidado: em excesso, cansa o ouvido rapidamente.",
        ja: "子音、ギターの鋭さ、すぐ近くにいるような感じ。多すぎると耳がすぐに疲れるので、控えめに使いましょう。",
        ko: "자음, 기타의 날, ‘바로 코앞’의 가까움이에요. 조심해서 쓰세요. 지나치면 귀가 금방 지쳐요.",
        hu: "Mássalhangzók, a gitár harapása és az „orrunk előtti” közelség. Óvatosan adagold: a túl sok hamar elfárasztja a fület."
      })
    },
    {
      hz: 8000,
      title: text({
        "de": "8 kHz • Brillanz & Glanz",
        "en": "8 kHz • Brilliance & Sheen",
        "fr": "8 kHz • Brillance & Éclat",
        "es": "8 kHz • Brillo y Chispa",
        "it": "8 kHz • Brillantezza",
        "nl": "8 kHz • Briljantie & glans",
        "da": "8 kHz • Brillans & glans",
        "no": "8 kHz • Briljans & glans",
        "pl": "8 kHz • Blask i Świeżość",
        "cs": "8 kHz • Brilance a lesk",
        "tr": "8 kHz • Işıltı & Parıltı",
        "uk": "8 кГц • Блиск і Свіжість",
        "ur": "8 kHz • چمک اور تازگی",
        "ar": "8 kHz • البريق واللمعان",
        sv: "8 kHz • Briljans & glans",
        el: "8 kHz • Λάμψη και γυαλάδα",
        fi: "8 kHz • Kirkkaus ja kiilto",
        pt: "8 kHz • Brilho",
        ja: "8 kHz • 輝きとつや",
        ko: "8 kHz • 선명함과 윤기",
        hu: "8 kHz • Csillogás és fény"
      }),
      range: "6 – 10 kHz",
      desc: text({
        "de": "Scharfe S-Laute (Sibilanz um 6–7 kHz), Becken-Schimmer und frischer Studio-Glanz bei Akustikgitarre und Gesang.",
        "en": "Crisp S-sounds (sibilance around 6–7 kHz), cymbal shimmer and fresh studio sheen on acoustic guitar and vocals.",
        "fr": "Sifflantes (« S » autour de 6–7 kHz), scintillement des cymbales et fraîcheur studio sur la guitare acoustique et la voix.",
        "es": "Sibilancia («S» hacia 6–7 kHz), brillo de platos y frescura de estudio en guitarra acústica y voz.",
        "it": "Sibilanti («S» intorno a 6–7 kHz), luccichio dei piatti e freschezza da studio su chitarra acustica e voce.",
        "nl": "Scherpe S-klanken (sibilantie rond 6–7 kHz), bekkenglans en frisse studioglans bij akoestische gitaar en zang.",
        "da": "Sprød s-lyde (sibilanter rundt 6–7 kHz), bækkenglans og frisk studioglans på akustisk guitar og vokal.",
        "no": "Sprø S-lyder (sibilanter rundt 6–7 kHz), cymbalkimmer og frisk studioglans på akustisk gitar og vokal.",
        "pl": "Sybilanty («S» ok. 6–7 kHz), migotanie talerzy i studyjna świeżość gitary akustycznej oraz wokalu.",
        "cs": "Ostré sykavky (sibilance kolem 6–7 kHz), třpyt činelů a svěží studiový lesk akustické kytary a zpěvu.",
        "tr": "Sert S sesleri (6–7 kHz sibilans), zil parıltısı ve akustik gitar ile vokalde taze stüdyo parlaklığı.",
        "uk": "Сибілянти («С» біля 6–7 кГц), мерехтіння тарілок і студійний блиск акустичної гітари та вокалу.",
        "ur": "تیز «س» کی آوازیں (6–7 kHz)، سمبلز کی جھنکار اور اکوسٹک گٹار و آواز میں اسٹوڈیو چمک۔",
        "ar": "أصوات السين الحادة (الصفير حول 6–7 kHz) وبريق الصنوج ونضارة الاستوديو للجيتار والغناء.",
        sv: "Tydliga s-ljud (sibilanter runt 6–7 kHz), skimmer i cymbalerna och fräsch studioglans på akustisk gitarr och sång.",
        el: "Καθαρά σίγμα (σφυρίγματα γύρω στα 6–7 kHz), λάμψη των πιατινιών και φρέσκια γυαλάδα σε ακουστική κιθάρα και φωνή.",
        fi: "Terävät s-äänteet (sihinä noin 6–7 kHz), symbaalien hohde sekä akustisen kitaran ja laulun raikas studiokiilto.",
        pt: "Sons de S nítidos (sibilância em torno de 6–7 kHz), cintilar dos pratos e brilho fresco de estúdio no violão e na voz.",
        ja: "はっきりしたサ行の音（歯擦音は6〜7 kHzあたり）、シンバルのきらめき、アコースティックギターと歌の新鮮なスタジオのつや。",
        ko: "날카로운 ‘ㅅ’ 소리(6–7 kHz 부근의 치찰음), 심벌의 반짝임, 어쿠스틱 기타와 노래의 신선한 스튜디오 윤기예요.",
        hu: "Éles sz-hangok (sziszegés 6–7 kHz körül), a cintányérok csillogása és friss stúdiófény az akusztikus gitáron és az éneken."
      })
    },
    {
      hz: 12000,
      title: text({
        "de": "12 kHz • Luft (Air)",
        "en": "12 kHz • Air",
        "fr": "12 kHz • Air",
        "es": "12 kHz • Aire (Air)",
        "it": "12 kHz • Aria (Air)",
        "nl": "12 kHz • Lucht (Air)",
        "da": "12 kHz • Luft",
        "no": "12 kHz • Luft",
        "pl": "12 kHz • Powietrze (Air)",
        "cs": "12 kHz • Vzduch (air)",
        "tr": "12 kHz • Hava (Air)",
        "uk": "12 кГц • Повітря (Air)",
        "ur": "12 kHz • ہوا (Air)",
        "ar": "12 kHz • الهواء (Air)",
        sv: "12 kHz • Luft (air)",
        el: "12 kHz • Αέρας",
        fi: "12 kHz • Ilma (air)",
        pt: "12 kHz • Ar",
        ja: "12 kHz • 空気感",
        ko: "12 kHz • 공기감 (에어)",
        hu: "12 kHz • Levegő (air)"
      }),
      range: "10 – 16 kHz",
      desc: text({
        "de": "Offener, seidiger „Air“-Schimmer über dem gesamten Mix – wie ein frisch geöffnetes Fenster ohne Schärfe.",
        "en": "Open, silky “air” above the entire mix — like cracking open a window without adding harshness.",
        "fr": "Voile soyeux et ouvert au-dessus de tout le mix — comme ouvrir une fenêtre sans ajouter d’agressivité.",
        "es": "Brillo abierto y sedoso sobre toda la mezcla, como abrir una ventana sin añadir estridencia.",
        "it": "Seta luminosa e ariosa sopra l’intero mix, come aprire una finestra senza aggiungere asprezza.",
        "nl": "Een open, zijdeachtige ‘air’-glans over de hele mix — alsof je een raam opendoet zonder dat het scherp wordt.",
        "da": "Åben, silkeblød »luft« over hele mixet – som at åbne et vindue på klem uden at det bliver skarpt.",
        "no": "Åpen, silkemyk «luft» over hele miksen – som å åpne et vindu på gløtt uten at det blir skarpt.",
        "pl": "Jedwabisty, otwarty oddech nad całym miksem — jak uchylenie okna bez dodawania ostrości.",
        "cs": "Otevřený, hedvábný třpyt „vzduchu“ nad celým mixem – jako čerstvě otevřené okno, bez ostrosti.",
        "tr": "Tüm miksin üzerinde ipeksi, açık «hava» parıltısı — sertlik eklemeden pencere açmak gibi.",
        "uk": "Шовковистий відкритий «повітряний» простір над усім міксом — ніби прочинити вікно без зайвої різкості.",
        "ur": "پورے مکس کے اوپر ریشمی اور کھلی «ہوا» کی جھلک — جیسے چبھن کے بغیر تازہ ہوا کی کھڑکی کھول دی ہو۔",
        "ar": "لمعان حريري مفتوح يطفو فوق المكس كله — كفتح نافذة من دون قسوة أو حدّة.",
        sv: "Öppen, silkeslen ”luft” över hela mixen, som när du öppnar ett fönster, men utan skärpa.",
        el: "Ανοιχτός, μεταξένιος «αέρας» πάνω από όλη τη μίξη, σαν να ανοίγεις ένα παράθυρο χωρίς να γίνεται αιχμηρός ο ήχος.",
        fi: "Avointa, silkkistä ”ilmaa” koko miksin yllä – kuin raottaisi ikkunaa, ilman terävyyttä.",
        pt: "“Ar” aberto e sedoso acima de toda a mix, como abrir uma fresta da janela sem deixar o som áspero.",
        ja: "ミックス全体の上に広がる、開けた絹のような「空気」。きつさを加えずに、窓を開けたような感じになります。",
        ko: "믹스 전체 위에 열려 있는 비단 같은 ‘에어’예요. 날카롭지 않으면서 막 창문을 연 것 같아요.",
        hu: "Nyitott, selymes „air”-csillogás az egész keverék fölött – mint egy frissen kinyitott ablak, élesség nélkül."
      })
    }
  ],
  sec2Tag: text({
    "de": "2. Equalizer (EQ) verstehen",
    "en": "2. Understanding EQ",
    "fr": "2. Comprendre l’égaliseur (EQ)",
    "es": "2. Entender el ecualizador (EQ)",
    "it": "2. Capire l’equalizzatore (EQ)",
    "nl": "2. De equalizer (EQ) begrijpen",
    "da": "2. Forstå EQ",
    "no": "2. Forstå EQ",
    "pl": "2. Jak działa korektor (EQ)",
    "cs": "2. Porozumět ekvalizéru (EQ)",
    "tr": "2. Ekolayzeri (EQ) Anlamak",
    "uk": "2. Як працює еквалайзер (EQ)",
    "ur": "2. ایکولائزر (EQ) کو سمجھنا",
    "ar": "2. فهم المعادل الصوتي (EQ)",
    sv: "2. Förstå equalizern (EQ)",
    el: "2. Κατανόηση του equalizer (EQ)",
    fi: "2. Taajuuskorjaimen (EQ) ymmärtäminen",
    pt: "2. Entender o EQ",
    ja: "2. EQを理解する",
    ko: "2. 이퀄라이저(EQ) 이해하기",
    hu: "2. Az equalizer (EQ) megértése"
  }),
  sec2Chip: text({
    "de": "Filter • Q-Faktor • Cut vs. Boost",
    "en": "Filters • Q Factor • Cut vs. Boost",
    "fr": "Filtres • Facteur Q • Couper vs Booster",
    "es": "Filtros • Factor Q • Cortar vs Realzar",
    "it": "Filtri • Fattore Q • Taglio vs Boost",
    "nl": "Filters • Q-factor • Cut vs. boost",
    "da": "Filtre • Q-faktor • Dæmpning vs. forhøjelse",
    "no": "Filtre • Q-faktor • Demping vs. heving",
    "pl": "Filtry • Dobroć Q • Podcinanie vs Podbijanie",
    "cs": "Filtry • činitel Q • zeslabit, nebo zesílit",
    "tr": "Filtreler • Q Faktörü • Kesme vs Yükseltme",
    "uk": "Фільтри • Добротність Q • Виріз vs Підйом",
    "ur": "فلٹرز • Q فیکٹر • کٹ بمقابلہ بوسٹ",
    "ar": "الفلاتر • معامل Q • الخفض مقابل الرفع",
    sv: "Filter • Q-värde • sänka eller höja",
    el: "Φίλτρα • Συντελεστής Q • Κόψιμο ή ενίσχυση",
    fi: "Suotimet • Q-arvo • Leikkaus vai korostus",
    pt: "Filtros • fator Q • corte ou reforço",
    ja: "フィルター • Q幅 • カットとブースト",
    ko: "필터 • Q값 • 컷과 부스트",
    hu: "Szűrő • Q-tényező • Vágás és kiemelés"
  }),
  sec2Title: text({
    "de": "Die 4 Filterformen und die Regel „Erst aufräumen, dann färben“",
    "en": "The 4 Filter Shapes and “Clean Up Before Coloring”",
    "fr": "Les 4 formes de filtres et la règle « Nettoyer avant de colorer »",
    "es": "Las 4 formas de filtro y la regla «Limpiar antes de colorear»",
    "it": "Le 4 forme di filtro e la regola «Ripulisci prima di colorare»",
    "nl": "De 4 filtervormen en de regel ‘eerst opruimen, dan kleuren’",
    "da": "De 4 filterformene og »ryd før du farver«",
    "no": "De 4 filterformene og «rydd før du farger»",
    "pl": "4 kształty filtrów i zasada «Najpierw posprzątaj, potem barw»",
    "cs": "Čtyři tvary filtrů a pravidlo „nejdřív uklidit, pak barvit“",
    "tr": "4 Filtre Şekli ve «Önce Temizle, Sonra Renklendir» Kuralı",
    "uk": "4 форми фільтрів і правило «Спершу прибери, потім підфарбуй»",
    "ur": "4 بنیادی فلٹر شکلیں اور «پہلے صفائی، پھر رنگ» کا اصول",
    "ar": "أشكال الفلاتر الأربعة وقاعدة «نظّف أولاً ثم لوّن»",
    sv: "De 4 filtertyperna och principen ”städa innan du färgar”",
    el: "Τα 4 σχήματα φίλτρων και το «πρώτα καθάρισε, μετά χρωμάτισε»",
    fi: "Neljä suodinmuotoa ja ”siivoa ennen kuin väritä”",
    pt: "Os 4 tipos de filtro e “limpar antes de colorir”",
    ja: "4つのフィルターの形と、「色づけの前に掃除」",
    ko: "필터 모양 4가지와 ‘먼저 정리하고 그다음 색칠하기’",
    hu: "A 4 szűrőforma és az „előbb takaríts, aztán színezz” szabálya"
  }),
  sec2Lead: text({
    "de": "Ein <strong>Equalizer</strong> ist ein Lautstärkeregler für einzelne Frequenzbereiche. Über der Nulllinie wird es lauter, darunter leiser. In jedem Hörbeispiel kommt erst das Original, dann der Filter:",
    "en": "An <strong>equalizer</strong> is a volume control for specific frequency regions. Above the zero line it gets louder, below it quieter. Each example plays the original first, then the filter:"
  }),
  sec2FilterLabel: text({
    "de": "Filterform",
    "en": "Filter shape"
  }),
  sec2Aria: text({
    "de": "Filterkurve: {name}",
    "en": "Filter curve: {name}"
  }),
  sec2Names: {
    "lowcut": text({
      "de": "Low-Cut",
      "en": "Low-Cut"
    }),
    "highcut": text({
      "de": "High-Cut",
      "en": "High-Cut"
    }),
    "wide-q": text({
      "de": "Glocke breit",
      "en": "Wide bell"
    }),
    "narrow-q": text({
      "de": "Glocke schmal",
      "en": "Narrow bell"
    }),
    "cut-mid": text({
      "de": "Absenken",
      "en": "Cut"
    }),
    "shelf": text({
      "de": "Shelf",
      "en": "Shelf"
    })
  },
  sec2Captions: {
    "lowcut": text({
      "de": "<strong>Low-Cut (High-Pass-Filter):</strong> Schneidet alles unterhalb einer Grenzfrequenz weg. Der wichtigste Aufräum-Filter im Mix – entfernt Griffgeräusche, Trittschall und Bass-Müll von Gesang, Gitarren, Streichern und Becken.",
      "en": "<strong>Low-Cut (High-Pass Filter):</strong> Removes everything below a cutoff frequency. The #1 cleanup tool in mixing — strips handling rumble and low-end clutter from vocals, guitars, strings and cymbals.",
      "fr": "<strong>Coupe-bas (Passe-haut / Low-Cut) :</strong> Supprime tout sous une fréquence de coupure. Outil n° 1 de nettoyage : enlève les bruits de pas et le grave inutile des voix, guitares, cordes et cymbales.",
      "es": "<strong>Corte de graves (Paso alto / Low-Cut):</strong> Elimina todo por debajo de una frecuencia. Es la herramienta n.º 1 para limpiar ruidos de manejo y graves sobrantes en voces, guitarras, cuerdas y platos.",
      "it": "<strong>Low-Cut (Passa-alto):</strong> Rimuove tutto sotto una soglia. È lo strumento n. 1 per pulire il mix da rimbombi e bassi superflui su voci, chitarre, archi e piatti.",
      "nl": "<strong>Low-cut (hoogdoorlaatfilter):</strong> Snijdt alles onder een grensfrequentie weg. Het belangrijkste opruimfilter in de mix — verwijdert bijgeluiden, contactgeluid en onnodig laag uit zang, gitaren, strijkers en bekkens.",
      "da": "<strong>Low-Cut (højpasfilter):</strong> Fjerner alt under en grænsefrekvens. Det vigtigste redskab i mixning – tager bort rumlen og bundgrums fra vokal, guitarer, strygere og bækkener.",
      "no": "<strong>Low-Cut (høypassfilter):</strong> Fjerner alt under en grensefrekvens. Det viktigste ryddeverktøyet i miksing – tar bort rumling og bunngrums fra vokal, gitarer, strykere og cymbaler.",
      "pl": "<strong>Low-Cut (Filtr górnoprzepustowy):</strong> Wycina wszystko poniżej zadanej częstotliwości. Narzędzie nr 1 do porządkowania — usuwa dudnienie i zbędny bas z wokali, gitar, smyczków i talerzy.",
      "cs": "<strong>Low-cut (filtr typu horní propust):</strong> Odřízne všechno pod mezní frekvencí. Nejdůležitější úklidový filtr v mixu – odstraňuje hluk prstů na strunách, dupání a basový nepořádek ze zpěvu, kytar, smyčců a činelů.",
      "tr": "<strong>Low-Cut (Yüksek Geçiren / High-Pass):</strong> Belirli bir frekansın altındaki her şeyi keser. Miksin 1 numaralı temizlik aracıdır — vokal, gitar, yaylı ve zillerdeki gereksiz gürültüyü temizler.",
      "uk": "<strong>Low-Cut (Фільтр високих частот):</strong> Відрізає все нижче заданої частоти. Головний інструмент очищення — прибирає гул і зайвий низ із вокалу, гітар, струнних і тарілок.",
      "ur": "<strong>لو-کٹ (ہائی پاس فلٹر):</strong> مقررہ فریکوئنسی سے نیچے سب کچھ کاٹ دیتا ہے۔ مکس صاف کرنے کا نمبر 1 اوزار — آواز، گٹار، اسٹرنگز اور سمبلز سے غیر ضروری گڑگڑاہٹ ہٹاتا ہے۔",
      "ar": "<strong>قطع المنخفضات (High-Pass / Low-Cut):</strong> يزيل كل ما تحت تردد القطع. أداة التنظيف رقم 1 — يزيل الدويّ والضجيج السفلي من الغناء والجيتار والوتريات والصنوج.",
      sv: "<strong>Low cut (högpassfilter):</strong> Tar bort allt under en gränsfrekvens. Mixens viktigaste städverktyg: rensar bort hanteringsljud och muller från sång, gitarrer, stråkar och cymbaler.",
      el: "<strong>Low-cut (υψιπερατό φίλτρο):</strong> Αφαιρεί ό,τι βρίσκεται κάτω από μια συχνότητα αποκοπής. Το νούμερο 1 εργαλείο καθαρισμού στη μίξη: διώχνει τα βουητά από φωνή, κιθάρα, έγχορδα και πιατίνια.",
      fi: "<strong>Low cut (ylipäästösuodin):</strong> Poistaa kaiken rajataajuuden alapuolelta. Miksauksen tärkein siivousväline – poistaa käsittelyäänet ja matalan sotkun laulusta, kitaroista, jousista ja symbaaleista.",
      pt: "<strong>Low-cut (filtro passa-altas):</strong> remove tudo abaixo de uma frequência de corte. É a ferramenta de limpeza número 1 da mixagem: tira ruídos de manuseio e acúmulo de graves de vozes, guitarras, cordas e pratos.",
      ja: "<strong>ローカット（ハイパスフィルター）：</strong>決めた周波数より下を取り除きます。ミックスでいちばん使われる掃除の道具で、歌、ギター、弦楽器、シンバルから、足音のような雑音や余分な低音を取り除きます。",
      ko: "<strong>로우컷 (하이패스 필터):</strong> 정한 주파수보다 낮은 것을 모두 잘라 내요. 믹스에서 가장 중요한 정리 필터예요. 노래, 기타, 현악기, 심벌에서 만지는 소리, 발소리, 쓸데없는 저음을 없애요.",
      hu: "<strong>Low-cut (felüláteresztő szűrő):</strong> levág mindent egy határfrekvencia alatt. A keverés legfontosabb takarítószűrője – eltávolítja a fogászajt, a lépészajt és a basszusszemetet az énekről, a gitárokról, a vonósokról és a cintányérokról."
    }),
    "highcut": text({
      "de": "<strong>High-Cut (Low-Pass-Filter):</strong> Dämpft alles oberhalb einer Grenzfrequenz. Macht grelle Spuren weicher oder schiebt Hintergrund-Flächen dezent nach hinten.",
      "en": "<strong>High-Cut (Low-Pass Filter):</strong> Softens everything above a cutoff frequency. Tames harsh tracks or gently tucks background pads farther back.",
      "fr": "<strong>Coupe-haut (Passe-bas / High-Cut) :</strong> Atténue tout au-dessus d’une fréquence. Adoucit les pistes agressives ou repousse discrètement une nappe à l’arrière-plan.",
      "es": "<strong>Corte de agudos (Paso bajo / High-Cut):</strong> Suaviza todo por encima de una frecuencia. Doma pistas estridentes o empuja colchones al fondo.",
      "it": "<strong>High-Cut (Passa-basso):</strong> Attenua tutto sopra una soglia. Ammorbidisce tracce aspre o spinge con discrezione i tappeti sullo sfondo.",
      "nl": "<strong>High-cut (laagdoorlaatfilter):</strong> Dempt alles boven een grensfrequentie. Maakt schelle sporen zachter of plaatst achtergrondpads subtiel verder naar achteren.",
      "da": "<strong>High-Cut (lavpasfilter):</strong> Dæmper alt over en grænsefrekvens. Tæmmer skarpe spor eller lægger baggrundspads blødt længere bag.",
      "no": "<strong>High-Cut (lavpassfilter):</strong> Demper alt over en grensefrekvens. Temmer skarpe spor eller legger bakgrunnspads mykt lenger bak.",
      "pl": "<strong>High-Cut (Filtr dolnoprzepustowy):</strong> Łagodzi wszystko powyżej zadanej częstotliwości. Wygładza ostre ślady lub delikatnie cofa tło w głąb.",
      "cs": "<strong>High-cut (filtr typu dolní propust):</strong> Tlumí všechno nad mezní frekvencí. Změkčí pronikavé stopy nebo nenápadně posune podkladové plochy dozadu.",
      "tr": "<strong>High-Cut (Alçak Geçiren / Low-Pass):</strong> Belirli bir frekansın üstünü yumuşatır. Sert kanalları ehlileştirir veya arka plan pad’lerini geriye iter.",
      "uk": "<strong>High-Cut (Фільтр низьких частот):</strong> Приглушує все вище межі. Пом’якшує різкі партії або відсуває фонові педи на задній план.",
      "ur": "<strong>ہائی-کٹ (لو پاس فلٹر):</strong> مقررہ حد سے اوپر کی تیزی کو نرم کرتا ہے۔ چبھتے ٹریکس کو ملائم کرتا یا پس منظر کے پیڈز کو پیچھے دھکیلتا ہے۔",
      "ar": "<strong>قطع المرتفعات (Low-Pass / High-Cut):</strong> يلطّف كل ما فوق التردد المحدد. يهدّئ المسارات الحادة أو يدفع الوسائد الخلفية بهدوء للوراء.",
      sv: "<strong>High cut (lågpassfilter):</strong> Dämpar allt över en gränsfrekvens. Tämjer vassa spår eller flyttar bakgrundsmattor mjukt längre bak.",
      el: "<strong>High-cut (βαθυπερατό φίλτρο):</strong> Μαλακώνει ό,τι βρίσκεται πάνω από μια συχνότητα αποκοπής. Ημερεύει αιχμηρά κανάλια ή σπρώχνει απαλά τα χαλιά πιο πίσω.",
      fi: "<strong>High cut (alipäästösuodin):</strong> Pehmentää kaikkea rajataajuuden yläpuolella. Hillitsee teräviä raitoja tai siirtää taustamattoja lempeästi taaemmas.",
      pt: "<strong>High-cut (filtro passa-baixas):</strong> suaviza tudo acima de uma frequência de corte. Doma pistas ásperas ou coloca pads de fundo mais para trás.",
      ja: "<strong>ハイカット（ローパスフィルター）：</strong>決めた周波数より上をやわらげます。きつい音を抑えたり、背景のパッドをそっと奥へ下げたりします。",
      ko: "<strong>하이컷 (로우패스 필터):</strong> 정한 주파수보다 높은 것을 모두 줄여요. 쏘는 트랙을 부드럽게 하거나 배경 패드를 은은하게 뒤로 보내요.",
      hu: "<strong>High-cut (aluláteresztő szűrő):</strong> tompít mindent egy határfrekvencia fölött. Lágyabbá teszi az éles sávokat, vagy finoman hátrébb tolja a háttérszőnyegeket."
    }),
    "wide-q": text({
      "de": "<strong>Glockenfilter (Bell), kleines Q:</strong> Hebt oder senkt rund um eine gewählte Frequenz. Der <strong>Q-Faktor</strong> bestimmt die Breite. Ein kleines Q (hier <code>0,75</code>) formt breit und musikalisch.",
      "en": "<strong>Bell filter, low Q:</strong> Boosts or cuts around one chosen frequency. The <strong>Q factor</strong> sets the width. A low Q (here <code>0.75</code>) shapes broadly and musically."
    }),
    "narrow-q": text({
      "de": "<strong>Glockenfilter (Bell), hohes Q:</strong> Ein hohes Q (hier <code>4,6</code>) arbeitet schmal und gezielt, etwa gegen eine einzelne Störfrequenz.",
      "en": "<strong>Bell filter, high Q:</strong> A high Q (here <code>4.6</code>) works narrowly and precisely, for example on a single resonance."
    }),
    "cut-mid": text({
      "de": "<strong>Cut before Boost &amp; Maskierung:</strong> Wenn zwei Instrumente um denselben Bereich kämpfen (z. B. Kick und Bass bei 80–120 Hz), klingt sanftes <em>Absenken</em> auf der Nebenrolle fast immer sauberer als endloses Hochdrehen der Hauptrolle.",
      "en": "<strong>Cut Before Boost &amp; Masking:</strong> When two instruments fight for the same band (e.g. kick and bass around 80–120 Hz), gently <em>cutting</em> the supporting part almost always sounds cleaner than endlessly boosting the lead.",
      "fr": "<strong>Couper avant de booster &amp; Masquage :</strong> Si deux instruments luttent sur la même zone (ex. grosse caisse et basse vers 80–120 Hz), <em>creuser</em> légèrement le rôle secondaire sonne presque toujours plus propre que de pousser sans cesse le rôle principal.",
      "es": "<strong>Cortar antes de realzar y Enmascaramiento:</strong> Cuando dos instrumentos compiten en la misma banda (p. ej. bombo y bajo en 80–120 Hz), <em>recortar</em> suavemente el secundario suena casi siempre más limpio que subir sin fin el principal.",
      "it": "<strong>Tagliare prima di alzare e Mascheramento:</strong> Se due strumenti competono nella stessa fascia (es. cassa e basso su 80–120 Hz), <em>attenuare</em> leggermente la parte secondaria suona quasi sempre più pulito che alzare all’infinito la principale.",
      "nl": "<strong>Cut before boost &amp; maskering:</strong> Wanneer twee instrumenten om hetzelfde gebied vechten (bijv. kick en bas rond 80–120 Hz), klinkt zachtjes <em>verlagen</em> op de bijrol bijna altijd schoner dan eindeloos opdraaien van de hoofdrol.",
      "da": "<strong>Dæmp før du hæver &amp; maskering:</strong> Når to instrumenter slås om samme bånd (f.eks. stortromme og bas rundt 80–120 Hz), lyder det næsten altid renere at <em>dæmpe</em> biinstrumentet forsigtig end at hæve hovedsporet i det uendelige.",
      "no": "<strong>Demp før du hever &amp; maskering:</strong> Når to instrumenter slåss om samme bånd (f.eks. basstromme og bass rundt 80–120 Hz), låter det nesten alltid renere å <em>dempe</em> biinstrumentet forsiktig enn å heve hovedsporet i det uendelige.",
      "pl": "<strong>Najpierw podcinaj i Maskowanie:</strong> Gdy dwa instrumenty walczą o to samo pasmo (np. stopa i bas w 80–120 Hz), delikatne <em>podcięcie</em> roli pobocznej brzmi prawie zawsze czyściej niż ciągłe podbijanie głównej.",
      "cs": "<strong>Nejdřív ubrat, pak přidat; maskování:</strong> Když dva nástroje bojují o stejnou oblast (např. kopák a basa kolem 80–120 Hz), zní jemné <em>zeslabení</em> vedlejší role skoro vždy čistěji než nekonečné přidávání té hlavní.",
      "tr": "<strong>Önce Kes (Cut before Boost) &amp; Maskeleme:</strong> İki enstrüman aynı bölge için yarışıyorsa (örn. 80–120 Hz’de kick ve bas), yardımcı kanalı hafifçe <em>kesmek</em>, ana kanalı sürekli yükseltmekten neredeyse her zaman daha temiz duyulur.",
      "uk": "<strong>Спершу вирізай і Маскування:</strong> Якщо два інструменти борються за одну зону (напр. бочка й бас на 80–120 Гц), м’яке <em>послаблення</em> другорядної партії майже завжди звучить чистіше за нескінченне підкручування головної.",
      "ur": "<strong>بڑھانے سے پہلے کاٹیں اور ماسکنگ:</strong> جب دو ساز ایک ہی علاقے میں ٹکرائیں (مثلاً 80–120 Hz پر کِک اور باس)، تو ثانوی ساز کو ہلکا <em>کاٹنا</em> مرکزی ساز کو بڑھاتے جانے سے زیادہ صاف سنائی دیتا ہے۔",
      "ar": "<strong>الخفض قبل الرفع والتغطية (Masking):</strong> حين تتنافس آلتان على النطاق نفسه (مثل الكيك والباص عند 80–120 Hz)، يكون <em>خفض</em> المسار الثانوي أنظف دائماً من رفع الرئيسي بلا توقف.",
      sv: "<strong>Sänk innan du höjer &amp; maskering:</strong> När två instrument slåss om samma område (t.ex. bastrumma och bas runt 80–120 Hz) låter det nästan alltid renare att <em>sänka</em> biinstrumentet lite än att höja huvudinstrumentet hela tiden.",
      el: "<strong>Πρώτα κόψιμο, μετά ενίσχυση, και η επικάλυψη:</strong> Όταν δύο όργανα παλεύουν για την ίδια ζώνη (π.χ. kick και μπάσο γύρω στα 80–120 Hz), σχεδόν πάντα ακούγεται πιο καθαρά αν <em>κόψεις</em> λίγο το συνοδευτικό αντί να ενισχύεις συνεχώς το κύριο.",
      fi: "<strong>Leikkaus ennen korostusta ja peittyminen:</strong> Kun kaksi soitinta kilpailee samasta kaistasta (esim. basari ja basso noin 80–120 Hz), säestävän soittimen kevyt <em>leikkaaminen</em> kuulostaa lähes aina selkeämmältä kuin johtavan loputon korostaminen.",
      pt: "<strong>Cortar antes de reforçar &amp; mascaramento:</strong> quando dois instrumentos disputam a mesma faixa (por exemplo, bumbo e baixo em torno de 80–120 Hz), <em>cortar</em> de leve o acompanhamento quase sempre soa mais limpo do que reforçar sem parar o instrumento principal.",
      ja: "<strong>ブーストの前にカット、そしてマスキング：</strong>2つの楽器が同じ帯域を取り合うとき（80〜120 Hzのキックとベースなど）は、主役を延々と持ち上げるより、脇役をそっと<em>抑える</em>ほうが、たいていずっとすっきり聞こえます。",
      ko: "<strong>부스트보다 컷 먼저, 그리고 마스킹:</strong> 두 악기가 같은 영역을 두고 다툴 때(예: 80–120 Hz의 킥과 베이스)는 주인공을 끝없이 키우기보다 조연을 살짝 <em>줄이는</em> 쪽이 거의 언제나 더 깨끗해요.",
      hu: "<strong>Előbb vágj, aztán emelj – és az elfedés:</strong> ha két hangszer ugyanazért a tartományért harcol (pl. a lábdob és a basszus 80–120 Hz között), a mellékszereplő finom <em>csökkentése</em> szinte mindig tisztább, mint a főszereplő végtelen felhúzása."
    }),
    "shelf": text({
      "de": "<strong>Low- &amp; High-Shelf (Kuhschwanz):</strong> Hebt oder senkt den kompletten Bass- oder Höhenbereich gleichmäßig wie ein sanftes Plateau (z. B. +2 dB „Air“-Shelf ab 10 kHz).",
      "en": "<strong>Low &amp; High Shelf:</strong> Lifts or lowers the entire bass or treble end smoothly like a plateau (e.g. a +2 dB “air” shelf above 10 kHz).",
      "fr": "<strong>Plateau (Low / High Shelf) :</strong> Relève ou abaisse tout le bas ou tout le haut du spectre de façon homogène (ex. +2 dB d’« air » dès 10 kHz).",
      "es": "<strong>Estante (Low / High Shelf):</strong> Eleva o atenúa todo el extremo grave o agudo de manera uniforme (p. ej. +2 dB de «aire» desde 10 kHz).",
      "it": "<strong>Low e High Shelf:</strong> Solleva o abbassa in modo uniforme tutta la gamma grave o acuta (es. +2 dB di «aria» sopra i 10 kHz).",
      "nl": "<strong>Low &amp; high shelf:</strong> Verhoogt of verlaagt het volledige laag of hoog gelijkmatig als een plateau (bijv. een ‘air’-shelf van +2 dB vanaf 10 kHz).",
      "da": "<strong>Low- &amp; High-Shelf:</strong> Løfter eller sænker hele bas- eller diskantenden jævnt som et plateau (f.eks. +2 dB »luft«-shelf over 10 kHz).",
      "no": "<strong>Low- &amp; High-Shelf:</strong> Løfter eller senker hele bass- eller diskantenden jevnt som et platå (f.eks. +2 dB «luft»-shelf over 10 kHz).",
      "pl": "<strong>Półka (Low / High Shelf):</strong> Równomiernie podnosi lub obniża cały dół albo górę pasma (np. +2 dB «powietrza» powyżej 10 kHz).",
      "cs": "<strong>Low-shelf a high-shelf (policový filtr):</strong> Zesiluje nebo zeslabuje celou oblast basů nebo výšek rovnoměrně jako mírná náhorní plošina (např. shelf „vzduchu“ +2 dB od 10 kHz).",
      "tr": "<strong>Raf Filtresi (Low / High Shelf):</strong> Tüm bas veya tiz ucunu bir plato gibi dengeli biçimde yükseltir ya da indirir (örn. 10 kHz üstüne +2 dB «hava»).",
      "uk": "<strong>Шельф (Low / High Shelf):</strong> Плавно піднімає або опускає весь низ чи верх спектра (напр. +2 dB «повітря» від 10 кГц).",
      "ur": "<strong>لو اور ہائی شیلف:</strong> پورے باس یا پورے ٹریبل سرے کو ہموار انداز میں اوپر یا نیچے کرتا ہے (مثلاً 10 kHz سے اوپر +2 dB «ایئر» شیلف)۔",
      "ar": "<strong>الرف (Low / High Shelf):</strong> يرفع أو يخفض كامل الطرف المنخفض أو المرتفع بسلاسة كهضبة (مثل +2 dB «هواء» فوق 10 kHz).",
      sv: "<strong>Low &amp; high shelf (hyllfilter):</strong> Höjer eller sänker hela bas- eller diskantområdet jämnt som en platå (t.ex. en ”luft”-höjning på +2 dB från 10 kHz).",
      el: "<strong>Low shelf και high shelf:</strong> Ανεβάζει ή κατεβάζει ομαλά όλα τα μπάσα ή όλα τα πρίμα, σαν οροπέδιο (π.χ. ένα shelf «αέρα» +2 dB πάνω από τα 10 kHz).",
      fi: "<strong>Ala- ja ylähyllysuodin:</strong> Nostaa tai laskee koko basso- tai diskanttialuetta tasaisesti kuin tasankoa (esim. +2 dB:n ”ilmahylly” 10 kHz:n yläpuolella).",
      pt: "<strong>Low shelf &amp; high shelf:</strong> sobe ou desce toda a região grave ou aguda como um platô (por exemplo, um shelf de “ar” de +2 dB acima de 10 kHz).",
      ja: "<strong>ローシェルフとハイシェルフ：</strong>低域や高域の全体を、台地のようになめらかに上げ下げします（たとえば10 kHzより上を＋2 dB上げて「空気感」を出す）。",
      ko: "<strong>로우 셸프와 하이 셸프:</strong> 저음 전체나 고음 전체를 완만한 고원처럼 고르게 키우거나 줄여요(예: 10 kHz부터 +2 dB ‘에어’ 셸프).",
      hu: "<strong>Low és high shelf (polcszűrő):</strong> az egész mély vagy magas tartományt egyenletesen emeli vagy csökkenti, mint egy szelíd fennsík (pl. +2 dB „air” polc 10 kHz-től)."
    })
  },
  sec2Btns: {
    "lowcut": text({
      "de": "▶ A/B: Low-Cut (380 Hz)",
      "en": "▶ A/B: Low-Cut (380 Hz)",
      "fr": "▶ A/B : Coupe-bas (380 Hz)",
      "es": "▶ A/B: Low-Cut (380 Hz)",
      "it": "▶ A/B: Low-Cut (380 Hz)",
      "nl": "▶ A/B: Low-cut (380 Hz)",
      "da": "▶ A/B: Low-Cut (380 Hz)",
      "no": "▶ A/B: Low-Cut (380 Hz)",
      "pl": "▶ A/B: Low-Cut (380 Hz)",
      "cs": "▶ A/B: Low-cut (380 Hz)",
      "tr": "▶ A/B: Low-Cut (380 Hz)",
      "uk": "▶ A/B: Low-Cut (380 Hz)",
      "ur": "▶ A/B: Low-Cut (380 Hz)",
      "ar": "▶ A/B: Low-Cut (380 Hz)",
      sv: "▶ A/B: Low cut (380 Hz)",
      el: "▶ A/B: Low-cut (380 Hz)",
      fi: "▶ A/B: low cut (380 Hz)",
      pt: "▶ A/B: low-cut (380 Hz)",
      ja: "▶ A/B：ローカット（380 Hz）",
      ko: "▶ A/B: 로우컷 (380 Hz)",
      hu: "▶ A/B: low-cut (380 Hz)"
    }),
    "highcut": text({
      "de": "▶ A/B: High-Cut (1,15 kHz)",
      "en": "▶ A/B: High-Cut (1.15 kHz)",
      "fr": "▶ A/B : Coupe-haut (1,15 kHz)",
      "es": "▶ A/B: High-Cut (1,15 kHz)",
      "it": "▶ A/B: High-Cut (1,15 kHz)",
      "nl": "▶ A/B: High-cut (1,15 kHz)",
      "da": "▶ A/B: High-Cut (1,15 kHz)",
      "no": "▶ A/B: High-Cut (1,15 kHz)",
      "pl": "▶ A/B: High-Cut (1,15 kHz)",
      "cs": "▶ A/B: High-cut (1,15 kHz)",
      "tr": "▶ A/B: High-Cut (1,15 kHz)",
      "uk": "▶ A/B: High-Cut (1.15 kHz)",
      "ur": "▶ A/B: High-Cut (1.15 kHz)",
      "ar": "▶ A/B: High-Cut (1.15 kHz)",
      sv: "▶ A/B: High cut (1,15 kHz)",
      el: "▶ A/B: High-cut (1,15 kHz)",
      fi: "▶ A/B: high cut (1,15 kHz)",
      pt: "▶ A/B: high-cut (1,15 kHz)",
      ja: "▶ A/B：ハイカット（1.15 kHz）",
      ko: "▶ A/B: 하이컷 (1.15 kHz)",
      hu: "▶ A/B: high-cut (1,15 kHz)"
    }),
    "wide-q": text({
      "de": "▶ A/B: Breiter Q (0,75)",
      "en": "▶ A/B: Wide Q (0.75)",
      "fr": "▶ A/B : Q large (0,75)",
      "es": "▶ A/B: Q ancho (0,75)",
      "it": "▶ A/B: Q ampio (0,75)",
      "nl": "▶ A/B: Brede Q (0,75)",
      "da": "▶ A/B: Bred Q (0,75)",
      "no": "▶ A/B: Bred Q (0,75)",
      "pl": "▶ A/B: Szerokie Q (0,75)",
      "cs": "▶ A/B: Široké Q (0,75)",
      "tr": "▶ A/B: Geniş Q (0,75)",
      "uk": "▶ A/B: Широке Q (0.75)",
      "ur": "▶ A/B: چوڑا Q (0.75)",
      "ar": "▶ A/B: معامل Q واسع (0.75)",
      sv: "▶ A/B: Brett Q (0,75)",
      el: "▶ A/B: Πλατύ Q (0,75)",
      fi: "▶ A/B: leveä Q (0,75)",
      pt: "▶ A/B: Q largo (0,75)",
      ja: "▶ A/B：広いQ（0.75）",
      ko: "▶ A/B: 넓은 Q (0.75)",
      hu: "▶ A/B: széles Q (0,75)"
    }),
    "narrow-q": text({
      "de": "▶ A/B: Schmaler Q (4,6)",
      "en": "▶ A/B: Narrow Q (4.6)",
      "fr": "▶ A/B : Q étroit (4,6)",
      "es": "▶ A/B: Q estrecho (4,6)",
      "it": "▶ A/B: Q stretto (4,6)",
      "nl": "▶ A/B: Smalle Q (4,6)",
      "da": "▶ A/B: Smal Q (4,6)",
      "no": "▶ A/B: Smal Q (4,6)",
      "pl": "▶ A/B: Wąskie Q (4,6)",
      "cs": "▶ A/B: Úzké Q (4,6)",
      "tr": "▶ A/B: Dar Q (4,6)",
      "uk": "▶ A/B: Вузьке Q (4.6)",
      "ur": "▶ A/B: تنگ Q (4.6)",
      "ar": "▶ A/B: معامل Q ضيق (4.6)",
      sv: "▶ A/B: Smalt Q (4,6)",
      el: "▶ A/B: Στενό Q (4,6)",
      fi: "▶ A/B: kapea Q (4,6)",
      pt: "▶ A/B: Q estreito (4,6)",
      ja: "▶ A/B：狭いQ（4.6）",
      ko: "▶ A/B: 좁은 Q (4.6)",
      hu: "▶ A/B: keskeny Q (4,6)"
    }),
    "cut-mid": text({
      "de": "▶ A/B: Mitten-Cut (−11 dB bei 500 Hz)",
      "en": "▶ A/B: Mid Cut (−11 dB at 500 Hz)",
      "fr": "▶ A/B : Creux médium (−11 dB à 500 Hz)",
      "es": "▶ A/B: Corte medio (−11 dB en 500 Hz)",
      "it": "▶ A/B: Taglio medi (−11 dB a 500 Hz)",
      "nl": "▶ A/B: Midden-cut (−11 dB bij 500 Hz)",
      "da": "▶ A/B: Mellemtonedæmp (−11 dB ved 500 Hz)",
      "no": "▶ A/B: Mellomtonedemp (−11 dB ved 500 Hz)",
      "pl": "▶ A/B: Podcięcie środka (−11 dB przy 500 Hz)",
      "cs": "▶ A/B: Zeslabené středy (−11 dB na 500 Hz)",
      "tr": "▶ A/B: Orta Kesim (500 Hz’de −11 dB)",
      "uk": "▶ A/B: Виріз середини (−11 dB на 500 Hz)",
      "ur": "▶ A/B: درمیانی کٹ (−11 dB @ 500 Hz)",
      "ar": "▶ A/B: خفض الوسط (−11 dB عند 500 Hz)",
      sv: "▶ A/B: Sänkt mellanregister (−11 dB vid 500 Hz)",
      el: "▶ A/B: Κόψιμο στις μεσαίες (−11 dB στα 500 Hz)",
      fi: "▶ A/B: keskialueen leikkaus (−11 dB, 500 Hz)",
      pt: "▶ A/B: corte de médios (−11 dB em 500 Hz)",
      ja: "▶ A/B：中域のカット（500 Hzで−11 dB）",
      ko: "▶ A/B: 중음 컷 (500 Hz에서 −11 dB)",
      hu: "▶ A/B: középvágás (−11 dB 500 Hz-en)"
    }),
    "shelf": text({
      "de": "▶ A/B: High-Shelf (+8 dB ab 5 kHz)",
      "en": "▶ A/B: High Shelf (+8 dB from 5 kHz)"
    })
  },
  sec3Tag: text({
    "de": "3. Stereobild & Panorama",
    "en": "3. Stereo Image & Panning",
    "fr": "3. Image stéréo & Panoramique",
    "es": "3. Imagen estéreo y Paneo",
    "it": "3. Immagine stereo e Panning",
    "nl": "3. Stereobeeld & panning",
    "da": "3. Stereobillede & panorering",
    "no": "3. Stereobilde & panorering",
    "pl": "3. Obraz stereo i Panorama",
    "cs": "3. Stereo obraz a panorama",
    "tr": "3. Stereo Alan & Panlama",
    "uk": "3. Стереообраз і Панорама",
    "ur": "3. اسٹیریو امیج اور پیننگ",
    "ar": "3. الصورة الستيريو والبانوراما",
    sv: "3. Stereobild & panorering",
    el: "3. Στερεοφωνική εικόνα και πανόραμα",
    fi: "3. Stereokuva ja panorointi",
    pt: "3. Imagem estéreo e panorama",
    ja: "3. ステレオ音場とパンニング",
    ko: "3. 스테레오 이미지와 패닝",
    hu: "3. Sztereókép és panoráma"
  }),
  sec3Chip: text({
    "de": "Links • Mitte • Rechts",
    "en": "Left • Center • Right",
    "fr": "Gauche • Centre • Droite",
    "es": "Izquierda • Centro • Derecha",
    "it": "Sinistra • Centro • Destra",
    "nl": "Links • Midden • Rechts",
    "da": "Venstre • Midten • Højre",
    "no": "Venstre • Midten • Høyre",
    "pl": "Lewo • Środek • Prawo",
    "cs": "Vlevo • střed • vpravo",
    "tr": "Sol • Merkez • Sağ",
    "uk": "Ліво • Центр • Право",
    "ur": "بائیں • درمیان • دائیں",
    "ar": "يسار • وسط • يمين",
    sv: "Vänster • mitten • höger",
    el: "Αριστερά • Κέντρο • Δεξιά",
    fi: "Vasen • Keskellä • Oikea",
    pt: "Esquerda • centro • direita",
    ja: "左 • 中央 • 右",
    ko: "왼쪽 • 가운데 • 오른쪽",
    hu: "Bal • Közép • Jobb"
  }),
  sec3Title: text({
    "de": "Breite schaffen, ohne dass der Mix auseinanderfällt",
    "en": "Creating Width Without Losing Stability",
    "fr": "Créer de la largeur sans déséquilibrer le mix",
    "es": "Ganar amplitud sin que la mezcla pierda firmeza",
    "it": "Creare ampiezza senza perdere stabilità",
    "nl": "Breedte creëren zonder dat de mix uit elkaar valt",
    "da": "Skabe bredde uden at miste stabilitet",
    "no": "Skape bredde uten å miste stabilitet",
    "pl": "Jak zbudować szerokość bez utraty stabilności",
    "cs": "Jak vytvořit šířku, aby se mix nerozpadl",
    "tr": "Dengeyi Bozmadan Genişlik Yaratmak",
    "uk": "Як створити ширину, не втративши опори",
    "ur": "توازن کھوئے بغیر وسعت پیدا کرنا",
    "ar": "صناعة الاتساع من دون أن يفقد المكس توازنه",
    sv: "Så blir mixen bred utan att tappa stabilitet",
    el: "Πλάτος χωρίς να χαθεί η σταθερότητα",
    fi: "Leveyttä ilman, että vakaus kärsii",
    pt: "Criar largura sem perder estabilidade",
    ja: "安定を失わずに、広がりを作る",
    ko: "믹스가 흩어지지 않게 폭 만들기",
    hu: "Szélesség anélkül, hogy a keverék szétesne"
  }),
  sec3Lead: text({
    "de": "Im <strong>Panorama</strong> verteilen wir Instrumente zwischen ganz links (<code>L 100 %</code>), der Mitte (<code>C 0 %</code>) und ganz rechts (<code>R 100 %</code>). Höre den Unterschied am besten mit Kopfhörern oder zwei Lautsprechern:",
    "en": "With <strong>panning</strong> we place instruments anywhere from hard left (<code>L 100%</code>) through center (<code>C 0%</code>) to hard right (<code>R 100%</code>). Listen on headphones or stereo speakers to hear the spread:",
    "fr": "Le <strong>panoramique</strong> place chaque instrument entre l’extrême gauche (<code>L 100 %</code>), le centre (<code>C 0 %</code>) et l’extrême droite (<code>R 100 %</code>). Écoute de préférence au casque ou sur deux enceintes :",
    "es": "Con el <strong>panorama (paneo)</strong> colocamos instrumentos entre la izquierda (<code>L 100 %</code>), el centro (<code>C 0 %</code>) y la derecha (<code>R 100 %</code>). Escucha con auriculares o dos altavoces:",
    "it": "Con il <strong>panning</strong> distribuiamo gli strumenti tra sinistra (<code>L 100 %</code>), centro (<code>C 0 %</code>) e destra (<code>R 100 %</code>). Ascolta con cuffie o due diffusori per apprezzare l’apertura:",
    "nl": "Met <strong>panning</strong> verdelen we instrumenten tussen helemaal links (<code>L 100%</code>), het midden (<code>C 0%</code>) en helemaal rechts (<code>R 100%</code>). Luister bij voorkeur met een koptelefoon of twee stereospeakers om de spreiding te horen:",
    "da": "Med <strong>panorering</strong> placerer vi instrumenter hvor som helst fra helt til venstre (<code>V 100 %</code>) via midten (<code>M 0 %</code>) til helt til højre (<code>H 100 %</code>). Lyt med hovedtelefoner eller stereohøjttalere for at høre spredningen:",
    "no": "Med <strong>panorering</strong> plasserer vi instrumenter hvor som helst fra helt til venstre (<code>V 100 %</code>) via midten (<code>M 0 %</code>) til helt til høyre (<code>H 100 %</code>). Lytt med hodetelefoner eller stereohøyttalere for å høre spredningen:",
    "pl": "Za pomocą <strong>panoramy</strong> rozmieszczamy instrumenty od skrajnej lewej (<code>L 100%</code>) przez środek (<code>C 0%</code>) po skrajną prawą (<code>R 100%</code>). Najlepiej słuchać na słuchawkach lub dwóch głośnikach:",
    "cs": "V <strong>panoramatu</strong> rozmisťujeme nástroje mezi krajní levou stranu (<code>L 100 %</code>), střed (<code>C 0 %</code>) a krajní pravou stranu (<code>R 100 %</code>). Rozdíl uslyšíš nejlépe ve sluchátkách nebo ze dvou reproduktorů:",
    "tr": "<strong>Panlama (Panorama)</strong> ile enstrümanları en soldan (<code>L %100</code>) merkeze (<code>C %0</code>) ve en sağa (<code>R %100</code>) yerleştiririz. Farkı en iyi kulaklık veya iki hoparlörle duyarsın:",
    "uk": "За допомогою <strong>панорами</strong> ми розставляємо інструменти між лівим краєм (<code>L 100%</code>), центром (<code>C 0%</code>) та правим краєм (<code>R 100%</code>). Найкраще слухати в навушниках або на двох колонках:",
    "ur": "<strong>پیننگ</strong> کے ذریعے سازوں کو بائیں (<code>L 100%</code>)، درمیان (<code>C 0%</code>) اور دائیں (<code>R 100%</code>) پھیلایا جاتا ہے۔ فرق سننے کے لیے ہیڈ فون یا دو اسپیکر بہترین ہیں:",
    "ar": "عبر <strong>البانوراما (Panning)</strong> نوزّع الآلات بين أقصى اليسار (<code>L 100%</code>) والوسط (<code>C 0%</code>) وأقصى اليمين (<code>R 100%</code>). استمع بسماعات الرأس أو مكبرين لسماع الفرق:",
    sv: "Med <strong>panorering</strong> placerar vi instrument steglöst från längst till vänster (<code>V 100%</code>) via mitten (<code>C 0%</code>) till längst till höger (<code>H 100%</code>). Lyssna i hörlurar eller stereohögtalare:",
    el: "Με το <strong>πανόραμα</strong> τοποθετούμε τα όργανα από τέρμα αριστερά (<code>L 100%</code>) μέσω του κέντρου (<code>C 0%</code>) ως τέρμα δεξιά (<code>R 100%</code>). Άκου με ακουστικά ή στερεοφωνικά ηχεία για να νιώσεις το άπλωμα:",
    fi: "<strong>Panoroinnilla</strong> soittimet sijoitetaan mihin tahansa äärivasemmalta (<code>V 100 %</code>) keskeltä (<code>K 0 %</code>) äärioikealle (<code>O 100 %</code>). Kuuntele kuulokkeilla tai stereokaiuttimilla, niin kuulet levityksen:",
    pt: "Com o <strong>panorama (pan)</strong>, colocamos instrumentos em qualquer ponto entre todo à esquerda (<code>L 100%</code>), o centro (<code>C 0%</code>) e todo à direita (<code>R 100%</code>). Ouça com fones ou caixas estéreo para perceber a largura:",
    ja: "<strong>パンニング</strong>では、楽器を左端（<code>L 100%</code>）から中央（<code>C 0%</code>）、右端（<code>R 100%</code>）まで、自由な位置に置けます。ヘッドホンかステレオスピーカーで、広がりを聴いてみましょう：",
    ko: "<strong>패닝</strong>으로 악기를 맨 왼쪽(<code>L 100%</code>), 가운데(<code>C 0%</code>), 맨 오른쪽(<code>R 100%</code>) 사이에 놓아요. 헤드폰이나 스피커 두 개로 들으면 차이가 가장 잘 들려요:",
    hu: "A <strong>panorámában</strong> a hangszereket a teljesen bal (<code>L 100%</code>), a közép (<code>C 0%</code>) és a teljesen jobb (<code>R 100%</code>) között osztjuk el. A különbséget fejhallgatóval vagy két hangszóróval hallod a legjobban:"
  }),
  sec3MonoTitle: text({
    "de": "Mono und Stereo",
    "en": "Mono and stereo"
  }),
  sec3MonoLead: text({
    "de": "<strong>Mono</strong> hat einen Kanal, <strong>Stereo</strong> zwei: links und rechts. Das Bild zeigt beide Kanäle und darunter, was ein einzelner Mono-Lautsprecher daraus macht (L + R):",
    "en": "<strong>Mono</strong> has one channel, <strong>stereo</strong> has two: left and right. The picture shows both channels and, below them, what a single mono speaker makes of them (L + R):"
  }),
  sec3ChannelsLabel: text({
    "de": "Kanäle",
    "en": "Channels"
  }),
  sec3Channels: {
    "mono": text({
      "de": "Mono",
      "en": "Mono"
    }),
    "stereo": text({
      "de": "Stereo",
      "en": "Stereo"
    }),
    "phase": text({
      "de": "Gegenphasig",
      "en": "Out of phase"
    })
  },
  sec3ChannelArias: {
    "mono": text({
      "de": "Linker und rechter Kanal sind gleich, die Mono-Summe auch",
      "en": "The left and right channels are identical, and so is the mono sum"
    }),
    "stereo": text({
      "de": "Links die Gitarre, rechts das Klavier, in der Mono-Summe beide zusammen",
      "en": "Guitar on the left, piano on the right, both together in the mono sum"
    }),
    "phase": text({
      "de": "Die schnelle Schwingung läuft rechts genau umgekehrt wie links und fehlt in der Mono-Summe",
      "en": "The fast vibration on the right is the exact reverse of the left and is missing from the mono sum"
    })
  },
  sec3ChannelCaptions: {
    "mono": text({
      "de": "<strong>Mono:</strong> Beide Seiten bekommen genau dasselbe. Gitarre und Klavier sitzen am selben Fleck in der Mitte, egal wie viele Lautsprecher spielen.",
      "en": "<strong>Mono:</strong> Both sides get exactly the same signal. Guitar and piano sit in the same spot in the middle, no matter how many speakers are playing."
    }),
    "stereo": text({
      "de": "<strong>Stereo:</strong> Links kommt die Gitarre, rechts das Klavier. Aus solchen Unterschieden baut dein Gehirn ein Bild mit Breite. In Mono bleiben beide hörbar, nur ihr Platz geht verloren.",
      "en": "<strong>Stereo:</strong> The guitar comes from the left, the piano from the right. Your brain builds a wide image from such differences. In mono you still hear both, only their position is lost."
    }),
    "phase": text({
      "de": "<strong>Gegenphasig:</strong> Die breite Fläche schwingt rechts genau umgekehrt wie links. Du hörst sie erst in Stereo, dann in Mono: Dort hebt sie sich auf, nur der tiefe Ton aus der Mitte bleibt.",
      "en": "<strong>Out of phase:</strong> The wide pad on the right is the exact reverse of the left. You hear it in stereo first, then in mono: there it cancels out, and only the low note in the middle remains."
    })
  },
  sec3TriangleTitle: text({
    "de": "Das Stereo-Dreieck",
    "en": "The stereo triangle"
  }),
  sec3TriangleLead: text({
    "de": "Zwei Lautsprecher und dein Kopf bilden ein gleichseitiges Dreieck. Kommt ein Klang gleich laut und gleichzeitig aus beiden, hörst du ihn genau dazwischen, obwohl dort nichts steht: die <strong>Phantommitte</strong>.",
    "en": "Two speakers and your head form an equilateral triangle. If a sound comes from both equally loud and at the same time, you hear it right between them, although nothing is there: the <strong>phantom center</strong>."
  }),
  sec3SpotLabel: text({
    "de": "Hörplatz",
    "en": "Listening position"
  }),
  sec3Spots: {
    "center": text({
      "de": "Im Dreieck",
      "en": "In the triangle"
    }),
    "left": text({
      "de": "Zu weit links",
      "en": "Too far left"
    }),
    "headphones": text({
      "de": "Kopfhörer",
      "en": "Headphones"
    })
  },
  sec3Phantom: text({
    "de": "Hier hörst du die Mitte",
    "en": "You hear the center here"
  }),
  sec3InHead: text({
    "de": "Das Klangbild sitzt im Kopf",
    "en": "The image sits inside your head"
  }),
  sec3SpotArias: {
    "center": text({
      "de": "Zwei Lautsprecher und der Hörplatz im gleichseitigen Dreieck, die Mitte klingt genau dazwischen",
      "en": "Two speakers and the listener in an equilateral triangle, the center sounds right between them"
    }),
    "left": text({
      "de": "Der Hörplatz liegt links von der Mitte, der Klang wandert zum linken Lautsprecher",
      "en": "The listener sits left of center, the sound moves toward the left speaker"
    }),
    "headphones": text({
      "de": "Kopf mit Kopfhörern, der Klang liegt auf einer Linie zwischen den Ohren",
      "en": "Head with headphones, the sound lies on a line between the ears"
    })
  },
  sec3SpotCaptions: {
    "center": text({
      "de": "<strong>Sweetspot:</strong> Alle drei Seiten sind gleich lang, die Lautsprecher zeigen zu dir und die Hochtöner sind auf Ohrhöhe. Gesang und Bass stehen fest in der Mitte.",
      "en": "<strong>Sweet spot:</strong> All three sides are equally long, the speakers point at you and the tweeters are at ear height. Vocals and bass stay firmly in the center."
    }),
    "left": text({
      "de": "<strong>Daneben:</strong> Der linke Lautsprecher ist rund 50 cm näher. Sein Klang kommt etwa 1,4 ms früher und etwas lauter an, deshalb rutscht die Mitte nach links. Du hörst erst den Platz im Dreieck, dann diesen, am deutlichsten mit Kopfhörern.",
      "en": "<strong>Off-center:</strong> The left speaker is about 50 cm (20 in) closer. Its sound arrives about 1.4 ms earlier and slightly louder, so the center slides to the left. You hear the spot in the triangle first, then this one, most clearly on headphones."
    }),
    "headphones": text({
      "de": "<strong>Kopfhörer:</strong> Kein Dreieck, jedes Ohr hört nur seinen eigenen Kanal. Links und rechts wirken weiter auseinander, und alles sitzt eher im Kopf als vor dir. Prüfe einen Mix deshalb auf beidem.",
      "en": "<strong>Headphones:</strong> No triangle, each ear hears only its own channel. Left and right seem farther apart, and everything sits inside your head instead of in front of you. So check a mix on both."
    })
  },
  sec3PanTitle: text({
    "de": "Panorama",
    "en": "Panning"
  }),
  sec3SurroundTitle: text({
    "de": "Surround: Klang von allen Seiten",
    "en": "Surround: sound from all sides"
  }),
  sec3SurroundLead: text({
    "de": "Surround stellt weitere Lautsprecher um dich herum auf. Die Zahlen zählen sie: <strong>7.1.4</strong> heißt sieben auf Ohrhöhe, ein Subwoofer und vier oben. Mit Kopfhörern hörst du das Klopfen reihum aus jeder Richtung:",
    "en": "Surround places more speakers around you. The numbers count them: <strong>7.1.4</strong> means seven at ear height, one subwoofer and four overhead. On headphones you hear the tapping from each direction in turn:"
  }),
  sec3FormatLabel: text({
    "de": "Lautsprecher-Aufbau",
    "en": "Speaker layout"
  }),
  sec3Front: text({
    "de": "vorn ↑",
    "en": "front ↑"
  }),
  sec3FormatArias: {
    "2.0": text({
      "de": "Zwei Lautsprecher vorn, links und rechts",
      "en": "Two speakers in front, left and right"
    }),
    "5.1": text({
      "de": "Drei Lautsprecher vorn, zwei seitlich hinten, dazu ein Subwoofer",
      "en": "Three speakers in front, two to the sides and slightly behind, plus a subwoofer"
    }),
    "7.1": text({
      "de": "Drei Lautsprecher vorn, zwei neben dir, zwei hinter dir, dazu ein Subwoofer",
      "en": "Three speakers in front, two beside you, two behind you, plus a subwoofer"
    }),
    "7.1.4": text({
      "de": "Wie 7.1, dazu vier Lautsprecher über dir",
      "en": "Like 7.1, plus four speakers above you"
    })
  },
  sec3FormatCaptions: {
    "2.0": text({
      "de": "<strong>2.0 (Stereo):</strong> Zwei Lautsprecher, je 30° links und rechts der Mitte. Alles spielt sich vor dir ab.",
      "en": "<strong>2.0 (stereo):</strong> Two speakers, 30° to the left and right of center. Everything happens in front of you."
    }),
    "5.1": text({
      "de": "<strong>5.1:</strong> Der Center (C) hält Stimmen in der Mitte, auch abseits vom Sweetspot. Ls und Rs stehen bei rund 110° und bringen Raum und Effekte. Der Subwoofer (LFE) überträgt nur Tiefes bis etwa 120 Hz und zählt deshalb als „.1“.",
      "en": "<strong>5.1:</strong> The center (C) keeps voices in the middle, even away from the sweet spot. Ls and Rs stand at about 110° and add space and effects. The subwoofer (LFE) only carries lows up to about 120 Hz, so it counts as “.1”."
    }),
    "7.1": text({
      "de": "<strong>7.1:</strong> Die hinteren Kanäle teilen sich auf: Ls und Rs neben dir, Lb und Rb hinter dir. Geräusche wandern dadurch gleichmäßiger um dich herum.",
      "en": "<strong>7.1:</strong> The surround channels split up: Ls and Rs beside you, Lb and Rb behind you. Sounds move around you more smoothly."
    }),
    "7.1.4": text({
      "de": "<strong>7.1.4:</strong> Vier Lautsprecher oben bringen Höhe dazu. Formate wie Dolby Atmos können Klänge außerdem als <em>Objekt</em> mit einem Ort im Raum speichern. Die Anlage rechnet dann aus, welche Lautsprecher ihn spielen.",
      "en": "<strong>7.1.4:</strong> Four speakers overhead add height. Formats like Dolby Atmos can also store sounds as <em>objects</em> with a position in the room. The system then works out which speakers play them."
    })
  },
  sec3Binaural: text({
    "de": "<strong>Surround mit Kopfhörern:</strong> Filter ahmen nach, wie Kopf und Ohrmuscheln einen Klang je nach Richtung verändern. Das heißt <em>binaural</em>, und so entsteht auch dieses Hörbeispiel. Vorn und hinten lassen sich dabei leicht verwechseln, denn jeder Kopf hört etwas anders.",
    "en": "<strong>Surround on headphones:</strong> Filters imitate how your head and outer ears change a sound depending on its direction. This is called <em>binaural</em>, and it is how this example is made. Front and back are easy to confuse, because every head hears a little differently."
  }),
  sec3ModeLabel: text({
    "de": "Mix",
    "en": "Mix"
  }),
  sec3You: text({
    "de": "Du",
    "en": "You"
  }),
  sec3Modes: {
    "mono": text({
      "de": "Alles Mitte",
      "en": "All centered"
    }),
    "stereo": text({
      "de": "Breit verteilt",
      "en": "Spread wide"
    }),
    "sweep": text({
      "de": "Panorama-Fahrt",
      "en": "Pan sweep"
    })
  },
  sec3Sources: {
    "drums": text({
      "de": "Kick & Snare",
      "en": "Kick & Snare"
    }),
    "bass": text({
      "de": "Bass",
      "en": "Bass"
    }),
    "guitar": text({
      "de": "Gitarre",
      "en": "Guitar"
    }),
    "piano": text({
      "de": "Klavier",
      "en": "Piano"
    })
  },
  sec3Arias: {
    "mono": text({
      "de": "Alle Instrumente liegen in der Mitte",
      "en": "All instruments sit in the center"
    }),
    "stereo": text({
      "de": "Kick, Snare und Bass in der Mitte, Gitarre links, Klavier rechts",
      "en": "Kick, snare and bass in the center, guitar left, piano right"
    }),
    "sweep": text({
      "de": "Das Klavier wandert von links über die Mitte nach rechts",
      "en": "The piano moves from left through center to right"
    })
  },
  sec3SweepCaption: text({
    "de": "<strong>Panorama-Regler (Pan):</strong> Derselbe Akkord kommt erst von links, dann aus der Mitte, dann von rechts.",
    "en": "<strong>Pan control:</strong> The same chord comes from the left, then the center, then the right."
  }),
  sec3LeftTitle: text({
    "de": "Was in die Mitte (Center) gehört",
    "en": "What Belongs in the Center",
    "fr": "Ce qui reste au centre",
    "es": "Qué va en el centro",
    "it": "Cosa resta al centro",
    "nl": "Wat thuishoort in het midden",
    "da": "Hvad der hører hjemme i midten",
    "no": "Hva som hører hjemme i midten",
    "pl": "Co należy umieścić w środku",
    "cs": "Co patří doprostřed (center)",
    "tr": "Merkezde Kalması Gerekenler",
    "uk": "Що належить у центр",
    "ur": "درمیان (سینٹر) میں کیا رہے",
    "ar": "ما ينتمي إلى الوسط (Center)",
    sv: "Det som hör hemma i mitten",
    el: "Τι μπαίνει στο κέντρο",
    fi: "Mikä kuuluu keskelle",
    pt: "O que fica no centro",
    ja: "中央に置くもの",
    ko: "가운데(센터)에 놓을 것",
    hu: "Ami középre (center) való"
  }),
  sec3LeftText: text({
    "de": "<strong>Kick, Bass, Snare und Hauptgesang</strong> bilden die stabile Achse im Zentrum. Tiefe Frequenzen haben viel Energie – hart links/rechts gepannt wirken sie instabil und verlieren auf Mono-Anlagen Druck.",
    "en": "<strong>Kick, bass, snare and lead vocals</strong> form the solid spine down the middle. Low frequencies carry huge energy — panned hard to one side they feel off-balance and lose punch on mono systems.",
    "fr": "<strong>Grosse caisse, basse, caisse claire et voix principale</strong> forment la colonne vertébrale au milieu. Le grave porte énormément d’énergie : placé d’un seul côté, il déséquilibre l’écoute et perd de sa force en mono.",
    "es": "<strong>Bombo, bajo, caja y voz principal</strong> forman la columna vertebral central. Las frecuencias graves tienen mucha energía: si van solo a un lado, la mezcla se inclina y pierde fuerza en mono.",
    "it": "<strong>Cassa, basso, rullante e voce principale</strong> costituiscono l’asse portante centrale. I bassi portano molta energia: spostati tutti da un lato sbilanciano il mix e perdono peso in mono.",
    "nl": "<strong>Kick, bas, snare en hoofdzang</strong> vormen de stabiele as in het midden. Lage frequenties bevatten veel energie — hard naar links of rechts gepand klinken ze uit balans en verliezen ze druk op monosystemen.",
    "da": "<strong>Stortromme, bas, lilletromme og hovedvokal</strong> danner den stabile rygrad i midten. Lave frekvenser bærer meget energi – panoreret hårdt til én side føles de ubalancerede og mister tryk i mono.",
    "no": "<strong>Basstromme, bass, skarptromme og hovedvokal</strong> danner den stødige ryggraden i midten. Lave frekvenser bærer mye energi – panorert hardt til én side føles de ubalanserte og mister trykk i mono.",
    "pl": "<strong>Stopa, bas, werbel i główny wokal</strong> tworzą stabilny kręgosłup w centrum. Niskie częstotliwości niosą dużą energię — ustawione skrajnie z boku zaburzają równowagę i tracą moc w mono.",
    "cs": "<strong>Kopák, basa, malý buben a hlavní zpěv</strong> tvoří stabilní osu uprostřed. Hluboké frekvence mají hodně energie – úplně vlevo nebo vpravo působí nestabilně a na mono aparaturách ztrácejí tlak.",
    "tr": "<strong>Kick, bas, trampet ve ana vokal</strong> ortadaki sağlam omurgayı kurar. Pes frekanslar yüksek enerji taşır; tek yana itildiklerinde denge bozulur ve mono sistemlerde güç kaybederler.",
    "uk": "<strong>Бочка, бас, малий барабан і головний вокал</strong> утворюють міцну вісь по центру. Низькі частоти несуть багато енергії — зміщені вбік, вони порушують баланс і слабшають у моно.",
    "ur": "<strong>کِک، باس، سنیئر اور مرکزی آواز</strong> درمیان کی مضبوط ریڑھ بناتے ہیں۔ نیچی فریکوئنسیز میں بہت توانائی ہوتی ہے؛ ایک طرف جھک جائیں تو توازن بگڑتا ہے اور مونو میں دم ٹوٹ جاتا ہے۔",
    "ar": "<strong>الكيك والباص والسنير والغناء الرئيسي</strong> تشكّل العمود الفقري المستقر في المنتصف. الترددات المنخفضة تحمل طاقة ضخمة؛ تحريكها بالكامل لجهة واحدة يخلّ بالتوازن ويضعفها في المونو.",
    sv: "<strong>Bastrumma, bas, virvel och huvudsång</strong> är den stabila ryggraden i mitten. Låga frekvenser bär mycket energi. Panorerade långt åt sidan känns de obalanserade och tappar kraft i monosystem.",
    el: "<strong>Kick, μπάσο, snare και κύρια φωνή</strong> είναι η γερή ραχοκοκαλιά στη μέση. Οι χαμηλές συχνότητες έχουν τεράστια ενέργεια. Αν μπουν στην άκρη, η μίξη γέρνει και χάνει δύναμη σε μονοφωνικά συστήματα.",
    fi: "<strong>Basari, basso, virveli ja päälaulu</strong> muodostavat vahvan selkärangan keskelle. Matalissa taajuuksissa on valtavasti energiaa – aivan reunaan panoroituina ne tuntuvat epätasapainoisilta ja menettävät voimansa monolaitteissa.",
    pt: "<strong>Bumbo, baixo, caixa e voz principal</strong> formam a espinha dorsal estável no meio. Graves carregam muita energia: jogados todo para um lado, soam desequilibrados e perdem punch em sistemas mono.",
    ja: "<strong>キック、ベース、スネア、主役の歌</strong>が、まん中のしっかりした背骨になります。低い音はエネルギーが大きいので、片側に寄せると釣り合いが悪くなり、モノラルで再生すると力を失います。",
    ko: "<strong>킥, 베이스, 스네어, 메인 보컬</strong>이 가운데의 든든한 축이에요. 낮은 주파수는 에너지가 커서, 왼쪽이나 오른쪽 끝에 놓으면 불안정하게 들리고 모노 장비에서는 힘을 잃어요.",
    hu: "<strong>A lábdob, a basszus, a pergő és a főének</strong> alkotja a stabil középtengelyt. A mély frekvenciáknak sok energiájuk van – erősen balra vagy jobbra húzva bizonytalanná válnak, és monó rendszereken veszítenek az erejükből."
  }),
  sec3RightTitle: text({
    "de": "Was nach Links &amp; Rechts darf",
    "en": "What Can Spread Left &amp; Right",
    "fr": "Ce qui s’ouvre à gauche &amp; à droite",
    "es": "Qué puede abrirse a los lados",
    "it": "Cosa può aprirsi ai lati",
    "nl": "Wat naar links &amp; rechts mag",
    "da": "Hvad der kan spredes til venstre &amp; højre",
    "no": "Hva som kan spres til venstre &amp; høyre",
    "pl": "Co może otworzyć boki",
    "cs": "Co může doleva a doprava",
    "tr": "Sola &amp; Sağa Açılabilecekler",
    "uk": "Що можна розвести вліво й управо",
    "ur": "بائیں اور دائیں کیا جا سکتا ہے",
    "ar": "ما ينفتح يساراً ويميناً",
    sv: "Det som får gå åt vänster &amp; höger",
    el: "Τι μπορεί να πάει αριστερά και δεξιά",
    fi: "Mikä saa levittäytyä sivuille",
    pt: "O que pode ir para os lados",
    ja: "左右に広げられるもの",
    ko: "왼쪽 &amp; 오른쪽에 놓아도 되는 것",
    hu: "Ami balra és jobbra kerülhet"
  }),
  sec3RightText: text({
    "de": "<strong>Begleitgitarren, Klavier/Keys, Chöre, Percussion und Gegenmelodien</strong> schaffen auf den Seiten Luft für den Gesang. Spiegelbildliche Partner (z. B. Gitarre links, Klavier rechts) halten die Waage.",
    "en": "<strong>Rhythm guitars, piano/keys, backing vocals, percussion and counter-melodies</strong> open up space around the lead. Mirroring partners (e.g. guitar left, piano right) keeps the stereo balance even.",
    "fr": "<strong>Guitares d’accompagnement, piano/claviers, chœurs, percussions et contre-chants</strong> libèrent le centre pour la voix. Des partenaires en miroir (ex. guitare à gauche, piano à droite) maintiennent l’équilibre.",
    "es": "<strong>Guitarras rítmicas, piano/teclados, coros, percusión y contramelodías</strong> despejan el centro para la voz. Emparejar contrapesos (p. ej. guitarra a la izquierda, piano a la derecha) mantiene el equilibrio.",
    "it": "<strong>Chitarre ritmiche, pianoforte/tastiere, cori, percussioni e contromelodie</strong> lasciano respiro alla voce. Coppie bilanciate (es. chitarra a sinistra, piano a destra) mantengono l’equilibrio.",
    "nl": "<strong>Slaggitaren, piano/keys, koortjes, percussie en tegenmelodieën</strong> geven aan de zijkanten ruimte voor de hoofdzang. Elkaar spiegelende partners (bijv. gitaar links, piano rechts) houden de stereobalans in evenwicht.",
    "da": "<strong>Rytmeguitarer, klaver/tangenter, kor, percussion og modmelodier</strong> åbner rum rundt hovedstemmen. Spejlvendte partnere (f.eks. guitar til venstre, klaver til højre) holder stereobalancen jævn.",
    "no": "<strong>Rytmegitarer, piano/tangenter, kor, perkusjon og motmelodier</strong> åpner rom rundt hovedstemmen. Speilvendte partnere (f.eks. gitar til venstre, piano til høyre) holder stereobalansen jevn.",
    "pl": "<strong>Gitary rytmiczne, pianino/klawisze, chórki, perkusjonalia i kontrmelodie</strong> robią miejsce dla wokalu. Partnerzy po przeciwnych stronach (np. gitara po lewej, pianino po prawej) trzymają balans.",
    "cs": "<strong>Doprovodné kytary, klavír/klávesy, sbory, perkuse a protimelodie</strong> uvolní po stranách místo pro zpěv. Zrcadlové dvojice (např. kytara vlevo, klavír vpravo) drží rovnováhu.",
    "tr": "<strong>Ritim gitarlar, piyano/klavyeler, geri vokaller, perküsyon ve karşı melodiler</strong> vokale nefes alanı açar. Karşılıklı eşleştirme (örn. gitar sol, piyano sağ) dengeyi korur.",
    "uk": "<strong>Ритм-гітари, фортепіано/клавішні, бек-вокал, перкусія й підголоски</strong> відкривають простір для вокалу. Дзеркальні пари (напр. гітара ліворуч, піаніно праворуч) тримають рівновагу.",
    "ur": "<strong>ردھم گٹار، پیانو/کی بورڈ، کورس، پرکشن اور جوابی دھنیں</strong> آواز کے لیے بیچ میں جگہ کھولتی ہیں۔ متوازن جوڑے (مثلاً گٹار بائیں، پیانو دائیں) مکس کو ہموار رکھتے ہیں۔",
    "ar": "<strong>جيتارات الإيقاع والبيانو والكورال والإيقاعات والألحان المرافقة</strong> تفتح مساحة للغناء في المنتصف. الموازنة المتقابلة (مثل الجيتار يساراً والبيانو يميناً) تحفظ الاتزان.",
    sv: "<strong>Kompgitarrer, piano/klaviatur, körsång, slagverk och motmelodier</strong> öppnar rummet runt huvudstämman. Spegelvända par (t.ex. gitarr till vänster, piano till höger) håller stereobilden i balans.",
    el: "<strong>Ρυθμικές κιθάρες, πιάνο/πλήκτρα, δεύτερες φωνές, κρουστά και δεύτερες μελωδίες</strong> ανοίγουν χώρο γύρω από την κύρια φωνή. Με ζευγάρια που καθρεφτίζονται (π.χ. κιθάρα αριστερά, πιάνο δεξιά) η εικόνα μένει ισορροπημένη.",
    fi: "<strong>Komppikitarat, piano ja koskettimet, taustalaulut, lyömäsoittimet ja vastamelodiat</strong> avaavat tilaa päälaulun ympärille. Vastinparit (esim. kitara vasemmalla, piano oikealla) pitävät stereokuvan tasapainossa.",
    pt: "<strong>Guitarras base, piano/teclados, vozes de apoio, percussão e contracantos</strong> abrem espaço em torno da voz principal. Pares espelhados (por exemplo, guitarra à esquerda, piano à direita) mantêm o equilíbrio estéreo.",
    ja: "<strong>リズムギター、ピアノ／キーボード、コーラス、パーカッション、対旋律</strong>が、主役のまわりに空間を作ります。左にギター、右にピアノのように対にすると、左右の釣り合いがとれます。",
    ko: "<strong>반주 기타, 피아노/키보드, 코러스, 퍼커션, 대선율</strong>은 양옆에서 노래에 숨 쉴 자리를 줘요. 거울처럼 마주 보는 짝(예: 왼쪽 기타, 오른쪽 피아노)이 균형을 잡아요.",
    hu: "<strong>A kísérőgitárok, a zongora és a billentyűk, a kórusok, az ütősök és az ellendallamok</strong> a széleken levegőt adnak az éneknek. A tükörképszerű párok (pl. gitár balra, zongora jobbra) egyensúlyban tartják a mérleget."
  }),
  sec3Note: text({
    "de": "<strong>Mono-Kompatibilität prüfen:</strong> Club-Anlagen, Bluetooth-Boxen und Handys mischen Links und Rechts oft zu <em>Mono</em> zusammen. Klingt ein extrem breiter Effekt in Mono plötzlich hohl oder dünn, löschen sich Phasenanteile gegenseitig aus.",
    "en": "<strong>Check Mono Compatibility:</strong> Club PAs, Bluetooth speakers and phones often sum left and right to <em>mono</em>. If an ultra-wide effect suddenly turns hollow or thin in mono, its phase components are canceling out.",
    "fr": "<strong>Vérifier la compatibilité mono :</strong> Clubs, enceintes Bluetooth et téléphones somment souvent gauche et droite en <em>mono</em>. Si un effet trop large sonne soudain creux ou fin en mono, ses phases s’annulent.",
    "es": "<strong>Comprobar compatibilidad mono:</strong> Equipos de club, altavoces Bluetooth y móviles suelen sumar L+R a <em>mono</em>. Si un efecto muy abierto suena hueco o delgado en mono, hay cancelación de fase.",
    "it": "<strong>Verifica la compatibilità mono:</strong> Impianti da club, casse Bluetooth e telefoni sommano spesso L+R in <em>mono</em>. Se un effetto larghissimo suona vuoto o sottile in mono, c’è cancellazione di fase.",
    "nl": "<strong>Monocompatibiliteit controleren:</strong> Clubinstallaties, bluetoothspeakers en telefoons mengen links en rechts vaak samen tot <em>mono</em>. Als een extreem breed effect in mono plotseling hol of dun klinkt, doven fasecomponenten elkaar uit.",
    "da": "<strong>Tjek monokompatibilitet:</strong> Klub-PA-er, Bluetooth-højttalere og mobiler lægger ofte venstre og højre sammen til <em>mono</em>. Hvis en ultrabred effekt pludselig lyder hul eller tynd i mono, udligner fasekomponenterne hinanden.",
    "no": "<strong>Sjekk monokompatibilitet:</strong> Klubb-PA-er, Bluetooth-høyttalere og mobiler legger ofte venstre og høyre sammen til <em>mono</em>. Hvis en ultrabred effekt plutselig låter hul eller tynn i mono, utligner fasekomponentene hverandre.",
    "pl": "<strong>Sprawdzaj zgodność z mono:</strong> Nagłośnienie klubowe, głośniki Bluetooth i telefony często sumują L+R do <em>mono</em>. Jeśli szeroki efekt nagle robi się pusty lub cienki, fazy znoszą się nawzajem.",
    "cs": "<strong>Ověř kompatibilitu s mono:</strong> Klubové aparatury, bluetooth reproduktory a telefony často smíchají levý a pravý kanál do <em>mono</em>. Pokud extrémně široký efekt v mono najednou zní dutě nebo tence, jeho fázové složky se navzájem ruší.",
    "tr": "<strong>Mono uyumluluğunu kontrol et:</strong> Kulüp sistemleri, Bluetooth hoparlörler ve telefonlar sol ile sağı sıkça <em>mono</em> olarak birleştirir. Aşırı geniş bir efekt monoda boş veya cılız çıkıyorsa faz iptali yaşanıyordur.",
    "uk": "<strong>Перевіряйте моносумісність:</strong> Клубні системи, Bluetooth-колонки й телефони часто зводять L+R у <em>моно</em>. Якщо надширокий ефект у моно раптом стає порожнім або тонким, виникає фазове гасіння.",
    "ur": "<strong>مونو مطابقت چیک کریں:</strong> کلب سسٹم، بلوٹوتھ اسپیکر اور فون اکثر بائیں اور دائیں کو <em>مونو</em> میں ملا دیتے ہیں۔ اگر کوئی بہت چوڑا ایفیکٹ مونو میں کھوکھلا یا پتلا لگے تو فیز کینسلیشن ہو رہی ہے۔",
    "ar": "<strong>تحقق من التوافق مع المونو:</strong> أنظمة النوادي وسماعات البلوتوث والهواتف تجمع اليسار واليمين إلى <em>مونو</em>. إذا بدا مؤثر واسع فجأة مجوّفاً أو نحيفاً في المونو فثمة إلغاء طوري (Phase Cancellation).",
    sv: "<strong>Kontrollera att det håller i mono:</strong> Klubbanläggningar, Bluetooth-högtalare och mobiler lägger ofta ihop vänster och höger till <em>mono</em>. Låter en jättebred effekt plötsligt ihålig eller tunn i mono släcker dess faslägen ut varandra.",
    el: "<strong>Έλεγξε τη συμβατότητα με μονοφωνία:</strong> Τα ηχοσυστήματα στα κλαμπ, τα ηχεία Bluetooth και τα κινητά συχνά αθροίζουν αριστερά και δεξιά σε <em>mono</em>. Αν ένα υπερβολικά πλατύ εφέ ακούγεται ξαφνικά κούφιο ή λεπτό σε mono, οι φάσεις του αλληλοαναιρούνται.",
    fi: "<strong>Tarkista monoyhteensopivuus:</strong> Klubien äänentoisto, Bluetooth-kaiuttimet ja puhelimet yhdistävät vasemman ja oikean usein <em>monoksi</em>. Jos erittäin leveä tehoste muuttuu monona yhtäkkiä ontoksi tai ohueksi, sen osat kumoavat toisensa eri vaiheissa.",
    pt: "<strong>Teste a compatibilidade mono:</strong> sistemas de casas de show, caixas Bluetooth e celulares muitas vezes somam esquerda e direita em <em>mono</em>. Se um efeito superlargo de repente soa oco ou fino em mono, suas componentes de fase estão se cancelando.",
    ja: "<strong>モノラルでも確かめる：</strong>クラブの音響、Bluetoothスピーカー、スマートフォンでは、左右が<em>モノラル</em>に合わさることがよくあります。とても広い効果がモノラルで急に空洞になったり細くなったりしたら、位相が打ち消し合っています。",
    ko: "<strong>모노에서도 괜찮은지 확인하기:</strong> 클럽 장비, 블루투스 스피커, 휴대폰은 왼쪽과 오른쪽을 흔히 <em>모노</em>로 합쳐요. 아주 넓은 효과가 모노에서 갑자기 텅 비거나 얇게 들리면 위상이 서로 지워지고 있는 거예요.",
    hu: "<strong>Ellenőrizd a monó kompatibilitást:</strong> a klubhangosítás, a Bluetooth-hangszórók és a telefonok a bal és a jobb oldalt gyakran <em>monóvá</em> keverik össze. Ha egy rendkívül széles effekt monóban hirtelen üreges vagy vékony lesz, a fázisrészek kioltják egymást."
  }),
  sec4Tag: text({
    "de": "4. Tiefenstaffelung (Nah & Fern)",
    "en": "4. Front-to-Back Depth",
    "fr": "4. Profondeur (Avant & Arrière)",
    "es": "4. Profundidad (Cerca y Lejos)",
    "it": "4. Profondità (Vicino e Lontano)",
    "nl": "4. Dieptewerking (dichtbij & veraf)",
    "da": "4. Dybde forfra og bagud",
    "no": "4. Dybde forfra og bakover",
    "pl": "4. Głębia (Blisko i Daleko)",
    "cs": "4. Hloubka prostoru (blízko a daleko)",
    "tr": "4. Derinlik (Yakın & Uzak)",
    "uk": "4. Глибина сцени (Близько й Далеко)",
    "ur": "4. گہرائی (قریب اور دور)",
    "ar": "4. العمق (القرب والبعد)",
    sv: "4. Djup i mixen (nära & långt bort)",
    el: "4. Βάθος: κοντά και μακριά",
    fi: "4. Syvyys edestä taakse",
    pt: "4. Profundidade: perto e longe",
    ja: "4. 前後の奥行き",
    ko: "4. 깊이 만들기 (가까이와 멀리)",
    hu: "4. Mélységi rétegek (közel és távol)"
  }),
  sec4Chip: text({
    "de": "Hall • Delay • Direktschall",
    "en": "Reverb • Delay • Direct Sound",
    "fr": "Réverbe • Delay • Son direct",
    "es": "Reverb • Delay • Sonido directo",
    "it": "Riverbero • Delay • Suono diretto",
    "nl": "Galm • Delay • Direct geluid",
    "da": "Klang • Delay • Direkte lyd",
    "no": "Klang • Delay • Direktelyd",
    "pl": "Pogłos • Delay • Dźwięk bezpośredni",
    "cs": "Dozvuk • delay • přímý zvuk",
    "tr": "Reverb • Delay • Doğrudan Ses",
    "uk": "Реверб • Ділей • Прямий звук",
    "ur": "ریورب • ڈیلے • براہِ راست آواز",
    "ar": "صدى • تأخير • صوت مباشر",
    sv: "Reverb • delay • direktljud",
    el: "Αντήχηση • Delay • Άμεσος ήχος",
    fi: "Kaiku • Viive • Suora ääni",
    pt: "Reverb • delay • som direto",
    ja: "リバーブ • ディレイ • 直接音",
    ko: "리버브 • 딜레이 • 직접음",
    hu: "Zengés • Delay • Közvetlen hang"
  }),
  sec4Title: text({
    "de": "Die dritte Dimension: Was vorne steht und was im Hintergrund schwebt",
    "en": "The Third Dimension: Close Up Front vs. Floating in Back",
    "fr": "La troisième dimension : devant le nez ou loin dans la salle",
    "es": "La tercera dimensión: al frente o flotando al fondo",
    "it": "La terza dimensione: in primo piano o sullo sfondo",
    "nl": "De derde dimensie: dichtbij voorin vs. zwevend op de achtergrond",
    "da": "Den tredje dimension: helt nær foran vs. svævende bag",
    "no": "Den tredje dimensjonen: helt nær foran vs. svevende bak",
    "pl": "Trzeci wymiar: na wyciągnięcie ręki czy w głębi sali",
    "cs": "Třetí rozměr: co stojí vpředu a co se vznáší v pozadí",
    "tr": "Üçüncü Boyut: Ön Planda mı, Arka Planda mı?",
    "uk": "Третій вимір: на передньому плані чи в глибині залу",
    "ur": "تیسرا رُخ: بالکل سامنے یا کمرے کے پیچھے",
    "ar": "البُعد الثالث: في المقدمة أم في عمق القاعة",
    sv: "Den tredje dimensionen: vad som står längst fram och vad som svävar i bakgrunden",
    el: "Η τρίτη διάσταση: κοντά μπροστά ή αιωρούμενα πίσω",
    fi: "Kolmas ulottuvuus: lähellä edessä vai leijumassa takana",
    pt: "A terceira dimensão: bem na frente ou flutuando ao fundo",
    ja: "3つ目の次元：すぐ手前か、奥に漂うか",
    ko: "세 번째 차원: 앞에 서 있는 것과 뒤에 떠 있는 것",
    hu: "A harmadik dimenzió: mi áll elöl, és mi lebeg a háttérben"
  }),
  sec4Lead: text({
    "de": "Ein Mix hat drei Achsen: <strong>Höhe</strong> (Frequenzen), <strong>Breite</strong> (Panorama) und <strong>Tiefe</strong> (vorn bis hinten). Die Entfernung erkennt das Gehirn vor allem daran, wie viel Schall direkt ankommt und wie viel als Hall. Das Bild zeigt beides nach einem kurzen Klang:",
    "en": "A mix has three axes: <strong>height</strong> (frequencies), <strong>width</strong> (panning) and <strong>depth</strong> (front to back). The brain judges distance mainly by how much sound arrives directly and how much as reverb. The picture shows both after a short sound:"
  }),
  sec4DepthLabel: text({
    "de": "Entfernung",
    "en": "Distance"
  }),
  sec4Direct: text({
    "de": "Direktschall",
    "en": "Direct sound"
  }),
  sec4Tail: text({
    "de": "Hall",
    "en": "Reverb"
  }),
  sec4Names: {
    "near": text({
      "de": "Nah",
      "en": "Close"
    }),
    "far": text({
      "de": "Fern",
      "en": "Distant"
    }),
    "space": text({
      "de": "Vorn mit Raum",
      "en": "Upfront with space"
    })
  },
  sec4Arias: {
    "near": text({
      "de": "Starker Direktschall ohne Hall",
      "en": "Strong direct sound without reverb"
    }),
    "far": text({
      "de": "Schwacher Direktschall, danach viel langer Hall",
      "en": "Weak direct sound followed by a lot of long reverb"
    }),
    "space": text({
      "de": "Starker Direktschall, 40 Millisekunden Pause, dann Hall",
      "en": "Strong direct sound, a gap of 40 milliseconds, then reverb"
    })
  },
  sec4Captions: {
    "near": text({
      "de": "<strong>Nah (trocken, dry):</strong> Der direkte Schall überwiegt, die Höhen sind klar. Das Klavier steht direkt vor dir.",
      "en": "<strong>Close (dry):</strong> Direct sound dominates and the highs are clear. The piano is right in front of you."
    }),
    "far": text({
      "de": "<strong>Fern (viel Hall, wet):</strong> Wenig Direktschall, viel Raum. Dazu etwas weniger Höhen, denn Luft schluckt sie auf Distanz. Ein sanfter High-Cut schiebt ein Signal also zusätzlich nach hinten.",
      "en": "<strong>Distant (wet):</strong> Little direct sound, lots of room. Slightly fewer highs as well, because air absorbs them over distance. A gentle high-cut therefore pushes a sound even farther back."
    }),
    "space": text({
      "de": "<strong>Pre-Delay:</strong> 20 bis 50 ms Pause vor dem Hall halten Gesang oder Klavier vorn, obwohl Raum zu hören ist. Auch rhythmische <em>Delays</em> (Echos) schaffen Tiefe, oft mit weniger Matsch als lange Hallfahnen.",
      "en": "<strong>Pre-delay:</strong> A gap of 20 to 50 ms before the reverb keeps vocals or piano upfront even though you hear a room. Rhythmic <em>delays</em> (echoes) also create depth, often with less mud than long reverb tails."
    })
  },
  sec5Tag: text({
    "de": "5. Dynamik, Kompressor & Headroom",
    "en": "5. Dynamics, Compression & Headroom",
    "fr": "5. Dynamique, Compresseur & Headroom",
    "es": "5. Dinámica, Compresor y Headroom",
    "it": "5. Dinamica, Compressore e Headroom",
    "nl": "5. Dynamiek, compressie & headroom",
    "da": "5. Dynamik, kompression & headroom",
    "no": "5. Dynamikk, kompresjon & headroom",
    "pl": "5. Dynamika, Kompresor i Headroom",
    "cs": "5. Dynamika, kompresor a headroom",
    "tr": "5. Dinamik, Kompresör & Headroom",
    "uk": "5. Динаміка, Компресор і Хедрум",
    "ur": "5. ڈائنامکس، کمپریسر اور ہیڈروم",
    "ar": "5. الديناميكية والضاغط والهامش",
    sv: "5. Dynamik, kompressor & headroom",
    el: "5. Δυναμική, συμπιεστής και headroom",
    fi: "5. Dynamiikka, kompressori ja pelivara",
    pt: "5. Dinâmica, compressão e headroom",
    ja: "5. ダイナミクス、コンプレッション、ヘッドルーム",
    ko: "5. 다이내믹, 컴프레서, 헤드룸",
    hu: "5. Dinamika, kompresszor és headroom"
  }),
  sec5Chip: "Threshold • Ratio • Attack • Release",
  sec5Title: text({
    "de": "Pegel bändigen, ohne die Musik plattzudrücken",
    "en": "Controlling Levels Without Crushing the Music",
    "fr": "Maîtriser les écarts de niveau sans écraser la musique",
    "es": "Domar el volumen sin aplastar la música",
    "it": "Controllare i livelli senza schiacciare la musica",
    "nl": "Niveaus temmen zonder de muziek plat te drukken",
    "da": "Styre niveauer uden at kvæle musikken",
    "no": "Styre nivåer uten å kvele musikken",
    "pl": "Okiełznać głośność bez spłaszczania muzyki",
    "cs": "Zkrotit úroveň, ale hudbu nezploštit",
    "tr": "Müziği Ezmeden Seviyeleri Dengelemek",
    "uk": "Приборкати гучність, не розплющуючи музику",
    "ur": "موسیقی کو دبائے بغیر سطح سنبھالنا",
    "ar": "ضبط المستويات من دون سحق حيوية الموسيقى",
    sv: "Ha koll på nivåerna utan att platta till musiken",
    el: "Έλεγχος της στάθμης χωρίς να συνθλίβεται η μουσική",
    fi: "Voimakkuuden hallinta musiikkia litistämättä",
    pt: "Controlar o volume sem esmagar a música",
    ja: "音楽をつぶさずに、音量を整える",
    ko: "음악을 납작하게 누르지 않고 크기 다스리기",
    hu: "A jelszint megszelídítése anélkül, hogy összenyomnánk a zenét"
  }),
  sec5Lead: text({
    "de": "<strong>Dynamik</strong> ist der Unterschied zwischen leisen und lauten Stellen. Ein <strong>Kompressor</strong> ist wie ein blitzschneller, automatischer Lautstärkeregler, der laute Spitzen sanft einfängt, damit leise Details besser hörbar bleiben:",
    "en": "<strong>Dynamics</strong> are the distance between quiet and loud moments. A <strong>compressor</strong> works like an ultra-fast automatic fader that gently tames loud peaks so quiet details stay audible:",
    "fr": "La <strong>dynamique</strong> est l’écart entre les passages doux et forts. Un <strong>compresseur</strong> agit comme un fader automatique ultra-rapide qui retient doucement les crêtes pour rendre les détails plus lisibles :",
    "es": "La <strong>dinámica</strong> es la diferencia entre los pasajes suaves y fuertes. Un <strong>compresor</strong> actúa como un fader automático rapidísimo que contiene suavemente los picos para que brillen los detalles:",
    "it": "La <strong>dinamica</strong> è la distanza tra i passaggi piano e forte. Un <strong>compressore</strong> è come un fader automatico rapidissimo che contiene i picchi per far emergere i dettagli:",
    "nl": "<strong>Dynamiek</strong> is het verschil tussen zachte en luide passages. Een <strong>compressor</strong> werkt als een razendsnelle automatische volumeregelaar die luide pieken zachtjes temt, zodat zachte details hoorbaar blijven:",
    "da": "<strong>Dynamik</strong> er afstanden mellem svage og stærke partier. En <strong>kompressor</strong> fungerer som en lynhurtig automatisk fader som blødt tæmmer høje topper så svage detaljer forbliver hørbare:",
    "no": "<strong>Dynamikk</strong> er avstanden mellom svake og sterke partier. En <strong>kompressor</strong> fungerer som en lynrask automatisk fader som mykt temmer høye topper så svake detaljer forblir hørbare:",
    "pl": "<strong>Dynamika</strong> to różnica między najcichszymi i najgłośniejszymi miejscami. <strong>Kompresor</strong> działa jak błyskawiczny automatyczny suwak, który delikatnie trzyma szczyty, by ciche detale pozostały czytelne:",
    "cs": "<strong>Dynamika</strong> je rozdíl mezi tichými a hlasitými místy. <strong>Kompresor</strong> je jako bleskově rychlý automatický regulátor hlasitosti, který jemně zachytí hlasité špičky, aby zůstaly lépe slyšet tiché detaily:",
    "tr": "<strong>Dinamik</strong>, en kısık ve en yüksek anlar arasındaki farktır. <strong>Kompresör</strong>, yüksek tepe noktalarını yumuşakça yakalayan çok hızlı bir otomatik ses düğmesi gibidir; böylece kısık ayrıntılar duyulur kalır:",
    "uk": "<strong>Динаміка</strong> — різниця між найтихішими й найгучнішими моментами. <strong>Компресор</strong> діє як блискавичний автоматичний фейдер, що м’яко стримує піки, аби тихі деталі лишалися чутними:",
    "ur": "<strong>ڈائنامکس</strong> دھیمی اور تیز آوازوں کا فرق ہے۔ <strong>کمپریسر</strong> ایک تیز خودکار والیوم کنٹرول کی طرح اونچی چوٹیوں کو نرمی سے تھامتا ہے تاکہ ہلکی باریکیاں بھی سنائی دیں:",
    "ar": "<strong>الديناميكية</strong> هي الفرق بين أخفض اللحظات وأعلاها. يعمل <strong>الضاغط (Compressor)</strong> كمنزلق صوت آلي فائق السرعة يروض القمم العالية برفق فتبقى التفاصيل الهادئة مسموعة:",
    sv: "<strong>Dynamik</strong> är avståndet mellan svaga och starka ställen. En <strong>kompressor</strong> fungerar som en blixtsnabb automatisk regel som mjukt fångar upp starka toppar, så att svaga detaljer förblir hörbara:",
    el: "<strong>Δυναμική</strong> είναι η απόσταση ανάμεσα στις σιγανές και τις δυνατές στιγμές. Ο <strong>συμπιεστής</strong> λειτουργεί σαν πανίσχυρα γρήγορο αυτόματο ρυθμιστικό: ημερεύει απαλά τις κορυφές, ώστε να ακούγονται και οι σιγανές λεπτομέρειες:",
    fi: "<strong>Dynamiikka</strong> on hiljaisten ja voimakkaiden hetkien välinen ero. <strong>Kompressori</strong> toimii kuin salamannopea automaattinen liukusäädin, joka hillitsee voimakkaita huippuja lempeästi, jotta hiljaiset yksityiskohdat pysyvät kuuluvissa:",
    pt: "<strong>Dinâmica</strong> é a distância entre os momentos fracos e fortes. Um <strong>compressor</strong> funciona como um fader automático ultrarrápido: doma com suavidade os picos fortes para que os detalhes discretos continuem audíveis:",
    ja: "<strong>ダイナミクス</strong>とは、静かなところと大きなところの差です。<strong>コンプレッサー</strong>は、とても速い自動フェーダーのように大きな山をそっと抑え、静かな細部が聞こえるようにします。",
    ko: "<strong>다이내믹</strong>은 작은 부분과 큰 부분의 차이예요. <strong>컴프레서</strong>는 번개처럼 빠른 자동 음량 조절기 같아요. 튀는 큰 소리를 부드럽게 잡아서 작은 부분이 더 잘 들리게 해 줘요:",
    hu: "A <strong>dinamika</strong> a halk és a hangos részek közötti különbség. A <strong>kompresszor</strong> olyan, mint egy villámgyors, önműködő hangerőszabályzó: finoman elkapja a hangos csúcsokat, hogy a halk részletek jobban hallhatók maradjanak:"
  }),
  sec5RatioLead: text({
    "de": "Die kräftige Linie ist der <strong>Threshold</strong> (Schwelle, hier −18 dBFS). Alles darunter bleibt unberührt. Die <strong>Ratio</strong> (Verhältnis) bestimmt, wie stark Spitzen darüber gedrückt werden:",
    "en": "The bold line is the <strong>threshold</strong> (here −18 dBFS). Anything below it passes untouched. The <strong>ratio</strong> sets how strongly peaks above it are reduced:"
  }),
  sec5RatioNames: {
    "1": text({
      "de": "aus",
      "en": "off"
    }),
    "2": text({
      "de": "sanft",
      "en": "gentle"
    }),
    "4": text({
      "de": "straff",
      "en": "firm"
    }),
    "10": text({
      "de": "Limiter",
      "en": "limiter"
    })
  },
  sec5RatioAria: text({
    "de": "Zehn Schläge mit Ratio {ratio}: Was über der Schwelle liegt, wird kleiner",
    "en": "Ten hits at ratio {ratio}: whatever exceeds the threshold shrinks"
  }),
  sec5RatioCaptions: {
    "1": text({
      "de": "<strong>1:1:</strong> Der Kompressor greift nicht ein. Laute Schläge ragen weit heraus.",
      "en": "<strong>1:1:</strong> The compressor does nothing. Loud hits stick out far."
    }),
    "2": text({
      "de": "<strong>2:1:</strong> Eine Spitze 12 dB über der Schwelle bleibt nur noch 6 dB darüber.",
      "en": "<strong>2:1:</strong> A peak 12 dB above the threshold ends up only 6 dB above it."
    }),
    "4": text({
      "de": "<strong>4:1:</strong> Aus 12 dB über der Schwelle werden 3 dB. Die Schläge rücken zusammen, leise Details treten hervor.",
      "en": "<strong>4:1:</strong> 12 dB above the threshold become 3 dB. The hits move closer together and quiet details come forward."
    }),
    "10": text({
      "de": "<strong>Ab 10:1</strong> spricht man von einem Limiter: Über der Schwelle kommt fast nichts mehr durch.",
      "en": "<strong>From 10:1</strong> it behaves like a limiter: almost nothing gets past the threshold."
    })
  },
  sec5AttackLead: text({
    "de": "Der Kompressor regelt nicht sofort. Der <strong>Attack</strong> (Ansprechzeit) entscheidet, was mit dem ersten Anschlag passiert. Gestrichelt: der Klang ohne Kompressor.",
    "en": "The compressor does not react instantly. The <strong>attack</strong> time decides what happens to the initial hit. Dashed: the sound without the compressor."
  }),
  sec5Input: text({
    "de": "ohne Kompressor",
    "en": "no compressor"
  }),
  sec5AttackNames: {
    "fast": text({
      "de": "Schnell",
      "en": "Fast"
    }),
    "slow": text({
      "de": "Langsam",
      "en": "Slow"
    })
  },
  sec5AttackArias: {
    "fast": text({
      "de": "Schneller Attack: Der Pegel fällt sofort auf den gedrückten Wert",
      "en": "Fast attack: the level drops to the reduced value at once"
    }),
    "slow": text({
      "de": "Langsamer Attack: Am Anfang steht eine Spitze, dann fällt der Pegel ab",
      "en": "Slow attack: a peak at the start, then the level falls"
    })
  },
  sec5AttackCaptions: {
    "fast": text({
      "de": "<strong>Schnell (1–5 ms):</strong> Harte Spitzen werden sofort geglättet.",
      "en": "<strong>Fast (1–5 ms):</strong> Sharp transients are smoothed at once."
    }),
    "slow": text({
      "de": "<strong>Langsam (20–40 ms):</strong> Der erste Anschlag (Punch) kommt durch, erst dann greift der Kompressor zu.",
      "en": "<strong>Slow (20–40 ms):</strong> The initial punch comes through before the compressor clamps down."
    })
  },
  sec5Release: {
    title: text({
      "de": "Release (Abklingzeit)",
      "en": "Release",
      "fr": "Release (Relâchement)",
      "es": "Release (Relajación)",
      "it": "Release (Rilascio)",
      "nl": "Release (hersteltijd)",
      "da": "Release",
      "no": "Release",
      "pl": "Release (Powrót)",
      "cs": "Release (doba doběhu)",
      "tr": "Release (Bırakma)",
      "uk": "Release (Відновлення)",
      "ur": "Release (رہائی)",
      "ar": "Release (زمن التحرير)",
      sv: "Release (återgångstid)",
      el: "Release (χρόνος επαναφοράς)",
      fi: "Release (vapautumisaika)",
      pt: "Release (liberação)",
      ja: "リリース（戻る速さ）",
      ko: "릴리스 (풀리는 시간)",
      hu: "Release (elengedési idő)"
    }),
    text: text({
      "de": "Wie schnell der Pegel wieder normal wird – am musikalischsten im Groove des Songtempos.",
      "en": "How quickly gain returns to normal — most musical when timed to breathe with the song’s groove.",
      "fr": "Vitesse de retour au niveau normal — idéale lorsqu’elle respire au tempo du morceau.",
      "es": "Velocidad con que vuelve al nivel normal — resulta más musical siguiendo el pulso del tema.",
      "it": "Velocità di ritorno al livello normale — più musicale quando respira col groove del brano.",
      "nl": "Hoe snel het volume weer normaal wordt — het meest muzikaal als dit meeademt op de groove van het nummer.",
      "da": "Hvor hurtigt niveauet vender tilbage til normalt – mest musikalsk når den trækker vejret i takt med sangens groove.",
      "no": "Hvor raskt nivået vender tilbake til normalt – mest musikalsk når den puster i takt med låtens groove.",
      "pl": "Jak szybko poziom wraca do normy — najmuzykalniej, gdy oddycha w rytmie utworu.",
      "cs": "Jak rychle se úroveň vrátí k normálu – nejhudebněji v groovu podle tempa písně.",
      "tr": "Seviyenin normale dönüş hızı — şarkının ritmiyle nefes aldığında en müzikal sonucu verir.",
      "uk": "Як швидко рівень повертається до норми — наймузикальніше в ритмі пісні.",
      "ur": "کتنی جلدی واپس نارمل ہو — گانے کے گروو کے ساتھ سانس لے تو سب سے زیادہ فطری لگتا ہے۔",
      "ar": "سرعة عودة الصوت لوضعه الطبيعي — يكون أكثر موسيقية حين يتنفس مع إيقاع الأغنية.",
      sv: "Hur snabbt nivån återgår till det normala. Mest musikaliskt när den andas i takt med låtens groove.",
      el: "Πόσο γρήγορα η στάθμη γυρίζει στο κανονικό. Πιο μουσικό ακούγεται όταν ανασαίνει με το γκρουβ του τραγουδιού.",
      fi: "Kuinka nopeasti voimakkuus palaa normaaliksi – musikaalisinta on, kun se hengittää kappaleen grooven tahdissa.",
      pt: "A rapidez com que o volume volta ao normal. Soa mais musical quando respira no groove da música.",
      ja: "元の音量に戻る速さです。曲のグルーヴに合わせて息をするように戻ると、いちばん音楽的に聞こえます。",
      ko: "크기가 얼마나 빨리 원래대로 돌아오는지예요. 노래의 빠르기와 그루브에 맞출 때 가장 음악적이에요.",
      hu: "Milyen gyorsan tér vissza a jelszint a szokásoshoz – akkor a legzeneibb, ha a dal tempójának groove-jához igazodik."
    })
  },
  sec5Headroom: text({
    "de": "<strong>Headroom &amp; digitales Clipping (<code>0 dBFS</code>):</strong> In der digitalen Welt ist <code>0 dBFS</code> die harte Decke – alles darüber verzerrt hart (Clipping). Lass beim Mischen rund <code>6 dB</code> Reserve (Headroom) auf der Summe; erst ein sauber eingestellter <strong>Limiter</strong> am Schluss hebt die Gesamtlautheit sicher an.",
    "en": "<strong>Headroom &amp; Digital Clipping (<code>0 dBFS</code>):</strong> In digital audio, <code>0 dBFS</code> is an absolute ceiling — anything above distorts harshly (clipping). Leave around <code>6 dB</code> of headroom while mixing; only a clean <strong>limiter</strong> at the end raises final loudness safely.",
    "fr": "<strong>Headroom &amp; saturation numérique (<code>0 dBFS</code>) :</strong> En numérique, <code>0 dBFS</code> est un plafond absolu — au-delà, le signal écrête durement (clipping). Garde environ <code>6 dB</code> de marge au mixage ; seul un <strong>limiteur</strong> propre en fin de chaîne monte le volume final sans danger.",
    "es": "<strong>Headroom y recorte digital (<code>0 dBFS</code>):</strong> En audio digital <code>0 dBFS</code> es el techo duro: por encima distorsiona bruscamente (clipping). Deja alrededor de <code>6 dB</code> de margen al mezclar y usa un <strong>limitador</strong> limpio al final.",
    "it": "<strong>Headroom e clipping digitale (<code>0 dBFS</code>):</strong> Nel digitale <code>0 dBFS</code> è un tetto rigido oltre il quale il segnale distorce duramente. Mantieni circa <code>6 dB</code> di margine durante il mix e affida il volume finale a un <strong>limiter</strong> pulito.",
    "nl": "<strong>Headroom &amp; digitaal clippen (<code>0 dBFS</code>):</strong> In digitale audio is <code>0 dBFS</code> een hard plafond — alles daarboven vervormt lelijk (clipping). Laat tijdens het mixen zo'n <code>6 dB</code> ruimte (headroom) over; pas een zuivere <strong>limiter</strong> aan het eind verhoogt het eindvolume veilig.",
    "da": "<strong>Headroom &amp; digital klipning (<code>0 dBFS</code>):</strong> I digital lyd er <code>0 dBFS</code> en absolut grænse – alt over forvrænger skarpt (klipning). Lad det være omtrent <code>6 dB</code> headroom under mixning; først en ren <strong>limiter</strong> til slut løfter slutlydstyrken trygt.",
    "no": "<strong>Headroom &amp; digital klipping (<code>0 dBFS</code>):</strong> I digital lyd er <code>0 dBFS</code> et absolutt tak – alt over forvrenger skarpt (klipping). La det være omtrent <code>6 dB</code> headroom under miksing; først en ren <strong>limiter</strong> til slutt løfter sluttvolumet trygt.",
    "pl": "<strong>Headroom i przester cyfrowy (<code>0 dBFS</code>):</strong> W domenie cyfrowej <code>0 dBFS</code> to twardy sufit — wszystko powyżej ostro zniekształca (clipping). Zostaw ok. <code>6 dB</code> zapasu podczas miksu, a końcową głośność podnieś czystym <strong>limiterem</strong>.",
    "cs": "<strong>Headroom a digitální clipping (<code>0 dBFS</code>):</strong> V digitálním světě je <code>0 dBFS</code> tvrdý strop – všechno nad ním se tvrdě zkreslí (clipping). Při mixování klidně nech na hlavním výstupu rezervu <code>6 dB</code> (headroom); teprve dobře nastavený <strong>limiter</strong> na konci bezpečně zvedne celkovou hlasitost.",
    "tr": "<strong>Headroom &amp; Dijital Clipping (<code>0 dBFS</code>):</strong> Dijital seste <code>0 dBFS</code> kesin tavandır; üstü sert bozulma (clipping) yaratır. Miks sırasında ana çıkışta yaklaşık <code>6 dB</code> boşluk bırak, son ses yüksekliğini temiz bir <strong>limiter</strong> ile yükselt.",
    "uk": "<strong>Хедрум і цифровий кліпінг (<code>0 dBFS</code>):</strong> У цифрі <code>0 dBFS</code> — жорстка стеля, вище якої виникають різкі спотворення. Залишай близько <code>6 dB</code> запасу під час зведення й підіймай фінальну гучність чистим <strong>лімітером</strong>.",
    "ur": "<strong>ہیڈروم اور ڈیجیٹل کلپنگ (<code>0 dBFS</code>):</strong> ڈیجیٹل آڈیو میں <code>0 dBFS</code> سخت چھت ہے — اس سے اوپر آواز پھٹ جاتی ہے (کلپنگ)۔ مکسنگ کے دوران تقریباً <code>6 dB</code> گنجائش رکھیں اور آخر میں صاف <strong>لمیٹر</strong> استعمال کریں۔",
    "ar": "<strong>الهامش والقصّ الرقمي (<code>0 dBFS</code>):</strong> في الصوت الرقمي يمثّل <code>0 dBFS</code> سقفاً صلباً يتشوّه الصوت فوقه بقسوة (Clipping). اترك نحو <code>6 dB</code> هامشاً أثناء المكس، ثم ارفع العلوّ النهائي بمحدّد <strong>Limiter</strong> نظيف.",
    sv: "<strong>Headroom &amp; digital clipping (<code>0 dBFS</code>):</strong> I digitalt ljud är <code>0 dBFS</code> ett absolut tak. Allt däröver distorderar fult (clipping). Lämna runt <code>6 dB</code> marginal när du mixar. Först på slutet höjer en ren <strong>limiter</strong> slutvolymen på ett säkert sätt.",
    el: "<strong>Headroom και ψηφιακό ψαλίδισμα (<code>0 dBFS</code>):</strong> Στον ψηφιακό ήχο το <code>0 dBFS</code> είναι απόλυτο ταβάνι. Ό,τι το ξεπερνά παραμορφώνεται άσχημα (clipping). Άφησε στη μίξη περίπου <code>6 dB</code> headroom και ανέβασε την τελική ένταση με ασφάλεια μόνο στο τέλος, με έναν καθαρό <strong>limiter</strong>.",
    fi: "<strong>Pelivara ja digitaalinen särö (<code>0 dBFS</code>):</strong> Digitaalisessa äänessä <code>0 dBFS</code> on ehdoton katto – kaikki sen yli säröytyy rumasti (clipping). Jätä miksatessa noin <code>6 dB</code> pelivaraa; vasta lopun siisti <strong>limitteri</strong> nostaa lopullisen voimakkuuden turvallisesti.",
    pt: "<strong>Headroom &amp; clipping digital (<code>0 dBFS</code>):</strong> no áudio digital, <code>0 dBFS</code> é um teto absoluto: tudo acima distorce com aspereza (clipping). Deixe cerca de <code>6 dB</code> de headroom durante a mixagem; só um <strong>limiter</strong> limpo no final aumenta o volume com segurança.",
    ja: "<strong>ヘッドルームとデジタルクリップ（<code>0 dBFS</code>）：</strong>デジタル音声では、<code>0 dBFS</code>が絶対的な天井です。それを超えると、ひどく歪みます（クリップ）。ミックス中は<code>6 dB</code>ほどの余裕を残し、最後にきれいな<strong>リミッター</strong>で、安全に音量を上げましょう。",
    ko: "<strong>헤드룸과 디지털 클리핑 (<code>0 dBFS</code>):</strong> 디지털 세계에서 <code>0 dBFS</code>는 단단한 천장이에요. 이를 넘으면 심하게 찌그러져요(클리핑). 믹싱할 때는 전체 합에 <code>6 dB</code>쯤 여유(헤드룸)를 두세요. 전체 크기는 마지막에 잘 맞춘 <strong>리미터</strong>로 안전하게 올려요.",
    hu: "<strong>Headroom és digitális clipping (<code>0 dBFS</code>):</strong> a digitális világban a <code>0 dBFS</code> a kemény plafon – ami fölötte van, durván torzul (clipping). Keveréskor hagyj nyugodtan <code>6 dB</code> tartalékot (headroomot) az összegsávon; csak a végén, egy tisztán beállított <strong>limiter</strong> emeli meg biztonságosan az összhangosságot."
  }),
  sec6Tag: text({
    "de": "6. Abhör-Praxis & Gehörschutz",
    "en": "6. Monitoring & Ear Care",
    "fr": "6. Pratique d’écoute & Protection auditive",
    "es": "6. Escucha práctica y Cuidado auditivo",
    "it": "6. Ascolto pratico e Cura dell’udito",
    "nl": "6. Afluisteren & gehoorbescherming",
    "da": "6. Lytning & hørelse",
    "no": "6. Lytting & ørehelse",
    "pl": "6. Praktyka odsłuchu i Ochrona słuchu",
    "cs": "6. Poslech v praxi a ochrana sluchu",
    "tr": "6. Dinleme Pratiği & Kulak Sağlığı",
    "uk": "6. Практика прослуховування й Захист слуху",
    "ur": "6. سننے کی عادت اور کان کی حفاظت",
    "ar": "6. ممارسة الاستماع وحماية السمع",
    sv: "6. Lyssna rätt & skydda hörseln",
    el: "6. Σωστή ακρόαση και φροντίδα της ακοής",
    fi: "6. Kuuntelutavat ja kuulon suojelu",
    pt: "6. Monitoração e cuidado com os ouvidos",
    ja: "6. 音量と耳のケア",
    ko: "6. 모니터링과 청력 보호",
    hu: "6. Lehallgatási gyakorlat és hallásvédelem"
  }),
  sec6Chip: text({
    "de": "Fletcher-Munson & Pausen",
    "en": "Fletcher-Munson & Breaks",
    "fr": "Fletcher-Munson & Pauses",
    "es": "Fletcher-Munson y Pausas",
    "it": "Fletcher-Munson e Pause",
    "nl": "Fletcher-Munson & pauzes",
    "da": "Fletcher-Munson & pauser",
    "no": "Fletcher-Munson & pauser",
    "pl": "Fletcher-Munson i Przerwy",
    "cs": "Fletcher-Munson a přestávky",
    "tr": "Fletcher-Munson & Molalar",
    "uk": "Флетчер–Менсон і Перерви",
    "ur": "فلیچر-منسن اور وقفے",
    "ar": "فليتشر-مانسون والاستراحات",
    sv: "Fletcher–Munson & pauser",
    el: "Fletcher-Munson και διαλείμματα",
    fi: "Fletcher-Munson ja tauot",
    pt: "Fletcher-Munson e pausas",
    ja: "等ラウドネス曲線と休憩",
    ko: "플레처–먼슨과 휴식",
    hu: "Fletcher–Munson és szünetek"
  }),
  sec6Title: text({
    "de": "Warum leises Hören deine Ohren und deine Mixe schützt",
    "en": "Why Quiet Listening Protects Both Your Ears and Your Mixes",
    "fr": "Pourquoi écouter à volume modéré améliore tes mixages et protège tes oreilles",
    "es": "Por qué escuchar a volumen moderado mejora tus mezclas y protege tus oídos",
    "it": "Perché ascoltare a volume moderato migliora i mix e protegge le orecchie",
    "nl": "Waarom zacht luisteren zowel je oren als je mixen beschermt",
    "da": "Hvorfor rolig lytning beskytter både ørerne og dine mix",
    "no": "Hvorfor rolig lytting beskytter både ørene og miksene dine",
    "pl": "Dlaczego cichsze słuchanie chroni uszy i poprawia miksy",
    "cs": "Proč tichý poslech chrání tvé uši i tvé mixy",
    "tr": "Kısık Sesle Dinlemek Hem Kulaklarını Hem Miksini Nasıl Korur?",
    "uk": "Чому помірна гучність береже вуха й покращує мікси",
    "ur": "دھیمے والیوم پر سننا کان اور مکس دونوں کو کیسے بچاتا ہے",
    "ar": "لماذا يحمي الاستماع الهادئ أذنيك ويحسّن المكس معاً",
    sv: "Därför skyddar svag lyssning både öronen och mixen",
    el: "Γιατί η σιγανή ακρόαση προστατεύει και τα αυτιά σου και τις μίξεις σου",
    fi: "Miksi hiljainen kuuntelu suojelee sekä korviasi että miksejäsi",
    pt: "Por que ouvir baixinho protege seus ouvidos e suas mixes",
    ja: "小さな音で聴くことが、耳もミックスも守る理由",
    ko: "작게 듣는 것이 귀와 믹스를 지켜 주는 까닭",
    hu: "Miért védi a füledet és a keveréseidet a halk hallgatás"
  }),
  sec6Lead: text({
    "de": "Je lauter Musik läuft, desto stärker nimmt das Ohr Bässe und Höhen wahr (Kurven gleicher Lautstärke, Fletcher-Munson, ISO 226). Deshalb klingt „1 dB lauter“ beim A/B-Vergleich fast immer besser. Gleiche die Lautstärke vorher an.",
    "en": "The louder music plays, the more bass and treble the ear perceives (equal-loudness contours, Fletcher-Munson, ISO 226). That is why “1 dB louder” almost always wins an A/B comparison. Match the levels first."
  }),
  sec6Loud: text({
    "de": "laut",
    "en": "loud"
  }),
  sec6Soft: text({
    "de": "leise",
    "en": "quiet"
  }),
  sec6Aria: text({
    "de": "Empfindlichkeit des Ohrs über der Frequenz: Bei leiser Musik fällt der Bass viel stärker ab als bei lauter",
    "en": "Sensitivity of the ear over frequency: with quiet music the bass drops off much more than with loud music"
  }),
  sec6CurveCaption: text({
    "de": "So empfindlich ist das Ohr im Vergleich zu 1 kHz. Bei leiser Musik (40 phon) fehlen bei 100 Hz rund 24 dB, bei lauter (80 phon) nur etwa halb so viel. Am besten hört es zwischen 2 und 5 kHz.",
    "en": "Sensitivity of the ear compared with 1 kHz. With quiet music (40 phon) about 24 dB are missing at 100 Hz, with loud music (80 phon) only about half as much. It is most sensitive between 2 and 5 kHz."
  }),
  sec6Steps: [
    text({
      "de": "<strong>Leise gegenhören:</strong> Drehe den Mix kurz auf Zimmerlautstärke herunter. Bleiben Gesang, Snare und Hauptmelodie klar verständlich, stimmt die Balance.",
      "en": "<strong>Check at Low Volume:</strong> Turn the mix down to quiet conversation level. If vocals, snare and main melody still read clearly, your balance works.",
      "fr": "<strong>Vérifier à bas volume :</strong> Baisse le mix au niveau d’une conversation calme. Si voix, caisse claire et mélodie restent nettes, ton équilibre est réussi.",
      "es": "<strong>Comprobar a bajo volumen:</strong> Baja la mezcla a volumen de conversación. Si voz, caja y melodía siguen claras, el balance funciona.",
      "it": "<strong>Controllare a basso volume:</strong> Abbassa il mix a livello di conversazione. Se voce, rullante e melodia restano chiari, il bilanciamento funziona.",
      "nl": "<strong>Controleren op laag volume:</strong> Zet de mix even op rustig gespreksniveau. Blijven zang, snare en hoofdmelodie goed verstaanbaar, dan klopt je balans.",
      "da": "<strong>Tjek ved lav lydstyrke:</strong> Skru mixet ned til rolig samtaleniveau. Hvis vokal, lilletromme og hovedmelodi stadig træder klart frem, fungerer balancen.",
      "no": "<strong>Sjekk på lavt volum:</strong> Skru miksen ned til rolig samtalenivå. Hvis vokal, skarptromme og hovedmelodi fortsatt trer klart fram, fungerer balansen.",
      "pl": "<strong>Sprawdzaj po cichu:</strong> Ścisz miks do poziomu spokojnej rozmowy. Jeśli wokal, werbel i melodia nadal są wyraźne, proporcje są trafione.",
      "cs": "<strong>Zkontroluj mix potichu:</strong> Ztlum mix krátce na pokojovou hlasitost. Když zůstanou zpěv, malý buben a hlavní melodie jasně srozumitelné, vyvážení sedí.",
      "tr": "<strong>Kısık Seste Kontrol Et:</strong> Miksi sohbet seviyesine indir. Vokal, trampet ve ana melodi hâlâ netse dengen oturmuş demektir.",
      "uk": "<strong>Перевірка на малій гучності:</strong> Зробіть мікс тихим, як спокійна розмова. Якщо вокал, малий барабан і мелодія лишаються чіткими, баланс правильний.",
      "ur": "<strong>دھیمے والیوم پر چیک کریں:</strong> مکس کو عام گفتگو کی سطح تک کم کریں۔ اگر آواز، سنیئر اور دھن پھر بھی صاف ہوں تو توازن درست ہے۔",
      "ar": "<strong>المراجعة بصوت منخفض:</strong> اخفض المكس إلى مستوى محادثة هادئة. إذا ظل الغناء والسنير واللحن الرئيسي واضحين، فالتوازن سليم.",
      sv: "<strong>Kontrollera på låg volym:</strong> Sänk mixen till nivån för ett lugnt samtal. Hör du fortfarande sång, virvel och huvudmelodi tydligt stämmer balansen.",
      el: "<strong>Έλεγξε σε χαμηλή ένταση:</strong> Κατέβασε τη μίξη σε ένταση ήρεμης κουβέντας. Αν φωνή, snare και κύρια μελωδία ακούγονται ακόμη καθαρά, η ισορροπία σου είναι καλή.",
      fi: "<strong>Tarkista hiljaisella:</strong> Laske miksi hiljaisen keskustelun tasolle. Jos laulu, virveli ja päämelodia erottuvat yhä selvästi, tasapaino toimii.",
      pt: "<strong>Teste em volume baixo:</strong> abaixe a mix até o nível de uma conversa tranquila. Se voz, caixa e melodia principal continuarem claras, seu equilíbrio funciona.",
      ja: "<strong>小さな音で確かめる：</strong>静かな会話くらいまで音量を下げましょう。それでも歌、スネア、主旋律がはっきり聞こえれば、バランスはうまくいっています。",
      ko: "<strong>작게도 들어 보기:</strong> 믹스를 잠깐 방 안에서 이야기하는 크기로 줄여 보세요. 노래, 스네어, 주선율이 여전히 또렷하면 균형이 맞는 거예요.",
      hu: "<strong>Halk ellenőrzés:</strong> tekerd le a keveréket röviden szobai hangerőre. Ha az ének, a pergő és a fődallam tisztán érthető marad, rendben van az egyensúly."
    }),
    text({
      "de": "<strong>Gehörschutz &amp; Pausen:</strong> Nach 30–45 Minuten konzentriertem Hören gewöhnen sich die Ohren an zu grelle Höhen oder zu viel Bass. Schon 5 Minuten echte Stille kalibrieren dein Gehör neu – und bewahren deine Hörgesundheit langfristig.",
      "en": "<strong>Ear Care &amp; Fresh Ears:</strong> After 30–45 minutes of focused listening, ears adapt to harsh highs or heavy bass. Just 5 minutes of real silence resets your perception — and protects your hearing for life.",
      "fr": "<strong>Pauses &amp; santé auditive :</strong> Après 30 à 45 minutes d’écoute intense, l’oreille s’habitue aux excès d’aigus ou de basses. Cinq minutes de vrai silence réinitialisent tes repères et protègent ton audition durablement.",
      "es": "<strong>Descansos y salud auditiva:</strong> Tras 30–45 minutos de escucha intensa, el oído se adapta a agudos duros o exceso de grave. Cinco minutos de silencio real recalibran tu percepción y protegen tu audición.",
      "it": "<strong>Pause e salute uditiva:</strong> Dopo 30–45 minuti di ascolto intenso l’orecchio si assuefà ad acuti aspri o troppi bassi. Cinque minuti di vero silenzio ricalibrano la percezione e tutelano il tuo udito.",
      "nl": "<strong>Gehoorbescherming &amp; frisse oren:</strong> Na 30–45 minuten geconcentreerd luisteren wennen je oren aan scherp hoog of zware bas. Slechts 5 minuten echte stilte reset je waarneming — en beschermt je gehoor voor het leven.",
      "da": "<strong>Ørepleje &amp; friske ører:</strong> Efter 30–45 minutter med koncentreret lytning venner ørerne sig til skarp diskant eller tung bas. Kun 5 minutter med ægte stilhed nulstiller hørelsen – og beskytter den for livet.",
      "no": "<strong>Ørepleie &amp; friske ører:</strong> Etter 30–45 minutter med konsentrert lytting venner ørene seg til skarp diskant eller tung bass. Bare 5 minutter med ekte stillhet nullstiller hørselen – og beskytter den for livet.",
      "pl": "<strong>Przerwy i higiena słuchu:</strong> Po 30–45 minutach skupienia ucho przyzwyczaja się do zbyt ostrej góry lub ciężkiego basu. Już 5 minut prawdziwej ciszy kalibruje słuch na nowo i chroni go na lata.",
      "cs": "<strong>Ochrana sluchu a přestávky:</strong> Po 30–45 minutách soustředěného poslechu si uši zvyknou na příliš ostré výšky nebo na příliš mnoho basů. Už 5 minut skutečného ticha sluch znovu nastaví – a dlouhodobě ho chrání.",
      "tr": "<strong>Kulak Sağlığı &amp; Molalar:</strong> 30–45 dakikalık yoğun dinlemeden sonra kulaklar sert tizlere veya fazla basa alışır. Sadece 5 dakikalık gerçek sessizlik algını sıfırlar ve işitmeni ömür boyu korur.",
      "uk": "<strong>Перерви й здоров’я слуху:</strong> Через 30–45 хвилин зосередженої роботи вуха звикають до різких верхів чи надміру басу. 5 хвилин справжньої тиші оновлюють сприйняття й зберігають слух на роки.",
      "ur": "<strong>وقفے اور سماعت کی صحت:</strong> 30–45 منٹ مسلسل سننے سے کان تیز آوازوں کے عادی ہو جاتے ہیں۔ صرف 5 منٹ کی خاموشی کان کو تازہ کر دیتی ہے اور سماعت کو عمر بھر محفوظ رکھتی ہے۔",
      "ar": "<strong>الاستراحات وصحة السمع:</strong> بعد 30–45 دقيقة من التركيز تتكيّف الأذن مع الحدّة أو الباص الزائد. خمس دقائق من الصمت الحقيقي تعيد معايرة أذنيك وتحفظ سمعك مدى الحياة.",
      sv: "<strong>Hörselskydd &amp; fräscha öron:</strong> Efter 30–45 minuters koncentrerat lyssnande vänjer sig öronen vid vass diskant eller tung bas. Bara 5 minuters riktig tystnad nollställer hörseln, och skyddar den livet ut.",
      el: "<strong>Φροντίδα της ακοής και ξεκούραστα αυτιά:</strong> Μετά από 30–45 λεπτά συγκεντρωμένης ακρόασης το αυτί συνηθίζει τα αιχμηρά πρίμα ή τα βαριά μπάσα. Μόλις 5 λεπτά πραγματικής σιωπής μηδενίζουν την αντίληψή σου και προστατεύουν την ακοή σου για μια ζωή.",
      fi: "<strong>Kuulon suojelu ja tuoreet korvat:</strong> 30–45 minuutin keskittyneen kuuntelun jälkeen korvat tottuvat terävään diskanttiin tai raskaaseen bassoon. Jo 5 minuutin todellinen hiljaisuus palauttaa kuulohavaintosi – ja suojelee kuuloasi koko elämän.",
      pt: "<strong>Cuidado &amp; ouvidos descansados:</strong> depois de 30–45 minutos de escuta concentrada, o ouvido se acostuma com agudos ásperos ou graves pesados. Só 5 minutos de silêncio de verdade renovam a percepção e protegem sua audição por toda a vida.",
      ja: "<strong>耳のケアと新鮮な耳：</strong>30〜45分集中して聴くと、耳はきつい高音や強い低音に慣れてしまいます。5分間の本当の静けさで感覚が戻り、一生使う耳も守れます。",
      ko: "<strong>청력 보호와 휴식:</strong> 30–45분 집중해서 들으면 귀가 지나친 고음이나 저음에 익숙해져요. 진짜 고요한 5분만으로도 귀가 새로 맞춰져요. 그리고 오래도록 청력을 지켜 줘요.",
      hu: "<strong>Hallásvédelem és szünetek:</strong> 30–45 perc összpontosított hallgatás után a fül hozzászokik a túl éles magasakhoz vagy a túl sok basszushoz. Már 5 perc valódi csend újrakalibrálja a hallásodat – és hosszú távon megőrzi a füled egészségét."
    })
  ],
  sec6JumpArticle: text({
    "de": "Artikel: Mitten, Kante & Luft →",
    "en": "Article: Core, Edge & Air →",
    "fr": "Article : Corps, Mordant & Air →",
    "es": "Artículo: Cuerpo, Filo y Aire →",
    "it": "Articolo: Corpo, Mordente e Aria →",
    "nl": "Artikel: Kern, rand & lucht →",
    "da": "Artikel: Kerne, bid & luft →",
    "no": "Artikkel: Kjerne, bitt & luft →",
    "pl": "Artykuł: Rdzeń, Krawędź i Powietrze →",
    "cs": "Článek: Tělo, hrana a vzduch →",
    "tr": "Makale: Gövde, Keskinlik & Hava →",
    "uk": "Стаття: Основа, Гострота й Повітря →",
    "ur": "مضمون: گہرائی، دھار اور ہوا ←",
    "ar": "مقال: العمق والحدّة والهواء ←",
    sv: "Artikel: Kropp, kant & luft →",
    el: "Άρθρο: Σώμα, κόψη και αέρας →",
    fi: "Artikkeli: Keskialue, reuna ja ilma →",
    pt: "Artigo: Corpo, mordida e ar →",
    ja: "記事：音の芯、輪郭、空気感 →",
    ko: "글: 중음, 엣지, 에어 →",
    hu: "Cikk: Test, él és levegő →"
  }),
  sec6JumpPhysics: text({
    "de": "Zu Physik & Klang →",
    "en": "To Physics & Sound →",
    "fr": "Vers Physique & Son →",
    "es": "Ir a Física y Sonido →",
    "it": "Vai a Fisica e Suono →",
    "nl": "Naar Fysica & geluid →",
    "da": "Til fysik & klang →",
    "no": "Til fysikk & klang →",
    "pl": "Do Fizyki i Dźwięku →",
    "cs": "Na fyziku a zvuk →",
    "tr": "Fizik & Ses’e Git →",
    "uk": "До Фізики й Звуку →",
    "ur": "فزکس اور آواز کی طرف ←",
    "ar": "إلى الفيزياء والصوت ←",
    sv: "Till fysik & klang →",
    el: "Στη φυσική και τον ήχο →",
    fi: "Fysiikkaan ja ääneen →",
    pt: "Para Física e som →",
    ja: "物理と音へ →",
    ko: "물리와 소리로 가기 →",
    hu: "Fizika és hangzás →"
  }),
  sec6JumpArranging: text({
    "de": "Zu Arrangieren →",
    "en": "To Arranging →",
    "fr": "Vers l’Arrangement →",
    "es": "Ir a Arreglos →",
    "it": "Vai ad Arrangiamento →",
    "nl": "Naar Arrangeren →",
    "da": "Til arrangering →",
    "no": "Til arrangering →",
    "pl": "Do Aranżacji →",
    "cs": "Na aranžování →",
    "tr": "Aranjmana Git →",
    "uk": "До Аранжування →",
    "ur": "ارینجنگ کی طرف ←",
    "ar": "إلى التوزيع الموسيقي ←",
    sv: "Till arrangering →",
    el: "Στην ενορχήστρωση →",
    fi: "Sovittamiseen →",
    pt: "Para Arranjo →",
    ja: "編曲へ →",
    ko: "편곡으로 가기 →",
    hu: "Hangszerelés →"
  })
});
