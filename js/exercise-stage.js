/**
 * Lauscher • Feste Übungshöhe (fitExerciseLayout), Streak, Erfolgs-Resonanz & zentrale Bühne/Maskottchen
 */

// ---------- FESTE ÜBUNGSHÖHE ----------
// Die Übung scrollt nie. Bleibt für die mittlere Bühne zu wenig Platz, wird stufenweise verdichtet
// (#viewExercise.fit-1 … fit-4 in css/tools-exercise-layout.css und css/exercise-fit-touch.css). Die Bühne selbst passt sich per Container-Query an.
// fit-4 ist die Notreserve für sehr niedrige Fenster (z. B. iPhone SE in Safari mit Leisten, ~480 px
// Übungshöhe): Sie baut auf fit-3 auf (beide Klassen aktiv) und lässt die Bühne bis zur Statuszeile schrumpfen.
"use strict";

const EXERCISE_FIT_LEVELS = 4;
// Mindesthöhe der Bühne: knapp über der Container-Query-Stufe (max-height: 96px), ab der die
// Beschreibung auf eine Zeile gekürzt wird. Darunter werden lieber Kacheln/Knöpfe verdichtet,
// damit Text und Maskottchen der Bühne nicht abgeschnitten wirken.
const EXERCISE_MIN_STAGE_PX = 98;
// Auf Stufe 4 genügt eine einzeilige Status-Bühne (Container-Query-Textzeile)
const EXERCISE_MIN_STAGE_PX_FIT4 = 44;
// Im Querformat auf sehr flachen Smartphones (≤ 480 px) genügt der ein-/zweizeilige Quer-Modus der Bühne
const EXERCISE_MIN_STAGE_PX_LANDSCAPE_SHORT = 64;
// Mini-Klaviatur / Mini-Griffbrett der Intervall-Abstandshilfe (Hochformat): Ab dieser Bühnenhöhe bleiben
// Hauptzeile, Erklärzeile und Tasten-/Bundbeschriftung lesbar. Darunter verdichtet fitExerciseLayout()
// lieber Kopfmodul & Antwortkacheln (bis fit-3), statt die Visualisierung zu stauchen.
const EXERCISE_PREFERRED_STAGE_PX_INTERVAL_VISUAL = 146;
let lastExerciseFitSnapshot = "";
let lastExerciseFitViewSize = "";

function isExerciseLandscapeSplit(view) {
  if (!view || typeof getComputedStyle !== "function") return false;
  try {
    return getComputedStyle(view).display === "grid";
  } catch (_) {
    return false;
  }
}

// Querformat (Klavierpult): Die Transportleiste (.dock-bar) steht zentriert unter beiden Spalten
// (direktes Grid-Kind von #viewExercise bzw. #viewWarmup), die Feedback-Karte (#feedbackContainer)
// wandert in die linke Spalte (unter die Bühne), damit die Antwort-Kacheln rechts nicht überlaufen,
// und der Maskottchen-Begleiter wandert nur dann in #tonicRefRow, wenn die Zeile dort einzeilig passt.
// Im Hochformat wandert alles zurück.
function syncExerciseLandscapeDock(view) {
  if (!view) return;
  const dock = view.querySelector(":scope > .bottom-dock");
  const stageWrap = view.querySelector(":scope > .stage-wrapper");
  if (!dock || !stageWrap) return;
  const isSplit = isExerciseLandscapeSplit(view);

  if (view.id === "viewExercise") {
    const fb = document.getElementById("feedbackContainer");
    if (fb) {
      if (isSplit) {
        if (fb.parentElement !== view) stageWrap.after(fb);
      } else if (fb.parentElement !== dock) {
        dock.prepend(fb);
      }
    }
  }

  if (view.id !== "viewExercise") return;
  const stageCard = document.getElementById("centralStageCard");
  const mascot = document.getElementById("stageMascotWrap");
  const tonicRow = document.getElementById("tonicRefRow");
  if (!stageCard || !mascot) return;

  const canFitMascotInTonicRow = () => {
    if (!tonicRow || tonicRow.classList.contains("hidden")) return false;
    const rowW = tonicRow.clientWidth || dock.clientWidth || 0;
    if (!rowW) return true;
    const btns = Array.from(tonicRow.children).filter(
      el => el !== mascot && !el.classList.contains("hidden")
    );
    if (btns.length === 0) return false;
    // „Warum?“ neben zwei weiteren Knöpfen: Der Platz gehört dem Text, gemessen wäre er nur geschrumpft
    if (btns.length > 2 && btns.some(el => el.id === "whySoundRefBtn")) return false;
    if (btns.length === 1) return rowW >= 180;
    const gapPx = 6;
    const btnSum = btns.reduce((acc, el) => acc + (el.offsetWidth || 0), 0) + gapPx * (btns.length - 1);
    const reservedForMascot = view.classList.contains("fit-3") ? 66 : 82;
    return btnSum > 0 ? (btnSum + reservedForMascot <= rowW) : (rowW >= 380);
  };

  const moveMascotToDock = Boolean(
    isSplit
    && !stageCard.classList.contains("is-sing-match")
    && !stageCard.classList.contains("is-soundstage")
    && !dock.querySelector(":scope > :is(.dictation-grid, .tab-symbols-grid)") // Referenz, Demo und Tasten brauchen dort jede Zeile
    && canFitMascotInTonicRow()
  );
  if (moveMascotToDock) {
    if (mascot.parentElement !== tonicRow) {
      tonicRow.prepend(mascot);
    }
    mascot.classList.add("is-landscape-docked");
    stageCard.classList.add("has-detached-mascot");
  } else {
    if (mascot.parentElement !== stageCard) {
      const subEl = document.getElementById("stageSubtext");
      if (subEl && subEl.parentElement === stageCard) {
        stageCard.insertBefore(mascot, subEl);
      } else {
        stageCard.prepend(mascot);
      }
    }
    mascot.classList.remove("is-landscape-docked");
    stageCard.classList.remove("has-detached-mascot");
  }
}

function getExerciseFitSnapshot() {
  const view = document.getElementById("viewExercise");
  if (!view || view.classList.contains("hidden") || view.clientHeight <= 0) return "";
  const card = document.getElementById("exerciseModuleCard");
  const dock = view.querySelector(".bottom-dock");
  const fb = document.getElementById("feedbackContainer");
  return `${view.clientWidth}x${view.clientHeight}:${card?.offsetHeight || 0}:${dock?.offsetHeight || 0}:${fb?.offsetHeight || 0}`;
}

function getExerciseFitViewSize() {
  const view = document.getElementById("viewExercise");
  if (!view || view.classList.contains("hidden") || view.clientHeight <= 0) return "";
  return `${view.clientWidth}x${view.clientHeight}`;
}

/** Positioniert schwebende Einstellungs-Popovers direkt unterhalb von .module-header
 *  und begrenzt ihre Höhe sicher auf den sichtbaren Bereich von #viewExercise. */
function positionOpenModulePopovers() {
  const card = document.getElementById("exerciseModuleCard");
  const view = document.getElementById("viewExercise");
  if (!card || (view && view.classList?.contains("hidden"))) return;
  const openPopovers = [...card.querySelectorAll(":scope > .module-inline-popover")]
    .filter(pop => !pop.classList.contains("hidden"));
  if (openPopovers.length === 0) return;
  const header = card.querySelector(".module-header");
  const headerBottom = header ? (header.offsetTop + header.offsetHeight + 4) : 48;
  const cardTopInView = card.offsetTop || 0;
  const viewH = view && view.clientHeight > 0 ? view.clientHeight : window.innerHeight;
  const maxPopoverH = Math.max(110, Math.min(420, viewH - cardTopInView - headerBottom - 12));
  const isOverflow = Boolean(view?.classList.contains("fit-overflow"));
  openPopovers.forEach(pop => {
    pop.style.top = `${headerBottom}px`;
    pop.style.maxHeight = isOverflow ? "none" : `${maxPopoverH}px`;
  });
}

// reset = neue Aufgabe, neue Fenstergröße oder größerer Layoutwechsel (z. B. Popover/MIDI-Klaviatur zu).
// Bei reset = false (z. B. ResizeObserver innerhalb derselben Aufgabe) wird nur weiter verdichtet, nie zurück –
// so bleiben Antwortknöpfe & Klaviatur ruhig und ein Oszillieren zwischen fit-Stufen ist ausgeschlossen.
/**
 * Überlauf der Bühnenkarte in px, ohne die Wackel-/Pose-Animation des Stickers: Dessen Transform
 * (Drehung + Skalierung) vergrößert scrollHeight je nach Animationsphase um ein paar Pixel, sodass
 * fitExerciseLayout() sonst zufällig eine Stufe zu stark verdichten würde. Die Transform wird nur für
 * die synchrone Messung per !important neutralisiert (kein Neuzeichnen, Animation läuft weiter).
 */
function getStageCardOverflowPx(stageCard, { mascotNeutralized = false } = {}) {
  if (!stageCard) return 0;
  if (mascotNeutralized) return stageCard.scrollHeight - stageCard.clientHeight;
  const mascot = stageCard.querySelector(":scope > .stage-mascot");
  if (!mascot) return stageCard.scrollHeight - stageCard.clientHeight;
  // Transitions stehen in der Kaskade über !important – daher auch die Transition kurz abschalten
  const saved = ["transition", "transform"].map((prop) => [prop, mascot.style.getPropertyValue(prop), mascot.style.getPropertyPriority(prop)]);
  mascot.style.setProperty("transition", "none", "important");
  mascot.style.setProperty("transform", "none", "important");
  const overflow = stageCard.scrollHeight - stageCard.clientHeight;
  const restore = ([prop, value, prio]) => {
    if (value) mascot.style.setProperty(prop, value, prio);
    else mascot.style.removeProperty(prop);
  };
  restore(saved[1]);
  void getComputedStyle(mascot).transform; // Stil festschreiben, damit die Rückkehr nicht animiert
  restore(saved[0]);
  return overflow;
}

