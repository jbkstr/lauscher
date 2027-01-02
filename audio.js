/**
 * Lauscher • Native WebAudio-Engine (ohne externe Audio-Frameworks)
 *
 * Schwerpunkte für maximale Stabilität auf allen Endgeräten (Desktop, iOS/Safari, Android/WebView, Bluetooth):
 * 1. Reiner nativer AudioContext ({ latencyHint: "playback" }) ohne Wrapper-Overhead oder Doppel-Contexte.
 * 2. Nur im Mixer aktive Stems (> 0 %) werden überhaupt ausgelöst (kein stummes 6-Spur-Mitlaufen).
 * 3. Automatisches Multi-Stem-Headroom-Scaling + Master-Compressor + transparenter Soft-Clipper (0 digitales Clipping).
 * 4. Globales Voice-Budget & knacksfreies Voice-Stealing / Stoppen per setTargetAtTime (C¹-stetig in allen Browsern).
 * 5. Sample-Puffer-Ende-Schutz (jede Stimme blendet garantiert vor Pufferende aus) & Zero-Copy-Trim-Offset.
 * 6. Synchron erzeugte, warme Stereo-Hall-IR (kein OfflineAudioContext, kein Freeverb, kein +17,5-dB-Boost).
 * 7. Schonendes, Playback-bewusstes Sample-Decoding mit Main-Thread-Pausen (schützt Android/iOS MediaCodec-Pools).
 */


"use strict";

const PERCUSSION_RETRY_MS = 30000;
const DEMO_REVERB_TAIL_SEC = 2.6; // Hörprobe „Hall“: Ausklang des Tons und des Halls (bis 1,65 s)

/**
 * EarLab Audio Engine (100 % native Web Audio API)
 */
class AudioEngine {
  constructor() {
    this.isInitialized = false;
    this.graphBuilt = false;
    this.samplesLoaded = false;
    this.wave1SamplesReady = false;
    this.wave1SamplesPromise = null;
    this.preparePromise = null;
    this.rawCtx = null;
    this._iosUnlockAudioEl = null;
    this._iosHtmlAudioUnlocked = false;
    this._silentBufferPlayed = false;
    // true, solange der Tuner das Mikrofon nutzt: Die iOS-AudioSession muss dann "play-and-record"
    // bleiben, sonst schaltet iOS die laufende Aufnahme stumm bzw. beendet sie.
    this.captureSessionActive = false;
    // Optionaler Callback, wenn iOS die Audio-Ausgabe unterbricht (Anruf, Siri, Wecker …)
    this.onSessionInterrupted = null;

    this.liteReverb = shouldUseLiteReverb();
    this.maxGlobalVoices = this.liteReverb ? 28 : 44;
    this.globalVoices = [];

    this.softClipper = null;
    this.limiterTrim = null;
    this.masterLimiter = null;
    this.masterGain = null;
    this.stemMixCompGain = null;
    this.stemReverbBusGain = null;
    this.pianoReverb = null;
    this.pianoReverbReturn = null;
    this.pianoReverbDamp = null;
    this.pianoReverbSend = null;
    this.stemReverbSends = {};
    this.demoReverbSends = {};
    this.pianoToneFilter = null;
    this.demoPianoToneFilter = null;
    this.roomCharacter = "natural";
    this.pianoTone = "focus";
    this.pianoReverbMix = 0.06;
    this.instrumentReverbMix = { ...STEM_REVERB_BY_CHAR.natural, piano: this.pianoReverbMix };
    this.dronePadGainScale = 0.50;
    this.droneToneGainScale = 1.00;
    this.masterLevel = 0.85;
    this.masterMuted = false;

    this.stemLevels = { piano: 0.90, guitar: 0, strings: 0, brass: 0, voice: 0, bass: 0 };
    this.stemTrims = {}; // Lautheitsausgleich je Instrument, ohne Einfluss auf den Headroom (setMixerGains)
    this.stemLoadingPromises = {};
    this.stemLastUsedAt = {};
    this.maxConstrainedNonPianoStems = 2;
    this.groupStems = new Set(); // zuletzt gemeinsam angeforderte Instrumente, siehe prefetchSoundstageStems

    this.piano = null;
    this.pianoFallbackSynth = null;
    this.pianoGain = null;
    this.pianoGainMultiplier = SAMPLED_STEM_CONFIG.piano.fallbackMult;
    this.pianoUsingSampler = false;
    this.demoPiano = null;
    this.demoPianoGain = null;
    this.demoPianoBufferMap = null;
    this.demoPianoVelocityLayerStore = null;
    this.guitar = null;
    this.guitarFallbackSynth = null;
    this.guitarGain = null;
    this.strings = null;
    this.stringsFallbackSynth = null;
    this.stringsGain = null;
    this.brass = null;
    this.brassFallbackSynth = null;
    this.brassGain = null;
    this.voice = null;
    this.voiceFallbackSynth = null;
    this.voiceGain = null;
    this.bass = null;
    this.bassFallbackSynth = null;
    this.bassGain = null;

    this.sampledStems = { piano: false, guitar: false, strings: false, brass: false, voice: false, bass: false };
    this.stemGainMultipliers = {
      piano: SAMPLED_STEM_CONFIG.piano.fallbackMult,
      guitar: SAMPLED_STEM_CONFIG.guitar.fallbackMult,
      strings: SAMPLED_STEM_CONFIG.strings.fallbackMult,
      brass: SAMPLED_STEM_CONFIG.brass.fallbackMult,
      voice: SAMPLED_STEM_CONFIG.voice.fallbackMult,
      bass: SAMPLED_STEM_CONFIG.bass.fallbackMult
    };
    this.demoSamplers = {};
    this.demoGains = {};
    this.percSamples = {};
    this.percSampleRawCtx = null;
    this.percSampleGain = null;
    this.percUsingSamples = false;
    this.percLoadPromise = null;
    this.percRetryAt = 0; // frühester neuer Versuch, 0 = die erste Ladung ist noch nicht durch

    this.pinkNoiseBuffer = null;
    this.whiteNoiseBuffer = null;

    this.activeTimers = [];
    this.activeDemoNodes = [];
    this.scheduledPercNodes = [];
    this.activeNoiseSession = null;
    this.activeDroneSession = null;
    this.activeStudioMixSession = null;
    this.studioReverbIRs = null;
    this.playbackId = 0;

    // Trockener Schutz-Limiter für Frequenz- & Noise-Training (-14 dBFS vor Master)
    this.prodSafetyLimiter = null;
  }

  getRawAudioContext() {
    return this.rawCtx || null;
  }

  /**
   * Einheitliche Hardware-Audio-Uhr (Sekunden) für alle Sequenzen, Rhythmen & das Metronom.
   */
  getAudioTime() {
    if (this.rawCtx && Number.isFinite(this.rawCtx.currentTime)) {
      return this.rawCtx.currentTime;
    }
    return Date.now() / 1000;
  }

  getScheduleLookaheadSec() {
    return this.liteReverb ? 0.045 : 0.028;
  }

  ensurePlaybackContext() {
    if (this.rawCtx && this.rawCtx.state !== "closed") {
      return this.rawCtx;
    }
    const Ctx = typeof window !== "undefined" ? (window.AudioContext || window.webkitAudioContext) : null;
    if (!Ctx) return null;
    setWebAudioSessionType(this.captureSessionActive ? "play-and-record" : "playback");
    try {
      // "playback" nutzt größere Hardware-Puffer → drastisch stabiler auf Mobilgeräten & Bluetooth
      this.rawCtx = new Ctx({ latencyHint: "playback" });
    } catch (_) {
      try {
        this.rawCtx = new Ctx();
      } catch (_e) {
        return null;
      }
    }
    if (this.rawCtx && !this.rawCtx._earlabStateListenerAttached && typeof this.rawCtx.addEventListener === "function") {
      this.rawCtx._earlabStateListenerAttached = true;
      this.rawCtx.addEventListener("statechange", () => {
        if (this.rawCtx.state === "interrupted" || this.rawCtx.state === "suspended") {
          this._iosHtmlAudioUnlocked = false;
          this._silentBufferPlayed = false;
          try { this.onSessionInterrupted?.(this.rawCtx.state); } catch (_) {}
        }
      });
    }
    return this.rawCtx;
  }

  isAudioUnlocked() {
    const rawCtx = this.getRawAudioContext();
    if (!rawCtx || rawCtx.state !== "running") return false;
    if (isIOSLikeDevice() && !this._iosHtmlAudioUnlocked) return false;
    return true;
  }

  markAudioSessionInterrupted() {
    this._iosHtmlAudioUnlocked = false;
    this._silentBufferPlayed = false;
  }

  registerVoice(voice) {
    if (!voice) return;
    this.globalVoices.push(voice);
    if (this.globalVoices.length <= this.maxGlobalVoices) return;

    // Vorplanung (z. B. Tremolo) belegt erst beim Einsatz eine Stimme. Auch später
    // beginnende Stimmen prüfen, da mehrere Spuren unabhängig voneinander planen.
    const end = v => v.retiredAt ?? v.fadeOutEnd;
    const overlaps = this.globalVoices.filter(v => v !== voice && !v.released
      && end(v) > voice.startAt && v.startAt < end(voice));
    if (overlaps.length < this.maxGlobalVoices) return;
    const starts = new Set([voice.startAt]);
    for (const v of overlaps) if (v.startAt > voice.startAt) starts.add(v.startAt);
    for (const t of Array.from(starts).sort((a, b) => a - b)) {
      let count = 0, oldest = null, releasing = null;
      for (const v of overlaps) {
        if (v.startAt > t || end(v) <= t) continue;
        count++;
        if (!oldest || v.startAt < oldest.startAt) oldest = v;
        if (v.releaseAt <= t && (!releasing || v.releaseAt < releasing.releaseAt)) releasing = v;
      }
      if (count >= this.maxGlobalVoices) (releasing || oldest).retire(0.024, t);
    }
  }

  unregisterVoice(voice) {
    const idx = this.globalVoices.indexOf(voice);
    if (idx !== -1) this.globalVoices.splice(idx, 1);
  }

  /**
   * Synchroner Audio-Unlock direkt innerhalb einer Nutzer-Geste (insbesondere iOS Safari & WKWebView):
   * 1. Setzt iOS 17+ AudioSession auf "playback" (umgeht Hardware-Stummschalter).
   * 2. Spielt einen winzigen stummen HTML5-<audio playsinline>-WAV-Clip (iOS < 17 & WKWebView).
   * 3. Weckt den nativen WebAudio-Kontext aus "suspended" / "interrupted" + 1-Sample-Silent-Buffer.
   */
  unlockAudioSessionSync() {
    setWebAudioSessionType(this.captureSessionActive ? "play-and-record" : "playback");

    const rawCtx = this.ensurePlaybackContext();

    if (typeof document !== "undefined" && typeof Audio !== "undefined" && (!this._iosHtmlAudioUnlocked || rawCtx?.state !== "running")) {
      try {
        if (!this._iosUnlockAudioEl) {
          const el = new Audio();
          el.preload = "auto";
          el.playsInline = true;
          el.setAttribute?.("playsinline", "");
          el.setAttribute?.("webkit-playsinline", "");
          el.muted = false;
          el.volume = 0.01;
          el.src = IOS_SILENT_WAV_DATA_URI;
          this._iosUnlockAudioEl = el;
        }
        const el = this._iosUnlockAudioEl;
        if (el.paused || el.ended) {
          try { el.currentTime = 0; } catch (_) {}
          const playRes = el.play();
          if (playRes && typeof playRes.then === "function") {
            playRes.then(() => {
              this._iosHtmlAudioUnlocked = true;
            }).catch(() => {});
          } else {
            this._iosHtmlAudioUnlocked = true;
          }
        }
      } catch (_) {}
    }

    if (rawCtx && (rawCtx.state === "suspended" || rawCtx.state === "interrupted") && typeof rawCtx.resume === "function") {
      try {
        Promise.resolve(rawCtx.resume()).catch(() => {});
      } catch (_) {}
    }

    if (rawCtx && (!this._silentBufferPlayed || rawCtx.state !== "running")
      && typeof rawCtx.createBuffer === "function" && typeof rawCtx.createBufferSource === "function") {
      try {
        const silentBuf = rawCtx.createBuffer(1, 1, 22050);
        const src = rawCtx.createBufferSource();
        src.buffer = silentBuf;
        src.connect(rawCtx.destination);
        src.start(0);
        this._silentBufferPlayed = true;
      } catch (_) {}
    }

    return rawCtx;
  }

  /**
   * Automatisches Headroom-Scaling bei mehreren gleichzeitig aktiven Mixer-Spuren:
   * - Ein einzelnes Instrument bleibt bei Faktor 1,0 (unveränderte Lautstärke).
   * - Bei 2–6 gleichzeitig aktiven Spuren wird der Summenbus sanft abgesenkt, sodass
   *   weder der Master-Compressor pumpt noch Transienten übersteuern.
   */
  computeMultiStemCompensation() {
    let effSum = 0;
    Object.keys(SAMPLED_STEM_CONFIG).forEach(k => {
      const lv = Math.max(0, Number(this.stemLevels[k]) || 0);
      if (lv > 0.005) {
        effSum += lv * (this.stemGainMultipliers[k] || 0.75);
      }
    });
    if (effSum <= 0.95) return 1.0;
    return Math.max(0.38, Math.min(1.0, 1 / Math.pow(effSum / 0.95, 0.56)));
  }

  updateMultiStemCompensation(rampSec = 0.045) {
    if (!this.rawCtx) return;
    const comp = this.computeMultiStemCompensation();
    smoothSetAudioParam(this.stemMixCompGain?.gain, comp, this.rawCtx, rampSec);
    // Hall-Bus noch etwas ruhiger halten, wenn viele Spuren gleichzeitig senden
    const revComp = Math.max(0.32, Math.min(1.0, comp * 0.95));
    smoothSetAudioParam(this.stemReverbBusGain?.gain, revComp, this.rawCtx, rampSec);
  }

  hasAnyActiveReverb() {
    if (Object.values(this.instrumentReverbMix || {}).some(v => Number(v) > 0.005)) {
      return true;
    }
    const droneTimbre = this.activeDroneSession?.options?.timbre;
    if (this.activeDroneSession && (droneTimbre === "strings" || droneTimbre === "tanpura")) {
      return true;
    }
    // Auch im Raum „Trocken“: Klangbühne und die Hörprobe „Hall“ handeln selbst vom Hall
    if (Array.isArray(this.activeDemoNodes)
        && this.activeDemoNodes.some(n => n && (n.opensReverb || (n.soundstageBus && n.revSend && !n.stopped)))) {
      return true;
    }
    return false;
  }

  syncReverbReturnState() {
    if (!this.pianoReverbReturn?.gain || !this.rawCtx) return;
    const target = this.hasAnyActiveReverb() ? 0.55 : 0;
    smoothSetAudioParam(this.pianoReverbReturn.gain, target, this.rawCtx, 0.06);
  }

  /** Aufräumen erst nach dem Ausklang: Der Klang kann weit nach diesem Aufruf beginnen (atTime in Ensemble-Beispielen). */
  getDemoCleanupMs(startAt, soundSec) {
    return Math.round((Math.max(0, startAt - this.getAudioTime()) + soundSec) * 1000);
  }

