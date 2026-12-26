// =====================================================
// KLAVIERBEGLEITUNG NACH AKKORDEN (Artikel „Klavier nach Akkorden begleiten“)
// Hörbeispiele mit Bild: Klaviatur und Taktraster zeigen, welche Hand wann welche Tasten spielt.
//   data-comping-figure="hold"            Bild zu einem Muster aus PIANO_COMPING_PATTERNS
//   data-play-comping="broken,chorus"     Knopf in derselben .comping-example, spielt die Muster nacheinander
// Alle Muster laufen über C – G – Am – F und enden auf C. Bewusst nur weiße Tasten, damit sie jeder gleich nachspielen kann.
// =====================================================
"use strict";

// Tasten je Akkord (MIDI). bass: Grundton, oct: Grundton/Quinte/Oktave links, right: nächste Umkehrung rechts,
// root: Grundstellung rechts, low: Dreiklang tief links (absichtlich matschig)
const PIANO_COMPING_CHORDS = Object.freeze([
  { name: "C", bass: 48, oct: [36, 43, 48], right: [60, 64, 67], root: [60, 64, 67], low: [36, 40, 43] },
  { name: "G", bass: 43, oct: [43, 50, 55], right: [59, 62, 67], root: [67, 71, 74], low: [43, 47, 50] },
  { name: "Am", bass: 45, oct: [45, 52, 57], right: [60, 64, 69], root: [69, 72, 76], low: [45, 48, 52] },
  { name: "F", bass: 41, oct: [41, 48, 53], right: [60, 65, 69], root: [65, 69, 72], low: [41, 45, 48] }
]);

// Schläge in Achteln: [Start, Dauer, Töne]. Töne sind ein Feld des Akkords („right“) oder ein Ton daraus („oct.1“).
// ring: Töne klingen bis zum Taktende weiter wie mit Pedal
const PIANO_COMPING_HOLD_LEFT = [[0, 8, "bass"]];
const PIANO_COMPING_QUARTERS_RIGHT = [[0, 2, "right"], [2, 2, "right"], [4, 2, "right"], [6, 2, "right"]];
const PIANO_COMPING_ROLL_LEFT = [[0, 2, "oct.0"], [2, 2, "oct.1"], [4, 2, "oct.2"], [6, 2, "oct.1"]];
const PIANO_COMPING_PATTERNS = Object.freeze({
  hold: { bpm: 84, right: [[0, 8, "right"]], left: PIANO_COMPING_HOLD_LEFT },
  jumps: { bpm: 84, right: [[0, 8, "root"]], left: PIANO_COMPING_HOLD_LEFT },
  muddy: { bpm: 84, right: [[0, 8, "right"]], left: [[0, 8, "low"]] },
  pulse: { bpm: 84, right: PIANO_COMPING_QUARTERS_RIGHT, left: PIANO_COMPING_HOLD_LEFT },
  alternate: { bpm: 100, right: [[2, 2, "right"], [6, 2, "right"]], left: [[0, 2, "oct.0"], [4, 2, "oct.1"]], short: true },
  broken: {
    bpm: 76, ring: true, left: PIANO_COMPING_HOLD_LEFT,
    right: [0, 1, 2, 1, 0, 1, 2, 1].map((tone, i) => [i, 1, `right.${tone}`])
  },
  ballad: { bpm: 76, ring: true, right: [[0, 8, "right"]], left: PIANO_COMPING_ROLL_LEFT },
  groove: { bpm: 96, right: [[0, 3, "right"], [3, 3, "right"], [6, 2, "right"]], left: [[0, 4, "bass"], [4, 4, "bass"]] },
  waltz: { bpm: 104, eighths: 6, right: [[2, 2, "right"], [4, 2, "right"]], left: [[0, 6, "bass"]] },
  chorus: { bpm: 76, right: PIANO_COMPING_QUARTERS_RIGHT, left: [[0, 4, "oct.0", "oct.2"], [4, 4, "oct.0", "oct.2"]] },
  melody: {
    bpm: 76, left: PIANO_COMPING_ROLL_LEFT,
    // Eigene kleine Melodie aus Akkordtönen
    rightByChord: [
      [[0, 2, 64], [2, 2, 67], [4, 4, 72]],
      [[0, 2, 71], [2, 2, 67], [4, 4, 62]],
      [[0, 2, 64], [2, 2, 69], [4, 4, 72]],
      [[0, 2, 69], [2, 2, 67], [4, 4, 65]]
    ]
  }
});

const PIANO_COMPING_MIDDLE_C = 60;
const PIANO_COMPING_KEY_W = 18;
const PIANO_COMPING_KEY_H = 58;

let _pianoCompingFinish = null;

