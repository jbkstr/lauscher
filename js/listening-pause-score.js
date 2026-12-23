/**
 * Lauscher • Noten der Hörpausen (js/listening-pause.js). Zwei Klänge wechseln sich ab, jeder steckt in einem Akkord einer ruhigen
 * Folge und wird auf dem Bildschirm benannt. Vom Nutzer nach vier Hörproben abgenommen (23.12.2026), nur nach neuer Hörprobe ändern.
 *
 * Notiert in C-Dur (Modi: Grundton C). shift = Halbtöne zur Tonart, beat = Sekunden je Schlag, gainDb = Ausgleich auf gleiche
 * Lautheit (gemessen). Ein Abschnitt (cell) = ein Klang: sound = [Übung, Klang] für den Namen, nameAt = Schlag, auf dem er erscheint.
 * gesture = wie die Zeile gespielt wird, bowing = Strich der Streicher (PAUSE_GESTURES, PAUSE_BOWING in
 * js/listening-pause-performance.js).
 * Note: [Einsatz im Abschnitt, Dauer | null, MIDI | [MIDI …], Anschlag, Rolle, { strum, of }]. Dauer null = bis zum gemeinsamen
 * Ausklang. Rollen: s = der Klang selbst, e = sein leises Echo, ohne Angabe Begleitung. Schlagwerk: Art statt MIDI.
 */
"use strict";

