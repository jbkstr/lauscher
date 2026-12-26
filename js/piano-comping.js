// =====================================================
// VOM AKKORDBLATT ZUM SONG (Artikel art-piano-comping)
// Hörbeispiele mit Bild: Klaviatur und Taktraster zeigen, welche Hand wann welche Tasten spielt.
//   data-comping-figure="groove"          Bild zu einem Muster aus PIANO_COMPING_PATTERNS
//   data-comping-start="2"                Akkord, der ohne Wiedergabe zu sehen ist (0 = C)
//   data-play-comping="verse,chorus"      Knopf in derselben .comping-example, spielt die Muster nacheinander
// Alle Muster laufen über C – G – Am – F und enden auf C. sheet → bass → voicing → groove → push → song fügen je eine Schicht hinzu.
// Bewusst nur weiße Tasten. Keine Nachspielungen echter Songs.
// =====================================================
"use strict";

// Töne je Akkord (MIDI). close: enge Dreiklänge wie vom Blatt. thumb + upper: offener Klang, in der das G in allen Akkorden liegen bleibt.
// line: Basston der Linie C–H–A–F, root: Grundton, big/octave: Refrain mit vier Tönen rechts und Oktaven links
const PIANO_COMPING_CHORDS = Object.freeze([
  { name: "C", close: [60, 64, 67], root: 48, line: 48, thumb: 64, upper: [67, 72], big: [60, 64, 67, 72], octave: [36, 48] },
  { name: "G", close: [59, 62, 67], root: 43, line: 47, thumb: 62, upper: [67, 74], big: [62, 67, 71, 74], octave: [43, 55] },
  { name: "Am", close: [60, 64, 69], root: 45, line: 45, thumb: 64, upper: [67, 72], big: [60, 64, 69, 72], octave: [45, 57] },
  { name: "F", close: [60, 65, 69], root: 41, line: 41, thumb: 65, upper: [67, 72], big: [60, 65, 69, 72], octave: [41, 53] }
]);

const PIANO_COMPING_STEPS = 16; // Sechzehntel je Viervierteltakt
const PIANO_COMPING_STEPS_PER_QUARTER = 4;

// Bassdrum-Rhythmus 1, „2 und“, 3. Vor F und vor der Rückkehr nach C führt ein kurzes G weiter
const getPianoCompingBassLine = (chord, idx) => {
  const start = [[0, 6, chord.line], [6, 2, chord.line]];
  if (idx === 2) return [...start, [8, 6, chord.line], [14, 2, 43]];
  if (idx === 3) return [...start, [8, 4, chord.line], [12, 4, 43]];
  return [...start, [8, 8, chord.line]];
};
const getPianoCompingOpenVoicing = chord => [chord.thumb, ...chord.upper];
// Obere Töne auf die Schläge, Daumen dazwischen
const getPianoCompingRock = (chord, from, to) => {
  const hits = [];
  for (let step = from; step < to; step += 2) {
    hits.push(step % 4 ? [step, 2, chord.thumb, "thumb"] : [step, 2, chord.upper]);
  }
  return hits;
};
// Der nächste Akkord kommt schon auf „4 und“ und liegt im neuen Takt noch („tie“)
const getPianoCompingPushed = (chord, next, middle) => [
  [0, 2, getPianoCompingOpenVoicing(chord), "tie"], ...middle, [14, 2, getPianoCompingOpenVoicing(next), "push"]
];

/**
 * right/left(chord, idx, next) → Schläge eines Takts als [Start, Dauer, Töne, Rolle?] in Sechzehnteln. Rollen: tie (liegt noch, wird nicht
 * neu angeschlagen), push (vorgezogener Akkord), thumb und soft (leiser), accent, fill (Einwurf). ring: Töne rechts klingen wie mit Pedal weiter.
 * symbols: Zusätze zum Akkordnamen auf dem Blatt. final: Schlussakkord [links, rechts].
 */
