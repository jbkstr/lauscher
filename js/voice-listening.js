/**
 * Lauscher • Stimmen heraushören (C4 / Phase 5b: voice-listening).
 *
 * Hört mehrstimmige Sätze (2 Stimmen in Stufen 1–4, 3 Stimmen in Stufe 5) und lässt die
 * angesagte Zielstimme aus drei notierten, rhythmisch und klanglich plausiblen Alternativen
 * auswählen. Nutzt die gemeinsame Zeitachse und satztreue Wiedergabe aus js/voice-dictation.js.
 */
"use strict";

const VOICE_LISTENING_MODE_ID = "voice-listening";
const VOICE_LISTENING_MAX_LEVEL = 5;
const VOICE_LISTENING_DEFAULT_BPM = 84;

const VOICE_LISTENING_SCALES = Object.freeze({
  major: Object.freeze([0, 2, 4, 5, 7, 9, 11]),
  minor: Object.freeze([0, 2, 3, 5, 7, 8, 10])
});

// Grundton-MIDI-Referenzen je Tonart und Schlüssel, damit jede Transposition im bequemen
// Tonraum mit höchstens zwei Hilfslinien bleibt.
const VOICE_LISTENING_KEY_ROOTS = Object.freeze({
  C: Object.freeze({ treble: 60, bass: 48 }),
  D: Object.freeze({ treble: 62, bass: 50 }),
  Eb: Object.freeze({ treble: 63, bass: 51 }),
  E: Object.freeze({ treble: 64, bass: 52 }),
  F: Object.freeze({ treble: 65, bass: 53 }),
  G: Object.freeze({ treble: 67, bass: 43 }),
  A: Object.freeze({ treble: 69, bass: 45 }),
  Bb: Object.freeze({ treble: 58, bass: 46 })
});

const VOICE_LISTENING_RHYTHM = Object.freeze({
  e: Object.freeze({ base: "eighth", dotted: false, ticks: 6 }),
  q: Object.freeze({ base: "quarter", dotted: false, ticks: 12 }),
  dq: Object.freeze({ base: "quarter", dotted: true, ticks: 18 }),
  h: Object.freeze({ base: "half", dotted: false, ticks: 24 }),
  dh: Object.freeze({ base: "half", dotted: true, ticks: 36 })
});

// Kurze Hilfsfunktion zum kompakten Definieren einzelner Noten in Vorlagen.
function vlNote(d, r = "q", opts = null) {
  return {
    d,
    r,
    alt: opts?.alt || 0,
    tie: Boolean(opts?.tie)
  };
}

function vlBar(items) {
  return items.map(item => (typeof item === "number" ? vlNote(item, "q") : vlNote(item.d, item.r || "q", item)));
}

