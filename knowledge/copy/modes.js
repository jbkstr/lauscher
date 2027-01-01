// Lauscher • Wissen – copy/modes
"use strict";

registerData("MODES_REFERENCE_COPY", {
  relTag: text({
    de: "Grundprinzip",
    en: "Core Principle",
    fr: "Principe fondamental",
    es: "Principio fundamental",
    it: "Principio fondamentale",
    nl: "Kernprincipe",
    da: "Kerneprincip",
    no: "Kjerneprinsipp",
    pl: "Główna zasada",
    tr: "Temel ilke",
    uk: "Головний принцип",
    ur: "بنیادی اصول",
    ar: "المبدأ الأساسي",
    sv: "Grundprincip",
    el: "Βασική αρχή",
    fi: "Perusperiaate",
    pt: "Princípio central",
    ja: "基本の考え方",
    cs: "Základní princip",
    ko: "기본 원리",
    hu: "Alapelv"
  }),
  relChip: text({
    de: "Gleiche Tasten, anderer Grundton",
    en: "Same keys, different root"
  }),
  relTitle: text({
    de: "Was genau sind Modi (Kirchentonarten)?",
    en: "What Exactly Are Modes?",
    fr: "Qu’est-ce qu’un mode, exactement ?",
    es: "¿Qué es exactamente un modo?",
    it: "Che cos’è esattamente un modo?",
    nl: "Wat zijn modi precies?",
    da: "Hvad er en kirketoneart?",
    no: "Hva er egentlig modi (kirketonearter)?",
    pl: "Czym są tryby (skale kościelne / modalne)?",
    tr: "Mod tam olarak nedir?",
    uk: "Що таке лади (церковні модуси)?",
    ur: "موڈز (Modes) دراصل کیا ہوتے ہیں؟",
    ar: "ما هو النمط (Mode) بالضبط؟",
    sv: "Vad är egentligen modus (kyrkotonarter)?",
    el: "Τι ακριβώς είναι οι τρόποι;",
    fi: "Mitä moodit oikeastaan ovat?",
    pt: "O que são exatamente os modos?",
    ja: "モードとは、いったい何？",
    cs: "Co přesně jsou mody (církevní stupnice)?",
    ko: "선법(교회선법)이란 정확히 무엇일까요?",
    hu: "Mik pontosan a móduszok (modális hangsorok)?"
  }),
  relLead: text({
    de: "Ein <strong>Modus</strong> entsteht, wenn bei gleichem Tonvorrat ein anderer Ton zum ruhenden <strong>Grundton</strong> wird. Wähle einen Startton auf den weißen Tasten: Die Halbtonschritte (<strong>½</strong>) bleiben, wo sie sind, rücken aber auf andere Stufen.",
    en: "A <strong>mode</strong> appears when the same set of notes gets a different resting <strong>root</strong>. Pick a starting note on the white keys: the semitones (<strong>½</strong>) stay where they are, but fall on different degrees."
  }),
  relStart: text({
    de: "Startton",
    en: "Starting note"
  }),
  relCaption: text({
    de: "<strong>{root}: {mode}.</strong> Halbtonschritte zwischen den Stufen {a} und {b}.",
    en: "<strong>{root}: {mode}.</strong> Semitones between degrees {a} and {b}."
  }),
  relAfter: text({
    de: "Diese Sicht hilft bei Theorie und Griffbildern: D-Dorisch benutzt genau die Töne von C-Dur. Fürs Gehör ist sie tückisch, weil oft noch C nachklingt. <strong>Der Schlüssel fürs Ohr:</strong> alle Modi vom selben Grundton aus vergleichen.",
    en: "This view helps with theory and fingerings: D Dorian uses exactly the notes of C major. For your ear it is tricky, because C often still sounds like home. <strong>The key for your ear:</strong> compare all modes from the same root."
  }),
  brightTag: text({
    de: "Das Klang-Spektrum",
    en: "The Modal Brightness Spectrum",
    fr: "Le spectre de luminosité modale",
    es: "El espectro de luminosidad modal",
    it: "Lo spettro di luminosità modale",
    nl: "Het modale helderheidsspectrum",
    da: "Fra lydisk til lokrisk",
    no: "Det modale lyshetsspekteret",
    pl: "Spektrum jasności skal",
    tr: "Modal parlaklık spektrumu",
    uk: "Спектр яскравості ладів",
    ur: "موڈل چمک کا اسپیکٹرم",
    ar: "طيف الإشراق النمطي",
    sv: "Klangspektrumet",
    el: "Το φάσμα φωτεινότητας των τρόπων",
    fi: "Moodien kirkkausjärjestys",
    pt: "O espectro de brilho dos modos",
    ja: "モードの明るさの順番",
    cs: "Zvukové spektrum",
    ko: "소리의 스펙트럼",
    hu: "A hangzásspektrum"
  }),
  brightChip: text({
    de: "Hell → Dunkel",
    en: "Bright → Dark",
    fr: "Clair → Sombre",
    es: "Claro → oscuro",
    it: "Chiaro → scuro",
    nl: "Helder → Donker",
    da: "Lys → Mørk",
    no: "Lys → Mørk",
    pl: "Jasna → ciemna",
    tr: "Açık → koyu",
    uk: "Світлий → темний",
    ur: "روشن تا گہرا",
    ar: "مشرق ← داكن",
    sv: "Ljust → mörkt",
    el: "Φωτεινό → σκοτεινό",
    fi: "Kirkas → tumma",
    pt: "Claro → escuro",
    ja: "明るい → 暗い",
    cs: "Světlé → temné",
    ko: "밝음 → 어두움",
    hu: "Világos → sötét"
  }),
  brightTitle: text({
    de: "Helligkeits-Reihenfolge (im Quintenzirkel)",
    en: "Sorted by Brightness (Along the Circle of Fifths)",
    fr: "Classés du plus lumineux au plus sombre (selon le cycle des quintes)",
    es: "Ordenados del más luminoso al más oscuro (según el círculo de quintas)",
    it: "Ordinati dal più luminoso al più scuro (secondo il circolo delle quinte)",
    nl: "Gesorteerd op helderheid (langs de kwintencirkel)",
    da: "Sorteret efter lyshed (langs kvintcirklen)",
    no: "Sortert etter lyshet (langs kvintsirkelen)",
    pl: "Uporządkowane według jasności (wzdłuż koła kwintowego)",
    tr: "En parlaktan en koyuya sıralama (beşliler çemberine göre)",
    uk: "Упорядковано за світлом (удовж кварто-квінтового кола)",
    ur: "چمک کے مطابق ترتیب (سرکل آف ففتھس کے ساتھ)",
    ar: "الترتيب من الأكثر إشراقاً إلى الأكثر قتامة (وفق دائرة الخامسات)",
    sv: "Ordning efter ljusstyrka (i kvintcirkeln)",
    el: "Στη σειρά με βάση τη φωτεινότητα (όπως στον κύκλο των πεμπτών)",
    fi: "Kirkkauden mukaan järjestettynä (kvinttiympyrää pitkin)",
    pt: "Em ordem de brilho (como no círculo das quintas)",
    ja: "明るさの順に並べる（五度圏に沿って）",
    cs: "Pořadí podle jasu (v kvintovém kruhu)",
    ko: "밝기 순서 (5도권을 따라)",
    hu: "Világossági sorrend (a kvintkörön)"
  }),
  brightLead: text({
    de: "Von Zeile zu Zeile sinkt <strong>genau ein Ton um einen Halbton</strong>. Stehen die Stufen im Quintabstand, wird daraus eine Treppe. Tippe auf einen Namen, um den Modus ab C zu hören.",
    en: "From row to row, <strong>exactly one note drops by a semitone</strong>. Arrange the degrees in fifths and the change forms a staircase. Tap a name to hear the mode from C."
  }),
  lexTag: text({
    de: "Lexikon",
    en: "Reference"
  }),
  lexTitle: text({
    de: "Neun Skalen vom selben Grundton",
    en: "Nine scales from the same root"
  }),
  lexLead: text({
    de: "Ausgefüllt sind der Grundton und der <strong>Charakterton</strong>, an dem du die Skala erkennst. Die Klammern zeigen die Schrittfolge: 1 ist ein Ganzton, ½ ein Halbton.",
    en: "The filled markers are the root and the <strong>color note</strong> that gives the scale away. The brackets show the steps: 1 is a whole tone, ½ a semitone."
  }),
  charNote: text({
    de: "Charakterton:",
    en: "Color Note:",
    fr: "Note de couleur :",
    es: "Nota de color:",
    it: "Nota caratteristica:",
    nl: "Karaktertoon:",
    da: "Karaktertone:",
    no: "Karaktertone:",
    pl: "Dźwięk charakterystyczny:",
    tr: "Karakteristik nota:",
    uk: "Барвиста нота:",
    ur: "امتیازی سُر:",
    ar: "النغمة المميِّزة:",
    sv: "Karaktärston:",
    el: "Νότα-χρώμα:",
    fi: "Tunnussävel:",
    pt: "Nota característica:",
    ja: "特性音：",
    cs: "Charakteristický tón:",
    ko: "특징음:",
    hu: "Karakterhang:"
  }),
  btnScale: text({
    de: "▶ Tonleiter",
    en: "▶ Scale"
  }),
  btnVamp: text({
    de: "▶ Akkordpendel: {chords}",
    en: "▶ Chord loop: {chords}"
  }),
  vampTag: text({
    de: "Kompositions-Praxis",
    en: "Songwriting &amp; Modal Harmony",
    fr: "Composition &amp; Harmonie modale",
    es: "Composición &amp; armonía modal",
    it: "Composizione &amp; armonia modale",
    nl: "Songwriting &amp; modale harmonie",
    da: "Sangskrivning &amp; modal harmoni",
    no: "Låtskriving &amp; modal harmoni",
    tr: "Bestecilik &amp; modal armoni",
    ur: "گیت نگاری اور موڈل ہارمونی",
    ar: "التأليف والهارموني النمطي",
    sv: "Komponera i praktiken",
    el: "Τραγουδοποιία και τροπική αρμονία",
    fi: "Säveltäminen ja modaalinen harmonia",
    pt: "Composição &amp; harmonia modal",
    ja: "作曲とモードの和声",
    cs: "Skladatelská praxe",
    ko: "작곡에 쓰기",
    hu: "Zeneszerzői gyakorlat"
  }),
  vampChip: text({
    de: "So bleiben Modi stabil",
    en: "Holding the Modal Center",
    fr: "Tenir le centre modal",
    es: "Mantener el centro modal",
    it: "Mantenere il centro modale",
    nl: "Het modale centrum vasthouden",
    da: "Holde fast i det modale centrum",
    no: "Holde fast i det modale sentrum",
    tr: "Modal merkezi korumak",
    ur: "مرکز قائم رکھنا",
    ar: "الحفاظ على مركز النمط",
    sv: "Så håller sig modus stabila",
    el: "Κράτα το κέντρο του τρόπου",
    fi: "Moodin keskuksen säilyttäminen",
    pt: "Segurar o centro modal",
    ja: "モードの中心を保つ",
    cs: "Jak mody udržet stabilní",
    ko: "선법을 지키는 방법",
    hu: "Így marad szilárd a módusz"
  }),
  vampTitle: text({
    de: "Wie man modal komponiert, ohne ins normale Dur zu kippen",
    en: "How to Write Modally Without Slipping Back Into Major",
    fr: "Écrire modal sans retomber malgré soi en Majeur",
    es: "Escribir modal sin recaer sin querer en mayor",
    it: "Scrivere in modo modale senza ricadere involontariamente nel maggiore",
    nl: "Modaal componeren zonder terug te glijden naar majeur",
    da: "Komponere modalt uden at glid tilbage til dur",
    no: "Komponere modalt uten å gli tilbake til dur",
    tr: "İstemeden majöre kaymadan modal yazmak",
    ur: "موڈل موسیقی لکھتے ہوئے واپس میجر میں پھسلنے سے کیسے بچیں",
    ar: "كيف تؤلف نمطياً دون الانزلاق إلى السلم الكبير؟",
    sv: "Komponera modalt utan att tippa över i vanlig dur",
    el: "Πώς γράφεις σε τρόπο χωρίς να γλιστράς πίσω στη μείζονα",
    fi: "Miten kirjoitat modaalisesti luiskahtamatta takaisin duuriin",
    pt: "Como compor no modo sem escorregar de volta para o maior",
    ja: "長調に戻らずに、モードで曲を書くには",
    cs: "Jak skládat modálně a nesklouznout do běžného dur",
    ko: "보통의 장조로 넘어가지 않고 선법으로 작곡하기",
    hu: "Hogyan írj modálisan anélkül, hogy átbillennél a szokásos dúrba"
  }),
  vampLead: text({
    de: "Statt langer Akkordketten <strong>pendeln</strong> modale Stücke meist zwischen dem Grundakkord und dem Nachbarakkord, der den Charakterton trägt.",
    en: "Instead of long chord chains, modal pieces usually <strong>swing</strong> between the home chord and the neighbor that carries the color note."
  }),
  vampMode: text({
    de: "Modus",
    en: "Mode"
  }),
  vampBass: text({
    de: "Bass",
    en: "Bass"
  }),
  vampBassMoves: text({
    de: "Bass geht mit",
    en: "Bass moves"
  }),
  vampBassHolds: text({
    de: "Bass bleibt liegen",
    en: "Bass stays put"
  }),
  vampCaption: text({
    de: "<strong>{mode}:</strong> Der zweite Akkord bringt den Charakterton <code>{note}</code> ({degree}).",
    en: "<strong>{mode}:</strong> the second chord brings in the color note <code>{note}</code> ({degree})."
  }),
  vampHoldNote: text({
    de: "Der liegende Grundton (<strong>Orgelpunkt</strong>, englisch Drone) verankert den Modus sofort: Das Ohr misst jeden Ton an diesem Zentrum. Oft klingt die Quinte mit.",
    en: "The sustained root (<strong>pedal point</strong>) anchors the mode at once: your ear measures every note against this center. Often the 5th is held as well."
  }),
  vampTrap: text({
    de: "<strong>Tritonus-Falle meiden:</strong> In den Tönen von C-Dur bilden <code>F</code> und <code>H</code> den Tritonus von G7, der stark nach C zieht. Wer in D-Dorisch oder G-Mixolydisch lange bei <code>G7 → C</code> verweilt, verliert das eigene Zuhause.",
    en: "<strong>Avoid the tritone trap:</strong> within the notes of C major, <code>F</code> and <code>B</code> form the tritone of G7, which pulls strongly to C. Dwell on <code>G7 → C</code> in D Dorian or G Mixolydian and your mode loses its own home."
  })
});