  buildAudioGraphSync(initialMaster = 0.85, initialMuted = false, initialMixer = null) {
    if (this.graphBuilt) return true;

    const rawCtx = this.ensurePlaybackContext();
    if (!rawCtx) return false;
    this.liteReverb = shouldUseLiteReverb();
    this.maxGlobalVoices = this.liteReverb ? 28 : 44;

    // 1. Klippsichere Master-Ausgangskette:
    //    masterGain → masterLimiter (transparenter Peak-Compressor) → limiterTrim → softClipper (tanh ab -2,8 dB) → destination
    this.softClipper = rawCtx.createWaveShaper();
    this.softClipper.curve = createSoftClipperCurve(4096);
    this.softClipper.oversample = "none";
    this.softClipper.connect(rawCtx.destination);

    this.limiterTrim = rawCtx.createGain();
    this.limiterTrim.gain.value = Math.pow(10, -2.0 / 20);
    this.limiterTrim.connect(this.softClipper);

    this.masterLimiter = rawCtx.createDynamicsCompressor();
    this.masterLimiter.threshold.value = -8;
    this.masterLimiter.knee.value = 8;
    this.masterLimiter.ratio.value = 10;
    this.masterLimiter.attack.value = 0.003;
    this.masterLimiter.release.value = 0.18;
    this.masterLimiter.connect(this.limiterTrim);

    this.masterLevel = Number.isFinite(initialMaster) ? initialMaster : 0.85;
    this.masterMuted = Boolean(initialMuted);
    this.masterGain = rawCtx.createGain();
    this.masterGain.gain.value = this.masterMuted ? 0 : this.masterLevel * 0.48;
    this.masterGain.connect(this.masterLimiter);

    // Gemeinsamer Summenbus für die 6 Mixer-Spuren (automatischer Headroom bei Mehrspur-Mix)
    this.stemMixCompGain = rawCtx.createGain();
    this.stemMixCompGain.gain.value = 1.0;
    this.stemMixCompGain.connect(this.masterGain);

    // 2. Schlanker, synchron generierter Faltungshall (0 OfflineAudioContext, 0 Freeverb, kein 7,5×-Boost)
    const initPianoProf = this.getActivePianoProfile();
    const initPianoMix = Number.isFinite(this.instrumentReverbMix?.piano)
      ? Math.max(0, Math.min(1, this.instrumentReverbMix.piano))
      : (Number.isFinite(this.pianoReverbMix) ? Math.max(0, Math.min(1, this.pianoReverbMix)) : STEM_REVERB_BY_CHAR[this.roomCharacter].piano);

    this.pianoReverbReturn = rawCtx.createGain();
    this.pianoReverbReturn.gain.value = this.hasAnyActiveReverb() ? 0.55 : 0;
    this.pianoReverbReturn.connect(this.masterGain);

    this.pianoReverbDamp = rawCtx.createBiquadFilter();
    this.pianoReverbDamp.type = "lowpass";
    this.pianoReverbDamp.frequency.value = ROOM_DAMP_HZ[this.roomCharacter];
    this.pianoReverbDamp.Q.value = 0.7;

    this.stemReverbBusGain = rawCtx.createGain();
    this.stemReverbBusGain.gain.value = 1.0;
    this.stemReverbBusGain.connect(this.pianoReverbDamp);

    // Dezente Stereo-Erstreflexionen (sehr leichtgewichtig)
    try {
      const earlyTapL = rawCtx.createDelay(0.06);
      earlyTapL.delayTime.value = ROOM_EARLY_DELAYS[0];
      const earlyGainL = rawCtx.createGain();
      earlyGainL.gain.value = ROOM_EARLY_GAIN;
      const earlyTapR = rawCtx.createDelay(0.06);
      earlyTapR.delayTime.value = ROOM_EARLY_DELAYS[1];
      const earlyGainR = rawCtx.createGain();
      earlyGainR.gain.value = ROOM_EARLY_GAIN;

      if (typeof rawCtx.createStereoPanner === "function") {
        const panL = rawCtx.createStereoPanner();
        panL.pan.value = -0.55;
        const panR = rawCtx.createStereoPanner();
        panR.pan.value = 0.55;
        this.pianoReverbDamp.connect(earlyTapL);
        earlyTapL.connect(panL);
        panL.connect(earlyGainL);
        earlyGainL.connect(this.pianoReverbReturn);

        this.pianoReverbDamp.connect(earlyTapR);
        earlyTapR.connect(panR);
        panR.connect(earlyGainR);
        earlyGainR.connect(this.pianoReverbReturn);
      } else {
        this.pianoReverbDamp.connect(earlyTapL);
        earlyTapL.connect(earlyGainL);
        earlyGainL.connect(this.pianoReverbReturn);
      }
    } catch (_) {}

    // Native ConvolverNode mit synchron berechneter, kurzer & warmer IR
    if (typeof rawCtx.createConvolver === "function") {
      try {
        this.pianoReverb = rawCtx.createConvolver();
        this.pianoReverb.normalize = false;
        this.pianoReverb.buffer = buildNativeReverbIR(
          rawCtx,
          this.liteReverb ? 1.15 : 1.65,
          ROOM_DAMP_HZ[this.roomCharacter]
        );
        this.pianoReverbDamp.connect(this.pianoReverb);
        this.pianoReverb.connect(this.pianoReverbReturn);
      } catch (_) {}
    }

    // 3. Die 6 Instrumenten-Stems + schlanke native Fallback-Synths
    const levels = initialMixer || {
      piano: 0.90,
      guitar: 0.00,
      strings: 0.00,
      brass: 0.00,
      voice: 0.00,
      bass: 0.00
    };
    Object.keys(SAMPLED_STEM_CONFIG).forEach(k => {
      const lv = Number(levels[k]);
      this.stemLevels[k] = Number.isFinite(lv) ? Math.max(0, Math.min(1, lv)) : 0;
    });

    const voiceHooks = {
      onVoiceStart: (v) => this.registerVoice(v),
      onVoiceEnd: (v) => this.unregisterVoice(v)
    };

    const wireStemBus = (stemKey) => {
      const gainNode = rawCtx.createGain();
      gainNode.gain.value = this.stemLevels[stemKey] * this.stemGainMultipliers[stemKey];
      gainNode.connect(this.stemMixCompGain);

      const stemMix = Number.isFinite(this.instrumentReverbMix?.[stemKey])
        ? Math.max(0, Math.min(1, this.instrumentReverbMix[stemKey]))
        : initPianoMix;
      const sendNode = rawCtx.createGain();
      sendNode.gain.value = stemMix;
      sendNode.connect(this.stemReverbBusGain);
      gainNode.connect(sendNode);

      this[`${stemKey}Gain`] = gainNode;
      this.stemReverbSends[stemKey] = sendNode;
      if (stemKey === "piano") this.pianoReverbSend = sendNode;
      return gainNode;
    };

    // 1. Klavier
    const pianoGain = wireStemBus("piano");
    this.pianoToneFilter = rawCtx.createBiquadFilter();
    this.pianoToneFilter.type = "lowpass";
    this.pianoToneFilter.frequency.value = initPianoProf.filterHz;
    this.pianoToneFilter.Q.value = 0.7;
    this.pianoToneFilter.connect(pianoGain);
    this.pianoFallbackSynth = new EarLabNativeSynth(rawCtx, this.pianoToneFilter, {
      oscType: "triangle", filterHz: 3200, attack: 0.006, decay: 1.2, sustain: 0.25, release: initPianoProf.releaseSec + 0.35, baseGain: 0.36, maxPolyphony: 12, ...voiceHooks
    });
    this.piano = this.pianoFallbackSynth;

    // 2. Gitarre
    const guitarGain = wireStemBus("guitar");
    this.guitarFallbackSynth = new EarLabNativeSynth(rawCtx, guitarGain, {
      oscType: "triangle", filterHz: 2600, attack: 0.008, decay: 0.85, sustain: 0.20, release: 0.75, baseGain: 0.34, maxPolyphony: 10, ...voiceHooks
    });
    this.guitar = this.guitarFallbackSynth;

    // 3. Streicher
    const stringsGain = wireStemBus("strings");
    this.stringsFallbackSynth = new EarLabNativeSynth(rawCtx, stringsGain, {
      oscType: "sawtooth", filterHz: 1850, attack: 0.20, decay: 0.35, sustain: 0.78, release: 0.85, baseGain: 0.22, detuneSpread: 5, maxPolyphony: 10, ...voiceHooks
    });
    this.strings = this.stringsFallbackSynth;

    // 4. Bläser
    const brassGain = wireStemBus("brass");
    this.brassFallbackSynth = new EarLabNativeSynth(rawCtx, brassGain, {
      oscType: "sawtooth", filterHz: 2100, attack: 0.055, decay: 0.25, sustain: 0.65, release: 0.55, baseGain: 0.24, maxPolyphony: 10, ...voiceHooks
    });
    this.brass = this.brassFallbackSynth;

    // 5. Stimme (Chor)
    const voiceGain = wireStemBus("voice");
    this.voiceFallbackSynth = new EarLabNativeSynth(rawCtx, voiceGain, {
      oscType: "triangle", filterHz: 1900, attack: 0.14, decay: 0.22, sustain: 0.80, release: 0.60, baseGain: 0.30, detuneSpread: 4, maxPolyphony: 10, ...voiceHooks
    });
    this.voice = this.voiceFallbackSynth;

    // 6. Bass
    const bassGain = wireStemBus("bass");
    this.bassFallbackSynth = new EarLabNativeSynth(rawCtx, bassGain, {
      oscType: "triangle", filterHz: 420, attack: 0.008, decay: 0.50, sustain: 0.45, release: 0.35, baseGain: 0.44, monophonic: true, maxPolyphony: 2, ...voiceHooks
    });
    this.bass = this.bassFallbackSynth;

    this.updateMultiStemCompensation(0);
    this.graphBuilt = true;
    this.isInitialized = true;
    return true;
  }

  async prepareAudioGraph(initialMaster = 0.85, initialMuted = false, initialMixer = null) {
    if (this.preparePromise) return this.preparePromise;

    const levels = initialMixer || {
      piano: 0.90,
      guitar: 0.00,
      strings: 0.00,
      brass: 0.00,
      voice: 0.00,
      bass: 0.00
    };

    try {
      this.buildAudioGraphSync(initialMaster, initialMuted, levels);
    } catch (err) {
      this.graphBuilt = false;
      this.isInitialized = false;
      throw err;
    }

    this.preparePromise = (async () => {
      try {
        await this.loadSampledPacks(levels);
        this.setPianoSoundProfile(this.roomCharacter, this.instrumentReverbMix, this.pianoTone);
        this.samplesLoaded = true;
        return true;
      } catch (err) {
        console.warn("Audio-Vorbereitung mit Synth-Fallback abgeschlossen:", err);
        return true;
      }
    })();

    return this.preparePromise;
  }

  /**
   * Startet Audiopuffer-Vorladen direkt beim App-Start ohne auf den ersten Klick zu warten.
   */
  preload(initialMaster = 0.85, initialMuted = false, initialMixer = null) {
    return this.prepareAudioGraph(initialMaster, initialMuted, initialMixer).catch(() => false);
  }

  async init(initialMaster = 0.85, initialMuted = false, initialMixer = null) {
    // 1. User-Geste & iOS-AudioSession synchron vor jedem await erfassen
    const rawCtx = this.unlockAudioSessionSync();

    // 2. Audio-Graph synchron aufbauen -> Fallback-Synths sind sofort spielbereit
    try {
      this.buildAudioGraphSync(initialMaster, initialMuted, initialMixer);
    } catch (err) {
      console.warn("Audio-Graph konnte nicht aufgebaut werden:", err);
      return false;
    }

    // 3. Sample-Packs im Hintergrund starten (idempotent)
    if (!this.preparePromise) {
      this.prepareAudioGraph(initialMaster, initialMuted, initialMixer).catch(() => {});
    }

    // 4. Context-Resume mit kurzem Timeout abwarten
    if (rawCtx && rawCtx.state !== "running" && typeof rawCtx.resume === "function") {
      await Promise.race([
        Promise.resolve(rawCtx.resume()).catch(() => {}),
        new Promise(resolve => setTimeout(resolve, 260))
      ]);
    }

    // 5. Welle 1 (Klavier, Perkussion, Stimme & aktive Stems) kurz abwarten
    if (!this.wave1SamplesReady && this.wave1SamplesPromise) {
      await Promise.race([
        this.wave1SamplesPromise.catch(() => {}),
        new Promise(resolve => setTimeout(resolve, 1600))
      ]);
    }

    this.setMasterVolume(initialMaster, initialMuted);
    if (initialMixer) this.setMixerGains(initialMixer);
    this.isInitialized = true;
    return true;
  }

  base64ToArrayBuffer(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return bytes.buffer;
  }

  decodeAudioBufferCompat(arrayBuffer, timeoutMs = 5000) {
    const rawCtx = this.getRawAudioContext();
    if (!rawCtx || typeof rawCtx.decodeAudioData !== "function") {
      return Promise.reject(new Error("WebAudio decodeAudioData unavailable"));
    }
    return new Promise((resolve, reject) => {
      let settled = false;
      const timerId = setTimeout(() => {
        if (!settled) {
          settled = true;
          reject(new Error("WebAudio decodeAudioData timeout"));
        }
      }, timeoutMs);
      const onOk = (buf) => {
        if (!settled) {
          settled = true;
          clearTimeout(timerId);
          resolve(buf);
        }
      };
      const onErr = (err) => {
        if (!settled) {
          settled = true;
          clearTimeout(timerId);
          reject(err);
        }
      };
      try {
        const maybePromise = rawCtx.decodeAudioData(arrayBuffer, onOk, onErr);
        if (maybePromise && typeof maybePromise.then === "function") {
          maybePromise.then(onOk, onErr);
        }
      } catch (err) {
        onErr(err);
      }
    });
  }

  /**
   * Ermittelt ggf. browserseitig belassene AAC/MP4-Encoder-Vorlaufstille (> 3 ms)
   * als reinen Start-Offset (Zero-Copy, keine doppelte AudioBuffer-Allokation im RAM!).
   */
  findLeadingSilenceOffsetSec(audioBuffer, thresholdDb = -62, prePadMs = 1.0) {
    if (!audioBuffer || !audioBuffer.sampleRate || !audioBuffer.length) return 0;
    const sr = audioBuffer.sampleRate;
    const len = audioBuffer.length;
    const chCount = audioBuffer.numberOfChannels;
    const thresh = Math.pow(10, thresholdDb / 20);
    const scanLimit = Math.min(len, Math.floor(sr * 0.25));
    let firstActive = len;

    for (let c = 0; c < chCount; c++) {
      const data = audioBuffer.getChannelData(c);
      for (let i = 0; i < scanLimit; i++) {
        if (Math.abs(data[i]) >= thresh) {
          if (i < firstActive) firstActive = i;
          break;
        }
      }
    }

    const preSamples = Math.floor((prePadMs / 1000) * sr);
    const trimStart = firstActive - preSamples;
    if (firstActive >= len || trimStart <= Math.floor(sr * 0.003)) {
      return 0;
    }
    return Math.min(audioBuffer.duration - 0.05, trimStart / sr);
  }

  normalizeSamplerNoteKey(noteName) {
    const flatToSharp = { Db: "C#", Eb: "D#", Gb: "F#", Ab: "G#", Bb: "A#" };
    return String(noteName).replace(/^([A-G]b)(\d)$/, (_, pc, oct) => `${flatToSharp[pc] || pc}${oct}`);
  }

  yieldToMainThread(ms = 6) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Wartet für Welle-2-Hintergrund-Decoding kurz ab, falls gerade aktiv Töne laufen,
   * damit Base64-Parsing und MediaCodec niemals laufendes Audio ins Stottern bringen.
   */
  async waitForPlaybackBreath(maxWaitMs = 1200) {
    const started = Date.now();
    while (this.globalVoices.length > 0 && Date.now() - started < maxWaitMs) {
      await this.yieldToMainThread(90);
    }
  }