// Musikalisch geprüfte Vorlagen (alle Stimmen gemeinsam gesetzt, ohne Stimmkreuzung,
// ohne offene Quint-/Oktavparallelen zwischen Außenstimmen und mit eindeutigen Alternativen).
const VOICE_LISTENING_TEMPLATES = Object.freeze([
  // ── Stufe 1: Oberstimme erkennen (1 Takt 4/4 Dur, 4 Viertel, getrennte Lagen) ─────────
  {
    id: "vl1_dec_step",
    level: 1,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "D", "F"],
    targets: ["upper"],
    voices: {
      upper: { clefId: "treble", bars: [vlBar([2, 3, 1, 0])] },
      lower: { clefId: "bass", bars: [vlBar([0, 1, -1, 0])] }
    },
    distractors: {
      upper: [
        [vlBar([2, 1, 2, 0])],
        [vlBar([4, 3, 2, 0])]
      ]
    }
  },
  {
    id: "vl1_arch_fifth",
    level: 1,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "D", "F"],
    targets: ["upper"],
    voices: {
      upper: { clefId: "treble", bars: [vlBar([4, 5, 4, 2])] },
      lower: { clefId: "bass", bars: [vlBar([0, 3, 4, 0])] }
    },
    distractors: {
      upper: [
        [vlBar([4, 3, 2, 4])],
        [vlBar([2, 4, 3, 2])]
      ]
    }
  },
  {
    id: "vl1_climb_home",
    level: 1,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "D", "F"],
    targets: ["upper"],
    voices: {
      upper: { clefId: "treble", bars: [vlBar([2, 4, 3, 2])] },
      lower: { clefId: "bass", bars: [vlBar([0, -1, 1, 0])] }
    },
    distractors: {
      upper: [
        [vlBar([2, 3, 4, 2])],
        [vlBar([2, 1, 3, 2])]
      ]
    }
  },
  {
    id: "vl1_gentle_leap",
    level: 1,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "D", "F"],
    targets: ["upper"],
    voices: {
      upper: { clefId: "treble", bars: [vlBar([4, 2, 1, 2])] },
      lower: { clefId: "bass", bars: [vlBar([0, 3, 4, 0])] }
    },
    distractors: {
      upper: [
        [vlBar([4, 3, 1, 2])],
        [vlBar([4, 2, 3, 2])]
      ]
    }
  },
  {
    id: "vl1_upper_neighbor",
    level: 1,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "D", "Eb", "F"],
    targets: ["upper"],
    voices: {
      upper: { clefId: "treble", bars: [vlBar([2, 1, 4, 2])] },
      lower: { clefId: "bass", bars: [vlBar([0, -2, -1, 0])] }
    },
    distractors: {
      upper: [
        [vlBar([2, 3, 4, 2])],
        [vlBar([2, 1, 2, 0])]
      ]
    }
  },

  // ── Stufe 2: Unterstimme erkennen (1 Takt 4/4 Dur, 4 Viertel, Bassschlüssel) ──────────
  {
    id: "vl2_bass_cadence",
    level: 2,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "D", "F"],
    targets: ["lower"],
    voices: {
      upper: { clefId: "treble", bars: [vlBar([4, 5, 4, 2])] },
      lower: { clefId: "bass", bars: [vlBar([0, 3, 4, 0])] }
    },
    distractors: {
      lower: [
        [vlBar([0, 1, -1, 0])],
        [vlBar([0, 2, 1, 0])]
      ]
    }
  },
  {
    id: "vl2_bass_walk_down",
    level: 2,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "D", "F"],
    targets: ["lower"],
    voices: {
      upper: { clefId: "treble", bars: [vlBar([2, 4, 3, 2])] },
      lower: { clefId: "bass", bars: [vlBar([0, -1, -2, 0])] }
    },
    distractors: {
      lower: [
        [vlBar([0, 1, -1, 0])],
        [vlBar([0, -2, -1, 0])]
      ]
    }
  },
  {
    id: "vl2_bass_third_leap",
    level: 2,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "D", "F"],
    targets: ["lower"],
    voices: {
      upper: { clefId: "treble", bars: [vlBar([4, 4, 3, 2])] },
      lower: { clefId: "bass", bars: [vlBar([0, 2, 1, 0])] }
    },
    distractors: {
      lower: [
        [vlBar([0, 3, 1, 0])],
        [vlBar([0, 2, -1, 0])]
      ]
    }
  },
  {
    id: "vl2_bass_dominant",
    level: 2,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "D", "F"],
    targets: ["lower"],
    voices: {
      upper: { clefId: "treble", bars: [vlBar([4, 3, 1, 2])] },
      lower: { clefId: "bass", bars: [vlBar([0, 1, -3, 0])] }
    },
    distractors: {
      lower: [
        [vlBar([0, -2, -3, 0])],
        [vlBar([0, 1, -1, 0])]
      ]
    }
  },
  {
    id: "vl2_bass_subdominant",
    level: 2,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "D", "Eb", "F"],
    targets: ["lower"],
    voices: {
      upper: { clefId: "treble", bars: [vlBar([2, 3, 4, 2])] },
      lower: { clefId: "bass", bars: [vlBar([0, -2, -1, 0])] }
    },
    distractors: {
      lower: [
        [vlBar([0, 1, -1, 0])],
        [vlBar([0, -1, -2, 0])]
      ]
    }
  },

  // ── Stufe 3: Angesagte Außenstimme verfolgen (2 Takte, Dur & Moll, gleicher Rhythmus) ─
  {
    id: "vl3_major_phrase",
    level: 3,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "D", "F"],
    targets: ["upper", "lower"],
    voices: {
      upper: {
        clefId: "treble",
        bars: [
          vlBar([2, 3, 4, 2]),
          vlBar([3, 1, { d: 0, r: "h" }])
        ]
      },
      lower: {
        clefId: "bass",
        bars: [
          vlBar([0, 1, -1, 0]),
          vlBar([-2, -1, { d: 0, r: "h" }])
        ]
      }
    },
    distractors: {
      upper: [
        [vlBar([2, 4, 3, 2]), vlBar([1, 2, { d: 0, r: "h" }])],
        [vlBar([2, 3, 4, 5]), vlBar([4, 1, { d: 2, r: "h" }])]
      ],
      lower: [
        [vlBar([0, -1, -2, 0]), vlBar([1, -1, { d: 0, r: "h" }])],
        [vlBar([0, 2, 1, 0]), vlBar([-2, -3, { d: 0, r: "h" }])]
      ]
    }
  },
  {
    id: "vl3_major_cantabile",
    level: 3,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "D", "F"],
    targets: ["upper", "lower"],
    voices: {
      upper: {
        clefId: "treble",
        bars: [
          vlBar([4, 5, { d: 4, r: "h" }]),
          vlBar([3, 1, { d: 2, r: "h" }])
        ]
      },
      lower: {
        clefId: "bass",
        bars: [
          vlBar([0, 3, { d: 2, r: "h" }]),
          vlBar([1, -3, { d: 0, r: "h" }])
        ]
      }
    },
    distractors: {
      upper: [
        [vlBar([4, 3, { d: 4, r: "h" }]), vlBar([2, 1, { d: 2, r: "h" }])],
        [vlBar([4, 5, { d: 6, r: "h" }]), vlBar([4, 2, { d: 0, r: "h" }])]
      ],
      lower: [
        [vlBar([0, 2, { d: 1, r: "h" }]), vlBar([-2, -3, { d: 0, r: "h" }])],
        [vlBar([0, 3, { d: 4, r: "h" }]), vlBar([1, -1, { d: 0, r: "h" }])]
      ]
    }
  },
  {
    id: "vl3_minor_lament",
    level: 3,
    tonality: "minor",
    meterKey: "4/4",
    keys: ["A", "D", "E"],
    targets: ["upper", "lower"],
    voices: {
      upper: {
        clefId: "treble",
        bars: [
          vlBar([2, 3, 2, 0]),
          vlBar([1, { d: -1, alt: 1 }, { d: 0, r: "h" }])
        ]
      },
      lower: {
        clefId: "bass",
        bars: [
          vlBar([0, 1, 2, 3]),
          vlBar([1, 4, { d: 0, r: "h" }])
        ]
      }
    },
    distractors: {
      upper: [
        [vlBar([2, 1, 2, 3]), vlBar([2, { d: -1, alt: 1 }, { d: 0, r: "h" }])],
        [vlBar([2, 3, 4, 2]), vlBar([1, 2, { d: 0, r: "h" }])]
      ],
      lower: [
        [vlBar([0, 2, 1, 3]), vlBar([4, 2, { d: 0, r: "h" }])],
        [vlBar([0, 3, 2, 1]), vlBar([2, 4, { d: 0, r: "h" }])]
      ]
    }
  },
  {
    id: "vl3_minor_dance",
    level: 3,
    tonality: "minor",
    meterKey: "4/4",
    keys: ["A", "D"],
    targets: ["upper", "lower"],
    voices: {
      upper: {
        clefId: "treble",
        bars: [
          vlBar([4, 3, { d: 2, r: "h" }]),
          vlBar([3, 1, { d: 0, r: "h" }])
        ]
      },
      lower: {
        clefId: "bass",
        bars: [
          vlBar([0, 1, { d: 0, r: "h" }]),
          vlBar([3, { d: 4, r: "q" }, { d: 0, r: "h" }])
        ]
      }
    },
    distractors: {
      upper: [
        [vlBar([4, 2, { d: 3, r: "h" }]), vlBar([2, { d: -1, alt: 1 }, { d: 0, r: "h" }])],
        [vlBar([4, 5, { d: 4, r: "h" }]), vlBar([3, 2, { d: 0, r: "h" }])]
      ],
      lower: [
        [vlBar([0, 2, { d: 3, r: "h" }]), vlBar([1, 4, { d: 0, r: "h" }])],
        [vlBar([0, 3, { d: 2, r: "h" }]), vlBar([1, 4, { d: 0, r: "h" }])]
      ]
    }
  },

  // ── Stufe 4: Unabhängige Rhythmen (2 Takte, gehaltene Töne gegen Bewegung) ──────────
  {
    id: "vl4_hold_against_walk",
    level: 4,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "D", "F"],
    targets: ["upper", "lower"],
    voices: {
      upper: {
        clefId: "treble",
        bars: [
          vlBar([{ d: 4, r: "h" }, { d: 5, r: "q" }, { d: 4, r: "q" }]),
          vlBar([3, 2, { d: 1, r: "q" }, { d: 0, r: "q" }])
        ]
      },
      lower: {
        clefId: "bass",
        bars: [
          vlBar([0, 1, 2, 0]),
          vlBar([{ d: -2, r: "h" }, { d: -1, r: "q" }, { d: 0, r: "q" }])
        ]
      }
    },
    distractors: {
      upper: [
        [vlBar([{ d: 4, r: "h" }, { d: 3, r: "q" }, { d: 4, r: "q" }]), vlBar([5, 4, { d: 2, r: "q" }, { d: 0, r: "q" }])],
        [vlBar([{ d: 2, r: "h" }, { d: 4, r: "q" }, { d: 3, r: "q" }]), vlBar([2, 1, { d: 2, r: "q" }, { d: 0, r: "q" }])]
      ],
      lower: [
        [vlBar([0, 2, 1, 0]), vlBar([{ d: 1, r: "h" }, { d: -1, r: "q" }, { d: 0, r: "q" }])],
        [vlBar([0, -1, -2, 0]), vlBar([{ d: -3, r: "h" }, { d: -1, r: "q" }, { d: 0, r: "q" }])]
      ]
    }
  },
  {
    id: "vl4_dotted_dialogue",
    level: 4,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "D", "F"],
    targets: ["upper", "lower"],
    voices: {
      upper: {
        clefId: "treble",
        bars: [
          vlBar([2, 3, { d: 4, r: "e" }, { d: 5, r: "e" }, 4]),
          vlBar([{ d: 3, r: "dq" }, { d: 1, r: "e" }, { d: 2, r: "h" }])
        ]
      },
      lower: {
        clefId: "bass",
        bars: [
          vlBar([{ d: 0, r: "h" }, { d: -1, r: "h" }]),
          vlBar([1, -2, { d: 0, r: "h" }])
        ]
      }
    },
    distractors: {
      upper: [
        [vlBar([2, 4, { d: 3, r: "e" }, { d: 4, r: "e" }, 2]), vlBar([{ d: 1, r: "dq" }, { d: 3, r: "e" }, { d: 2, r: "h" }])],
        [vlBar([2, 1, { d: 2, r: "e" }, { d: 3, r: "e" }, 4]), vlBar([{ d: 4, r: "dq" }, { d: 3, r: "e" }, { d: 2, r: "h" }])]
      ],
      lower: [
        [vlBar([{ d: 0, r: "h" }, { d: 1, r: "h" }]), vlBar([2, -1, { d: 0, r: "h" }])],
        [vlBar([{ d: 0, r: "h" }, { d: -2, r: "h" }]), vlBar([-1, -3, { d: 0, r: "h" }])]
      ]
    }
  },
  {
    id: "vl4_minor_tie_motion",
    level: 4,
    tonality: "minor",
    meterKey: "4/4",
    keys: ["A", "D"],
    targets: ["upper", "lower"],
    voices: {
      upper: {
        clefId: "treble",
        bars: [
          vlBar([{ d: 4, r: "q" }, { d: 3, r: "q", tie: true }, { d: 3, r: "q" }, { d: 2, r: "q" }]),
          vlBar([1, { d: -1, alt: 1 }, { d: 0, r: "h" }])
        ]
      },
      lower: {
        clefId: "bass",
        bars: [
          vlBar([{ d: 0, r: "h" }, { d: 1, r: "q" }, { d: 0, r: "q" }]),
          vlBar([{ d: 3, r: "q" }, { d: 4, r: "q" }, { d: 0, r: "h" }])
        ]
      }
    },
    distractors: {
      upper: [
        [vlBar([{ d: 4, r: "q" }, { d: 5, r: "q", tie: true }, { d: 5, r: "q" }, { d: 4, r: "q" }]), vlBar([2, { d: -1, alt: 1 }, { d: 0, r: "h" }])],
        [vlBar([{ d: 2, r: "q" }, { d: 3, r: "q", tie: true }, { d: 3, r: "q" }, { d: 1, r: "q" }]), vlBar([2, { d: -1, alt: 1 }, { d: 0, r: "h" }])]
      ],
      lower: [
        [vlBar([{ d: 0, r: "h" }, { d: 3, r: "q" }, { d: 2, r: "q" }]), vlBar([{ d: 1, r: "q" }, { d: 4, r: "q" }, { d: 0, r: "h" }])],
        [vlBar([{ d: 0, r: "h" }, { d: 2, r: "q" }, { d: 3, r: "q" }]), vlBar([{ d: 4, r: "q" }, { d: 2, r: "q" }, { d: 0, r: "h" }])]
      ]
    }
  },
  {
    id: "vl4_minor_poly",
    level: 4,
    tonality: "minor",
    meterKey: "4/4",
    keys: ["A", "D"],
    targets: ["upper", "lower"],
    voices: {
      upper: {
        clefId: "treble",
        bars: [
          vlBar([{ d: 2, r: "dh" }, { d: 3, r: "q" }]),
          vlBar([2, { d: 1, r: "e" }, { d: -1, r: "e", alt: 1 }, { d: 0, r: "h" }])
        ]
      },
      lower: {
        clefId: "bass",
        bars: [
          vlBar([0, 2, 0, 1]),
          vlBar([{ d: 3, r: "h" }, { d: 0, r: "h" }])
        ]
      }
    },
    distractors: {
      upper: [
        [vlBar([{ d: 2, r: "dh" }, { d: 1, r: "q" }]), vlBar([0, { d: 1, r: "e" }, { d: 2, r: "e" }, { d: 0, r: "h" }])],
        [vlBar([{ d: 4, r: "dh" }, { d: 3, r: "q" }]), vlBar([2, { d: 3, r: "e" }, { d: 1, r: "e" }, { d: 0, r: "h" }])]
      ],
      lower: [
        [vlBar([0, 3, 2, 1]), vlBar([{ d: 4, r: "h" }, { d: 0, r: "h" }])],
        [vlBar([0, 1, 2, 3]), vlBar([{ d: 4, r: "h" }, { d: 0, r: "h" }])]
      ]
    }
  },

  // ── Stufe 5: Mittelstimme erkennen (dreistimmiger Satz ohne Stimmkreuzung) ───────────
  {
    id: "vl5_triad_cadence",
    level: 5,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "D", "F"],
    targets: ["middle"],
    voices: {
      upper: { clefId: "treble", bars: [vlBar([7, 8, 6, 7])] },
      middle: { clefId: "treble", bars: [vlBar([2, 3, 4, 2])] },
      lower: { clefId: "bass", bars: [vlBar([0, -2, -3, 0])] }
    },
    distractors: {
      middle: [
        [vlBar([2, 1, 4, 2])],
        [vlBar([4, 3, 2, 4])]
      ]
    }
  },
  {
    id: "vl5_choral_step",
    level: 5,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "D", "F"],
    targets: ["middle"],
    voices: {
      upper: { clefId: "treble", bars: [vlBar([9, 8, 8, 7])] },
      middle: { clefId: "treble", bars: [vlBar([4, 5, 4, 2])] },
      lower: { clefId: "bass", bars: [vlBar([0, 3, -3, 0])] }
    },
    distractors: {
      middle: [
        [vlBar([4, 3, 2, 4])],
        [vlBar([4, 5, 6, 4])]
      ]
    }
  },
  {
    id: "vl5_two_bar_major",
    level: 5,
    tonality: "major",
    meterKey: "4/4",
    keys: ["C", "D", "F"],
    targets: ["middle"],
    voices: {
      upper: {
        clefId: "treble",
        bars: [
          vlBar([7, 8, { d: 7, r: "h" }]),
          vlBar([8, 6, { d: 7, r: "h" }])
        ]
      },
      middle: {
        clefId: "treble",
        bars: [
          vlBar([2, 3, { d: 4, r: "h" }]),
          vlBar([3, 4, { d: 2, r: "h" }])
        ]
      },
      lower: {
        clefId: "bass",
        bars: [
          vlBar([0, -2, { d: 0, r: "h" }]),
          vlBar([3, -3, { d: 0, r: "h" }])
        ]
      }
    },
    distractors: {
      middle: [
        [vlBar([2, 4, { d: 3, r: "h" }]), vlBar([1, 4, { d: 2, r: "h" }])],
        [vlBar([4, 3, { d: 2, r: "h" }]), vlBar([3, 1, { d: 2, r: "h" }])]
      ]
    }
  },
  {
    id: "vl5_minor_chorale",
    level: 5,
    tonality: "minor",
    meterKey: "4/4",
    keys: ["A", "D"],
    targets: ["middle"],
    voices: {
      upper: {
        clefId: "treble",
        bars: [
          vlBar([4, 5, { d: 4, r: "h" }]),
          vlBar([5, 4, { d: 2, r: "h" }])
        ]
      },
      middle: {
        clefId: "treble",
        bars: [
          vlBar([0, 0, { d: -1, r: "h", alt: 1 }]),
          vlBar([0, { d: -1, alt: 1 }, { d: 0, r: "h" }])
        ]
      },
      lower: {
        clefId: "bass",
        bars: [
          vlBar([0, 3, { d: 4, r: "h" }]),
          vlBar([3, 4, { d: 0, r: "h" }])
        ]
      }
    },
    distractors: {
      middle: [
        [vlBar([0, 1, { d: 2, r: "h" }]), vlBar([1, { d: -1, alt: 1 }, { d: 0, r: "h" }])],
        [vlBar([0, -2, { d: -1, r: "h", alt: 1 }]), vlBar([1, 2, { d: 0, r: "h" }])]
      ]
    }
  }
]);

