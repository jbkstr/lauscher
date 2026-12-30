// Jazz-Voicings · compare chord qualities in the same register over the same root.
"use strict";

const JAZZ_VOICINGS = "jazz-voicings";

function jazzLevelLabel(level) {
  return [
    tr("Terz und Septime", "Third and seventh"),
    tr("Wechselnde Lagen", "Changing voicings"),
    tr("Die Quinte im Mollakkord", "The fifth in a minor chord"),
    tr("Dominanten mit Optionstönen", "Dominant tensions")
  ][level - 1];
}

function jazzListeningTip(level) {
  return [
    tr("Achte auf die beiden Töne über dem Bass.", "Listen to the two notes above the bass."),
    tr("Die Septime kann unter der Terz liegen.", "The seventh may be below the third."),
    tr("Hörst du die reine oder die verminderte Quinte?", "Do you hear a perfect or diminished fifth?"),
    tr("Achte auf die Reibung der None mit Grundton oder Terz.", "Listen for the ninth rubbing against the root or third.")
  ][level - 1];
}

function renderJazzVoicingLevels(container, section) {
  container.innerHTML = `<div class="subpage-section">
    <h3 class="subpage-section-title">${escapeHtml(section.title)}</h3>
    <p class="subpage-section-desc">${escapeHtml(section.desc)}</p>
    <div class="subpage-nodes-grid">${getExerciseModeSpec(JAZZ_VOICINGS).levels.map(level => `
      <button class="subpage-node-btn" data-launch-chord="jazz-voicings" data-chord-lvl="${level}" data-level-num="${level}">
        <span class="node-circle ${level <= 2 ? "circle-sage" : "circle-peach"}">${level}</span>
        <span class="node-title">${escapeHtml(jazzLevelLabel(level))}</span>
        <span class="node-sub" dir="ltr">${JAZZ_VOICING_LEVELS[level].keys.map(k => escapeHtml(getLocalizedChordDef(k).symbol)).join(" · ")}</span>
      </button>`).join("")}</div></div>`;
}

function jazzToneName(voicing, tone) {
  return spellChordToneName(tone.midi, voicing.rootMidi, voicing.rootKey, tone.degree, false);
}

function refreshJazzLabels(ex) {
  const v = ex.targetVoicing;
  const def = getLocalizedChordDef(v.key);
  ex.targetItem = {
    key: v.key, symbol: getChordRootKeyDisplayName(v.rootKey) + def.symbol,
    short: def.short, label: v.tones.map(t => jazzToneName(v, t)).join(" · ")
  };
}

function buildJazzExercise(level, rootKey, layoutIndex, key, choices = JAZZ_VOICING_LEVELS[level].keys) {
  const voicings = buildJazzVoicingChoices(level, rootKey, layoutIndex);
  const targetVoicing = voicings.find(v => v.key === key);
  const ex = {
    type: JAZZ_VOICINGS, level, rootKey, voicings, targetVoicing, bars: [],
    choices: [...choices], reviewScope: JAZZ_VOICINGS, reviewKey: key,
    isSolved: false, wrongKeys: []
  };
  refreshJazzLabels(ex);
  return ex;
}

function generateJazzExercise() {
  const level = Number(getExerciseModeCurrentLevel(JAZZ_VOICINGS));
  const { keys: levelKeys, layouts } = JAZZ_VOICING_LEVELS[level];
  const keys = limitAnswerPool(levelKeys);
  const key = state.listenOnly?.active || state.exam?.active
    ? keys[Math.floor(Math.random() * keys.length)]
    : pickTargetKeyWithSessionReview(JAZZ_VOICINGS, keys, getLastTargetKeyForType(JAZZ_VOICINGS));
  return buildJazzExercise(level, state.currentKey, Math.floor(Math.random() * layouts.length), key, keys);
}

function jazzToneRole(degree) {
  return {
    1: getChordRootLabel(), 3: tr("Terz", "Third"), 5: tr("Quinte", "Fifth"),
    7: tr("Septime", "Seventh"), 9: tr("None", "Ninth")
  }[degree];
}

