/**
 * Lauscher • AudioEngine: Produktion, Soundstage, Studio-Mix, Schlussmusik & Bordun
 *
 * Erweitert AudioEngine.prototype um den Produktions-Schutzbus (Sinus & Rauschen),
 * Mehrspur-Soundstage-/Studio-Mixe, Schlussmusik/Hörpausen, Stereo-Check und Bordun-Generator.
 * Wird direkt nach audio.js geladen.
 */

"use strict";

/**
 * Spuren von Schlussmusik, Hörpausen und Begrüßungsmusik (playClosingMusic): Pegel, Panorama, Hallanteil, Stereobreite.
 * shelfHz = ab hier formt der Anschlag die Farbe
 */
const CLOSING_MUSIC_TRACKS = Object.freeze({
  // Klavier und Streicher springen in den Aufnahmen je Ton im Stereobild, deshalb schmaler
  piano:   { gain: 0.86, pan: 0,     reverb: 0.16, width: 0.18, filterHz: 7200, shelfHz: 1800 },
  strings: { gain: 0.62, pan: 0.06,  reverb: 0.34, width: 0.35, shelfHz: 1700 },
  guitar:  { gain: 1.08, pan: -0.14, reverb: 0.22, width: 1, shelfHz: 1500 },
  bass:    { gain: 0.62, pan: 0,     reverb: 0.04, width: 1, shelfHz: 700 },
  voice:   { gain: 0.60, pan: 0.05,  reverb: 0.40, width: 1, shelfHz: 1700 },
  perc:    { gain: 0.90, pan: 0.10,  reverb: 0.12, width: 1, shelfHz: 2500 }
});
/** Verlauf eines Tons (swell: [[Sekunde, Faktor], …]) mal Ausgleich der Aufnahme (gains aus getEvenGains) */
function evenOutSwell(swell, gains) {
  if (!swell) return gains.map((gain, i) => [i * SAMPLE_LEVEL_STEP_SEC, gain]);
  let k = 0;
  return gains.map((gain, i) => {
    const sec = i * SAMPLE_LEVEL_STEP_SEC;
    while (k < swell.length - 2 && sec > swell[k + 1][0]) k++;
    const [t0, v0] = swell[k], [t1, v1] = swell[k + 1];
    return [sec, gain * (v0 + (v1 - v0) * Math.max(0, Math.min(1, (sec - t0) / (t1 - t0))))];
  });
}
const CLOSING_MUSIC_PERC_LEVELS = Object.freeze({ kick: 0.92, hat: 0.78, clave: 0.84, shaker: 0.75 });