const VOICE_LISTENING_CHOICE_LETTERS = Object.freeze(["A", "B", "C"]);
let voiceListeningKeyboardBound = false;

function clampVoiceListeningLevel(level) {
  const n = parseInt(level, 10) || 1;
  return Math.max(1, Math.min(VOICE_LISTENING_MAX_LEVEL, n));
}

function getVoiceListeningLevelLabel(level) {
  const lvl = clampVoiceListeningLevel(level);
  const labels = {
    1: tr("Oberstimme erkennen", "Recognize upper voice"),
    2: tr("Unterstimme erkennen", "Recognize lower voice"),
    3: tr("Außenstimmen (2 Takte)", "Outer voices (2 bars)"),
    4: tr("Unabhängige Rhythmen", "Independent rhythms"),
    5: tr("Mittelstimme (3-stimmig)", "Middle voice (3-part)")
  };
  return labels[lvl];
}

function getVoiceListeningLevelDesc(level) {
  const lvl = clampVoiceListeningLevel(level);
  const descs = {
    1: tr("Ein Takt in Dur (4 Viertel) – obere Linie im Violinschlüssel heraushören", "One bar in major (4 quarters) — spot the upper line in treble clef"),
    2: tr("Ein Takt in Dur (4 Viertel) – untere Linie im Bassschlüssel verfolgen", "One bar in major (4 quarters) — follow the lower line in bass clef"),
    3: tr("Zwei Takte in Dur oder Moll – angesagte Ober- oder Unterstimme erkennen", "Two bars in major or minor — follow the announced upper or lower voice"),
    4: tr("Zwei Takte mit gehaltenen Tönen gegen Bewegung in Dur und Moll", "Two bars with sustained notes against moving lines in major and minor"),
    5: tr("Dreistimmiger Satz ohne Stimmkreuzung – innere Linie heraushören", "Three-part texture without voice crossing — spot the middle line")
  };
  return descs[lvl];
}

function getVoiceListeningVoiceName(voiceId) {
  if (voiceId === "upper") return tr("Oberstimme", "Upper voice");
  if (voiceId === "middle") return tr("Mittelstimme", "Middle voice");
  return tr("Unterstimme", "Lower voice");
}

function getVoiceListeningPromptText(targetVoiceId) {
  if (targetVoiceId === "upper") return tr("Welche Oberstimme erklingt?", "Which upper voice is playing?");
  if (targetVoiceId === "middle") return tr("Welche Mittelstimme erklingt?", "Which middle voice is playing?");
  return tr("Welche Unterstimme erklingt?", "Which lower voice is playing?");
}

function getVoiceListeningRootMidi(keyCode, clefId) {
  const entry = VOICE_LISTENING_KEY_ROOTS[keyCode];
  if (!entry) throw new RangeError(`Unsupported voice-listening key: ${keyCode}`);
  return clefId === "bass" ? entry.bass : entry.treble;
}