function fitExerciseLayout(reset = true) {
  if (exerciseFitTimerId) {
    clearTimeout(exerciseFitTimerId);
    exerciseFitTimerId = 0;
  }
  exerciseFitQueued = null;
  const view = document.getElementById("viewExercise");
  if (!view) return;
  if (view.classList.contains("hidden") || view.clientHeight <= 0) {
    if (reset) {
      view.dataset.fitLevel = "0"; // beim Einblenden misst der ResizeObserver neu
      view.classList.remove("fit-overflow");
      for (let i = 1; i <= EXERCISE_FIT_LEVELS; i++) view.classList.remove(`fit-${i}`);
      lastExerciseFitSnapshot = "";
      lastExerciseFitViewSize = "";
    }
    return;
  }
  // Für die Messung wieder die tatsächliche Fensterhöhe verwenden. Beim erneuten
  // Anordnen die Leseposition behalten, auch wenn der Browser sie dabei begrenzt.
  const viewport = view.parentElement;
  const scrollTop = viewport?.scrollTop || 0;
  view.classList.remove("fit-overflow");
  syncExerciseLandscapeDock(view);
  const card = document.getElementById("exerciseModuleCard");
  const openFloatingPopovers = card
    ? Array.from(card.querySelectorAll(":scope > .module-inline-popover:not(.hidden)"))
    : [];
  const tutorialCard = document.getElementById("exerciseTutorialCard");
  if (tutorialCard && !tutorialCard.classList.contains("hidden")) {
    openFloatingPopovers.push(tutorialCard);
  }
  const tutorialBackdrop = document.getElementById("exerciseTutorialBackdrop");
  if (tutorialBackdrop && !tutorialBackdrop.classList.contains("hidden")) {
    openFloatingPopovers.push(tutorialBackdrop);
  }
  // Schwebende Einstellungs-Popovers & Tutorial-Karte für die synchrone Messung ausblenden, damit sie
  // view.scrollHeight selbst auf sehr kleinen Bildschirmen nie verfälschen (kein Paint dazwischen).
  openFloatingPopovers.forEach(pop => { pop.style.display = "none"; });
  // Auch die Tipp-Blase zählt nicht mit: Ihre unsichtbare Tippfläche ragt aus flachen Karten heraus. „fixed“ statt „none“,
  // sonst begänne ihre Einblendung nach jeder Messung von vorn.
  const hintBubbles = Array.from(card?.querySelectorAll(".modes-root-hint-bubble") || []);
  hintBubbles.forEach(bubble => { bubble.style.position = "fixed"; });

  const stageWrap = view.querySelector(".stage-wrapper");
  const stageCard = stageWrap?.querySelector(".central-stage");
  const stageMascot = stageCard?.querySelector(":scope > .stage-mascot") || null;
  let savedMascotStyles = null;
  if (stageMascot) {
    // Einmalig für alle fit-Stufen neutralisieren statt bis zu 5× pro Durchlauf Reflows zu erzwingen
    savedMascotStyles = ["transition", "transform"].map((prop) => [
      prop, stageMascot.style.getPropertyValue(prop), stageMascot.style.getPropertyPriority(prop)
    ]);
    stageMascot.style.setProperty("transition", "none", "important");
    stageMascot.style.setProperty("transform", "none", "important");
  }

  try {
    const dock = view.querySelector(".bottom-dock");
    const isLandscape = isExerciseLandscapeSplit(view);
    // Querformat-Doppelsystem blendet die Bühne per CSS aus – dann gilt keine Mindesthöhe für sie
    const isStageHidden = () => Boolean(stageWrap && getComputedStyle(stageWrap).display === "none");
    // Querformat-Doppelsystem: Das SVG darf per CSS schrumpfen statt unten abgeschnitten zu werden. Erst
    // verdichten (Kopfzeilen kompakter), bevor das Notenbild merklich kleiner als seine natürliche Höhe wird.
    const grandStaffSvg = isLandscape ? card?.querySelector("svg.notation-staff-svg.is-grand-staff") : null;
    const grandStaffUnscaled = () => {
      const vb = grandStaffSvg?.viewBox?.baseVal;
      if (!vb || !vb.width || !grandStaffSvg.clientWidth) return true;
      const naturalH = grandStaffSvg.clientWidth * vb.height / vb.width;
      return grandStaffSvg.getBoundingClientRect().height >= naturalH * 0.9;
    };
    const getMinStageH = () => view.classList.contains("fit-4")
      ? EXERCISE_MIN_STAGE_PX_FIT4
      : (isLandscape && view.clientHeight <= 480 ? EXERCISE_MIN_STAGE_PX_LANDSCAPE_SHORT : EXERCISE_MIN_STAGE_PX);
    const fits = () => {
      const minStageH = getMinStageH();
      return view.scrollHeight <= view.clientHeight + 1 &&
        (!stageWrap || isStageHidden() || stageWrap.clientHeight >= minStageH) &&
        (!stageCard || getStageCardOverflowPx(stageCard, { mascotNeutralized: Boolean(stageMascot) }) <= 2) &&
        (!isLandscape || !dock || dock.scrollHeight <= dock.clientHeight + 2) &&
        (!isLandscape || !card || card.scrollHeight <= card.clientHeight + 2) &&
        grandStaffUnscaled();
    };
    const keepFloor = !reset;
    const floor = keepFloor ? (parseInt(view.dataset.fitLevel, 10) || 0) : 0;
    const applyLevel = (l) => {
      for (let i = 1; i <= EXERCISE_FIT_LEVELS; i++) view.classList.remove(`fit-${i}`);
      if (l > 0) view.classList.add(`fit-${l}`);
      if (l >= 4) view.classList.add("fit-3"); // fit-4 erweitert fit-3
    };
    // Intervall-Abstandshilfe im Hochformat: Reicht die Bühne nicht für eine lesbare Mini-Klaviatur bzw.
    // ein lesbares Mini-Griffbrett, weiter verdichten (höchstens bis fit-3), solange alles passt.
    // Wird die Wunschhöhe nie erreicht, gewinnt die Stufe mit der größten Bühne.
    const preferIntervalVisualRoom = (lvl) => {
      if (isLandscape || lvl >= 3 || !stageWrap || !stageCard?.classList.contains("has-interval-visual")) return lvl;
      if (stageWrap.clientHeight >= EXERCISE_PREFERRED_STAGE_PX_INTERVAL_VISUAL) return lvl;
      let best = lvl;
      let bestH = stageWrap.clientHeight;
      for (let l = lvl + 1; l <= 3; l++) {
        applyLevel(l);
        if (!fits()) continue;
        const h = stageWrap.clientHeight;
        if (h >= EXERCISE_PREFERRED_STAGE_PX_INTERVAL_VISUAL) return l;
        if (h > bestH + 6) {
          best = l;
          bestH = h;
        }
      }
      applyLevel(best);
      return best;
    };
    const runLevels = (startLvl = floor) => {
      let lvl = startLvl;
      applyLevel(lvl);
      while (lvl < EXERCISE_FIT_LEVELS && !fits()) {
        lvl += 1;
        applyLevel(lvl);
      }
      return preferIntervalVisualRoom(lvl);
    };

    // Das Mitsing-Fenster ist ein Pillen-Fenster (.module-inline-popover) und wird oben mit ausgeblendet
    // Melodiediktat: erst mit kleinstem Notenbild messen, dann bekommt es den freien Platz
    const melodyEx = state.currentExercise?.isMelodyDictation ? state.currentExercise : null;
    if (melodyEx) applyMelodyDictStaffHeight(melodyEx, MELODY_DICT_STAFF_MIN_PX);
    let level = runLevels(floor);
    if (melodyEx) {
      level = fitMelodyDictationStaff(melodyEx, level, {
        reset,
        applyLevel,
        fits,
        getSpare: () => (stageWrap?.clientHeight || 0) - getMinStageH()
      });
    }

    if (!fits()) view.classList.add("fit-overflow");
    view.dataset.fitLevel = String(level);
    const grid = document.getElementById("degreeButtonsGrid");
    if (hasFittedChoiceNames(grid)) fitChoiceNamesToTiles(grid);
  } finally {
    if (stageMascot && savedMascotStyles) {
      const restore = ([prop, value, prio]) => {
        if (value) stageMascot.style.setProperty(prop, value, prio);
        else stageMascot.style.removeProperty(prop);
      };
      restore(savedMascotStyles[1]);
      void getComputedStyle(stageMascot).transform; // Stil festschreiben, damit die Rückkehr nicht animiert
      restore(savedMascotStyles[0]);
    }
    openFloatingPopovers.forEach(pop => { pop.style.display = ""; });
    hintBubbles.forEach(bubble => { bubble.style.position = ""; });
    positionOpenModulePopovers();
    // Bei Zoom gehören offene Menüs zur Höhe der Aufgabe.
    if (viewport && view.classList.contains("fit-overflow")) viewport.scrollTop = scrollTop;
    lastExerciseFitSnapshot = getExerciseFitSnapshot();
    lastExerciseFitViewSize = getExerciseFitViewSize();
  }
}

