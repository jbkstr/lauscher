// =====================================================
// VORMACHEN-DEMO / INTERAKTIVER TUTORIAL-MODUS
// Zeigt pro Übungsmechanik eine kompakte Live-Beispielrunde
// mit Audio, Fokus-Spotlight und visueller Antwort-Hervorhebung.
// =====================================================
"use strict";

const _exTutorial = {
  active: false,
  phase: "idle", // "idle" | "intro" | "lens" | "guided-listen" | "guided-act" | "guided-done" | "guided-lupe" | "listen" | "demo" | "done"
  token: 0,
  loadGen: 0,
  groupId: null,
  timers: [],
  autoPlayTimer: null,
  spotlightEls: [],
  markedEls: [],
  demoEx: null,
  lensState: null,
  guidedHeard: false,
  lupeState: null,
  lupeRafId: null,
  multiStepState: null,
  midiStepState: null,
  singDemoHint: "",
  captureCleanup: null
};

// Stufe 3 (Stützräder): reine Sitzungs-Hilfe für die ersten 2 echten Aufgaben nach der Demo
const _exScaffold = {
  active: false,
  groupId: null,
  remaining: 0,
  total: 2,
  tipOpen: false,
  justActivated: false,
  solvedEx: null,
  graduated: false,
  graduatedText: "",
  lastGraduatedIdx: -1
};

function pickNextGraduatedScaffoldText() {
  const pool = [
    () => tr("Stark gemacht – jetzt bist du bereit, alleine weiterzuüben!", "Great job — you’re ready to practice on your own now!"),
    () => tr("Du hast den Dreh raus – ab jetzt übernimmt dein eigenes Ohr!", "You’ve got the hang of it — your own ear takes over from here!"),
    () => tr("Klasse Aufwärmrunde! Ab jetzt geht es frei weiter.", "Awesome warm-up! You’re flying solo from here."),
    () => tr("Sitzt! Die Stützräder sind ab – viel Spaß beim freien Üben!", "Locked in! Training wheels are off — enjoy practicing freely!"),
    () => tr("Super Einstieg! Vertrau ab hier einfach deinem Gehör.", "Great start! Trust your ear from here on out."),
    () => tr("Bereit zum Abheben – ab jetzt übst du ganz selbstständig!", "Ready for takeoff — you’re practicing all on your own now!")
  ];
  let idx = Math.floor(Math.random() * pool.length);
  if (pool.length > 1 && idx === _exScaffold.lastGraduatedIdx) {
    idx = (idx + 1) % pool.length;
  }
  _exScaffold.lastGraduatedIdx = idx;
  return pool[idx]();
}

// Nutzer-Feedback: längere Pausen wirkten, als hinge die App
const TUTORIAL_AUTO_START_DELAY_MS = 600;

function isExerciseTutorialsEnabled() {
  return state?.profile?.exerciseTutorials !== false;
}

function getSeenTutorialSet() {
  const list = Array.isArray(state?.profile?.seenTutorials) ? state.profile.seenTutorials : [];
  return new Set(list);
}

function markTutorialGroupSeen(groupId) {
  if (!groupId) return;
  if (!state.profile) state.profile = createDefaultProfile();
  const list = Array.isArray(state.profile.seenTutorials) ? [...state.profile.seenTutorials] : [];
  if (!list.includes(groupId)) {
    list.push(groupId);
    state.profile.seenTutorials = list.slice(-SEEN_TUTORIALS_MAX);
    saveUserProfile(state.profile);
  }
}

function setExerciseTutorialsPreference(enabled) {
  if (!state.profile) state.profile = createDefaultProfile();
  state.profile.exerciseTutorials = Boolean(enabled);
  saveUserProfile(state.profile);
  syncTutorialSettingsControls();
}

function resetSeenExerciseTutorials() {
  if (!state.profile) state.profile = createDefaultProfile();
  state.profile.seenTutorials = [];
  state.profile.exerciseTutorials = true;
  saveUserProfile(state.profile);
  syncTutorialSettingsControls();
  if (typeof showAppToast === "function") {
    showAppToast(
      tr("Alle Übungs-Einführungen wurden zurückgesetzt.", "All exercise tutorials have been reset."),
      "info"
    );
  }
}