// Rechnet eine diatonische Notenvorlage in das konkrete Notenereignis für Tonart und Schlüssel um.
function realizeVoiceListeningEvent(item, { keyCode, tonality, clefId, notationKey }) {
  const rhythm = VOICE_LISTENING_RHYTHM[item.r || "q"];
  if (!rhythm) throw new RangeError(`Unsupported rhythm token: ${item.r}`);
  const scale = VOICE_LISTENING_SCALES[tonality];
  const rootMidi = getVoiceListeningRootMidi(keyCode, clefId);
  const octShift = Math.floor(item.d / 7);
  const degreeIdx = ((item.d % 7) + 7) % 7;
  const midi = rootMidi + octShift * 12 + scale[degreeIdx] + (item.alt || 0);
  const spelled = spellMelodyPitch(midi, degreeIdx, notationKey, clefId);
  return {
    kind: "note",
    base: rhythm.base,
    dotted: rhythm.dotted,
    ticks: rhythm.ticks,
    staffStep: spelled.staffStep,
    accidental: spelled.accidental,
    tiedToNext: Boolean(item.tie)
  };
}

function realizeVoiceListeningBars(templateBars, ctx) {
  return templateBars.map(bar => bar.map(item => realizeVoiceListeningEvent(item, ctx)));
}

function realizeVoiceListeningScore(template, keyCode) {
  const tonality = template.tonality;
  const notationKey = getMelodyNotationKey({ keyCode, tonality });
  const voices = {};
  for (const [voiceId, spec] of Object.entries(template.voices)) {
    voices[voiceId] = {
      clefId: spec.clefId,
      bars: realizeVoiceListeningBars(spec.bars, {
        keyCode,
        tonality,
        clefId: spec.clefId,
        notationKey
      })
    };
  }
  return createVoiceDictationScore(voices, {
    keyCode,
    tonality,
    meterKey: template.meterKey || "4/4"
  });
}

function getVoiceListeningMidiSignature(score, clefId, bars) {
  return bars.flatMap((bar, barIdx) => {
    const resolved = resolveMelodyDictationBar(score.keySig, bar, { clefId, draftMode: false });
    const offset = barIdx * score.barTicks;
    return melodyBarToSoundSpans(resolved).spans.map(s => `${offset + s.start}:${offset + s.end}:${s.midi}`);
  }).join("|");
}

// Prüft alle musikalischen und pädagogischen Anforderungen für eine Vorlage in einer Tonart.
function validateVoiceListeningTemplate(template, keyCode, targetVoiceId) {
  const issues = [];
  const score = realizeVoiceListeningScore(template, keyCode);
  const voiceIds = Object.keys(score.voices);
  const spansByVoice = {};

  // 1. Tonumfang, Hilfslinien und singbare Sprünge pro Stimme prüfen
  for (const id of voiceIds) {
    const { clefId, bars } = score.voices[id];
    const spans = getVoiceDictationSpans(score, id);
    spansByVoice[id] = spans;
    bars.forEach((bar, barIdx) => {
      const resolved = resolveMelodyDictationBar(score.keySig, bar, { clefId, draftMode: false });
      resolved.forEach((ev, evIdx) => {
        const step = ev.note.staffStep;
        if (step < -3 || step > 11) {
          issues.push(`${template.id}/${keyCode}/${id} b${barIdx}n${evIdx}: staffStep ${step} out of range`);
        }
      });
    });
    for (let i = 1; i < spans.length; i++) {
      const leap = Math.abs(spans[i].midi - spans[i - 1].midi);
      if (leap > 12 || leap === 6) {
        issues.push(`${template.id}/${keyCode}/${id}: unsingable leap ${leap} semitones at span ${i}`);
      }
    }
  }

  // 2. Stimmkreuzungen, Abstand und offene Quint-/Oktavparallelen zwischen Außenstimmen prüfen
  const totalTicks = score.barCount * score.barTicks;
  const order = voiceIds.includes("middle") ? ["lower", "middle", "upper"] : ["lower", "upper"];
  const noteAt = (id, tick) => spansByVoice[id].find(s => tick >= s.start && tick < s.end) || null;
  let prevOuter = null;
  for (let tick = 0; tick < totalTicks; tick += 3) {
    const sounding = order.map(id => ({ id, span: noteAt(id, tick) }));
    if (sounding.some(entry => !entry.span)) continue;
    for (let i = 0; i < sounding.length - 1; i++) {
      if (sounding[i].span.midi >= sounding[i + 1].span.midi) {
        issues.push(`${template.id}/${keyCode} @${tick}: voice crossing ${sounding[i].id}(${sounding[i].span.midi}) >= ${sounding[i + 1].id}(${sounding[i + 1].span.midi})`);
      }
    }
    const lowMidi = sounding[0].span.midi;
    const highMidi = sounding[sounding.length - 1].span.midi;
    if (highMidi - lowMidi < 3 || highMidi - lowMidi > 31) {
      issues.push(`${template.id}/${keyCode} @${tick}: outer spacing ${highMidi - lowMidi} out of bounds`);
    }
    const isOnset = sounding[0].span.start === tick || sounding[sounding.length - 1].span.start === tick;
    if (isOnset) {
      if (prevOuter && (prevOuter.low !== lowMidi && prevOuter.high !== highMidi)) {
        const dLow = lowMidi - prevOuter.low;
        const dHigh = highMidi - prevOuter.high;
        const prevIv = (prevOuter.high - prevOuter.low) % 12;
        const curIv = (highMidi - lowMidi) % 12;
        if (Math.sign(dLow) === Math.sign(dHigh) && prevIv === curIv && (curIv === 0 || curIv === 7)) {
          issues.push(`${template.id}/${keyCode} @${tick}: parallel ${curIv === 0 ? "octaves" : "fifths"}`);
        }
      }
      prevOuter = { low: lowMidi, high: highMidi };
    }
  }

  // 3. Alternativen auf gleichen Rhythmus, lesbaren Umfang und eindeutige Lösung prüfen
  const targetVoice = score.voices[targetVoiceId];
  const rawDistractors = template.distractors?.[targetVoiceId] || [];
  if (rawDistractors.length !== 2) {
    issues.push(`${template.id}/${keyCode}/${targetVoiceId}: expected 2 distractors, got ${rawDistractors.length}`);
    return issues;
  }
  const notationKey = getMelodyNotationKey({ keyCode, tonality: template.tonality });
  const targetSig = getVoiceListeningMidiSignature(score, targetVoice.clefId, targetVoice.bars);
  const targetRhythmSig = targetVoice.bars.map(b => b.map(e => `${e.ticks}:${e.tiedToNext ? 1 : 0}`).join(",")).join("/");
  const seenSigs = new Set([targetSig]);

  rawDistractors.forEach((rawBars, idx) => {
    const realized = realizeVoiceListeningBars(rawBars, {
      keyCode,
      tonality: template.tonality,
      clefId: targetVoice.clefId,
      notationKey
    });
    const rhythmSig = realized.map(b => b.map(e => `${e.ticks}:${e.tiedToNext ? 1 : 0}`).join(",")).join("/");
    if (rhythmSig !== targetRhythmSig) {
      issues.push(`${template.id}/${keyCode}/${targetVoiceId} distractor ${idx}: rhythm mismatch`);
    }
    realized.forEach((bar, barIdx) => {
      if (getRhythmBarTotalTicks(bar) !== score.barTicks) {
        issues.push(`${template.id}/${keyCode}/${targetVoiceId} distractor ${idx} b${barIdx}: invalid bar length`);
      }
      const resolved = resolveMelodyDictationBar(score.keySig, bar, { clefId: targetVoice.clefId, draftMode: false });
      resolved.forEach((ev, evIdx) => {
        if (ev.note.staffStep < -3 || ev.note.staffStep > 11) {
          issues.push(`${template.id}/${keyCode}/${targetVoiceId} distractor ${idx} b${barIdx}n${evIdx}: staffStep ${ev.note.staffStep} out of range`);
        }
      });
    });
    const sig = getVoiceListeningMidiSignature(score, targetVoice.clefId, realized);
    if (seenSigs.has(sig)) {
      issues.push(`${template.id}/${keyCode}/${targetVoiceId} distractor ${idx}: duplicate pitch contour`);
    }
    seenSigs.add(sig);
  });

  return issues;
}

function getVoiceListeningTemplatesForLevel(level) {
  const lvl = clampVoiceListeningLevel(level);
  return VOICE_LISTENING_TEMPLATES.filter(tpl => tpl.level === lvl);
}

function getVoiceListeningReviewPool(level) {
  const pool = [];
  for (const tpl of getVoiceListeningTemplatesForLevel(level)) {
    for (const targetVoiceId of tpl.targets) {
      pool.push(`${tpl.id}:${targetVoiceId}`);
    }
  }
  return pool;
}

