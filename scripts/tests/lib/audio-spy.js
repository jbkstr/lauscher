/**
 * Lauscher • Spy für die AudioEngine in der Test-Sandbox.
 *
 * Umhüllt jede Methode der echten audioEngine (Prototyp-Kette) mit einem Rekorder, der Name & Argumente mitschreibt
 * und dann die echte Methode aufruft. Ohne AudioContext kehren die Klang-Methoden früh zurück, die Ablauf-Logik
 * (registerTimer → setTimeout, playbackId, stopPlayback räumt Timer) läuft aber echt – zusammen mit den virtuellen
 * Timern des Harness lässt sich so eine komplette Wiedergabe in Millisekunden „abspielen“.
 *
 * Die Isolation des Harness stellt die eigenen Eigenschaften der audioEngine nach dem Test wieder her.
 */
"use strict";

// Methoden, die tatsächlich Klang erzeugen (für „spielt überhaupt etwas?“ und „nach dem Stopp ist Ruhe“)
const SOUND_METHODS = new Set([
  "playStep", "playFrequencies", "playRhythmSequence", "playSoundstageMix", "playIntonationCue", "playProductionTone",
  "playProductionNoiseEQ", "startProductionNoiseContinuous", "playDroneIntervalCue", "playRootPad", "triggerPercussion",
  "playPercussionSample", "playClosingMusic", "triggerNativePercussionSynth", "playExpressiveSynthDemo", "playInstrumentEnsembleDemo",
  "playInstrumentSample", "playOnboardingWelcomeMelody", "playWarmupNotes", "playWarmupBreathCue", "playWarmupBreathPulse",
  "playWarmupBreathTick", "playWarmupSirenGlide", "playStereoLRCheck", "startDroneGenerator",
]);

function installAudioSpy(engine, opts = {}) {
  const calls = [];
  const names = new Set();
  let proto = Object.getPrototypeOf(engine);
  while (proto && proto !== Object.prototype) {
    for (const name of Object.getOwnPropertyNames(proto)) {
      if (name === "constructor" || names.has(name)) continue;
      const desc = Object.getOwnPropertyDescriptor(proto, name);
      if (!desc || typeof desc.value !== "function") continue;
      names.add(name);
    }
    proto = Object.getPrototypeOf(proto);
  }
  const passthrough = opts.passthrough !== false;
  for (const name of names) {
    const real = engine[name];
    engine[name] = function spy(...args) {
      calls.push({ name, args, at: opts.now ? opts.now() : 0 });
      if (opts.override && Object.prototype.hasOwnProperty.call(opts.override, name)) {
        return opts.override[name].apply(engine, args);
      }
      return passthrough ? real.apply(engine, args) : undefined;
    };
  }
  return {
    calls,
    methods: names,
    reset() { calls.length = 0; },
    soundCalls() { return calls.filter(c => SOUND_METHODS.has(c.name)); },
    count(name) { return calls.filter(c => c.name === name).length; },
  };
}

module.exports = { installAudioSpy, SOUND_METHODS };
