/**
 * Lauscher • AudioEngine: Instrumenten-Demos & Einsing-Klänge
 *
 * Erweitert AudioEngine.prototype um ausdrucksstarke Instrumenten-/Ensemble-Demos
 * sowie Begleit-, Atem- und Sirenen-Klänge für den Einsing-Helfer.
 * Wird direkt nach audio.js geladen.
 */

"use strict";

Object.assign(AudioEngine.prototype, {
  /**
   * Liefert eine gecachte PeriodicWave für ausdrucksstarke, realistische Instrumenten-Demos
   * ohne externe Samples (z. B. Flöte, Oboe, Klarinette, Fagott, Saxophon, Orgel, Harfe, Cembalo).
   */
  getDemoPeriodicWave(waveKey) {
    if (!this.rawCtx || typeof this.rawCtx.createPeriodicWave !== "function") return null;
    if (!this._demoWaves) this._demoWaves = new Map();
    if (this._demoWaves.has(waveKey)) return this._demoWaves.get(waveKey);

    // Sinus-Obertonspektren (imag[k] = Amplitude des k-ten Teiltons, k = 1 = Grundton)
    const HARMONICS = {
      flute:          [0, 1.00, 0.28, 0.08, 0.02],
      recorder:       [0, 1.00, 0.06, 0.24, 0.03, 0.06],
      oboe:           [0, 0.62, 0.92, 1.00, 0.78, 0.45, 0.26, 0.14, 0.07],
      clarinet:       [0, 1.00, 0.05, 0.74, 0.04, 0.44, 0.03, 0.22, 0.02, 0.10],
      bassoon:        [0, 0.72, 1.00, 0.88, 0.62, 0.40, 0.22, 0.12, 0.06],
      sax:            [0, 1.00, 0.82, 0.56, 0.42, 0.28, 0.18, 0.11, 0.06],
      pizzicato:      [0, 1.00, 0.58, 0.30, 0.16, 0.08, 0.04],
      cembalo:        [0, 0.55, 0.88, 0.95, 0.72, 0.64, 0.48, 0.36, 0.25, 0.18, 0.12],
      organ:          [0, 1.00, 0.68, 0.42, 0.52, 0.16, 0.28, 0.06, 0.22],
      hammond:        [0, 1.00, 0.78, 0.55, 0.62, 0.00, 0.30, 0.00, 0.18],
      accordion:      [0, 0.95, 0.74, 0.58, 0.42, 0.30, 0.20, 0.12, 0.07],
      harp:           [0, 1.00, 0.42, 0.18, 0.08, 0.04],
      banjo:          [0, 0.72, 0.96, 0.78, 0.58, 0.42, 0.30, 0.20, 0.12],
      ukulele:        [0, 1.00, 0.46, 0.22, 0.10, 0.05],
      oud:            [0, 1.00, 0.66, 0.46, 0.26, 0.15, 0.08],
      "trombone-gliss": [0, 1.00, 0.84, 0.66, 0.48, 0.34, 0.22, 0.13, 0.07]
    };
    const imagArr = HARMONICS[waveKey];
    if (!imagArr) return null;
    try {
      const real = new Float32Array(imagArr.length);
      const imag = new Float32Array(imagArr);
      const wave = this.rawCtx.createPeriodicWave(real, imag, { disableNormalization: false });
      this._demoWaves.set(waveKey, wave);
      return wave;
    } catch (_) {
      return null;
    }
  },

  /**
   * Baut eine temporäre Klangformungs-/Effektkette für gesampelte Instrumenten-Varianten
   * (z. B. Nylon vs. Stahl, Overdrive, Sordino, Straight-/Wah-Wah-Dämpfer, Trocken/Hall/Delay).
   */
  createSampledDemoChain(profile, baseAt, totalWindowSec, safeGainScale) {
    const rawCtx = this.rawCtx;
    const nodes = [];
    const input = rawCtx.createGain();
    input.gain.value = 1.0;
    nodes.push(input);
    let head = input;

    // Dieselbe Saite um eine halbe Schwingung versetzt dazu: Die ungeraden Teiltöne löschen sich aus, wie beim Berühren am 12. Bund
    if (Number.isFinite(profile.halfPeriodSec)) {
      const shift = rawCtx.createDelay(0.05);
      shift.delayTime.value = profile.halfPeriodSec;
      const sum = rawCtx.createGain();
      input.connect(sum);
      input.connect(shift);
      shift.connect(sum);
      head = sum;
      nodes.push(shift, sum);
    }

    if (Number.isFinite(profile.highpassHz) && profile.highpassHz > 20) {
      const hp = rawCtx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = profile.highpassHz;
      hp.Q.value = 0.7;
      head.connect(hp);
      head = hp;
      nodes.push(hp);
    }

    if (profile.peakHz) {
      const pk = rawCtx.createBiquadFilter();
      pk.type = "peaking";
      pk.frequency.value = profile.peakHz;
      pk.Q.value = profile.peakQ || 1.4;
      pk.gain.value = profile.peakDb || 0;
      head.connect(pk);
      head = pk;
      nodes.push(pk);
    }

    if (profile.wah) {
      const wah = rawCtx.createBiquadFilter();
      wah.type = "bandpass";
      wah.Q.value = 3.6;
      wah.frequency.setValueAtTime(680, baseAt);
      const span = Math.max(0.8, totalWindowSec);
      const cycles = Math.max(2, Math.round(span / 0.52));
      for (let i = 0; i < cycles; i++) {
        const t0 = baseAt + (i * span) / cycles;
        const tMid = t0 + (span / cycles) * 0.45;
        const tEnd = t0 + (span / cycles) * 0.95;
        wah.frequency.exponentialRampToValueAtTime(2150, tMid);
        wah.frequency.exponentialRampToValueAtTime(680, tEnd);
      }
      head.connect(wah);
      head = wah;
      nodes.push(wah);
    }

    if (profile.overdrive) {
      const pre = rawCtx.createGain();
      pre.gain.value = 2.6;
      const shaper = rawCtx.createWaveShaper();
      const curve = new Float32Array(2048);
      for (let i = 0; i < curve.length; i++) {
        const x = (i * 2) / (curve.length - 1) - 1;
        curve[i] = Math.tanh(x * 3.1) * 0.85;
      }
      shaper.curve = curve;
      shaper.oversample = "2x";
      head.connect(pre);
      pre.connect(shaper);
      head = shaper;
      nodes.push(pre, shaper);
    }

    if (Number.isFinite(profile.lowpassHz) && profile.lowpassHz > 120) {
      const lp = rawCtx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = profile.lowpassHz;
      lp.Q.value = profile.lowpassQ || 0.72;
      head.connect(lp);
      head = lp;
      nodes.push(lp);
    }

    if (profile.highshelfHz && Number.isFinite(profile.highshelfDb)) {
      const hs = rawCtx.createBiquadFilter();
      hs.type = "highshelf";
      hs.frequency.value = profile.highshelfHz;
      hs.gain.value = profile.highshelfDb;
      head.connect(hs);
      head = hs;
      nodes.push(hs);
    }

    const outGain = rawCtx.createGain();
    outGain.gain.value = Math.max(0.05, Math.min(1.25, (profile.gain || 0.82) * safeGainScale));
    head.connect(outGain);
    outGain.connect(this.masterGain);
    nodes.push(outGain);

    if (profile.delay) {
      const dly = rawCtx.createDelay(1.0);
      dly.delayTime.value = 0.28;
      const fb = rawCtx.createGain();
      fb.gain.value = 0.36;
      const dlyLp = rawCtx.createBiquadFilter();
      dlyLp.type = "lowpass";
      dlyLp.frequency.value = 2600;
      const wet = rawCtx.createGain();
      wet.gain.value = 0.44;
      outGain.connect(dly);
      dly.connect(dlyLp);
      dlyLp.connect(fb);
      fb.connect(dly);
      dlyLp.connect(wet);
      wet.connect(this.masterGain);
      nodes.push(dly, fb, dlyLp, wet);
    }

    const revSendVal = Number.isFinite(profile.reverbSend) ? profile.reverbSend : 0.22;
    if (this.pianoReverbDamp && revSendVal > 0.005) {
      const revSend = rawCtx.createGain();
      revSend.gain.value = Math.min(0.85, revSendVal);
      outGain.connect(revSend);
      revSend.connect(this.pianoReverbDamp);
      nodes.push(revSend);
      this.syncReverbReturnState();
    }

    let cleaned = false;
    const stopChain = () => {
      if (cleaned) return;
      cleaned = true;
      const now = rawCtx?.currentTime || 0;
      try {
        outGain.gain.cancelScheduledValues(now);
        outGain.gain.setTargetAtTime(0, now, 0.015);
      } catch (_) {}
      setTimeout(() => {
        nodes.forEach(n => { safeDisconnectAudioNode(n); });
      }, 95);
    };

    return { input, stopChain };
  },

  /**
   * Spielt eine ausdrucksstarke, knacks- und verzerrungsfreie WebAudio-Klangprobe für Instrumente
   * ohne eigenes Sample-Pack (Holzbläser, Harfe, Cembalo, Orgel, Rhodes, Hammond, Akkordeon,
   * Banjo, Ukulele, Oud, Marimba, Vibraphon, 808, FM-Bell, Filter-Sweep, Posaunen-Glissando).
   */
  playExpressiveSynthDemo(style, notes, durationSec, arpeggioStepMs, safeGainScale, envOverride = null) {
    const rawCtx = this.rawCtx;
    if (!rawCtx || !this.masterGain || !notes || !notes.length) return false;

    const SYNTH_SPECS = {
      flute:             { wave: "flute",          mono: true,  attack: 0.065, decay: 0.14, sustain: 0.84, release: 0.26, lpHz: 4200, gain: 0.25, reverb: 0.26, breath: 0.045, breathHz: 2600, vibHz: 5.2, vibCents: 10, vibDelay: 0.14 },
      recorder:          { wave: "recorder",       mono: true,  attack: 0.032, decay: 0.12, sustain: 0.82, release: 0.18, lpHz: 3400, gain: 0.25, reverb: 0.18, breath: 0.035, breathHz: 2100 },
      oboe:              { wave: "oboe",           mono: true,  attack: 0.042, decay: 0.14, sustain: 0.80, release: 0.22, lpHz: 3800, peakHz: 1150, peakQ: 3.0, peakDb: 6.5, peak2Hz: 2750, peak2Q: 2.6, peak2Db: 4.5, gain: 0.18, reverb: 0.24, vibHz: 5.4, vibCents: 11, vibDelay: 0.14 },
      clarinet:          { wave: "clarinet",       mono: true,  attack: 0.045, decay: 0.14, sustain: 0.85, release: 0.22, lpHz: 1450, peakHz: 620,  peakQ: 1.8, peakDb: 3.0, gain: 0.22, reverb: 0.22 },
      bassoon:           { wave: "bassoon",        mono: true,  attack: 0.038, decay: 0.16, sustain: 0.78, release: 0.20, lpHz: 1250, peakHz: 480,  peakQ: 2.1, peakDb: 4.5, gain: 0.24, reverb: 0.20 },
      sax:               { wave: "sax",            mono: true,  attack: 0.040, decay: 0.18, sustain: 0.80, release: 0.24, lpHz: 1850, lpAttackHz: 2900, gain: 0.21, reverb: 0.26, breath: 0.028, breathHz: 1900, vibHz: 5.0, vibCents: 13, vibDelay: 0.16 },
      reed:              { wave: "clarinet",       mono: true,  attack: 0.042, decay: 0.15, sustain: 0.82, release: 0.22, lpHz: 1550, gain: 0.21, reverb: 0.22 },
      pizzicato:         { wave: "pizzicato",      mono: false, attack: 0.005, decay: 0.24, sustain: 0.02, release: 0.14, lpHz: 480,  lpAttackHz: 2500, lpDecaySec: 0.13, gain: 0.34, reverb: 0.22, pluckThump: true },
      "strings-harmonics": { special: "harmonics", mono: true,  attack: 0.14,  decay: 0.25, sustain: 0.78, release: 0.55, gain: 0.20, reverb: 0.52 },
      "trombone-gliss":  { special: "glissando",   wave: "trombone-gliss", attack: 0.045, release: 0.28, lpHz: 1650, gain: 0.24, reverb: 0.28 },
      cembalo:           { wave: "cembalo",        mono: false, attack: 0.004, decay: 0.42, sustain: 0.04, release: 0.18, lpHz: 1900, lpAttackHz: 5400, lpDecaySec: 0.16, gain: 0.22, reverb: 0.22, click: 0.06 },
      organ:             { wave: "organ",          mono: false, attack: 0.028, decay: 0.12, sustain: 0.90, release: 0.28, lpHz: 3200, gain: 0.22, reverb: 0.50 },
      rhodes:            { special: "rhodes",      mono: false, attack: 0.006, decay: 0.95, sustain: 0.24, release: 0.55, gain: 0.26, reverb: 0.28 },
      hammond:           { wave: "hammond",        mono: false, attack: 0.010, decay: 0.08, sustain: 0.92, release: 0.18, lpHz: 3600, gain: 0.22, reverb: 0.24, click: 0.08, detune: 5 },
      accordion:         { wave: "accordion",      mono: false, attack: 0.045, decay: 0.12, sustain: 0.88, release: 0.24, lpHz: 2400, gain: 0.21, reverb: 0.22, detune: 8 },
      harp:              { wave: "harp",           mono: false, attack: 0.007, decay: 1.05, sustain: 0.08, release: 0.65, lpHz: 1050, lpAttackHz: 3600, lpDecaySec: 0.28, gain: 0.27, reverb: 0.44 },
      banjo:             { wave: "banjo",          mono: false, attack: 0.004, decay: 0.30, sustain: 0.03, release: 0.14, lpHz: 2600, lpAttackHz: 5200, lpDecaySec: 0.10, peakHz: 1050, peakQ: 2.2, peakDb: 4.5, gain: 0.24, reverb: 0.16 },
      ukulele:           { wave: "ukulele",        mono: false, attack: 0.005, decay: 0.48, sustain: 0.05, release: 0.24, lpHz: 1650, lpAttackHz: 3400, lpDecaySec: 0.18, gain: 0.28, reverb: 0.22 },
      oud:               { wave: "oud",            mono: true,  attack: 0.006, decay: 0.65, sustain: 0.08, release: 0.28, lpHz: 1100, lpAttackHz: 2600, lpDecaySec: 0.20, peakHz: 540, peakQ: 1.8, peakDb: 4.0, gain: 0.28, reverb: 0.28 },
      marimba:           { special: "marimba",     mono: false, attack: 0.004, decay: 0.36, sustain: 0.01, release: 0.18, gain: 0.34, reverb: 0.22 },
      vibraphone:        { special: "vibraphone",  mono: false, attack: 0.006, decay: 1.45, sustain: 0.16, release: 0.72, gain: 0.26, reverb: 0.36 },
      "sub-808":         { special: "sub808",      mono: true,  attack: 0.004, decay: 0.65, sustain: 0.28, release: 0.22, gain: 0.38, reverb: 0.02 },
      "fm-bell":         { special: "fmbell",      mono: false, attack: 0.004, decay: 1.25, sustain: 0.06, release: 0.65, gain: 0.24, reverb: 0.36 },
      "synth-saw":       { osc: "sawtooth",        mono: true,  attack: 0.016, decay: 0.20, sustain: 0.72, release: 0.26, lpHz: 1050, lpAttackHz: 3100, lpDecaySec: 0.22, lpQ: 2.2, detune: 6, gain: 0.18, reverb: 0.24 },
      "synth-filter":    { special: "filterSweep", mono: false, attack: 0.04,  release: 0.45, gain: 0.21, reverb: 0.26 },
      "synth-pad":       { osc: "triangle",        mono: false, attack: 0.34,  decay: 0.32, sustain: 0.84, release: 0.75, lpHz: 1550, detune: 8, gain: 0.22, reverb: 0.44 }
    };

    const spec = SYNTH_SPECS[style];
    if (!spec) return false;

    const parsedNotes = notes.map(tok => {
      const midi = typeof tok === "number" ? tok : EarLabSampledInstrument.noteToMidi(tok);
      const freq = midi !== null ? EarLabSampledInstrument.midiToFreq(midi) : null;
      return Number.isFinite(freq) && freq > 18 ? { midi, freq } : null;
    }).filter(Boolean);
    if (!parsedNotes.length) return true;

    const articulation = envOverride?.articulation || "auto";
    const isSeq = arpeggioStepMs > 0 && parsedNotes.length > 1;
    const stepSec = Math.max(0.05, arpeggioStepMs / 1000);
    const stepDur = Math.max(0.16, Number(durationSec) || 1.0);
    const nowAt = this.getAudioTime();
    const leadAt = this.getScheduleLookaheadSec();
    const reqAt = Number.isFinite(envOverride?.atTime) ? envOverride.atTime : (nowAt + leadAt);
    const baseAt = Math.max(nowAt + 0.018, reqAt > nowAt + 30 ? (nowAt + leadAt) : reqAt);

    // Master-Bus für diese Demo (sauberer Headroom + dezenter Hall + knacksfreier Stopp)
    const busGain = rawCtx.createGain();
    busGain.gain.value = Math.max(0.05, Math.min(1.15, safeGainScale));
    const allNodes = [busGain];
    const allOscs = [];

    let busHead = busGain;
    if (spec.peakHz) {
      const pk = rawCtx.createBiquadFilter();
      pk.type = "peaking";
      pk.frequency.value = spec.peakHz;
      pk.Q.value = spec.peakQ || 2.0;
      pk.gain.value = spec.peakDb || 0;
      busHead.connect(pk);
      busHead = pk;
      allNodes.push(pk);
    }
    if (spec.peak2Hz) {
      const pk2 = rawCtx.createBiquadFilter();
      pk2.type = "peaking";
      pk2.frequency.value = spec.peak2Hz;
      pk2.Q.value = spec.peak2Q || 2.0;
      pk2.gain.value = spec.peak2Db || 0;
      busHead.connect(pk2);
      busHead = pk2;
      allNodes.push(pk2);
    }

    busHead.connect(this.masterGain);
    if (this.pianoReverbDamp && (spec.reverb || 0) > 0.01) {
      const revSend = rawCtx.createGain();
      revSend.gain.value = Math.min(0.75, spec.reverb);
      busHead.connect(revSend);
      revSend.connect(this.pianoReverbDamp);
      allNodes.push(revSend);
      this.syncReverbReturnState();
    }

    let totalEndAt = baseAt + stepDur + (spec.release || 0.35);

    // 1) Spezial-Fall: echtes stufenloses Posaunen-Glissando
    if (spec.special === "glissando") {
      const osc = rawCtx.createOscillator();
      const wave = this.getDemoPeriodicWave(spec.wave);
      if (wave) osc.setPeriodicWave(wave);
      else osc.type = "sawtooth";
      const lp = rawCtx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = spec.lpHz || 1650;
      const g = rawCtx.createGain();
      const firstFreq = parsedNotes[0].freq;
      const holdFirst = 0.28;
      const glideDur = Math.max(0.45, stepSec * Math.max(1, parsedNotes.length - 1));
      const holdLast = Math.max(0.45, stepDur * 0.65);
      const endAt = baseAt + holdFirst + glideDur + holdLast;
      const fadeEnd = endAt + spec.release;
      osc.frequency.setValueAtTime(firstFreq, baseAt);
      osc.frequency.setValueAtTime(firstFreq, baseAt + holdFirst);
      if (parsedNotes.length >= 2) {
        const segDur = glideDur / (parsedNotes.length - 1);
        for (let i = 1; i < parsedNotes.length; i++) {
          osc.frequency.exponentialRampToValueAtTime(parsedNotes[i].freq, baseAt + holdFirst + segDur * i);
        }
      }
      g.gain.setValueAtTime(0.0001, baseAt);
      g.gain.linearRampToValueAtTime(spec.gain, baseAt + spec.attack);
      g.gain.setValueAtTime(spec.gain * 0.92, endAt);
      g.gain.exponentialRampToValueAtTime(0.0006, fadeEnd - 0.01);
      g.gain.linearRampToValueAtTime(0, fadeEnd);
      osc.connect(lp);
      lp.connect(g);
      g.connect(busGain);
      osc.start(baseAt);
      osc.stop(fadeEnd + 0.03);
      allOscs.push(osc);
      allNodes.push(lp, g);
      totalEndAt = fadeEnd;

    // 2) Spezial-Fall: Subtraktiver Filter-Sweep (hörbare Cutoff- + Resonanz-Fahrt)
    } else if (spec.special === "filterSweep") {
      const dur = Math.max(1.8, stepDur);
      const endAt = baseAt + dur;
      const fadeEnd = endAt + spec.release;
      const polyScale = 1 / Math.sqrt(Math.max(1, parsedNotes.length));
      const lp = rawCtx.createBiquadFilter();
      lp.type = "lowpass";
      lp.Q.value = 5.2;
      lp.frequency.setValueAtTime(260, baseAt);
      lp.frequency.exponentialRampToValueAtTime(3400, baseAt + dur * 0.52);
      lp.frequency.exponentialRampToValueAtTime(320, endAt);
      const g = rawCtx.createGain();
      g.gain.setValueAtTime(0.0001, baseAt);
      g.gain.linearRampToValueAtTime(spec.gain * polyScale, baseAt + 0.06);
      g.gain.setValueAtTime(spec.gain * polyScale * 0.88, endAt);
      g.gain.exponentialRampToValueAtTime(0.0006, fadeEnd - 0.01);
      g.gain.linearRampToValueAtTime(0, fadeEnd);
      lp.connect(g);
      g.connect(busGain);
      allNodes.push(lp, g);
      parsedNotes.forEach(({ freq }) => {
        [-5, 5].forEach(det => {
          const osc = rawCtx.createOscillator();
          osc.type = "sawtooth";
          osc.frequency.setValueAtTime(freq, baseAt);
          osc.detune.setValueAtTime(det, baseAt);
          osc.connect(lp);
          osc.start(baseAt);
          osc.stop(fadeEnd + 0.03);
          allOscs.push(osc);
        });
      });
      totalEndAt = fadeEnd;

    // 3) Standard- & Spezial-Einzelstimmen (pro Note oder Akkord)
    } else {
      const isMonoLine = isSeq && (articulation === "legato" || (articulation === "auto" && spec.mono && arpeggioStepMs >= 90));
      const isStaccato = articulation === "staccato" || articulation === "spiccato";
      const concurrentEst = isMonoLine
        ? 1.15
        : (isSeq ? Math.min(parsedNotes.length, 4.5) : parsedNotes.length);
      const polyScale = 1 / Math.sqrt(Math.max(1, concurrentEst));

      const wave = spec.wave ? this.getDemoPeriodicWave(spec.wave) : null;

      parsedNotes.forEach(({ freq }, idx) => {
        const isLast = idx === parsedNotes.length - 1;
        const tStart = isSeq ? (baseAt + idx * stepSec) : baseAt;
        let noteDur = stepDur;
        let noteRel = Number.isFinite(envOverride?.releaseSec) ? envOverride.releaseSec : (spec.release || 0.24);
        if (isSeq) {
          if (isStaccato) {
            noteDur = Math.min(0.14, stepSec * 0.44);
            noteRel = Math.min(noteRel, 0.075);
          } else if (isMonoLine) {
            // Sauberes Legato: Vorgänger trägt exakt bis kurz nach dem Einsatz der nächsten Note
            noteDur = isLast ? Math.max(stepDur * 0.85, stepSec * 1.55) : Math.max(0.11, stepSec * 0.96);
            noteRel = isLast ? Math.max(noteRel, 0.24) : Math.min(0.11, stepSec * 0.34);
          }
        }
        const effAttack = Number.isFinite(envOverride?.attackSec) ? envOverride.attackSec : (spec.attack || 0.015);
        const peakAt = tStart + effAttack;
        const endAt = Math.max(peakAt + 0.02, tStart + noteDur);
        const fadeEnd = endAt + noteRel;
        if (fadeEnd > totalEndAt) totalEndAt = fadeEnd;

        const peakGain = Math.min(0.45, (spec.gain || 0.24) * polyScale);

        if (spec.special === "sub808") {
          const osc = rawCtx.createOscillator();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq * 2.15, tStart);
          osc.frequency.exponentialRampToValueAtTime(freq, tStart + 0.032);
          const g = rawCtx.createGain();
          g.gain.setValueAtTime(0.0001, tStart);
          g.gain.linearRampToValueAtTime(peakGain, tStart + 0.005);
          g.gain.exponentialRampToValueAtTime(Math.max(0.002, peakGain * 0.38), endAt);
          g.gain.exponentialRampToValueAtTime(0.0005, fadeEnd - 0.01);
          g.gain.linearRampToValueAtTime(0, fadeEnd);
          osc.connect(g);
          g.connect(busGain);
          osc.start(tStart);
          osc.stop(fadeEnd + 0.025);
          allOscs.push(osc);
          allNodes.push(g);
          return;
        }

        if (spec.special === "fmbell") {
          const carrier = rawCtx.createOscillator();
          const mod = rawCtx.createOscillator();
          const modGain = rawCtx.createGain();
          const g = rawCtx.createGain();
          carrier.type = "sine";
          mod.type = "sine";
          carrier.frequency.setValueAtTime(freq, tStart);
          mod.frequency.setValueAtTime(freq * 3.5, tStart);
          const idxPeak = freq * 2.8;
          modGain.gain.setValueAtTime(idxPeak, tStart);
          modGain.gain.exponentialRampToValueAtTime(Math.max(4, freq * 0.12), tStart + Math.min(0.85, noteDur));
          mod.connect(modGain);
          modGain.connect(carrier.frequency);

          g.gain.setValueAtTime(0.0001, tStart);
          g.gain.linearRampToValueAtTime(peakGain, tStart + 0.005);
          g.gain.exponentialRampToValueAtTime(Math.max(0.001, peakGain * 0.14), endAt);
          g.gain.exponentialRampToValueAtTime(0.0005, fadeEnd - 0.01);
          g.gain.linearRampToValueAtTime(0, fadeEnd);
          carrier.connect(g);
          g.connect(busGain);
          carrier.start(tStart);
          mod.start(tStart);
          carrier.stop(fadeEnd + 0.025);
          mod.stop(fadeEnd + 0.025);
          allOscs.push(carrier, mod);
          allNodes.push(modGain, g);
          return;
        }

        if (spec.special === "rhodes") {
          const body = rawCtx.createOscillator();
          const tine = rawCtx.createOscillator();
          const tineG = rawCtx.createGain();
          const g = rawCtx.createGain();
          const trem = rawCtx.createGain();
          const lfo = rawCtx.createOscillator();
          const lfoG = rawCtx.createGain();
          body.type = "sine";
          tine.type = "triangle";
          body.frequency.setValueAtTime(freq, tStart);
          tine.frequency.setValueAtTime(freq * 4, tStart);
          tineG.gain.setValueAtTime(0.0001, tStart);
          tineG.gain.linearRampToValueAtTime(peakGain * 0.26, tStart + 0.004);
          tineG.gain.exponentialRampToValueAtTime(0.0005, tStart + 0.18);

          trem.gain.value = 0.88;
          lfo.type = "sine";
          lfo.frequency.value = 3.8;
          lfoG.gain.value = 0.12;
          lfo.connect(lfoG);
          lfoG.connect(trem.gain);

          g.gain.setValueAtTime(0.0001, tStart);
          g.gain.linearRampToValueAtTime(peakGain, tStart + 0.007);
          g.gain.exponentialRampToValueAtTime(Math.max(0.002, peakGain * 0.28), endAt);
          g.gain.exponentialRampToValueAtTime(0.0005, fadeEnd - 0.01);
          g.gain.linearRampToValueAtTime(0, fadeEnd);

          body.connect(g);
          tine.connect(tineG);
          tineG.connect(trem);
          g.connect(trem);
          trem.connect(busGain);
          body.start(tStart);
          tine.start(tStart);
          lfo.start(tStart);
          body.stop(fadeEnd + 0.025);
          tine.stop(tStart + 0.22);
          lfo.stop(fadeEnd + 0.025);
          allOscs.push(body, tine, lfo);
          allNodes.push(tineG, g, trem, lfoG);
          return;
        }

        if (spec.special === "marimba" || spec.special === "vibraphone") {
          const isVibe = spec.special === "vibraphone";
          const body = rawCtx.createOscillator();
          const over = rawCtx.createOscillator();
          const overG = rawCtx.createGain();
          const g = rawCtx.createGain();
          body.type = "sine";
          over.type = "sine";
          body.frequency.setValueAtTime(freq, tStart);
          over.frequency.setValueAtTime(freq * 4, tStart);
          overG.gain.setValueAtTime(0.0001, tStart);
          overG.gain.linearRampToValueAtTime(peakGain * (isVibe ? 0.24 : 0.28), tStart + 0.003);
          overG.gain.exponentialRampToValueAtTime(0.0005, tStart + (isVibe ? 0.34 : 0.085));

          g.gain.setValueAtTime(0.0001, tStart);
          g.gain.linearRampToValueAtTime(peakGain, tStart + 0.004);
          g.gain.exponentialRampToValueAtTime(Math.max(0.001, peakGain * (isVibe ? 0.24 : 0.03)), endAt);
          g.gain.exponentialRampToValueAtTime(0.0005, fadeEnd - 0.01);
          g.gain.linearRampToValueAtTime(0, fadeEnd);

          body.connect(g);
          over.connect(overG);
          if (isVibe) {
            const trem = rawCtx.createGain();
            trem.gain.value = 0.84;
            const lfo = rawCtx.createOscillator();
            const lfoG = rawCtx.createGain();
            lfo.frequency.value = 5.4;
            lfoG.gain.value = 0.16;
            lfo.connect(lfoG);
            lfoG.connect(trem.gain);
            g.connect(trem);
            overG.connect(trem);
            trem.connect(busGain);
            lfo.start(tStart);
            lfo.stop(fadeEnd + 0.025);
            allOscs.push(lfo);
            allNodes.push(trem, lfoG);
          } else {
            g.connect(busGain);
            overG.connect(busGain);
          }
          body.start(tStart);
          over.start(tStart);
          body.stop(fadeEnd + 0.025);
          over.stop(tStart + (isVibe ? 0.4 : 0.11));
          allOscs.push(body, over);
          allNodes.push(overG, g);
          return;
        }

        if (spec.special === "harmonics") {
          const osc = rawCtx.createOscillator();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, tStart);
          const g = rawCtx.createGain();
          g.gain.setValueAtTime(0.0001, tStart);
          g.gain.linearRampToValueAtTime(peakGain, peakAt);
          g.gain.setValueAtTime(peakGain * 0.88, endAt);
          g.gain.exponentialRampToValueAtTime(0.0005, fadeEnd - 0.01);
          g.gain.linearRampToValueAtTime(0, fadeEnd);
          osc.connect(g);
          g.connect(busGain);
          osc.start(tStart);
          osc.stop(fadeEnd + 0.025);
          allOscs.push(osc);
          allNodes.push(g);
          return;
        }

        // Standard-Stimme mit PeriodicWave, dynamischem Filter, optionalem Vibrato & Anblas-Chiff
        const envG = rawCtx.createGain();
        let dest = envG;
        if (spec.lpHz) {
          const lp = rawCtx.createBiquadFilter();
          lp.type = "lowpass";
          lp.Q.value = spec.lpQ || 0.78;
          if (spec.lpAttackHz) {
            lp.frequency.setValueAtTime(spec.lpAttackHz, tStart);
            lp.frequency.exponentialRampToValueAtTime(spec.lpHz, tStart + (spec.lpDecaySec || 0.18));
          } else {
            lp.frequency.setValueAtTime(spec.lpHz, tStart);
          }
          lp.connect(envG);
          dest = lp;
          allNodes.push(lp);
        }

        const detunes = spec.detune ? [-spec.detune, spec.detune] : [0];
        const perOscPeak = peakGain / detunes.length;
        const noteOscs = detunes.map(det => {
          const osc = rawCtx.createOscillator();
          if (wave) osc.setPeriodicWave(wave);
          else osc.type = spec.osc || "triangle";
          osc.frequency.setValueAtTime(freq, tStart);
          if (det !== 0) osc.detune.setValueAtTime(det, tStart);
          osc.connect(dest);
          osc.start(tStart);
          osc.stop(fadeEnd + 0.03);
          allOscs.push(osc);
          return osc;
        });

        if (spec.vibHz && spec.vibCents && noteDur > (spec.vibDelay || 0.12) + 0.08) {
          const vib = rawCtx.createOscillator();
          const vibG = rawCtx.createGain();
          vib.frequency.value = spec.vibHz;
          const vStart = tStart + (spec.vibDelay || 0.12);
          vibG.gain.setValueAtTime(0.001, tStart);
          vibG.gain.setValueAtTime(0.001, vStart);
          vibG.gain.linearRampToValueAtTime(spec.vibCents, vStart + 0.18);
          vib.connect(vibG);
          noteOscs.forEach(o => vibG.connect(o.detune));
          vib.start(tStart);
          vib.stop(fadeEnd + 0.02);
          allOscs.push(vib);
          allNodes.push(vibG);
        }

        if ((spec.breath || spec.click) && (this.whiteNoiseBuffer || (this.whiteNoiseBuffer = buildWhiteNoiseBuffer(rawCtx, 1.0)))) {
          const nSrc = rawCtx.createBufferSource();
          nSrc.buffer = this.whiteNoiseBuffer;
          const nFilt = rawCtx.createBiquadFilter();
          nFilt.type = "bandpass";
          nFilt.frequency.value = spec.breathHz || 3600;
          nFilt.Q.value = spec.click ? 1.2 : 1.8;
          const nG = rawCtx.createGain();
          const nLevel = (spec.breath || spec.click) * polyScale;
          const nDur = spec.click ? 0.016 : Math.min(0.11, noteDur * 0.55);
          nG.gain.setValueAtTime(0.0001, tStart);
          nG.gain.linearRampToValueAtTime(nLevel, tStart + 0.006);
          nG.gain.exponentialRampToValueAtTime(0.0004, tStart + nDur);
          nSrc.connect(nFilt);
          nFilt.connect(nG);
          nG.connect(busGain);
          nSrc.start(tStart);
          nSrc.stop(tStart + nDur + 0.02);
          allOscs.push(nSrc);
          allNodes.push(nFilt, nG);
        }

        const sustainVal = Math.max(0.0008, perOscPeak * (spec.sustain ?? 0.65));
        const decayEnd = Math.min(endAt, peakAt + (spec.decay || 0.2));
        envG.gain.setValueAtTime(0.0001, tStart);
        envG.gain.linearRampToValueAtTime(perOscPeak * detunes.length, peakAt);
        let relStart = perOscPeak * detunes.length;
        if (decayEnd > peakAt + 0.008) {
          envG.gain.exponentialRampToValueAtTime(Math.max(0.0008, sustainVal * detunes.length), decayEnd);
          relStart = sustainVal * detunes.length;
        }
        if (endAt > decayEnd) {
          envG.gain.setValueAtTime(relStart, endAt);
        }
        envG.gain.exponentialRampToValueAtTime(0.0005, Math.max(endAt + 0.012, fadeEnd - 0.01));
        envG.gain.linearRampToValueAtTime(0, fadeEnd);
        envG.connect(busGain);
        allNodes.push(envG);
      });
    }

    let stopped = false;
    const stopNow = () => {
      if (stopped) return;
      stopped = true;
      const now = rawCtx?.currentTime || 0;
      try {
        busGain.gain.cancelScheduledValues(now);
        busGain.gain.setTargetAtTime(0, now, 0.014);
      } catch (_) {}
      setTimeout(() => {
        allOscs.forEach(o => { safeStopAudioNode(o); safeDisconnectAudioNode(o); });
        allNodes.forEach(n => { safeDisconnectAudioNode(n); });
      }, 90);
    };

    const entry = { customDemo: true, stop: stopNow };
    this.activeDemoNodes.push(entry);
    const cleanupMs = Math.max(400, (totalEndAt - nowAt + 0.45) * 1000);
    setTimeout(() => {
      this.activeDemoNodes = this.activeDemoNodes.filter(item => item !== entry);
      if (!stopped) {
        allOscs.forEach(o => { safeDisconnectAudioNode(o); });
        allNodes.forEach(n => { safeDisconnectAudioNode(n); });
      }
    }, cleanupMs);

    return true;
  },

  /**
   * Spielt mehrinstrumentige Ensemble- & Band-Hörbeispiele direkt über die zentrale Engine ab.
   */
  playInstrumentEnsembleDemo(presetKey) {
    if (!this.isInitialized || !this.rawCtx || !this.masterGain) return false;
    const baseAt = this.getAudioTime() + Math.max(0.045, this.getScheduleLookaheadSec());

    if (presetKey === "ens-orchestra") {
      // Warmer Streicher-Teppich + strahlende Blech-Fanfare darüber
      this.playInstrumentSample("strings", ["C2", "G2", "E3", "C4"], 2.35, 0, 0.72, { atTime: baseAt, attackSec: 0.14 });
      this.playInstrumentSample("trumpet", ["C4", "G4", "C5", "E5"], 0.85, 290, 0.78, { atTime: baseAt + 0.48, articulation: "legato" });
      return true;
    }
    if (presetKey === "ens-quartet") {
      // Streichquartett: 4 Stimmen treten gestaffelt von Cello → Bratsche → Violine II → Violine I ein
      this.playInstrumentSample("cello",  ["C3"], 2.20, 0, 0.76, { atTime: baseAt,        attackSec: 0.10 });
      this.playInstrumentSample("viola",  ["G3"], 1.85, 0, 0.72, { atTime: baseAt + 0.36, attackSec: 0.10 });
      this.playInstrumentSample("violin", ["E4"], 1.50, 0, 0.68, { atTime: baseAt + 0.72, attackSec: 0.09 });
      this.playInstrumentSample("violin", ["C5"], 1.15, 0, 0.68, { atTime: baseAt + 1.08, attackSec: 0.09 });
      return true;
    }
    if (presetKey === "ens-bigband") {
      // Swing-Puls (Hi-Hat + Walking Bass) + akzentuierte Horn-Section-Voicings
      this.playRhythmSequence([
        [0, "hat", 0.62], [380, "hat", 0.55], [640, "hat", 0.45],
        [760, "hat", 0.65], [1140, "hat", 0.55], [1400, "hat", 0.48],
        [1520, "hat", 0.68], [1900, "hat", 0.55]
      ], baseAt);
      this.playInstrumentSample("ebass", ["Bb1", "D2", "F2", "G2", "Bb2", "F2"], 0.42, 380, 0.78, { atTime: baseAt, articulation: "legato" });
      this.playInstrumentSample("brass", ["Bb2", "Ab3", "C4", "D4", "G4"], 0.46, 0, 0.72, { atTime: baseAt + 0.38 });
      this.playInstrumentSample("brass", ["Bb2", "Ab3", "C4", "D4", "G4"], 1.10, 0, 0.76, { atTime: baseAt + 1.14 });
      return true;
    }
    if (presetKey === "ens-rockband") {
      // Moderne Band: Kick + Snare + Hi-Hat + E-Bass + Piano/Gitarren-Voicing
      this.playRhythmSequence([
        [0, "kick", 0.85], [0, "hat", 0.55], [260, "hat", 0.42],
        [520, "snare", 0.80], [520, "hat", 0.55], [780, "hat", 0.42],
        [1040, "kick", 0.85], [1040, "hat", 0.55], [1300, "kick", 0.74], [1300, "hat", 0.44],
        [1560, "snare", 0.82], [1560, "hat", 0.55], [1820, "hat", 0.44]
      ], baseAt);
      this.playInstrumentSample("ebass", ["A1", "A1", "E2", "G2", "A2"], 0.45, 520, 0.78, { atTime: baseAt, articulation: "legato" });
      this.playInstrumentSample("piano", ["A3", "C#4", "E4", "G4"], 0.85, 22, 0.68, { atTime: baseAt });
      this.playInstrumentSample("piano", ["D3", "F#3", "A3", "C#4"], 1.05, 22, 0.68, { atTime: baseAt + 1.04 });
      return true;
    }
    if (presetKey === "ens-choir") {
      // SATB-Chor: Stimmen bauen sich nacheinander zum vollen Akkord auf
      this.playInstrumentSample("choir", ["C3"], 2.25, 0, 0.74, { atTime: baseAt,        attackSec: 0.14 });
      this.playInstrumentSample("choir", ["G3"], 1.85, 0, 0.70, { atTime: baseAt + 0.40, attackSec: 0.14 });
      this.playInstrumentSample("choir", ["E4"], 1.45, 0, 0.68, { atTime: baseAt + 0.80, attackSec: 0.14 });
      this.playInstrumentSample("choir", ["C5"], 1.05, 0, 0.68, { atTime: baseAt + 1.20, attackSec: 0.14 });
      return true;
    }
    if (presetKey === "ens-rhythm-section") {
      // Rhythm Section: Kick + Snare + Hi-Hat + E-Bass + knackige Rhythmusgitarre
      this.playRhythmSequence([
        [0, "kick", 0.85], [0, "hat", 0.55], [250, "hat", 0.40],
        [500, "snare", 0.78], [500, "hat", 0.55], [750, "hat", 0.40],
        [1000, "kick", 0.85], [1000, "hat", 0.55], [1250, "kick", 0.72], [1250, "hat", 0.42],
        [1500, "snare", 0.80], [1500, "hat", 0.55], [1750, "hat", 0.42]
      ], baseAt);
      this.playInstrumentSample("ebass", ["E1", "E1", "G1", "A1", "B1"], 0.44, 500, 0.80, { atTime: baseAt, articulation: "legato" });
      this.playInstrumentSample("eguitar-clean", ["E3", "G#3", "B3", "D4"], 0.24, 18, 0.64, { atTime: baseAt + 0.50 });
      this.playInstrumentSample("eguitar-clean", ["E3", "G#3", "B3", "D4"], 0.24, 18, 0.64, { atTime: baseAt + 1.50 });
      return true;
    }
    return false;
  },

  /**
   * Spielt Begleit- oder Stimmführungs-Töne für den Einsing-Helfer direkt über den Master-Bus ab.
   */
  playWarmupNotes(soundMode, notes, durationSec = 0.85, isChordCue = false, layerChoirOnChord = false, options = null) {
    if (!this.isInitialized || !notes || notes.length === 0) return;
    const dur = Math.max(0.22, Number(durationSec) || 0.85);
    const mode = soundMode === "voice" || soundMode === "piano-voice" ? soundMode : "piano";
    const envOverride = options && typeof options === "object"
      ? {
          atTime: options.atTime,
          legatoGroup: options.legato === false
            ? null
            : (options.legato === "chord" || options.legato === "melody" ? options.legato : null)
        }
      : null;

    if (mode === "voice") {
      this.playInstrumentSample("choir", notes, dur, 0, isChordCue ? 0.72 : 0.88, envOverride);
      return;
    }

    this.playInstrumentSample("piano", notes, dur, 0, isChordCue ? 0.80 : 0.90, envOverride);
    if (mode === "piano-voice" && (!isChordCue || layerChoirOnChord)) {
      this.playInstrumentSample("choir", notes, Math.max(0.32, dur * 1.06), 0, isChordCue ? 0.44 : 0.56, envOverride);
    }
  },

  /**
   * Atem-Cues für den Einsing-Helfer: Jede Atemphase hat einen eigenen, klar unterscheidbaren Klang.
   * - inhale: aufsteigendes Glocken-Signal (Grundton → Quinte) + anschwellender Luft-/Klangteppich
   * - hold:   einzelner Klangschalen-Schlag + ruhiger, unbewegter Halteton
   * - exhale: absteigendes Glocken-Signal (Quinte → Grundton) + sich schließender, leiser werdender Teppich
   * - rest:   weicher, kurzer Holzton (Marimba-artig) – danach Stille zum Lösen
   * Die Signaltöne liegen bewusst im Mittenbereich (C4–G6), damit sie auch über Handy-Lautsprecher hörbar sind.
   */
  playWarmupBreathCue(phase, baseNoteOrMidi, durationSec = 4.0) {
    if (!this.isInitialized || !this.masterGain || !this.rawCtx) return;
    const baseMidi = EarLabSampledInstrument.noteToMidi(baseNoteOrMidi);
    if (baseMidi === null) return;
    const voice = this.createWarmupBreathCueVoice();
    if (!voice) return;
    const { rawCtx } = voice;
    const dur = Math.max(0.4, Number(durationSec) || 4.0);
    const t0 = (rawCtx.currentTime || 0) + 0.025;
    const tEnd = t0 + dur;
    const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
    let tailSec = 0.4;

    if (phase === "inhale") {
      this.addBreathBell(voice, hz(baseMidi + 36), t0, 0.21, 1.3);
      this.addBreathBell(voice, hz(baseMidi + 43), t0 + 0.2, 0.24, 1.6);
      // Luft strömt ein: Rauschen wird lauter und heller
      this.addBreathNoiseBed(voice, t0 + 0.12, tEnd, {
        fromHz: 420, toHz: 1700, peak: 0.075, peakFrac: 0.86, shape: "swell"
      });
      this.addBreathPadBed(voice, [hz(baseMidi + 12), hz(baseMidi + 19)], t0 + 0.1, tEnd, {
        fromHz: 260, toHz: 1150, peak: 0.20, peakFrac: 0.84, shape: "swell"
      });
      tailSec = 1.7;
    } else if (phase === "hold") {
      this.addBreathBowl(voice, hz(baseMidi + 31), t0, 0.26, Math.min(6.0, Math.max(2.0, dur * 0.85)));
      this.addBreathPadBed(voice, [hz(baseMidi + 24), hz(baseMidi + 31)], t0 + 0.25, tEnd, {
        fromHz: 900, toHz: 900, peak: 0.045, peakFrac: 0.12, shape: "flat", oscType: "sine"
      });
      tailSec = Math.min(6.0, Math.max(2.0, dur * 0.85)) + 0.3;
    } else if (phase === "exhale") {
      this.addBreathBell(voice, hz(baseMidi + 43), t0, 0.24, 1.3);
      this.addBreathBell(voice, hz(baseMidi + 36), t0 + 0.2, 0.21, 1.6);
      // Luft strömt aus: warmer Teppich wird dunkler und leiser
      this.addBreathPadBed(voice, [hz(baseMidi + 12), hz(baseMidi + 24)], t0 + 0.08, tEnd, {
        fromHz: 1150, toHz: 260, peak: 0.22, peakFrac: 0.14, shape: "fade"
      });
      this.addBreathNoiseBed(voice, t0 + 0.08, Math.min(tEnd, t0 + 0.08 + Math.max(1.2, dur * 0.35)), {
        fromHz: 1500, toHz: 450, peak: 0.03, peakFrac: 0.12, shape: "fade"
      });
      tailSec = 1.7;
    } else if (phase === "rest") {
      this.addBreathWoodTone(voice, hz(baseMidi + 24), t0, 0.22);
      this.addBreathWoodTone(voice, hz(baseMidi + 12), t0 + 0.012, 0.12);
      tailSec = 1.3;
    } else {
      return;
    }

    this.finishWarmupBreathCueVoice(voice, Math.max(dur, tailSec));
  },

  /** Kurzer, knackiger „F!“-Impuls (Luftstoß + tiefer Schub) für die Zwerchfell-Impulse. */
  playWarmupBreathPulse(baseNoteOrMidi, accent = false) {
    if (!this.isInitialized || !this.masterGain || !this.rawCtx) return;
    const baseMidi = EarLabSampledInstrument.noteToMidi(baseNoteOrMidi);
    if (baseMidi === null) return;
    const voice = this.createWarmupBreathCueVoice({ reverb: false });
    if (!voice) return;
    const { rawCtx } = voice;
    const t0 = (rawCtx.currentTime || 0) + 0.015;
    const level = accent ? 1.0 : 0.78;

    // Luftstoß
    const noise = this.createBreathNoiseSource(voice);
    const bp = rawCtx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 1.1;
    bp.frequency.setValueAtTime(accent ? 2100 : 1700, t0);
    bp.frequency.exponentialRampToValueAtTime(900, t0 + 0.11);
    const ng = rawCtx.createGain();
    ng.gain.setValueAtTime(0.0001, t0);
    ng.gain.linearRampToValueAtTime(0.34 * level, t0 + 0.006);
    ng.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.13);
    noise.connect(bp);
    bp.connect(ng);
    ng.connect(voice.outGain);
    noise.start(t0);
    noise.stop(t0 + 0.16);
    voice.stopNodes.push(noise);
    voice.cleanupNodes.push(noise, bp, ng);

    // Tiefer Schub (kurz nach unten gleitend), eine Oktave über dem Atem-Grundton
    const osc = rawCtx.createOscillator();
    osc.type = "sine";
    const f = 440 * Math.pow(2, (baseMidi + 12 - 69) / 12);
    osc.frequency.setValueAtTime(f * 1.9, t0);
    osc.frequency.exponentialRampToValueAtTime(f, t0 + 0.05);
    const og = rawCtx.createGain();
    og.gain.setValueAtTime(0.0001, t0);
    og.gain.linearRampToValueAtTime(0.42 * level, t0 + 0.005);
    og.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.17);
    osc.connect(og);
    og.connect(voice.outGain);
    osc.start(t0);
    osc.stop(t0 + 0.2);
    voice.stopNodes.push(osc);
    voice.cleanupNodes.push(osc, og);

    this.finishWarmupBreathCueVoice(voice, 0.25);
  },

  /** Leiser „Tropfen“-Tick zur Orientierung in sehr langen Ausatem-Phasen. */
  playWarmupBreathTick(baseNoteOrMidi) {
    if (!this.isInitialized || !this.masterGain || !this.rawCtx) return;
    const baseMidi = EarLabSampledInstrument.noteToMidi(baseNoteOrMidi);
    if (baseMidi === null) return;
    const voice = this.createWarmupBreathCueVoice();
    if (!voice) return;
    const { rawCtx } = voice;
    const t0 = (rawCtx.currentTime || 0) + 0.015;
    const f = 440 * Math.pow(2, (baseMidi + 48 - 69) / 12);
    const osc = rawCtx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(f * 1.35, t0);
    osc.frequency.exponentialRampToValueAtTime(f, t0 + 0.035);
    const g = rawCtx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.12, t0 + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0006, t0 + 0.22);
    osc.connect(g);
    g.connect(voice.outGain);
    osc.start(t0);
    osc.stop(t0 + 0.25);
    voice.stopNodes.push(osc);
    voice.cleanupNodes.push(osc, g);
    this.finishWarmupBreathCueVoice(voice, 0.3);
  },

  createWarmupBreathCueVoice(options = {}) {
    const rawCtx = this.rawCtx;
    if (!rawCtx || !this.masterGain) return null;
    const outGain = rawCtx.createGain();
    outGain.gain.value = 1;
    outGain.connect(this.masterGain);
    const cleanupNodes = [outGain];
    if (options.reverb !== false && this.pianoReverbDamp) {
      const wetMix = Number.isFinite(this.instrumentReverbMix?.strings)
        ? Math.max(0, Math.min(0.30, this.instrumentReverbMix.strings * 0.7))
        : 0.22;
      if (wetMix > 0.005) {
        const send = rawCtx.createGain();
        send.gain.value = wetMix;
        outGain.connect(send);
        send.connect(this.pianoReverbDamp);
        cleanupNodes.push(send);
      }
    }
    // envGain = Ausgangsregler, über den stopBreathEntryNow() knacksfrei ausblendet
    return { rawCtx, outGain, envGain: outGain, stopNodes: [], cleanupNodes, stopped: false, cleanupTimer: null };
  },

  finishWarmupBreathCueVoice(voice, totalSec) {
    const entry = { breathVoice: voice };
    this.activeDemoNodes.push(entry);
    voice.cleanupTimer = setTimeout(() => {
      if (voice.stopped) return;
      voice.stopped = true;
      voice.cleanupNodes.forEach(node => { safeDisconnectAudioNode(node); });
      this.activeDemoNodes = this.activeDemoNodes.filter(item => item !== entry);
    }, (totalSec + 0.5) * 1000);
  },

  getBreathNoiseBuffer() {
    if (this._breathNoiseBuffer && this._breathNoiseBuffer.sampleRate === this.rawCtx.sampleRate) {
      return this._breathNoiseBuffer;
    }
    const rawCtx = this.rawCtx;
    const len = Math.floor(rawCtx.sampleRate * 2);
    const buf = rawCtx.createBuffer(1, len, rawCtx.sampleRate);
    const data = buf.getChannelData(0);
    // Leicht gefärbtes (rosa-artiges) Rauschen klingt weicher als weißes Rauschen
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.0990460;
      b1 = 0.96300 * b1 + white * 0.2965164;
      b2 = 0.57000 * b2 + white * 1.0526913;
      data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.18;
    }
    this._breathNoiseBuffer = buf;
    return buf;
  },

  createBreathNoiseSource(voice) {
    const src = voice.rawCtx.createBufferSource();
    src.buffer = this.getBreathNoiseBuffer();
    src.loop = true;
    return src;
  },

  /** Weicher Glockenton (leicht obertonreich, schnell ausklingend). */
  addBreathBell(voice, freq, at, level, decaySec) {
    const { rawCtx } = voice;
    const partials = [
      { ratio: 1, gain: 1, decay: 1 },
      { ratio: 2.0, gain: 0.28, decay: 0.55 },
      { ratio: 3.01, gain: 0.10, decay: 0.35 },
      { ratio: 4.2, gain: 0.05, decay: 0.22 }
    ];
    partials.forEach(p => {
      const osc = rawCtx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq * p.ratio, at);
      const g = rawCtx.createGain();
      const d = Math.max(0.12, decaySec * p.decay);
      g.gain.setValueAtTime(0.0001, at);
      g.gain.linearRampToValueAtTime(level * p.gain, at + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0005, at + d);
      osc.connect(g);
      g.connect(voice.outGain);
      osc.start(at);
      osc.stop(at + d + 0.05);
      voice.stopNodes.push(osc);
      voice.cleanupNodes.push(osc, g);
    });
  },

  /** Klangschale: unharmonische Teiltöne mit leichter Schwebung, lang ausklingend. */
  addBreathBowl(voice, freq, at, level, decaySec) {
    const { rawCtx } = voice;
    const partials = [
      { ratio: 1, gain: 0.62, decay: 1 },
      { ratio: 1.0035, gain: 0.38, decay: 0.95 },
      { ratio: 2.71, gain: 0.30, decay: 0.6 },
      { ratio: 5.15, gain: 0.08, decay: 0.3 }
    ];
    partials.forEach(p => {
      const osc = rawCtx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq * p.ratio, at);
      const g = rawCtx.createGain();
      const d = Math.max(0.3, decaySec * p.decay);
      g.gain.setValueAtTime(0.0001, at);
      g.gain.linearRampToValueAtTime(level * p.gain, at + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0004, at + d);
      osc.connect(g);
      g.connect(voice.outGain);
      osc.start(at);
      osc.stop(at + d + 0.05);
      voice.stopNodes.push(osc);
      voice.cleanupNodes.push(osc, g);
    });
  },

  /** Weicher, kurzer Holzton (Marimba-artig) für „Lösen“. */
  addBreathWoodTone(voice, freq, at, level) {
    const { rawCtx } = voice;
    const partials = [
      { ratio: 1, gain: 1, decay: 0.95 },
      { ratio: 3.93, gain: 0.16, decay: 0.18 },
      { ratio: 9.2, gain: 0.03, decay: 0.06 }
    ];
    partials.forEach(p => {
      const osc = rawCtx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq * p.ratio, at);
      const g = rawCtx.createGain();
      const d = Math.max(0.05, p.decay);
      g.gain.setValueAtTime(0.0001, at);
      g.gain.linearRampToValueAtTime(level * p.gain, at + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0005, at + d);
      osc.connect(g);
      g.connect(voice.outGain);
      osc.start(at);
      osc.stop(at + d + 0.05);
      voice.stopNodes.push(osc);
      voice.cleanupNodes.push(osc, g);
    });
  },

  /**
   * Lautstärke-Hüllkurve für Klangteppiche.
   * shape "swell": langsam anschwellen bis peakFrac, dann kurz ausblenden
   * shape "fade":  schnell einblenden bis peakFrac, dann langsam leiser werden
   * shape "flat":  einblenden, gleichbleibend halten, am Ende ausblenden
   */
  applyBreathBedEnvelope(param, from, to, peak, peakFrac, shape) {
    const dur = Math.max(0.2, to - from);
    const peakAt = from + dur * Math.max(0.05, Math.min(0.95, peakFrac));
    const releaseSec = Math.min(0.45, dur * 0.12);
    param.setValueAtTime(0.0001, from);
    if (shape === "swell") {
      param.linearRampToValueAtTime(peak * 0.25, from + (peakAt - from) * 0.3);
      param.linearRampToValueAtTime(peak, peakAt);
      param.linearRampToValueAtTime(0.0001, to);
    } else if (shape === "fade") {
      param.linearRampToValueAtTime(peak, peakAt);
      param.linearRampToValueAtTime(peak * 0.35, Math.max(peakAt + 0.02, to - releaseSec));
      param.linearRampToValueAtTime(0.0001, to);
    } else {
      param.linearRampToValueAtTime(peak, peakAt);
      param.setValueAtTime(peak, Math.max(peakAt + 0.02, to - releaseSec));
      param.linearRampToValueAtTime(0.0001, to);
    }
  },

  addBreathNoiseBed(voice, from, to, opts) {
    const { rawCtx } = voice;
    if (to - from < 0.2) return;
    const src = this.createBreathNoiseSource(voice);
    const bp = rawCtx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 0.85;
    bp.frequency.setValueAtTime(opts.fromHz, from);
    bp.frequency.exponentialRampToValueAtTime(opts.toHz, to);
    const g = rawCtx.createGain();
    this.applyBreathBedEnvelope(g.gain, from, to, opts.peak, opts.peakFrac, opts.shape);
    src.connect(bp);
    bp.connect(g);
    g.connect(voice.outGain);
    src.start(from, Math.random() * 1.5);
    src.stop(to + 0.05);
    voice.stopNodes.push(src);
    voice.cleanupNodes.push(src, bp, g);
  },

  addBreathPadBed(voice, freqs, from, to, opts) {
    const { rawCtx } = voice;
    if (to - from < 0.2) return;
    const lp = rawCtx.createBiquadFilter();
    lp.type = "lowpass";
    lp.Q.value = 0.6;
    lp.frequency.setValueAtTime(opts.fromHz, from);
    if (opts.toHz !== opts.fromHz) lp.frequency.exponentialRampToValueAtTime(opts.toHz, to);
    const g = rawCtx.createGain();
    this.applyBreathBedEnvelope(g.gain, from, to, opts.peak, opts.peakFrac, opts.shape);
    lp.connect(g);
    g.connect(voice.outGain);
    voice.cleanupNodes.push(lp, g);
    const perFreq = 1 / Math.max(1, freqs.length);
    freqs.forEach((f, idx) => {
      const layers = opts.oscType === "sine"
        ? [{ type: "sine", detune: 0, gain: 1 }]
        : [
            { type: "sine", detune: 0, gain: 0.55 },
            { type: "triangle", detune: -4, gain: 0.3 },
            { type: "triangle", detune: 4, gain: 0.3 }
          ];
      layers.forEach(layer => {
        const osc = rawCtx.createOscillator();
        osc.type = layer.type;
        osc.frequency.setValueAtTime(f, from);
        osc.detune.setValueAtTime(layer.detune, from);
        const lg = rawCtx.createGain();
        lg.gain.value = layer.gain * perFreq * (idx === 0 ? 1 : 0.8);
        osc.connect(lg);
        lg.connect(lp);
        osc.start(from);
        osc.stop(to + 0.05);
        voice.stopNodes.push(osc);
        voice.cleanupNodes.push(osc, lg);
      });
    });
  },

  /**
   * Spielt einen warmen, stufenlosen Vokal-Glide (Sirenenübung) entlang gegebener Waypoints.
   * waypoints: [{ tFrac: 0..1, midi: number }, ...]
   */
  playWarmupSirenGlide(waypoints, durationSec = 4.2, options = {}) {
    if (!this.isInitialized || !this.masterGain || !this.rawCtx) return;
    if (!Array.isArray(waypoints) || waypoints.length < 2) return;

    const rawCtx = this.rawCtx;
    const dur = Math.max(0.8, Number(durationSec) || 4.2);
    const startAt = Number.isFinite(options.atTime)
      ? Math.max((rawCtx.currentTime || 0) + 0.02, options.atTime)
      : ((rawCtx.currentTime || 0) + 0.03);
    const endAt = startAt + dur;

    const evalMidiAt = (frac) => {
      const f = Math.max(0, Math.min(1, frac));
      for (let i = 0; i < waypoints.length - 1; i++) {
        const a = waypoints[i];
        const b = waypoints[i + 1];
        if (f <= b.tFrac || i === waypoints.length - 2) {
          const span = Math.max(0.0001, b.tFrac - a.tFrac);
          const u = Math.max(0, Math.min(1, (f - a.tFrac) / span));
          // Weiche S-Kurve an Gipfel- und Talpunkten
          const ease = 0.5 - 0.5 * Math.cos(Math.PI * u);
          return a.midi + (b.midi - a.midi) * ease;
        }
      }
      return waypoints[waypoints.length - 1].midi;
    };

    const midiToHz = (m) => 440 * Math.pow(2, (m - 69) / 12);
    const sampleSteps = 32;
    const startHz = Math.max(60, midiToHz(evalMidiAt(0)));

    const filter = rawCtx.createBiquadFilter();
    filter.type = "lowpass";
    filter.Q.value = 0.75;
    filter.frequency.setValueAtTime(Math.min(2200, Math.max(360, startHz * 2.9)), startAt);

    const envGain = rawCtx.createGain();
    const peakGain = 0.28;
    const attackSec = Math.min(0.28, dur * 0.12);
    const releaseSec = Math.min(0.35, dur * 0.14);
    envGain.gain.setValueAtTime(0.0001, startAt);
    envGain.gain.linearRampToValueAtTime(peakGain, startAt + attackSec);
    envGain.gain.setValueAtTime(peakGain * 0.94, Math.max(startAt + attackSec + 0.02, endAt - releaseSec));
    envGain.gain.linearRampToValueAtTime(0.0001, Math.max(startAt + attackSec + 0.04, endAt - 0.01));
    envGain.gain.linearRampToValueAtTime(0, endAt);

    filter.connect(envGain);
    envGain.connect(this.masterGain);

    let reverbSendGain = null;
    const wetMix = Number.isFinite(this.instrumentReverbMix?.voice)
      ? Math.max(0.10, Math.min(0.32, this.instrumentReverbMix.voice * 0.72))
      : 0.22;
    if (this.pianoReverbDamp && wetMix > 0.005) {
      reverbSendGain = rawCtx.createGain();
      reverbSendGain.gain.value = wetMix;
      envGain.connect(reverbSendGain);
      reverbSendGain.connect(this.pianoReverbDamp);
    }

    const oscSpecs = [
      { type: "sine", mult: 1.0, gain: 0.64 },
      { type: "triangle", mult: 0.999, gain: 0.20 },
      { type: "sine", mult: 2.0, gain: 0.14 }
    ];
    const stopNodes = [];
    const cleanupNodes = [filter, envGain];
    if (reverbSendGain) cleanupNodes.push(reverbSendGain);

    oscSpecs.forEach(spec => {
      const osc = rawCtx.createOscillator();
      osc.type = spec.type;
      osc.frequency.setValueAtTime(startHz * spec.mult, startAt);
      for (let s = 1; s <= sampleSteps; s++) {
        const frac = s / sampleSteps;
        const t = startAt + frac * dur;
        const hz = Math.max(55, midiToHz(evalMidiAt(frac)));
        osc.frequency.exponentialRampToValueAtTime(hz * spec.mult, t);
        if (spec.mult === 1.0) {
          filter.frequency.exponentialRampToValueAtTime(Math.min(2400, Math.max(360, hz * 2.9)), t);
        }
      }
      const layerGain = rawCtx.createGain();
      layerGain.gain.value = spec.gain;
      osc.connect(layerGain);
      layerGain.connect(filter);
      stopNodes.push(osc);
      cleanupNodes.push(osc, layerGain);
    });

    const breathVoice = { rawCtx, envGain, stopNodes, cleanupNodes, stopped: false, cleanupTimer: null };
    const entry = { breathVoice };
    this.activeDemoNodes.push(entry);

    stopNodes.forEach(osc => {
      osc.start(startAt);
      osc.stop(endAt + 0.05);
    });

    breathVoice.cleanupTimer = setTimeout(() => {
      if (breathVoice.stopped) return;
      breathVoice.stopped = true;
      cleanupNodes.forEach(node => { safeDisconnectAudioNode(node); });
      this.activeDemoNodes = this.activeDemoNodes.filter(item => item !== entry);
    }, (Math.max(0, endAt - (rawCtx.currentTime || 0)) + 0.35) * 1000);
  }
});