function shuffleVoiceListeningArray(items) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildVoiceListeningExerciseFromSpec(template, keyCode, targetVoiceId, { shuffle = true } = {}) {
  const score = realizeVoiceListeningScore(template, keyCode);
  const targetVoice = score.voices[targetVoiceId];
  const notationKey = getMelodyNotationKey({ keyCode, tonality: template.tonality });
  const keyName = getKeyDisplayName(keyCode, template.tonality);

  const rawOptions = [
    { isTarget: true, bars: cloneMelodyDictBars(targetVoice.bars) },
    ...(template.distractors[targetVoiceId] || []).map(bars => ({
      isTarget: false,
      bars: realizeVoiceListeningBars(bars, {
        keyCode,
        tonality: template.tonality,
        clefId: targetVoice.clefId,
        notationKey
      })
    }))
  ];
  const ordered = shuffle ? shuffleVoiceListeningArray(rawOptions) : rawOptions;
  const optionEntries = ordered.map((opt, idx) => ({
    key: `opt-${idx}`,
    letter: VOICE_LISTENING_CHOICE_LETTERS[idx],
    clefId: targetVoice.clefId,
    bars: opt.bars,
    isTarget: opt.isTarget
  }));
  const targetEntry = optionEntries.find(o => o.isTarget);
  const voiceName = getVoiceListeningVoiceName(targetVoiceId);

  return {
    type: VOICE_LISTENING_MODE_ID,
    level: template.level,
    templateId: template.id,
    keyCode,
    tonality: template.tonality,
    keyName,
    keySignatureId: score.keySig,
    meterKey: score.meterKey,
    targetVoiceId,
    targetClefId: targetVoice.clefId,
    voiceOrder: Object.keys(score.voices),
    score,
    options: optionEntries.map(({ key, letter, clefId, bars }) => ({ key, letter, clefId, bars })),
    choices: optionEntries.map(o => o.key),
    correctOptionKey: targetEntry.key,
    targetItem: {
      key: targetEntry.key,
      symbol: targetEntry.letter,
      roman: targetEntry.letter,
      short: voiceName,
      label: `${voiceName} · ${targetEntry.letter}`
    },
    reviewScope: VOICE_LISTENING_MODE_ID,
    reviewKey: `${template.id}:${targetVoiceId}`,
    bars: [],
    wrongChoiceKeys: [],
    usedVoiceHelp: false,
    hadWrongAttempt: false,
    activePlaybackView: "full",
    mixWarning: null,
    isSolved: false
  };
}

function generateVoiceListeningExercise() {
  const level = clampVoiceListeningLevel(getExerciseModeCurrentLevel(VOICE_LISTENING_MODE_ID));
  const pool = getVoiceListeningReviewPool(level);
  const last = getLastTargetKeyForType(VOICE_LISTENING_MODE_ID);
  const pickedKey = state.exam?.active
    ? pool[Math.floor(Math.random() * pool.length)]
    : pickTargetKeyWithSessionReview(VOICE_LISTENING_MODE_ID, pool, last);
  const [templateId, targetVoiceId] = String(pickedKey || pool[0]).split(":");
  const template = VOICE_LISTENING_TEMPLATES.find(t => t.id === templateId) || getVoiceListeningTemplatesForLevel(level)[0];
  const keyCode = template.keys[Math.floor(Math.random() * template.keys.length)];
  const voiceId = template.targets.includes(targetVoiceId) ? targetVoiceId : template.targets[0];
  return buildVoiceListeningExerciseFromSpec(template, keyCode, voiceId, { shuffle: true });
}

// Baut ein kompaktes, spoilerfreies SVG-Notenbeispiel für eine Auswahlkarte (1 oder 2 Takte).
function buildVoiceListeningChoiceSVG(option, score, labelText) {
  const clefId = option.clefId || "treble";
  const count = option.bars.length;
  const resolvedBars = option.bars.map(bar => resolveMelodyDictationBar(score.keySig, bar, { clefId, draftMode: false }));
  const sigItems = getNotationKeySignatureSteps(clefId, score.keySig);
  const startX = 6;
  const sigPitch = sigItems.length > 3 ? 9.2 : 10.2;
  const sigStartX = startX + 43;
  const sigHtml = sigItems.map((ks, i) =>
    getNotationAccidentalGlyphSVG(ks.accidental, sigStartX + i * sigPitch, notationStepToY(ks.staffStep), 0.86)
  ).join("");
  const sigRight = sigItems.length ? sigStartX + (sigItems.length - 1) * sigPitch + 8 : startX + 39;
  const timeX = sigRight + 10;
  const [meterTop, meterBottom] = String(score.meterKey || "4/4").split("/");
  const headerW = timeX + 16;
  const barW = count === 1 ? 176 : 148;
  const width = headerW + count * barW + 8;
  const endX = width - 5;

  const staffLines = [0, 2, 4, 6, 8].map(st => {
    const ly = notationStepToY(st);
    return `<line class="notation-staff-line" x1="${startX}" y1="${ly}" x2="${endX}" y2="${ly}"/>`;
  }).join("");

  const timeHtml = `<g class="melody-time-sig" font-family="'Lauscher Sans', sans-serif" font-weight="700" font-size="20" text-anchor="middle" fill="currentColor">
    <text x="${timeX}" y="83.5">${escapeHtml(meterTop || "4")}</text>
    <text x="${timeX}" y="107.5">${escapeHtml(meterBottom || "4")}</text>
  </g>`;

  const barParts = [];
  for (let b = 0; b < count; b++) {
    const bx = headerW + b * barW;
    const barEndX = bx + barW;
    if (b === count - 1) {
      barParts.push(`<line x1="${(barEndX - 5).toFixed(1)}" y1="64" x2="${(barEndX - 5).toFixed(1)}" y2="112" stroke="currentColor" stroke-width="1.3"/>`);
      barParts.push(`<line x1="${(barEndX - 1.5).toFixed(1)}" y1="64" x2="${(barEndX - 1.5).toFixed(1)}" y2="112" stroke="currentColor" stroke-width="3.2"/>`);
    } else {
      barParts.push(`<line class="melody-barline" x1="${barEndX.toFixed(1)}" y1="64" x2="${barEndX.toFixed(1)}" y2="112" stroke="currentColor" stroke-width="1.4"/>`);
    }
    barParts.push(buildMelodyDictationBarSvg(resolvedBars[b], {
      ticksPerBeat: score.ticksPerBeat,
      barTicks: score.barTicks,
      xStart: bx + 15,
      xEnd: bx + barW - (b === count - 1 ? 16 : 11),
      clefId,
      barIdx: b,
      interactive: false
    }));
  }

  return `<svg class="voice-listening-staff-svg" viewBox="0 34 ${width} 112" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(labelText)}" dir="ltr">
    ${staffLines}
    ${getNotationClefGlyphSVG(clefId, startX + 8, 1, 1)}
    ${sigHtml ? `<g class="notation-keysig-layer">${sigHtml}</g>` : ""}
    ${timeHtml}
    ${barParts.join("")}
  </svg>`;
}

function getVoiceListeningBpm() {
  const raw = Number(state.activeBpm || state.settings?.bpm || VOICE_LISTENING_DEFAULT_BPM);
  return Number.isFinite(raw) && raw >= 40 && raw <= 180 ? raw : VOICE_LISTENING_DEFAULT_BPM;
}

function setVoiceListeningStageText(sub, main, fn) {
  const subEl = document.getElementById("stageSubtext");
  const mainEl = document.getElementById("stageMainText");
  const fnEl = document.getElementById("stageFunctionText");
  if (subEl) subEl.textContent = sub;
  if (mainEl) mainEl.textContent = main;
  if (fnEl) fnEl.textContent = fn;
}

