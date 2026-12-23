/**
 * Lauscher • Vortrag der Hörpausen: macht aus den Noten (js/listening-pause-score.js) eine Darbietung, die menschlich klingt.
 * Die erste Hörprobe hatte dieselbe Tempo- und Lautstärkekurve in jeder Zeile und klang für den Nutzer „robotisch“. Daraus folgt:
 * 1. Absicht: Jede Zeile hat eine eigene Geste (fragend, erzählend, aufblühend, heimkehrend …) mit eigenem Tempo, eigener
 *    Lautstärke und eigenem Ziel.
 * 2. Rubato: Das Tempo fließt zum Zielton, verweilt dort und atmet vor der nächsten Zeile. Darunter liegt eine langsame,
 *    zusammenhängende Schwankung (rosa Rauschen, wie in Messungen an Musikern), kein Würfeln je Ton.
 * 3. Hände: Mal kommt der Bass vor der Melodie, mal umgekehrt. Das Echo kommt, wenn der Klang verklungen ist.
 * 4. Gitarre: Eine Zeile bleibt bei einer Aufnahme (leise oder normal gezupft) und bei ähnlicher Stärke. Wechsel von Ton zu Ton
 *    klangen unregelmäßig statt menschlich.
 * 5. Streicher: Gemeinsame Töne bleiben liegen, neue beginnen mitten im Strich (skipSec) und überlappen den alten. Lange Töne
 *    wechseln den Bogen versetzt. Die Lautstärke folgt der ganzen Zeile. Welcher Strich passt, hängt vom Stück ab (PAUSE_BOWING).
 * even = die Engine gleicht aus, was die Streicheraufnahme von sich aus lauter und leiser wird. Gleicher seed = gleicher Vortrag.
 */
"use strict";

const PAUSE_FADE_SEC = 1.4;            // so lange verklingt am Ende alles gemeinsam
const PAUSE_LAST_REST_SEC = 1.3;       // so lange steht der letzte Klang, bevor er verklingt
const PAUSE_BOW_SEC = 2.5;             // so lange trägt ein Bogenstrich höchstens
const PAUSE_STRENGTH = 0.82;           // wie frei gespielt wird, vom Nutzer nach Hörprobe gewählt („Natürlich“)

/**
 * dyn: Lautstärke in dB am Anfang, am Ziel, danach und am Ende der Zeile. pace: Dauer eines Schlags am Anfang, auf dem Weg, am
 * Ziel, danach und am Ende. len: Länge der Zeile. goal/echo: so viel später (s) kommen Zielton und Echo. bass: so viel früher (s)
 * kommt der Bass, negativ = die Melodie geht voran. roll: Breite von Zusammenklängen (s). breath: Atem vor der nächsten Zeile (s).
 */
const PAUSE_GESTURES = Object.freeze({
  ask:     { dyn: [-5.5, -1, -5, -8.5],   pace: [1.24, .98, 1.08, .95, 1.14],   len: 1.03, goal: .045, echo: .060, bass: .030, roll: .060, breath: .11 },
  tell:    { dyn: [-.5, -3, -6, -7.5],    pace: [.97, .90, .95, .95, 1.10],     len: .93,  goal: -.014, echo: -.015, bass: -.020, roll: .022, breath: .02 },
  bloom:   { dyn: [-1.5, 4.5, -.5, -3.5], pace: [.95, .86, 1.24, 1.07, 1.03],   len: 1.03, goal: .030, echo: .080, bass: .015, roll: .042, breath: .15 },
  lean:    { dyn: [2.2, -2.2, -5, -7],    pace: [1.26, .93, .92, 1.0, 1.07],    len: .98,  goal: .006, echo: .025, bass: .045, roll: .032, breath: .06 },
  settle:  { dyn: [-3.5, -1.8, -7.5, -10], pace: [1.05, 1.03, 1.14, 1.17, 1.28], len: 1.12, goal: .055, echo: .110, bass: .036, roll: .085, breath: 0 },
  // Schlüsse: Das Ziel ist die Spannung davor, land = so viel später kommt die Landung
  swerve:  { dyn: [-3, 2.4, -4.5, -7],    pace: [1.08, .92, 1.10, 1.06, 1.05],  len: 1.0,  goal: .010, land: .110, echo: .06, bass: .028, roll: .070, breath: .12 },
  arrive:  { dyn: [-1, 3, .5, -5],        pace: [.96, .92, 1.14, 1.0, 1.10],    len: .97,  goal: .020, land: .035, echo: -.01, bass: .012, roll: .030, breath: .07 },
  swerveSoft: { dyn: [-4.5, .5, -7.5, -9], pace: [1.02, 1.0, 1.16, 1.12, 1.08], len: 1.05, goal: .035, land: .160, echo: .09, bass: .040, roll: .095, breath: .14 },
  home:    { dyn: [-2, 1.2, -3, -9],      pace: [1.04, .98, 1.18, 1.18, 1.28],  len: 1.10, goal: .030, land: .070, echo: .10, bass: .034, roll: .080, breath: 0 }
});
/** So nah klingt das Echo am Klavier (dB), in jeder Zeile anders */
const PAUSE_ECHO_DB = Object.freeze([-1.5, 1.2, -2.6, .4, -3.2]);

