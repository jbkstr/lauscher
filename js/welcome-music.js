/**
 * Lauscher • Begrüßungsmusik „Aus einem Ton“: Klavier und Streicher auf dem letzten Bildschirm der Einführung (js/onboarding.js).
 * Erst ein Ton, dann zwei, dann ein Klang, dann Musik. Der eine Ton (D) bleibt, die Harmonie darunter färbt ihn jedes Mal um:
 * G, Em7, Cadd9, D9sus, G. Eigens für Lauscher geschrieben und am 23.12.2026 nach Hörprobe aus sieben Stücken gewählt.
 * Noten und Vortrag nur nach neuer Hörprobe ändern. Klang in audio.js (playClosingMusic, dieselben Spuren wie die Schlussmusik).
 *
 * Aufrufe: prepareWelcomeMusic() bei jedem Schritt (lädt die Instrumente), startWelcomeMusic() auf dem letzten Bildschirm,
 * fadeOutWelcomeMusic() beim Verlassen.
 */
"use strict";

const WELCOME_MUSIC_ENABLED = true;

const WELCOME_MUSIC_STEMS = ["piano", "strings"];
const WELCOME_MUSIC_GAIN_DB = 4.3;    // so laut wie die Schlussmusik, rund −26,5 LUFS (gemessen)
const WELCOME_MUSIC_FADE_SEC = 0.6;   // so lange blendet auch der Bildschirm zur Startseite über

/**
 * Note: [Schlag, Ton oder Töne, Dauer in Schlägen (0 = bis zum Schluss), Anschlag in dB, Zeichen]
 * Zeichen: t = Zögern in ms, roll = Arpeggio in ms von Ton zu Ton (lead = Anteil davon vor dem Schlag), attack = Ansatz in s,
 *          swell = Verlauf im Ton [[Anteil, dB], …]
 */
const WELCOME_MUSIC_SCORE = {
  start: .16, end: 9.7, tail: 1.7,    // Sekunden: erster Ton, Stille, gemeinsamer Ausklang
  tempo: [[0, .57], [2, .55], [4, .53], [6, .505], [8, .485], [9.5, .475], [10.5, .50], [11.5, .58], [12, .64], [14.5, .66]], // Sekunden je Schlag
  breaths: [[2, .03], [12, .05]],     // Atempausen in Sekunden
  arc: [[0, -3.5], [2, -3.5], [4, -2.5], [6, -1.2], [8, 0], [10, 1.8], [11, 1.2], [12, 1.2], [13, -1], [14.5, -3.5]],         // Phrasenbogen in dB
  pedal: [6, 8, 10, 12],
  parts: [
    { inst: "piano", hand: "right", lead: true, level: 0, notes: [
      [0, "D5", 2, 1.5], [2, "D5", 2, .5], [4, "D5", 1.5, .5], [5.5, "D5", .5, -3.5],
      [6, "D5", 1.5, 0], [7.5, "D5", .5, -3.5], [8, "D5", 1, .3], [9, "E5", .5, -1.5], [9.5, "G5", .5, -.8],
      [10, "A5", 1, .8, { t: 16 }], [11, "G5", .5, -2], [11.5, "A5", .5, -1.2, { t: 10 }], [12, "B5", 0, .8, { t: 318 }],
      [14, "D5", 0, -4.5, { t: 30 }]
    ] },
    { inst: "piano", hand: "left", level: 0, notes: [
      [2, "G4", 0, -3.5, { t: 12 }], [4, ["G4", "B4"], 0, [-6.5, -7]],
      [6, "E3", 0, -6.5], [6.5, "B3", 0, -10.5], [7, "G4", 0, -10],
      [8, "C3", 0, -6], [8.5, "G3", 0, -10.5], [9, "E4", 0, -9.5], [9.5, "D4", 0, -11],
      [10, "D3", 0, -6], [10.5, "A3", 0, -10], [11, "C4", 0, -9.5], [11.5, "E4", 0, -10],
      [12, ["G2", "D3", "B3", "G4", "D5"], 0, [-3.5, -5.5, -5, -4.5, -3.5], { roll: 82, lead: .34 }] // steigt zum hohen H der Melodie auf
    ] },
    { inst: "strings", hand: "strings", level: -6, notes: [
      [4, "G2", 2, -1, { attack: .5, swell: [[0, -12], [.7, -1], [1, 0]] }], [6, "E2", 2, 0], [8, "C3", 2, 0], [10, "D3", 2, .5],
      [12, "G2", 0, .5, { swell: [[0, -7], [.26, 0], [.6, -4.5], [1, -13]] }], // blüht erst nach dem Arpeggio auf
      [4, "B3", 4, -2, { attack: .6, swell: [[0, -14], [.4, -4], [.8, 0], [1, -1]] }], [8, "C4", 4, -.5, { swell: [[0, -3], [.5, 0], [1, -.5]] }],
      [12, "B3", 0, -.5, { swell: [[0, -7], [.26, 0], [.6, -4.5], [1, -13]] }],
      [4, "D4", 4, -1.5, { attack: .7, swell: [[0, -14], [.45, -4], [.8, 0], [1, -1]] }], [8, "D4", 4, -1, { swell: [[0, -3], [.5, 0], [1, 0]] }],
      [12, ["D4", "G4"], 0, [-.5, -1.5], { swell: [[0, -8], [.27, 0], [.6, -4.5], [1, -13]] }]
    ] }
  ]
};

