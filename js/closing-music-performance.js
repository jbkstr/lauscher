/**
 * Lauscher • Vortrag der Schlussmusik: Macht aus den Noten (js/closing-music-score.js) eine gespielte Fassung. Vom Nutzer am
 * 23.12.2026 gewählt, nachdem dieselben Noten im genauen Raster zu künstlich klangen.
 * 1. Atem: Das Tempo fließt zum Höhepunkt hin und gibt vor dem Schlussakkord nach, alle Instrumente atmen gemeinsam.
 * 2. Bogen: Die Lautstärke folgt der Phrase, der Tonhöhe und dem Takt. Die Melodie steht über der Begleitung.
 * 3. Anschlag: Leise Töne klingen weicher und dunkler, laute heller, wie bei Hammer, Finger oder Bogen.
 * 4. Hände: Die Melodie kommt einen Hauch vor der Begleitung, Akkorde rollen leicht, Bögen setzen weich an und schwellen.
 * 5. Rest: kleine zufällige Abweichungen je Hand. Mit neuem seed klingt dieselbe Phrase nie zweimal gleich.
 * Geeicht an 90 Aufnahmen ruhiger Klavierstücke (nur Kennzahlen): Umfang rund 14 dB, Akkordbreite rund 23 ms, Abweichung vom
 * Raster rund 7,5 %.
 */
"use strict";

const CLOSING_MUSIC_FADE_SEC = 1;     // so lange verklingen am Ende alle Töne gemeinsam
const CLOSING_MUSIC_MAX_END = 6.95;  // danach klingt alles gemeinsam aus, nach spätestens 8 Sekunden ist es still
const CLOSING_MUSIC_MAX_ROLL = 0.135; // ein gerollter Schlussakkord bleibt ein Griff

const CLOSING_MUSIC_SHAPES = {
  major: {
    tempo: [[0, 1.08], [1, 1], [2.5, .94], [4, .97], [4.6, 1.06], [5.3, .95], [7, 1], [8, 1.12], [9, 1.30]], after: 1.09, late: 0,
    dyn: [[0, -4], [2, -1.5], [4, 2.5], [5, .8], [6, 0], [7.5, -1.8], [8, -.5], [9, -3.5], [10, -6], [11, -8.5]]
  },
  minor: {
    tempo: [[0, 1.07], [1.5, .96], [3, .95], [4, 1.07], [5, .96], [6, 1.02], [7, 1.14], [8, 1.32]], after: 1.12, late: .1,
    dyn: [[0, -4], [1, -1], [2, .2], [4, 2.5], [5, -.3], [6, .8], [7, -1.2], [8, -4], [9, -7]]
  },
  cadence: {
    tempo: [[0, 1.05], [1.5, .96], [3, 1], [3.8, 1.16], [4.2, .96], [5.5, 1], [7, 1.14], [8, 1.34]], after: 1.12, late: .1, breath: [4],
    dyn: [[0, -2.5], [2, -.8], [3.5, -3], [4, .6], [6, 2.4], [7, .6], [8, -3], [9, -7]]
  },
  "cadence-choir": {
    tempo: [[0, 1.07], [1.5, .96], [2.4, 1.04], [3.5, .97], [5.5, 1], [7, 1.12], [8, 1.30]], after: 1.12, late: .1,
    dyn: [[0, -4], [2, 2.2], [4, -.3], [6, .4], [7, -1], [8, -2], [9, -5]]
  },
  mode: {
    tempo: [[0, 1.09], [1.2, .95], [2, 1.03], [2.6, 1.10], [3.5, .94], [5, 1], [6.5, 1.1], [8, 1.30]], after: 1.12, late: .1,
    dyn: [[0, -4], [1.5, -.6], [2, 2.6], [3.5, -.4], [4, .5], [6, -2], [8, -4], [9, -7], [10, -9]]
  },
  // Mit Schlagwerk bleibt der Puls stabil, erst der letzte Takt gibt nach
  rhythm: {
    tempo: [[0, 1.01], [2, .99], [4, .985], [6, 1], [7, 1.07], [8, 1.24]], after: 1.1, late: .08, steady: true,
    dyn: [[0, -1.5], [1, -2.2], [3, -.4], [4, -1], [6, 2], [7, 1], [8, -2], [9, -6]]
  },
  neutral: {
    tempo: [[0, 1.08], [1.4, .95], [2.4, 1.07], [3.6, .95], [5.5, .98], [6.6, 1.1], [8, 1.30]], after: 1.12, late: .1,
    dyn: [[0, -3], [1.5, 1.6], [2, 2.2], [3.5, -1.5], [4, .2], [5.5, .6], [6, -1.2], [8, -4], [9, -6.5], [10, -8.5]]
  }
};

