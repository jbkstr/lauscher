// Lauscher • Wissen – solfege
"use strict";

registerData("SOLFEGE_STEPS", [
  {
    syllable: "Do",
    degree: text({
      "de": "1. Stufe (Grundton)",
      "en": "1st Degree (Tonic Root)",
      "fr": "1er degré (Tonique)",
      "es": "1.er grado (tónica)",
      "it": "1° grado (tonica)",
      "pl": "I stopień (Pryma toniki)",
      "tr": "1. derece (tonik)",
      "uk": "I ступінь (основний тон тоніки)",
      "ur": "پہلا درجہ (ٹانک کی جڑ • سرگم: سا)",
      "ar": "الدرجة الأولى (أساس القرار / التونيك)"
    }),
    semitones: 0,
    resolvePath: [0],
    resolveDesc: text({
      "de": "Ruht bereits in der Tonika (Do wird zur Bestätigung nochmals angeschlagen)",
      "en": "Already resting at home on Tonic (Do repeats to confirm stability)",
      "fr": "Déjà au repos à la maison sur la Tonique (Do répété confirme la stabilité)",
      "es": "Ya en reposo en casa, sobre la tónica (repetir Do confirma la estabilidad)",
      "it": "Già a riposo a casa, sulla tonica (ripetere Do conferma la stabilità)",
      "pl": "Już w domu, w tonice (Do potwierdza pełny spokój)",
      "tr": "Zaten evde, tonik üzerinde dinleniyor (Do'yu tekrarlamak kararlılığı pekiştirir)",
      "uk": "Вже вдома у тоніці (Do повторюється для підтвердження спокою)",
      "ur": "پہلے ہی گھر یعنی ٹانک پر مطمئن (Do استحکام کی تصدیق کے لیے دہرایا جاتا ہے)",
      "ar": "مستقرّ بالفعل في البيت على درجة القرار (يتكرر Do لتأكيد الثبات)"
    }),
    color: "sage",
    character: text({
      "de": "Fels in der Brandung, Ruhepol, Zuhause",
      "en": "Rock solid, peaceful, arrival home",
      "fr": "Inébranlable, paisible, arrivée à la maison",
      "es": "Inquebrantable, apacible, llegada a casa",
      "it": "Saldo, pacifico, arrivo a casa",
      "pl": "Kamień węgielny, równowaga, powrót do domu",
      "tr": "Sağlam, huzurlu, eve varış",
      "uk": "Монолітна опора, спокій, прибуття додому",
      "ur": "چٹان جیسا مضبوط، پُرسکون، گھر واپسی",
      "ar": "راسخ كالصخر، هادئ، وصول إلى البيت"
    }),
    desc: text({
      "de": "Alle anderen Töne beziehen ihre Spannung nur aus ihrem Verhältnis zu Do. Wenn eine Melodie auf Do endet, atmet das Ohr aus.",
      "en": "Every other scale degree borrows its tension solely from its relationship to Do. When a melody settles onto Do, your ear exhales.",
      "fr": "Chaque autre degré tire sa tension uniquement de son lien avec Do. Lorsqu’une mélodie se pose sur Do, votre oreille souffle enfin.",
      "es": "Cada uno de los demás grados obtiene su tensión únicamente de su relación con Do. Cuando una melodía se posa en Do, tu oído por fin respira.",
      "it": "Ogni altro grado trae la propria tensione unicamente dal suo rapporto con Do. Quando una melodia si posa sul Do, il tuo orecchio finalmente respira.",
      "pl": "Wszystkie pozostałe stopnie skali czerpią swoje napięcie wyłącznie z relacji wobec Do. Gdy melodia wraca do Do, ucho odczuwa ulgę.",
      "tr": "Diğer her derece gerilimini yalnızca Do ile olan ilişkisinden alır. Bir melodi Do'ya konduğunda kulağın sonunda derin bir nefes alır.",
      "uk": "Усі інші ступені ладу черпають свою напругу виключно зі зв’язку з Do. Коли мелодія приходить у Do, вухо видихає з полегшенням.",
      "ur": "باقی تمام سُر اپنا تناؤ صرف Do (یعنی سرگم کے ‹سا›) کے ساتھ رشتے سے حاصل کرتے ہیں۔ جب دھن Do پر رکتی ہے تو کان سکون کی سانس لیتا ہے۔",
      "ar": "كل درجة أخرى في السلم تستمد توترها فقط من علاقتها بـ Do. عندما يستقر اللحن على Do، تتنفس أذنك الصعداء."
    })
  },
  {
    syllable: "Re",
    degree: text({
      "de": "2. Stufe",
      "en": "2nd Degree (Supertonic)",
      "fr": "2e degré (Sus-tonique)",
      "es": "2.º grado (supertónica)",
      "it": "2° grado (sopratonica)",
      "pl": "II stopień (Supertonika)",
      "tr": "2. derece (üst-tonik)",
      "uk": "II ступінь (супертоніка)",
      "ur": "دوسرا درجہ (سپرٹانک • سرگم: شدھ رے)",
      "ar": "الدرجة الثانية (فوق القرار)"
    }),
    semitones: 2,
    resolvePath: [2, 0],
    resolveDesc: text({
      "de": "Auflösung abwärts zur Tonika: Re → Do",
      "en": "Resolves downward to Tonic: Re → Do",
      "fr": "Se résout vers le bas sur la Tonique : Re → Do",
      "es": "Se resuelve hacia abajo, sobre la tónica: Re → Do",
      "it": "Risolve verso il basso, sulla tonica: Re → Do",
      "pl": "Rozwiązuje się w dół do toniki: Re → Do",
      "tr": "Aşağıya, toniğe çözülür: Re → Do",
      "uk": "Розв’язується вниз до тоніки: Re → Do",
      "ur": "نیچے ٹانک پر حل ہوتا ہے: Re → Do",
      "ar": "يحلّ هابطاً نحو القرار: Re → Do"
    }),
    color: "peach",
    character: text({
      "de": "Schwebend, fragend, auf dem Weg",
      "en": "Floating, inquisitive, in motion",
      "fr": "Flottant, curieux, en mouvement",
      "es": "Flotante, curioso, en movimiento",
      "it": "Fluttuante, curioso, in cammino",
      "pl": "Lekkie zawieszenie, pytanie, krok naprzód",
      "tr": "Havada, meraklı, yola çıkmış",
      "uk": "Легка невагомість, запитання, крок уперед",
      "ur": "معلق، متجسس، حرکت میں",
      "ar": "عائم، متسائل، في حالة حركة"
    }),
    desc: text({
      "de": "Re steht zwischen Do und Mi. Bleibt eine Melodie auf Re stehen, klingt sie offen – sie zieht sanft einen Schritt zurück nach unten in die Tonika (Re → Do).",
      "en": "Re sits comfortably between Do and Mi. Stopping a phrase on Re sounds open and questioning — it naturally leans one step down into Do.",
      "fr": "Re s’installe confortablement entre Do et Mi. Finir une phrase sur Re sonne ouvert et interrogatif — il penche naturellement vers Do.",
      "es": "Re se acomoda entre Do y Mi. Terminar una frase en Re suena abierto e interrogativo: tiende de forma natural hacia Do.",
      "it": "Re si accomoda tra Do e Mi. Terminare una frase su Re suona aperto e interrogativo: tende naturalmente verso Do.",
      "pl": "Re zawisa łagodnie między Do a Mi. Zakończenie frazy na Re brzmi otwarcie i pytająco — dźwięk naturalnie chce zejść o stopień w dół na Do.",
      "tr": "Re, Do ile Mi arasına yerleşir. Bir cümleyi Re'de bitirmek açık ve soru sorar gibi duyulur: doğal olarak Do'ya doğru eğilir.",
      "uk": "Re м’яко зависає між Do та Mi. Зупинка фрази на Re звучить відкрито й питально — звук природно прагне зійти на сходинку вниз у Do.",
      "ur": "Re، Do اور Mi کے درمیان آرام سے بیٹھتا ہے۔ Re پر جملہ ختم کرنا سوالیہ اور کھلا لگتا ہے — یہ فطری طور پر ایک قدم نیچے Do میں ڈھلنا چاہتا ہے۔",
      "ar": "يجلس Re بارتياح بين Do و Mi. التوقف على Re في نهاية جملة يبدو مفتوحاً وتساؤلياً — فهو يميل بطبيعته خطوةً واحدة إلى الأسفل نحو Do."
    })
  },
  {
    syllable: "Mi",
    degree: text({
      "de": "3. Stufe (Dur-Terz)",
      "en": "3rd Degree (Major 3rd)",
      "fr": "3e degré (Tierce majeure)",
      "es": "3.er grado (tercera mayor)",
      "it": "3° grado (terza maggiore)",
      "pl": "III stopień (Medianta / tercja wielka)",
      "tr": "3. derece (büyük üçlü)",
      "uk": "III ступінь (медіанта / велика терція)",
      "ur": "تیسرا درجہ (میجر تھرڈ • سرگم: شدھ گا)",
      "ar": "الدرجة الثالثة (الثالثة الكبيرة)"
    }),
    semitones: 4,
    resolvePath: [4, 2, 0],
    resolveDesc: text({
      "de": "Auflösung abwärts über die Tonleiter: Mi → Re → Do",
      "en": "Steps gently down the scale: Mi → Re → Do",
      "fr": "Descend calmement la gamme : Mi → Re → Do",
      "es": "Baja tranquilamente por la escala: Mi → Re → Do",
      "it": "Scende con calma lungo la scala: Mi → Re → Do",
      "pl": "Spokojnie schodzi po gamie w dół: Mi → Re → Do",
      "tr": "Dizi boyunca sakince aşağı iner: Mi → Re → Do",
      "uk": "Спокійно спускається гамою вниз: Mi → Re → Do",
      "ur": "نرمی سے اسکیل کے نیچے اترتا ہے: Mi → Re → Do",
      "ar": "يهبط بلطف على السلم: Mi → Re → Do"
    }),
    color: "sage",
    character: text({
      "de": "Warm, leuchtend, tröstend, stabil",
      "en": "Warm, luminous, comforting, stable",
      "fr": "Chaleureux, lumineux, rassurant, stable",
      "es": "Cálido, luminoso, tranquilizador, estable",
      "it": "Caldo, luminoso, rassicurante, stabile",
      "pl": "Ciepła, pogodna, świetlista i łagodnie stabilna",
      "tr": "Sıcak, parlak, güven verici, dengeli",
      "uk": "Тепла, промениста, лагідна, світло-стійка",
      "ur": "گرم، روشن، تسلی بخش، مستحکم",
      "ar": "دافئ، مضيء، مريح، مستقر"
    }),
    desc: text({
      "de": "Mi entscheidet über das Geschlecht der Tonart (Dur). Auf dem Weg nach Hause wandert er über Re sanft hinab zum Grundton Do.",
      "en": "Mi defines the major quality of the key. Heading back home, it glides peacefully through Re down to the tonic Do.",
      "fr": "Mi définit le caractère majeur de la tonalité. Pour rentrer à la maison, il glisse paisiblement par Re jusqu’à la tonique Do.",
      "es": "Mi define el carácter mayor de la tonalidad. Para volver a casa, se desliza apaciblemente por Re hasta la tónica Do.",
      "it": "Mi definisce il carattere maggiore della tonalità. Per tornare a casa, scivola placidamente attraverso Re fino alla tonica Do.",
      "pl": "Mi nadaje całej skali durową jasność. W drodze do domu schodzi spokojnie przez Re prosto do toniki Do.",
      "tr": "Mi, tonun majör karakterini belirler. Eve dönmek için Re üzerinden sakince süzülerek tonik Do'ya ulaşır.",
      "uk": "Mi дарує всьому ладу мажорну ясність. Повертаючись додому, вона спокійно йде через Re до тоніки Do.",
      "ur": "Mi کلید کے میجر کردار کا تعین کرتا ہے۔ گھر واپسی پر یہ Re سے گزرتا ہوا پُرسکون طریقے سے ٹانک Do پر اتر آتا ہے۔",
      "ar": "يحدد Mi الطابع الكبير للمفتاح الموسيقي. وعند العودة إلى البيت، ينساب بسلام عبر Re هبوطاً إلى درجة القرار Do."
    })
  },
  {
    syllable: "Fa",
    degree: text({
      "de": "4. Stufe (Quarte)",
      "en": "4th Degree (Subdominant)",
      "fr": "4e degré (Sous-dominante)",
      "es": "4.º grado (subdominante)",
      "it": "4° grado (sottodominante)",
      "pl": "IV stopień (Subdominanta)",
      "tr": "4. derece (subdominant)",
      "uk": "IV ступінь (субдомінанта)",
      "ur": "چوتھا درجہ (سب ڈومیننٹ • سرگم: شدھ ما)",
      "ar": "الدرجة الرابعة (تحت المسيطرة)"
    }),
    semitones: 5,
    resolvePath: [5, 4, 2, 0],
    resolveDesc: text({
      "de": "Auflösung abwärts zur Tonika: Fa → Mi → Re → Do",
      "en": "Resolves downward to Tonic: Fa → Mi → Re → Do",
      "fr": "Se résout vers le bas sur la Tonique : Fa → Mi → Re → Do",
      "es": "Se resuelve hacia abajo, sobre la tónica: Fa → Mi → Re → Do",
      "it": "Risolve verso il basso, sulla tonica: Fa → Mi → Re → Do",
      "pl": "Ciąży w dół po półtonie do toniki: Fa → Mi → Re → Do",
      "tr": "Aşağıya, toniğe çözülür: Fa → Mi → Re → Do",
      "uk": "Тяжіє сходинкою вниз до тоніки: Fa → Mi → Re → Do",
      "ur": "نیچے ٹانک پر حل ہوتا ہے: Fa → Mi → Re → Do",
      "ar": "يحلّ هابطاً نحو القرار: Fa → Mi → Re → Do"
    }),
    color: "peach",
    character: text({
      "de": "Gewichtig, ernst, mit Zug nach unten",
      "en": "Weighty, serious, pulled downward",
      "fr": "Grave, appuyé, attiré vers le bas",
      "es": "Grave, apoyado, atraído hacia abajo",
      "it": "Grave, appoggiato, attratto verso il basso",
      "pl": "Wyrazista, poważna, skierowana ku dołowi",
      "tr": "Ağırbaşlı, yaslanan, aşağı çekilen",
      "uk": "Вагома, серйозна, спрямована донизу",
      "ur": "بوجھل، سنجیدہ، نیچے کھنچتا ہوا",
      "ar": "ثقيل، جاد، مشدود إلى الأسفل"
    }),
    desc: text({
      "de": "Fa liegt nur einen Halbton über Mi! Dadurch wirkt auf Fa eine spürbare Schwerkraft nach unten: Er fällt zunächst nach Mi und wandert weiter über Re nach Do.",
      "en": "Fa sits just a single half step above Mi! That tight semitone creates strong downward gravity: Fa drops into Mi first and walks home through Re to Do.",
      "fr": "Fa n’est qu’à un seul demi-ton au-dessus de Mi ! Ce pas serré crée une forte gravité descendante : Fa tombe d’abord sur Mi puis descend par Re jusqu’à Do.",
      "es": "¡Fa está a un solo semitono por encima de Mi! Ese paso estrecho crea una fuerte gravedad descendente: Fa cae primero en Mi y luego baja por Re hasta Do.",
      "it": "Fa si trova a un solo semitono sopra Mi! Quel passo stretto crea una forte gravità discendente: Fa cade prima su Mi e poi scende per Re fino a Do.",
      "pl": "Fa leży zaledwie półton nad Mi! Ta ciasna odległość tworzy wyraźne przyciąganie w dół: najpierw Fa opada w Mi, a potem przez Re schodzi do Do.",
      "tr": "Fa, Mi'nin yalnızca bir yarım ton üzerindedir! Bu dar adım güçlü bir aşağı çekim yaratır: Fa önce Mi'ye düşer, sonra Re üzerinden Do'ya iner.",
      "uk": "Fa стоїть усього на один півтон вище від Mi! Ця тісна півтонова відстань створює виразне тяжіння вниз: спочатку Fa впадає в Mi, а далі через Re сходить до Do.",
      "ur": "Fa، Mi سے صرف ایک سیمی ٹون اوپر ہوتا ہے! یہی قریبی کشش اسے فوراً نیچے Mi اور پھر Re سے Do تک کھینچ لاتی ہے۔",
      "ar": "يقع Fa فوق Mi بنصف خطوة واحدة فقط! هذا القرب الشديد يولّد جاذبية قوية للأسفل: يهبط Fa أولاً إلى Mi ثم يسير إلى البيت عبر Re نحو Do."
    })
  },
  {
    syllable: "Sol",
    degree: text({
      "de": "5. Stufe (Quinte)",
      "en": "5th Degree (Dominant)",
      "fr": "5e degré (Dominante)",
      "es": "5.º grado (dominante)",
      "it": "5° grado (dominante)",
      "pl": "V stopień (Dominanta)",
      "tr": "5. derece (dominant)",
      "uk": "V ступінь (домінанта)",
      "ur": "پانچواں درجہ (ڈومیننٹ • سرگم: پا)",
      "ar": "الدرجة الخامسة (المسيطرة)"
    }),
    semitones: 7,
    resolvePath: [7, 9, 11, 12],
    resolveDesc: text({
      "de": "Auflösung aufwärts zur oberen Tonika: Sol → La → Ti → Do",
      "en": "Climbs upward to upper Tonic: Sol → La → Ti → Do",
      "fr": "Grimpe vers la Tonique supérieure : Sol → La → Ti → Do",
      "es": "Sube hacia la tónica superior: Sol → La → Ti → Do",
      "it": "Sale verso la tonica superiore: Sol → La → Ti → Do",
      "pl": "Wspina się w górę do górnej toniki: Sol → La → Ti → Do",
      "tr": "Üst toniğe doğru tırmanır: Sol → La → Ti → Do",
      "uk": "Піднімається вгору до верхньої тоніки: Sol → La → Ti → Do",
      "ur": "اوپر والے ٹانک کی طرف چڑھتا ہے: Sol → La → Ti → Do",
      "ar": "يصعد نحو القرار العلوي: Sol → La → Ti → Do"
    }),
    color: "sage",
    character: text({
      "de": "Strahlend, offen, kräftig, zweiter Anker",
      "en": "Radiant, open, strong, second anchor",
      "fr": "Rayonnant, ouvert, solide, deuxième pilier",
      "es": "Radiante, abierto, sólido, segundo pilar",
      "it": "Radioso, aperto, solido, secondo pilastro",
      "pl": "Promienna, otwarta, silna, drugi filar skali",
      "tr": "Işıltılı, açık, sağlam, ikinci dayanak",
      "uk": "Сяюча, відкрита, сильна, друга опора ладу",
      "ur": "چمکدار، کھلا، طاقتور، دوسرا ستون",
      "ar": "متألق، منفتح، قوي، المرتكز الثاني"
    }),
    desc: text({
      "de": "Ab Sol zieht die melodische Linie in der oberen Hälfte der Oktave nach oben zum hohen Do (Sol → La → Ti → Do).",
      "en": "From Sol upward, the upper half of the octave climbs toward high Do (Sol → La → Ti → Do).",
      "fr": "À partir de Sol, la moitié supérieure de l’octave s’élance vers le Do aigu (Sol → La → Ti → Do).",
      "es": "A partir de Sol, la mitad superior de la octava se lanza hacia el Do agudo (Sol → La → Ti → Do).",
      "it": "A partire da Sol, la metà superiore dell’ottava si slancia verso il Do acuto (Sol → La → Ti → Do).",
      "pl": "Począwszy od Sol, górna połowa oktawy dąży do góry w stronę wysokiego Do (Sol → La → Ti → Do).",
      "tr": "Sol'den itibaren oktavın üst yarısı tiz Do'ya doğru ivmelenir (Sol → La → Ti → Do).",
      "uk": "Починаючи з Sol, верхня половина октави прагне піднятися до високого Do (Sol → La → Ti → Do).",
      "ur": "Sol (سرگم کا ‹پا›) سے اوپر کا حصہ آکٹیو کے بالائی Do کی جانب چڑھتا ہے (Sol → La → Ti → Do)۔",
      "ar": "بدءاً من Sol صعوداً، يتجه النصف العلوي من الأوكتاف نحو Do العالي (Sol → La → Ti → Do)."
    })
  },
  {
    syllable: "La",
    degree: text({
      "de": "6. Stufe (Sexte / Moll-Parallele)",
      "en": "6th Degree (Relative Minor Root)",
      "fr": "6e degré (Relatif mineur)",
      "es": "6.º grado (relativo menor)",
      "it": "6° grado (relativa minore)",
      "pl": "VI stopień (Submedianta / moll równoległy)",
      "tr": "6. derece (ilgili minör)",
      "uk": "VI ступінь (субмедіанта / паралельний мінор)",
      "ur": "چھٹا درجہ (متوازی مائنر جڑ • سرگم: شدھ دھا)",
      "ar": "الدرجة السادسة (أساس الصغير النسبي)"
    }),
    semitones: 9,
    resolvePath: [9, 11, 12],
    resolveDesc: text({
      "de": "Auflösung aufwärts zur oberen Tonika: La → Ti → Do",
      "en": "Climbs upward to upper Tonic: La → Ti → Do",
      "fr": "Grimpe vers la Tonique supérieure : La → Ti → Do",
      "es": "Sube hacia la tónica superior: La → Ti → Do",
      "it": "Sale verso la tonica superiore: La → Ti → Do",
      "pl": "Prowadzi w górę do górnej toniki: La → Ti → Do",
      "tr": "Üst toniğe doğru tırmanır: La → Ti → Do",
      "uk": "Веде вгору до верхньої тоніки: La → Ti → Do",
      "ur": "اوپر والے ٹانک تک چڑھتا ہے: La → Ti → Do",
      "ar": "يصعد نحو القرار العلوي: La → Ti → Do"
    }),
    color: "lilac",
    character: text({
      "de": "Lyrisch, weich, ein Hauch Melancholie",
      "en": "Lyrical, tender, a touch bittersweet",
      "fr": "Lyrique, tendre, légèrement doux-amer",
      "es": "Lírico, tierno, ligeramente agridulce",
      "it": "Lirico, tenero, leggermente agrodolce",
      "pl": "Liryczna, czuła, lekko nostalgiczna",
      "tr": "Lirik, yumuşak, hafifçe tatlı-acı",
      "uk": "Лірична, ніжна, з легким смутком",
      "ur": "غنائی، نرم، ذرا سا میٹھا اور اداس",
      "ar": "غنائي، رقيق، مشوب بحنين خفيف"
    }),
    desc: text({
      "de": "La ist gleichzeitig der Grundton der parallelen Moll-Tonart. Im funktionalen Hören strebt La über den Leitton Ti nach oben in das helle Do.",
      "en": "La is also the root of the relative minor key. In functional major listening, La rises through the leading tone Ti into bright upper Do.",
      "fr": "La est aussi la fondamentale de la gamme relative mineure. Dans l’écoute tonale majeure, La passe par la sensible Ti pour rejoindre le Do aigu.",
      "es": "La es también la fundamental de la escala relativa menor. En la escucha tonal mayor, La pasa por la sensible Ti para llegar al Do agudo.",
      "it": "La è anche la fondamentale della scala relativa minore. Nell’ascolto tonale maggiore, La passa attraverso la sensibile Ti per raggiungere il Do acuto.",
      "pl": "La to jednocześnie tonika mola równoległego. W trybie durowym dąży przez dźwięk prowadzący Ti w górę do jasnego Do.",
      "tr": "La aynı zamanda ilgili minör dizinin kök sesidir. Majör tonal işitmede La, tiz Do'ya ulaşmak için yeden ses Ti (Si) üzerinden geçer.",
      "uk": "La також є тонікою паралельного мінору. У мажорному функціональному ладі La піднімається крізь ввідний тон Ti у світлу верхню Do.",
      "ur": "La متوازی مائنر کلید کی جڑ بھی ہے۔ میجر سیاق میں سنتے وقت La لیڈنگ ٹون Ti کے راستے روشن اوپری Do تک جاتا ہے۔",
      "ar": "La هو أيضاً النغمة الأساسية للسلم الصغير النسبي. وفي الاستماع الوظيفي للسلم الكبير، يصعد La عبر النغمة الحساسة Ti إلى Do العلوي المشرق."
    })
  },
  {
    syllable: "Ti",
    degree: text({
      "de": "7. Stufe (Leitton)",
      "en": "7th Degree (Leading Tone)",
      "fr": "7e degré (Note sensible)",
      "es": "7.º grado (nota sensible)",
      "it": "7° grado (sensibile)",
      "pl": "VII stopień (Dźwięk prowadzący)",
      "tr": "7. derece (yeden ses)",
      "uk": "VII ступінь (ввідний тон)",
      "ur": "ساتواں درجہ (لیڈنگ ٹون • سرگم: شدھ نی)",
      "ar": "الدرجة السابعة (النغمة الحساسة)"
    }),
    semitones: 11,
    resolvePath: [11, 12],
    resolveDesc: text({
      "de": "Direkte Leitton-Auflösung aufwärts: Ti → Do",
      "en": "Direct leading-tone resolution up: Ti → Do",
      "fr": "Résolution magnétique directe de la sensible : Ti → Do",
      "es": "Resolución magnética directa de la sensible: Ti → Do",
      "it": "Risoluzione magnetica diretta della sensibile: Ti → Do",
      "pl": "Bezpośrednie przyciąganie w górę: Ti → Do",
      "tr": "Yeden sesin doğrudan mıknatıslı çözümü: Ti → Do",
      "uk": "Пряме тяжіння ввідного тону вгору: Ti → Do",
      "ur": "اوپر سیدھا لیڈنگ ٹون حل: Ti → Do",
      "ar": "حلّ مباشر للنغمة الحساسة صعوداً: Ti → Do"
    }),
    color: "peach",
    character: text({
      "de": "Magnetisch, spitz, drängend nach oben",
      "en": "Magnetic, urgent, yearning upward",
      "fr": "Magnétique, urgent, tendu vers le haut",
      "es": "Magnético, urgente, tenso hacia arriba",
      "it": "Magnetico, urgente, teso verso l’alto",
      "pl": "Magnetyczna, niepohamowana, ostro dąży wzwyż",
      "tr": "Mıknatıslı, acil, yukarıya gerilmiş",
      "uk": "Магнітна, нестримна, гостро рветься вгору",
      "ur": "مقناطیسی، بے تاب، اوپر جانے کو تڑپتا",
      "ar": "مغناطيسي، مُلحّ، يتوق إلى الصعود"
    }),
    desc: text({
      "de": "Ti liegt nur einen einzigen Halbton unter dem oberen Do. Kein anderer Ton hat einen so starken Drang nach Auflösung wie Ti → Do!",
      "en": "Ti leans just one semitone beneath upper Do. No other note in the scale craves resolution as intensely as Ti → Do!",
      "fr": "Ti se penche à un minuscule demi-ton sous le Do aigu. Aucune autre note de la gamme n’appelle sa résolution aussi ardemment que Ti → Do !",
      "es": "Ti se inclina a un minúsculo semitono por debajo del Do agudo. ¡Ninguna otra nota de la escala reclama su resolución con tanto ardor como Ti → Do!",
      "it": "Ti si sporge a un minuscolo semitono sotto il Do acuto. Nessun’altra nota della scala invoca la propria risoluzione con tanto ardore quanto Ti → Do!",
      "pl": "Ti dzieli od górnego Do zaledwie jeden półton. Żaden inny stopień skali nie domaga się rozwiązania tak usilnie jak Ti → Do!",
      "tr": "Ti (Si), tiz Do'nun yalnızca bir yarım ton altında durur. Dizideki hiçbir nota, Ti → Do kadar şiddetle çözülmeyi istemez!",
      "uk": "Ti стоїть усього на півтон нижче за верхню Do. Жоден інший звук ладу не прагне розв’язання так пристрасно, як Ti → Do!",
      "ur": "Ti اوپری Do سے صرف ایک سیمی ٹون نیچے جھکا ہوتا ہے۔ اسکیل میں کسی دوسرے سُر کو Do تک پہنچنے کی اتنی شدید تڑپ نہیں ہوتی!",
      "ar": "يميل Ti بنصف نغمة واحدة فقط تحت Do العلوي. لا توجد نغمة أخرى في السلم تتوق إلى الحلّ بهذه الشدة مثل Ti → Do!"
    })
  }
]);