  /**
   * Gibt die Base64-Quelltexte eines erfolgreich decodierten Packs frei. Nach dem Decodieren liegen die
   * Töne als AudioBuffer vor; die Strings (zusammen ~13 MB, im JS-Heap doppelt so viel) braucht niemand mehr.
   * Jeder Pack wird pro Seitenaufruf nur einmal decodiert (sampledStems / store.samples verhindern Wiederholungen).
   */
  releasePackSourceStrings(pack, { includeVelocityLayers = false } = {}) {
    if (!pack || typeof pack !== "object") return;
    if (pack.notes && typeof pack.notes === "object") {
      pack.notes = {};
      pack.notesReleased = true;
    }
    if (includeVelocityLayers && pack.velocityLayers && typeof pack.velocityLayers === "object") {
      Object.values(pack.velocityLayers).forEach(layer => {
        if (layer && typeof layer === "object" && layer.notes && typeof layer.notes === "object") {
          layer.notes = {};
          layer.notesReleased = true;
        }
      });
      pack.velocityLayers = {};
    }
  }

  async decodeSamplePackBuffers(pack, normalizeNoteKeys = true, isBackgroundWave = false) {
    const rawCtx = this.getRawAudioContext();
    if (!pack || !pack.notes || !rawCtx || typeof rawCtx.createBufferSource !== "function") return null;

    const entries = Object.entries(pack.notes);
    if (entries.length === 0) return null;

    // Begrenzte Parallelität schützt Android-MediaCodec- & iOS-AAC-Decoder-Pools vor Überlastung
    const isConstrained = this.liteReverb;
    const concurrency = isBackgroundWave ? 1 : (isConstrained ? 2 : 3);
    const yieldMs = isBackgroundWave ? 14 : (isConstrained ? 8 : 2);
    const bufferMap = {};
    let cursor = 0;
    let failedCount = 0;

    const worker = async () => {
      while (cursor < entries.length) {
        if (isBackgroundWave && this.globalVoices.length > 0) {
          await this.waitForPlaybackBreath(1000);
        }
        const idx = cursor++;
        if (idx >= entries.length) break;
        const [key, b64] = entries[idx];
        try {
          const arrBuf = this.base64ToArrayBuffer(b64);
          const decoded = await this.decodeAudioBufferCompat(arrBuf);
          if (decoded) {
            const trimOffsetSec = this.findLeadingSilenceOffsetSec(decoded);
            const outKey = normalizeNoteKeys ? this.normalizeSamplerNoteKey(key) : key;
            bufferMap[outKey] = { buffer: decoded, trimOffsetSec };
          } else {
            failedCount++;
          }
        } catch (err) {
          failedCount++;
          console.warn(`Sample "${key}" konnte nicht decodiert werden und wird übersprungen:`, err);
        }
        if (yieldMs > 0) await this.yieldToMainThread(yieldMs);
      }
    };

    const workers = [];
    const workerCount = Math.min(concurrency, entries.length);
    for (let i = 0; i < workerCount; i++) {
      workers.push(worker());
    }
    await Promise.all(workers);

    if (Object.keys(bufferMap).length === 0) {
      if (failedCount > 0) {
        console.warn("Sample-Pack konnte nicht decodiert werden (0 gültige Samples).");
      }
      return null;
    }

    return { bufferMap, rawCtx };
  }

  async initSampledInstrument(pack, targetNode, samplerOpts = {}, isBackgroundWave = false) {
    const decoded = await this.decodeSamplePackBuffers(pack, true, isBackgroundWave);
    if (!decoded) return null;

    const sampler = new EarLabSampledInstrument(decoded.bufferMap, targetNode, {
      rawCtx: decoded.rawCtx,
      attackSec: samplerOpts.attackSec ?? 0.004,
      legatoAttackSec: samplerOpts.legatoAttackSec,
      legatoStartSkipSec: samplerOpts.legatoStartSkipSec,
      releaseSec: samplerOpts.releaseSec ?? 0.60,
      legatoOverlapSec: samplerOpts.legatoOverlapSec,
      chordCrossfadeSec: samplerOpts.chordCrossfadeSec,
      melodyCrossfadeSec: samplerOpts.melodyCrossfadeSec,
      chordSpreadMs: samplerOpts.chordSpreadMs,
      noteJitterMs: samplerOpts.noteJitterMs,
      chordRollMode: samplerOpts.chordRollMode,
      maxPolyphony: samplerOpts.maxPolyphony ?? 16,
      getSoundProfile: samplerOpts.getSoundProfile,
      velocityLayerStore: samplerOpts.velocityLayerStore || null,
      sampleRootOffset: samplerOpts.sampleRootOffset,
      sampleCents: samplerOpts.sampleCents,
      onVoiceStart: (v) => this.registerVoice(v),
      onVoiceEnd: (v) => this.unregisterVoice(v)
    });

    return { sampler, bufferMap: decoded.bufferMap, rawCtx: decoded.rawCtx };
  }

  getActivePianoProfile() {
    return PIANO_TONE_PROFILES[this.pianoTone];
  }

  loadSingleSampledStem(stemKey, cfg, packs, levelMap, isBackgroundWave = false) {
    if (!packs?.[stemKey]) return Promise.resolve();
    if (this.sampledStems[stemKey]) return Promise.resolve();
    if (this.stemLoadingPromises[stemKey]) return this.stemLoadingPromises[stemKey];

    const gainNode = this[`${stemKey}Gain`];
    const rawCtx = this.getRawAudioContext();
    if (!gainNode || !rawCtx) return Promise.resolve();

    const isPiano = stemKey === "piano";
    const stemTargetNode = (isPiano && this.pianoToneFilter) ? this.pianoToneFilter : gainNode;
    const pianoProfGetter = isPiano ? () => this.getActivePianoProfile() : null;
    const velocityLayerStore = this.createVelocityLayerStore(stemKey, packs[stemKey]);

    const promise = (async () => {
      try {
        const decoded = await this.initSampledInstrument(packs[stemKey], stemTargetNode, {
          attackSec: cfg.attackSec,
          legatoAttackSec: cfg.legatoAttackSec,
          legatoStartSkipSec: cfg.legatoStartSkipSec,
          releaseSec: cfg.releaseSec,
          legatoOverlapSec: cfg.legatoOverlapSec,
          chordCrossfadeSec: cfg.chordCrossfadeSec,
          melodyCrossfadeSec: cfg.melodyCrossfadeSec,
          chordSpreadMs: cfg.chordSpreadMs,
          noteJitterMs: cfg.noteJitterMs,
          chordRollMode: cfg.chordRollMode,
          sampleRootOffset: cfg.sampleRootOffset,
          sampleCents: cfg.sampleCents,
          maxPolyphony: cfg.maxPolyphony,
          getSoundProfile: pianoProfGetter,
          velocityLayerStore
        }, isBackgroundWave);
        if (!decoded) return;
        // Hauptlayer liegt jetzt als AudioBuffer vor (Velocity-Layer bleiben bis zu ihrem eigenen Bedarf)
        this.releasePackSourceStrings(packs[stemKey]);

        // Evtl. noch klingende Fallback-Synth-Stimmen weich verabschieden
        this[`${stemKey}FallbackSynth`]?.releaseAll?.();

        this[stemKey] = decoded.sampler;
        this.sampledStems[stemKey] = true;
        this.markStemUsed(stemKey);
        this.stemGainMultipliers[stemKey] = cfg.sampledMult;

        const currentLevel = Number.isFinite(this.stemLevels[stemKey])
          ? this.stemLevels[stemKey]
          : (Number.isFinite(levelMap?.[stemKey]) ? levelMap[stemKey] : 0);
        smoothSetAudioParam(gainNode.gain, currentLevel * cfg.sampledMult * (this.stemTrims[stemKey] ?? 1), rawCtx, 0.04);
        this.updateMultiStemCompensation(0.04);

        // Separater Demo-Bus für Instrumentenkunde/Theorie-Beispiele (teilt dieselben AudioBuffer im RAM)
        const demoGain = rawCtx.createGain();
        demoGain.gain.value = cfg.demoGain;
        demoGain.connect(this.masterGain);

        const initDemoReverbMix = this.instrumentReverbMix?.[stemKey] ?? (isPiano ? this.pianoReverbMix : 0.22);
        if (this.pianoReverbDamp) {
          const demoSend = rawCtx.createGain();
          demoSend.gain.value = initDemoReverbMix;
          demoSend.connect(this.pianoReverbDamp);
          this.demoReverbSends[stemKey] = demoSend;
          demoGain.connect(demoSend);
        }

        let demoTarget = demoGain;
        if (isPiano) {
          this.demoPianoToneFilter = rawCtx.createBiquadFilter();
          this.demoPianoToneFilter.type = "lowpass";
          this.demoPianoToneFilter.frequency.value = this.getActivePianoProfile().filterHz;
          this.demoPianoToneFilter.Q.value = 0.7;
          this.demoPianoToneFilter.connect(demoGain);
          demoTarget = this.demoPianoToneFilter;
        }

        const demoSampler = new EarLabSampledInstrument(decoded.bufferMap, demoTarget, {
          rawCtx: decoded.rawCtx,
          attackSec: cfg.attackSec,
          legatoAttackSec: cfg.legatoAttackSec,
          legatoStartSkipSec: cfg.legatoStartSkipSec,
          releaseSec: cfg.releaseSec,
          legatoOverlapSec: cfg.legatoOverlapSec,
          chordCrossfadeSec: cfg.chordCrossfadeSec,
          melodyCrossfadeSec: cfg.melodyCrossfadeSec,
          chordSpreadMs: cfg.chordSpreadMs,
          noteJitterMs: cfg.noteJitterMs,
          chordRollMode: cfg.chordRollMode,
          sampleRootOffset: cfg.sampleRootOffset,
          sampleCents: cfg.sampleCents,
          maxPolyphony: cfg.maxPolyphony,
          getSoundProfile: pianoProfGetter,
          velocityLayerStore,
          onVoiceStart: (v) => this.registerVoice(v),
          onVoiceEnd: (v) => this.unregisterVoice(v)
        });
        this.demoGains[cfg.demoStyle] = demoGain;
        this.demoSamplers[cfg.demoStyle] = demoSampler;

        if (isPiano) {
          this.pianoUsingSampler = true;
          this.pianoGainMultiplier = cfg.sampledMult;
          this.demoPianoGain = demoGain;
          this.demoPiano = demoSampler;
          this.demoPianoBufferMap = decoded.bufferMap;
          this.demoPianoVelocityLayerStore = velocityLayerStore;
        } else if (shouldDeferInactiveStemDecode()) {
          // N-07: Auf iOS / Geräten mit wenig RAM ungenutzte Stems per LRU entladen,
          // damit „Wechselndes Instrument“ oder Studio-Mix nicht alle PCM-Puffer zugleich halten.
          this.evictUnusedSampledStems({ protectedStems: [stemKey] });
        }
      } catch (stemErr) {
        console.warn(`Sample-Pack "${stemKey}" konnte nicht decodiert werden, nutze Synth-Fallback:`, stemErr);
        const fallback = this[`${stemKey}FallbackSynth`];
        if (fallback) this[stemKey] = fallback;
        this.sampledStems[stemKey] = false;
        this.stemGainMultipliers[stemKey] = cfg.fallbackMult;
        if (stemKey === "piano") {
          this.pianoUsingSampler = false;
          this.pianoGainMultiplier = cfg.fallbackMult;
        }
      } finally {
        delete this.stemLoadingPromises[stemKey];
      }
    })();

    this.stemLoadingPromises[stemKey] = promise;
    return promise;
  }

  /**
   * Velocity-Layer eines Sample-Packs (pack.velocityLayers = { p: { maxDynamic, notes }, f: { minDynamic, notes } }).
   * Die Layer werden erst beim ersten Bedarf schonend decodiert (spart RAM, solange keine Übung Dynamik vorgibt);
   * bis dahin liefert pick() null und der Sampler spielt den Hauptlayer.
   */
  createVelocityLayerStore(stemKey, pack) {
    const defs = pack?.velocityLayers;
    if (!defs || typeof defs !== "object") return null;
    const engine = this;
    const store = {
      samples: {},
      loading: {},
      pick(dynamic) {
        const name = Object.keys(defs).find(key => {
          const def = defs[key] || {};
          if (Number.isFinite(def.maxDynamic) && dynamic <= def.maxDynamic) return true;
          if (Number.isFinite(def.minDynamic) && dynamic >= def.minDynamic) return true;
          return false;
        });
        if (!name) return null;
        if (store.samples[name]) return store.samples[name];
        if (!store.loading[name]) {
          store.loading[name] = engine.decodeSamplePackBuffers({ notes: defs[name].notes || {} }, true, true)
            .then(decoded => {
              const list = decoded ? EarLabSampledInstrument.buildSampleList(decoded.bufferMap) : [];
              if (list.length > 0) {
                store.samples[name] = list;
                engine.releasePackSourceStrings(defs[name]);
              } else {
                delete store.loading[name];
              }
            })
            .catch(err => {
              delete store.loading[name];
              console.warn(`Velocity-Layer "${stemKey}/${name}" konnte nicht decodiert werden:`, err);
            });
        }
        return null;
      }
    };
    return store;
  }

  markStemUsed(stemKey) {
    if (!stemKey || !SAMPLED_STEM_CONFIG[stemKey]) return;
    this.stemLastUsedAt[stemKey] = (this._stemUseClock = (this._stemUseClock || 0) + 1);
  }

  /**
   * Entlädt einen decodierten Nicht-Klavier-Stem samt Demo-Bus, Velocity-Layern und Bundle-Cache,
   * damit der Arbeitsspeicher (v. a. iOS-WebKit, N-07) frei wird. Bei erneutem Bedarf lädt das
   * Bundle direkt aus dem lokalen Cache (SW / App-Paket) nach.
   */
  unloadSampledStem(stemKey, { allowWithoutPlaceholder = false } = {}) {
    if (!stemKey || stemKey === "piano" || !this.sampledStems[stemKey]) return false;
    if (!allowWithoutPlaceholder && !hasSamplePackBundlePlaceholder(stemKey)) return false;
    const cfg = SAMPLED_STEM_CONFIG[stemKey];
    if (!cfg) return false;
    const sampler = this[stemKey];
    const demoSampler = this.demoSamplers?.[cfg.demoStyle];
    if ((sampler?.activeVoices?.length || 0) > 0 || (demoSampler?.activeVoices?.length || 0) > 0) {
      return false;
    }

    try { sampler?.releaseAll?.(); } catch (_) {}
    try { demoSampler?.releaseAll?.(); } catch (_) {}
    if (sampler?.velocityLayerStore) {
      sampler.velocityLayerStore.samples = {};
      sampler.velocityLayerStore.loading = {};
    }
    const fallback = this[`${stemKey}FallbackSynth`];
    if (fallback) this[stemKey] = fallback;
    this.sampledStems[stemKey] = false;
    this.stemGainMultipliers[stemKey] = cfg.fallbackMult;

    safeDisconnectAudioNode(this.demoGains?.[cfg.demoStyle]);
    safeDisconnectAudioNode(this.demoReverbSends?.[stemKey]);
    delete this.demoGains[cfg.demoStyle];
    delete this.demoSamplers[cfg.demoStyle];
    delete this.demoReverbSends[stemKey];

    const packs = typeof window !== "undefined" ? window.EARLAB_SAMPLE_PACKS : null;
    if (packs?.[stemKey]) {
      this.releasePackSourceStrings(packs[stemKey], { includeVelocityLayers: true });
    }
    releaseSamplePackBundle(stemKey);
    if (typeof noteInstrumentRotationStemEvicted === "function") {
      noteInstrumentRotationStemEvicted(stemKey);
    }
    return true;
  }