const PIANO_COMPING_OPEN_SYMBOLS = ["C", "G/B", "Am7", "Fsus2"];
const PIANO_COMPING_OPEN_FINAL = [[48], [64, 67, 72]];
const PIANO_COMPING_PATTERNS = Object.freeze({
  sheet: { bpm: 80, right: chord => [[0, 16, chord.close]], left: chord => [[0, 16, chord.root]], final: [[48], [60, 64, 67]] },
  bass: { bpm: 80, symbols: ["C", "G/B", "Am", "F"], right: chord => [[0, 16, chord.close]], left: getPianoCompingBassLine, final: [[48], [60, 64, 67]] },
  voicing: {
    bpm: 80, symbols: PIANO_COMPING_OPEN_SYMBOLS, right: chord => [[0, 16, getPianoCompingOpenVoicing(chord)]],
    left: getPianoCompingBassLine, final: PIANO_COMPING_OPEN_FINAL
  },
  groove: {
    bpm: 80, ring: true, symbols: PIANO_COMPING_OPEN_SYMBOLS, right: chord => getPianoCompingRock(chord, 0, 16),
    left: getPianoCompingBassLine, final: PIANO_COMPING_OPEN_FINAL
  },
  push: {
    bpm: 80, ring: true, symbols: PIANO_COMPING_OPEN_SYMBOLS, final: PIANO_COMPING_OPEN_FINAL, left: getPianoCompingBassLine,
    right: (chord, idx, next) => getPianoCompingPushed(chord, next, getPianoCompingRock(chord, 2, 14))
  },
  song: {
    bpm: 80, ring: true, symbols: PIANO_COMPING_OPEN_SYMBOLS, final: PIANO_COMPING_OPEN_FINAL, left: getPianoCompingBassLine,
    right: (chord, idx, next) => getPianoCompingPushed(chord, next, idx < 3 ? getPianoCompingRock(chord, 2, 14) : [
      ...getPianoCompingRock(chord, 2, 8), [8, 1, 76, "fill"], [9, 1, 74, "fill"], [10, 2, 72, "fill"], [12, 2, 69, "fill"]
    ])
  },
  verse: {
    bpm: 80, ring: true, symbols: PIANO_COMPING_OPEN_SYMBOLS, final: PIANO_COMPING_OPEN_FINAL, left: chord => [[0, 16, chord.line]],
    right: chord => [[0, 8, getPianoCompingOpenVoicing(chord), "soft"], [8, 8, chord.upper, "soft"]]
  },
  chorus: {
    bpm: 80, final: [[36, 48], [60, 64, 67, 72]],
    left: chord => [[0, 6, chord.octave], [6, 2, chord.octave], [8, 4, chord.octave], [12, 4, chord.octave]],
    right: (chord, idx, next) => [[0, 4, chord.big, "tie"], [4, 4, chord.big, "accent"], [8, 4, chord.big], [12, 2, chord.big, "accent"], [14, 2, next.big, "push"]]
  },
  broken: {
    bpm: 66, ring: true, symbols: PIANO_COMPING_OPEN_SYMBOLS, final: PIANO_COMPING_OPEN_FINAL, left: chord => [[0, 16, chord.line]],
    right: chord => Array.from({ length: 16 }, (_, step) => [step, 1, getPianoCompingOpenVoicing(chord)[[0, 2, 1, 2][step % 4]], step % 4 ? "thumb" : "soft"])
  },
  tresillo: {
    bpm: 124, ring: true, symbols: PIANO_COMPING_OPEN_SYMBOLS, final: PIANO_COMPING_OPEN_FINAL, left: chord => [[0, 16, chord.line]],
    right: chord => [2, 1, 0, 2, 1, 0, 2, 1].map((tone, i) => [i * 2, 2, getPianoCompingOpenVoicing(chord)[tone], tone === 2 ? "accent" : "thumb"])
  },
  six: {
    bpm: 84, steps: 12, ring: true, symbols: PIANO_COMPING_OPEN_SYMBOLS, final: PIANO_COMPING_OPEN_FINAL,
    left: chord => [[0, 6, chord.line], [6, 6, chord.line]],
    right: chord => [0, 1, 2, 1, 0].map((tone, i) => [2 + i * 2, 2, getPianoCompingOpenVoicing(chord)[tone], tone === 2 ? "soft" : "thumb"])
  },
  strum: {
    bpm: 96, symbols: PIANO_COMPING_OPEN_SYMBOLS, final: PIANO_COMPING_OPEN_FINAL, left: chord => [[0, 8, chord.line], [8, 8, chord.line]],
    right: chord => [[0, 4, "soft"], [4, 2, "accent"], [6, 4, "soft"], [10, 2, "soft"], [12, 2, "accent"], [14, 2, "soft"]]
      .map(([start, dur, role]) => [start, dur, getPianoCompingOpenVoicing(chord), role])
  }
});

