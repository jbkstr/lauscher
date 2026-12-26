/**
 * Lauscher · Vortrag von Übungstönen. Eine Klanggeste je Schritt, vom Raumklang
 * und von der Hüllkurve für Legato, Stopp und Sample-Ende unabhängig.
 */
"use strict";

const EXPRESSIVE_PLAYBACK = true;

// Zeit als Anteil der klingenden Dauer, Lautstärke in dB. Auf beiden Seiten
// eines Übergangs hat jede Stimme ihren eigenen Verlauf (wie bei Expression).
const PHRASE_CURVES = {
  lead: [[0, -5], [.23, -1], [.62, 2], [.86, 1.6], [1, -.8]],
  land: [[0, -2], [.19, 1], [.41, 2.5], [.66, .25], [.88, -4], [1, -8]],
  pair: [[0, -6], [.14, -1], [.51, 3.8], [.66, 3], [.91, -2], [1, -6.8]],
  arch: [[0, -4], [.21, .2], [.54, 2.9], [.78, 1.2], [1, -3.8]],
  drive: [[0, -1.8], [.26, .3], [.74, 2.8], [1, -1.8]],
  quick: [[0, -1], [.48, 1], [1, -.8]]
};
const PHRASE_PROFILES = {
  piano:   { spread: 21, swell: 0 },
  guitar:  { spread: 47, swell: 0 },
  strings: { spread: 22, swell: 1, attack: .102 },
  brass:   { spread: 17, swell: .78, attack: .044 },
  voice:   { spread: 32, swell: 1.06, attack: .124 },
  bass:    { spread: 0, swell: 0 }
};

// Die Quellaufnahmen sind unterschiedlich laut, auch im selben Velocity-Layer.
// Den Anfang beider tatsächlich gewählten Samples vergleichen. Pro Aufnahme
// einmal rechnen, keine Kopien halten. Bässe leicht absenken, Präsenz anheben.
const phraseLevelCache = new WeakMap();
function phraseSampleLevel(sample, sustained) {
  const b = sample?.buffer;
  if (!b?.getChannelData || !b.sampleRate || !b.numberOfChannels) return null;
  if (phraseLevelCache.has(b)) return phraseLevelCache.get(b);
  const from = Math.round((sample.trimOffsetSec || 0) * b.sampleRate);
  const to = Math.min(b.length, from + Math.round((sustained ? .65 : .45) * b.sampleRate));
  const hp = Math.exp(-2 * Math.PI * 50 / b.sampleRate);
  const lp = Math.exp(-2 * Math.PI * 1650 / b.sampleRate);
  let power = 0;
  for (let ch = 0; ch < b.numberOfChannels; ch++) {
    const data = b.getChannelData(ch);
    let dc = 0, low = 0;
    for (let i = from; i < to; i++) {
      dc += (1 - hp) * (data[i] - dc);
      const high = data[i] - dc;
      low += (1 - lp) * (high - low);
      const value = high + .58 * (high - low);
      power += value * value;
    }
  }
  const mean = power / ((to - from) * b.numberOfChannels);
  const level = mean > 1e-8 ? 10 * Math.log10(mean) : null;
  phraseLevelCache.set(b, level);
  return level;
}

function intervalPhrasing(first, second, index) {
  const pair = [first, second].map(EarLabSampledInstrument.noteToMidi);
  if (pair.includes(null)) return null;
  return { kind: "interval", pair, index };
}

function intervalNoteOptions(first, second, index, atTime) {
  return { atTime, legato: "melody", phrase: intervalPhrasing(first, second, index) };
}

// Frühe Reflexionen können den Grundton je nach Tonhöhe verstärken oder
// auslöschen. Die in Phase zurückkehrende Energie des tatsächlichen Raums
// abschätzen. Ein Wert je Ton und Impulsantwort, kein zusätzlicher Audiopfad.
const phraseRoomCache = new WeakMap();
function phraseRoomResponse(ir, midi) {
  let levels = phraseRoomCache.get(ir);
  if (!levels) {
    levels = new Map();
    phraseRoomCache.set(ir, levels);
  }
  if (levels.has(midi)) return levels.get(midi);
  const omega = 2 * Math.PI * EarLabSampledInstrument.midiToFreq(midi);
  const decay = Math.exp(-1 / (ir.sampleRate * .09));
  const cos = decay * Math.cos(omega / ir.sampleRate);
  const sin = decay * Math.sin(omega / ir.sampleRate);
  const l = ir.getChannelData(0), r = ir.getChannelData(1);
  const end = Math.min(ir.length, Math.round(.36 * ir.sampleRate));
  let response = 0, real = 1, imag = 0;
  for (let i = 0; i < end; i++) {
    response += real * (l[i] + r[i]) * .5;
    const previous = real;
    real = real * cos - imag * sin;
    imag = previous * sin + imag * cos;
  }
  for (const delay of ROOM_EARLY_DELAYS) response += ROOM_EARLY_GAIN * Math.cos(omega * delay);
  levels.set(midi, response);
  return response;
}