let exerciseFitQueued = null;
let exerciseFitTimerId = 0;
function queueFitExerciseLayout(reset = false) {
  if (exerciseFitQueued !== null) {
    exerciseFitQueued = exerciseFitQueued || reset;
    return;
  }
  exerciseFitQueued = reset;
  exerciseFitTimerId = setTimeout(() => {
    const doReset = exerciseFitQueued;
    exerciseFitQueued = null;
    exerciseFitTimerId = 0;
    fitExerciseLayout(doReset);
  }, 0);
}

function initExerciseFitObserver() {
  // Auch beim Wiederherstellen des Fokus mit preventScroll bleibt die Taste sichtbar.
  document.getElementById("viewExercise")?.addEventListener("focusin", event => {
    if (event.currentTarget.classList.contains("fit-overflow") && event.target !== event.currentTarget) {
      event.target.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  });
  const syncWarmupDock = () => {
    const warmupView = document.getElementById("viewWarmup");
    if (warmupView && !warmupView.classList.contains("hidden")) {
      syncExerciseLandscapeDock(warmupView);
    }
  };
  window.addEventListener("resize", () => {
    queueFitExerciseLayout(true);
    syncWarmupDock();
  });
  window.addEventListener("orientationchange", () => {
    queueFitExerciseLayout(true);
    syncWarmupDock();
    setTimeout(() => {
      queueFitExerciseLayout(true);
      syncWarmupDock();
    }, 160);
  });
  if (window.visualViewport && typeof window.visualViewport.addEventListener === "function") {
    window.visualViewport.addEventListener("resize", () => {
      queueFitExerciseLayout(true);
      syncWarmupDock();
    }, { passive: true });
  }
  if (typeof ResizeObserver !== "function") return;
  const ro = new ResizeObserver(() => {
    const snap = getExerciseFitSnapshot();
    if (!snap) return;
    if (snap === lastExerciseFitSnapshot) {
      positionOpenModulePopovers();
      return;
    }
    const viewSize = getExerciseFitViewSize();
    const viewResized = Boolean(viewSize && viewSize !== lastExerciseFitViewSize);
    queueFitExerciseLayout(viewResized);
  });
  ["viewExercise", "exerciseModuleCard", "feedbackContainer"].forEach(id => {
    const el = document.getElementById(id);
    if (el) ro.observe(el);
  });
  const dock = document.querySelector("#viewExercise .bottom-dock");
  if (dock) ro.observe(dock);
}

// Barrierefreiheit: Ansagen für Bildschirmleser (aria-live="polite"). Je Bereich gilt die letzte Ansage; Toasts nutzen
// #a11yToastAnnouncer, damit „Block geschafft“ das Ergebnis der Antwort in #a11yAnnouncer nicht verdrängt.
const A11Y_ANNOUNCE_DELAY_MS = 60;
const A11Y_ANNOUNCE_MOVED_DELAY_MS = 180; // nach einem Umzug: bis der Bildschirmleser den Bereich dort kennt
// Zwischenstände („Akkordton 2/3“): erst ansagen, wenn der gespielte Ton verklungen ist und kein weiterer folgt
const A11Y_PROGRESS_DELAY_MS = 700;
const _a11yAnnounceTimerIds = {};

// Ein offener Dialog sperrt alles außerhalb (inert, aria-modal): Vorgelesen wird dann nur, was in ihm steht
function getA11yAnnouncerHost() {
  const dialogs = document.querySelectorAll('[role="dialog"][aria-modal="true"]:not(.hidden, .modal-hidden)');
  return dialogs[dialogs.length - 1] || document.body;
}

function clearScreenReaderAnnouncement(regionId = "a11yAnnouncer") {
  clearTimeout(_a11yAnnounceTimerIds[regionId]);
  const el = document.getElementById(regionId);
  if (el) el.textContent = "";
  return el;
}

function announceForScreenReader(text, { regionId = "a11yAnnouncer", delayMs = A11Y_ANNOUNCE_DELAY_MS } = {}) {
  if (!text) return;
  // Kurz leeren und neu setzen, damit gleiche Ansagen hintereinander wieder vorgelesen werden
  const el = clearScreenReaderAnnouncement(regionId);
  if (!el) return;
  // Den Platz erst beim Sprechen wählen: Derselbe Klick kann danach noch einen Dialog öffnen oder schließen
  const speak = (hasMoved) => {
    const host = getA11yAnnouncerHost();
    if (hasMoved || el.parentElement === host) {
      el.textContent = String(text);
      return;
    }
    host.appendChild(el);
    _a11yAnnounceTimerIds[regionId] = setTimeout(() => speak(true), A11Y_ANNOUNCE_MOVED_DELAY_MS);
  };
  _a11yAnnounceTimerIds[regionId] = setTimeout(() => speak(false), delayMs);
}

// Barrierefreiheit: Fokus über einen Neuaufbau retten. Wer die Knöpfe in container neu zeichnet, ruft vorher
//   const restoreFocus = rememberControlFocus(container, { fallback: ["[data-…]"] });
// und danach restoreFocus(). Gemerkt wird nur, wenn der Fokus wirklich in container liegt. Wiedererkannt werden Bedienelemente
// an id oder erstem data-*-Merkmal (z. B. data-melody-val="half"), sonst an ihrer Position. Ist das Ziel weg oder gesperrt,
// folgen die Selektoren aus fallback (am besten Knöpfe, die bei gehaltenem Enter nichts verändern; auch außerhalb von
// container), dann der nächste Nachbar.
const CONTROL_FOCUS_SELECTOR = "button, a[href], input, select, textarea, [tabindex]";

function getFocusableControls(container) {
  const seen = new Map();
  return Array.from(container.querySelectorAll(CONTROL_FOCUS_SELECTOR), (el, i) => {
    const attr = Array.from(el.attributes || []).find(a => a.name.startsWith("data-"));
    const base = el.id ? `#${el.id}` : attr ? `${attr.name}=${attr.value}` : `${el.tagName}@${i}`;
    const count = seen.get(base) || 0;
    seen.set(base, count + 1);
    return { el, key: count ? `${base}~${count}` : base };
  });
}

// Verloren ist der Fokus auch auf einem Element, das inzwischen gesperrt oder ausgeblendet ist: Der Browser setzt ihn erst
// beim nächsten Bild auf <body> zurück.
function isControlFocusLost(el = document.activeElement) {
  return !el || el === document.body || !el.isConnected || Boolean(el.disabled) || el.getClientRects?.().length === 0;
}

function rememberControlFocus(container, { fallback = [] } = {}) {
  const active = document.activeElement;
  if (!container || !active || active === container || !container.contains(active)) return () => false;
  const before = getFocusableControls(container);
  const index = before.findIndex(item => item.el === active);
  if (index < 0) return () => false;
  const row = active.parentElement;
  // Nachbarn aus derselben Zeile zuerst, danach nach Abstand
  const order = before
    .map((item, i) => ({ key: item.key, rank: (item.el.parentElement === row ? 0 : before.length) + Math.abs(i - index) }))
    .sort((a, b) => a.rank - b.rank)
    .map(item => item.key);
  // Nach Maus oder Tippen darf der Neuaufbau keinen Fokusring aufblitzen lassen
  const showRing = active.matches(":focus-visible");

  return () => {
    // Inzwischen hat jemand anderes den Fokus gesetzt (z. B. ein Fenster)
    if (!isControlFocusLost()) return false;
    const isReachable = el => Boolean(el) && !el.disabled && el.getClientRects?.().length !== 0;
    const after = new Map(getFocusableControls(container).filter(item => isReachable(item.el)).map(item => [item.key, item.el]));
    const byFallback = () => fallback
      .map(selector => container.querySelector(selector) || document.querySelector(selector))
      .find(isReachable);
    // Als Nachbar nie ein Textfeld: Auf dem Handy ginge sonst die Bildschirmtastatur auf
    const neighbors = order.map(key => after.get(key)).concat(...after.values()).filter(el => el && !/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName));
    const target = after.get(order[0]) || byFallback() || neighbors[0];
    if (!target) return false;
    target.focus(showRing ? { preventScroll: true } : { preventScroll: true, focusVisible: false });
    return true;
  };
}

