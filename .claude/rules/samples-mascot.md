---
paths:
  - "samples/**"
  - "design/**"
  - "scripts/samples.sh"
  - "scripts/build-samples.py"
  - "scripts/slice-samples.py"
  - "scripts/make-sampling-midi.py"
  - "scripts/import-sfz-samples.py"
  - "scripts/build-mascot-hd.py"
  - "scripts/build-mascot-small.py"
  - "scripts/export-mascot-redraw-templates.py"
  - "scripts/mascot-fx-anchors.py"
  - "js/mascot-fx.js"
  - "js/themes-mascot.js"
---

# Samples & Maskottchen

Gemeinsame Grundregeln stehen in [AGENTS.md](../../AGENTS.md).

## Audio-Samples

- `samples/<instrument>/*.m4a` sind die Rohdateien, `samples/*-bundle.js` dieselben Samples als Base64 (keine CORS-Probleme bei `file://`). Zur Laufzeit lädt die App **nur die Bundles**. Bundles nie von Hand bearbeiten; das alte Generator-Skript `daw-sampling/process_samples.py` ist nicht im Repo.
- **Nicht-blockierendes Laden:** Instrument-Bundles stehen in index.html als Platzhalter (`data-lazy-sample` / `data-lazy-src`); audio.js lädt sie sofort im Hintergrund (`startSamplePackBundleLoading`), die Engine wartet pro Pack per `waitForSamplePackBundle`. Das Klavier holt `preloadPianoSampleBundle` schon während des Seitenstarts mit niedriger Priorität, beim ersten Besuch warten Service Worker und HD-Maskottchen darauf. Ist es beim ersten Tipp noch unterwegs, wartet `ensureAudioReadyFor` (`waitForFirstInstruments`, höchstens `SAMPLE_WAIT_MAX_MS`) mit Hinweis, statt den Ersatzklang zu spielen. Nach dem Decodieren gibt `releasePackSourceStrings` die Base64-Strings frei. Build-, Sync-, SW- und Prüfskripte erfassen Platzhalter über `data-lazy-src`; das Mobile-Bundle bettet sie normal ein. Die Maskottchen-Bundles bleiben normale Skripte.
- **Nicht im öffentlichen Repo:** Audio-Samples liegen im privaten Repo `jbkstr/lauscher-samples` (Checkout direkt neben diesem Repo, sonst `~/Documents/GitHub/lauscher-samples`; änderbar per `LAUSCHER_SAMPLES_DIR`) und sind hier per `.gitignore` ausgeschlossen. Öffentlich bleiben nur die Maskottchen-Grafiken (`samples/mascot*-bundle.js`, einzeln in `.gitignore` freigegeben).
  - Frischer Checkout/Worktree: zuerst `scripts/samples.sh pull` (Projekt-Check meldet fehlende Bundles; `sync-android.sh` holt sie nur, wenn sie fehlen – vor einem APK-Build im Haupt-Checkout deshalb ebenfalls `pull`).
  - Nach Änderungen: `scripts/samples.sh push ["Nachricht"]` (committet und pusht im privaten Repo auf dessen aktuellen Branch, in der Cloud also auf den Arbeitsbranch). Sample-Dateien nie im öffentlichen Repo committen.
- **Lizenz zuerst prüfen:** Neue Samples nur aus Quellen, deren Lizenz die Weitergabe einzelner Töne in einer App ausdrücklich erlaubt (z. B. CC0 oder schriftliche Erlaubnis). Kostenlose Sample-Libraries bzw. Plugins erlauben das meist **nicht** – die Ample-Sound-EULA (Ample Guitar M Lite) verbietet es in Abschnitt 6; deshalb wurde 0.10.1-beta mit 0.10.2-beta zurückgenommen. Namensnennungen in [legal.js](../../legal.js) (Lizenzen) pflegen.
- **Aufnahme-Pipeline (braucht macOS / `afconvert`):**
  1. `scripts/make-sampling-midi.py <guitar|piano>` – chromatische MIDI-Aufnahmevorlage (Layer mf/p/f) plus `cue-list.csv`.
  2. Im Sampler/der DAW als eine lange WAV nach `daw-sampling/<instrument>-recording/` exportieren (ab 0:00, inkl. 1 Takt Vorlauf).
  3. `scripts/slice-samples.py <wav>` – Einzeltöne nach `slices/`, gleicht Latenz aus, prüft Pegel.
  4. `scripts/build-samples.py <guitar|piano> <slices>` – Presets für Kanäle, Tonauswahl pro Layer, Länge, Pegelkurve und Bitrate → `samples/<instrument>/…` und `samples/<instrument>-bundle.js`.
  5. `scripts/samples.sh push`.
  - Liegt eine SFZ-Library mit Einzeltönen vor, ersetzt `scripts/import-sfz-samples.py <library.sfz> <slices>` Schritte 1–3 (Zuordnung eines MIDI-Kanals, Velocity-Gruppen → p/mf/f, kürzt Stille vor dem Anschlag). Zum Selbst-Einspielen auf einer echten Gitarre gibt es das Preset `guitar-live` (E2–C6, nur mf).