Object.assign(AudioEngine.prototype, {
  /**
   * Stellt einen trockenen Schutz-Bus mit -14 dBFS Limiter vor dem Master-Gain bereit,
   * damit Reintöne und Rosa Rauschen die Ohren nicht überlasten.
   */
  ensureProductionBus() {
    if (!this.isInitialized || !this.masterGain || !this.rawCtx) return null;
    if (!this.prodSafetyLimiter) {
      const comp = this.rawCtx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.knee.value = 3;
      comp.ratio.value = 18;
      comp.attack.value = 0.002;
      comp.release.value = 0.14;
      comp.connect(this.masterGain);
      this.prodSafetyLimiter = comp;
    }
    return this.prodSafetyLimiter;
  },

  /**
   * Lautheits-Ausgleichskurve (angelehnt an Kurven gleicher Lautheit),
   * um empfindliche Ohrresonanzen bei 2–4 kHz abzusenken und Bässe ausgewogen zu halten.
   */
  getSafeSineGain(freqHz) {
    const f = Math.max(40, Math.min(16000, Number(freqHz) || 1000));
    const table = [
      [63, 0.21],
      [125, 0.17],
      [250, 0.14],
      [500, 0.115],
      [1000, 0.095],
      [2000, 0.068],
      [4000, 0.062],
      [8000, 0.082],
      [12000, 0.095]
    ];
    if (f <= table[0][0]) return table[0][1];
    if (f >= table[table.length - 1][0]) return table[table.length - 1][1];
    const logF = Math.log2(f);
    for (let i = 0; i < table.length - 1; i++) {
      const [f0, g0] = table[i];
      const [f1, g1] = table[i + 1];
      if (f >= f0 && f <= f1) {
        const t = (logF - Math.log2(f0)) / (Math.log2(f1) - Math.log2(f0));
        return Math.max(0.04, Math.min(0.24, g0 + t * (g1 - g0)));
      }
    }
    return 0.095;
  },

  /**
   * Spielt einen gehörschonenden Reinton (Sinus) mit weichem Ein-/Ausblenden
   * über den trockenen Produktions-Schutzbus ab.
   */
  playProductionTone(freqHz, durationSec = 1.35) {
    if (!this.isInitialized || !this.masterGain || !this.rawCtx) return;
    const dest = this.ensureProductionBus() || this.masterGain;
    const dur = Math.max(0.25, Math.min(4.0, Number(durationSec) || 1.35));
    const safeGain = this.getSafeSineGain(freqHz);

    const tempGain = this.rawCtx.createGain();
    tempGain.gain.value = safeGain;
    tempGain.connect(dest);

    const tempSynth = new EarLabNativeSynth(this.rawCtx, tempGain, {
      oscType: "sine",
      attack: 0.045,
      decay: 0.10,
      sustain: 0.85,
      release: 0.24,
      baseGain: 1.0,
      onVoiceStart: (v) => this.registerVoice(v),
      onVoiceEnd: (v) => this.unregisterVoice(v)
    });

    const entry = { nativeSynth: tempSynth, gain: tempGain };
    this.activeDemoNodes.push(entry);
    tempSynth.triggerAttackRelease([Number(freqHz) || 1000], dur, this.getAudioTime() + this.getScheduleLookaheadSec(), 1.0);

    setTimeout(() => {
      safeDisconnectAudioNode(tempGain);
      this.activeDemoNodes = this.activeDemoNodes.filter(item => item !== entry);
    }, (dur + 0.65) * 1000);
  },

  getProductionGainDb(value) {
    const db = Number(value ?? 9);
    return Number.isFinite(db) ? Math.max(-12, Math.min(11, db)) : 9;
  },

  /**
   * Baut die bandbegrenzte Rosa-Rauschen-Signalkette mit parametrischer Peaking-EQ-Stufe auf.
   */
  createNoiseChain(dest, freqHz, qVal, initialGainDb) {
    const rawCtx = this.rawCtx;
    if (!this.pinkNoiseBuffer) {
      this.pinkNoiseBuffer = buildLoopedPinkNoiseBuffer(rawCtx, 4.0);
    }
    const fadeGain = rawCtx.createGain();
    fadeGain.gain.value = 0;
    fadeGain.connect(dest);

    const eqFilter = rawCtx.createBiquadFilter();
    eqFilter.type = "peaking";
    eqFilter.frequency.value = freqHz;
    eqFilter.Q.value = qVal;
    eqFilter.gain.value = initialGainDb;
    eqFilter.connect(fadeGain);

    const lpFilter = rawCtx.createBiquadFilter();
    lpFilter.type = "lowpass";
    lpFilter.frequency.value = 15000;
    lpFilter.connect(eqFilter);

    const hpFilter = rawCtx.createBiquadFilter();
    hpFilter.type = "highpass";
    hpFilter.frequency.value = 28;
    hpFilter.connect(lpFilter);

    const src = rawCtx.createBufferSource();
    src.buffer = this.pinkNoiseBuffer;
    src.loop = true;
    src.connect(hpFilter);

    return { noise: true, src, hpFilter, lpFilter, eqFilter, fadeGain, stopped: false };
  },

  /**
   * Startet dauerhaftes Rosa Rauschen (Pink Noise) mit aktiver EQ-Anhebung bis zum Treffer oder Stopp.
   */
  startProductionNoiseContinuous(options = {}) {
    if (!this.isInitialized || !this.masterGain || !this.rawCtx) return false;
    const dest = this.ensureProductionBus() || this.masterGain;

    if (this.activeNoiseSession) {
      const prev = this.activeNoiseSession;
      this.activeNoiseSession = null;
      this.activeDemoNodes = this.activeDemoNodes.filter(item => item !== prev);
      this.stopNoiseEntryNow(prev);
    }

    const freqHz = Math.max(40, Math.min(14000, Number(options.freqHz) || 1000));
    const qVal = Math.max(0.7, Math.min(6.0, Number(options.q) || 2.0));
    const gainDb = this.getProductionGainDb(options.gainDb);
    const startBypassed = Boolean(options.startBypassed);
    const maxDurationSec = Math.max(5, Math.min(180, Number(options.maxDurationSec) || 120));

    const baseNoiseGain = 0.14;
    const makeup = Number.isFinite(options.makeupGain)
      ? Math.max(0.55, Math.min(1, options.makeupGain))
      : Math.max(0.66, Math.min(0.88, 1 - gainDb * 0.025));

    const chain = this.createNoiseChain(dest, freqHz, qVal, startBypassed ? 0 : gainDb);
    const session = {
      ...chain,
      baseNoiseGain,
      makeup,
      gainDb,
      bypassed: startBypassed,
      autoStopTimer: null,
      onAutoStop: typeof options.onAutoStop === "function" ? options.onAutoStop : null
    };

    this.activeDemoNodes.push(session);
    this.activeNoiseSession = session;

    const startAt = this.getAudioTime() + 0.02;
    const targetGain = startBypassed ? baseNoiseGain : (baseNoiseGain * makeup);
    session.fadeGain.gain.setValueAtTime(0.0001, startAt);
    session.fadeGain.gain.linearRampToValueAtTime(targetGain, startAt + 0.09);
    session.src.start(startAt);

    session.autoStopTimer = setTimeout(() => {
      if (this.activeNoiseSession !== session) return;
      const cb = session.onAutoStop;
      this.stopPlayback();
      cb?.();
    }, maxDurationSec * 1000);

    return true;
  },

  /**
   * Schaltet beim laufenden Dauer-Noise fließend zwischen EQ-Boost (false) und Flat/Bypass (true) um.
   */
  setProductionNoiseBypass(isBypassed = false) {
    const s = this.activeNoiseSession;
    if (!s || !this.rawCtx) return false;
    const bypass = Boolean(isBypassed);
    s.bypassed = bypass;
    smoothSetAudioParam(s.eqFilter?.gain, bypass ? 0 : s.gainDb, this.rawCtx, 0.055);
    smoothSetAudioParam(s.fadeGain?.gain, bypass ? s.baseNoiseGain : (s.baseNoiseGain * s.makeup), this.rawCtx, 0.055);
    return true;
  },

  /**
   * Spielt Rosa Rauschen mit optionaler parametrischer Peaking-EQ-Anhebung (Flat → Boost / Boost-Only).
   */
  playProductionNoiseEQ(options = {}) {
    if (!this.isInitialized || !this.masterGain || !this.rawCtx) return;
    const dest = this.ensureProductionBus() || this.masterGain;

    const mode = options.mode || "ab-switch";
    const filterType = options.filterType || "peaking";
    const freqHz = Math.max(40, Math.min(14000, Number(options.freqHz) || 1000));
    const qVal = Math.max(0.5, Math.min(6.0, Number(options.q) || 2.0));
    const gainDb = this.getProductionGainDb(options.gainDb);
    const flatDur = Math.max(0.35, Math.min(2.5, Number(options.flatDurationSec) || 0.85));
    const boostDur = Math.max(0.45, Math.min(3.5, Number(options.boostDurationSec) || 1.65));
    const singleDur = Math.max(0.35, Math.min(3.5, Number(options.durationSec) || 1.35));
    const totalDur = mode === "ab-switch" ? (flatDur + boostDur) : singleDur;

    const baseNoiseGain = 0.155;
    const isCutFilter = filterType === "highpass" || filterType === "lowpass";
    const defaultMakeup = (isCutFilter || gainDb <= 0)
      ? 1.0
      : Math.max(0.68, Math.min(0.88, 1 - gainDb * 0.024));
    const makeup = Number.isFinite(options.makeupGain)
      ? Math.max(0.55, Math.min(1, options.makeupGain))
      : defaultMakeup;

    const entry = this.createNoiseChain(dest, freqHz, qVal, (!isCutFilter && mode === "boost-only") ? gainDb : 0);
    const { src, hpFilter, lpFilter, eqFilter, fadeGain } = entry;
    if (filterType === "highshelf") eqFilter.type = "highshelf";
    this.activeDemoNodes.push(entry);

    const startAt = this.getAudioTime() + 0.025;
    const fadeInSec = 0.085;
    const fadeOutSec = 0.13;
    const startGain = mode === "boost-only" ? (baseNoiseGain * makeup) : baseNoiseGain;

    if (filterType === "highpass" && mode === "boost-only") {
      hpFilter.frequency.setValueAtTime(freqHz, startAt);
    } else if (filterType === "lowpass" && mode === "boost-only") {
      lpFilter.frequency.setValueAtTime(freqHz, startAt);
    }

    fadeGain.gain.setValueAtTime(0.0001, startAt);
    fadeGain.gain.linearRampToValueAtTime(startGain, startAt + fadeInSec);

    if (mode === "ab-switch") {
      const switchAt = startAt + flatDur;
      if (filterType === "highpass") {
        hpFilter.frequency.setValueAtTime(28, switchAt);
        hpFilter.frequency.exponentialRampToValueAtTime(freqHz, switchAt + 0.075);
      } else if (filterType === "lowpass") {
        lpFilter.frequency.setValueAtTime(15000, switchAt);
        lpFilter.frequency.exponentialRampToValueAtTime(freqHz, switchAt + 0.075);
      } else {
        eqFilter.gain.setValueAtTime(0, switchAt);
        eqFilter.gain.linearRampToValueAtTime(gainDb, switchAt + 0.055);
      }
      fadeGain.gain.setValueAtTime(baseNoiseGain, switchAt);
      fadeGain.gain.linearRampToValueAtTime(baseNoiseGain * makeup, switchAt + 0.055);
    }

    const fadeOutAt = startAt + Math.max(fadeInSec + 0.05, totalDur - fadeOutSec);
    fadeGain.gain.setValueAtTime(mode === "flat-only" ? baseNoiseGain : (baseNoiseGain * makeup), fadeOutAt);
    fadeGain.gain.linearRampToValueAtTime(0, startAt + totalDur);

    src.start(startAt);
    src.stop(startAt + totalDur + 0.04);

    setTimeout(() => {
      if (!entry.stopped) {
        entry.stopped = true;
        [entry.src, entry.hpFilter, entry.lpFilter, entry.eqFilter, entry.fadeGain].forEach(n => {
          try { n?.disconnect?.(); } catch (_) {}
        });
      }
      this.activeDemoNodes = this.activeDemoNodes.filter(item => item !== entry);
    }, (totalDur + 0.45) * 1000);
  },

  stopSoundstageBusEntry(entry) {
    if (!entry || !entry.soundstageBus || entry.stopped) return;
    entry.stopped = true;
    this.activeDemoNodes = this.activeDemoNodes.filter(item => item !== entry);
    const rawCtx = this.rawCtx;
    const now = rawCtx?.currentTime || 0;
    try {
      if (entry.outGain?.gain && rawCtx) {
        entry.outGain.gain.cancelScheduledValues(now);
        entry.outGain.gain.setTargetAtTime(0, now, 0.008);
      }
    } catch (_) {}
    setTimeout(() => {
      safeDisconnectAudioNode(entry.monoInput);
      (entry.extraNodes || []).forEach(node => safeDisconnectAudioNode(node));
      safeDisconnectAudioNode(entry.panner);
      safeDisconnectAudioNode(entry.outGain);
      safeDisconnectAudioNode(entry.revSend);
    }, 80);
    this.syncReverbReturnState();
  },

  /**
   * Eigene Spur mit Panorama, Pegel und Hallanteil. width = Anteil der Stereobreite, der von der Aufnahme bleibt
   * (Standard 0 = mono, 1 = unverändert), filterHz dämpft die Höhen, maxGain ist die Obergrenze des Pegels.
   */
  createSoundstageTrackBus(pan = 0, gainVal = 0.85, reverbSendVal = 0.12, { width = 0, filterHz = 0, maxGain = 1.3 } = {}) {
    const rawCtx = this.rawCtx;
    if (!rawCtx || !this.masterGain) return null;

    // Mono-Summierung vor dem Panner, damit auch Stereo-Samples (z. B. Klavier) punktgenau ortbar sind
    const monoInput = rawCtx.createGain();
    monoInput.gain.value = 1.0;
    try {
      monoInput.channelCount = width > 0 ? 2 : 1;
      // Unverändert heißt auch: Monoaufnahmen bleiben mono, sonst legt der Panner sie 3 dB lauter an
      monoInput.channelCountMode = width === 1 ? "max" : "explicit";
      monoInput.channelInterpretation = "speakers";
    } catch (_) {}

    const clampedPan = Math.max(-1, Math.min(1, Number(pan) || 0));
    let panner = null;
    if (typeof rawCtx.createStereoPanner === "function") {
      panner = rawCtx.createStereoPanner();
      panner.pan.value = clampedPan;
    }

    const outGain = rawCtx.createGain();
    outGain.gain.value = Math.max(0.01, Math.min(maxGain, Number(gainVal) || 0.8));

    const extraNodes = [];
    let source = monoInput;
    if (filterHz > 0) {
      const filter = rawCtx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = filterHz;
      filter.Q.value = 0.7;
      source.connect(filter);
      source = filter;
      extraNodes.push(filter);
    }
    if (width > 0 && width < 1) {
      // Seitenanteil verringern: Jede Seite bekommt einen Teil der anderen dazu
      const splitter = rawCtx.createChannelSplitter(2);
      const merger = rawCtx.createChannelMerger(2);
      source.connect(splitter);
      extraNodes.push(splitter, merger);
      [[0, 0], [1, 1], [0, 1], [1, 0]].forEach(([from, to]) => {
        const share = rawCtx.createGain();
        share.gain.value = (from === to ? 1 + width : 1 - width) / 2;
        splitter.connect(share, from);
        share.connect(merger, 0, to);
        extraNodes.push(share);
      });
      source = merger;
    }
    if (panner) {
      source.connect(panner);
      panner.connect(outGain);
    } else {
      source.connect(outGain);
    }
    outGain.connect(this.masterGain);

    let revSend = null;
    if (this.stemReverbBusGain && reverbSendVal > 0.005) {
      revSend = rawCtx.createGain();
      revSend.gain.value = Math.min(0.85, reverbSendVal);
      outGain.connect(revSend);
      revSend.connect(this.stemReverbBusGain);
    }

    const entry = { soundstageBus: true, monoInput, extraNodes, panner, outGain, revSend };
    this.activeDemoNodes.push(entry);
    if (revSend) this.syncReverbReturnState();
    return entry;
  },

  prefetchSoundstageStems(stems = ["piano", "guitar", "bass", "strings", "brass", "voice"]) {
    if (typeof this.prefetchStem !== "function") return;
    // Auf dem iPhone würden sich die Instrumente eines Stücks sonst beim Laden gegenseitig verdrängen (evictUnusedSampledStems)
    this.groupStems = new Set(Array.isArray(stems) ? stems : []);
    (Array.isArray(stems) ? stems : []).forEach(stemKey => {
      if (SAMPLED_STEM_CONFIG[stemKey]) {
        try { this.prefetchStem(stemKey); } catch (_) {}
      }
    });
  },

  /**
   * Spielt einen mehrspurigen Soundstage-Mix mit eigenem Stereo-Panning je Instrumentenspur ab,
   * ohne den persönlichen Mixer des Nutzers zu verändern.
   */
  playSoundstageMix(arrangement, options = {}) {
    if (!this.isInitialized || !this.rawCtx || !arrangement || !Array.isArray(arrangement.tracks)) return 0;
    if ((this.rawCtx.state === "suspended" || this.rawCtx.state === "interrupted") && typeof this.rawCtx.resume === "function") {
      try { Promise.resolve(this.rawCtx.resume()).catch(() => {}); } catch (_) {}
    }

    const currentId = this.playbackId;
    const bpm = Math.max(60, Math.min(160, Number(arrangement.bpm) || 100));
    const beatSec = 60 / bpm;
    const lookaheadMs = 120;
    const baseAudioTime = this.getAudioTime() + Math.max(0.06, this.getScheduleLookaheadSec());
    const soloTrackId = options.soloTrackId || null;
    const focusTrackId = options.focusTrackId || null;

    const tracks = soloTrackId
      ? arrangement.tracks.filter(t => t && t.id === soloTrackId)
      : arrangement.tracks;

    if (!tracks.length) return 0;

    // Gesamt-Pegelausgleich je nach Anzahl gleichzeitiger Spuren
    const activeCount = tracks.length;
    const mixScale = activeCount <= 1 ? 0.96 : Math.max(0.46, Math.min(0.84, 1 / Math.pow(activeCount / 1.5, 0.44)));

    const buses = new Map();
    tracks.forEach(track => {
      if (!track || !Array.isArray(track.events) || !track.events.length) return;
      const isFocused = !focusTrackId || track.id === focusTrackId;
      const duckFactor = isFocused ? 1.0 : 0.38;
      const stemMult = SAMPLED_STEM_CONFIG[track.stem]?.fallbackMult || 0.78;
      const baseGain = (Number.isFinite(track.gain) ? track.gain : 0.85) * stemMult * mixScale * duckFactor;
      const revVal = Number.isFinite(track.reverbSend)
        ? Math.max(0, Math.min(0.85, track.reverbSend))
        : (track.stem === "bass" || track.stem === "percussion" ? 0.04 : 0.12);
      const bus = this.createSoundstageTrackBus(track.pan || 0, baseGain, revVal);
      if (bus) buses.set(track.id, bus);
    });

    let maxEndSec = Number(arrangement.durationSec) || 4.8;

    tracks.forEach(track => {
      const bus = buses.get(track.id);
      if (!bus) return;
      const isPerc = track.stem === "percussion";
      const inst = !isPerc ? this[track.stem] : null;
      if (!isPerc && !inst) return;

      track.events.forEach(ev => {
        const startSec = Math.max(0, (Number(ev.beat) || 0) * beatSec);
        const durSec = Math.max(0.12, (Number(ev.durBeats) || 0.5) * beatSec);
        const endSec = startSec + durSec;
        if (endSec > maxEndSec) maxEndSec = endSec;

        const targetAudioTime = baseAudioTime + startSec;
        const timerDelayMs = Math.max(0, Math.round(startSec * 1000) - lookaheadMs);
        const vel = Number.isFinite(ev.vel) ? Math.max(0.12, Math.min(1, ev.vel)) : 0.78;

        this.registerTimer(() => {
          if (!this.isInitialized || this.playbackId !== currentId) return;
          if (isPerc) {
            this.triggerPercussion(ev.percKind || "hat", targetAudioTime, vel, bus.monoInput, "playback");
          } else {
            let playNotes = Array.isArray(ev.notes) ? ev.notes : [ev.notes];
            if (track.stem === "guitar" && ev.guitarVoicing && playNotes.length >= 3) {
              const voicing = getGuitarChordVoicing(playNotes, ev.bassNote || null);
              if (voicing && voicing.length) playNotes = voicing;
            }
            const chordVel = playNotes.length > 1
              ? Math.min(1, 0.96 / Math.sqrt(playNotes.length)) * vel
              : vel;
            inst.triggerAttackRelease(playNotes, durSec, targetAudioTime, chordVel, {
              outputNode: bus.monoInput,
              dynamic: vel
            });
          }
        }, timerDelayMs);
      });
    });

    const totalMs = Math.round((maxEndSec + 0.35) * 1000);
    const createdBuses = Array.from(buses.values());
    if (createdBuses.length) {
      this.registerTimer(() => {
        createdBuses.forEach(bus => this.stopSoundstageBusEntry(bus));
      }, totalMs + 450);
    }
    if (typeof options.onEnded === "function") {
      this.registerTimer(() => {
        if (this.playbackId !== currentId) return;
        options.onEnded();
      }, totalMs);
    }
    return totalMs;
  },

  /**
   * Erzeugt und cacht drei kompakte, L2-normierte Studio-Hall-Impulsantworten (Raum, Platte, Saal),
   * unabhängig von der persönlichen Raum-Einstellung des Nutzers. Auf Geräten mit liteReverb wird
   * die maximale Länge zugunsten von Speicher & CPU sanft gedeckelt.
   */
  ensureStudioReverbIRs() {
    if (!this.rawCtx || typeof this.rawCtx.createBuffer !== "function") return null;
    if (this.studioReverbIRs && this.studioReverbIRs.rawCtx === this.rawCtx) {
      return this.studioReverbIRs.buffers;
    }
    const lite = Boolean(this.liteReverb);
    const buffers = {
      room:  buildNativeReverbIR(this.rawCtx, 0.32, 2400),
      plate: buildNativeReverbIR(this.rawCtx, lite ? 1.05 : 1.20, 8500),
      hall:  buildNativeReverbIR(this.rawCtx, lite ? 2.35 : 2.85, 3600)
    };
    this.studioReverbIRs = { rawCtx: this.rawCtx, buffers };
    return buffers;
  },

  releaseStudioReverbIRs() {
    if (this.activeStudioMixSession) return false;
    if (!this.studioReverbIRs) return false;
    this.studioReverbIRs = null;
    return true;
  },

  stopStudioMixSession(session = this.activeStudioMixSession) {
    if (!session || !session.studioMixSession || session.stopped) return;
    session.stopped = true;
    if (this.activeStudioMixSession === session) this.activeStudioMixSession = null;
    this.activeDemoNodes = this.activeDemoNodes.filter(item => item !== session);
    const rawCtx = this.rawCtx;
    const now = rawCtx?.currentTime || 0;
    try {
      if (session.headroomGain?.gain && rawCtx) {
        session.headroomGain.gain.cancelScheduledValues(now);
        session.headroomGain.gain.setTargetAtTime(0, now, 0.008);
      }
    } catch (_) {}
    setTimeout(() => {
      (session.allNodes || []).forEach(node => safeDisconnectAudioNode(node));
    }, 90);
  },

  /**
   * Schaltet eine laufende Studio-Mix-Sitzung nahtlos zwischen Neutral/Referenz (bypassed = true)
   * und Bearbeitet/Mix (bypassed = false) um, ohne den Band-Loop neu zu starten.
   */
  setStudioMixBypass(isBypassed) {
    const session = this.activeStudioMixSession;
    if (!session || session.stopped || !this.rawCtx) return false;
    const rawCtx = this.rawCtx;
    const bypassed = Boolean(isBypassed);
    session.bypassed = bypassed;

    if (session.masterEq) {
      const { eqFilter, eqMakeup, gainDb, makeupGain } = session.masterEq;
      smoothSetAudioParam(eqFilter?.gain, bypassed ? 0 : gainDb, rawCtx, 0.012);
      smoothSetAudioParam(eqMakeup?.gain, bypassed ? 1 : makeupGain, rawCtx, 0.012);
    }

    if (session.masterComp) {
      const { cleanBranchGain, compBranchGain } = session.masterComp;
      smoothSetAudioParam(cleanBranchGain?.gain, bypassed ? 1 : 0, rawCtx, 0.014);
      smoothSetAudioParam(compBranchGain?.gain, bypassed ? 0 : 1, rawCtx, 0.014);
    }

    session.tracks.forEach(trBus => {
      if (trBus.eqFilter) {
        smoothSetAudioParam(trBus.eqFilter.gain, bypassed ? 0 : trBus.eqGainDb, rawCtx, 0.012);
        if (trBus.eqMakeup) {
          smoothSetAudioParam(trBus.eqMakeup.gain, bypassed ? 1 : trBus.eqMakeupGain, rawCtx, 0.012);
        }
      }
      if (trBus.deltaGain) {
        const targetLinear = bypassed ? 1 : dbToLinearGain(trBus.currentDeltaDb);
        smoothSetAudioParam(trBus.deltaGain.gain, targetLinear, rawCtx, 0.012);
      }
      if (trBus.reverbCtrl) {
        const rc = trBus.reverbCtrl;
        if (trBus.dryGain) {
          smoothSetAudioParam(trBus.dryGain.gain, bypassed ? rc.bypassDry : rc.activeDry, rawCtx, 0.014);
        }
        if (trBus.wetSendGain) {
          smoothSetAudioParam(trBus.wetSendGain.gain, bypassed ? rc.bypassWet : rc.activeWet, rawCtx, 0.014);
        }
        if (trBus.airShelfFilter) {
          smoothSetAudioParam(trBus.airShelfFilter.gain, bypassed ? 0 : rc.airShelfDb, rawCtx, 0.014);
        }
      }
    });

    return true;
  },

  /**
   * Ändert den Pegel einer einzelnen Spur in einer laufenden Studio-Mix-Sitzung (z. B. Live-Fader
   * in prod-balance) knackfrei in Echtzeit.
   */
  setStudioMixTrackDeltaDb(trackId, deltaDb) {
    const session = this.activeStudioMixSession;
    if (!session || session.stopped || !this.rawCtx) return false;
    const trBus = session.tracks.get(trackId);
    if (!trBus || !trBus.deltaGain) return false;
    const clamped = Math.max(-18, Math.min(12, Number(deltaDb) || 0));
    trBus.currentDeltaDb = clamped;
    if (!session.bypassed) {
      smoothSetAudioParam(trBus.deltaGain.gain, dbToLinearGain(clamped), this.rawCtx, 0.010);
    }
    return true;
  },

  /**
   * Liefert die aktuelle Gain-Reduction des aktiven Studio-Kompressors in dB (<= 0, 0 im Bypass).
   */
  getStudioCompressorReductionDb() {
    const session = this.activeStudioMixSession;
    if (!session || session.stopped || session.bypassed || !session.masterComp?.comp) return 0;
    const red = Number(session.masterComp.comp.reduction);
    return Number.isFinite(red) ? red : 0;
  },

  /**
   * Spielt einen mehrspurigen Band-Loop über eine isolierte Studio-Mix-Kette ab:
   * - Spur-EQ, Live-Delta-dB, unabhängiger Studio-Hall-Bus (Raum/Platte/Saal) mit Pre-Delay & Luftdämpfung
   * - Master-EQ und paralleler Master-Kompressor mit Auto-Makeup & knackfreiem Echtzeit-A/B-Crossfade
   * - definierte Headroom-Reserve unterhalb von masterLimiter, damit Balance & Dynamik unverfälscht bleiben.
   */
  playStudioMix(arrangement, options = {}) {
    if (!this.isInitialized || !this.rawCtx || !this.masterGain || !arrangement || !Array.isArray(arrangement.tracks)) return 0;
    const rawCtx = this.rawCtx;
    if ((rawCtx.state === "suspended" || rawCtx.state === "interrupted") && typeof rawCtx.resume === "function") {
      try { Promise.resolve(rawCtx.resume()).catch(() => {}); } catch (_) {}
    }

    if (this.activeStudioMixSession) {
      this.stopStudioMixSession(this.activeStudioMixSession);
    }

    const currentId = this.playbackId;
    const bpm = Math.max(60, Math.min(160, Number(arrangement.bpm) || 100));
    const beatSec = 60 / bpm;
    const lookaheadMs = 120;
    const baseAudioTime = this.getAudioTime() + Math.max(0.06, this.getScheduleLookaheadSec());
    const soloTrackId = options.soloTrackId || null;
    const focusTrackId = options.focusTrackId || null;
    const bypassed = Boolean(options.bypassed);
    const trackFxMap = (options.trackFx && typeof options.trackFx === "object") ? options.trackFx : {};
    const defaultReverbSpace = ["room", "plate", "hall"].includes(options.defaultReverbSpace) ? options.defaultReverbSpace : "plate";

    const tracks = soloTrackId
      ? arrangement.tracks.filter(t => t && t.id === soloTrackId)
      : arrangement.tracks;

    if (!tracks.length) return 0;

    const allNodes = [];
    const trackNode = (node) => {
      if (node) allNodes.push(node);
      return node;
    };

    // 1. Studio-Summenbus → optional Master-EQ → optional paralleler Master-Kompressor → Headroom → masterGain
    const studioSumBus = trackNode(rawCtx.createGain());
    studioSumBus.gain.value = 1.0;

    let masterChainOut = studioSumBus;
    let masterEqState = null;

    if (options.masterEq && typeof rawCtx.createBiquadFilter === "function") {
      const freqHz = Math.max(40, Math.min(14000, Number(options.masterEq.freqHz) || 1000));
      const qVal = Math.max(0.5, Math.min(6.0, Number(options.masterEq.q) || 1.6));
      const gainDb = Math.max(-14, Math.min(12, Number(options.masterEq.gainDb) || 0));
      const makeupGain = Number.isFinite(options.masterEq.makeupGain)
        ? Math.max(0.55, Math.min(1.45, options.masterEq.makeupGain))
        : 1.0;

      const eqFilter = trackNode(rawCtx.createBiquadFilter());
      eqFilter.type = "peaking";
      eqFilter.frequency.value = freqHz;
      eqFilter.Q.value = qVal;
      eqFilter.gain.value = bypassed ? 0 : gainDb;

      const eqMakeup = trackNode(rawCtx.createGain());
      eqMakeup.gain.value = bypassed ? 1 : makeupGain;

      masterChainOut.connect(eqFilter);
      eqFilter.connect(eqMakeup);
      masterChainOut = eqMakeup;
      masterEqState = { eqFilter, eqMakeup, freqHz, qVal, gainDb, makeupGain };
    }

    let masterCompState = null;
    if (options.masterComp && typeof rawCtx.createDynamicsCompressor === "function") {
      const cfg = options.masterComp;
      const preGainVal = Number.isFinite(cfg.preGain) ? Math.max(0.25, Math.min(4.0, cfg.preGain)) : 1.0;
      const netMakeup = Number.isFinite(cfg.makeupGain) ? Math.max(0.15, Math.min(3.5, cfg.makeupGain)) : 1.0;

      const cleanBranchGain = trackNode(rawCtx.createGain());
      cleanBranchGain.gain.value = bypassed ? 1 : 0;

      const preCompGain = trackNode(rawCtx.createGain());
      preCompGain.gain.value = preGainVal;

      const comp = trackNode(rawCtx.createDynamicsCompressor());
      comp.threshold.value = Math.max(-50, Math.min(0, Number.isFinite(cfg.threshold) ? cfg.threshold : -24));
      comp.knee.value = Math.max(0, Math.min(40, Number.isFinite(cfg.knee) ? cfg.knee : 6));
      comp.ratio.value = Math.max(1, Math.min(20, Number.isFinite(cfg.ratio) ? cfg.ratio : 6));
      comp.attack.value = Math.max(0.001, Math.min(0.25, Number.isFinite(cfg.attack) ? cfg.attack : 0.012));
      comp.release.value = Math.max(0.02, Math.min(1.0, Number.isFinite(cfg.release) ? cfg.release : 0.12));

      const compPostMakeup = trackNode(rawCtx.createGain());
      compPostMakeup.gain.value = netMakeup / preGainVal;

      const compBranchGain = trackNode(rawCtx.createGain());
      compBranchGain.gain.value = bypassed ? 0 : 1;

      const compMergeBus = trackNode(rawCtx.createGain());
      compMergeBus.gain.value = 1.0;

      masterChainOut.connect(cleanBranchGain);
      cleanBranchGain.connect(compMergeBus);

      masterChainOut.connect(preCompGain);
      preCompGain.connect(comp);
      comp.connect(compPostMakeup);
      compPostMakeup.connect(compBranchGain);
      compBranchGain.connect(compMergeBus);

      masterChainOut = compMergeBus;
      masterCompState = { preCompGain, comp, compPostMakeup, cleanBranchGain, compBranchGain };
    }

    const headroomDb = Number.isFinite(options.headroomDb) ? Math.max(-14, Math.min(0, options.headroomDb)) : -4.5;
    const headroomGain = trackNode(rawCtx.createGain());
    headroomGain.gain.value = dbToLinearGain(headroomDb);
    masterChainOut.connect(headroomGain);
    headroomGain.connect(this.masterGain);

    // 2. Session-eigene Hall-Convolver je genutztem Raum (cachen nur die IR-Puffer)
    const studioReverbReturns = { room: 1.15, plate: 1.45, hall: 1.75 };
    const sessionReverbInputs = Object.create(null);
    const getSessionReverbInput = (spaceKey) => {
      const key = ["room", "plate", "hall"].includes(spaceKey) ? spaceKey : defaultReverbSpace;
      if (sessionReverbInputs[key]) return sessionReverbInputs[key];
      if (typeof rawCtx.createConvolver !== "function") return null;
      const irs = this.ensureStudioReverbIRs();
      if (!irs || !irs[key]) return null;
      try {
        const revIn = trackNode(rawCtx.createGain());
        revIn.gain.value = 1.0;
        const conv = trackNode(rawCtx.createConvolver());
        conv.normalize = false;
        conv.buffer = irs[key];
        const revOut = trackNode(rawCtx.createGain());
        revOut.gain.value = studioReverbReturns[key] || 0.65;
        revIn.connect(conv);
        conv.connect(revOut);
        revOut.connect(studioSumBus);
        sessionReverbInputs[key] = revIn;
        return revIn;
      } catch (_) {
        return null;
      }
    };

    // 3. Pro-Spur-Busse (Mono-Summierung → optional Spur-EQ → Panner → Base-Gain → Live-Delta-Gain → Dry/Wet)
    const activeCount = tracks.length;
    const mixScale = activeCount <= 1 ? 0.96 : Math.max(0.46, Math.min(0.84, 1 / Math.pow(activeCount / 1.5, 0.44)));
    const sessionTracks = new Map();

    tracks.forEach(track => {
      if (!track || !Array.isArray(track.events) || !track.events.length) return;
      const fx = trackFxMap[track.id] || {};
      const isFocused = !focusTrackId || track.id === focusTrackId;
      const duckFactor = isFocused ? 1.0 : 0.40;
      const stemMult = SAMPLED_STEM_CONFIG[track.stem]?.fallbackMult || 0.78;
      const baseGain = (Number.isFinite(track.gain) ? track.gain : 0.85) * stemMult * mixScale * duckFactor;

      const monoInput = trackNode(rawCtx.createGain());
      monoInput.gain.value = 1.0;
      try {
        monoInput.channelCount = 1;
        monoInput.channelCountMode = "explicit";
        monoInput.channelInterpretation = "speakers";
      } catch (_) {}

      let chain = monoInput;
      let eqFilter = null;
      let eqMakeup = null;
      let eqGainDb = 0;
      let eqMakeupGain = 1.0;

      if (fx.eq && typeof rawCtx.createBiquadFilter === "function") {
        const freqHz = Math.max(40, Math.min(14000, Number(fx.eq.freqHz) || 1000));
        const qVal = Math.max(0.5, Math.min(6.0, Number(fx.eq.q) || 1.8));
        eqGainDb = Math.max(-14, Math.min(12, Number(fx.eq.gainDb) || 0));
        eqMakeupGain = Number.isFinite(fx.eq.makeupGain) ? Math.max(0.55, Math.min(1.45, fx.eq.makeupGain)) : 1.0;

        eqFilter = trackNode(rawCtx.createBiquadFilter());
        eqFilter.type = "peaking";
        eqFilter.frequency.value = freqHz;
        eqFilter.Q.value = qVal;
        eqFilter.gain.value = bypassed ? 0 : eqGainDb;

        eqMakeup = trackNode(rawCtx.createGain());
        eqMakeup.gain.value = bypassed ? 1 : eqMakeupGain;

        chain.connect(eqFilter);
        eqFilter.connect(eqMakeup);
        chain = eqMakeup;
      }

      if (typeof rawCtx.createStereoPanner === "function") {
        const panner = trackNode(rawCtx.createStereoPanner());
        panner.pan.value = Math.max(-1, Math.min(1, Number(track.pan) || 0));
        chain.connect(panner);
        chain = panner;
      }

      const baseGainNode = trackNode(rawCtx.createGain());
      baseGainNode.gain.value = Math.max(0.01, Math.min(1.8, baseGain));
      chain.connect(baseGainNode);

      const initialDeltaDb = Math.max(-18, Math.min(12, Number(fx.deltaDb) || 0));
      const deltaGain = trackNode(rawCtx.createGain());
      deltaGain.gain.value = bypassed ? 1 : dbToLinearGain(initialDeltaDb);
      baseGainNode.connect(deltaGain);

      // Dry- & Raum-Aufteilung
      const revCfg = fx.reverb && typeof fx.reverb === "object" ? fx.reverb : null;
      const defaultWet = Number.isFinite(track.reverbSend)
        ? Math.max(0, Math.min(0.85, track.reverbSend))
        : (track.stem === "bass" || track.stem === "percussion" ? 0.04 : 0.12);

      const activeDry = revCfg && Number.isFinite(revCfg.dry) ? Math.max(0.15, Math.min(1.35, revCfg.dry)) : 1.0;
      const bypassDry = revCfg && Number.isFinite(revCfg.bypassDry) ? Math.max(0.15, Math.min(1.35, revCfg.bypassDry)) : 1.0;
      const activeWet = revCfg && Number.isFinite(revCfg.wet) ? Math.max(0, Math.min(2.4, revCfg.wet)) : defaultWet;
      const bypassWet = revCfg && Number.isFinite(revCfg.bypassWet) ? Math.max(0, Math.min(2.4, revCfg.bypassWet)) : (revCfg ? 0 : defaultWet);
      const airShelfDb = revCfg && Number.isFinite(revCfg.airShelfDb) ? Math.max(-8, Math.min(0, revCfg.airShelfDb)) : 0;

      const dryGain = trackNode(rawCtx.createGain());
      dryGain.gain.value = bypassed ? bypassDry : activeDry;
      deltaGain.connect(dryGain);

      let dryOut = dryGain;
      let airShelfFilter = null;
      if (airShelfDb !== 0 && typeof rawCtx.createBiquadFilter === "function") {
        airShelfFilter = trackNode(rawCtx.createBiquadFilter());
        airShelfFilter.type = "highshelf";
        airShelfFilter.frequency.value = 6000;
        airShelfFilter.gain.value = bypassed ? 0 : airShelfDb;
        dryGain.connect(airShelfFilter);
        dryOut = airShelfFilter;
      }
      dryOut.connect(studioSumBus);

      let wetSendGain = null;
      if (activeWet > 0.005 || bypassWet > 0.005) {
        const revDest = getSessionReverbInput(revCfg?.space || defaultReverbSpace);
        if (revDest) {
          wetSendGain = trackNode(rawCtx.createGain());
          wetSendGain.gain.value = bypassed ? bypassWet : activeWet;
          const preDelaySec = revCfg && Number.isFinite(revCfg.preDelaySec)
            ? Math.max(0, Math.min(0.06, revCfg.preDelaySec))
            : 0;
          if (preDelaySec > 0.001 && typeof rawCtx.createDelay === "function") {
            const preDelay = trackNode(rawCtx.createDelay(0.08));
            preDelay.delayTime.value = preDelaySec;
            deltaGain.connect(preDelay);
            preDelay.connect(wetSendGain);
          } else {
            deltaGain.connect(wetSendGain);
          }
          wetSendGain.connect(revDest);
        }
      }

      sessionTracks.set(track.id, {
        monoInput,
        eqFilter,
        eqMakeup,
        eqGainDb,
        eqMakeupGain,
        deltaGain,
        currentDeltaDb: initialDeltaDb,
        dryGain,
        wetSendGain,
        airShelfFilter,
        reverbCtrl: revCfg ? { activeDry, bypassDry, activeWet, bypassWet, airShelfDb } : null
      });
    });

    const session = {
      studioMixSession: true,
      stopped: false,
      bypassed,
      headroomGain,
      masterEq: masterEqState,
      masterComp: masterCompState,
      tracks: sessionTracks,
      allNodes
    };
    this.activeStudioMixSession = session;
    this.activeDemoNodes.push(session);

    // 4. Events zeitgenau einplanen (identische Timing-Logik wie playSoundstageMix)
    let maxEndSec = Number(arrangement.durationSec) || 4.8;

    tracks.forEach(track => {
      const trBus = sessionTracks.get(track.id);
      if (!trBus) return;
      const isPerc = track.stem === "percussion";
      const inst = !isPerc ? this[track.stem] : null;
      if (!isPerc && !inst) return;

      track.events.forEach(ev => {
        const startSec = Math.max(0, (Number(ev.beat) || 0) * beatSec);
        const durSec = Math.max(0.12, (Number(ev.durBeats) || 0.5) * beatSec);
        const endSec = startSec + durSec;
        if (endSec > maxEndSec) maxEndSec = endSec;

        const targetAudioTime = baseAudioTime + startSec;
        const timerDelayMs = Math.max(0, Math.round(startSec * 1000) - lookaheadMs);
        const vel = Number.isFinite(ev.vel) ? Math.max(0.12, Math.min(1, ev.vel)) : 0.78;

        this.registerTimer(() => {
          if (!this.isInitialized || this.playbackId !== currentId || session.stopped) return;
          if (isPerc) {
            this.triggerPercussion(ev.percKind || "hat", targetAudioTime, vel, trBus.monoInput, "playback");
          } else {
            let playNotes = Array.isArray(ev.notes) ? ev.notes : [ev.notes];
            if (track.stem === "guitar" && ev.guitarVoicing && playNotes.length >= 3) {
              const voicing = getGuitarChordVoicing(playNotes, ev.bassNote || null);
              if (voicing && voicing.length) playNotes = voicing;
            }
            const chordVel = playNotes.length > 1
              ? Math.min(1, 0.96 / Math.sqrt(playNotes.length)) * vel
              : vel;
            inst.triggerAttackRelease(playNotes, durSec, targetAudioTime, chordVel, {
              outputNode: trBus.monoInput,
              dynamic: vel
            });
          }
        }, timerDelayMs);
      });
    });

    // Bei Hall-Übungen etwas mehr Ausklang zulassen, bevor die Busse abgebaut werden
    const hasLongReverb = Boolean(sessionReverbInputs.hall);
    const tailCleanupExtraMs = hasLongReverb ? 1100 : 500;
    const totalMs = Math.round((maxEndSec + 0.35) * 1000);

    this.registerTimer(() => {
      this.stopStudioMixSession(session);
    }, totalMs + tailCleanupExtraMs);

    if (typeof options.onEnded === "function") {
      this.registerTimer(() => {
        if (this.playbackId !== currentId) return;
        options.onEnded();
      }, totalMs);
    }
    return totalMs;
  },

  /** Lädt, was Schlussmusik, Hörpausen und Begrüßungsmusik brauchen: die Instrumente und ihre leisen Aufnahmen (soft = welche davon). */
  prefetchClosingMusic(stems, soft = ["piano"]) {
    this.prefetchSoundstageStems(stems);
    soft.forEach(stem => { if (stems.includes(stem)) this[stem]?.velocityLayerStore?.pick(0.3); });
  },

  isClosingMusicReady(stems) {
    return stems.every(stem => stem === "perc" ? this.percUsingSamples : this.sampledStems[stem] === true);
  },

  /**
   * Spielt Schlussmusik, Hörpausen und Begrüßungsmusik (Töne aus js/closing-music-performance.js, js/listening-pause-performance.js
   * und js/welcome-music.js) mit festen Instrumenten auf eigenen Spuren, ohne den persönlichen Mixer zu verändern. Alle Töne sind
   * sofort geplant, deshalb stockt auch bei einem Ansichtswechsel nichts; stopPlayback() nimmt sie zurück.
   * gain = Pegel im Ganzen, mix = Pegel einzelner Spuren. Liefert den Vorlauf in Sekunden.
   */
  playClosingMusic(notes, { gain = 1, mix = {} } = {}) {
    if (!this.isInitialized || !this.rawCtx || !notes?.length) return null;
    const rawCtx = this.rawCtx;
    if ((rawCtx.state === "suspended" || rawCtx.state === "interrupted") && typeof rawCtx.resume === "function") {
      try { Promise.resolve(rawCtx.resume()).catch(() => {}); } catch (_) {}
    }
    const buses = {};
    for (const inst of new Set(notes.map(note => note.inst))) {
      const track = CLOSING_MUSIC_TRACKS[inst];
      const bus = this.createSoundstageTrackBus(track.pan, track.gain * (mix[inst] ?? 1) * gain, track.reverb, { ...track, maxGain: 6 });
      if (!bus) return null;
      buses[inst] = bus;
    }
    const hasSoftLayer = Boolean(this.piano?.velocityLayerStore?.samples?.p);
    const leadSec = Math.max(0.1, this.getScheduleLookaheadSec());
    const startAt = this.getAudioTime() + leadSec;
    let endSec = 0;
    notes.forEach(note => {
      const at = startAt + note.at;
      const usesFallback = note.shelfWithoutLayer !== undefined && !hasSoftLayer;
      // Der Anschlag formt die Klangfarbe
      const tone = rawCtx.createBiquadFilter();
      tone.type = "highshelf";
      tone.frequency.value = CLOSING_MUSIC_TRACKS[note.inst].shelfHz;
      tone.gain.value = usesFallback ? note.shelfWithoutLayer : note.shelf;
      // Beim Anschwellen wird der Strich auch heller
      note.tint?.forEach(([sec, value], i) => {
        if (i) tone.gain.linearRampToValueAtTime(value, at + sec);
        else tone.gain.setValueAtTime(value, at + sec);
      });
      const dynamic = note.inst === "piano" ? (usesFallback ? 0.6 : note.dynamic) : note.layer;
      const even = note.even
        ? this[note.inst].getEvenGains?.(note.midi, note.dur + note.releaseSec, note.skipSec) : null;
      const swell = even ? evenOutSwell(note.swell, even.map(gain => gain ** note.even)) : note.swell;
      let out = tone;
      buses[note.inst].extraNodes.push(tone);
      if (swell) {
        // Bogen und Stimme schwellen innerhalb des Tons
        out = rawCtx.createGain();
        swell.forEach(([sec, value], i) => {
          if (i) out.gain.linearRampToValueAtTime(value, at + sec);
          else out.gain.setValueAtTime(value, at + sec);
        });
        tone.connect(out);
        buses[note.inst].extraNodes.push(out);
      }
      out.connect(buses[note.inst].monoInput);
      if (note.inst === "perc") {
        const level = note.vel * CLOSING_MUSIC_PERC_LEVELS[note.kind];
        this.playPercussionSample(this.percSamples[note.kind], at, level, note.rate, tone, "playback");
        return;
      }
      this[note.inst].triggerAttackRelease([note.midi], note.dur, at, note.vel, {
        outputNode: tone, humanize: false, attackSec: note.attackSec, releaseSec: note.releaseSec, dynamic,
        skipSec: note.skipSec, keepSame: note.keepSame
      });
      endSec = Math.max(endSec, note.at + note.dur + note.releaseSec);
    });
    this.registerTimer(() => Object.values(buses).forEach(bus => this.stopSoundstageBusEntry(bus)), (leadSec + endSec + 0.4) * 1000);
    return leadSec;
  },

  /** Blendet laufende Musik auf eigenen Spuren weich aus. Beginnt in der Zeit etwas Neues, räumt dessen stopPlayback() auf. */
  fadeOutClosingMusic(fadeSec) {
    const buses = this.activeDemoNodes.filter(entry => entry.soundstageBus);
    if (!buses.length || !this.rawCtx) return;
    const now = this.rawCtx.currentTime;
    buses.forEach(({ outGain }) => {
      outGain.gain.cancelScheduledValues(now);
      outGain.gain.setTargetAtTime(0, now, fadeSec / 4);
    });
    this.registerTimer(() => this.stopPlayback(), fadeSec * 1000);
  },

  /**
   * Kurzer Stereo-Test (weicher Ton links, dann rechts), damit Nutzer ihre Kopfhörer prüfen können.
   */
  playStereoLRCheck(onSideChange = null, onDone = null) {
    if (!this.isInitialized || !this.rawCtx) return;
    this.stopPlayback();
    const currentId = this.playbackId;
    const busL = this.createSoundstageTrackBus(-0.95, 0.85, 0.08);
    const busR = this.createSoundstageTrackBus(0.95, 0.85, 0.08);
    if (!busL || !busR) return;

    const inst = this.piano || this.guitar;
    const now = this.getAudioTime() + 0.04;
    if (typeof onSideChange === "function") onSideChange("L");
    if (inst) {
      inst.triggerAttackRelease(["C5"], 0.42, now, 0.78, { outputNode: busL.monoInput, dynamic: 0.75 });
    }
    this.registerTimer(() => {
      if (this.playbackId !== currentId) return;
      if (typeof onSideChange === "function") onSideChange("R");
      const tR = this.getAudioTime() + 0.03;
      if (inst) {
        inst.triggerAttackRelease(["G5"], 0.48, tR, 0.78, { outputNode: busR.monoInput, dynamic: 0.75 });
      }
    }, 520);
    this.registerTimer(() => {
      if (this.playbackId !== currentId) return;
      if (typeof onSideChange === "function") onSideChange("");
      if (typeof onDone === "function") onDone();
    }, 1150);
    this.registerTimer(() => {
      this.stopSoundstageBusEntry(busL);
      this.stopSoundstageBusEntry(busR);
    }, 1650);
  },

  /**
   * Eigenständiger kontinuierlicher Bordun- / Stimmton-Generator (#viewDrone).
   * Läuft entkoppelt von stopPlayback() auf einem eigenen Bus in masterGain
   * und wird über stopDroneGenerator() knacksfrei ausgeblendet.
   */
  isDroneGeneratorRunning() {
    return Boolean(this.activeDroneSession);
  },

  getDroneVoiceSpecs(baseHz, voicing = "fifth") {
    const f = Math.max(32, Math.min(2093, Number(baseHz) || 130.81));
    if (voicing === "root") {
      return [{ hz: f, gain: 1.0 }];
    }
    if (voicing === "octave") {
      return [
        { hz: f, gain: 0.78 },
        { hz: f * 2.0, gain: 0.40 }
      ];
    }
    if (voicing === "full") {
      return [
        { hz: f, gain: 0.70 },
        { hz: f * 1.5, gain: 0.36 },
        { hz: f * 2.0, gain: 0.30 }
      ];
    }
    // Standard: Grundton + reine Quinte (3:2)
    return [
      { hz: f, gain: 0.78 },
      { hz: f * 1.5, gain: 0.45 }
    ];
  },

  startDroneGenerator(options = {}) {
    if ((!this.isInitialized && !this.graphBuilt) || !this.rawCtx || !this.masterGain) return false;
    if ((this.rawCtx.state === "suspended" || this.rawCtx.state === "interrupted") && typeof this.rawCtx.resume === "function") {
      try { Promise.resolve(this.rawCtx.resume()).catch(() => {}); } catch (_) {}
    }

    const baseHz = Math.max(32, Math.min(2093, Number(options.baseHz) || 130.81));
    const voicing = ["root", "fifth", "octave", "full"].includes(options.voicing) ? options.voicing : "fifth";
    const timbre = ["strings", "tanpura", "organ", "sine"].includes(options.timbre) ? options.timbre : "strings";
    const volume = Math.max(0.05, Math.min(1, Number.isFinite(options.volume) ? options.volume : 0.65));

    // Laufende Session weich überblenden
    if (this.activeDroneSession) {
      this.stopDroneGenerator(0.14);
    }

    const rawCtx = this.rawCtx;
    const now = rawCtx.currentTime || 0;
    const voices = this.getDroneVoiceSpecs(baseHz, voicing);
    const oscs = [];
    const nodes = [];

    const voiceSum = rawCtx.createGain();
    voiceSum.gain.value = 1.0;
    nodes.push(voiceSum);

    let chainOut = voiceSum;

    if (timbre === "strings") {
      const lp = rawCtx.createBiquadFilter();
      lp.type = "lowpass";
      const cutoff = Math.min(1900, Math.max(460, baseHz * 4.4));
      lp.frequency.setValueAtTime(cutoff, now);
      lp.Q.value = 0.75;
      voiceSum.connect(lp);
      nodes.push(lp);

      // Sanfte Atmung des Tiefpassfilters
      const lfo = rawCtx.createOscillator();
      lfo.type = "sine";
      lfo.frequency.setValueAtTime(0.18, now);
      const lfoGain = rawCtx.createGain();
      lfoGain.gain.setValueAtTime(Math.min(120, cutoff * 0.14), now);
      lfo.connect(lfoGain);
      lfoGain.connect(lp.frequency);
      lfo.start(now);
      oscs.push(lfo);
      nodes.push(lfoGain);

      chainOut = lp;
    } else if (timbre === "tanpura") {
      const lp = rawCtx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(Math.min(2600, Math.max(950, baseHz * 8.0)), now);
      lp.Q.value = 0.8;

      const formant = rawCtx.createBiquadFilter();
      formant.type = "peaking";
      const formantHz = Math.min(1600, Math.max(580, baseHz * 5.0));
      formant.frequency.setValueAtTime(formantHz, now);
      formant.Q.value = 2.1;
      formant.gain.setValueAtTime(4.8, now);

      voiceSum.connect(lp);
      lp.connect(formant);
      nodes.push(lp, formant);

      const lfo = rawCtx.createOscillator();
      lfo.type = "sine";
      lfo.frequency.setValueAtTime(0.24, now);
      const lfoGain = rawCtx.createGain();
      lfoGain.gain.setValueAtTime(Math.min(180, formantHz * 0.18), now);
      lfo.connect(lfoGain);
      lfoGain.connect(formant.frequency);
      lfo.start(now);
      oscs.push(lfo);
      nodes.push(lfoGain);

      chainOut = formant;
    } else if (timbre === "organ") {
      const lp = rawCtx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(2400, now);
      lp.Q.value = 0.6;
      voiceSum.connect(lp);
      nodes.push(lp);
      chainOut = lp;
    }

    const addOsc = (type, freq, detuneCents, gainVal) => {
      if (freq > 14000) return;
      const osc = rawCtx.createOscillator();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (detuneCents) osc.detune.setValueAtTime(detuneCents, now);
      const g = rawCtx.createGain();
      g.gain.setValueAtTime(gainVal, now);
      osc.connect(g);
      g.connect(voiceSum);
      osc.start(now);
      oscs.push(osc);
      nodes.push(g);
    };

    voices.forEach((v) => {
      if (timbre === "strings") {
        addOsc("triangle", v.hz, 0, v.gain * 0.56);
        addOsc("sawtooth", v.hz, -4.0, v.gain * 0.18);
        addOsc("sawtooth", v.hz, 4.2, v.gain * 0.18);
      } else if (timbre === "tanpura") {
        addOsc("triangle", v.hz, -2.5, v.gain * 0.44);
        addOsc("triangle", v.hz, 2.2, v.gain * 0.40);
        addOsc("sawtooth", v.hz, 0.8, v.gain * 0.22);
        addOsc("sine", v.hz * 3.0, 0, v.gain * 0.08);
      } else if (timbre === "organ") {
        addOsc("sine", v.hz, 0, v.gain * 0.66);
        addOsc("sine", v.hz * 2.0, 0, v.gain * 0.24);
        addOsc("sine", v.hz * 3.0, 0, v.gain * 0.10);
      } else {
        addOsc("sine", v.hz, 0, v.gain * 0.88);
      }
    });

    const busGain = rawCtx.createGain();
    const timbreScale = timbre === "sine" ? 0.34 : (timbre === "organ" ? 0.36 : 0.40);
    const targetGain = volume * timbreScale;
    busGain.gain.setValueAtTime(0.0001, now);
    busGain.gain.linearRampToValueAtTime(targetGain, now + 0.22);

    chainOut.connect(busGain);
    busGain.connect(this.masterGain);
    nodes.push(busGain);

    // Dezenter Raumhall für Streicher- & Tanpura-Bordun
    if ((timbre === "strings" || timbre === "tanpura") && this.stemReverbBusGain) {
      const revSend = rawCtx.createGain();
      revSend.gain.setValueAtTime(timbre === "tanpura" ? 0.28 : 0.22, now);
      busGain.connect(revSend);
      revSend.connect(this.stemReverbBusGain);
      nodes.push(revSend);
    }

    this.activeDroneSession = {
      busGain,
      timbreScale,
      oscs,
      nodes,
      options: { baseHz, voicing, timbre, volume }
    };
    this.syncReverbReturnState();
    return true;
  },

  setDroneGeneratorVolume(volume) {
    const session = this.activeDroneSession;
    if (!session || !this.rawCtx) return;
    const clamped = Math.max(0.05, Math.min(1, Number.isFinite(volume) ? volume : 0.65));
    session.options.volume = clamped;
    const target = clamped * (session.timbreScale || 0.38);
    smoothSetAudioParam(session.busGain.gain, target, this.rawCtx, 0.05);
  },

  stopDroneGenerator(fadeSec = 0.16) {
    const session = this.activeDroneSession;
    if (!session) return;
    this.activeDroneSession = null;
    const rawCtx = this.rawCtx;
    const dur = Math.max(0.04, Number(fadeSec) || 0.16);
    try {
      if (rawCtx && session.busGain) {
        const now = rawCtx.currentTime || 0;
        session.busGain.gain.cancelScheduledValues(now);
        const cur = Math.max(0.0001, session.busGain.gain.value || 0.0001);
        session.busGain.gain.setValueAtTime(cur, now);
        session.busGain.gain.linearRampToValueAtTime(0.0001, now + dur);
      }
    } catch (_) {}
    setTimeout(() => {
      session.oscs.forEach(o => {
        safeStopAudioNode(o);
        safeDisconnectAudioNode(o);
      });
      session.nodes.forEach(n => {
        safeDisconnectAudioNode(n);
      });
      this.syncReverbReturnState();
    }, Math.round((dur + 0.06) * 1000));
  }
});

if (typeof registerAudioSession === "function") {
  registerAudioSession("studio-mix", {
    order: 105,
    stop: () => {
      if (typeof audioEngine !== "undefined" && audioEngine?.activeStudioMixSession) {
        audioEngine.stopStudioMixSession(audioEngine.activeStudioMixSession);
      }
    },
    isActive: () => Boolean(
      typeof audioEngine !== "undefined" &&
      audioEngine?.activeStudioMixSession &&
      !audioEngine.activeStudioMixSession.stopped
    )
  });
}