function syncTutorialSettingsControls() {
  const on = isExerciseTutorialsEnabled();
  document.querySelectorAll("[data-ex-tutorials]").forEach(btn => {
    const active = (btn.dataset.exTutorials === "on") === on;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll("[data-ex-tutorials-switch]").forEach(btn => {
    btn.setAttribute("aria-checked", String(on));
  });
}

function getTutorialGroupId(ex = state?.currentExercise) {
  if (!ex || !ex.type) return null;
  const type = String(ex.type);
  const registeredGroup = getExerciseModeHandler(type, "tutorialGroup");
  if (typeof registeredGroup === "function") return registeredGroup(ex);
  if (typeof registeredGroup === "string") return registeredGroup;
  // Alias: cadence-endings / cadence-endings-minor erzeugen Aufgaben mit ex.type === "cadence-ending"
  if (type === "cadence-ending") return "cadence-ending";
  return null;
}

function getTutorialMeta(groupId, ex) {
  switch (groupId) {
    case "cadence":
      return {
        title: tr("So funktioniert: Kadenz", "How it works: Cadence"),
        intro: tr(
          "Höre die 4 Takte der Kadenz, erkenne die fehlende Akkordstufe und tippe sie unten an.",
          "Listen to the 4-bar cadence, spot the missing chord degree, and tap it below."
        ),
        listen: tr(
          "Hör zu: Die 4 Takte laufen oben mit – achte besonders auf den markierten Zieltakt.",
          "Listen closely: the 4 bars play at the top — focus on the highlighted target bar."
        ),
        answerPrompt: (lbl) => tf(
          "Das war {lbl}! Tippe genau auf diese Kachel, um zu lösen.",
          "That was {lbl}! Tap this tile to answer.",
          { lbl }
        )
      };
    case "interval":
      return {
        title: tr("So funktioniert: Intervalle", "How it works: Intervals"),
        intro: tr(
          "Vergleiche den Abstand zwischen den beiden Tönen und wähle unten das passende Intervall.",
          "Compare the distance between the two notes and pick the matching interval below."
        ),
        listen: tr(
          "Hör zu: Erst der Ausgangston, dann der Zielton – achte auf den Abstand dazwischen.",
          "Listen: notice the distance between the reference note and the target note."
        ),
        answerPrompt: (lbl) => tf(
          "Das gesuchte Intervall ist {lbl} – die passende Kachel leuchtet unten auf.",
          "The target interval is {lbl} — the matching tile lights up below.",
          { lbl }
        )
      };
    case "chord":
      return {
        title: tr("So funktioniert: Akkorde", "How it works: Chords"),
        intro: tr(
          "Höre dir den Klang oder die Lage des Akkords an und wähle unten den passenden Typ.",
          "Listen to the chord quality or inversion and select the matching tile below."
        ),
        listen: tr(
          "Hör zu: Achte auf den Gesamtklang (hell, dunkel, gespannt) und den tiefsten Ton.",
          "Listen: focus on the overall color (bright, dark, tense) and the bass note."
        ),
        answerPrompt: (lbl) => tf(
          "Dieser Akkord ist {lbl} – wähle unten die markierte Kachel.",
          "This chord is {lbl} — choose the highlighted tile below.",
          { lbl }
        )
      };
    case "modes":
      return {
        title: tr("So funktioniert: Tonleitern & Modi", "How it works: Scales & Modes"),
        intro: tr(
          "Der Grundton gibt dir Halt – erkenne am typischen Charakterton den Modus und tippe ihn an.",
          "The root gives you an anchor — spot the mode by its signature color and tap it below."
        ),
        listen: tr(
          "Hör zu: Achte auf die besondere Klangfarbe über dem Grundton.",
          "Listen: focus on the characteristic color tone over the root."
        ),
        answerPrompt: (lbl) => tf(
          "Diese Klangfarbe gehört zu {lbl} – tippe unten auf die hervorgehobene Kachel.",
          "That color belongs to {lbl} — tap the highlighted tile below.",
          { lbl }
        )
      };
    case "solfege":
      return {
        title: tr("So funktioniert: Solfège", "How it works: Solfège"),
        intro: tr(
          "Erst hörst du die Tonart-Kadenz, dann einen einzelnen Zielton – tippe seine Taste auf der Klaviatur.",
          "First you hear the key cadence, then one target note — tap its key on the keyboard."
        ),
        listen: tr(
          "Hör zu: Die Kadenz verankert Do – merk dir danach genau den einzelnen Zielton.",
          "Listen: the cadence anchors Do — then focus on the single target pitch."
        ),
        answerPrompt: (lbl) => tf(
          "Das war {lbl}! Nach dem Antippen löst sich der Ton musikalisch zu Do auf.",
          "That was {lbl}! After tapping, the note resolves musically back to Do.",
          { lbl }
        )
      };
    case "melody":
      return {
        title: tr("So funktioniert: Melodie", "How it works: Melody"),
        intro: tr(
          "Höre die kurze Melodie und spiele sie anschließend Ton für Ton auf der Klaviatur nach.",
          "Listen to the short melody, then play it back note by note on the keyboard."
        ),
        listen: tr(
          "Hör zu: Die Töne laufen oben der Reihe nach durch.",
          "Listen: follow the melody slots along the top."
        ),
        answerPrompt: () => tr(
          "Jetzt wird Ton für Ton auf der Klaviatur nachgespielt – jede richtige Taste löst den nächsten Platz.",
          "Now play back note by note on the keyboard — each correct key fills the next slot."
        )
      };
    case "melody-dictation":
      return {
        title: tr("So funktioniert: Melodie-Diktat", "How it works: Melody Dictation"),
        intro: tr(
          "Wähle für jeden Ton der Melodie sowohl die richtige Klaviatur-Taste als auch den Notenwert.",
          "For each note of the melody, pick both the right keyboard key and its rhythmic note value."
        ),
        listen: tr(
          "Hör zu: Merke dir Melodieverlauf und Rhythmus der Phrase.",
          "Listen: memorize both the pitch contour and the rhythm of the phrase."
        ),
        answerPrompt: () => tr(
          "Pro Platz erst Taste antippen, dann den passenden Notenwert wählen – schon rückt der nächste Ton nach.",
          "For each slot, tap the key and the matching note value to advance."
        )
      };
    case "rhythm-dictation":
      return {
        title: tr("So funktioniert: Rhythmus-Diktat", "How it works: Rhythm Dictation"),
        intro: tr(
          "Höre den 4-Schlag-Rhythmus und setze unten für jede Zählzeit das passende Notenbild ein.",
          "Listen to the 4-beat rhythm and pick the matching rhythm pattern for each beat below."
        ),
        listen: tr(
          "Hör zu: Nach dem Einzähler erklingt das Muster über 4 Zählzeiten.",
          "Listen: after the count-in, the 4-beat pattern plays."
        ),
        answerPrompt: () => tr(
          "Jetzt werden die 4 Zählzeiten nacheinander über die Rhythmus-Kacheln unten eingetragen.",
          "Now each of the 4 beats is filled in step by step using the rhythm tiles below."
        )
      };
    case "rhythm-tap":
      return {
        title: tr("So funktioniert: Rhythmus klopfen", "How it works: Rhythm Tap"),
        intro: tr(
          "Nach dem Einzähler hörst du das Muster – danach klopfst du es exakt im Takt auf das Pad.",
          "After the count-in you hear the pattern — then tap it right in time on the pad."
        ),
        listen: tr(
          "Hör zu & schau aufs Pad: Erst der Einzähler, dann blitzt das Pad genau auf jedem Ziel-Schlag auf.",
          "Listen & watch the pad: after the count-in, the pad flashes on every target beat."
        ),
        answerPrompt: () => tr(
          "Schau genau hin: Immer wenn das Pad aufblitzt, wird geklopft!",
          "Watch closely: tap the pad right whenever it flashes!"
        )
      };
    case "rhythm-choice":
      return {
        title: tr("So funktioniert: Taktart & Groove", "How it works: Meter & Groove"),
        intro: tr(
          "Achte auf den betonten ersten Schlag und das Grundmuster – wähle dann unten die passende Kachel.",
          "Listen for the accented beat one and the feel — then pick the matching tile below."
        ),
        listen: tr(
          "Hör zu: Zähle leise bis zur nächsten betonten Eins mit.",
          "Listen: quietly count along until the next accented beat one."
        ),
        answerPrompt: (lbl) => tf(
          "Das gehörte Muster ist {lbl} – tippe unten auf diese Kachel.",
          "That pattern is {lbl} — tap this tile below.",
          { lbl }
        )
      };
    case "notation-keys":
      return {
        title: tr("So funktioniert: Notenlesen", "How it works: Sight-Reading"),
        intro: tr(
          "Lies immer die vorderste markierte Note links im Notensystem ab und tippe die passende Taste.",
          "Always read the leftmost highlighted note on the staff and tap its key on the keyboard."
        ),
        listen: tr(
          "Schau auf die erste Note links im System (inklusive Vorzeichen).",
          "Look at the leftmost note on the staff (including any key signature or accidental)."
        ),
        answerPrompt: (lbl) => tf(
          "Diese Note ist {lbl} – tippe die markierte Taste, dann rückt die nächste Note nach.",
          "This note is {lbl} — tap the marked key and the next note slides in.",
          { lbl }
        )
      };
    case "modulation":
    case "phrase-errors":
    case "phrase-features":
      return { title: getLocalizedMixModeLabel(groupId), intro: phraseHint(groupId, ex.level),
        listen: phrasePrompt(ex), answerPrompt: lbl => tf("{lbl} erkannt ✓", "Spotted {lbl} ✓", { lbl }) };
    case "voice-listening":
      return {
        title: getLocalizedMixModeLabel(groupId),
        intro: tr("Höre zuerst den ganzen Satz und wähle dann die passende Notenzeile.", "Listen to the full texture first, then pick the matching notation line."),
        listen: getVoiceListeningPromptText(ex?.targetVoiceId || "upper"),
        answerPrompt: lbl => tf("{lbl} erkannt ✓", "Spotted {lbl} ✓", { lbl })
      };
    case "notation-key-id":
    case "notation-scales":
    case "notation-meter":
      return {
        title: notationTheoryTitle(groupId), intro: notationTheoryHint(groupId),
        listen: notationTheoryPrompt(ex), answerPrompt: lbl => tf("{lbl} erkannt ✓", "Spotted {lbl} ✓", { lbl })
      };
    case "notation-melody-entry":
      return { title: melodyEntryTitle(), intro: melodyEntryHint(), listen: melodyEntryPrompt(), answerPrompt: melodyEntryHint };
    case "notation-rhythm-entry":
      return { title: rhythmEntryTitle(), intro: rhythmEntryHint(), listen: rhythmEntryPrompt(), answerPrompt: rhythmEntryHint };
    case "notation-melody-dictation":
      return { title: melodyDictationTitle(), intro: melodyDictationHint(), listen: melodyDictationPrompt(), answerPrompt: melodyDictationHint };
    case "notation-two-voice":
      return { title: twoVoiceDictationTitle(), intro: twoVoiceDictationHint(), listen: twoVoiceDictationTitle(), answerPrompt: twoVoiceDictationHint };
    case "cadence-dictation":
      return { title: cadenceDictationTitle(), intro: cadenceDictationHint(), listen: cadenceDictationTitle(), answerPrompt: cadenceDictationHint };
    case "notation-chord-build":
      return { title: chordEntryTitle(), intro: chordEntryHint(), listen: notationBuildPrompt(ex), answerPrompt: chordEntryHint };
    case "notation-build":
      return { title: notationBuildTitle(), intro: notationBuildHint(), listen: notationBuildPrompt(ex), answerPrompt: notationBuildHint };
    case "notation-intervals":
      return {
        title: getNotationIntervalTitle(), intro: getNotationIntervalHint(),
        listen: getNotationIntervalPrompt(),
        answerPrompt: (lbl) => (typeof getNotationIntervalActText === "function" ? getNotationIntervalActText(lbl) : String(lbl || ""))
      };
    case "notation-chords":
      return {
        title: tr("So funktioniert: Akkorde lesen", "How it works: Chord Reading"),
        intro: tr(
          "Lies den vordersten Akkord im Notensystem von unten nach oben und wähle die passende Kachel.",
          "Read the leftmost chord on the staff from bottom to top and pick the matching tile."
        ),
        listen: tr(
          "Schau auf den markierten Akkord links – Grundton, Terz und Klangfarbe bestimmen die Antwort.",
          "Inspect the highlighted chord on the left — root, third, and intervals determine the answer."
        ),
        answerPrompt: (lbl) => tf(
          "Der notierte Akkord ist {lbl} – tippe unten auf die passende Kachel.",
          "The written chord is {lbl} — tap the matching tile below.",
          { lbl }
        )
      };
    case "notation-symbols":
      return {
        title: tr("So funktioniert: Symbole & Begriffe", "How it works: Symbols & Terms"),
        intro: tr(
          "Sieh dir das Zeichen oder die Frage oben an und wähle unten die passende Bedeutung.",
          "Look at the symbol or prompt above and pick the matching meaning below."
        ),
        listen: tr(
          "Schau genau hin – das Zeichen bestimmt Lautstärke, Tempo oder Ablauf.",
          "Take a close look — the marking tells you dynamics, tempo, or flow."
        ),
        answerPrompt: (lbl) => tf(
          "Die richtige Antwort ist {lbl} – tippe unten auf diese Kachel.",
          "The right answer is {lbl} — tap this tile below.",
          { lbl }
        )
      };
    case "sing-voice":
      return {
        title: getSingMatchModeTitle("sing-voice"),
        intro: singVoiceHint(), listen: singVoiceHint(), answerPrompt: singVoiceHint
      };
    case "sing-sight":
      return {
        title: getSingMatchModeTitle("sing-sight"),
        intro: singSightHint(),
        listen: singSightHint(),
        answerPrompt: singSightInstruction
      };
    case "sing-melody":
      return {
        title: tr("So funktioniert: Melodien treffen", "How it works: Sing Melodies"),
        intro: tr(
          "Lauscher spielt dir 3 bis 5 langsame Töne vor – danach singst oder summst du die ganze Tonfolge der Reihe nach nach.",
          "Lauscher plays 3 to 5 slow notes — then you sing or hum the whole phrase back in order."
        ),
        listen: tr(
          "Hör dir die Tonfolge ruhig an und merk dir ihren Verlauf.",
          "Listen calmly to the phrase and remember its contour."
        ),
        answerPrompt: () => tr(
          "Sing alle Töne nacheinander über das Mikrofon-Pad – tippe am Ende aufs Pad, wenn du fertig bist.",
          "Sing all notes in order using the microphone pad — tap the pad when you’re done."
        )
      };
    case "sing-match":
      return {
        title: tr("So funktioniert: Nachsingen", "How it works: Sing Match"),
        intro: tr(
          "Lauscher spielt dir zuerst den Startton vor – danach singst oder summst du den gesuchten Ton nach (Oktave egal).",
          "Lauscher plays the reference first — then you sing or hum the target note (any octave)."
        ),
        listen: tr(
          "Hör dir den Ausgangston an und merke dir die Zielhöhe.",
          "Listen to the starting note and hear the target pitch in your head."
        ),
        answerPrompt: (lbl) => tf(
          "Gesucht ist {lbl} – sing den Ton kurz und ruhig über das Mikrofon-Pad.",
          "The target is {lbl} — sing the note steadily using the microphone pad.",
          { lbl }
        )
      };
    case "midi-play":
      return {
        title: tr("So funktioniert: Aktiv spielen", "How it works: Active Playing"),
        intro: tr(
          "Spiele das gesuchte Intervall, den Akkord oder die Tonleiter direkt auf deinem MIDI-Keyboard oder der Bildschirm-Klaviatur.",
          "Play the target interval, chord, or scale directly on your MIDI keyboard or the on-screen keyboard."
        ),
        listen: tr(
          "Hör dir zuerst den Ausgangston an.",
          "Listen to the starting note first."
        ),
        answerPrompt: (lbl) => tf(
          "Spiele {lbl} auf den markierten Tasten.",
          "Play {lbl} on the highlighted keys.",
          { lbl }
        )
      };
    case "soundstage": {
      const instName = typeof getSoundstageInstrumentLabel === "function"
        ? getSoundstageInstrumentLabel(ex?.targetInstrumentId)
        : "";
      const lvl = ex?.level || 1;
      return {
        title: tr("So funktioniert: Stereobild & Panorama", "How it works: Soundstage & Panorama"),
        intro: lvl === 4
          ? tr(
              "Setze am besten Kopfhörer auf. Höre den Mehrspur-Mix und ordne alle 3 gesuchten Instrumente ihrer Position zwischen Links und Rechts zu.",
              "Headphones work best here. Listen to the multi-track mix and place all 3 target instruments across Left to Right."
            )
          : (lvl === 3
              ? tr(
                  "Setze am besten Kopfhörer auf. Höre den Mehrspur-Mix und schiebe den Regler unten auf die gehörte Stereo-Position des gesuchten Instruments.",
                  "Headphones work best here. Listen to the multi-track mix and move the slider below to the target instrument’s stereo position."
                )
              : tr(
                  "Setze am besten Kopfhörer auf. Höre den Mehrspur-Mix, achte auf das gesuchte Instrument und tippe unten seine Position zwischen Links und Rechts.",
                  "Headphones work best here. Listen to the multi-track mix, focus on the target instrument, and tap its position from Left to Right below."
                )),
        listen: lvl === 4
          ? tr(
              "Hör in den gesamten Mix hinein und achte auf die Positionen der 3 gesuchten Instrumente im Stereobild.",
              "Listen across the whole mix and notice where the 3 target instruments sit in the stereo field."
            )
          : tf(
              "Hör genau auf „{inst}“ im Mix – kommt es eher von links, aus der Mitte oder von rechts?",
              "Listen closely for “{inst}” in the mix — does it come from the left, center, or right?",
              { inst: instName }
            ),
        answerPrompt: (lbl) => lvl === 4
          ? tf(
              "So verteilen sich die 3 Instrumente: {lbl}. Wähle oben jedes Instrument und tippe seine Zone.",
              "Here is where the 3 instruments sit: {lbl}. Pick each instrument above and tap its zone.",
              { lbl }
            )
          : (lvl === 3
              ? tf(
                  "„{inst}“ sitzt bei {lbl} – schiebe den Regler auf diese Position und bestätige. Gleich hörst du es noch einmal solo.",
                  "“{inst}” sits at {lbl} — move the slider there and confirm. Next you’ll hear it solo once.",
                  { inst: instName, lbl }
                )
              : tf(
                  "„{inst}“ sitzt {lbl} – tippe unten auf die hervorgehobene Kachel. Gleich hörst du es noch einmal solo.",
                  "“{inst}” sits at {lbl} — tap the highlighted tile below. Next you’ll hear it solo once.",
                  { inst: instName, lbl }
                ))
      };
    }
    case "production":
      return {
        title: tr("So funktioniert: Frequenz- & EQ-Training", "How it works: Frequency & EQ"),
        intro: ex?.type === "prod-eq-noise"
          ? tr(
              "Vergleiche das neutrale Rauschen mit dem EQ-Boost und wähle das angehobene Frequenzband.",
              "Compare the neutral noise against the EQ boost and pick the boosted frequency band."
            )
          : tr(
              "Höre die reine Tonhöhe des Sinustons und ordne sie unten der passenden Frequenz zu.",
              "Listen to the pure sine pitch and match it to its frequency tile below."
            ),
        listen: ex?.type === "prod-eq-noise"
          ? tr(
              "Hör zu: Erst neutrales Rauschen, dann schaltet der EQ-Boost dazu.",
              "Listen: first neutral noise, then the EQ boost switches in."
            )
          : tr(
              "Hör zu: Präge dir die Höhe des Sinustons ein.",
              "Listen: focus on the exact pitch of the sine wave."
            ),
        answerPrompt: (lbl) => tf(
          "Die gesuchte Frequenz ist {lbl} – tippe unten auf die hervorgehobene Kachel.",
          "The target frequency is {lbl} — tap the highlighted tile below.",
          { lbl }
        )
      };
    case "intonation":
      return {
        title: tr("So funktioniert: Intonation", "How it works: Intonation"),
        intro: tr(
          "Höre den Zielton über dem Bezug und entscheide, ob er zu tief, sauber oder zu hoch klingt.",
          "Listen to the target pitch over the reference and decide if it is too low, in tune, or too high."
        ),
        listen: tr(
          "Hör auf Schwebung („Wabern“) – ruhig bedeutet sauber.",
          "Listen for beating (“wobbling”) — smooth means in tune."
        ),
        answerPrompt: (lbl) => tf(
          "Die passende Antwort ist {lbl} – tippe unten auf die hervorgehobene Kachel.",
          "The matching answer is {lbl} — tap the highlighted tile below.",
          { lbl }
        )
      };
    default:
      return {
        title: tr("So funktioniert diese Übung", "How this exercise works"),
        intro: tr(
          "Höre die Aufgabe an und wähle anschließend unten die passende Antwort.",
          "Listen to the prompt and select the matching answer below."
        ),
        listen: tr("Hör genau hin – das Beispiel läuft gerade.", "Listen closely — the example is playing."),
        answerPrompt: (lbl) => tf("Die Lösung ist {lbl}.", "The answer is {lbl}.", { lbl })
      };
  }
}

function isExerciseTutorialActive() {
  return Boolean(_exTutorial.active);
}

function isExerciseTutorialRunning() {
  return Boolean(
    _exTutorial.active && (
      _exTutorial.phase === "listen"
      || _exTutorial.phase === "demo"
      || _exTutorial.phase === "guided-listen"
      || _exTutorial.phase === "guided-lupe"
    )
  );
}

function detachTutorialCaptureListeners() {
  if (typeof _exTutorial.captureCleanup === "function") {
    try { _exTutorial.captureCleanup(); } catch (_) {}
  }
  _exTutorial.captureCleanup = null;
}

function clearTutorialTimers() {
  _exTutorial.timers.forEach(id => clearTimeout(id));
  _exTutorial.timers = [];
  if (_exTutorial.autoPlayTimer !== null) {
    clearTimeout(_exTutorial.autoPlayTimer);
    _exTutorial.autoPlayTimer = null;
  }
  if (_exTutorial.lupeRafId !== null && typeof cancelAnimationFrame === "function") {
    cancelAnimationFrame(_exTutorial.lupeRafId);
    _exTutorial.lupeRafId = null;
  }
}

function scheduleTutorialTimer(fn, delayMs, token = _exTutorial.token) {
  const id = setTimeout(() => {
    _exTutorial.timers = _exTutorial.timers.filter(t => t !== id);
    if (!_exTutorial.active || _exTutorial.token !== token || state.currentView !== "exercise") return;
    fn();
  }, Math.max(0, Math.round(delayMs)));
  _exTutorial.timers.push(id);
  return id;
}

/**
 * Übungstyp-spezifisches Timing-Profil (alle Werte in ms):
 * - readLeadMs:        ruhige Lesezeit für Schritt 1, bevor der erste Ton erklingt
 * - postAudioPauseMs:  Auskling- & Denk-Pause nach Audio-Ende vor Schritt 2
 * - answerLeadMs:      Lesezeit in Schritt 2 vor Start der Animation / Bestätigung
 * - stepMs:            Abstand zwischen Einzelschritten bei Mehr-Schritt-Übungen
 */
function getTutorialTimingProfile(groupId, ex) {
  switch (groupId) {
    case "cadence":
    case "cadence-ending":
      return { readLeadMs: 1400, postAudioPauseMs: 1300, answerLeadMs: 900, stepMs: 0 };
    case "interval":
      return { readLeadMs: 1300, postAudioPauseMs: 1300, answerLeadMs: 900, stepMs: 0 };
    case "chord":
      return { readLeadMs: 1300, postAudioPauseMs: 1300, answerLeadMs: 900, stepMs: 0 };
    case "modes":
      return { readLeadMs: 1400, postAudioPauseMs: 1300, answerLeadMs: 900, stepMs: 0 };
    case "solfege":
      return { readLeadMs: 1500, postAudioPauseMs: 1300, answerLeadMs: 1100, stepMs: 0 };
    case "melody":
      return { readLeadMs: 1300, postAudioPauseMs: 1300, answerLeadMs: 2000, stepMs: 1050 };
    case "melody-dictation":
      return { readLeadMs: 1600, postAudioPauseMs: 1300, answerLeadMs: 2300, stepMs: 1450 };
    case "rhythm-dictation":
      return { readLeadMs: 1500, postAudioPauseMs: 1300, answerLeadMs: 2100, stepMs: 1100 };
    case "rhythm-tap":
      return { readLeadMs: 1600, postAudioPauseMs: 1100, answerLeadMs: 2200, stepMs: 0 };
    case "rhythm-choice":
      return { readLeadMs: 1300, postAudioPauseMs: 1300, answerLeadMs: 900, stepMs: 0 };
    case "notation-keys":
      return { readLeadMs: 1300, postAudioPauseMs: 2000, answerLeadMs: 900, stepMs: 0 };
    case "notation-chords":
      return { readLeadMs: 1500, postAudioPauseMs: 2300, answerLeadMs: 900, stepMs: 0 };
    case "soundstage":
      return { readLeadMs: 1400, postAudioPauseMs: 900, answerLeadMs: 850, stepMs: 1100 };
    case "production":
      return ex?.type === "prod-eq-noise"
        ? { readLeadMs: 1600, postAudioPauseMs: 1100, answerLeadMs: 900, stepMs: 0 }
        : { readLeadMs: 1400, postAudioPauseMs: 1300, answerLeadMs: 900, stepMs: 0 };
    default:
      return { readLeadMs: 1300, postAudioPauseMs: 1300, answerLeadMs: 900, stepMs: 0 };
  }
}

// Fokus: Karte (Stufe 1) und Kasten in der Bühne (ab Stufe 2) entstehen bei jedem Schritt neu. Wer sie neu zeichnet oder schließt,
// ruft vorher const restoreFocus = rememberTutorialFocus() auf und danach restoreFocus(). Im selben Schritt bleibt der Fokus auf
// seinem Knopf. Ist der Knopf weg, geht er an den Anfang des neuen Schritts, nach der Einführung an den Anfang der Übung.
// Nie auf einen anderen Knopf: Gehaltenes Enter löste ihn gleich mit aus.
function rememberTutorialFocus() {
  const active = document.activeElement;
  const box = active?.closest?.("#exerciseTutorialCard, #stageTutorialCoach");
  if (!box) return () => {};
  const selector = active === box ? null : getControlSelector(active);
  const showRing = active.matches(":focus-visible");
  return () => {
    if (!isControlFocusLost()) return;
    const next = ["exerciseTutorialCard", "stageTutorialCoach"].map(id => document.getElementById(id)).find(el => el?.getClientRects().length);
    const button = selector && next?.querySelector(selector);
    if (button) button.focus(showRing ? { preventScroll: true } : { preventScroll: true, focusVisible: false });
    else focusViewStart(next, { showRing });
  };
}

// Die Karte liegt über der Übung. Ohne eigenen Fokus führte Tab erst durch alles, was sie verdeckt
function focusTutorialCard() {
  focusViewStart(document.getElementById("exerciseTutorialCard"), { showRing: Boolean(document.activeElement?.matches?.(":focus-visible")) });
}

function setTutorialBackdropVisible(visible) {
  document.getElementById("exerciseTutorialBackdrop")?.classList.toggle("hidden", !visible);
}

/** Mitsing-Karte an den Tutorial-Zustand anpassen (offen → zu, beendet → wieder erlaubt). */
function syncSingAlongForTutorial(starting) {
  if (starting && typeof deferSingAlongIntroForTutorial === "function") {
    deferSingAlongIntroForTutorial(_exTutorial.demoEx || state?.currentExercise);
  }
  if (typeof syncSingAlongUI === "function") syncSingAlongUI();
  if (typeof queueFitExerciseLayout === "function") queueFitExerciseLayout(true);
}

function clearTutorialSpotlights() {
  _exTutorial.spotlightEls.forEach(el => el?.classList?.remove("tutorial-spotlight"));
  _exTutorial.spotlightEls = [];
  _exTutorial.markedEls.forEach(el => {
    el?.classList?.remove("tutorial-target-pulse", "btn-correct", "key-correct", "is-correct", "is-hit", "bar-active", "tile-selected-pulse", "tutorial-choice-target");
  });
  _exTutorial.markedEls = [];
  document.querySelectorAll(".tutorial-choice-dimmed, .tutorial-choice-target").forEach(el => {
    el.classList.remove("tutorial-choice-dimmed", "tutorial-choice-target");
    el.removeAttribute("aria-disabled");
    if (el.dataset.prevTabindex !== undefined) {
      if (el.dataset.prevTabindex === "") el.removeAttribute("tabindex");
      else el.setAttribute("tabindex", el.dataset.prevTabindex);
      delete el.dataset.prevTabindex;
    }
  });
  const view = document.getElementById("viewExercise");
  view?.classList.remove("is-tutorial-running", "is-tutorial-guided-act");
}

function setTutorialSpotlight(elements) {
  _exTutorial.spotlightEls.forEach(el => el?.classList?.remove("tutorial-spotlight"));
  _exTutorial.spotlightEls = [];
  const list = (Array.isArray(elements) ? elements : [elements]).filter(Boolean);
  list.forEach(el => {
    el.classList.add("tutorial-spotlight");
    _exTutorial.spotlightEls.push(el);
  });
}

function markTutorialTargetEl(el, extraClasses = []) {
  if (!el) return;
  el.classList.add("tutorial-target-pulse", ...extraClasses);
  if (!_exTutorial.markedEls.includes(el)) {
    _exTutorial.markedEls.push(el);
  }
}

function renderTutorialCardActions(actionsEl, actions = []) {
  if (!actionsEl) return;
  actionsEl.innerHTML = "";
  const list = Array.isArray(actions) ? actions.filter(Boolean) : [];
  if (!list.length) return;

  const isGhostAction = (act) => act.slot === "meta" || /\bis-ghost\b/.test(act.cls || "");
  const mainActions = list.filter(act => !isGhostAction(act));
  const metaActions = list.filter(act => isGhostAction(act));

  const createBtn = (act) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = act.cls || "ex-tutorial-btn";
    btn.textContent = act.label;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      act.onClick?.();
    });
    return btn;
  };

  if (mainActions.length) {
    const row = document.createElement("div");
    row.className = `ex-tutorial-actions-row${mainActions.length === 1 ? " is-single" : ""}`;
    mainActions.forEach(act => row.appendChild(createBtn(act)));
    actionsEl.appendChild(row);
  }

  if (metaActions.length) {
    const metaRow = document.createElement("div");
    metaRow.className = "ex-tutorial-actions-meta";
    metaActions.forEach(act => metaRow.appendChild(createBtn(act)));
    actionsEl.appendChild(metaRow);
  }
}

function updateTutorialCardUI({ badge, title, text, mood = "idle", compact = false, position = "center", actions = [], lensMode = false, dots = null, richHtml = "" }) {
  const card = document.getElementById("exerciseTutorialCard");
  if (!card) return;
  const restoreFocus = rememberTutorialFocus();
  setTutorialBackdropVisible(true);
  card.classList.remove("hidden", "is-compact", "is-pos-top", "is-pos-bottom", "is-pos-center", "is-lens-mode");
  if (compact) card.classList.add("is-compact");
  if (lensMode) card.classList.add("is-lens-mode");
  card.classList.add(position === "top" ? "is-pos-top" : (position === "bottom" ? "is-pos-bottom" : "is-pos-center"));

  const badgeEl = document.getElementById("exTutorialStepBadge");
  const dotsEl = document.getElementById("exTutorialDots");
  const titleEl = document.getElementById("exTutorialTitle");
  const textEl = document.getElementById("exTutorialText");
  const richEl = document.getElementById("exTutorialRichBody");
  const actionsEl = document.getElementById("exTutorialActions");
  const mascotEl = document.getElementById("exTutorialMascot");

  if (badgeEl) badgeEl.textContent = badge || "";
  if (dotsEl) {
    if (dots && dots.total > 1) {
      dotsEl.classList.remove("hidden");
      dotsEl.innerHTML = Array.from({ length: dots.total }, (_, idx) =>
        `<span class="ex-tutorial-dot${idx === dots.active ? " is-active" : ""}"></span>`
      ).join("");
    } else {
      dotsEl.classList.add("hidden");
      dotsEl.innerHTML = "";
    }
  }
  if (titleEl) titleEl.textContent = title || "";
  if (textEl) {
    textEl.textContent = text || "";
    textEl.classList.toggle("hidden", !text);
  }
  if (richEl) {
    if (richHtml) {
      richEl.innerHTML = richHtml;
      richEl.classList.remove("hidden");
    } else {
      richEl.innerHTML = "";
      richEl.classList.add("hidden");
    }
  }

  if (mascotEl && typeof rotateMascotSlot === "function") {
    rotateMascotSlot(mascotEl, mood, { slot: "tutorial", keepIfSameMood: true });
  }

  renderTutorialCardActions(actionsEl, actions);
  restoreFocus();
}

function syncExerciseDemoButtonUI() {
  const btn = document.getElementById("exerciseDemoBtn");
  if (!btn) return;
  const hide = Boolean(state.exam?.active) || isPathCheckActive() || !getTutorialGroupId();
  btn.classList.toggle("hidden", hide);
  btn.classList.toggle("is-active", isExerciseTutorialActive());
}

function getTutorialRecipe(groupId) {
  if (groupId && typeof TUTORIAL_RECIPES !== "undefined" && Object.prototype.hasOwnProperty.call(TUTORIAL_RECIPES, groupId)) {
    return TUTORIAL_RECIPES[groupId];
  }
  return findRegisteredTutorialRecipe(groupId);
}