// Lautstärke je Rolle: Bass und obere Töne tragen, der Daumen füllt nur
const PIANO_COMPING_GAIN = Object.freeze({ left: 0.74, right: 0.72, thumb: 0.42, soft: 0.56, accent: 0.86, push: 0.84, fill: 0.72, tie: 0.72 });
const PIANO_COMPING_MIDDLE_C = 60;
const PIANO_COMPING_KEY_W = 18;
const PIANO_COMPING_KEY_H = 58;

let _pianoCompingFinish = null;

function getPianoCompingSteps(key) {
  return PIANO_COMPING_PATTERNS[key].steps || PIANO_COMPING_STEPS;
}

/** Alle Schläge eines Musters über einem Akkord: { hand, start, dur, midis, role } in Sechzehnteln. */
function getPianoCompingHits(key, chordIdx) {
  const pattern = PIANO_COMPING_PATTERNS[key];
  const chord = PIANO_COMPING_CHORDS[chordIdx];
  const next = PIANO_COMPING_CHORDS[(chordIdx + 1) % PIANO_COMPING_CHORDS.length];
  return ["right", "left"].flatMap(hand => pattern[hand](chord, chordIdx, next)
    .map(([start, dur, tones, role = ""]) => ({ hand, start, dur, midis: [].concat(tones), role })));
}

function getPianoCompingNoteName(midi) {
  return formatSpelledPitchName(SPELLED_LETTER_PCS.indexOf(normalizePitchClass(midi)));
}

/** Akkordsymbol, der Basston nach dem Schrägstrich folgt den eingestellten Notennamen (G/H oder G/B). */
function getPianoCompingSymbol(key, chordIdx) {
  const symbol = PIANO_COMPING_PATTERNS[key].symbols?.[chordIdx] || PIANO_COMPING_CHORDS[chordIdx].name;
  return symbol.replace("/B", `/${getPianoCompingNoteName(47)}`);
}

/** Klaviatur von tief nach hoch. Der Ausschnitt gilt für alle vier Akkorde, damit beim Wechsel nichts springt. */
function buildPianoCompingKeyboardSVG(key, hits) {
  const all = PIANO_COMPING_CHORDS.flatMap((_, i) => getPianoCompingHits(key, i)).flatMap(hit => hit.midis);
  const low = Math.min(...all);
  const high = Math.max(...all);
  // Vorgezogene Töne und Einwürfe gehören nicht zum Griff und leuchten erst, wenn sie klingen
  const classByMidi = new Map();
  hits.forEach(({ hand, midis, role }) => midis.forEach(midi => {
    const isExtra = role === "push" || role === "fill";
    if (!isExtra || !classByMidi.has(midi)) classByMidi.set(midi, ` is-${hand}${isExtra ? " is-extra" : ""}`);
  }));
  let whites = "";
  let blacks = "";
  let x = 0;
  let middleX = 0;
  for (let midi = low; midi <= high; midi++) {
    if (!SPELLED_LETTER_PCS.includes(midi % 12)) {
      blacks += `<rect class="comping-key-black" x="${x - 5.5}" y="0.5" width="11" height="34" rx="2"/>`;
      continue;
    }
    const cls = classByMidi.get(midi);
    whites += `<g class="comping-key${cls || ""}" data-comping-midi="${midi}"><rect x="${x + 0.5}" y="0.5" width="${PIANO_COMPING_KEY_W}" height="${PIANO_COMPING_KEY_H}" rx="2.5"/>${
      cls ? `<text x="${x + 0.5 + PIANO_COMPING_KEY_W / 2}" y="${PIANO_COMPING_KEY_H - 7}">${getPianoCompingNoteName(midi)}</text>` : ""}</g>`;
    if (midi === PIANO_COMPING_MIDDLE_C) middleX = x + 0.5 + PIANO_COMPING_KEY_W / 2;
    x += PIANO_COMPING_KEY_W;
  }
  const y = PIANO_COMPING_KEY_H;
  return `<svg class="comping-keyboard" viewBox="0 0 ${x + 1} ${y + 20}" preserveAspectRatio="xMidYMin meet" aria-hidden="true" focusable="false">${whites}${blacks}` +
    `<path class="comping-middle-mark" d="M${middleX} ${y + 3}l3.5 5h-7z"/>` +
    `<text class="comping-middle-label" x="${middleX}" y="${y + 18}">${escapeHtml(tr("mittleres C", "middle C"))}</text></svg>`;
}