function intervalRoomDb(engine, stem, pair) {
  const ir = engine?.pianoReverb?.buffer;
  const wet = engine?.instrumentReverbMix?.[stem];
  // Beim obertonreichen Blech beschreibt der Grundton allein den Klang zu wenig.
  if (!ir || !wet || stem === "brass" || pair[0] === pair[1]) return 0;
  const diff = phraseRoomResponse(ir, pair[1]) - phraseRoomResponse(ir, pair[0]);
  // Nur anteilig korrigieren (Hallrückweg, Obertöne), nie mehr als 1,6 dB.
  return Math.max(-1.6, Math.min(1.6, 3 * wet * diff));
}

function intervalLevelDb(inst, pair, index, sustained, roomDb = 0, accent = .65) {
  // Der erste Ton muss für alle möglichen Antworten exakt gleich bleiben.
  const reference = -.85;
  if (index === 0) return reference;
  const levels = pair.map(midi => phraseSampleLevel(inst.chooseSample?.(midi), sustained));
  const diff = levels.includes(null) ? 0 : levels[1] - levels[0];
  // Extreme Registerunterschiede nur begrenzt ausgleichen. Die Größe des Intervalls hat keinen
  // eigenen Akzent. Der zweite Bogen erreicht sein Maximum früher als der erste.
  const goal = Math.sign(pair[1] - pair[0]) * accent - (sustained ? .9 : 0);
  return reference + Math.max(-5, Math.min(4, goal - diff - roomDb));
}

// Alle Zeiten bleiben relativ zum ursprünglichen Raster. Ein vorgezogener
// Schritt verschiebt also weder den nächsten Takt noch die nächste Schleife.
function sequencePhrasing(kind, index, count, beat) {
  return { kind, index, count, beat };
}

function sequenceGesture(phrase, duration) {
  const { kind, index, count, beat } = phrase;
  const last = index === count - 1;
  const pos = count > 1 ? index / (count - 1) : 0;
  const short = duration < .46;
  const shape = last ? "land" : short ? "quick" : "arch";
  if (kind === "cadence" && count > 1) {
    // Zur vorletzten Harmonie hinspielen, vor dem Ruhepunkt Luft lassen.
    const drive = index > 0 && index === count - 2;
    const push = index / Math.max(1, count - 2);
    return {
      index, shape: last ? "land" : drive ? "drive" : index ? "arch" : "lead",
      db: last ? -2.35 : -1.5 + 3.4 * push,
      delay: last ? Math.min(.082, duration * .055) : -Math.min(.04, duration * .045) * push,
      gate: drive ? 1.06 : 1
    };
  }
  if (kind === "scale" || kind === "arpeggio") {
    const arc = Math.sin(Math.PI * pos);
    const step = Math.min(.04, duration * .095);
    return {
      index, shape: last ? "land" : "quick", db: -1.7 + 3.25 * arc,
      delay: last ? step : step * (.55 * Math.sin(2 * Math.PI * pos) - .45 * arc),
      gate: kind === "arpeggio" ? 1 : .97 + .08 * pos
    };
  }
  // Im Diktat sind die Einsatzzeiten unveränderlich. Unbetonte Achtel
  // leichter loslassen, den Klang auf dem Zielton tragen.
  const weak = Number.isFinite(beat) && Math.abs(beat - Math.round(beat)) > .01;
  const arc = Math.sin(Math.PI * pos);
  return {
    index, shape, db: last ? -1.25 : -.55 + 1.55 * arc - (weak ? 1.75 : 0),
    delay: 0, gate: weak && short ? .87 : 1, melody: kind === "melody"
  };
}

