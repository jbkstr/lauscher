# Lauscher • Ear Training, Music Theory & Studio Listening

**Lauscher** (*Listen a little closer.*) is an ad-free, tracker-free web app for ear training, music theory, sight-reading, singing and studio listening. It runs entirely in the browser: no backend, no login, no analytics, no third-party requests. It lives at **[lauscher.app](https://lauscher.app/)**, only contacts that address to load and update itself, and installs to the home screen as an offline-capable app (PWA). An Android app (APK) built with Capacitor is available as well; app store releases for Android and iOS are planned for later.

**Web app:** https://lauscher.app/ · **Android (APK):** https://lauscher.app/android · **What's new:** [Changelog](CHANGELOG.md)

The source code is public for viewing, but it is not open source. See [License](#license).

---

## Table of Contents

- [Features Overview](#features-overview)
- [Guided Practice & Accessibility](#guided-practice--accessibility)
- [Tools](#tools)
- [Knowledge Hub](#knowledge-hub)
- [Audio Engine & Samples](#audio-engine--samples)
- [Languages, Themes & Account](#languages-themes--account)
- [Project Structure](#project-structure)
- [Run Locally & Test](#run-locally--test)
- [Browser Support](#browser-support)
- [Deployment & Native Apps](#deployment--native-apps)
- [License](#license)

---

## Features Overview

### 9 training categories

Every category has graded levels, listening aids (A/B comparison, root/bass reveal, tonic context, visual interval/chord helpers), interactive **4-stage walkthrough tutorials**, a **Listen-Only Mode** and tempo control (in BPM or descriptive words):

1. **Intervals** – melodic (ascending/descending) and harmonic intervals, root-pad drone training, custom interval pools, the **Intonation Trainer** (just vs. detuned intervals and cent deviations), plus **Sing Intervals** (microphone) and **Play Intervals** (MIDI or on-screen keyboard).
2. **Chords** – chord quality and inversions from triads to seventh chords and extensions, jazz voicings, plus **Play Chords** with bass-note checking for inversions.
3. **Cadences** – harmonic functions and progressions in major and minor (secondary dominants, tritone substitution, Neapolitan), selectable meter and target bar, cadence types, modulation, finding chords for a melody, jazz progressions and chord progression dictation.
4. **Solfège** – all 7 scale degrees (`Do–Ti` / `1–7`) in a harmonic context on an interactive keyboard, plus **Sing Degrees**.
5. **Scales & Modes** – church modes, harmonic/melodic minor and pentatonics, characteristic colour tones, modal vamps, plus **Play Scales & Modes**.
6. **Melodies** – from short tetrachords to longer phrases, spotting wrong notes, picking out and singing single voices, jazz phrases and **Sing Melodies**.
7. **Rhythm** – meters, rhythm dictation, tap-back and tap-from-notation (latency-compensated), groove, accents and micro-timing.
8. **Notation & Sight-Reading** – treble, bass, alto and tenor clef, ledger lines, key signatures, reading and building intervals and chords, grand staff, notation symbols, rhythm, melody and two-voice dictation and sight-singing, plus reading guitar and bass tablature, matching tabs by ear, learning the playing symbols, recognizing chords, placing notes and chords on a fretboard and writing down phrases you hear as a tab.
9. **Production** – sine frequency recognition, pink-noise EQ boosts with loudness matching and A/B bypass, plus **Soundstage & Stereo Panorama** with multi-instrument band arrangements.

**Category exams** for all 9 categories: 10/20/50 questions, instant or blind feedback, configurable replay limits, partial credit, audio review afterwards, spaced refresh reminders and a local exam history.

**MIDI input** (USB & Bluetooth LE): play sight-reading, solfège, melodies, rhythm taps, exams and the MIDI play exercises on a digital piano (Web MIDI in Chrome/Edge/Firefox, native MIDI plugins in the Android and iOS/iPadOS/macOS apps). Lauscher can switch off the keyboard's own sound (Local Control) while it plays its own sounds.

---

## Guided Practice & Accessibility

- **Daily Round:** automatically blends warmup, refinement, spaced refresh of mastered levels, something new and an easy wind-down into one short session.
- **Learning Paths:** structured multi-stage tracks with derived progress straight from your regular practice.
- **Saved Exercises & Practice Mixes:** bookmark any exercise setup or chain multiple exercises into timed or count-based routines.
- **Practice Insights:** local practice calendar coloured by active practice time, weekly goal tracking, plus **Tricky Spots** and targeted comparison drills for frequently confused items.
- **Invisible session memory:** items you got wrong come back within the next few exercises (paired with contrasting items) until you answer them right.
- **Homework Links & Offline QR Codes:** teachers can share exact exercise setups as a URL or an offline-generated QR code — no server required.
- **Share Settings:** put together app settings such as Explorer Mode, instruments, focus, learning path and learning aids and pass them on by QR code or link. The recipient sees what would change first and can undo it. Names, PINs and practice data are never included.
- **Explorer Mode:** kid- and beginner-friendly simplified mode with optional parent PIN lock and plain-word tempo labels instead of BPM.
- **In-app Help & Local Reminders:** beginner-friendly help guide inside *About Lauscher*, plus optional local practice reminders in the native Android/iOS apps.
- **Accessibility:** what works with keyboard, screen readers, color blindness and zoom, what doesn't yet, and how to report a barrier is in the [accessibility statement](ACCESSIBILITY.md).

---

## Tools

The **Tools** tab holds standalone utilities:

- **Guided Vocal Warmup** – phased breathing, resonance/sirens, scales, arpeggios and choral blend presets with voice-range presets and accompaniment.
- **Metronome** – tap tempo, `30–240 BPM`, accents, subdivisions incl. shuffle, meter chips and savable profiles.
- **Chromatic Tuner** – live pitch detection via microphone (Web Audio + native low-latency capture), needle and strobe display, spectrum, reference tones, adjustable concert pitch and presets for many instruments and voice. Needs HTTPS or `localhost`.
- **Free Play (Sound Lab)** – scrollable `C2–C7` keyboard for all instruments, mixer presets and live chord/inversion/slash-chord analyser (also with MIDI input).
- **Piano Reference Guide** – chord voicings, inversions, scales and reverse chord finder.
- **Guitar Fretboard** – playable chord voicings with fingering/barré detection, CAGED scale boxes and alternate tunings.
- **Drone & Reference Pitch** – sustained tonal drone with pure fifth option and selectable concert pitch (`A4`).
- **Circle of Fifths**, **Nashville Number System**, **Capo Transposer** and **Transposing Instruments** (concert ↔ written pitch).

---

## Knowledge Hub

The **Knowledge** tab contains interactive theory modules with playable audio examples — including intervals, chords, cadences, **counterpoint**, **intonation**, sound physics, solfège, rhythm (with an interactive **Rhythm Wheel**), piano accompaniment from a chord sheet, modes, keys, note names & octaves, circle of fifths, notation and guitar and bass tablature — plus an **Instruments** encyclopedia (8 families with pitch-range charts, A/B listening comparisons and multi-instrument ensemble demos) and a notation symbol reference, all in 19 languages. Direct *"Why does this sound like that?"* and *"Train your ear now"* bridges connect theory and exercises.

---

## Audio Engine & Samples

- **[`audio.js`](audio.js)** is a native WebAudio engine (no external libraries): sampled instruments (`EarLabSampledInstrument`) with dedicated per-instrument synth fallbacks, master compressor and soft clipper, generated convolution reverb, a global voice budget, click-free release and iOS Web Audio Session integration.
- **Instruments:** piano, guitar, strings, brass, voice, bass and percussion (plus dedicated synth timbres for knowledge instrument demos). Piano and guitar include velocity layers.
  - Piano: *Accurate-Salamander Grand Piano* (CC BY 3.0), guitar: *Meta Open Sound – Steel Guitar* (CC0). Full credits are in the in-app licenses ([`licenses.html`](licenses.html)).
- **The audio samples are not part of this public repository.** They live in a private samples repo and are fetched with `scripts/samples.sh pull`.
- The mixer sets levels and reverb per instrument; saved mixes can be launched directly from the home screen.

---

## Languages, Themes & Account

- **21 languages:** Deutsch, English, Español, Français, Italiano, Português (Brasil), Nederlands, Dansk, Norsk, Polski, Čeština, Magyar, Svenska, Suomi, Türkçe, Ελληνικά, Українська, اردو, العربية, 日本語 and 한국어, with full RTL layout for Urdu and Arabic, French typography rules, plus German (`H / B / Cis`) or international (`B / Bb / C#`) note names.
- **Themes:** 5 standard themes (*Forest Glade*, *Morning Dew*, *Dusk*, *Ambient*, *Metal*) + **4 unlockable milestone bonus themes** (*Midnight*, *Concert Hall*, *Analog Studio*, *Sound Cosmos*) + **4 color vision themes** (*Red-weak*, *Green-weak*, *Blue-weak*, *No color*), each with light/dark/system modes, plus 3 custom theme slots.
- **Account:** musician profile, role, weekly goal, break reminder, milestones and musician titles.
- **Stored on your device:** profile, practice progress and settings are kept in `localStorage` and are not sent to the developer. The web version also caches its files for offline use, and the native apps keep a backup copy in the app's own storage. The native apps are excluded from device backups; the web version on iPhone and iPad may be included. See the [privacy policy](https://lauscher.app/privacy.html?lang=en) and [legal notice](https://lauscher.app/imprint.html?lang=en). Back up, restore or reset your whole profile (practice progress, exam history, milestones, mixes, themes) as `lauscher-profil-YYYY-MM-DD.json`.

---

## Project Structure

All JavaScript files are classic scripts that `index.html` loads in a fixed order and that share one global scope — no framework, no npm, no build step, no external libraries.

| File / Folder | Purpose |
| :--- | :--- |
| [`index.html`](index.html) | Markup for all views, modals and navigation, plus a small inline script that applies theme and language before the first paint |
| [`css/`](css/) | Stylesheets in `index.html` order, themes via CSS variables and `data-theme` / `data-appearance` / `data-lang`, plus fixed-height `.fit-*` exercise layout rules |
| [`app.js`](app.js) | Entry point: initialisation on `DOMContentLoaded`, audio unlock and PWA update lifecycle |
| [`js/`](js/) | App modules — e.g. `catalogs.js` (`EXERCISE_MODE_REGISTRY` & profile migration), `state.js`, `generators.js`, `exercises.js`, `playback.js`, `exam.js`, `daily-round.js`, `closing-music.js`, `listening-pause.js`, `learning-paths.js`, `practice-mix.js`, `practice-insights.js`, `homework.js`, `settings-share.js`, `explorer.js`, `tutorial.js`, `tuner.js`, `midi.js`, `sing-match.js`, `soundstage.js`, `intonation.js`, `freeplay.js`, `fretboard.js`, `tablature.js`, `warmup.js` |
| [`audio.js`](audio.js) | WebAudio engine |
| [`i18n.js`](i18n.js) + [`i18n/`](i18n/) | Translation runtime; co-located sources in `i18n/*.js` compiled to lazy-loaded `i18n/dist/lang-xx.js` bundles via `scripts/build-i18n.py` |
| [`knowledge.js`](knowledge.js) + [`knowledge/`](knowledge/) | Shared renderers and topic sources compiled to `knowledge/dist/knowledge-xx.js`. German and English load at startup, other languages on demand. |
| [`legal.js`](legal.js) | Legal notice, privacy policy, terms and open-source licenses (also used by `imprint.html`, `privacy.html`, `terms.html`, `licenses.html`) |
| [`version.js`](version.js) | Single source of the version name and build number |
| [`sw.js`](sw.js), [`manifest.webmanifest`](manifest.webmanifest) | PWA: offline cache and install manifest (`sw.js` is generated by `scripts/build-sw.py`) |
| [`css/fonts/`](css/fonts/) | App fonts **Lauscher Sans**, **Lauscher Sans Greek**, **Lauscher Sans JP**, **Lauscher Sans KR** and **Lauscher Display** (SIL Open Font License) |
| `samples/` | Instrument bundles (`*-bundle.js`, Base64, from the private samples repo) and HD mascot graphics |
| [`dev/`](dev/) | Loadable developer profile ([`lauscher-dev-profile.json`](dev/lauscher-dev-profile.json)) that unlocks all milestones, titles and bonus themes for testing |
| [`scripts/`](scripts/) | Project check, logic tests (`run-tests.js`), browser layout & text smoke tests (`browser-smoke.js`, `text-layout-smoke.js`), i18n/SW/mobile-bundle builders, Android & iOS Capacitor sync, version bump and sample tooling |

---

## Run Locally & Test

Start any static web server in the project folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`. Don't open `index.html` via `file://` — browsers block the font files there.

In a fresh checkout, fetch the samples first (needs access to the private samples repo):

```bash
scripts/samples.sh pull
```

**Project check & logic tests** (file references, JS syntax, global name collisions, undefined names, dead DOM IDs, translations in all 21 languages, glossary, color contrast, PWA files, bundle status and more than 900 Node-VM logic tests):

```bash
python3 scripts/check-project.py          # full check incl. logic tests
python3 scripts/check-project.py --strict # fail on any translation/knowledge gap
python3 scripts/check-project.py --no-tests # fast check for CSS/text-only edits
```

`python3 scripts/finish.py` runs the builds and checks that match your changes in one go (`--quick` while you work).

**Browser smoke tests (local):** `scripts/browser-smoke.js` checks fixed-height non-scrolling exercise layouts across mobile & landscape viewports; `scripts/text-layout-smoke.js` checks visible text across all views and languages for clipping, overflow and untranslated strings. `python3 scripts/browser-check.py --a11y` measures names, states, keyboard access, focus, announcements, tap areas, contrast in every theme and reduced motion (`scripts/a11y-smoke.js`). `--browser firefox` and `--browser webkit` run the layout checks in those browsers, `--pwa` checks the first visit and the offline start.

**Single-file bundle:** `scripts/build-mobile-bundle.py` builds `lauscher-mobile.html`, a self-contained file with all CSS, JS, fonts and samples inline (not committed, because it contains the samples). `--check` tells you whether it is up to date.

---

## Browser Support

| | Fully supported | Works with fallbacks |
|---|---|---|
| Safari (iOS / iPadOS / macOS) | 16.2+ | 15.4–16.1 |
| Chrome, Edge, Android WebView | 111+ | 105–110 |
| Firefox | 121+ | – |

The CSS relies on container queries, `color-mix()` and `:has()`. Every `color-mix()` declaration has a plain colour before it, and browsers without container queries get the `no-container-queries` class (set in `app.js`), which compacts the exercise stage via the `.fit-*` classes (and the warm-up stage via viewport-height media queries) instead. Older browsers (e.g. iOS 15.0–15.3) are not supported: `:has()` is missing there, so some highlights and layout details break.

---

## Deployment & Native Apps

- **Pull requests:** [`.github/workflows/check.yml`](.github/workflows/check.yml) builds the packages and runs the project check and the tooling tests on every pull request. It uses placeholders instead of the private samples, so it needs no credentials.
- **Web:** every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). It fetches the samples with a read-only deploy key, runs the project check and publishes the app to `lauscher.app` ([`.github/cloudflare/`](.github/cloudflare/)) and, as long as GitHub Pages is enabled, to the old address there. Nothing goes live if the check fails.
- **Android download page:** `lauscher.app/android` always offers the latest APK. Publishing a GitHub release triggers a new deployment, and [`scripts/android-release.py`](scripts/android-release.py) picks up version, size, checksum and file by itself.
- **Android:** the Capacitor project lives outside this repo. [`scripts/sync-android.sh`](scripts/sync-android.sh) copies the web files, installs the native plugins (raw-audio tuner, MIDI, local reminders, file system, share) and syncs the project.
- **iOS (on hold):** the Capacitor project also lives outside this repo. [`scripts/sync-ios.sh`](scripts/sync-ios.sh) copies the web files, installs the iOS plugins (including CoreMIDI for USB & Bluetooth LE MIDI on iOS/iPadOS/Apple Silicon macOS, local reminders and audio-session integration) and syncs the Xcode project.
- **Versions:** bumped only with `python3 scripts/bump-version.py`; see [`CHANGELOG.md`](CHANGELOG.md).

---

## License

Copyright © 2026 Jens Strauch. All rights reserved.

The source code is public for viewing only. Copying, modifying, distributing, publishing or using it commercially, in whole or in part, requires written permission. [`LICENSE.md`](LICENSE.md) has the full text in German and English. Fonts, sounds and libraries by others are covered by their own licenses, listed under [Licenses](https://lauscher.app/licenses.html?lang=en). Using the app is covered by the [Terms of Use](https://lauscher.app/terms.html?lang=en).