/**
 * Strich der Streicher, jeder nach Hörprobe gewählt. even: Anteil des Pegelausgleichs. tint: so viel dB heller je dB lauter,
 * dark/darkest/brightest: Grundfarbe, dunkelste und hellste Stelle (dB). share: Anteil an der Lautstärke der Zeile, swell:
 * Anteil davon innerhalb eines Tons, belly: so weit schwillt ein langer Ton an (dB). top/inner: Ober- und Unterstimmen. attack:
 * Einsatz (s) neu, im Legato, beim Bogenwechsel. lead: so viel früher (s). lap/release: so lange trägt der alte Klang weiter (s),
 * stepLap/stepRelease: ebenso, wenn eine Stimme nur einen Schritt weiterrückt. spread: so weit setzen die Stimmen versetzt ein (s).
 */
const PAUSE_BOWING = Object.freeze({
  natural: { even: 0, tint: 0, dark: 0, darkest: -6, brightest: 1, share: 1, swell: 1.2, belly: -.3, top: 1.6, inner: -1.2,
    attack: [.30, .20, .28], lead: .03, lap: .05, release: .38, stepLap: .05, stepRelease: .38, spread: 0 },
  // „Fa und Ti“ und das Cello unter der Gitarre: gleichmäßiger und dichter
  clear: { even: 1, tint: 1.1, dark: 0, darkest: -9, brightest: 3, share: 1, swell: 1, belly: 1, top: 1.6, inner: -1.2,
    attack: [.30, .26, .26], lead: .05, lap: .12, release: .46, stepLap: .12, stepRelease: .46, spread: 0 },
  // Schlüsse: Tragen die Streicher das Stück allein, klingt „clear“ schroff
  soft: { even: .7, tint: .3, dark: -2.5, darkest: -9, brightest: -1.5, share: .6, swell: 1, belly: 1, top: .6, inner: -.6,
    attack: [.32, .26, .26], lead: .05, lap: .30, release: .70, stepLap: .12, stepRelease: .40, spread: .02 }
});