function handleVoiceListeningPlaybackStatus(ex, status, isSolo) {
  if (!ex) return;
  if (status === "needs-chord-stem" || status === "muted") {
    ex.mixWarning = status;
    setCentralStageMode("stage-wrong");
    updateStageMascot("thinking");
    if (status === "needs-chord-stem") {
      setVoiceListeningStageText(
        tr("INSTRUMENT WÄHLEN", "CHOOSE INSTRUMENT"),
        tr("Nur Bass aktiv", "Bass only active"),
        tr(
          "Schalte im Mixer Klavier, Gitarre oder Streicher hinzu, um alle Stimmen zu hören.",
          "Enable piano, guitar, or strings in the mixer to hear all voices."
        )
      );
      announceForScreenReader(tr(
        "Im Mixer ist nur der Bass aktiv. Bitte ein Akkordinstrument dazuschalten.",
        "Only bass is active in the mixer. Please enable a chord instrument."
      ));
    } else {
      setVoiceListeningStageText(
        tr("TON STUMM", "AUDIO MUTED"),
        tr("Lautstärke ist aus", "Volume is muted"),
        tr(
          "Schalte den Ton im Mixer wieder ein, um den Satz zu hören.",
          "Unmute audio in the mixer to hear the passage."
        )
      );
      announceForScreenReader(tr("Der Ton ist stummgeschaltet.", "Audio is muted."));
    }
    renderVoiceListeningModulePanel(ex);
    if (typeof queueFitExerciseLayout === "function") queueFitExerciseLayout(false);
    return;
  }

  ex.mixWarning = null;
  ex.activePlaybackView = isSolo ? "solo" : "full";
  setCentralStageMode("stage-playing");
  updateStageMascot("listening");
  const voiceName = getVoiceListeningVoiceName(ex.targetVoiceId);
  if (isSolo) {
    setVoiceListeningStageText(
      ex.isSolved ? tr("EINZELSTIMME", "ISOLATED VOICE") : tr("HILFE · EINZELSTIMME", "HELP · ISOLATED VOICE"),
      voiceName,
      ex.isSolved
        ? tr("Zum Vergleich kannst du wieder zum ganzen Satz wechseln.", "Switch back to the full texture to compare.")
        : tr("Zielstimme allein (zählt nicht als ungestützter Ersttreffer).", "Target voice alone (no unassisted first-try credit).")
    );
  } else {
    setVoiceListeningStageText(
      tr("GANZER SATZ", "FULL TEXTURE"),
      ex.isSolved ? `${voiceName} · ${ex.targetItem.symbol}` : `${tr("Gesucht", "Target", { ja: "出題", ko: "문제", hu: "Keresett" })}: ${voiceName}`,
      ex.isSolved
        ? tr("Verfolge die Zielstimme jetzt im Gesamtklang.", "Now follow the target voice inside the full texture.")
        : `${ex.keyName} · ${getVoiceListeningPromptText(ex.targetVoiceId)}`
    );
  }
  renderVoiceListeningModulePanel(ex);
}

function playVoiceListeningPassage(ex = state.currentExercise, { solo = false, asHelp = false } = {}) {
  if (!ex || ex.type !== VOICE_LISTENING_MODE_ID) return "ignored";
  if (solo && asHelp && !ex.isSolved) {
    ex.usedVoiceHelp = true;
    resetExerciseStreakOnAttempt(ex);
  }
  const bpm = getVoiceListeningBpm();
  const status = playVoiceDictation(ex.score, bpm, {
    voiceIds: solo ? [ex.targetVoiceId] : null,
    onEnded() {
      if (state.currentExercise !== ex) return;
      if (typeof isExerciseTutorialRunning === "function" && isExerciseTutorialRunning()) {
        onExerciseTutorialPlaybackEnded(ex);
      }
      renderVoiceListeningModulePanel(ex);
    }
  });
  handleVoiceListeningPlaybackStatus(ex, status, solo);
  syncVoiceListeningActionButtons(ex);
  return status;
}

function playVoiceListeningCompare(ex, diag, side) {
  if (!ex || ex.type !== VOICE_LISTENING_MODE_ID) return;
  if (side === "chosen") {
    const opt = ex.options.find(o => o.key === diag?.chosen?.key);
    if (!opt) return;
    const tempVoices = {
      preview: { clefId: opt.clefId, bars: opt.bars },
      silent: { clefId: opt.clefId, bars: opt.bars }
    };
    const tempScore = createVoiceDictationScore(tempVoices, {
      keyCode: ex.keyCode,
      tonality: ex.tonality,
      meterKey: ex.meterKey
    });
    playVoiceDictation(tempScore, getVoiceListeningBpm(), { voiceIds: ["preview"] });
    return;
  }
  playVoiceDictation(ex.score, getVoiceListeningBpm());
}

function playVoiceListeningTonic(ex = state.currentExercise) {
  if (!ex || ex.type !== VOICE_LISTENING_MODE_ID) return "ignored";
  stopPlayback({ preserveStage: true });
  prepareAudioNonBlocking();
  const mix = audioEngine.getVoiceDictationMixStatus();
  if (state.master.muted || !state.master.volume) {
    handleVoiceListeningPlaybackStatus(ex, "muted", false);
    return "muted";
  }
  if (mix !== "ready") {
    handleVoiceListeningPlaybackStatus(ex, mix, false);
    return mix;
  }
  const rootMidi = getVoiceListeningRootMidi(ex.keyCode, ex.targetClefId);
  audioEngine.playStep([midiToNote(rootMidi)], 1.0, null, "melody-note", { exactVoices: true, guitarVoicing: false });
  return "playing";
}

function syncVoiceListeningActionButtons(ex = state.currentExercise) {
  if (!ex || ex.type !== VOICE_LISTENING_MODE_ID) return;
  const tonicRefBtn = document.getElementById("tonicRefBtn");
  const tonicRefLabel = document.getElementById("tonicRefLabel");
  if (tonicRefLabel) tonicRefLabel.textContent = tr("Tonika", "Tonic");
  if (tonicRefBtn) {
    tonicRefBtn.classList.remove("hidden");
    tonicRefBtn.title = `${tr("Grundton anhören", "Hear tonic")} · ${ex.keyName}`;
  }
  const repeatBtn = document.getElementById("repeatToneBtn");
  if (repeatBtn) {
    repeatBtn.classList.remove("hidden");
    const span = repeatBtn.querySelector("span");
    if (ex.isSolved) {
      if (span) span.textContent = tr("Zielstimme", "Target voice");
      repeatBtn.title = tr("Zielstimme allein zum Vergleich anhören", "Hear the target voice alone to compare");
      repeatBtn.classList.remove("is-help-used");
    } else {
      if (span) span.textContent = tr("Hilfe: Stimme", "Help: Voice");
      repeatBtn.title = tr("Hilfe: Zielstimme einzeln anhören (zählt dann nicht als Ersttreffer)", "Help: hear the target voice alone (disables first-try credit)");
      repeatBtn.classList.toggle("is-help-used", Boolean(ex.usedVoiceHelp));
    }
  }
}

function renderVoiceListeningModulePanel(ex = state.currentExercise) {
  const barsGrid = document.getElementById("barsGrid");
  if (!barsGrid || !ex || ex.type !== VOICE_LISTENING_MODE_ID) return;

  const order = ex.voiceOrder.includes("middle")
    ? ["upper", "middle", "lower"]
    : ["upper", "lower"];

  const lanesHtml = order.map(id => {
    const isTarget = id === ex.targetVoiceId;
    const clefLabel = getLocalizedNotationClefName(ex.score.voices[id].clefId);
    const roleTag = isTarget ? tr("gesucht", "target") : "";
    return `<div class="vl-lane${isTarget ? " is-target" : ""}">
      <span class="vl-lane-dot" aria-hidden="true"></span>
      <span class="vl-lane-name">${escapeHtml(getVoiceListeningVoiceName(id))}</span>
      <span class="vl-lane-meta"><span class="vl-lane-clef">${escapeHtml(clefLabel)}${roleTag ? " · " : ""}</span>${escapeHtml(roleTag)}</span>
    </div>`;
  }).join("");

  let actionHtml = "";
  if (ex.mixWarning === "needs-chord-stem" || ex.mixWarning === "muted") {
    actionHtml = `<div class="vl-action-row">
      <button type="button" class="vl-inline-btn is-warn" data-vl-action="open-mixer">${escapeHtml(tr("Mixer öffnen", "Open mixer"))}</button>
    </div>`;
  } else if (ex.isSolved) {
    actionHtml = `<div class="vl-action-row" role="group" aria-label="${escapeHtml(tr("Vergleich abspielen", "Compare playback"))}">
      <button type="button" class="vl-inline-btn${ex.activePlaybackView === "full" ? " is-active" : ""}" data-vl-action="play-full" aria-pressed="${ex.activePlaybackView === "full" ? "true" : "false"}">${escapeHtml(tr("Ganzer Satz", "Full texture"))}</button>
      <button type="button" class="vl-inline-btn${ex.activePlaybackView === "solo" ? " is-active" : ""}" data-vl-action="play-solo" aria-pressed="${ex.activePlaybackView === "solo" ? "true" : "false"}">${escapeHtml(tr("Nur Zielstimme", "Target voice only"))}</button>
    </div>`;
  }

  barsGrid.className = "bars-grid voice-listening-bars";
  barsGrid.innerHTML = `<div class="voice-listening-panel">
    <div class="vl-lanes">${lanesHtml}</div>
    ${actionHtml}
  </div>`;

  barsGrid.querySelector('[data-vl-action="open-mixer"]')?.addEventListener("click", () => {
    openMixerModal();
  });
  barsGrid.querySelector('[data-vl-action="play-full"]')?.addEventListener("click", () => {
    playVoiceListeningPassage(ex, { solo: false, asHelp: false });
  });
  barsGrid.querySelector('[data-vl-action="play-solo"]')?.addEventListener("click", () => {
    playVoiceListeningPassage(ex, { solo: true, asHelp: false });
  });
}

