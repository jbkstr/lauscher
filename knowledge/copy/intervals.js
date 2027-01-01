// Lauscher • Wissen – copy/intervals
"use strict";

registerData("INTERVALS_REFERENCE_COPY", {
  sub: text({
    de: "Namen, Klang und Schwingung",
    en: "Names, sound and vibration"
  }),
  nameTag: text({
    de: "Systematik &amp; Kürzel",
    en: "Naming &amp; Symbols",
    fr: "Abréviations &amp; Noms",
    es: "Abreviaturas &amp; nombres",
    it: "Abbreviazioni &amp; nomi",
    nl: "Naamgeving &amp; Symbolen",
    da: "Navngivning &amp; symboler",
    no: "Navngivning &amp; symboler",
    pl: "Nazwy i skróty",
    tr: "Kısaltmalar &amp; adlar",
    uk: "Назви й скорочення",
    ur: "نام اور علامتیں",
    ar: "الاختصارات والأسماء",
    sv: "Systematik &amp; förkortningar",
    el: "Ονόματα και σύμβολα",
    fi: "Nimet ja merkit",
    pt: "Nomes &amp; símbolos",
    ja: "名前と記号",
    cs: "Systém a zkratky",
    ko: "이름과 기호",
    hu: "Rendszer és rövidítések"
  }),
  nameTitle: text({
    de: "Wie Intervalle benannt werden (Buchstabe + Zahl)",
    en: "How Interval Symbols Work (Letter + Number)",
    fr: "Comment lire la notation abrégée (Lettre + Chiffre)",
    es: "Cómo leer la notación abreviada (letra + número)",
    it: "Come leggere la notazione abbreviata (lettera + numero)",
    nl: "Hoe intervalsymbolen werken (letter + cijfer)",
    da: "Sådan fungerer intervallsymbolerne (bogstav + tal)",
    no: "Slik fungerer intervallsymbolene (bokstav + tall)",
    pl: "Jak działają symbole interwałów (Litera + Cyfra)",
    tr: "Kısaltılmış gösterim nasıl okunur (harf + rakam)?",
    uk: "Як працюють позначення інтервалів (Літера + Цифра)",
    ur: "انٹرول کی علامتیں کیسے کام کرتی ہیں (حرف + عدد)",
    ar: "كيف تقرأ الرموز المختصرة للمسافات (حرف + رقم)؟",
    sv: "Så namnges intervall (bokstav + siffra)",
    el: "Πώς διαβάζονται τα σύμβολα διαστημάτων (γράμμα + αριθμός)",
    fi: "Miten intervallimerkit toimivat (kirjain + numero)",
    pt: "Como funcionam as abreviaturas dos intervalos (número + letra)",
    ja: "音程の記号の仕組み（文字＋数字）",
    cs: "Jak se intervaly pojmenovávají (písmeno + číslo)",
    ko: "음정 기호의 원리 (글자 + 숫자)",
    hu: "Hogyan nevezzük meg a hangközöket (betű + szám)"
  }),
  nameLead: text({
    de: "Die <strong>Zahl</strong> zählt die Stammtöne, der Anfangston zählt mit. Der <strong>Buchstabe</strong> verrät die genaue Größe in Halbtönen (HT).",
    en: "The <strong>number</strong> counts note letters, including the one you start on. The <strong>letter</strong> tells you the exact size in semitones (ST)."
  }),
  groupPerfect: text({
    de: "Rein: nur eine Größe",
    en: "Perfect: one size only"
  }),
  groupPairs: text({
    de: "Groß oder klein",
    en: "Major or minor"
  }),
  groupTritone: text({
    de: "Dazwischen",
    en: "In between"
  }),
  numberNames: {
    1: text({ de: "Prime", en: "Unison" }),
    2: text({ de: "Sekunde", en: "2nd" }),
    3: text({ de: "Terz", en: "3rd" }),
    4: text({ de: "Quarte", en: "4th" }),
    5: text({ de: "Quinte", en: "5th" }),
    6: text({ de: "Sexte", en: "6th" }),
    7: text({ de: "Septime", en: "7th" }),
    8: text({ de: "Oktave", en: "Octave" }),
    9: text({ de: "None", en: "9th" }),
    TT: text({ de: "Tritonus", en: "Tritone" })
  },
  capPerfect: text({
    de: "<strong>{name} <code>{sym}</code>:</strong> Stammton Nummer {n} ab C, Abstand {st}. Reine Intervalle schwingen in einfachen Zahlenverhältnissen, ein „groß“ oder „klein“ gibt es bei ihnen nicht.",
    en: "<strong>{name} <code>{sym}</code>:</strong> note letter number {n} from C, {st} away. Perfect intervals vibrate in simple number ratios and have no major or minor version."
  }),
  capPair: text({
    de: "<strong>{name}:</strong> Beide Formen landen auf Stammton Nummer {n}, aber genau einen Halbton auseinander. <code>{small}</code> (klein) ist enger, <code>{large}</code> (groß) weiter und heller.",
    en: "<strong>{name}:</strong> both forms land on note letter number {n}, exactly one semitone apart. <code>{small}</code> (minor) is narrower, <code>{large}</code> (major) is wider and brighter."
  }),
  capTritone: text({
    de: "<strong>{name} <code>TT</code>:</strong> 6 Halbtöne, zwischen <code>{p4}</code> und <code>{p5}</code>. Er teilt die Oktave genau in der Mitte. Als Quarte gezählt heißt er übermäßige Quarte (<code>C–{aug}</code>), als Quinte verminderte Quinte (<code>C–{dim}</code>).",
    en: "<strong>{name} <code>TT</code>:</strong> 6 semitones, between <code>{p4}</code> and <code>{p5}</code>. It splits the octave exactly in half. Counted as a 4th it is an augmented 4th (<code>C–{aug}</code>), counted as a 5th a diminished 5th (<code>C–{dim}</code>)."
  }),
  schemeNational: text({
    de: "Deutsch",
    en: "German"
  }),
  schemeIntl: text({
    de: "International",
    en: "International"
  }),
  schemeNationalLetters: text({
    de: "P / G / k",
    en: "P / G / k",
    fr: "P / G / k",
    es: "P / G / k",
    it: "P / G / k",
    nl: "P / G / k",
    da: "P / G / k",
    no: "P / G / k",
    tr: "P / G / k",
    ur: "P / G / k",
    ar: "P / G / k",
    sv: "P / G / k",
    el: "P / G / k",
    fi: "P / s / p",
    pt: "5J / 3M / 3m",
    cs: "č / v / m",
    ko: "P / G / k",
    hu: "T / N / k"
  }),
  schemePerfect: text({
    de: "rein",
    en: "perfect"
  }),
  schemeMajor: text({
    de: "groß",
    en: "major"
  }),
  schemeMinor: text({
    de: "klein",
    en: "minor"
  }),
  schemeNote: text({
    de: "International entscheidet allein Groß- oder Kleinschreibung über einen Halbton und einen ganz anderen Charakter. Umschalten kannst du unter <strong>Einstellungen → Musikalische Schreibweise → Intervall-Namensgebung</strong>.",
    en: "In the international system, upper or lower case alone decides over a semitone and a completely different character. Switch anytime under <strong>Settings → Musical Notation → Interval Naming</strong>."
  }),
  lexTag: text({
    de: "Lexikon",
    en: "Reference"
  }),
  lexTitle: text({
    de: "15 Intervalle sehen und hören",
    en: "See and hear 15 intervals"
  }),
  lexLead: text({
    de: "Tippe auf ein Kürzel. Unter der Klaviatur schwingen beide Töne: Je öfter ihre <strong>Wellenberge zusammentreffen</strong>, desto glatter verschmelzen sie.",
    en: "Tap a symbol. Below the keyboard you see both notes vibrate: the more often their <strong>peaks line up</strong>, the more smoothly they blend."
  }),
  lexTuning: text({
    de: "Die Zahlenverhältnisse gelten für reine Stimmung. Das Klavier weicht bei allen Intervallen außer Prime und Oktave leicht davon ab.",
    en: "The ratios describe pure tuning. A piano deviates slightly from them in every interval except the unison and the octave."
  }),
  waveLabel: text({
    de: "Schwingungen im Verhältnis {ratio}",
    en: "Vibrations in the ratio {ratio}"
  }),
  invTag: text({
    de: "Umkehrung",
    en: "Inversion"
  }),
  invTitle: text({
    de: "Jedes Intervall hat ein Gegenstück",
    en: "Every interval has a counterpart"
  }),
  invLead: text({
    de: "Wandert der untere Ton eine Oktave nach oben, entsteht das <strong>Umkehrintervall</strong>. Beide zusammen füllen genau eine Oktave.",
    en: "Move the lower note up an octave and you get the <strong>inversion</strong>. Together, the two intervals fill exactly one octave."
  }),
  invSum: text({
    de: "<strong><code>{a}</code> und <code>{b}</code>:</strong> {n} + {m} = 12 Halbtöne.",
    en: "<strong><code>{a}</code> and <code>{b}</code>:</strong> {n} + {m} = 12 semitones."
  }),
  invRules: {
    mixed: text({
      de: "Aus klein wird groß und umgekehrt. Die Zahlen ergeben zusammen 9, weil der mittlere Ton doppelt zählt.",
      en: "Minor turns into major and vice versa. The numbers add up to 9 because the middle note is counted twice."
    }),
    perfect: text({
      de: "Rein bleibt rein. Die Zahlen ergeben zusammen 9, weil der mittlere Ton doppelt zählt.",
      en: "Perfect stays perfect. The numbers add up to 9 because the middle note is counted twice."
    }),
    tritone: text({
      de: "Der Tritonus ist sein eigenes Gegenstück, denn er liegt genau in der Mitte.",
      en: "The tritone is its own counterpart, because it sits exactly in the middle."
    })
  },
  invPlay: text({
    de: "▶ Beide nacheinander",
    en: "▶ One after the other"
  })
});