/** Name einer Zählzeit: im Viervierteltakt 1, 1e, 1+, 1a, im Sechsachteltakt 1 bis 6. */
function getPianoCompingCount(key, step) {
  if (getPianoCompingSteps(key) === 12) return String(step / 2 + 1);
  return `${Math.floor(step / 4) + 1}${["", "e", "+", "a"][step % 4]}`;
}

/** Bild eines Takts als Satz für Screenreader: „Akkord C. Rechte Hand: E G C auf 1. Linke Hand: C auf 1.“ */
function describePianoCompingBar(key, chordIdx, hits) {
  const list = hand => hits.filter(hit => hit.hand === hand && hit.role !== "tie")
    .map(hit => tf("{notes} auf {beat}", "{notes} on {beat}", { notes: hit.midis.map(getPianoCompingNoteName).join(" "), beat: getPianoCompingCount(key, hit.start) })).join(", ");
  return tf("Akkord {chord}. Rechte Hand: {right}. Linke Hand: {left}.", "{chord} chord. Right hand: {right}. Left hand: {left}.", {
    chord: getPianoCompingSymbol(key, chordIdx), right: list("right"), left: list("left")
  });
}

/** Eine Zeile je Taste, von hoch nach tief. Alle vier Takte bekommen gleich viele Zeilen, damit beim Abspielen nichts springt. */
function buildPianoCompingRowsHTML(key, hits, hand) {
  const getMidis = list => [...new Set(list.filter(hit => hit.hand === hand).flatMap(hit => hit.midis))].sort((a, b) => b - a);
  const rowCount = Math.max(...PIANO_COMPING_CHORDS.map((_, i) => getMidis(getPianoCompingHits(key, i)).length));
  const rows = getMidis(hits).map(midi => `
      <span class="comping-note">${getPianoCompingNoteName(midi)}</span>
      <div class="comping-lane">${hits.filter(hit => hit.hand === hand && hit.midis.includes(midi)).map(hit =>
        `<span class="comping-hit${hit.role ? ` is-${hit.role}` : ""}" data-comping-start="${hit.start}" data-comping-end="${hit.start + hit.dur}" data-comping-midi="${midi}" style="grid-column:${hit.start + 1} / span ${hit.dur}"></span>`).join("")}</div>`);
  while (rows.length < rowCount) rows.push('<span class="comping-note"></span><div class="comping-lane is-empty"></div>');
  const label = hand === "right" ? tr("Rechts", "Right") : tr("Links", "Left");
  return `<div class="comping-hand-rows is-${hand}"><span class="comping-hand" style="grid-row:span ${rowCount}">${escapeHtml(label)}</span>${rows.join("")}</div>`;
}

function buildPianoCompingBarHTML(key, chordIdx) {
  const hits = getPianoCompingHits(key, chordIdx);
  const steps = getPianoCompingSteps(key);
  const counts = Array.from({ length: steps / 2 }, (_, i) => {
    const count = getPianoCompingCount(key, i * 2);
    return count.length > 1 ? "<span>+</span>" : `<span class="is-beat">${count}</span>`;
  }).join("");
  return `
    <div class="comping-bar" role="img" aria-label="${escapeHtml(describePianoCompingBar(key, chordIdx, hits))}" style="--comping-steps:${steps};--comping-beats:${steps === 12 ? 2 : 4}">
      ${buildPianoCompingKeyboardSVG(key, hits)}
      <div class="comping-grid">
        <div class="comping-hand-rows"><span class="comping-hand"></span><span class="comping-note"></span><div class="comping-counts">${counts}</div></div>
        ${buildPianoCompingRowsHTML(key, hits, "right")}
        ${buildPianoCompingRowsHTML(key, hits, "left")}
      </div>
    </div>`;
}