// Kopfzeile und weitere Zeilen als Sätze ansagen. Kopfzeilen der Bühne stehen in Versalien, die manche Bildschirmleser
// buchstabieren; „✓“ und „•“ würden sie als Zeichen vorlesen.
function announceFeedbackLines([headline, ...lines], options) {
  const head = String(headline || "");
  const [comma, stop] = getAppLanguage() === "ja" ? ["、", "。"] : [", ", "."];
  const text = [head.charAt(0) + head.slice(1).toLocaleLowerCase(document.documentElement.lang || undefined), ...lines]
    .map(line => String(line || "").replace(/✓/g, "").replace(/\s*•\s*/g, comma).replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .map(line => (/[.!?…:؟۔。！？：]$/.test(line) ? line : line + stop))
    .join(" ");
  announceForScreenReader(text, options);
}

// Rückmeldung ansagen, die nur auf der Bühne steht (Klaviatur, MIDI, Klopfen): direkt nach dem Setzen der Bühnentexte
// aufrufen. Den Hinweis in der dritten Zeile gibt es nur bei Fehlern, denn nach einer richtigen Antwort folgt gleich Klang.
// Antwort-Kacheln übernimmt der Beobachter unten, Klaviertasten bewusst nicht: key-correct und key-wrong leuchten auch
// beim Vorspielen auf.
function announceStageFeedback(options) {
  const isWrong = document.getElementById("centralStageCard")?.classList.contains("stage-wrong");
  const ids = ["stageSubtext", "stageMainText"].concat(isWrong ? "stageFunctionText" : []);
  announceFeedbackLines(ids.map(id => document.getElementById(id)?.textContent), options);
}

function getAnswerButtonA11yText(btn) {
  // innerText trennt die Zeilen der Kachel (z. B. „IV“ + „Subdom.“), textContent würde sie zusammenkleben
  // Zweiteilige Antworten („Typ + Stellung“) hinterlegen die ganze Kombination in data-a11y-answer
  const raw = btn?.dataset?.a11yAnswer || btn?.getAttribute?.("aria-label") || btn?.innerText || btn?.textContent || "";
  return raw.replace(/\s+/g, " ").trim().slice(0, 80);
}

/** Kopfzeile nach einem Fehler, z. B. „Cis ist es nicht“ */
function wrongAnswerText(answer) {
  return tf("{answer} ist es nicht", "Not {answer}", { answer });
}

// Richtig/Falsch der Antwort-Kacheln: Ein Beobachter fängt alle Auswertungswege im Training zentral ab. In der Prüfung
// markiert eine falsche Antwort auch die richtige Kachel, dort sagt showExamPostAnswerNextBar() Ergebnis und Lösung an.
function initAnswerFeedbackAnnouncer() {
  const view = document.getElementById("viewExercise");
  if (!view || typeof MutationObserver !== "function") return;
  const mo = new MutationObserver((records) => {
    if (state.exam?.active) return;
    for (const rec of records) {
      const el = rec.target;
      if (!(el instanceof Element)) continue;
      const had = String(rec.oldValue || "");
      if (el.classList.contains("btn-correct") && !/\bbtn-correct\b/.test(had)) {
        const answer = getAnswerButtonA11yText(el);
        announceForScreenReader(answer
          ? tf("Richtig: {answer}", "Correct: {answer}", { answer })
          : tr("Richtig!", "Correct!"));
        return;
      }
      if (el.classList.contains("btn-wrong") && !/\bbtn-wrong\b/.test(had)) {
        const answer = getAnswerButtonA11yText(el);
        announceForScreenReader(answer
          ? tf("Noch nicht: {answer}", "Not quite: {answer}", { answer })
          : tr("Noch nicht ganz.", "Not quite."));
        return;
      }
    }
  });
  mo.observe(view, { subtree: true, attributes: true, attributeFilter: ["class"], attributeOldValue: true });
}

const STREAK_MILESTONES = new Set([3, 5, 8, 10, 15, 20, 25, 30, 40, 50, 75, 100]);

function isStreakMilestone(count) {
  return STREAK_MILESTONES.has(count) || (count > 100 && count % 25 === 0);
}

function getStreakMilestoneText(count) {
  const name = getProfileUserName(true);
  if (count === 3) {
    return name
      ? tf("3 in Folge, {name} – schöner Flow!", "3 in a row, {name} — nice flow!", { name })
      : tr("3 in Folge – schöner Flow!", "3 in a row — nice flow!");
  }
  if (count === 5) return tr("5 in Folge – dein Ohr ist voll da!", "5 in a row — your ear is dialed in!");
  if (count === 8) {
    return name
      ? tf("8 in Folge, {name} – eine ganze Oktave!", "8 in a row, {name} — a full octave!", { name })
      : tr("8 in Folge – eine ganze Oktave!", "8 in a row — a full octave!");
  }
  if (count === 10) return tr("10 in Folge – beeindruckend sicher!", "10 in a row — remarkably sharp!");
  if (count === 15) {
    return name
      ? tf("15 in Folge, {name} – echtes Musiker-Gehör!", "15 in a row, {name} — true musician’s ear!", { name })
      : tr("15 in Folge – echtes Musiker-Gehör!", "15 in a row — true musician’s ear!");
  }
  if (count === 20) return tr("20 in Folge – absolut souverän!", "20 in a row — effortless precision!");
  return name
    ? tf("{n} in Folge, {name} – starker Fokus!", "{n} in a row, {name} — razor-sharp focus!", { n: count, name })
    : tf("{n} in Folge – starker Fokus!", "{n} in a row — razor-sharp focus!", { n: count });
}

let streakNoticeHideTimer = 0;

/** Anzeige und Lob zur Serie, abschaltbar über „Fortschrittshinweise“. Gezählt wird immer (Erfolge, Klang). */
function renderStageStreakUI() {
  const isShown = state?.currentView === "exercise" && !state?.exam?.active && isProgressHintsEnabled();
  const st = state?.streakState || { count: 0, activeNoticeMilestone: 0 };
  const count = isShown ? (Number(st.count) || 0) : 0;
  const milestone = isShown ? (Number(st.activeNoticeMilestone) || 0) : 0;

  const pillEl = document.getElementById("stageStreakPill");
  if (pillEl) {
    if (count >= 3) {
      const fullLabel = tf("✦ {n} in Folge", "✦ {n} in a row", { n: count });
      const suffix = tr("in Folge", "in a row");
      pillEl.innerHTML = `<span class="streak-pill-num">✦ ${count}</span><span class="streak-pill-suffix"> ${escapeHtml(suffix)}</span>`;
      pillEl.setAttribute("title", fullLabel);
      pillEl.setAttribute("aria-label", fullLabel);
      pillEl.classList.remove("hidden");
      pillEl.classList.toggle("is-high", count >= 8);
    } else {
      pillEl.textContent = "";
      pillEl.removeAttribute("title");
      pillEl.removeAttribute("aria-label");
      pillEl.classList.add("hidden");
      pillEl.classList.remove("is-high");
    }
  }

  const noticeEl = document.getElementById("stageStreakNotice");
  if (streakNoticeHideTimer) {
    clearTimeout(streakNoticeHideTimer);
    streakNoticeHideTimer = 0;
  }
  if (noticeEl) {
    if (milestone >= 3) {
      noticeEl.textContent = `✦ ${getStreakMilestoneText(milestone)}`;
      noticeEl.classList.remove("hidden");
      noticeEl.classList.toggle("is-high", milestone >= 8);
      streakNoticeHideTimer = setTimeout(() => {
        streakNoticeHideTimer = 0;
        noticeEl.classList.add("hidden");
        if (state?.streakState) state.streakState.activeNoticeMilestone = 0;
      }, 2800);
    } else {
      noticeEl.textContent = "";
      noticeEl.classList.add("hidden");
      noticeEl.classList.remove("is-high");
    }
  }
}

// Die Serie gilt je Übung und Stufe. Sonderfälle (z. B. Kadenz-Position, Rhythmus-Lesemodus)
// registriert jeder Modus selbst über den Hook „streakScope“ in registerExerciseMode().
function getExerciseStreakScopeKey() {
  const s = state?.settings;
  if (!s) return "";
  const mode = String(s.mode || "cadence");
  const selection = state.currentExercise?.answerSelection; // eigene Antwort-Auswahl: eigene Serie
  const suffix = selection ? `:${selection}` : "";
  const registeredStreakScope = getExerciseModeHandler(mode, "streakScope");
  if (typeof registeredStreakScope === "function") {
    return registeredStreakScope(mode, s) + suffix;
  }
  const level = getExerciseModeCurrentLevel(mode, s);
  return `${mode}:${level}${suffix}`;
}

function resetExerciseStreakState(scopeKey = null) {
  if (!state) return;
  state.streakState = { count: 0, activeNoticeMilestone: 0, scopeKey };
  renderStageStreakUI();
}

function syncExerciseStreakScope() {
  if (!state) return;
  const nextScope = getExerciseStreakScopeKey();
  if (!state.streakState || state.streakState.scopeKey !== nextScope) {
    state.streakState = { count: 0, activeNoticeMilestone: 0, scopeKey: nextScope };
  }
}

// Mehrteilige Aufgaben werden Teil für Teil beantwortet: Melodie pro Ton, Rhythmusdiktat pro Schlag
function getExerciseStepSlots(ex) {
  if (ex?.type === "melody") return { slots: ex.melodySlots, idx: ex.melodyStep || 0 };
  if (ex?.type === "rhythm-dictation") return { slots: ex.rhythmSlots, idx: ex.rhythmStep || 0 };
  return null;
}

/**
 * Anteil „auf Anhieb richtig“ einer gelösten Aufgabe (0–1) für den Tages-Überblick im Übe-Kalender.
 * Ohne Fehlversuch 1. Bei mehrteiligen Aufgaben zählt jeder Teil (Ton/Schlag) einzeln, damit ein
 * einziger falscher Ton eine Melodie nicht auf 0 % setzt; sonst 0.
 */
function getExerciseFirstTryCredit(ex) {
  if (!ex) return 0;
  if (!ex.hadWrongAttempt) return 1;
  const info = getExerciseStepSlots(ex);
  const slots = Array.isArray(info?.slots) ? info.slots : null;
  if (!slots || slots.length < 2) return 0;
  const clean = slots.filter(slot => slot && !slot.hadWrongAttempt).length;
  return clean / slots.length;
}

// Überspringen und „Lösung anhören“ setzen nur die Serie zurück.
function recordExerciseWrongAnswer(ex) {
  resetExerciseStreakOnAttempt(ex);
  playExerciseHaptics(ex, false);
}

function resetExerciseStreakOnAttempt(ex) {
  if (ex) {
    ex.hadWrongAttempt = true;
    const info = getExerciseStepSlots(ex);
    const slot = Array.isArray(info?.slots) ? info.slots[info.idx] : null;
    if (slot && typeof slot === "object") slot.hadWrongAttempt = true;
  }
  const scopeKey = getExerciseStreakScopeKey();
  if (!state.streakState) state.streakState = { count: 0, activeNoticeMilestone: 0, scopeKey };
  state.streakState.count = 0;
  state.streakState.activeNoticeMilestone = 0;
  state.streakState.scopeKey = scopeKey;
  renderStageStreakUI();
}

/**
 * Übungsmodus fürs Tages-Protokoll. Moll-Kadenzen und Schlussarten laufen als ex.type "cadence" bzw.
 * "cadence-ending"; welche Übung es war, steht dann in ex.reviewScope.
 */
function getPracticeLogMode(ex) {
  if (Object.hasOwn(EXERCISE_MODE_REGISTRY, ex?.reviewScope || "")) return ex.reviewScope;
  return ex?.type || state?.settings?.mode || "";
}

function recordExerciseStreakSuccess(ex) {
  syncExerciseStreakScope();
  if (!ex || ex.streakCounted) {
    return {
      count: state.streakState.count,
      isMilestone: state.streakState.activeNoticeMilestone > 0
    };
  }
  ex.streakCounted = true;
  playExerciseHaptics(ex, true);
  // Stand pro Stufe (profile.levelStats): gelöst, und ob ohne Fehlversuch. Mit eigener Antwort-Auswahl wäre „Sitzt sicher“ zu leicht
  if (typeof recordPracticeNodeResult === "function" && !ex.answerSelection) recordPracticeNodeResult(!ex.hadWrongAttempt);
  noteListeningAidSolved(ex);
  if (typeof noteFocusDrillSolved === "function") noteFocusDrillSolved(ex);
  if (typeof noteDailyRoundSolved === "function") noteDailyRoundSolved(ex);
  if (typeof notePracticeMixSolved === "function") notePracticeMixSolved(ex);
  if (ex.hadWrongAttempt) {
    state.streakState.count = 0;
    state.streakState.activeNoticeMilestone = 0;
  } else {
    state.streakState.count += 1;
    state.streakState.activeNoticeMilestone = isStreakMilestone(state.streakState.count)
      ? state.streakState.count
      : 0;
  }
  renderStageStreakUI();
  if (typeof recordAchievementEvent === "function") {
    const mode = ex.type || state?.settings?.mode || "";
    recordAchievementEvent({
      type: "exercise-solved",
      mode: getPracticeLogMode(ex),
      firstTry: !ex.hadWrongAttempt,
      firstTryCredit: getExerciseFirstTryCredit(ex),
      streak: state.streakState.count,
      isBlindTap: mode === "rhythm-tap" && Boolean(ex.blind),
      isSoundstagePerfectMulti: mode === "prod-soundstage" && ex.level === 4 && Boolean(ex.soundstagePerfectMulti)
    });
  }
  return {
    count: state.streakState.count,
    isMilestone: state.streakState.activeNoticeMilestone > 0
  };
}

let lastPointerInputPoint = null;
let globalPointerTrackerBound = false;

function extractEventInputPoint(ev) {
  if (!ev || typeof ev !== "object") return null;
  if (ev.changedTouches && ev.changedTouches.length > 0) {
    const t = ev.changedTouches[0];
    if (Number.isFinite(t.clientX) && Number.isFinite(t.clientY) && (t.clientX !== 0 || t.clientY !== 0)) {
      return { x: t.clientX, y: t.clientY, atMs: Date.now() };
    }
  }
  if (ev.touches && ev.touches.length > 0) {
    const t = ev.touches[0];
    if (Number.isFinite(t.clientX) && Number.isFinite(t.clientY) && (t.clientX !== 0 || t.clientY !== 0)) {
      return { x: t.clientX, y: t.clientY, atMs: Date.now() };
    }
  }
  if (Number.isFinite(ev.clientX) && Number.isFinite(ev.clientY) && (ev.clientX !== 0 || ev.clientY !== 0)) {
    return { x: ev.clientX, y: ev.clientY, atMs: Date.now() };
  }
  return null;
}

function getFreshPointerInputPoint(maxAgeMs = 1800) {
  if (!lastPointerInputPoint) return null;
  if (Date.now() - lastPointerInputPoint.atMs > maxAgeMs) return null;
  return lastPointerInputPoint;
}

function resolveInputPointFromOptions(options = {}) {
  const fromOpt = options.inputPoint && Number.isFinite(options.inputPoint.x) && Number.isFinite(options.inputPoint.y)
    ? options.inputPoint
    : null;
  return fromOpt || extractEventInputPoint(options.inputEvent) || getFreshPointerInputPoint();
}

function bindGlobalPointerInputTracker() {
  if (globalPointerTrackerBound || typeof document === "undefined" || typeof document.addEventListener !== "function") return;
  globalPointerTrackerBound = true;
  const capturePoint = (ev) => {
    const pt = extractEventInputPoint(ev);
    if (pt) lastPointerInputPoint = pt;
  };
  document.addEventListener("pointerdown", capturePoint, { capture: true, passive: true });
  document.addEventListener("touchstart", capturePoint, { capture: true, passive: true });
  document.addEventListener("click", (ev) => {
    // Tastatur-Aktivierung (Enter/Space) sendet detail===0 (Chromium mit (0,0), Safari mit der Mitte des Knopfs) — nur
    // echte Zeiger-/Touch-Klicks übernehmen
    if (ev && ev.detail === 0) {
      if (!lastPointerInputPoint || (Date.now() - lastPointerInputPoint.atMs > 450)) {
        lastPointerInputPoint = null;
      }
      return;
    }
    capturePoint(ev);
  }, { capture: true, passive: true });
  document.addEventListener("keydown", () => {
    lastPointerInputPoint = null;
  }, { capture: true, passive: true });
}

function shouldAnimateCelebration() {
  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    try {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    } catch (_e) {}
  }
  return true;
}