  /**
   * Hält auf Geräten mit knappem Speicher (iOS / Low-RAM) höchstens maxNonPiano zusätzliche
   * Stems neben dem Klavier im RAM; aktive Mixer-Spuren, laufende Stimmen, geschützte und gemeinsam angeforderte Stems bleiben.
   */
  evictUnusedSampledStems({ maxNonPiano = this.maxConstrainedNonPianoStems, protectedStems = null, force = false } = {}) {
    if (!force && !shouldDeferInactiveStemDecode()) return [];
    const cap = Math.max(0, Number.isFinite(Number(maxNonPiano)) ? Number(maxNonPiano) : 2);
    const keepSet = new Set(Array.isArray(protectedStems) ? protectedStems : []);
    const loadedNonPiano = Object.keys(SAMPLED_STEM_CONFIG).filter(
      key => key !== "piano" && this.sampledStems[key]
    );
    if (loadedNonPiano.length <= cap) return [];

    const candidates = loadedNonPiano
      .filter(key => {
        if (keepSet.has(key) || this.groupStems.has(key)) return false;
        if ((this.stemLevels?.[key] || 0) > 0.005) return false;
        if (this.stemLoadingPromises?.[key]) return false;
        const cfg = SAMPLED_STEM_CONFIG[key];
        if ((this[key]?.activeVoices?.length || 0) > 0) return false;
        if ((this.demoSamplers?.[cfg.demoStyle]?.activeVoices?.length || 0) > 0) return false;
        return true;
      })
      .sort((a, b) => (this.stemLastUsedAt[a] || 0) - (this.stemLastUsedAt[b] || 0));

    const evicted = [];
    let remaining = loadedNonPiano.length;
    for (const key of candidates) {
      if (remaining <= cap) break;
      if (this.unloadSampledStem(key, { allowWithoutPlaceholder: force })) {
        evicted.push(key);
        remaining -= 1;
      }
    }
    return evicted;
  }

  /**
   * Lädt die Samples eines Instruments vorab, z. B. beim Öffnen einer Ansicht, die es sicher braucht.
   */
  prefetchStem(stemKey) {
    if (!this.graphBuilt) return;
    this.prioritizeStemDecode(stemKey);
  }

  prioritizeStemDecode(stemKey) {
    if (!stemKey) return;
    if (this.sampledStems[stemKey]) {
      this.markStemUsed(stemKey);
      return;
    }
    if (this.stemLoadingPromises[stemKey]) return;
    const packs = typeof window !== "undefined" ? window.EARLAB_SAMPLE_PACKS : null;
    const cfg = SAMPLED_STEM_CONFIG[stemKey];
    if (!cfg) return;
    if (!packs?.[stemKey]) {
      // Bundle erst bei Bedarf nachladen und nach dem Eintreffen einmal erneut versuchen
      if (isSamplePackBundlePending(stemKey) || hasSamplePackBundlePlaceholder(stemKey)) {
        waitForSamplePackBundle(stemKey).then(ok => { if (ok) this.prioritizeStemDecode(stemKey); });
      }
      return;
    }
    this.loadSingleSampledStem(stemKey, cfg, packs, this.stemLevels, false).catch(() => {});
  }

  async loadSampledPacks(initialLevels = {}) {
    const levelMap = typeof initialLevels === "number"
      ? { piano: initialLevels }
      : (initialLevels || {});
    try {
      const packs = typeof window !== "undefined" ? window.EARLAB_SAMPLE_PACKS : null;
      if (!packs) {
        this.wave1SamplesReady = true;
        return;
      }

      const allEntries = Object.entries(SAMPLED_STEM_CONFIG);
      const prioritySet = new Set(["piano"]);
      allEntries.forEach(([stemKey]) => {
        if ((levelMap[stemKey] || 0) > 0.005) prioritySet.add(stemKey);
      });

      const priorityEntries = allEntries.filter(([stemKey]) => prioritySet.has(stemKey));
      const wave2Entries = allEntries.filter(([stemKey]) => !prioritySet.has(stemKey));

      // Welle 1 (Klavier, Perkussion & aktuell aktive Mixer-Stems): Netz-Abrufe für diese Packs jetzt
      // starten, aber seriell pro Pack decodieren, damit Android- & iOS-Hardware-Decoder stabil bleiben.
      const runWave1 = async () => {
        const wave1Keys = ["piano", "percussion"];
        for (const [stemKey] of priorityEntries) {
          if (!wave1Keys.includes(stemKey)) wave1Keys.push(stemKey);
        }
        startSamplePackBundleLoading(wave1Keys);

        const pianoEntry = priorityEntries.find(([k]) => k === "piano");
        if (pianoEntry) {
          await waitForSamplePackBundle("piano");
          await this.loadSingleSampledStem(pianoEntry[0], pianoEntry[1], packs, levelMap, false);
        }
        await this.loadPercussionSamples();
        for (const [stemKey, cfg] of priorityEntries) {
          if (stemKey === "piano") continue;
          await waitForSamplePackBundle(stemKey);
          await this.loadSingleSampledStem(stemKey, cfg, packs, levelMap, false);
        }
        this.wave1SamplesReady = true;
      };

      this.wave1SamplesPromise = runWave1().catch(() => {
        this.wave1SamplesReady = true;
      });
      await this.wave1SamplesPromise;

      // Welle 2 (inaktive Orchester-/Band-Stems) erst nach dem vollständigen Seitenstart extrem schonend
      // nacheinander laden & decodieren (pausiert während Wiedergabe). Auf iOS, Geräten mit wenig RAM
      // oder aktivem Datensparmodus entfällt sie komplett: dort laden Stems nur noch on-demand.
      if (shouldDeferInactiveStemDecode()) return;
      if (wave2Entries.length > 0) {
        await waitForSampleWave2Idle();
      }
      for (const [stemKey, cfg] of wave2Entries) {
        if (this.sampledStems[stemKey]) continue;
        await waitForSamplePackBundle(stemKey);
        await this.waitForPlaybackBreath(1400);
        await this.loadSingleSampledStem(stemKey, cfg, packs, levelMap, true);
      }
    } catch (err) {
      this.wave1SamplesReady = true;
      console.warn("Sample-Packs konnten nicht geladen werden, nutze Synth-Fallback:", err);
    }
  }

  /**
   * Lädt die Schlagzeug-Aufnahmen. Fehlte beim Start das Netz, versucht es der nächste Schlag erneut (triggerPercussion),
   * höchstens alle PERCUSSION_RETRY_MS. Sonst bliebe es bis zum Neuladen beim Ersatzklang.
   */
  loadPercussionSamples() {
    if (this.percUsingSamples) return Promise.resolve();
    if (this.percLoadPromise) return this.percLoadPromise;
    this.percLoadPromise = (async () => {
      try {
        await waitForSamplePackBundle("percussion");
        const pack = typeof window !== "undefined" ? window.EARLAB_SAMPLE_PACKS?.percussion : null;
        if (!pack) return;
        const decodedPerc = await this.decodeSamplePackBuffers(pack, false, false);
        if (decodedPerc && Object.keys(decodedPerc.bufferMap).length > 0) {
          this.percSampleRawCtx = decodedPerc.rawCtx;
          this.percSampleGain = decodedPerc.rawCtx.createGain();
          this.percSampleGain.gain.value = 1.0;
          this.percSampleGain.connect(this.masterGain);
          this.percSamples = decodedPerc.bufferMap;
          this.percUsingSamples = true;
          this.releasePackSourceStrings(pack);
        }
      } catch (percErr) {
        console.warn("Percussion-Sample-Pack konnte nicht decodiert werden, nutze Synth-Fallback:", percErr);
        this.percSamples = {};
        this.percUsingSamples = false;
      } finally {
        this.percLoadPromise = null;
        this.percRetryAt = Date.now() + PERCUSSION_RETRY_MS;
      }
    })();
    return this.percLoadPromise;
  }

  setMasterVolume(val, isMuted) {
    this.masterLevel = Number.isFinite(Number(val)) ? Math.max(0, Math.min(1, Number(val))) : this.masterLevel;
    this.masterMuted = Boolean(isMuted);
    if ((!this.isInitialized && !this.graphBuilt) || !this.masterGain) return;
    const target = this.masterMuted ? 0 : this.masterLevel * 0.48;
    smoothSetAudioParam(this.masterGain.gain, target, this.rawCtx, 0.04);
  }

  setInstrumentReverb(instrumentKey = "piano", reverbMix = null) {
    const validKeys = Object.keys(SAMPLED_STEM_CONFIG);
    const key = validKeys.includes(instrumentKey) ? instrumentKey : "piano";
    const charProf = STEM_REVERB_BY_CHAR[this.roomCharacter] || STEM_REVERB_BY_CHAR.natural;
    const rawNum = Number(reverbMix);
    const mix = Number.isFinite(rawNum)
      ? Math.max(0, Math.min(1, rawNum))
      : (charProf[key] ?? 0.24);
    this.instrumentReverbMix[key] = mix;
    if (key === "piano") this.pianoReverbMix = mix;

    if (!this.isInitialized && !this.graphBuilt) return;
    smoothSetAudioParam(this.stemReverbSends?.[key]?.gain, mix, this.rawCtx, 0.05);
    smoothSetAudioParam(this.demoReverbSends?.[key]?.gain, mix, this.rawCtx, 0.05);
    this.syncReverbReturnState();
  }

  setAllInstrumentReverbs(reverbMap = null) {
    const src = (reverbMap && typeof reverbMap === "object")
      ? reverbMap
      : (STEM_REVERB_BY_CHAR[this.roomCharacter] || STEM_REVERB_BY_CHAR.natural);
    Object.keys(SAMPLED_STEM_CONFIG).forEach(stemKey => {
      if (Object.prototype.hasOwnProperty.call(src, stemKey)) {
        this.setInstrumentReverb(stemKey, src[stemKey]);
      }
    });
  }

  setPianoSoundProfile(character = "natural", reverbMixOrMap = null, tone = this.pianoTone) {
    const charKey = Object.prototype.hasOwnProperty.call(ROOM_DAMP_HZ, character)
      ? character
      : "natural";
    this.pianoTone = Object.prototype.hasOwnProperty.call(PIANO_TONE_PROFILES, tone) ? tone : "focus";
    const prof = this.getActivePianoProfile();
    const presetMap = STEM_REVERB_BY_CHAR[charKey] || STEM_REVERB_BY_CHAR.natural;
    this.roomCharacter = charKey;

    if (reverbMixOrMap && typeof reverbMixOrMap === "object") {
      Object.keys(SAMPLED_STEM_CONFIG).forEach(stemKey => {
        const val = Number(reverbMixOrMap[stemKey]);
        this.instrumentReverbMix[stemKey] = Number.isFinite(val)
          ? Math.max(0, Math.min(1, val))
          : presetMap[stemKey];
      });
      this.pianoReverbMix = this.instrumentReverbMix.piano;
    } else if (reverbMixOrMap !== null && reverbMixOrMap !== undefined && Number.isFinite(Number(reverbMixOrMap))) {
      const pianoMix = Math.max(0, Math.min(1, Number(reverbMixOrMap)));
      this.instrumentReverbMix.piano = pianoMix;
      this.pianoReverbMix = pianoMix;
    } else {
      Object.keys(SAMPLED_STEM_CONFIG).forEach(stemKey => {
        this.instrumentReverbMix[stemKey] = presetMap[stemKey];
      });
      this.pianoReverbMix = this.instrumentReverbMix.piano;
    }

    if (!this.isInitialized && !this.graphBuilt) return;
    this.setAllInstrumentReverbs(this.instrumentReverbMix);
    smoothSetAudioParam(this.pianoToneFilter?.frequency, prof.filterHz, this.rawCtx, 0.04);
    smoothSetAudioParam(this.demoPianoToneFilter?.frequency, prof.filterHz, this.rawCtx, 0.04);
    smoothSetAudioParam(this.pianoReverbDamp?.frequency, ROOM_DAMP_HZ[charKey], this.rawCtx, 0.04);
    if (this.pianoFallbackSynth) {
      this.pianoFallbackSynth.release = prof.releaseSec + 0.35;
    }
  }

  setDroneIntervalMix(padLevel = 0.60, toneLevel = 1.00) {
    const padNum = Number(padLevel);
    const toneNum = Number(toneLevel);
    if (Number.isFinite(padNum)) this.dronePadGainScale = Math.max(0, Math.min(1, padNum));
    if (Number.isFinite(toneNum)) this.droneToneGainScale = Math.max(0, Math.min(1, toneNum));
  }

  /** trims: optionaler Lautheitsausgleich je Instrument, wenn sie einzeln spielen (js/instrument-mix.js) */
  setMixerGains(levels, trims = null) {
    if (!levels) return;
    this.stemTrims = trims || {};
    Object.keys(SAMPLED_STEM_CONFIG).forEach(stemKey => {
      const rawLevel = levels[stemKey];
      const level = Number.isFinite(rawLevel) ? Math.max(0, Math.min(1, rawLevel)) : (stemKey === "voice" ? 0 : undefined);
      if (Number.isFinite(level)) {
        this.stemLevels[stemKey] = level;
        const gainNode = this[`${stemKey}Gain`];
        if ((this.isInitialized || this.graphBuilt) && gainNode?.gain) {
          smoothSetAudioParam(gainNode.gain, level * this.stemGainMultipliers[stemKey] * (this.stemTrims[stemKey] ?? 1), this.rawCtx, 0.04);
        }
        // Wird ein noch nicht fertig geladener Stem aufgedreht, sofort bevorzugt decodieren
        if (level > 0.005) {
          this.markStemUsed(stemKey);
          if (this.graphBuilt && !this.sampledStems[stemKey]) {
            this.prioritizeStemDecode(stemKey);
          }
        }
      }
    });
    if (this.isInitialized || this.graphBuilt) {
      this.updateMultiStemCompensation(0.045);
    }
  }

  stopNoiseEntryNow(entry) {
    if (!entry || entry.stopped) return;
    entry.stopped = true;
    if (entry.autoStopTimer) {
      clearTimeout(entry.autoStopTimer);
      entry.autoStopTimer = null;
    }
    try {
      smoothSetAudioParam(entry.fadeGain?.gain, 0, this.rawCtx, 0.025);
      setTimeout(() => {
        try { entry.src?.stop?.(); } catch (_) {}
        [entry.src, entry.hpFilter, entry.lpFilter, entry.eqFilter, entry.fadeGain].forEach(n => {
          try { n?.disconnect?.(); } catch (_) {}
        });
      }, 90);
    } catch (_) {}
  }

  stopBreathEntryNow(entry) {
    const v = entry?.breathVoice;
    if (!v || v.stopped) return;
    v.stopped = true;
    if (v.cleanupTimer) {
      clearTimeout(v.cleanupTimer);
      v.cleanupTimer = null;
    }
    try {
      smoothSetAudioParam(v.envGain?.gain, 0, v.rawCtx, 0.035);
      setTimeout(() => {
        v.stopNodes.forEach(osc => { safeStopAudioNode(osc); });
        v.cleanupNodes.forEach(node => { safeDisconnectAudioNode(node); });
      }, 95);
    } catch (_) {}
  }