/** Werkzeuge für den Vortrag, auch für die Begrüßungsmusik (js/welcome-music.js) */
const PERFORMANCE_TOOLS = (() => {
  const db = value => Math.pow(10, value / 20);
  const clamp = (value, lo, hi) => Math.max(lo, Math.min(hi, value));

  /** Weiche Kurve durch Stützpunkte [[x, y], …] */
  function curve(keys, x) {
    if (x <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) {
      const [x1, y1] = keys[i], [x0, y0] = keys[i - 1];
      if (x <= x1) return y0 + (y1 - y0) * (1 - Math.cos(Math.PI * (x - x0) / (x1 - x0))) / 2;
    }
    return keys[keys.length - 1][1];
  }

  /** Zufall mit festem Startwert, als Glockenkurve bis höchstens zwei Streuungen */
  function createRandom(seed) {
    let a = [...String(seed)].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261) >>> 0;
    const next = () => {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const spread = sd => sd * clamp(Math.sqrt(-2 * Math.log(next() || 1e-9)) * Math.cos(2 * Math.PI * next()), -2, 2);
    return { next, spread };
  }

  return { db, clamp, curve, createRandom };
})();

/**
 * Gespielte Fassung als Liste von Tönen: { inst, at, dur, midi, vel, releaseSec, attackSec?, dynamic?, shelf (Höhen in dB), swell? }.
 * Schlagwerk: { inst: "perc", at, kind, vel, shelf, rate }. Gleicher seed = gleicher Vortrag.
 */