/** Lauschebär-Sticker nickt kurz (nach dem Wechsel auf die fröhliche Pose). */
function triggerMascotNod() {
  if (!shouldAnimateCelebration()) return;
  playMascotFxNod(document.getElementById("stageMascotWrap"), 200);
}

/** Teilschritt richtig (Melodie-Ton, Rhythmus-Schlag): ein einzelner Resonanz-Ring um die Antwort. */
function triggerStepResonance(anchorEl) {
  if (!shouldAnimateCelebration()) return;
  playMascotFxResonance(anchorEl, null, { rings: 1 });
}

/**
 * Richtige Antwort – Erfolg „Resonanz“ (Mockup „Lauscher-Effekte im Takt“, Dez. 2026): Die getippte Antwort
 * schwingt nach wie eine gezupfte Saite, die Bühne hellt sich von unten auf, Lauschebär nickt.
 * Ab 3 in Folge zwei Ringe, bei Serien-Meilensteinen ab 5 schwingt zusätzlich die Bühnenkarte.
 * .stage-celebrate bleibt für die Signaturen der Bonus-Themes (Konzertsaal, Mitternacht, Analog-Studio, Klangkosmos).
 */
function triggerCelebrationFeedback(anchorEl, options = {}) {
  if (!shouldAnimateCelebration()) return;
  const stage = document.getElementById("centralStageCard");
  if (stage) {
    clearTimeout(stage._celebrateTimer);
    stage.classList.remove("stage-celebrate");
    void stage.offsetWidth;
    stage.classList.add("stage-celebrate");
    stage._celebrateTimer = setTimeout(() => stage.classList.remove("stage-celebrate"), 800);
  }
  const streak = state?.streakState?.count || 0;
  playMascotFxResonance(options.skipAnchorBurst ? null : anchorEl, stage, {
    rings: streak >= 3 ? 2 : 1,
    stageRing: Boolean(options.isMilestone) && streak >= 5
  });
  triggerMascotNod();
}

function updateStageMascot(mood, options = null) {
  const wrap = document.getElementById("stageMascotWrap");
  if (!wrap) return;
  rotateMascotSlot(wrap, mood, {
    slot: "stage",
    keepIfSameMood: true,
    ...(options || {})
  });
}

/** Übungen, die über eine Klaviatur beantwortet werden (Solfège, Melodie, Notations-Diktat). */
function isKeyboardAnswerExercise(ex = state.currentExercise) {
  const type = ex?.type;
  if (!type) return false;
  return type === "solfege" || type === "melody" || Boolean(ex.isTabKeyboard) || (isNotationStaffMode(type) && !isNotationChordMode(type) && !isNotationIntervalMode(type) && !isNotationEntryMode(type) && !isNotationMelodyDictationMode(type));
}

/**
 * Antwort-Hinweis im unteren Modul: „answer-cue“ (Fragezeichen-Etikett an der Aufforderung) gilt für alle
 * Übungen mit Antwort-Knöpfen, „answer-ready“ (zarte Tönung der Knöpfe) nur, solange eine Antwort erwartet wird.
 * Klaviatur-Übungen bleiben bewusst ohne diese Gestaltung.
 */
function syncAnswerCueState(stageStateClass = null) {
  const view = document.getElementById("viewExercise");
  if (!view) return;
  const ex = state.currentExercise;
  const cue = Boolean(ex) && !isKeyboardAnswerExercise(ex);
  view.classList.toggle("answer-cue", cue);
  if (stageStateClass !== null) {
    view.classList.toggle("answer-ready", cue && stageStateClass === "stage-awaiting" && !isCurrentExerciseSolved(ex));
  }
}