  stopPlayback() {
    this.playbackId++;
    this.activeTimers.forEach(timer => clearTimeout(timer));
    this.activeTimers = [];
    this.cancelPendingPercussion("playback", this.rawCtx?.currentTime);

    if (this.activeNoiseSession?.autoStopTimer) {
      clearTimeout(this.activeNoiseSession.autoStopTimer);
    }
    this.activeNoiseSession = null;
    if (this.activeStudioMixSession) {
      this.stopStudioMixSession?.(this.activeStudioMixSession);
    }

    this.activeDemoNodes.forEach(entry => {
      try {
        if (entry.studioMixSession) {
          this.stopStudioMixSession?.(entry);
          return;
        }
        if (entry.soundstageBus) {
          this.stopSoundstageBusEntry?.(entry);
          return;
        }
        if (entry.noise) {
          this.stopNoiseEntryNow(entry);
          return;
        }
        if (entry.breathVoice) {
          this.stopBreathEntryNow(entry);
          return;
        }
        if (entry.customDemo) {
          entry.stop?.();
          return;
        }
        if (entry.demoSampler) {
          entry.demoSampler.releaseAll?.();
          if (entry.stopChain) entry.stopChain();
          return;
        }
        if (entry.nativeSynth) {
          // Knacksfrei ausblenden statt hartem .dispose()!
          entry.nativeSynth.releaseAll();
          setTimeout(() => {
            try { entry.gain?.disconnect?.(); } catch (_) {}
            try { entry.filter?.disconnect?.(); } catch (_) {}
          }, 120);
          return;
        }
      } catch (_) {}
    });
    this.activeDemoNodes = [];
    this.syncReverbReturnState();

    if (!this.isInitialized) return;
    [this.piano, this.guitar, this.strings, this.brass, this.voice, this.bass].forEach(inst => {
      if (!inst) return;
      if (typeof inst.releaseAll === "function") inst.releaseAll();
      else inst.triggerRelease?.();
    });
    Object.values(this.demoSamplers).forEach(sampler => sampler?.releaseAll?.());
    // Das lokale Polyphonie-Limit kann vorgeplante Stimmen bereits aus activeVoices
    // entfernt haben. Global bleiben sie bis onended erreichbar.
    this.globalVoices.forEach(voice => voice.retire?.(0.038));
  }


  /**
   * Hörvergleich: immer dieselben Flügelaufnahmen (mf), direkt über den Master.
   * Audiozeiten einschließlich Ausklang oder null, wenn der Dreiklang nicht spielbar ist.
   */
  playReferencePianoTriad(midis) {
    if (!this.isInitialized || !this.masterGain || !this.rawCtx || this.rawCtx.state === "closed"
        || !this.demoPianoBufferMap || !Array.isArray(midis) || midis.length !== 3
        || ![...midis].every(Number.isInteger) || new Set(midis).size !== 3) return null;

    // Die vorhandenen AudioBuffer teilen, aber keine Mixer-, Hall- oder Klangprofile übernehmen.
    const piano = new EarLabSampledInstrument(this.demoPianoBufferMap, this.masterGain, {
      rawCtx: this.rawCtx, attackSec: 0.0045, releaseSec: 0.42,
      onVoiceStart: voice => this.registerVoice(voice),
      onVoiceEnd: voice => this.unregisterVoice(voice)
    });
    // Das Klavier enthält jeden Ganzton ab C. Bei fehlender Aufnahme darf der
    // Sampler nicht unbemerkt auf einen anderen Nachbarton ausweichen.
    if (!midis.every(m => piano.findClosestSample(m)?.midi === m - m % 2)) return null;
    const at = this.getAudioTime() + this.getScheduleLookaheadSec();
    piano.triggerAttackRelease(midis, 1.2, at, 0.43, { humanize: false });
    const voices = piano.activeVoices;
    if (voices.length !== 3) {
      piano.releaseAll();
      return null;
    }
    return { startAt: voices[0].startAt, endAt: Math.max(...voices.map(v => v.fadeOutEnd)) };
  }

  /**
   * Hörvergleich (Intervalle): immer dieselben Flügelaufnahmen (mf), nacheinander direkt über den Master.
   * Audiozeiten einschließlich Ausklang oder null, wenn das Intervall nicht spielbar ist.
   */
  playReferencePianoInterval(midis) {
    if (!this.isInitialized || !this.masterGain || !this.rawCtx || this.rawCtx.state === "closed"
        || !this.demoPianoBufferMap || !Array.isArray(midis) || midis.length !== 2
        || ![...midis].every(Number.isInteger) || midis[0] === midis[1]) return null;

    const piano = new EarLabSampledInstrument(this.demoPianoBufferMap, this.masterGain, {
      rawCtx: this.rawCtx, attackSec: 0.0045, releaseSec: 0.42,
      onVoiceStart: voice => this.registerVoice(voice),
      onVoiceEnd: voice => this.unregisterVoice(voice)
    });
    if (!midis.every(m => piano.findClosestSample(m)?.midi === m - m % 2)) return null;
    const at = this.getAudioTime() + this.getScheduleLookaheadSec();
    piano.triggerAttackRelease([midis[0]], 0.62, at, 0.43, { humanize: false });
    piano.triggerAttackRelease([midis[1]], 0.95, at + 0.65, 0.43, { humanize: false });
    const voices = piano.activeVoices;
    if (voices.length !== 2) {
      piano.releaseAll();
      return null;
    }
    return { startAt: voices[0].startAt, endAt: Math.max(...voices.map(v => v.fadeOutEnd)) };
  }

  /**
   * Spielt exakte Frequenzen in Hz mit wählbarer Wellenform über den Master-Bus ab
   * (z. B. für Wellenform-, Schwebungs- und Stimmungs-Experimente im Wissensbereich).
   */
  playFrequencies(freqs, durationSec = 1.6, oscType = "sine", level = 0.28, atTime = null) {
    if (!this.isInitialized || !this.masterGain || !this.rawCtx || !freqs || freqs.length === 0) return;
    const dur = Math.max(0.25, durationSec);
    const wave = oscType || "sine";
    // Psychoakustische Lautheits-Angleichung (Fletcher-Munson): obertonreiche Sägezahn-/Rechteckwellen
    // besitzen im empfindlichen 1–5-kHz-Bereich ein Vielfaches der gefühlten Lautheit einer Sinuswelle.
    const waveLoudnessScale = wave === "sawtooth"
      ? 0.28
      : (wave === "square" ? 0.24 : (wave === "triangle" ? 0.88 : 1.0));
    const filterHz = (wave === "sawtooth" || wave === "square") ? 3200 : 0;
    const voiceLevel = (level * waveLoudnessScale) / Math.sqrt(freqs.length);

    const tempGain = this.rawCtx.createGain();
    tempGain.gain.value = voiceLevel;
    tempGain.connect(this.masterGain);

    const tempSynth = new EarLabNativeSynth(this.rawCtx, tempGain, {
      oscType: wave,
      filterHz,
      attack: 0.03,
      decay: 0.15,
      sustain: 0.80,
      release: 0.28,
      baseGain: 1.0,
      onVoiceStart: (v) => this.registerVoice(v),
      onVoiceEnd: (v) => this.unregisterVoice(v)
    });

    const entry = { nativeSynth: tempSynth, gain: tempGain };
    this.activeDemoNodes.push(entry);
    const startAt = atTime ?? (this.getAudioTime() + this.getScheduleLookaheadSec());
    tempSynth.triggerAttackRelease(freqs, dur, startAt, 1.0);

    setTimeout(() => {
      safeDisconnectAudioNode(tempGain);
      this.activeDemoNodes = this.activeDemoNodes.filter(item => item !== entry);
    }, this.getDemoCleanupMs(startAt, dur + 0.65));
  }

  /**
   * Spielt eine isolierte Instrumenten- oder Gesangsklangprobe direkt über den Master-Bus ab
   * (unabhängig davon, wie die 6 Mixer-Fader der Übung gerade stehen).
   */
  playInstrumentSample(style, notes, durationSec = 1.35, arpeggioStepMs = 0, gainScale = 1.0, envOverride = null) {
    if (!this.isInitialized || !this.masterGain || !this.rawCtx || !notes || notes.length === 0) return;
    if (Number.isFinite(gainScale) && gainScale <= 0) return;

    const safeGainScale = Math.max(0.01, Math.min(1.25, Number.isFinite(gainScale) ? gainScale : 1.0));
    const articulation = envOverride?.articulation || "auto";

    // Gesampelte Instrumenten-Varianten mit maßgeschneiderter Klangformung (nutzen echte Samples!)
    const SAMPLED_STYLE_PROFILES = {
      violin:            { base: "strings", mono: true,  highpassHz: 190, peakHz: 3200, peakQ: 1.2, peakDb: 2.2, gain: 0.62, reverbSend: 0.28 },
      viola:             { base: "strings", mono: true,  lowpassHz: 2350, peakHz: 420,  peakQ: 1.2, peakDb: 2.2, gain: 0.62, reverbSend: 0.30 },
      cello:             { base: "strings", mono: true,  highpassHz: 55,  lowpassHz: 2550, peakHz: 240, peakQ: 1.1, peakDb: 1.8, gain: 0.60, reverbSend: 0.30 },
      contrabass:        { base: "strings", mono: true,  highpassHz: 42,  lowpassHz: 1350, gain: 0.56, reverbSend: 0.16 },
      "strings-sordino": { base: "strings", mono: true,  lowpassHz: 1300, peakHz: 2400, peakQ: 1.0, peakDb: -4.0, gain: 0.56, reverbSend: 0.34 },
      trumpet:           { base: "brass",   mono: true,  highpassHz: 190, peakHz: 2800, peakQ: 1.3, peakDb: 2.2, gain: 0.64, reverbSend: 0.26 },
      flugelhorn:        { base: "brass",   mono: true,  lowpassHz: 1320, peakHz: 560,  peakQ: 1.2, peakDb: 2.2, gain: 0.64, reverbSend: 0.32, attackSec: 0.032 },
      horn:              { base: "brass",   mono: true,  lowpassHz: 1550, peakHz: 520,  peakQ: 1.2, peakDb: 2.0, gain: 0.62, reverbSend: 0.36, attackSec: 0.036 },
      trombone:          { base: "brass",   mono: true,  highpassHz: 68,  lowpassHz: 2150, gain: 0.62, reverbSend: 0.28 },
      tuba:              { base: "brass",   mono: true,  highpassHz: 38,  lowpassHz: 760,  gain: 0.54, reverbSend: 0.18 },
      "brass-mute":      { base: "brass",   mono: true,  highpassHz: 760, peakHz: 2350, peakQ: 2.4, peakDb: 5.5, lowpassHz: 4400, gain: 0.58, reverbSend: 0.24 },
      "brass-wah":       { base: "brass",   mono: true,  wah: true, gain: 0.78, reverbSend: 0.24 },
      nylon:             { base: "guitar",  mono: false, lowpassHz: 2150, peakHz: 240,  peakQ: 1.1, peakDb: 2.4, gain: 0.76, reverbSend: 0.28, attackSec: 0.011 },
      "eguitar-clean":   { base: "guitar",  mono: false, highpassHz: 120, peakHz: 2700, peakQ: 1.3, peakDb: 2.6, gain: 0.74, reverbSend: 0.34 },
      "eguitar-overdrive": { base: "guitar", mono: false, overdrive: true, highpassHz: 110, lowpassHz: 3100, gain: 0.48, reverbSend: 0.20 },
      "sul-tasto":       { base: "guitar",  mono: false, lowpassHz: 1550, peakHz: 280,  peakQ: 1.1, peakDb: 2.6, gain: 0.78, reverbSend: 0.24, attackSec: 0.012 },
      "sul-ponticello":  { base: "guitar",  mono: false, highpassHz: 240, highshelfHz: 2400, highshelfDb: 5.0, gain: 0.70, reverbSend: 0.20 },
      "fx-dry":          { base: "guitar",  mono: false, gain: 0.76, reverbSend: 0.0 },
      "fx-reverb":       { base: "guitar",  mono: false, gain: 0.68, reverbSend: 0.74, opensReverb: true },
      "fx-delay":        { base: "guitar",  mono: false, delay: true, gain: 0.68, reverbSend: 0.16 },
      // Spieltechniken im Tab (playTab), vom Nutzer nach Hörprobe gewählt
      "guitar-palm":     { base: "guitar",  mono: false, lowpassHz: 420, lowpassQ: 0.7, peakHz: 130, peakQ: 1, peakDb: 6, gain: 0.82, reverbSend: 0.28 },
      "guitar-muted":    { base: "guitar",  mono: false, highpassHz: 300, lowpassHz: 2200, lowpassQ: 0.7, samplesOnly: true, gain: 0.82, reverbSend: 0.28 },
      "guitar-muted-one": { base: "guitar", mono: false, highpassHz: 300, lowpassHz: 2200, lowpassQ: 0.7, samplesOnly: true, gain: 1.06, reverbSend: 0.14 },
      "guitar-harmonic": { base: "guitar",  mono: false, halfString: true, gain: 0.9, reverbSend: 0.28 }
    };

    let shapedProfile = SAMPLED_STYLE_PROFILES[style] || null;
    const baseStyle = shapedProfile ? shapedProfile.base : style;
    const demoSampler = this.demoSamplers[baseStyle] || (baseStyle === "piano" ? this.demoPiano : null);
    const stemKey = Object.keys(SAMPLED_STEM_CONFIG).find(k => SAMPLED_STEM_CONFIG[k].demoStyle === baseStyle);
    if (!demoSampler) {
      if (stemKey) this.prioritizeStemDecode(stemKey);
      // Der Ersatzklang gäbe dem abgedämpften Schlag eine klare Tonhöhe – daher kurzer, ungestimmter perkussiver Impuls
      if (shapedProfile?.samplesOnly) {
        this.playMutedPercussiveFallback(shapedProfile, notes.length, durationSec, arpeggioStepMs, safeGainScale, envOverride);
        return;
      }
    }

    if (demoSampler) {
      if (shapedProfile?.halfString) {
        // Flageolett am 12. Bund: Es klingt die Leersaite, eine Oktave unter dem hörbaren Ton
        const openMidi = EarLabSampledInstrument.noteToMidi(notes[0]) - 12;
        notes = [midiToNote(openMidi)];
        shapedProfile = { ...shapedProfile, halfPeriodSec: 0.5 / EarLabSampledInstrument.midiToFreq(openMidi) };
      }
      const isSeq = arpeggioStepMs > 0 && notes.length > 1;
      const stepSec = Math.max(0.012, arpeggioStepMs / 1000);
      const stepDur = Math.max(Number.isFinite(envOverride?.minDurSec) ? envOverride.minDurSec : 0.18, durationSec);
      const nowAt = this.getAudioTime();
      const leadAt = this.getScheduleLookaheadSec();
      const reqAt = Number.isFinite(envOverride?.atTime) ? envOverride.atTime : (nowAt + leadAt);
      const baseAt = Math.max(nowAt + 0.018, reqAt > nowAt + 30 ? (nowAt + leadAt) : reqAt);

      // Spezial-Artikulation: Streicher-Tremolo (schnelle, spannungsgeladene Bogenwechsel)
      if (articulation === "tremolo") {
        const tremStepSec = 0.088;
        const hits = Math.max(10, Math.min(20, Math.round(stepDur / tremStepSec)));
        const chain = shapedProfile ? this.createSampledDemoChain(shapedProfile, baseAt, hits * tremStepSec + 0.4, safeGainScale) : null;
        const entry = { demoSampler, stopChain: chain?.stopChain || null };
        this.activeDemoNodes.push(entry);
        const tremNotes = [...new Set(notes)];
        const velBase = Math.min(0.72, 0.78 / Math.sqrt(Math.max(1, tremNotes.length))) * Math.min(1, safeGainScale);
        for (let i = 0; i < hits; i++) {
          const tHit = baseAt + i * tremStepSec;
          const dyn = velBase * (i % 2 === 0 ? 1.0 : 0.84);
          demoSampler.triggerAttackRelease(tremNotes, tremStepSec * 0.95, tHit, dyn, {
            ...(envOverride || {}),
            attackSec: 0.014,
            releaseSec: 0.075,
            legatoGroup: "chord",
            outputNode: chain?.input || envOverride?.outputNode
          });
        }
        setTimeout(() => {
          chain?.stopChain?.();
          this.activeDemoNodes = this.activeDemoNodes.filter(item => item !== entry);
        }, this.getDemoCleanupMs(baseAt, hits * tremStepSec + 0.85));
        return;
      }

      const defaultMono = shapedProfile
        ? Boolean(shapedProfile.mono)
        : ["strings", "brass", "choir", "ebass"].includes(baseStyle);
      const isStaccato = articulation === "staccato" || articulation === "spiccato";
      const isMonoLegato = isSeq && !isStaccato && (
        articulation === "legato" ||
        (articulation === "auto" && defaultMono && arpeggioStepMs >= 90)
      );

      const samplerNotes = isSeq ? notes : [...new Set(notes)];
      const totalWindowSec = isSeq
        ? ((samplerNotes.length - 1) * arpeggioStepMs) / 1000 + stepDur
        : stepDur;

      // Sauberes Headroom-Scaling: überlappende Arpeggios / Strums / Akkorde verzerren nie
      let baseVel;
      if (isMonoLegato || isStaccato) {
        baseVel = 0.84;
      } else if (isSeq) {
        baseVel = Math.min(0.86, 1.02 / Math.sqrt(Math.min(samplerNotes.length, 4.5)));
      } else {
        baseVel = Math.min(0.88, 0.96 / Math.sqrt(Math.max(1, samplerNotes.length)));
      }
      const vel = Math.min(0.95, baseVel * Math.min(1, safeGainScale));

      const chain = shapedProfile
        ? this.createSampledDemoChain(shapedProfile, baseAt, totalWindowSec + 0.8, safeGainScale)
        : null;
      const baseEnv = {
        ...(envOverride || {}),
        ...(shapedProfile?.attackSec && !Number.isFinite(envOverride?.attackSec) ? { attackSec: shapedProfile.attackSec } : {}),
        ...(chain ? { outputNode: chain.input } : {})
      };
      if (!chain && safeGainScale > 1) {
        baseEnv.gainMult = (Number.isFinite(envOverride?.gainMult) ? envOverride.gainMult : 1) * safeGainScale;
      }

      const opensReverb = Boolean(shapedProfile?.opensReverb);
      const entry = { demoSampler, stopChain: chain?.stopChain || null, opensReverb };
      this.activeDemoNodes.push(entry);
      if (opensReverb) this.syncReverbReturnState();

      // Nur musikalische Beispiele. Zeit, Hüllkurve und Effekte der
      // Spieltechnik-, Vergleichs- und Referenzklänge bleiben unverändert.
      const phraseDemo = EXPRESSIVE_PLAYBACK && !isStaccato && (articulation === "auto" || isMonoLegato)
        && !style.startsWith("fx-") && !style.startsWith("guitar-")
        && !shapedProfile?.wah && (!isSeq || arpeggioStepMs >= 90)
        && (!envOverride || envOverride.phrase || (!Number.isFinite(envOverride.atTime)
          && !envOverride.pitch && !envOverride.attackSec && !envOverride.releaseSec && envOverride.phrase !== false));
      const demoEnv = (env, index, at, duration) => {
        if (!phraseDemo) return env;
        const phrase = envOverride?.phrase || (isSeq ? sequencePhrasing("example", index, samplerNotes.length) : null);
        const plan = planStepPhrasing("interval", duration, { phrase });
        return phraseEnvelope(demoSampler, stemKey, plan, env, at, duration, vel);
      };

      if (isSeq) {
        samplerNotes.forEach((n, idx) => {
          const isLast = idx === samplerNotes.length - 1;
          const tNote = baseAt + idx * stepSec;
          let noteDur = stepDur;
          const noteEnv = { ...baseEnv };
          if (isStaccato) {
            noteDur = Math.min(0.16, stepSec * 0.45);
            noteEnv.releaseSec = Math.min(0.085, Number.isFinite(baseEnv.releaseSec) ? baseEnv.releaseSec : 0.085);
            noteEnv.attackSec = Math.min(0.012, Number.isFinite(baseEnv.attackSec) ? baseEnv.attackSec : 0.012);
          } else if (isMonoLegato) {
            // Echtes Legato ohne matschige Überlappung: jeder Ton endet weich am Übergang zum nächsten
            noteDur = isLast ? Math.max(stepDur * 0.9, stepSec * 1.65) : Math.max(0.14, stepSec * 1.04);
            noteEnv.legatoGroup = "melody";
            if (!isLast) {
              noteEnv.releaseSec = Math.min(0.16, stepSec * 0.42);
            }
          }
          demoSampler.triggerAttackRelease(n, noteDur, tNote, vel, demoEnv(noteEnv, idx, tNote, noteDur));
        });
      } else {
        demoSampler.triggerAttackRelease(samplerNotes, stepDur, baseAt, vel, demoEnv(baseEnv, 0, baseAt, stepDur));
      }

      setTimeout(() => {
        chain?.stopChain?.();
        this.activeDemoNodes = this.activeDemoNodes.filter(item => item !== entry);
        if (opensReverb) this.syncReverbReturnState();
      }, this.getDemoCleanupMs(baseAt, totalWindowSec + (opensReverb ? DEMO_REVERB_TAIL_SEC : 1.15)));
      return;
    }

    // Spezialisierte WebAudio-Klangfarben (Holzbläser, Harfe, Cembalo, Orgel, Rhodes, Hammond, Akkordeon, 808, FM, ...)
    if (this.playExpressiveSynthDemo(style, notes, durationSec, arpeggioStepMs, safeGainScale, envOverride)) {
      return;
    }

    // Fallback-Synth (wenn ein Sample-Pack noch decodiert)
    const PRESETS = {
      strings:     { osc: "sawtooth", filter: 1850, detune: 5, attack: 0.18, decay: 0.28, sustain: 0.78, release: 0.52, gain: 0.22, mono: true },
      brass:       { osc: "sawtooth", filter: 1950, detune: 3, attack: 0.048, decay: 0.20, sustain: 0.72, release: 0.30, gain: 0.20, mono: true },
      piano:       { osc: "triangle", filter: 3200, detune: 0, attack: 0.006, decay: 1.15, sustain: 0.24, release: 0.65, gain: 0.30, mono: false },
      guitar:      { osc: "triangle", filter: 2500, detune: 0, attack: 0.008, decay: 0.80, sustain: 0.15, release: 0.48, gain: 0.30, mono: false },
      ebass:       { osc: "sawtooth", filter: 480,  detune: 0, attack: 0.01,  decay: 0.45, sustain: 0.42, release: 0.24, gain: 0.32, mono: true },
      choir:       { osc: "triangle", filter: 1850, detune: 4, attack: 0.14,  decay: 0.22, sustain: 0.80, release: 0.48, gain: 0.24, mono: true }
    };

    const cfg = PRESETS[baseStyle] || PRESETS.piano;
    const isSeq = arpeggioStepMs > 0 && notes.length > 1;
    const stepSec = Math.max(0.015, arpeggioStepMs / 1000);
    const stepDur = Math.max(0.18, durationSec);
    const totalWindowSec = isSeq ? ((notes.length - 1) * arpeggioStepMs) / 1000 + stepDur : stepDur;
    const isMonoLegato = isSeq && (articulation === "legato" || (articulation === "auto" && cfg.mono && arpeggioStepMs >= 90));

    const tempGain = this.rawCtx.createGain();
    tempGain.gain.value = safeGainScale * (isSeq && !isMonoLegato ? (1 / Math.sqrt(Math.min(notes.length, 4))) : 1);
    tempGain.connect(this.masterGain);

    const tempSynth = new EarLabNativeSynth(this.rawCtx, tempGain, {
      oscType: cfg.osc,
      filterHz: cfg.filter,
      detuneSpread: cfg.detune,
      attack: Number.isFinite(envOverride?.attackSec) ? envOverride.attackSec : cfg.attack,
      decay: cfg.decay,
      sustain: cfg.sustain,
      release: Number.isFinite(envOverride?.releaseSec) ? envOverride.releaseSec : cfg.release,
      baseGain: cfg.gain,
      monophonic: isMonoLegato,
      onVoiceStart: (v) => this.registerVoice(v),
      onVoiceEnd: (v) => this.unregisterVoice(v)
    });

    const entry = { nativeSynth: tempSynth, gain: tempGain };
    this.activeDemoNodes.push(entry);

    const nowAt = this.getAudioTime();
    const leadAt = this.getScheduleLookaheadSec();
    const reqAt = Number.isFinite(envOverride?.atTime) ? envOverride.atTime : (nowAt + leadAt);
    const baseAt = Math.max(nowAt + 0.018, reqAt > nowAt + 30 ? (nowAt + leadAt) : reqAt);
    if (isSeq) {
      notes.forEach((n, idx) => {
        const isLast = idx === notes.length - 1;
        const d = isMonoLegato ? (isLast ? Math.max(stepDur * 0.85, stepSec * 1.5) : Math.max(0.14, stepSec * 1.02)) : stepDur;
        tempSynth.triggerAttackRelease([n], d, baseAt + idx * stepSec, 0.92, {
          ...(envOverride || {}),
          ...(isMonoLegato ? { legatoGroup: "melody" } : {})
        });
      });
    } else {
      tempSynth.triggerAttackRelease(notes, stepDur, baseAt, 0.92, envOverride);
    }

    setTimeout(() => {
      safeDisconnectAudioNode(tempGain);
      this.activeDemoNodes = this.activeDemoNodes.filter(item => item !== entry);
    }, this.getDemoCleanupMs(baseAt, totalWindowSec + 0.95));
  }