function renderJazzTones(ex) {
  const grid = document.getElementById("barsGrid");
  const tones = ex.targetVoicing.tones;
  const chosen = ex.voicings.find(v => v.key === ex.wrongKeys[ex.wrongKeys.length - 1]);
  grid.className = `bars-grid cols-${tones.length}`;
  grid.innerHTML = tones.map((tone, i) => {
    const changed = ex.isSolved && chosen && chosen.tones[i].midi !== tone.midi;
    const revealed = i === 0 || ex.isSolved;
    const symbol = revealed
      ? `<div class="bar-roman" dir="ltr">${escapeHtml(jazzToneName(ex.targetVoicing, tone))}</div>`
      : getLauscherIconSVG("eighth-note", { className: "bar-roman", size: "1.1em" });
    const role = revealed ? jazzToneRole(tone.degree) : tf("Ton {n}", "Note {n}", { n: i + 1 });
    return `<div class="bar-card${changed ? " bar-active" : ""}">
      ${symbol}
      <span class="bar-label">${changed ? "✓ " : ""}${escapeHtml(role)}</span>
    </div>`;
  }).join("");
}

function renderJazzExercise({ ex, btnGrid }) {
  document.getElementById("moduleTitleText").textContent = getLocalizedMixModeLabel(ex.type);
  document.getElementById("targetBarBadge").textContent = getChordRootBadgeText(ex);
  document.getElementById("inputPromptText").textContent = tr("Welcher Akkord erklingt?", "Which chord do you hear?");
  const ref = document.getElementById("tonicRefBtn");
  ref.classList.remove("hidden");
  ref.title = tr("Hilfe – Töne einzeln hören", "Help – hear each note separately");
  document.getElementById("tonicRefLabel").textContent = tr("Einzeltöne", "Single notes");
  btnGrid.classList.add("grid-chords");
  btnGrid.querySelectorAll(".degree-btn").forEach(btn => {
    btn.querySelector(".degree-roman").dir = "ltr";
    const shown = [".degree-roman", ".degree-label"].map(sel => btn.querySelector(sel)?.textContent || "").join(" ");
    const { label } = getLocalizedChordDef(btn.dataset.choice);
    btn.setAttribute("aria-label", nameWithVisibleText(shown, label));
    btn.dataset.a11yAnswer = label;
    if (ex.wrongKeys.includes(btn.dataset.choice)) btn.classList.add("btn-wrong");
  });
  renderJazzTones(ex);
}

function jazzMixReady(ex) {
  const status = state.master.muted || !state.master.volume ? "muted" : audioEngine.getVoiceDictationMixStatus();
  if (status === "ready") {
    if (ex.mixBlocked) {
      renderJazzTones(ex);
      document.getElementById("stageFunctionText").textContent = jazzListeningTip(ex.level);
    }
    ex.mixBlocked = false;
    return true;
  }
  ex.mixBlocked = true;
  if (state.listenOnly?.active) setListenOnlyMode(false);
  stopPlayback({ preserveStage: true });
  const hint = status === "muted"
    ? tr("Schalte den Ton ein.", "Unmute the sound.")
    : tr("Aktiviere ein Akkordinstrument im Mixer.", "Enable a chord instrument in the mixer.");
  const grid = document.getElementById("barsGrid");
  grid.className = "bars-grid cols-1";
  grid.innerHTML = `<button type="button" class="btn-tool">${escapeHtml(tr("Mixer öffnen", "Open mixer"))}</button>`;
  grid.querySelector("button").addEventListener("click", () => openMixerModal());
  document.getElementById("stageFunctionText").textContent = hint;
  announceForScreenReader(hint);
  return false;
}