- **Klavier:** Accurate-Salamander Grand Piano V6.2e (Chisato Yamauchi, auf Basis von Salamander Grand Piano von Alexander Holm), **CC BY 3.0**. Stereo, mf jeder zweite Halbton C1–C7, p/f in kleinen Terzen C2–C6.
- **Gitarre:** Meta Steel Guitar aus Meta Open Sound (github.com/facebookincubator/Meta-open-sound), **CC0 1.0**. Pro Ton die Saite aus Kanal 1 der mitgelieferten SFZ (erste Lage, ab E4 hohe E-Saite), Mono, jeder Halbton E2–C6 in p/mf/f. Rohdaten nur lokal in `daw-sampling/meta-open-sound-meta-steel-guitar-wav/`.
- Velocity-Layer in der Engine: siehe [audio.md](audio.md).

## Maskottchen

- **Bundles:** `samples/mascot-bundle.js` / `mascot-metal-bundle.js` enthalten alle Posen in 128–168 px (reicht bis ~56 CSS-px auf 3×-Displays). Vor dem Start lädt nur `samples/mascot-start-bundle.js` (je Stimmung die erste Pose, das Logo und je eine sitzende für die Startseite), den Rest holt `loadMascotBundle` (js/themes-mascot.js) nach dem Klavier. Beide sitzenden Posen sind Kopien: Wer sie im großen Bundle ersetzt, kopiert sie neu (ein Logik-Test vergleicht). Das Metal-Maskottchen lädt erst bei Bedarf (`loadMascotMetalBundle`, js/catalogs.js).
- **HD:** `samples/mascot-hd-bundle.js` (384 px WebP aus den Gemini-Originalen, Platzhalter `data-lazy-mascot`); `loadMascotHdBundle` (js/themes-mascot.js) lädt es nach dem Start und tauscht die sichtbaren großen Maskottchen. Slots in `MASCOT_HD_SLOTS` (Startseite, Konto, Pause, Willkommen, Tagesrunde, Hausaufgaben) ziehen ihre Posen dann aus dem HD-Pool; fehlt dort eine Stimmung, bleibt die kleine Pose. Neue große Anzeigen dort eintragen bzw. `getMascotSVG(mood, { slot })` mit einem HD-Slot aufrufen.
- **Startbildschirm** (`#startupSplash`): Bär frei und groß aus `samples/mascot-splash-bundle.js` (wenige lauschende Posen in 576 px, Auswahl & Ohr-Punkt `wave` für den Notenfaden in `SPLASH_POSES` im HD-Skript); lädt früh als normales Skript hinter dem Willkommens-Assistenten und füllt beim ersten Start dessen Sprachseite, ohne Datei springt `hydrateMascotStaticSlots` mit einer kleinen Pose ein.
- **Bauen:** `python3 scripts/build-mascot-hd.py` (erzeugt HD- und Splash-Bundle; ordnet jedes Original in `design/gemini-output/` per Bildvergleich seiner Pose zu und stellt frei; im Worktree `--src` auf den Haupt-Checkout setzen).
- **Neue Gemini-Posen:** erst `python3 scripts/build-mascot-small.py add --look <standard|metal> --mood <stimmung> <bilder>` ins normale Bundle (168 px, Freistellen & Farbangleich wie im HD-Skript), dann das HD-Bundle neu bauen. `build-mascot-small.py replace <neuzeichnungen> [--preview bild.png]` ersetzt kleine Posen durch ihre Neuzeichnung (gleicher Platz, Farben angeglichen).
- **Transparente Originale:** Seit Nano Banana 3 liefert Gemini PNGs mit echtem Alphakanal (Leitfaden verlangt sie seit 10.12.2026). `load_original()` / `has_real_alpha()` im HD-Skript erkennen sie (≥ 5 % durchsichtig, Rand fast durchsichtig); `cutout()` übernimmt dann den Alphakanal direkt (nur Rauschen unter `ALPHA_FLOOR` und das Wasserzeichen-Eck fallen weg), unter voll durchsichtigen Pixeln steht Weiß. Weiße JPG/PNG laufen unverändert über das Freistellen; ist deren Rand nicht durchgehend weiß (gemaltes Schachbrett, Schatten), warnt das Skript. Für transparente Originale braucht es keine `BACKGROUND_HOLES`.
- **Lücken freistellen:** Eingeschlossene reinweiße Flächen (nur weiße Originale) (zwischen Arm und Körper, Kabel- und Ständer-Schlaufen …) werden durchsichtig, wenn die kleine Pose dort durchsichtig ist (`hole_is_background`) oder die Lücke in `BACKGROUND_HOLES` (HD-Skript, Punkte in Prozent der Pose, einzeln auf dunklem Grund geprüft) steht; Augen, Zähne, Notenblätter & Buchseiten bleiben weiß. Neue Posen nach dem Bauen auf dunklem Grund prüfen und übersehene Lücken eintragen; `build-mascot-small.py fix-holes [--preview bild.png]` macht sie dann auch in den kleinen Posen durchsichtig (Punkte mit `"hd"` lässt es aus, wenn die kleine Pose dort anders gezeichnet ist).
- **Gemini-Referenzen:** `python3 scripts/build-gemini-references.py [--screens <ordner>]` baut `lauscher-references.pdf`, `references/` und `poses/` im Kit aus dem HD-Bundle neu. Nach dem Einbau neuer Posen laufen lassen und den Nutzer erinnern, den Skill per „Replace skill“ neu hochzuladen. Seitenliste in SKILL.md bei neuen Seiten anpassen.
- **Posen ohne Original** lässt der Nutzer in Gemini neu zeichnen (Anleitung [design/gemini-visual-kit/redraw-hd.md](../../design/gemini-visual-kit/redraw-hd.md), Vorlagen per `python3 scripts/export-mascot-redraw-templates.py` nach `design/gemini-redraw/templates/`). Dateien namens `hd_<standard|metal>_<stimmung>_<nr>` ordnet das Build-Skript direkt über den Namen zu (Nummer = Platz in der Varianten-Liste, ab 1). Bilder erstellt der Nutzer in Gemini; die KI baut sie nur ein.
- **Gezeichnete Effekte ([js/mascot-fx.js](../../js/mascot-fx.js), Mockup „Lauscher-Effekte im Takt“, Dez. 2026):** Stimmungszeichen liegen nicht im Bild, sondern als eigene `svg.mascot-fx` darüber (`renderMascotFx`, aufgerufen von `rotateMascotSlot`; die Sticker-Stanzkante sitzt deshalb nur am Bild-SVG). Gewählt: Startbildschirm & Startseite = Notenfaden ins Ohr, Bühnen-Sticker beim Lauschen = Tuschebögen, Frage = gezeichneter Haken, Warten & Freude = nur die Pose (Warten atmet ruhig), richtige Antwort = Resonanz (`playMascotFxResonance`: Ringe um die Kachel, Bühne hellt sich von unten auf, Bär nickt; ab 3 in Folge 2 Ringe, Serien-Meilenstein ab 5 zusätzlich Bühnenring). Farben nur über die Pigmente `--fx-moss/-terra/-slate/-ink`, Zeiten im Raster 120/240/480/960 ms, `prefers-reduced-motion` zeigt den Endzustand.
- **Effekt-Anker:** Jede Lausch- & Frage-Pose aller vier Pools braucht einen Eintrag in `MASCOT_FX_ANCHORS` (`[x %, y %, Seite]`; Lauschen: direkt außerhalb des lauschenden Ohrs, Frage: Mitte der freien Ecke für den Haken), Schlüssel ist ein Fingerabdruck der Bild-URI (`getMascotFxPoseKey`), nicht die Listenposition. Ohne Anker erscheint kein Zeichen; ein Logik-Test meldet fehlende und verwaiste Anker. Nach neuen Posen `python3 scripts/mascot-fx-anchors.py --preview bild.png` (Vorschläge für Frage-Posen, Kontaktbogen mit Raster) und Lausch-Ohren von Hand setzen.