  /**
   * Kurzer, ungestimmter perkussiver Ersatzimpuls für abgedämpfte Saitenschläge (guitar-muted / guitar-muted-one),
   * solange die Gitarren-Samples noch nicht decodiert oder offline nicht verfügbar sind.
   */
  playMutedPercussiveFallback(shapedProfile, hitCount = 1, durationSec = 0.048, arpeggioStepMs = 0, safeGainScale = 1, envOverride = null) {
    const rawCtx = this.rawCtx;
    if (!rawCtx || !this.masterGain || typeof rawCtx.createBufferSource !== "function" || typeof rawCtx.createGain !== "function") {
      return;
    }
    const noiseBuf = this.getBreathNoiseBuffer();
    if (!noiseBuf) return;

    const count = Math.max(1, Number(hitCount) || 1);
    const isSeq = arpeggioStepMs > 0 && count > 1;
    const hits = isSeq ? count : 1;
    const stepSec = Math.max(0.012, arpeggioStepMs / 1000);
    const decaySec = Math.min(0.068, Math.max(0.032, Number(durationSec) || 0.048));
    const nowAt = this.getAudioTime();
    const leadAt = this.getScheduleLookaheadSec();
    const reqAt = Number.isFinite(envOverride?.atTime) ? envOverride.atTime : (nowAt + leadAt);
    const baseAt = Math.max(nowAt + 0.018, reqAt > nowAt + 30 ? (nowAt + leadAt) : reqAt);
    const peak = Math.min(0.48, Math.max(0.05, 0.34 * (shapedProfile?.gain || 0.85) * safeGainScale));
    const revAmt = Math.max(0, Math.min(0.35, (shapedProfile?.reverbSend ?? 0.2) * 0.6));

    const sources = [];
    const nodes = [];
    let cleaned = false;
    let cleanupTimer = null;
    const cleanup = (stopSources) => {
      if (cleaned) return;
      cleaned = true;
      if (cleanupTimer !== null) {
        clearTimeout(cleanupTimer);
        cleanupTimer = null;
      }
      if (stopSources) {
        sources.forEach(src => safeStopAudioNode(src));
      }
      sources.forEach(src => safeDisconnectAudioNode(src));
      nodes.forEach(node => safeDisconnectAudioNode(node));
      this.activeDemoNodes = this.activeDemoNodes.filter(item => item !== entry);
    };

    const entry = {
      customDemo: true,
      stop: () => cleanup(true)
    };
    this.activeDemoNodes.push(entry);

    const maxOffset = Math.max(0.05, (Number(noiseBuf.duration) || 1) - decaySec - 0.05);
    for (let i = 0; i < hits; i++) {
      const tHit = baseAt + i * stepSec;
      const src = rawCtx.createBufferSource();
      src.buffer = noiseBuf;

      const filter = typeof rawCtx.createBiquadFilter === "function" ? rawCtx.createBiquadFilter() : null;
      if (filter) {
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(1050, tHit);
        filter.Q.setValueAtTime(1.3, tHit);
      }

      const env = rawCtx.createGain();
      env.gain.setValueAtTime(0.0001, tHit);
      env.gain.linearRampToValueAtTime(peak, tHit + 0.003);
      env.gain.exponentialRampToValueAtTime(0.0001, tHit + decaySec);

      if (filter) {
        src.connect(filter);
        filter.connect(env);
        nodes.push(filter);
      } else {
        src.connect(env);
      }
      env.connect(this.masterGain);
      nodes.push(env);

      if (this.pianoReverbDamp && revAmt > 0.001) {
        const revGain = rawCtx.createGain();
        revGain.gain.setValueAtTime(revAmt, tHit);
        env.connect(revGain);
        revGain.connect(this.pianoReverbDamp);
        nodes.push(revGain);
      }

      const offset = ((i * 0.13 + (nowAt % 1) + 1) % maxOffset);
      try {
        src.start(tHit, offset, decaySec + 0.02);
      } catch (_) {
        try { src.start(tHit); } catch (_e) {}
        safeStopAudioNode(src, tHit + decaySec + 0.02);
      }
      sources.push(src);
    }

    const totalWindowSec = (hits - 1) * stepSec + decaySec;
    cleanupTimer = setTimeout(() => cleanup(false), Math.max(120, this.getDemoCleanupMs(baseAt, totalWindowSec + 0.25)));
  }

  /**
   * Spielt eine weiche Streicher-Grundtonfläche ab und lässt nach definierter Verzögerung
   * den gesuchten Intervallton auf dem Klavier darüber erklingen.
   */
  playDroneIntervalCue(padNotes, pianoNotes, options = {}) {
    if (!this.isInitialized || !Array.isArray(padNotes) || padNotes.length === 0) return;
    const currentId = this.playbackId;
    const padDurSec = Math.max(1.0, Number(options.padDurSec) || 2.8);
    const delayMs = Math.max(0, Math.round(Number(options.delayMs ?? 1100)));
    const pianoDurSec = Math.max(0.35, Number(options.pianoDurSec) || 1.35);
    const padGainScale = Number.isFinite(options.padGainScale) ? options.padGainScale : this.dronePadGainScale;
    const pianoGainScale = Number.isFinite(options.pianoGainScale) ? options.pianoGainScale : this.droneToneGainScale;

    this.playInstrumentSample("strings", padNotes, padDurSec, 0, padGainScale, {
      attackSec: 0.14,
      releaseSec: 0.85
    });

    if (Array.isArray(pianoNotes) && pianoNotes.length > 0) {
      this.registerTimer(() => {
        if (!this.isInitialized || this.playbackId !== currentId) return;
        options.onTargetStart?.();
        this.playInstrumentSample("piano", pianoNotes, pianoDurSec, 0, pianoGainScale);
      }, delayMs);
    }
  }