function renderVoiceListeningControls({ ex = state.currentExercise, btnGrid = document.getElementById("degreeButtonsGrid") } = {}) {
  if (!ex || ex.type !== VOICE_LISTENING_MODE_ID || !btnGrid) return;
  // Bis zur nächsten Aufgabe hält der Antwortbereich selbst den Fokus: Auf der nächsten Karte würde ein gehaltenes Enter
  // gleich als Antwort zählen (wie in js/jazz-phrases.js)
  resetExerciseButtonsGridClasses(btnGrid, { focusable: true });
  const restoreFocus = rememberControlFocus(btnGrid, { fallback: ["#degreeButtonsGrid"] });
  btnGrid.classList.add("voice-listening-grid");
  btnGrid.innerHTML = "";

  ex.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "vl-choice-btn";
    btn.dataset.choiceKey = opt.key;
    btn.dataset.choiceIndex = String(idx + 1);
    const isWrong = ex.wrongChoiceKeys.includes(opt.key);
    const isRevealedCorrect = ex.isSolved && opt.key === ex.correctOptionKey;
    if (isWrong) btn.classList.add("btn-wrong");
    if (isRevealedCorrect) btn.classList.add("btn-correct");
    if (ex.isSolved || isWrong) btn.disabled = true;

    const ariaLabel = tf("Auswahl {letter}", "Choice {letter}", { letter: opt.letter });
    btn.setAttribute("aria-label", formatEntryStatusLabel(ariaLabel, isWrong ? "wrong" : isRevealedCorrect ? "correct" : ""));

    const badge = document.createElement("span");
    badge.className = "vl-choice-badge";
    badge.textContent = opt.letter;
    badge.setAttribute("aria-hidden", "true");

    const staffWrap = document.createElement("span");
    staffWrap.className = "vl-choice-staff";
    staffWrap.dir = "ltr";
    staffWrap.innerHTML = buildVoiceListeningChoiceSVG(opt, ex.score, ariaLabel);

    btn.appendChild(badge);
    btn.appendChild(staffWrap);
    btn.addEventListener("click", (ev) => {
      handleAnswer(opt.key, btn, { inputPoint: extractEventInputPoint(ev) });
    });
    btnGrid.appendChild(btn);
  });
  restoreFocus();
}

function renderVoiceListeningExercise({ ex = state.currentExercise } = {}) {
  if (!ex || ex.type !== VOICE_LISTENING_MODE_ID) return;
  const titleEl = document.getElementById("moduleTitleText");
  if (titleEl) titleEl.textContent = getLocalizedMixModeLabel(VOICE_LISTENING_MODE_ID);
  const badgeEl = document.getElementById("targetBarBadge");
  if (badgeEl) {
    badgeEl.textContent = `${tf("Stufe {lvl}", "Level {lvl}", { lvl: ex.level })} · ${ex.keyName}`;
  }
  const promptEl = document.getElementById("inputPromptText");
  if (promptEl) promptEl.textContent = getVoiceListeningPromptText(ex.targetVoiceId);

  syncVoiceListeningActionButtons(ex);
  renderVoiceListeningModulePanel(ex);
  if (!state.isPlaying) renderVoiceListeningStage(ex);

  bindVoiceListeningKeyboardShortcuts();
}

/** Bühne, solange nichts klingt: vor dem Abspielen und nach einem Stopp (aus resetCentralStage) */
function renderVoiceListeningStage(ex) {
  const voiceName = getVoiceListeningVoiceName(ex.targetVoiceId);
  setCentralStageMode("stage-idle");
  if (ex.isSolved) {
    setVoiceListeningStageText(
      `${tr("ZIELSTIMME", "TARGET VOICE")} · ${ex.keyName}`,
      `${voiceName} · ${ex.targetItem.symbol}`,
      tr("Vergleiche jetzt den ganzen Satz mit der Zielstimme.", "Now compare the full texture with the target voice.")
    );
  } else {
    setVoiceListeningStageText(
      `${tr("ZIELSTIMME", "TARGET VOICE")} · ${ex.keyName}`,
      voiceName,
      ex.usedVoiceHelp
        ? tr("Hilfe genutzt – wähle jetzt die passende Notenzeile.", "Help used — now choose the matching notation line.")
        : tr("Höre zuerst den ganzen Satz und wähle dann A, B oder C.", "Listen to the full texture first, then choose A, B, or C.")
    );
  }
  renderStageStreakUI();
}

function evaluateVoiceListeningAnswer(ex, selectedKey, btnElement, options = {}) {
  if (!ex || ex.type !== VOICE_LISTENING_MODE_ID || ex.isSolved) return;
  if (ex.wrongChoiceKeys.includes(selectedKey)) return;

  const isCorrect = selectedKey === ex.correctOptionKey;
  noteSessionReviewAnswer(ex, isCorrect, isCorrect ? null : ex.reviewKey);

  if (isCorrect) {
    ex.isSolved = true;
    state.exerciseSolved = true;
    state.wrongAnswerData = null;
    stopPlayback({ preserveStage: true });
    const streakRes = recordExerciseStreakSuccess(ex);
    setCentralStageMode("stage-playing");
    updateStageMascot("happy");
    triggerCelebrationFeedback(btnElement, {
      isMilestone: streakRes.isMilestone,
      inputPoint: options.inputPoint
    });

    const voiceName = getVoiceListeningVoiceName(ex.targetVoiceId);
    setVoiceListeningStageText(
      ex.usedVoiceHelp
        ? tr("GELÖST (MIT HILFE)", "SOLVED (WITH HELP)")
        : getPersonalizedCorrectStageSubtext(tr("RICHTIG!", "CORRECT!")),
      `${voiceName} · ${ex.targetItem.symbol}`,
      tr(
        "Vergleiche jetzt den ganzen Satz mit der Zielstimme.",
        "Now compare the full texture with the target voice."
      )
    );
    announceForScreenReader(tf("Richtig! Auswahl {letter}.", "Correct! Choice {letter}.", { letter: ex.targetItem.symbol }));

    renderVoiceListeningControls({ ex });
    syncVoiceListeningActionButtons(ex);
    renderVoiceListeningModulePanel(ex);
    if (typeof queueFitExerciseLayout === "function") queueFitExerciseLayout(false);

    if (state.settings.autoNextAfterCorrect || state.settings.loop) {
      const doneId = audioEngine.playbackId;
      audioEngine.registerTimer(() => {
        if (audioEngine.playbackId !== doneId) return;
        if (state.currentView !== "exercise" || state.settings.mode !== VOICE_LISTENING_MODE_ID) return;
        if (typeof shouldBlockPracticeMixPlayback === "function" && shouldBlockPracticeMixPlayback()) return;
        generateExercise();
        playSequence();
      }, holdForStageMoment(1350));
    }
    return;
  }

  // Falscher Versuch: markieren, Korrektur zulassen
  resetExerciseStreakOnAttempt(ex);
  ex.wrongChoiceKeys.push(selectedKey);
  playExerciseHaptics(ex, false);
  setCentralStageMode("stage-wrong");
  updateStageMascot("thinking");

  const chosen = ex.options.find(o => o.key === selectedKey);
  const chosenLetter = chosen?.letter || "?";
  state.wrongAnswerData = {
    ex,
    chosen: {
      key: selectedKey,
      symbol: chosenLetter,
      roman: chosenLetter,
      label: tf("Auswahl {letter}", "Choice {letter}", { letter: chosenLetter })
    },
    target: ex.targetItem
  };
  setVoiceListeningStageText(
    tr("NOCH NICHT GANZ", "NOT QUITE"),
    wrongAnswerText(chosenLetter),
    tr(
      "Höre den Satz nochmal oder nutze „Hilfe: Stimme“.",
      "Replay the passage or use “Help: Voice”."
    )
  );
  announceForScreenReader(tf(
    "Nicht Auswahl {letter}. Versuche es nochmal.",
    "Not choice {letter}. Try again.",
    { letter: chosenLetter }
  ));
  renderVoiceListeningControls({ ex });
  if (typeof queueFitExerciseLayout === "function") queueFitExerciseLayout(false);
}

