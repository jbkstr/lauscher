/*
 * Browser-Smoke-Test für Lauscher (nur lokal, wird nie deployt).
 *
 * Prüft für alle Übungsmodi der EXERCISE_MODE_REGISTRY (niedrigste & höchste Stufe, je direkt nach
 * dem Erzeugen, nach einer falschen und nach einer richtigen Antwort) in mehreren Fenstergrößen und Sprachen:
 *   - #viewExercise scrollt nicht (Layout-Regel „feste Höhe“)
 *   - Bühne ≥ Mindesthöhe (gleiche Logik wie fits() in fitExerciseLayout, js/exercise-stage.js)
 *   - Bühnenkarte & im flachen Querformat Kopfmodul/Antwortbereich laufen nicht über
 *   - keine JS-Fehler (error, unhandledrejection, console.error)
 * Die Fenstergrößen stellt das Skript selbst ein: Die App läuft in einem iframe der jeweiligen Größe.
 * Alle localStorage-Schlüssel der App werden vorher gesichert und danach exakt zurückgeschrieben.
 *
 * Ablauf (lokaler Server, z. B. python3 -m http.server 8811 --bind 127.0.0.1):
 *   1. http://localhost:8811/ öffnen, in der Konsole:
 *        const s = document.createElement("script"); s.src = "scripts/browser-smoke.js"; document.head.append(s);
 *   2. runLauscherSmoke();               // Standard: 375×667, 375×548, 667×300 · de · alle Modi
 *      runLauscherSmoke({ viewports: [[568, 320]], langs: ["de", "ar"], modes: ["cadence-minor"] });
 *      runLauscherSmoke({ emulateNoContainerQueries: true });   // wie Safari 15.4–15.x ohne Container Queries
 *      runLauscherSmoke({ modes: ["interval-drone"], profilePatch: { intervalDistanceHelp: "frets", intervalDistanceHelpManual: true } });
 *   3. Fortschritt & Ergebnis: window.__lauscherSmoke ({ status, done, total, failures, results, summary })
 *      Am Ende gibt das Skript eine Tabelle der Befunde in der Konsole aus.
 * Im Claude-Browser-Pane den Lauf ohne await starten und window.__lauscherSmoke.summary abfragen
 * (javascript_tool hat ein 45-s-Limit). Den Pane dabei sichtbar lassen: versteckte Seiten drosseln Timer.
 */
"use strict";

