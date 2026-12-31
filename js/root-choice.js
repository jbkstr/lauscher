// Grundton wählen: fester Ton, Automatik, Ansage beim Wechsel und Auswahlfenster
"use strict";

// ---------- Tonleitern & Modi: wählbarer Grundton ----------
// Tonklasse → Grundton-MIDI im bequemen Mittelregister (G3 … F#4)
const MODES_ROOT_MIDI_BY_PC = [60, 61, 62, 63, 64, 65, 66, 55, 56, 57, 58, 59];
const MODES_ROOT_FLAT_MIDIS = new Set([56, 58, 61, 63]); // As, B(b), Des, Es mit b schreiben
const MODES_ROOT_LEGACY_POOL = [55, 57, 58, 60, 62, 63, 64, 65]; // „Automatisch“ auf Stufen mit Zufallsgrundton

function getModesRootSetting() {
  if (state.exam?.active) return "auto"; // Prüfungen bleiben bei den Vorgaben der Stufe
  const v = String(state.settings.modesRoot ?? "auto");
  return v === "random" || /^(?:[0-9]|1[01])$/.test(v) ? v : "auto";
}

function resolveModesRootMidi(levelCfg) {
  const setting = getModesRootSetting();
  if (setting === "random") {
    return MODES_ROOT_MIDI_BY_PC[Math.floor(Math.random() * 12)];
  }
  if (setting !== "auto") return MODES_ROOT_MIDI_BY_PC[Number(setting)];
  return levelCfg?.randomRoot
    ? MODES_ROOT_LEGACY_POOL[Math.floor(Math.random() * MODES_ROOT_LEGACY_POOL.length)]
    : 60;
}

/** Anzeigename des Grundtons gemäß Notations-Einstellung (z. B. „Es“/„Eb“, „H“/„B“). */
function getModesRootDisplayName(rootMidi) {
  return midiToGermanNote(rootMidi, MODES_ROOT_FLAT_MIDIS.has(rootMidi)).replace(/-?\d+$/, "");
}

function getModesRootSettingLabel(setting = getModesRootSetting()) {
  if (setting === "random") return tr("Zufall", "Random");
  if (setting === "auto") return tr("Automatisch", "Automatic", { fr: "Automatique", es: "Automático", it: "Automatico", nl: "Automatisch", da: "Automatisk", no: "Automatisk", pl: "Automatycznie", cs: "Automaticky", tr: "Otomatik", uk: "Автоматично", ur: "خودکار", ar: "تلقائي", sv: "Automatiskt", el: "Αυτόματα", fi: "Automaattinen", pt: "Automático", ja: "自動", ko: "자동", hu: "Automatikus" });
  return getModesRootDisplayName(MODES_ROOT_MIDI_BY_PC[Number(setting)]);
}