/** Alle Schläge eines Musters über einem Akkord: { hand, start, dur, midis } in Achteln. */
function getPianoCompingHits(key, chordIdx) {
  const pattern = PIANO_COMPING_PATTERNS[key];
  const chord = PIANO_COMPING_CHORDS[chordIdx];
  const resolve = tone => {
    if (typeof tone === "number") return tone;
    const [field, idx] = tone.split(".");
    return idx === undefined ? chord[field] : chord[field][Number(idx)];
  };
  const toHits = (hand, steps) => steps.map(([start, dur, ...tones]) => ({ hand, start, dur, midis: tones.flatMap(resolve) }));
  return [...toHits("right", pattern.rightByChord?.[chordIdx] || pattern.right), ...toHits("left", pattern.left)];
}

function getPianoCompingNoteName(midi) {
  return formatSpelledPitchName(SPELLED_LETTER_PCS.indexOf(normalizePitchClass(midi)));
}

/** Klaviatur von tief nach hoch. Der Ausschnitt gilt für alle vier Akkorde, damit beim Wechsel nichts springt. */
function buildPianoCompingKeyboardSVG(key, hits) {
  const all = PIANO_COMPING_CHORDS.flatMap((_, i) => getPianoCompingHits(key, i)).flatMap(hit => hit.midis);
  const low = Math.min(...all);
  const high = Math.max(...all);
  const handByMidi = new Map(hits.flatMap(hit => hit.midis.map(midi => [midi, hit.hand])));
  let whites = "";
  let blacks = "";
  let x = 0;
  let middleX = 0;
  for (let midi = low; midi <= high; midi++) {
    if (!SPELLED_LETTER_PCS.includes(midi % 12)) {
      blacks += `<rect class="comping-key-black" x="${x - 5.5}" y="0.5" width="11" height="34" rx="2"/>`;
      continue;
    }
    const hand = handByMidi.get(midi);
    whites += `<g class="comping-key${hand ? ` is-${hand}` : ""}" data-comping-midi="${midi}"><rect x="${x + 0.5}" y="0.5" width="${PIANO_COMPING_KEY_W}" height="${PIANO_COMPING_KEY_H}" rx="2.5"/>${
      hand ? `<text x="${x + 0.5 + PIANO_COMPING_KEY_W / 2}" y="${PIANO_COMPING_KEY_H - 7}">${getPianoCompingNoteName(midi)}</text>` : ""}</g>`;
    if (midi === PIANO_COMPING_MIDDLE_C) middleX = x + 0.5 + PIANO_COMPING_KEY_W / 2;
    x += PIANO_COMPING_KEY_W;
  }
  const y = PIANO_COMPING_KEY_H;
  return `<svg class="comping-keyboard" viewBox="0 0 ${x + 1} ${y + 20}" preserveAspectRatio="xMidYMin meet" aria-hidden="true" focusable="false">${whites}${blacks}` +
    `<path class="comping-middle-mark" d="M${middleX} ${y + 3}l3.5 5h-7z"/>` +
    `<text class="comping-middle-label" x="${middleX}" y="${y + 18}">${escapeHtml(tr("mittleres C", "middle C"))}</text></svg>`;
}

/** Bild eines Takts als Satz für Screenreader: „C-Akkord. Rechte Hand: C E G auf 1. Linke Hand: C auf 1.“ */
function describePianoCompingBar(chordIdx, hits) {
  const beat = start => `${Math.floor(start / 2) + 1}${start % 2 ? "+" : ""}`;
  const list = hand => hits.filter(hit => hit.hand === hand)
    .map(hit => tf("{notes} auf {beat}", "{notes} on {beat}", { notes: hit.midis.map(getPianoCompingNoteName).join(" "), beat: beat(hit.start) })).join(", ");
  return tf("Akkord {chord}. Rechte Hand: {right}. Linke Hand: {left}.", "{chord} chord. Right hand: {right}. Left hand: {left}.", {
    chord: PIANO_COMPING_CHORDS[chordIdx].name, right: list("right"), left: list("left")
  });
}

function buildPianoCompingBarHTML(key, chordIdx) {
  const hits = getPianoCompingHits(key, chordIdx);
  const eighths = PIANO_COMPING_PATTERNS[key].eighths || 8;
  const row = (hand, label) => `
    <span class="comping-hand is-${hand}">${escapeHtml(label)}</span>
    <div class="comping-lane">${hits.filter(hit => hit.hand === hand).map(hit =>
      `<span class="comping-hit is-${hand}" data-comping-start="${hit.start}" data-comping-end="${hit.start + hit.dur}" data-comping-midis="${hit.midis.join(" ")}" style="grid-column:${hit.start + 1} / span ${hit.dur}">${hit.midis.map(getPianoCompingNoteName).join(" ")}</span>`).join("")}</div>`;
  const counts = Array.from({ length: eighths }, (_, i) => `<span${i % 2 ? "" : ' class="is-beat"'}>${i % 2 ? "+" : i / 2 + 1}</span>`).join("");
  return `
    <div class="comping-bar" role="img" aria-label="${escapeHtml(describePianoCompingBar(chordIdx, hits))}" style="--comping-eighths:${eighths}">
      ${buildPianoCompingKeyboardSVG(key, hits)}
      <div class="comping-grid">
        <span></span><div class="comping-lane comping-counts">${counts}</div>
        ${row("right", tr("Rechts", "Right"))}
        ${row("left", tr("Links", "Left"))}
      </div>
    </div>`;
}