function stopExerciseTutorial(options = {}) {
  const restoreFocus = rememberTutorialFocus();
  const wasRunning = isExerciseTutorialRunning();
  const hadCard = _exTutorial.active;
  const wasCuratedDemo = Boolean(_exTutorial.demoEx?.isTutorialDemo || state.currentExercise?.isTutorialDemo);
  const wasSingDemo = Boolean(_exTutorial.active && getTutorialRecipe(_exTutorial.groupId)?.guided?.mode === "sing-demo");
  _exTutorial.token += 1;
  _exTutorial.loadGen += 1;
  _exTutorial.active = false;
  _exTutorial.phase = "idle";
  _exTutorial.demoEx = null;
  _exTutorial.lensState = null;
  _exTutorial.guidedHeard = false;
  _exTutorial.lupeState = null;
  _exTutorial.multiStepState = null;
  _exTutorial.midiStepState = null;
  _exTutorial.singDemoHint = "";
  if (wasSingDemo && typeof stopSingMatchCapture === "function") {
    stopSingMatchCapture();
  }
  detachTutorialCaptureListeners();
  clearTutorialTimers();
  clearTutorialSpotlights();
  setTutorialBackdropVisible(false);

  const card = document.getElementById("exerciseTutorialCard");
  if (card) {
    card.classList.add("hidden");
    card.classList.remove("is-lens-mode");
  }
  const richEl = document.getElementById("exTutorialRichBody");
  if (richEl) {
    richEl.innerHTML = "";
    richEl.classList.add("hidden");
  }
  const dotsEl = document.getElementById("exTutorialDots");
  if (dotsEl) {
    dotsEl.innerHTML = "";
    dotsEl.classList.add("hidden");
  }
  hideStageTutorialCoach();
  syncExerciseDemoButtonUI();
  if (hadCard) syncSingAlongForTutorial(false);

  if ((wasRunning || hadCard) && !options.keepPlayback) {
    stopPlayback();
  }
  const shouldRefresh = Boolean(options.refreshExercise || (wasCuratedDemo && options.refreshExercise !== false));
  if (shouldRefresh && (hadCard || wasCuratedDemo) && state.currentView === "exercise" && !state.exam?.active) {
    generateExercise();
    const freshEx = state.currentExercise;
    if (options.autoPlay && freshEx && !startsExerciseSilently(freshEx.type)) {
      if (typeof ensureAudioReady === "function") ensureAudioReady();
      _exTutorial.autoPlayTimer = setTimeout(() => {
        _exTutorial.autoPlayTimer = null;
        if (
          state.currentView !== "exercise"
          || state.exam?.active
          || state.listenOnly?.active
          || state.isPlaying
          || _exTutorial.active
          || state.currentExercise !== freshEx
        ) {
          return;
        }
        playSequence();
      }, options.autoPlayDelayMs || TUTORIAL_AUTO_START_DELAY_MS);
    }
  } else if (_exScaffold.active && state.currentView === "exercise") {
    syncExerciseTutorialStageUI(state.currentExercise);
  }
  restoreFocus();
}

/**
 * Nutzer schließt das Tutorial (✕, Escape, Android-„Zurück“): Einführung gilt als gesehen,
 * nach einer Vorführung oder einem kuratierten Beispiel gibt es eine frische Aufgabe.
 */
function dismissExerciseTutorialByUser() {
  if (!isExerciseTutorialActive()) return false;
  const shouldRefresh = _exTutorial.phase === "demo"
    || _exTutorial.phase === "done"
    || _exTutorial.phase === "guided-listen"
    || _exTutorial.phase === "guided-act"
    || _exTutorial.phase === "guided-done"
    || _exTutorial.phase === "guided-lupe";
  if (_exTutorial.groupId && (_exTutorial.phase === "intro" || _exTutorial.phase === "lens")) {
    markTutorialGroupSeen(_exTutorial.groupId);
  }
  stopExerciseTutorial({ refreshExercise: shouldRefresh });
  return true;
}

function maybeOfferExerciseTutorial(ex = state?.currentExercise) {
  if (!ex || state.currentView !== "exercise") return false;
  if (state.exam?.active || isPathCheckActive() || state.listenOnly?.active) return false;
  if (!isExerciseTutorialsEnabled()) return false;
  const groupId = getTutorialGroupId(ex);
  if (!groupId || getSeenTutorialSet().has(groupId)) return false;

  openExerciseTutorialIntro(ex, groupId, { autoOffered: true });
  return true;
}

function openExerciseTutorialIntro(ex = state?.currentExercise, explicitGroupId = null, options = {}) {
  if (!ex || state.currentView !== "exercise" || state.exam?.active) return;
  const groupId = explicitGroupId || getTutorialGroupId(ex);
  if (!groupId) return;

  if (!options._afterLazyLoad && typeof TUTORIAL_RECIPES === "undefined" && typeof ensureLazyModuleLoaded === "function") {
    const gen = ++_exTutorial.loadGen;
    ensureLazyModuleLoaded("tutorial-recipes").then(() => {
      if (_exTutorial.loadGen !== gen) return;
      if (state.currentView !== "exercise" || state.exam?.active || state.currentExercise !== ex) return;
      if (options.autoOffered && (state.listenOnly?.active || isPathCheckActive() || getSeenTutorialSet().has(groupId))) return;
      openExerciseTutorialIntro(ex, groupId, { ...options, _afterLazyLoad: true });
    });
    return;
  }

  // Für Übungsgruppen mit neuem 4-Stufen-Rezept startet Stufe 1 (Hör-Brille) direkt
  if (typeof getTutorialRecipe === "function" && getTutorialRecipe(groupId)) {
    openExerciseTutorialLens(ex, groupId, 0, { autoOffered: Boolean(options.autoOffered) });
    return;
  }

  stopExerciseTutorial({ keepPlayback: false });
  if (typeof closeTransientPopovers === "function") closeTransientPopovers();

  _exTutorial.active = true;
  _exTutorial.phase = "intro";
  _exTutorial.groupId = groupId;
  _exTutorial.demoEx = ex;
  syncExerciseDemoButtonUI();
  syncSingAlongForTutorial(true);

  const meta = getTutorialMeta(groupId, ex);
  updateTutorialCardUI({
    badge: tr("NEUE ÜBUNG • VORMACHEN", "NEW EXERCISE • WALKTHROUGH"),
    title: meta.title,
    text: meta.intro,
    mood: "idle",
    compact: false,
    position: "center",
    actions: [
      {
        label: tr("Direkt starten", "Start right away"),
        cls: "ex-tutorial-btn is-secondary",
        onClick: () => {
          markTutorialGroupSeen(groupId);
          stopExerciseTutorial();
        }
      },
      {
        label: tr("▶ Beispiel vormachen", "▶ Show me once"),
        cls: "ex-tutorial-btn is-primary",
        onClick: () => runExerciseTutorialDemo()
      },
      {
        label: tr("Nicht mehr automatisch zeigen", "Don’t show automatically"),
        cls: "ex-tutorial-btn is-ghost",
        slot: "meta",
        onClick: () => {
          setExerciseTutorialsPreference(false);
          stopExerciseTutorial();
        }
      }
    ]
  });
  focusTutorialCard();
}

async function startExerciseTutorialManually() {
  const ex = state?.currentExercise;
  if (!ex || state.currentView !== "exercise" || state.exam?.active) return;
  if (isExerciseTutorialActive()) {
    const refresh = _exTutorial.phase !== "intro" && _exTutorial.phase !== "lens";
    stopExerciseTutorial({ refreshExercise: refresh });
    return;
  }
  const groupId = getTutorialGroupId(ex);
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
  if (groupId && typeof TUTORIAL_RECIPES === "undefined" && typeof ensureLazyModuleLoaded === "function") {
    const gen = ++_exTutorial.loadGen;
    await ensureLazyModuleLoaded("tutorial-recipes");
    if (_exTutorial.loadGen !== gen || state.currentView !== "exercise" || state.exam?.active || state.currentExercise !== ex) return;
  }
  if (groupId && typeof getTutorialRecipe === "function" && getTutorialRecipe(groupId)) {
    openExerciseTutorialLens(ex, groupId, 0, { autoOffered: false });
    return;
  }
  await runExerciseTutorialDemo();
}

function getTutorialTargetDisplayLabel(ex, groupId) {
  if (!ex) return "";
  if (groupId === "soundstage") {
    if ((ex.level || 1) === 4 && Array.isArray(ex.targetTracks) && ex.targetTracks.length) {
      return ex.targetTracks.map(t => {
        const inst = typeof getSoundstageInstrumentLabel === "function" ? getSoundstageInstrumentLabel(t.id) : t.id;
        const pos = typeof formatSoundstagePanShort === "function" ? formatSoundstagePanShort(t.pct) : t.zoneKey;
        return `${inst}: ${pos}`;
      }).join(" · ");
    }
    return typeof formatSoundstagePanLabel === "function"
      ? formatSoundstagePanLabel(ex.targetItem?.pct || 0)
      : (ex.targetItem?.short || "");
  }
  if (groupId === "studio-eq" || groupId === "studio-balance" || groupId === "studio-reverb" || groupId === "studio-comp") {
    return ex.targetItem?.displayMain || ex.targetItem?.symbol || ex.targetItem?.short || "";
  }
  if (groupId === "solfege") {
    return getSolfegeDisplayLabel(ex.targetItem?.syllable || "Do");
  }
  if (groupId === "notation-keys") {
    return ex.targetItem?.displayName || ex.targetItem?.letter || "";
  }
  if (groupId === "notation-chords" || groupId === "notation-intervals") {
    return ex.targetItem?.displayName || ex.targetItem?.label || "";
  }
  if (groupId === "notation-symbols") {
    return ex.targetItem?.displayName || ex.targetItem?.termLabel || ex.targetItem?.key || "";
  }
  const item = ex.targetItem;
  if (!item) return "";
  if (ex.type === "chord-type-inversion") {
    return item.slashTitle && item.short ? `${item.slashTitle} (${item.short})` : (item.short || item.slashTitle || "");
  }
  if (ex.type === "cadence-ending") {
    return item.label || item.short || "";
  }
  const sym = item.roman || item.symbol || item.short || "";
  const lbl = item.label || item.name || "";
  if (sym && lbl && sym !== lbl) return `${sym} (${lbl})`;
  return sym || lbl || "";
}

async function runExerciseTutorialDemo(options = {}) {
  if (state.currentView !== "exercise" || state.exam?.active) return;

  if (state.listenOnly?.active && typeof setListenOnlyMode === "function") {
    setListenOnlyMode(false, { keepPlayback: false });
  }
  if (typeof closeTransientPopovers === "function") closeTransientPopovers();
  if (typeof cancelHumPause === "function") cancelHumPause(false);

  clearTutorialTimers();
  clearTutorialSpotlights();
  stopPlayback();

  // Falls aktuelle Aufgabe schon gelöst ist oder explizit ein neues Beispiel angefordert wurde
  if (options.fresh || !state.currentExercise || isCurrentExerciseSolved(state.currentExercise)) {
    generateExercise();
  }
  const ex = state.currentExercise;
  const groupId = getTutorialGroupId(ex);
  if (!ex || !groupId) return;

  _exTutorial.token += 1;
  const token = _exTutorial.token;
  _exTutorial.active = true;
  _exTutorial.phase = "listen";
  _exTutorial.groupId = groupId;
  _exTutorial.demoEx = ex;
  document.getElementById("viewExercise")?.classList.add("is-tutorial-running");
  syncExerciseDemoButtonUI();
  syncSingAlongForTutorial(true);

  const meta = getTutorialMeta(groupId, ex);
  updateTutorialCardUI({
    badge: tr("SCHRITT 1 / 2 · ZUHÖREN", "STEP 1 / 2 · LISTEN"),
    title: meta.title,
    text: meta.listen,
    mood: "listening",
    compact: true,
    position: "bottom",
    actions: [
      {
        label: tr("Abbrechen", "Cancel"),
        cls: "ex-tutorial-btn is-secondary",
        onClick: () => stopExerciseTutorial({ refreshExercise: true })
      }
    ]
  });

  // Oberes Modul komplett im Spotlight hervorheben (bei Soundstage inkl. zentraler Bühne mit Ziel-Instrument)
  if (groupId === "soundstage") {
    setTutorialSpotlight([
      document.getElementById("exerciseModuleCard"),
      document.getElementById("centralStageCard")
    ]);
  } else {
    setTutorialSpotlight(document.getElementById("exerciseModuleCard"));
  }

  await ensureAudioReady();
  if (!_exTutorial.active || _exTutorial.token !== token || state.currentView !== "exercise") return;

  const timing = getTutorialTimingProfile(groupId, ex);
  // Entspannter Lese-Vorlauf je Übungstyp, damit der Nutzer den Hinweis in Ruhe liest, bevor Audio startet
  scheduleTutorialTimer(async () => {
    // Sonderfall 1: Rhythmus-Tap (erst Muster im Modul hören, dann nach Lese-Pause live aufs Pad schauen)
    if (groupId === "rhythm-tap") {
      runRhythmTapTutorialDemo(ex, meta, timing, token);
      return;
    }

    // Sonderfall 2: Studio EQ-Vergleich (Flat -> EQ-Boost -> Antwort zeigen)
    if (ex.type === "prod-eq-noise") {
      runProdEqTutorialDemo(ex, meta, timing, token);
      return;
    }

    // Sonderfall 2b: Stereobild & Panorama (Mehrspur-Mix hören -> Position + Solo zeigen)
    if (groupId === "soundstage") {
      runSoundstageTutorialDemo(ex, meta, timing, token);
      return;
    }

    // Sonderfall 3: Notenlesen (linke Note / Akkord anspielen -> in Ruhe im System ablesen -> Antwort)
    if (groupId === "notation-keys" || groupId === "notation-chords" || groupId === "notation-intervals") {
      const playNotes = getNotationPlayNotes(ex.targetItem);
      if (ex.isIntervalReading) playNotationInterval(playNotes, ex.targetItem.melodic);
      else if (playNotes && playNotes.length) {
        audioEngine.playStep(playNotes, ex.isChordReading ? 1.25 : 1.0, null, "interval");
      }
      scheduleTutorialTimer(() => {
        runExerciseTutorialAnswerPhase(ex, groupId, meta, token);
      }, timing.postAudioPauseMs, token);
      return;
    }

    // Standardfall: reguläre Audio-Sequenz der Übung abspielen; Ende ruft onExerciseTutorialPlaybackEnded(ex)
    await playSequence();
  }, timing.readLeadMs, token);
}

function onExerciseTutorialPlaybackEnded(ex) {
  if (!_exTutorial.active) return;
  if (!ex || ex !== _exTutorial.demoEx) return;
  if (_exTutorial.phase === "guided-listen") {
    _exTutorial.guidedHeard = true;
    const recipe = typeof getTutorialRecipe === "function" ? getTutorialRecipe(_exTutorial.groupId) : null;
    if (recipe) renderGuidedStageCoach(ex, recipe);
    return;
  }
  if (_exTutorial.phase !== "listen") return;
  const token = _exTutorial.token;
  const groupId = _exTutorial.groupId;
  const meta = getTutorialMeta(groupId, ex);
  const timing = getTutorialTimingProfile(groupId, ex);
  scheduleTutorialTimer(() => {
    runExerciseTutorialAnswerPhase(ex, groupId, meta, token);
  }, timing.postAudioPauseMs, token);
}

function buildTutorialDoneActions(groupId) {
  return [
    {
      label: tr("Nochmal ansehen", "Watch again"),
      cls: "ex-tutorial-btn is-secondary",
      onClick: () => runExerciseTutorialDemo({ fresh: true })
    },
    {
      label: tr("▶ Jetzt selbst probieren", "▶ Try it myself"),
      cls: "ex-tutorial-btn is-primary",
      onClick: () => stopExerciseTutorial({ refreshExercise: true, autoPlay: true })
    }
  ];
}

function setTutorialCardActionsOnly(actions) {
  renderTutorialCardActions(document.getElementById("exTutorialActions"), actions);
}

function runRhythmTapTutorialDemo(ex, meta, timing, token) {
  const beatMs = 60000 / (state.activeBpm || 90);
  const beatsPerBar = ex.beatsPerBar || 4;
  const barMs = beatsPerBar * beatMs;
  const padBtn = document.getElementById("rhythmTapPadBtn");
  const padTitle = document.getElementById("rhythmPadTitle");
  const padSub = document.getElementById("rhythmPadSub");

  const hitDelaysMs = [];
  (ex.tapSlots || []).forEach((slot, beatIdx) => {
    (slot.cell?.offsets || []).forEach(off => {
      hitDelaysMs.push({ relMs: Math.round((beatIdx + off) * beatMs), beatIdx });
    });
  });

  // Schritt 1: 1 Takt Vorzähler + 1 Takt Muster zum Zuhören (Fokus auf oberem Modul)
  const listenEvents = [];
  for (let b = 0; b < beatsPerBar; b++) {
    listenEvents.push([Math.round(b * beatMs), b === 0 ? "accent" : "tick", b === 0 ? 0.92 : 0.7]);
    listenEvents.push([Math.round(barMs + b * beatMs), b === 0 ? "accent" : "tick", b === 0 ? 0.56 : 0.36]);
  }
  hitDelaysMs.forEach(({ relMs }) => {
    listenEvents.push([Math.round(barMs + relMs), "clave", 0.96]);
  });
  audioEngine.playRhythmSequence(listenEvents, audioEngine.getAudioTime() + 0.05);

  for (let b = 0; b < beatsPerBar; b++) {
    scheduleTutorialTimer(() => {
      if (padTitle) padTitle.textContent = tf("Vorzähler: {n}", "Count-in: {n}", { n: b + 1 });
      if (padSub) padSub.textContent = tr("Erst den Puls aufnehmen…", "Feel the pulse first…");
    }, 50 + Math.round(b * beatMs), token);

    scheduleTutorialTimer(() => {
      for (let i = 0; i < beatsPerBar; i++) {
        document.getElementById(`barCard_${i}`)?.classList.toggle("bar-active", i === b);
      }
    }, 50 + Math.round(barMs + b * beatMs), token);
  }

  // Nach Ende von Schritt 1: Pause, dann Schritt 2 mit echtem Lese-Vorlauf, BEVOR das Pad blinkt!
  scheduleTutorialTimer(() => {
    for (let i = 0; i < beatsPerBar; i++) {
      document.getElementById(`barCard_${i}`)?.classList.remove("bar-active");
    }
    _exTutorial.phase = "demo";
    setTutorialSpotlight(document.getElementById("rhythmTapPadWrap") || padBtn);
    updateTutorialCardUI({
      badge: tr("SCHRITT 2 / 2 · MITKLOPFEN", "STEP 2 / 2 · TAP IN TIME"),
      title: meta.title,
      text: meta.answerPrompt(),
      mood: "happy",
      compact: false,
      position: "top",
      actions: [
        {
          label: tr("Abbrechen", "Cancel"),
          cls: "ex-tutorial-btn is-secondary",
          onClick: () => stopExerciseTutorial({ refreshExercise: true })
        }
      ]
    });
    if (padTitle) padTitle.textContent = tr("Jetzt im Takt klopfen!", "Tap in time now!");
    if (padSub) padSub.textContent = tr("Jedes Aufblitzen = 1 Tippen", "Every flash = 1 tap");

    // Nach dem Lese-Vorlauf für Schritt 2 spielt der Demo-Takt mit grün aufblitzendem Pad
    scheduleTutorialTimer(() => {
      const tapDemoEvents = [];
      for (let b = 0; b < beatsPerBar; b++) {
        tapDemoEvents.push([Math.round(b * beatMs), b === 0 ? "accent" : "tick", b === 0 ? 0.56 : 0.36]);
      }
      hitDelaysMs.forEach(({ relMs }) => {
        tapDemoEvents.push([relMs, "clave", 0.96]);
      });
      audioEngine.playRhythmSequence(tapDemoEvents, audioEngine.getAudioTime() + 0.05);

      hitDelaysMs.forEach(({ relMs }) => {
        scheduleTutorialTimer(() => {
          if (!padBtn) return;
          padBtn.classList.add("is-hit", "tutorial-target-pulse");
          if (!_exTutorial.markedEls.includes(padBtn)) _exTutorial.markedEls.push(padBtn);
          scheduleTutorialTimer(() => {
            padBtn.classList.remove("is-hit");
          }, Math.min(220, Math.round(beatMs * 0.45)), token);
        }, 50 + relMs, token);
      });

      scheduleTutorialTimer(() => {
        _exTutorial.phase = "done";
        markTutorialGroupSeen(_exTutorial.groupId);
        setTutorialCardActionsOnly(buildTutorialDoneActions(_exTutorial.groupId));
      }, 50 + Math.round(barMs + 500), token);
    }, timing.answerLeadMs, token);
  }, 50 + Math.round(2 * barMs + timing.postAudioPauseMs), token);
}

