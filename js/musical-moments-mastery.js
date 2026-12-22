/**
 * Lauscher • Musik zu „Sitzt jetzt sicher“: Nennt die Bühne eine Stufe beim Namen (js/stage-moments.js), klingen dazu gut vier
 * Sekunden Musik aus deren Klängen, statt der gewohnten klingenden Antwort. Vier Charaktere wechseln sich ab: Aufblühen,
 * Kleines Lied, Choral und Spieluhr. Bisher für Intervalle, Akkorde und Kadenzen, überall sonst bleibt es wie gewohnt.
 * Hier stehen nur Noten und Auswahl; Abspielen, Ausklang und Überspringen übernimmt js/musical-moments.js.
 */
"use strict";

const LEVEL_MUSIC_ENABLED = true;

const LEVEL_MUSIC_CHARACTERS = Object.freeze(["bloom", "song", "choral", "musicbox"]);
const LEVEL_MUSIC_LEFT = 0.46;            // Anschlag der linken Hand
const LEVEL_MUSIC_MIN_MIDI = 33;          // tiefster Basston nach dem Transponieren (A1)

/**
 * Die Stücke, notiert in D, F und G (tonic). Eine Note ist [Einsatz s, MIDI-Töne, Anschlag, bis s, Töne in Moll]. Ohne „bis“
 * klingt sie bis zum gemeinsamen Ausklang (end). In Moll sinken Terz und Sexte von selbst (toMinorLevelNote), die fünfte Angabe
 * steht nur, wo das nicht reicht, etwa bei der Septime der III. Stufe.
 * Tonsatz: Kein Akkordwechsel ist kürzer als der vorige. Nach dem Schlussakkord (arrival) folgt der nächste Einsatz frühestens
 * nach einer Achtel, oder der Akkord perlt als ein Griff. degrees = Stufen, die ein Kadenz-Stück braucht (in Moll genauso).
 */