/** Zeigt einen Takt im Bild. Die Akkordknöpfe bleiben stehen, damit der Fokus nicht verloren geht. */
function showPianoCompingBar(figure, key, chordIdx) {
  if (figure.dataset.compingShown === `${key}:${chordIdx}`) return;
  figure.dataset.compingShown = `${key}:${chordIdx}`;
  figure.querySelector(".comping-view").innerHTML = buildPianoCompingBarHTML(key, chordIdx);
  figure.querySelectorAll("[data-comping-chord]").forEach(btn => {
    const idx = Number(btn.dataset.compingChord);
    btn.textContent = getPianoCompingSymbol(key, idx);
    btn.setAttribute("aria-pressed", String(idx === chordIdx));
  });
}

/** Hebt Schläge und Tasten hervor, die gerade klingen. step = -1 löscht die Markierung, finalMidis zeigt nur den Schlussakkord. */
function markPianoCompingStep(figure, step, finalMidis = null) {
  const sounding = new Set((finalMidis || []).map(String));
  figure.querySelectorAll(".comping-hit").forEach(hit => {
    const isOn = !finalMidis && step >= Number(hit.dataset.compingStart) && step < Number(hit.dataset.compingEnd);
    hit.classList.toggle("is-playing", isOn);
    if (isOn) sounding.add(hit.dataset.compingMidi);
  });
  figure.querySelectorAll(".comping-key").forEach(el => el.classList.toggle("is-playing", sounding.has(el.dataset.compingMidi)));
}

/** Plant Takte zu Klängen { atSec, durSec, midis, gain } und zur Zeitleiste für die Markierung. */
function planPianoCompingBars(bars) {
  const sounds = [];
  const timeline = [];
  let barAt = 0;
  bars.forEach(({ key, chord, isFinal }, barIdx) => {
    const pattern = PIANO_COMPING_PATTERNS[key];
    const steps = getPianoCompingSteps(key);
    const stepSec = 60 / pattern.bpm / PIANO_COMPING_STEPS_PER_QUARTER;
    const add = (hand, start, durSteps, midis, role) => sounds.push({
      atSec: barAt + start * stepSec, durSec: durSteps * stepSec * 0.97, midis, gain: PIANO_COMPING_GAIN[role || hand]
    });
    const previous = bars[barIdx - 1];
    const isHeldOver = Boolean(previous) && getPianoCompingHits(previous.key, previous.chord).some(hit => hit.role === "push");
    if (isFinal) {
      add("left", 0, steps, pattern.final[0]);
      if (!isHeldOver) add("right", 0, steps, pattern.final[1]);
    } else {
      getPianoCompingHits(key, chord).forEach(({ hand, start, dur, midis, role }) => {
        if (role === "tie" && isHeldOver) return;
        let durSteps = pattern.ring && hand === "right" && role !== "fill" ? steps - start : dur;
        // Vorgezogene Akkorde klingen in den nächsten Takt hinein
        if (role === "push" && bars[barIdx + 1]) durSteps = dur + (bars[barIdx + 1].isFinal ? steps : (pattern.ring ? 8 : 4));
        add(hand, start, durSteps, midis, role);
      });
    }
    timeline.push({ key, chord, atSec: barAt, stepSec, steps, finalMidis: isFinal ? pattern.final.flat() : null });
    barAt += steps * stepSec;
  });
  return { sounds, timeline, endSec: barAt };
}

/**
 * Spielt Takte direkt beim Tipp: bars = [{ key, chord, isFinal }], isFinal ist der gehaltene Schlussakkord.
 * onStep(bar, step) folgt dem hörbaren Ton, onEnd kommt am Schluss, bei Abbruch oder vor der nächsten Wiedergabe.
 */