const LISTENING_PAUSES = (() => {
  const S = "s", E = "e";
  const LAST = null;

  /** Intervall: tiefer Ton, hoher Ton, dann beide zusammen. up = Echo eine Oktave höher */
  const interval = (lo, hi, { len = 4, both = 2, up = 0, last = false } = {}) => [
    [0, both, lo, .58, S], [1, both - 1, hi, .66, S],
    [both, last ? LAST : len - both, [lo + up, hi + up], up ? .34 : .44, E]
  ];
  /** Linke Hand: Bass, Quinte, obere Stimme, noch einmal die Mitte. Die letzte Zeile lässt den vierten Ton weg, damit Ruhe ist */
  const left = (notes, len, last = false) => [0, .5, 1.5, 3].slice(0, last ? 3 : notes.length).map((at, i) =>
    [at, last ? LAST : len - at, notes[i], [.42, .32, .35, .27][i]]);
  const pluck = (notes, len, last = false) => notes.map((midi, i) => [i, last ? LAST : len - i, midi, i ? .42 : .52]);
  const pad = (notes, len, vel = .38, last = false) => [[0, last ? LAST : len, notes, vel]];

  const m3 = ["interval-melodic", "m3"], M3 = ["interval-melodic", "M3"], TT = ["interval-melodic", "TT"], P4 = ["interval-melodic", "P4"];
  const MIN = ["chord-arp-up", "min"], MAJ = ["chord-arp-up", "maj"];
  const thirds = [
    { sound: m3, tones: [69, 72], left: [45, 52, 60, 57], pad: [57, 60, 64], bass: 33, pluck: [45, 52, 57, 60, 57, 52] },
    { sound: M3, tones: [65, 69], left: [41, 48, 57, 53], pad: [57, 60, 65], bass: 29, pluck: [41, 48, 53, 57, 53, 48] },
    { sound: m3, tones: [74, 77], left: [38, 53, 62, 57], pad: [57, 62, 65], bass: 38, pluck: [50, 57, 62, 65, 62, 57] },
    { sound: M3, tones: [72, 76], left: [36, 55, 64, 60], pad: [55, 60, 64], bass: 36, pluck: [48, 55, 60, 64] }
  ];

  // Schlüsse: vierstimmig, Bass zuerst
  const close = {
    start: [48, 55, 64, 72],
    ii: [41, 57, 65, 74], V: [43, 59, 65, 74], vi: [45, 60, 64, 72], I: [48, 60, 64, 72],
    ii2: [41, 62, 65, 69], V2: [43, 62, 65, 71], I2: [36, 55, 60, 64, 72]
  };
  const DECEPTIVE = ["cadence-endings", "deceptive"], AUTHENTIC = ["cadence-endings", "authentic"];
  const endings = [
    { sound: DECEPTIVE, sub: "turns-away", len: 5, chords: ["start", "ii", "V", "vi"], add: 76, gesture: "swerve" },
    { sound: AUTHENTIC, sub: "arrives-home", len: 4, chords: ["ii", "V", "I"], add: 79, gesture: "arrive" },
    { sound: DECEPTIVE, sub: "turns-away", len: 4, chords: ["ii2", "V2", "vi"], add: 76, gesture: "swerveSoft" },
    { sound: AUTHENTIC, sub: "arrives-home", len: 4, chords: ["ii2", "V2", "I2"], add: 79, gesture: "home" }
  ];
  const CHORD_VEL = [.40, .44, .50, .46], CHORD_VEL_BOWED = [.37, .40, .45, .41], CHORD_VEL_BASS = [.50, .52, .56, .52];

  /** Modi: gleicher Anfang, dann große oder kleine Sexte */
  const modes = (piece, guitar, gestures) => {
    const dorian = { sound: ["modes-scale", "dorian"], sub: "major-sixth", sixth: 69, arp: [48, 53, 57, 60], pad: [57, 60, 65] };
    const aeolian = { sound: ["modes-scale", "aeolian"], sub: "minor-sixth", sixth: 68, arp: [48, 56, 60, 63], pad: [56, 60, 63] };
    const home = { arp: [48, 55, 60, 63], pad: [55, 60, 63] };
    const arp = (notes, from) => notes.map((midi, k) => [from + k * .5, 2 - k * .5, midi, k ? .40 : .48]);
    const cells = [dorian, aeolian, dorian, aeolian].map((mode, i) => ({
      sound: mode.sound, sub: mode.sub, gesture: gestures[i], len: 4, tracks: {
        piano: i > 1
          ? [[0, 1, 72, .60, S], [1, 1, 70, .56, S], [2, 1.5, mode.sixth, .68, S], [3.5, .5, 67, .48, S]]
          : [[0, 1, 67, .54, S], [1, 1, 70, .60, S], [2, 2, mode.sixth, .68, S]],
        ...(guitar ? { guitar: [...arp(home.arp, 0), ...arp(mode.arp, 2)] } : { strings: [...pad(home.pad, 2, .37), [2, 2, mode.pad, .40]] }),
        bass: [[0, 3, 36, .50]]
      }
    }));
    // Heimkommen, der letzte Name bleibt stehen
    cells.push({ gesture: "settle", len: 3, tracks: {
      piano: [[0, LAST, 67, .46, S], [1, LAST, 72, .30, E]],
      ...(guitar ? { guitar: home.arp.map((midi, k) => [0, LAST, midi, .46, "", { strum: k, of: 4 }]) } : { strings: pad(home.pad, 3, .36, true) }),
      bass: [[0, LAST, 36, .48]]
    } });
    return { ...piece, beat: .84, cells };
  };

  return [
    // ---------- Intervalle
    { id: "thirds-piano", topic: "thirds", shift: 2, beat: .88, gainDb: 6.2, cells: thirds.map((c, i) => ({
      sound: c.sound, gesture: ["ask", "tell", "bloom", "settle"][i], len: 4,
      tracks: { piano: [...interval(...c.tones, { last: i === 3 }), ...left(c.left, 4, i === 3)] }
    })) },
    { id: "thirds-strings", topic: "thirds", shift: -2, beat: .9, gainDb: 5.2, mix: { piano: 1.1, strings: .8, bass: .78 }, cells: thirds.map((c, i) => ({
      sound: c.sound, gesture: ["lean", "ask", "bloom", "settle"][i], len: 4, tracks: {
        piano: interval(...c.tones, { both: 2.5, up: 12, last: i === 3 }),
        strings: pad(c.pad, 4, .38, i === 3), bass: [[0, i === 3 ? LAST : 3, c.bass, .52]]
      }
    })) },
    { id: "thirds-guitar", topic: "thirds", shift: 4, beat: .6, gainDb: 6.1, mix: { piano: .82, guitar: 1, bass: .8 }, cells: thirds.map((c, i) => ({
      sound: c.sound, gesture: ["tell", "lean", "bloom", "settle"][i], len: 6, tracks: {
        piano: interval(...c.tones, { len: 6, both: 3, last: i === 3 }),
        guitar: pluck(c.pluck, 6, i === 3), bass: [[0, i === 3 ? LAST : 4, c.bass, .46]]
      }
    })) },
    // Jede Spannung löst sich im nächsten Akkord
    { id: "tritone-piano", topic: "tritone", shift: -2, beat: .9, gainDb: 7.6, cells: [
      [TT, 72, 78, [50, 57, 62, 66], "bloom"], [P4, 74, 79, [43, 50, 59, 62], "tell"],
      [TT, 65, 71, [43, 50, 59, 55], "ask"], [P4, 67, 72, [36, 55, 64, 60], "settle"]
    ].map(([sound, lo, hi, hand, gesture], i) => ({
      sound, gesture, len: 4, tracks: { piano: [...interval(lo, hi, { last: i === 3 }), ...left(hand, 4, i === 3)] }
    })) },

    // ---------- Dreiklänge: erst Ton für Ton, dann zusammen
    { id: "triads-strings", topic: "triads", shift: -3, beat: .9, gainDb: 5.2, mix: { strings: .82, bass: .85 }, cells: [
      [MIN, [69, 72, 76], [57, 64], 33, "ask"], [MAJ, [65, 69, 72], [57, 60], 29, "lean"],
      [MIN, [74, 77, 81], [57, 62, 65], 38, "bloom"], [MAJ, [72, 76, 79], [55, 60, 64], 36, "settle"]
    ].map(([sound, tones, pads, bass, gesture], i) => ({
      sound, gesture, len: 4, tracks: {
        piano: [...tones.map((midi, k) => [k * .5, 2.5 - k * .5, midi, [.54, .56, .62][k], S]), [2.5, i === 3 ? LAST : 1.5, tones, .38, E]],
        strings: pad(pads, 4, .38, i === 3), bass: [[0, i === 3 ? LAST : 3, bass, .52]]
      }
    })) },
    // Gitarre über einer Cello-Linie A–F–D–C
    { id: "triads-guitar", topic: "triads", shift: -5, beat: .6, gainDb: 5.6, bowing: "clear", mix: { strings: .54 }, cells: [
      [MIN, [57, 60, 64], 57, "lean"], [MAJ, [53, 57, 60], 53, "tell"], [MIN, [62, 65, 69], 50, "bloom"], [MAJ, [60, 64, 67], 48, "settle"]
    ].map(([sound, tones, cello, gesture], i) => ({
      sound, gesture, len: 6, tracks: {
        guitar: [...tones.map((midi, k) => [k, 3 - k, midi, [.60, .62, .68][k], S]),
          ...(i === 3 ? [48, 55, ...tones] : tones).map((midi, k, all) => [3, i === 3 ? LAST : 3, midi, .48, E, { strum: k, of: all.length }])],
        strings: [[0, i === 3 ? LAST : 6, cello, .44]]
      }
    })) },

    // ---------- Schlüsse: zweimal derselbe Anlauf, einmal biegt er ab, einmal kommt er an
    { id: "endings-piano", topic: "endings", shift: 1, beat: .86, gainDb: 3.7, cells: endings.map(({ sound, sub, len, chords, add, gesture }, i) => {
      const land = chords.length - 1;
      return { sound, sub, gesture, len, nameAt: land, tracks: { piano: [
        ...chords.flatMap((key, k) => close[key].map((midi, v, all) =>
          [k, k === land ? (i === 3 ? LAST : len - k) : 1, midi, CHORD_VEL[k + 4 - chords.length] * (v === all.length - 1 ? 1.28 : v ? .86 : 1), S])),
        [land + 1, i === 3 ? LAST : len - land - 1, add, .27, E]
      ] } };
    }) },
    { id: "endings-strings", topic: "endings", shift: -5, beat: .88, gainDb: 3.1, bowing: "soft", cells: endings.map(({ sound, sub, len, chords, add, gesture }, i) => {
      const land = chords.length - 1;
      return { sound, sub, gesture, len, nameAt: land, tracks: {
        strings: chords.flatMap((key, k) => close[key].slice(1).map((midi, v, all) =>
          [k, k === land ? (i === 3 ? LAST : len - k) : 1, midi, CHORD_VEL_BOWED[k + 4 - chords.length] * (v === all.length - 1 ? 1.12 : 1), S])),
        bass: chords.map((key, k) => [k, k === land ? (i === 3 ? LAST : Math.min(3, len - k)) : 1, close[key][0], CHORD_VEL_BASS[k + 4 - chords.length]]),
        piano: [[land, i === 3 ? LAST : len - land, 72, .40, E], [land + 1, i === 3 ? LAST : len - land - 1, add, .32, E]]
      } };
    }) },

    // ---------- Modi
    modes({ id: "modes-guitar", topic: "modes", shift: 2, gainDb: 4.7, mix: { piano: 1.2, guitar: .84, bass: .74 } }, true, ["ask", "tell", "bloom", "lean"]),
    modes({ id: "modes-strings", topic: "modes", shift: 4, gainDb: 4.6, mix: { piano: 1.3, strings: .8, bass: .72 } }, false, ["tell", "ask", "bloom", "lean"]),

    // ---------- Tonleiterstufen: Leittöne finden nach Hause
    { id: "degrees-strings", topic: "degrees", shift: 5, beat: .94, gainDb: 5.2, bowing: "clear", mix: { piano: 1.3, strings: .74, bass: .7 }, cells: [
      ["Fa", 65, 64, "ask"], ["Ti", 71, 72, "bloom"], ["Fa", 77, 76, "lean"], ["Ti", 71, 72, "settle"]
    ].map(([step, tone, goal, gesture], i) => ({
      sound: ["solfege", step], sub: step === "Fa" ? "to-mi" : "to-do", gesture, len: 4, nameAt: 1, tracks: {
        piano: [[0, 1, i === 2 ? [67, 72] : [60, 67], .34], [1, 1.5, tone, .66, S], [2.5, i === 3 ? LAST : 1.5, goal, .54, S], ...(i === 3 ? [[3.5, LAST, 76, .28, E]] : [])],
        strings: [[0, 1, [55, 60, 64], .35], [1, 1.5, step === "Fa" ? [55, 59, 62] : [55, 62, 65], .39], [2.5, i === 3 ? LAST : 1.5, [55, 60, 64], .35]],
        bass: [[0, 1, 36, .48], [1, 1.5, 31, .50], [2.5, i === 3 ? LAST : 1.5, 36, .46]]
      }
    })) },

    // ---------- Rhythmus: erst das Holz, dann dieselbe Bewegung als Musik. steady = der Puls bleibt stabil
    (() => {
      const A = [0, 1, 1.5, 2, 3], B = [0, .5, 1.5, 2, 3];
      const wood = p => p.map(at => [at, 0, "clave", at ? .40 : .48, S]);
      const shaker = Array.from({ length: 8 }, (_, i) => [i * .5, 0, "shaker", i % 2 ? .11 : .18]);
      const comp = (p, tops, chords) => p.flatMap((at, i) => {
        const dur = (p[i + 1] ?? 4) - at;
        return [[at, dur, tops[i], .60, S], [at, dur, chords[at < 2 ? 0 : 1], .36]];
      });
      const strummed = (notes, dur, vel = .42) => notes.map((midi, k) => [0, dur, midi, vel, "", { strum: k, of: notes.length }]);
      return { id: "rhythm-guitar", topic: "rhythm", shift: 2, beat: .7, gainDb: 3.3, steady: true, mix: { guitar: 1.3 }, cells: [
        { name: "♩ ♫ ♩ ♩", sub: "wood", len: 4, tracks: { perc: [...wood(A), ...shaker], guitar: strummed([48, 55, 59, 64], 4), bass: [[0, 3, 36, .50]] } },
        { name: "♩ ♫ ♩ ♩", sub: "as-music", len: 4, tracks: { perc: shaker, guitar: comp(A, [69, 67, 69, 71, 67], [[57, 60], [59, 62]]), bass: [[0, 2, 29, .54], [2, 2, 31, .52]] } },
        { name: "♪ ♩ ♪ ♩ ♩", sub: "wood", len: 4, tracks: { perc: [...wood(B), ...shaker], guitar: strummed([45, 52, 55, 60, 64], 4), bass: [[0, 3, 33, .50]] } },
        { name: "♪ ♩ ♪ ♩ ♩", sub: "as-music", len: 4, tracks: { perc: shaker, guitar: comp(B, [69, 72, 69, 67, 65], [[57, 60], [59, 62]]), bass: [[0, 1.5, 38, .54], [1.5, .5, 38, .40], [2, 2, 31, .52]] } },
        { len: 3, tracks: { perc: [[0, 0, "shaker", .14]], guitar: strummed([48, 55, 60, 62, 64], LAST, .46), bass: [[0, LAST, 36, .48]] } }
      ] };
    })()
  ];
})();