const LEVEL_MUSIC_PHRASES = (() => {
  const LH = LEVEL_MUSIC_LEFT;
  const strum = (at, notes, velocity, until) => notes.map((midi, i) => [at + i * ECHO_STRUM_SEC, [midi], velocity, until]);
  return Object.freeze({
    // ---------- Intervalle in D: Terz, Quinte und Oktave ----------
    interval: {
      tonic: 62,
      bloom: { // alle vom selben Ton aus, der Bass wandert dabei nach unten
        end: 3.3, arrival: 2.4,
        notes: [
          [0, [62], 0.6], [0, [50], LH, 0.48],
          [0.48, [66], 0.62], [0.48, [47], LH, 0.96],
          [0.96, [69], 0.66], [0.96, [43, 59], LH, 1.44],
          [1.44, [74], 0.72], [1.44, [45, 57], LH, 2.4],
          [2.4, [38, 50, 57], LH], [2.4, [78], 0.6]
        ]
      },
      song: { // Terz auf I, Quinte auf IV, Terz auf V, Oktave zum Schluss
        end: 3.45, arrival: 2.6,
        notes: [
          [0, [62], 0.58, 0.76], [0.26, [66], 0.7, 0.76], [0.26, [50, 57], LH, 0.76],
          [0.76, [67], 0.6, 1.52], [1.02, [74], 0.74, 1.52], [1.02, [43, 59], LH, 1.52],
          [1.52, [69], 0.6, 2.28], [1.78, [73], 0.7, 2.28], [1.78, [45, 55, 64], LH, 2.28],
          [2.28, [62], 0.58], [2.6, [74], 0.72], [2.6, [38, 50, 57, 66], LH]
        ]
      },
      choral: { // Oktave über I, Quinte über ii (in Moll über iv), Terz über V, dann der volle Akkord
        end: 3.35, arrival: 2.34,
        notes: [
          [0, [62, 69, 74], 0.74, 0.74], [0, [50], LH, 0.74],
          [0.74, [67, 74], 0.76, 1.48], [0.74, [52, 59], LH, 1.48, [43, 58]],
          [1.48, [69, 73], 0.78, 2.34], [1.48, [45, 57, 64], LH, 2.34],
          [2.34, [66, 69, 74], 0.76], [2.34, [38, 50, 57, 62], LH]
        ]
      },
      musicbox: { // Oktave, Quinte und Terz zum selben Ton hinunter
        end: 3.3, arrival: 2.06,
        notes: [
          [0, [86], 0.72, 0.5], [0.24, [74], 0.58, 0.78], [0, [62, 69], 0.48, 1.1],
          [0.5, [81], 0.72, 1.1], [0.78, [74], 0.58, 1.48],
          [1.1, [78], 0.74, 2.06], [1.48, [74], 0.58, 2.06], [1.1, [55, 62], 0.48, 2.06],
          [2.06, [38, 50, 57], 0.52], [2.06, [66, 74], 0.7], [2.72, [86], 0.5]
        ]
      }
    },

    // ---------- Akkorde in F: Stufen mit Septakkorden ----------
    seventh: {
      tonic: 65,
      bloom: { // Csus4 → C-Dur → C7 → Fmaj7
        end: 3.4, arrival: 2.46,
        notes: [
          [0, [48], 0.5, 2.46], [0.38, [55], 0.54, 2.46],
          [0.76, [65], 0.68, 1.28],
          [1.28, [64], 0.64],
          [1.82, [70], 0.66, 2.46],
          [2.46, [41, 53], LH], [2.46, [60], LH], ...strum(2.46, [69, 72, 76], 0.56)
        ]
      },
      song: { // Gm7 – C7 – Fmaj7, jeder Akkord gebrochen wie in der Übung
        end: 3.4, arrival: 2.34,
        notes: [
          [0, [70], 0.68, 1.1], [0.27, [74], 0.72, 1.1], [0.54, [77], 0.8, 1.1], [0, [43, 53], LH, 1.1],
          [1.1, [76], 0.78, 2.34], [1.39, [72], 0.68, 1.68], [1.68, [70], 0.72, 2.34], [1.1, [48, 55], LH, 2.34],
          [2.34, [69], 0.78], [2.34, [41, 48, 64], 0.5],
          [2.92, [76], 0.54]
        ]
      },
      choral: { // Gm7 – C7sus4 – C7 – Fmaj7, die Oberstimme geht D–C–B–A
        end: 3.35, arrival: 2.3,
        notes: [
          [0, [58, 65, 74], 0.74, 0.72], [0, [43], 0.5, 0.72],
          [0.72, [58, 65, 72], 0.74, 1.44], [0.72, [48], 0.5, 2.3],
          [1.44, [60, 64, 70], 0.76, 2.3],
          [2.3, [60, 69], 0.64], [2.3, [64], 0.54], [2.3, [41, 53], LH]
        ]
      },
      musicbox: { // zwei große Septakkorde fallen: B-Dur, dann F-Dur
        end: 3.4, arrival: 2.34,
        notes: [
          [0, [81], 0.66, 1.04], [0.24, [77], 0.6, 1.04], [0.49, [74], 0.6, 1.04], [0.76, [70], 0.58, 1.04], [0, [46, 53], 0.44, 1.04],
          [1.04, [76], 0.68], [1.38, [72], 0.6], [1.8, [69], 0.6], [1.04, [48, 57], 0.44, 2.34],
          [2.34, [65], 0.64], [2.34, [41, 53], 0.48], [2.92, [84], 0.48]
        ]
      }
    },

    // ---------- Akkorde in F: Stufen, in denen nur Dreiklänge vorkommen ----------
    triad: {
      tonic: 65,
      bloom: { // d-Moll baut sich auf, dann C-Dur und F-Dur
        end: 3.4, arrival: 2.42,
        notes: [
          [0, [50], 0.5, 1.2], [0.36, [57], 0.54, 1.2], [0.72, [65], 0.68, 1.2],
          [1.2, [48, 55], LH, 2.42], [1.2, [64], 0.64, 2.42], [1.76, [67], 0.66, 2.42],
          [2.42, [41, 53], LH], [2.42, [60], LH], ...strum(2.42, [69, 72, 77], 0.56)
        ]
      },
      song: { // Gm – C – F, jeder Akkord gebrochen
        end: 3.4, arrival: 2.34,
        notes: [
          [0, [70], 0.68, 1.1], [0.27, [74], 0.72, 1.1], [0.54, [79], 0.8, 1.1], [0, [43, 55], LH, 1.1],
          [1.1, [76], 0.78, 2.34], [1.39, [72], 0.68, 1.68], [1.68, [67], 0.72, 2.34], [1.1, [48, 55], LH, 2.34],
          [2.34, [69], 0.78], [2.34, [41, 48, 65], 0.5],
          [2.92, [77], 0.54]
        ]
      },
      choral: { // Gm – F mit C im Bass – C – F
        end: 3.35, arrival: 2.3,
        notes: [
          [0, [58, 67, 74], 0.74, 0.72], [0, [43], 0.5, 0.72],
          [0.72, [57, 65, 72], 0.74, 1.44], [0.72, [48], 0.5, 2.3],
          [1.44, [55, 64, 72], 0.76, 2.3],
          [2.3, [60, 69], 0.64], [2.3, [65], 0.54], [2.3, [41, 53], LH]
        ]
      },
      musicbox: { // zwei Dreiklänge fallen: B-Dur, dann F-Dur
        end: 3.4, arrival: 2.34,
        notes: [
          [0, [82], 0.66, 1.04], [0.24, [77], 0.6, 1.04], [0.49, [74], 0.6, 1.04], [0.76, [70], 0.58, 1.04], [0, [46, 53], 0.44, 1.04],
          [1.04, [81], 0.68], [1.38, [77], 0.6], [1.8, [72], 0.6], [1.04, [48, 57], 0.44, 2.34],
          [2.34, [69], 0.64], [2.34, [41, 53], 0.48], [2.92, [84], 0.48]
        ]
      }
    },

    // ---------- Kadenzen in G: leitereigene Stufen ----------
    diatonic: {
      tonic: 67,
      bloom: { // I – ii – V – I über liegendem Grundton, die Oberstimmen steigen
        end: 3.35, arrival: 2.16, degrees: ["i", "ii", "v"],
        notes: [
          [0, [43, 50], LH, 2.16], ...strum(0, [59, 62, 67], 0.42, 0.7),
          ...strum(0.7, [60, 64, 69], 0.44, 1.4),
          ...strum(1.4, [62, 66, 69], 0.47, 2.16),
          [2.16, [43, 50], LH], ...strum(2.16, [62, 67, 71], 0.46), [2.72, [74], 0.44]
        ]
      },
      song: { // vi – ii – V – I, die Melodie umspielt den Grundton
        end: 3.45, arrival: 2.6, degrees: ["vi", "ii", "v", "i"],
        notes: [
          [0, [67], 0.58, 0.76], [0.26, [71], 0.7, 0.76], [0, [52], LH, 0.76], [0.26, [59, 64], LH, 0.76],
          [0.76, [69], 0.6, 1.52], [1.02, [72], 0.74, 1.52], [0.76, [45], LH, 1.52], [1.02, [60, 64], LH, 1.52],
          [1.52, [66], 0.6, 2.6], [1.78, [69], 0.68, 2.6], [1.52, [50], LH, 2.6], [1.78, [57, 62], LH, 2.6],
          [2.6, [67], 0.7], [2.6, [43, 50, 59, 62], LH]
        ]
      },
      choral: { // iii – vi – ii – V – I, jeder Bass eine Quinte tiefer
        end: 3.45, arrival: 2.44, degrees: ["iii", "vi", "ii", "v", "i"],
        notes: [
          [0, [62, 66, 71], 0.6, 0.58, [62, 65, 70]], [0, [47], LH, 0.58],
          [0.58, [64, 67, 71], 0.62, 1.16], [0.58, [52], LH, 1.16],
          [1.16, [64, 69, 72], 0.68, 1.76], [1.16, [45], LH, 1.76],
          [1.76, [62, 66, 69], 0.64, 2.44], [1.76, [50], LH, 2.44],
          [2.44, [62, 67, 71], 0.66], [2.44, [43, 50, 55], LH]
        ]
      },
      musicbox: { // vi – iii – IV – I, von jedem Akkord eine gebrochene Terz
        end: 3.45, arrival: 2.56, degrees: ["vi", "iii", "iv", "i"],
        notes: [
          [0, [79], 0.66, 0.49], [0.24, [76], 0.58, 0.49], [0, [64], 0.42, 0.49],
          [0.49, [78], 0.66, 1.04, [77]], [0.76, [74], 0.58, 1.04], [0.49, [59], 0.42, 1.04],
          [1.04, [76], 0.66, 1.68], [1.35, [72], 0.58, 1.68], [1.04, [60], 0.42, 1.68],
          [1.68, [74], 0.66], [2.08, [71], 0.58], [1.68, [55], 0.42, 2.56],
          [2.56, [67], 0.56], [2.56, [43, 50, 59], LH]
        ]
      }
    },

    // ---------- Kadenzen in G: nur I, IV, V und vi, für Stufen ohne ii oder iii ----------
    primary: {
      tonic: 67,
      bloom: { // I – IV – V – I über liegendem Grundton
        end: 3.35, arrival: 2.16, degrees: ["i", "iv", "v"],
        notes: [
          [0, [43, 50], LH, 2.16], ...strum(0, [59, 62, 67], 0.42, 0.7),
          ...strum(0.7, [60, 64, 67], 0.44, 1.4),
          ...strum(1.4, [62, 66, 69], 0.47, 2.16),
          [2.16, [43, 50], LH], ...strum(2.16, [62, 67, 71], 0.46), [2.72, [74], 0.44]
        ]
      },
      song: { // vi – IV – V – I
        end: 3.45, arrival: 2.6, degrees: ["vi", "iv", "v", "i"],
        notes: [
          [0, [67], 0.58, 0.76], [0.26, [71], 0.7, 0.76], [0, [52], LH, 0.76], [0.26, [59, 64], LH, 0.76],
          [0.76, [67], 0.6, 1.52], [1.02, [72], 0.74, 1.52], [0.76, [48], LH, 1.52], [1.02, [60, 64], LH, 1.52],
          [1.52, [66], 0.6, 2.6], [1.78, [69], 0.68, 2.6], [1.52, [50], LH, 2.6], [1.78, [57, 62], LH, 2.6],
          [2.6, [67], 0.7], [2.6, [43, 50, 59, 62], LH]
        ]
      },
      choral: { // I – vi – IV – V – I
        end: 3.45, arrival: 2.44, degrees: ["i", "vi", "iv", "v"],
        notes: [
          [0, [62, 67, 71], 0.6, 0.58], [0, [55], LH, 0.58],
          [0.58, [64, 67, 71], 0.62, 1.16], [0.58, [52], LH, 1.16],
          [1.16, [64, 67, 72], 0.68, 1.76], [1.16, [48], LH, 1.76],
          [1.76, [62, 66, 69], 0.64, 2.44], [1.76, [50], LH, 2.44],
          [2.44, [62, 67, 71], 0.66], [2.44, [43, 50, 55], LH]
        ]
      },
      musicbox: { // vi – V – IV – I, der Bass geht in Schritten hinunter
        end: 3.45, arrival: 2.56, degrees: ["vi", "v", "iv", "i"],
        notes: [
          [0, [79], 0.66, 0.49], [0.24, [76], 0.58, 0.49], [0, [64], 0.42, 0.49],
          [0.49, [78], 0.66, 1.04], [0.76, [74], 0.58, 1.04], [0.49, [62], 0.42, 1.04],
          [1.04, [76], 0.66, 1.68], [1.35, [72], 0.58, 1.68], [1.04, [60], 0.42, 1.68],
          [1.68, [74], 0.66], [2.08, [71], 0.58], [1.68, [55], 0.42, 2.56],
          [2.56, [67], 0.56], [2.56, [43, 50, 59], LH]
        ]
      }
    }
  });
})();