/** Liefert die Klangdauer in ms, 0 wenn nichts erklingt */
function playJazzVoicing(ex, voicing, { help = false, prompt = false } = {}) {
  if (!jazzMixReady(ex)) return 0;
  if (help && !ex.isSolved && !isExerciseTutorialActive()) {
    if (state.listenOnly?.active) setListenOnlyMode(false, { keepPlayback: true });
    resetExerciseStreakOnAttempt(ex);
    ex.usedHelp = true;
    ex.reviewCounted = true; // An assisted solution must not ease an existing review weight.
    document.getElementById("stageFunctionText").textContent = tr("Hilfe genutzt – höre von unten nach oben.", "Help used – listen from low to high.");
  }
  const score = jazzVoicingScore(voicing, help);
  const bpm = help ? 122 : 48;
  const status = playVoiceDictation(score, bpm, {
    onEnded() {
      if (!prompt || ex.isSolved || state.currentExercise !== ex) return;
      if (isExerciseTutorialRunning()) return onExerciseTutorialPlaybackEnded(ex);
      if (state.listenOnly?.active) return handleListenOnlyPromptEnded(ex);
      if (state.settings.loop) {
        audioEngine.registerTimer(() => {
          if (state.settings.loop && state.currentExercise === ex && !ex.isSolved && state.currentView === "exercise") playSequence();
        }, 650);
      }
    }
  });
  return status === "playing" ? Math.round(score.barCount * score.barTicks / score.ticksPerBeat * 60000 / bpm) + 150 : 0;
}

function evaluateJazzAnswer(ex, key, button, options) {
  if (ex.isSolved || isExerciseTutorialActive() || !ex.choices.includes(key) || ex.wrongKeys.includes(key) || !jazzMixReady(ex)) return;
  const correct = key === ex.reviewKey;
  if (!correct) {
    ex.wrongKeys.push(key);
    stopPlayback({ preserveStage: true });
  }
  handleDefaultAnswer(ex, key, button, options, options.inputPoint, 2600);
  if (!correct) {
    document.getElementById("stageFunctionText").textContent = jazzListeningTip(ex.level);
    return;
  }
  renderJazzTones(ex);
  document.getElementById("feedbackContainer").classList.add("hidden");
  state.wrongAnswerData = null;
  if (ex.usedHelp && !options.fromListenOnly) document.getElementById("stageSubtext").textContent = tr("Mit Hilfe gelöst", "Solved with help");
  const previous = ex.voicings.find(v => v.key === ex.wrongKeys[ex.wrongKeys.length - 1]);
  if (previous) {
    const changes = ex.targetVoicing.tones.flatMap((tone, i) => {
      const before = previous.tones[i];
      if (before.midi === tone.midi) return [];
      return [`${jazzToneName(previous, before)} → ${jazzToneName(ex.targetVoicing, tone)}`];
    });
    document.getElementById("stageFunctionText").textContent = changes.join(" · ");
  }
}

function jazzTutorialGraphic(key = "7") {
  const v = buildJazzVoicing("C", key, [1, 3, 7]);
  const labels = v.tones.map((tone, i) => `
    <g transform="translate(${i * 104 + 52} 0)">
      <rect x="-47" y="5" width="94" height="72" rx="14" fill="currentColor" opacity="${i === 2 ? 0.16 : 0.06}"/>
      <text y="38" font-size="24" font-weight="700">${escapeHtml(jazzToneName(v, tone))}</text>
      <text y="62" font-size="13">${escapeHtml(jazzToneRole(tone.degree))}</text>
    </g>`).join("");
  return `<svg viewBox="0 0 312 82" width="100%" aria-hidden="true" fill="currentColor" text-anchor="middle">${labels}</svg>`;
}

