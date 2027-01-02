---
paths:
  - "audio.js"
  - "js/audio-voices.js"
  - "js/audio-demos.js"
  - "js/audio-studio.js"
  - "js/session-registry.js"
  - "js/playback.js"
  - "js/tap-latency.js"
  - "js/rhythm-tap.js"
  - "js/listen-only.js"
  - "js/knowledge-demos.js"
  - "js/phrasing.js"
  - "js/piano-comping.js"
  - "js/instrument-mix.js"
  - "js/haptics.js"
  - "js/tablature.js"
  - "js/tuner.js"
  - "js/tuner-dsp.js"
  - "js/pitch-capture.js"
  - "js/sing-match.js"
  - "js/sing-melody.js"
  - "js/sing-sight.js"
  - "js/sing-voice.js"
  - "js/intonation.js"
  - "js/soundstage.js"
  - "js/drone.js"
  - "js/metronome.js"
  - "js/freeplay.js"
  - "js/rhythm-wheel.js"
  - "js/warmup.js"
---

# Audio-Engine, Wiedergabe & Mikrofon

Detailregeln für Klang, Wiedergabe und Mikrofon. Gemeinsame Grundregeln stehen in [AGENTS.md](../../AGENTS.md).

## audio.js

- Reine native WebAudio-Engine (ohne Tone.js): `AudioEngine`, `EarLabSampledInstrument`, `EarLabNativeSynth`.
- Automatisches Multi-Stem-Headroom-Scaling (`stemMixCompGain`), Master-Compressor + transparenter `WaveShaperNode`-Soft-Clipper (`±0,94` Decke gegen digitales Clipping).
- Synchron generierter Faltungshall (1,15 s mobil / 1,65 s Desktop, ohne `OfflineAudioContext`/Freeverb).
- Globales Voice-Budget (28 mobil / 44 Desktop), Sample-Ende-Schutz, Zero-Copy-Trim-Offsets, knacksfreies Ausblenden per `setTargetAtTime`, Playback-bewusstes, schonendes Sample-Decoding.
- Samples kommen aus `window.EARLAB_SAMPLE_PACKS`; fehlt ein Sample, springt `EarLabNativeSynth` ein. `playStep()` triggert nur Stems mit Mixer-Pegel > 0.
- In Kadenzen (`playStep(..., "cadence")`) greift die Gitarre eigene Griffe aus `getGuitarChordVoicing()` (Standardstimmung, 4–6 Saiten, Basston = tiefster Ton); `timingOpts.guitarVoicing: false` schaltet das ab (z. B. im Freien Spiel).
- **Velocity-Layer:** Ein Pack kann `velocityLayers: { p: { maxDynamic, notes }, f: { minDynamic, notes } }` enthalten (derzeit Klavier und Gitarre). Die Engine decodiert sie erst beim ersten Bedarf (`createVelocityLayerStore`) und wählt sie nur bei ausdrücklich übergebener Dynamik (`playStep(..., { velocity })` → `envOverride.dynamic`), nicht anhand der akkordbedingt abgesenkten Velocity. Ohne Angabe klingt immer der Hauptlayer `notes` (mf). Beim Klavier gilt: liegt der nächste Layer-Ton mehr als 2 Halbtöne entfernt, spielt die Engine den Hauptlayer.
- **Klangwahl (`js/instrument-mix.js`):** `state.mixer` sind die eingestellten Pegel, gespeichert in `profile.instrumentMix` (`setInstrumentPreset`, `adoptCustomInstrumentMix`, nie direkt setzen). Vor einer Wiedergabe `applyPlaybackMixer()` bzw. `ensureAudioReady()` statt `setMixerGains(state.mixer)`: Beim Preset `rotate` bekommt jede Aufgabe aus `INSTRUMENT_ROTATION_MODES` ein eigenes Instrument (`ex.rotationStem`). Neue Hörübungen dort eintragen, wenn sie ohne feste Klänge und mit einem Instrument auskommen. `INSTRUMENT_ROTATION_TRIMS` gleicht die Lautheit an (gemessen in LUFS) und zählt nicht zum Headroom. Nur bei Rotation bleiben auch auf der Gitarre alle Töne erhalten. Bei neuen Aufnahmen die Tonlagen- und Antwortpegel in `rotationNoteGain` prüfen (`scripts/audio-audit.py --only "^rotate-"`).
- **Verstimmte Aufnahmen:** `sampleCents` im Instrumentprofil (`js/audio-voices.js`) sagt je Aufnahme, wie viele Cent sie neben ihrem Ton liegt, das Abspielen gleicht es aus. Neue Aufnahmen über beide Kanäle messen, nicht nur über einen.
- **Lautstärke je Ton:** `playStep(..., { level })` (0,05 bis 1,5) macht einen Ton leiser oder lauter, ohne die Anschlagsstufe zu wechseln, etwa für Begleitstimmen.
- **Ausklang je Ton:** `playStep(..., { releaseSec })` legt fest, wie lange ein Ton nach seiner Dauer verklingt, auch beim Ersatzklang (`staccato: true` entspricht 0,06 s und erlaubt zusätzlich Töne unter 0,14 s). Ohne Angabe gilt die Hüllkurve des Instruments, beim Klavier die des gewählten Klangs.
- **Tonhöhenverlauf einer Stimme:** `playInstrumentSample(..., { pitch: [[Sekunden ab Einsatz, Halbtöne], …] })` biegt den laufenden Ton (Sample und Ersatzklang), ohne neu anzuschlagen. Der Sample-Ende-Schutz rechnet den Verlauf mit ein. Nie `onVoiceStart` oder `playbackRate` von außen umbiegen.
- **Spieltechniken im Tab** (`planTabHits` in js/tablature.js, genutzt von `playTab`): `beat.tech` bestimmt den Klang. Nach `h`, `p`, `/`, `\`, `br` und `tr` klingt die Saite weiter. Palm Mute, x und Flageolett (nur 12. Bund) haben eigene Klangprofile (`guitar-palm`, `guitar-muted`, `guitar-harmonic`), nur für Gitarre. Ein einzelnes x (`guitar-muted-one`) schlägt nur seine eigene Saite an und hebt mit `minDurSec` die Mindestdauer von 0,18 s auf. Mit Nachbarsaiten klang es nach mehreren Tönen. Alle Zeiten und Klänge vom Nutzer nach Hörprobe gewählt, Änderungen nur nach neuer Hörprobe.
- Rhythmus-Rad, Bordun, Tuner-Referenzton usw. nutzen ausschließlich die zentrale Engine – keine eigenen AudioContexts.

## Wiedergabe (js/playback.js)

- `playSequence` verteilt über die Dispatch-Map `PLAY_SEQUENCE_EXACT_HANDLERS` (Übungstyp → Handler); neue Übungstypen mit eigener Wiedergabe dort eintragen.
- Wiedergaben nach `await ensureAudioReady()` sind über `_playRequestGen` gegen Ansichtswechsel/Doppeltipp abgesichert – neue async Abspielpfade genauso schützen.
- **Rhythmus-Taps & Latenz:** Taps werden gegen die hörbare Audio-Zeit gemessen (`getAudibleAudioClockSec()`: `getOutputTimestamp()` interpoliert, Fallback `currentTime − outputLatency − baseLatency`), nicht gegen `currentTime` (springt bei `latencyHint: "playback"` in Puffer-Schritten). Zusätzlich zieht `handleRhythmTapInput` den in den Einstellungen eingemessenen Zusatz ab (Bluetooth, das iOS nicht meldet; gespeichert in `lauschebaer_tap_latency_v1`), und `getInputLagMs(event)` die Zeit, die der Tipp auf seine Verarbeitung gewartet hat.

## iPhone / iOS (Safari & WKWebView)

- **Ton nur direkt im Tipp starten.** Klick-Handler, die sofort einen Klang auslösen, rufen `prepareAudioNonBlocking()` auf (synchroner Unlock + `buildAudioGraphSync`) statt vorher `await ensureAudioReady()` – ein `await` vor dem Abspielen verliert auf iOS die Nutzer-Geste.
- Die Unlock-Listener im Init bleiben aktiv, bis `audioEngine.isAudioUnlocked()` wahr ist, und werden nach Rückkehr aus dem Hintergrund neu scharf gestellt (`markAudioSessionInterrupted`).
- **Mikrofon & AudioSession:** Solange der Tuner oder eine „… treffen“-Übung (js/pitch-capture.js) das Mikrofon nutzt, ist `audioEngine.captureSessionActive` wahr (`setTunerCaptureSession` in js/tuner.js); `unlockAudioSessionSync` setzt die AudioSession dann auf `play-and-record` statt `playback`. Tuner-Mikrofon (Browser-Pfad), Tuner-Referenzton und js/pitch-capture.js nutzen alle den Haupt-Kontext der Engine (`audioEngine.getRawAudioContext()`, beim Stoppen nur Knoten trennen, nie `close()`). In der iOS-App nimmt das Stimmgerät zuerst das Rohmikrofon des Plugins (`getTunerRawMicPlugin`, Schalter `TUNER_IOS_RAW_MIC_ENABLED`), nach einem Fehlschlag bis zum Neustart `getUserMedia`. Singübungen bleiben dort bei `getUserMedia` (`getPitchCaptureNativePlugin`): Sie spielen Töne bei offenem Mikrofon, und der Messmodus dämpft die Wiedergabe.
- **Mikrofonstart:** Der Wechsel auf `play-and-record` unterbricht den AudioContext auf iOS selbst kurz. Solange Tuner oder Singübung starten (`isMicrophoneStarting`, app.js), stoppt `handleAudioSessionInterrupted` deshalb nichts. Neue Wege zum Mikrofon dort eintragen.
- **Speicher:** Auf iOS und Geräten mit ≤ 3 GB (`shouldDeferInactiveStemDecode`) entfällt die Hintergrund-Welle 2 beim Sample-Laden. Inaktive Stems werden erst decodiert, wenn ihr Mixer-Pegel > 0 wird, `playInstrumentSample` sie braucht oder eine Ansicht sie per `audioEngine.prefetchStem(key)` anfordert (z. B. Griffbrett → Gitarre). Neben dem Klavier bleiben dort höchstens zwei ungenutzte Stems geladen (`evictUnusedSampledStems`, N-07). Wer mehrere Instrumente zugleich braucht, fordert sie gemeinsam mit `prefetchSoundstageStems` oder `prefetchClosingMusic` an, sonst verdrängen sie sich gegenseitig.

## Hintergrund & Unterbrechungen

- `stopAllAudioSessionsForBackground()` (js/navigation.js) delegiert an `stopRegisteredAudioSessions()` (js/session-registry.js) und stoppt alle registrierten Klang-Sitzungen – in der Android-App über `appStateChange`, auf iOS (Safari/Home-Bildschirm-App) über `visibilitychange`. **Neue Klang- oder Mikrofon-Sitzungen direkt im eigenen Modul per `registerAudioSession(id, { stop, isActive, blocksPwaUpdate, stopOnInterrupt, order })` eintragen** – damit sind Hintergrund-/Unterbrechungs-Stopp und `canApplyPwaUpdateNow()` (siehe [pwa-deploy.md](pwa-deploy.md)) automatisch abgedeckt.
- **Mikrofon der Singübungen** (js/sing-match.js): bleibt zwischen Runden offen, schließt aber nach 45 s ohne neuen Rundenschritt und auf allen Plattformen, sobald die Seite verdeckt ist (`closeSingMatchMicUnattended`). Neue Phasen einer Runde stellen das Limit mit `armSingMatchIdleTimer()` neu, ein Abbruch lässt es laufen.
- Bei `interrupted`/`suspended` ruft die Engine `audioEngine.onSessionInterrupted` auf (app.js stellt dann die Unlock-Listener neu scharf).

## Tuner & Tonhöhenerfassung

- [js/tuner-dsp.js](../../js/tuner-dsp.js): reine Signalverarbeitung ohne DOM (Instrumenten-Profile, Tiefton-Dezimierung, Onset-Erkennung, Pitch-Lock).
- Browser/WebView: `getUserMedia` mit deaktivierter OS-Sprachverarbeitung (`echoCancellation`/`noiseSuppression`/`autoGainControl`/`voiceIsolation: false`) und kontinuierlichem 25 Hz–4,2 kHz-Bandpass. Android nutzt stattdessen das native Plugin (siehe [native-apps.md](native-apps.md)).
- [js/pitch-capture.js](../../js/pitch-capture.js): Stimm-Profil `voice`, adaptives Grundrauschen, einfrierbar während eigener Wiedergabe; nutzt die Tuner-DSP-Funktionen.
- Intonations-Trainer: Klang über `audioEngine.playIntonationCue()` (exakte Frequenzen, Sägezahn ohne Chorus/Vibrato, damit Schwebungen hörbar bleiben), Kammerton aus dem Tuner (`getDroneA4Hz`).
