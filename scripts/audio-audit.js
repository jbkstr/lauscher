// Testcode nur für scripts/audio-audit.py im temporären Chrome-Profil.
"use strict";
window.audit = (() => {
  const keys = Object.keys(SAMPLED_STEM_CONFIG);
  const all = Object.fromEntries(keys.map(k => [k, 1]));
  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
  const banks = {};
  let sr, cache, tests;
  const chords = [
    { notes: ["C4","E4","G4"], bass: "C3" }, { notes: ["C4","F4","A4"], bass: "F2" },
    { notes: ["B3","D4","F4","G4"], bass: "G2" }, { notes: ["C4","E4","G4"], bass: "C3" }
  ];
  const drums = ("kick snare hat tick accent clave cowbell shaker wood_accent wood_tick wood_sub " +
    "cowbell_accent cowbell_tick cowbell_sub rimshot_accent rimshot_tick rimshot_sub tom_low tom_mid " +
    "tom_high conga_low conga_high timpani timpani_low timpani_high cajon_bass cajon_slap djembe_bass djembe_slap").split(" ");

  function seedRandom() {
    let v = 19790312;
    Math.random = () => ((v = (Math.imul(1664525, v) + 1013904223) >>> 0) / 4294967296);
  }

  function tunerTests() {
    const rows = [];
    for (const [key, profile] of Object.entries(TUNER_DSP_PROFILES)) {
      for (const hz of [27.5, 41.203, 65.406, 82.407, 110, 220, 441.273, 880, 1760, 3520]) {
        const [lo, hi] = profile.searchRange;
        if (hz < lo || hz > hi) continue;
        for (const fundamental of [1, 0.1]) {
          const x = Float32Array.from({ length: sr > 64000 ? 16384 : 8192 }, (_, i) => {
            const t = 2 * Math.PI * i * hz / sr;
            return 0.15 * (fundamental * Math.sin(t) + 0.8 * Math.sin(2*t) + 0.4 * Math.sin(3*t));
          });
          const prep = prepareTunerMainWorkBuffer(x, sr);
          const { freq, clarity } = detectTunerPitchWithProfile(x, sr, prep, lo, hi, profile, 0);
          rows.push({ key, hz, fundamental, freq, clarity, cents: freq ? 1200*Math.log2(freq/hz) : null });
        }
      }
    }
    return rows;
  }

  // Stimmgerät und Metronom lädt die App erst bei Bedarf, die Prüfung braucht sie sofort.
  async function loadLazyAudio() {
    if (!await ensureLazyModulesLoaded(["tuner", "metronome"])) throw Error("Stimmgerät oder Metronom nicht geladen");
  }

  async function init(rate) {
    await loadLazyAudio();
    await audioEngine.preparePromise;
    sr = rate;
    cache = new Map();
    const decoder = new AudioEngine();
    decoder.rawCtx = new OfflineAudioContext(2, 128, sr);
    // App gibt Base64 nach dem Laden frei. Frische Original-Bundles laden und pro Rate einmal decodieren.
    const counts = {};
    for (const el of document.querySelectorAll("script[data-lazy-sample]")) {
      const k = el.dataset.lazySample;
      await new Promise((ok, fail) => {
        const tag = document.createElement("script");
        tag.onload = ok;
        tag.onerror = () => fail(new Error(el.dataset.lazySrc));
        tag.src = el.dataset.lazySrc;
        document.head.appendChild(tag);
      });
      const pack = window.EARLAB_SAMPLE_PACKS[k];
      const list = { mf: pack, ...pack.velocityLayers };
      for (const [layer, src] of Object.entries(list)) {
        const { bufferMap } = await decoder.decodeSamplePackBuffers(src, k !== "percussion");
        const num = Object.keys(bufferMap).length;
        if (!num || num !== Object.keys(src.notes).length) throw Error("Unvollständig: " + k + layer);
        counts[k + "-" + layer] = num;
        cache.set(src.notes, bufferMap);
        if (layer === "mf" && k !== "percussion") banks[k] = EarLabSampledInstrument.buildSampleList(bufferMap);
      }
    }
    return { counts, modes: Object.keys(EXERCISE_MODE_REGISTRY), pitch: tunerTests(),
      buffers: [...cache.values()].map(bank => Object.entries(bank).map(([note, v]) =>
        [note, v.buffer.duration, v.buffer.numberOfChannels, v.trimOffsetSec])) };
  }

  async function engine(test) {
    const e = new AudioEngine();
    e.rawCtx = new OfflineAudioContext(2, Math.round(test.seconds * sr), sr);
    // Der Offline-Kontext wird ausschließlich vom Testrahmen gestartet und fortgesetzt.
    e.rawCtx.resume = async () => {};
    e.buildAudioGraphSync(test.master ?? 0.67, false, test.mix);
    if (!test.fallback) {
      e.releasePackSourceStrings = () => {};
      e.decodeSamplePackBuffers = async pack => ({ bufferMap: cache.get(pack.notes), rawCtx: e.rawCtx });
      await e.loadSampledPacks(all);
      for (const k of keys) {
        if (!e.sampledStems[k]) throw Error("Kein Sampler: " + k);
        const layers = e[k].velocityLayerStore;
        if (layers) {
          layers.pick(0.3);
          layers.pick(1);
          await Promise.all(Object.values(layers.loading));
          if (!layers.samples.p || !layers.samples.f) throw Error("Layer fehlt: " + k);
        }
      }
    }
    const tone = test.profile || "natural";
    const room = ["dry", "concert"].includes(tone) ? tone : "natural";
    const mix = { ...STEM_REVERB_BY_CHAR[room] };
    if (tone === "focus") mix.piano = DEFAULT_PIANO_SOUND.reverb;
    if (tone === "warm") mix.piano = 0.34;
    e.setPianoSoundProfile(room, mix, tone);
    return e;
  }

  function cases(full) {
    tests = {};
    const add = (name, seconds, run, opts = {}) => { tests[name] = { seconds, run, ...opts }; };
    for (const k of keys) {
      const mix = { [k]: 0.9 };
      const bank = banks[k];
      const mid = k === "bass" ? 40 : 60;
      const step = (e, m, atTime, dur, opts) => e.playStep([midiToNote(m)], dur,
        k === "bass" ? midiToNote(m) : null, "melody-note", { atTime, ...opts });
      for (const [layer, velocity] of [["mf", undefined], ["p", 0.35], ["f", 1]]) {
        if (layer !== "mf" && !["guitar","piano"].includes(k)) continue;
        const low = layer === "mf" ? Math.min(36, bank[0].midi) : (k === "piano" ? 36 : 40);
        const high = layer === "mf" ? 96 : 84;
        for (let m = low; m <= high; m++) {
          if (!full && m !== mid) continue;
          add(`note-${k}-${layer}-${m}`, 2.8, e => step(e, m, 0.1, 1.15, { velocity }), { mix });
        }
      }
      if (k !== "bass") {
        // Identische Aufgaben pro Instrument, mit den echten Pegeln der Rotation.
        // Für LUFS-Vergleiche mit analyze-audio.py nach Aufgabe und Abtastrate gruppieren.
        const rotate = (name, seconds, run) => add("rotate-" + name + "-" + k, seconds, (e, later) => {
          e.setMixerGains(mix, INSTRUMENT_ROTATION_TRIMS);
          run(e, later);
        }, { mix, master: .85, profile: "focus" });
        rotate("melodic", 3, (e, later) => {
          const timing = getMelodicIntervalTiming(90);
          ["F3", "C4"].forEach((note, i) => {
            const at = .12 + i * timing.stepMs / 1000;
            later(at - .085, () => e.playStep([note], i ? timing.note2DurSec : timing.note1DurSec,
              null, "interval", intervalNoteOptions("F3", "C4", i, at)));
          });
        });
        rotate("harmonic", 3.8, e => e.playStep(["C4", "G4"], 2.4, null, "interval-harmonic", { atTime: .12 }));
        rotate("high", 2.2, e => e.playStep(["F5"], .85, null, "interval", { atTime: .12 }));
        rotate("open", 3.8, e => e.playStep(["E4", "G4", "E5", "C6"], 2.4, null, "cadence", { atTime: .12 }));
        rotate("echo", 2.6, e => {
          [["C4"], ["E4"], ["G4"], ["C3", "E4", "G4"]].forEach((notes, i) =>
            e.playStep(notes, i === 3 ? .6 : .24, null, "success-echo",
              { atTime: .12 + i * .24, velocity: .65, releaseSec: .3 }));
        });
        // Gleiche vier Tonpaare wie im Hörvergleich. Die echten Aufnahmen
        // und den gesamten Signalweg einschließlich Raum und Limiter prüfen.
        add("interval-balance-" + k, 10.6, (e, later) => {
          const timing = getMelodicIntervalTiming(76);
          [["C4", "E4"], ["D4", "A4"], ["C5", "G4"], ["A4", "F#4"]].forEach((pair, i) => {
            pair.forEach((note, j) => {
              const at = .16 + i * 2.52 + j * timing.stepMs / 1000;
              later(at - .085, () => e.playStep([note], j ? timing.note2DurSec : timing.note1DurSec,
                null, "interval", intervalNoteOptions(pair[0], pair[1], j, at)));
            });
          });
        }, { mix });
      }
      add("phrase-" + k, 7.3, e => {
        [mid-12,mid,mid+12].forEach((m,i) => step(e, m, 0.1+i, 0.72));
        [0,2,4,5,7,9,11,12].forEach((n,i) => step(e, mid+n, 3.2+i*0.22, 0.24, { legato: true }));
        [0,0,0,0,0,0].forEach((n,i) => step(e, mid, 5.2+i*0.105, 0.14));
      }, { mix });
      add("long-" + k, 7, e => step(e, mid, 0.1, 5.5), { mix });
      add("fallback-" + k, 2.6, e => step(e, mid, 0.1, 1.1), { mix, fallback: true });
    }
    for (const profile of ["natural","dry","concert","focus","warm"]) {
      add("lesson-" + profile, 8, e => {
        e.playStep(["C4"], 0.48, null, "interval", { atTime: 0.1 });
        e.playStep(["G4"], 0.6, null, "interval", { atTime: 0.7 });
        e.playStep(["C4","G4"], 1, null, "interval-harmonic", { atTime: 1.6 });
        chords.forEach((c,i) => e.playStep(c.notes, 0.78, c.bass, "cadence", {atTime: 3+i*0.78}));
      }, { profile });
    }
    add("phrased-cadence", 7.6, (e, later) => {
      const t = getCadenceStepTiming(84, "4/4");
      chords.forEach((c, i) => {
        const atTime = .15 + i * t.stepMs / 1000;
        later(atTime - .09, () => e.playStep(c.notes, i === 3 ? t.finalDurSec : t.stepDurSec, c.bass,
          "cadence", { atTime, phrase: sequencePhrasing("cadence", i, chords.length) }));
      });
    }, { mix: all });
    add("phrased-dictation", 5.2, e => {
      const notes = ["D4", "F4", "E4", "A4", "G4", "F4", "E4", "D4"];
      notes.forEach((note, i) => e.playStep([note], i === 7 ? 1 : .4, null, "melody-note", {
        atTime: .15 + i * .4, legato: "melody", velocity: i % 2 ? .84 : .98,
        phrase: sequencePhrasing("melody", i, notes.length, i / 2)
      }));
    }, { mix: { piano: .7, strings: .6 } });
    add("bass-groove", 4, e => e.playInstrumentSample("ebass", ["E1","E1","G1","A1","B1","E2"], 0.65, 260, 1, { articulation:"legato" }));
    add("interval-drone", 4.5, e => e.playDroneIntervalCue(["C3","C4"],["E4"],{delayMs:1100}));
    for (const key of ["early","exact","late","swing","poly32"]) {
      const grooveKind = ["swing","poly32"].includes(key) ? "style" : "micro";
      const pattern = buildRhythmGrooveEvents({grooveKind, microMagMs:40},key,120);
      add("groove-"+key, 4.8, e => e.playRhythmSequence(pattern.events));
    }
    for (const wave of ["sine","triangle","square","sawtooth"]) {
      add("wave-"+wave,2.4,e => e.playFrequencies([440],1.6,wave));
    }
    add("inversions", 7, e => ["C4 E4 G4","E4 G4 C5","G3 C4 E4","C4 Eb4 G4","B3 D4 F4","G3 B3 D4 F4"]
      .forEach((ch,i) => e.playStep(ch.split(" "), 0.7, null, "cadence", {atTime: 0.1+i*0.88, legato:false})));
    for (const articulation of ["legato","staccato"]) {
      add(articulation, 4, e => e.playInstrumentSample("violin", ["D4","F4","A4","D5","A4","F4","D4"], 0.4, 275, 1, { articulation }));
    }
    for (const suffix of ["", "-mobile", "-stop"]) {
      add("tremolo" + suffix, 3, (e, later) => {
        if (suffix === "-mobile") e.maxGlobalVoices = 28;
        e.playInstrumentSample("strings", ["D4","F4","A4"], 1.6, 0, 1, { articulation:"tremolo" });
        if (suffix === "-stop") later(0.22, () => e.stopPlayback());
      });
    }
    add("sing-degree", 6, e => {
      const plan = getSingMatchPromptPlan({singTask:{kind:"degree",refMidi:60}, cadenceChords:chords});
      plan.events.forEach(v => e.playStep(v.notes, v.dur, v.bass, v.mode, {atTime:0.1+v.atSec,legato:false}));
    }, { mix: all });
    add("stress", 5, (e, later) => {
      for (let i=0; i<16; i++) later(i*0.18, () => {
        const c = chords[i%4];
        e.playStep(c.notes, 0.62, c.bass, "cadence", { atTime:0.1+i*0.18, velocity:1 });
        e.triggerPercussion(i%2?"snare":"kick", 0.1+i*0.18);
      });
    }, { mix:all, master:1 });
    for (const bpm of [48,120,240]) {
      add("metro-" + bpm, 8*60/bpm+0.65, e => {
        const orig = audioEngine.triggerPercussion;
        audioEngine.triggerPercussion = e.triggerPercussion.bind(e);
        try {
          for (let i=0;i<8;i++) scheduleSingleMetronomeStep(i%4,0,0.1+i*60/bpm,0,-1);
        } finally { audioEngine.triggerPercussion = orig; }
      });
    }
    for (const fallback of [false,true]) {
      add(fallback ? "drums-synth" : "drums", drums.length*0.4+1, e =>
        drums.forEach((kind,i) => e.triggerPercussion(kind, 0.1+i*0.4)), { fallback });
      add(fallback ? "stop-synth" : "stop-rhythm", 1.1, (e, later) => {
        e.playRhythmSequence([[0,"tick"],[400,"snare"]], 0.05);
        later(0.36, () => e.stopPlayback());
        later(0.8, () => e.triggerPercussion("tick"));
      }, { fallback });
    }
    add("stop-voices", 2.5, (e, later) => {
      for (let i=0;i<24;i++) e.playStep([midiToNote(48+i)],0.3,null,"interval",{ atTime:0.1+0.09*i });
      later(0.18, () => e.stopPlayback());
    }, {profile:"dry"});
    add("stereo", 2.4, e => e.playStereoLRCheck());
    for (const style of ["soul-funk","acoustic-pop","jazz-bossa","chamber-pop"]) {
      add(style, 8, e => e.playSoundstageMix(buildSoundstageArrangement(style)));
    }
    for (const hz of [63,440,1000,4000,12000]) add("tone-"+hz, 2, e => e.playProductionTone(hz));
    for (const cents of [0,5,-35]) add("intonation-"+cents, 4.5, e =>
      e.playIntonationCue({refFreqs:[220,330,440],targetHz:550*2**(cents/1200),targetDelaySec:0.65}));
    for (const filterType of ["peaking","lowpass","highpass"]) add("eq-"+filterType, 3,
      e => e.playProductionNoiseEQ({filterType, gainDb:9}));
    add("eq-hp-lesson", 3.6, e => {
      try { e.playProductionNoiseEQ({filterType:"highpass",freqHz:380,flatDurationSec:1.15,boostDurationSec:1.95}); }
      catch (err) { return String(err); }
    });
    add("eq-default", 3, e => {
      try { e.playProductionNoiseEQ(); } catch (err) { return String(err); }
    });
    add("eq-loop", 8.6, (e, later) => {
      e.startProductionNoiseContinuous({gainDb:9});
      later(8.3, () => e.stopPlayback());
    });
    for (const timbre of ["sine","organ","strings","tanpura"]) add("drone-"+timbre, 4.2,
      (e,later) => { e.startDroneGenerator({baseHz:220,timbre}); later(3, () => e.stopDroneGenerator()); });
    for (const phase of ["inhale","hold","exhale"]) add("breath-"+phase, 4, e => e.playWarmupBreathCue(phase, 48, 2.5));
    add("siren", 4, e => e.playWarmupSirenGlide([{tFrac:0,midi:48},{tFrac:0.5,midi:60},{tFrac:1,midi:48}], 3));
    for (const mode of ["normal","zero","mute","switch"]) add("tuner-"+mode, 2.6, async (e,later) => {
      const old = { ...audioEngine }, master = state.master, prepare = window.prepareAudioNonBlocking;
      try {
        Object.assign(audioEngine, e);
        window.prepareAudioNonBlocking = () => {};
        state.master = {volume: mode === "zero" ? 0 : 0.67, muted: mode === "mute"};
        audioEngine.setMasterVolume(state.master.volume, state.master.muted);
        try { await playTunerReference(69); } catch (err) { return String(err); }
        if (mode === "switch") later(0.6, () => e.setMasterVolume(0.67,true));
      } finally {
        _tuner.refNodes = null;
        Object.assign(audioEngine, old);
        state.master = master;
        window.prepareAudioNonBlocking = prepare;
      }
    });
    if (full) {
      add("breath-tick",1.3,e => e.playWarmupBreathTick(48));
      add("breath-pulse",1.6,e => e.playWarmupBreathPulse(48,true));
      add("welcome",10,e => e.playClosingMusic(performWelcomeMusic(), {gain: 10 ** (WELCOME_MUSIC_GAIN_DB / 20)}));
      const styles = ("piano guitar ebass choir strings brass violin viola cello contrabass strings-sordino trumpet " +
        "flugelhorn horn trombone tuba brass-mute brass-wah nylon eguitar-clean eguitar-overdrive sul-tasto " +
        "sul-ponticello fx-dry fx-reverb fx-delay flute recorder oboe clarinet bassoon sax reed pizzicato " +
        "strings-harmonics trombone-gliss cembalo organ rhodes hammond accordion harp banjo ukulele oud marimba " +
        "vibraphone sub-808 fm-bell synth-saw synth-filter synth-pad").split(" ");
      for (const style of styles) {
        const low = ["ebass","cello","contrabass","tuba","sub-808","bassoon","trombone"].includes(style);
        add("demo-"+style, 3.8, e => e.playInstrumentSample(style,
          low ? ["C3","E3","G3"] : ["C4","E4","G4"], 0.7, 480));
      }
      for (const k of ["orchestra","quartet","bigband","rockband","choir","rhythm-section"]) {
        add("ensemble-"+k, 4.4, e => { e.playInstrumentEnsembleDemo("ens-"+k); });
      }
    }
    return Object.keys(tests);
  }

  async function render(name) {
    const test = tests[name], random = Math.random;
    seedRandom();
    try {
      const e = await engine(test), ctx = e.rawCtx;
      const queue = new Map();
      function later(t, fn) {
        const sample = Math.floor(t * sr / 128) * 128;
        if (!queue.has(sample)) queue.set(sample, []);
        queue.get(sample).push(fn);
      }
      // Timer-Ablauf auf die Offline-Uhr legen. AudioParams und alle Knoten bleiben original.
      e.registerTimer = (fn, ms) => {
        const id = e.playbackId;
        later(ctx.currentTime + ms/1000, () => { if (e.playbackId === id) fn(); });
      };
      const failure = await test.run(e, later);
      const points = [...queue.keys()].sort((a,b) => a-b).filter(i => i < ctx.length);
      const waits = points.map(i => ctx.suspend((i+0.1)/sr));
      const rendered = ctx.startRendering();
      for (let i=0; i<points.length; i++) {
        await waits[i];
        queue.get(points[i]).forEach(fn => fn());
        await OfflineAudioContext.prototype.resume.call(ctx);
      }
      const buf = await rendered;
      const pcm = new Float32Array(2*buf.length);
      let peak = 0, first = null;
      for (let ch=0; ch<2; ch++) {
        const x = buf.getChannelData(ch);
        for (let i=0; i<x.length; i++) {
          if (!Number.isFinite(x[i])) throw Error(name + ": ungültiges PCM");
          if (Math.abs(x[i]) > 1e-5 && (first === null || first > i)) first = i;
          peak = Math.max(peak, Math.abs(x[i]));
          pcm[2*i+ch] = x[i];
        }
      }
      const hasSignal = (start, end) => pcm.subarray(Math.round(2*sr*start), Math.round(2*sr*end)).some(x => Math.abs(x)>1e-5);
      let error = typeof failure === "string" ? failure : "";
      if (["tuner-mute","tuner-zero"].includes(name)) {
        if (peak > 1e-6) error = "Ton trotz Stummschaltung";
      } else if (first === null) error = "Stille";
      if (name === "sing-degree" && !hasSignal(0.1,0.3)) error = "Kadenzanfang fehlt";
      if (name.startsWith("interval-balance-")) {
        const windowSec = /piano|guitar/.test(name) ? .45 : .65;
        const energy = at => {
          let sum = 0;
          const from = 2 * Math.round(at * sr);
          for (let i = from; i < from + 2 * Math.round(windowSec * sr); i++) sum += pcm[i] ** 2;
          return sum;
        };
        for (let j = 0; j < 4; j++) {
          const at = .16 + 2.52 * j;
          const change = 10 * Math.log10(energy(at + (j < 2 ? .823 : .836)) / energy(at));
          if (!Number.isFinite(change) || Math.abs(change) > 3) error = "Tonpaar " + (j + 1) + ": " + change.toFixed(2) + " dB";
        }
      }
      if (name.startsWith("tremolo") && !hasSignal(0,0.12)) error = "Erster Einsatz fehlt";
      // Zwischen 0,9 und 1,3 s darf der Hall ausklingen. Neue Bogenstriche liegen hier deutlich über −60 dBFS.
      if (name === "tremolo-stop" && pcm.subarray(Math.round(1.8*sr),Math.round(2.6*sr)).some(x => Math.abs(x)>0.001)) error = "Noten nach Stopp";
      if (name === "stop-voices" && hasSignal(0.35,2.4)) error = "Verdrängte Stimmen nach Stopp";
      if (["stop-rhythm","stop-synth"].includes(name) && (hasSignal(0.44,0.6) || !hasSignal(0.8,1))) error = "Stopp/Neustart";
      if (name === "tuner-switch" && hasSignal(1,2)) error = "Mute unwirksam";
      if (name.startsWith("metro-")) {
        const period = 60/Number(name.split("-")[1]);
        for (let i=0;i<8;i++) {
          const t = 0.1+i*period;
          if (!hasSignal(t,t+0.02) || hasSignal(t-0.02,t)) error = "Klick außerhalb des Rasters";
        }
      }
      if (name === "note-bass-mf-40") {
        // E2 enthält bei falscher Oktave auch 82 Hz. Den Halbfrequenzanteil mitprüfen.
        const power = f => {
          let re = 0, im = 0;
          for (let i=0; i<sr; i++) {
            const v = pcm[2*(i+Math.round(sr*0.15))] * (1-Math.cos(2*Math.PI*i/sr));
            re += v * Math.cos(2*Math.PI*i*f/sr);
            im += v * Math.sin(2*Math.PI*i*f/sr);
          }
          return re*re + im*im;
        };
        if (power(midiToFreq(40)) < 100*power(midiToFreq(28))) error = "Bass eine Oktave zu tief";
      }
      const bytes = new Uint8Array(pcm.buffer);
      let s = "";
      for (let i=0;i<bytes.length;i+=32768) s += String.fromCharCode(...bytes.subarray(i,i+32768));
      return { data:btoa(s), peak, first, error };
    } finally { Math.random = random; }
  }

  async function liveInit() {
    await loadLazyAudio();
    await audioEngine.preparePromise;
    await ensureAudioReady();
    if (audioEngine.rawCtx.state !== "running") throw Error("AudioContext inaktiv");
  }

  async function live(load) {
    const e = audioEngine, ctx = e.rawCtx;
    const events = [], visuals = [], leads = [];
    const orig = e.triggerPercussion, vis = window.triggerMetronomeBeatVisual;
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 4096;
    e.softClipper.connect(analyser);
    const x = new Float32Array(analyser.fftSize);
    const digital = [];
    let last = -Infinity;
    const read = setInterval(() => {
      analyser.getFloatTimeDomainData(x);
      const now = ctx.currentTime;
      for (let i=0;i<x.length;i++) {
        const t = now + (i-x.length)/ctx.sampleRate;
        if (Math.abs(x[i]) > 0.001 && t-last > 0.084) { digital.push(t); last=t; }
      }
    }, 9);
    let loadTimer;
    try {
      e.triggerPercussion = function(kind, time, ...args) {
        const now = ctx.currentTime;
        orig.call(e,kind,time,...args);
        events.push([time,now,e.scheduledPercNodes.at(-1)?.startAt]);
      };
      window.triggerMetronomeBeatVisual = (...args) => {
        visuals.push([ctx.currentTime,getAudibleAudioClockSec()]);
        vis(...args);
      };
      state.metronome.bpm = 150;
      state.metronome.subdivision = 4;
      await startMetronome();
      if (load) loadTimer = setInterval(() => {
        const end = performance.now()+145;
        while (performance.now()<end) { /* absichtliche Hauptthread-Blockade */ }
      }, 520);
      await sleep(4250);
    } finally {
      clearInterval(read);
      clearInterval(loadTimer);
      stopMetronome();
      e.triggerPercussion = orig;
      window.triggerMetronomeBeatVisual = vis;
      e.softClipper.disconnect(analyser);
    }
    const start = performance.now();
    const voices = [];
    e.setMixerGains(all);
    for (let i=0;i<16;i++) {
      const t = performance.now(), clock = ctx.currentTime;
      const c = chords[i%4];
      e.playStep(c.notes, 0.45, c.bass, "cadence");
      const next = e.globalVoices.filter(v => v.startAt>clock && !v.released);
      leads.push([performance.now()-t,1000*(Math.min(...next.map(v => v.startAt))-clock)]);
      voices.push([e.globalVoices.length,e.globalVoices.filter(v => !v.released && (v.retiredAt??Infinity)>clock).length]);
      await sleep(76);
    }
    stopAllAudioSessionsForBackground();
    await ctx.suspend();
    await sleep(140);
    await ctx.resume();
    e.setMixerGains(state.mixer);
    e.playStep(["A4"], 0.22, null, "interval");
    const restart = e.globalVoices.some(v => !v.released && v.midi === 69);
    await sleep(1450);
    return {load, rate:ctx.sampleRate, base:ctx.baseLatency, output:ctx.outputLatency, events,visuals,digital,voices,leads,
      restart, elapsed:performance.now()-start, remaining:[e.globalVoices.length,e.scheduledPercNodes.length,e.activeDemoNodes.length]};
  }
  return {init,cases,render,liveInit,live};
})();