function playPianoComping(bars, { onStep, onEnd }) {
  prepareAudioNonBlocking();
  if (typeof stopRhythmWheel === "function") stopRhythmWheel();
  audioEngine.stopPlayback();
  _pianoCompingFinish?.();
  const playbackId = audioEngine.playbackId;
  const startAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
  const { sounds, timeline, endSec } = planPianoCompingBars(bars);
  sounds.forEach(({ atSec, durSec, midis, gain }) => {
    audioEngine.registerTimer(() => {
      if (audioEngine.playbackId !== playbackId) return;
      audioEngine.playInstrumentSample("piano", midis.map(midiToNote), durSec, 0, gain, { atTime: startAt + atSec });
    }, Math.max(0, atSec * 1000 - 85));
  });

  let current = "";
  let isDone = false;
  const finish = () => {
    if (isDone) return;
    isDone = true;
    if (_pianoCompingFinish === finish) _pianoCompingFinish = null;
    onEnd();
  };
  _pianoCompingFinish = finish;
  const follow = () => {
    if (isDone) return;
    const elapsed = getAudibleAudioClockSec() - startAt;
    if (audioEngine.playbackId !== playbackId || elapsed >= endSec + 0.4) {
      finish();
      return;
    }
    const bar = timeline.filter(entry => entry.atSec <= elapsed).pop();
    if (bar) {
      const step = Math.min(bar.steps - 1, Math.floor((elapsed - bar.atSec) / bar.stepSec));
      const next = `${bar.atSec}:${step}`;
      if (next !== current) {
        current = next;
        onStep(bar, step);
      }
    }
    requestAnimationFrame(follow);
  };
  follow();
}

/** Baut die Bilder eines geöffneten Artikels und verbindet Akkord- und Hörknöpfe. */
function setupPianoCompingExamples(rootEl) {
  rootEl.querySelectorAll("[data-comping-figure]").forEach(figure => {
    const key = figure.dataset.compingFigure;
    figure.innerHTML = `
      <div class="comping-chords" role="group" aria-label="${escapeHtml(tr("Akkord zeigen und anhören", "Show and hear a chord"))}">
        ${PIANO_COMPING_CHORDS.map((chord, i) => `<button type="button" class="comping-chord-btn" data-comping-chord="${i}">${chord.name}</button>`).join("")}
      </div>
      <div class="comping-view"></div>`;
    showPianoCompingBar(figure, key, Number(figure.dataset.compingStart || 0));
    figure.querySelectorAll("[data-comping-chord]").forEach(btn => {
      btn.addEventListener("click", () => {
        const chord = Number(btn.dataset.compingChord);
        const shownKey = figure.dataset.compingShown.split(":")[0];
        playPianoComping([{ key: shownKey, chord }], {
          onStep: (_, step) => markPianoCompingStep(figure, step),
          onEnd: () => markPianoCompingStep(figure, -1)
        });
        showPianoCompingBar(figure, shownKey, chord);
      });
    });
  });

  rootEl.querySelectorAll("[data-play-comping]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (btn.classList.contains("is-playing")) {
        audioEngine.stopPlayback();
        _pianoCompingFinish?.();
        return;
      }
      const keys = btn.dataset.playComping.split(",");
      const figure = btn.closest(".comping-example").querySelector("[data-comping-figure]");
      const action = btn.querySelector(".demo-action");
      const label = action.textContent;
      const bars = keys.flatMap(key => PIANO_COMPING_CHORDS.map((_, chord) => ({ key, chord })));
      playPianoComping([...bars, { key: keys[keys.length - 1], chord: 0, isFinal: true }], {
        onStep: (bar, step) => {
          showPianoCompingBar(figure, bar.key, bar.chord);
          markPianoCompingStep(figure, step, bar.finalMidis);
        },
        onEnd: () => {
          btn.classList.remove("is-playing");
          action.textContent = label;
          showPianoCompingBar(figure, keys[keys.length - 1], Number(figure.dataset.compingStart || 0));
          markPianoCompingStep(figure, -1);
        }
      });
      // Breite halten, damit die Nachbarknöpfe nicht springen
      btn.style.minWidth = `${btn.offsetWidth}px`;
      btn.classList.add("is-playing");
      action.textContent = tr("Stopp", "Stop");
    });
  });
}