// Halbtöne vom Grundton des gelösten Akkords zum Grundton des Stücks: C7 klingt in F-Dur weiter, Gm7 auch. Ohne Eintrag 0
const LEVEL_MUSIC_CHORD_HOME = Object.freeze({
  min: -2, m7: -2, m6: -2, "7": 5, sus4: 5, aug: 5, "7b9": 5, "7s9": 5, dim: 1, dim7: 1, m7b5: 1
});

/** Kleine Terz und kleine Sexte statt der großen. Der Leitton bleibt, die Dominante klingt wie in harmonischem Moll. */
function toMinorLevelNote(midi, tonic) {
  return [4, 9].includes(normalizePitchClass(midi - tonic)) ? midi - 1 : midi;
}

/** Grundstufe einer Kadenz-Antwort („ii65“ → „ii“, „V7“ → „v“). Zwischendominante und Neapolitaner gehören zu keiner. */
function getBaseCadenceDegree(key) {
  return key.includes("/") ? "" : (/^(vii|vi|iv|v|iii|ii|i)/i.exec(key)?.[0] || "").toLowerCase();
}

/** Intervall-Stufen: Dur oder Moll nach den Terzen der Stufe, ohne Terz nach den Sexten. Kommen beide vor, gilt Dur. */
function isMinorIntervalPool(pool) {
  const has = key => pool.includes(key);
  return has("m3") || has("M3") ? !has("M3") : has("m6") && !has("M6");
}

