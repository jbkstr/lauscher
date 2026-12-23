/**
 * Lauscher • Noten der Schlussmusik: Nach einer ganz geschafften Tagesrunde oder einem Übe-Mix erklingt eine von sechs Phrasen
 * mit je drei Begleitungen. Vom Nutzer am 23.12.2026 nach zwei Hörproben gewählt, Noten nur nach neuer Hörprobe ändern.
 * Hier stehen nur die Noten. Wie sie gespielt werden, bestimmt js/closing-music-performance.js, Auswahl und Ablauf
 * js/closing-music.js.
 *
 * Notiert in C-Dur bzw. a-Moll (Modi: Grundton 0), shift = Halbtöne zur Tonart. Einsatz und Dauer in Schlägen, beat = Sekunden
 * je Schlag, arrival = Schlussakkord, end = Beginn des gemeinsamen Ausklangs in Sekunden. Eine Note ist
 * [Einsatz, Dauer, MIDI-Ton oder -Töne, Anschlag], Dauer null = klingt bis zum Ausklang.
 * motifs = Anfang der Melodie aus einem Klang der Runde (Schlüssel wie in der Übung), sound = der Klang, der in der Fassung
 * steckt, strength = Stärke des Vortrags, mix = Pegel einzelner Spuren.
 */
"use strict";

