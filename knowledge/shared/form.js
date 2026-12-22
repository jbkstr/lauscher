// Lauscher • Wissen – shared/form
"use strict";

// Der Zusatz hinter dem Doppelpunkt wählt die Klangfassung und wird nicht angezeigt.
registerShared("MUSICAL_FORM_EXAMPLES", {
  "binary": ["A", "B:end"],
  "ternary": ["A", "B", "A"],
  "strophic": ["A", "A", "A"],
  "through": ["A", "B", "C", "D"],
  "aaba": ["A", "A", "B", "A"],
  "bar": ["A", "A", "B:end"],
  "rondo": ["A", "B", "A", "C", "A"],
  "variations": ["A", "A′", "A″"]
});

// Zwölftaktiger Blues: ein Akkord je Takt, vier Takte je Textzeile.
registerShared("BLUES_FORM_BARS", ["I", "I", "I", "I", "IV", "IV", "I", "I", "V", "IV", "I", "I"]);

// Ein Miniatursatz in C-Dur, Reihenfolge wie die drei Teile im Artikel.
// 1 = Hauptsatz, 2 = Seitensatz, → = Überleitung.
registerShared("SONATA_FORM_EXAMPLES", {
  "exposition": ["1", "→:G", "2:G"],
  "development": ["1′:Am", "1′:Dm"],
  "recapitulation": ["1", "→:C", "2:C"]
});