function bindVoiceListeningKeyboardShortcuts() {
  if (voiceListeningKeyboardBound || typeof document === "undefined") return;
  voiceListeningKeyboardBound = true;
  document.addEventListener("keydown", (e) => {
    if (e.defaultPrevented || !areKeyShortcutsEnabled() || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    if (state.currentView !== "exercise" || state.settings.mode !== VOICE_LISTENING_MODE_ID) return;
    if (typeof getOpenModalName === "function" && getOpenModalName()) return;
    if (typeof isExerciseTutorialActive === "function" && isExerciseTutorialActive()) return;
    const tag = e.target?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    const ex = state.currentExercise;
    if (!ex || ex.type !== VOICE_LISTENING_MODE_ID) return;

    const digit = e.key === "1" || e.key.toLowerCase() === "a" ? 0
      : e.key === "2" || e.key.toLowerCase() === "b" ? 1
      : e.key === "3" || e.key.toLowerCase() === "c" ? 2
      : -1;
    if (digit >= 0 && !ex.isSolved && ex.options[digit]) {
      e.preventDefault();
      const btn = document.querySelector(`#degreeButtonsGrid .vl-choice-btn[data-choice-index="${digit + 1}"]`);
      handleAnswer(ex.options[digit].key, btn || null);
    }
  });
}

function renderVoiceListeningCategoryLevels(container, title, desc) {
  const levels = getExerciseModeSpec(VOICE_LISTENING_MODE_ID).levels;
  container.innerHTML = `
    <div class="subpage-section">
      <h3 class="subpage-section-title">${escapeHtml(title)}</h3>
      <p class="subpage-section-desc">${escapeHtml(desc)}</p>
      <div class="subpage-nodes-grid">
        ${levels.map(lvl => `
          <button class="subpage-node-btn" data-launch-voice-listening="${lvl}">
            <div class="node-circle ${lvl <= 2 ? "circle-sage" : lvl <= 4 ? "circle-peach" : "circle-lilac"}">${lvl}</div>
            <span class="node-title">${escapeHtml(`${formatLevelName(lvl)} · ${getVoiceListeningLevelLabel(lvl)}`)}</span>
            <span class="node-sub">${escapeHtml(getVoiceListeningLevelDesc(lvl))}</span>
          </button>
        `).join("")}
      </div>
    </div>
  `;
  container.querySelectorAll("[data-launch-voice-listening]").forEach(btn => {
    btn.addEventListener("click", () => {
      applyModeAndLevelFromConfig({ mode: VOICE_LISTENING_MODE_ID, level: Number(btn.dataset.launchVoiceListening) });
      state.exerciseReturnView = "category";
      switchView("exercise");
    });
  });
}

function buildVoiceListeningTutorialDemo() {
  const demo = buildVoiceListeningExerciseFromSpec(VOICE_LISTENING_TEMPLATES[0], "C", "upper", { shuffle: false });
  demo.isTutorialDemo = true;
  return demo;
}

const VOICE_LISTENING_TUTORIAL_RECIPE = {
  groupId: VOICE_LISTENING_MODE_ID,
  title: () => getLocalizedMixModeLabel(VOICE_LISTENING_MODE_ID),
  get lens() {
    return {
      ...((typeof TUTORIAL_RECIPES !== "undefined" && TUTORIAL_RECIPES.melody?.lens) || {}),
      ideaTitle: () => tr("Eine Stimme im Satz verfolgen", "Follow one voice in a texture"),
      ideaText: () => tr(
        "Hier erklingen zwei oder drei Stimmen gleichzeitig. Merke dir oben zuerst die Zielstimme und vergleiche sie mit den drei Notenzeilen.",
        "Two or three voices play together. Check the target voice at the top first, then compare it with the three notated lines."
      ),
      ideaMascotNote: () => tr(
        "Erst den ganzen Satz hören – die Hilfe isoliert bei Bedarf die Zielstimme.",
        "Listen to the full texture first — help isolates the target voice if needed."
      ),
      ideaSvg: () => {
        const demo = buildVoiceListeningTutorialDemo();
        return buildVoiceListeningChoiceSVG(demo.options[0], demo.score, tr("Beispiel einer Zielstimme", "Sample target voice"));
      },
      trickTitle: () => tr("So findest du die richtige Zeile", "How to spot the matching line"),
      tricks: () => [
        tr(
          "Achte auf Richtung und Sprünge – alle drei Vorschläge haben denselben Rhythmus.",
          "Focus on melodic direction and leaps — all three choices share the same rhythm."
        ),
        tr(
          "Nach der Lösung kannst du direkt zwischen ganzem Satz und isolierter Zielstimme wechseln.",
          "After solving, switch directly between the full texture and the isolated target voice."
        )
      ],
      startCta: () => tr("Gemeinsam üben", "Practice together")
    };
  },
  buildCuratedExample: () => buildVoiceListeningTutorialDemo(),
  guided: {
    mode: "choice",
    listenTitle: () => tr("Ganzen Satz anhören", "Listen to the full texture"),
    listenText: () => tr(
      "Verfolge die angesagte Zielstimme – alle Stimmen erklingen gemeinsam.",
      "Follow the announced target voice while all voices sound together."
    ),
    actTitle: () => tr("Passende Notenzeile wählen", "Pick the matching notation"),
    actText: () => tr(
      "Wähle die passende Karte A, B oder C (auch per Taste 1–3). „Hilfe: Stimme“ spielt die Zielstimme allein.",
      "Choose card A, B, or C (or press keys 1–3). “Help: Voice” plays the target voice alone."
    ),
    doneTitle: () => tr("Geschafft!", "Well done!"),
    doneText: ex => ex?.targetItem?.label || tr("Zielstimme erkannt", "Target voice recognized"),
    playConfirmation: ex => playVoiceListeningPassage(ex, { solo: true, asHelp: false })
  },
  scaffold: {
    anchorText: () => tr("Zielstimme vor dem ersten Ton merken.", "Note the target voice before the first sound."),
    tipText: () => tr("Höre zuerst den ganzen Satz und vergleiche die Kontur mit A, B und C.", "Listen to the full texture first and compare its contour with A, B, and C."),
    ahaText: () => tr("Richtig gehört! Vergleiche jetzt Satz und Zielstimme.", "Well heard! Now compare the full texture and target voice.")
  }
};

registerExerciseMode(VOICE_LISTENING_MODE_ID, {
  generate: () => generateVoiceListeningExercise(),
  play: ({ ex }) => {
    playVoiceListeningPassage(ex, { solo: false, asHelp: false });
  },
  playCompare: (ex, diag, side) => playVoiceListeningCompare(ex, diag, side),
  render: ctx => renderVoiceListeningExercise(ctx),
  renderAnswer: ctx => renderVoiceListeningControls(ctx),
  evaluate: (ex, selectedKey, btnElement, options) => evaluateVoiceListeningAnswer(ex, selectedKey, btnElement, options),
  referenceButtonLabel: () => tr("Hilfe: Stimme", "Help: Voice"),
  levelLabel: level => getVoiceListeningLevelLabel(level),
  tutorialGroup: VOICE_LISTENING_MODE_ID,
  tutorialMeta: (ex) => ({
    title: getLocalizedMixModeLabel(VOICE_LISTENING_MODE_ID),
    intro: tr("Höre zuerst den ganzen Satz und wähle dann die passende Notenzeile.", "Listen to the full texture first, then pick the matching notation line."),
    listen: getVoiceListeningPromptText(ex?.targetVoiceId || "upper"),
    answerPrompt: lbl => tf("{lbl} erkannt ✓", "Spotted {lbl} ✓", { lbl })
  }),
  tutorialRecipe: VOICE_LISTENING_TUTORIAL_RECIPE,
  focusScope: () => ({
    mode: VOICE_LISTENING_MODE_ID,
    setting: getExerciseModeLevelSettingKey(VOICE_LISTENING_MODE_ID),
    levels: getExerciseModeSpec(VOICE_LISTENING_MODE_ID).levels,
    pool: lvl => getVoiceListeningReviewPool(lvl),
    label: key => {
      const voiceId = String(key || "").split(":")[1] || "upper";
      return getVoiceListeningVoiceName(voiceId);
    }
  }),
  refreshLabels(ex) {
    const voiceName = getVoiceListeningVoiceName(ex.targetVoiceId);
    ex.keyName = getKeyDisplayName(ex.keyCode, ex.tonality);
    ex.targetItem.short = voiceName;
    ex.targetItem.label = `${voiceName} · ${ex.targetItem.symbol}`;
  }
});