function setCentralStageMode(stageStateClass) {
  // Die Rückmeldung zu einer falschen Antwort geht vor
  if (stageStateClass === "stage-wrong") endStageMoment();
  const stage = document.getElementById("centralStageCard");
  if (!stage) return;
  const preservedClasses = ["has-tutorial-coach", "is-coach-guided", "is-coach-lupe", "is-coach-scaffold", "is-coach-done", "has-detached-mascot"]
    .filter(c => stage.classList.contains(c));
  // Abstandshilfe (Mini-Klaviatur/-Griffbrett): Klasse bleibt, solange die Grafik sichtbar ist – sonst greifen deren
  // Verdichtungsregeln nach einem Zustandswechsel (Abspielen → bereit) nicht mehr und die Bühne läuft über
  const intervalVisual = document.getElementById("stageIntervalVisual");
  if (stage.classList.contains("has-interval-visual") && intervalVisual && !intervalVisual.classList.contains("hidden")) {
    preservedClasses.push("has-interval-visual");
  }
  const mascot = document.getElementById("stageMascotWrap");
  if (
    !preservedClasses.includes("has-detached-mascot")
    && mascot
    && mascot.classList.contains("is-landscape-docked")
    && mascot.parentElement !== stage
  ) {
    preservedClasses.push("has-detached-mascot");
  }
  syncAnswerCueState(stageStateClass);
  const exType = state.currentExercise?.type;
  if (isNotationSymbolsMode(exType)) {
    stage.className = `central-stage ${stageStateClass} is-notation is-notation-symbols`;
  } else if (isNotationMode(exType) || isTabMode(exType)) {
    stage.className = `central-stage ${stageStateClass} is-notation`;
  } else if (exType === "rhythm-tap") {
    stage.className = `central-stage ${stageStateClass} is-rhythm-tap`;
  } else if (isSingMatchMode(exType)) {
    stage.className = `central-stage ${stageStateClass} is-sing-match`;
  } else if (isMidiPlayMode(exType)) {
    stage.className = `central-stage ${stageStateClass} is-midi-play`;
  } else if (exType === "prod-soundstage" || (typeof isStudioBandMode === "function" && isStudioBandMode(exType))) {
    stage.className = `central-stage ${stageStateClass} is-soundstage`;
  } else {
    const isKeyboardLayout = exType === "solfege" || exType === "melody";
    stage.className = isKeyboardLayout
      ? `central-stage ${stageStateClass} is-solfege${exType === "melody" ? " is-melody" : ""}`
      : `central-stage ${stageStateClass}`;
  }
  if (preservedClasses.length) stage.classList.add(...preservedClasses);
}

/** Rückmeldung auf der Bühne: Zustand, Lauschebär und die drei Textzeilen. Ohne sichtbare Bühne passiert nichts. */
function showStageFeedback(stageStateClass, mood, sub, main, desc) {
  if (!document.getElementById("centralStageCard")) return;
  setCentralStageMode(stageStateClass);
  updateStageMascot(mood);
  document.getElementById("stageSubtext").textContent = sub;
  document.getElementById("stageMainText").textContent = main;
  document.getElementById("stageFunctionText").textContent = desc;
}

function resetCentralStage() {
  clearStageMoments();
  if (!document.getElementById("centralStageCard")) return;
  const burstLayer = document.getElementById("stageBurstLayer");
  if (burstLayer) burstLayer.innerHTML = "";
  setCentralStageMode("stage-idle");
  resetMascotSlot("stage");
  updateStageMascot("idle", { forceRotate: true });
  const ex = state.currentExercise;
  const mode = ex?.type;
  if (isTabMode(mode)) {
    if (mode === "tab-ear") renderTabEarStage(ex);
    else if (mode === "tab-symbols") renderTabSymbolsStage(ex);
    else if (mode === "tab-chords") renderTabChordsStage(ex);
    else if (mode === "tab-place") renderTabPlaceStage(ex);
    else if (mode === "tab-dictation") renderTabDictationStage(ex);
    else renderTabReadStage(ex);
    return;
  }
  if (isPhraseListeningMode(mode)) {
    document.getElementById("stageSubtext").textContent = tr("Hören", "Listen");
    document.getElementById("stageMainText").textContent = phraseTopic(ex);
    document.getElementById("stageFunctionText").textContent = ex.question === "score" ? "" : phraseHint(mode, ex.level);
    renderStageStreakUI();
    return;
  }
  if (isNotationTheoryMode(mode)) {
    document.getElementById("stageSubtext").textContent = tr("NOTATIONS-WISSEN", "NOTATION KNOWLEDGE");
    document.getElementById("stageMainText").textContent = notationTheoryPrompt(ex);
    document.getElementById("stageFunctionText").textContent = notationTheoryHint(mode, ex.level);
    renderStageStreakUI();
    return;
  }
  if (isNotationSymbolsMode(mode)) {
    const lvlLabel = typeof getNotationSymbolsLevelLabel === "function"
      ? getNotationSymbolsLevelLabel(ex?.level || 1)
      : "";
    document.getElementById("stageSubtext").textContent = tr("NOTATIONS-WISSEN", "NOTATION KNOWLEDGE");
    document.getElementById("stageMainText").textContent = lvlLabel || getExerciseModeLocalizedName(mode);
    document.getElementById("stageFunctionText").textContent = ex?.promptKind === "flow-order"
      ? tr("Folge den Sprung- & Wiederholungszeichen und wähle die Spielreihenfolge.", "Follow the repeats & jump signs and pick the play order.")
      : (ex?.promptKind === "meaning-to-symbol"
          ? tr("Finde das passende Notationssymbol zur Beschreibung oben.", "Pick the matching notation symbol for the description above.")
          : tr("Wähle unten die richtige Bedeutung für dieses Zeichen.", "Pick the right meaning for this symbol below."));
    renderStageStreakUI();
    return;
  }
  if (ex?.isRhythmEntry) return renderRhythmEntryStage(ex);
  if (ex?.isMelodyDictation) return renderMelodyDictationStage(ex);
  if (ex?.isTwoVoiceDictation) return renderTwoVoiceStage(ex);
  if (ex?.isCadenceDictation) return renderCadenceDictationStage(ex);
  if (mode === "voice-listening") return renderVoiceListeningStage(ex);
  if (ex?.isNotationEntry) return renderNotationBuildStage(ex);
  if (ex?.isIntervalReading) {
    document.getElementById("centralStageCard").classList.add("has-interval-question");
    document.getElementById("stageSubtext").textContent = getNotationIntervalVariant(mode);
    document.getElementById("stageMainText").textContent = getNotationIntervalPrompt();
    document.getElementById("stageFunctionText").textContent = getNotationIntervalHint();
    renderStageStreakUI();
    return;
  }
  if (isNotationMode(mode)) {
    const clefName = getLocalizedNotationClefName(ex?.targetItem?.clefId || ex?.baseClefId || "treble");
    document.getElementById("stageSubtext").textContent = tr("NOTENLESEN", "SIGHT-READING");
    document.getElementById("stageMainText").textContent = getFirstStepText(ex, "question") ?? clefName;
    document.getElementById("stageFunctionText").textContent = getFirstStepText(ex, "hint") ?? (state.exam?.active
      ? (ex?.isChordReading
          ? tr("Lies den Akkord im System und wähle unten das passende Symbol.", "Read the chord on the staff and pick its symbol below.")
          : tr("Lies die Note im System und wähle die Taste unten.", "Read the note on the staff and tap the key below."))
      : (ex?.isChordReading
          ? tr("Lies den ersten Akkord links und wähle das Symbol unten — oder „Überspringen“.", "Read the leftmost chord and pick its symbol below — or tap “Skip”.")
          : tr("Lies die erste Note links — oder tippe „Überspringen“.", "Read the leftmost note — or tap “Skip”.")));
    renderStageStreakUI();
    return;
  }
  if (isSingMatchMode(mode) && typeof syncSingMatchStage === "function") {
    syncSingMatchStage(ex);
    renderStageStreakUI();
    return;
  }
  if (isMidiPlayMode(mode) && typeof syncMidiPlayStage === "function") {
    syncMidiPlayStage(ex);
    renderStageStreakUI();
    return;
  }
  if (mode === "prod-soundstage" && typeof updateSoundstageStageHeader === "function") {
    updateSoundstageStageHeader(ex, ex.solved ? "solved" : "idle");
    if (typeof renderSoundstageVisual === "function") renderSoundstageVisual(ex);
    renderStageStreakUI();
    return;
  }
  if (typeof isStudioBandMode === "function" && isStudioBandMode(mode)) {
    const renderStageFn = typeof getExerciseModeHandler === "function" ? getExerciseModeHandler(mode, "render") : null;
    if (typeof renderStageFn === "function") renderStageFn({ ex, phase: ex.solved ? "solved" : "idle" });
    renderStageStreakUI();
    return;
  }
  if (isRealExamPaused()) {
    document.getElementById("stageSubtext").textContent = tr("Angehalten", "Paused");
    document.getElementById("stageMainText").textContent = getRealExamPassLabel(ex, state.exam.dictationPass);
    document.getElementById("stageFunctionText").textContent = "";
    renderStageStreakUI();
    return;
  }
  const readyName = getProfileUserName(true);
  const useNamedReady = Boolean(readyName) && ((readyStagePromptCounter++ % 2) === 0);
  document.getElementById("stageSubtext").textContent = tr("STATUS", "STATUS");
  document.getElementById("stageMainText").textContent = useNamedReady
    ? tf("Bereit, {name}?", "Ready, {name}?", { name: readyName })
    : tr("Bereit", "Ready");
  document.getElementById("stageFunctionText").textContent =
    mode === "rhythm-tap"
      ? tr("Klopfe den Rhythmus. Alle Schläge müssen sitzen.", "Tap the rhythm. Every beat has to be in place.")
      : mode === "jazz-voicings" && typeof jazzListeningTip === "function"
        ? jazzListeningTip(ex.level)
        : tr("Drücke unten auf Abspielen", "Press Play below to listen");
  renderStageStreakUI();
  if (typeof syncExerciseTutorialStageUI === "function") {
    syncExerciseTutorialStageUI(ex);
  }
}