function runProdEqTutorialDemo(ex, meta, timing, token) {
  audioEngine.startProductionNoiseLoop({
    freqHz: ex.targetItem.freqHz,
    q: ex.q,
    gainDb: ex.boostDb,
    startBypassed: true,
    maxDurationSec: 15
  });
  const refBtn = document.getElementById("tonicRefBtn");
  refBtn?.classList.add("btn-active");

  scheduleTutorialTimer(() => {
    audioEngine.setProductionNoiseBypass(false);
    refBtn?.classList.remove("btn-active");
    updateTutorialCardUI({
      badge: tr("SCHRITT 1 / 2 · EQ-BOOST", "STEP 1 / 2 · EQ BOOST"),
      title: meta.title,
      text: tr(
        "Jetzt ist der EQ-Boost aktiv – hörst du, welches Frequenzband hervortritt?",
        "Now the EQ boost is active — hear which frequency band stands out?"
      ),
      mood: "listening",
      compact: true,
      position: "bottom",
      actions: [
        {
          label: tr("Abbrechen", "Cancel"),
          cls: "ex-tutorial-btn is-secondary",
          onClick: () => stopExerciseTutorial({ refreshExercise: true })
        }
      ]
    });
  }, 2400, token);

  scheduleTutorialTimer(() => {
    audioEngine.stopPlayback();
    scheduleTutorialTimer(() => {
      runExerciseTutorialAnswerPhase(ex, "production", meta, token);
    }, timing.postAudioPauseMs, token);
  }, 5200, token);
}

function runSoundstageTutorialDemo(ex, meta, timing, token) {
  if (!ex || ex.type !== "prod-soundstage" || !ex.arrangement) return;
  if (typeof setCentralStageMode === "function") setCentralStageMode("stage-target");
  if (typeof updateSoundstageStageHeader === "function") updateSoundstageStageHeader(ex, "playing");
  if (typeof renderSoundstageVisual === "function") renderSoundstageVisual(ex);

  audioEngine.playSoundstageMix(ex.arrangement, {
    soloTrackId: null,
    focusTrackId: null,
    onEnded: () => {
      if (!_exTutorial.active || _exTutorial.token !== token || _exTutorial.phase !== "listen") return;
      scheduleTutorialTimer(() => {
        runSoundstageTutorialAnswerPhase(ex, meta, timing, token);
      }, timing.postAudioPauseMs, token);
    }
  });
}

function runSoundstageTutorialAnswerPhase(ex, meta, timing, token) {
  if (!_exTutorial.active || _exTutorial.token !== token || state.currentView !== "exercise") return;
  _exTutorial.phase = "demo";

  const lvl = ex.level || 1;
  const label = getTutorialTargetDisplayLabel(ex, "soundstage");
  const answerText = meta.answerPrompt(label);

  setTutorialSpotlight([
    document.getElementById("centralStageCard"),
    document.getElementById("soundstageControlWrap")
  ]);

  if (lvl === 4) {
    const targets = Array.isArray(ex.targetTracks) ? ex.targetTracks : [];
    updateTutorialCardUI({
      badge: tr("SCHRITT 2 / 2 · ANTWORT", "STEP 2 / 2 · ANSWER"),
      title: meta.title,
      text: answerText,
      mood: "happy",
      compact: true,
      position: "top",
      actions: [
        {
          label: tr("Abbrechen", "Cancel"),
          cls: "ex-tutorial-btn is-secondary",
          onClick: () => stopExerciseTutorial({ refreshExercise: true })
        }
      ]
    });

    ex.multiAssignments = {};
    targets.forEach((t, idx) => {
      scheduleTutorialTimer(() => {
        ex.multiSelectedInstId = t.id;
        ex.multiAssignments[t.id] = t.zoneKey;
        if (typeof renderSoundstageAnswerUI === "function") renderSoundstageAnswerUI(ex);
        if (typeof renderSoundstageVisual === "function") renderSoundstageVisual(ex);
        const instBtn = document.querySelector(`#soundstageControlWrap [data-ss-inst="${t.id}"]`);
        const zoneBtn = document.querySelector(`#soundstageControlWrap [data-ss-multi-zone="${t.zoneKey}"]`);
        if (instBtn) markTutorialTargetEl(instBtn, []);
        if (zoneBtn) markTutorialTargetEl(zoneBtn, ["btn-correct"]);
      }, timing.answerLeadMs + idx * timing.stepMs, token);
    });

    scheduleTutorialTimer(() => {
      ex.solved = true;
      if (typeof setCentralStageMode === "function") setCentralStageMode("stage-playing");
      if (typeof updateSoundstageStageHeader === "function") updateSoundstageStageHeader(ex, "solved");
      if (typeof renderSoundstageVisual === "function") renderSoundstageVisual(ex);
      const submitBtn = document.getElementById("ssMultiSubmitBtn");
      if (submitBtn) markTutorialTargetEl(submitBtn, []);
      _exTutorial.phase = "done";
      markTutorialGroupSeen("soundstage");
      setTutorialCardActionsOnly(buildTutorialDoneActions("soundstage"));
      audioEngine.playSoundstageMix(ex.arrangement, { soloTrackId: null, focusTrackId: null });
    }, timing.answerLeadMs + targets.length * timing.stepMs + 350, token);
    return;
  }

  // Stufen 1–3: Lösung direkt auf der Bühne + Eingabe hervorheben und Solo-Nachhören starten
  _exTutorial.phase = "done";
  markTutorialGroupSeen("soundstage");
  updateTutorialCardUI({
    badge: tr("SCHRITT 2 / 2 · ANTWORT", "STEP 2 / 2 · ANSWER"),
    title: meta.title,
    text: answerText,
    mood: "happy",
    compact: false,
    position: "top",
    actions: buildTutorialDoneActions("soundstage")
  });

  if (lvl === 3) {
    const targetPct = Number(ex.targetItem?.pct) || 0;
    ex.sliderPct = targetPct;
    ex.lastSubmittedPct = targetPct;
    const slider = document.getElementById("ssPanSlider");
    const readout = document.getElementById("ssSliderReadout");
    if (slider) slider.value = String(targetPct);
    if (readout && typeof formatSoundstagePanLabel === "function") {
      readout.textContent = formatSoundstagePanLabel(targetPct);
    }
    const submitBtn = document.getElementById("ssSliderSubmitBtn");
    if (submitBtn) markTutorialTargetEl(submitBtn, []);
  } else {
    const zoneBtn = document.querySelector(`#soundstageControlWrap [data-ss-zone="${ex.targetItem?.key}"]`);
    if (zoneBtn) markTutorialTargetEl(zoneBtn, ["btn-correct"]);
  }

  ex.solved = true;
  if (typeof setCentralStageMode === "function") setCentralStageMode("stage-playing");
  if (typeof updateSoundstageStageHeader === "function") updateSoundstageStageHeader(ex, "solved");
  if (typeof renderSoundstageVisual === "function") renderSoundstageVisual(ex);

  scheduleTutorialTimer(() => {
    if (!audioEngine?.isInitialized) return;
    audioEngine.playSoundstageMix(ex.arrangement, {
      soloTrackId: ex.targetInstrumentId,
      focusTrackId: null
    });
  }, timing.answerLeadMs, token);
}

function playTutorialConfirmationAudio(ex, groupId) {
  if (!ex || !audioEngine?.isInitialized) return;
  if (groupId === "cadence" && ex.targetItem?.notes) {
    audioEngine.playStep(ex.targetItem.notes, 1.2, ex.targetItem.bass, "cadence");
    return;
  }
  if (groupId === "cadence-ending" && Array.isArray(ex.bars)) {
    const pair = (ex.hiddenIndices || [2, 3]).map(i => ex.bars[i]).filter(Boolean);
    pair.forEach((bar, idx) => {
      scheduleTutorialTimer(() => {
        audioEngine.playStep(bar.notes, idx === pair.length - 1 ? 1.15 : 0.72, bar.bass, "cadence");
      }, idx * 640, _exTutorial.token);
    });
    return;
  }
  if (groupId === "interval") {
    if (ex.type === "interval-harmonic" && ex.targetItem?.notes) {
      audioEngine.playStep(ex.targetItem.notes, 1.25, null, "interval-harmonic");
    } else if (ex.type === "interval-drone" && ex.padNotes && ex.targetItem?.targetNote) {
      audioEngine.playDroneIntervalCue(ex.padNotes, [ex.targetItem.targetNote], {
        delayMs: 320,
        padDurSec: 1.4,
        pianoDurSec: 1.05
      });
    } else if (Array.isArray(ex.bars) && ex.bars.length >= 2) {
      if (ex.bars[0]?.notes) audioEngine.playStep(ex.bars[0].notes, 0.55, null, "interval", intervalNoteOptions(ex.bars[0]?.notes?.[0], ex.bars[1]?.notes?.[0], 0));
      scheduleTutorialTimer(() => {
        if (ex.bars[1]?.notes) audioEngine.playStep(ex.bars[1].notes, 1.05, null, "interval", intervalNoteOptions(ex.bars[0]?.notes?.[0], ex.bars[1]?.notes?.[0], 1));
      }, 520, _exTutorial.token);
    }
    return;
  }
  if (groupId === "chord" && Array.isArray(ex.targetItem?.notes)) {
    audioEngine.playStep(ex.targetItem.notes, 1.25, ex.targetItem.bass || null, "cadence");
    return;
  }
  if (groupId === "notation-keys" || groupId === "notation-chords" || groupId === "notation-intervals") {
    const playNotes = getNotationPlayNotes(ex.targetItem);
    if (ex.isIntervalReading) playNotationInterval(playNotes, ex.targetItem.melodic);
    else if (playNotes?.length) audioEngine.playStep(playNotes, ex.isChordReading ? 1.2 : 0.95, null, "interval");
    return;
  }
  if (ex.type === "prod-tone" && Number.isFinite(ex.targetItem?.freqHz)) {
    audioEngine.playProductionTone(ex.targetItem.freqHz, 0.85);
  }
}

function runExerciseTutorialAnswerPhase(ex, groupId, meta, token) {
  if (!_exTutorial.active || _exTutorial.token !== token || state.currentView !== "exercise") return;
  _exTutorial.phase = "demo";

  const timing = getTutorialTimingProfile(groupId, ex);
  const label = getTutorialTargetDisplayLabel(ex, groupId);
  const answerText = meta.answerPrompt(label);
  const isMultiStep = groupId === "melody" || groupId === "melody-dictation" || groupId === "rhythm-dictation";
  const inputContainer = groupId === "solfege" || groupId === "melody" || groupId === "melody-dictation" || groupId === "notation-keys"
    ? document.getElementById("solfegeKeyboardWrap")
    : document.getElementById("degreeButtonsGrid");

  const spotEls = [inputContainer];
  if (isMultiStep) {
    spotEls.unshift(document.getElementById("exerciseModuleCard"));
  }
  if (groupId === "melody-dictation") {
    const picker = document.getElementById("melodyRhythmPicker");
    if (picker && !picker.classList.contains("hidden")) spotEls.push(picker);
  }
  setTutorialSpotlight(spotEls);

  const cardPos = isMultiStep ? "center" : "top";

  // 1. Mehr-Schritt-Übungen: erst Lese-Vorlauf mit [Abbrechen], dann ruhige Schritt-für-Schritt-Demo,
  //    danach wechseln nur die Buttons auf [Jetzt selbst probieren] [Nochmal ansehen] (ohne Karte neu zu bauen)
  if (isMultiStep) {
    updateTutorialCardUI({
      badge: tr("SCHRITT 2 / 2 · ANTWORT", "STEP 2 / 2 · ANSWER"),
      title: meta.title,
      text: answerText,
      mood: "happy",
      compact: true,
      position: cardPos,
      actions: [
        {
          label: tr("Abbrechen", "Cancel"),
          cls: "ex-tutorial-btn is-secondary",
          onClick: () => stopExerciseTutorial({ refreshExercise: true })
        }
      ]
    });

    if (groupId === "melody" || groupId === "melody-dictation") {
      // Alle Töne vormachen – Melodien haben je nach Vorlage 4–12 Töne über 1–4 Takte
      const slots = ex.melodySlots || [];
      const stepMs = timing.stepMs;
      const startDelay = timing.answerLeadMs;
      slots.forEach((slot, idx) => {
        scheduleTutorialTimer(() => {
          document.querySelectorAll("#solfegeKeyboardWrap .tutorial-target-pulse").forEach(el => {
            el.classList.remove("tutorial-target-pulse", "key-correct");
          });
          document.querySelectorAll("#melodyRhythmPicker .tutorial-target-pulse").forEach(el => {
            el.classList.remove("tutorial-target-pulse");
          });
          const card = document.getElementById(`barCard_${idx}`);
          if (card) markTutorialTargetEl(card, ["bar-active"]);
          const keyEl = document.getElementById(`solfegeKey_${slot.midi}`)
            || document.getElementById(`solfegeKey_${slot.playedMidi}`)
            || document.querySelector(`#solfegeKeyboardWrap [data-syllable="${slot.syllable}"]`);
          if (keyEl) markTutorialTargetEl(keyEl, ["key-correct"]);
          if (Number.isFinite(slot.playedMidi)) {
            audioEngine.playStep([midiToNote(slot.playedMidi)], 0.58, null, "interval");
          }
          // Im Melodie-Diktat kurz versetzt den zugehörigen Notenwert hervorheben
          if (groupId === "melody-dictation" && slot.rhythmKey) {
            scheduleTutorialTimer(() => {
              const rBtn = document.querySelector(`#melodyRhythmPicker [data-melody-rhythm="${slot.rhythmKey}"]`);
              if (rBtn) markTutorialTargetEl(rBtn, []);
            }, 420, token);
          }
        }, startDelay + idx * stepMs, token);
      });
      scheduleTutorialTimer(() => {
        _exTutorial.phase = "done";
        markTutorialGroupSeen(groupId);
        setTutorialCardActionsOnly(buildTutorialDoneActions(groupId));
      }, startDelay + Math.max(1100, slots.length * stepMs + 450), token);
      return;
    }

    // Rhythmus-Diktat: 4 Zählzeiten ruhig Schritt für Schritt vormachen
    const slots = ex.rhythmSlots || [];
    const stepMs = timing.stepMs;
    const startDelay = timing.answerLeadMs;
    const beatMs = 60000 / (state.activeBpm || 90);
    slots.forEach((slot, idx) => {
      scheduleTutorialTimer(() => {
        document.querySelectorAll("#degreeButtonsGrid .tutorial-target-pulse").forEach(el => {
          el.classList.remove("tutorial-target-pulse", "btn-correct");
        });
        const card = document.getElementById(`barCard_${idx}`);
        if (card) {
          markTutorialTargetEl(card, ["bar-active"]);
          const romanEl = card.querySelector(".bar-roman");
          const lblEl = card.querySelector(".bar-label");
          if (romanEl && typeof getRhythmCellSVG === "function") {
            romanEl.innerHTML = getRhythmCellSVG(slot.cellKey, 40, 22);
          }
          if (lblEl && slot.cell?.short) lblEl.textContent = slot.cell.short;
        }
        const btn = Array.from(document.querySelectorAll("#degreeButtonsGrid .degree-btn"))
          .find(el => el.dataset.choice === slot.cellKey);
        if (btn) markTutorialTargetEl(btn, ["btn-correct"]);
        const cellEvents = (slot.cell?.offsets || []).map(off => [Math.round(off * beatMs), "clave", 0.92]);
        if (cellEvents.length) audioEngine.playRhythmSequence(cellEvents);
      }, startDelay + idx * stepMs, token);
    });
    scheduleTutorialTimer(() => {
      _exTutorial.phase = "done";
      markTutorialGroupSeen(groupId);
      setTutorialCardActionsOnly(buildTutorialDoneActions(groupId));
    }, startDelay + Math.max(1100, slots.length * stepMs + 450), token);
    return;
  }

  // 2. Alle Einzel-Antwort-Übungen: Karte erscheint direkt im finalen, ruhigen Lösungszustand
  //    (kein 650-ms-Umspringen, kein Größenwechsel, kein Badge-Flackern – Nutzer liest im eigenen Tempo!)
  _exTutorial.phase = "done";
  markTutorialGroupSeen(groupId);
  updateTutorialCardUI({
    badge: tr("SCHRITT 2 / 2 · ANTWORT", "STEP 2 / 2 · ANSWER"),
    title: meta.title,
    text: answerText,
    mood: "happy",
    compact: false,
    position: cardPos,
    actions: buildTutorialDoneActions(groupId)
  });

  // Solfège: Taste grün markieren + nach kurzem Lesemoment die Auflösung zu Do spielen
  if (groupId === "studio-eq" || groupId === "studio-balance" || groupId === "studio-reverb" || groupId === "studio-comp") {
    return ex.targetItem?.displayMain || ex.targetItem?.symbol || ex.targetItem?.short || "";
  }
  if (groupId === "solfege") {
    const target = ex.targetItem;
    const keyBtn = document.getElementById(`solfegeKey_${target?.midi}`)
      || document.querySelector(`#solfegeKeyboardWrap [data-syllable="${target?.syllable}"]`);
    if (keyBtn) markTutorialTargetEl(keyBtn, ["key-correct"]);
    if (target && Array.isArray(target.audioResolveMidis) && target.audioResolveMidis.length) {
      scheduleTutorialTimer(() => {
        scheduleSolfegeResolution(target.audioResolveMidis, {
          bpm: state.activeBpm,
          tonality: ex.tonality,
          registerTimer: (fn, ms) => scheduleTutorialTimer(fn, ms, token)
        });
      }, timing.answerLeadMs, token);
    }
    return;
  }

  // Notenlesen (Klaviatur): passende Taste grün markieren + Bestätigungston nach kurzem Lesemoment
  if (groupId === "notation-keys") {
    const target = ex.targetItem;
    const pc = Number(target?.pc);
    const keyBtn = Array.from(document.querySelectorAll("#solfegeKeyboardWrap .piano-white-key, #solfegeKeyboardWrap .piano-black-key"))
      .find(el => Number(el.dataset.pc) === pc);
    if (keyBtn) markTutorialTargetEl(keyBtn, ["key-correct"]);
    scheduleTutorialTimer(() => {
      playTutorialConfirmationAudio(ex, groupId);
    }, timing.answerLeadMs, token);
    return;
  }

  // Alle Kachel-Übungen (Kadenz, Intervall, Akkord, Modi, Taktart/Groove, Noten-Akkorde, Studio)
  // „Typ + Stellung“: beide Teil-Kacheln zeigen
  const targetKey = ex.targetItem?.key;
  const targetBtns = typeof findChoiceButtonsForKey === "function"
    ? findChoiceButtonsForKey(ex, targetKey)
    : Array.from(document.querySelectorAll("#degreeButtonsGrid [data-choice]")).filter(el => el.dataset.choice === targetKey);
  targetBtns.forEach(btn => markTutorialTargetEl(btn, ["btn-correct"]));

  if (groupId === "cadence-ending" && typeof revealCadenceEndingBars === "function") {
    revealCadenceEndingBars(ex);
  }
  if (groupId === "cadence" && Number.isFinite(ex.targetIndex)) {
    const card = document.getElementById(`barCard_${ex.targetIndex}`);
    if (card) {
      markTutorialTargetEl(card, ["bar-active"]);
      const romanEl = card.querySelector(".bar-roman");
      const lblEl = card.querySelector(".bar-label");
      if (romanEl && ex.targetItem?.roman) romanEl.textContent = ex.targetItem.roman;
      if (lblEl && ex.targetItem?.short) lblEl.textContent = ex.targetItem.short;
    }
  }

  // Kurzes Bestätigungs-Audio nach ruhigem Lesemoment (damit Ohr & Blick die Lösung verknüpfen)
  scheduleTutorialTimer(() => {
    playTutorialConfirmationAudio(ex, groupId);
  }, timing.answerLeadMs, token);
}