/** Welche Stücke zu einer Stufe passen: { sets (das erste passende zählt), minor, tonicMidi, degrees? } oder null */
function getLevelMusicScene(mode, level, ex) {
  if (INTERVAL_ECHO_MODES.includes(mode)) {
    const minor = isMinorIntervalPool(getIntervalPoolForLevel(level));
    const homes = INTERVAL_ECHO_HOMES[ex.targetItem?.key] || [];
    const home = homes.find(h => Boolean(h.minor) === minor);
    return home ? { sets: ["interval"], minor, tonicMidi: Math.min(ex.effectiveRootMidi, ex.targetMidi) + home.tonic } : null;
  }
  if (isChordMode(mode) || mode === JAZZ_VOICINGS) {
    const pool = mode === JAZZ_VOICINGS ? JAZZ_VOICING_LEVELS[level].keys
      : (isChordQualityMode(mode) ? CHORD_LEVEL_POOLS[level]
        : (isChordTypeInversionMode(mode) ? CHORD_TYPE_INVERSION_LEVELS : CHORD_INVERSION_LEVELS)[level].chordKeys);
    const chordKey = ex.chordKey || ex.targetItem?.key;
    const rootMidi = ex.targetItem?.rootMidi ?? ex.targetVoicing?.rootMidi;
    return {
      sets: [pool.some(key => ["7", "maj7", "m7"].includes(key)) ? "seventh" : "triad"],
      minor: false, tonicMidi: rootMidi + (LEVEL_MUSIC_CHORD_HOME[chordKey] || 0)
    };
  }
  if (isCadenceMode(mode) || isCadenceEndingMode(mode)) {
    const minor = ex.tonality === "minor";
    return {
      sets: ["diatonic", "primary"], minor, tonicMidi: ex.rootMidi || HARMONIC_DATA.roots[state.currentKey]?.midi,
      // Schlussarten fragen nach dem Weg, nicht nach einzelnen Stufen, dort passt jedes Stück
      degrees: isCadenceMode(mode) ? getCadencePoolForLevel(level, minor).map(getBaseCadenceDegree) : null
    };
  }
  if (mode === "modulation") {
    const target = modulationDestination(ex.signature, ex.minor, ex.reviewKey);
    return { sets: ["diatonic"], minor: target.minor, tonicMidi: notationKeyTonic(target.signature, target.minor).midi };
  }
  return null;
}

