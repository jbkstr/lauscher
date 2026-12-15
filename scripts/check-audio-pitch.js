// Kontrollierte Sweeps und Rückführung von Float-WAVs aus audio-audit.py.
// node scripts/check-audio-pitch.js docs/audio-audit/after > docs/audio-audit/after/pitch.csv
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const input = process.argv[2];
const ctx = vm.createContext({});
for (const name of ["music-utils.js", "tuner-dsp.js", "tuner.js"]) {
  const file = path.join(__dirname, "..", "js", name);
  vm.runInContext(fs.readFileSync(file, "utf8"), ctx, { filename: file });
}
const profiles = vm.runInContext("TUNER_DSP_PROFILES", ctx);
let errors = 0;
console.log("source,rate,profile,freq,fund,n,cents,clarity");
function run(source, samples, sr, key, hz, fund = "") {
  const profile = profiles[key];
  const signal = ctx.applyTunerBandpass(samples, sr);
  const prep = ctx.prepareTunerMainWorkBuffer(signal, sr);
  const { freq, clarity } = ctx.detectTunerPitchWithProfile(signal, sr, prep, ...profile.searchRange, profile, 0);
  const cents = freq ? 1200 * Math.log2(freq / hz) : null;
  console.log([source, sr, key, hz, fund, samples.length, cents, clarity].join(","));
  // Für stationäre synthetische Töne ist bereits die kleinste Intonationsaufgabe
  // (5 Cent) die Grenze. Ensemble-Aufnahmen separat musikalisch bewerten.
  if (source === "sweep" && (cents === null || Math.abs(cents) >= 5)) errors++;
}
for (const sr of [44100, 48000]) {
  for (const [key, n] of [["voice", 4096], ["chromatic", 8192]]) {
    for (let i = 0; i < 70; i++) {
      const hz = 70 * 2 ** (i / 18);
      for (const fund of [1, 0.1, 0]) {
        const samples = Float32Array.from({ length: n }, (_, j) => {
          const t = 2 * Math.PI * hz * j / sr;
          return 0.15 * (fund * Math.sin(t) + 0.8 * Math.sin(2*t) + 0.4 * Math.sin(3*t));
        });
        run("sweep", samples, sr, key, hz, fund);
      }
    }
  }
  if (!input) continue;
  const dir = path.join(input, String(sr));
  for (const name of fs.readdirSync(dir).sort()) {
    const match = name.match(/^note-(\w+)-mf-(\d+)\.wav$/);
    if (!match) continue;
    const [, stem, midi] = match;
    const key = ["strings","brass"].includes(stem) ? "sustained" : stem;
    const hz = 440 * 2 ** ((midi-69)/12);
    if (hz > profiles[key].searchRange[1] || (stem === "bass" && midi > 61) || (stem === "guitar" && midi > 84)) continue;
    const bytes = fs.readFileSync(path.join(dir,name));
    if (bytes.readUInt16LE(20) !== 3 || bytes.readUInt32LE(24) !== sr || bytes.toString("ascii",48,52) !== "data") {
      throw Error("Unerwartetes WAV-Format: " + name);
    }
    const length = stem === "voice" ? 4096 : 8192;
    const samples = Float32Array.from({ length }, (_, i) => bytes.readFloatLE(56 + 8*(i+Math.round(0.38*sr))));
    run(name, samples, sr, key, hz);
  }
}
if (errors) {
  console.error(errors + " synthetische Signale außerhalb der Toleranz");
  process.exitCode = 1;
}
