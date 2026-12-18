// Lauscher • Wissen – shared/circle-fr
"use strict";

registerShared("CIRCLE_OF_FIFTHS_FR_DATA", {
  "C": {
    "sigFr": "0 altération",
    "majorFr": "Do majeur",
    "minorFr": "La mineur",
    "enharmonicFr": "",
    "accFr": "Aucun dièse ni bémol (uniquement les touches blanches au piano)",
    "trickFr": "Point zéro à midi du cycle : toutes les notes naturelles servent de référence.",
    "vibeFr": "Ouvert, neutre, idéal pour débuter, en chœur et en lecture."
  },
  "G": {
    "sigFr": "1 dièse (♯)",
    "majorFr": "Sol majeur",
    "minorFr": "Mi mineur",
    "enharmonicFr": "",
    "accFr": "1♯ : Fa♯ (note sensible vers Sol)",
    "trickFr": "Dernier dièse (Fa♯) + 1 demi-ton au-dessus = Sol majeur.",
    "vibeFr": "Ouvert et résonant à la guitare acoustique, aux cordes et en folk/pop."
  },
  "D": {
    "sigFr": "2 dièses (♯)",
    "majorFr": "Ré majeur",
    "minorFr": "Si mineur",
    "enharmonicFr": "",
    "accFr": "2♯ : Fa♯, Do♯",
    "trickFr": "Dernier dièse = Do♯ → un demi-ton au-dessus = Ré majeur.",
    "vibeFr": "Tonalité éclatante pour les cordes, le rock et l’orchestre."
  },
  "A": {
    "sigFr": "3 dièses (♯)",
    "majorFr": "La majeur",
    "minorFr": "Fa♯ mineur",
    "enharmonicFr": "",
    "accFr": "3♯ : Fa♯, Do♯, Sol♯",
    "trickFr": "Dernier dièse = Sol♯ → un demi-ton au-dessus = La majeur.",
    "vibeFr": "Chaleureuse et brillante à la guitare, au violon et au chant."
  },
  "E": {
    "sigFr": "4 dièses (♯)",
    "majorFr": "Mi majeur",
    "minorFr": "Do♯ mineur",
    "enharmonicFr": "",
    "accFr": "4♯ : Fa♯, Do♯, Sol♯, Ré♯",
    "trickFr": "Dernier dièse = Ré♯ → un demi-ton au-dessus = Mi majeur.",
    "vibeFr": "Royaume de la guitare électrique, du blues et du rock classique."
  },
  "B": {
    "sigFr": "5 dièses (♯) / 7♭",
    "majorFr": "Si majeur",
    "minorFr": "Sol♯ mineur",
    "enharmonicFr": "Enharmonique : Do♭ majeur (7♭) / La♭ mineur",
    "accFr": "5♯ : Fa♯, Do♯, Sol♯, Ré♯, La♯",
    "trickFr": "Dernier dièse = La♯ → un demi-ton au-dessus = Si majeur.",
    "vibeFr": "Tombe très naturellement sous les doigts au piano (utilise les 5 touches noires)."
  },
  "F#": {
    "sigFr": "6 dièses / 6 bémols",
    "majorFr": "Fa♯ majeur",
    "minorFr": "Ré♯ / Mi♭ mineur",
    "enharmonicFr": "Pont enharmonique de 6 heures : Fa♯ majeur (6♯) sonne exactement comme Sol♭ majeur (6♭ : Sol♭–La♭–Si♭–Do♭–Ré♭–Mi♭–Fa).",
    "accFr": "6♯ : Fa♯, Do♯, Sol♯, Ré♯, La♯, Mi♯  (ou 6♭ : Si♭, Mi♭, La♭, Ré♭, Sol♭, Do♭)",
    "trickFr": "Juste en face de Do majeur (pôle triton !) : au-delà, les bémols sont souvent plus simples à lire.",
    "vibeFr": "Couleur riche et miroitante très appréciée en gospel, R&B et impressionnisme."
  },
  "Db": {
    "sigFr": "5 bémols (♭) / 7♯",
    "majorFr": "Ré♭ majeur",
    "minorFr": "Si♭ mineur",
    "enharmonicFr": "Enharmonique : Do♯ majeur (7♯) / La♯ mineur",
    "accFr": "5♭ : Si♭, Mi♭, La♭, Ré♭, Sol♭",
    "trickFr": "L’avant-dernier bémol est Ré♭ → Ré♭ majeur !",
    "vibeFr": "Timbre velouté et romantique adoré des pianistes de jazz et des ballades."
  },
  "Ab": {
    "sigFr": "4 bémols (♭)",
    "majorFr": "La♭ majeur",
    "minorFr": "Fa mineur",
    "enharmonicFr": "",
    "accFr": "4♭ : Si♭, Mi♭, La♭, Ré♭",
    "trickFr": "Avant-dernier bémol = La♭ → La♭ majeur.",
    "vibeFr": "Doux et ample — un grand classique des standards de jazz, soul et harmonies à vent."
  },
  "Eb": {
    "sigFr": "3 bémols (♭)",
    "majorFr": "Mi♭ majeur",
    "minorFr": "Do mineur",
    "enharmonicFr": "",
    "accFr": "3♭ : Si♭, Mi♭, La♭",
    "trickFr": "Avant-dernier bémol = Mi♭ → Mi♭ majeur.",
    "vibeFr": "Tonalité noble et héroïque pour les cuivres, le saxophone alto et la symphonie."
  },
  "Bb": {
    "sigFr": "2 bémols (♭)",
    "majorFr": "Si♭ majeur",
    "minorFr": "Sol mineur",
    "enharmonicFr": "",
    "accFr": "2♭ : Si♭, Mi♭",
    "trickFr": "Avant-dernier bémol = Si♭ → Si♭ majeur.",
    "vibeFr": "Tonalité reine du big band, de la trompette, de la clarinette et du jazz moderne."
  },
  "F": {
    "sigFr": "1 bémol (♭)",
    "majorFr": "Fa majeur",
    "minorFr": "Ré mineur",
    "enharmonicFr": "",
    "accFr": "1♭ : Si♭ (le Si naturel est abaissé en Si♭)",
    "trickFr": "La seule à retenir directement : un seul bémol à la clé donne toujours Fa majeur.",
    "vibeFr": "Tonalité chaleureuse et pastorale chérie des chœurs, cors et ballades folk."
  }
});
