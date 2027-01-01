// Lauscher • Wissen – guides/05-solfege
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "solfege", {
  tagClass: "tag-sage",
  tag: text({
    "de": "Anleitung • Solfège",
    "en": "How It Works • Solfège",
    "fr": "Mode d’emploi • Solfège",
    "es": "Instrucciones • Solfeo",
    "it": "Istruzioni • Solfeggio",
    "nl": "Hoe het werkt • Solfège",
    "da": "Vejledning • Solfège",
    "no": "Veiledning • Solfège",
    "pl": "Instrukcja • Solfeż",
    "cs": "Návod • Solmizace",
    "tr": "Rehber • Solfej",
    "uk": "Як це працює • Сольфеджіо",
    "ur": "طریقہ کار • سولفیج (سرگم)",
    "ar": "كيف يعمل • الصولفيج",
    sv: "Guide • Solfège",
    el: "Οδηγός • Σολφέζ",
    fi: "Näin se toimii: Solmisaatio",
    pt: "Como funciona • Solfejo",
    ja: "仕組み • 階名",
    ko: "안내 • 계이름",
    hu: "Útmutató • Szolmizáció"
  }),
  title: text({
    "de": "So funktioniert das Solfège-Training",
    "en": "How Functional Solfège Works",
    "fr": "Comment fonctionne le solfège relatif (Do mobile)",
    "es": "Cómo funciona el solfeo relativo (Do móvil)",
    "it": "Come funziona il solfeggio relativo (Do mobile)",
    "nl": "Zo werkt functionele solfège",
    "da": "Sådan fungerer solfège-træningen",
    "no": "Slik fungerer solfège-treningen",
    "pl": "Jak działa solfeż funkcyjny",
    "cs": "Jak funguje trénink solmizace",
    "tr": "Göreceli solfej (Hareketli Do) nasıl işler?",
    "uk": "Як працює функціональне сольфеджіо",
    "ur": "عملی سولفیج کیسے کام کرتا ہے",
    "ar": "كيف يعمل الصولفيج الوظيفي",
    sv: "Så fungerar solfègeträningen",
    el: "Πώς λειτουργεί το λειτουργικό σολφέζ",
    fi: "Näin funktionaalinen solmisaatio toimii",
    pt: "Como funciona o solfejo relativo",
    ja: "階名の練習の仕組み",
    ko: "계이름 연습은 이렇게 해요",
    hu: "Így működik a szolmizációs gyakorlat"
  }),
  lead: text({ "de": "In einer Tonart hat jeder Ton seinen Platz. Hier lernst du, ihn zu hören, auch wenn er ganz allein klingt.", "en": "In a key, every note has its place. Here you learn to hear it, even when the note sounds all alone." }),
  quiz: {
    lower: {
      name: text({ "de": "Untere Hälfte", "en": "Lower half" }),
      ask: text({ "de": "Vier Akkorde stellen die Tonart ein, dann kommt ein einzelner Ton. Welcher ist es?", "en": "Four chords set the key, then you hear a single note. Which one is it?" }),
      solved: text({ "de": "Richtig, {Mi}. Die unteren Töne gehen Schritt für Schritt hinab zum {Do}.", "en": "Right, {Mi}. The lower notes step down to {Do}." })
    },
    upper: {
      name: text({ "de": "Obere Hälfte", "en": "Upper half" }),
      ask: text({ "de": "Jetzt liegt der Ton in der oberen Hälfte.", "en": "Now the note is in the upper half." }),
      solved: text({ "de": "Richtig, {Ti}. Nur ein Halbton fehlt bis zum {Do}, deshalb zieht es nach oben.", "en": "Right, {Ti}. {Do} is only a semitone away, so it pulls upwards." })
    },
    minor: {
      name: text({ "de": "In Moll", "en": "In minor" }),
      ask: text({ "de": "Dieselbe Aufgabe in Moll. Terz, Sexte und Septime liegen hier tiefer.", "en": "The same task in minor. The third, sixth and seventh are lower here." }),
      solved: text({ "de": "Richtig, {Me}. Die kleine Terz gibt Moll seine Farbe.", "en": "Right, {Me}. The minor third gives minor its color." })
    }
  },
  wrong: text({ "de": "{answer} ist es nicht. Eine falsche Taste bleibt stumm, damit du die Tonart im Ohr behältst.", "en": "It’s not {answer}. A wrong key stays silent, so you keep the key in your ear." }),
  quizNote: text({ "de": "In den App-Einstellungen wechselst du zwischen Silben und Stufenzahlen.", "en": "In the app settings you can switch between syllables and scale degree numbers." }),
  levels: {
    tonality: text({ "de": "Tonart", "en": "Key" }),
    group: text({ "de": "Stufe", "en": "Level" }),
    harmonic: text({ "de": "Harmonisch Moll", "en": "Harmonic minor" }),
    texts: [
      text({ "de": "Nur vier Töne, immer in {key}.", "en": "Just four notes, always in {key}." }),
      text({ "de": "Die obere Hälfte, immer in {key}.", "en": "The upper half, always in {key}." }),
      text({ "de": "Die ganze Tonleiter in {key}.", "en": "The whole scale in {key}." }),
      text({ "de": "Eine andere Tonart, im Bild {key}. Sie bleibt die ganze Runde.", "en": "A different key, {key} in the picture. It stays for the whole session." }),
      text({ "de": "Wieder {key}, aber der Ton kann tiefer oder höher klingen.", "en": "Back in {key}, but the note can sound lower or higher." }),
      text({ "de": "Eine andere Tonart, und der Ton kann tiefer oder höher klingen.", "en": "A different key, and the note can sound lower or higher." }),
      text({ "de": "Nach jeder richtigen Antwort kommt eine neue Tonart, im Bild {key}.", "en": "After every right answer comes a new key, {key} in the picture." }),
      text({ "de": "Neue Tonart nach jeder Antwort, dazu tiefe und hohe Töne.", "en": "A new key after every answer, plus low and high notes." })
    ],
    harmonicText: text({ "de": "Wie Moll, aber mit {Ti} statt {Te}. Es führt stärker zum {Do}.", "en": "Like minor, but with {Ti} instead of {Te}. It leads more strongly to {Do}." })
  },
  more: {
    custom: text({ "de": "Tonart, Tonraum und Oktavlage selbst wählen.", "en": "Choose the key, the range of notes and the octaves yourself." }),
    "sing-degree": text({ "de": "Die angezeigte Stufe singen. Das Mikrofon hört zu.", "en": "Sing the degree shown. The microphone listens." })
  }
});