(function () {
  // Im App-iframe geladen: nur eine Brücke zu den globalen const/let-Bindungen der App bereitstellen
  // (die stehen nicht auf window, und eval verbietet die CSP).
  if (window.parent !== window && /[?&]smoke=1/.test(location.search)) {
    /* global state, audioEngine, EXERCISE_MODE_REGISTRY, EXERCISE_MIN_STAGE_PX, EXERCISE_MIN_STAGE_PX_FIT4, EXERCISE_MIN_STAGE_PX_LANDSCAPE_SHORT */
    window.__lauscherSmokeBridge = {
      get state() { return typeof state !== "undefined" ? state : null; },
      get audioEngine() { return typeof audioEngine !== "undefined" ? audioEngine : null; },
      registry: EXERCISE_MODE_REGISTRY,
      minStage: EXERCISE_MIN_STAGE_PX,
      minStageFit4: EXERCISE_MIN_STAGE_PX_FIT4,
      minStageLandscapeShort: EXERCISE_MIN_STAGE_PX_LANDSCAPE_SHORT
    };
    return;
  }

  const DEFAULT_OPTS = {
    viewports: [[375, 667], [375, 548], [667, 300]],
    langs: ["de"],
    modes: null,            // null = alle Modi der Registry, sonst Liste von Modus-Schlüsseln
    kinds: null,            // z. B. ["mix"], null = alle Arten (mix / Sing- / MIDI-Übungen)
    levels: "minmax",       // "minmax" | "max" | "all"
    wrongAnswer: true,
    rightAnswer: true,      // dazu eine frische Aufgabe auf Anhieb richtig lösen (Diktate mit Noteneingabe ausgenommen)
    settleMs: 450,          // Wartezeit nach Erzeugen bzw. Antwort (fitExerciseLayout, Popover, Feedback)
    keepFrame: false,       // iframe nach dem Lauf stehen lassen (zum Ansehen)
    // Browser ohne Container Queries nachstellen (Safari 15.4–15.x): alle @container-Regeln und container-type-
    // Angaben aus dem CSSOM des iframes entfernen und – wie app.js – :root.no-container-queries setzen
    emulateNoContainerQueries: false,
    // Profil-Einstellungen nur für diesen Lauf (z. B. Abstandshilfe); der Speicher wird danach ohnehin zurückgeschrieben
    profilePatch: null,
    // Zusätzliche Messung je Zustand („neu“, „falsch“, „richtig“): { attach(w), beforeAnswer(), measure(w, meta, renew) },
    // siehe exerciseProbe in a11y-smoke.js
    probe: null
  };

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  function snapshotStorage() {
    const snap = {};
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && /^lausche/.test(k)) snap[k] = localStorage.getItem(k);
      }
    } catch (e) { /* Speicher nicht verfügbar */ }
    return snap;
  }

  function restoreStorage(snap) {
    try {
      const current = [];
      for (let i = 0; i < localStorage.length; i++) current.push(localStorage.key(i));
      current.filter((k) => k && /^lausche/.test(k) && !(k in snap)).forEach((k) => localStorage.removeItem(k));
      Object.entries(snap).forEach(([k, v]) => localStorage.setItem(k, v));
    } catch (e) { /* Speicher nicht verfügbar */ }
  }

  function stripContainerQueries(w) {
    let removedRules = 0;
    let removedDecls = 0;
    const walk = (owner) => {
      let rules;
      try { rules = owner.cssRules; } catch (e) { return; } // fremde Stylesheets
      if (!rules) return;
      for (let i = rules.length - 1; i >= 0; i--) {
        const rule = rules[i];
        if (w.CSSContainerRule && rule instanceof w.CSSContainerRule) {
          owner.deleteRule(i);
          removedRules++;
          continue;
        }
        if (rule.style) {
          for (const prop of ["container", "container-type", "container-name"]) {
            if (rule.style.getPropertyValue(prop)) {
              rule.style.removeProperty(prop);
              removedDecls++;
            }
          }
        }
        if (rule.cssRules) walk(rule);
      }
    };
    for (const sheet of Array.from(w.document.styleSheets)) walk(sheet);
    w.document.documentElement.classList.add("no-container-queries");
    return { removedRules, removedDecls };
  }

  async function waitForApp(w, timeoutMs = 20000) {
    const t0 = Date.now();
    while (Date.now() - t0 < timeoutMs) {
      try {
        if (w.document.readyState === "complete" && typeof w.generateExercise === "function" &&
            w.document.getElementById("viewExercise")) {
          if (!w.__lauscherSmokeBridge) {
            const s = w.document.createElement("script");
            s.src = "scripts/browser-smoke.js";
            w.document.head.append(s);
            const t1 = Date.now();
            while (!w.__lauscherSmokeBridge && Date.now() - t1 < 5000) await sleep(100);
          }
          if (!w.__lauscherSmokeBridge) return false;
          await sleep(1200);
          return true;
        }
      } catch (e) { /* noch nicht bereit */ }
      await sleep(150);
    }
    return false;
  }

  function hookErrors(w, sink) {
    w.addEventListener("error", (e) => sink.push(String(e.message || e.error || "error")));
    w.addEventListener("unhandledrejection", (e) => sink.push("unhandledrejection: " + String(e.reason?.message || e.reason)));
    const origError = w.console.error.bind(w.console);
    w.console.error = (...args) => {
      sink.push(args.map((a) => (a && a.message) || String(a)).join(" ").slice(0, 200));
      origError(...args);
    };
  }

  function dismissOverlays(w) {
    const d = w.document;
    ["welcomeOnboarding", "startupSplash"].forEach((id) => d.getElementById(id)?.remove());
    d.documentElement.removeAttribute("data-first-run"); // blendet sonst im leeren Profil die ganze App aus
    const st = w.__lauscherSmokeBridge.state;
    if (st?.profile) {
      st.profile.exerciseTutorials = false;
      if (!st.profile.singVoiceRange) st.profile.singVoiceRange = "mixed";
    }
    w.closeTransientPopovers?.();
    const tut = d.getElementById("exerciseTutorialBackdrop");
    if (tut) tut.classList.add("hidden");
  }

  function pickLevels(levels, mode) {
    const list = Array.isArray(levels) && levels.length ? levels : [null];
    if (mode === "all") return list;
    if (mode === "max") return [list[list.length - 1]];
    return list.length > 1 ? [list[0], list[list.length - 1]] : list;
  }

  function measure(w) {
    const d = w.document;
    const view = d.getElementById("viewExercise");
    const stageWrap = view?.querySelector(".stage-wrapper");
    const stageCard = d.getElementById("centralStageCard");
    const card = d.getElementById("exerciseModuleCard");
    const dock = view?.querySelector(".bottom-dock");
    if (!view) return { problems: ["#viewExercise fehlt"] };
    // Wie fitExerciseLayout(): offene Pillen-Fenster („Sing mit!“ beim ersten Start) schweben und zählen nicht mit
    const popovers = card ? [...card.querySelectorAll(":scope > .module-inline-popover:not(.hidden)")] : [];
    popovers.forEach((pop) => { pop.style.display = "none"; });
    const bubbles = card ? [...card.querySelectorAll(".modes-root-hint-bubble")] : [];
    bubbles.forEach((bubble) => { bubble.style.position = "fixed"; }); // wie fitExerciseLayout()
    try {
      return measureVisible(w, { view, stageWrap, stageCard, card, dock });
    } finally {
      popovers.forEach((pop) => { pop.style.display = ""; });
      bubbles.forEach((bubble) => { bubble.style.position = ""; });
    }
  }

  function measureVisible(w, { view, stageWrap, stageCard, card, dock }) {
    const d = w.document;
    const isLandscape = typeof w.isExerciseLandscapeSplit === "function" ? w.isExerciseLandscapeSplit(view) : false;
    const stageHidden = !stageWrap || w.getComputedStyle(stageWrap).display === "none";
    const B = w.__lauscherSmokeBridge;
    const minStage = view.classList.contains("fit-4")
      ? B.minStageFit4
      : (isLandscape && view.clientHeight <= 480 ? B.minStageLandscapeShort : B.minStage);
    const stageH = stageHidden ? null : stageWrap.clientHeight;
    const problems = [];
    // Im flachen Querformat (bis 540 px Höhe) teilen sich die Tasten die verfügbare Rasterhöhe.
    if (B.state.currentExercise?.isTwoVoiceDictation && w.matchMedia("(pointer: coarse) and (min-height: 541px)").matches) {
      const keys = view.querySelectorAll(".tv-voice-btn, .tv-bar-btn, .tv-help-btn");
      if ([...keys].some(key => key.offsetHeight && key.offsetHeight < 44)) {
        problems.push("Zweistimmiges Diktat: Stimm-, Takt- oder Hilfetaste unter 44 px");
      }
    }
    if (B.state.settings.mode === "sing-sight") {
      const notes = d.querySelectorAll("#barsGrid .sing-sight-staff .notation-note-group");
      if (!notes.length || notes.length !== B.state.currentExercise?.singTask?.targetMidis?.length ||
          [...notes].some(note => note.getBoundingClientRect().height < 5)) {
        problems.push("Notenzeile fehlt oder ist ausgeblendet");
      }
    }
    const reflow = view.classList.contains("fit-overflow");
    const viewport = view.parentElement;
    if (reflow) {
      if (stageHidden) problems.push("Rückmeldung bei Zoom ausgeblendet");
      const moduleRect = card?.getBoundingClientRect();
      const stageRect = stageWrap?.getBoundingClientRect();
      if (moduleRect?.height && stageRect?.height && moduleRect.right > stageRect.left + 1 &&
          moduleRect.left < stageRect.right - 1 && moduleRect.bottom > stageRect.top + 1 &&
          moduleRect.top < stageRect.bottom - 1) {
        problems.push("Aufgabe und Rückmeldung überlappen bei Zoom");
      }
      if (w.getComputedStyle(viewport).overflowY !== "auto" || viewport.clientHeight < 44) {
        problems.push("Übung bei Zoom nicht scrollbar");
      }
      if (viewport.scrollWidth > viewport.clientWidth + 1 || view.scrollWidth > view.clientWidth + 1) {
        problems.push("Horizontaler Überlauf bei Zoom");
      }
      const top = viewport.scrollTop;
      viewport.scrollTop = viewport.scrollHeight;
      if (dock?.getBoundingClientRect().bottom > viewport.getBoundingClientRect().bottom + 1) {
        problems.push("Antwortbereich bei Zoom nicht erreichbar");
      }
      viewport.scrollTop = top;
    }
    if (view.scrollHeight > view.clientHeight + 1) problems.push(`scrollt +${view.scrollHeight - view.clientHeight}px`);
    // Ein festes Pult kann Inhalte verdecken, auch wenn die Ansicht selbst nicht scrollt.
    // Im Griffbrett-Querformat steht es nur links, deshalb beide Achsen vergleichen.
    const bar = d.getElementById("exerciseDockBar")?.getBoundingClientRect();
    if (bar?.height) {
      if (bar.bottom > w.innerHeight + 1) problems.push("Transportleiste außerhalb des Bildschirms");
      const aboveBar = reflow ? [viewport] : [stageWrap, dock, ...view.querySelectorAll(".tab-place-foot, .tab-input-board")];
      for (const el of aboveBar) {
        const r = el?.getBoundingClientRect();
        if (r?.width && r.height && r.right > bar.left + 1 && r.left < bar.right - 1 && r.bottom > bar.top + 1) {
          problems.push(`${el.classList[0]} überlappt Transportleiste um ${Math.ceil(r.bottom - bar.top)}px`);
        }
      }
    }
    if (!stageHidden && stageH < minStage) problems.push(`Bühne ${stageH}px < ${minStage}px`);
    // Wie fits(): ohne die Wackel-Animation des Stickers messen (getStageCardOverflowPx, js/exercise-stage.js)
    const stageOverflow = stageCard && !stageHidden
      ? (typeof w.getStageCardOverflowPx === "function" ? w.getStageCardOverflowPx(stageCard) : stageCard.scrollHeight - stageCard.clientHeight)
      : 0;
    if (stageOverflow > 2) problems.push(`Bühnenkarte läuft über +${stageOverflow}px`);
    if (isLandscape && dock && dock.scrollHeight > dock.clientHeight + 2) {
      problems.push(`Antwortbereich läuft über +${dock.scrollHeight - dock.clientHeight}px`);
    }
    if (isLandscape && card && card.scrollHeight > card.clientHeight + 2) {
      problems.push(`Kopfmodul läuft über +${card.scrollHeight - card.clientHeight}px`);
    }
    const fit = [...view.classList].filter((c) => /^fit-\d$/.test(c)).sort().pop() || "fit-0";
    return { stage: stageH, minStage, fit, problems };
  }

  // Mit Kachel wie beim Tippen: Nur dann wird sie als richtig oder falsch markiert und angesagt. Singen, MIDI und Klopfen
  // haben keine; dort wertet der Smoke nur für das Layout aus, auf einem Weg, den es in der App nicht gibt.
  let answeredLikeUser = true;
  function pressAnswer(w, key) {
    const tile = [...w.document.querySelectorAll("#degreeButtonsGrid [data-choice]")]
      // Übungen ohne Kacheln blenden den Bereich nur aus, darin stehen noch die der vorigen Aufgabe
      .find((btn) => btn.dataset.choice === String(key) && btn.getClientRects().length);
    answeredLikeUser = Boolean(tile);
    w.handleAnswer(key, tile || null);
  }

  function pressTabCell(w, { s, f }) {
    w.document.querySelector(`#degreeButtonsGrid [data-tab-cell="${s}-${f}"]`).click();
  }

  const answerWith = (answer, w) => {
    answeredLikeUser = true;
    return answer(w);
  };

  // Die Studioübungen haben eigene Regler und Knöpfe außerhalb des normalen Antwortgitters.
  function answerStudio(w, ex, correct) {
    const root = w.document.getElementById("soundstageControlWrap");
    const choose = (attr, key, match = true) => {
      const btn = [...root.querySelectorAll(`[${attr}]`)].find(b => (b.getAttribute(attr) === key) === match);
      if (!btn) throw new Error(`Studio-Antwort fehlt: ${attr} (${key})`);
      btn.click();
    };
    if (ex.type === "prod-eq-mix") {
      if (ex.allowCut) choose("data-eq-dir", ex.direction);
      choose("data-eq-band", ex.bandKey, correct);
    } else if (ex.type === "prod-balance" && ex.level >= 3) {
      for (const track of ex.targetTracks) {
        const slider = w.document.getElementById("studioBalSlider_" + track.id);
        slider.value = correct ? track.targetFaderDb : (track.targetFaderDb > 0 ? slider.min : slider.max);
        slider.dispatchEvent(new w.Event("input", { bubbles: true }));
      }
      root.querySelector("#studioBalSubmitBtn").click();
    } else if (ex.type === "prod-reverb" && ex.level === 4) {
      for (const track of ex.targetTracks) {
        choose("data-rev-inst", track.id);
        choose("data-rev-multi-depth", track.reverbKey, correct);
      }
      root.querySelector("#studioRevMultiSubmitBtn").click();
    } else {
      const attr = { "prod-balance": "data-bal-zone", "prod-reverb": "data-rev-choice", "prod-comp": "data-comp-choice" };
      choose(attr[ex.type], ex.targetItem.key, correct);
    }
    if (Boolean(ex.solved) !== correct) throw new Error("Unerwartete Studio-Auswertung");
    return true;
  }

  function answerWrong(w) {
    const ex = w.__lauscherSmokeBridge.state?.currentExercise;
    if (!ex || !ex.targetItem) return false;
    if (w.isStudioBandMode(ex.type)) return answerStudio(w, ex, false);
    if (ex.isRhythmEntry) {
      // Alle Takte vollständig mit einem falschen Muster (nur Pausen) füllen und prüfen
      ex.draftBars = ex.targetBars.map(() => {
        const rest = [];
        let rem = ex.barTicks;
        while (rem >= 12) { rest.push({ kind: "rest", base: "quarter", dotted: false, tuplet: null, ticks: 12, tiedToNext: false }); rem -= 12; }
        while (rem >= 6) { rest.push({ kind: "rest", base: "eighth", dotted: false, tuplet: null, ticks: 6, tiedToNext: false }); rem -= 6; }
        return rest;
      });
      w.finishRhythmEntry(ex, false);
      return true;
    }
    if (ex.isMelodyDictation) {
      if (ex.selfKeySignature) ex.draftKeySignatureId = ex.keySignatureId === "none" ? "G" : "none";
      ex.draftBars = ex.targetBars.map(() => {
        const rest = [];
        let rem = ex.barTicks;
        while (rem >= 12) { rest.push({ kind: "rest", base: "quarter", dotted: false, ticks: 12, tiedToNext: false, staffStep: null, sign: 0, accidental: null }); rem -= 12; }
        while (rem >= 6) { rest.push({ kind: "rest", base: "eighth", dotted: false, ticks: 6, tiedToNext: false, staffStep: null, sign: 0, accidental: null }); rem -= 6; }
        return rest;
      });
      w.finishMelodyDictation(ex, false);
      return true;
    }
    if (ex.singTask?.kind === "sequence" && ex.singTask?.targetMidis?.length && typeof w.applySingMatchResult === "function") {
      const targets = ex.singTask.targetMidis;
      const synthFrames = [];
      targets.forEach((m, idx) => {
        if (idx === 1) return; // Ton 2 ausgelassen
        const sung = idx === targets.length - 1 ? m - 1 : m; // letzter Ton zu tief
        for (let k = 0; k < 20; k++) {
          synthFrames.push({ t: synthFrames.length * 25 + 100, voiced: true, midi: sung, db: -24, floorDb: -60 });
        }
        for (let k = 0; k < 6; k++) {
          synthFrames.push({ t: synthFrames.length * 25 + 100, voiced: false, midi: null, db: -62, floorDb: -60 });
        }
      });
      const res = w.evaluateSungSequence(synthFrames, targets, { allowImmediateRepeats: false });
      w.applySingMatchResult(ex, res);
      w.renderSingMatchPad?.();
      w.drawSingMatchTrace?.();
      return true;
    }
    if (ex.type === "voice-listening" && Array.isArray(ex.options)) {
      const wrong = ex.options.find(o => o.key !== ex.correctOptionKey);
      if (!wrong) return false;
      const btn = w.document.querySelector(`#degreeButtonsGrid .vl-choice-btn[data-choice-key="${wrong.key}"]`);
      if (btn) btn.click();
      else pressAnswer(w, wrong.key);
      return true;
    }
    if (ex.isTwoVoiceDictation) {
      for (const voiceId of ex.requiredVoices) {
        const targetBars = ex.score.voices[voiceId].bars;
        for (let b = 0; b < targetBars.length; b++) {
          const wrongBar = w.cloneVoiceDictationBar(targetBars[b]);
          const firstNote = wrongBar.find(ev => ev.kind === "note");
          if (firstNote) firstNote.staffStep = firstNote.staffStep >= 8 ? firstNote.staffStep - 2 : firstNote.staffStep + 2;
          ex.editor.drafts[voiceId][b] = wrongBar;
        }
      }
      w.finishTwoVoiceDictation(ex, false);
      return true;
    }
    if (w.isAuralMode(ex.type)) {
      if (ex.expected) ex.tapResult = "missing";
      else ex.draft = ex.options.map((pool, i) => pool.find(k => k !== ex.answer[i]));
      w.finishAural(ex);
      return true;
    }
    if (ex.type === "jazz-progressions") {
      ex.draft = ex.degrees.slice();
      ex.draft[ex.activePos] = ex.pool.find(d => d !== ex.degrees[ex.activePos]);
      w.finishJazzProgression(ex);
      return true;
    }
    if (ex.type === "melody-chords") {
      ex.draft = ex.degrees.map((d, i) => ex.given[i] ? d : ex.pool.find(key => !ex.fits[i].includes(key)) || d);
      w.finishMelodyChords(ex);
      return true;
    }
    if (ex.type === "jazz-phrases") {
      if (ex.level === 1) {
        const wrongOpt = ex.options.find(o => !o.isCorrect);
        if (wrongOpt) pressAnswer(w, wrongOpt.key);
        return true;
      }
      if (ex.level === 2) {
        for (let i = 0; i < ex.gapList.length; i++) {
          w.selectJazzPhraseGap(ex, i);
          const slot = ex.gapList[i];
          const resolved = w.resolveMelodyDictationBar(ex.keySignatureId, ex.targetBars[slot.bar], { clefId: "treble", draftMode: false });
          const goal = resolved[slot.index];
          const badStep = goal.note.staffStep >= 8 ? goal.note.staffStep - 2 : goal.note.staffStep + 2;
          w.setJazzPhraseGapPitch(ex, badStep, { sign: 0 });
        }
      } else {
        ex.draftBars = ex.targetBars.map(bar => {
          const resolved = w.resolveMelodyDictationBar(ex.keySignatureId, bar, { clefId: "treble", draftMode: false });
          const wrongBar = resolved.map(ev => ({
            ...w.cloneJazzPhraseDraftBar([ev])[0],
            sign: ev.kind === "note" ? (ev.note?.shownAccidental || 0) : 0
          }));
          const firstNote = wrongBar.find(ev => ev.kind === "note");
          if (firstNote) firstNote.staffStep = firstNote.staffStep >= 8 ? firstNote.staffStep - 2 : firstNote.staffStep + 2;
          return wrongBar;
        });
      }
      w.finishJazzPhrase(ex, false);
      return true;
    }
    if (ex.isCadenceDictation) {
      const pool = w.getCadenceDictationPool(ex.level, ex.tonality);
      for (let i = 0; i < ex.length; i++) {
        ex.draftSymbols[i] = i === 0 ? (pool.find(k => k !== ex.degrees[0]) || ex.degrees[0]) : ex.degrees[i];
      }
      for (const voiceId of ex.requiredVoices) {
        ex.editor.drafts[voiceId] = w.cloneMelodyDictBars(ex.score.voices[voiceId].bars);
        if (voiceId === "upper" && ex.editor.drafts.upper[0]?.[0]) {
          ex.editor.drafts.upper[0][0].staffStep += 2;
        }
      }
      w.finishCadenceDictation(ex, false);
      return true;
    }
    if (ex.type === "prod-soundstage" && ex.level === 3) {
      ex.sliderPct = ex.targetItem.pct > 0 ? -100 : 100;
      w.handleSoundstageSliderSubmit();
      return true;
    }
    if (ex.type === "prod-soundstage" && ex.level < 3) {
      w.handleSoundstageZoneAnswer(ex.choices.find((k) => k !== ex.targetItem.key), null);
      return true;
    }
    if (ex.type === "tab-dictation") {
      // Alle offenen Plätze eine Saite daneben: mehrere Fehler auf einmal, längste Rückmeldung
      ex.beats.forEach((beat, i) => {
        const { s, f } = beat.notes[0];
        if (w.isTabDictationOpen(ex, i)) pressTabCell(w, { s: s ? s - 1 : 1, f });
      });
      w.document.querySelector("#degreeButtonsGrid [data-entry-check]").click();
      return true;
    }
    if (ex.type === "tab-place") {
      // Töne: jede Saite einmal daneben. Akkorde: ganz verschobener Griff, damit viele Felder markiert sind
      const miss = [...w.document.querySelectorAll("#degreeButtonsGrid [data-tab-cell]")].map((cell) => w.parseTabInputKey(cell.dataset.tabCell))
        .filter(({ s, f }) => (ex.isChord ? ex.grip[s] >= 0 && f === (ex.grip[s] === ex.from ? ex.from + 1 : ex.from) : !ex.spots.some((spot) => spot.s === s && spot.f === f) && f === ex.from + 1));
      miss.forEach((place) => pressTabCell(w, place));
      // Saiten, die der Griff nicht braucht, bekommen ein X: Es bleibt bis nach der Lösung stehen
      if (ex.isChord) ex.grip.forEach((f, s) => { if (f < 0) for (let i = 0; i < 2; i++) pressTabCell(w, { s, f: ex.from + 2 }); });
      if (ex.isChord) w.document.querySelector("#degreeButtonsGrid [data-entry-check]").click();
      return true;
    }
    if (!Array.isArray(ex.choices)) return false;
    if (ex.isNotationEntry) {
      w.changeNotationEntry(ex, ex.isMelodyEntry ? -4 : ex.targetItem.tones[0].staffStep, 0);
      w.finishNotationBuild(ex, false);
      return true;
    }
    if (ex.isTabKeyboard || (w.isNotationStaffMode(ex.type) && !ex.isIntervalReading && !ex.isChordReading && !ex.targetItem.isChord)) {
      const wrongKey = [...w.document.querySelectorAll("#solfegeKeyboardWrap button[data-pc]")]
        .find(btn => Number(btn.dataset.pc) !== ex.targetItem.pc);
      if (!wrongKey) throw new Error("Klaviatur für Notenlesen fehlt");
      wrongKey.click();
      return true;
    }
    const wrong = ex.choices.find((k) => k !== ex.targetItem.key);
    if (wrong == null) return false;
    pressAnswer(w, wrong);
    return true;
  }

  // Auf Anhieb richtig antworten. false: Übung ohne einfache Antwort (Singen, MIDI, Tippen, Diktate mit Noteneingabe)
  function answerRight(w) {
    const ex = w.__lauscherSmokeBridge.state?.currentExercise;
    if (!ex) return false;
    if (w.isStudioBandMode(ex.type)) return answerStudio(w, ex, true);
    if (ex.isTwoVoiceDictation) {
      for (const voiceId of ex.requiredVoices) {
        const solution = w.resolveTwoVoiceDraftBars(ex, voiceId, { showSolution: true });
        ex.editor.drafts[voiceId] = solution.map(bar =>
          w.cloneVoiceDictationBar(bar.map(ev => ({ ...ev, sign: ev.note?.shownAccidental || 0 }))));
      }
      w.finishTwoVoiceDictation(ex, false);
      if (ex.entryResult !== "correct") throw new Error("Zweistimmiges Diktat: Musterlösung nicht als richtig gewertet");
      return true;
    }
    if (w.isAuralMode(ex.type)) {
      if (ex.expected) return false;
      ex.draft = ex.answer.slice();
      w.finishAural(ex);
      return true;
    }
    if (ex.type === "jazz-progressions") {
      ex.draft = ex.degrees.slice();
      w.finishJazzProgression(ex);
      return true;
    }
    if (ex.type === "melody-chords") {
      ex.draft = ex.degrees.slice();
      w.finishMelodyChords(ex);
      return true;
    }
    if (ex.type === "voice-listening" && ex.correctOptionKey != null) {
      pressAnswer(w, ex.correctOptionKey);
      return true;
    }
    if (ex.type === "prod-soundstage" && ex.level === 3) {
      ex.sliderPct = ex.targetItem.pct;
      w.handleSoundstageSliderSubmit();
      return true;
    }
    if (ex.type === "prod-soundstage" && ex.level === 4) {
      ex.multiAssignments = Object.fromEntries(ex.targetTracks.map((track) => [track.id, track.zoneKey]));
      w.handleSoundstageMultiSubmit();
      return true;
    }
    if (ex.type === "prod-soundstage") {
      w.handleSoundstageZoneAnswer(ex.targetItem.key, null);
      return true;
    }
    if (ex.type === "tab-dictation") {
      ex.beats.forEach((beat, i) => { if (w.isTabDictationOpen(ex, i)) pressTabCell(w, beat.notes[0]); });
      w.document.querySelector("#degreeButtonsGrid [data-entry-check]").click();
      return true;
    }
    if (ex.type === "tab-place") {
      const places = ex.isChord ? ex.grip.map((f, s) => ({ s, f })).filter(({ f }) => f >= 0) : ex.spots.slice(0, ex.level === 1 ? 1 : undefined);
      places.forEach((place) => pressTabCell(w, place));
      if (ex.isChord) w.document.querySelector("#degreeButtonsGrid [data-entry-check]").click();
      return true;
    }
    if (ex.isScaleBuilding) {
      ex.entrySlots.forEach((slot, i) => {
        w.selectNotationEntrySlot(ex, i);
        w.setScaleEntrySign(ex, ex.targetItem.tones[slot.index].accidental);
      });
      w.document.querySelector("#degreeButtonsGrid [data-entry-check]").click();
      return true;
    }
    if (!ex.targetItem || !Array.isArray(ex.choices) || ex.isNotationEntry || ex.isCadenceDictation) return false;
    if (ex.isTabKeyboard || (w.isNotationStaffMode(ex.type) && !ex.isIntervalReading && !ex.isChordReading)) {
      const pcs = ex.targetItem.isChord && Array.isArray(ex.targetItem.pcs) ? ex.targetItem.pcs : [ex.targetItem.pc];
      pcs.forEach((pc) => w.document.querySelector(`#solfegeKeyboardWrap button[data-pc="${pc}"]`)?.click());
      return true;
    }
    if (ex.type === "melody" || ex.type === "rhythm-dictation" || ex.type === "jazz-phrases") return false;
    pressAnswer(w, ex.targetItem.key);
    return true;
  }

  async function runLauscherSmoke(userOpts = {}) {
    const opts = { ...DEFAULT_OPTS, ...userOpts };
    const report = window.__lauscherSmoke = {
      status: "running", done: 0, total: 0, current: "", results: [], failures: [], errors: [], summary: ""
    };
    const storageSnap = snapshotStorage();
    const frame = document.createElement("iframe");
    frame.title = "Lauscher-Smoke-Test";
    // Kein border: die App setzt global box-sizing: border-box, ein Rahmen würde die Innenbreite verkleinern
    frame.style.cssText = "position:fixed;top:0;left:0;z-index:2147483647;border:0;box-sizing:content-box;outline:2px solid #c33;background:#fff;";
    try {
      let w = null;
      for (const [vw, vh] of opts.viewports) {
        frame.style.width = `${vw}px`;
        frame.style.height = `${vh}px`;
        if (!w) {
          frame.src = "index.html?smoke=1";
          document.body.append(frame);
          await sleep(50);
          w = frame.contentWindow;
          if (!(await waitForApp(w))) throw new Error("App im iframe nicht geladen");
          hookErrors(w, report.errors);
          if (opts.emulateNoContainerQueries) report.noContainerQueries = stripContainerQueries(w);
          opts.probe?.attach(w);
          if (opts.profilePatch && typeof opts.profilePatch === "object") Object.assign(w.__lauscherSmokeBridge.state.profile, opts.profilePatch);
          const reg = w.__lauscherSmokeBridge.registry;
          const modes = (opts.modes || Object.keys(reg)).filter((m) => reg[m] && (!opts.kinds || opts.kinds.includes(reg[m].kind)));
          // Tab-Übungen mit Instrumentwahl laufen zweimal, „Griffe setzen“ für Bass nur in den Stufen, die es dort gibt
          report.plan = modes.flatMap((m) => {
            const levels = pickLevels(reg[m].levels, opts.levels);
            const bassLevels = levels.filter((level) => w.hasTabInstrumentChoice?.(m, level));
            return bassLevels.length ? [{ mode: m, levels }, { mode: m, levels: bassLevels, instrument: "bass" }] : [{ mode: m, levels }];
          });
          report.total = opts.viewports.length * opts.langs.length *
            report.plan.reduce((n, p) => n + p.levels.length, 0);
        }
        await sleep(300);
        for (const lang of opts.langs) {
          if (typeof w.setLanguagePreference === "function") {
            await w.setLanguagePreference(lang);
            await sleep(500);
          }
          for (const { mode, levels, instrument } of report.plan) {
            for (const level of levels) {
              const label = instrument ? `${mode} ${instrument}` : mode;
              const tag = `${vw}×${vh} ${lang} ${label} L${level}`;
              report.current = tag;
              const errBefore = report.errors.length;
              const row = { viewport: `${vw}×${vh}`, lang, mode: label, level, problems: [] };
              try {
                dismissOverlays(w);
                const st = w.__lauscherSmokeBridge.state;
                st.settings.mode = mode;
                st.settings.tabInstrument = instrument || "guitar";
                st.settings.autoNextAfterCorrect = false;
                const key = typeof w.getExerciseModeLevelSettingKey === "function" ? w.getExerciseModeLevelSettingKey(mode) : null;
                if (key && level != null) st.settings[key] = level;
                if (st.currentView !== "exercise") w.switchView("exercise");
                const renew = async (settleMs = opts.settleMs) => {
                  w.generateExercise();
                  await sleep(settleMs);
                  w.fitExerciseLayout?.(false);
                };
                const probe = (phase) => opts.probe?.measure(w, { ...row, phase, answeredLikeUser }, renew);
                await renew();
                const first = measure(w);
                row.fresh = first;
                row.problems.push(...first.problems.map((p) => `neu: ${p}`));
                if (opts.probe) {
                  await probe("neu");
                  await renew();
                  opts.probe.beforeAnswer();
                }
                if (opts.wrongAnswer && answerWith(answerWrong, w)) {
                  await sleep(opts.settleMs + 300);
                  w.fitExerciseLayout?.(false);
                  const after = measure(w);
                  row.afterWrong = after;
                  row.problems.push(...after.problems.map((p) => `falsch: ${p}`));
                  await probe("falsch");
                }
                if (opts.rightAnswer) {
                  w.generateExercise();
                  opts.probe?.beforeAnswer();
                  if (answerWith(answerRight, w)) {
                    await sleep(opts.settleMs + 300);
                    w.fitExerciseLayout?.(false);
                    const solved = measure(w);
                    row.afterRight = solved;
                    row.problems.push(...solved.problems.map((p) => `richtig: ${p}`));
                    await probe("richtig");
                  }
                }
                w.__lauscherSmokeBridge.audioEngine?.stopPlayback?.();
              } catch (e) {
                row.problems.push(`Ausnahme: ${e.message}`);
              }
              const newErrors = report.errors.slice(errBefore);
              if (newErrors.length) row.problems.push(...newErrors.map((m) => `JS-Fehler: ${m}`));
              report.results.push(row);
              if (row.problems.length) report.failures.push({ ...row, problems: row.problems.join(" | ") });
              report.done++;
            }
          }
        }
      }
      report.status = "done";
    } catch (e) {
      report.status = "error";
      report.fatal = e.message;
    } finally {
      try { frame.contentWindow?.__lauscherSmokeBridge?.audioEngine?.stopPlayback?.(); } catch (e) { /* egal */ }
      if (!opts.keepFrame) frame.remove();
      restoreStorage(storageSnap);
      const minStage = report.results
        .map((r) => [r.afterWrong?.stage ?? r.fresh?.stage, r])
        .filter(([s]) => Number.isFinite(s))
        .sort((a, b) => a[0] - b[0])[0];
      report.summary = `${report.status}: ${report.done}/${report.total} Prüfungen, ${report.failures.length} mit Befund` +
        (minStage ? `, kleinste Bühne ${minStage[0]}px (${minStage[1].viewport} ${minStage[1].lang} ${minStage[1].mode} L${minStage[1].level})` : "") +
        (report.fatal ? `, Abbruch: ${report.fatal}` : "");
      console.log("[Lauscher-Smoke] " + report.summary);
      if (report.failures.length) console.table(report.failures.map(({ viewport, lang, mode, level, problems }) => ({ viewport, lang, mode, level, problems })));
    }
    return report;
  }

  window.runLauscherSmoke = runLauscherSmoke;
})();