// ---------- Akkordübungen: wählbarer Grundton ----------
// Tonklasse → Tonart-Schlüssel aus HARMONIC_DATA.roots (Lage & Schreibweise wie in den Prüfungen)
const CHORD_ROOT_KEY_BY_PC = ["C", "Db", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"];
const CHORD_ROOT_AUTO_MODES = Object.freeze(["chord-arp-up", "chord-arp-down", "interval-chords"]);
const MELODIC_ROOT_AUTO_MODES = Object.freeze(["interval-melodic", "interval-melodic-down"]);
// Grundton der Akkorde und Ausgangston der melodischen Intervalle beginnen bei C und wechseln erst mit etwas Übung
const AUTO_ROOT_ONLY_C_TASKS = 5;     // so viele gelöste Aufgaben bleibt es bei C
const AUTO_ROOT_NEAR_TASKS = 10;      // so viele danach wechselt es zwischen C, F und G
const AUTO_ROOT_NEAR_KEYS = Object.freeze(["C", "F", "G"]);
const AUTO_ROOT_STAGE_ONLY_C = 0;
const AUTO_ROOT_STAGE_NEAR = 1;
const AUTO_ROOT_STAGE_ALL = 2;
const ROOT_CHANGE_TOAST_MS = 7000;
const ROOT_CHANGE_READ_MS = 2500;

function isChordRootSelectableMode(mode) {
  return CHORD_ROOT_MODES.includes(mode);
}

function getChordRootSetting() {
  const v = String(state.settings.chordRoot ?? "0");
  return v === "random" || v === CHORD_ROOT_FIXED_C || /^(?:[0-9]|1[01])$/.test(v) ? v : "0";
}

/** Akkorde aufwärts, abwärts und gleichzeitig: Der Standard heißt dort „Automatisch“, der Grundton beginnt bei C und wechselt dann. */
function isChordRootAutoMode(mode = state.settings.mode) {
  return CHORD_ROOT_AUTO_MODES.includes(mode);
}

/**
 * Wie weit der Ton schon wechselt, nach den bisher gelösten Aufgaben (die am weitesten geübte Stufe dieser Übungen zählt):
 * erst nur C, dann C, F und G, danach alle. Wer eine Stufe schon kann oder im Kurztest prüft, hört gleich alle.
 */
function getAutoRootStage(modes) {
  const nodeKeys = modes.flatMap(mode => EXERCISE_MODE_REGISTRY[mode].levels.map(level => `${mode}:${level}`));
  if (isPathCheckActive() || nodeKeys.some(key => isPathCheckPassed(key) || getPracticeNodeStatus(key) === "mastered")) return AUTO_ROOT_STAGE_ALL;
  const solved = Math.max(...nodeKeys.map(key => getPracticeNodeStats(key)?.solved || 0));
  if (solved < AUTO_ROOT_ONLY_C_TASKS) return AUTO_ROOT_STAGE_ONLY_C;
  return solved < AUTO_ROOT_ONLY_C_TASKS + AUTO_ROOT_NEAR_TASKS ? AUTO_ROOT_STAGE_NEAR : AUTO_ROOT_STAGE_ALL;
}

function getChordAutoRootKeys() {
  const stage = getAutoRootStage(CHORD_ROOT_AUTO_MODES);
  if (stage === AUTO_ROOT_STAGE_ONLY_C) return ["C"];
  return stage === AUTO_ROOT_STAGE_NEAR ? [...AUTO_ROOT_NEAR_KEYS] : Object.keys(HARMONIC_DATA.roots);
}

function getMelodicRootStage() {
  return getAutoRootStage(MELODIC_ROOT_AUTO_MODES);
}

/** Prüfungen und das eigene Training (Stufe 10, dort ist „Zufall“ gewählt) nutzen von Anfang an alle Ausgangstöne */
function getMelodicTaskRootStage(level) {
  if (state.exam?.active || level === 10) return AUTO_ROOT_STAGE_ALL;
  const stage = getMelodicRootStage();
  const canChange = stage !== AUTO_ROOT_STAGE_ONLY_C && (state.profile?.intervalRootChangeSeen || isPathCheckActive() || canAnnounceRootChange());
  return canChange ? stage : AUTO_ROOT_STAGE_ONLY_C;
}

/** Solange der wechselnde Grundton eingeführt wird, bleibt auch die Hörhilfe bei C, F und G */
function getChordAidRootKeys() {
  const allKeys = Object.keys(HARMONIC_DATA.roots);
  return getChordRootSetting() === "0" && getChordAutoRootKeys().length < allKeys.length ? [...AUTO_ROOT_NEAR_KEYS] : allKeys;
}

/** Passt die einmalige Ankündigung zu dieser Aufgabe? Steht gerade eine andere Meldung da oder folgt eine, bleibt es noch bei C. */
function canAnnounceRootChange() {
  const isBlockStart = (state.dailyRound?.active && !state.dailyRound.doneInBlock) || (state.practiceMix?.active && !state.practiceMix.doneInStep);
  return state.currentView === "exercise" && !state.listenOnly?.active && !isBlockStart
    && !isExerciseTutorialActive() && !isExerciseNoticeVisible();
}

/** Der Grundton wechselt erst, wenn das einmal angekündigt ist, und nie vor dem Hinweis „Grundton wählbar“. Im Kurztest gilt das nicht. */
function canChangeChordRoot() {
  return Boolean(state.profile?.chordRootChangeSeen || isPathCheckActive() || (state.profile?.chordRootHintSeen && canAnnounceRootChange()));
}

/** Ankündigung bei der ersten Aufgabe, die nicht mehr auf C steht (Aufruf am Ende von generateExercise) */
function announceMelodicRootChange(ex) {
  if (state.profile?.intervalRootChangeSeen !== false || state.exam?.active || isPathCheckActive()
    || !MELODIC_ROOT_AUTO_MODES.includes(ex?.type) || Number(state.settings.intervalDifficulty) === 10 || ex.effectiveRootMidi % 12 === 0) return;
  state.profile.intervalRootChangeSeen = true;
  saveUserProfile(state.profile);
  ex.announcesRootChange = true;
  showAppToast(tr(
    "Ab jetzt wechselt der Ausgangston. Achte nur auf den Abstand.",
    "From now on, the starting note changes. Just listen for the distance."
  ), "info", ROOT_CHANGE_TOAST_MS);
}

/** Dasselbe für den Grundton der Akkorde */
function announceChordRootChange(ex) {
  if (state.profile?.chordRootChangeSeen !== false || state.exam?.active || isPathCheckActive()
    || !isChordRootAutoMode(ex?.type) || getChordRootSetting() !== "0" || state.currentKey === "C") return;
  state.profile.chordRootChangeSeen = true;
  saveUserProfile(state.profile);
  ex.announcesRootChange = true;
  const isMajorMinor = getExerciseModeCurrentLevel(ex.type) === CHORD_ENTRY_LEVEL;
  showAppToast(isMajorMinor ? tr(
    "Ab jetzt wechselt der Grundton. Achte nur darauf, ob es nach Dur oder Moll klingt.",
    "From now on, the root changes. Just listen for whether it sounds major or minor."
  ) : tr(
    "Ab jetzt wechselt der Grundton. Achte nur auf den Klang des Akkords.",
    "From now on, the root changes. Just focus on how the chord sounds."
  ), "info", ROOT_CHANGE_TOAST_MS);
}

function resolveChordRootKey(prevKey = null) {
  const setting = getChordRootSetting();
  if (setting === "random") return pickRandomAnyKey(prevKey);
  if (setting === CHORD_ROOT_FIXED_C) return "C";
  if (setting === "0" && isChordRootAutoMode()) {
    const keys = canChangeChordRoot() ? getChordAutoRootKeys() : ["C"];
    const pool = keys.filter(key => key !== prevKey);
    return pool.length ? pool[Math.floor(Math.random() * pool.length)] : keys[0];
  }
  const key = CHORD_ROOT_KEY_BY_PC[Number(setting)];
  return HARMONIC_DATA.roots[key] ? key : "C";
}

/** Anzeigename eines Tonart-Schlüssels gemäß Notations-Einstellung (z. B. „Es“/„Eb“, „H“/„B“). */
function getChordRootKeyDisplayName(key) {
  const root = HARMONIC_DATA.roots[key] || HARMONIC_DATA.roots.C;
  return midiToGermanNote(root.midi, FLAT_KEYS.has(key)).replace(/-?\d+$/, "");
}

function getChordRootSettingLabel(setting = getChordRootSetting()) {
  if (setting === "random") return tr("Zufall", "Random");
  if (setting === "0" && isChordRootAutoMode()) return getModesRootSettingLabel("auto");
  return getChordRootKeyDisplayName(setting === CHORD_ROOT_FIXED_C ? "C" : CHORD_ROOT_KEY_BY_PC[Number(setting)]);
}

/** Badge der Akkordübungen: aktueller Grundton als Knopf („Grundton Es ▾“ bzw. „Zufall • Es ▾“). */
function getChordRootBadgeText(ex) {
  const rootName = getChordRootKeyDisplayName(ex?.rootKey || state.currentKey);
  return getChordRootSetting() === "random"
    ? `${tr("Zufall", "Random")} • ${rootName} ▾`
    : `${tf("Grundton {root}", "Root {root}", { root: rootName }, { fi: "Pohjasävel {root}", pt: "Fundamental {root}", ja: "根音 {root}", ko: "근음 {root}", hu: "Alaphang: {root}" })} ▾`;
}

function renderModesRootPopover() {
  const pop = document.getElementById("inlineModesRootPopover");
  if (!pop) return;
  const exType = String(state.currentExercise?.type || state.settings.mode || "");
  if (exType === "solfege" && parseInt(state.settings.solfegeDifficulty, 10) === 17) {
    const curTonality = state.settings.solfegeCustomTonality === "minor" ? "minor" : "major";
    const curKey = String(state.settings.solfegeCustomKey || "C");
    const curRange = ["do-fa", "sol-do", "full"].includes(state.settings.solfegeCustomRange)
      ? state.settings.solfegeCustomRange
      : "full";
    const curOct = state.settings.solfegeCustomOctave === "multi" ? "multi" : "single";
    const keyOrder = ["random", "C", "G", "D", "A", "E", "B", "F#", "Db", "Ab", "Eb", "Bb", "F"];
    const rangeDefs = [
      { id: "do-fa",  label: getSolfegeRangeName("do-fa", curTonality) },
      { id: "sol-do", label: getSolfegeRangeName("sol-do", curTonality) },
      { id: "full",   label: tr("Ganze Tonart", "Full Scale") }
    ];
    pop.innerHTML = `
      <span class="popover-label popover-section-label">${escapeHtml(formatPopoverSectionLabel(tr("Tongeschlecht:", "Tonality:")))}</span>
      <div class="popover-pills-row modes-root-pills">
        <button type="button" class="popover-pill-btn${curTonality === "major" ? " active" : ""}" data-solf-pop-tonality="major" aria-pressed="${curTonality === "major"}">${escapeHtml(tr("Dur", "Major"))}</button>
        <button type="button" class="popover-pill-btn${curTonality === "minor" ? " active" : ""}" data-solf-pop-tonality="minor" aria-pressed="${curTonality === "minor"}">${escapeHtml(tr("Moll", "Minor"))}</button>
      </div>
      <span class="popover-label popover-section-label">${escapeHtml(formatPopoverSectionLabel(tr("Tonart:", "Key:")))}</span>
      <div class="popover-pills-row modes-root-pills">
        ${keyOrder.map(k => {
          const lbl = k === "random" ? tr("Zufall", "Random") : getKeyDisplayName(k, curTonality);
          return `<button type="button" class="popover-pill-btn${k === curKey ? " active" : ""}" data-solf-pop-key="${k}" aria-pressed="${k === curKey}">${escapeHtml(lbl)}</button>`;
        }).join("")}
      </div>
      <span class="popover-label popover-section-label">${escapeHtml(formatPopoverSectionLabel(tr("Tonraum:", "Range:")))}</span>
      <div class="popover-pills-row modes-root-pills">
        ${rangeDefs.map(r => `<button type="button" class="popover-pill-btn${r.id === curRange ? " active" : ""}" data-solf-pop-range="${r.id}" aria-pressed="${r.id === curRange}">${escapeHtml(r.label)}</button>`).join("")}
      </div>
      <span class="popover-label popover-section-label">${escapeHtml(formatPopoverSectionLabel(tr("Oktave:", "Octave:")))}</span>
      <div class="popover-pills-row modes-root-pills">
        <button type="button" class="popover-pill-btn${curOct === "single" ? " active" : ""}" data-solf-pop-oct="single" aria-pressed="${curOct === "single"}">${escapeHtml(tr("1 Oktave", "1 Octave"))}</button>
        <button type="button" class="popover-pill-btn${curOct === "multi" ? " active" : ""}" data-solf-pop-oct="multi" aria-pressed="${curOct === "multi"}">${escapeHtml(tr("Mehrere Okt.", "Multi-Oct."))}</button>
      </div>
    `;
    const refreshCustomSolfegeEx = () => {
      state.updateHeaderSubtext();
      renderModesRootPopover();
      cancelListenOnlyTimers();
      stopPlayback();
      generateExercise();
      if (state.listenOnly.active) startListenOnlyCycle();
    };
    pop.querySelectorAll("[data-solf-pop-tonality]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.settings.solfegeCustomTonality = btn.dataset.solfPopTonality === "minor" ? "minor" : "major";
        refreshCustomSolfegeEx();
      });
    });
    pop.querySelectorAll("[data-solf-pop-key]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.settings.solfegeCustomKey = btn.dataset.solfPopKey;
        refreshCustomSolfegeEx();
      });
    });
    pop.querySelectorAll("[data-solf-pop-range]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.settings.solfegeCustomRange = btn.dataset.solfPopRange;
        refreshCustomSolfegeEx();
      });
    });
    pop.querySelectorAll("[data-solf-pop-oct]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.settings.solfegeCustomOctave = btn.dataset.solfPopOct === "multi" ? "multi" : "single";
        refreshCustomSolfegeEx();
      });
    });
    return;
  }
  if (exType.startsWith("interval-") && exType !== "interval-chords" && parseInt(state.settings.intervalDifficulty, 10) === 10) {
    const curRoot = String(state.settings.intervalCustomRoot ?? "random");
    const curScale = String(state.settings.intervalCustomScale || "ionian");
    const curScope = getEffectiveIntervalCustomScope(curScale, String(state.settings.intervalCustomScope || "full"));
    const rootOptions = ["random", ...Array.from({ length: 12 }, (_, pc) => String(pc))];
    const scaleIds = Object.keys(INTERVAL_SCALE_PRESETS);
    const scopeIds = getIntervalCustomScopeIds(curScale);
    pop.innerHTML = `
      <span class="popover-label popover-section-label">${escapeHtml(formatPopoverSectionLabel(tr("Grundton:", "Root:")))}</span>
      <div class="popover-pills-row modes-root-pills">
        ${rootOptions.map(opt => `<button type="button" class="popover-pill-btn${opt === curRoot ? " active" : ""}" data-int-pop-root="${opt}" aria-pressed="${opt === curRoot}">${escapeHtml(getIntervalCustomRootLabel(opt))}</button>`).join("")}
      </div>
      <span class="popover-label popover-section-label">${escapeHtml(formatPopoverSectionLabel(tr("Tonleiter / Modus:", "Scale / Mode:")))}</span>
      <div class="popover-pills-row modes-root-pills">
        ${scaleIds.map(sid => `<button type="button" class="popover-pill-btn${sid === curScale ? " active" : ""}" data-int-pop-scale="${sid}" aria-pressed="${sid === curScale}">${escapeHtml(getLocalizedIntervalCustomScaleLabel(sid))}</button>`).join("")}
      </div>
      <span class="popover-label popover-section-label">${escapeHtml(formatPopoverSectionLabel(tr("Umfang:", "Range:")))}</span>
      <div class="popover-pills-row modes-root-pills">
        ${scopeIds.map(sc => `<button type="button" class="popover-pill-btn${sc === curScope && !state.settings.intervalCustomPool ? " active" : ""}" data-int-pop-scope="${sc}" aria-pressed="${sc === curScope && !state.settings.intervalCustomPool}">${escapeHtml(getLocalizedIntervalCustomScopeLabel(sc))}</button>`).join("")}
      </div>
    `;
    const refreshCustomIntervalEx = () => {
      state.updateHeaderSubtext();
      renderModesRootPopover();
      cancelListenOnlyTimers();
      stopPlayback();
      generateExercise();
      if (state.listenOnly.active) startListenOnlyCycle();
    };
    pop.querySelectorAll("[data-int-pop-root]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.settings.intervalCustomRoot = btn.dataset.intPopRoot;
        refreshCustomIntervalEx();
      });
    });
    pop.querySelectorAll("[data-int-pop-scale]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.settings.intervalCustomScale = btn.dataset.intPopScale;
        state.settings.intervalCustomScope = getEffectiveIntervalCustomScope(btn.dataset.intPopScale, state.settings.intervalCustomScope);
        state.settings.intervalCustomPool = null;
        refreshCustomIntervalEx();
      });
    });
    pop.querySelectorAll("[data-int-pop-scope]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.settings.intervalCustomScope = btn.dataset.intPopScope;
        state.settings.intervalCustomPool = null;
        refreshCustomIntervalEx();
      });
    });
    return;
  }
  if (isChordRootSelectableMode(exType)) {
    // Nur wo der Grundton von selbst wechselt, unterscheiden sich „Automatisch“ und ein festes C
    const hasAutoRoot = isChordRootAutoMode(exType);
    const currentChordRoot = !hasAutoRoot && getChordRootSetting() === CHORD_ROOT_FIXED_C ? "0" : getChordRootSetting();
    const chordRootOptions = ["0", ...(hasAutoRoot ? [CHORD_ROOT_FIXED_C] : []), ...Array.from({ length: 11 }, (_, i) => String(i + 1)), "random"];
    const chordRootAutoHint = hasAutoRoot
      ? `<span class="modes-root-hint">${escapeHtml(tr("„Automatisch“: erst C, dann wechselnd.", "“Automatic”: C at first, then changing."))}</span>` : "";
    const chordRootLabel = tr("Grundton:", "Root:", { fr: "Tonique :", es: "Tónica:", it: "Tonica:", nl: "Grondtoon:", da: "Grundtone:", no: "Grunntone:", pl: "Dźwięk podstawowy:", cs: "Základní tón:", tr: "Kök ses:", uk: "Тоніка:", ur: "بنیادی سُر:", ar: "النغمة الأساسية:", sv: "Grundton:", el: "Θεμέλιος:", fi: "Pohjasävel:", pt: "Fundamental:", ja: "根音：", ko: "근음:", hu: "Alaphang:" });
    const chordRootHint = tr(
      "„Zufall“: nach jeder Aufgabe ein neuer Grundton.",
      "“Random”: a new root after every task.",
      {
        fr: "« Aléatoire » : une nouvelle tonique après chaque exercice.",
        es: "«Aleatorio»: una nueva tónica tras cada ejercicio.",
        it: "«Casuale»: una nuova tonica dopo ogni esercizio.", nl: "“Willekeurig”: na elke opdracht een nieuwe grondtoon.",
        da: "»Tilfældig«: en ny grundtone efter hver opgave.",
        no: "«Tilfeldig»: en ny grunntone etter hver oppgave.",
        pl: "„Losowo”: nowy dźwięk podstawowy po każdym zadaniu.",
        cs: "„Náhodně“: po každé úloze nový základní tón.",
        tr: "“Rastgele”: her sorudan sonra yeni bir kök ses.",
        uk: "«Випадково»: нова тоніка після кожного завдання.",
        ur: "„بے ترتیب“: ہر سوال کے بعد نیا بنیادی سُر۔",
        ar: "«عشوائي»: نغمة أساسية جديدة بعد كل تمرين.",
        sv: "”Slump”: en ny grundton efter varje uppgift.",
        el: "«Τυχαία»: νέα θεμέλιος μετά από κάθε άσκηση.",
        fi: "”Satunnainen”: uusi pohjasävel jokaisen tehtävän jälkeen.",
        pt: "“Aleatória”: uma nova fundamental depois de cada tarefa.",
        ja: "「ランダム」：1問ごとに新しい根音になります。",
        ko: "‘무작위’: 문제마다 새로운 근음이 나와요.",
        hu: "„Véletlen”: minden feladat után új alaphang."
      }
    );
    pop.innerHTML = `
      <span class="popover-label visually-hidden">${escapeHtml(chordRootLabel)}</span>
      <div class="popover-pills-row modes-root-pills">
        ${chordRootOptions.map(opt => `<button type="button" class="popover-pill-btn${opt === currentChordRoot ? " active" : ""}" data-chord-root="${opt}" aria-pressed="${opt === currentChordRoot}">${escapeHtml(getChordRootSettingLabel(opt))}</button>`).join("")}
      </div>
      ${chordRootAutoHint}<span class="modes-root-hint">${escapeHtml(chordRootHint)}</span>`;
    pop.querySelectorAll("[data-chord-root]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.settings.chordRoot = btn.dataset.chordRoot;
        pop.classList.add("hidden");
        document.getElementById("targetBarBadge")?.classList.remove("chip-open");
        cancelListenOnlyTimers();
        stopPlayback();
        generateExercise();
        if (state.listenOnly.active) startListenOnlyCycle();
      });
    });
    return;
  }
  const current = getModesRootSetting();
  const options = ["auto", ...Array.from({ length: 12 }, (_, pc) => String(pc)), "random"];
  const label = tr("Grundton:", "Root:", { fr: "Tonique :", es: "Tónica:", it: "Tonica:", nl: "Grondtoon:", da: "Grundtone:", no: "Grunntone:", pl: "Dźwięk podstawowy:", cs: "Základní tón:", tr: "Kök ses:", uk: "Тоніка:", ur: "بنیادی سُر:", ar: "النغمة الأساسية:", sv: "Grundton:", el: "Θεμέλιος:", fi: "Pohjasävel:", pt: "Tônica:", ja: "主音：", ko: "으뜸음:", hu: "Alaphang:" });
  const hint = tr(
    "„Automatisch“: C auf den Stufen 1–2, wechselnd auf Stufe 3.",
    "“Automatic”: C on levels 1–2, changing on level 3.",
    {
      fr: "« Automatique » : Do aux niveaux 1–2, variable au niveau 3.",
      es: "«Automático»: Do en los niveles 1–2, variable en el nivel 3.",
      it: "«Automatico»: Do nei livelli 1–2, variabile nel livello 3.", nl: "“Automatisch”: C op niveau 1–2, wisselend op niveau 3.",
      da: "»Automatisk«: C på niveau 1–2, skiftende på niveau 3.",
      no: "«Automatisk»: C på nivå 1–2, skiftende på nivå 3.",
      pl: "„Automatycznie”: C na poziomach 1–2, zmienny na poziomie 3.",
      cs: "„Automaticky“: C na úrovních 1–2, na úrovni 3 se střídá.",
      tr: "“Otomatik”: 1–2. seviyelerde C, 3. seviyede değişken.",
      uk: "«Автоматично»: C на рівнях 1–2, змінна на рівні 3.",
      ur: "„خودکار“: لیول 1–2 پر C، لیول 3 پر بدلتا ہوا۔",
      ar: "«تلقائي»: النغمة C في المستويين 1–2، ومتغيرة في المستوى 3.",
      sv: "”Automatiskt”: C på nivå 1–2, växlande på nivå 3.",
      el: "«Αυτόματα»: Ντο στα επίπεδα 1–2, εναλλαγή στο επίπεδο 3.",
      fi: "”Automaattinen”: tasoilla 1–2 C, tasolla 3 vaihtuva.",
      pt: "“Automática”: C nos níveis 1–2, variando no nível 3.",
      ja: "「自動」：レベル1〜2はC、レベル3では変わります。",
      ko: "‘자동’: 레벨 1~2는 C, 레벨 3에서는 바뀌어요.",
      hu: "„Automatikus”: az 1–2. szinten C, a 3. szinten változó."
    }
  );
  pop.innerHTML = `
    <span class="popover-label visually-hidden">${escapeHtml(label)}</span>
    <div class="popover-pills-row modes-root-pills">
      ${options.map(opt => `<button type="button" class="popover-pill-btn${opt === current ? " active" : ""}" data-modes-root="${opt}" aria-pressed="${opt === current}">${escapeHtml(getModesRootSettingLabel(opt))}</button>`).join("")}
    </div>
    <span class="modes-root-hint">${escapeHtml(hint)}</span>`;
  pop.querySelectorAll("[data-modes-root]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      state.settings.modesRoot = btn.dataset.modesRoot;
      pop.classList.add("hidden");
      document.getElementById("targetBarBadge")?.classList.remove("chip-open");
      cancelListenOnlyTimers();
      stopPlayback();
      generateExercise();
      if (state.listenOnly.active) startListenOnlyCycle();
    });
  });
}