// =====================================================
// 4-STUFEN-DEMO-ENGINE (Hör-Brille → Hand-in-Hand / Lupe → Stützräder)
// =====================================================

function hideStageTutorialCoach() {
  const coach = document.getElementById("stageTutorialCoach");
  const stage = document.getElementById("centralStageCard");
  if (coach) {
    coach.innerHTML = "";
    coach.classList.add("hidden");
  }
  if (stage) {
    stage.classList.remove("has-tutorial-coach", "is-coach-guided", "is-coach-lupe", "is-coach-scaffold", "is-coach-done");
  }
  if (typeof queueFitExerciseLayout === "function") queueFitExerciseLayout(false);
}

// ---------- STUFE 1: HÖR-BRILLE (3-Karten-Sheet mit interaktivem Kontrast) ----------

function openExerciseTutorialLens(ex, groupId, step = 0, options = {}) {
  const recipe = typeof getTutorialRecipe === "function" ? getTutorialRecipe(groupId) : null;
  if (!recipe || !ex || state.currentView !== "exercise" || state.exam?.active) return;

  if (state.listenOnly?.active && typeof setListenOnlyMode === "function") {
    setListenOnlyMode(false, { keepPlayback: false });
  }
  clearExerciseScaffold();
  stopExerciseTutorial({ keepPlayback: false, refreshExercise: false });
  if (typeof closeTransientPopovers === "function") closeTransientPopovers();
  if (typeof cancelHumPause === "function") cancelHumPause(false);

  _exTutorial.token += 1;
  _exTutorial.active = true;
  _exTutorial.phase = "lens";
  _exTutorial.groupId = groupId;
  _exTutorial.demoEx = ex;
  _exTutorial.lensState = {
    step: Math.max(0, Math.min(2, step)),
    activeContrastId: null,
    heardIds: new Set(),
    sourceEx: ex,
    autoOffered: Boolean(options.autoOffered)
  };
  syncExerciseDemoButtonUI();
  syncSingAlongForTutorial(true);
  renderTutorialLensStep();
  focusTutorialCard();
}

function renderTutorialLensStep() {
  if (!_exTutorial.active || _exTutorial.phase !== "lens" || !_exTutorial.lensState) return;
  const groupId = _exTutorial.groupId;
  const recipe = getTutorialRecipe(groupId);
  if (!recipe) return;

  const ls = _exTutorial.lensState;
  const step = ls.step;
  const lens = recipe.lens;
  const ex = ls.sourceEx || state.currentExercise;

  if (step === 0) {
    const richHtml = `
      <div class="ex-lens-visual">${lens.ideaSvg(ex)}</div>
      <div class="ex-lens-note">${escapeHtml(lens.ideaMascotNote(ex))}</div>
    `;
    const actions = [
      {
        label: tr("Direkt starten", "Start right away"),
        cls: "ex-tutorial-btn is-secondary",
        onClick: () => {
          markTutorialGroupSeen(groupId);
          stopExerciseTutorial();
        }
      },
      {
        label: lens.isSilent ? tr("Unterschied ansehen →", "See the difference →") : tr("Unterschied hören →", "Hear the difference →"),
        cls: "ex-tutorial-btn is-primary",
        onClick: () => {
          if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
          ls.step = 1;
          renderTutorialLensStep();
        }
      }
    ];
    if (ls.autoOffered) {
      actions.push({
        label: tr("Nicht mehr automatisch zeigen", "Don’t show automatically"),
        cls: "ex-tutorial-btn is-ghost",
        slot: "meta",
        onClick: () => {
          setExerciseTutorialsPreference(false);
          stopExerciseTutorial();
        }
      });
    }
    updateTutorialCardUI({
      badge: lens.isSilent ? tr("DIE IDEE · 1 / 3", "THE IDEA · 1 / 3") : tr("HÖR-IDEE · 1 / 3", "LISTENING IDEA · 1 / 3"),
      title: lens.ideaTitle(ex),
      text: lens.ideaText(ex),
      mood: "idle",
      position: "center",
      lensMode: true,
      dots: { active: 0, total: 3 },
      richHtml,
      actions
    });
    return;
  }

  if (step === 1) {
    const opts = lens.contrastOptions(ex) || [];
    const bothHeard = opts.length >= 2 && opts.every(o => ls.heardIds.has(o.id));
    const cardsHtml = opts.map(o => {
      const isActive = ls.activeContrastId === o.id;
      const isHeard = ls.heardIds.has(o.id);
      const toneCls = o.tone === "peach" ? "is-peach" : (o.tone === "lilac" ? "is-lilac" : "is-sage");
      return `
        <button type="button" class="ex-lens-contrast-btn ${toneCls}${isActive ? " is-active" : ""}" data-lens-contrast="${escapeHtml(o.id)}">
          <span class="ex-lens-contrast-top">
            <span class="ex-lens-play-pill">${lens.isSilent ? escapeHtml(tr("Ansehen", "View")) : `▶ ${escapeHtml(tr("Hören", "Listen"))}`}</span>
            ${isHeard ? `<span class="ex-lens-heard-mark" aria-hidden="true">✓</span>` : ""}
          </span>
          <strong class="ex-lens-contrast-title">${escapeHtml(o.title)}</strong>
          <span class="ex-lens-contrast-sub">${escapeHtml(o.sub)}</span>
        </button>
      `;
    }).join("");

    const hintText = bothHeard ? lens.contrastDoneHint(ex) : lens.contrastHint(ex);
    const gridCls = opts.length === 3 ? "ex-lens-contrast-grid is-three" : "ex-lens-contrast-grid";
    const richHtml = `
      <div class="ex-lens-visual${opts.length === 3 ? " is-compact" : ""}">${lens.contrastSvg(ls.activeContrastId, ex)}</div>
      <div class="${gridCls}">${cardsHtml}</div>
      <div class="ex-lens-note${bothHeard ? " is-done" : ""}">${escapeHtml(hintText)}</div>
    `;

    updateTutorialCardUI({
      badge: tr("DIREKT-KONTRAST · 2 / 3", "DIRECT CONTRAST · 2 / 3"),
      title: lens.contrastTitle(ex),
      text: "",
      mood: bothHeard ? "happy" : "listening",
      position: "center",
      lensMode: true,
      dots: { active: 1, total: 3 },
      richHtml,
      actions: [
        {
          label: tr("← Zurück", "← Back"),
          cls: "ex-tutorial-btn is-secondary",
          onClick: () => {
            clearTutorialTimers();
            if (typeof stopPlayback === "function") stopPlayback({ preserveStage: true });
            ls.step = 0;
            renderTutorialLensStep();
          }
        },
        {
          label: lens.isSilent ? tr("Zum Merk-Trick →", "Memory trick →") : tr("Zum Hör-Trick →", "Listening trick →"),
          cls: "ex-tutorial-btn is-primary",
          onClick: () => {
            clearTutorialTimers();
            if (typeof stopPlayback === "function") stopPlayback({ preserveStage: true });
            ls.step = 2;
            renderTutorialLensStep();
          }
        }
      ]
    });

    // Interaktive Kontrast-Buttons binden (synchroner iOS-Audio-Unlock direkt im Tipp!)
    const richEl = document.getElementById("exTutorialRichBody");
    richEl?.querySelectorAll("[data-lens-contrast]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const opt = opts.find(o => o.id === btn.dataset.lensContrast);
        if (!opt) return;
        if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
        clearTutorialTimers();
        if (typeof stopPlayback === "function") stopPlayback({ preserveStage: true });
        ls.activeContrastId = opt.id;
        ls.heardIds.add(opt.id);
        try { opt.play?.(); } catch (_) {}
        renderTutorialLensStep();
      });
    });
    return;
  }

  // Schritt 3: Hör-Trick + direkter Start in Stufe 2 (Hand-in-Hand / Klang-Lupe) oder gleich in die Übung
  const tricks = lens.tricks(ex) || [];
  const startsExercise = Boolean(lens.startsExercise?.(ex));
  const tricksHtml = `
    <div class="ex-lens-tricks">
      ${tricks.map((line, i) => `
        <div class="ex-lens-trick-row">
          <span class="ex-lens-trick-num">${i + 1}</span>
          <span class="ex-lens-trick-text">${escapeHtml(line)}</span>
        </div>
      `).join("")}
    </div>
  `;

  updateTutorialCardUI({
    badge: tr("ZUM MERKEN · 3 / 3", "REMEMBER · 3 / 3"),
    title: lens.trickTitle(ex),
    text: "",
    mood: "happy",
    position: "center",
    lensMode: true,
    dots: { active: 2, total: 3 },
    richHtml: tricksHtml,
    actions: [
      {
        label: tr("← Zurück", "← Back"),
        cls: "ex-tutorial-btn is-secondary",
        onClick: () => {
          ls.step = 1;
          renderTutorialLensStep();
        }
      },
      {
        label: startsExercise ? tr("Direkt starten", "Start right away") : lens.startCta(ex),
        cls: "ex-tutorial-btn is-primary",
        onClick: () => {
          if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
          if (startsExercise) {
            markTutorialGroupSeen(groupId);
            stopExerciseTutorial();
            return;
          }
          startGuidedTutorialStep(groupId, ex);
        }
      }
    ]
  });
}

// ---------- STUFE 2: HAND-IN-HAND & KLANG-LUPE (IM ECHTEN ÜBUNGSSCREEN) ----------

function startGuidedTutorialStep(groupId, baseEx) {
  const recipe = typeof getTutorialRecipe === "function" ? getTutorialRecipe(groupId) : null;
  if (!recipe || state.currentView !== "exercise" || state.exam?.active) return;

  const restoreFocus = rememberTutorialFocus();
  clearTutorialTimers();
  clearTutorialSpotlights();
  detachTutorialCaptureListeners();
  stopPlayback();

  // Overlay-Karte schließen – Stufe 2 lebt ruhig direkt in der Bühne!
  setTutorialBackdropVisible(false);
  const card = document.getElementById("exerciseTutorialCard");
  if (card) {
    card.classList.add("hidden");
    card.classList.remove("is-lens-mode");
  }

  // Kuratiertes Paradebeispiel erzeugen & rendern (ohne Statistik/Profil zu berühren)
  const demoEx = recipe.buildCuratedExample(baseEx || state.currentExercise);
  state.currentExercise = demoEx;
  state.exerciseSolved = false;
  state.lastAnswerWasWrong = false;
  state.wrongAnswerData = null;
  state.rhythmTapSession = null;
  renderUI();

  _exTutorial.token += 1;
  const token = _exTutorial.token;
  _exTutorial.active = true;
  _exTutorial.groupId = groupId;
  _exTutorial.demoEx = demoEx;
  _exTutorial.guidedHeard = false;
  syncExerciseDemoButtonUI();
  syncSingAlongForTutorial(true);

  if (recipe.guided.mode === "rhythm-lupe") {
    startGuidedRhythmLupe(demoEx, recipe, token);
    restoreFocus();
    return;
  }

  _exTutorial.phase = "guided-listen";
  _exTutorial.guidedHeard = Boolean(recipe.guided.skipListenAudio || typeof recipe.guided.playPrompt === "function");
  document.getElementById("viewExercise")?.classList.add("is-tutorial-running");
  renderGuidedStageCoach(demoEx, recipe);
  restoreFocus();

  // Nach kurzem, ruhigem Atemzug einmal automatisch anspielen (Audio ist durch Klick bereits entsperrt)
  if (!recipe.guided.skipListenAudio) {
    scheduleTutorialTimer(() => {
      if (!_exTutorial.active || _exTutorial.token !== token || _exTutorial.phase !== "guided-listen") return;
      playGuidedDemoAudio(demoEx, recipe);
    }, 380, token);
  }
}

function playGuidedDemoAudio(ex, recipe) {
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
  if (typeof stopPlayback === "function") stopPlayback({ preserveStage: true });
  if (typeof recipe?.guided?.playPrompt === "function") {
    recipe.guided.playPrompt(ex);
    _exTutorial.guidedHeard = true;
    renderGuidedStageCoach(ex, recipe);
    return;
  }
  // Nach dem Abspielen bleibt der Coach ruhig in der Bühne
  playSequence();
}

// Coach-Knopf mit führendem Symbol: Symbol & Text getrennt, damit der Text in schmalen, flachen Bühnen
// (Querformat-Phone) weichen kann – Screenreader lesen immer den Text (visually-hidden).
// „↻“/„↺“ stehen nur im Textschlüssel und erscheinen als Icon aus dem Register.
function coachIconBtnInnerHtml(text) {
  const m = /^([▶↻↺])\s*(.+)$/u.exec(String(text || ""));
  if (!m) return escapeHtml(text);
  const symbol = m[1] === "▶"
    ? `<span aria-hidden="true">${m[1]}</span>`
    : getLauscherIconSVG("ui-replay", { className: "coach-btn-ico", strokeWidth: 2.4 });
  return `${symbol}<span class="coach-btn-lbl" aria-hidden="true"> ${escapeHtml(m[2])}</span><span class="visually-hidden">${escapeHtml(m[2])}</span>`;
}

function renderGuidedStageCoach(ex, recipe) {
  const coach = document.getElementById("stageTutorialCoach");
  const stage = document.getElementById("centralStageCard");
  if (!coach || !stage || !recipe) return;

  const restoreFocus = rememberTutorialFocus();
  const phase = _exTutorial.phase;
  const lbl = getTutorialTargetDisplayLabel(ex, recipe.groupId);
  stage.classList.add("has-tutorial-coach", "is-coach-guided");
  stage.classList.remove("is-coach-lupe", "is-coach-scaffold");
  stage.classList.toggle("is-coach-done", phase === "guided-done");
  coach.classList.remove("hidden");

  if (phase === "guided-listen") {
    const extra = recipe.guided.extraListenAction;
    const hideReplay = Boolean(recipe.guided.skipListenAudio);
    coach.innerHTML = `
      <div class="coach-box is-guided">
        <div class="coach-head">
          <span class="coach-badge is-peach">${escapeHtml(tr("PROBERUNDE · 1 / 2", "PRACTICE RUN · 1 / 2"))}</span>
          <button type="button" class="coach-close-btn" data-coach-action="close" aria-label="${escapeHtml(tr("Schließen", "Close"))}">✕</button>
        </div>
        <strong class="coach-title">${escapeHtml(recipe.guided.listenTitle(ex))}</strong>
        <p class="coach-text">${escapeHtml(recipe.guided.listenText(ex))}</p>
        <div class="coach-actions">
          ${(!hideReplay || extra) ? `
            <div class="coach-actions-start">
              ${!hideReplay ? `
                <button type="button" class="coach-btn ${_exTutorial.guidedHeard ? "is-secondary" : "is-primary"}" data-coach-action="replay">
                  ${coachIconBtnInnerHtml(_exTutorial.guidedHeard ? tr("↻ Nochmal hören", "↻ Listen again") : tr("▶ Anhören", "▶ Listen"))}
                </button>
              ` : ""}
              ${extra ? `<button type="button" class="coach-btn is-sage" data-coach-action="extra">${escapeHtml(extra.label(ex))}</button>` : ""}
            </div>
          ` : ""}
          <button type="button" class="coach-btn ${_exTutorial.guidedHeard ? "is-primary" : "is-secondary"} is-end" data-coach-action="next">
            ${escapeHtml(tr("Weiter →", "Next →"))}
          </button>
        </div>
      </div>
    `;
  } else if (phase === "guided-act") {
    const hideReplay = Boolean(recipe.guided.skipListenAudio);
    const stepState = _exTutorial.midiStepState || _exTutorial.multiStepState;
    const actSkip = recipe.guided.actSkipAction;
    const extraAct = recipe.guided.extraActAction;
    const actTextStr = _exTutorial.singDemoHint || recipe.guided.actText(lbl, ex, stepState);
    coach.innerHTML = `
      <div class="coach-box is-guided is-act">
        <div class="coach-head">
          <span class="coach-badge is-sage">${escapeHtml(tr("PROBERUNDE · 2 / 2", "PRACTICE RUN · 2 / 2"))}</span>
          <button type="button" class="coach-close-btn" data-coach-action="close" aria-label="${escapeHtml(tr("Schließen", "Close"))}">✕</button>
        </div>
        <strong class="coach-title">${escapeHtml(recipe.guided.actTitle(ex, stepState))}</strong>
        <p class="coach-text">${escapeHtml(actTextStr)}</p>
        <div class="coach-actions">
          ${(!hideReplay || extraAct) ? `
            <div class="coach-actions-start">
              ${!hideReplay ? `<button type="button" class="coach-btn is-secondary" data-coach-action="replay">${coachIconBtnInnerHtml(tr("↻ Nochmal hören", "↻ Listen again"))}</button>` : ""}
              ${extraAct ? `<button type="button" class="coach-btn is-sage" data-coach-action="extra-act">${escapeHtml(extraAct.label(ex))}</button>` : ""}
            </div>
          ` : ""}
          ${actSkip ? `<button type="button" class="coach-btn is-secondary is-end" data-coach-action="skip-act">${escapeHtml(actSkip.label(ex))}</button>` : `<span class="coach-tap-hint">${escapeHtml(ex.isChordBuilding ? tr("C-Dur (C – E – G)", "C Major (C – E – G)") : tr("Unten antippen ↓", "Tap below ↓"))}</span>`}
        </div>
      </div>
    `;
  } else if (phase === "guided-done") {
    coach.innerHTML = `
      <div class="coach-box is-guided is-done">
        <div class="coach-head">
          <span class="coach-badge is-sage">${escapeHtml(tr("GENAU SO GEHT’S!", "THAT’S HOW IT WORKS!"))}</span>
          <button type="button" class="coach-close-btn" data-coach-action="close" aria-label="${escapeHtml(tr("Schließen", "Close"))}">✕</button>
        </div>
        <strong class="coach-title">${escapeHtml(recipe.guided.doneTitle(lbl, ex))}</strong>
        <p class="coach-text">${escapeHtml(recipe.guided.doneText(ex))}</p>
        <div class="coach-actions">
          <button type="button" class="coach-btn is-secondary" data-coach-action="restart-guided">${coachIconBtnInnerHtml(tr("↺ Nochmal", "↺ Again"))}</button>
          <button type="button" class="coach-btn is-primary is-end" data-coach-action="start-real">${escapeHtml(tr("▶ Aufgabe 1 starten", "▶ Start task 1"))}</button>
        </div>
      </div>
    `;
  }

  coach.querySelector("[data-coach-action='close']")?.addEventListener("click", (e) => {
    e.stopPropagation();
    dismissExerciseTutorialByUser();
  });
  coach.querySelector("[data-coach-action='replay']")?.addEventListener("click", (e) => {
    e.stopPropagation();
    playGuidedDemoAudio(ex, recipe);
  });
  coach.querySelector("[data-coach-action='extra']")?.addEventListener("click", (e) => {
    e.stopPropagation();
    recipe.guided.extraListenAction?.onClick?.(ex);
  });
  coach.querySelector("[data-coach-action='extra-act']")?.addEventListener("click", (e) => {
    e.stopPropagation();
    recipe.guided.extraActAction?.onClick?.(ex);
  });
  coach.querySelector("[data-coach-action='skip-act']")?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (typeof stopSingMatchCapture === "function" && recipe.guided?.mode === "sing-demo") stopSingMatchCapture();
    detachTutorialCaptureListeners();
    clearTutorialSpotlights();
    _exTutorial.phase = "guided-done";
    _exTutorial.singDemoHint = "";
    document.getElementById("viewExercise")?.classList.remove("is-tutorial-guided-act");
    markTutorialGroupSeen(recipe.groupId);
    renderGuidedStageCoach(ex, recipe);
  });
  coach.querySelector("[data-coach-action='next']")?.addEventListener("click", (e) => {
    e.stopPropagation();
    enterGuidedActPhase(ex, recipe);
  });
  coach.querySelector("[data-coach-action='start-real']")?.addEventListener("click", (e) => {
    e.stopPropagation();
    finishGuidedTutorialIntoScaffold(recipe.groupId);
  });
  coach.querySelector("[data-coach-action='restart-guided']")?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
    startGuidedTutorialStep(recipe.groupId, ex);
  });

  restoreFocus();
  if (typeof queueFitExerciseLayout === "function") queueFitExerciseLayout(false);
}