const AWAITING_STAGE_HEADLINES = [
  { de: "Na, was war’s?", en: "What’s your call?" },
  { de: "Ganz Ohr!",      en: "I’m all ears!" },
  { de: "Was meinst du?", en: "What do you hear?" },
  { de: "Und …?",         en: "Your hunch?" }
];
const AWAITING_STAGE_NAMED_HEADLINES = [
  { de: "Was meinst du, {name}?", en: "What do you hear, {name}?" },
  { de: "Na, was war’s, {name}?", en: "What’s your call, {name}?" },
  { de: "Ganz Ohr, {name}!",      en: "I’m all ears, {name}!" },
  { de: "Dein Tipp, {name}?",     en: "Your pick, {name}?" }
];
const NAMED_CORRECT_STAGE_SUBTEXTS = [
  { de: "RICHTIG, {name}!",        en: "CORRECT, {name}!" },
  { de: "STARK GEHÖRT, {name}!",   en: "GREAT EAR, {name}!" },
  { de: "TREFFER, {name}!",        en: "SPOT ON, {name}!" },
  { de: "SAUBER, {name}!",         en: "NICE ONE, {name}!" }
];
let readyStagePromptCounter = 0;
let awaitingPromptCounter = 0;
let correctStagePersonalizeCounter = 0;
let wrongStagePersonalizeCounter = 0;

function getPersonalizedCorrectStageSubtext(fallbackText) {
  const name = getProfileUserName(true);
  const idx = correctStagePersonalizeCounter++;
  if (!name || state.exam?.active || (idx % 2 !== 0)) return fallbackText;
  const item = NAMED_CORRECT_STAGE_SUBTEXTS[Math.floor(idx / 2) % NAMED_CORRECT_STAGE_SUBTEXTS.length];
  return tf(item.de, item.en, { name: toAppUpperCase(name) });
}

function getPersonalizedWrongStageMainText(fallbackText) {
  const name = getProfileUserName(true);
  const idx = wrongStagePersonalizeCounter++;
  if (!name || state.exam?.active || (idx % 2 !== 0)) return fallbackText;
  return tf("Vergleichen hilft, {name}", "Compare both, {name}", { name });
}

function getAwaitingStageHint(ex, personalizeHint = false) {
  const type = ex?.type || "";
  const name = personalizeHint ? getProfileUserName(true) : "";
  if (isSingAlongTipsEnabled() && !state.exam?.active && isSingAlongExerciseType(type)) {
    const singPrompt = getSingAlongShortPrompt(type);
    if (singPrompt) return singPrompt;
  }
  const firstStepPrompt = getFirstStepText(ex, "prompt");
  if (firstStepPrompt) return firstStepPrompt;
  if (type === "cadence") {
    return name
      ? tf("{name}, welche Stufe schwingt noch nach? Tippe sie unten an.", "{name}, which chord degree lingers? Tap it below.", { name })
      : tr("Welche Stufe schwingt noch nach? Tippe sie unten an.", "Which chord degree lingers? Tap it below.");
  }
  if (type === "cadence-ending") {
    return name
      ? tf("{name}, ist die Musik angekommen oder bleibt sie offen? Wähle die Schlussart.", "{name}, has the music arrived or does it stay open? Choose the cadence.", { name })
      : tr("Ist die Musik angekommen oder bleibt sie offen? Wähle die Schlussart.", "Has the music arrived or does it stay open? Choose the cadence.");
  }
  if (isChordArpeggioMode(type)) {
    return name
      ? tf(
          "{name}, achte vor allem auf die Terzen zwischen den Tönen – welche Akkordfarbe war’s?",
          "{name}, listen especially for the thirds between the notes — which chord color was it?",
          { name },
          {
            fr: "{name}, tends surtout l’oreille aux tierces entre les notes — quelle couleur d’accord était-ce ?",
            es: "{name}, presta especial atención a las terceras entre las notas: ¿qué color de acorde era?",
            it: "{name}, fai attenzione soprattutto alle terze tra le note: che colore di accordo era?",
            nl: "{name}, let vooral op de tertsen tussen de tonen — welke akkoordkleur was het?",
            da: "{name}, lyt særlig til tertserne mellem tonerne – hvilken akkordfarve var det?",
            no: "{name}, lytt særlig til tersene mellom tonene – hvilken akkordfarge var det?",
            pl: "{name}, wsłuchaj się przede wszystkim w tercje między dźwiękami — jaka to barwa akordu?",
            cs: "{name}, soustřeď se hlavně na tercie mezi tóny – jaká to byla barva akordu?",
            tr: "{name}, özellikle notalar arasındaki üçlülere dikkat et — bu hangi akor rengiydi?",
            uk: "{name}, дослухайся насамперед до терцій між нотами — яке це забарвлення акорду?",
            ur: "{name}، سُروں کے درمیان خاص طور پر تِیسرے سُروں (تھرڈز) پر دھیان دیں — یہ کون سا کورڈ تھا؟",
            ar: "{name}، انتبه بشكل خاص للمسافات الثالثة بين النغمات — ما لون هذا التآلف؟",
            sv: "{name}, lyssna särskilt efter terserna mellan tonerna – vilken ackordfärg var det?",
            el: "{name}, πρόσεξε κυρίως τις τρίτες ανάμεσα στις νότες. Ποιο χρώμα συγχορδίας ήταν;",
            fi: "{name}, kuuntele erityisesti sävelten välisiä terssejä – mikä sointiväri se oli?",
            pt: "{name}, preste atenção nas terças entre as notas. Que cor de acorde era?",
            ja: "{name}さん、音の間の3度に注目しましょう。どんな色合いのコードでしたか？",
            ko: "{name}님, 음과 음 사이의 3도에 귀 기울여 보세요. 어떤 색깔의 코드였나요?",
            hu: "{name}, most főleg a hangok közötti tercekre figyelj – melyik akkordszín volt?"
          }
        )
      : tr(
          "Achte vor allem auf die Terzen zwischen den Tönen – welche Akkordfarbe war’s?",
          "Listen especially for the thirds between the notes — which chord color was it?",
          {
            fr: "Tends surtout l’oreille aux tierces entre les notes — quelle couleur d’accord était-ce ?",
            es: "Presta especial atención a las terceras entre las notas: ¿qué color de acorde era?",
            it: "Fai attenzione soprattutto alle terze tra le note: che colore di accordo era?", nl: "Let vooral op de tertsen tussen de tonen – welke akkoordkleur was het?",
            da: "Lyt særlig til tertserne mellem tonerne – hvilken akkordfarve var det?",
            no: "Lytt særlig til tersene mellom tonene – hvilken akkordfarge var det?",
            pl: "Wsłuchaj się przede wszystkim w tercje między dźwiękami — jaka to barwa akordu?",
            cs: "Soustřeď se hlavně na tercie mezi tóny – jaká to byla barva akordu?",
            tr: "Özellikle notalar arasındaki üçlülere dikkat et — bu hangi akor rengiydi?",
            uk: "Дослухайся насамперед до терцій між нотами — яке це забарвлення акорду?",
            ur: "سُروں کے درمیان خاص طور پر تِیسرے سُروں (تھرڈز) پر دھیان دیں — یہ کون سا کورڈ تھا؟",
            ar: "انتبه بشكل خاص للمسافات الثالثة بين النغمات — ما لون هذا التآلف؟",
            sv: "Lyssna särskilt efter terserna mellan tonerna – vilken ackordfärg var det?",
            el: "Πρόσεξε κυρίως τις τρίτες ανάμεσα στις νότες. Ποιο χρώμα συγχορδίας ήταν;",
            fi: "Kuuntele erityisesti sävelten välisiä terssejä – mikä sointiväri se oli?",
            pt: "Preste atenção nas terças entre as notas. Que cor de acorde era?",
            ja: "音の間の3度に注目しましょう。どんな色合いのコードでしたか？",
            ko: "음과 음 사이의 3도에 귀 기울여 보세요. 어떤 색깔의 코드였나요?",
            hu: "Most főleg a hangok közötti tercekre figyelj – melyik akkordszín volt?"
          }
        );
  }
  if (isChordQualityMode(type)) {
    return name
      ? tf("{name}, welche Akkordfarbe ist hängengeblieben? Wähle unten aus.", "{name}, which chord color stayed with you? Pick below.", { name })
      : tr("Welche Akkordfarbe ist hängengeblieben? Wähle unten aus.", "Which chord color stayed with you? Pick below.");
  }
  if (type === "chord-inversions") {
    return name
      ? tf("{name}, welcher Akkordton saß ganz unten im Bass?", "{name}, which chord tone sat lowest in the bass?", { name })
      : tr("Welcher Akkordton saß ganz unten im Bass? Wähle die Umkehrung.", "Which chord tone sat lowest in the bass? Pick the inversion below.");
  }
  if (type === "chord-type-inversion") {
    return name
      ? tf("{name}, welcher Akkord war es – und welcher Ton lag im Bass?", "{name}, which chord was it – and which tone was in the bass?", { name })
      : tr("Welcher Akkord war es – und welcher Ton lag im Bass? Wähle Typ und Stellung.", "Which chord was it – and which tone was in the bass? Pick quality and inversion.");
  }
  if (type.startsWith("interval")) {
    if (typeof isIntervalPlainLanguageActive === "function" && isIntervalPlainLanguageActive()
        && typeof getIntervalPlainStageHintText === "function") {
      return getIntervalPlainStageHintText(name);
    }
    return name
      ? tf("{name}, wie weit fühlte sich der Abstand an? Wähle das Intervall.", "{name}, how wide did that leap feel? Pick the interval below.", { name })
      : tr("Wie weit fühlte sich der Abstand an? Wähle das Intervall.", "How wide did that leap feel? Pick the interval below.");
  }
  if (type === "solfege") {
    return name
      ? tf("{name}, wo sitzt dieser Ton in der Tonleiter? Tippe auf die Taste.", "{name}, where does that pitch sit? Tap the matching key.", { name })
      : tr("Wo sitzt dieser Ton in der Tonleiter? Tippe auf die Taste.", "Where does that pitch sit? Tap the matching key.");
  }
  if (type === "melody") {
    const curStep = (ex.melodyStep || 0) + 1;
    if (ex.melodyStyle === "dictation") {
      return tf("Wie klingt Ton {n} und wie lang ist er? Wähle Tonhöhe & Notenwert.", "Which pitch and note value did Note {n} have? Pick both below.", { n: curStep });
    }
    return tf("Welche Silbe war Ton {n}? Tippe auf die Tasten (oder „Ton nochmal“).", "Which syllable was Note {n}? Tap the keys (or “Replay Tone”).", { n: curStep });
  }
  if (type === "rhythm-dictation") {
    if (ex.byBar) return getRhythmBarPrompt();
    return tf("Welches Muster lag auf Schlag {n}? Wähle unten (oder „Schlag nochmal“).", "Which pattern landed on Beat {n}? Pick below (or “Replay Beat”).", { n: (ex.rhythmStep || 0) + 1 });
  }
  if (type === "rhythm-meter") {
    return name
      ? tf("{name}, wo lag die betonte Eins? Wähle die passende Taktart.", "{name}, where did the heavy beat land? Pick the meter below.", { name })
      : tr("Wo lag die betonte Eins? Wähle die passende Taktart.", "Where did the heavy beat land? Pick the meter below.");
  }
  if (type === "rhythm-groove") {
    return name
      ? tf("{name}, wie hat der Groove für dich geatmet? Wähle unten aus.", "{name}, how did that groove feel? Pick your answer below.", { name })
      : tr("Wie hat der Groove für dich geatmet? Wähle unten aus.", "How did that groove feel? Pick your answer below.");
  }
  if (type === "prod-tone" || type === "prod-eq-noise") {
    return name
      ? tf("{name}, in welchem Band lag der Schwerpunkt? Tippe es unten an.", "{name}, which band carried the focus? Tap it below.", { name })
      : tr("In welchem Band lag der Schwerpunkt? Tippe es unten an.", "Which band carried the focus? Tap it below.");
  }
  if (type.startsWith("modes-")) {
    return name
      ? tf("{name}, welche Klangfarbe schwang da mit? Wähle den Modus.", "{name}, which modal color shone through? Pick the mode below.", { name })
      : tr("Welche Klangfarbe schwang da mit? Wähle den Modus.", "Which modal color shone through? Pick the mode below.");
  }
  return tr("Wähle unten deine Antwort – oder hör’s dir noch einmal an.", "Pick your answer below — or replay anytime.");
}