/** Ein Stück in der Tonart und dem Tongeschlecht der gelösten Aufgabe, als Notenliste wie bei der klingenden Antwort */
function buildLevelMusic({ sets, minor, tonicMidi, degrees }, characterId) {
  const set = sets.map(id => LEVEL_MUSIC_PHRASES[id])
    .find(({ [characterId]: phrase }) => !degrees || phrase.degrees.every(degree => degrees.includes(degree)));
  if (!set || !Number.isFinite(tonicMidi)) return null;
  const { end, notes } = set[characterId];
  // Der kürzeste Weg in die neue Tonart, aber nie unter den tiefsten Basston
  let shift = normalizePitchClass(tonicMidi - set.tonic + 6) - 6;
  if (Math.min(...notes.flatMap(note => note[1])) + shift < LEVEL_MUSIC_MIN_MIDI) shift += 12;
  const score = createEchoScore(end);
  notes.forEach(([at, major, velocity, until, minorNotes]) => {
    const midis = minor ? (minorNotes || major.map(midi => toMinorLevelNote(midi, set.tonic))) : major;
    score.add(at, midis.map(midi => midi + shift), velocity, until);
  });
  return { events: score.events.sort((a, b) => a.at - b.at), endSec: end };
}

let lastLevelMusicId = null;

/**
 * Die Charaktere wechseln reihum. Weil Stufen selten sicher werden, muss das auch über einen Neustart hinweg gelingen: Die Zahl
 * aller sicheren Stufen und bestandenen Auffrischungen im Profil wächst mit jedem Wechsel um eins, ein eigenes Feld ist unnötig.
 */
function pickLevelMusicCharacter(characters) {
  const changes = Object.values(state.profile?.levelStats || {})
    .reduce((sum, rec) => sum + (rec?.[4] === 1 ? 1 + (Number(rec[5]) || 0) : 0), 0);
  const turn = Math.max(0, changes - 1) % characters.length;
  const id = characters[turn] === lastLevelMusicId ? characters[(turn + 1) % characters.length] : characters[turn];
  lastLevelMusicId = id;
  return id;
}

/** Musik zur Stufe, die die Bühne gerade würdigt, oder null (dann klingt die gewohnte Antwort). */
function prepareLevelMusic(ex) {
  const change = LEVEL_MUSIC_ENABLED ? getStageMomentChange() : null;
  if (!change) return null;
  const [mode, level] = change.nodeKey.split(":");
  const scene = getLevelMusicScene(mode, Number(level), ex);
  if (!scene) return null;
  // Die hohen Töne der Spieluhr liegen für Streicher, Bläser, Gitarre und Stimme zu weit über ihren Aufnahmen
  const onlyPiano = audioEngine.getActiveChordStems().every(stem => stem === "piano");
  return buildLevelMusic(scene, pickLevelMusicCharacter(LEVEL_MUSIC_CHARACTERS.filter(id => onlyPiano || id !== "musicbox")));
}