function enterGuidedActPhase(ex, recipe) {
  if (!_exTutorial.active || ex !== _exTutorial.demoEx) return;
  if (typeof stopPlayback === "function") stopPlayback({ preserveStage: true });
  clearTutorialTimers();
  clearTutorialSpotlights();
  detachTutorialCaptureListeners();

  _exTutorial.phase = "guided-act";
  const view = document.getElementById("viewExercise");
  view?.classList.remove("is-tutorial-running");
  view?.classList.add("is-tutorial-guided-act");

  if (recipe.guided.mode === "entry") {
    renderGuidedStageCoach(ex, recipe);
    return;
  }
  if (recipe.guided.mode === "multi-keyboard") {
    // Proberunde über die ganze Melodie (alle Takte), sonst bliebe der Rest unbeantwortet stehen
    const slots = ex.melodySlots || [];
    _exTutorial.multiStepState = { index: 0, total: slots.length, subStep: "pitch", slots };
    setupGuidedMultiKeyboardStep(ex, recipe);
    return;
  }

  if (recipe.guided.mode === "multi-tiles") {
    const slots = ex.rhythmSlots || [];
    _exTutorial.multiStepState = { index: 0, total: slots.length, slots };
    setupGuidedMultiTileStep(ex, recipe);
    return;
  }

  if (recipe.guided.mode === "soundstage") {
    setupGuidedSoundstageAct(ex, recipe);
    return;
  }

  if (recipe.guided.mode === "studio-control") {
    setupGuidedStudioControlAct(ex, recipe);
    return;
  }

  if (recipe.guided.mode === "sing-demo") {
    setupGuidedSingDemoAct(ex, recipe);
    return;
  }

  if (recipe.guided.mode === "midi-play") {
    const task = ex.midiTask || {};
    const targetMidis = ex.type === "midi-chord"
      ? (task.targetMidis || []).map(Number)
      : (ex.type === "midi-scale"
          ? (task.scaleMidis || []).map(Number)
          : [Number(task.targetMidi)].filter(Number.isFinite));
    _exTutorial.midiStepState = {
      mode: ex.type,
      targetMidis,
      doneMidis: new Set(),
      stepIdx: 0,
      total: targetMidis.length
    };
    setupGuidedMidiPlayStep(ex, recipe);
    return;
  }

  if (recipe.guided.mode === "keyboard") {
    const kb = document.getElementById("solfegeKeyboardWrap");
    let targetKey = null;
    if (kb) {
      if (recipe.groupId === "solfege") {
        targetKey = document.getElementById(`solfegeKey_${ex.targetItem?.midi}`)
          || kb.querySelector(`[data-syllable="${ex.targetItem?.syllable}"]`);
      } else {
        const targetPc = Number(ex.targetItem?.pc);
        const targetMidi = Number(ex.targetItem?.midi);
        const allKeys = Array.from(kb.querySelectorAll(".piano-white-key, .piano-black-key"));
        targetKey = allKeys.find(el => Number.isFinite(targetMidi) && el.id === `solfegeKey_${targetMidi}`)
          || allKeys.find(el => Number(el.dataset.pc) === targetPc)
          || null;
      }

      kb.querySelectorAll(".piano-white-key, .piano-black-key").forEach(kEl => {
        if (kEl === targetKey) {
          markTutorialTargetEl(kEl, ["tutorial-choice-target", "key-correct"]);
        } else {
          kEl.dataset.prevTabindex = kEl.getAttribute("tabindex") ?? "";
          kEl.setAttribute("tabindex", "-1");
          kEl.setAttribute("aria-disabled", "true");
          kEl.classList.add("tutorial-choice-dimmed");
        }
      });

      const onCaptureKb = (e) => {
        if (!_exTutorial.active || _exTutorial.phase !== "guided-act") return;
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        const clickedKey = e.target?.closest?.(".piano-white-key, .piano-black-key");
        if (clickedKey && clickedKey === targetKey) {
          if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
          completeGuidedKeyboardAct(ex, recipe, targetKey);
        }
      };
      kb.addEventListener("click", onCaptureKb, true);
      _exTutorial.captureCleanup = () => kb.removeEventListener("click", onCaptureKb, true);
    }
    renderGuidedStageCoach(ex, recipe);
    return;
  }

  const grid = document.getElementById("degreeButtonsGrid");
  const targetKey = ex.targetItem?.key;
  let targetBtn = null;

  // „Typ + Stellung“: beide Teil-Kacheln leuchten, die Probe ist fertig, sobald beide getippt sind
  if (grid && ex.type === "chord-type-inversion" && typeof findChoiceButtonsForKey === "function") {
    const comboTargets = findChoiceButtonsForKey(ex, targetKey, grid);
    const tapped = new Set();
    grid.querySelectorAll(".degree-btn").forEach(btn => {
      if (comboTargets.includes(btn)) {
        markTutorialTargetEl(btn, ["tutorial-choice-target"]);
      } else {
        btn.dataset.prevTabindex = btn.getAttribute("tabindex") ?? "";
        btn.setAttribute("tabindex", "-1");
        btn.setAttribute("aria-disabled", "true");
        btn.classList.add("tutorial-choice-dimmed");
      }
    });
    const onComboCapture = (e) => {
      if (!_exTutorial.active || _exTutorial.phase !== "guided-act") return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const clickedBtn = e.target?.closest?.(".degree-btn");
      if (!clickedBtn || !comboTargets.includes(clickedBtn) || tapped.has(clickedBtn)) return;
      if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
      tapped.add(clickedBtn);
      clickedBtn.classList.remove("tutorial-target-pulse");
      clickedBtn.classList.add("is-combo-picked");
      clickedBtn.setAttribute("aria-pressed", "true");
      if (tapped.size >= comboTargets.length) {
        comboTargets.forEach(btn => btn.classList.add("btn-correct"));
        completeGuidedTileAct(ex, recipe, clickedBtn);
      }
    };
    grid.addEventListener("click", onComboCapture, true);
    _exTutorial.captureCleanup = () => grid.removeEventListener("click", onComboCapture, true);
    renderGuidedStageCoach(ex, recipe);
    return;
  }

  if (grid) {
    grid.querySelectorAll(".degree-btn, .vl-choice-btn").forEach(btn => {
      if ((btn.dataset.choice ?? btn.dataset.choiceKey) === targetKey) {
        targetBtn = btn;
        markTutorialTargetEl(btn, ["tutorial-choice-target"]);
      } else {
        btn.dataset.prevTabindex = btn.getAttribute("tabindex") ?? "";
        btn.setAttribute("tabindex", "-1");
        btn.setAttribute("aria-disabled", "true");
        btn.classList.add("tutorial-choice-dimmed");
      }
    });

    const onCaptureClick = (e) => {
      if (!_exTutorial.active || _exTutorial.phase !== "guided-act") return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const clickedBtn = e.target?.closest?.(".degree-btn, .vl-choice-btn");
      if (clickedBtn && clickedBtn === targetBtn) {
        if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
        completeGuidedTileAct(ex, recipe, targetBtn);
      }
    };
    grid.addEventListener("click", onCaptureClick, true);
    _exTutorial.captureCleanup = () => grid.removeEventListener("click", onCaptureClick, true);
  }

  renderGuidedStageCoach(ex, recipe);
}

function completeGuidedKeyboardAct(ex, recipe, targetKeyEl) {
  detachTutorialCaptureListeners();
  _exTutorial.phase = "guided-done";
  document.getElementById("viewExercise")?.classList.remove("is-tutorial-guided-act");

  if (targetKeyEl) {
    targetKeyEl.classList.remove("tutorial-target-pulse");
    targetKeyEl.classList.add("key-correct");
  }
  if (typeof updateStageMascot === "function") updateStageMascot("happy");
  if (typeof triggerCelebrationFeedback === "function" && targetKeyEl) {
    triggerCelebrationFeedback(targetKeyEl, { isMilestone: false });
  }
  try { recipe.guided.playConfirmation?.(ex); } catch (_) {}

  markTutorialGroupSeen(recipe.groupId);
  renderGuidedStageCoach(ex, recipe);
}

function completeGuidedTileAct(ex, recipe, targetBtn) {
  detachTutorialCaptureListeners();
  _exTutorial.phase = "guided-done";
  document.getElementById("viewExercise")?.classList.remove("is-tutorial-guided-act");

  if (targetBtn) {
    targetBtn.classList.remove("tutorial-target-pulse");
    targetBtn.classList.add("btn-correct");
  }
  if (Number.isFinite(ex.targetIndex)) {
    const barCard = document.getElementById(`barCard_${ex.targetIndex}`);
    if (barCard) {
      barCard.classList.remove("bar-target");
      barCard.classList.add("bar-active");
      const romanEl = barCard.querySelector(".bar-roman");
      const lblEl = barCard.querySelector(".bar-label");
      if (romanEl) romanEl.textContent = ex.targetItem?.displayMain || ex.targetItem?.roman || ex.targetItem?.symbol || "";
      if (lblEl && ex.targetItem?.short) lblEl.textContent = ex.targetItem.short;
    }
  }
  if (typeof updateStageMascot === "function") updateStageMascot("happy");
  if (typeof triggerCelebrationFeedback === "function" && targetBtn) {
    triggerCelebrationFeedback(targetBtn, { isMilestone: false });
  }
  try { recipe.guided.playConfirmation?.(ex); } catch (_) {}

  markTutorialGroupSeen(recipe.groupId);
  renderGuidedStageCoach(ex, recipe);
}

// ---------- MEHR-SCHRITT HAND-IN-HAND: MELODIE / DIKTAT / RHYTHMUS-DIKTAT / SOUNDSTAGE ----------

function setupGuidedMultiKeyboardStep(ex, recipe) {
  clearTutorialSpotlights();
  detachTutorialCaptureListeners();
  document.getElementById("viewExercise")?.classList.add("is-tutorial-guided-act");

  const ms = _exTutorial.multiStepState;
  const isDictation = ex.melodyStyle === "dictation";
  if (!ms || ms.index >= ms.total) {
    _exTutorial.phase = "guided-done";
    document.getElementById("viewExercise")?.classList.remove("is-tutorial-guided-act");
    if (isDictation && typeof renderMelodyRhythmPicker === "function") {
      renderMelodyRhythmPicker(ex);
    }
    if (typeof triggerCelebrationFeedback === "function") {
      triggerCelebrationFeedback(document.getElementById("centralStageCard"), { isMilestone: false });
    }
    markTutorialGroupSeen(recipe.groupId);
    renderGuidedStageCoach(ex, recipe);
    return;
  }

  ex.melodyStep = ms.index;
  // Abzeichen „Ton n / N“ und Eingabezeile zählen in der Proberunde mit
  if (typeof syncMelodyHeaderAndPromptUI === "function") syncMelodyHeaderAndPromptUI(ex);
  const slot = ms.slots[ms.index];
  const card = document.getElementById(`barCard_${ms.index}`);
  if (card) markTutorialTargetEl(card, ["bar-active"]);

  const kb = document.getElementById("solfegeKeyboardWrap");
  const picker = document.getElementById("melodyRhythmPicker");

  if (ms.subStep === "rhythm" && isDictation && picker && !picker.classList.contains("hidden")) {
    if (typeof renderMelodyRhythmPicker === "function") {
      renderMelodyRhythmPicker(ex);
    }
    const rButtons = picker.querySelectorAll("[data-rhythm-key]");
    let targetRBtn = document.getElementById(`melodyRhythmBtn_${slot.rhythmKey}`) || null;
    rButtons.forEach(btn => {
      if (btn === targetRBtn || btn.dataset.rhythmKey === slot.rhythmKey) {
        targetRBtn = btn;
        markTutorialTargetEl(btn, ["tutorial-choice-target", "is-correct"]);
      } else {
        btn.classList.add("tutorial-choice-dimmed");
      }
    });
    if (!targetRBtn) {
      slot.rhythmSolved = true;
      slot.solved = true;
      ms.index += 1;
      ms.subStep = "pitch";
      setupGuidedMultiKeyboardStep(ex, recipe);
      return;
    }
    if (kb) kb.querySelectorAll(".piano-white-key, .piano-black-key").forEach(k => k.classList.add("tutorial-choice-dimmed"));

    const onRhythmClick = (e) => {
      if (!_exTutorial.active || _exTutorial.phase !== "guided-act") return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const clicked = e.target?.closest?.("[data-rhythm-key]");
      if (clicked && clicked === targetRBtn) {
        if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
        if (audioEngine?.isInitialized) audioEngine.triggerPercussion("clave", null, 0.8);
        slot.rhythmSolved = true;
        slot.solved = true;
        if (typeof syncMelodySlotCardUI === "function") syncMelodySlotCardUI(ex, ms.index);
        ms.index += 1;
        ms.subStep = "pitch";
        ex.melodyStep = Math.min(ms.index, ms.total - 1);
        if (typeof renderMelodyRhythmPicker === "function") renderMelodyRhythmPicker(ex);
        setupGuidedMultiKeyboardStep(ex, recipe);
      }
    };
    picker.addEventListener("click", onRhythmClick, true);
    _exTutorial.captureCleanup = () => picker.removeEventListener("click", onRhythmClick, true);
    renderGuidedStageCoach(ex, recipe);
    return;
  }

  let targetKey = null;
  if (kb) {
    targetKey = document.getElementById(`solfegeKey_${slot.midi}`)
      || document.getElementById(`solfegeKey_${slot.playedMidi}`)
      || kb.querySelector(`[data-syllable="${slot.syllable}"]`);
    kb.querySelectorAll(".piano-white-key, .piano-black-key").forEach(kEl => {
      if (kEl === targetKey) {
        markTutorialTargetEl(kEl, ["tutorial-choice-target", "key-correct"]);
      } else {
        kEl.classList.add("tutorial-choice-dimmed");
      }
    });
    if (picker) picker.querySelectorAll("[data-rhythm-key]").forEach(b => b.classList.add("tutorial-choice-dimmed"));

    const onPitchClick = (e) => {
      if (!_exTutorial.active || _exTutorial.phase !== "guided-act") return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const clickedKey = e.target?.closest?.(".piano-white-key, .piano-black-key");
      if (clickedKey && clickedKey === targetKey) {
        if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
        if (Number.isFinite(slot.playedMidi) && audioEngine?.isInitialized) {
          audioEngine.playStep([midiToNote(slot.playedMidi)], 0.6, null, "interval");
        }
        slot.pitchSolved = true;
        if (!isDictation) slot.solved = true;
        if (typeof syncMelodySlotCardUI === "function") {
          syncMelodySlotCardUI(ex, ms.index);
        } else if (card) {
          const romanEl = card.querySelector(".bar-roman");
          if (romanEl) romanEl.textContent = getSolfegeDisplayLabel(slot.syllable);
        }
        if (isDictation && picker && !picker.classList.contains("hidden") && slot.rhythmKey) {
          ms.subStep = "rhythm";
          setupGuidedMultiKeyboardStep(ex, recipe);
        } else {
          ms.index += 1;
          setupGuidedMultiKeyboardStep(ex, recipe);
        }
      }
    };
    kb.addEventListener("click", onPitchClick, true);
    _exTutorial.captureCleanup = () => kb.removeEventListener("click", onPitchClick, true);
  }
  renderGuidedStageCoach(ex, recipe);
}