/**
 * Gespielte Fassung für audioEngine.playClosingMusic(), jedes Mal dieselbe. Das Menschliche kommt aus der Tempokurve mit
 * Atempausen, dem Phrasenbogen und dem eigenen Anschlag jeder Note. Die Melodie klingt einen Hauch vor der Begleitung, das
 * Pedal wechselt kurz nach der Harmonie, Bögen setzen früher an und schwellen. Der Zufall ist nur der kleine Rest.
 */
const performWelcomeMusic = (() => {
  const { db, clamp, curve, createRandom } = PERFORMANCE_TOOLS;
  const LEAD_VEL = .5;                // Anschlag der Melodie bei 0 dB

  /** Gemessene Lautheit der einzelnen Aufnahmen [[MIDI, dB], …]. Unausgeglichen (Klavier bis 7 dB) entstünden falsche Betonungen. */
  const MEASURED = {
    piano: [[42, -18.1], [44, -16.4], [46, -16.2], [48, -15.8], [50, -15.8], [52, -15.6], [54, -18.6], [56, -19.5], [58, -19.3], [60, -16], [62, -15.7],
      [64, -15.7], [66, -15.5], [68, -18.5], [70, -18.5], [72, -22.2], [74, -18.7], [76, -18.7], [78, -18.2], [80, -16.9], [82, -17.3], [84, -19.1]],
    pianoSoft: [[42, -18.2], [45, -16.2], [48, -15.9], [51, -15.6], [54, -18.7], [57, -19.6], [60, -16.1], [63, -15.7], [66, -15.5], [69, -18.5],
      [72, -22.5], [75, -18.8], [78, -18.1], [81, -17.2], [84, -18.8]],
    strings: [[36, -20.1], [39, -19.7], [42, -17.1], [45, -16.8], [48, -18.7], [51, -19.7], [54, -20.7], [57, -19.6], [60, -18.5], [63, -18.1], [66, -20.4], [69, -18.4]]
  };
  const getTrimDb = (inst, soft, midi) => {
    const target = inst === "piano" ? -17.2 - Math.max(0, midi - 74) * .13 : -18.6;                       // in der Höhe etwas zarter
    const table = MEASURED[soft ? "pianoSoft" : inst];
    const nearest = table.reduce((best, row) => Math.abs(row[0] - midi) < Math.abs(best[0] - midi) ? row : best);
    return clamp(target - nearest[1], -5, 6.5);
  };

  function listNotes(parts) {
    return parts.flatMap(({ inst, hand, lead = false, level: base, notes }) => notes.flatMap(([beat, tones, beats, level, marks = {}]) =>
      [].concat(tones).map((tone, rank, all) => ({
        inst, hand, lead, marks, beat, beats, rank, of: all.length,
        midi: EarLabSampledInstrument.noteToMidi(tone), level: base + [].concat(level)[rank]
      })))).sort((a, b) => a.beat - b.beat || a.rank - b.rank);
  }

  /** Schlag → Sekunde: Tempokurve aufsummiert, dazu Atempausen und eine leise Unruhe von Schlag zu Schlag */
  function createClock({ start, tempo, breaths }, lastBeat, rnd) {
    const STEP = 1 / 48, sums = [0], unrest = [];
    for (let beat = 0, sway = 0; beat <= lastBeat + 1; beat++) unrest.push([beat, 1 + (sway = .5 * sway + rnd.spread(.011))]);
    for (let i = 0; i < lastBeat / STEP; i++) sums.push(sums[i] + curve(tempo, (i + .5) * STEP) * curve(unrest, (i + .5) * STEP) * STEP);
    return beat => {
      const i = Math.floor(beat / STEP), flow = sums[i] + (sums[i + 1] - sums[i]) * (beat / STEP - i);
      return start + flow + breaths.reduce((sum, [at, sec]) => sum + (beat >= at ? sec : 0), 0);
    };
  }

  return function performWelcomeMusic() {
    const { arc, pedal, end, tail, parts } = WELCOME_MUSIC_SCORE;
    const rnd = createRandom("tone-2");
    const clock = createClock(WELCOME_MUSIC_SCORE, 18, rnd);
    const pedalTimes = pedal.map(beat => [beat, clock(beat) + .055 + .035 * rnd.next()]);
    const notes = listNotes(parts);

    // Jede Hand schwankt für sich, mit etwas Gedächtnis
    const drift = {}, mood = {};
    const wobble = (store, hand, sd, memory) => (store[hand] = memory * (store[hand] ?? rnd.spread(sd)) + rnd.spread(sd * Math.sqrt(1 - memory * memory)));

    return notes.map(({ inst, hand, lead, marks, beat, beats, rank, of, midi, level }) => {
      const bowed = inst === "strings", ringing = beats === 0;

      // Einsatz
      let shift = (marks.t || 0) / 1000;
      if (marks.roll) {
        const x = rank / (of - 1);
        shift += (of - 1) * marks.roll / 1000 * (x * (.88 + .12 * x) - marks.lead) + rnd.spread(.005);      // nach oben etwas breiter
      } else if (bowed) {
        shift += rnd.spread(.014) - .075;
      } else if (lead) {
        shift += wobble(drift, hand, .0055, .5);
      } else {
        shift += wobble(drift, hand, .0075, .5) + (of > 1 ? rank * (.004 + .005 * rnd.next()) : 0);
        if (notes.some(other => other.lead && other.beat === beat)) shift += .009 + .007 * rnd.next();
      }
      const at = clock(beat) + shift;

      // Anschlag: touch = wie kräftig gespielt wird (bestimmt die Farbe), vel = wie laut die Aufnahme dafür laufen muss
      const touch = LEAD_VEL * db(level + curve(arc, beat) * (lead ? 1 : .75) + wobble(mood, hand, lead ? .45 : bowed ? .4 : .95, .35));
      const soft = inst === "piano" && touch <= .4;                                                          // bis hier spielt die App die leise Aufnahme
      const vel = touch * db(getTrimDb(inst, soft, midi));

      // Ende
      let stop = end - tail, releaseSec = tail;
      const lift = inst === "piano" && pedalTimes.find(([change]) => change > beat);
      if (lift) {
        stop = lift[1];
        releaseSec = midi < 46 ? .32 : midi < 60 ? .26 : midi < 74 ? .21 : .17;                              // tiefe Saiten fängt der Dämpfer später
      } else if (bowed && !ringing) {
        stop = clock(beat + beats) + .07;
        releaseSec = .34;
      }
      const dur = Math.max(.12, stop - at);
      const note = { inst, at, dur, midi, vel, releaseSec, lead, beat };

      if (bowed) {
        const span = beats || 2.5, shape = marks.swell || [[0, -3], [.45, 0], [1, -2]];
        return {
          ...note, attackSec: marks.attack ?? .11, shelf: clamp(26 * Math.log10(touch / .4), -6, 2),
          swell: Array.from({ length: 13 }, (_, i) => [i / 12 * (dur + releaseSec), db(curve(shape, i / 12) + .75 * (curve(arc, beat + span * i / 12) - curve(arc, beat)))])
        };
      }
      return {
        ...note, attackSec: .004 + .010 * clamp((.5 - touch) / .4, 0, 1), dynamic: soft ? touch : clamp(touch, .41, .94),
        shelf: clamp(24 * Math.log10(touch / (soft ? .4 : .65)), -8, soft ? 0 : 4),
        ...(soft && { shelfWithoutLayer: clamp(24 * Math.log10(touch / .65), -8, 4) })                       // falls sie noch nicht geladen ist
      };
    }).sort((a, b) => a.at - b.at);
  };
})();