/** Zeigt einen Takt im Bild. Die Akkordknöpfe bleiben stehen, damit der Fokus nicht verloren geht. */
function showPianoCompingBar(figure, key, chordIdx) {
  if (figure.dataset.compingShown === `${key}:${chordIdx}`) return;
  figure.dataset.compingShown = `${key}:${chordIdx}`;
  figure.querySelector(".comping-view").innerHTML = buildPianoCompingBarHTML(key, chordIdx);
  figure.querySelectorAll("[data-comping-chord]").forEach(btn => {
    btn.setAttribute("aria-pressed", String(Number(btn.dataset.compingChord) === chordIdx));
  });
}

/** Hebt Schläge und Tasten hervor, die gerade klingen. eighth = -1 löscht die Markierung. */
function markPianoCompingEighth(figure, eighth) {
  const sounding = new Set();
  figure.querySelectorAll(".comping-hit").forEach(hit => {
    const isOn = eighth >= Number(hit.dataset.compingStart) && eighth < Number(hit.dataset.compingEnd);
    hit.classList.toggle("is-playing", isOn);
    if (isOn) hit.dataset.compingMidis.split(" ").forEach(midi => sounding.add(midi));
  });
  figure.querySelectorAll(".comping-key").forEach(el => el.classList.toggle("is-playing", sounding.has(el.dataset.compingMidi)));
}

/**
 * Spielt Takte direkt beim Tipp: bars = [{ key, chord, isFinal }], isFinal ist der gehaltene Schlussakkord.
 * onEighth(bar, eighth) folgt dem hörbaren Ton, onEnd kommt am Schluss, bei Abbruch oder vor der nächsten Wiedergabe.
 */
function playPianoComping(bars, { onEighth, onEnd }) {
  prepareAudioNonBlocking();
  if (typeof stopRhythmWheel === "function") stopRhythmWheel();
  audioEngine.stopPlayback();
  _pianoCompingFinish?.();
  const playbackId = audioEngine.playbackId;
  const startAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
  const timeline = [];
  let endSec = 0;
  for (const { key, chord, isFinal } of bars) {
    const pattern = PIANO_COMPING_PATTERNS[key];
    const eighthSec = 30 / pattern.bpm;
    const eighths = pattern.eighths || 8;
    const barAt = endSec;
    const hits = getPianoCompingHits(isFinal ? "hold" : key, chord);
    hits.forEach(({ hand, start, dur, midis }) => {
      const isMelody = hand === "right" && Boolean(pattern.rightByChord) && !isFinal;
      const length = pattern.ring && !isFinal && !isMelody ? eighths - start : Math.min(dur, eighths) * (pattern.short && !isFinal ? 0.6 : 0.96);
      const gain = isMelody ? 0.95 : (hand === "right" ? 0.72 : 0.7);
      const atSec = barAt + start * eighthSec;
      audioEngine.registerTimer(() => {
        if (audioEngine.playbackId !== playbackId) return;
        audioEngine.playInstrumentSample("piano", midis.map(midiToNote), length * eighthSec, 0, gain, { atTime: startAt + atSec });
      }, Math.max(0, atSec * 1000 - 85));
    });
    timeline.push({ key: isFinal ? "hold" : key, chord, atSec: barAt, eighthSec, eighths });
    endSec += eighths * eighthSec;
  }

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
      const eighth = Math.min(bar.eighths - 1, Math.floor((elapsed - bar.atSec) / bar.eighthSec));
      const next = `${bar.atSec}:${eighth}`;
      if (next !== current) {
        current = next;
        onEighth(bar, eighth);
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
    showPianoCompingBar(figure, key, 0);
    figure.querySelectorAll("[data-comping-chord]").forEach(btn => {
      btn.addEventListener("click", () => {
        const chord = Number(btn.dataset.compingChord);
        const shownKey = figure.dataset.compingShown.split(":")[0];
        playPianoComping([{ key: shownKey, chord }], {
          onEighth: (_, eighth) => markPianoCompingEighth(figure, eighth),
          onEnd: () => markPianoCompingEighth(figure, -1)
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
        onEighth: (bar, eighth) => {
          showPianoCompingBar(figure, bar.key, bar.chord);
          markPianoCompingEighth(figure, eighth);
        },
        onEnd: () => {
          btn.classList.remove("is-playing");
          action.textContent = label;
          showPianoCompingBar(figure, keys[keys.length - 1], 0);
          markPianoCompingEighth(figure, -1);
        }
      });
      // Breite halten, damit die Nachbarknöpfe nicht springen
      btn.style.minWidth = `${btn.offsetWidth}px`;
      btn.classList.add("is-playing");
      action.textContent = tr("Stopp", "Stop");
    });
  });
}
