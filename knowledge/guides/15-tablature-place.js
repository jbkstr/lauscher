// Lauscher • Wissen – guides/15-tablature-place
"use strict";

registerEntry("CATEGORY_HELP_GUIDES", "tablature-place", {
  tagClass: "tag-lilac",
  tag: text({
    "de": "Anleitung • Tabulatur",
    "en": "How It Works • Tablature",
    "fr": "Mode d’emploi • Tablature",
    "es": "Instrucciones • Tablatura",
    "it": "Istruzioni • Tablatura",
    "nl": "Uitleg • Tabulatuur",
    "da": "Vejledning • Tabulatur",
    "no": "Veiledning • Tabulatur",
    "pl": "Instrukcja • Tabulatura",
    "cs": "Návod • Tabulatura",
    "tr": "Rehber • Tablatür",
    "uk": "Як це працює • Табулатура",
    "ur": "طریقہ کار • ٹیبلیچر",
    "ar": "كيف يعمل • التابلاتشر",
    sv: "Guide • Tabulatur",
    el: "Οδηγός • Ταμπλατούρα",
    fi: "Näin se toimii: Tabulatuuri",
    pt: "Como funciona • Tablatura",
    ja: "仕組み • タブ譜",
    ko: "안내 • 타브 악보",
    hu: "Útmutató • Tabulatúra"
  }),
  title: text({
    "de": "So funktioniert „Griffe setzen“",
    "en": "How “Find the frets” works",
    "fr": "Comment fonctionne « Placer les doigts »",
    "es": "Cómo funciona «Colocar los dedos»",
    "it": "Come funziona «Posizionare le dita»",
    "nl": "Zo werkt “Grepen plaatsen”",
    "da": "Sådan fungerer »Placer greb«",
    "no": "Slik fungerer «Plasser grep»",
    "pl": "Jak działa „Ustawianie palców”",
    "cs": "Jak funguje „Hledání hmatů“",
    "tr": "“Parmak yerleştirme” nasıl işler?",
    "uk": "Як працює «Пошук ладів»",
    "ur": "«انگلیاں رکھنا» کیسے کام کرتا ہے",
    "ar": "كيف يعمل تمرين «وضع الأصابع»",
    sv: "Så fungerar ”Sätt greppen”",
    el: "Πώς λειτουργεί το «Βρες τα τάστα»",
    fi: "Näin ”Etsi otteet” toimii",
    pt: "Como funciona “Marcar as casas”",
    ja: "「フレットを探す」の仕組み",
    ko: "‘운지 놓기’는 이렇게 해요",
    hu: "Így működik a „Fogások elhelyezése”"
  }),
  lead: text({ "de": "Hier setzt du selbst: Du liest einen Ton oder Akkord und tippst auf Saite und Bund.", "en": "Here you place the notes yourself: read a note or chord, then tap string and fret." }),
  quiz: {
    note: {
      name: text({ "de": "Ton", "en": "Note" }),
      ask: text({ "de": "Die hohe Saite liegt oben, wie im Tab. Wo liegt ein {c}?", "en": "The high string is on top, as in a tab. Where is a {c}?" }),
      wrong: text({ "de": "Dort klingt {note}. Jeder Bund ist ein Halbton.", "en": "That is {note}. Each fret is a semitone." }),
      solved: text({ "de": "Richtig: {path}. Jede Stelle mit {c} zählt, nicht nur diese.", "en": "Right: {path}. Every spot with {c} counts, not just this one." })
    },
    chord: {
      name: text({ "de": "Akkord", "en": "Chord" }),
      ask: text({ "de": "Hier fehlt noch ein Ton für {d}. Wo liegt er?", "en": "One note is still missing for {d}. Where is it?" }),
      wrong: text({ "de": "Dort klingt {note}, das gehört nicht dazu.", "en": "That is {note}, which doesn’t belong." }),
      solved: text({ "de": "Richtig, jetzt ist {d} vollständig: {tones}.", "en": "Right, now {d} is complete: {tones}." })
    }
  },
  levels: [
    text({ "de": "Töne ohne Vorzeichen bis zum 4. Bund. Eine richtige Stelle genügt.", "en": "Notes without accidentals up to fret 4. One right spot is enough." }),
    text({ "de": "Alle zwölf Töne bis zum 12. Bund. Hier suchst du jede Stelle im Ausschnitt.", "en": "All twelve notes up to fret 12. Here you find every spot in the section." }),
    text({ "de": "Acht Akkorde mit leeren Saiten.", "en": "Eight chords with open strings." }),
    text({ "de": "Acht offene Griffe mit Septime. Die Quinte darf fehlen, wie hier im C7.", "en": "Eight open shapes with a seventh. The fifth may be missing, as in this C7." }),
    text({ "de": "Verschiebbare Formen bis zum 9. Bund, ohne leere Saiten.", "en": "Movable shapes up to fret 9, without open strings." })
  ],
  guitarOnly: text({ "de": "Auf dem Bass gibt es Stufe 1 und 2, die Akkordstufen sind für die Gitarre.", "en": "On bass there are levels 1 and 2. The chord levels are for guitar." }),
  grips: {
    label: text({ "de": "Griff für C-Dur", "en": "Shape for C major" }),
    counts: text({ "de": "Zählt.", "en": "Counts." }),
    fails: text({ "de": "Zählt noch nicht.", "en": "Doesn’t count yet." }),
    names: {
      full: text({ "de": "Ganzer Griff", "en": "Full shape" }),
      few: text({ "de": "Drei Saiten", "en": "Three strings" }),
      bass: text({ "de": "Tiefe Saite dabei", "en": "Low string added" }),
      foreign: text({ "de": "Falscher Ton", "en": "Wrong note" }),
      missing: text({ "de": "Ton fehlt", "en": "Note missing" })
    },
    texts: {
      full: text({ "de": "Alle Akkordtöne sind da, der Grundton liegt unten.", "en": "All chord notes are there, with the root at the bottom." }),
      few: text({ "de": "Auch ein kleiner Griff reicht, wenn kein Akkordton fehlt.", "en": "A small shape is enough if no chord note is missing." })
    }
  }
});