/** Lädt die Instrumente schon während der ersten Schritte. Auf dem iPhone sind sonst nur die eingestellten geladen. */
function prepareWelcomeMusic() {
  if (!WELCOME_MUSIC_ENABLED) return;
  if (typeof audioEngine.prefetchClosingMusic === "function") {
    audioEngine.prefetchClosingMusic(WELCOME_MUSIC_STEMS);
  } else if (typeof whenExerciseScriptsReady === "function") {
    whenExerciseScriptsReady(() => {
      if (WELCOME_MUSIC_ENABLED && typeof audioEngine.prefetchClosingMusic === "function") {
        audioEngine.prefetchClosingMusic(WELCOME_MUSIC_STEMS);
      }
    });
  }
}

function canPlayWelcomeMusic() {
  return WELCOME_MUSIC_ENABLED && audioEngine.isInitialized && !document.hidden && !state.master.muted && state.master.volume > 0;
}

/** false = die Musik könnte spielen, ihre Instrumente laden aber noch */
function isWelcomeMusicSettled() {
  return !canPlayWelcomeMusic() || (typeof audioEngine.isClosingMusicReady === "function" && audioEngine.isClosingMusicReady(WELCOME_MUSIC_STEMS));
}

/** Beginnt von vorn. Fehlen die Streicher noch, spielt das Klavier allein, ohne Klavier bleibt es still. */
function startWelcomeMusic() {
  if (!canPlayWelcomeMusic() || typeof audioEngine.isClosingMusicReady !== "function" || !audioEngine.isClosingMusicReady(["piano"])) return false;
  audioEngine.stopPlayback();
  const notes = performWelcomeMusic().filter(note => audioEngine.isClosingMusicReady([note.inst]));
  return audioEngine.playClosingMusic(notes, { gain: Math.pow(10, WELCOME_MUSIC_GAIN_DB / 20) }) !== null;
}

function fadeOutWelcomeMusic() {
  if (typeof audioEngine.fadeOutClosingMusic === "function") {
    audioEngine.fadeOutClosingMusic(WELCOME_MUSIC_FADE_SEC);
  }
}