function planStepPhrasing(mode, duration, opts) {
  const phrase = opts?.phrase;
  if (!EXPRESSIVE_PLAYBACK || phrase === false ||
      opts?.staccato || Number.isFinite(opts?.releaseSec)) return null;
  if (opts?.exactVoices) {
    // Bei notierten Stimmen bleibt der Satz einschließlich Artikulation exakt.
    if (phrase?.kind !== "score") return null;
    return { shape: duration < .46 ? "quick" : "arch", db: 0, delay: 0, gate: 1, exact: true };
  }
  if (phrase?.kind === "interval") {
    const { pair, index } = phrase;
    const up = pair[1] >= pair[0];
    const delay = index ? Math.min(duration * .06, up ? .034 : .047) : 0;
    return { pair, index, shape: index ? "land" : "lead", delay,
      gate: index ? (up ? 1.11 : .93) : .91, db: 0 };
  }
  if (mode === "interval-harmonic") return { shape: "pair", gate: .93, delay: 0, db: 0 };
  if (phrase) return sequenceGesture(phrase, duration);
  // MIDI, Freies Spiel, Dynamikaufgaben und fertig arrangierte Antworten
  // führen ihre eigene Anschlagsstärke und Artikulation.
  if (Number.isFinite(opts?.velocity) || !["interval", "chord", "cadence", "melody-note"].includes(mode)) return null;
  return { shape: duration < .46 ? "quick" : "arch", db: 0, delay: 0, gate: 1 };
}

/** Eigener Zufallsstrom pro Schritt: dieselben Finger und derselbe Versatz beim Wiederholen. */
function phraseRandom(index, stem) {
  let seed = 1931 + (index || 0);
  for (const c of stem) seed = Math.imul(seed, 31) + c.charCodeAt(0);
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function phraseEnvelope(inst, stem, plan, env, at, dur, velocity, engine) {
  const profile = PHRASE_PROFILES[stem];
  if (!plan || !profile || !inst.rawCtx?.createGain) return env;
  const { shape, pair, index } = plan;
  const { swell, attack, spread } = profile;
  // Kurze Akkorde nicht zum Arpeggio auseinanderziehen. Der gewählte
  // Klavierklang behält seine eigene Breite relativ zum Profil „Natürlich“.
  const tone = inst.getSoundProfile?.();
  const width = tone ? spread * tone.spreadMs / PIANO_TONE_PROFILES.natural.spreadMs : spread;
  const result = { ...env, spreadMs: Math.min(width, dur * 90), random: phraseRandom(index, stem) };
  if (plan.exact) {
    result.humanize = false;
  } else if (plan.melody) {
    // Keine abrupten Layerwechsel zwischen benachbarten Diktattönen.
    result.dynamic = .64;
  }
  if (pair) {
    // Dieselbe Anschlagsfarbe für beide Töne, auch bei sehr kräftigem Einsatz.
    result.dynamic = .64;
    result.humanize = false;
  }
  if (swell && !plan.exact) {
    result.attackSec ??= Math.min(dur * .22, dur > .53 ? attack : attack * .52);
    result.legatoOverlapSec = (inst.legatoOverlapSec || .04) + .026;
  }
  const release = tone?.releaseSec ?? inst.releaseSec;
  if (!plan.exact && release && !Number.isFinite(result.releaseSec)) {
    result.releaseSec = release * (shape === "land" ? 1.24 : shape === "quick" ? .58 : .75);
  }

  const level = pair
    ? intervalLevelDb(inst, pair, index, swell, index ? intervalRoomDb(engine, stem, pair) : 0, stem === "voice" ? .4 : .65)
    : plan.db * (swell ? .66 : 1);
  const curve = swell ? PHRASE_CURVES[shape] : [[0, 0], [.5, 0], [1, shape === "land" ? -1.6 : -.44]];
  // Kräftige, ausdrücklich gesetzte Anschläge nicht zusätzlich aufschaukeln.
  const headroom = Number.isFinite(velocity) ? Math.max(.25, Math.min(1, (1.1 - velocity) * 3)) : 1;
  const depth = plan.exact ? .45 : 1;
  const gain = inst.rawCtx.createGain();
  curve.forEach(([fraction, db], i) => {
    const total = level + db * (swell || 1) * depth;
    const value = 10 ** ((total > 0 && !pair ? total * headroom : total) / 20);
    if (!i) gain.gain.setValueAtTime(value, at);
    else gain.gain.exponentialRampToValueAtTime(value, at + dur * fraction);
  });
  connectAudioNodeToTarget(gain, result.outputNode || inst.targetNode);
  result.outputNode = gain;
  return result;
}