function showAwaitingAnswerStage(ex = state.currentExercise) {
  if (!document.getElementById("centralStageCard")) return;
  if (!ex || isCurrentExerciseSolved(ex)) return;

  if (ex.type === "prod-soundstage" && typeof updateSoundstageStageHeader === "function") {
    setCentralStageMode("stage-awaiting");
    updateSoundstageStageHeader(ex, "awaiting");
    if (typeof renderSoundstageVisual === "function") renderSoundstageVisual(ex);
    return;
  }
  if (typeof isStudioBandMode === "function" && isStudioBandMode(ex.type)) {
    setCentralStageMode("stage-awaiting");
    const renderStageFn = typeof getExerciseModeHandler === "function" ? getExerciseModeHandler(ex.type, "render") : null;
    if (typeof renderStageFn === "function") renderStageFn({ ex, phase: "awaiting" });
    return;
  }

  const promptIdx = awaitingPromptCounter;
  const headline = AWAITING_STAGE_HEADLINES[promptIdx % AWAITING_STAGE_HEADLINES.length];
  awaitingPromptCounter += 1;
  const name = getProfileUserName(true);
  const useNamedHeadline = Boolean(name) && !state.exam?.active && (promptIdx % 2 === 0);
  const useNamedHint = Boolean(name) && !state.exam?.active && !useNamedHeadline && (promptIdx % 4 === 1);
  const namedHeadline = AWAITING_STAGE_NAMED_HEADLINES[Math.floor(promptIdx / 2) % AWAITING_STAGE_NAMED_HEADLINES.length];

  setCentralStageMode("stage-awaiting");
  updateStageMascot("awaiting");

  let subtext = tr("DEIN TIPP", "YOUR PICK");
  if (ex.type === "melody") {
    const tot = ex.melodySlots?.length || 4;
    subtext = tf("TON {n} VON {tot} • DEIN TIPP", "NOTE {n} OF {tot} • YOUR PICK", { n: (ex.melodyStep || 0) + 1, tot });
  } else if (ex.type === "rhythm-dictation") {
    subtext = ex.byBar ? rhythmBarPosition(ex) : tf("SCHLAG {n} VON 4 • DEIN TIPP", "BEAT {n} OF 4 • YOUR PICK", { n: (ex.rhythmStep || 0) + 1 });
  }

  document.getElementById("stageSubtext").textContent = subtext;
  document.getElementById("stageMainText").textContent = useNamedHeadline
    ? tf(namedHeadline.de, namedHeadline.en, { name })
    : tr(headline.de, headline.en);
  document.getElementById("stageFunctionText").textContent = getAwaitingStageHint(ex, useNamedHint);
}

function completePromptPlayback(ex = state.currentExercise) {
  stopPlayback({ preserveStage: true });
  if (typeof isExerciseTutorialRunning === "function" && isExerciseTutorialRunning()) {
    onExerciseTutorialPlaybackEnded(ex);
  } else if (state.listenOnly?.active) {
    handleListenOnlyPromptEnded(ex);
  } else if (ex && state.currentExercise === ex && !isCurrentExerciseSolved(ex)) {
    if (shouldRunHumPause(ex)) startHumPause(ex);
    else showAwaitingAnswerStage(ex);
  }
}

// ---------- TRANSPARENZ REDUZIEREN (GLAS-KAPSEL UNTEN) ----------
// Eigener Schalter, weil Safari „Transparenz reduzieren“ des Systems nicht an Webseiten weitergibt
// (prefers-reduced-transparency fehlt dort). <html data-transparency="reduced"> macht die Kapsel deckend.
function syncTransparencyControls() {
  const reduced = state?.profile?.reduceTransparency === true;
  if (reduced) document.documentElement.setAttribute("data-transparency", "reduced");
  else document.documentElement.removeAttribute("data-transparency");
  document.querySelectorAll("[data-transparency-switch]").forEach(btn => {
    btn.setAttribute("aria-checked", String(reduced));
  });
}

function initTransparencyControls() {
  document.querySelectorAll("[data-transparency-switch]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!state.profile) state.profile = createDefaultProfile();
      state.profile.reduceTransparency = state.profile.reduceTransparency !== true;
      saveUserProfile(state.profile);
      syncTransparencyControls();
    });
  });
  syncTransparencyControls();
}

// ---------- LAUSCHEBÄR-STICKER AUF DER ÜBUNGSBÜHNE ----------
// Schalter in den Einstellungen (Optik & Farbschema), gespeichert in profile.showStageSticker.
// Aus: <html data-stage-sticker="off"> blendet #stageMascotWrap aus (Bühne & Querformat-Referenzleiste).
function isStageStickerEnabled() {
  return state?.profile?.showStageSticker !== false;
}

function syncStageStickerControls() {
  const on = isStageStickerEnabled();
  document.documentElement.setAttribute("data-stage-sticker", on ? "on" : "off");
  document.querySelectorAll("button[data-stage-sticker]").forEach(btn => {
    const active = (btn.dataset.stageSticker === "on") === on;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll("[data-stage-sticker-switch]").forEach(btn => {
    btn.setAttribute("aria-checked", String(on));
  });
}

function setStageStickerPreference(enabled) {
  if (!state.profile) state.profile = createDefaultProfile();
  state.profile.showStageSticker = Boolean(enabled);
  saveUserProfile(state.profile);
  syncStageStickerControls();
  // Höhe der Bühne/Referenzleiste kann sich ändern → in der Übung neu einpassen
  if (state.currentView === "exercise" && typeof fitExerciseLayout === "function") {
    requestAnimationFrame(() => fitExerciseLayout());
  }
}

function initStageStickerControls() {
  document.querySelectorAll("button[data-stage-sticker]").forEach(btn => {
    btn.addEventListener("click", () => setStageStickerPreference(btn.dataset.stageSticker === "on"));
  });
  document.querySelectorAll("[data-stage-sticker-switch]").forEach(btn => {
    btn.addEventListener("click", () => setStageStickerPreference(!isStageStickerEnabled()));
  });
  syncStageStickerControls();
}