function setupGuidedMultiTileStep(ex, recipe) {
  clearTutorialSpotlights();
  detachTutorialCaptureListeners();
  document.getElementById("viewExercise")?.classList.add("is-tutorial-guided-act");

  const ms = _exTutorial.multiStepState;
  if (!ms || ms.index >= ms.total) {
    _exTutorial.phase = "guided-done";
    document.getElementById("viewExercise")?.classList.remove("is-tutorial-guided-act");
    markTutorialGroupSeen(recipe.groupId);
    renderGuidedStageCoach(ex, recipe);
    return;
  }

  const slot = ms.slots[ms.index];
  const card = document.getElementById(`barCard_${ms.index}`);
  if (card) markTutorialTargetEl(card, ["bar-active"]);

  const grid = document.getElementById("degreeButtonsGrid");
  let targetBtn = null;
  if (grid) {
    grid.querySelectorAll(".degree-btn").forEach(btn => {
      if (btn.dataset.choice === slot.cellKey) {
        targetBtn = btn;
        markTutorialTargetEl(btn, ["tutorial-choice-target"]);
      } else {
        btn.classList.add("tutorial-choice-dimmed");
      }
    });

    const onTileClick = (e) => {
      if (!_exTutorial.active || _exTutorial.phase !== "guided-act") return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const clicked = e.target?.closest?.(".degree-btn");
      if (clicked && clicked === targetBtn) {
        if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
        const beatMs = 60000 / (state.activeBpm || 90);
        const evs = (slot.cell?.offsets || []).map(off => [Math.round(off * beatMs), "clave", 0.92]);
        if (evs.length && audioEngine?.isInitialized) audioEngine.playRhythmSequence(evs);
        if (card) {
          const romanEl = card.querySelector(".bar-roman");
          const lblEl = card.querySelector(".bar-label");
          if (romanEl && typeof getRhythmCellSVG === "function") romanEl.innerHTML = getRhythmCellSVG(slot.cellKey, 40, 22);
          if (lblEl && slot.cell?.short) lblEl.textContent = slot.cell.short;
        }
        ms.index += 1;
        setupGuidedMultiTileStep(ex, recipe);
      }
    };
    grid.addEventListener("click", onTileClick, true);
    _exTutorial.captureCleanup = () => grid.removeEventListener("click", onTileClick, true);
  }
  renderGuidedStageCoach(ex, recipe);
}

function setupGuidedSoundstageAct(ex, recipe) {
  const wrap = document.getElementById("soundstageControlWrap");
  const lvl = ex.level || 1;
  let targetEl = null;

  if (wrap) {
    if (lvl === 4) {
      ex.multiAssignments = {};
      (ex.targetTracks || []).forEach(t => { ex.multiAssignments[t.id] = t.zoneKey; });
      if (typeof renderSoundstageAnswerUI === "function") renderSoundstageAnswerUI(ex);
      if (typeof renderSoundstageVisual === "function") renderSoundstageVisual(ex);
      targetEl = document.getElementById("ssMultiSubmitBtn");
      if (targetEl) markTutorialTargetEl(targetEl, ["tutorial-choice-target"]);
    } else if (lvl === 3) {
      const targetPct = Number(ex.targetItem?.pct) || 0;
      ex.sliderPct = targetPct;
      const slider = document.getElementById("ssPanSlider");
      const readout = document.getElementById("ssSliderReadout");
      if (slider) slider.value = String(targetPct);
      if (readout && typeof formatSoundstagePanLabel === "function") readout.textContent = formatSoundstagePanLabel(targetPct);
      if (typeof renderSoundstageVisual === "function") renderSoundstageVisual(ex);
      targetEl = document.getElementById("ssSliderSubmitBtn");
      if (targetEl) markTutorialTargetEl(targetEl, ["tutorial-choice-target"]);
    } else {
      wrap.querySelectorAll("[data-ss-zone]").forEach(btn => {
        if (btn.dataset.ssZone === ex.targetItem?.key) {
          targetEl = btn;
          markTutorialTargetEl(btn, ["tutorial-choice-target"]);
        } else {
          btn.classList.add("tutorial-choice-dimmed");
        }
      });
    }

    const onSsClick = (e) => {
      if (!_exTutorial.active || _exTutorial.phase !== "guided-act") return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const clicked = e.target?.closest?.("button");
      if (clicked && clicked === targetEl) {
        if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
        detachTutorialCaptureListeners();
        _exTutorial.phase = "guided-done";
        document.getElementById("viewExercise")?.classList.remove("is-tutorial-guided-act");
        ex.solved = true;
        if (typeof renderSoundstageVisual === "function") renderSoundstageVisual(ex);
        if (targetEl) {
          targetEl.classList.remove("tutorial-target-pulse");
          targetEl.classList.add("btn-correct");
        }
        if (typeof triggerCelebrationFeedback === "function" && targetEl) {
          triggerCelebrationFeedback(targetEl, { isMilestone: false });
        }
        try { recipe.guided.playConfirmation?.(ex); } catch (_) {}
        markTutorialGroupSeen(recipe.groupId);
        renderGuidedStageCoach(ex, recipe);
      }
    };
    wrap.addEventListener("click", onSsClick, true);
    _exTutorial.captureCleanup = () => wrap.removeEventListener("click", onSsClick, true);
  }
  renderGuidedStageCoach(ex, recipe);
}

function setupGuidedStudioControlAct(ex, recipe) {
  const wrap = document.getElementById("soundstageControlWrap");
  let targetEl = null;

  if (wrap) {
    if (typeof recipe.guided.prepareGuidedTarget === "function") {
      targetEl = recipe.guided.prepareGuidedTarget(ex, wrap) || null;
    }
    wrap.querySelectorAll("button").forEach(btn => {
      if (btn === targetEl) {
        markTutorialTargetEl(btn, ["tutorial-choice-target"]);
      } else if (!btn.closest("[data-studio-compare]")) {
        btn.classList.add("tutorial-choice-dimmed");
      }
    });

    const onStudioClick = (e) => {
      if (!_exTutorial.active || _exTutorial.phase !== "guided-act") return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const clicked = e.target?.closest?.("button");
      if (clicked && clicked === targetEl) {
        if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
        detachTutorialCaptureListeners();
        _exTutorial.phase = "guided-done";
        document.getElementById("viewExercise")?.classList.remove("is-tutorial-guided-act");
        ex.solved = true;
        const renderStageFn = typeof getExerciseModeHandler === "function" ? getExerciseModeHandler(ex.type, "render") : null;
        if (typeof renderStageFn === "function") renderStageFn({ ex, phase: "solved" });
        if (targetEl) {
          targetEl.classList.remove("tutorial-target-pulse");
          targetEl.classList.add("btn-correct");
        }
        if (typeof triggerCelebrationFeedback === "function" && targetEl) {
          triggerCelebrationFeedback(targetEl, { isMilestone: false });
        }
        try { recipe.guided.playConfirmation?.(ex); } catch (_) {}
        markTutorialGroupSeen(recipe.groupId);
        renderGuidedStageCoach(ex, recipe);
      }
    };
    wrap.addEventListener("click", onStudioClick, true);
    _exTutorial.captureCleanup = () => wrap.removeEventListener("click", onStudioClick, true);
  }
  renderGuidedStageCoach(ex, recipe);
}

// ---------- WELLE 4: NACHSINGEN (MIKROFON) & AKTIV SPIELEN (MIDI / BILDSCHIRM) ----------

function setupGuidedSingDemoAct(ex, recipe) {
  clearTutorialSpotlights();
  detachTutorialCaptureListeners();
  _exTutorial.singDemoHint = "";
  document.getElementById("viewExercise")?.classList.add("is-tutorial-guided-act");
  if (typeof setSingMatchDemoGuideVisible === "function") {
    setSingMatchDemoGuideVisible(true);
  }
  const padBtn = document.getElementById("singPadBtn");
  if (padBtn) markTutorialTargetEl(padBtn, ["tutorial-choice-target"]);
  renderGuidedStageCoach(ex, recipe);
}

function onTutorialSingDemoResult(ex, res) {
  if (!_exTutorial.active || _exTutorial.phase !== "guided-act") return;
  const recipe = getTutorialRecipe(_exTutorial.groupId);
  if (!recipe || recipe.guided?.mode !== "sing-demo") return;

  if (res?.status === "hit") {
    clearTutorialSpotlights();
    _exTutorial.phase = "guided-done";
    _exTutorial.singDemoHint = "";
    document.getElementById("viewExercise")?.classList.remove("is-tutorial-guided-act");
    if (typeof triggerCelebrationFeedback === "function") {
      triggerCelebrationFeedback(document.getElementById("singPadBtn") || document.getElementById("centralStageCard"), { isMilestone: false });
    }
    markTutorialGroupSeen(_exTutorial.groupId);
    renderGuidedStageCoach(ex, recipe);
    return;
  }

  const isSeq = typeof isSingSequenceTask === "function" && isSingSequenceTask(ex?.singTask);
  if (res?.status === "none") {
    _exTutorial.singDemoHint = isSeq
      ? tr(
          "Nichts gehört – sing ruhig etwas lauter und halte jeden Ton kurz (oder tippe „Ohne Mikro weiter“).",
          "Nothing heard — sing a bit louder and hold each note briefly (or tap “Continue without mic”)."
        )
      : tr(
          "Nichts gehört – sing ruhig etwas lauter und halte den Ton 1 Sekunde (oder tippe „Ohne Mikro weiter“).",
          "Nothing heard — sing a bit louder and hold the note for 1 second (or tap “Continue without mic”)."
        );
  } else if (isSeq) {
    const fb = typeof formatSingSequenceFeedback === "function" ? formatSingSequenceFeedback(ex, res) : null;
    _exTutorial.singDemoHint = fb?.desc
      ? `${fb.main ? fb.main + " – " : ""}${fb.desc}`
      : tr("Probier’s gern nochmal oder tippe auf „Melodie vorhören“.", "Try again or tap “Preview melody”.");
  } else {
    _exTutorial.singDemoHint = res?.deviation < 0
      ? tr("Schon nah dran – etwas höher zielen! Probier’s gern nochmal oder tippe auf „Zielton vorhören“.", "Close — aim a little higher! Try again or tap “Preview target”.")
      : tr("Schon nah dran – etwas tiefer zielen! Probier’s gern nochmal oder tippe auf „Zielton vorhören“.", "Close — aim a little lower! Try again or tap “Preview target”.");
  }
  renderGuidedStageCoach(ex, recipe);
}

function setupGuidedMidiPlayStep(ex, recipe) {
  clearTutorialSpotlights();
  detachTutorialCaptureListeners();
  document.getElementById("viewExercise")?.classList.add("is-tutorial-guided-act");

  const ms = _exTutorial.midiStepState;
  const isDone = !ms || (ms.mode === "midi-chord" ? ms.doneMidis.size >= ms.total : ms.stepIdx >= ms.total);
  if (isDone) {
    _exTutorial.phase = "guided-done";
    document.getElementById("viewExercise")?.classList.remove("is-tutorial-guided-act");
    ex.isSolved = true;
    if (typeof renderMidiPlayPad === "function") renderMidiPlayPad(ex);
    if (typeof triggerCelebrationFeedback === "function") {
      triggerCelebrationFeedback(document.getElementById("solfegeKeyboardWrap") || document.getElementById("midiPlayPadWrap"), { isMilestone: false });
    }
    try { recipe.guided.playConfirmation?.(ex); } catch (_) {}
    markTutorialGroupSeen(recipe.groupId);
    renderGuidedStageCoach(ex, recipe);
    return;
  }

  const kb = document.getElementById("solfegeKeyboardWrap");
  const expectedMidis = ms.mode === "midi-chord"
    ? ms.targetMidis.filter(m => !ms.doneMidis.has(m))
    : [ms.targetMidis[ms.stepIdx]];
  const expectedSet = new Set(expectedMidis);

  if (kb && !kb.classList.contains("hidden")) {
    kb.querySelectorAll(".piano-white-key, .piano-black-key").forEach(kEl => {
      const m = parseInt(kEl.dataset.midi, 10);
      if (expectedSet.has(m)) {
        markTutorialTargetEl(kEl, ["tutorial-choice-target", "key-correct"]);
      } else if (ms.doneMidis.has(m)) {
        kEl.classList.add("is-done");
      } else {
        kEl.classList.add("tutorial-choice-dimmed");
      }
    });

    const onMidiKbClick = (e) => {
      if (!_exTutorial.active || _exTutorial.phase !== "guided-act") return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const clickedKey = e.target?.closest?.(".piano-white-key, .piano-black-key");
      if (!clickedKey) return;
      const m = parseInt(clickedKey.dataset.midi, 10);
      if (!Number.isFinite(m)) return;
      if (expectedSet.has(m)) {
        if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
        if (typeof playMidiPlayScreenTone === "function") playMidiPlayScreenTone(m, 0.7);
        handleTutorialMidiNoteOn(m, { fromScreen: true });
      }
    };
    kb.addEventListener("click", onMidiKbClick, true);
    _exTutorial.captureCleanup = () => kb.removeEventListener("click", onMidiKbClick, true);
  }
  renderGuidedStageCoach(ex, recipe);
}

function handleTutorialMidiNoteOn(midi, options = {}) {
  if (!_exTutorial.active || _exTutorial.groupId !== "midi-play") return false;
  if (_exTutorial.phase !== "guided-act") return true;
  const ex = _exTutorial.demoEx;
  const ms = _exTutorial.midiStepState;
  const recipe = getTutorialRecipe("midi-play");
  if (!ex || !ms || !recipe) return true;

  const pMidi = Math.round(Number(midi));
  const pPc = ((pMidi % 12) + 12) % 12;

  if (ms.mode === "midi-chord") {
    const matched = ms.targetMidis.find(m => !ms.doneMidis.has(m) && (m === pMidi || (((m % 12) + 12) % 12) === pPc));
    if (matched !== undefined) {
      ms.doneMidis.add(matched);
      setupGuidedMidiPlayStep(ex, recipe);
    }
    return true;
  }

  const expected = ms.targetMidis[ms.stepIdx];
  const expectedPc = ((expected % 12) + 12) % 12;
  const ok = ms.mode === "midi-scale"
    ? (pMidi === expected || (!options.fromScreen && pPc === expectedPc))
    : (pMidi === expected || (!options.fromScreen && pPc === expectedPc));

  if (ok) {
    ms.doneMidis.add(expected);
    ms.stepIdx += 1;
    if (ex.midiTask && ms.mode === "midi-scale") ex.midiTask.currentStep = ms.stepIdx;
    setupGuidedMidiPlayStep(ex, recipe);
  }
  return true;
}

// ---------- STUFE 2b: KLANG-LUPE & ZEITLUPE (RHYTHMUS KLOPFEN) ----------

function startGuidedRhythmLupe(ex, recipe, token) {
  _exTutorial.phase = "guided-lupe";
  _exTutorial.lupeState = {
    speed: "slow", // "slow" | "normal"
    running: false,
    phaseLabel: "idle",
    playedOnce: false
  };

  // Pad bleibt zum Mitklopfen aktiv, gewertet wird hier nichts
  const padBtn = document.getElementById("rhythmTapPadBtn");
  const padTitle = document.getElementById("rhythmPadTitle");
  const padSub = document.getElementById("rhythmPadSub");
  if (padTitle) padTitle.textContent = tr("Übungs-Pad (ohne Wertung)", "Practice pad (no penalties)");
  if (padSub) padSub.textContent = tr("Klopfe in Takt 2 einfach mit!", "Just tap along in bar 2!");

  if (padBtn) {
    const onPadTap = (e) => {
      if (!_exTutorial.active || _exTutorial.phase !== "guided-lupe") return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
      if (audioEngine?.isInitialized) {
        audioEngine.triggerPercussion("clave", null, 0.92);
      }
      padBtn.classList.remove("is-hit");
      void padBtn.offsetWidth;
      padBtn.classList.add("is-hit");
      scheduleTutorialTimer(() => padBtn.classList.remove("is-hit"), 150, token);
    };
    padBtn.addEventListener("pointerdown", onPadTap, true);
    padBtn.addEventListener("click", onPadTap, true);
    _exTutorial.captureCleanup = () => {
      padBtn.removeEventListener("pointerdown", onPadTap, true);
      padBtn.removeEventListener("click", onPadTap, true);
    };
  }

  renderRhythmLupeCoach(ex, recipe);
  scheduleTutorialTimer(() => {
    if (!_exTutorial.active || _exTutorial.token !== token || _exTutorial.phase !== "guided-lupe") return;
    runRhythmLupePass(ex, recipe);
  }, 450, token);
}

function renderRhythmLupeCoach(ex, recipe) {
  const coach = document.getElementById("stageTutorialCoach");
  const stage = document.getElementById("centralStageCard");
  if (!coach || !stage || !_exTutorial.lupeState) return;

  const restoreFocus = rememberTutorialFocus();
  const ls = _exTutorial.lupeState;
  const beatsPerBar = ex.beatsPerBar || 4;
  const normalBpm = Math.max(76, Number(state.activeBpm || state.settings?.bpm || 90));
  const slowBpm = recipe.guided.slowBpm || 68;
  const isSlow = ls.speed === "slow";

  const countInDots = Array.from({ length: beatsPerBar }, (_, b) => {
    const xPct = (b / beatsPerBar) * 50 + (50 / beatsPerBar) * 0.28;
    return `<span class="lupe-dot is-count${b === 0 ? " is-accent" : ""}" style="left:${xPct.toFixed(1)}%">${b + 1}</span>`;
  }).join("");

  const targetDots = [];
  (ex.tapSlots || []).forEach((slot, beatIdx) => {
    (slot.cell?.offsets || []).forEach(off => {
      const idx = targetDots.length;
      const xPct = 50 + ((beatIdx + off) / beatsPerBar) * 50 + (50 / beatsPerBar) * 0.16;
      targetDots.push(`<span class="lupe-dot is-target" data-lupe-dot="${idx}" style="left:${Math.min(96, xPct).toFixed(1)}%">●</span>`);
    });
  });

  stage.classList.add("has-tutorial-coach", "is-coach-guided", "is-coach-lupe");
  stage.classList.remove("is-coach-scaffold", "is-coach-done");
  coach.classList.remove("hidden");

  const statusText = ls.phaseLabel === "countin"
    ? recipe.guided.countInText(ex)
    : (ls.phaseLabel === "tap"
        ? recipe.guided.tapText(ex)
        : (ls.playedOnce ? recipe.guided.doneText(ex) : recipe.guided.idleText(ex)));

  coach.innerHTML = `
    <div class="coach-box is-lupe">
      <div class="coach-head">
        <span class="coach-badge is-lilac">${escapeHtml(recipe.guided.title(ex))}</span>
        <div class="lupe-speed-seg" role="group" aria-label="${escapeHtml(tr("Demo-Tempo", "Demo tempo"))}">
          <button type="button" class="lupe-speed-btn${isSlow ? " is-active" : ""}" data-lupe-speed="slow">${escapeHtml(tf("Langsam ({bpm})", "Slow ({bpm})", { bpm: slowBpm }))}</button>
          <button type="button" class="lupe-speed-btn${!isSlow ? " is-active" : ""}" data-lupe-speed="normal">${escapeHtml(tf("Normal ({bpm})", "Normal ({bpm})", { bpm: normalBpm }))}</button>
        </div>
        <button type="button" class="coach-close-btn" data-coach-action="close" aria-label="${escapeHtml(tr("Schließen", "Close"))}">✕</button>
      </div>

      <div class="lupe-timeline-wrap" dir="ltr">
        <div class="lupe-bar-labels">
          <span class="lupe-lbl-count">${escapeHtml(tr("Takt 1 · Einzählen", "Bar 1 · Count-in"))}</span>
          <span class="lupe-lbl-tap">${escapeHtml(tr("Takt 2 · Hier klopfen", "Bar 2 · Tap here"))}</span>
        </div>
        <div class="lupe-track">
          <div class="lupe-half is-left" id="tutorialLupeHalf1"></div>
          <div class="lupe-half is-right" id="tutorialLupeHalf2"></div>
          ${countInDots}
          ${targetDots.join("")}
          <div class="lupe-playhead" id="tutorialLupePlayhead" style="left:0%; display:none;"></div>
        </div>
      </div>

      <p class="coach-text lupe-status" id="tutorialLupeStatus">${escapeHtml(statusText)}</p>

      <div class="coach-actions">
        <button type="button" class="coach-btn ${ls.playedOnce ? "is-secondary" : "is-primary"}" data-coach-action="lupe-play">
          ${coachIconBtnInnerHtml(ls.running ? tr("↻ Neu starten", "↻ Restart") : (ls.playedOnce ? tr("↻ Nochmal schauen", "↻ Watch again") : tr("▶ Zeitlupe starten", "▶ Start slow-mo")))}
        </button>
        <button type="button" class="coach-btn ${ls.playedOnce ? "is-primary" : "is-secondary"} is-end" data-coach-action="start-real">
          ${escapeHtml(tr("▶ Aufgabe 1 starten", "▶ Start task 1"))}
        </button>
      </div>
    </div>
  `;

  coach.querySelector("[data-coach-action='close']")?.addEventListener("click", (e) => {
    e.stopPropagation();
    dismissExerciseTutorialByUser();
  });
  coach.querySelector("[data-coach-action='lupe-play']")?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
    runRhythmLupePass(ex, recipe);
  });
  coach.querySelector("[data-coach-action='start-real']")?.addEventListener("click", (e) => {
    e.stopPropagation();
    finishGuidedTutorialIntoScaffold(recipe.groupId);
  });
  coach.querySelectorAll("[data-lupe-speed]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
      ls.speed = btn.dataset.lupeSpeed === "normal" ? "normal" : "slow";
      runRhythmLupePass(ex, recipe);
    });
  });

  restoreFocus();
  if (typeof queueFitExerciseLayout === "function") queueFitExerciseLayout(false);
}

