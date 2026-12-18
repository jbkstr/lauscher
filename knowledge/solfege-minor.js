// Lauscher • Wissen – solfege-minor
"use strict";

registerData("SOLFEGE_STEPS_MINOR", [
  {
    syllable: "Do",
    degree: text({
      "de": "1. Stufe (Grundton)",
      "en": "1st Degree (Tonic Root)",
      "fr": "1er degré (Tonique)",
      "es": "1.er grado (Tónica)",
      "it": "1° grado (Tonica)",
      "pl": "1. stopień (tonika)",
      "tr": "1. derece (Tonik)",
      "uk": "1-й ступінь (тоніка)",
      "ur": "پہلا درجہ (ٹانک)",
      "ar": "الدرجة الأولى (القرار)"
    }),
    semitones: 0,
    resolvePath: [0],
    resolveDesc: text({
      "de": "Ruht bereits in der Moll-Tonika (Do wird zur Bestätigung nochmals angeschlagen)",
      "en": "Already resting on the minor tonic (Do repeats to confirm stability)",
      "fr": "Déjà au repos sur la tonique mineure (Do répété confirme la stabilité)",
      "es": "Ya descansa en la tónica menor (Do se repite para confirmar la estabilidad)",
      "it": "Riposa già sulla tonica minore (Do viene ripetuto per confermare la stabilità)",
      "pl": "Spoczywa już na tonice molowej (Do powtarza się dla potwierdzenia)",
      "tr": "Zaten minör toniğin üzerinde duruyor (Do, sağlamlığı doğrulamak için tekrar çalınır)",
      "uk": "Уже спочиває на мінорній тоніці (Do повторюється для підтвердження)",
      "ur": "پہلے ہی مائنر ٹانک پر ٹھہرا ہوا ہے (استحکام کی تصدیق کے لیے Do دوبارہ بجتا ہے)",
      "ar": "مستقرة أصلًا على القرار الصغير (يُعاد Do لتأكيد الثبات)"
    }),
    color: "sage",
    character: text({
      "de": "Ernstes Zuhause, dunkler Ruhepol",
      "en": "Serious home, dark point of rest",
      "fr": "Maison grave, point de repos sombre",
      "es": "Hogar serio, punto de reposo oscuro",
      "it": "Casa seria, punto di riposo scuro",
      "pl": "Poważny dom, ciemny punkt spoczynku",
      "tr": "Ciddi bir yuva, karanlık dinlenme noktası",
      "uk": "Серйозний дім, темна точка спокою",
      "ur": "سنجیدہ گھر، گہرا ٹھہراؤ",
      "ar": "بيت جاد، نقطة راحة داكنة"
    }),
    desc: text({
      "de": "Auch in Moll bleibt Do der Grundton, auf den alles zurückfällt. Der Moll-Dreiklang Do – Me – Sol färbt dieses Zuhause dunkler und ernster als in Dur.",
      "en": "In minor, Do is still the root everything falls back to. The minor triad Do – Me – Sol colours this home darker and more serious than in major.",
      "fr": "En mineur aussi, Do reste la tonique vers laquelle tout retombe. L’accord mineur Do – Me – Sol colore cette maison de façon plus sombre et plus grave qu’en majeur.",
      "es": "También en menor, Do sigue siendo la tónica a la que todo vuelve. El acorde menor Do – Me – Sol tiñe este hogar de un color más oscuro y serio que en mayor.",
      "it": "Anche in minore Do resta la tonica a cui tutto ritorna. L’accordo minore Do – Me – Sol colora questa casa in modo più scuro e serio che in maggiore.",
      "pl": "Także w molu Do pozostaje toniką, do której wszystko wraca. Akord molowy Do – Me – Sol barwi ten dom ciemniej i poważniej niż w durze.",
      "tr": "Minörde de Do her şeyin geri döndüğü tonik olarak kalır. Do – Me – Sol minör akoru bu yuvayı majöre göre daha koyu ve ciddi renklendirir.",
      "uk": "І в мінорі Do лишається тонікою, до якої все повертається. Мінорний акорд Do – Me – Sol забарвлює цей дім темніше й серйозніше, ніж у мажорі.",
      "ur": "مائنر میں بھی Do وہ بنیادی سُر رہتا ہے جس پر سب کچھ لوٹتا ہے۔ مائنر کارڈ Do – Me – Sol اس گھر کو میجر کے مقابلے میں زیادہ گہرا اور سنجیدہ رنگ دیتا ہے۔",
      "ar": "في السلم الصغير أيضًا يبقى Do هو القرار الذي يعود إليه كل شيء. يلوّن الكورد الصغير Do – Me – Sol هذا البيت بلون أغمق وأكثر جدية من السلم الكبير."
    })
  },
  {
    syllable: "Re",
    degree: text({
      "de": "2. Stufe",
      "en": "2nd Degree (Supertonic)",
      "fr": "2e degré (Sus-tonique)",
      "es": "2.º grado (Supertónica)",
      "it": "2° grado (Sopratonica)",
      "pl": "2. stopień (supertonika)",
      "tr": "2. derece (Süpertonik)",
      "uk": "2-й ступінь (супертоніка)",
      "ur": "دوسرا درجہ",
      "ar": "الدرجة الثانية"
    }),
    semitones: 2,
    resolvePath: [2, 0],
    resolveDesc: text({
      "de": "Auflösung abwärts zur Tonika: Re → Do",
      "en": "Resolves downward to Tonic: Re → Do",
      "fr": "Résolution descendante vers la tonique : Re → Do",
      "es": "Resuelve hacia abajo a la tónica: Re → Do",
      "it": "Risolve verso il basso alla tonica: Re → Do",
      "pl": "Rozwiązanie w dół do toniki: Re → Do",
      "tr": "Toniğe aşağı doğru çözülür: Re → Do",
      "uk": "Розв’язання вниз до тоніки: Re → Do",
      "ur": "ٹانک کی طرف نیچے حل: Re → Do",
      "ar": "حلّ هابط إلى القرار: Re → Do"
    }),
    color: "peach",
    character: text({
      "de": "Unruhig, suchend, wie ein Seufzer",
      "en": "Restless, searching, like a sigh",
      "fr": "Inquiet, en quête, comme un soupir",
      "es": "Inquieto, buscando, como un suspiro",
      "it": "Inquieto, in cerca, come un sospiro",
      "pl": "Niespokojny, poszukujący, jak westchnienie",
      "tr": "Huzursuz, arayan, bir iç çekiş gibi",
      "uk": "Неспокійний, шукаючий, мов зітхання",
      "ur": "بے چین، تلاش کرتا، آہ کی طرح",
      "ar": "قلق، باحث، كالتنهيدة"
    }),
    desc: text({
      "de": "Re liegt einen Ganzton über Do. Weil direkt darüber das tiefere Me folgt, wirkt Re in Moll enger und unruhiger – es sinkt zurück ins Do.",
      "en": "Re sits a whole step above Do. With the lower Me right above it, Re feels tighter and more restless in minor – it sinks back into Do.",
      "fr": "Re se trouve un ton au-dessus de Do. Comme le Me plus bas suit juste au-dessus, Re paraît plus serré et plus inquiet en mineur – il retombe vers Do.",
      "es": "Re está un tono por encima de Do. Como justo encima viene el Me más grave, en menor Re suena más estrecho e inquieto – vuelve a caer en Do.",
      "it": "Re sta un tono sopra Do. Poiché subito sopra arriva il Me più basso, in minore Re suona più stretto e inquieto – ricade su Do.",
      "pl": "Re leży cały ton nad Do. Ponieważ tuż nad nim jest niższe Me, w molu Re brzmi ciaśniej i niespokojniej – opada z powrotem do Do.",
      "tr": "Re, Do’nun bir tam ses üstündedir. Hemen üstünde daha pes Me geldiği için minörde Re daha dar ve huzursuz duyulur – yeniden Do’ya iner.",
      "uk": "Re лежить на цілий тон вище за Do. Оскільки одразу над ним іде нижчий Me, у мінорі Re звучить тісніше й неспокійніше – він опускається назад до Do.",
      "ur": "Re، Do سے ایک پورا سُر اوپر ہے۔ چونکہ اس کے فوراً اوپر نیچا Me آتا ہے، مائنر میں Re زیادہ تنگ اور بے چین لگتا ہے – یہ واپس Do میں اتر جاتا ہے۔",
      "ar": "تقع Re على بُعد درجة كاملة فوق Do. ولأن Me الأخفض تأتي فوقها مباشرة، تبدو Re في السلم الصغير أضيق وأكثر قلقًا – فتهبط عائدة إلى Do."
    })
  },
  {
    syllable: "Me",
    degree: text({
      "de": "♭3. Stufe (Moll-Terz)",
      "en": "♭3rd Degree (Minor 3rd)",
      "fr": "3e degré ♭ (tierce mineure)",
      "es": "3.er grado ♭ (tercera menor)",
      "it": "3° grado ♭ (terza minore)",
      "pl": "♭3. stopień (tercja mała)",
      "tr": "♭3. derece (minör üçlü)",
      "uk": "♭3-й ступінь (мала терція)",
      "ur": "♭تیسرا درجہ (چھوٹی تیسری)",
      "ar": "الدرجة الثالثة ♭ (ثالثة صغيرة)"
    }),
    semitones: 3,
    resolvePath: [3, 2, 0],
    resolveDesc: text({
      "de": "Auflösung abwärts über die Tonleiter: Me → Re → Do",
      "en": "Steps down the scale: Me → Re → Do",
      "fr": "Descend la gamme : Me → Re → Do",
      "es": "Baja por la escala: Me → Re → Do",
      "it": "Scende lungo la scala: Me → Re → Do",
      "pl": "Schodzi w dół po skali: Me → Re → Do",
      "tr": "Gam boyunca iner: Me → Re → Do",
      "uk": "Спускається гамою: Me → Re → Do",
      "ur": "اسکیل کے ساتھ نیچے: Me → Re → Do",
      "ar": "هبوط على السلم: Me → Re → Do"
    }),
    color: "lilac",
    character: text({
      "de": "Melancholisch, dunkel-warm, nachdenklich",
      "en": "Melancholic, dark and warm, thoughtful",
      "fr": "Mélancolique, chaud et sombre, pensif",
      "es": "Melancólico, cálido y oscuro, reflexivo",
      "it": "Malinconico, caldo e scuro, riflessivo",
      "pl": "Melancholijny, ciepło-ciemny, zamyślony",
      "tr": "Melankolik, sıcak ve koyu, düşünceli",
      "uk": "Меланхолійний, тепло-темний, задумливий",
      "ur": "اداس، گرم مگر گہرا، سوچ میں ڈوبا",
      "ar": "حزين، دافئ وداكن، متأمل"
    }),
    desc: text({
      "de": "Me ist die kleine Terz und macht die Tonart zu Moll – genau einen Halbton tiefer als Mi in Dur. Dieser eine Ton färbt den ganzen Klang traurig oder nachdenklich.",
      "en": "Me is the minor third that makes the key minor – exactly one half step below Mi in major. This single note colours the whole sound sad or reflective.",
      "fr": "Me est la tierce mineure qui rend la tonalité mineure – exactement un demi-ton sous le Mi du majeur. Cette seule note colore tout le son de tristesse ou de réflexion.",
      "es": "Me es la tercera menor que hace menor la tonalidad – justo un semitono por debajo del Mi de mayor. Esta sola nota tiñe todo el sonido de tristeza o reflexión.",
      "it": "Me è la terza minore che rende minore la tonalità – esattamente un semitono sotto il Mi del maggiore. Questa sola nota colora tutto il suono di tristezza o riflessione.",
      "pl": "Me to tercja mała, która czyni tonację molową – dokładnie półton niżej niż Mi w durze. Ten jeden dźwięk barwi całe brzmienie smutkiem lub zadumą.",
      "tr": "Me, tonu minör yapan küçük üçlüdür – majördeki Mi’den tam yarım ses pes. Bu tek nota bütün sesi hüzünlü ya da düşünceli renklendirir.",
      "uk": "Me — це мала терція, що робить тональність мінорною, рівно на півтон нижче за Mi у мажорі. Цей один звук забарвлює все звучання сумом чи задумою.",
      "ur": "Me وہ چھوٹی تیسری ہے جو ٹون کو مائنر بناتی ہے – میجر کے Mi سے ٹھیک آدھا سُر نیچے۔ یہ ایک سُر پوری آواز کو اداس یا فکرمند رنگ دیتا ہے۔",
      "ar": "Me هي الثالثة الصغيرة التي تجعل المقام صغيرًا – أخفض بنصف درجة تمامًا من Mi في السلم الكبير. هذه النغمة وحدها تلوّن الصوت كله بالحزن أو التأمل."
    })
  },
  {
    syllable: "Fa",
    degree: text({
      "de": "4. Stufe (Quarte)",
      "en": "4th Degree (Subdominant)",
      "fr": "4e degré (Sous-dominante)",
      "es": "4.º grado (Subdominante)",
      "it": "4° grado (Sottodominante)",
      "pl": "4. stopień (subdominanta)",
      "tr": "4. derece (Alt dominant)",
      "uk": "4-й ступінь (субдомінанта)",
      "ur": "چوتھا درجہ (سب ڈومیننٹ)",
      "ar": "الدرجة الرابعة (تحت المسيطرة)"
    }),
    semitones: 5,
    resolvePath: [5, 3, 2, 0],
    resolveDesc: text({
      "de": "Auflösung abwärts zur Tonika: Fa → Me → Re → Do",
      "en": "Resolves downward to Tonic: Fa → Me → Re → Do",
      "fr": "Résolution descendante vers la tonique : Fa → Me → Re → Do",
      "es": "Resuelve hacia abajo a la tónica: Fa → Me → Re → Do",
      "it": "Risolve verso il basso alla tonica: Fa → Me → Re → Do",
      "pl": "Rozwiązanie w dół do toniki: Fa → Me → Re → Do",
      "tr": "Toniğe aşağı doğru çözülür: Fa → Me → Re → Do",
      "uk": "Розв’язання вниз до тоніки: Fa → Me → Re → Do",
      "ur": "ٹانک کی طرف نیچے حل: Fa → Me → Re → Do",
      "ar": "حلّ هابط إلى القرار: Fa → Me → Re → Do"
    }),
    color: "peach",
    character: text({
      "de": "Schwer, klagend, mit Zug nach unten",
      "en": "Heavy, mournful, pulled downward",
      "fr": "Lourd, plaintif, attiré vers le bas",
      "es": "Pesado, lastimero, con tirón hacia abajo",
      "it": "Pesante, lamentoso, attratto verso il basso",
      "pl": "Ciężki, żałosny, ciągnący w dół",
      "tr": "Ağır, yakınan, aşağı çekilen",
      "uk": "Важкий, жалібний, тягне вниз",
      "ur": "بھاری، فریادی، نیچے کی طرف کھنچاؤ",
      "ar": "ثقيل، شاكٍ، منجذب إلى الأسفل"
    }),
    desc: text({
      "de": "Fa liegt in Moll einen Ganzton über Me. Er trägt die Moll-Subdominante (iv) und sinkt über Me und Re zurück nach Do.",
      "en": "In minor, Fa sits a whole step above Me. It carries the minor subdominant (iv) and sinks through Me and Re back to Do.",
      "fr": "En mineur, Fa se trouve un ton au-dessus de Me. Il porte la sous-dominante mineure (iv) et redescend par Me et Re jusqu’à Do.",
      "es": "En menor, Fa está un tono por encima de Me. Sostiene la subdominante menor (iv) y baja por Me y Re de vuelta a Do.",
      "it": "In minore Fa sta un tono sopra Me. Porta la sottodominante minore (iv) e scende per Me e Re fino a Do.",
      "pl": "W molu Fa leży cały ton nad Me. Niesie molową subdominantę (iv) i schodzi przez Me i Re z powrotem do Do.",
      "tr": "Minörde Fa, Me’nin bir tam ses üstündedir. Minör alt dominantı (iv) taşır ve Me ile Re üzerinden Do’ya iner.",
      "uk": "У мінорі Fa лежить на цілий тон вище за Me. Він несе мінорну субдомінанту (iv) і спускається через Me та Re назад до Do.",
      "ur": "مائنر میں Fa، Me سے ایک پورا سُر اوپر ہے۔ یہ مائنر سب ڈومیننٹ (iv) اٹھاتا ہے اور Me اور Re سے ہوتا ہوا واپس Do پر اترتا ہے۔",
      "ar": "في السلم الصغير تقع Fa على بُعد درجة كاملة فوق Me. تحمل تحت المسيطرة الصغيرة (iv) وتهبط عبر Me وRe عائدة إلى Do."
    })
  },
  {
    syllable: "Sol",
    degree: text({
      "de": "5. Stufe (Quinte)",
      "en": "5th Degree (Dominant)",
      "fr": "5e degré (Dominante)",
      "es": "5.º grado (Dominante)",
      "it": "5° grado (Dominante)",
      "pl": "5. stopień (dominanta)",
      "tr": "5. derece (Dominant)",
      "uk": "5-й ступінь (домінанта)",
      "ur": "پانچواں درجہ (ڈومیننٹ)",
      "ar": "الدرجة الخامسة (المسيطرة)"
    }),
    semitones: 7,
    resolvePath: [7, 8, 10, 12],
    resolveDesc: text({
      "de": "Auflösung aufwärts zur oberen Tonika: Sol → Le → Te → Do",
      "en": "Climbs upward to upper Tonic: Sol → Le → Te → Do",
      "fr": "Monte vers la tonique supérieure : Sol → Le → Te → Do",
      "es": "Sube hacia la tónica superior: Sol → Le → Te → Do",
      "it": "Sale verso la tonica superiore: Sol → Le → Te → Do",
      "pl": "Wznosi się do górnej toniki: Sol → Le → Te → Do",
      "tr": "Üst toniğe doğru çıkar: Sol → Le → Te → Do",
      "uk": "Підіймається до верхньої тоніки: Sol → Le → Te → Do",
      "ur": "اوپری ٹانک کی طرف چڑھاؤ: Sol → Le → Te → Do",
      "ar": "صعود إلى القرار الأعلى: Sol → Le → Te → Do"
    }),
    color: "sage",
    character: text({
      "de": "Stabil, offen, zweiter Anker",
      "en": "Stable, open, second anchor",
      "fr": "Stable, ouvert, second point d’ancrage",
      "es": "Estable, abierto, segundo ancla",
      "it": "Stabile, aperto, secondo punto d’appoggio",
      "pl": "Stabilny, otwarty, druga kotwica",
      "tr": "Sağlam, açık, ikinci çapa",
      "uk": "Стабільний, відкритий, друга опора",
      "ur": "مستحکم، کھلا، دوسرا سہارا",
      "ar": "ثابت، منفتح، مرساة ثانية"
    }),
    desc: text({
      "de": "Die Quinte ist in Dur und Moll gleich. Ab Sol zieht die Linie durch die obere Hälfte der Moll-Tonleiter hinauf zum hohen Do.",
      "en": "The fifth is the same in major and minor. From Sol, the line climbs through the upper half of the minor scale to high Do.",
      "fr": "La quinte est la même en majeur et en mineur. À partir de Sol, la ligne monte par la moitié supérieure de la gamme mineure jusqu’au Do aigu.",
      "es": "La quinta es igual en mayor y en menor. Desde Sol, la línea sube por la mitad superior de la escala menor hasta el Do agudo.",
      "it": "La quinta è uguale in maggiore e in minore. Da Sol la linea sale attraverso la metà superiore della scala minore fino al Do acuto.",
      "pl": "Kwinta jest taka sama w durze i w molu. Od Sol linia wznosi się przez górną połowę skali molowej do wysokiego Do.",
      "tr": "Beşli majörde ve minörde aynıdır. Sol’den itibaren çizgi minör gamın üst yarısından tiz Do’ya çıkar.",
      "uk": "Квінта однакова в мажорі й мінорі. Від Sol лінія підіймається верхньою половиною мінорної гами до високого Do.",
      "ur": "پانچواں سُر میجر اور مائنر میں ایک جیسا ہے۔ Sol سے لکیر مائنر اسکیل کے اوپری حصے سے ہوتی ہوئی اونچے Do تک چڑھتی ہے۔",
      "ar": "الخامسة متماثلة في السلمين الكبير والصغير. من Sol يصعد الخط عبر النصف العلوي من السلم الصغير إلى Do العالية."
    })
  },
  {
    syllable: "Le",
    degree: text({
      "de": "♭6. Stufe (kleine Sexte)",
      "en": "♭6th Degree (Minor 6th)",
      "fr": "6e degré ♭ (sixte mineure)",
      "es": "6.º grado ♭ (sexta menor)",
      "it": "6° grado ♭ (sesta minore)",
      "pl": "♭6. stopień (seksta mała)",
      "tr": "♭6. derece (minör altılı)",
      "uk": "♭6-й ступінь (мала секста)",
      "ur": "♭چھٹا درجہ (چھوٹی چھٹی)",
      "ar": "الدرجة السادسة ♭ (سادسة صغيرة)"
    }),
    semitones: 8,
    resolvePath: [8, 10, 12],
    resolveDesc: text({
      "de": "Auflösung aufwärts zur oberen Tonika: Le → Te → Do",
      "en": "Climbs upward to upper Tonic: Le → Te → Do",
      "fr": "Monte vers la tonique supérieure : Le → Te → Do",
      "es": "Sube hacia la tónica superior: Le → Te → Do",
      "it": "Sale verso la tonica superiore: Le → Te → Do",
      "pl": "Wznosi się do górnej toniki: Le → Te → Do",
      "tr": "Üst toniğe doğru çıkar: Le → Te → Do",
      "uk": "Підіймається до верхньої тоніки: Le → Te → Do",
      "ur": "اوپری ٹانک کی طرف چڑھاؤ: Le → Te → Do",
      "ar": "صعود إلى القرار الأعلى: Le → Te → Do"
    }),
    color: "lilac",
    character: text({
      "de": "Sehnsüchtig, schmerzlich, dramatisch",
      "en": "Longing, aching, dramatic",
      "fr": "Nostalgique, douloureux, dramatique",
      "es": "Anhelante, doloroso, dramático",
      "it": "Struggente, doloroso, drammatico",
      "pl": "Tęskny, bolesny, dramatyczny",
      "tr": "Özlem dolu, acılı, dramatik",
      "uk": "Тужливий, болісний, драматичний",
      "ur": "حسرت بھرا، دردناک، ڈرامائی",
      "ar": "مشتاق، مؤلم، درامي"
    }),
    desc: text({
      "de": "Le liegt nur einen Halbton über Sol und zieht deshalb stark zurück nach unten (Le → Sol) – typisch für klagende Moll-Melodien. Hier hörst du den Weg nach oben über Te zum hohen Do.",
      "en": "Le sits only a half step above Sol, so it pulls strongly back down (Le → Sol) – typical of mournful minor melodies. Here you hear the way up through Te to high Do.",
      "fr": "Le n’est qu’à un demi-ton au-dessus de Sol et tire donc fortement vers le bas (Le → Sol) – typique des mélodies mineures plaintives. Ici, tu entends le chemin vers le haut par Te jusqu’au Do aigu.",
      "es": "Le está solo un semitono por encima de Sol, por eso tira con fuerza hacia abajo (Le → Sol) – típico de las melodías menores lastimeras. Aquí oyes el camino hacia arriba por Te hasta el Do agudo.",
      "it": "Le sta solo un semitono sopra Sol e perciò tira con forza verso il basso (Le → Sol) – tipico delle melodie minori lamentose. Qui senti la strada verso l’alto attraverso Te fino al Do acuto.",
      "pl": "Le leży tylko półton nad Sol, dlatego mocno ciągnie w dół (Le → Sol) – typowe dla żałosnych melodii molowych. Tutaj słyszysz drogę w górę przez Te do wysokiego Do.",
      "tr": "Le, Sol’ün yalnızca yarım ses üstündedir, bu yüzden güçlü biçimde aşağı çeker (Le → Sol) – yakınan minör melodilerin tipik özelliği. Burada Te üzerinden tiz Do’ya giden yolu duyarsın.",
      "uk": "Le лежить лише на півтон вище за Sol, тож сильно тягне назад униз (Le → Sol) — типово для жалібних мінорних мелодій. Тут ти чуєш шлях угору через Te до високого Do.",
      "ur": "Le، Sol سے صرف آدھا سُر اوپر ہے، اس لیے یہ زور سے واپس نیچے کھینچتا ہے (Le → Sol) – فریادی مائنر دھنوں کی پہچان۔ یہاں آپ Te سے ہوتا ہوا اونچے Do تک کا راستہ سنتے ہیں۔",
      "ar": "تقع Le على بُعد نصف درجة فقط فوق Sol، لذلك تشدّ بقوة إلى الأسفل (Le → Sol) – سمة الألحان الصغيرة الشاكية. هنا تسمع الطريق صعودًا عبر Te إلى Do العالية."
    })
  },
  {
    syllable: "Te",
    degree: text({
      "de": "♭7. Stufe (kleine Septime)",
      "en": "♭7th Degree (Minor 7th)",
      "fr": "7e degré ♭ (septième mineure)",
      "es": "7.º grado ♭ (séptima menor)",
      "it": "7° grado ♭ (settima minore)",
      "pl": "♭7. stopień (septyma mała)",
      "tr": "♭7. derece (minör yedili)",
      "uk": "♭7-й ступінь (мала септима)",
      "ur": "♭ساتواں درجہ (چھوٹی ساتویں)",
      "ar": "الدرجة السابعة ♭ (سابعة صغيرة)"
    }),
    semitones: 10,
    resolvePath: [10, 12],
    resolveDesc: text({
      "de": "Auflösung aufwärts zur oberen Tonika: Te → Do",
      "en": "Resolves upward to upper Tonic: Te → Do",
      "fr": "Résolution ascendante vers la tonique supérieure : Te → Do",
      "es": "Resuelve hacia arriba a la tónica superior: Te → Do",
      "it": "Risolve verso l’alto alla tonica superiore: Te → Do",
      "pl": "Rozwiązanie w górę do górnej toniki: Te → Do",
      "tr": "Üst toniğe yukarı doğru çözülür: Te → Do",
      "uk": "Розв’язання вгору до верхньої тоніки: Te → Do",
      "ur": "اوپری ٹانک کی طرف اوپر حل: Te → Do",
      "ar": "حلّ صاعد إلى القرار الأعلى: Te → Do"
    }),
    color: "peach",
    character: text({
      "de": "Weich, modal, ohne Leitton-Druck",
      "en": "Soft, modal, no leading-tone pressure",
      "fr": "Doux, modal, sans tension de sensible",
      "es": "Suave, modal, sin presión de sensible",
      "it": "Morbido, modale, senza spinta di sensibile",
      "pl": "Miękki, modalny, bez napięcia dźwięku prowadzącego",
      "tr": "Yumuşak, modal, yeden baskısı yok",
      "uk": "М’який, модальний, без тиску вступного тону",
      "ur": "نرم، موڈل، لیڈنگ ٹون کے دباؤ کے بغیر",
      "ar": "ناعم، مقامي، بلا ضغط الحساسة"
    }),
    desc: text({
      "de": "Te liegt einen Ganzton unter dem oberen Do und drängt deshalb viel weniger als Ti in Dur. Für einen starken Schluss erhöht harmonisches Moll diese Stufe wieder zu Ti – den hörst du im Dur-Akkord V der Kadenz.",
      "en": "Te sits a whole step below upper Do, so it pushes far less than Ti in major. For a strong ending, harmonic minor raises this degree back to Ti – you hear it in the major V chord of the cadence.",
      "fr": "Te se trouve un ton sous le Do aigu et pousse donc bien moins que Ti en majeur. Pour une conclusion forte, le mineur harmonique le rehausse en Ti – tu l’entends dans l’accord majeur V de la cadence.",
      "es": "Te está un tono por debajo del Do agudo y empuja mucho menos que Ti en mayor. Para un final fuerte, la menor armónica lo eleva de nuevo a Ti – lo oyes en el acorde mayor V de la cadencia.",
      "it": "Te sta un tono sotto il Do acuto e quindi spinge molto meno di Ti in maggiore. Per una chiusura forte, il minore armonico lo rialza a Ti – lo senti nell’accordo maggiore V della cadenza.",
      "pl": "Te leży cały ton pod górnym Do, więc ciągnie znacznie słabiej niż Ti w durze. Dla mocnego zakończenia mol harmoniczny podwyższa ten stopień z powrotem do Ti – słyszysz go w durowym akordzie V kadencji.",
      "tr": "Te, tiz Do’nun bir tam ses altındadır ve bu yüzden majördeki Ti’den çok daha az iter. Güçlü bir bitiş için armonik minör bu dereceyi yeniden Ti’ye yükseltir – onu kadanstaki majör V akorunda duyarsın.",
      "uk": "Te лежить на цілий тон нижче за верхнє Do, тому тягне значно слабше, ніж Ti у мажорі. Для сильного завершення гармонічний мінор знову підвищує цей ступінь до Ti — його чути в мажорному акорді V каденції.",
      "ur": "Te اونچے Do سے ایک پورا سُر نیچے ہے، اس لیے یہ میجر کے Ti سے کہیں کم دھکیلتا ہے۔ مضبوط اختتام کے لیے ہارمونک مائنر اسے دوبارہ Ti بنا دیتا ہے – یہ آپ کیڈینس کے میجر V کارڈ میں سنتے ہیں۔",
      "ar": "تقع Te على بُعد درجة كاملة تحت Do العالية، لذا تدفع أقل بكثير من Ti في السلم الكبير. ولختام قوي يرفع السلم الصغير الهارموني هذه الدرجة مجددًا إلى Ti – تسمعها في كورد V الكبير ضمن التتابع."
    })
  }
]);