const performClosingMusic = (() => {
  const { db, clamp, curve, createRandom } = PERFORMANCE_TOOLS;

  /** Alle Noten einer Fassung: { inst, beat, beats, midi, vel, arp?, strum?, of? }, Schlagwerk { inst: "perc", beat, kind, vel } */
  function listNotes(phrase, take, motif) {
    const notes = [];
    const add = (inst, list) => list.forEach(([at, beats, midis, vel, mark]) => [].concat(midis).forEach(midi =>
      notes.push({ inst, beats, midi: midi + take.shift, vel, ...mark, beat: mark?.at ?? at, from: at })));
    if (phrase.motifs) add("piano", phrase.motifs[motif]);
    add("piano", phrase.melody);
    Object.entries(take.tracks).forEach(([inst, list]) => {
      if (inst === "perc") list.forEach(([beat, kind, vel]) => notes.push({ inst, beat, from: beat, kind, vel }));
      else add(inst, list);
    });
    return notes.sort((a, b) => a.from - b.from);
  }

  /** Schlag → Sekunde: Tempokurve aufsummiert. Der Schlussakkord kommt zur geplanten Zeit, davor verteilt sich die Zeit neu. */
  function createClock(phrase, shape, strength) {
    const { beat, arrival } = phrase, STEP = 1 / 32;
    const pace = x => Math.pow(x < arrival ? curve(shape.tempo, x) : shape.after, strength);
    const sums = [0];
    for (let i = 0; i < arrival / STEP; i++) sums.push(sums[i] + pace((i + .5) * STEP) * STEP * beat);
    const arrivalAt = arrival * beat + shape.late * Math.min(1, strength);
    const scale = arrivalAt / sums[sums.length - 1];
    return x => {
      if (x >= arrival) return arrivalAt + (x - arrival) * beat * pace(arrival);
      const i = Math.floor(x / STEP);
      return scale * (sums[i] + (sums[i + 1] - sums[i]) * (x / STEP - i));
    };
  }

  /** Betonung im Takt in dB */
  function getMetricAccent(beatPos, meter) {
    const inBar = beatPos % (meter === "3/4" ? 3 : 4);
    if (inBar === 0) return .8;
    if (inBar % 1) return -1.2;
    return meter === "3/4" ? (inBar === 1 ? -1 : -.4) : (inBar === 2 ? .3 : -.7);
  }

  return function performClosingMusic(phrase, take, { motif = take.sound, seed = Math.random() } = {}) {
    const { strength } = take;
    const shape = CLOSING_MUSIC_SHAPES[`${phrase.id}-${take.id}`] || CLOSING_MUSIC_SHAPES[phrase.id];
    const rnd = createRandom(`${phrase.id}-${take.id}-${seed}`);
    const clock = createClock(phrase, shape, strength);
    const end = Math.min(CLOSING_MUSIC_MAX_END, phrase.end + .1 + shape.late);
    const notes = listNotes(phrase, take, motif);
    const pitched = notes.filter(n => n.midi);

    // Rollen: Die Oberstimme führt, der Rest begleitet
    const sameTime = n => pitched.filter(o => o.inst === n.inst && Math.abs(o.beat - n.beat) < 1e-6).sort((a, b) => a.midi - b.midi);
    const isLead = n => (n.inst === "piano" ? n.vel >= .45 : n.inst === "guitar" && n.vel >= .6) && sameTime(n).pop() === n;
    const leads = pitched.filter(isLead);
    const center = leads.reduce((sum, n) => sum + n.midi, 0) / (leads.length || 1);

    // Jede Hand schwankt für sich, mit etwas Gedächtnis
    const drift = {};
    const wobble = (hand, sd) => {
      drift[hand] = .55 * (drift[hand] ?? rnd.spread(sd)) + rnd.spread(sd * .7);
      return drift[hand] * strength / 1000;
    };
    const pedals = {};
    const pedalAt = pos => (pedals[pos] ??= clock(pos) + (.055 + .035 * rnd.next()) * Math.min(1.2, .4 + strength * .7));
    const dynAt = pos => curve(shape.dyn, pos) * strength;

    return notes.map(n => {
      const at = clock(n.beat);
      const accent = getMetricAccent(n.beat, phrase.meter) * strength;
      const offbeat = n.beat % 1 !== 0;

      if (n.inst === "perc") {
        const late = { hat: .007, shaker: offbeat ? .012 : .003, clave: -.002, kick: 0 }[n.kind];
        const level = Math.min(.6, accent * (n.kind === "shaker" ? 1 : .8) + dynAt(n.beat) * .5 + rnd.spread(1.1) * strength);
        return { ...n, at: Math.max(0, at + late * strength + rnd.spread(.0035) * strength), vel: clamp(n.vel * db(level), .05, 1),
          shelf: clamp(1.4 * level, -8, 0), rate: 1 + rnd.spread(.008) * strength };
      }

      const lead = isLead(n), arriving = n.beat === phrase.arrival, stack = sameTime(n), rank = stack.indexOf(n);
      const bowed = n.inst === "strings" || n.inst === "voice";

      // Lautstärke
      let level = dynAt(n.beat) * (lead ? .88 : n.inst === "bass" ? .5 : .8) + accent * (lead || n.inst === "bass" ? 1 : .6);
      if (lead) level += (clamp((n.midi - center) * .16, -1.4, 1.4) - 1.6 + rnd.spread(.6)) * strength;
      else level += rnd.spread(bowed ? .5 : 1.2) * strength - (n.inst === "piano" ? 1.8 : 0) * strength;
      if (n.arp !== undefined) level += (n.arp === 0 ? 1.4 : 1.2 * Math.sin(Math.PI * n.arp) - 1.8) * strength;
      else if (!lead && !bowed && stack.length > 2 && rank && rank < stack.length - 1) level -= 1.4 * strength;   // Mittelstimmen zurück
      if (n.strum !== undefined) level += (n.strum === n.of - 1 ? 1 : n.strum === 0 ? .4 : -1) * strength;
      const vel = clamp(n.vel * db(level), .08, .98);

      // Einsatz
      let shift = 0;
      if (n.strum !== undefined) {
        const span = Math.min(CLOSING_MUSIC_MAX_ROLL, (n.of - 1) * .042), x = n.strum / (n.of - 1);
        shift = span * (x * (1.35 - .35 * x)) + rnd.spread(.003);                                                  // Daumen erst breit, dann schneller
      } else if (n.inst === "piano" && arriving && stack.length > 2) {
        const span = Math.min(CLOSING_MUSIC_MAX_ROLL, (stack.length - 1) * (.010 + .026 * strength));
        shift = span * rank / (stack.length - 1) + rnd.spread(.003) * strength;                                     // Schlussakkord von unten nach oben
      } else if (lead) {
        const strummed = arriving && pitched.some(o => o.strum !== undefined);                                      // die Melodie landet mitten im Griff
        shift = strummed ? .045 : wobble("lead", shape.steady ? 4 : 7) - (.003 + .007 * vel) * strength;
      } else if (bowed) {
        shift = -.022 * strength + rnd.spread(.011) * strength;                                                     // Bogen und Stimme sprechen langsamer an
      } else if (n.inst === "bass") {
        shift = .007 * strength + wobble("bass", 4);
      } else {
        shift = wobble(n.inst, shape.steady ? 5 : 9) + rank * (.005 + .003 * rnd.next()) * strength;
        if (n.arp) shift -= .045 * phrase.beat * Math.sin(Math.PI * n.arp) * strength;                              // die Figur fließt zur Mitte hin
      }
      if (lead && offbeat) shift += (shape.steady ? .012 : .035) * phrase.beat * strength;                          // kurze Töne lehnen sich an den nächsten an
      const start = Math.max(0, at + shift);

      // Ende: Finger binden, das Pedal wechselt kurz nach der Harmonie, vor einer Atemstelle hebt sich die Hand
      let stop, releaseSec = .22;
      if (n.beats === null) {
        stop = end - clamp((n.midi - 55) * .0016, 0, .05) * strength;
        stop = Math.max(stop, start + .15);
        releaseSec = CLOSING_MUSIC_MAX_END + CLOSING_MUSIC_FADE_SEC - stop;
      } else {
        const until = n.beat + n.beats;
        const next = lead && leads.find(o => Math.abs(o.beat - until) < 1e-6);
        if (shape.breath?.includes(until)) stop = clock(until) - .07 * strength;
        else if (lead) stop = clock(until) + (next && next.midi === n.midi ? -.05 : .045) * strength;
        else if (n.inst === "bass" || bowed) stop = clock(until) + (bowed ? .05 : rnd.spread(.02)) * strength;
        else stop = pedalAt(until);
        stop = Math.max(stop, start + .12);
      }

      const out = { ...n, at: start, dur: stop - start, vel, releaseSec, lead };
      if (bowed) {
        // Schwellen und Nachlassen innerhalb des Tons, dazu folgt er weiter dem Bogen der Phrase
        out.attackSec = clamp(.06 + .05 * strength + .02 * rnd.next(), .05, .16);
        const from = n.beat, to = n.beats === null ? n.beat + 2 : n.beat + n.beats;
        out.swell = Array.from({ length: 9 }, (_, i) => {
          const x = i / 8;
          const bow = x < .45 ? -3 * Math.pow(1 - x / .45, 1.5) : -2.2 * Math.pow((x - .45) / .55, 1.5);
          return [x * (stop - start), db(bow * strength + .8 * (dynAt(from + (to - from) * x) - dynAt(from)))];
        });
        out.shelf = clamp(26 * Math.log10(vel / .4), -5, 2);
      } else if (n.inst === "piano") {
        // Bis .4 spielt die App die leise Aufnahme. Sie ist rund 5 dB dunkler, der Übergang ist damit fließend
        const soft = vel <= .4 && n.midi >= 34 && n.midi <= 86;
        out.dynamic = soft ? vel : clamp(vel, .41, .94);
        out.shelf = clamp(24 * Math.log10(vel / (soft ? .4 : .65)), -8, soft ? 0 : 4);
        if (soft) out.shelfWithoutLayer = clamp(24 * Math.log10(vel / .65), -8, 4);                                // falls sie noch nicht geladen ist
        out.attackSec = .004 + .010 * clamp((.5 - vel) / .4, 0, 1);
      } else {
        out.dynamic = .6;                                                                                          // eine Aufnahme, die Helligkeit folgt dem Anschlag
        out.shelf = clamp(28 * Math.log10(vel / (n.inst === "guitar" ? .55 : .58)), -9, 4);
      }
      return out;
    }).sort((a, b) => a.at - b.at);
  };
})();