function runRhythmLupePass(ex, recipe) {
  if (!_exTutorial.active || _exTutorial.phase !== "guided-lupe" || !_exTutorial.lupeState) return;
  clearTutorialTimers();
  if (typeof stopPlayback === "function") stopPlayback({ preserveStage: true });

  const token = _exTutorial.token;
  const ls = _exTutorial.lupeState;
  const beatsPerBar = ex.beatsPerBar || 4;
  const normalBpm = Math.max(76, Number(state.activeBpm || state.settings?.bpm || 90));
  const bpm = ls.speed === "slow" ? (recipe.guided.slowBpm || 68) : normalBpm;
  const beatMs = 60000 / bpm;
  const barMs = beatsPerBar * beatMs;
  const totalMs = barMs * 2;

  ls.running = true;
  ls.phaseLabel = "countin";
  renderRhythmLupeCoach(ex, recipe);

  const half1 = document.getElementById("tutorialLupeHalf1");
  const half2 = document.getElementById("tutorialLupeHalf2");
  const playhead = document.getElementById("tutorialLupePlayhead");
  const statusEl = document.getElementById("tutorialLupeStatus");
  const padBtn = document.getElementById("rhythmTapPadBtn");
  const padTitle = document.getElementById("rhythmPadTitle");
  half1?.classList.add("is-active");

  const events = [];
  const targetHits = [];
  for (let b = 0; b < beatsPerBar; b++) {
    events.push([Math.round(b * beatMs), b === 0 ? "accent" : "tick", b === 0 ? 0.92 : 0.68]);
    events.push([Math.round(barMs + b * beatMs), b === 0 ? "accent" : "tick", b === 0 ? 0.54 : 0.36]);
  }
  (ex.tapSlots || []).forEach((slot, beatIdx) => {
    (slot.cell?.offsets || []).forEach(off => {
      const relMs = Math.round((beatIdx + off) * beatMs);
      targetHits.push({ idx: targetHits.length, relMs, beatIdx });
      events.push([Math.round(barMs + relMs), "clave", 0.96]);
    });
  });

  if (audioEngine?.isInitialized) {
    audioEngine.playRhythmSequence(events, audioEngine.getAudioTime() + 0.05);
  }

  for (let b = 0; b < beatsPerBar; b++) {
    scheduleTutorialTimer(() => {
      if (padTitle) padTitle.textContent = tf("Einzähler: {n}", "Count-in: {n}", { n: b + 1 });
    }, 50 + Math.round(b * beatMs), token);
    scheduleTutorialTimer(() => {
      for (let i = 0; i < beatsPerBar; i++) {
        document.getElementById(`barCard_${i}`)?.classList.toggle("bar-active", i === b);
      }
    }, 50 + Math.round(barMs + b * beatMs), token);
  }

  scheduleTutorialTimer(() => {
    ls.phaseLabel = "tap";
    half1?.classList.remove("is-active");
    half2?.classList.add("is-active");
    if (statusEl) statusEl.textContent = recipe.guided.tapText(ex);
    if (padTitle) padTitle.textContent = tr("Jetzt im Takt mitklopfen!", "Tap along in time now!");
  }, 50 + Math.round(barMs), token);

  targetHits.forEach(({ idx, relMs }) => {
    scheduleTutorialTimer(() => {
      const dot = document.querySelector(`#stageTutorialCoach [data-lupe-dot="${idx}"]`);
      if (dot) {
        dot.classList.add("is-hit");
        dot.textContent = "✓";
      }
      if (padBtn) {
        padBtn.classList.add("is-hit");
        scheduleTutorialTimer(() => padBtn.classList.remove("is-hit"), Math.min(200, Math.round(beatMs * 0.4)), token);
      }
    }, 50 + Math.round(barMs + relMs), token);
  });

  const startWall = performance.now() + 50;
  const tickPlayhead = () => {
    if (!_exTutorial.active || _exTutorial.token !== token || _exTutorial.phase !== "guided-lupe") return;
    const elapsed = Math.max(0, performance.now() - startWall);
    const pct = Math.min(100, (elapsed / totalMs) * 100);
    if (playhead) {
      playhead.style.display = "block";
      playhead.style.left = `${pct.toFixed(1)}%`;
    }
    if (elapsed < totalMs) {
      _exTutorial.lupeRafId = requestAnimationFrame(tickPlayhead);
    } else {
      _exTutorial.lupeRafId = null;
      for (let i = 0; i < beatsPerBar; i++) {
        document.getElementById(`barCard_${i}`)?.classList.remove("bar-active");
      }
      ls.running = false;
      ls.playedOnce = true;
      ls.phaseLabel = "done";
      markTutorialGroupSeen(recipe.groupId);
      renderRhythmLupeCoach(ex, recipe);
    }
  };
  _exTutorial.lupeRafId = requestAnimationFrame(tickPlayhead);
}

// ---------- FLIESSENDER ÜBERGANG: DEMO → AUFGABE 1 MIT STÜTZRÄDERN ----------

function finishGuidedTutorialIntoScaffold(groupId) {
  if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
  markTutorialGroupSeen(groupId);
  activateExerciseScaffold(groupId);
  stopExerciseTutorial({ keepPlayback: false, refreshExercise: true, autoPlay: true, autoPlayDelayMs: 360 });
}

// ---------- STUFE 3: STÜTZRÄDER-COACH (AUFGABE 1 & 2, KEIN OVERLAY) ----------

function activateExerciseScaffold(groupId) {
  const recipe = typeof getTutorialRecipe === "function" ? getTutorialRecipe(groupId) : null;
  if (!recipe?.scaffold) return;
  _exScaffold.active = true;
  _exScaffold.groupId = groupId;
  _exScaffold.remaining = 2;
  _exScaffold.total = 2;
  _exScaffold.tipOpen = false;
  _exScaffold.justActivated = true;
  _exScaffold.solvedEx = null;
  _exScaffold.graduated = false;
}

function getExerciseScaffoldState() {
  return {
    active: _exScaffold.active,
    groupId: _exScaffold.groupId,
    remaining: _exScaffold.remaining,
    total: _exScaffold.total,
    tipOpen: _exScaffold.tipOpen,
    graduated: _exScaffold.graduated
  };
}

function clearExerciseScaffold() {
  const wasActive = _exScaffold.active || _exScaffold.graduated;
  _exScaffold.active = false;
  _exScaffold.groupId = null;
  _exScaffold.remaining = 0;
  _exScaffold.tipOpen = false;
  _exScaffold.justActivated = false;
  _exScaffold.solvedEx = null;
  _exScaffold.graduated = false;
  if (wasActive && !_exTutorial.active) {
    const restoreFocus = rememberTutorialFocus();
    hideStageTutorialCoach();
    restoreFocus();
  }
}

function onExerciseGeneratedForScaffold(ex) {
  if (_exTutorial.active) return;
  if (!_exScaffold.active) {
    hideStageTutorialCoach();
    return;
  }
  if (!ex || ex.isTutorialDemo || state.exam?.active || isPathCheckActive() || state.listenOnly?.active) {
    clearExerciseScaffold();
    return;
  }
  const groupId = getTutorialGroupId(ex);
  if (!groupId || groupId !== _exScaffold.groupId) {
    clearExerciseScaffold();
    return;
  }
  // Abschluss-Meldung („Bereit alleine weiterzuüben!“) galt nur für genau diese 1 Runde → jetzt ausblenden
  if (_exScaffold.graduated) {
    clearExerciseScaffold();
    return;
  }
  if (_exScaffold.justActivated) {
    _exScaffold.justActivated = false;
  } else if (_exScaffold.solvedEx) {
    _exScaffold.solvedEx = null;
    _exScaffold.remaining -= 1;
    if (_exScaffold.remaining <= 0) {
      // Nach den 2 Stützräder-Aufgaben: kurze, abwechslungsreiche Abschluss-Meldung in der Bühne zeigen
      _exScaffold.remaining = 0;
      _exScaffold.graduated = true;
      _exScaffold.graduatedText = pickNextGraduatedScaffoldText();
      _exScaffold.tipOpen = false;
      deferSingAlongIntroForScaffold(ex);
      syncExerciseTutorialStageUI(ex);
      return;
    }
  }
  _exScaffold.tipOpen = false;
  deferSingAlongIntroForScaffold(ex);
  syncExerciseTutorialStageUI(ex);
}

/** Solange die Stützräder in der Bühne stehen, schwebt nicht zusätzlich die Mitsing-Einführung darüber
 *  (sonst zwei Hinweise gleichzeitig) – sie kommt bei einer späteren Aufgabe. */
function deferSingAlongIntroForScaffold(ex) {
  if (!ex?.singIntroShown || typeof deferSingAlongIntroForTutorial !== "function") return;
  deferSingAlongIntroForTutorial(ex);
  if (typeof syncSingAlongUI === "function") syncSingAlongUI(ex);
}

/** Für Warteschlangen-Übungen (Notenlesen/Akkorde lesen), die ohne generateExercise() weiterschalten. */
function advanceExerciseScaffoldStep(ex) {
  if (!_exScaffold.active || _exTutorial.active || !ex) return;
  if (getTutorialGroupId(ex) !== _exScaffold.groupId) return;
  if (_exScaffold.graduated) {
    clearExerciseScaffold();
    return;
  }
  _exScaffold.justActivated = false;
  _exScaffold.solvedEx = null;
  _exScaffold.remaining -= 1;
  _exScaffold.tipOpen = false;
  if (_exScaffold.remaining <= 0) {
    _exScaffold.remaining = 0;
    _exScaffold.graduated = true;
    _exScaffold.graduatedText = pickNextGraduatedScaffoldText();
  }
  syncExerciseTutorialStageUI(ex);
}

function onExerciseSolvedForScaffold(ex, isCorrect) {
  if (!_exScaffold.active || _exTutorial.active || !ex || !isCorrect) return;
  if (getTutorialGroupId(ex) !== _exScaffold.groupId) return;
  if (_exScaffold.graduated) {
    clearExerciseScaffold();
    return;
  }
  _exScaffold.solvedEx = ex;
  _exScaffold.tipOpen = false;
  syncExerciseTutorialStageUI(ex);
}

function syncExerciseTutorialStageUI(ex = state?.currentExercise) {
  if (_exTutorial.active) {
    const recipe = typeof getTutorialRecipe === "function" ? getTutorialRecipe(_exTutorial.groupId) : null;
    if (!recipe) return;
    if (_exTutorial.phase === "guided-lupe") {
      renderRhythmLupeCoach(_exTutorial.demoEx || ex, recipe);
    } else if (_exTutorial.phase === "guided-listen" || _exTutorial.phase === "guided-act" || _exTutorial.phase === "guided-done") {
      renderGuidedStageCoach(_exTutorial.demoEx || ex, recipe);
    }
    return;
  }

  if (!_exScaffold.active || !ex || state.exam?.active || state.listenOnly?.active) {
    hideStageTutorialCoach();
    return;
  }
  const recipe = typeof getTutorialRecipe === "function" ? getTutorialRecipe(_exScaffold.groupId) : null;
  if (!recipe?.scaffold) {
    hideStageTutorialCoach();
    return;
  }

  const coach = document.getElementById("stageTutorialCoach");
  const stage = document.getElementById("centralStageCard");
  if (!coach || !stage) return;

  const restoreFocus = rememberTutorialFocus();
  stage.classList.add("has-tutorial-coach", "is-coach-scaffold");
  stage.classList.remove("is-coach-guided", "is-coach-lupe", "is-coach-done");
  coach.classList.remove("hidden");

  // Kurze Abschluss-Mitteilung nach den 2 Stützräder-Aufgaben (abwechslungsreich rotiert)
  if (_exScaffold.graduated) {
    const gradText = _exScaffold.graduatedText || pickNextGraduatedScaffoldText();
    coach.innerHTML = `
      <div class="scaffold-bar is-graduated">
        <span class="coach-badge is-sage">${escapeHtml(tr("STÜTZRÄDER AB!", "TRAINING WHEELS OFF!"))}</span>
        <span class="scaffold-text">${escapeHtml(gradText)}</span>
        <button type="button" class="coach-close-btn is-mini" data-scaffold-action="dismiss" aria-label="${escapeHtml(tr("Hinweis schließen", "Dismiss note"))}">✕</button>
      </div>
    `;
    coach.querySelector("[data-scaffold-action='dismiss']")?.addEventListener("click", (e) => {
      e.stopPropagation();
      clearExerciseScaffold();
    });
    restoreFocus();
    if (typeof queueFitExerciseLayout === "function") queueFitExerciseLayout(false);
    return;
  }

  const isSolvedNow = _exScaffold.solvedEx === ex;
  const taskNum = Math.min(_exScaffold.total, Math.max(1, _exScaffold.total - _exScaffold.remaining + 1));
  const isFirstTask = taskNum === 1;

  if (isSolvedNow) {
    coach.innerHTML = `
      <div class="scaffold-bar is-aha">
        <span class="coach-badge is-sage">${escapeHtml(tr("AHA-TIPP", "AHA TIP"))}</span>
        <span class="scaffold-text">${escapeHtml(recipe.scaffold.ahaText(ex))}</span>
      </div>
    `;
  } else {
    const showCompareClean = Boolean(recipe.scaffold.compareCleanAction && isFirstTask && ex.type === "intonation");
    coach.innerHTML = `
      <div class="scaffold-bar">
        <div class="scaffold-row">
          <span class="coach-badge ${isFirstTask ? "is-sage" : "is-lilac"}">${escapeHtml(tf("Stützräder {n}/{tot}", "Training wheels {n}/{tot}", { n: taskNum, tot: _exScaffold.total }))}</span>
          <span class="scaffold-text">${escapeHtml(recipe.scaffold.anchorText(ex))}</span>
          <div class="scaffold-btns">
            ${showCompareClean ? `<button type="button" class="scaffold-chip-btn is-sage" data-scaffold-action="compare-clean">${escapeHtml(tr("Sauber", "In tune"))}</button>` : ""}
            <button type="button" class="scaffold-chip-btn is-peach" data-scaffold-action="tip" aria-expanded="${String(_exScaffold.tipOpen)}">${escapeHtml(tr("Tipp", "Tip"))}</button>
            <button type="button" class="coach-close-btn is-mini" data-scaffold-action="dismiss" aria-label="${escapeHtml(tr("Stützräder ausblenden", "Hide training wheels"))}">✕</button>
          </div>
        </div>
        ${_exScaffold.tipOpen ? `<div class="scaffold-tip-line">${escapeHtml(recipe.scaffold.tipText(ex))}</div>` : ""}
      </div>
    `;

    coach.querySelector("[data-scaffold-action='compare-clean']")?.addEventListener("click", (e) => {
      e.stopPropagation();
      if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
      if (typeof stopPlayback === "function") stopPlayback({ preserveStage: true });
      if (typeof playIntonationCueForExercise === "function") {
        playIntonationCueForExercise(ex, 0, { targetDelaySec: 0.3, targetDurSec: 1.4 });
      }
    });
    coach.querySelector("[data-scaffold-action='tip']")?.addEventListener("click", (e) => {
      e.stopPropagation();
      _exScaffold.tipOpen = !_exScaffold.tipOpen;
      syncExerciseTutorialStageUI(ex);
    });
    coach.querySelector("[data-scaffold-action='dismiss']")?.addEventListener("click", (e) => {
      e.stopPropagation();
      clearExerciseScaffold();
    });
  }

  restoreFocus();
  if (typeof queueFitExerciseLayout === "function") queueFitExerciseLayout(false);
}

function initExerciseTutorialUI() {
  document.getElementById("exerciseDemoBtn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    startExerciseTutorialManually();
  });
  document.getElementById("exTutorialCloseBtn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    dismissExerciseTutorialByUser();
  });
  document.querySelectorAll("[data-ex-tutorials]").forEach(btn => {
    btn.addEventListener("click", () => {
      setExerciseTutorialsPreference(btn.dataset.exTutorials === "on");
    });
  });
  document.querySelectorAll("[data-ex-tutorials-switch]").forEach(btn => {
    btn.addEventListener("click", () => {
      setExerciseTutorialsPreference(!isExerciseTutorialsEnabled());
    });
  });
  document.getElementById("resetTutorialsBtn")?.addEventListener("click", () => {
    resetSeenExerciseTutorials();
  });
  syncTutorialSettingsControls();
}

if (typeof registerAudioSession === "function") {
  registerAudioSession("tutorial", {
    order: 240,
    stop: () => {
      if (isExerciseTutorialRunning()) stopExerciseTutorial();
    },
    isActive: () => Boolean(isExerciseTutorialActive() || isExerciseTutorialRunning())
  });
}