  /**
   * Intonations-Trainer (js/intonation.js): Bezugsklang (Bordun bzw. Akkord) und Zielton als
   * exakte Frequenzen. Bewusst ohne Chorus-Verstimmung (detuneSpread 0), Vibrato und Samples,
   * damit Abweichungen ab 5 Cent als Schwebung hörbar bleiben. Obertonreicher, gefilterter
   * Sägezahn, weil die Schwebungen bei Quinten & Terzen zwischen den Obertönen entstehen.
   */
  playIntonationCue(options = {}) {
    if (!this.isInitialized || !this.masterGain || !this.rawCtx) return;
    const refFreqs = (Array.isArray(options.refFreqs) ? options.refFreqs : [])
      .filter(f => Number.isFinite(f) && f > 20 && f < 5000);
    const targetHz = Number(options.targetHz);
    const hasTarget = Number.isFinite(targetHz) && targetHz > 20 && targetHz < 5000;
    if (refFreqs.length === 0 && !hasTarget) return;

    const startAt = this.getAudioTime() + this.getScheduleLookaheadSec();
    const refDurSec = Math.max(0.6, Math.min(8, Number(options.refDurSec) || 3.2));
    const targetDelaySec = Math.max(0, Math.min(4, Number(options.targetDelaySec) || 0));
    const targetDurSec = Math.max(0.4, Math.min(6, Number(options.targetDurSec) || 2.0));
    const voiceHooks = {
      onVoiceStart: (v) => this.registerVoice(v),
      onVoiceEnd: (v) => this.unregisterVoice(v)
    };
    const addSynth = (freqs, when, durSec, synthOpts) => {
      const outGain = this.rawCtx.createGain();
      outGain.gain.value = 1;
      outGain.connect(this.masterGain);
      const synth = new EarLabNativeSynth(this.rawCtx, outGain, {
        oscType: "sawtooth",
        detuneSpread: 0,
        maxPolyphony: 6,
        ...synthOpts,
        ...voiceHooks
      });
      const entry = { nativeSynth: synth, gain: outGain };
      this.activeDemoNodes.push(entry);
      synth.triggerAttackRelease(freqs, durSec, when, 1.0);
      const cleanupMs = Math.round((when - this.getAudioTime() + durSec + (synthOpts.release || 0.5) + 0.5) * 1000);
      setTimeout(() => {
        safeDisconnectAudioNode(outGain);
        this.activeDemoNodes = this.activeDemoNodes.filter(item => item !== entry);
      }, Math.max(400, cleanupMs));
    };

    if (refFreqs.length > 0) {
      // Bordun/Akkord: weicher Einsatz, dunkler gefiltert, leiser als der Zielton
      addSynth(refFreqs, startAt, refDurSec, {
        filterHz: 1500, attack: 0.22, decay: 0.3, sustain: 0.9, release: 0.55, baseGain: 0.12
      });
    }
    if (hasTarget) {
      addSynth([targetHz], startAt + targetDelaySec, targetDurSec, {
        filterHz: 2600, attack: 0.07, decay: 0.2, sustain: 0.88, release: 0.4, baseGain: 0.085
      });
    }
  }

  /**
   * Spielt eine weiche Streicher-Fläche auf dem Bezugsgrundton (z. B. unter Modi-Übungen).
   */
  playRootPad(padNotes, durSec, options = {}) {
    if (!this.isInitialized || !Array.isArray(padNotes) || padNotes.length === 0) return;
    const gainScale = Number.isFinite(options.gainScale) ? options.gainScale : this.dronePadGainScale * 0.75;
    this.playInstrumentSample("strings", padNotes, Math.max(1.0, Number(durSec) || 3), 0, gainScale, {
      attackSec: 0.3,
      releaseSec: 1.0
    });
  }

  getActiveChordStems() {
    return ["piano", "guitar", "strings", "brass", "voice"].filter(k => (this.stemLevels[k] || 0) > 0.005);
  }

  getVoiceDictationMixStatus() {
    if (this.getActiveChordStems().length) return "ready";
    return this.stemLevels.bass > 0.005 ? "needs-chord-stem" : "muted";
  }

  /**
   * Spielt einen Schritt ausschließlich über die aktuell im Mixer aktiven Kanäle (> 0 %) ab.
   * Stumme Spuren erzeugen keine AudioNodes und verbrauchen 0 % CPU.
   */
  playStep(notes, durationSec = 1.2, bassNote = null, _mode = "cadence", timingOpts = null) {
    if (!this.isInitialized || !this.rawCtx) return;
    if ((this.rawCtx.state === "suspended" || this.rawCtx.state === "interrupted") && typeof this.rawCtx.resume === "function") {
      try { Promise.resolve(this.rawCtx.resume()).catch(() => {}); } catch (_) {}
    }

    const now = this.rawCtx.currentTime || 0;
    const lead = this.getScheduleLookaheadSec();
    const rawRequested = Number.isFinite(timingOpts?.atTime) ? timingOpts.atTime : (now + lead);
    // Schutz gegen Uhr-Mismatch (z. B. Fallback-Date.now() vor Context-Start)
    const safeRequested = rawRequested > now + 30 ? (now + lead) : rawRequested;
    const phrasing = planStepPhrasing(_mode, durationSec, timingOpts);
    const at = Math.max(now + 0.018, safeRequested + (phrasing?.delay || 0));
    const velScale = Number.isFinite(timingOpts?.velocity) ? Math.max(0.08, Math.min(1, timingOpts.velocity)) : 1;
    const minDur = timingOpts?.staccato === true ? 0.06 : timingOpts ? 0.14 : 0.2;
    const dur = Math.max(minDur, durationSec * (phrasing?.gate ?? 1));
    const hasNotes = Array.isArray(notes) && notes.length > 0;
    const exactVoices = timingOpts?.exactVoices === true;
    const hasBass = Boolean(bassNote && this.bass && (this.stemLevels.bass || 0) > 0.005);
    const uniqNotes = hasNotes ? [...new Set(notes)] : [];
    // Bei Diktaten muss der notierte Bass auch ohne Bassspur und Klavier erklingen.
    if (exactVoices && !hasBass && bassNote && !uniqNotes.includes(bassNote)) uniqNotes.unshift(bassNote);
    // level macht nur leiser: Die Anschlagsfarbe (velocity) bleibt, etwa für eine Begleitung unter der Melodie
    const level = Number.isFinite(timingOpts?.level) ? Math.max(0.05, Math.min(1.5, timingOpts.level)) : 1;
    const chordVel = (uniqNotes.length > 0 ? Math.min(1, 1.02 / Math.sqrt(uniqNotes.length)) * velScale : velScale) * level;

    let harmonicVoices = null;
    if (_mode === "interval-harmonic" && uniqNotes.length === 2) {
      const sorted = uniqNotes.slice().sort(
        (a, b) => EarLabSampledInstrument.noteToMidi(a) - EarLabSampledInstrument.noteToMidi(b)
      );
      const onsetGapSec = phrasing ? 0.006 : 0.022;
      harmonicVoices = [
        { note: sorted[0], dur, at, vel: (phrasing ? .82 : .50) * velScale },
        { note: sorted[1], dur: Math.max(0.2, dur - onsetGapSec), at: at + onsetGapSec, vel: (phrasing ? .91 : 1) * velScale }
      ];
    }

    const legatoMode = timingOpts?.legato === false
      ? null
      : (timingOpts?.legato === "chord" || timingOpts?.legato === "melody"
          ? timingOpts.legato
          : (timingOpts?.legato === true
              ? (uniqNotes.length <= 1 ? "melody" : "chord")
              : (_mode === "cadence" && uniqNotes.length >= 2 ? "chord" : null)));
    const hasExplicitDynamic = Number.isFinite(timingOpts?.velocity);
    // Beim Artikulationsvergleich darf der Ausklang die Pause nicht überdecken; die klingende Antwort bestimmt ihn je Ton selbst.
    const releaseSec = timingOpts?.staccato === true ? 0.06 : timingOpts?.releaseSec;
    const hasExplicitRelease = Number.isFinite(releaseSec);
    const envOverride = (legatoMode || hasExplicitDynamic || hasExplicitRelease)
      ? {
          ...(hasExplicitRelease ? { releaseSec } : {}),
          ...(legatoMode ? { legatoGroup: legatoMode } : {}),
          // Ausdrücklich angegebene Spieldynamik wählt bei Instrumenten mit Velocity-Layern die Anschlagsfarbe
          ...(hasExplicitDynamic ? { dynamic: velScale } : {})
        }
      : null;

    // Nur aktive Stems (> 0,5 %) auslösen; im Mehr-Instrumenten-Zusammenspiel feiner menschlicher Ensemble-Versatz
    const activeChordStems = hasNotes ? this.getActiveChordStems() : [];
    const totalActiveStems = activeChordStems.length + (hasBass ? 1 : 0);
    // Bei rhythmischen Melodien bleibt der Ensemble-Versatz besonders straff, bei Akkorden/Kadenzen organisch
    const ensembleScale = !exactVoices && totalActiveStems >= 2
      ? (_mode === "melody-note" ? 0.35 : 1.0)
      : 0;
    const sampleEnsembleOffsetSec = (stemKey) => {
      if (ensembleScale <= 0) return 0;
      const range = SAMPLED_STEM_CONFIG[stemKey]?.ensembleRangeMs || [0, 6];
      const random = phrasing ? phraseRandom(phrasing.index, stemKey) : Math.random;
      const ms = (range[0] + triRand01(random) * (range[1] - range[0])) * ensembleScale;
      return ms / 1000;
    };

    // Ist die Bass-Spur stumm, übernimmt das Klavier den Basston als linke Hand (sonst klingen Kadenzen
    // im Standard-Mix nur in der Mittellage). Lautstärke bleibt die der Akkordtöne.
    // Spielt ein anderes Instrument allein, übernimmt es den Basston genauso.
    const bassCarrier = activeChordStems.includes("piano") ? "piano"
      : (activeChordStems.length === 1 ? activeChordStems[0] : null);
    const leftHandNote = !hasBass && !harmonicVoices && bassNote && hasNotes
      && timingOpts?.pianoBass !== false
      && bassCarrier && !uniqNotes.includes(bassNote)
      ? bassNote
      : null;

    // In Kadenzen greift die Gitarre echte Gitarren-Akkorde (eigener Griff über 4–6 Saiten, angeschlagen)
    // statt der Klavier-Lage; ohne passenden Griff spielt sie die übergebenen Töne
    // Beim Instrumentenwechsel bleiben Lage, Stimmen und Bass der Aufgabe auch im Vergleich erhalten.
    const rotating = typeof INSTRUMENT_ROTATION_TRIMS !== "undefined" && this.stemTrims === INSTRUMENT_ROTATION_TRIMS;
    const guitarVoicing = !rotating && !harmonicVoices && _mode === "cadence" && timingOpts?.guitarVoicing !== false
      && uniqNotes.length >= 3 && activeChordStems.includes("guitar")
      ? getGuitarChordVoicing(uniqNotes, bassNote)
      : null;

    if (hasNotes) {
      activeChordStems.forEach(stemKey => {
        const inst = this[stemKey];
        if (!inst) return;
        const stemOffset = sampleEnsembleOffsetSec(stemKey);
        let env = phraseEnvelope(inst, stemKey, phrasing, envOverride, at + stemOffset, dur, timingOpts?.velocity, this);
        if (rotating) {
          env = { ...env, rotationGain: midi => rotationNoteGain(stemKey, midi, _mode, timingOpts?.phrase, dur) };
        }
        if (harmonicVoices) {
          const extra = phrasing && stemKey === "guitar" ? .006 : 0;
          harmonicVoices.forEach((v, i) => inst.triggerAttackRelease([v.note], v.dur - i * extra,
            v.at + stemOffset + i * extra, v.vel, env));
        } else if (stemKey === "guitar" && guitarVoicing) {
          const guitarVel = Math.min(1, 1.02 / Math.sqrt(guitarVoicing.length)) * velScale;
          inst.triggerAttackRelease(guitarVoicing, dur, at + stemOffset, guitarVel, env);
        } else {
          const stemNotes = stemKey === bassCarrier && leftHandNote ? [leftHandNote, ...uniqNotes] : uniqNotes;
          inst.triggerAttackRelease(stemNotes, dur, at + stemOffset, chordVel, env);
        }
      });
    }

    if (hasBass) {
      const bassOffset = sampleEnsembleOffsetSec("bass");
      const bassEnv = phraseEnvelope(this.bass, "bass", phrasing, legatoMode ? { legatoGroup: legatoMode } : null,
        at + bassOffset, dur, timingOpts?.velocity);
      this.bass.triggerAttackRelease(bassNote, dur, at + bassOffset, 0.95 * velScale, bassEnv);
    }
  }

  registerScheduledPercNode(src, gain, startAt, tag = null, extraNodes = []) {
    if (!src) return null;
    const entry = { src, gain, startAt: Number(startAt) || 0, tag, extraNodes };
    this.scheduledPercNodes.push(entry);
    return entry;
  }

  unregisterScheduledPercNode(entry) {
    if (!entry) return;
    this.scheduledPercNodes = this.scheduledPercNodes.filter(item => item !== entry);
  }

  /**
   * Bricht noch nicht gestartete, vorausgeplante Percussion-Clicks (z. B. Metronom-Lookahead) sauber ab.
   */
  cancelPendingPercussion(tag = null, afterTimeSec = null) {
    if (!Array.isArray(this.scheduledPercNodes) || this.scheduledPercNodes.length === 0) return;
    const now = this.rawCtx?.currentTime || 0;
    const cutoff = Number.isFinite(afterTimeSec) ? afterTimeSec : (now + 0.004);
    const keep = [];
    for (const entry of this.scheduledPercNodes) {
      const matchesTag = !tag || entry.tag === tag;
      if (matchesTag && entry.startAt > cutoff) {
        try { entry.src?.stop?.(now); } catch (_) {}
        try { entry.src?.disconnect?.(); } catch (_) {}
        try { entry.gain?.disconnect?.(); } catch (_) {}
        if (Array.isArray(entry.extraNodes)) {
          entry.extraNodes.forEach(n => { try { n?.disconnect?.(); } catch (_) {} });
        }
      } else {
        keep.push(entry);
      }
    }
    this.scheduledPercNodes = keep;
  }

  /**
   * Nativer Percussion-Sample-Player mit 1-ms-Attack-Rampe gegen Nulldurchgangs-Clicks.
   */
  playPercussionSample(entry, when, gainVal, rate = 1.0, outputOverride = null, tag = null) {
    const buffer = entry?.buffer || entry;
    const trimOff = entry?.trimOffsetSec || 0;
    const targetOut = outputOverride || this.percSampleGain;
    if (!buffer || !this.percSampleRawCtx || !targetOut) return false;
    const rawCtx = this.percSampleRawCtx;
    const startAt = Math.max(when, (rawCtx.currentTime || 0) + 0.006);
    const src = rawCtx.createBufferSource();
    src.buffer = buffer;
    src.playbackRate.value = rate;

    const gainNode = rawCtx.createGain();
    const peak = Math.max(0.01, Math.min(1.4, gainVal));
    gainNode.gain.setValueAtTime(0.0001, startAt);
    gainNode.gain.linearRampToValueAtTime(peak, startAt + 0.0015);

    src.connect(gainNode);
    gainNode.connect(targetOut);

    const tracked = tag ? this.registerScheduledPercNode(src, gainNode, startAt, tag) : null;
    src.onended = () => {
      this.unregisterScheduledPercNode(tracked);
      safeDisconnectAudioNode(src);
      safeDisconnectAudioNode(gainNode);
    };

    const availDur = Math.max(0.05, ((buffer.duration || 1.2) - trimOff) / Math.max(0.25, rate));
    const fadeStart = startAt + Math.max(0.02, availDur - 0.015);
    gainNode.gain.setValueAtTime(peak, fadeStart);
    gainNode.gain.linearRampToValueAtTime(0, startAt + availDur);

    src.start(startAt, trimOff);
    src.stop(startAt + availDur + 0.02);
    return true;
  }