const CLOSING_MUSIC_PHRASES = (() => {
  const GENTLE = 0.75;
  const FREE = 1.2;
  /** Akkorde als liegende oder gebrochene Begleitung */
  const hold = (chords, vel) => chords.map(([at, dur, notes]) => [at, dur, notes, vel]);
  /** Liegende Streicher und Stimmen: gemeinsame Töne klingen durch, statt neu anzusetzen (höchstens maxDur Schläge) */
  const tied = (chords, vel, maxDur = 4) => {
    const notes = [];
    chords.forEach(([at, dur, midis]) => midis.forEach(midi => {
      const prev = notes.find(n => n[2] === midi && n[1] !== null && Math.abs(n[0] + n[1] - at) < 1e-6);
      if (prev && at - prev[0] + (dur ?? 2) <= maxDur) prev[1] = dur === null ? null : prev[1] + dur;
      else notes.push([at, dur, midi, vel]);
    }));
    return notes;
  };
  /** Gebrochen: jeder Ton klingt bis zum Akkordwechsel weiter, wie mit Pedal */
  const broken = (chords, vel, step = 0.5) => chords.flatMap(([at, dur, notes]) =>
    notes.map((midi, i) => [at + i * step, dur === null ? null : dur - i * step, midi, vel * (i ? 0.86 : 1), { arp: i / notes.length }]));
  /** Perlender Griff: 55 ms Abstand wie in der App */
  const strum = (at, notes, vel, beat) => notes.map((midi, i) => [at + (i * 0.055) / beat, null, midi, vel, { strum: i, of: notes.length, at }]);

  return Object.freeze([
    // ------------------------------------------------------------------ 1 Dur, 3/4
    (() => {
      const beat = 0.6;
      const motifs = {
        P5: [[0, 1, 72, .60], [1, 2, 79, .72]],
        M6: [[0, 1, 67, .60], [1, 2, 76, .72]],
        maj: [[0, 1, 72, .60], [1, 1, 76, .66], [2, 1, 79, .72]]
      };
      const rest = [[3, 1, 77, .64], [4, 1, 81, .74], [5, 1, 79, .68], [6, 1.5, 77, .66], [7.5, .5, 74, .56], [8, 1, 71, .58], [9, null, 72, .62]];
      return {
        id: "major", beat, meter: "3/4", arrival: 9, end: 6.8, motifs, melody: rest,
        takes: [
          { id: "piano", shift: 2, strength: GENTLE, sound: "P5", tracks: { // D-Dur
            piano: [
              ...broken([[0, 3, [48, 55, 64]], [3, 3, [41, 53, 60]], [6, 3, [43, 53, 59]]], .44, 1),
              [9, null, 48, .44], [9, null, 55, .36], [9, null, 64, .40], [10, null, 76, .40], [11, null, 79, .32]
            ] } },
          { id: "strings", shift: -3, strength: GENTLE, sound: "M6", tracks: { // A-Dur
            strings: tied([[0, 3, [55, 60, 64]], [3, 3, [57, 60, 65]], [6, 3, [55, 59, 65]], [9, null, [55, 60, 64]]], .40),
            bass: [[0, 2.8, 36, .62], [3, 2.8, 41, .60], [6, 2.8, 43, .60], [9, null, 36, .60]],
            piano: [[10, null, 76, .38]]
          } },
          { id: "guitar", shift: 0, strength: FREE, sound: "maj", tracks: { // C-Dur
            guitar: [
              ...broken([[0, 3, [48, 55, 60, 64, 60, 55]], [3, 3, [53, 57, 60, 65, 60, 57]], [6, 3, [43, 55, 59, 65, 59]]], .52),
              ...strum(9, [48, 55, 60, 64, 67], .46, beat)
            ],
            bass: [[0, 2.7, 36, .55], [3, 2.7, 29, .55], [6, 2.7, 31, .55], [9, null, 36, .52]]
          } }
        ]
      };
    })(),

    // ------------------------------------------------------------------ 2 Moll, 4/4, der Bass geht A–G–F–E–A
    (() => {
      const beat = 0.7;
      const motifs = {
        m3: [[0, 1, 69, .60], [1, 1, 72, .70]],
        m6: [[0, 1, 64, .60], [1, 1, 72, .70]],
        min: [[0, .5, 69, .58], [.5, .5, 72, .62], [1, 1, 76, .70]]
      };
      const rest = [[2, 1.5, 71, .64], [3.5, .5, 74, .60], [4, 1, 72, .66], [5, 1, 69, .58], [6, 1, 68, .60], [7, 1, 71, .56], [8, null, 69, .60]];
      return {
        id: "minor", beat, meter: "4/4", arrival: 8, end: 6.85, motifs, melody: rest,
        takes: [
          { id: "piano", shift: 3, strength: FREE, sound: "m3", tracks: { // c-Moll
            piano: [
              ...broken([[0, 2, [45, 52, 57, 60]], [2, 2, [43, 52, 59, 55]], [4, 2, [41, 48, 57, 53]], [6, 2, [40, 52, 56]]], .44),
              [8, null, 45, .44], [8, null, 52, .34], [8, null, 60, .38], [8, null, 64, .38], [9, null, 76, .36]
            ] } },
          { id: "strings", shift: 0, strength: GENTLE, sound: "m6", tracks: { // a-Moll
            strings: tied([[0, 2, [57, 60, 64]], [2, 2, [59, 64, 67]], [4, 2, [57, 60, 69]], [6, 2, [59, 64, 68]], [8, null, [60, 64, 69]]], .38),
            bass: [[0, 1.9, 33, .62], [2, 1.9, 31, .60], [4, 1.9, 29, .60], [6, 1.9, 28, .60], [8, null, 33, .60]],
            piano: [[9, null, 76, .34]]
          } },
          { id: "guitar", shift: -5, strength: GENTLE, sound: "min", tracks: { // e-Moll
            guitar: [
              ...broken([[0, 2, [57, 60, 64, 60]], [2, 2, [55, 59, 64, 59]], [4, 2, [53, 57, 60, 57]], [6, 2, [52, 56, 59]]], .52),
              ...strum(8, [45, 52, 57, 60, 64], .44, beat)
            ],
            strings: [[0, 2, 57, .46], [2, 2, 55, .46], [4, 2, 53, .46], [6, 2, 52, .46], [8, null, 45, .46]]
          } }
        ]
      };
    })(),

    // ------------------------------------------------------------------ 3 Kadenz, 4/4, vierstimmig. Der Baustein ist hier die Akkordfolge
    (() => {
      const beat = 0.66;
      return {
        id: "cadence", beat, meter: "4/4", arrival: 8, end: 6.75, melody: [],
        takes: [
          { id: "piano", shift: -2, strength: FREE, sound: "authentic", tracks: { // B-Dur: Ganzschluss ii – V – I
            piano: [
              [0, 1.5, 76, .64], [1.5, .5, 74, .54], [2, 2, 72, .62], [4, 1, 74, .66], [5, 1, 72, .60], [6, 2, 71, .60], [8, null, 72, .62],
              ...hold([[0, 2, [48, 60, 67]], [2, 2, [45, 60, 64]], [4, 2, [50, 57, 65]], [6, 2, [43, 55, 65]], [8, null, [48, 55, 64]]], .42),
              [8, null, 36, .36], [9, null, 76, .34]
            ] } },
          { id: "strings", shift: 2, strength: GENTLE, sound: "deceptive", tracks: { // D-Dur: Trugschluss V – vi, dann doch nach Hause
            strings: [
              ...tied([[0, 1, [60, 67, 76]], [1, 1, [59, 67, 74]], [2, 2, [60, 64, 72]], [4, 1, [60, 65, 69]], [5, 1, [60, 65, 72]],
                [6, 1, [55, 62, 71]], [7, 1, [55, 65, 71]], [8, null, [55, 64, 72]]], .40)
            ],
            bass: [[0, 1, 36, .60], [1, 1, 43, .58], [2, 1.9, 45, .62], [4, 1.9, 41, .58], [6, 1.9, 31, .58], [8, null, 36, .58]],
            piano: [[0, 1, 76, .50], [1, 1, 74, .46], [2, 2, 72, .50], [4, 1, 69, .46], [5, 1, 72, .50], [6, 2, 71, .46], [8, null, 72, .48], [9, null, 79, .30]]
          } },
          { id: "choir", shift: 0, strength: GENTLE, sound: "plagal", tracks: { // C-Dur: Plagalschluss IV – I
            voice: tied([[0, 2, [55, 64]], [2, 2, [60, 67]], [4, 4, [60, 69]], [8, null, [60, 67]]], .40),
            piano: [
              [0, 1, 67, .56], [1, 1, 72, .62], [2, 1.5, 76, .68], [3.5, .5, 74, .54], [4, 2, 72, .62], [6, 2, 74, .62], [8, null, 76, .60],
              ...broken([[0, 2, [48, 55, 60, 64]], [2, 2, [45, 52, 60, 64]], [4, 2, [41, 48, 57, 60]], [6, 2, [41, 50, 57]]], .38),
              [8, null, 36, .38], [8, null, 48, .40], [8, null, 55, .34], [8, null, 64, .34]
            ]
          } }
        ]
      };
    })(),

    // ------------------------------------------------------------------ 4 Modus, 4/4, über liegendem Grundton (Grundton = 60)
    (() => {
      const beat = 0.68;
      return {
        id: "mode", beat, meter: "4/4", arrival: 8, end: 6.8, melody: [],
        takes: [
          { id: "piano", shift: 7, strength: GENTLE, sound: "dorian", tracks: { // G-Dorisch: Dorisch, große Sexte im Akkord auf der vierten Stufe
            piano: [
              [0, 1.5, 67, .60], [1.5, .5, 70, .58], [2, 1, 69, .70], [3, 1, 65, .58], [4, 1, 67, .62], [5, 1, 63, .56], [6, 2, 62, .58], [8, null, 60, .58],
              [0, 4, 36, .46], [4, 4, 36, .42], [8, null, 36, .44],
              ...broken([[.5, 1.5, [43, 51]], [2.5, 1.5, [45, 53]], [4.5, 1.5, [43, 51]], [6.5, 1.5, [46, 53]]], .38),
              [8, null, 43, .36], [8, null, 51, .38], [8, null, 55, .36], [9, null, 67, .36], [10, null, 72, .30]
            ] } },
          { id: "guitar", shift: 7, strength: GENTLE, sound: "mixolydian", tracks: { // G-Mixolydisch: Mixolydisch, kleine Septime im Akkord darunter
            piano: [[0, 1, 67, .60], [1, 1, 69, .62], [2, 1.5, 70, .72], [3.5, .5, 72, .60], [4, 1, 69, .64], [5, 1, 65, .58], [6, 2, 62, .60], [8, null, 60, .60], [9, null, 67, .34]],
            guitar: [
              ...broken([[0, 2, [36, 43, 52, 48]], [2, 2, [46, 50, 53, 50]], [4, 2, [41, 48, 53, 57]], [6, 2, [46, 50, 53]]], .54),
              ...strum(8, [36, 43, 48, 52, 55, 60], .44, beat)
            ],
            bass: [[0, 1.9, 24, .58], [2, 1.9, 22, .56], [4, 1.9, 29, .56], [6, 1.9, 22, .56], [8, null, 24, .56]]
          } },
          { id: "strings", shift: 5, strength: GENTLE, sound: "lydian", tracks: { // F-Lydisch: Lydisch, übermäßige Quarte im Akkord auf der zweiten Stufe
            piano: [[0, 1, 64, .58], [1, 1, 67, .62], [2, 1.5, 66, .72], [3.5, .5, 69, .60], [4, 1, 67, .64], [5, 1, 64, .56], [6, 2, 62, .58], [8, null, 64, .58], [9, null, 72, .36]],
            strings: tied([[0, 2, [52, 55, 60]], [2, 2, [54, 57, 62]], [4, 2, [52, 55, 60]], [6, 2, [50, 55, 59]], [8, null, [52, 55, 60]]], .40),
            bass: [[0, 1.95, 24, .62], [2, 1.95, 24, .56], [4, 1.9, 24, .58], [6, 1.9, 31, .58], [8, null, 24, .60]]
          } }
        ]
      };
    })(),

    // ------------------------------------------------------------------ 5 Rhythmus, 4/4. Takt 1 zeigt das Muster, Takt 2 macht Musik daraus
    (() => {
      const beat = 0.64;
      const on = (pattern, at) => pattern.map((pos, i) => [at + pos, (pattern[i + 1] ?? 4) - pos]);
      const comp = (pattern, tops, low, vel) => on(pattern, 4).flatMap(([at, dur], i) => [[at, dur, tops[i], vel + .08], [at, dur, at < 6 ? low[0] : low[1], vel * .62]]);
      const p1 = [0, 1, 1.5, 2, 3];
      const p2 = [0, .5, 1.5, 2, 3];
      const p3 = [0, 1.5, 2, 3];
      return {
        id: "rhythm", beat, meter: "4/4", arrival: 8, end: 6.6, melody: [],
        takes: [
          { id: "band", shift: 5, strength: FREE, tracks: { // F-Dur: Viertel, zwei Achtel, zwei Viertel
            perc: [
              ...p1.map(pos => [pos, "clave", pos ? .50 : .58]), ...p1.map(pos => [4 + pos, "clave", .26]),
              ...[0, 2, 4, 6].map(pos => [pos, "kick", .40]), ...[1, 3, 5, 7].map(pos => [pos, "hat", .26]), [8, "kick", .34]
            ],
            piano: [[0, 4, [55, 60, 64], .32], ...comp(p1, [69, 72, 74, 71, 67], [[60, 65], [59, 65]], .54), [8, null, 72, .62], [8, null, [55, 60, 64], .38], [9, null, 76, .36]],
            bass: [[0, 1.8, 36, .62], [2, 1.8, 33, .56], [4, 1.8, 29, .60], [6, 1.8, 31, .60], [8, null, 36, .58]]
          } },
          { id: "guitar", mix: { guitar: 1.5, perc: 1.1 }, shift: 2, strength: FREE, tracks: { // D-Dur: Synkope: Achtel, Viertel, Achtel, zwei Viertel
            perc: [
              ...p2.map(pos => [pos, "clave", pos ? .48 : .56]), ...p2.map(pos => [4 + pos, "clave", .22]),
              ...Array.from({ length: 15 }, (_, i) => [i * .5, "shaker", i % 2 ? .16 : .26])
            ],
            guitar: [[0, 4, [48, 55, 59, 64], .42], ...comp(p2, [72, 69, 72, 74, 71], [[57, 60, 64], [55, 59, 65]], .62), ...strum(8, [48, 55, 62, 64, 72], .48, beat)],
            bass: [[0, 1.4, 36, .60], [1.5, .5, 36, .46], [2, 1.8, 31, .56], [4, 1.4, 29, .58], [5.5, .5, 29, .46], [6, 1.8, 31, .58], [8, null, 36, .56]]
          } },
          { id: "piano", shift: -2, strength: FREE, tracks: { // B-Dur: Punktierte Viertel, Achtel, zwei Viertel
            piano: [
              ...on(p3, 0).map(([at, dur], i) => [at, dur, [67, 67, 67, 69][i], [.66, .56, .62, .60][i]]),
              ...comp(p3, [72, 69, 67, 71], [[60, 65], [59, 65]], .56),
              [0, 2, 48, .42], [1, 1, [55, 64], .32], [2, 2, 45, .42], [3, 1, [52, 60], .32],
              [4, 2, 41, .42], [5, 1, 53, .32], [6, 2, 43, .42], [7, 1, 55, .32],
              [8, null, 72, .62], [8, null, 48, .42], [8, null, [55, 64], .36], [9, null, 79, .32]
            ] } }
        ]
      };
    })(),

    // ------------------------------------------------------------------ 6 Neutral, 4/4, für Runden ohne passenden Klangbaustein
    (() => {
      const beat = 0.68;
      const melody = [[0, 1.5, 76, .60], [1.5, .5, 79, .60], [2, 2, 74, .66], [4, 1.5, 72, .60], [5.5, .5, 74, .56], [6, 2, 69, .60], [8, null, 67, .58]];
      return {
        id: "neutral", beat, meter: "4/4", arrival: 8, end: 6.8, melody,
        takes: [
          { id: "piano", shift: 1, strength: GENTLE, tracks: { // Des-Dur
            piano: [
              ...broken([[0, 2, [41, 48, 57, 60]], [2, 2, [40, 48, 55, 60]], [4, 2, [38, 45, 53, 57]], [6, 2, [43, 50, 60]]], .42),
              [8, null, 36, .42], [8, null, 48, .36], [8, null, 55, .34], [8, null, 64, .38], [9, null, 72, .38], [10, null, 74, .32]
            ] } },
          { id: "strings", shift: -4, strength: GENTLE, tracks: { // As-Dur
            strings: tied([[0, 2, [57, 60, 64]], [2, 2, [55, 60, 62]], [4, 4, [53, 57, 60]], [8, null, [55, 60, 64]]], .38),
            bass: [[0, 1.9, 41, .60], [2, 1.9, 40, .58], [4, 1.9, 38, .58], [6, 1.9, 43, .58], [8, null, 36, .60]],
            piano: [[9, null, 72, .38]]
          } },
          { id: "guitar", shift: -1, strength: GENTLE, tracks: { // H-Dur
            guitar: [
              ...broken([[0, 2, [53, 57, 60, 64]], [2, 2, [52, 55, 60, 62]], [4, 2, [50, 57, 60, 65]], [6, 2, [43, 55, 60]]], .52),
              ...strum(8, [48, 55, 62, 64, 67], .44, beat)
            ],
            strings: [[0, 2, 41, .42], [2, 2, 40, .42], [4, 2, 38, .42], [6, 2, 43, .42], [8, null, 48, .42]],
            piano: [[9, null, 72, .36]]
          } }
        ]
      };
    })()
  ]);
})();