/** Ergebnis: { notes für audioEngine.playClosingMusic, end = Beginn des Ausklangs, length = Stille, cells: [{ at, nameAt }] } */
const performListeningPause = (() => {
  const db = value => Math.pow(10, value / 20);
  const clamp = (value, lo, hi) => Math.max(lo, Math.min(hi, value));
  const same = (a, b) => Math.abs(a - b) < 1e-6;
  const force = PAUSE_STRENGTH;

  function curve(keys, x) {
    if (x <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) {
      const [x1, y1] = keys[i], [x0, y0] = keys[i - 1];
      if (x <= x1) return y0 + (y1 - y0) * (1 - Math.cos(Math.PI * (x - x0) / (x1 - x0 || 1))) / 2;
    }
    return keys[keys.length - 1][1];
  }

  function createRandom(seed) {
    let a = [...String(seed)].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261) >>> 0;
    const next = () => {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const spread = sd => sd * clamp(Math.sqrt(-2 * Math.log(next() || 1e-9)) * Math.cos(2 * Math.PI * next()), -2, 2);
    /** Rosa Rauschen über n Stützstellen: langsame Wellen sind groß, schnelle klein. Ergebnis mit Streuung 1 */
    const pink = n => {
      const out = new Array(n).fill(0);
      for (let step = Math.max(1, n); step >= 1; step /= 2) {
        const s = Math.max(1, Math.round(step)), keys = Array.from({ length: Math.ceil(n / s) + 2 }, () => spread(1));
        const phase = next() * s;
        out.forEach((_, i) => { const x = (i + phase) / s, k = Math.floor(x), f = x - k; out[i] += keys[k] * (1 - f) + keys[k + 1] * f; });
      }
      const mean = out.reduce((sum, v) => sum + v, 0) / n, sd = Math.sqrt(out.reduce((sum, v) => sum + (v - mean) ** 2, 0) / n) || 1;
      return out.map(v => (v - mean) / sd);
    };
    return { next, spread, pink };
  }

  /** Noten mit absoluten Schlägen, dazu Anfang und Ende jeder Zeile */
  function readScore(score) {
    const starts = [];
    let total = 0;
    score.cells.forEach(cell => { starts.push(total); total += cell.len; });
    const notes = score.cells.flatMap((cell, c) => Object.entries(cell.tracks).flatMap(([inst, list]) =>
      list.flatMap(([at, beats, what, vel, role = "", mark]) => {
        const base = { inst, cell: c, beat: starts[c] + at, vel, role };
        return inst === "perc" ? [{ ...base, kind: what }] : [].concat(what).map(midi => ({ ...base, beats, midi: midi + score.shift, ...mark }));
      })));
    return { starts, total, notes };
  }
  const byBeat = (a, b) => a.beat - b.beat || (a.midi || 0) - (b.midi || 0);

  /** Liegende Streicher: Derselbe Ton in zwei Akkorden hintereinander wird ein Ton */
  function tie(list) {
    const out = [];
    list.forEach(n => {
      const prev = out.find(o => o.midi === n.midi && o.beats !== null && same(o.beat + o.beats, n.beat));
      if (prev) prev.beats = n.beats === null ? null : prev.beats + n.beats;
      else out.push({ ...n });
    });
    return out;
  }

  /** Klangfarbe des Anschlags. Leise Klavier- und Gitarrentöne kommen aus der leisen Aufnahme */
  function colorPiano(note, vel, least) {
    const soft = vel <= .4 && note.midi >= 34 && note.midi <= 86;
    return {
      dynamic: soft ? vel : clamp(vel, .41, .94),
      shelf: clamp(24 * Math.log10(vel / (soft ? .4 : .65)), least, soft ? 0 : 3),
      ...(soft ? { shelfWithoutLayer: clamp(24 * Math.log10(vel / .65), least, 3) } : {})
    };
  }

  function performFree(score, rnd) {
    const { beat, cells } = score;
    const { starts, total, notes: raw } = readScore(score), bowing = PAUSE_BOWING[score.bowing || "natural"];
    const gestures = cells.map(cell => PAUSE_GESTURES[cell.gesture]);
    const notes = [...raw.filter(n => n.inst !== "strings"), ...tie(raw.filter(n => n.inst === "strings").sort(byBeat))].sort(byBeat);
    const stackOf = n => notes.filter(o => o.inst === n.inst && same(o.beat, n.beat));

    // Ziel jeder Zeile: der kräftigste Klangton, bei Schlüssen die Spannung vor der Landung
    const landings = cells.map((cell, c) => (gestures[c].land !== undefined ? starts[c] + cell.nameAt : null));
    const goals = cells.map((_, c) => landings[c] !== null ? landings[c] - 1
      : notes.filter(n => n.cell === c && n.role === "s").reduce((best, n) => (!best || n.vel > best.vel + 1e-6 ? n : best), null).beat);
    const cellAt = x => { let i = 0; while (i < cells.length - 1 && x >= starts[i + 1] - 1e-6) i++; return i; };
    const local = (x, c) => (x - starts[c]) / cells[c].len;

    // Schlag → Sekunde
    const STEP = 1 / 16, noise = rnd.pink(Math.ceil(total * 2) + 2);
    const sums = [0], breathAt = {};
    cells.forEach((cell, c) => {
      const g = gestures[c], goal = clamp(local(goals[c], c), .12, .8), [p0, p1, p2, p3, p4] = g.pace;
      const keys = [[0, p0], [goal * .6, p1], [goal, p2], [goal + (1 - goal) * .45, p3], [1, p4]];
      const steps = Array.from({ length: cell.len / STEP }, (_, k) => {
        const x = (k + .5) * STEP, pos = (starts[c] + x) * 2, i = Math.floor(pos), f = pos - i;
        return Math.pow(curve(keys, x / cell.len), force * 1.05) * (1 + .034 * force * (noise[i] * (1 - f) + noise[i + 1] * f));
      });
      const scale = Math.pow(g.len, force) / (steps.reduce((sum, v) => sum + v, 0) / steps.length);   // die Zeile verteilt ihre Zeit nur um
      steps.forEach(v => sums.push(sums[sums.length - 1] + v * scale * STEP * beat));
      breathAt[c + 1] = g.breath * force;
    });
    const clock = x => {
      const i = Math.min(sums.length - 2, Math.floor(x / STEP + 1e-6));
      let sec = sums[i] + (sums[i + 1] - sums[i]) * (x / STEP - i);
      for (let c = 1; c <= cellAt(x); c++) sec += breathAt[c] || 0;
      return sec;
    };

    // Lautstärke: Geste der Zeile, dazu eine langsame Welle je Hand
    const waves = {};
    const wave = (hand, x) => { const w = (waves[hand] ??= rnd.pink(Math.ceil(total * 2) + 2)), p = x * 2, i = Math.floor(p), f = p - i; return w[i] * (1 - f) + w[i + 1] * f; };
    const dyn = (x, c = cellAt(x)) => {
      const goal = clamp(local(goals[c], c), .02, .8), [a, b, d, e] = gestures[c].dyn;
      return curve([[0, goal < .03 ? b : a], [goal, b], [goal + (1 - goal) * .45, d], [1, e]], local(x, c)) * force;
    };
    // Streicher folgen der Linie über die Zeilen hinweg: kurz vor der nächsten Zeile schon auf dem Weg dorthin
    const bow = (x, share) => {
      const c = cellAt(x), next = starts[c] + cells[c].len, way = c < cells.length - 1 ? clamp((x - next + .5) / .5, 0, 1) : 0;
      return share * bowing.share * (dyn(x, c) * (1 - way) + (way ? dyn(next, c + 1) * way : 0)) + wave("strings", x) * .8 * force;
    };

    // Zeitliche Lage der Hände
    const drift = {};
    const wobble = (hand, sd) => (drift[hand] = .6 * (drift[hand] ?? rnd.spread(sd)) + rnd.spread(sd * .75)) * force / 1000;
    const pedals = {};
    const pedalAt = x => (pedals[x] ??= clock(x) + .05 + .11 * rnd.next());                          // mal früh, mal spät gewechselt

    const played = notes.map(n => {
      const c = n.cell, g = gestures[c], stack = stackOf(n), rank = stack.indexOf(n), top = rank === stack.length - 1;
      const bowed = n.inst === "strings", sound = n.role === "s", echo = n.role === "e", inCell = n.beat - starts[c];
      const isGoal = same(n.beat, goals[c]), isLanding = landings[c] !== null && same(n.beat, landings[c]);
      const share = sound || echo ? 1 : n.inst === "bass" ? .55 : .7;

      // Anschlag
      let level;
      if (bowed) level = bow(n.beat, share) + (top ? bowing.top : bowing.inner);
      else if (n.inst === "guitar") {
        // Gezupfte Töne tragen die Zeile gemeinsam, einzelne stechen nicht heraus
        level = dyn(n.beat, c) * share * .5 + wave("guitar", n.beat) * .5 * force + rnd.spread(.35) * force;
        if (!sound && !echo && n.strum === undefined) level += (rank === 0 && inCell % 3 === 0 ? 1 : -.6 + .6 * Math.sin(Math.PI * local(n.beat, c))) * force;
        if (n.strum !== undefined) level += (n.strum === n.of - 1 ? .8 : n.strum === 0 ? .4 : -.5) * force;
      } else {
        level = dyn(n.beat, c) * share + wave(n.inst + (sound ? "-s" : ""), n.beat) * 1.3 * force;
        if (n.inst === "piano") {
          level -= 1;
          if (echo) level += PAUSE_ECHO_DB[(c + score.id.length) % PAUSE_ECHO_DB.length] * force + (stack.length > 1 ? (top ? 1.4 : -1.6) * force : 0);
          else if (sound && stack.length > 1) level += top ? 1.8 * force : rank === 0 ? -1 * force : -3.2 * force;   // Oberstimme singt, Mitte tritt zurück
          else if (!sound) level += (inCell === 0 ? .8 : -1.6 * Math.sin(Math.PI * Math.min(1, inCell / 3))) * force;
          level += rnd.spread(.8) * force;
        }
      }
      const vel = clamp(n.vel * db(level), .07, .93);

      // Einsatz: Ziel und Landung lassen auf sich warten
      const pull = (isLanding ? g.land : isGoal ? g.goal : 0) * force;
      let shift;
      if (bowed) shift = pull * .8 - bowing.lead + rnd.spread(.014) + bowing.spread * [0, .7, -.5, .3][n.midi % 4];
      else if (n.inst === "bass") shift = pull * .85 - g.bass * .5 * force + wobble("bass", 7);
      else if (echo) {
        shift = g.echo * force + wobble("echo", 10);
        const of = n.of || stack.length, k = n.strum ?? rank;
        if (of > 1) shift += Math.min(.24, g.roll * force * (of - 1) * (of > 2 ? .62 : 1)) * Math.pow(k / (of - 1), .85);
      } else if (sound) {
        shift = pull + wobble("melody", n.inst === "guitar" ? 6 : 9);
        if (stack.length > 1) {                                                                       // Akkorde rollen von unten, die Oberstimme kommt zuletzt
          const width = Math.min(.17, (isLanding ? g.roll : .018 + g.roll * .35) * force * 1.25);
          shift += width * (Math.pow(rank / (stack.length - 1), .8) - 1);
        }
      } else if (n.strum !== undefined) shift = Math.min(.2, .045 * (n.of - 1) * (.8 + .4 * force)) * Math.pow(n.strum / (n.of - 1), .85) + rnd.spread(.004);
      else {
        shift = wobble(n.inst, n.inst === "guitar" ? 8 : 12) + (inCell === 0 ? -g.bass * force : 0);  // der Bass geht voran oder folgt
        if (inCell > 0) shift += .05 * beat * Math.sin(Math.PI * 2 * local(n.beat, c) + c * 1.9) * force; // die Figur zieht mal an, mal zögert sie
        if (stack.length > 1) shift += rank * (.008 + .012 * rnd.next()) * force;
      }
      return { ...n, at: Math.max(0, clock(n.beat) + shift), vel, share, bowed, melodic: sound && !bowed && n.inst !== "bass" && top };
    });

    const end = Math.max(...played.filter(n => n.cell === cells.length - 1).map(n => n.at)) + PAUSE_LAST_REST_SEC;

    /** Ein Streicherton aus einem oder mehreren Strichen. Jede Stimme wechselt den Bogen zu einer anderen Zeit */
    function bowStrokes(note, start, stop, releaseSec, until, connected) {
      const length = stop - start, strokes = Math.ceil(length / PAUSE_BOW_SEC), voice = [0, .34, -.3, .16][note.midi % 4];
      const latest = length - (until === null ? PAUSE_LAST_REST_SEC : 0);                            // kurz vor dem Ausklang kein neuer Strich
      const turns = Array.from({ length: strokes + 1 }, (_, i) => i === strokes ? length : Math.min((i && i + voice) / strokes * length, i ? latest : 0));
      const beats = (until ?? total) - note.beat, from = bow(note.beat, note.share), belly = length > 1.2 ? bowing.belly + .6 * rnd.next() : 0;
      const levelAt = sec => {
        const x = clamp(sec / length, 0, 1);
        return (bow(Math.min(total - .01, note.beat + beats * x), note.share) - from) * bowing.swell + belly * Math.sin(Math.PI * x);   // ein langer Ton atmet
      };
      const base = 26 * Math.log10(note.vel / .4) + bowing.dark, [fresh, legato, turn] = bowing.attack;
      return turns.slice(0, -1).map((a, i) => {
        const last = i === strokes - 1, joined = i > 0 || connected, dur = (last ? length : turns[i + 1] + .2) - a;
        const points = Array.from({ length: 13 }, (_, k) => [dur * k / 12, levelAt(a + dur * k / 12)]);
        return { inst: note.inst, midi: note.midi, beat: note.beat, role: note.role, vel: note.vel, at: start + a, dur, releaseSec: last ? releaseSec : .5, stroke: i,
          even: bowing.even, keepSame: true, attackSec: joined ? (i ? turn : legato) + .05 * rnd.next() : fresh + .08 * rnd.next(), skipSec: (joined ? .22 : .06) + .08 * rnd.next(),
          swell: points.map(([sec, value]) => [sec, db(value)]),
          shelf: clamp(base, bowing.darkest, bowing.brightest), tint: points.map(([sec, value]) => [sec, clamp(base + bowing.tint * value, bowing.darkest, bowing.brightest)]) };
      });
    }

    const out = played.flatMap(n => {
      const start = n.at, until = n.beats === null ? null : n.beat + n.beats, { share, bowed, melodic, cell, beats, strum, of, ...note } = n;
      let stop, releaseSec;
      if (until === null) {
        stop = Math.max(end - clamp((n.midi - 55) * .0016, 0, .05), start + .3);
        releaseSec = end + PAUSE_FADE_SEC - stop;
      } else {
        const followers = played.filter(o => o.inst === n.inst && same(o.beat, until));
        const nextAt = followers.length ? Math.min(...followers.map(o => o.at)) : clock(until);
        if (bowed) {                                                                                   // der alte Strich trägt, bis der neue da ist
          const step = followers.some(o => Math.abs(o.midi - n.midi) <= 2);                            // rückt die Stimme nur einen Schritt, reibt sich ein langer alter Ton
          stop = nextAt + (step ? bowing.stepLap : bowing.lap); releaseSec = step ? bowing.stepRelease : bowing.release;
        }
        else if (n.inst === "bass") { stop = nextAt - .01; releaseSec = .28; }
        else if (melodic && until < starts[cell] + cells[cell].len - 1e-6) { stop = nextAt + .05 + .05 * rnd.next(); releaseSec = .4; }  // Fingerlegato
        else { stop = Math.max(pedalAt(until), nextAt + .02); releaseSec = .42; }
        stop = Math.max(stop, start + .14);
      }
      if (bowed) return bowStrokes({ ...n }, start, stop, releaseSec, until, played.some(o => o.bowed && o !== n && o.beats !== null && same(o.beat + o.beats, n.beat)));
      const base = { ...note, dur: stop - start, releaseSec };
      if (n.inst === "piano") return { ...base, ...colorPiano(n, n.vel, -9), attackSec: .004 + .012 * clamp((.5 - n.vel) / .4, 0, 1) };
      if (n.inst === "guitar") {
        const soft = n.role !== "s";                                                                   // Begleitung und Echo leise gezupft, der Klang normal
        return { ...base, layer: soft ? .3 : .6, shelf: clamp(22 * Math.log10(n.vel / (soft ? .42 : .6)), -7, 3) };
      }
      return { ...base, shelf: clamp(28 * Math.log10(n.vel / .58), -10, 3) };
    });
    const land = c => (landings[c] !== null ? gestures[c].land * force : 0);
    return { notes: out, end, cells: cells.map((cell, c) => ({ at: clock(starts[c]), nameAt: clock(starts[c] + (cell.nameAt || 0)) + land(c) })) };
  }

  /** Mit Schlagwerk bleibt der Puls stabil, nur zum Schluss wird er ruhiger. Diese Fassung gefiel schon in der ersten Hörprobe */
  function performSteady(score, rnd) {
    const { beat, cells } = score, strength = .9;
    const { starts, total, notes } = readScore(score);
    const lastC = cells.length - 1, STEP = 1 / 32, sums = [0];
    cells.forEach((cell, c) => {
      const keys = c === lastC ? [[0, 1.05], [.5, 1.06], [1, 1.2]] : [[0, 1], [.7, 1], [1, 1.015]];
      for (let k = 0; k < cell.len / STEP; k++) sums.push(sums[sums.length - 1] + Math.pow(curve(keys, (k + .5) * STEP / cell.len), strength) * STEP * beat);
    });
    const clock = x => {
      const i = Math.min(sums.length - 2, Math.floor(x / STEP + 1e-6));
      return sums[i] + (sums[i + 1] - sums[i]) * (x / STEP - i);
    };
    const end = Math.max(clock(starts[lastC] + cells[lastC].len * .82), clock(starts[lastC]) + 1.2);
    const dyn = n => {
      const arc = -2.4 + 3.6 * Math.sin(Math.PI * Math.min(1, (n.cell + .55) / (lastC + .1)));
      return (arc + curve([[0, -.8], [.3, .7], [.6, -.2], [1, -2.2]], (n.beat - starts[n.cell]) / cells[n.cell].len)) * strength;
    };
    const drift = {};
    const wobble = (hand, sd) => (drift[hand] = .55 * (drift[hand] ?? rnd.spread(sd)) + rnd.spread(sd * .7)) * strength / 1000;
    const out = notes.sort(byBeat).map(({ cell, beats, strum, of, ...n }) => {
      const at = clock(n.beat), swing = dyn({ ...n, cell });
      if (n.inst === "perc") {
        const level = swing * .4 + rnd.spread(1) * strength, late = n.kind === "shaker" ? (n.beat % 1 ? .012 : .003) : -.002;
        return { ...n, at: Math.max(0, at + (late + rnd.spread(.0035)) * strength), vel: clamp(n.vel * db(level), .04, 1),
          shelf: clamp(1.4 * level - (n.kind === "clave" ? 3 : 0), -8, 0), rate: 1 + rnd.spread(.008) * strength };
      }
      const stack = notes.filter(o => o.inst === n.inst && same(o.beat, n.beat)), rank = stack.findIndex(o => o.midi === n.midi);
      const bass = n.inst === "bass", sound = n.role === "s", inner = !sound && !bass && stack.length > 2 && rank && rank < stack.length - 1;
      const vel = clamp(n.vel * db(swing * (sound ? .85 : bass ? .5 : .75) + rnd.spread(.9) * strength - (inner ? 1.2 * strength : 0)), .08, .92);
      let shift;
      if (strum !== undefined) { const x = strum / (of - 1); shift = Math.min(.15, (of - 1) * .042) * x * (1.35 - .35 * x) + rnd.spread(.003); }
      else if (sound) shift = wobble("lead", 4) - .006 * strength;
      else if (bass) shift = .007 * strength + wobble("bass", 4);
      else shift = wobble(n.inst, 5) + rank * (.007 + .004 * rnd.next()) * strength;
      const start = Math.max(0, at + shift), open = beats === null;
      const stop = open ? Math.max(end - clamp((n.midi - 55) * .0016, 0, .05), start + .3)
        : Math.max(clock(Math.min(total, n.beat + beats)) + (bass ? -.02 : .05 + .035 * rnd.next()), start + .12);
      return { ...n, at: start, vel, dur: stop - start, releaseSec: open ? end + PAUSE_FADE_SEC - stop : bass ? .3 : .34,
        shelf: clamp(28 * Math.log10(vel / (bass ? .58 : .55)), -9, 3) };
    });
    return { notes: out, end, cells: cells.map((cell, c) => ({ at: clock(starts[c]), nameAt: clock(starts[c]) })) };
  }

  return function performListeningPause(score, { seed = Math.random() } = {}) {
    const rnd = createRandom(`${score.id}-${seed}`);
    const result = score.steady ? performSteady(score, rnd) : performFree(score, rnd);
    result.notes.sort((a, b) => a.at - b.at);
    return { ...result, length: result.end + PAUSE_FADE_SEC };
  };
})();