  /**
   * Schlanker nativer Percussion-Synthesizer (für Toms/Congas/Timpani sowie als Sample-Fallback).
   */
  triggerNativePercussionSynth(kind, when, vel, outputOverride = null, tag = null) {
    const rawCtx = this.rawCtx;
    const targetOut = outputOverride || this.masterGain;
    if (!rawCtx || !targetOut) return;
    const startAt = Math.max(when, (rawCtx.currentTime || 0) + 0.006);

    const playMembrane = (baseNote, dur = 0.22, octaves = 3.2, level = 0.72) => {
      const midi = EarLabSampledInstrument.noteToMidi(baseNote) ?? 36;
      const baseFreq = EarLabSampledInstrument.midiToFreq(midi);
      const osc = rawCtx.createOscillator();
      const gain = rawCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(baseFreq * Math.pow(2, octaves * 0.45), startAt);
      osc.frequency.exponentialRampToValueAtTime(baseFreq, startAt + 0.045);

      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.linearRampToValueAtTime(level * vel, startAt + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0005, startAt + dur);
      gain.gain.linearRampToValueAtTime(0, startAt + dur + 0.01);

      osc.connect(gain);
      gain.connect(targetOut);
      const tracked = tag ? this.registerScheduledPercNode(osc, gain, startAt, tag) : null;
      osc.onended = () => {
        this.unregisterScheduledPercNode(tracked);
        safeDisconnectAudioNode(osc);
        safeDisconnectAudioNode(gain);
      };
      osc.start(startAt);
      osc.stop(startAt + dur + 0.025);
    };

    const playNoiseBurst = (filterType, freqHz, qVal, decaySec, level) => {
      if (!this.whiteNoiseBuffer) this.whiteNoiseBuffer = buildWhiteNoiseBuffer(rawCtx, 1.0);
      const src = rawCtx.createBufferSource();
      src.buffer = this.whiteNoiseBuffer;
      const filter = rawCtx.createBiquadFilter();
      filter.type = filterType;
      filter.frequency.value = freqHz;
      filter.Q.value = qVal;
      const gain = rawCtx.createGain();
      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.linearRampToValueAtTime(level * vel, startAt + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0005, startAt + decaySec);
      gain.gain.linearRampToValueAtTime(0, startAt + decaySec + 0.01);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(targetOut);
      const tracked = tag ? this.registerScheduledPercNode(src, gain, startAt, tag, [filter]) : null;
      src.onended = () => {
        this.unregisterScheduledPercNode(tracked);
        safeDisconnectAudioNode(src);
        safeDisconnectAudioNode(filter);
        safeDisconnectAudioNode(gain);
      };
      src.start(startAt);
      src.stop(startAt + decaySec + 0.025);
    };

    const playClickTone = (note, dur, level = 0.34) => {
      const midi = EarLabSampledInstrument.noteToMidi(note) ?? 79;
      const osc = rawCtx.createOscillator();
      const gain = rawCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(EarLabSampledInstrument.midiToFreq(midi), startAt);
      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.linearRampToValueAtTime(level * vel, startAt + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0005, startAt + dur);
      gain.gain.linearRampToValueAtTime(0, startAt + dur + 0.01);
      osc.connect(gain);
      gain.connect(targetOut);
      const tracked = tag ? this.registerScheduledPercNode(osc, gain, startAt, tag) : null;
      osc.onended = () => {
        this.unregisterScheduledPercNode(tracked);
        safeDisconnectAudioNode(osc);
        safeDisconnectAudioNode(gain);
      };
      osc.start(startAt);
      osc.stop(startAt + dur + 0.02);
    };

    const membraneMap = {
      kick: "C1", tom_low: "G2", tom_mid: "C3", tom_high: "F3",
      conga_low: "A2", conga_high: "E3", timpani: "C2",
      timpani_low: "C2", timpani_high: "G2", djembe_bass: "F2"
    };
    const toneMap = {
      accent: { note: "C6", dur: 0.055 },
      tick: { note: "G5", dur: 0.045 },
      clave: { note: "E6", dur: 0.04 },
      wood_accent: { note: "G6", dur: 0.045 },
      wood_tick: { note: "D6", dur: 0.04 },
      wood_sub: { note: "A6", dur: 0.03 },
      cowbell: { note: "G#5", dur: 0.11 },
      cowbell_accent: { note: "B5", dur: 0.11 },
      cowbell_tick: { note: "G#5", dur: 0.095 },
      cowbell_sub: { note: "E6", dur: 0.045 }
    };

    if (kind === "cajon_bass") {
      playMembrane("F2", 0.19, 1.5, 0.68);
      playNoiseBurst("bandpass", 320, 1.2, 0.055, 0.18);
    } else if (kind === "cajon_slap") {
      playClickTone("G4", 0.04, 0.24);
      playNoiseBurst("bandpass", 2400, 0.9, 0.085, 0.34);
    } else if (kind === "djembe_slap") {
      playClickTone("D5", 0.035, 0.26);
      playNoiseBurst("bandpass", 1850, 1.4, 0.065, 0.30);
    } else if (membraneMap[kind]) {
      const isTimp = kind === "timpani" || kind === "timpani_low" || kind === "timpani_high";
      playMembrane(membraneMap[kind], isTimp ? 0.56 : 0.22, isTimp ? 0.45 : 3.2, isTimp ? 0.62 : 0.72);
    } else if (kind === "rimshot_accent") {
      playClickTone("F5", 0.035, 0.36);
      playNoiseBurst("highpass", 1500, 0.8, 0.11, 0.32);
    } else if (kind === "rimshot_tick") {
      playClickTone("C5", 0.03, 0.28);
      playNoiseBurst("highpass", 1500, 0.8, 0.07, 0.22);
    } else if (kind === "rimshot_sub") {
      playNoiseBurst("highpass", 6200, 0.8, 0.045, 0.20);
    } else if (kind === "snare") {
      playMembrane("D3", 0.10, 1.2, 0.28);
      playNoiseBurst("highpass", 1500, 0.8, 0.14, 0.38);
    } else if (kind === "hat") {
      playNoiseBurst("highpass", 6200, 0.8, 0.05, 0.22);
    } else if (kind === "shaker") {
      playNoiseBurst("bandpass", 4400, 1.5, 0.07, 0.22);
    } else if (toneMap[kind]) {
      const def = toneMap[kind];
      playClickTone(def.note, def.dur, 0.35);
    }
  }

  triggerPercussion(kind, scheduledTime = null, velocity = 1, outputOverride = null, tag = null) {
    if (!this.isInitialized || !this.rawCtx) return;
    if ((this.rawCtx.state === "suspended" || this.rawCtx.state === "interrupted") && typeof this.rawCtx.resume === "function") {
      try { Promise.resolve(this.rawCtx.resume()).catch(() => {}); } catch (_) {}
    }
    const now = this.rawCtx.currentTime || 0;
    const hasSched = scheduledTime !== null && scheduledTime !== undefined && Number.isFinite(scheduledTime) && scheduledTime <= now + 30;
    const when = hasSched
      ? Math.max(now + 0.006, scheduledTime)
      : (now + 0.015);
    const vel = Math.max(0.05, Math.min(1, Number.isFinite(velocity) ? velocity : 1));

    if (!this.percUsingSamples && this.percRetryAt && Date.now() >= this.percRetryAt) this.loadPercussionSamples();
    if (this.percUsingSamples) {
      const sampleTable = {
        kick:           { key: "kick",    gain: 0.92, rate: 1.0 },
        snare:          { key: "snare",   gain: 0.88, rate: 1.0 },
        tick:           { key: "tick",    gain: 0.72, rate: 1.0 },
        accent:         { key: "tick",    gain: 0.95, rate: 1.335 },
        wood_accent:    { key: "clave",   gain: 0.96, rate: 1.28 },
        wood_tick:      { key: "clave",   gain: 0.78, rate: 0.96 },
        wood_sub:       { key: "clave",   gain: 0.62, rate: 1.48 },
        cowbell_accent: { key: "cowbell", gain: 0.94, rate: 1.22 },
        cowbell_tick:   { key: "cowbell", gain: 0.78, rate: 0.96 },
        cowbell_sub:    { key: "cowbell", gain: 0.58, rate: 1.42 },
        rimshot_accent: { key: "snare",   gain: 0.96, rate: 1.45 },
        rimshot_tick:   { key: "snare",   gain: 0.78, rate: 1.15 },
        rimshot_sub:    { key: "hat",     gain: 0.68, rate: 1.2 },
        hat:            { key: "hat",     gain: 0.78, rate: 1.0 },
        clave:          { key: "clave",   gain: 0.84, rate: 1.0 },
        shaker:         { key: "shaker",  gain: 0.75, rate: 1.0 },
        cowbell:        { key: "cowbell", gain: 0.82, rate: 1.0 }
      };
      const spec = sampleTable[kind];
      const sampleEntry = spec ? this.percSamples[spec.key] : null;
      if (sampleEntry && this.playPercussionSample(sampleEntry, when, vel * spec.gain, spec.rate, outputOverride, tag)) {
        return;
      }
    }

    this.triggerNativePercussionSynth(kind, when, vel, outputOverride, tag);
  }

  /**
   * Spielt ein Rhythmus-Muster aus [delayMs, instrumentKind, optionalVelocity] Paaren ab.
   * Nutzt Lookahead auf die WebAudio-Hardware-Uhr für jitterfreies Timing.
   */
  playRhythmSequence(events, baseAudioTimeOverride = null) {
    if (!this.isInitialized || !events || events.length === 0) return;
    const currentId = this.playbackId;
    const baseAudioTime = baseAudioTimeOverride !== null && baseAudioTimeOverride !== undefined
      ? baseAudioTimeOverride
      : (this.getAudioTime() + 0.045);
    const lookaheadMs = 110;

    events.forEach(([delayMs, kind, vel]) => {
      const safeDelay = Math.max(0, delayMs);
      const targetAudioTime = baseAudioTime + safeDelay / 1000;
      const timerDelay = Math.max(0, safeDelay - lookaheadMs);
      this.registerTimer(() => {
        if (!this.isInitialized || this.playbackId !== currentId) return;
        this.triggerPercussion(kind, targetAudioTime, vel !== undefined ? vel : 1, null, "playback");
      }, timerDelay);
    });
  }

  registerTimer(callback, delayMs) {
    const timerId = setTimeout(callback, delayMs);
    this.activeTimers.push(timerId);
    return timerId;
  }
}

const audioEngine = new AudioEngine();

// ---------------------------------------------------------------------------
// Sample-Bundles bedarfsorientiert & nicht-blockierend laden
// index.html führt die Instrument-Bundles als Platzhalter mit data-lazy-sample und data-lazy-src
// auf (Typ text/plain). Sie werden NICHT mehr beim Parsen von audio.js vor den übrigen Skripten
// geladen, sondern gezielt je Bedarf: Welle 1 (Klavier, Perkussion & aktive Mixer-Stems) startet
// erst nach dem App-Start, inaktive Stems auf iOS/Low-RAM/Save-Data gar nicht im Hintergrund und
// sonst erst nach window.load im Leerlauf. Bei Netzwerkfehler (z. B. offline) wird der Eintrag
// freigegeben, damit ein späterer Versuch wieder online sauber nachlädt.
// Im Mobile-Bundle sind alle Samples eingebettet, dann gibt es keine Platzhalter.
// ---------------------------------------------------------------------------
const _samplePackBundleLoads = {};
const _samplePackBundleTries = {}; // je Paket: bisher gescheiterte Versuche
if (typeof window !== "undefined") {
  window.EARLAB_SAMPLE_PACKS = window.EARLAB_SAMPLE_PACKS || {};
}

function getSamplePackPlaceholder(key) {
  if (!key || typeof document === "undefined" || typeof document.querySelector !== "function") return null;
  return document.querySelector(`script[data-lazy-sample="${key}"][data-lazy-src]`);
}

function hasSamplePackBundlePlaceholder(key) {
  return Boolean(getSamplePackPlaceholder(key));
}

function ensureSamplePackBundleLoaded(key) {
  if (!key || typeof window === "undefined") return Promise.resolve(false);
  window.EARLAB_SAMPLE_PACKS = window.EARLAB_SAMPLE_PACKS || {};
  if (window.EARLAB_SAMPLE_PACKS[key]) return Promise.resolve(true);
  if (_samplePackBundleLoads[key]) return _samplePackBundleLoads[key].promise;
  const placeholder = getSamplePackPlaceholder(key);
  if (!placeholder) return Promise.resolve(false);
  const src = placeholder.getAttribute("data-lazy-src");
  if (!src) return Promise.resolve(false);

  const entry = { pending: true, promise: null };
  entry.promise = new Promise(resolve => {
    const script = document.createElement("script");
    // Chrome merkt sich ein gescheitertes Vorladen: Ein neuer Versuch braucht eine eigene Adresse (wie js/lazy-modules.js)
    const tries = _samplePackBundleTries[key] || 0;
    script.src = tries ? `${src}?retry=${tries}` : src;
    script.async = true;
    script.onload = () => {
      entry.pending = false;
      const ok = Boolean(window.EARLAB_SAMPLE_PACKS[key]);
      if (!ok) {
        delete _samplePackBundleLoads[key];
      }
      script.remove?.();
      resolve(ok);
    };
    script.onerror = () => {
      entry.pending = false;
      delete _samplePackBundleLoads[key];
      _samplePackBundleTries[key] = tries + 1;
      script.remove?.();
      console.warn(`Sample-Bundle "${key}" konnte nicht geladen werden, nutze Synth-Fallback.`);
      resolve(false);
    };
    document.head.appendChild(script);
  });
  _samplePackBundleLoads[key] = entry;
  return entry.promise;
}

function releaseSamplePackBundle(key) {
  if (!key) return;
  delete _samplePackBundleLoads[key];
  if (typeof window !== "undefined" && window.EARLAB_SAMPLE_PACKS) {
    delete window.EARLAB_SAMPLE_PACKS[key];
  }
}

/**
 * Holt das Klavier schon während des Seitenstarts mit niedriger Priorität aus dem Netz, ohne es auszuführen. Sonst
 * begänne der größte Klang (gut 3 MB) beim ersten Besuch erst nach allen Skripten, und der erste Ton käme vom Ersatzklang.
 * Während der Sprachwahl beim allerersten Besuch (data-first-run) wird das Klavier erst nach der Sprachwahl angefordert.
 */
let _pianoSamplePreloaded = false;
function preloadPianoSampleBundle() {
  if (_pianoSamplePreloaded) return;
  const src = getSamplePackPlaceholder("piano")?.getAttribute("data-lazy-src");
  if (!src || !document.head) return;
  _pianoSamplePreloaded = true;
  const link = document.createElement("link");
  link.rel = "preload";
  link.as = "script";
  link.setAttribute("fetchpriority", "low");
  link.href = src;
  document.head.appendChild(link);
}
if (typeof document === "undefined" || !document.documentElement?.hasAttribute?.("data-first-run")) {
  preloadPianoSampleBundle();
}

function startSamplePackBundleLoading(keys = null) {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  window.EARLAB_SAMPLE_PACKS = window.EARLAB_SAMPLE_PACKS || {};
  if (Array.isArray(keys)) {
    keys.forEach(key => { ensureSamplePackBundleLoaded(key); });
    return;
  }
  if (!document.querySelectorAll) return;
  document.querySelectorAll("script[data-lazy-sample][data-lazy-src]").forEach(placeholder => {
    const key = placeholder.getAttribute("data-lazy-sample");
    if (key) ensureSamplePackBundleLoaded(key);
  });
}

function isSamplePackBundlePending(key) {
  return Boolean(_samplePackBundleLoads[key]?.pending);
}

function waitForSamplePackBundle(key) {
  if (typeof window !== "undefined" && window.EARLAB_SAMPLE_PACKS?.[key]) return Promise.resolve(true);
  if (_samplePackBundleLoads[key]) return _samplePackBundleLoads[key].promise;
  return ensureSamplePackBundleLoaded(key);
}

function waitForSampleWave2Idle(delayMs = 800) {
  if (typeof window === "undefined" || typeof document === "undefined") return Promise.resolve();
  const waitAfterLoad = () => new Promise(resolve => {
    const finish = () => {
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(() => resolve(), { timeout: 2500 });
      } else {
        resolve();
      }
    };
    setTimeout(finish, delayMs);
  });
  if (document.readyState === "complete") return waitAfterLoad();
  return new Promise(resolve => {
    let settled = false;
    const go = () => {
      if (settled) return;
      settled = true;
      waitAfterLoad().then(resolve);
    };
    window.addEventListener("load", go, { once: true });
    setTimeout(go, 4000);
  });
}