const JAZZ_TUTORIAL = {
  groupId: JAZZ_VOICINGS,
  title: () => getLocalizedMixModeLabel(JAZZ_VOICINGS),
  lens: {
    ideaTitle: () => tr("Drei Töne reichen", "Three notes are enough"),
    ideaText: () => tr("Der Bass gibt den Grundton vor. Terz und Septime verraten dir, welchen Septakkord du hörst.", "The bass gives you the root. The third and seventh tell you which seventh chord you hear."),
    ideaMascotNote: () => tr("Hier fehlt die Quinte. Der Klang ist trotzdem eindeutig.", "There is no fifth here. The chord still has a clear identity."),
    ideaSvg: () => jazzTutorialGraphic(),
    contrastTitle: () => tr("Eine andere Septime", "A different seventh"),
    contrastHint: () => tr("Vergleiche den höchsten Ton.", "Compare the highest note."),
    contrastDoneHint: () => tr("Bei Cmaj7 liegt die Septime einen Halbton höher.", "The seventh is a semitone higher in Cmaj7."),
    contrastSvg: key => jazzTutorialGraphic(key || "7"),
    contrastOptions: () => ["7", "maj7"].map(key => {
      const v = buildJazzVoicing("C", key, [1, 3, 7]);
      return {
        id: key, tone: key === "7" ? "sage" : "peach", title: "C" + key,
        sub: v.tones.map(t => jazzToneName(v, t)).join(" · "),
        play: () => playVoiceDictation(jazzVoicingScore(v), 48)
      };
    }),
    trickTitle: () => tr("Vom Bass nach oben", "From the bass up"),
    tricks: () => [
      tr("Vergleiche erst die Terz. Eine kleine Terz führt dich zu m7.", "Listen to the third first. A minor third points to m7."),
      tr("Bei einer großen Terz entscheidet die Septime zwischen 7 und maj7.", "With a major third, the seventh tells 7 and maj7 apart."),
      tr("Mit „Einzeltöne“ hörst du den Akkord zerlegt. Das zählt als Hilfe.", "Use “Single notes” to hear the chord broken up. This counts as help.")
    ],
    startCta: () => tr("Gemeinsam üben", "Practice together")
  },
  buildCuratedExample: () => buildJazzExercise(1, "C", 0, "7"),
  guided: {
    mode: "choice",
    listenTitle: () => tr("Höre die Septime", "Listen for the seventh"),
    listenText: () => tr("Über C hörst du eine große Terz und eine kleine Septime.", "Above C you hear a major third and a minor seventh."),
    actTitle: () => tr("Finde den Dominantseptakkord", "Find the dominant seventh"),
    actText: () => tr("Tippe auf 7.", "Tap 7."),
    doneTitle: () => tr("Das ist C7", "That’s C7"),
    doneText: ex => ex.targetItem.label,
    playConfirmation(ex) {
      ex.isSolved = true;
      renderJazzTones(ex);
      playJazzVoicing(ex, ex.targetVoicing);
    }
  },
  scaffold: {
    anchorText: ex => jazzLevelLabel(ex.level),
    tipText: ex => jazzListeningTip(ex.level),
    ahaText: ex => ex.targetItem.label
  }
};

registerExerciseMode(JAZZ_VOICINGS, {
  resolveKey: resolveChordExerciseKey,
  generate: generateJazzExercise,
  play: ({ ex }) => playJazzVoicing(ex, ex.targetVoicing, { prompt: true }),
  playCompare: (ex, diag, side) => playJazzVoicing(ex, ex.voicings.find(v => v.key === diag[side].key)),
  playReference: ex => playJazzVoicing(ex, ex.targetVoicing, { help: true }),
  listenOnlyReveal: ex => playJazzVoicing(ex, ex.targetVoicing, { help: true }),
  referenceButtonLabel: "",
  render: renderJazzExercise,
  evaluate: evaluateJazzAnswer,
  levelLabel: jazzLevelLabel,
  streakScope: (mode, settings) => `${mode}:${getExerciseModeCurrentLevel(mode, settings)}`,
  focusScope: mode => ({
    mode, setting: getExerciseModeLevelSettingKey(mode), levels: getExerciseModeSpec(mode).levels,
    pool: level => JAZZ_VOICING_LEVELS[level].keys,
    label: key => getLocalizedChordDef(key).symbol
  }),
  tutorialGroup: JAZZ_VOICINGS,
  tutorialRecipe: JAZZ_TUTORIAL,
  refreshLabels: refreshJazzLabels
});
